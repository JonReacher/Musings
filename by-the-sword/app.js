(()=>{var rd=typeof document<"u"&&document.getElementById("commissionDemo"),ur=rd&&rd.dataset.name,Ho="makers-career-v2",rl="makers-slots-09",Ft={getItem(n){if(!ur||!rd)return localStorage.getItem(n);let e=sessionStorage.getItem(ur+"/"+n);return e!==null?e:n===Ho?rd.textContent:n==="makers-workshop-graphics"?"low":null},setItem(n,e){ur?sessionStorage.setItem(ur+"/"+n,e):localStorage.setItem(n,e)}};var od={off:0,faint:.066,soft:.144,full:.282},In=!0,Us="soft";try{In=Ft.getItem("makers-sound")!=="off";let n=Ft.getItem("makers-music");n&&Object.hasOwn(od,n)&&(Us=n)}catch{}var bn,sd,sl;function mf(){return In&&od[Us]>0&&!document.hidden&&!sd}function gb(){let n=new Audio;return n.loop=!0,n.onpause=()=>{!n.paused||n.error||!mf()||sl!==void 0||(sl=setTimeout(()=>{sl=void 0,bn===n&&n.paused&&mf()&&ui()},250))},document.addEventListener("visibilitychange",ui),n.src="audio/river-gate.mp3?v=027c0d2cb354",n}function ui(){if(!mf()){bn?.pause();return}bn??=gb(),bn.volume!==od[Us]&&(bn.volume=od[Us]),bn.paused&&!bn.error&&bn.play().catch(()=>{})}function ad(n){sd=n,bn?.pause(),n.addEventListener("close",()=>{sd===n&&(sd=void 0,bn&&ui())},{once:!0})}function P0(){In=!In,ui();try{Ft.setItem("makers-sound",In?"on":"off")}catch{}}function L0(n){Us=n,ui();try{Ft.setItem("makers-music",n)}catch{}}function ld(){bn&&(document.removeEventListener("visibilitychange",ui),clearTimeout(sl),sl=void 0,bn.onpause=null,bn.pause(),bn.removeAttribute("src"),bn.load(),bn=void 0)}var wg=0,sp=1,Mg=2;var op=1,Sg=2,er=3,ki=0,yn=1,Lt=2,Rr=0,Vs=1,Cr=2,ap=3,lp=4,Tg=5,ls=100,Ag=101,Eg=102,Rg=103,Cg=104,kg=200,Ig=201,Pg=202,Lg=203,zd=204,Hd=205,Dg=206,Ng=207,Bg=208,Ug=209,Fg=210,Og=211,zg=212,Hg=213,Gg=214,du=0,uu=1,hu=2,Ws=3,fu=4,pu=5,mu=6,gu=7,xu=0,Vg=1,Wg=2,kr=0,qg=1,Xg=2,$g=3,Yg=4,Kg=5,Zg=6,jg=7,qf="attached",Jg="detached",cp=300,so=301,oo=302,va=303,vu=304,rc=306,Jt=1e3,Xi=1001,aa=1002,mn=1003,yu=1004;var ao=1005;var Ln=1006,ya=1007;var Li=1008;var tr=1009,dp=1010,up=1011,ba=1012,bu=1013,fs=1014,pi=1015,Ir=1016,_u=1017,wu=1018,_a=1020,hp=35902,fp=1021,pp=1022,Nn=1023,mp=1024,gp=1025,la=1026,wa=1027,Mu=1028,Su=1029,xp=1030,Tu=1031;var Au=1033,sc=33776,oc=33777,ac=33778,lc=33779,Eu=35840,Ru=35841,Cu=35842,ku=35843,Iu=36196,Pu=37492,Lu=37496,Du=37808,Nu=37809,Bu=37810,Uu=37811,Fu=37812,Ou=37813,zu=37814,Hu=37815,Gu=37816,Vu=37817,Wu=37818,qu=37819,Xu=37820,$u=37821,cc=36492,Yu=36494,Ku=36495,vp=36283,Zu=36284,ju=36285,Ju=36286;var qs=2300,Xs=2301,Od=2302,Xf=2400,$f=2401,Yf=2402,Qg=2500;var yp=0,dc=1,Ma=2,e1=3200,t1=3201;var Qu=0,n1=1,Pr="",ft="srgb",gn="srgb-linear",wl="linear",Et="srgb";var Gs=7680;var Kf=519,i1=512,r1=513,s1=514,bp=515,o1=516,a1=517,l1=518,c1=519,Gd=35044;var _p="300 es",$i=2e3,Ml=2001;var wr=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let r=i[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}},_n=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],D0=1234567,vl=Math.PI/180,$s=180/Math.PI;function fi(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(_n[n&255]+_n[n>>8&255]+_n[n>>16&255]+_n[n>>24&255]+"-"+_n[e&255]+_n[e>>8&255]+"-"+_n[e>>16&15|64]+_n[e>>24&255]+"-"+_n[t&63|128]+_n[t>>8&255]+"-"+_n[t>>16&255]+_n[t>>24&255]+_n[i&255]+_n[i>>8&255]+_n[i>>16&255]+_n[i>>24&255]).toLowerCase()}function ct(n,e,t){return Math.max(e,Math.min(t,n))}function wp(n,e){return(n%e+e)%e}function xb(n,e,t,i,r){return i+(n-e)*(r-i)/(t-e)}function vb(n,e,t){return n!==e?(t-n)/(e-n):0}function yl(n,e,t){return(1-t)*n+t*e}function yb(n,e,t,i){return yl(n,e,1-Math.exp(-t*i))}function bb(n,e=1){return e-Math.abs(wp(n,e*2)-e)}function _b(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function wb(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function Mb(n,e){return n+Math.floor(Math.random()*(e-n+1))}function Sb(n,e){return n+Math.random()*(e-n)}function Tb(n){return n*(.5-Math.random())}function Ab(n){n!==void 0&&(D0=n);let e=D0+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Eb(n){return n*vl}function Rb(n){return n*$s}function Cb(n){return(n&n-1)===0&&n!==0}function kb(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Ib(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Pb(n,e,t,i,r){let s=Math.cos,o=Math.sin,a=s(t/2),l=o(t/2),c=s((e+i)/2),d=o((e+i)/2),u=s((e-i)/2),h=o((e-i)/2),f=s((i-e)/2),g=o((i-e)/2);switch(r){case"XYX":n.set(a*d,l*u,l*h,a*c);break;case"YZY":n.set(l*h,a*d,l*u,a*c);break;case"ZXZ":n.set(l*u,l*h,a*d,a*c);break;case"XZX":n.set(a*d,l*g,l*f,a*c);break;case"YXY":n.set(l*f,a*d,l*g,a*c);break;case"ZYZ":n.set(l*g,l*f,a*d,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function Ci(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function At(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var cn={DEG2RAD:vl,RAD2DEG:$s,generateUUID:fi,clamp:ct,euclideanModulo:wp,mapLinear:xb,inverseLerp:vb,lerp:yl,damp:yb,pingpong:bb,smoothstep:_b,smootherstep:wb,randInt:Mb,randFloat:Sb,randFloatSpread:Tb,seededRandom:Ab,degToRad:Eb,radToDeg:Rb,isPowerOfTwo:Cb,ceilPowerOfTwo:kb,floorPowerOfTwo:Ib,setQuaternionFromProperEuler:Pb,normalize:At,denormalize:Ci},Me=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ct(this.x,e.x,t.x),this.y=ct(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ct(this.x,e,t),this.y=ct(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ct(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(ct(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*i-o*r+e.x,this.y=s*r+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},at=class n{constructor(e,t,i,r,s,o,a,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,l,c)}set(e,t,i,r,s,o,a,l,c){let d=this.elements;return d[0]=e,d[1]=r,d[2]=a,d[3]=t,d[4]=s,d[5]=l,d[6]=i,d[7]=o,d[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],d=i[4],u=i[7],h=i[2],f=i[5],g=i[8],x=r[0],m=r[3],p=r[6],b=r[1],v=r[4],y=r[7],w=r[2],T=r[5],S=r[8];return s[0]=o*x+a*b+l*w,s[3]=o*m+a*v+l*T,s[6]=o*p+a*y+l*S,s[1]=c*x+d*b+u*w,s[4]=c*m+d*v+u*T,s[7]=c*p+d*y+u*S,s[2]=h*x+f*b+g*w,s[5]=h*m+f*v+g*T,s[8]=h*p+f*y+g*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],d=e[8];return t*o*d-t*a*c-i*s*d+i*a*l+r*s*c-r*o*l}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],d=e[8],u=d*o-a*c,h=a*l-d*s,f=c*s-o*l,g=t*u+i*h+r*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return e[0]=u*x,e[1]=(r*c-d*i)*x,e[2]=(a*i-r*o)*x,e[3]=h*x,e[4]=(d*t-r*l)*x,e[5]=(r*s-a*t)*x,e[6]=f*x,e[7]=(i*l-c*t)*x,e[8]=(o*t-i*s)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,o,a){let l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-r*c,r*l,-r*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(gf.makeScale(e,t)),this}rotate(e){return this.premultiply(gf.makeRotation(-e)),this}translate(e,t){return this.premultiply(gf.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},gf=new at;function Mp(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function ca(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function d1(){let n=ca("canvas");return n.style.display="block",n}var N0={};function uc(n){n in N0||(N0[n]=!0,console.warn(n))}function u1(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}function h1(n){let e=n.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function f1(n){let e=n.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var B0=new at().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),U0=new at().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Lb(){let n={enabled:!0,workingColorSpace:gn,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===Et&&(r.r=_r(r.r),r.g=_r(r.g),r.b=_r(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Et&&(r.r=sa(r.r),r.g=sa(r.g),r.b=sa(r.b))),r},fromWorkingColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},toWorkingColorSpace:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Pr?wl:this.spaces[r].transfer},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[gn]:{primaries:e,whitePoint:i,transfer:wl,toXYZ:B0,fromXYZ:U0,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:ft},outputColorSpaceConfig:{drawingBufferColorSpace:ft}},[ft]:{primaries:e,whitePoint:i,transfer:Et,toXYZ:B0,fromXYZ:U0,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:ft}}}),n}var mt=Lb();function _r(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function sa(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Go,Vd=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Go===void 0&&(Go=ca("canvas")),Go.width=e.width,Go.height=e.height;let r=Go.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=Go}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ca("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=_r(s[o]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(_r(t[i]/255)*255):t[i]=_r(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Db=0,da=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Db++}),this.uuid=fi(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(xf(r[o].image)):s.push(xf(r[o]))}else s=xf(r);i.url=s}return t||(e.images[this.uuid]=i),i}};function xf(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Vd.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Nb=0,Xt=class n extends wr{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Xi,r=Xi,s=Ln,o=Li,a=Nn,l=tr,c=n.DEFAULT_ANISOTROPY,d=Pr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Nb++}),this.uuid=fi(),this.name="",this.source=new da(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Me(0,0),this.repeat=new Me(1,1),this.center=new Me(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new at,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==cp)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Jt:e.x=e.x-Math.floor(e.x);break;case Xi:e.x=e.x<0?0:1;break;case aa:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Jt:e.y=e.y-Math.floor(e.y);break;case Xi:e.y=e.y<0?0:1;break;case aa:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Xt.DEFAULT_IMAGE=null;Xt.DEFAULT_MAPPING=cp;Xt.DEFAULT_ANISOTROPY=1;var bt=class n{constructor(e=0,t=0,i=0,r=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*i+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s,l=e.elements,c=l[0],d=l[4],u=l[8],h=l[1],f=l[5],g=l[9],x=l[2],m=l[6],p=l[10];if(Math.abs(d-h)<.01&&Math.abs(u-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(d+h)<.1&&Math.abs(u+x)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let v=(c+1)/2,y=(f+1)/2,w=(p+1)/2,T=(d+h)/4,S=(u+x)/4,A=(g+m)/4;return v>y&&v>w?v<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(v),r=T/i,s=S/i):y>w?y<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(y),i=T/r,s=A/r):w<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(w),i=S/s,r=A/s),this.set(i,r,s,t),this}let b=Math.sqrt((m-g)*(m-g)+(u-x)*(u-x)+(h-d)*(h-d));return Math.abs(b)<.001&&(b=1),this.x=(m-g)/b,this.y=(u-x)/b,this.z=(h-d)/b,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ct(this.x,e.x,t.x),this.y=ct(this.y,e.y,t.y),this.z=ct(this.z,e.z,t.z),this.w=ct(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ct(this.x,e,t),this.y=ct(this.y,e,t),this.z=ct(this.z,e,t),this.w=ct(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ct(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Wd=class extends wr{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new bt(0,0,e,t),this.scissorTest=!1,this.viewport=new bt(0,0,e,t);let r={width:e,height:t,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ln,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let s=new Xt(r,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);s.flipY=!1,s.generateMipmaps=i.generateMipmaps,s.internalFormat=i.internalFormat,this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new da(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Hn=class extends Wd{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Sl=class extends Xt{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=mn,this.minFilter=mn,this.wrapR=Xi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var qd=class extends Xt{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=mn,this.minFilter=mn,this.wrapR=Xi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Dn=class{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,o,a){let l=i[r+0],c=i[r+1],d=i[r+2],u=i[r+3],h=s[o+0],f=s[o+1],g=s[o+2],x=s[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=d,e[t+3]=u;return}if(a===1){e[t+0]=h,e[t+1]=f,e[t+2]=g,e[t+3]=x;return}if(u!==x||l!==h||c!==f||d!==g){let m=1-a,p=l*h+c*f+d*g+u*x,b=p>=0?1:-1,v=1-p*p;if(v>Number.EPSILON){let w=Math.sqrt(v),T=Math.atan2(w,p*b);m=Math.sin(m*T)/w,a=Math.sin(a*T)/w}let y=a*b;if(l=l*m+h*y,c=c*m+f*y,d=d*m+g*y,u=u*m+x*y,m===1-a){let w=1/Math.sqrt(l*l+c*c+d*d+u*u);l*=w,c*=w,d*=w,u*=w}}e[t]=l,e[t+1]=c,e[t+2]=d,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,r,s,o){let a=i[r],l=i[r+1],c=i[r+2],d=i[r+3],u=s[o],h=s[o+1],f=s[o+2],g=s[o+3];return e[t]=a*g+d*u+l*f-c*h,e[t+1]=l*g+d*h+c*u-a*f,e[t+2]=c*g+d*f+a*h-l*u,e[t+3]=d*g-a*u-l*h-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),d=a(r/2),u=a(s/2),h=l(i/2),f=l(r/2),g=l(s/2);switch(o){case"XYZ":this._x=h*d*u+c*f*g,this._y=c*f*u-h*d*g,this._z=c*d*g+h*f*u,this._w=c*d*u-h*f*g;break;case"YXZ":this._x=h*d*u+c*f*g,this._y=c*f*u-h*d*g,this._z=c*d*g-h*f*u,this._w=c*d*u+h*f*g;break;case"ZXY":this._x=h*d*u-c*f*g,this._y=c*f*u+h*d*g,this._z=c*d*g+h*f*u,this._w=c*d*u-h*f*g;break;case"ZYX":this._x=h*d*u-c*f*g,this._y=c*f*u+h*d*g,this._z=c*d*g-h*f*u,this._w=c*d*u+h*f*g;break;case"YZX":this._x=h*d*u+c*f*g,this._y=c*f*u+h*d*g,this._z=c*d*g-h*f*u,this._w=c*d*u-h*f*g;break;case"XZY":this._x=h*d*u-c*f*g,this._y=c*f*u-h*d*g,this._z=c*d*g+h*f*u,this._w=c*d*u+h*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],r=t[4],s=t[8],o=t[1],a=t[5],l=t[9],c=t[2],d=t[6],u=t[10],h=i+a+u;if(h>0){let f=.5/Math.sqrt(h+1);this._w=.25/f,this._x=(d-l)*f,this._y=(s-c)*f,this._z=(o-r)*f}else if(i>a&&i>u){let f=2*Math.sqrt(1+i-a-u);this._w=(d-l)/f,this._x=.25*f,this._y=(r+o)/f,this._z=(s+c)/f}else if(a>u){let f=2*Math.sqrt(1+a-i-u);this._w=(s-c)/f,this._x=(r+o)/f,this._y=.25*f,this._z=(l+d)/f}else{let f=2*Math.sqrt(1+u-i-a);this._w=(o-r)/f,this._x=(s+c)/f,this._y=(l+d)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ct(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,r=e._y,s=e._z,o=e._w,a=t._x,l=t._y,c=t._z,d=t._w;return this._x=i*d+o*a+r*c-s*l,this._y=r*d+o*l+s*a-i*c,this._z=s*d+o*c+i*l-r*a,this._w=o*d-i*a-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,r=this._y,s=this._z,o=this._w,a=o*e._w+i*e._x+r*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=r,this._z=s,this;let l=1-a*a;if(l<=Number.EPSILON){let f=1-t;return this._w=f*o+t*this._w,this._x=f*i+t*this._x,this._y=f*r+t*this._y,this._z=f*s+t*this._z,this.normalize(),this}let c=Math.sqrt(l),d=Math.atan2(c,a),u=Math.sin((1-t)*d)/c,h=Math.sin(t*d)/c;return this._w=o*u+this._w*h,this._x=i*u+this._x*h,this._y=r*u+this._y*h,this._z=s*u+this._z*h,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},H=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(F0.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(F0.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,r=this.z,s=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*r-a*i),d=2*(a*t-s*r),u=2*(s*i-o*t);return this.x=t+l*c+o*u-a*d,this.y=i+l*d+a*c-s*u,this.z=r+l*u+s*d-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ct(this.x,e.x,t.x),this.y=ct(this.y,e.y,t.y),this.z=ct(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ct(this.x,e,t),this.y=ct(this.y,e,t),this.z=ct(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ct(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,r=e.y,s=e.z,o=t.x,a=t.y,l=t.z;return this.x=r*l-s*a,this.y=s*o-i*l,this.z=i*a-r*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return vf.copy(this).projectOnVector(e),this.sub(vf)}reflect(e){return this.sub(vf.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(ct(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},vf=new H,F0=new Dn,Qt=class{constructor(e=new H(1/0,1/0,1/0),t=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Ai.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Ai.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Ai.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Ai):Ai.fromBufferAttribute(s,o),Ai.applyMatrix4(e.matrixWorld),this.expandByPoint(Ai);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),cd.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),cd.copy(i.boundingBox)),cd.applyMatrix4(e.matrixWorld),this.union(cd)}let r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ai),Ai.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ol),dd.subVectors(this.max,ol),Vo.subVectors(e.a,ol),Wo.subVectors(e.b,ol),qo.subVectors(e.c,ol),ns.subVectors(Wo,Vo),is.subVectors(qo,Wo),Fs.subVectors(Vo,qo);let t=[0,-ns.z,ns.y,0,-is.z,is.y,0,-Fs.z,Fs.y,ns.z,0,-ns.x,is.z,0,-is.x,Fs.z,0,-Fs.x,-ns.y,ns.x,0,-is.y,is.x,0,-Fs.y,Fs.x,0];return!yf(t,Vo,Wo,qo,dd)||(t=[1,0,0,0,1,0,0,0,1],!yf(t,Vo,Wo,qo,dd))?!1:(ud.crossVectors(ns,is),t=[ud.x,ud.y,ud.z],yf(t,Vo,Wo,qo,dd))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ai).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ai).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(hr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),hr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),hr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),hr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),hr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),hr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),hr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),hr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(hr),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},hr=[new H,new H,new H,new H,new H,new H,new H,new H],Ai=new H,cd=new Qt,Vo=new H,Wo=new H,qo=new H,ns=new H,is=new H,Fs=new H,ol=new H,dd=new H,ud=new H,Os=new H;function yf(n,e,t,i,r){for(let s=0,o=n.length-3;s<=o;s+=3){Os.fromArray(n,s);let a=r.x*Math.abs(Os.x)+r.y*Math.abs(Os.y)+r.z*Math.abs(Os.z),l=e.dot(Os),c=t.dot(Os),d=i.dot(Os);if(Math.max(-Math.max(l,c,d),Math.min(l,c,d))>a)return!1}return!0}var Bb=new Qt,al=new H,bf=new H,Gn=class{constructor(e=new H,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Bb.setFromPoints(e).getCenter(i);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;al.subVectors(e,this.center);let t=al.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(al,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(bf.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(al.copy(e.center).add(bf)),this.expandByPoint(al.copy(e.center).sub(bf))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},fr=new H,_f=new H,hd=new H,rs=new H,wf=new H,fd=new H,Mf=new H,Ys=class{constructor(e=new H,t=new H(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,fr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=fr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(fr.copy(this.origin).addScaledVector(this.direction,t),fr.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){_f.copy(e).add(t).multiplyScalar(.5),hd.copy(t).sub(e).normalize(),rs.copy(this.origin).sub(_f);let s=e.distanceTo(t)*.5,o=-this.direction.dot(hd),a=rs.dot(this.direction),l=-rs.dot(hd),c=rs.lengthSq(),d=Math.abs(1-o*o),u,h,f,g;if(d>0)if(u=o*l-a,h=o*a-l,g=s*d,u>=0)if(h>=-g)if(h<=g){let x=1/d;u*=x,h*=x,f=u*(u+o*h+2*a)+h*(o*u+h+2*l)+c}else h=s,u=Math.max(0,-(o*h+a)),f=-u*u+h*(h+2*l)+c;else h=-s,u=Math.max(0,-(o*h+a)),f=-u*u+h*(h+2*l)+c;else h<=-g?(u=Math.max(0,-(-o*s+a)),h=u>0?-s:Math.min(Math.max(-s,-l),s),f=-u*u+h*(h+2*l)+c):h<=g?(u=0,h=Math.min(Math.max(-s,-l),s),f=h*(h+2*l)+c):(u=Math.max(0,-(o*s+a)),h=u>0?s:Math.min(Math.max(-s,-l),s),f=-u*u+h*(h+2*l)+c);else h=o>0?-s:s,u=Math.max(0,-(o*h+a)),f=-u*u+h*(h+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(_f).addScaledVector(hd,h),f}intersectSphere(e,t){fr.subVectors(e.center,this.origin);let i=fr.dot(this.direction),r=fr.dot(fr)-i*i,s=e.radius*e.radius;if(r>s)return null;let o=Math.sqrt(s-r),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,o,a,l,c=1/this.direction.x,d=1/this.direction.y,u=1/this.direction.z,h=this.origin;return c>=0?(i=(e.min.x-h.x)*c,r=(e.max.x-h.x)*c):(i=(e.max.x-h.x)*c,r=(e.min.x-h.x)*c),d>=0?(s=(e.min.y-h.y)*d,o=(e.max.y-h.y)*d):(s=(e.max.y-h.y)*d,o=(e.min.y-h.y)*d),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),u>=0?(a=(e.min.z-h.z)*u,l=(e.max.z-h.z)*u):(a=(e.max.z-h.z)*u,l=(e.min.z-h.z)*u),i>l||a>r)||((a>i||i!==i)&&(i=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,fr)!==null}intersectTriangle(e,t,i,r,s){wf.subVectors(t,e),fd.subVectors(i,e),Mf.crossVectors(wf,fd);let o=this.direction.dot(Mf),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;rs.subVectors(this.origin,e);let l=a*this.direction.dot(fd.crossVectors(rs,fd));if(l<0)return null;let c=a*this.direction.dot(wf.cross(rs));if(c<0||l+c>o)return null;let d=-a*rs.dot(Mf);return d<0?null:this.at(d/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ot=class n{constructor(e,t,i,r,s,o,a,l,c,d,u,h,f,g,x,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,l,c,d,u,h,f,g,x,m)}set(e,t,i,r,s,o,a,l,c,d,u,h,f,g,x,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=r,p[1]=s,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=d,p[10]=u,p[14]=h,p[3]=f,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,r=1/Xo.setFromMatrixColumn(e,0).length(),s=1/Xo.setFromMatrixColumn(e,1).length(),o=1/Xo.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,r=e.y,s=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(r),c=Math.sin(r),d=Math.cos(s),u=Math.sin(s);if(e.order==="XYZ"){let h=o*d,f=o*u,g=a*d,x=a*u;t[0]=l*d,t[4]=-l*u,t[8]=c,t[1]=f+g*c,t[5]=h-x*c,t[9]=-a*l,t[2]=x-h*c,t[6]=g+f*c,t[10]=o*l}else if(e.order==="YXZ"){let h=l*d,f=l*u,g=c*d,x=c*u;t[0]=h+x*a,t[4]=g*a-f,t[8]=o*c,t[1]=o*u,t[5]=o*d,t[9]=-a,t[2]=f*a-g,t[6]=x+h*a,t[10]=o*l}else if(e.order==="ZXY"){let h=l*d,f=l*u,g=c*d,x=c*u;t[0]=h-x*a,t[4]=-o*u,t[8]=g+f*a,t[1]=f+g*a,t[5]=o*d,t[9]=x-h*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let h=o*d,f=o*u,g=a*d,x=a*u;t[0]=l*d,t[4]=g*c-f,t[8]=h*c+x,t[1]=l*u,t[5]=x*c+h,t[9]=f*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let h=o*l,f=o*c,g=a*l,x=a*c;t[0]=l*d,t[4]=x-h*u,t[8]=g*u+f,t[1]=u,t[5]=o*d,t[9]=-a*d,t[2]=-c*d,t[6]=f*u+g,t[10]=h-x*u}else if(e.order==="XZY"){let h=o*l,f=o*c,g=a*l,x=a*c;t[0]=l*d,t[4]=-u,t[8]=c*d,t[1]=h*u+x,t[5]=o*d,t[9]=f*u-g,t[2]=g*u-f,t[6]=a*d,t[10]=x*u+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Ub,e,Fb)}lookAt(e,t,i){let r=this.elements;return Jn.subVectors(e,t),Jn.lengthSq()===0&&(Jn.z=1),Jn.normalize(),ss.crossVectors(i,Jn),ss.lengthSq()===0&&(Math.abs(i.z)===1?Jn.x+=1e-4:Jn.z+=1e-4,Jn.normalize(),ss.crossVectors(i,Jn)),ss.normalize(),pd.crossVectors(Jn,ss),r[0]=ss.x,r[4]=pd.x,r[8]=Jn.x,r[1]=ss.y,r[5]=pd.y,r[9]=Jn.y,r[2]=ss.z,r[6]=pd.z,r[10]=Jn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],d=i[1],u=i[5],h=i[9],f=i[13],g=i[2],x=i[6],m=i[10],p=i[14],b=i[3],v=i[7],y=i[11],w=i[15],T=r[0],S=r[4],A=r[8],M=r[12],_=r[1],E=r[5],C=r[9],I=r[13],N=r[2],F=r[6],z=r[10],U=r[14],P=r[3],O=r[7],q=r[11],W=r[15];return s[0]=o*T+a*_+l*N+c*P,s[4]=o*S+a*E+l*F+c*O,s[8]=o*A+a*C+l*z+c*q,s[12]=o*M+a*I+l*U+c*W,s[1]=d*T+u*_+h*N+f*P,s[5]=d*S+u*E+h*F+f*O,s[9]=d*A+u*C+h*z+f*q,s[13]=d*M+u*I+h*U+f*W,s[2]=g*T+x*_+m*N+p*P,s[6]=g*S+x*E+m*F+p*O,s[10]=g*A+x*C+m*z+p*q,s[14]=g*M+x*I+m*U+p*W,s[3]=b*T+v*_+y*N+w*P,s[7]=b*S+v*E+y*F+w*O,s[11]=b*A+v*C+y*z+w*q,s[15]=b*M+v*I+y*U+w*W,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],o=e[1],a=e[5],l=e[9],c=e[13],d=e[2],u=e[6],h=e[10],f=e[14],g=e[3],x=e[7],m=e[11],p=e[15];return g*(+s*l*u-r*c*u-s*a*h+i*c*h+r*a*f-i*l*f)+x*(+t*l*f-t*c*h+s*o*h-r*o*f+r*c*d-s*l*d)+m*(+t*c*u-t*a*f-s*o*u+i*o*f+s*a*d-i*c*d)+p*(-r*a*d-t*l*u+t*a*h+r*o*u-i*o*h+i*l*d)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],d=e[8],u=e[9],h=e[10],f=e[11],g=e[12],x=e[13],m=e[14],p=e[15],b=u*m*c-x*h*c+x*l*f-a*m*f-u*l*p+a*h*p,v=g*h*c-d*m*c-g*l*f+o*m*f+d*l*p-o*h*p,y=d*x*c-g*u*c+g*a*f-o*x*f-d*a*p+o*u*p,w=g*u*l-d*x*l-g*a*h+o*x*h+d*a*m-o*u*m,T=t*b+i*v+r*y+s*w;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let S=1/T;return e[0]=b*S,e[1]=(x*h*s-u*m*s-x*r*f+i*m*f+u*r*p-i*h*p)*S,e[2]=(a*m*s-x*l*s+x*r*c-i*m*c-a*r*p+i*l*p)*S,e[3]=(u*l*s-a*h*s-u*r*c+i*h*c+a*r*f-i*l*f)*S,e[4]=v*S,e[5]=(d*m*s-g*h*s+g*r*f-t*m*f-d*r*p+t*h*p)*S,e[6]=(g*l*s-o*m*s-g*r*c+t*m*c+o*r*p-t*l*p)*S,e[7]=(o*h*s-d*l*s+d*r*c-t*h*c-o*r*f+t*l*f)*S,e[8]=y*S,e[9]=(g*u*s-d*x*s-g*i*f+t*x*f+d*i*p-t*u*p)*S,e[10]=(o*x*s-g*a*s+g*i*c-t*x*c-o*i*p+t*a*p)*S,e[11]=(d*a*s-o*u*s-d*i*c+t*u*c+o*i*f-t*a*f)*S,e[12]=w*S,e[13]=(d*x*r-g*u*r+g*i*h-t*x*h-d*i*m+t*u*m)*S,e[14]=(g*a*r-o*x*r-g*i*l+t*x*l+o*i*m-t*a*m)*S,e[15]=(o*u*r-d*a*r+d*i*l-t*u*l-o*i*h+t*a*h)*S,this}scale(e){let t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),r=Math.sin(t),s=1-i,o=e.x,a=e.y,l=e.z,c=s*o,d=s*a;return this.set(c*o+i,c*a-r*l,c*l+r*a,0,c*a+r*l,d*a+i,d*l-r*o,0,c*l-r*a,d*l+r*o,s*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,o){return this.set(1,i,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){let r=this.elements,s=t._x,o=t._y,a=t._z,l=t._w,c=s+s,d=o+o,u=a+a,h=s*c,f=s*d,g=s*u,x=o*d,m=o*u,p=a*u,b=l*c,v=l*d,y=l*u,w=i.x,T=i.y,S=i.z;return r[0]=(1-(x+p))*w,r[1]=(f+y)*w,r[2]=(g-v)*w,r[3]=0,r[4]=(f-y)*T,r[5]=(1-(h+p))*T,r[6]=(m+b)*T,r[7]=0,r[8]=(g+v)*S,r[9]=(m-b)*S,r[10]=(1-(h+x))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){let r=this.elements,s=Xo.set(r[0],r[1],r[2]).length(),o=Xo.set(r[4],r[5],r[6]).length(),a=Xo.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],Ei.copy(this);let c=1/s,d=1/o,u=1/a;return Ei.elements[0]*=c,Ei.elements[1]*=c,Ei.elements[2]*=c,Ei.elements[4]*=d,Ei.elements[5]*=d,Ei.elements[6]*=d,Ei.elements[8]*=u,Ei.elements[9]*=u,Ei.elements[10]*=u,t.setFromRotationMatrix(Ei),i.x=s,i.y=o,i.z=a,this}makePerspective(e,t,i,r,s,o,a=$i){let l=this.elements,c=2*s/(t-e),d=2*s/(i-r),u=(t+e)/(t-e),h=(i+r)/(i-r),f,g;if(a===$i)f=-(o+s)/(o-s),g=-2*o*s/(o-s);else if(a===Ml)f=-o/(o-s),g=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=d,l[9]=h,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,r,s,o,a=$i){let l=this.elements,c=1/(t-e),d=1/(i-r),u=1/(o-s),h=(t+e)*c,f=(i+r)*d,g,x;if(a===$i)g=(o+s)*u,x=-2*u;else if(a===Ml)g=s*u,x=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-h,l[1]=0,l[5]=2*d,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=x,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},Xo=new H,Ei=new ot,Ub=new H(0,0,0),Fb=new H(1,1,1),ss=new H,pd=new H,Jn=new H,O0=new ot,z0=new Dn,Vn=class n{constructor(e=0,t=0,i=0,r=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let r=e.elements,s=r[0],o=r[4],a=r[8],l=r[1],c=r[5],d=r[9],u=r[2],h=r[6],f=r[10];switch(t){case"XYZ":this._y=Math.asin(ct(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-d,f),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ct(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(ct(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-ct(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(h,f),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(ct(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-d,c),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-ct(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-d,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return O0.makeRotationFromQuaternion(e),this.setFromRotationMatrix(O0,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return z0.setFromEuler(this),this.setFromQuaternion(z0,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Vn.DEFAULT_ORDER="XYZ";var Tl=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Ob=0,H0=new H,$o=new Dn,pr=new ot,md=new H,ll=new H,zb=new H,Hb=new Dn,G0=new H(1,0,0),V0=new H(0,1,0),W0=new H(0,0,1),q0={type:"added"},Gb={type:"removed"},Yo={type:"childadded",child:null},Sf={type:"childremoved",child:null},Pt=class n extends wr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ob++}),this.uuid=fi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new H,t=new Vn,i=new Dn,r=new H(1,1,1);function s(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new ot},normalMatrix:{value:new at}}),this.matrix=new ot,this.matrixWorld=new ot,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Tl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return $o.setFromAxisAngle(e,t),this.quaternion.multiply($o),this}rotateOnWorldAxis(e,t){return $o.setFromAxisAngle(e,t),this.quaternion.premultiply($o),this}rotateX(e){return this.rotateOnAxis(G0,e)}rotateY(e){return this.rotateOnAxis(V0,e)}rotateZ(e){return this.rotateOnAxis(W0,e)}translateOnAxis(e,t){return H0.copy(e).applyQuaternion(this.quaternion),this.position.add(H0.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(G0,e)}translateY(e){return this.translateOnAxis(V0,e)}translateZ(e){return this.translateOnAxis(W0,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(pr.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?md.copy(e):md.set(e,t,i);let r=this.parent;this.updateWorldMatrix(!0,!1),ll.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?pr.lookAt(ll,md,this.up):pr.lookAt(md,ll,this.up),this.quaternion.setFromRotationMatrix(pr),r&&(pr.extractRotation(r.matrixWorld),$o.setFromRotationMatrix(pr),this.quaternion.premultiply($o.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(q0),Yo.child=e,this.dispatchEvent(Yo),Yo.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Gb),Sf.child=e,this.dispatchEvent(Sf),Sf.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),pr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),pr.multiply(e.parent.matrixWorld)),e.applyMatrix4(pr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(q0),Yo.child=e,this.dispatchEvent(Yo),Yo.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ll,e,zb),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ll,Hb,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()}));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,d=l.length;c<d;c++){let u=l[c];s(e.shapes,u)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(e.materials,this.material[l]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];r.animations.push(s(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),d=o(e.images),u=o(e.shapes),h=o(e.skeletons),f=o(e.animations),g=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),d.length>0&&(i.images=d),u.length>0&&(i.shapes=u),h.length>0&&(i.skeletons=h),f.length>0&&(i.animations=f),g.length>0&&(i.nodes=g)}return i.object=r,i;function o(a){let l=[];for(let c in a){let d=a[c];delete d.metadata,l.push(d)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let r=e.children[i];this.add(r.clone())}return this}};Pt.DEFAULT_UP=new H(0,1,0);Pt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Pt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ri=new H,mr=new H,Tf=new H,gr=new H,Ko=new H,Zo=new H,X0=new H,Af=new H,Ef=new H,Rf=new H,Cf=new bt,kf=new bt,If=new bt,vr=class n{constructor(e=new H,t=new H,i=new H){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),Ri.subVectors(e,t),r.cross(Ri);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){Ri.subVectors(r,t),mr.subVectors(i,t),Tf.subVectors(e,t);let o=Ri.dot(Ri),a=Ri.dot(mr),l=Ri.dot(Tf),c=mr.dot(mr),d=mr.dot(Tf),u=o*c-a*a;if(u===0)return s.set(0,0,0),null;let h=1/u,f=(c*l-a*d)*h,g=(o*d-a*l)*h;return s.set(1-f-g,g,f)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,gr)===null?!1:gr.x>=0&&gr.y>=0&&gr.x+gr.y<=1}static getInterpolation(e,t,i,r,s,o,a,l){return this.getBarycoord(e,t,i,r,gr)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,gr.x),l.addScaledVector(o,gr.y),l.addScaledVector(a,gr.z),l)}static getInterpolatedAttribute(e,t,i,r,s,o){return Cf.setScalar(0),kf.setScalar(0),If.setScalar(0),Cf.fromBufferAttribute(e,t),kf.fromBufferAttribute(e,i),If.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(Cf,s.x),o.addScaledVector(kf,s.y),o.addScaledVector(If,s.z),o}static isFrontFacing(e,t,i,r){return Ri.subVectors(i,t),mr.subVectors(e,t),Ri.cross(mr).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ri.subVectors(this.c,this.b),mr.subVectors(this.a,this.b),Ri.cross(mr).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return n.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,r=this.b,s=this.c,o,a;Ko.subVectors(r,i),Zo.subVectors(s,i),Af.subVectors(e,i);let l=Ko.dot(Af),c=Zo.dot(Af);if(l<=0&&c<=0)return t.copy(i);Ef.subVectors(e,r);let d=Ko.dot(Ef),u=Zo.dot(Ef);if(d>=0&&u<=d)return t.copy(r);let h=l*u-d*c;if(h<=0&&l>=0&&d<=0)return o=l/(l-d),t.copy(i).addScaledVector(Ko,o);Rf.subVectors(e,s);let f=Ko.dot(Rf),g=Zo.dot(Rf);if(g>=0&&f<=g)return t.copy(s);let x=f*c-l*g;if(x<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(i).addScaledVector(Zo,a);let m=d*g-f*u;if(m<=0&&u-d>=0&&f-g>=0)return X0.subVectors(s,r),a=(u-d)/(u-d+(f-g)),t.copy(r).addScaledVector(X0,a);let p=1/(m+x+h);return o=x*p,a=h*p,t.copy(i).addScaledVector(Ko,o).addScaledVector(Zo,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},p1={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},os={h:0,s:0,l:0},gd={h:0,s:0,l:0};function Pf(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Xe=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ft){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,mt.toWorkingColorSpace(this,t),this}setRGB(e,t,i,r=mt.workingColorSpace){return this.r=e,this.g=t,this.b=i,mt.toWorkingColorSpace(this,r),this}setHSL(e,t,i,r=mt.workingColorSpace){if(e=wp(e,1),t=ct(t,0,1),i=ct(i,0,1),t===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+t):i+t-i*t,o=2*i-s;this.r=Pf(o,s,e+1/3),this.g=Pf(o,s,e),this.b=Pf(o,s,e-1/3)}return mt.toWorkingColorSpace(this,r),this}setStyle(e,t=ft){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ft){let i=p1[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=_r(e.r),this.g=_r(e.g),this.b=_r(e.b),this}copyLinearToSRGB(e){return this.r=sa(e.r),this.g=sa(e.g),this.b=sa(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ft){return mt.fromWorkingColorSpace(wn.copy(this),e),Math.round(ct(wn.r*255,0,255))*65536+Math.round(ct(wn.g*255,0,255))*256+Math.round(ct(wn.b*255,0,255))}getHexString(e=ft){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=mt.workingColorSpace){mt.fromWorkingColorSpace(wn.copy(this),t);let i=wn.r,r=wn.g,s=wn.b,o=Math.max(i,r,s),a=Math.min(i,r,s),l,c,d=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=d<=.5?u/(o+a):u/(2-o-a),o){case i:l=(r-s)/u+(r<s?6:0);break;case r:l=(s-i)/u+2;break;case s:l=(i-r)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=d,e}getRGB(e,t=mt.workingColorSpace){return mt.fromWorkingColorSpace(wn.copy(this),t),e.r=wn.r,e.g=wn.g,e.b=wn.b,e}getStyle(e=ft){mt.fromWorkingColorSpace(wn.copy(this),e);let t=wn.r,i=wn.g,r=wn.b;return e!==ft?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(os),this.setHSL(os.h+e,os.s+t,os.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(os),e.getHSL(gd);let i=yl(os.h,gd.h,t),r=yl(os.s,gd.s,t),s=yl(os.l,gd.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},wn=new Xe;Xe.NAMES=p1;var Vb=0,Mn=class extends wr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Vb++}),this.uuid=fi(),this.name="",this.type="Material",this.blending=Vs,this.side=ki,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=zd,this.blendDst=Hd,this.blendEquation=ls,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Xe(0,0,0),this.blendAlpha=0,this.depthFunc=Ws,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Kf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Gs,this.stencilZFail=Gs,this.stencilZPass=Gs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Vs&&(i.blending=this.blending),this.side!==ki&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==zd&&(i.blendSrc=this.blendSrc),this.blendDst!==Hd&&(i.blendDst=this.blendDst),this.blendEquation!==ls&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Ws&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Kf&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Gs&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Gs&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Gs&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){let o=[];for(let a in s){let l=s[a];delete l.metadata,o.push(l)}return o}if(t){let s=r(e.textures),o=r(e.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},gt=class extends Mn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Xe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Vn,this.combine=xu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},yr=Wb();function Wb(){let n=new ArrayBuffer(4),e=new Float32Array(n),t=new Uint32Array(n),i=new Uint32Array(512),r=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(i[l]=0,i[l|256]=32768,r[l]=24,r[l|256]=24):c<-14?(i[l]=1024>>-c-14,i[l|256]=1024>>-c-14|32768,r[l]=-c-1,r[l|256]=-c-1):c<=15?(i[l]=c+15<<10,i[l|256]=c+15<<10|32768,r[l]=13,r[l|256]=13):c<128?(i[l]=31744,i[l|256]=64512,r[l]=24,r[l|256]=24):(i[l]=31744,i[l|256]=64512,r[l]=13,r[l|256]=13)}let s=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,d=0;for(;(c&8388608)===0;)c<<=1,d-=8388608;c&=-8388609,d+=947912704,s[l]=c|d}for(let l=1024;l<2048;++l)s[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)o[l]=l<<23;o[31]=1199570944,o[32]=2147483648;for(let l=33;l<63;++l)o[l]=2147483648+(l-32<<23);o[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(a[l]=1024);return{floatView:e,uint32View:t,baseTable:i,shiftTable:r,mantissaTable:s,exponentTable:o,offsetTable:a}}function qb(n){Math.abs(n)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),n=ct(n,-65504,65504),yr.floatView[0]=n;let e=yr.uint32View[0],t=e>>23&511;return yr.baseTable[t]+((e&8388607)>>yr.shiftTable[t])}function Xb(n){let e=n>>10;return yr.uint32View[0]=yr.mantissaTable[yr.offsetTable[e]+(n&1023)]+yr.exponentTable[e],yr.floatView[0]}var Al=class{static toHalfFloat(e){return qb(e)}static fromHalfFloat(e){return Xb(e)}},Kt=new H,xd=new Me,$b=0,qt=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:$b++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Gd,this.updateRanges=[],this.gpuType=pi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)xd.fromBufferAttribute(this,t),xd.applyMatrix3(e),this.setXY(t,xd.x,xd.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Kt.fromBufferAttribute(this,t),Kt.applyMatrix3(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Kt.fromBufferAttribute(this,t),Kt.applyMatrix4(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Kt.fromBufferAttribute(this,t),Kt.applyNormalMatrix(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Kt.fromBufferAttribute(this,t),Kt.transformDirection(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Ci(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=At(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Ci(t,this.array)),t}setX(e,t){return this.normalized&&(t=At(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Ci(t,this.array)),t}setY(e,t){return this.normalized&&(t=At(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Ci(t,this.array)),t}setZ(e,t){return this.normalized&&(t=At(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Ci(t,this.array)),t}setW(e,t){return this.normalized&&(t=At(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=At(t,this.array),i=At(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=At(t,this.array),i=At(i,this.array),r=At(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=At(t,this.array),i=At(i,this.array),r=At(r,this.array),s=At(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Gd&&(e.usage=this.usage),e}};var El=class extends qt{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Rl=class extends qt{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var qe=class extends qt{constructor(e,t,i){super(new Float32Array(e),t,i)}},Yb=0,hi=new ot,Lf=new Pt,jo=new H,Qn=new Qt,cl=new Qt,on=new H,dt=class n extends wr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Yb++}),this.uuid=fi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Mp(e)?Rl:El)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new at().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return hi.makeRotationFromQuaternion(e),this.applyMatrix4(hi),this}rotateX(e){return hi.makeRotationX(e),this.applyMatrix4(hi),this}rotateY(e){return hi.makeRotationY(e),this.applyMatrix4(hi),this}rotateZ(e){return hi.makeRotationZ(e),this.applyMatrix4(hi),this}translate(e,t,i){return hi.makeTranslation(e,t,i),this.applyMatrix4(hi),this}scale(e,t,i){return hi.makeScale(e,t,i),this.applyMatrix4(hi),this}lookAt(e){return Lf.lookAt(e),Lf.updateMatrix(),this.applyMatrix4(Lf.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(jo).negate(),this.translate(jo.x,jo.y,jo.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let r=0,s=e.length;r<s;r++){let o=e[r];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new qe(i,3))}else{let i=Math.min(e.length,t.count);for(let r=0;r<i;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Qt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){let s=t[i];Qn.setFromBufferAttribute(s),this.morphTargetsRelative?(on.addVectors(this.boundingBox.min,Qn.min),this.boundingBox.expandByPoint(on),on.addVectors(this.boundingBox.max,Qn.max),this.boundingBox.expandByPoint(on)):(this.boundingBox.expandByPoint(Qn.min),this.boundingBox.expandByPoint(Qn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Gn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new H,1/0);return}if(e){let i=this.boundingSphere.center;if(Qn.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){let a=t[s];cl.setFromBufferAttribute(a),this.morphTargetsRelative?(on.addVectors(Qn.min,cl.min),Qn.expandByPoint(on),on.addVectors(Qn.max,cl.max),Qn.expandByPoint(on)):(Qn.expandByPoint(cl.min),Qn.expandByPoint(cl.max))}Qn.getCenter(i);let r=0;for(let s=0,o=e.count;s<o;s++)on.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(on));if(t)for(let s=0,o=t.length;s<o;s++){let a=t[s],l=this.morphTargetsRelative;for(let c=0,d=a.count;c<d;c++)on.fromBufferAttribute(a,c),l&&(jo.fromBufferAttribute(e,c),on.add(jo)),r=Math.max(r,i.distanceToSquared(on))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new qt(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let A=0;A<i.count;A++)a[A]=new H,l[A]=new H;let c=new H,d=new H,u=new H,h=new Me,f=new Me,g=new Me,x=new H,m=new H;function p(A,M,_){c.fromBufferAttribute(i,A),d.fromBufferAttribute(i,M),u.fromBufferAttribute(i,_),h.fromBufferAttribute(s,A),f.fromBufferAttribute(s,M),g.fromBufferAttribute(s,_),d.sub(c),u.sub(c),f.sub(h),g.sub(h);let E=1/(f.x*g.y-g.x*f.y);isFinite(E)&&(x.copy(d).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(E),m.copy(u).multiplyScalar(f.x).addScaledVector(d,-g.x).multiplyScalar(E),a[A].add(x),a[M].add(x),a[_].add(x),l[A].add(m),l[M].add(m),l[_].add(m))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let A=0,M=b.length;A<M;++A){let _=b[A],E=_.start,C=_.count;for(let I=E,N=E+C;I<N;I+=3)p(e.getX(I+0),e.getX(I+1),e.getX(I+2))}let v=new H,y=new H,w=new H,T=new H;function S(A){w.fromBufferAttribute(r,A),T.copy(w);let M=a[A];v.copy(M),v.sub(w.multiplyScalar(w.dot(M))).normalize(),y.crossVectors(T,M);let E=y.dot(l[A])<0?-1:1;o.setXYZW(A,v.x,v.y,v.z,E)}for(let A=0,M=b.length;A<M;++A){let _=b[A],E=_.start,C=_.count;for(let I=E,N=E+C;I<N;I+=3)S(e.getX(I+0)),S(e.getX(I+1)),S(e.getX(I+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new qt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let h=0,f=i.count;h<f;h++)i.setXYZ(h,0,0,0);let r=new H,s=new H,o=new H,a=new H,l=new H,c=new H,d=new H,u=new H;if(e)for(let h=0,f=e.count;h<f;h+=3){let g=e.getX(h+0),x=e.getX(h+1),m=e.getX(h+2);r.fromBufferAttribute(t,g),s.fromBufferAttribute(t,x),o.fromBufferAttribute(t,m),d.subVectors(o,s),u.subVectors(r,s),d.cross(u),a.fromBufferAttribute(i,g),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,m),a.add(d),l.add(d),c.add(d),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let h=0,f=t.count;h<f;h+=3)r.fromBufferAttribute(t,h+0),s.fromBufferAttribute(t,h+1),o.fromBufferAttribute(t,h+2),d.subVectors(o,s),u.subVectors(r,s),d.cross(u),i.setXYZ(h+0,d.x,d.y,d.z),i.setXYZ(h+1,d.x,d.y,d.z),i.setXYZ(h+2,d.x,d.y,d.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)on.fromBufferAttribute(e,t),on.normalize(),e.setXYZ(t,on.x,on.y,on.z)}toNonIndexed(){function e(a,l){let c=a.array,d=a.itemSize,u=a.normalized,h=new c.constructor(l.length*d),f=0,g=0;for(let x=0,m=l.length;x<m;x++){a.isInterleavedBufferAttribute?f=l[x]*a.data.stride+a.offset:f=l[x]*d;for(let p=0;p<d;p++)h[g++]=c[f++]}return new qt(h,d,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,r=this.attributes;for(let a in r){let l=r[a],c=e(l,i);t.setAttribute(a,c)}let s=this.morphAttributes;for(let a in s){let l=[],c=s[a];for(let d=0,u=c.length;d<u;d++){let h=c[d],f=e(h,i);l.push(f)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let r={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],d=[];for(let u=0,h=c.length;u<h;u++){let f=c[u];d.push(f.toJSON(e.data))}d.length>0&&(r[l]=d,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let r=e.attributes;for(let c in r){let d=r[c];this.setAttribute(c,d.clone(t))}let s=e.morphAttributes;for(let c in s){let d=[],u=s[c];for(let h=0,f=u.length;h<f;h++)d.push(u[h].clone(t));this.morphAttributes[c]=d}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,d=o.length;c<d;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},$0=new ot,zs=new Ys,vd=new Gn,Y0=new H,yd=new H,bd=new H,_d=new H,Df=new H,wd=new H,K0=new H,Md=new H,it=class extends Pt{constructor(e=new dt,t=new gt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){let i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(r,e);let a=this.morphTargetInfluences;if(s&&a){wd.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let d=a[l],u=s[l];d!==0&&(Df.fromBufferAttribute(u,e),o?wd.addScaledVector(Df,d):wd.addScaledVector(Df.sub(t),d))}t.add(wd)}return t}raycast(e,t){let i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),vd.copy(i.boundingSphere),vd.applyMatrix4(s),zs.copy(e.ray).recast(e.near),!(vd.containsPoint(zs.origin)===!1&&(zs.intersectSphere(vd,Y0)===null||zs.origin.distanceToSquared(Y0)>(e.far-e.near)**2))&&($0.copy(s).invert(),zs.copy(e.ray).applyMatrix4($0),!(i.boundingBox!==null&&zs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,zs)))}_computeIntersections(e,t,i){let r,s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,d=s.attributes.uv1,u=s.attributes.normal,h=s.groups,f=s.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=h.length;g<x;g++){let m=h[g],p=o[m.materialIndex],b=Math.max(m.start,f.start),v=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let y=b,w=v;y<w;y+=3){let T=a.getX(y),S=a.getX(y+1),A=a.getX(y+2);r=Sd(this,p,e,i,c,d,u,T,S,A),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let g=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let m=g,p=x;m<p;m+=3){let b=a.getX(m),v=a.getX(m+1),y=a.getX(m+2);r=Sd(this,o,e,i,c,d,u,b,v,y),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,x=h.length;g<x;g++){let m=h[g],p=o[m.materialIndex],b=Math.max(m.start,f.start),v=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let y=b,w=v;y<w;y+=3){let T=y,S=y+1,A=y+2;r=Sd(this,p,e,i,c,d,u,T,S,A),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let g=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let m=g,p=x;m<p;m+=3){let b=m,v=m+1,y=m+2;r=Sd(this,o,e,i,c,d,u,b,v,y),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}}};function Kb(n,e,t,i,r,s,o,a){let l;if(e.side===yn?l=i.intersectTriangle(o,s,r,!0,a):l=i.intersectTriangle(r,s,o,e.side===ki,a),l===null)return null;Md.copy(a),Md.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(Md);return c<t.near||c>t.far?null:{distance:c,point:Md.clone(),object:n}}function Sd(n,e,t,i,r,s,o,a,l,c){n.getVertexPosition(a,yd),n.getVertexPosition(l,bd),n.getVertexPosition(c,_d);let d=Kb(n,e,t,i,yd,bd,_d,K0);if(d){let u=new H;vr.getBarycoord(K0,yd,bd,_d,u),r&&(d.uv=vr.getInterpolatedAttribute(r,a,l,c,u,new Me)),s&&(d.uv1=vr.getInterpolatedAttribute(s,a,l,c,u,new Me)),o&&(d.normal=vr.getInterpolatedAttribute(o,a,l,c,u,new H),d.normal.dot(i.direction)>0&&d.normal.multiplyScalar(-1));let h={a,b:l,c,normal:new H,materialIndex:0};vr.getNormal(yd,bd,_d,h.normal),d.face=h,d.barycoord=u}return d}var xn=class n extends dt{constructor(e=1,t=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};let a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let l=[],c=[],d=[],u=[],h=0,f=0;g("z","y","x",-1,-1,i,t,e,o,s,0),g("z","y","x",1,-1,i,t,-e,o,s,1),g("x","z","y",1,1,e,i,t,r,o,2),g("x","z","y",1,-1,e,i,-t,r,o,3),g("x","y","z",1,-1,e,t,i,r,s,4),g("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new qe(c,3)),this.setAttribute("normal",new qe(d,3)),this.setAttribute("uv",new qe(u,2));function g(x,m,p,b,v,y,w,T,S,A,M){let _=y/S,E=w/A,C=y/2,I=w/2,N=T/2,F=S+1,z=A+1,U=0,P=0,O=new H;for(let q=0;q<z;q++){let W=q*E-I;for(let J=0;J<F;J++){let ie=J*_-C;O[x]=ie*b,O[m]=W*v,O[p]=N,c.push(O.x,O.y,O.z),O[x]=0,O[m]=0,O[p]=T>0?1:-1,d.push(O.x,O.y,O.z),u.push(J/S),u.push(1-q/A),U+=1}}for(let q=0;q<A;q++)for(let W=0;W<S;W++){let J=h+W+F*q,ie=h+W+F*(q+1),V=h+(W+1)+F*(q+1),G=h+(W+1)+F*q;l.push(J,ie,G),l.push(ie,V,G),P+=6}a.addGroup(f,P,M),f+=P,h+=U}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function lo(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let r=n[t][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone():Array.isArray(r)?e[t][i]=r.slice():e[t][i]=r}}return e}function Tn(n){let e={};for(let t=0;t<n.length;t++){let i=lo(n[t]);for(let r in i)e[r]=i[r]}return e}function Zb(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Sp(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:mt.workingColorSpace}var m1={clone:lo,merge:Tn},jb=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Jb=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,en=class extends Mn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=jb,this.fragmentShader=Jb,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=lo(e.uniforms),this.uniformsGroups=Zb(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},Cl=class extends Pt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ot,this.projectionMatrix=new ot,this.projectionMatrixInverse=new ot,this.coordinateSystem=$i}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},as=new H,Z0=new Me,j0=new Me,Zt=class extends Cl{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=$s*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(vl*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return $s*2*Math.atan(Math.tan(vl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){as.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(as.x,as.y).multiplyScalar(-e/as.z),as.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(as.x,as.y).multiplyScalar(-e/as.z)}getViewSize(e,t){return this.getViewBounds(e,Z0,j0),t.subVectors(j0,Z0)}setViewOffset(e,t,i,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(vl*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*r/l,t-=o.offsetY*i/c,r*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Jo=-90,Qo=1,Xd=class extends Pt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Zt(Jo,Qo,e,t);r.layers=this.layers,this.add(r);let s=new Zt(Jo,Qo,e,t);s.layers=this.layers,this.add(s);let o=new Zt(Jo,Qo,e,t);o.layers=this.layers,this.add(o);let a=new Zt(Jo,Qo,e,t);a.layers=this.layers,this.add(a);let l=new Zt(Jo,Qo,e,t);l.layers=this.layers,this.add(l);let c=new Zt(Jo,Qo,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,r,s,o,a,l]=t;for(let c of t)this.remove(c);if(e===$i)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Ml)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,l,c,d]=this.children,u=e.getRenderTarget(),h=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(t,s),e.setRenderTarget(i,1,r),e.render(t,o),e.setRenderTarget(i,2,r),e.render(t,a),e.setRenderTarget(i,3,r),e.render(t,l),e.setRenderTarget(i,4,r),e.render(t,c),i.texture.generateMipmaps=x,e.setRenderTarget(i,5,r),e.render(t,d),e.setRenderTarget(u,h,f),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},kl=class extends Xt{constructor(e=[],t=so,i,r,s,o,a,l,c,d){super(e,t,i,r,s,o,a,l,c,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},$d=class extends Hn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new kl(r,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Ln}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new xn(5,5,5),s=new en({name:"CubemapFromEquirect",uniforms:lo(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:yn,blending:Rr});s.uniforms.tEquirect.value=t;let o=new it(r,s),a=t.minFilter;return t.minFilter===Li&&(t.minFilter=Ln),new Xd(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){let s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,r);e.setRenderTarget(s)}},_t=class extends Pt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Qb={type:"move"},ua=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new _t,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new _t,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new _t,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,i),p=this._getHandJoint(c,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let d=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],h=d.position.distanceTo(u.position),f=.02,g=.005;c.inputState.pinching&&h>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&h<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Qb)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new _t;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Il=class n{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Xe(e),this.density=t}clone(){return new n(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Ks=class extends Pt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Vn,this.environmentIntensity=1,this.environmentRotation=new Vn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Zs=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Gd,this.updateRanges=[],this.version=0,this.uuid=fi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=t.array[i+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=fi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=fi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Pn=new H,cs=class n{constructor(e,t,i,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)Pn.fromBufferAttribute(this,t),Pn.applyMatrix4(e),this.setXYZ(t,Pn.x,Pn.y,Pn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Pn.fromBufferAttribute(this,t),Pn.applyNormalMatrix(e),this.setXYZ(t,Pn.x,Pn.y,Pn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Pn.fromBufferAttribute(this,t),Pn.transformDirection(e),this.setXYZ(t,Pn.x,Pn.y,Pn.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=Ci(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=At(i,this.array)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=At(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=At(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=At(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=At(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Ci(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Ci(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Ci(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Ci(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=At(t,this.array),i=At(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=At(t,this.array),i=At(i,this.array),r=At(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=At(t,this.array),i=At(i,this.array),r=At(r,this.array),s=At(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return new qt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},ds=class extends Mn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Xe(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},ea,dl=new H,ta=new H,na=new H,ia=new Me,ul=new Me,g1=new ot,Td=new H,hl=new H,Ad=new H,J0=new Me,Nf=new Me,Q0=new Me,js=class extends Pt{constructor(e=new ds){if(super(),this.isSprite=!0,this.type="Sprite",ea===void 0){ea=new dt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Zs(t,5);ea.setIndex([0,1,2,0,2,3]),ea.setAttribute("position",new cs(i,3,0,!1)),ea.setAttribute("uv",new cs(i,2,3,!1))}this.geometry=ea,this.material=e,this.center=new Me(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ta.setFromMatrixScale(this.matrixWorld),g1.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),na.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ta.multiplyScalar(-na.z);let i=this.material.rotation,r,s;i!==0&&(s=Math.cos(i),r=Math.sin(i));let o=this.center;Ed(Td.set(-.5,-.5,0),na,o,ta,r,s),Ed(hl.set(.5,-.5,0),na,o,ta,r,s),Ed(Ad.set(.5,.5,0),na,o,ta,r,s),J0.set(0,0),Nf.set(1,0),Q0.set(1,1);let a=e.ray.intersectTriangle(Td,hl,Ad,!1,dl);if(a===null&&(Ed(hl.set(-.5,.5,0),na,o,ta,r,s),Nf.set(0,1),a=e.ray.intersectTriangle(Td,Ad,hl,!1,dl),a===null))return;let l=e.ray.origin.distanceTo(dl);l<e.near||l>e.far||t.push({distance:l,point:dl.clone(),uv:vr.getInterpolation(dl,Td,hl,Ad,J0,Nf,Q0,new Me),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function Ed(n,e,t,i,r,s){ia.subVectors(n,t).addScalar(.5).multiply(i),r!==void 0?(ul.x=s*ia.x-r*ia.y,ul.y=r*ia.x+s*ia.y):ul.copy(ia),n.copy(e),n.x+=ul.x,n.y+=ul.y,n.applyMatrix4(g1)}var eg=new H,tg=new bt,ng=new bt,e2=new H,ig=new ot,Rd=new H,Bf=new Gn,rg=new ot,Uf=new Ys,Pl=class extends it{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=qf,this.bindMatrix=new ot,this.bindMatrixInverse=new ot,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Qt),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,Rd),this.boundingBox.expandByPoint(Rd)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Gn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,Rd),this.boundingSphere.expandByPoint(Rd)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let i=this.material,r=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Bf.copy(this.boundingSphere),Bf.applyMatrix4(r),e.ray.intersectsSphere(Bf)!==!1&&(rg.copy(r).invert(),Uf.copy(e.ray).applyMatrix4(rg),!(this.boundingBox!==null&&Uf.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Uf)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new bt,t=this.geometry.attributes.skinWeight;for(let i=0,r=t.count;i<r;i++){e.fromBufferAttribute(t,i);let s=1/e.manhattanLength();s!==1/0?e.multiplyScalar(s):e.set(1,0,0,0),t.setXYZW(i,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===qf?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Jg?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let i=this.skeleton,r=this.geometry;tg.fromBufferAttribute(r.attributes.skinIndex,e),ng.fromBufferAttribute(r.attributes.skinWeight,e),eg.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let s=0;s<4;s++){let o=ng.getComponent(s);if(o!==0){let a=tg.getComponent(s);ig.multiplyMatrices(i.bones[a].matrixWorld,i.boneInverses[a]),t.addScaledVector(e2.copy(eg).applyMatrix4(ig),o)}}return t.applyMatrix4(this.bindMatrixInverse)}},ha=class extends Pt{constructor(){super(),this.isBone=!0,this.type="Bone"}},Js=class extends Xt{constructor(e=null,t=1,i=1,r,s,o,a,l,c=mn,d=mn,u,h){super(null,o,a,l,c,d,r,s,u,h),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},sg=new ot,t2=new ot,Ll=class n{constructor(e=[],t=[]){this.uuid=fi(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,r=this.bones.length;i<r;i++)this.boneInverses.push(new ot)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let i=new ot;this.bones[e]&&i.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&i.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let e=this.bones,t=this.boneInverses,i=this.boneMatrices,r=this.boneTexture;for(let s=0,o=e.length;s<o;s++){let a=e[s]?e[s].matrixWorld:t2;sg.multiplyMatrices(a,t[s]),sg.toArray(i,s*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new n(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let i=new Js(t,e,e,Nn,pi);return i.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=i,this}getBoneByName(e){for(let t=0,i=this.bones.length;t<i;t++){let r=this.bones[t];if(r.name===e)return r}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let i=0,r=e.bones.length;i<r;i++){let s=e.bones[i],o=t[s];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",s),o=new ha),this.bones.push(o),this.boneInverses.push(new ot().fromArray(e.boneInverses[i]))}return this.init(),this}toJSON(){let e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,i=this.boneInverses;for(let r=0,s=t.length;r<s;r++){let o=t[r];e.bones.push(o.uuid);let a=i[r];e.boneInverses.push(a.toArray())}return e}},us=class extends qt{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ra=new ot,og=new ot,Cd=[],ag=new Qt,n2=new ot,fl=new it,pl=new Gn,Dl=class extends it{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new us(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,n2)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Qt),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,ra),ag.copy(e.boundingBox).applyMatrix4(ra),this.boundingBox.union(ag)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Gn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,ra),pl.copy(e.boundingSphere).applyMatrix4(ra),this.boundingSphere.union(pl)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=i.length+1,o=e*s+1;for(let a=0;a<i.length;a++)i[a]=r[o+a]}raycast(e,t){let i=this.matrixWorld,r=this.count;if(fl.geometry=this.geometry,fl.material=this.material,fl.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),pl.copy(this.boundingSphere),pl.applyMatrix4(i),e.ray.intersectsSphere(pl)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,ra),og.multiplyMatrices(i,ra),fl.matrixWorld=og,fl.raycast(e,Cd);for(let o=0,a=Cd.length;o<a;o++){let l=Cd[o];l.instanceId=s,l.object=this,t.push(l)}Cd.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new us(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let i=t.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new Js(new Float32Array(r*this.count),r,this.count,Mu,pi));let s=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=r*e;s[l]=a,s.set(i,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Ff=new H,i2=new H,r2=new at,qi=class{constructor(e=new H(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let r=Ff.subVectors(i,t).cross(i2.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(Ff),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(i,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||r2.getNormalMatrix(e),r=this.coplanarPoint(Ff).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Hs=new Gn,kd=new H,fa=class{constructor(e=new qi,t=new qi,i=new qi,r=new qi,s=new qi,o=new qi){this.planes=[e,t,i,r,s,o]}set(e,t,i,r,s,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=$i){let i=this.planes,r=e.elements,s=r[0],o=r[1],a=r[2],l=r[3],c=r[4],d=r[5],u=r[6],h=r[7],f=r[8],g=r[9],x=r[10],m=r[11],p=r[12],b=r[13],v=r[14],y=r[15];if(i[0].setComponents(l-s,h-c,m-f,y-p).normalize(),i[1].setComponents(l+s,h+c,m+f,y+p).normalize(),i[2].setComponents(l+o,h+d,m+g,y+b).normalize(),i[3].setComponents(l-o,h-d,m-g,y-b).normalize(),i[4].setComponents(l-a,h-u,m-x,y-v).normalize(),t===$i)i[5].setComponents(l+a,h+u,m+x,y+v).normalize();else if(t===Ml)i[5].setComponents(a,u,x,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Hs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Hs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Hs)}intersectsSprite(e){return Hs.center.set(0,0,0),Hs.radius=.7071067811865476,Hs.applyMatrix4(e.matrixWorld),this.intersectsSphere(Hs)}intersectsSphere(e){let t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let r=t[i];if(kd.x=r.normal.x>0?e.max.x:e.min.x,kd.y=r.normal.y>0?e.max.y:e.min.y,kd.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(kd)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var pa=class extends Mn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Xe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Yd=new H,Kd=new H,lg=new ot,ml=new Ys,Id=new Gn,Of=new H,cg=new H,Qs=class extends Pt{constructor(e=new dt,t=new pa){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let r=1,s=t.count;r<s;r++)Yd.fromBufferAttribute(t,r-1),Kd.fromBufferAttribute(t,r),i[r]=i[r-1],i[r]+=Yd.distanceTo(Kd);e.setAttribute("lineDistance",new qe(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let i=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Id.copy(i.boundingSphere),Id.applyMatrix4(r),Id.radius+=s,e.ray.intersectsSphere(Id)===!1)return;lg.copy(r).invert(),ml.copy(e.ray).applyMatrix4(lg);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,d=i.index,h=i.attributes.position;if(d!==null){let f=Math.max(0,o.start),g=Math.min(d.count,o.start+o.count);for(let x=f,m=g-1;x<m;x+=c){let p=d.getX(x),b=d.getX(x+1),v=Pd(this,e,ml,l,p,b,x);v&&t.push(v)}if(this.isLineLoop){let x=d.getX(g-1),m=d.getX(f),p=Pd(this,e,ml,l,x,m,g-1);p&&t.push(p)}}else{let f=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let x=f,m=g-1;x<m;x+=c){let p=Pd(this,e,ml,l,x,x+1,x);p&&t.push(p)}if(this.isLineLoop){let x=Pd(this,e,ml,l,g-1,f,g-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function Pd(n,e,t,i,r,s,o){let a=n.geometry.attributes.position;if(Yd.fromBufferAttribute(a,r),Kd.fromBufferAttribute(a,s),t.distanceSqToSegment(Yd,Kd,Of,cg)>i)return;Of.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(Of);if(!(c<e.near||c>e.far))return{distance:c,point:cg.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}var dg=new H,ug=new H,Nl=class extends Qs{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let r=0,s=t.count;r<s;r+=2)dg.fromBufferAttribute(t,r),ug.fromBufferAttribute(t,r+1),i[r]=r===0?0:i[r-1],i[r+1]=i[r]+dg.distanceTo(ug);e.setAttribute("lineDistance",new qe(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Bl=class extends Qs{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Ii=class extends Mn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Xe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},hg=new ot,Zf=new Ys,Ld=new Gn,Dd=new H,Yi=class extends Pt{constructor(e=new dt,t=new Ii){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let i=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Ld.copy(i.boundingSphere),Ld.applyMatrix4(r),Ld.radius+=s,e.ray.intersectsSphere(Ld)===!1)return;hg.copy(r).invert(),Zf.copy(e.ray).applyMatrix4(hg);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,u=i.attributes.position;if(c!==null){let h=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let g=h,x=f;g<x;g++){let m=c.getX(g);Dd.fromBufferAttribute(u,m),fg(Dd,m,l,r,e,t,this)}}else{let h=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let g=h,x=f;g<x;g++)Dd.fromBufferAttribute(u,g),fg(Dd,g,l,r,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function fg(n,e,t,i,r,s,o){let a=Zf.distanceSqToPoint(n);if(a<t){let l=new H;Zf.closestPointToPoint(n,l),l.applyMatrix4(i);let c=r.ray.origin.distanceTo(l);if(c<r.near||c>r.far)return;s.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var ei=class extends Xt{constructor(e,t,i,r,s,o,a,l,c){super(e,t,i,r,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},eo=class extends Xt{constructor(e,t,i=fs,r,s,o,a=mn,l=mn,c,d=la){if(d!==la&&d!==wa)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");super(null,r,s,o,a,l,d,i,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new da(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},ti=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,r=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),s+=i.distanceTo(r),t.push(s),r=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),r=0,s=i.length,o;t?o=t:o=e*i[s-1];let a=0,l=s-1,c;for(;a<=l;)if(r=Math.floor(a+(l-a)/2),c=i[r]-o,c<0)a=r+1;else if(c>0)l=r-1;else{l=r;break}if(r=l,i[r]===o)return r/(s-1);let d=i[r],h=i[r+1]-d,f=(o-d)/h;return(r+f)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);let o=this.getPoint(r),a=this.getPoint(s),l=t||(o.isVector2?new Me:new H);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new H,r=[],s=[],o=[],a=new H,l=new ot;for(let f=0;f<=e;f++){let g=f/e;r[f]=this.getTangentAt(g,new H)}s[0]=new H,o[0]=new H;let c=Number.MAX_VALUE,d=Math.abs(r[0].x),u=Math.abs(r[0].y),h=Math.abs(r[0].z);d<=c&&(c=d,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),h<=c&&i.set(0,0,1),a.crossVectors(r[0],i).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let f=1;f<=e;f++){if(s[f]=s[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(r[f-1],r[f]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(ct(r[f-1].dot(r[f]),-1,1));s[f].applyMatrix4(l.makeRotationAxis(a,g))}o[f].crossVectors(r[f],s[f])}if(t===!0){let f=Math.acos(ct(s[0].dot(s[e]),-1,1));f/=e,r[0].dot(a.crossVectors(s[0],s[e]))>0&&(f=-f);for(let g=1;g<=e;g++)s[g].applyMatrix4(l.makeRotationAxis(r[g],f*g)),o[g].crossVectors(r[g],s[g])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},ma=class extends ti{constructor(e=0,t=0,i=1,r=1,s=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new Me){let i=t,r=Math.PI*2,s=this.aEndAngle-this.aStartAngle,o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);let a=this.aStartAngle+e*s,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let d=Math.cos(this.aRotation),u=Math.sin(this.aRotation),h=l-this.aX,f=c-this.aY;l=h*d-f*u+this.aX,c=h*u+f*d+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Zd=class extends ma{constructor(e,t,i,r,s,o){super(e,t,i,i,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Tp(){let n=0,e=0,t=0,i=0;function r(s,o,a,l){n=s,e=a,t=-3*s+3*o-2*a-l,i=2*s-2*o+a+l}return{initCatmullRom:function(s,o,a,l,c){r(o,a,c*(a-s),c*(l-o))},initNonuniformCatmullRom:function(s,o,a,l,c,d,u){let h=(o-s)/c-(a-s)/(c+d)+(a-o)/d,f=(a-o)/d-(l-o)/(d+u)+(l-a)/u;h*=d,f*=d,r(o,a,h,f)},calc:function(s){let o=s*s,a=o*s;return n+e*s+t*o+i*a}}}var Nd=new H,zf=new Tp,Hf=new Tp,Gf=new Tp,Ki=class extends ti{constructor(e=[],t=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=r}getPoint(e,t=new H){let i=t,r=this.points,s=r.length,o=(s-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let c,d;this.closed||a>0?c=r[(a-1)%s]:(Nd.subVectors(r[0],r[1]).add(r[0]),c=Nd);let u=r[a%s],h=r[(a+1)%s];if(this.closed||a+2<s?d=r[(a+2)%s]:(Nd.subVectors(r[s-1],r[s-2]).add(r[s-1]),d=Nd),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(u),f),x=Math.pow(u.distanceToSquared(h),f),m=Math.pow(h.distanceToSquared(d),f);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),zf.initNonuniformCatmullRom(c.x,u.x,h.x,d.x,g,x,m),Hf.initNonuniformCatmullRom(c.y,u.y,h.y,d.y,g,x,m),Gf.initNonuniformCatmullRom(c.z,u.z,h.z,d.z,g,x,m)}else this.curveType==="catmullrom"&&(zf.initCatmullRom(c.x,u.x,h.x,d.x,this.tension),Hf.initCatmullRom(c.y,u.y,h.y,d.y,this.tension),Gf.initCatmullRom(c.z,u.z,h.z,d.z,this.tension));return i.set(zf.calc(l),Hf.calc(l),Gf.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new H().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function pg(n,e,t,i,r){let s=(i-e)*.5,o=(r-t)*.5,a=n*n,l=n*a;return(2*t-2*i+s+o)*l+(-3*t+3*i-2*s-o)*a+s*n+t}function s2(n,e){let t=1-n;return t*t*e}function o2(n,e){return 2*(1-n)*n*e}function a2(n,e){return n*n*e}function bl(n,e,t,i){return s2(n,e)+o2(n,t)+a2(n,i)}function l2(n,e){let t=1-n;return t*t*t*e}function c2(n,e){let t=1-n;return 3*t*t*n*e}function d2(n,e){return 3*(1-n)*n*n*e}function u2(n,e){return n*n*n*e}function _l(n,e,t,i,r){return l2(n,e)+c2(n,t)+d2(n,i)+u2(n,r)}var Ul=class extends ti{constructor(e=new Me,t=new Me,i=new Me,r=new Me){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new Me){let i=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(_l(e,r.x,s.x,o.x,a.x),_l(e,r.y,s.y,o.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},jd=class extends ti{constructor(e=new H,t=new H,i=new H,r=new H){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new H){let i=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(_l(e,r.x,s.x,o.x,a.x),_l(e,r.y,s.y,o.y,a.y),_l(e,r.z,s.z,o.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Fl=class extends ti{constructor(e=new Me,t=new Me){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Me){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Me){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Jd=class extends ti{constructor(e=new H,t=new H){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new H){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new H){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ol=class extends ti{constructor(e=new Me,t=new Me,i=new Me){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new Me){let i=t,r=this.v0,s=this.v1,o=this.v2;return i.set(bl(e,r.x,s.x,o.x),bl(e,r.y,s.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},zl=class extends ti{constructor(e=new H,t=new H,i=new H){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new H){let i=t,r=this.v0,s=this.v1,o=this.v2;return i.set(bl(e,r.x,s.x,o.x),bl(e,r.y,s.y,o.y),bl(e,r.z,s.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Hl=class extends ti{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Me){let i=t,r=this.points,s=(r.length-1)*e,o=Math.floor(s),a=s-o,l=r[o===0?o:o-1],c=r[o],d=r[o>r.length-2?r.length-1:o+1],u=r[o>r.length-3?r.length-1:o+2];return i.set(pg(a,l.x,c.x,d.x,u.x),pg(a,l.y,c.y,d.y,u.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new Me().fromArray(r))}return this}},Qd=Object.freeze({__proto__:null,ArcCurve:Zd,CatmullRomCurve3:Ki,CubicBezierCurve:Ul,CubicBezierCurve3:jd,EllipseCurve:ma,LineCurve:Fl,LineCurve3:Jd,QuadraticBezierCurve:Ol,QuadraticBezierCurve3:zl,SplineCurve:Hl}),eu=class extends ti{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Qd[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),r=this.getCurveLengths(),s=0;for(;s<r.length;){if(r[s]>=i){let o=r[s]-i,a=this.curves[s],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,r=this.curves.length;i<r;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let r=0,s=this.curves;r<s.length;r++){let o=s[r],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let d=l[c];i&&i.equals(d)||(t.push(d),i=d)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let r=e.curves[t];this.curves.push(new Qd[r.type]().fromJSON(r))}return this}},Gl=class extends eu{constructor(e){super(),this.type="Path",this.currentPoint=new Me,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new Fl(this.currentPoint.clone(),new Me(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,r){let s=new Ol(this.currentPoint.clone(),new Me(e,t),new Me(i,r));return this.curves.push(s),this.currentPoint.set(i,r),this}bezierCurveTo(e,t,i,r,s,o){let a=new Ul(this.currentPoint.clone(),new Me(e,t),new Me(i,r),new Me(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new Hl(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,r,s,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,i,r,s,o),this}absarc(e,t,i,r,s,o){return this.absellipse(e,t,i,i,r,s,o),this}ellipse(e,t,i,r,s,o,a,l){let c=this.currentPoint.x,d=this.currentPoint.y;return this.absellipse(e+c,t+d,i,r,s,o,a,l),this}absellipse(e,t,i,r,s,o,a,l){let c=new ma(e,t,i,r,s,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let d=c.getPoint(1);return this.currentPoint.copy(d),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Mr=class n extends dt{constructor(e=[new Me(0,-.5),new Me(.5,0),new Me(0,.5)],t=12,i=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:r},t=Math.floor(t),r=ct(r,0,Math.PI*2);let s=[],o=[],a=[],l=[],c=[],d=1/t,u=new H,h=new Me,f=new H,g=new H,x=new H,m=0,p=0;for(let b=0;b<=e.length-1;b++)switch(b){case 0:m=e[b+1].x-e[b].x,p=e[b+1].y-e[b].y,f.x=p*1,f.y=-m,f.z=p*0,x.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case e.length-1:l.push(x.x,x.y,x.z);break;default:m=e[b+1].x-e[b].x,p=e[b+1].y-e[b].y,f.x=p*1,f.y=-m,f.z=p*0,g.copy(f),f.x+=x.x,f.y+=x.y,f.z+=x.z,f.normalize(),l.push(f.x,f.y,f.z),x.copy(g)}for(let b=0;b<=t;b++){let v=i+b*d*r,y=Math.sin(v),w=Math.cos(v);for(let T=0;T<=e.length-1;T++){u.x=e[T].x*y,u.y=e[T].y,u.z=e[T].x*w,o.push(u.x,u.y,u.z),h.x=b/t,h.y=T/(e.length-1),a.push(h.x,h.y);let S=l[3*T+0]*y,A=l[3*T+1],M=l[3*T+0]*w;c.push(S,A,M)}}for(let b=0;b<t;b++)for(let v=0;v<e.length-1;v++){let y=v+b*e.length,w=y,T=y+e.length,S=y+e.length+1,A=y+1;s.push(w,T,A),s.push(S,A,T)}this.setIndex(s),this.setAttribute("position",new qe(o,3)),this.setAttribute("uv",new qe(a,2)),this.setAttribute("normal",new qe(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}};var Vl=class n extends dt{constructor(e=1,t=32,i=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:r},t=Math.max(3,t);let s=[],o=[],a=[],l=[],c=new H,d=new Me;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,h=3;u<=t;u++,h+=3){let f=i+u/t*r;c.x=e*Math.cos(f),c.y=e*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),d.x=(o[h]/e+1)/2,d.y=(o[h+1]/e+1)/2,l.push(d.x,d.y)}for(let u=1;u<=t;u++)s.push(u,u+1,0);this.setIndex(s),this.setAttribute("position",new qe(o,3)),this.setAttribute("normal",new qe(a,3)),this.setAttribute("uv",new qe(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Sn=class n extends dt{constructor(e=1,t=1,i=1,r=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};let c=this;r=Math.floor(r),s=Math.floor(s);let d=[],u=[],h=[],f=[],g=0,x=[],m=i/2,p=0;b(),o===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(d),this.setAttribute("position",new qe(u,3)),this.setAttribute("normal",new qe(h,3)),this.setAttribute("uv",new qe(f,2));function b(){let y=new H,w=new H,T=0,S=(t-e)/i;for(let A=0;A<=s;A++){let M=[],_=A/s,E=_*(t-e)+e;for(let C=0;C<=r;C++){let I=C/r,N=I*l+a,F=Math.sin(N),z=Math.cos(N);w.x=E*F,w.y=-_*i+m,w.z=E*z,u.push(w.x,w.y,w.z),y.set(F,S,z).normalize(),h.push(y.x,y.y,y.z),f.push(I,1-_),M.push(g++)}x.push(M)}for(let A=0;A<r;A++)for(let M=0;M<s;M++){let _=x[M][A],E=x[M+1][A],C=x[M+1][A+1],I=x[M][A+1];(e>0||M!==0)&&(d.push(_,E,I),T+=3),(t>0||M!==s-1)&&(d.push(E,C,I),T+=3)}c.addGroup(p,T,0),p+=T}function v(y){let w=g,T=new Me,S=new H,A=0,M=y===!0?e:t,_=y===!0?1:-1;for(let C=1;C<=r;C++)u.push(0,m*_,0),h.push(0,_,0),f.push(.5,.5),g++;let E=g;for(let C=0;C<=r;C++){let N=C/r*l+a,F=Math.cos(N),z=Math.sin(N);S.x=M*z,S.y=m*_,S.z=M*F,u.push(S.x,S.y,S.z),h.push(0,_,0),T.x=F*.5+.5,T.y=z*.5*_+.5,f.push(T.x,T.y),g++}for(let C=0;C<r;C++){let I=w+C,N=E+C;y===!0?d.push(N,N+1,I):d.push(N+1,N,I),A+=3}c.addGroup(p,A,y===!0?1:2),p+=A}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Wl=class n extends dt{constructor(e=[],t=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:r};let s=[],o=[];a(r),c(i),d(),this.setAttribute("position",new qe(s,3)),this.setAttribute("normal",new qe(s.slice(),3)),this.setAttribute("uv",new qe(o,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function a(b){let v=new H,y=new H,w=new H;for(let T=0;T<t.length;T+=3)f(t[T+0],v),f(t[T+1],y),f(t[T+2],w),l(v,y,w,b)}function l(b,v,y,w){let T=w+1,S=[];for(let A=0;A<=T;A++){S[A]=[];let M=b.clone().lerp(y,A/T),_=v.clone().lerp(y,A/T),E=T-A;for(let C=0;C<=E;C++)C===0&&A===T?S[A][C]=M:S[A][C]=M.clone().lerp(_,C/E)}for(let A=0;A<T;A++)for(let M=0;M<2*(T-A)-1;M++){let _=Math.floor(M/2);M%2===0?(h(S[A][_+1]),h(S[A+1][_]),h(S[A][_])):(h(S[A][_+1]),h(S[A+1][_+1]),h(S[A+1][_]))}}function c(b){let v=new H;for(let y=0;y<s.length;y+=3)v.x=s[y+0],v.y=s[y+1],v.z=s[y+2],v.normalize().multiplyScalar(b),s[y+0]=v.x,s[y+1]=v.y,s[y+2]=v.z}function d(){let b=new H;for(let v=0;v<s.length;v+=3){b.x=s[v+0],b.y=s[v+1],b.z=s[v+2];let y=m(b)/2/Math.PI+.5,w=p(b)/Math.PI+.5;o.push(y,1-w)}g(),u()}function u(){for(let b=0;b<o.length;b+=6){let v=o[b+0],y=o[b+2],w=o[b+4],T=Math.max(v,y,w),S=Math.min(v,y,w);T>.9&&S<.1&&(v<.2&&(o[b+0]+=1),y<.2&&(o[b+2]+=1),w<.2&&(o[b+4]+=1))}}function h(b){s.push(b.x,b.y,b.z)}function f(b,v){let y=b*3;v.x=e[y+0],v.y=e[y+1],v.z=e[y+2]}function g(){let b=new H,v=new H,y=new H,w=new H,T=new Me,S=new Me,A=new Me;for(let M=0,_=0;M<s.length;M+=9,_+=6){b.set(s[M+0],s[M+1],s[M+2]),v.set(s[M+3],s[M+4],s[M+5]),y.set(s[M+6],s[M+7],s[M+8]),T.set(o[_+0],o[_+1]),S.set(o[_+2],o[_+3]),A.set(o[_+4],o[_+5]),w.copy(b).add(v).add(y).divideScalar(3);let E=m(w);x(T,_+0,b,E),x(S,_+2,v,E),x(A,_+4,y,E)}}function x(b,v,y,w){w<0&&b.x===1&&(o[v]=b.x-1),y.x===0&&y.z===0&&(o[v]=w/2/Math.PI+.5)}function m(b){return Math.atan2(b.z,-b.x)}function p(b){return Math.atan2(-b.y,Math.sqrt(b.x*b.x+b.z*b.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.details)}},ql=class n extends Wl{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,r=1/i,s=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-i,0,-r,i,0,r,-i,0,r,i,-r,-i,0,-r,i,0,r,-i,0,r,i,0,-i,0,-r,i,0,-r,-i,0,r,i,0,r],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(s,o,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}};var hs=class extends Gl{constructor(e){super(e),this.uuid=fi(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,r=this.holes.length;i<r;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let r=e.holes[t];this.holes.push(new Gl().fromJSON(r))}return this}};function h2(n,e,t=2){let i=e&&e.length,r=i?e[0]*t:n.length,s=x1(n,0,r,t,!0),o=[];if(!s||s.next===s.prev)return o;let a,l,c;if(i&&(s=x2(n,e,s,t)),n.length>80*t){a=1/0,l=1/0;let d=-1/0,u=-1/0;for(let h=t;h<r;h+=t){let f=n[h],g=n[h+1];f<a&&(a=f),g<l&&(l=g),f>d&&(d=f),g>u&&(u=g)}c=Math.max(d-a,u-l),c=c!==0?32767/c:0}return Xl(s,o,t,a,l,c,0),o}function x1(n,e,t,i,r){let s;if(r===R2(n,e,t,i)>0)for(let o=e;o<t;o+=i)s=mg(o/i|0,n[o],n[o+1],s);else for(let o=t-i;o>=e;o-=i)s=mg(o/i|0,n[o],n[o+1],s);return s&&ga(s,s.next)&&(Yl(s),s=s.next),s}function to(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(ga(t,t.next)||Ot(t.prev,t,t.next)===0)){if(Yl(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function Xl(n,e,t,i,r,s,o){if(!n)return;!o&&s&&w2(n,i,r,s);let a=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(s?p2(n,i,r,s):f2(n)){e.push(l.i,n.i,c.i),Yl(n),n=c.next,a=c.next;continue}if(n=c,n===a){o?o===1?(n=m2(to(n),e),Xl(n,e,t,i,r,s,2)):o===2&&g2(n,e,t,i,r,s):Xl(to(n),e,t,i,r,s,1);break}}}function f2(n){let e=n.prev,t=n,i=n.next;if(Ot(e,t,i)>=0)return!1;let r=e.x,s=t.x,o=i.x,a=e.y,l=t.y,c=i.y,d=Math.min(r,s,o),u=Math.min(a,l,c),h=Math.max(r,s,o),f=Math.max(a,l,c),g=i.next;for(;g!==e;){if(g.x>=d&&g.x<=h&&g.y>=u&&g.y<=f&&xl(r,a,s,l,o,c,g.x,g.y)&&Ot(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function p2(n,e,t,i){let r=n.prev,s=n,o=n.next;if(Ot(r,s,o)>=0)return!1;let a=r.x,l=s.x,c=o.x,d=r.y,u=s.y,h=o.y,f=Math.min(a,l,c),g=Math.min(d,u,h),x=Math.max(a,l,c),m=Math.max(d,u,h),p=jf(f,g,e,t,i),b=jf(x,m,e,t,i),v=n.prevZ,y=n.nextZ;for(;v&&v.z>=p&&y&&y.z<=b;){if(v.x>=f&&v.x<=x&&v.y>=g&&v.y<=m&&v!==r&&v!==o&&xl(a,d,l,u,c,h,v.x,v.y)&&Ot(v.prev,v,v.next)>=0||(v=v.prevZ,y.x>=f&&y.x<=x&&y.y>=g&&y.y<=m&&y!==r&&y!==o&&xl(a,d,l,u,c,h,y.x,y.y)&&Ot(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;v&&v.z>=p;){if(v.x>=f&&v.x<=x&&v.y>=g&&v.y<=m&&v!==r&&v!==o&&xl(a,d,l,u,c,h,v.x,v.y)&&Ot(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;y&&y.z<=b;){if(y.x>=f&&y.x<=x&&y.y>=g&&y.y<=m&&y!==r&&y!==o&&xl(a,d,l,u,c,h,y.x,y.y)&&Ot(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function m2(n,e){let t=n;do{let i=t.prev,r=t.next.next;!ga(i,r)&&y1(i,t,t.next,r)&&$l(i,r)&&$l(r,i)&&(e.push(i.i,t.i,r.i),Yl(t),Yl(t.next),t=n=r),t=t.next}while(t!==n);return to(t)}function g2(n,e,t,i,r,s){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&T2(o,a)){let l=b1(o,a);o=to(o,o.next),l=to(l,l.next),Xl(o,e,t,i,r,s,0),Xl(l,e,t,i,r,s,0);return}a=a.next}o=o.next}while(o!==n)}function x2(n,e,t,i){let r=[];for(let s=0,o=e.length;s<o;s++){let a=e[s]*i,l=s<o-1?e[s+1]*i:n.length,c=x1(n,a,l,i,!1);c===c.next&&(c.steiner=!0),r.push(S2(c))}r.sort(v2);for(let s=0;s<r.length;s++)t=y2(r[s],t);return t}function v2(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),r=(e.next.y-e.y)/(e.next.x-e.x);t=i-r}return t}function y2(n,e){let t=b2(n,e);if(!t)return e;let i=b1(t,n);return to(i,i.next),to(t,t.next)}function b2(n,e){let t=e,i=n.x,r=n.y,s=-1/0,o;if(ga(n,t))return t;do{if(ga(n,t.next))return t.next;if(r<=t.y&&r>=t.next.y&&t.next.y!==t.y){let u=t.x+(r-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=i&&u>s&&(s=u,o=t.x<t.next.x?t:t.next,u===i))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,l=o.x,c=o.y,d=1/0;t=o;do{if(i>=t.x&&t.x>=l&&i!==t.x&&v1(r<c?i:s,r,l,c,r<c?s:i,r,t.x,t.y)){let u=Math.abs(r-t.y)/(i-t.x);$l(t,n)&&(u<d||u===d&&(t.x>o.x||t.x===o.x&&_2(o,t)))&&(o=t,d=u)}t=t.next}while(t!==a);return o}function _2(n,e){return Ot(n.prev,n,e.prev)<0&&Ot(e.next,n,n.next)<0}function w2(n,e,t,i){let r=n;do r.z===0&&(r.z=jf(r.x,r.y,e,t,i)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==n);r.prevZ.nextZ=null,r.prevZ=null,M2(r)}function M2(n){let e,t=1;do{let i=n,r;n=null;let s=null;for(e=0;i;){e++;let o=i,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||i.z<=o.z)?(r=i,i=i.nextZ,a--):(r=o,o=o.nextZ,l--),s?s.nextZ=r:n=r,r.prevZ=s,s=r;i=o}s.nextZ=null,t*=2}while(e>1);return n}function jf(n,e,t,i,r){return n=(n-t)*r|0,e=(e-i)*r|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function S2(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function v1(n,e,t,i,r,s,o,a){return(r-o)*(e-a)>=(n-o)*(s-a)&&(n-o)*(i-a)>=(t-o)*(e-a)&&(t-o)*(s-a)>=(r-o)*(i-a)}function xl(n,e,t,i,r,s,o,a){return!(n===o&&e===a)&&v1(n,e,t,i,r,s,o,a)}function T2(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!A2(n,e)&&($l(n,e)&&$l(e,n)&&E2(n,e)&&(Ot(n.prev,n,e.prev)||Ot(n,e.prev,e))||ga(n,e)&&Ot(n.prev,n,n.next)>0&&Ot(e.prev,e,e.next)>0)}function Ot(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function ga(n,e){return n.x===e.x&&n.y===e.y}function y1(n,e,t,i){let r=Ud(Ot(n,e,t)),s=Ud(Ot(n,e,i)),o=Ud(Ot(t,i,n)),a=Ud(Ot(t,i,e));return!!(r!==s&&o!==a||r===0&&Bd(n,t,e)||s===0&&Bd(n,i,e)||o===0&&Bd(t,n,i)||a===0&&Bd(t,e,i))}function Bd(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function Ud(n){return n>0?1:n<0?-1:0}function A2(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&y1(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function $l(n,e){return Ot(n.prev,n,n.next)<0?Ot(n,e,n.next)>=0&&Ot(n,n.prev,e)>=0:Ot(n,e,n.prev)<0||Ot(n,n.next,e)<0}function E2(n,e){let t=n,i=!1,r=(n.x+e.x)/2,s=(n.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&r<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function b1(n,e){let t=Jf(n.i,n.x,n.y),i=Jf(e.i,e.x,e.y),r=n.next,s=e.prev;return n.next=e,e.prev=n,t.next=r,r.prev=t,i.next=t,t.prev=i,s.next=i,i.prev=s,i}function mg(n,e,t,i){let r=Jf(n,e,t);return i?(r.next=i.next,r.prev=i,i.next.prev=r,i.next=r):(r.prev=r,r.next=r),r}function Yl(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Jf(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function R2(n,e,t,i){let r=0;for(let s=e,o=t-i;s<t;s+=i)r+=(n[o]-n[s])*(n[s+1]+n[o+1]),o=s;return r}var Qf=class{static triangulate(e,t,i=2){return h2(e,t,i)}},oa=class n{static area(e){let t=e.length,i=0;for(let r=t-1,s=0;s<t;r=s++)i+=e[r].x*e[s].y-e[s].x*e[r].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],r=[],s=[];gg(e),xg(i,e);let o=e.length;t.forEach(gg);for(let l=0;l<t.length;l++)r.push(o),o+=t[l].length,xg(i,t[l]);let a=Qf.triangulate(i,r);for(let l=0;l<a.length;l+=3)s.push(a.slice(l,l+3));return s}};function gg(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function xg(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var Kl=class n extends dt{constructor(e=new hs([new Me(.5,.5),new Me(-.5,.5),new Me(-.5,-.5),new Me(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,r=[],s=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new qe(r,3)),this.setAttribute("uv",new qe(s,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,d=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,h=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:f-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,b=t.UVGenerator!==void 0?t.UVGenerator:C2,v,y=!1,w,T,S,A;p&&(v=p.getSpacedPoints(d),y=!0,h=!1,w=p.computeFrenetFrames(d,!1),T=new H,S=new H,A=new H),h||(m=0,f=0,g=0,x=0);let M=a.extractPoints(c),_=M.shape,E=M.holes;if(!oa.isClockWise(_)){_=_.reverse();for(let K=0,ae=E.length;K<ae;K++){let X=E[K];oa.isClockWise(X)&&(E[K]=X.reverse())}}function I(K){let X=10000000000000001e-36,ee=K[0];for(let oe=1;oe<=K.length;oe++){let L=oe%K.length,R=K[L],j=R.x-ee.x,le=R.y-ee.y,B=j*j+le*le,$=Math.max(Math.abs(R.x),Math.abs(R.y),Math.abs(ee.x),Math.abs(ee.y)),fe=X*$*$;if(B<=fe){K.splice(L,1),oe--;continue}ee=R}}I(_),E.forEach(I);let N=E.length,F=_;for(let K=0;K<N;K++){let ae=E[K];_=_.concat(ae)}function z(K,ae,X){return ae||console.error("THREE.ExtrudeGeometry: vec does not exist"),K.clone().addScaledVector(ae,X)}let U=_.length;function P(K,ae,X){let ee,oe,L,R=K.x-ae.x,j=K.y-ae.y,le=X.x-K.x,B=X.y-K.y,$=R*R+j*j,fe=R*B-j*le;if(Math.abs(fe)>Number.EPSILON){let me=Math.sqrt($),xe=Math.sqrt(le*le+B*B),Ce=ae.x-j/me,he=ae.y+R/me,Se=X.x-B/xe,Pe=X.y+le/xe,ke=((Se-Ce)*B-(Pe-he)*le)/(R*B-j*le);ee=Ce+R*ke-K.x,oe=he+j*ke-K.y;let be=ee*ee+oe*oe;if(be<=2)return new Me(ee,oe);L=Math.sqrt(be/2)}else{let me=!1;R>Number.EPSILON?le>Number.EPSILON&&(me=!0):R<-Number.EPSILON?le<-Number.EPSILON&&(me=!0):Math.sign(j)===Math.sign(B)&&(me=!0),me?(ee=-j,oe=R,L=Math.sqrt($)):(ee=R,oe=j,L=Math.sqrt($/2))}return new Me(ee/L,oe/L)}let O=[];for(let K=0,ae=F.length,X=ae-1,ee=K+1;K<ae;K++,X++,ee++)X===ae&&(X=0),ee===ae&&(ee=0),O[K]=P(F[K],F[X],F[ee]);let q=[],W,J=O.concat();for(let K=0,ae=N;K<ae;K++){let X=E[K];W=[];for(let ee=0,oe=X.length,L=oe-1,R=ee+1;ee<oe;ee++,L++,R++)L===oe&&(L=0),R===oe&&(R=0),W[ee]=P(X[ee],X[L],X[R]);q.push(W),J=J.concat(W)}let ie=[],V=[];for(let K=0;K<m;K++){let ae=K/m,X=f*Math.cos(ae*Math.PI/2),ee=g*Math.sin(ae*Math.PI/2)+x;for(let oe=0,L=F.length;oe<L;oe++){let R=z(F[oe],O[oe],ee);Re(R.x,R.y,-X),ae==0&&ie.push(R)}for(let oe=0,L=N;oe<L;oe++){let R=E[oe];W=q[oe];let j=[];for(let le=0,B=R.length;le<B;le++){let $=z(R[le],W[le],ee);Re($.x,$.y,-X),ae==0&&j.push($)}ae==0&&V.push(j)}}let G=oa.triangulateShape(ie,V),te=G.length,se=g+x;for(let K=0;K<U;K++){let ae=h?z(_[K],J[K],se):_[K];y?(S.copy(w.normals[0]).multiplyScalar(ae.x),T.copy(w.binormals[0]).multiplyScalar(ae.y),A.copy(v[0]).add(S).add(T),Re(A.x,A.y,A.z)):Re(ae.x,ae.y,0)}for(let K=1;K<=d;K++)for(let ae=0;ae<U;ae++){let X=h?z(_[ae],J[ae],se):_[ae];y?(S.copy(w.normals[K]).multiplyScalar(X.x),T.copy(w.binormals[K]).multiplyScalar(X.y),A.copy(v[K]).add(S).add(T),Re(A.x,A.y,A.z)):Re(X.x,X.y,u/d*K)}for(let K=m-1;K>=0;K--){let ae=K/m,X=f*Math.cos(ae*Math.PI/2),ee=g*Math.sin(ae*Math.PI/2)+x;for(let oe=0,L=F.length;oe<L;oe++){let R=z(F[oe],O[oe],ee);Re(R.x,R.y,u+X)}for(let oe=0,L=E.length;oe<L;oe++){let R=E[oe];W=q[oe];for(let j=0,le=R.length;j<le;j++){let B=z(R[j],W[j],ee);y?Re(B.x,B.y+v[d-1].y,v[d-1].x+X):Re(B.x,B.y,u+X)}}}_e(),Le();function _e(){let K=r.length/3;if(h){let ae=0,X=U*ae;for(let ee=0;ee<te;ee++){let oe=G[ee];Ae(oe[2]+X,oe[1]+X,oe[0]+X)}ae=d+m*2,X=U*ae;for(let ee=0;ee<te;ee++){let oe=G[ee];Ae(oe[0]+X,oe[1]+X,oe[2]+X)}}else{for(let ae=0;ae<te;ae++){let X=G[ae];Ae(X[2],X[1],X[0])}for(let ae=0;ae<te;ae++){let X=G[ae];Ae(X[0]+U*d,X[1]+U*d,X[2]+U*d)}}i.addGroup(K,r.length/3-K,0)}function Le(){let K=r.length/3,ae=0;we(F,ae),ae+=F.length;for(let X=0,ee=E.length;X<ee;X++){let oe=E[X];we(oe,ae),ae+=oe.length}i.addGroup(K,r.length/3-K,1)}function we(K,ae){let X=K.length;for(;--X>=0;){let ee=X,oe=X-1;oe<0&&(oe=K.length-1);for(let L=0,R=d+m*2;L<R;L++){let j=U*L,le=U*(L+1),B=ae+ee+j,$=ae+oe+j,fe=ae+oe+le,me=ae+ee+le;Y(B,$,fe,me)}}}function Re(K,ae,X){l.push(K),l.push(ae),l.push(X)}function Ae(K,ae,X){k(K),k(ae),k(X);let ee=r.length/3,oe=b.generateTopUV(i,r,ee-3,ee-2,ee-1);de(oe[0]),de(oe[1]),de(oe[2])}function Y(K,ae,X,ee){k(K),k(ae),k(ee),k(ae),k(X),k(ee);let oe=r.length/3,L=b.generateSideWallUV(i,r,oe-6,oe-3,oe-2,oe-1);de(L[0]),de(L[1]),de(L[3]),de(L[1]),de(L[2]),de(L[3])}function k(K){r.push(l[K*3+0]),r.push(l[K*3+1]),r.push(l[K*3+2])}function de(K){s.push(K.x),s.push(K.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return k2(t,i,e)}static fromJSON(e,t){let i=[];for(let s=0,o=e.shapes.length;s<o;s++){let a=t[e.shapes[s]];i.push(a)}let r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new Qd[r.type]().fromJSON(r)),new n(i,e.options)}},C2={generateTopUV:function(n,e,t,i,r){let s=e[t*3],o=e[t*3+1],a=e[i*3],l=e[i*3+1],c=e[r*3],d=e[r*3+1];return[new Me(s,o),new Me(a,l),new Me(c,d)]},generateSideWallUV:function(n,e,t,i,r,s){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[i*3],d=e[i*3+1],u=e[i*3+2],h=e[r*3],f=e[r*3+1],g=e[r*3+2],x=e[s*3],m=e[s*3+1],p=e[s*3+2];return Math.abs(a-d)<Math.abs(o-c)?[new Me(o,1-l),new Me(c,1-u),new Me(h,1-g),new Me(x,1-p)]:[new Me(a,1-l),new Me(d,1-u),new Me(f,1-g),new Me(m,1-p)]}};function k2(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,r=n.length;i<r;i++){let s=n[i];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var no=class n extends Wl{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,r=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}};var an=class n extends dt{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};let s=e/2,o=t/2,a=Math.floor(i),l=Math.floor(r),c=a+1,d=l+1,u=e/a,h=t/l,f=[],g=[],x=[],m=[];for(let p=0;p<d;p++){let b=p*h-o;for(let v=0;v<c;v++){let y=v*u-s;g.push(y,-b,0),x.push(0,0,1),m.push(v/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let b=0;b<a;b++){let v=b+c*p,y=b+c*(p+1),w=b+1+c*(p+1),T=b+1+c*p;f.push(v,y,T),f.push(y,w,T)}this.setIndex(f),this.setAttribute("position",new qe(g,3)),this.setAttribute("normal",new qe(x,3)),this.setAttribute("uv",new qe(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};var Wn=class n extends dt{constructor(e=1,t=32,i=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,d=[],u=new H,h=new H,f=[],g=[],x=[],m=[];for(let p=0;p<=i;p++){let b=[],v=p/i,y=0;p===0&&o===0?y=.5/t:p===i&&l===Math.PI&&(y=-.5/t);for(let w=0;w<=t;w++){let T=w/t;u.x=-e*Math.cos(r+T*s)*Math.sin(o+v*a),u.y=e*Math.cos(o+v*a),u.z=e*Math.sin(r+T*s)*Math.sin(o+v*a),g.push(u.x,u.y,u.z),h.copy(u).normalize(),x.push(h.x,h.y,h.z),m.push(T+y,1-v),b.push(c++)}d.push(b)}for(let p=0;p<i;p++)for(let b=0;b<t;b++){let v=d[p][b+1],y=d[p][b],w=d[p+1][b],T=d[p+1][b+1];(p!==0||o>0)&&f.push(v,y,T),(p!==i-1||l<Math.PI)&&f.push(y,w,T)}this.setIndex(f),this.setAttribute("position",new qe(g,3)),this.setAttribute("normal",new qe(x,3)),this.setAttribute("uv",new qe(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var vn=class n extends dt{constructor(e=1,t=.4,i=12,r=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:r,arc:s},i=Math.floor(i),r=Math.floor(r);let o=[],a=[],l=[],c=[],d=new H,u=new H,h=new H;for(let f=0;f<=i;f++)for(let g=0;g<=r;g++){let x=g/r*s,m=f/i*Math.PI*2;u.x=(e+t*Math.cos(m))*Math.cos(x),u.y=(e+t*Math.cos(m))*Math.sin(x),u.z=t*Math.sin(m),a.push(u.x,u.y,u.z),d.x=e*Math.cos(x),d.y=e*Math.sin(x),h.subVectors(u,d).normalize(),l.push(h.x,h.y,h.z),c.push(g/r),c.push(f/i)}for(let f=1;f<=i;f++)for(let g=1;g<=r;g++){let x=(r+1)*f+g-1,m=(r+1)*(f-1)+g-1,p=(r+1)*(f-1)+g,b=(r+1)*f+g;o.push(x,m,b),o.push(m,p,b)}this.setIndex(o),this.setAttribute("position",new qe(a,3)),this.setAttribute("normal",new qe(l,3)),this.setAttribute("uv",new qe(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Zl=class n extends dt{constructor(e=new zl(new H(-1,-1,0),new H(-1,1,0),new H(1,1,0)),t=64,i=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:r,closed:s};let o=e.computeFrenetFrames(t,s);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new H,l=new H,c=new Me,d=new H,u=[],h=[],f=[],g=[];x(),this.setIndex(g),this.setAttribute("position",new qe(u,3)),this.setAttribute("normal",new qe(h,3)),this.setAttribute("uv",new qe(f,2));function x(){for(let v=0;v<t;v++)m(v);m(s===!1?t:0),b(),p()}function m(v){d=e.getPointAt(v/t,d);let y=o.normals[v],w=o.binormals[v];for(let T=0;T<=r;T++){let S=T/r*Math.PI*2,A=Math.sin(S),M=-Math.cos(S);l.x=M*y.x+A*w.x,l.y=M*y.y+A*w.y,l.z=M*y.z+A*w.z,l.normalize(),h.push(l.x,l.y,l.z),a.x=d.x+i*l.x,a.y=d.y+i*l.y,a.z=d.z+i*l.z,u.push(a.x,a.y,a.z)}}function p(){for(let v=1;v<=t;v++)for(let y=1;y<=r;y++){let w=(r+1)*(v-1)+(y-1),T=(r+1)*v+(y-1),S=(r+1)*v+y,A=(r+1)*(v-1)+y;g.push(w,T,A),g.push(T,S,A)}}function b(){for(let v=0;v<=t;v++)for(let y=0;y<=r;y++)c.x=v/t,c.y=y/r,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new n(new Qd[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var Ht=class extends Mn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Xe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Xe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Qu,this.normalScale=new Me(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Vn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},qn=class extends Ht{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Me(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ct(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Xe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Xe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Xe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var io=class extends Mn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Xe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Xe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Qu,this.normalScale=new Me(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Vn,this.combine=xu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},tu=class extends Mn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=e1,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},nu=class extends Mn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Fd(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function I2(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function P2(n){function e(r,s){return n[r]-n[s]}let t=n.length,i=new Array(t);for(let r=0;r!==t;++r)i[r]=r;return i.sort(e),i}function vg(n,e,t){let i=n.length,r=new n.constructor(i);for(let s=0,o=0;o!==i;++s){let a=t[s]*e;for(let l=0;l!==e;++l)r[o++]=n[a+l]}return r}function _1(n,e,t,i){let r=1,s=n[0];for(;s!==void 0&&s[i]===void 0;)s=n[r++];if(s===void 0)return;let o=s[i];if(o!==void 0)if(Array.isArray(o))do o=s[i],o!==void 0&&(e.push(s.time),t.push(...o)),s=n[r++];while(s!==void 0);else if(o.toArray!==void 0)do o=s[i],o!==void 0&&(e.push(s.time),o.toArray(t,t.length)),s=n[r++];while(s!==void 0);else do o=s[i],o!==void 0&&(e.push(s.time),t.push(o)),s=n[r++];while(s!==void 0)}var Sr=class{constructor(e,t,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,r=t[i],s=t[i-1];n:{e:{let o;t:{i:if(!(e<r)){for(let a=i+2;;){if(r===void 0){if(e<s)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(s=r,r=t[++i],e<r)break e}o=t.length;break t}if(!(e>=s)){let a=t[1];e<a&&(i=2,s=a);for(let l=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(r=s,s=t[--i-1],e>=s)break e}o=i,i=0;break t}break n}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(r=t[i],s=t[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,r)}return this.interpolate_(i,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,s=e*r;for(let o=0;o!==r;++o)t[o]=i[s+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},iu=class extends Sr{constructor(e,t,i,r){super(e,t,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Xf,endingEnd:Xf}}intervalChanged_(e,t,i){let r=this.parameterPositions,s=e-2,o=e+1,a=r[s],l=r[o];if(a===void 0)switch(this.getSettings_().endingStart){case $f:s=e,a=2*t-i;break;case Yf:s=r.length-2,a=t+r[s]-r[s+1];break;default:s=e,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case $f:o=e,l=2*i-t;break;case Yf:o=1,l=i+r[1]-r[0];break;default:o=e-1,l=t}let c=(i-t)*.5,d=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-i),this._offsetPrev=s*d,this._offsetNext=o*d}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,d=this._offsetPrev,u=this._offsetNext,h=this._weightPrev,f=this._weightNext,g=(i-t)/(r-t),x=g*g,m=x*g,p=-h*m+2*h*x-h*g,b=(1+h)*m+(-1.5-2*h)*x+(-.5+h)*g+1,v=(-1-f)*m+(1.5+f)*x+.5*g,y=f*m-f*x;for(let w=0;w!==a;++w)s[w]=p*o[d+w]+b*o[c+w]+v*o[l+w]+y*o[u+w];return s}},ru=class extends Sr{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,d=(i-t)/(r-t),u=1-d;for(let h=0;h!==a;++h)s[h]=o[c+h]*u+o[l+h]*d;return s}},su=class extends Sr{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Xn=class{constructor(e,t,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Fd(t,this.TimeBufferType),this.values=Fd(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Fd(e.times,Array),values:Fd(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new su(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ru(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new iu(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case qs:t=this.InterpolantFactoryMethodDiscrete;break;case Xs:t=this.InterpolantFactoryMethodLinear;break;case Od:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return qs;case this.InterpolantFactoryMethodLinear:return Xs;case this.InterpolantFactoryMethodSmooth:return Od}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]*=e}return this}trim(e,t){let i=this.times,r=i.length,s=0,o=r-1;for(;s!==r&&i[s]<e;)++s;for(;o!==-1&&i[o]>t;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=i.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,s=i.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==s;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(r!==void 0&&I2(r))for(let a=0,l=r.length;a!==l;++a){let c=r[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===Od,s=e.length-1,o=1;for(let a=1;a<s;++a){let l=!1,c=e[a],d=e[a+1];if(c!==d&&(a!==1||c!==e[0]))if(r)l=!0;else{let u=a*i,h=u-i,f=u+i;for(let g=0;g!==i;++g){let x=t[u+g];if(x!==t[h+g]||x!==t[f+g]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let u=a*i,h=o*i;for(let f=0;f!==i;++f)t[h+f]=t[u+f]}++o}}if(s>0){e[o]=e[s];for(let a=s*i,l=o*i,c=0;c!==i;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,r=new i(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};Xn.prototype.ValueTypeName="";Xn.prototype.TimeBufferType=Float32Array;Xn.prototype.ValueBufferType=Float32Array;Xn.prototype.DefaultInterpolation=Xs;var Tr=class extends Xn{constructor(e,t,i){super(e,t,i)}};Tr.prototype.ValueTypeName="bool";Tr.prototype.ValueBufferType=Array;Tr.prototype.DefaultInterpolation=qs;Tr.prototype.InterpolantFactoryMethodLinear=void 0;Tr.prototype.InterpolantFactoryMethodSmooth=void 0;var jl=class extends Xn{constructor(e,t,i,r){super(e,t,i,r)}};jl.prototype.ValueTypeName="color";var Zi=class extends Xn{constructor(e,t,i,r){super(e,t,i,r)}};Zi.prototype.ValueTypeName="number";var ou=class extends Sr{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-t)/(r-t),c=e*a;for(let d=c+a;c!==d;c+=4)Dn.slerpFlat(s,0,o,c-a,o,c,l);return s}},ji=class extends Xn{constructor(e,t,i,r){super(e,t,i,r)}InterpolantFactoryMethodLinear(e){return new ou(this.times,this.values,this.getValueSize(),e)}};ji.prototype.ValueTypeName="quaternion";ji.prototype.InterpolantFactoryMethodSmooth=void 0;var Ar=class extends Xn{constructor(e,t,i){super(e,t,i)}};Ar.prototype.ValueTypeName="string";Ar.prototype.ValueBufferType=Array;Ar.prototype.DefaultInterpolation=qs;Ar.prototype.InterpolantFactoryMethodLinear=void 0;Ar.prototype.InterpolantFactoryMethodSmooth=void 0;var Ji=class extends Xn{constructor(e,t,i,r){super(e,t,i,r)}};Ji.prototype.ValueTypeName="vector";var Jl=class{constructor(e="",t=-1,i=[],r=Qg){this.name=e,this.tracks=i,this.duration=t,this.blendMode=r,this.uuid=fi(),this.duration<0&&this.resetDuration()}static parse(e){let t=[],i=e.tracks,r=1/(e.fps||1);for(let o=0,a=i.length;o!==a;++o)t.push(D2(i[o]).scale(r));let s=new this(e.name,e.duration,t,e.blendMode);return s.uuid=e.uuid,s}static toJSON(e){let t=[],i=e.tracks,r={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let s=0,o=i.length;s!==o;++s)t.push(Xn.toJSON(i[s]));return r}static CreateFromMorphTargetSequence(e,t,i,r){let s=t.length,o=[];for(let a=0;a<s;a++){let l=[],c=[];l.push((a+s-1)%s,a,(a+1)%s),c.push(0,1,0);let d=P2(l);l=vg(l,1,d),c=vg(c,1,d),!r&&l[0]===0&&(l.push(s),c.push(c[0])),o.push(new Zi(".morphTargetInfluences["+t[a].name+"]",l,c).scale(1/i))}return new this(e,-1,o)}static findByName(e,t){let i=e;if(!Array.isArray(e)){let r=e;i=r.geometry&&r.geometry.animations||r.animations}for(let r=0;r<i.length;r++)if(i[r].name===t)return i[r];return null}static CreateClipsFromMorphTargetSequences(e,t,i){let r={},s=/^([\w-]*?)([\d]+)$/;for(let a=0,l=e.length;a<l;a++){let c=e[a],d=c.name.match(s);if(d&&d.length>1){let u=d[1],h=r[u];h||(r[u]=h=[]),h.push(c)}}let o=[];for(let a in r)o.push(this.CreateFromMorphTargetSequence(a,r[a],t,i));return o}static parseAnimation(e,t){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let i=function(u,h,f,g,x){if(f.length!==0){let m=[],p=[];_1(f,m,p,g),m.length!==0&&x.push(new u(h,m,p))}},r=[],s=e.name||"default",o=e.fps||30,a=e.blendMode,l=e.length||-1,c=e.hierarchy||[];for(let u=0;u<c.length;u++){let h=c[u].keys;if(!(!h||h.length===0))if(h[0].morphTargets){let f={},g;for(g=0;g<h.length;g++)if(h[g].morphTargets)for(let x=0;x<h[g].morphTargets.length;x++)f[h[g].morphTargets[x]]=-1;for(let x in f){let m=[],p=[];for(let b=0;b!==h[g].morphTargets.length;++b){let v=h[g];m.push(v.time),p.push(v.morphTarget===x?1:0)}r.push(new Zi(".morphTargetInfluence["+x+"]",m,p))}l=f.length*o}else{let f=".bones["+t[u].name+"]";i(Ji,f+".position",h,"pos",r),i(ji,f+".quaternion",h,"rot",r),i(Ji,f+".scale",h,"scl",r)}}return r.length===0?null:new this(s,l,r,a)}resetDuration(){let e=this.tracks,t=0;for(let i=0,r=e.length;i!==r;++i){let s=this.tracks[i];t=Math.max(t,s.times[s.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};function L2(n){switch(n.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Zi;case"vector":case"vector2":case"vector3":case"vector4":return Ji;case"color":return jl;case"quaternion":return ji;case"bool":case"boolean":return Tr;case"string":return Ar}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+n)}function D2(n){if(n.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=L2(n.type);if(n.times===void 0){let t=[],i=[];_1(n.keys,t,i,"value"),n.times=t,n.values=i}return e.parse!==void 0?e.parse(n):new e(n.name,n.times,n.values,n.interpolation)}var br={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(this.files[n]=e)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}},au=class{constructor(e,t,i){let r=this,s=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.itemStart=function(d){a++,s===!1&&r.onStart!==void 0&&r.onStart(d,o,a),s=!0},this.itemEnd=function(d){o++,r.onProgress!==void 0&&r.onProgress(d,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(d){r.onError!==void 0&&r.onError(d)},this.resolveURL=function(d){return l?l(d):d},this.setURLModifier=function(d){return l=d,this},this.addHandler=function(d,u){return c.push(d,u),this},this.removeHandler=function(d){let u=c.indexOf(d);return u!==-1&&c.splice(u,2),this},this.getHandler=function(d){for(let u=0,h=c.length;u<h;u+=2){let f=c[u],g=c[u+1];if(f.global&&(f.lastIndex=0),f.test(d))return g}return null}}},eh=new au,Qi=class{constructor(e){this.manager=e!==void 0?e:eh,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(r,s){i.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Qi.DEFAULT_MATERIAL_NAME="__DEFAULT";var xr={},ep=class extends Error{constructor(e,t){super(e),this.response=t}},xa=class extends Qi{constructor(e){super(e),this.mimeType="",this.responseType=""}load(e,t,i,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=br.get(e);if(s!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(s),this.manager.itemEnd(e)},0),s;if(xr[e]!==void 0){xr[e].push({onLoad:t,onProgress:i,onError:r});return}xr[e]=[],xr[e].push({onLoad:t,onProgress:i,onError:r});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let d=xr[e],u=c.body.getReader(),h=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),f=h?parseInt(h):0,g=f!==0,x=0,m=new ReadableStream({start(p){b();function b(){u.read().then(({done:v,value:y})=>{if(v)p.close();else{x+=y.byteLength;let w=new ProgressEvent("progress",{lengthComputable:g,loaded:x,total:f});for(let T=0,S=d.length;T<S;T++){let A=d[T];A.onProgress&&A.onProgress(w)}p.enqueue(y),b()}},v=>{p.error(v)})}}});return new Response(m)}else throw new ep(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(d=>new DOMParser().parseFromString(d,a));case"json":return c.json();default:if(a==="")return c.text();{let u=/charset="?([^;"\s]*)"?/i.exec(a),h=u&&u[1]?u[1].toLowerCase():void 0,f=new TextDecoder(h);return c.arrayBuffer().then(g=>f.decode(g))}}}).then(c=>{br.add(e,c);let d=xr[e];delete xr[e];for(let u=0,h=d.length;u<h;u++){let f=d[u];f.onLoad&&f.onLoad(c)}}).catch(c=>{let d=xr[e];if(d===void 0)throw this.manager.itemError(e),c;delete xr[e];for(let u=0,h=d.length;u<h;u++){let f=d[u];f.onError&&f.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}};var lu=class extends Qi{constructor(e){super(e)}load(e,t,i,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,o=br.get(e);if(o!==void 0)return s.manager.itemStart(e),setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0),o;let a=ca("img");function l(){d(),br.add(e,this),t&&t(this),s.manager.itemEnd(e)}function c(u){d(),r&&r(u),s.manager.itemError(e),s.manager.itemEnd(e)}function d(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),s.manager.itemStart(e),a.src=e,a}};var ln=class extends Qi{constructor(e){super(e)}load(e,t,i,r){let s=new Xt,o=new lu(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){s.image=a,s.needsUpdate=!0,t!==void 0&&t(s)},i,r),s}},ro=class extends Pt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Xe(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Ql=class extends ro{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Pt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Xe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Vf=new ot,yg=new H,bg=new H,ec=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Me(512,512),this.map=null,this.mapPass=null,this.matrix=new ot,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new fa,this._frameExtents=new Me(1,1),this._viewportCount=1,this._viewports=[new bt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;yg.setFromMatrixPosition(e.matrixWorld),t.position.copy(yg),bg.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(bg),t.updateMatrixWorld(),Vf.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Vf),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Vf)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},tp=class extends ec{constructor(){super(new Zt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){let t=this.camera,i=$s*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height,s=e.distance||t.far;(i!==t.fov||r!==t.aspect||s!==t.far)&&(t.fov=i,t.aspect=r,t.far=s,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},tc=class extends ro{constructor(e,t,i=0,r=Math.PI/3,s=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Pt.DEFAULT_UP),this.updateMatrix(),this.target=new Pt,this.distance=i,this.angle=r,this.penumbra=s,this.decay=o,this.map=null,this.shadow=new tp}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},_g=new ot,gl=new H,Wf=new H,np=class extends ec{constructor(){super(new Zt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Me(4,2),this._viewportCount=6,this._viewports=[new bt(2,1,1,1),new bt(0,1,1,1),new bt(3,1,1,1),new bt(1,1,1,1),new bt(3,0,1,1),new bt(1,0,1,1)],this._cubeDirections=[new H(1,0,0),new H(-1,0,0),new H(0,0,1),new H(0,0,-1),new H(0,1,0),new H(0,-1,0)],this._cubeUps=[new H(0,1,0),new H(0,1,0),new H(0,1,0),new H(0,1,0),new H(0,0,1),new H(0,0,-1)]}updateMatrices(e,t=0){let i=this.camera,r=this.matrix,s=e.distance||i.far;s!==i.far&&(i.far=s,i.updateProjectionMatrix()),gl.setFromMatrixPosition(e.matrixWorld),i.position.copy(gl),Wf.copy(i.position),Wf.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(Wf),i.updateMatrixWorld(),r.makeTranslation(-gl.x,-gl.y,-gl.z),_g.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(_g)}},Pi=class extends ro{constructor(e,t,i=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new np}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},ni=class extends Cl{constructor(e=-1,t=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=i-e,o=i+e,a=r+t,l=r-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=d*this.view.offsetY,l=a-d*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},ip=class extends ec{constructor(){super(new ni(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},nc=class extends ro{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Pt.DEFAULT_UP),this.updateMatrix(),this.target=new Pt,this.shadow=new ip}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Er=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var ic=class extends Qi{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,i,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,o=br.get(e);if(o!==void 0){if(s.manager.itemStart(e),o.then){o.then(c=>{t&&t(c),s.manager.itemEnd(e)}).catch(c=>{r&&r(c)});return}return setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader;let l=fetch(e,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(s.options,{colorSpaceConversion:"none"}))}).then(function(c){return br.add(e,c),t&&t(c),s.manager.itemEnd(e),c}).catch(function(c){r&&r(c),br.remove(e),s.manager.itemError(e),s.manager.itemEnd(e)});br.add(e,l),s.manager.itemStart(e)}};var cu=class extends Zt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e,this.index=0}};var Ap="\\[\\]\\.:\\/",N2=new RegExp("["+Ap+"]","g"),Ep="[^"+Ap+"]",B2="[^"+Ap.replace("\\.","")+"]",U2=/((?:WC+[\/:])*)/.source.replace("WC",Ep),F2=/(WCOD+)?/.source.replace("WCOD",B2),O2=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ep),z2=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ep),H2=new RegExp("^"+U2+F2+O2+z2+"$"),G2=["material","materials","bones","map"],rp=class{constructor(e,t,i){let r=i||It.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=i.length;r!==s;++r)i[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},It=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(N2,"")}static parseTrackName(e){let t=H2.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=i.nodeName.substring(r+1);G2.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===t||a.uuid===t)return a;let l=i(a.children);if(l)return l}return null},r=i(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)e[t++]=i[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let d=0;d<e.length;d++)if(e[d].name===c){c=d;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[r];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};It.Composite=rp;It.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};It.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};It.prototype.GetterByBindingType=[It.prototype._getValue_direct,It.prototype._getValue_array,It.prototype._getValue_arrayElement,It.prototype._getValue_toArray];It.prototype.SetterByBindingTypeAndVersioning=[[It.prototype._setValue_direct,It.prototype._setValue_direct_setNeedsUpdate,It.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[It.prototype._setValue_array,It.prototype._setValue_array_setNeedsUpdate,It.prototype._setValue_array_setMatrixWorldNeedsUpdate],[It.prototype._setValue_arrayElement,It.prototype._setValue_arrayElement_setNeedsUpdate,It.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[It.prototype._setValue_fromArray,It.prototype._setValue_fromArray_setNeedsUpdate,It.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var qT=new Float32Array(1);function Rp(n,e,t,i){let r=V2(i);switch(t){case fp:return n*e;case mp:return n*e;case gp:return n*e*2;case Mu:return n*e/r.components*r.byteLength;case Su:return n*e/r.components*r.byteLength;case xp:return n*e*2/r.components*r.byteLength;case Tu:return n*e*2/r.components*r.byteLength;case pp:return n*e*3/r.components*r.byteLength;case Nn:return n*e*4/r.components*r.byteLength;case Au:return n*e*4/r.components*r.byteLength;case sc:case oc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case ac:case lc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Ru:case ku:return Math.max(n,16)*Math.max(e,8)/4;case Eu:case Cu:return Math.max(n,8)*Math.max(e,8)/2;case Iu:case Pu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Lu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Du:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Nu:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Bu:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Uu:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Fu:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Ou:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case zu:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Hu:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Gu:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Vu:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Wu:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case qu:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Xu:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case $u:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case cc:case Yu:case Ku:return Math.ceil(n/4)*Math.ceil(e/4)*16;case vp:case Zu:return Math.ceil(n/4)*Math.ceil(e/4)*8;case ju:case Ju:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function V2(n){switch(n){case tr:case dp:return{byteLength:1,components:1};case ba:case up:case Ir:return{byteLength:2,components:1};case _u:case wu:return{byteLength:2,components:4};case fs:case bu:case pi:return{byteLength:4,components:1};case hp:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"175"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="175");function q1(){let n=null,e=!1,t=null,i=null;function r(s,o){t(s,o),i=n.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function q2(n){let e=new WeakMap;function t(a,l){let c=a.array,d=a.usage,u=c.byteLength,h=n.createBuffer();n.bindBuffer(l,h),n.bufferData(l,c,d),a.onUploadCallback();let f;if(c instanceof Float32Array)f=n.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=n.SHORT;else if(c instanceof Uint32Array)f=n.UNSIGNED_INT;else if(c instanceof Int32Array)f=n.INT;else if(c instanceof Int8Array)f=n.BYTE;else if(c instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:h,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,l,c){let d=l.array,u=l.updateRanges;if(n.bindBuffer(c,a),u.length===0)n.bufferSubData(c,0,d);else{u.sort((f,g)=>f.start-g.start);let h=0;for(let f=1;f<u.length;f++){let g=u[h],x=u[f];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++h,u[h]=x)}u.length=h+1;for(let f=0,g=u.length;f<g;f++){let x=u[f];n.bufferSubData(c,x.start*d.BYTES_PER_ELEMENT,d,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(n.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let d=e.get(a);(!d||d.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:r,remove:s,update:o}}var X2=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,$2=`#ifdef USE_ALPHAHASH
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
#endif`,Y2=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,K2=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Z2=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,j2=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,J2=`#ifdef USE_AOMAP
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
#endif`,Q2=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,e_=`#ifdef USE_BATCHING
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
#endif`,t_=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,n_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,i_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,r_=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,s_=`#ifdef USE_IRIDESCENCE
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
#endif`,o_=`#ifdef USE_BUMPMAP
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
#endif`,a_=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,l_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,c_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,d_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,u_=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,h_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,f_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,p_=`#if defined( USE_COLOR_ALPHA )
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
#endif`,m_=`#define PI 3.141592653589793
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
} // validated`,g_=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,x_=`vec3 transformedNormal = objectNormal;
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
#endif`,v_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,y_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,b_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,__=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,w_="gl_FragColor = linearToOutputTexel( gl_FragColor );",M_=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,S_=`#ifdef USE_ENVMAP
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
#endif`,T_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,A_=`#ifdef USE_ENVMAP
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
#endif`,E_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,R_=`#ifdef USE_ENVMAP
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
#endif`,C_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,k_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,I_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,P_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,L_=`#ifdef USE_GRADIENTMAP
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
}`,D_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,N_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,B_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,U_=`uniform bool receiveShadow;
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
#endif`,F_=`#ifdef USE_ENVMAP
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
#endif`,O_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,z_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,H_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,G_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,V_=`PhysicalMaterial material;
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
#endif`,W_=`struct PhysicalMaterial {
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
}`,q_=`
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
#endif`,X_=`#if defined( RE_IndirectDiffuse )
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
#endif`,$_=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Y_=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,K_=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Z_=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,j_=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,J_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Q_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ew=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,tw=`#if defined( USE_POINTS_UV )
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
#endif`,nw=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,iw=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,rw=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,sw=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,ow=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,aw=`#ifdef USE_MORPHTARGETS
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
#endif`,lw=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,cw=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,dw=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,uw=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,hw=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,fw=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,pw=`#ifdef USE_NORMALMAP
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
#endif`,mw=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,gw=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,xw=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,vw=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,yw=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,bw=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,_w=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ww=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Mw=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Sw=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Tw=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Aw=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Ew=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Rw=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Cw=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,kw=`float getShadowMask() {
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
}`,Iw=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Pw=`#ifdef USE_SKINNING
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
#endif`,Lw=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Dw=`#ifdef USE_SKINNING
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
#endif`,Nw=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Bw=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Uw=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Fw=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ow=`#ifdef USE_TRANSMISSION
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
#endif`,zw=`#ifdef USE_TRANSMISSION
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
#endif`,Hw=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Gw=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Vw=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ww=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,qw=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Xw=`uniform sampler2D t2D;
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
}`,$w=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Yw=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Kw=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Zw=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,jw=`#include <common>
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
}`,Jw=`#if DEPTH_PACKING == 3200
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
}`,Qw=`#define DISTANCE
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
}`,eM=`#define DISTANCE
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
}`,tM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,nM=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,iM=`uniform float scale;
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
}`,rM=`uniform vec3 diffuse;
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
}`,sM=`#include <common>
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
}`,oM=`uniform vec3 diffuse;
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
}`,aM=`#define LAMBERT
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
}`,lM=`#define LAMBERT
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
}`,cM=`#define MATCAP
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
}`,dM=`#define MATCAP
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
}`,uM=`#define NORMAL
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
}`,hM=`#define NORMAL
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
}`,fM=`#define PHONG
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
}`,pM=`#define PHONG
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
}`,mM=`#define STANDARD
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
}`,gM=`#define STANDARD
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
}`,xM=`#define TOON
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
}`,vM=`#define TOON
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
}`,yM=`uniform float size;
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
}`,bM=`uniform vec3 diffuse;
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
}`,_M=`#include <common>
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
}`,wM=`uniform vec3 color;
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
}`,MM=`uniform float rotation;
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
}`,SM=`uniform vec3 diffuse;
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
}`,ut={alphahash_fragment:X2,alphahash_pars_fragment:$2,alphamap_fragment:Y2,alphamap_pars_fragment:K2,alphatest_fragment:Z2,alphatest_pars_fragment:j2,aomap_fragment:J2,aomap_pars_fragment:Q2,batching_pars_vertex:e_,batching_vertex:t_,begin_vertex:n_,beginnormal_vertex:i_,bsdfs:r_,iridescence_fragment:s_,bumpmap_pars_fragment:o_,clipping_planes_fragment:a_,clipping_planes_pars_fragment:l_,clipping_planes_pars_vertex:c_,clipping_planes_vertex:d_,color_fragment:u_,color_pars_fragment:h_,color_pars_vertex:f_,color_vertex:p_,common:m_,cube_uv_reflection_fragment:g_,defaultnormal_vertex:x_,displacementmap_pars_vertex:v_,displacementmap_vertex:y_,emissivemap_fragment:b_,emissivemap_pars_fragment:__,colorspace_fragment:w_,colorspace_pars_fragment:M_,envmap_fragment:S_,envmap_common_pars_fragment:T_,envmap_pars_fragment:A_,envmap_pars_vertex:E_,envmap_physical_pars_fragment:F_,envmap_vertex:R_,fog_vertex:C_,fog_pars_vertex:k_,fog_fragment:I_,fog_pars_fragment:P_,gradientmap_pars_fragment:L_,lightmap_pars_fragment:D_,lights_lambert_fragment:N_,lights_lambert_pars_fragment:B_,lights_pars_begin:U_,lights_toon_fragment:O_,lights_toon_pars_fragment:z_,lights_phong_fragment:H_,lights_phong_pars_fragment:G_,lights_physical_fragment:V_,lights_physical_pars_fragment:W_,lights_fragment_begin:q_,lights_fragment_maps:X_,lights_fragment_end:$_,logdepthbuf_fragment:Y_,logdepthbuf_pars_fragment:K_,logdepthbuf_pars_vertex:Z_,logdepthbuf_vertex:j_,map_fragment:J_,map_pars_fragment:Q_,map_particle_fragment:ew,map_particle_pars_fragment:tw,metalnessmap_fragment:nw,metalnessmap_pars_fragment:iw,morphinstance_vertex:rw,morphcolor_vertex:sw,morphnormal_vertex:ow,morphtarget_pars_vertex:aw,morphtarget_vertex:lw,normal_fragment_begin:cw,normal_fragment_maps:dw,normal_pars_fragment:uw,normal_pars_vertex:hw,normal_vertex:fw,normalmap_pars_fragment:pw,clearcoat_normal_fragment_begin:mw,clearcoat_normal_fragment_maps:gw,clearcoat_pars_fragment:xw,iridescence_pars_fragment:vw,opaque_fragment:yw,packing:bw,premultiplied_alpha_fragment:_w,project_vertex:ww,dithering_fragment:Mw,dithering_pars_fragment:Sw,roughnessmap_fragment:Tw,roughnessmap_pars_fragment:Aw,shadowmap_pars_fragment:Ew,shadowmap_pars_vertex:Rw,shadowmap_vertex:Cw,shadowmask_pars_fragment:kw,skinbase_vertex:Iw,skinning_pars_vertex:Pw,skinning_vertex:Lw,skinnormal_vertex:Dw,specularmap_fragment:Nw,specularmap_pars_fragment:Bw,tonemapping_fragment:Uw,tonemapping_pars_fragment:Fw,transmission_fragment:Ow,transmission_pars_fragment:zw,uv_pars_fragment:Hw,uv_pars_vertex:Gw,uv_vertex:Vw,worldpos_vertex:Ww,background_vert:qw,background_frag:Xw,backgroundCube_vert:$w,backgroundCube_frag:Yw,cube_vert:Kw,cube_frag:Zw,depth_vert:jw,depth_frag:Jw,distanceRGBA_vert:Qw,distanceRGBA_frag:eM,equirect_vert:tM,equirect_frag:nM,linedashed_vert:iM,linedashed_frag:rM,meshbasic_vert:sM,meshbasic_frag:oM,meshlambert_vert:aM,meshlambert_frag:lM,meshmatcap_vert:cM,meshmatcap_frag:dM,meshnormal_vert:uM,meshnormal_frag:hM,meshphong_vert:fM,meshphong_frag:pM,meshphysical_vert:mM,meshphysical_frag:gM,meshtoon_vert:xM,meshtoon_frag:vM,points_vert:yM,points_frag:bM,shadow_vert:_M,shadow_frag:wM,sprite_vert:MM,sprite_frag:SM},Fe={common:{diffuse:{value:new Xe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new at},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new at}},envmap:{envMap:{value:null},envMapRotation:{value:new at},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new at}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new at}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new at},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new at},normalScale:{value:new Me(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new at},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new at}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new at}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new at}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Xe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Xe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0},uvTransform:{value:new at}},sprite:{diffuse:{value:new Xe(16777215)},opacity:{value:1},center:{value:new Me(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new at},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0}}},nr={basic:{uniforms:Tn([Fe.common,Fe.specularmap,Fe.envmap,Fe.aomap,Fe.lightmap,Fe.fog]),vertexShader:ut.meshbasic_vert,fragmentShader:ut.meshbasic_frag},lambert:{uniforms:Tn([Fe.common,Fe.specularmap,Fe.envmap,Fe.aomap,Fe.lightmap,Fe.emissivemap,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.fog,Fe.lights,{emissive:{value:new Xe(0)}}]),vertexShader:ut.meshlambert_vert,fragmentShader:ut.meshlambert_frag},phong:{uniforms:Tn([Fe.common,Fe.specularmap,Fe.envmap,Fe.aomap,Fe.lightmap,Fe.emissivemap,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.fog,Fe.lights,{emissive:{value:new Xe(0)},specular:{value:new Xe(1118481)},shininess:{value:30}}]),vertexShader:ut.meshphong_vert,fragmentShader:ut.meshphong_frag},standard:{uniforms:Tn([Fe.common,Fe.envmap,Fe.aomap,Fe.lightmap,Fe.emissivemap,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.roughnessmap,Fe.metalnessmap,Fe.fog,Fe.lights,{emissive:{value:new Xe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ut.meshphysical_vert,fragmentShader:ut.meshphysical_frag},toon:{uniforms:Tn([Fe.common,Fe.aomap,Fe.lightmap,Fe.emissivemap,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.gradientmap,Fe.fog,Fe.lights,{emissive:{value:new Xe(0)}}]),vertexShader:ut.meshtoon_vert,fragmentShader:ut.meshtoon_frag},matcap:{uniforms:Tn([Fe.common,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.fog,{matcap:{value:null}}]),vertexShader:ut.meshmatcap_vert,fragmentShader:ut.meshmatcap_frag},points:{uniforms:Tn([Fe.points,Fe.fog]),vertexShader:ut.points_vert,fragmentShader:ut.points_frag},dashed:{uniforms:Tn([Fe.common,Fe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ut.linedashed_vert,fragmentShader:ut.linedashed_frag},depth:{uniforms:Tn([Fe.common,Fe.displacementmap]),vertexShader:ut.depth_vert,fragmentShader:ut.depth_frag},normal:{uniforms:Tn([Fe.common,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,{opacity:{value:1}}]),vertexShader:ut.meshnormal_vert,fragmentShader:ut.meshnormal_frag},sprite:{uniforms:Tn([Fe.sprite,Fe.fog]),vertexShader:ut.sprite_vert,fragmentShader:ut.sprite_frag},background:{uniforms:{uvTransform:{value:new at},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ut.background_vert,fragmentShader:ut.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new at}},vertexShader:ut.backgroundCube_vert,fragmentShader:ut.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ut.cube_vert,fragmentShader:ut.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ut.equirect_vert,fragmentShader:ut.equirect_frag},distanceRGBA:{uniforms:Tn([Fe.common,Fe.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ut.distanceRGBA_vert,fragmentShader:ut.distanceRGBA_frag},shadow:{uniforms:Tn([Fe.lights,Fe.fog,{color:{value:new Xe(0)},opacity:{value:1}}]),vertexShader:ut.shadow_vert,fragmentShader:ut.shadow_frag}};nr.physical={uniforms:Tn([nr.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new at},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new at},clearcoatNormalScale:{value:new Me(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new at},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new at},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new at},sheen:{value:0},sheenColor:{value:new Xe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new at},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new at},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new at},transmissionSamplerSize:{value:new Me},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new at},attenuationDistance:{value:0},attenuationColor:{value:new Xe(0)},specularColor:{value:new Xe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new at},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new at},anisotropyVector:{value:new Me},anisotropyMap:{value:null},anisotropyMapTransform:{value:new at}}]),vertexShader:ut.meshphysical_vert,fragmentShader:ut.meshphysical_frag};var th={r:0,b:0,g:0},co=new Vn,TM=new ot;function AM(n,e,t,i,r,s,o){let a=new Xe(0),l=s===!0?0:1,c,d,u=null,h=0,f=null;function g(v){let y=v.isScene===!0?v.background:null;return y&&y.isTexture&&(y=(v.backgroundBlurriness>0?t:e).get(y)),y}function x(v){let y=!1,w=g(v);w===null?p(a,l):w&&w.isColor&&(p(w,1),y=!0);let T=n.xr.getEnvironmentBlendMode();T==="additive"?i.buffers.color.setClear(0,0,0,1,o):T==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||y)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(v,y){let w=g(y);w&&(w.isCubeTexture||w.mapping===rc)?(d===void 0&&(d=new it(new xn(1,1,1),new en({name:"BackgroundCubeMaterial",uniforms:lo(nr.backgroundCube.uniforms),vertexShader:nr.backgroundCube.vertexShader,fragmentShader:nr.backgroundCube.fragmentShader,side:yn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),d.geometry.deleteAttribute("normal"),d.geometry.deleteAttribute("uv"),d.onBeforeRender=function(T,S,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(d.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(d)),co.copy(y.backgroundRotation),co.x*=-1,co.y*=-1,co.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(co.y*=-1,co.z*=-1),d.material.uniforms.envMap.value=w,d.material.uniforms.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,d.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,d.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,d.material.uniforms.backgroundRotation.value.setFromMatrix4(TM.makeRotationFromEuler(co)),d.material.toneMapped=mt.getTransfer(w.colorSpace)!==Et,(u!==w||h!==w.version||f!==n.toneMapping)&&(d.material.needsUpdate=!0,u=w,h=w.version,f=n.toneMapping),d.layers.enableAll(),v.unshift(d,d.geometry,d.material,0,0,null)):w&&w.isTexture&&(c===void 0&&(c=new it(new an(2,2),new en({name:"BackgroundMaterial",uniforms:lo(nr.background.uniforms),vertexShader:nr.background.vertexShader,fragmentShader:nr.background.fragmentShader,side:ki,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=w,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=mt.getTransfer(w.colorSpace)!==Et,w.matrixAutoUpdate===!0&&w.updateMatrix(),c.material.uniforms.uvTransform.value.copy(w.matrix),(u!==w||h!==w.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,u=w,h=w.version,f=n.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null))}function p(v,y){v.getRGB(th,Sp(n)),i.buffers.color.setClear(th.r,th.g,th.b,y,o)}function b(){d!==void 0&&(d.geometry.dispose(),d.material.dispose(),d=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,y=1){a.set(v),l=y,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(v){l=v,p(a,l)},render:x,addToRenderList:m,dispose:b}}function EM(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=h(null),s=r,o=!1;function a(_,E,C,I,N){let F=!1,z=u(I,C,E);s!==z&&(s=z,c(s.object)),F=f(_,I,C,N),F&&g(_,I,C,N),N!==null&&e.update(N,n.ELEMENT_ARRAY_BUFFER),(F||o)&&(o=!1,y(_,E,C,I),N!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(N).buffer))}function l(){return n.createVertexArray()}function c(_){return n.bindVertexArray(_)}function d(_){return n.deleteVertexArray(_)}function u(_,E,C){let I=C.wireframe===!0,N=i[_.id];N===void 0&&(N={},i[_.id]=N);let F=N[E.id];F===void 0&&(F={},N[E.id]=F);let z=F[I];return z===void 0&&(z=h(l()),F[I]=z),z}function h(_){let E=[],C=[],I=[];for(let N=0;N<t;N++)E[N]=0,C[N]=0,I[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:E,enabledAttributes:C,attributeDivisors:I,object:_,attributes:{},index:null}}function f(_,E,C,I){let N=s.attributes,F=E.attributes,z=0,U=C.getAttributes();for(let P in U)if(U[P].location>=0){let q=N[P],W=F[P];if(W===void 0&&(P==="instanceMatrix"&&_.instanceMatrix&&(W=_.instanceMatrix),P==="instanceColor"&&_.instanceColor&&(W=_.instanceColor)),q===void 0||q.attribute!==W||W&&q.data!==W.data)return!0;z++}return s.attributesNum!==z||s.index!==I}function g(_,E,C,I){let N={},F=E.attributes,z=0,U=C.getAttributes();for(let P in U)if(U[P].location>=0){let q=F[P];q===void 0&&(P==="instanceMatrix"&&_.instanceMatrix&&(q=_.instanceMatrix),P==="instanceColor"&&_.instanceColor&&(q=_.instanceColor));let W={};W.attribute=q,q&&q.data&&(W.data=q.data),N[P]=W,z++}s.attributes=N,s.attributesNum=z,s.index=I}function x(){let _=s.newAttributes;for(let E=0,C=_.length;E<C;E++)_[E]=0}function m(_){p(_,0)}function p(_,E){let C=s.newAttributes,I=s.enabledAttributes,N=s.attributeDivisors;C[_]=1,I[_]===0&&(n.enableVertexAttribArray(_),I[_]=1),N[_]!==E&&(n.vertexAttribDivisor(_,E),N[_]=E)}function b(){let _=s.newAttributes,E=s.enabledAttributes;for(let C=0,I=E.length;C<I;C++)E[C]!==_[C]&&(n.disableVertexAttribArray(C),E[C]=0)}function v(_,E,C,I,N,F,z){z===!0?n.vertexAttribIPointer(_,E,C,N,F):n.vertexAttribPointer(_,E,C,I,N,F)}function y(_,E,C,I){x();let N=I.attributes,F=C.getAttributes(),z=E.defaultAttributeValues;for(let U in F){let P=F[U];if(P.location>=0){let O=N[U];if(O===void 0&&(U==="instanceMatrix"&&_.instanceMatrix&&(O=_.instanceMatrix),U==="instanceColor"&&_.instanceColor&&(O=_.instanceColor)),O!==void 0){let q=O.normalized,W=O.itemSize,J=e.get(O);if(J===void 0)continue;let ie=J.buffer,V=J.type,G=J.bytesPerElement,te=V===n.INT||V===n.UNSIGNED_INT||O.gpuType===bu;if(O.isInterleavedBufferAttribute){let se=O.data,_e=se.stride,Le=O.offset;if(se.isInstancedInterleavedBuffer){for(let we=0;we<P.locationSize;we++)p(P.location+we,se.meshPerAttribute);_.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=se.meshPerAttribute*se.count)}else for(let we=0;we<P.locationSize;we++)m(P.location+we);n.bindBuffer(n.ARRAY_BUFFER,ie);for(let we=0;we<P.locationSize;we++)v(P.location+we,W/P.locationSize,V,q,_e*G,(Le+W/P.locationSize*we)*G,te)}else{if(O.isInstancedBufferAttribute){for(let se=0;se<P.locationSize;se++)p(P.location+se,O.meshPerAttribute);_.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=O.meshPerAttribute*O.count)}else for(let se=0;se<P.locationSize;se++)m(P.location+se);n.bindBuffer(n.ARRAY_BUFFER,ie);for(let se=0;se<P.locationSize;se++)v(P.location+se,W/P.locationSize,V,q,W*G,W/P.locationSize*se*G,te)}}else if(z!==void 0){let q=z[U];if(q!==void 0)switch(q.length){case 2:n.vertexAttrib2fv(P.location,q);break;case 3:n.vertexAttrib3fv(P.location,q);break;case 4:n.vertexAttrib4fv(P.location,q);break;default:n.vertexAttrib1fv(P.location,q)}}}}b()}function w(){A();for(let _ in i){let E=i[_];for(let C in E){let I=E[C];for(let N in I)d(I[N].object),delete I[N];delete E[C]}delete i[_]}}function T(_){if(i[_.id]===void 0)return;let E=i[_.id];for(let C in E){let I=E[C];for(let N in I)d(I[N].object),delete I[N];delete E[C]}delete i[_.id]}function S(_){for(let E in i){let C=i[E];if(C[_.id]===void 0)continue;let I=C[_.id];for(let N in I)d(I[N].object),delete I[N];delete C[_.id]}}function A(){M(),o=!0,s!==r&&(s=r,c(s.object))}function M(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:A,resetDefaultState:M,dispose:w,releaseStatesOfGeometry:T,releaseStatesOfProgram:S,initAttributes:x,enableAttribute:m,disableUnusedAttributes:b}}function RM(n,e,t){let i;function r(c){i=c}function s(c,d){n.drawArrays(i,c,d),t.update(d,i,1)}function o(c,d,u){u!==0&&(n.drawArraysInstanced(i,c,d,u),t.update(d,i,u))}function a(c,d,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,d,0,u);let f=0;for(let g=0;g<u;g++)f+=d[g];t.update(f,i,1)}function l(c,d,u,h){if(u===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<c.length;g++)o(c[g],d[g],h[g]);else{f.multiDrawArraysInstancedWEBGL(i,c,0,d,0,h,0,u);let g=0;for(let x=0;x<u;x++)g+=d[x]*h[x];t.update(g,i,1)}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function CM(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let S=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(S.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(S){return!(S!==Nn&&i.convert(S)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(S){let A=S===Ir&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(S!==tr&&i.convert(S)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&S!==pi&&!A)}function l(S){if(S==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";S="mediump"}return S==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",d=l(c);d!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",d,"instead."),c=d);let u=t.logarithmicDepthBuffer===!0,h=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),b=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),v=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),w=g>0,T=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:h,maxTextures:f,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:b,maxVaryings:v,maxFragmentUniforms:y,vertexTextures:w,maxSamples:T}}function kM(n){let e=this,t=null,i=0,r=!1,s=!1,o=new qi,a=new at,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,h){let f=u.length!==0||h||i!==0||r;return r=h,i=u.length,f},this.beginShadows=function(){s=!0,d(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,h){t=d(u,h,0)},this.setState=function(u,h,f){let g=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,p=n.get(u);if(!r||g===null||g.length===0||s&&!m)s?d(null):c();else{let b=s?0:i,v=b*4,y=p.clippingState||null;l.value=y,y=d(g,h,v,f);for(let w=0;w!==v;++w)y[w]=t[w];p.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function d(u,h,f,g){let x=u!==null?u.length:0,m=null;if(x!==0){if(m=l.value,g!==!0||m===null){let p=f+x*4,b=h.matrixWorldInverse;a.getNormalMatrix(b),(m===null||m.length<p)&&(m=new Float32Array(p));for(let v=0,y=f;v!==x;++v,y+=4)o.copy(u[v]).applyMatrix4(b,a),o.normal.toArray(m,y),m[y+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}function IM(n){let e=new WeakMap;function t(o,a){return a===va?o.mapping=so:a===vu&&(o.mapping=oo),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===va||a===vu)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new $d(l.height);return c.fromEquirectangularTexture(n,o),e.set(o,c),o.addEventListener("dispose",r),t(c.texture,o.mapping)}else return null}}return o}function r(o){let a=o.target;a.removeEventListener("dispose",r);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function s(){e=new WeakMap}return{get:i,dispose:s}}var Ta=4,w1=[.125,.215,.35,.446,.526,.582],fo=20,Cp=new ni,M1=new Xe,kp=null,Ip=0,Pp=0,Lp=!1,ho=(1+Math.sqrt(5))/2,Sa=1/ho,S1=[new H(-ho,Sa,0),new H(ho,Sa,0),new H(-Sa,0,ho),new H(Sa,0,ho),new H(0,ho,-Sa),new H(0,ho,Sa),new H(-1,1,-1),new H(1,1,-1),new H(-1,1,1),new H(1,1,1)],PM=new H,Ea=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,r=100,s={}){let{size:o=256,position:a=PM}=s;kp=this._renderer.getRenderTarget(),Ip=this._renderer.getActiveCubeFace(),Pp=this._renderer.getActiveMipmapLevel(),Lp=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,i,r,l,a),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=E1(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=A1(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(kp,Ip,Pp),this._renderer.xr.enabled=Lp,e.scissorTest=!1,nh(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===so||e.mapping===oo?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),kp=this._renderer.getRenderTarget(),Ip=this._renderer.getActiveCubeFace(),Pp=this._renderer.getActiveMipmapLevel(),Lp=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Ln,minFilter:Ln,generateMipmaps:!1,type:Ir,format:Nn,colorSpace:gn,depthBuffer:!1},r=T1(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=T1(e,t,i);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=LM(s)),this._blurMaterial=DM(s,e,t)}return r}_compileMaterial(e){let t=new it(this._lodPlanes[0],e);this._renderer.compile(t,Cp)}_sceneToCubeUV(e,t,i,r,s){let l=new Zt(90,1,t,i),c=[1,-1,1,1,1,1],d=[1,1,1,-1,-1,-1],u=this._renderer,h=u.autoClear,f=u.toneMapping;u.getClearColor(M1),u.toneMapping=kr,u.autoClear=!1;let g=new gt({name:"PMREM.Background",side:yn,depthWrite:!1,depthTest:!1}),x=new it(new xn,g),m=!1,p=e.background;p?p.isColor&&(g.color.copy(p),e.background=null,m=!0):(g.color.copy(M1),m=!0);for(let b=0;b<6;b++){let v=b%3;v===0?(l.up.set(0,c[b],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x+d[b],s.y,s.z)):v===1?(l.up.set(0,0,c[b]),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y+d[b],s.z)):(l.up.set(0,c[b],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y,s.z+d[b]));let y=this._cubeSize;nh(r,v*y,b>2?y:0,y,y),u.setRenderTarget(r),m&&u.render(x,l),u.render(e,l)}x.geometry.dispose(),x.material.dispose(),u.toneMapping=f,u.autoClear=h,e.background=p}_textureToCubeUV(e,t){let i=this._renderer,r=e.mapping===so||e.mapping===oo;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=E1()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=A1());let s=r?this._cubemapMaterial:this._equirectMaterial,o=new it(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=e;let l=this._cubeSize;nh(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(o,Cp)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let s=1;s<r;s++){let o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=S1[(r-s-1)%S1.length];this._blur(e,s-1,s,o,a)}t.autoClear=i}_blur(e,t,i,r,s){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,r,"latitudinal",s),this._halfBlur(o,e,i,i,r,"longitudinal",s)}_halfBlur(e,t,i,r,s,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let d=3,u=new it(this._lodPlanes[r],c),h=c.uniforms,f=this._sizeLods[i]-1,g=isFinite(s)?Math.PI/(2*f):2*Math.PI/(2*fo-1),x=s/g,m=isFinite(s)?1+Math.floor(d*x):fo;m>fo&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${fo}`);let p=[],b=0;for(let S=0;S<fo;++S){let A=S/x,M=Math.exp(-A*A/2);p.push(M),S===0?b+=M:S<m&&(b+=2*M)}for(let S=0;S<p.length;S++)p[S]=p[S]/b;h.envMap.value=e.texture,h.samples.value=m,h.weights.value=p,h.latitudinal.value=o==="latitudinal",a&&(h.poleAxis.value=a);let{_lodMax:v}=this;h.dTheta.value=g,h.mipInt.value=v-i;let y=this._sizeLods[r],w=3*y*(r>v-Ta?r-v+Ta:0),T=4*(this._cubeSize-y);nh(t,w,T,3*y,2*y),l.setRenderTarget(t),l.render(u,Cp)}};function LM(n){let e=[],t=[],i=[],r=n,s=n-Ta+1+w1.length;for(let o=0;o<s;o++){let a=Math.pow(2,r);t.push(a);let l=1/a;o>n-Ta?l=w1[o-n+Ta-1]:o===0&&(l=0),i.push(l);let c=1/(a-2),d=-c,u=1+c,h=[d,d,u,d,u,u,d,d,u,u,d,u],f=6,g=6,x=3,m=2,p=1,b=new Float32Array(x*g*f),v=new Float32Array(m*g*f),y=new Float32Array(p*g*f);for(let T=0;T<f;T++){let S=T%3*2/3-1,A=T>2?0:-1,M=[S,A,0,S+2/3,A,0,S+2/3,A+1,0,S,A,0,S+2/3,A+1,0,S,A+1,0];b.set(M,x*g*T),v.set(h,m*g*T);let _=[T,T,T,T,T,T];y.set(_,p*g*T)}let w=new dt;w.setAttribute("position",new qt(b,x)),w.setAttribute("uv",new qt(v,m)),w.setAttribute("faceIndex",new qt(y,p)),e.push(w),r>Ta&&r--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function T1(n,e,t){let i=new Hn(n,e,t);return i.texture.mapping=rc,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function nh(n,e,t,i,r){n.viewport.set(e,t,i,r),n.scissor.set(e,t,i,r)}function DM(n,e,t){let i=new Float32Array(fo),r=new H(0,1,0);return new en({name:"SphericalGaussianBlur",defines:{n:fo,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Vp(),fragmentShader:`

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
		`,blending:Rr,depthTest:!1,depthWrite:!1})}function A1(){return new en({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Vp(),fragmentShader:`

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
		`,blending:Rr,depthTest:!1,depthWrite:!1})}function E1(){return new en({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Vp(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Rr,depthTest:!1,depthWrite:!1})}function Vp(){return`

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
	`}function NM(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){let l=a.mapping,c=l===va||l===vu,d=l===so||l===oo;if(c||d){let u=e.get(a),h=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==h)return t===null&&(t=new Ea(n)),u=c?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{let f=a.image;return c&&f&&f.height>0||d&&f&&r(f)?(t===null&&(t=new Ea(n)),u=c?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",s),u.texture):null}}}return a}function r(a){let l=0,c=6;for(let d=0;d<c;d++)a[d]!==void 0&&l++;return l===c}function s(a){let l=a.target;l.removeEventListener("dispose",s);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function BM(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let r;switch(i){case"WEBGL_depth_texture":r=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=n.getExtension(i)}return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let r=t(i);return r===null&&uc("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function UM(n,e,t,i){let r={},s=new WeakMap;function o(u){let h=u.target;h.index!==null&&e.remove(h.index);for(let g in h.attributes)e.remove(h.attributes[g]);h.removeEventListener("dispose",o),delete r[h.id];let f=s.get(h);f&&(e.remove(f),s.delete(h)),i.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,t.memory.geometries--}function a(u,h){return r[h.id]===!0||(h.addEventListener("dispose",o),r[h.id]=!0,t.memory.geometries++),h}function l(u){let h=u.attributes;for(let f in h)e.update(h[f],n.ARRAY_BUFFER)}function c(u){let h=[],f=u.index,g=u.attributes.position,x=0;if(f!==null){let b=f.array;x=f.version;for(let v=0,y=b.length;v<y;v+=3){let w=b[v+0],T=b[v+1],S=b[v+2];h.push(w,T,T,S,S,w)}}else if(g!==void 0){let b=g.array;x=g.version;for(let v=0,y=b.length/3-1;v<y;v+=3){let w=v+0,T=v+1,S=v+2;h.push(w,T,T,S,S,w)}}else return;let m=new(Mp(h)?Rl:El)(h,1);m.version=x;let p=s.get(u);p&&e.remove(p),s.set(u,m)}function d(u){let h=s.get(u);if(h){let f=u.index;f!==null&&h.version<f.version&&c(u)}else c(u);return s.get(u)}return{get:a,update:l,getWireframeAttribute:d}}function FM(n,e,t){let i;function r(h){i=h}let s,o;function a(h){s=h.type,o=h.bytesPerElement}function l(h,f){n.drawElements(i,f,s,h*o),t.update(f,i,1)}function c(h,f,g){g!==0&&(n.drawElementsInstanced(i,f,s,h*o,g),t.update(f,i,g))}function d(h,f,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,s,h,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];t.update(m,i,1)}function u(h,f,g,x){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<h.length;p++)c(h[p]/o,f[p],x[p]);else{m.multiDrawElementsInstancedWEBGL(i,f,0,s,h,0,x,0,g);let p=0;for(let b=0;b<g;b++)p+=f[b]*x[b];t.update(p,i,1)}}this.setMode=r,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=d,this.renderMultiDrawInstances=u}function OM(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(s/3);break;case n.LINES:t.lines+=a*(s/2);break;case n.LINE_STRIP:t.lines+=a*(s-1);break;case n.LINE_LOOP:t.lines+=a*s;break;case n.POINTS:t.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function zM(n,e,t){let i=new WeakMap,r=new bt;function s(o,a,l){let c=o.morphTargetInfluences,d=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=d!==void 0?d.length:0,h=i.get(a);if(h===void 0||h.count!==u){let M=function(){S.dispose(),i.delete(a),a.removeEventListener("dispose",M)};h!==void 0&&h.texture.dispose();let f=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],b=a.morphAttributes.color||[],v=0;f===!0&&(v=1),g===!0&&(v=2),x===!0&&(v=3);let y=a.attributes.position.count*v,w=1;y>e.maxTextureSize&&(w=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let T=new Float32Array(y*w*4*u),S=new Sl(T,y,w,u);S.type=pi,S.needsUpdate=!0;let A=v*4;for(let _=0;_<u;_++){let E=m[_],C=p[_],I=b[_],N=y*w*4*_;for(let F=0;F<E.count;F++){let z=F*A;f===!0&&(r.fromBufferAttribute(E,F),T[N+z+0]=r.x,T[N+z+1]=r.y,T[N+z+2]=r.z,T[N+z+3]=0),g===!0&&(r.fromBufferAttribute(C,F),T[N+z+4]=r.x,T[N+z+5]=r.y,T[N+z+6]=r.z,T[N+z+7]=0),x===!0&&(r.fromBufferAttribute(I,F),T[N+z+8]=r.x,T[N+z+9]=r.y,T[N+z+10]=r.z,T[N+z+11]=I.itemSize===4?r.w:1)}}h={count:u,texture:S,size:new Me(y,w)},i.set(a,h),a.addEventListener("dispose",M)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let g=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",h.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",h.size)}return{update:s}}function HM(n,e,t,i){let r=new WeakMap;function s(l){let c=i.render.frame,d=l.geometry,u=e.get(l,d);if(r.get(u)!==c&&(e.update(u),r.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),r.get(l)!==c&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){let h=l.skeleton;r.get(h)!==c&&(h.update(),r.set(h,c))}return u}function o(){r=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:s,dispose:o}}var X1=new Xt,R1=new eo(1,1),$1=new Sl,Y1=new qd,K1=new kl,C1=[],k1=[],I1=new Float32Array(16),P1=new Float32Array(9),L1=new Float32Array(4);function Ca(n,e,t){let i=n[0];if(i<=0||i>0)return n;let r=e*t,s=C1[r];if(s===void 0&&(s=new Float32Array(r),C1[r]=s),e!==0){i.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(s,a)}return s}function tn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function nn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function rh(n,e){let t=k1[e];t===void 0&&(t=new Int32Array(e),k1[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function GM(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function VM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(tn(t,e))return;n.uniform2fv(this.addr,e),nn(t,e)}}function WM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(tn(t,e))return;n.uniform3fv(this.addr,e),nn(t,e)}}function qM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(tn(t,e))return;n.uniform4fv(this.addr,e),nn(t,e)}}function XM(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(tn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),nn(t,e)}else{if(tn(t,i))return;L1.set(i),n.uniformMatrix2fv(this.addr,!1,L1),nn(t,i)}}function $M(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(tn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),nn(t,e)}else{if(tn(t,i))return;P1.set(i),n.uniformMatrix3fv(this.addr,!1,P1),nn(t,i)}}function YM(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(tn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),nn(t,e)}else{if(tn(t,i))return;I1.set(i),n.uniformMatrix4fv(this.addr,!1,I1),nn(t,i)}}function KM(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function ZM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(tn(t,e))return;n.uniform2iv(this.addr,e),nn(t,e)}}function jM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(tn(t,e))return;n.uniform3iv(this.addr,e),nn(t,e)}}function JM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(tn(t,e))return;n.uniform4iv(this.addr,e),nn(t,e)}}function QM(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function e3(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(tn(t,e))return;n.uniform2uiv(this.addr,e),nn(t,e)}}function t3(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(tn(t,e))return;n.uniform3uiv(this.addr,e),nn(t,e)}}function n3(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(tn(t,e))return;n.uniform4uiv(this.addr,e),nn(t,e)}}function i3(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?(R1.compareFunction=bp,s=R1):s=X1,t.setTexture2D(e||s,r)}function r3(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||Y1,r)}function s3(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTextureCube(e||K1,r)}function o3(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||$1,r)}function a3(n){switch(n){case 5126:return GM;case 35664:return VM;case 35665:return WM;case 35666:return qM;case 35674:return XM;case 35675:return $M;case 35676:return YM;case 5124:case 35670:return KM;case 35667:case 35671:return ZM;case 35668:case 35672:return jM;case 35669:case 35673:return JM;case 5125:return QM;case 36294:return e3;case 36295:return t3;case 36296:return n3;case 35678:case 36198:case 36298:case 36306:case 35682:return i3;case 35679:case 36299:case 36307:return r3;case 35680:case 36300:case 36308:case 36293:return s3;case 36289:case 36303:case 36311:case 36292:return o3}}function l3(n,e){n.uniform1fv(this.addr,e)}function c3(n,e){let t=Ca(e,this.size,2);n.uniform2fv(this.addr,t)}function d3(n,e){let t=Ca(e,this.size,3);n.uniform3fv(this.addr,t)}function u3(n,e){let t=Ca(e,this.size,4);n.uniform4fv(this.addr,t)}function h3(n,e){let t=Ca(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function f3(n,e){let t=Ca(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function p3(n,e){let t=Ca(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function m3(n,e){n.uniform1iv(this.addr,e)}function g3(n,e){n.uniform2iv(this.addr,e)}function x3(n,e){n.uniform3iv(this.addr,e)}function v3(n,e){n.uniform4iv(this.addr,e)}function y3(n,e){n.uniform1uiv(this.addr,e)}function b3(n,e){n.uniform2uiv(this.addr,e)}function _3(n,e){n.uniform3uiv(this.addr,e)}function w3(n,e){n.uniform4uiv(this.addr,e)}function M3(n,e,t){let i=this.cache,r=e.length,s=rh(t,r);tn(i,s)||(n.uniform1iv(this.addr,s),nn(i,s));for(let o=0;o!==r;++o)t.setTexture2D(e[o]||X1,s[o])}function S3(n,e,t){let i=this.cache,r=e.length,s=rh(t,r);tn(i,s)||(n.uniform1iv(this.addr,s),nn(i,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||Y1,s[o])}function T3(n,e,t){let i=this.cache,r=e.length,s=rh(t,r);tn(i,s)||(n.uniform1iv(this.addr,s),nn(i,s));for(let o=0;o!==r;++o)t.setTextureCube(e[o]||K1,s[o])}function A3(n,e,t){let i=this.cache,r=e.length,s=rh(t,r);tn(i,s)||(n.uniform1iv(this.addr,s),nn(i,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||$1,s[o])}function E3(n){switch(n){case 5126:return l3;case 35664:return c3;case 35665:return d3;case 35666:return u3;case 35674:return h3;case 35675:return f3;case 35676:return p3;case 5124:case 35670:return m3;case 35667:case 35671:return g3;case 35668:case 35672:return x3;case 35669:case 35673:return v3;case 5125:return y3;case 36294:return b3;case 36295:return _3;case 36296:return w3;case 35678:case 36198:case 36298:case 36306:case 35682:return M3;case 35679:case 36299:case 36307:return S3;case 35680:case 36300:case 36308:case 36293:return T3;case 36289:case 36303:case 36311:case 36292:return A3}}var Np=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=a3(t.type)}},Bp=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=E3(t.type)}},Up=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let r=this.seq;for(let s=0,o=r.length;s!==o;++s){let a=r[s];a.setValue(e,t[a.id],i)}}},Dp=/(\w+)(\])?(\[|\.)?/g;function D1(n,e){n.seq.push(e),n.map[e.id]=e}function R3(n,e,t){let i=n.name,r=i.length;for(Dp.lastIndex=0;;){let s=Dp.exec(i),o=Dp.lastIndex,a=s[1],l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===r){D1(t,c===void 0?new Np(a,n,e):new Bp(a,n,e));break}else{let u=t.map[a];u===void 0&&(u=new Up(a),D1(t,u)),t=u}}}var Aa=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){let s=e.getActiveUniform(t,r),o=e.getUniformLocation(t,s.name);R3(s,o,this)}}setValue(e,t,i,r){let s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){let r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,o=t.length;s!==o;++s){let a=t[s],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,r)}}static seqWithValue(e,t){let i=[];for(let r=0,s=e.length;r!==s;++r){let o=e[r];o.id in t&&i.push(o)}return i}};function N1(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var C3=37297,k3=0;function I3(n,e){let t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}var B1=new at;function P3(n){mt._getMatrix(B1,mt.workingColorSpace,n);let e=`mat3( ${B1.elements.map(t=>t.toFixed(4))} )`;switch(mt.getTransfer(n)){case wl:return[e,"LinearTransferOETF"];case Et:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function U1(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=n.getShaderInfoLog(e).trim();if(i&&r==="")return"";let s=/ERROR: 0:(\d+)/.exec(r);if(s){let o=parseInt(s[1]);return t.toUpperCase()+`

`+r+`

`+I3(n.getShaderSource(e),o)}else return r}function L3(n,e){let t=P3(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function D3(n,e){let t;switch(e){case qg:t="Linear";break;case Xg:t="Reinhard";break;case $g:t="Cineon";break;case Yg:t="ACESFilmic";break;case Zg:t="AgX";break;case jg:t="Neutral";break;case Kg:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var ih=new H;function N3(){mt.getLuminanceCoefficients(ih);let n=ih.x.toFixed(4),e=ih.y.toFixed(4),t=ih.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function B3(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(hc).join(`
`)}function U3(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function F3(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){let s=n.getActiveAttrib(e,r),o=s.name,a=1;s.type===n.FLOAT_MAT2&&(a=2),s.type===n.FLOAT_MAT3&&(a=3),s.type===n.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function hc(n){return n!==""}function F1(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function O1(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var O3=/^[ \t]*#include +<([\w\d./]+)>/gm;function Fp(n){return n.replace(O3,H3)}var z3=new Map;function H3(n,e){let t=ut[e];if(t===void 0){let i=z3.get(e);if(i!==void 0)t=ut[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Fp(t)}var G3=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function z1(n){return n.replace(G3,V3)}function V3(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function H1(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function W3(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===op?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===Sg?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===er&&(e="SHADOWMAP_TYPE_VSM"),e}function q3(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case so:case oo:e="ENVMAP_TYPE_CUBE";break;case rc:e="ENVMAP_TYPE_CUBE_UV";break}return e}function X3(n){let e="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===oo&&(e="ENVMAP_MODE_REFRACTION"),e}function $3(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case xu:e="ENVMAP_BLENDING_MULTIPLY";break;case Vg:e="ENVMAP_BLENDING_MIX";break;case Wg:e="ENVMAP_BLENDING_ADD";break}return e}function Y3(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function K3(n,e,t,i){let r=n.getContext(),s=t.defines,o=t.vertexShader,a=t.fragmentShader,l=W3(t),c=q3(t),d=X3(t),u=$3(t),h=Y3(t),f=B3(t),g=U3(s),x=r.createProgram(),m,p,b=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(hc).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(hc).join(`
`),p.length>0&&(p+=`
`)):(m=[H1(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+d:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(hc).join(`
`),p=[H1(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+d:"",t.envMap?"#define "+u:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==kr?"#define TONE_MAPPING":"",t.toneMapping!==kr?ut.tonemapping_pars_fragment:"",t.toneMapping!==kr?D3("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ut.colorspace_pars_fragment,L3("linearToOutputTexel",t.outputColorSpace),N3(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(hc).join(`
`)),o=Fp(o),o=F1(o,t),o=O1(o,t),a=Fp(a),a=F1(a,t),a=O1(a,t),o=z1(o),a=z1(a),t.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===_p?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===_p?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let v=b+m+o,y=b+p+a,w=N1(r,r.VERTEX_SHADER,v),T=N1(r,r.FRAGMENT_SHADER,y);r.attachShader(x,w),r.attachShader(x,T),t.index0AttributeName!==void 0?r.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(x,0,"position"),r.linkProgram(x);function S(E){if(n.debug.checkShaderErrors){let C=r.getProgramInfoLog(x).trim(),I=r.getShaderInfoLog(w).trim(),N=r.getShaderInfoLog(T).trim(),F=!0,z=!0;if(r.getProgramParameter(x,r.LINK_STATUS)===!1)if(F=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,x,w,T);else{let U=U1(r,w,"vertex"),P=U1(r,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(x,r.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+C+`
`+U+`
`+P)}else C!==""?console.warn("THREE.WebGLProgram: Program Info Log:",C):(I===""||N==="")&&(z=!1);z&&(E.diagnostics={runnable:F,programLog:C,vertexShader:{log:I,prefix:m},fragmentShader:{log:N,prefix:p}})}r.deleteShader(w),r.deleteShader(T),A=new Aa(r,x),M=F3(r,x)}let A;this.getUniforms=function(){return A===void 0&&S(this),A};let M;this.getAttributes=function(){return M===void 0&&S(this),M};let _=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return _===!1&&(_=r.getProgramParameter(x,C3)),_},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=k3++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=w,this.fragmentShader=T,this}var Z3=0,Op=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new zp(e),t.set(e,i)),i}},zp=class{constructor(e){this.id=Z3++,this.code=e,this.usedTimes=0}};function j3(n,e,t,i,r,s,o){let a=new Tl,l=new Op,c=new Set,d=[],u=r.logarithmicDepthBuffer,h=r.vertexTextures,f=r.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(M){return c.add(M),M===0?"uv":`uv${M}`}function m(M,_,E,C,I){let N=C.fog,F=I.geometry,z=M.isMeshStandardMaterial?C.environment:null,U=(M.isMeshStandardMaterial?t:e).get(M.envMap||z),P=U&&U.mapping===rc?U.image.height:null,O=g[M.type];M.precision!==null&&(f=r.getMaxPrecision(M.precision),f!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",f,"instead."));let q=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,W=q!==void 0?q.length:0,J=0;F.morphAttributes.position!==void 0&&(J=1),F.morphAttributes.normal!==void 0&&(J=2),F.morphAttributes.color!==void 0&&(J=3);let ie,V,G,te;if(O){let Te=nr[O];ie=Te.vertexShader,V=Te.fragmentShader}else ie=M.vertexShader,V=M.fragmentShader,l.update(M),G=l.getVertexShaderID(M),te=l.getFragmentShaderID(M);let se=n.getRenderTarget(),_e=n.state.buffers.depth.getReversed(),Le=I.isInstancedMesh===!0,we=I.isBatchedMesh===!0,Re=!!M.map,Ae=!!M.matcap,Y=!!U,k=!!M.aoMap,de=!!M.lightMap,K=!!M.bumpMap,ae=!!M.normalMap,X=!!M.displacementMap,ee=!!M.emissiveMap,oe=!!M.metalnessMap,L=!!M.roughnessMap,R=M.anisotropy>0,j=M.clearcoat>0,le=M.dispersion>0,B=M.iridescence>0,$=M.sheen>0,fe=M.transmission>0,me=R&&!!M.anisotropyMap,xe=j&&!!M.clearcoatMap,Ce=j&&!!M.clearcoatNormalMap,he=j&&!!M.clearcoatRoughnessMap,Se=B&&!!M.iridescenceMap,Pe=B&&!!M.iridescenceThicknessMap,ke=$&&!!M.sheenColorMap,be=$&&!!M.sheenRoughnessMap,Ke=!!M.specularMap,We=!!M.specularColorMap,rt=!!M.specularIntensityMap,Q=fe&&!!M.transmissionMap,De=fe&&!!M.thicknessMap,pe=!!M.gradientMap,ye=!!M.alphaMap,Be=M.alphaTest>0,Ne=!!M.alphaHash,tt=!!M.extensions,Ct=kr;M.toneMapped&&(se===null||se.isXRRenderTarget===!0)&&(Ct=n.toneMapping);let ge={shaderID:O,shaderType:M.type,shaderName:M.name,vertexShader:ie,fragmentShader:V,defines:M.defines,customVertexShaderID:G,customFragmentShaderID:te,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:f,batching:we,batchingColor:we&&I._colorsTexture!==null,instancing:Le,instancingColor:Le&&I.instanceColor!==null,instancingMorph:Le&&I.morphTexture!==null,supportsVertexTextures:h,outputColorSpace:se===null?n.outputColorSpace:se.isXRRenderTarget===!0?se.texture.colorSpace:gn,alphaToCoverage:!!M.alphaToCoverage,map:Re,matcap:Ae,envMap:Y,envMapMode:Y&&U.mapping,envMapCubeUVHeight:P,aoMap:k,lightMap:de,bumpMap:K,normalMap:ae,displacementMap:h&&X,emissiveMap:ee,normalMapObjectSpace:ae&&M.normalMapType===n1,normalMapTangentSpace:ae&&M.normalMapType===Qu,metalnessMap:oe,roughnessMap:L,anisotropy:R,anisotropyMap:me,clearcoat:j,clearcoatMap:xe,clearcoatNormalMap:Ce,clearcoatRoughnessMap:he,dispersion:le,iridescence:B,iridescenceMap:Se,iridescenceThicknessMap:Pe,sheen:$,sheenColorMap:ke,sheenRoughnessMap:be,specularMap:Ke,specularColorMap:We,specularIntensityMap:rt,transmission:fe,transmissionMap:Q,thicknessMap:De,gradientMap:pe,opaque:M.transparent===!1&&M.blending===Vs&&M.alphaToCoverage===!1,alphaMap:ye,alphaTest:Be,alphaHash:Ne,combine:M.combine,mapUv:Re&&x(M.map.channel),aoMapUv:k&&x(M.aoMap.channel),lightMapUv:de&&x(M.lightMap.channel),bumpMapUv:K&&x(M.bumpMap.channel),normalMapUv:ae&&x(M.normalMap.channel),displacementMapUv:X&&x(M.displacementMap.channel),emissiveMapUv:ee&&x(M.emissiveMap.channel),metalnessMapUv:oe&&x(M.metalnessMap.channel),roughnessMapUv:L&&x(M.roughnessMap.channel),anisotropyMapUv:me&&x(M.anisotropyMap.channel),clearcoatMapUv:xe&&x(M.clearcoatMap.channel),clearcoatNormalMapUv:Ce&&x(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:he&&x(M.clearcoatRoughnessMap.channel),iridescenceMapUv:Se&&x(M.iridescenceMap.channel),iridescenceThicknessMapUv:Pe&&x(M.iridescenceThicknessMap.channel),sheenColorMapUv:ke&&x(M.sheenColorMap.channel),sheenRoughnessMapUv:be&&x(M.sheenRoughnessMap.channel),specularMapUv:Ke&&x(M.specularMap.channel),specularColorMapUv:We&&x(M.specularColorMap.channel),specularIntensityMapUv:rt&&x(M.specularIntensityMap.channel),transmissionMapUv:Q&&x(M.transmissionMap.channel),thicknessMapUv:De&&x(M.thicknessMap.channel),alphaMapUv:ye&&x(M.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(ae||R),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!F.attributes.uv&&(Re||ye),fog:!!N,useFog:M.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:_e,skinning:I.isSkinnedMesh===!0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:W,morphTextureStride:J,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:n.shadowMap.enabled&&E.length>0,shadowMapType:n.shadowMap.type,toneMapping:Ct,decodeVideoTexture:Re&&M.map.isVideoTexture===!0&&mt.getTransfer(M.map.colorSpace)===Et,decodeVideoTextureEmissive:ee&&M.emissiveMap.isVideoTexture===!0&&mt.getTransfer(M.emissiveMap.colorSpace)===Et,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===Lt,flipSided:M.side===yn,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:tt&&M.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(tt&&M.extensions.multiDraw===!0||we)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return ge.vertexUv1s=c.has(1),ge.vertexUv2s=c.has(2),ge.vertexUv3s=c.has(3),c.clear(),ge}function p(M){let _=[];if(M.shaderID?_.push(M.shaderID):(_.push(M.customVertexShaderID),_.push(M.customFragmentShaderID)),M.defines!==void 0)for(let E in M.defines)_.push(E),_.push(M.defines[E]);return M.isRawShaderMaterial===!1&&(b(_,M),v(_,M),_.push(n.outputColorSpace)),_.push(M.customProgramCacheKey),_.join()}function b(M,_){M.push(_.precision),M.push(_.outputColorSpace),M.push(_.envMapMode),M.push(_.envMapCubeUVHeight),M.push(_.mapUv),M.push(_.alphaMapUv),M.push(_.lightMapUv),M.push(_.aoMapUv),M.push(_.bumpMapUv),M.push(_.normalMapUv),M.push(_.displacementMapUv),M.push(_.emissiveMapUv),M.push(_.metalnessMapUv),M.push(_.roughnessMapUv),M.push(_.anisotropyMapUv),M.push(_.clearcoatMapUv),M.push(_.clearcoatNormalMapUv),M.push(_.clearcoatRoughnessMapUv),M.push(_.iridescenceMapUv),M.push(_.iridescenceThicknessMapUv),M.push(_.sheenColorMapUv),M.push(_.sheenRoughnessMapUv),M.push(_.specularMapUv),M.push(_.specularColorMapUv),M.push(_.specularIntensityMapUv),M.push(_.transmissionMapUv),M.push(_.thicknessMapUv),M.push(_.combine),M.push(_.fogExp2),M.push(_.sizeAttenuation),M.push(_.morphTargetsCount),M.push(_.morphAttributeCount),M.push(_.numDirLights),M.push(_.numPointLights),M.push(_.numSpotLights),M.push(_.numSpotLightMaps),M.push(_.numHemiLights),M.push(_.numRectAreaLights),M.push(_.numDirLightShadows),M.push(_.numPointLightShadows),M.push(_.numSpotLightShadows),M.push(_.numSpotLightShadowsWithMaps),M.push(_.numLightProbes),M.push(_.shadowMapType),M.push(_.toneMapping),M.push(_.numClippingPlanes),M.push(_.numClipIntersection),M.push(_.depthPacking)}function v(M,_){a.disableAll(),_.supportsVertexTextures&&a.enable(0),_.instancing&&a.enable(1),_.instancingColor&&a.enable(2),_.instancingMorph&&a.enable(3),_.matcap&&a.enable(4),_.envMap&&a.enable(5),_.normalMapObjectSpace&&a.enable(6),_.normalMapTangentSpace&&a.enable(7),_.clearcoat&&a.enable(8),_.iridescence&&a.enable(9),_.alphaTest&&a.enable(10),_.vertexColors&&a.enable(11),_.vertexAlphas&&a.enable(12),_.vertexUv1s&&a.enable(13),_.vertexUv2s&&a.enable(14),_.vertexUv3s&&a.enable(15),_.vertexTangents&&a.enable(16),_.anisotropy&&a.enable(17),_.alphaHash&&a.enable(18),_.batching&&a.enable(19),_.dispersion&&a.enable(20),_.batchingColor&&a.enable(21),M.push(a.mask),a.disableAll(),_.fog&&a.enable(0),_.useFog&&a.enable(1),_.flatShading&&a.enable(2),_.logarithmicDepthBuffer&&a.enable(3),_.reverseDepthBuffer&&a.enable(4),_.skinning&&a.enable(5),_.morphTargets&&a.enable(6),_.morphNormals&&a.enable(7),_.morphColors&&a.enable(8),_.premultipliedAlpha&&a.enable(9),_.shadowMapEnabled&&a.enable(10),_.doubleSided&&a.enable(11),_.flipSided&&a.enable(12),_.useDepthPacking&&a.enable(13),_.dithering&&a.enable(14),_.transmission&&a.enable(15),_.sheen&&a.enable(16),_.opaque&&a.enable(17),_.pointsUvs&&a.enable(18),_.decodeVideoTexture&&a.enable(19),_.decodeVideoTextureEmissive&&a.enable(20),_.alphaToCoverage&&a.enable(21),M.push(a.mask)}function y(M){let _=g[M.type],E;if(_){let C=nr[_];E=m1.clone(C.uniforms)}else E=M.uniforms;return E}function w(M,_){let E;for(let C=0,I=d.length;C<I;C++){let N=d[C];if(N.cacheKey===_){E=N,++E.usedTimes;break}}return E===void 0&&(E=new K3(n,_,M,s),d.push(E)),E}function T(M){if(--M.usedTimes===0){let _=d.indexOf(M);d[_]=d[d.length-1],d.pop(),M.destroy()}}function S(M){l.remove(M)}function A(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:y,acquireProgram:w,releaseProgram:T,releaseShaderCache:S,programs:d,dispose:A}}function J3(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function r(o,a,l){n.get(o)[a]=l}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function Q3(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function G1(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function V1(){let n=[],e=0,t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function o(u,h,f,g,x,m){let p=n[e];return p===void 0?(p={id:u.id,object:u,geometry:h,material:f,groupOrder:g,renderOrder:u.renderOrder,z:x,group:m},n[e]=p):(p.id=u.id,p.object=u,p.geometry=h,p.material=f,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=x,p.group=m),e++,p}function a(u,h,f,g,x,m){let p=o(u,h,f,g,x,m);f.transmission>0?i.push(p):f.transparent===!0?r.push(p):t.push(p)}function l(u,h,f,g,x,m){let p=o(u,h,f,g,x,m);f.transmission>0?i.unshift(p):f.transparent===!0?r.unshift(p):t.unshift(p)}function c(u,h){t.length>1&&t.sort(u||Q3),i.length>1&&i.sort(h||G1),r.length>1&&r.sort(h||G1)}function d(){for(let u=e,h=n.length;u<h;u++){let f=n[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:a,unshift:l,finish:d,sort:c}}function eS(){let n=new WeakMap;function e(i,r){let s=n.get(i),o;return s===void 0?(o=new V1,n.set(i,[o])):r>=s.length?(o=new V1,s.push(o)):o=s[r],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function tS(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new H,color:new Xe};break;case"SpotLight":t={position:new H,direction:new H,color:new Xe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new H,color:new Xe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new H,skyColor:new Xe,groundColor:new Xe};break;case"RectAreaLight":t={color:new Xe,position:new H,halfWidth:new H,halfHeight:new H};break}return n[e.id]=t,t}}}function nS(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Me};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Me};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Me,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var iS=0;function rS(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function sS(n){let e=new tS,t=nS(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new H);let r=new H,s=new ot,o=new ot;function a(c){let d=0,u=0,h=0;for(let M=0;M<9;M++)i.probe[M].set(0,0,0);let f=0,g=0,x=0,m=0,p=0,b=0,v=0,y=0,w=0,T=0,S=0;c.sort(rS);for(let M=0,_=c.length;M<_;M++){let E=c[M],C=E.color,I=E.intensity,N=E.distance,F=E.shadow&&E.shadow.map?E.shadow.map.texture:null;if(E.isAmbientLight)d+=C.r*I,u+=C.g*I,h+=C.b*I;else if(E.isLightProbe){for(let z=0;z<9;z++)i.probe[z].addScaledVector(E.sh.coefficients[z],I);S++}else if(E.isDirectionalLight){let z=e.get(E);if(z.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){let U=E.shadow,P=t.get(E);P.shadowIntensity=U.intensity,P.shadowBias=U.bias,P.shadowNormalBias=U.normalBias,P.shadowRadius=U.radius,P.shadowMapSize=U.mapSize,i.directionalShadow[f]=P,i.directionalShadowMap[f]=F,i.directionalShadowMatrix[f]=E.shadow.matrix,b++}i.directional[f]=z,f++}else if(E.isSpotLight){let z=e.get(E);z.position.setFromMatrixPosition(E.matrixWorld),z.color.copy(C).multiplyScalar(I),z.distance=N,z.coneCos=Math.cos(E.angle),z.penumbraCos=Math.cos(E.angle*(1-E.penumbra)),z.decay=E.decay,i.spot[x]=z;let U=E.shadow;if(E.map&&(i.spotLightMap[w]=E.map,w++,U.updateMatrices(E),E.castShadow&&T++),i.spotLightMatrix[x]=U.matrix,E.castShadow){let P=t.get(E);P.shadowIntensity=U.intensity,P.shadowBias=U.bias,P.shadowNormalBias=U.normalBias,P.shadowRadius=U.radius,P.shadowMapSize=U.mapSize,i.spotShadow[x]=P,i.spotShadowMap[x]=F,y++}x++}else if(E.isRectAreaLight){let z=e.get(E);z.color.copy(C).multiplyScalar(I),z.halfWidth.set(E.width*.5,0,0),z.halfHeight.set(0,E.height*.5,0),i.rectArea[m]=z,m++}else if(E.isPointLight){let z=e.get(E);if(z.color.copy(E.color).multiplyScalar(E.intensity),z.distance=E.distance,z.decay=E.decay,E.castShadow){let U=E.shadow,P=t.get(E);P.shadowIntensity=U.intensity,P.shadowBias=U.bias,P.shadowNormalBias=U.normalBias,P.shadowRadius=U.radius,P.shadowMapSize=U.mapSize,P.shadowCameraNear=U.camera.near,P.shadowCameraFar=U.camera.far,i.pointShadow[g]=P,i.pointShadowMap[g]=F,i.pointShadowMatrix[g]=E.shadow.matrix,v++}i.point[g]=z,g++}else if(E.isHemisphereLight){let z=e.get(E);z.skyColor.copy(E.color).multiplyScalar(I),z.groundColor.copy(E.groundColor).multiplyScalar(I),i.hemi[p]=z,p++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Fe.LTC_FLOAT_1,i.rectAreaLTC2=Fe.LTC_FLOAT_2):(i.rectAreaLTC1=Fe.LTC_HALF_1,i.rectAreaLTC2=Fe.LTC_HALF_2)),i.ambient[0]=d,i.ambient[1]=u,i.ambient[2]=h;let A=i.hash;(A.directionalLength!==f||A.pointLength!==g||A.spotLength!==x||A.rectAreaLength!==m||A.hemiLength!==p||A.numDirectionalShadows!==b||A.numPointShadows!==v||A.numSpotShadows!==y||A.numSpotMaps!==w||A.numLightProbes!==S)&&(i.directional.length=f,i.spot.length=x,i.rectArea.length=m,i.point.length=g,i.hemi.length=p,i.directionalShadow.length=b,i.directionalShadowMap.length=b,i.pointShadow.length=v,i.pointShadowMap.length=v,i.spotShadow.length=y,i.spotShadowMap.length=y,i.directionalShadowMatrix.length=b,i.pointShadowMatrix.length=v,i.spotLightMatrix.length=y+w-T,i.spotLightMap.length=w,i.numSpotLightShadowsWithMaps=T,i.numLightProbes=S,A.directionalLength=f,A.pointLength=g,A.spotLength=x,A.rectAreaLength=m,A.hemiLength=p,A.numDirectionalShadows=b,A.numPointShadows=v,A.numSpotShadows=y,A.numSpotMaps=w,A.numLightProbes=S,i.version=iS++)}function l(c,d){let u=0,h=0,f=0,g=0,x=0,m=d.matrixWorldInverse;for(let p=0,b=c.length;p<b;p++){let v=c[p];if(v.isDirectionalLight){let y=i.directional[u];y.direction.setFromMatrixPosition(v.matrixWorld),r.setFromMatrixPosition(v.target.matrixWorld),y.direction.sub(r),y.direction.transformDirection(m),u++}else if(v.isSpotLight){let y=i.spot[f];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(v.matrixWorld),r.setFromMatrixPosition(v.target.matrixWorld),y.direction.sub(r),y.direction.transformDirection(m),f++}else if(v.isRectAreaLight){let y=i.rectArea[g];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(m),o.identity(),s.copy(v.matrixWorld),s.premultiply(m),o.extractRotation(s),y.halfWidth.set(v.width*.5,0,0),y.halfHeight.set(0,v.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),g++}else if(v.isPointLight){let y=i.point[h];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(m),h++}else if(v.isHemisphereLight){let y=i.hemi[x];y.direction.setFromMatrixPosition(v.matrixWorld),y.direction.transformDirection(m),x++}}}return{setup:a,setupView:l,state:i}}function W1(n){let e=new sS(n),t=[],i=[];function r(d){c.camera=d,t.length=0,i.length=0}function s(d){t.push(d)}function o(d){i.push(d)}function a(){e.setup(t)}function l(d){e.setupView(t,d)}let c={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:c,setupLights:a,setupLightsView:l,pushLight:s,pushShadow:o}}function oS(n){let e=new WeakMap;function t(r,s=0){let o=e.get(r),a;return o===void 0?(a=new W1(n),e.set(r,[a])):s>=o.length?(a=new W1(n),o.push(a)):a=o[s],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var aS=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,lS=`uniform sampler2D shadow_pass;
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
}`;function cS(n,e,t){let i=new fa,r=new Me,s=new Me,o=new bt,a=new tu({depthPacking:t1}),l=new nu,c={},d=t.maxTextureSize,u={[ki]:yn,[yn]:ki,[Lt]:Lt},h=new en({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Me},radius:{value:4}},vertexShader:aS,fragmentShader:lS}),f=h.clone();f.defines.HORIZONTAL_PASS=1;let g=new dt;g.setAttribute("position",new qt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new it(g,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=op;let p=this.type;this.render=function(T,S,A){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;let M=n.getRenderTarget(),_=n.getActiveCubeFace(),E=n.getActiveMipmapLevel(),C=n.state;C.setBlending(Rr),C.buffers.color.setClear(1,1,1,1),C.buffers.depth.setTest(!0),C.setScissorTest(!1);let I=p!==er&&this.type===er,N=p===er&&this.type!==er;for(let F=0,z=T.length;F<z;F++){let U=T[F],P=U.shadow;if(P===void 0){console.warn("THREE.WebGLShadowMap:",U,"has no shadow.");continue}if(P.autoUpdate===!1&&P.needsUpdate===!1)continue;r.copy(P.mapSize);let O=P.getFrameExtents();if(r.multiply(O),s.copy(P.mapSize),(r.x>d||r.y>d)&&(r.x>d&&(s.x=Math.floor(d/O.x),r.x=s.x*O.x,P.mapSize.x=s.x),r.y>d&&(s.y=Math.floor(d/O.y),r.y=s.y*O.y,P.mapSize.y=s.y)),P.map===null||I===!0||N===!0){let W=this.type!==er?{minFilter:mn,magFilter:mn}:{};P.map!==null&&P.map.dispose(),P.map=new Hn(r.x,r.y,W),P.map.texture.name=U.name+".shadowMap",P.camera.updateProjectionMatrix()}n.setRenderTarget(P.map),n.clear();let q=P.getViewportCount();for(let W=0;W<q;W++){let J=P.getViewport(W);o.set(s.x*J.x,s.y*J.y,s.x*J.z,s.y*J.w),C.viewport(o),P.updateMatrices(U,W),i=P.getFrustum(),y(S,A,P.camera,U,this.type)}P.isPointLightShadow!==!0&&this.type===er&&b(P,A),P.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(M,_,E)};function b(T,S){let A=e.update(x);h.defines.VSM_SAMPLES!==T.blurSamples&&(h.defines.VSM_SAMPLES=T.blurSamples,f.defines.VSM_SAMPLES=T.blurSamples,h.needsUpdate=!0,f.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new Hn(r.x,r.y)),h.uniforms.shadow_pass.value=T.map.texture,h.uniforms.resolution.value=T.mapSize,h.uniforms.radius.value=T.radius,n.setRenderTarget(T.mapPass),n.clear(),n.renderBufferDirect(S,null,A,h,x,null),f.uniforms.shadow_pass.value=T.mapPass.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,n.setRenderTarget(T.map),n.clear(),n.renderBufferDirect(S,null,A,f,x,null)}function v(T,S,A,M){let _=null,E=A.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(E!==void 0)_=E;else if(_=A.isPointLight===!0?l:a,n.localClippingEnabled&&S.clipShadows===!0&&Array.isArray(S.clippingPlanes)&&S.clippingPlanes.length!==0||S.displacementMap&&S.displacementScale!==0||S.alphaMap&&S.alphaTest>0||S.map&&S.alphaTest>0){let C=_.uuid,I=S.uuid,N=c[C];N===void 0&&(N={},c[C]=N);let F=N[I];F===void 0&&(F=_.clone(),N[I]=F,S.addEventListener("dispose",w)),_=F}if(_.visible=S.visible,_.wireframe=S.wireframe,M===er?_.side=S.shadowSide!==null?S.shadowSide:S.side:_.side=S.shadowSide!==null?S.shadowSide:u[S.side],_.alphaMap=S.alphaMap,_.alphaTest=S.alphaTest,_.map=S.map,_.clipShadows=S.clipShadows,_.clippingPlanes=S.clippingPlanes,_.clipIntersection=S.clipIntersection,_.displacementMap=S.displacementMap,_.displacementScale=S.displacementScale,_.displacementBias=S.displacementBias,_.wireframeLinewidth=S.wireframeLinewidth,_.linewidth=S.linewidth,A.isPointLight===!0&&_.isMeshDistanceMaterial===!0){let C=n.properties.get(_);C.light=A}return _}function y(T,S,A,M,_){if(T.visible===!1)return;if(T.layers.test(S.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&_===er)&&(!T.frustumCulled||i.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,T.matrixWorld);let I=e.update(T),N=T.material;if(Array.isArray(N)){let F=I.groups;for(let z=0,U=F.length;z<U;z++){let P=F[z],O=N[P.materialIndex];if(O&&O.visible){let q=v(T,O,M,_);T.onBeforeShadow(n,T,S,A,I,q,P),n.renderBufferDirect(A,null,I,q,T,P),T.onAfterShadow(n,T,S,A,I,q,P)}}}else if(N.visible){let F=v(T,N,M,_);T.onBeforeShadow(n,T,S,A,I,F,null),n.renderBufferDirect(A,null,I,F,T,null),T.onAfterShadow(n,T,S,A,I,F,null)}}let C=T.children;for(let I=0,N=C.length;I<N;I++)y(C[I],S,A,M,_)}function w(T){T.target.removeEventListener("dispose",w);for(let A in c){let M=c[A],_=T.target.uuid;_ in M&&(M[_].dispose(),delete M[_])}}}var dS={[du]:uu,[hu]:mu,[fu]:gu,[Ws]:pu,[uu]:du,[mu]:hu,[gu]:fu,[pu]:Ws};function uS(n,e){function t(){let Q=!1,De=new bt,pe=null,ye=new bt(0,0,0,0);return{setMask:function(Be){pe!==Be&&!Q&&(n.colorMask(Be,Be,Be,Be),pe=Be)},setLocked:function(Be){Q=Be},setClear:function(Be,Ne,tt,Ct,ge){ge===!0&&(Be*=Ct,Ne*=Ct,tt*=Ct),De.set(Be,Ne,tt,Ct),ye.equals(De)===!1&&(n.clearColor(Be,Ne,tt,Ct),ye.copy(De))},reset:function(){Q=!1,pe=null,ye.set(-1,0,0,0)}}}function i(){let Q=!1,De=!1,pe=null,ye=null,Be=null;return{setReversed:function(Ne){if(De!==Ne){let tt=e.get("EXT_clip_control");Ne?tt.clipControlEXT(tt.LOWER_LEFT_EXT,tt.ZERO_TO_ONE_EXT):tt.clipControlEXT(tt.LOWER_LEFT_EXT,tt.NEGATIVE_ONE_TO_ONE_EXT),De=Ne;let Ct=Be;Be=null,this.setClear(Ct)}},getReversed:function(){return De},setTest:function(Ne){Ne?se(n.DEPTH_TEST):_e(n.DEPTH_TEST)},setMask:function(Ne){pe!==Ne&&!Q&&(n.depthMask(Ne),pe=Ne)},setFunc:function(Ne){if(De&&(Ne=dS[Ne]),ye!==Ne){switch(Ne){case du:n.depthFunc(n.NEVER);break;case uu:n.depthFunc(n.ALWAYS);break;case hu:n.depthFunc(n.LESS);break;case Ws:n.depthFunc(n.LEQUAL);break;case fu:n.depthFunc(n.EQUAL);break;case pu:n.depthFunc(n.GEQUAL);break;case mu:n.depthFunc(n.GREATER);break;case gu:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ye=Ne}},setLocked:function(Ne){Q=Ne},setClear:function(Ne){Be!==Ne&&(De&&(Ne=1-Ne),n.clearDepth(Ne),Be=Ne)},reset:function(){Q=!1,pe=null,ye=null,Be=null,De=!1}}}function r(){let Q=!1,De=null,pe=null,ye=null,Be=null,Ne=null,tt=null,Ct=null,ge=null;return{setTest:function(Te){Q||(Te?se(n.STENCIL_TEST):_e(n.STENCIL_TEST))},setMask:function(Te){De!==Te&&!Q&&(n.stencilMask(Te),De=Te)},setFunc:function(Te,Oe,lt){(pe!==Te||ye!==Oe||Be!==lt)&&(n.stencilFunc(Te,Oe,lt),pe=Te,ye=Oe,Be=lt)},setOp:function(Te,Oe,lt){(Ne!==Te||tt!==Oe||Ct!==lt)&&(n.stencilOp(Te,Oe,lt),Ne=Te,tt=Oe,Ct=lt)},setLocked:function(Te){Q=Te},setClear:function(Te){ge!==Te&&(n.clearStencil(Te),ge=Te)},reset:function(){Q=!1,De=null,pe=null,ye=null,Be=null,Ne=null,tt=null,Ct=null,ge=null}}}let s=new t,o=new i,a=new r,l=new WeakMap,c=new WeakMap,d={},u={},h=new WeakMap,f=[],g=null,x=!1,m=null,p=null,b=null,v=null,y=null,w=null,T=null,S=new Xe(0,0,0),A=0,M=!1,_=null,E=null,C=null,I=null,N=null,F=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,U=0,P=n.getParameter(n.VERSION);P.indexOf("WebGL")!==-1?(U=parseFloat(/^WebGL (\d)/.exec(P)[1]),z=U>=1):P.indexOf("OpenGL ES")!==-1&&(U=parseFloat(/^OpenGL ES (\d)/.exec(P)[1]),z=U>=2);let O=null,q={},W=n.getParameter(n.SCISSOR_BOX),J=n.getParameter(n.VIEWPORT),ie=new bt().fromArray(W),V=new bt().fromArray(J);function G(Q,De,pe,ye){let Be=new Uint8Array(4),Ne=n.createTexture();n.bindTexture(Q,Ne),n.texParameteri(Q,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(Q,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let tt=0;tt<pe;tt++)Q===n.TEXTURE_3D||Q===n.TEXTURE_2D_ARRAY?n.texImage3D(De,0,n.RGBA,1,1,ye,0,n.RGBA,n.UNSIGNED_BYTE,Be):n.texImage2D(De+tt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Be);return Ne}let te={};te[n.TEXTURE_2D]=G(n.TEXTURE_2D,n.TEXTURE_2D,1),te[n.TEXTURE_CUBE_MAP]=G(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),te[n.TEXTURE_2D_ARRAY]=G(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),te[n.TEXTURE_3D]=G(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),se(n.DEPTH_TEST),o.setFunc(Ws),K(!1),ae(sp),se(n.CULL_FACE),k(Rr);function se(Q){d[Q]!==!0&&(n.enable(Q),d[Q]=!0)}function _e(Q){d[Q]!==!1&&(n.disable(Q),d[Q]=!1)}function Le(Q,De){return u[Q]!==De?(n.bindFramebuffer(Q,De),u[Q]=De,Q===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=De),Q===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=De),!0):!1}function we(Q,De){let pe=f,ye=!1;if(Q){pe=h.get(De),pe===void 0&&(pe=[],h.set(De,pe));let Be=Q.textures;if(pe.length!==Be.length||pe[0]!==n.COLOR_ATTACHMENT0){for(let Ne=0,tt=Be.length;Ne<tt;Ne++)pe[Ne]=n.COLOR_ATTACHMENT0+Ne;pe.length=Be.length,ye=!0}}else pe[0]!==n.BACK&&(pe[0]=n.BACK,ye=!0);ye&&n.drawBuffers(pe)}function Re(Q){return g!==Q?(n.useProgram(Q),g=Q,!0):!1}let Ae={[ls]:n.FUNC_ADD,[Ag]:n.FUNC_SUBTRACT,[Eg]:n.FUNC_REVERSE_SUBTRACT};Ae[Rg]=n.MIN,Ae[Cg]=n.MAX;let Y={[kg]:n.ZERO,[Ig]:n.ONE,[Pg]:n.SRC_COLOR,[zd]:n.SRC_ALPHA,[Fg]:n.SRC_ALPHA_SATURATE,[Bg]:n.DST_COLOR,[Dg]:n.DST_ALPHA,[Lg]:n.ONE_MINUS_SRC_COLOR,[Hd]:n.ONE_MINUS_SRC_ALPHA,[Ug]:n.ONE_MINUS_DST_COLOR,[Ng]:n.ONE_MINUS_DST_ALPHA,[Og]:n.CONSTANT_COLOR,[zg]:n.ONE_MINUS_CONSTANT_COLOR,[Hg]:n.CONSTANT_ALPHA,[Gg]:n.ONE_MINUS_CONSTANT_ALPHA};function k(Q,De,pe,ye,Be,Ne,tt,Ct,ge,Te){if(Q===Rr){x===!0&&(_e(n.BLEND),x=!1);return}if(x===!1&&(se(n.BLEND),x=!0),Q!==Tg){if(Q!==m||Te!==M){if((p!==ls||y!==ls)&&(n.blendEquation(n.FUNC_ADD),p=ls,y=ls),Te)switch(Q){case Vs:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Cr:n.blendFunc(n.ONE,n.ONE);break;case ap:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case lp:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",Q);break}else switch(Q){case Vs:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Cr:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case ap:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case lp:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",Q);break}b=null,v=null,w=null,T=null,S.set(0,0,0),A=0,m=Q,M=Te}return}Be=Be||De,Ne=Ne||pe,tt=tt||ye,(De!==p||Be!==y)&&(n.blendEquationSeparate(Ae[De],Ae[Be]),p=De,y=Be),(pe!==b||ye!==v||Ne!==w||tt!==T)&&(n.blendFuncSeparate(Y[pe],Y[ye],Y[Ne],Y[tt]),b=pe,v=ye,w=Ne,T=tt),(Ct.equals(S)===!1||ge!==A)&&(n.blendColor(Ct.r,Ct.g,Ct.b,ge),S.copy(Ct),A=ge),m=Q,M=!1}function de(Q,De){Q.side===Lt?_e(n.CULL_FACE):se(n.CULL_FACE);let pe=Q.side===yn;De&&(pe=!pe),K(pe),Q.blending===Vs&&Q.transparent===!1?k(Rr):k(Q.blending,Q.blendEquation,Q.blendSrc,Q.blendDst,Q.blendEquationAlpha,Q.blendSrcAlpha,Q.blendDstAlpha,Q.blendColor,Q.blendAlpha,Q.premultipliedAlpha),o.setFunc(Q.depthFunc),o.setTest(Q.depthTest),o.setMask(Q.depthWrite),s.setMask(Q.colorWrite);let ye=Q.stencilWrite;a.setTest(ye),ye&&(a.setMask(Q.stencilWriteMask),a.setFunc(Q.stencilFunc,Q.stencilRef,Q.stencilFuncMask),a.setOp(Q.stencilFail,Q.stencilZFail,Q.stencilZPass)),ee(Q.polygonOffset,Q.polygonOffsetFactor,Q.polygonOffsetUnits),Q.alphaToCoverage===!0?se(n.SAMPLE_ALPHA_TO_COVERAGE):_e(n.SAMPLE_ALPHA_TO_COVERAGE)}function K(Q){_!==Q&&(Q?n.frontFace(n.CW):n.frontFace(n.CCW),_=Q)}function ae(Q){Q!==wg?(se(n.CULL_FACE),Q!==E&&(Q===sp?n.cullFace(n.BACK):Q===Mg?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):_e(n.CULL_FACE),E=Q}function X(Q){Q!==C&&(z&&n.lineWidth(Q),C=Q)}function ee(Q,De,pe){Q?(se(n.POLYGON_OFFSET_FILL),(I!==De||N!==pe)&&(n.polygonOffset(De,pe),I=De,N=pe)):_e(n.POLYGON_OFFSET_FILL)}function oe(Q){Q?se(n.SCISSOR_TEST):_e(n.SCISSOR_TEST)}function L(Q){Q===void 0&&(Q=n.TEXTURE0+F-1),O!==Q&&(n.activeTexture(Q),O=Q)}function R(Q,De,pe){pe===void 0&&(O===null?pe=n.TEXTURE0+F-1:pe=O);let ye=q[pe];ye===void 0&&(ye={type:void 0,texture:void 0},q[pe]=ye),(ye.type!==Q||ye.texture!==De)&&(O!==pe&&(n.activeTexture(pe),O=pe),n.bindTexture(Q,De||te[Q]),ye.type=Q,ye.texture=De)}function j(){let Q=q[O];Q!==void 0&&Q.type!==void 0&&(n.bindTexture(Q.type,null),Q.type=void 0,Q.texture=void 0)}function le(){try{n.compressedTexImage2D(...arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function B(){try{n.compressedTexImage3D(...arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function $(){try{n.texSubImage2D(...arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function fe(){try{n.texSubImage3D(...arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function me(){try{n.compressedTexSubImage2D(...arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function xe(){try{n.compressedTexSubImage3D(...arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function Ce(){try{n.texStorage2D(...arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function he(){try{n.texStorage3D(...arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function Se(){try{n.texImage2D(...arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function Pe(){try{n.texImage3D(...arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function ke(Q){ie.equals(Q)===!1&&(n.scissor(Q.x,Q.y,Q.z,Q.w),ie.copy(Q))}function be(Q){V.equals(Q)===!1&&(n.viewport(Q.x,Q.y,Q.z,Q.w),V.copy(Q))}function Ke(Q,De){let pe=c.get(De);pe===void 0&&(pe=new WeakMap,c.set(De,pe));let ye=pe.get(Q);ye===void 0&&(ye=n.getUniformBlockIndex(De,Q.name),pe.set(Q,ye))}function We(Q,De){let ye=c.get(De).get(Q);l.get(De)!==ye&&(n.uniformBlockBinding(De,ye,Q.__bindingPointIndex),l.set(De,ye))}function rt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),d={},O=null,q={},u={},h=new WeakMap,f=[],g=null,x=!1,m=null,p=null,b=null,v=null,y=null,w=null,T=null,S=new Xe(0,0,0),A=0,M=!1,_=null,E=null,C=null,I=null,N=null,ie.set(0,0,n.canvas.width,n.canvas.height),V.set(0,0,n.canvas.width,n.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:se,disable:_e,bindFramebuffer:Le,drawBuffers:we,useProgram:Re,setBlending:k,setMaterial:de,setFlipSided:K,setCullFace:ae,setLineWidth:X,setPolygonOffset:ee,setScissorTest:oe,activeTexture:L,bindTexture:R,unbindTexture:j,compressedTexImage2D:le,compressedTexImage3D:B,texImage2D:Se,texImage3D:Pe,updateUBOMapping:Ke,uniformBlockBinding:We,texStorage2D:Ce,texStorage3D:he,texSubImage2D:$,texSubImage3D:fe,compressedTexSubImage2D:me,compressedTexSubImage3D:xe,scissor:ke,viewport:be,reset:rt}}function hS(n,e,t,i,r,s,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Me,d=new WeakMap,u,h=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(L,R){return f?new OffscreenCanvas(L,R):ca("canvas")}function x(L,R,j){let le=1,B=oe(L);if((B.width>j||B.height>j)&&(le=j/Math.max(B.width,B.height)),le<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let $=Math.floor(le*B.width),fe=Math.floor(le*B.height);u===void 0&&(u=g($,fe));let me=R?g($,fe):u;return me.width=$,me.height=fe,me.getContext("2d").drawImage(L,0,0,$,fe),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+B.width+"x"+B.height+") to ("+$+"x"+fe+")."),me}else return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+B.width+"x"+B.height+")."),L;return L}function m(L){return L.generateMipmaps}function p(L){n.generateMipmap(L)}function b(L){return L.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?n.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function v(L,R,j,le,B=!1){if(L!==null){if(n[L]!==void 0)return n[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let $=R;if(R===n.RED&&(j===n.FLOAT&&($=n.R32F),j===n.HALF_FLOAT&&($=n.R16F),j===n.UNSIGNED_BYTE&&($=n.R8)),R===n.RED_INTEGER&&(j===n.UNSIGNED_BYTE&&($=n.R8UI),j===n.UNSIGNED_SHORT&&($=n.R16UI),j===n.UNSIGNED_INT&&($=n.R32UI),j===n.BYTE&&($=n.R8I),j===n.SHORT&&($=n.R16I),j===n.INT&&($=n.R32I)),R===n.RG&&(j===n.FLOAT&&($=n.RG32F),j===n.HALF_FLOAT&&($=n.RG16F),j===n.UNSIGNED_BYTE&&($=n.RG8)),R===n.RG_INTEGER&&(j===n.UNSIGNED_BYTE&&($=n.RG8UI),j===n.UNSIGNED_SHORT&&($=n.RG16UI),j===n.UNSIGNED_INT&&($=n.RG32UI),j===n.BYTE&&($=n.RG8I),j===n.SHORT&&($=n.RG16I),j===n.INT&&($=n.RG32I)),R===n.RGB_INTEGER&&(j===n.UNSIGNED_BYTE&&($=n.RGB8UI),j===n.UNSIGNED_SHORT&&($=n.RGB16UI),j===n.UNSIGNED_INT&&($=n.RGB32UI),j===n.BYTE&&($=n.RGB8I),j===n.SHORT&&($=n.RGB16I),j===n.INT&&($=n.RGB32I)),R===n.RGBA_INTEGER&&(j===n.UNSIGNED_BYTE&&($=n.RGBA8UI),j===n.UNSIGNED_SHORT&&($=n.RGBA16UI),j===n.UNSIGNED_INT&&($=n.RGBA32UI),j===n.BYTE&&($=n.RGBA8I),j===n.SHORT&&($=n.RGBA16I),j===n.INT&&($=n.RGBA32I)),R===n.RGB&&j===n.UNSIGNED_INT_5_9_9_9_REV&&($=n.RGB9_E5),R===n.RGBA){let fe=B?wl:mt.getTransfer(le);j===n.FLOAT&&($=n.RGBA32F),j===n.HALF_FLOAT&&($=n.RGBA16F),j===n.UNSIGNED_BYTE&&($=fe===Et?n.SRGB8_ALPHA8:n.RGBA8),j===n.UNSIGNED_SHORT_4_4_4_4&&($=n.RGBA4),j===n.UNSIGNED_SHORT_5_5_5_1&&($=n.RGB5_A1)}return($===n.R16F||$===n.R32F||$===n.RG16F||$===n.RG32F||$===n.RGBA16F||$===n.RGBA32F)&&e.get("EXT_color_buffer_float"),$}function y(L,R){let j;return L?R===null||R===fs||R===_a?j=n.DEPTH24_STENCIL8:R===pi?j=n.DEPTH32F_STENCIL8:R===ba&&(j=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):R===null||R===fs||R===_a?j=n.DEPTH_COMPONENT24:R===pi?j=n.DEPTH_COMPONENT32F:R===ba&&(j=n.DEPTH_COMPONENT16),j}function w(L,R){return m(L)===!0||L.isFramebufferTexture&&L.minFilter!==mn&&L.minFilter!==Ln?Math.log2(Math.max(R.width,R.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?R.mipmaps.length:1}function T(L){let R=L.target;R.removeEventListener("dispose",T),A(R),R.isVideoTexture&&d.delete(R)}function S(L){let R=L.target;R.removeEventListener("dispose",S),_(R)}function A(L){let R=i.get(L);if(R.__webglInit===void 0)return;let j=L.source,le=h.get(j);if(le){let B=le[R.__cacheKey];B.usedTimes--,B.usedTimes===0&&M(L),Object.keys(le).length===0&&h.delete(j)}i.remove(L)}function M(L){let R=i.get(L);n.deleteTexture(R.__webglTexture);let j=L.source,le=h.get(j);delete le[R.__cacheKey],o.memory.textures--}function _(L){let R=i.get(L);if(L.depthTexture&&(L.depthTexture.dispose(),i.remove(L.depthTexture)),L.isWebGLCubeRenderTarget)for(let le=0;le<6;le++){if(Array.isArray(R.__webglFramebuffer[le]))for(let B=0;B<R.__webglFramebuffer[le].length;B++)n.deleteFramebuffer(R.__webglFramebuffer[le][B]);else n.deleteFramebuffer(R.__webglFramebuffer[le]);R.__webglDepthbuffer&&n.deleteRenderbuffer(R.__webglDepthbuffer[le])}else{if(Array.isArray(R.__webglFramebuffer))for(let le=0;le<R.__webglFramebuffer.length;le++)n.deleteFramebuffer(R.__webglFramebuffer[le]);else n.deleteFramebuffer(R.__webglFramebuffer);if(R.__webglDepthbuffer&&n.deleteRenderbuffer(R.__webglDepthbuffer),R.__webglMultisampledFramebuffer&&n.deleteFramebuffer(R.__webglMultisampledFramebuffer),R.__webglColorRenderbuffer)for(let le=0;le<R.__webglColorRenderbuffer.length;le++)R.__webglColorRenderbuffer[le]&&n.deleteRenderbuffer(R.__webglColorRenderbuffer[le]);R.__webglDepthRenderbuffer&&n.deleteRenderbuffer(R.__webglDepthRenderbuffer)}let j=L.textures;for(let le=0,B=j.length;le<B;le++){let $=i.get(j[le]);$.__webglTexture&&(n.deleteTexture($.__webglTexture),o.memory.textures--),i.remove(j[le])}i.remove(L)}let E=0;function C(){E=0}function I(){let L=E;return L>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+r.maxTextures),E+=1,L}function N(L){let R=[];return R.push(L.wrapS),R.push(L.wrapT),R.push(L.wrapR||0),R.push(L.magFilter),R.push(L.minFilter),R.push(L.anisotropy),R.push(L.internalFormat),R.push(L.format),R.push(L.type),R.push(L.generateMipmaps),R.push(L.premultiplyAlpha),R.push(L.flipY),R.push(L.unpackAlignment),R.push(L.colorSpace),R.join()}function F(L,R){let j=i.get(L);if(L.isVideoTexture&&X(L),L.isRenderTargetTexture===!1&&L.version>0&&j.__version!==L.version){let le=L.image;if(le===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(le.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{V(j,L,R);return}}t.bindTexture(n.TEXTURE_2D,j.__webglTexture,n.TEXTURE0+R)}function z(L,R){let j=i.get(L);if(L.version>0&&j.__version!==L.version){V(j,L,R);return}t.bindTexture(n.TEXTURE_2D_ARRAY,j.__webglTexture,n.TEXTURE0+R)}function U(L,R){let j=i.get(L);if(L.version>0&&j.__version!==L.version){V(j,L,R);return}t.bindTexture(n.TEXTURE_3D,j.__webglTexture,n.TEXTURE0+R)}function P(L,R){let j=i.get(L);if(L.version>0&&j.__version!==L.version){G(j,L,R);return}t.bindTexture(n.TEXTURE_CUBE_MAP,j.__webglTexture,n.TEXTURE0+R)}let O={[Jt]:n.REPEAT,[Xi]:n.CLAMP_TO_EDGE,[aa]:n.MIRRORED_REPEAT},q={[mn]:n.NEAREST,[yu]:n.NEAREST_MIPMAP_NEAREST,[ao]:n.NEAREST_MIPMAP_LINEAR,[Ln]:n.LINEAR,[ya]:n.LINEAR_MIPMAP_NEAREST,[Li]:n.LINEAR_MIPMAP_LINEAR},W={[i1]:n.NEVER,[c1]:n.ALWAYS,[r1]:n.LESS,[bp]:n.LEQUAL,[s1]:n.EQUAL,[l1]:n.GEQUAL,[o1]:n.GREATER,[a1]:n.NOTEQUAL};function J(L,R){if(R.type===pi&&e.has("OES_texture_float_linear")===!1&&(R.magFilter===Ln||R.magFilter===ya||R.magFilter===ao||R.magFilter===Li||R.minFilter===Ln||R.minFilter===ya||R.minFilter===ao||R.minFilter===Li)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(L,n.TEXTURE_WRAP_S,O[R.wrapS]),n.texParameteri(L,n.TEXTURE_WRAP_T,O[R.wrapT]),(L===n.TEXTURE_3D||L===n.TEXTURE_2D_ARRAY)&&n.texParameteri(L,n.TEXTURE_WRAP_R,O[R.wrapR]),n.texParameteri(L,n.TEXTURE_MAG_FILTER,q[R.magFilter]),n.texParameteri(L,n.TEXTURE_MIN_FILTER,q[R.minFilter]),R.compareFunction&&(n.texParameteri(L,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(L,n.TEXTURE_COMPARE_FUNC,W[R.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===mn||R.minFilter!==ao&&R.minFilter!==Li||R.type===pi&&e.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||i.get(R).__currentAnisotropy){let j=e.get("EXT_texture_filter_anisotropic");n.texParameterf(L,j.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,r.getMaxAnisotropy())),i.get(R).__currentAnisotropy=R.anisotropy}}}function ie(L,R){let j=!1;L.__webglInit===void 0&&(L.__webglInit=!0,R.addEventListener("dispose",T));let le=R.source,B=h.get(le);B===void 0&&(B={},h.set(le,B));let $=N(R);if($!==L.__cacheKey){B[$]===void 0&&(B[$]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,j=!0),B[$].usedTimes++;let fe=B[L.__cacheKey];fe!==void 0&&(B[L.__cacheKey].usedTimes--,fe.usedTimes===0&&M(R)),L.__cacheKey=$,L.__webglTexture=B[$].texture}return j}function V(L,R,j){let le=n.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&(le=n.TEXTURE_2D_ARRAY),R.isData3DTexture&&(le=n.TEXTURE_3D);let B=ie(L,R),$=R.source;t.bindTexture(le,L.__webglTexture,n.TEXTURE0+j);let fe=i.get($);if($.version!==fe.__version||B===!0){t.activeTexture(n.TEXTURE0+j);let me=mt.getPrimaries(mt.workingColorSpace),xe=R.colorSpace===Pr?null:mt.getPrimaries(R.colorSpace),Ce=R.colorSpace===Pr||me===xe?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,R.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,R.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ce);let he=x(R.image,!1,r.maxTextureSize);he=ee(R,he);let Se=s.convert(R.format,R.colorSpace),Pe=s.convert(R.type),ke=v(R.internalFormat,Se,Pe,R.colorSpace,R.isVideoTexture);J(le,R);let be,Ke=R.mipmaps,We=R.isVideoTexture!==!0,rt=fe.__version===void 0||B===!0,Q=$.dataReady,De=w(R,he);if(R.isDepthTexture)ke=y(R.format===wa,R.type),rt&&(We?t.texStorage2D(n.TEXTURE_2D,1,ke,he.width,he.height):t.texImage2D(n.TEXTURE_2D,0,ke,he.width,he.height,0,Se,Pe,null));else if(R.isDataTexture)if(Ke.length>0){We&&rt&&t.texStorage2D(n.TEXTURE_2D,De,ke,Ke[0].width,Ke[0].height);for(let pe=0,ye=Ke.length;pe<ye;pe++)be=Ke[pe],We?Q&&t.texSubImage2D(n.TEXTURE_2D,pe,0,0,be.width,be.height,Se,Pe,be.data):t.texImage2D(n.TEXTURE_2D,pe,ke,be.width,be.height,0,Se,Pe,be.data);R.generateMipmaps=!1}else We?(rt&&t.texStorage2D(n.TEXTURE_2D,De,ke,he.width,he.height),Q&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,he.width,he.height,Se,Pe,he.data)):t.texImage2D(n.TEXTURE_2D,0,ke,he.width,he.height,0,Se,Pe,he.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){We&&rt&&t.texStorage3D(n.TEXTURE_2D_ARRAY,De,ke,Ke[0].width,Ke[0].height,he.depth);for(let pe=0,ye=Ke.length;pe<ye;pe++)if(be=Ke[pe],R.format!==Nn)if(Se!==null)if(We){if(Q)if(R.layerUpdates.size>0){let Be=Rp(be.width,be.height,R.format,R.type);for(let Ne of R.layerUpdates){let tt=be.data.subarray(Ne*Be/be.data.BYTES_PER_ELEMENT,(Ne+1)*Be/be.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,pe,0,0,Ne,be.width,be.height,1,Se,tt)}R.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,pe,0,0,0,be.width,be.height,he.depth,Se,be.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,pe,ke,be.width,be.height,he.depth,0,be.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else We?Q&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,pe,0,0,0,be.width,be.height,he.depth,Se,Pe,be.data):t.texImage3D(n.TEXTURE_2D_ARRAY,pe,ke,be.width,be.height,he.depth,0,Se,Pe,be.data)}else{We&&rt&&t.texStorage2D(n.TEXTURE_2D,De,ke,Ke[0].width,Ke[0].height);for(let pe=0,ye=Ke.length;pe<ye;pe++)be=Ke[pe],R.format!==Nn?Se!==null?We?Q&&t.compressedTexSubImage2D(n.TEXTURE_2D,pe,0,0,be.width,be.height,Se,be.data):t.compressedTexImage2D(n.TEXTURE_2D,pe,ke,be.width,be.height,0,be.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):We?Q&&t.texSubImage2D(n.TEXTURE_2D,pe,0,0,be.width,be.height,Se,Pe,be.data):t.texImage2D(n.TEXTURE_2D,pe,ke,be.width,be.height,0,Se,Pe,be.data)}else if(R.isDataArrayTexture)if(We){if(rt&&t.texStorage3D(n.TEXTURE_2D_ARRAY,De,ke,he.width,he.height,he.depth),Q)if(R.layerUpdates.size>0){let pe=Rp(he.width,he.height,R.format,R.type);for(let ye of R.layerUpdates){let Be=he.data.subarray(ye*pe/he.data.BYTES_PER_ELEMENT,(ye+1)*pe/he.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ye,he.width,he.height,1,Se,Pe,Be)}R.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,he.width,he.height,he.depth,Se,Pe,he.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,ke,he.width,he.height,he.depth,0,Se,Pe,he.data);else if(R.isData3DTexture)We?(rt&&t.texStorage3D(n.TEXTURE_3D,De,ke,he.width,he.height,he.depth),Q&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,he.width,he.height,he.depth,Se,Pe,he.data)):t.texImage3D(n.TEXTURE_3D,0,ke,he.width,he.height,he.depth,0,Se,Pe,he.data);else if(R.isFramebufferTexture){if(rt)if(We)t.texStorage2D(n.TEXTURE_2D,De,ke,he.width,he.height);else{let pe=he.width,ye=he.height;for(let Be=0;Be<De;Be++)t.texImage2D(n.TEXTURE_2D,Be,ke,pe,ye,0,Se,Pe,null),pe>>=1,ye>>=1}}else if(Ke.length>0){if(We&&rt){let pe=oe(Ke[0]);t.texStorage2D(n.TEXTURE_2D,De,ke,pe.width,pe.height)}for(let pe=0,ye=Ke.length;pe<ye;pe++)be=Ke[pe],We?Q&&t.texSubImage2D(n.TEXTURE_2D,pe,0,0,Se,Pe,be):t.texImage2D(n.TEXTURE_2D,pe,ke,Se,Pe,be);R.generateMipmaps=!1}else if(We){if(rt){let pe=oe(he);t.texStorage2D(n.TEXTURE_2D,De,ke,pe.width,pe.height)}Q&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Se,Pe,he)}else t.texImage2D(n.TEXTURE_2D,0,ke,Se,Pe,he);m(R)&&p(le),fe.__version=$.version,R.onUpdate&&R.onUpdate(R)}L.__version=R.version}function G(L,R,j){if(R.image.length!==6)return;let le=ie(L,R),B=R.source;t.bindTexture(n.TEXTURE_CUBE_MAP,L.__webglTexture,n.TEXTURE0+j);let $=i.get(B);if(B.version!==$.__version||le===!0){t.activeTexture(n.TEXTURE0+j);let fe=mt.getPrimaries(mt.workingColorSpace),me=R.colorSpace===Pr?null:mt.getPrimaries(R.colorSpace),xe=R.colorSpace===Pr||fe===me?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,R.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,R.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,xe);let Ce=R.isCompressedTexture||R.image[0].isCompressedTexture,he=R.image[0]&&R.image[0].isDataTexture,Se=[];for(let ye=0;ye<6;ye++)!Ce&&!he?Se[ye]=x(R.image[ye],!0,r.maxCubemapSize):Se[ye]=he?R.image[ye].image:R.image[ye],Se[ye]=ee(R,Se[ye]);let Pe=Se[0],ke=s.convert(R.format,R.colorSpace),be=s.convert(R.type),Ke=v(R.internalFormat,ke,be,R.colorSpace),We=R.isVideoTexture!==!0,rt=$.__version===void 0||le===!0,Q=B.dataReady,De=w(R,Pe);J(n.TEXTURE_CUBE_MAP,R);let pe;if(Ce){We&&rt&&t.texStorage2D(n.TEXTURE_CUBE_MAP,De,Ke,Pe.width,Pe.height);for(let ye=0;ye<6;ye++){pe=Se[ye].mipmaps;for(let Be=0;Be<pe.length;Be++){let Ne=pe[Be];R.format!==Nn?ke!==null?We?Q&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Be,0,0,Ne.width,Ne.height,ke,Ne.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Be,Ke,Ne.width,Ne.height,0,Ne.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):We?Q&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Be,0,0,Ne.width,Ne.height,ke,be,Ne.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Be,Ke,Ne.width,Ne.height,0,ke,be,Ne.data)}}}else{if(pe=R.mipmaps,We&&rt){pe.length>0&&De++;let ye=oe(Se[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,De,Ke,ye.width,ye.height)}for(let ye=0;ye<6;ye++)if(he){We?Q&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,0,0,Se[ye].width,Se[ye].height,ke,be,Se[ye].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,Ke,Se[ye].width,Se[ye].height,0,ke,be,Se[ye].data);for(let Be=0;Be<pe.length;Be++){let tt=pe[Be].image[ye].image;We?Q&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Be+1,0,0,tt.width,tt.height,ke,be,tt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Be+1,Ke,tt.width,tt.height,0,ke,be,tt.data)}}else{We?Q&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,0,0,ke,be,Se[ye]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,Ke,ke,be,Se[ye]);for(let Be=0;Be<pe.length;Be++){let Ne=pe[Be];We?Q&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Be+1,0,0,ke,be,Ne.image[ye]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Be+1,Ke,ke,be,Ne.image[ye])}}}m(R)&&p(n.TEXTURE_CUBE_MAP),$.__version=B.version,R.onUpdate&&R.onUpdate(R)}L.__version=R.version}function te(L,R,j,le,B,$){let fe=s.convert(j.format,j.colorSpace),me=s.convert(j.type),xe=v(j.internalFormat,fe,me,j.colorSpace),Ce=i.get(R),he=i.get(j);if(he.__renderTarget=R,!Ce.__hasExternalTextures){let Se=Math.max(1,R.width>>$),Pe=Math.max(1,R.height>>$);B===n.TEXTURE_3D||B===n.TEXTURE_2D_ARRAY?t.texImage3D(B,$,xe,Se,Pe,R.depth,0,fe,me,null):t.texImage2D(B,$,xe,Se,Pe,0,fe,me,null)}t.bindFramebuffer(n.FRAMEBUFFER,L),ae(R)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,le,B,he.__webglTexture,0,K(R)):(B===n.TEXTURE_2D||B>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&B<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,le,B,he.__webglTexture,$),t.bindFramebuffer(n.FRAMEBUFFER,null)}function se(L,R,j){if(n.bindRenderbuffer(n.RENDERBUFFER,L),R.depthBuffer){let le=R.depthTexture,B=le&&le.isDepthTexture?le.type:null,$=y(R.stencilBuffer,B),fe=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,me=K(R);ae(R)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,me,$,R.width,R.height):j?n.renderbufferStorageMultisample(n.RENDERBUFFER,me,$,R.width,R.height):n.renderbufferStorage(n.RENDERBUFFER,$,R.width,R.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,fe,n.RENDERBUFFER,L)}else{let le=R.textures;for(let B=0;B<le.length;B++){let $=le[B],fe=s.convert($.format,$.colorSpace),me=s.convert($.type),xe=v($.internalFormat,fe,me,$.colorSpace),Ce=K(R);j&&ae(R)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ce,xe,R.width,R.height):ae(R)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ce,xe,R.width,R.height):n.renderbufferStorage(n.RENDERBUFFER,xe,R.width,R.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function _e(L,R){if(R&&R.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,L),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let le=i.get(R.depthTexture);le.__renderTarget=R,(!le.__webglTexture||R.depthTexture.image.width!==R.width||R.depthTexture.image.height!==R.height)&&(R.depthTexture.image.width=R.width,R.depthTexture.image.height=R.height,R.depthTexture.needsUpdate=!0),F(R.depthTexture,0);let B=le.__webglTexture,$=K(R);if(R.depthTexture.format===la)ae(R)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,B,0,$):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,B,0);else if(R.depthTexture.format===wa)ae(R)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,B,0,$):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,B,0);else throw new Error("Unknown depthTexture format")}function Le(L){let R=i.get(L),j=L.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==L.depthTexture){let le=L.depthTexture;if(R.__depthDisposeCallback&&R.__depthDisposeCallback(),le){let B=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,le.removeEventListener("dispose",B)};le.addEventListener("dispose",B),R.__depthDisposeCallback=B}R.__boundDepthTexture=le}if(L.depthTexture&&!R.__autoAllocateDepthBuffer){if(j)throw new Error("target.depthTexture not supported in Cube render targets");_e(R.__webglFramebuffer,L)}else if(j){R.__webglDepthbuffer=[];for(let le=0;le<6;le++)if(t.bindFramebuffer(n.FRAMEBUFFER,R.__webglFramebuffer[le]),R.__webglDepthbuffer[le]===void 0)R.__webglDepthbuffer[le]=n.createRenderbuffer(),se(R.__webglDepthbuffer[le],L,!1);else{let B=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,$=R.__webglDepthbuffer[le];n.bindRenderbuffer(n.RENDERBUFFER,$),n.framebufferRenderbuffer(n.FRAMEBUFFER,B,n.RENDERBUFFER,$)}}else if(t.bindFramebuffer(n.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=n.createRenderbuffer(),se(R.__webglDepthbuffer,L,!1);else{let le=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,B=R.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,B),n.framebufferRenderbuffer(n.FRAMEBUFFER,le,n.RENDERBUFFER,B)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function we(L,R,j){let le=i.get(L);R!==void 0&&te(le.__webglFramebuffer,L,L.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),j!==void 0&&Le(L)}function Re(L){let R=L.texture,j=i.get(L),le=i.get(R);L.addEventListener("dispose",S);let B=L.textures,$=L.isWebGLCubeRenderTarget===!0,fe=B.length>1;if(fe||(le.__webglTexture===void 0&&(le.__webglTexture=n.createTexture()),le.__version=R.version,o.memory.textures++),$){j.__webglFramebuffer=[];for(let me=0;me<6;me++)if(R.mipmaps&&R.mipmaps.length>0){j.__webglFramebuffer[me]=[];for(let xe=0;xe<R.mipmaps.length;xe++)j.__webglFramebuffer[me][xe]=n.createFramebuffer()}else j.__webglFramebuffer[me]=n.createFramebuffer()}else{if(R.mipmaps&&R.mipmaps.length>0){j.__webglFramebuffer=[];for(let me=0;me<R.mipmaps.length;me++)j.__webglFramebuffer[me]=n.createFramebuffer()}else j.__webglFramebuffer=n.createFramebuffer();if(fe)for(let me=0,xe=B.length;me<xe;me++){let Ce=i.get(B[me]);Ce.__webglTexture===void 0&&(Ce.__webglTexture=n.createTexture(),o.memory.textures++)}if(L.samples>0&&ae(L)===!1){j.__webglMultisampledFramebuffer=n.createFramebuffer(),j.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,j.__webglMultisampledFramebuffer);for(let me=0;me<B.length;me++){let xe=B[me];j.__webglColorRenderbuffer[me]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,j.__webglColorRenderbuffer[me]);let Ce=s.convert(xe.format,xe.colorSpace),he=s.convert(xe.type),Se=v(xe.internalFormat,Ce,he,xe.colorSpace,L.isXRRenderTarget===!0),Pe=K(L);n.renderbufferStorageMultisample(n.RENDERBUFFER,Pe,Se,L.width,L.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+me,n.RENDERBUFFER,j.__webglColorRenderbuffer[me])}n.bindRenderbuffer(n.RENDERBUFFER,null),L.depthBuffer&&(j.__webglDepthRenderbuffer=n.createRenderbuffer(),se(j.__webglDepthRenderbuffer,L,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if($){t.bindTexture(n.TEXTURE_CUBE_MAP,le.__webglTexture),J(n.TEXTURE_CUBE_MAP,R);for(let me=0;me<6;me++)if(R.mipmaps&&R.mipmaps.length>0)for(let xe=0;xe<R.mipmaps.length;xe++)te(j.__webglFramebuffer[me][xe],L,R,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+me,xe);else te(j.__webglFramebuffer[me],L,R,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+me,0);m(R)&&p(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(fe){for(let me=0,xe=B.length;me<xe;me++){let Ce=B[me],he=i.get(Ce);t.bindTexture(n.TEXTURE_2D,he.__webglTexture),J(n.TEXTURE_2D,Ce),te(j.__webglFramebuffer,L,Ce,n.COLOR_ATTACHMENT0+me,n.TEXTURE_2D,0),m(Ce)&&p(n.TEXTURE_2D)}t.unbindTexture()}else{let me=n.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(me=L.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(me,le.__webglTexture),J(me,R),R.mipmaps&&R.mipmaps.length>0)for(let xe=0;xe<R.mipmaps.length;xe++)te(j.__webglFramebuffer[xe],L,R,n.COLOR_ATTACHMENT0,me,xe);else te(j.__webglFramebuffer,L,R,n.COLOR_ATTACHMENT0,me,0);m(R)&&p(me),t.unbindTexture()}L.depthBuffer&&Le(L)}function Ae(L){let R=L.textures;for(let j=0,le=R.length;j<le;j++){let B=R[j];if(m(B)){let $=b(L),fe=i.get(B).__webglTexture;t.bindTexture($,fe),p($),t.unbindTexture()}}}let Y=[],k=[];function de(L){if(L.samples>0){if(ae(L)===!1){let R=L.textures,j=L.width,le=L.height,B=n.COLOR_BUFFER_BIT,$=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,fe=i.get(L),me=R.length>1;if(me)for(let xe=0;xe<R.length;xe++)t.bindFramebuffer(n.FRAMEBUFFER,fe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+xe,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,fe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+xe,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,fe.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,fe.__webglFramebuffer);for(let xe=0;xe<R.length;xe++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(B|=n.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(B|=n.STENCIL_BUFFER_BIT)),me){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,fe.__webglColorRenderbuffer[xe]);let Ce=i.get(R[xe]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Ce,0)}n.blitFramebuffer(0,0,j,le,0,0,j,le,B,n.NEAREST),l===!0&&(Y.length=0,k.length=0,Y.push(n.COLOR_ATTACHMENT0+xe),L.depthBuffer&&L.resolveDepthBuffer===!1&&(Y.push($),k.push($),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,k)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Y))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),me)for(let xe=0;xe<R.length;xe++){t.bindFramebuffer(n.FRAMEBUFFER,fe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+xe,n.RENDERBUFFER,fe.__webglColorRenderbuffer[xe]);let Ce=i.get(R[xe]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,fe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+xe,n.TEXTURE_2D,Ce,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,fe.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.resolveDepthBuffer===!1&&l){let R=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[R])}}}function K(L){return Math.min(r.maxSamples,L.samples)}function ae(L){let R=i.get(L);return L.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function X(L){let R=o.render.frame;d.get(L)!==R&&(d.set(L,R),L.update())}function ee(L,R){let j=L.colorSpace,le=L.format,B=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||j!==gn&&j!==Pr&&(mt.getTransfer(j)===Et?(le!==Nn||B!==tr)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",j)),R}function oe(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(c.width=L.naturalWidth||L.width,c.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(c.width=L.displayWidth,c.height=L.displayHeight):(c.width=L.width,c.height=L.height),c}this.allocateTextureUnit=I,this.resetTextureUnits=C,this.setTexture2D=F,this.setTexture2DArray=z,this.setTexture3D=U,this.setTextureCube=P,this.rebindTextures=we,this.setupRenderTarget=Re,this.updateRenderTargetMipmap=Ae,this.updateMultisampleRenderTarget=de,this.setupDepthRenderbuffer=Le,this.setupFrameBufferTexture=te,this.useMultisampledRTT=ae}function fS(n,e){function t(i,r=Pr){let s,o=mt.getTransfer(r);if(i===tr)return n.UNSIGNED_BYTE;if(i===_u)return n.UNSIGNED_SHORT_4_4_4_4;if(i===wu)return n.UNSIGNED_SHORT_5_5_5_1;if(i===hp)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===dp)return n.BYTE;if(i===up)return n.SHORT;if(i===ba)return n.UNSIGNED_SHORT;if(i===bu)return n.INT;if(i===fs)return n.UNSIGNED_INT;if(i===pi)return n.FLOAT;if(i===Ir)return n.HALF_FLOAT;if(i===fp)return n.ALPHA;if(i===pp)return n.RGB;if(i===Nn)return n.RGBA;if(i===mp)return n.LUMINANCE;if(i===gp)return n.LUMINANCE_ALPHA;if(i===la)return n.DEPTH_COMPONENT;if(i===wa)return n.DEPTH_STENCIL;if(i===Mu)return n.RED;if(i===Su)return n.RED_INTEGER;if(i===xp)return n.RG;if(i===Tu)return n.RG_INTEGER;if(i===Au)return n.RGBA_INTEGER;if(i===sc||i===oc||i===ac||i===lc)if(o===Et)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===sc)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===oc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ac)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===lc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===sc)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===oc)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ac)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===lc)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Eu||i===Ru||i===Cu||i===ku)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Eu)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Ru)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Cu)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===ku)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Iu||i===Pu||i===Lu)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Iu||i===Pu)return o===Et?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===Lu)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Du||i===Nu||i===Bu||i===Uu||i===Fu||i===Ou||i===zu||i===Hu||i===Gu||i===Vu||i===Wu||i===qu||i===Xu||i===$u)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Du)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Nu)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Bu)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Uu)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Fu)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Ou)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===zu)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Hu)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Gu)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Vu)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Wu)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===qu)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Xu)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===$u)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===cc||i===Yu||i===Ku)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===cc)return o===Et?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Yu)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Ku)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===vp||i===Zu||i===ju||i===Ju)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===cc)return s.COMPRESSED_RED_RGTC1_EXT;if(i===Zu)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===ju)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Ju)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===_a?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var pS=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,mS=`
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

}`,Hp=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,i){if(this.texture===null){let r=new Xt,s=e.properties.get(r);s.__webglTexture=t.texture,(t.depthNear!==i.depthNear||t.depthFar!==i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new en({vertexShader:pS,fragmentShader:mS,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new it(new an(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Gp=class extends wr{constructor(e,t){super();let i=this,r=null,s=1,o=null,a="local-floor",l=1,c=null,d=null,u=null,h=null,f=null,g=null,x=new Hp,m=t.getContextAttributes(),p=null,b=null,v=[],y=[],w=new Me,T=null,S=new Zt;S.viewport=new bt;let A=new Zt;A.viewport=new bt;let M=[S,A],_=new cu,E=null,C=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(V){let G=v[V];return G===void 0&&(G=new ua,v[V]=G),G.getTargetRaySpace()},this.getControllerGrip=function(V){let G=v[V];return G===void 0&&(G=new ua,v[V]=G),G.getGripSpace()},this.getHand=function(V){let G=v[V];return G===void 0&&(G=new ua,v[V]=G),G.getHandSpace()};function I(V){let G=y.indexOf(V.inputSource);if(G===-1)return;let te=v[G];te!==void 0&&(te.update(V.inputSource,V.frame,c||o),te.dispatchEvent({type:V.type,data:V.inputSource}))}function N(){r.removeEventListener("select",I),r.removeEventListener("selectstart",I),r.removeEventListener("selectend",I),r.removeEventListener("squeeze",I),r.removeEventListener("squeezestart",I),r.removeEventListener("squeezeend",I),r.removeEventListener("end",N),r.removeEventListener("inputsourceschange",F);for(let V=0;V<v.length;V++){let G=y[V];G!==null&&(y[V]=null,v[V].disconnect(G))}E=null,C=null,x.reset(),e.setRenderTarget(p),f=null,h=null,u=null,r=null,b=null,ie.stop(),i.isPresenting=!1,e.setPixelRatio(T),e.setSize(w.width,w.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(V){s=V,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(V){a=V,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(V){c=V},this.getBaseLayer=function(){return h!==null?h:f},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(V){if(r=V,r!==null){if(p=e.getRenderTarget(),r.addEventListener("select",I),r.addEventListener("selectstart",I),r.addEventListener("selectend",I),r.addEventListener("squeeze",I),r.addEventListener("squeezestart",I),r.addEventListener("squeezeend",I),r.addEventListener("end",N),r.addEventListener("inputsourceschange",F),m.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(w),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let te=null,se=null,_e=null;m.depth&&(_e=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,te=m.stencil?wa:la,se=m.stencil?_a:fs);let Le={colorFormat:t.RGBA8,depthFormat:_e,scaleFactor:s};u=new XRWebGLBinding(r,t),h=u.createProjectionLayer(Le),r.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),b=new Hn(h.textureWidth,h.textureHeight,{format:Nn,type:tr,depthTexture:new eo(h.textureWidth,h.textureHeight,se,void 0,void 0,void 0,void 0,void 0,void 0,te),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1})}else{let te={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(r,t,te),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),b=new Hn(f.framebufferWidth,f.framebufferHeight,{format:Nn,type:tr,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await r.requestReferenceSpace(a),ie.setContext(r),ie.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function F(V){for(let G=0;G<V.removed.length;G++){let te=V.removed[G],se=y.indexOf(te);se>=0&&(y[se]=null,v[se].disconnect(te))}for(let G=0;G<V.added.length;G++){let te=V.added[G],se=y.indexOf(te);if(se===-1){for(let Le=0;Le<v.length;Le++)if(Le>=y.length){y.push(te),se=Le;break}else if(y[Le]===null){y[Le]=te,se=Le;break}if(se===-1)break}let _e=v[se];_e&&_e.connect(te)}}let z=new H,U=new H;function P(V,G,te){z.setFromMatrixPosition(G.matrixWorld),U.setFromMatrixPosition(te.matrixWorld);let se=z.distanceTo(U),_e=G.projectionMatrix.elements,Le=te.projectionMatrix.elements,we=_e[14]/(_e[10]-1),Re=_e[14]/(_e[10]+1),Ae=(_e[9]+1)/_e[5],Y=(_e[9]-1)/_e[5],k=(_e[8]-1)/_e[0],de=(Le[8]+1)/Le[0],K=we*k,ae=we*de,X=se/(-k+de),ee=X*-k;if(G.matrixWorld.decompose(V.position,V.quaternion,V.scale),V.translateX(ee),V.translateZ(X),V.matrixWorld.compose(V.position,V.quaternion,V.scale),V.matrixWorldInverse.copy(V.matrixWorld).invert(),_e[10]===-1)V.projectionMatrix.copy(G.projectionMatrix),V.projectionMatrixInverse.copy(G.projectionMatrixInverse);else{let oe=we+X,L=Re+X,R=K-ee,j=ae+(se-ee),le=Ae*Re/L*oe,B=Y*Re/L*oe;V.projectionMatrix.makePerspective(R,j,le,B,oe,L),V.projectionMatrixInverse.copy(V.projectionMatrix).invert()}}function O(V,G){G===null?V.matrixWorld.copy(V.matrix):V.matrixWorld.multiplyMatrices(G.matrixWorld,V.matrix),V.matrixWorldInverse.copy(V.matrixWorld).invert()}this.updateCamera=function(V){if(r===null)return;let G=V.near,te=V.far;x.texture!==null&&(x.depthNear>0&&(G=x.depthNear),x.depthFar>0&&(te=x.depthFar)),_.near=A.near=S.near=G,_.far=A.far=S.far=te,(E!==_.near||C!==_.far)&&(r.updateRenderState({depthNear:_.near,depthFar:_.far}),E=_.near,C=_.far),S.layers.mask=V.layers.mask|2,A.layers.mask=V.layers.mask|4,_.layers.mask=S.layers.mask|A.layers.mask;let se=V.parent,_e=_.cameras;O(_,se);for(let Le=0;Le<_e.length;Le++)O(_e[Le],se);_e.length===2?P(_,S,A):_.projectionMatrix.copy(S.projectionMatrix),q(V,_,se)};function q(V,G,te){te===null?V.matrix.copy(G.matrixWorld):(V.matrix.copy(te.matrixWorld),V.matrix.invert(),V.matrix.multiply(G.matrixWorld)),V.matrix.decompose(V.position,V.quaternion,V.scale),V.updateMatrixWorld(!0),V.projectionMatrix.copy(G.projectionMatrix),V.projectionMatrixInverse.copy(G.projectionMatrixInverse),V.isPerspectiveCamera&&(V.fov=$s*2*Math.atan(1/V.projectionMatrix.elements[5]),V.zoom=1)}this.getCamera=function(){return _},this.getFoveation=function(){if(!(h===null&&f===null))return l},this.setFoveation=function(V){l=V,h!==null&&(h.fixedFoveation=V),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=V)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(_)};let W=null;function J(V,G){if(d=G.getViewerPose(c||o),g=G,d!==null){let te=d.views;f!==null&&(e.setRenderTargetFramebuffer(b,f.framebuffer),e.setRenderTarget(b));let se=!1;te.length!==_.cameras.length&&(_.cameras.length=0,se=!0);for(let we=0;we<te.length;we++){let Re=te[we],Ae=null;if(f!==null)Ae=f.getViewport(Re);else{let k=u.getViewSubImage(h,Re);Ae=k.viewport,we===0&&(e.setRenderTargetTextures(b,k.colorTexture,k.depthStencilTexture),e.setRenderTarget(b))}let Y=M[we];Y===void 0&&(Y=new Zt,Y.layers.enable(we),Y.viewport=new bt,M[we]=Y),Y.matrix.fromArray(Re.transform.matrix),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.projectionMatrix.fromArray(Re.projectionMatrix),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert(),Y.viewport.set(Ae.x,Ae.y,Ae.width,Ae.height),we===0&&(_.matrix.copy(Y.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale)),se===!0&&_.cameras.push(Y)}let _e=r.enabledFeatures;if(_e&&_e.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&u){let we=u.getDepthInformation(te[0]);we&&we.isValid&&we.texture&&x.init(e,we,r.renderState)}}for(let te=0;te<v.length;te++){let se=y[te],_e=v[te];se!==null&&_e!==void 0&&_e.update(se,G,c||o)}W&&W(V,G),G.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:G}),g=null}let ie=new q1;ie.setAnimationLoop(J),this.setAnimationLoop=function(V){W=V},this.dispose=function(){}}},uo=new Vn,gS=new ot;function xS(n,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,Sp(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function r(m,p,b,v,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(m,p):p.isMeshToonMaterial?(s(m,p),u(m,p)):p.isMeshPhongMaterial?(s(m,p),d(m,p)):p.isMeshStandardMaterial?(s(m,p),h(m,p),p.isMeshPhysicalMaterial&&f(m,p,y)):p.isMeshMatcapMaterial?(s(m,p),g(m,p)):p.isMeshDepthMaterial?s(m,p):p.isMeshDistanceMaterial?(s(m,p),x(m,p)):p.isMeshNormalMaterial?s(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,b,v):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===yn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===yn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let b=e.get(p),v=b.envMap,y=b.envMapRotation;v&&(m.envMap.value=v,uo.copy(y),uo.x*=-1,uo.y*=-1,uo.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(uo.y*=-1,uo.z*=-1),m.envMapRotation.value.setFromMatrix4(gS.makeRotationFromEuler(uo)),m.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,b,v){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*b,m.scale.value=v*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function d(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function h(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,b){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===yn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=b.texture,m.transmissionSamplerSize.value.set(b.width,b.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){let b=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(b.matrixWorld),m.nearDistance.value=b.shadow.camera.near,m.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function vS(n,e,t,i){let r={},s={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(b,v){let y=v.program;i.uniformBlockBinding(b,y)}function c(b,v){let y=r[b.id];y===void 0&&(g(b),y=d(b),r[b.id]=y,b.addEventListener("dispose",m));let w=v.program;i.updateUBOMapping(b,w);let T=e.render.frame;s[b.id]!==T&&(h(b),s[b.id]=T)}function d(b){let v=u();b.__bindingPointIndex=v;let y=n.createBuffer(),w=b.__size,T=b.usage;return n.bindBuffer(n.UNIFORM_BUFFER,y),n.bufferData(n.UNIFORM_BUFFER,w,T),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,v,y),y}function u(){for(let b=0;b<a;b++)if(o.indexOf(b)===-1)return o.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(b){let v=r[b.id],y=b.uniforms,w=b.__cache;n.bindBuffer(n.UNIFORM_BUFFER,v);for(let T=0,S=y.length;T<S;T++){let A=Array.isArray(y[T])?y[T]:[y[T]];for(let M=0,_=A.length;M<_;M++){let E=A[M];if(f(E,T,M,w)===!0){let C=E.__offset,I=Array.isArray(E.value)?E.value:[E.value],N=0;for(let F=0;F<I.length;F++){let z=I[F],U=x(z);typeof z=="number"||typeof z=="boolean"?(E.__data[0]=z,n.bufferSubData(n.UNIFORM_BUFFER,C+N,E.__data)):z.isMatrix3?(E.__data[0]=z.elements[0],E.__data[1]=z.elements[1],E.__data[2]=z.elements[2],E.__data[3]=0,E.__data[4]=z.elements[3],E.__data[5]=z.elements[4],E.__data[6]=z.elements[5],E.__data[7]=0,E.__data[8]=z.elements[6],E.__data[9]=z.elements[7],E.__data[10]=z.elements[8],E.__data[11]=0):(z.toArray(E.__data,N),N+=U.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,C,E.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(b,v,y,w){let T=b.value,S=v+"_"+y;if(w[S]===void 0)return typeof T=="number"||typeof T=="boolean"?w[S]=T:w[S]=T.clone(),!0;{let A=w[S];if(typeof T=="number"||typeof T=="boolean"){if(A!==T)return w[S]=T,!0}else if(A.equals(T)===!1)return A.copy(T),!0}return!1}function g(b){let v=b.uniforms,y=0,w=16;for(let S=0,A=v.length;S<A;S++){let M=Array.isArray(v[S])?v[S]:[v[S]];for(let _=0,E=M.length;_<E;_++){let C=M[_],I=Array.isArray(C.value)?C.value:[C.value];for(let N=0,F=I.length;N<F;N++){let z=I[N],U=x(z),P=y%w,O=P%U.boundary,q=P+O;y+=O,q!==0&&w-q<U.storage&&(y+=w-q),C.__data=new Float32Array(U.storage/Float32Array.BYTES_PER_ELEMENT),C.__offset=y,y+=U.storage}}}let T=y%w;return T>0&&(y+=w-T),b.__size=y,b.__cache={},this}function x(b){let v={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(v.boundary=4,v.storage=4):b.isVector2?(v.boundary=8,v.storage=8):b.isVector3||b.isColor?(v.boundary=16,v.storage=12):b.isVector4?(v.boundary=16,v.storage=16):b.isMatrix3?(v.boundary=48,v.storage=48):b.isMatrix4?(v.boundary=64,v.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),v}function m(b){let v=b.target;v.removeEventListener("dispose",m);let y=o.indexOf(v.__bindingPointIndex);o.splice(y,1),n.deleteBuffer(r[v.id]),delete r[v.id],delete s[v.id]}function p(){for(let b in r)n.deleteBuffer(r[b]);o=[],r={},s={}}return{bind:l,update:c,dispose:p}}var Ra=class{constructor(e={}){let{canvas:t=d1(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:h=!1}=e;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=o;let g=new Uint32Array(4),x=new Int32Array(4),m=null,p=null,b=[],v=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=kr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let y=this,w=!1;this._outputColorSpace=ft;let T=0,S=0,A=null,M=-1,_=null,E=new bt,C=new bt,I=null,N=new Xe(0),F=0,z=t.width,U=t.height,P=1,O=null,q=null,W=new bt(0,0,z,U),J=new bt(0,0,z,U),ie=!1,V=new fa,G=!1,te=!1,se=new ot,_e=new ot,Le=new H,we=new bt,Re={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ae=!1;function Y(){return A===null?P:1}let k=i;function de(D,ne){return t.getContext(D,ne)}try{let D={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:d,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"175"}`),t.addEventListener("webglcontextlost",ye,!1),t.addEventListener("webglcontextrestored",Be,!1),t.addEventListener("webglcontextcreationerror",Ne,!1),k===null){let ne="webgl2";if(k=de(ne,D),k===null)throw de(ne)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(D){throw console.error("THREE.WebGLRenderer: "+D.message),D}let K,ae,X,ee,oe,L,R,j,le,B,$,fe,me,xe,Ce,he,Se,Pe,ke,be,Ke,We,rt,Q;function De(){K=new BM(k),K.init(),We=new fS(k,K),ae=new CM(k,K,e,We),X=new uS(k,K),ae.reverseDepthBuffer&&h&&X.buffers.depth.setReversed(!0),ee=new OM(k),oe=new J3,L=new hS(k,K,X,oe,ae,We,ee),R=new IM(y),j=new NM(y),le=new q2(k),rt=new EM(k,le),B=new UM(k,le,ee,rt),$=new HM(k,B,le,ee),ke=new zM(k,ae,L),he=new kM(oe),fe=new j3(y,R,j,K,ae,rt,he),me=new xS(y,oe),xe=new eS,Ce=new oS(K),Pe=new AM(y,R,j,X,$,f,l),Se=new cS(y,$,ae),Q=new vS(k,ee,ae,X),be=new RM(k,K,ee),Ke=new FM(k,K,ee),ee.programs=fe.programs,y.capabilities=ae,y.extensions=K,y.properties=oe,y.renderLists=xe,y.shadowMap=Se,y.state=X,y.info=ee}De();let pe=new Gp(y,k);this.xr=pe,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){let D=K.get("WEBGL_lose_context");D&&D.loseContext()},this.forceContextRestore=function(){let D=K.get("WEBGL_lose_context");D&&D.restoreContext()},this.getPixelRatio=function(){return P},this.setPixelRatio=function(D){D!==void 0&&(P=D,this.setSize(z,U,!1))},this.getSize=function(D){return D.set(z,U)},this.setSize=function(D,ne,ce=!0){if(pe.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}z=D,U=ne,t.width=Math.floor(D*P),t.height=Math.floor(ne*P),ce===!0&&(t.style.width=D+"px",t.style.height=ne+"px"),this.setViewport(0,0,D,ne)},this.getDrawingBufferSize=function(D){return D.set(z*P,U*P).floor()},this.setDrawingBufferSize=function(D,ne,ce){z=D,U=ne,P=ce,t.width=Math.floor(D*ce),t.height=Math.floor(ne*ce),this.setViewport(0,0,D,ne)},this.getCurrentViewport=function(D){return D.copy(E)},this.getViewport=function(D){return D.copy(W)},this.setViewport=function(D,ne,ce,ue){D.isVector4?W.set(D.x,D.y,D.z,D.w):W.set(D,ne,ce,ue),X.viewport(E.copy(W).multiplyScalar(P).round())},this.getScissor=function(D){return D.copy(J)},this.setScissor=function(D,ne,ce,ue){D.isVector4?J.set(D.x,D.y,D.z,D.w):J.set(D,ne,ce,ue),X.scissor(C.copy(J).multiplyScalar(P).round())},this.getScissorTest=function(){return ie},this.setScissorTest=function(D){X.setScissorTest(ie=D)},this.setOpaqueSort=function(D){O=D},this.setTransparentSort=function(D){q=D},this.getClearColor=function(D){return D.copy(Pe.getClearColor())},this.setClearColor=function(){Pe.setClearColor(...arguments)},this.getClearAlpha=function(){return Pe.getClearAlpha()},this.setClearAlpha=function(){Pe.setClearAlpha(...arguments)},this.clear=function(D=!0,ne=!0,ce=!0){let ue=0;if(D){let re=!1;if(A!==null){let Ee=A.texture.format;re=Ee===Au||Ee===Tu||Ee===Su}if(re){let Ee=A.texture.type,Ue=Ee===tr||Ee===fs||Ee===ba||Ee===_a||Ee===_u||Ee===wu,ze=Pe.getClearColor(),Ge=Pe.getClearAlpha(),et=ze.r,nt=ze.g,Ze=ze.b;Ue?(g[0]=et,g[1]=nt,g[2]=Ze,g[3]=Ge,k.clearBufferuiv(k.COLOR,0,g)):(x[0]=et,x[1]=nt,x[2]=Ze,x[3]=Ge,k.clearBufferiv(k.COLOR,0,x))}else ue|=k.COLOR_BUFFER_BIT}ne&&(ue|=k.DEPTH_BUFFER_BIT),ce&&(ue|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),k.clear(ue)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ye,!1),t.removeEventListener("webglcontextrestored",Be,!1),t.removeEventListener("webglcontextcreationerror",Ne,!1),Pe.dispose(),xe.dispose(),Ce.dispose(),oe.dispose(),R.dispose(),j.dispose(),$.dispose(),rt.dispose(),Q.dispose(),fe.dispose(),pe.dispose(),pe.removeEventListener("sessionstart",st),pe.removeEventListener("sessionend",Bt),kt.stop()};function ye(D){D.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),w=!0}function Be(){console.log("THREE.WebGLRenderer: Context Restored."),w=!1;let D=ee.autoReset,ne=Se.enabled,ce=Se.autoUpdate,ue=Se.needsUpdate,re=Se.type;De(),ee.autoReset=D,Se.enabled=ne,Se.autoUpdate=ce,Se.needsUpdate=ue,Se.type=re}function Ne(D){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",D.statusMessage)}function tt(D){let ne=D.target;ne.removeEventListener("dispose",tt),Ct(ne)}function Ct(D){ge(D),oe.remove(D)}function ge(D){let ne=oe.get(D).programs;ne!==void 0&&(ne.forEach(function(ce){fe.releaseProgram(ce)}),D.isShaderMaterial&&fe.releaseShaderCache(D))}this.renderBufferDirect=function(D,ne,ce,ue,re,Ee){ne===null&&(ne=Re);let Ue=re.isMesh&&re.matrixWorld.determinant()<0,ze=Ve(D,ne,ce,ue,re);X.setMaterial(ue,Ue);let Ge=ce.index,et=1;if(ue.wireframe===!0){if(Ge=B.getWireframeAttribute(ce),Ge===void 0)return;et=2}let nt=ce.drawRange,Ze=ce.attributes.position,vt=nt.start*et,St=(nt.start+nt.count)*et;Ee!==null&&(vt=Math.max(vt,Ee.start*et),St=Math.min(St,(Ee.start+Ee.count)*et)),Ge!==null?(vt=Math.max(vt,0),St=Math.min(St,Ge.count)):Ze!=null&&(vt=Math.max(vt,0),St=Math.min(St,Ze.count));let Yt=St-vt;if(Yt<0||Yt===1/0)return;rt.setup(re,ue,ze,ce,Ge);let zt,yt=be;if(Ge!==null&&(zt=le.get(Ge),yt=Ke,yt.setIndex(zt)),re.isMesh)ue.wireframe===!0?(X.setLineWidth(ue.wireframeLinewidth*Y()),yt.setMode(k.LINES)):yt.setMode(k.TRIANGLES);else if(re.isLine){let je=ue.linewidth;je===void 0&&(je=1),X.setLineWidth(je*Y()),re.isLineSegments?yt.setMode(k.LINES):re.isLineLoop?yt.setMode(k.LINE_LOOP):yt.setMode(k.LINE_STRIP)}else re.isPoints?yt.setMode(k.POINTS):re.isSprite&&yt.setMode(k.TRIANGLES);if(re.isBatchedMesh)if(re._multiDrawInstances!==null)uc("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),yt.renderMultiDrawInstances(re._multiDrawStarts,re._multiDrawCounts,re._multiDrawCount,re._multiDrawInstances);else if(K.get("WEBGL_multi_draw"))yt.renderMultiDraw(re._multiDrawStarts,re._multiDrawCounts,re._multiDrawCount);else{let je=re._multiDrawStarts,pn=re._multiDrawCounts,Tt=re._multiDrawCount,Ti=Ge?le.get(Ge).bytesPerElement:1,zo=oe.get(ue).currentProgram.getUniforms();for(let jn=0;jn<Tt;jn++)zo.setValue(k,"_gl_DrawID",jn),yt.render(je[jn]/Ti,pn[jn])}else if(re.isInstancedMesh)yt.renderInstances(vt,Yt,re.count);else if(ce.isInstancedBufferGeometry){let je=ce._maxInstanceCount!==void 0?ce._maxInstanceCount:1/0,pn=Math.min(ce.instanceCount,je);yt.renderInstances(vt,Yt,pn)}else yt.render(vt,Yt)};function Te(D,ne,ce){D.transparent===!0&&D.side===Lt&&D.forceSinglePass===!1?(D.side=yn,D.needsUpdate=!0,Ie(D,ne,ce),D.side=ki,D.needsUpdate=!0,Ie(D,ne,ce),D.side=Lt):Ie(D,ne,ce)}this.compile=function(D,ne,ce=null){ce===null&&(ce=D),p=Ce.get(ce),p.init(ne),v.push(p),ce.traverseVisible(function(re){re.isLight&&re.layers.test(ne.layers)&&(p.pushLight(re),re.castShadow&&p.pushShadow(re))}),D!==ce&&D.traverseVisible(function(re){re.isLight&&re.layers.test(ne.layers)&&(p.pushLight(re),re.castShadow&&p.pushShadow(re))}),p.setupLights();let ue=new Set;return D.traverse(function(re){if(!(re.isMesh||re.isPoints||re.isLine||re.isSprite))return;let Ee=re.material;if(Ee)if(Array.isArray(Ee))for(let Ue=0;Ue<Ee.length;Ue++){let ze=Ee[Ue];Te(ze,ce,re),ue.add(ze)}else Te(Ee,ce,re),ue.add(Ee)}),p=v.pop(),ue},this.compileAsync=function(D,ne,ce=null){let ue=this.compile(D,ne,ce);return new Promise(re=>{function Ee(){if(ue.forEach(function(Ue){oe.get(Ue).currentProgram.isReady()&&ue.delete(Ue)}),ue.size===0){re(D);return}setTimeout(Ee,10)}K.get("KHR_parallel_shader_compile")!==null?Ee():setTimeout(Ee,10)})};let Oe=null;function lt(D){Oe&&Oe(D)}function st(){kt.stop()}function Bt(){kt.start()}let kt=new q1;kt.setAnimationLoop(lt),typeof self<"u"&&kt.setContext(self),this.setAnimationLoop=function(D){Oe=D,pe.setAnimationLoop(D),D===null?kt.stop():kt.start()},pe.addEventListener("sessionstart",st),pe.addEventListener("sessionend",Bt),this.render=function(D,ne){if(ne!==void 0&&ne.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;if(D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),ne.parent===null&&ne.matrixWorldAutoUpdate===!0&&ne.updateMatrixWorld(),pe.enabled===!0&&pe.isPresenting===!0&&(pe.cameraAutoUpdate===!0&&pe.updateCamera(ne),ne=pe.getCamera()),D.isScene===!0&&D.onBeforeRender(y,D,ne,A),p=Ce.get(D,v.length),p.init(ne),v.push(p),_e.multiplyMatrices(ne.projectionMatrix,ne.matrixWorldInverse),V.setFromProjectionMatrix(_e),te=this.localClippingEnabled,G=he.init(this.clippingPlanes,te),m=xe.get(D,b.length),m.init(),b.push(m),pe.enabled===!0&&pe.isPresenting===!0){let Ee=y.xr.getDepthSensingMesh();Ee!==null&&Wt(Ee,ne,-1/0,y.sortObjects)}Wt(D,ne,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort(O,q),Ae=pe.enabled===!1||pe.isPresenting===!1||pe.hasDepthSensing()===!1,Ae&&Pe.addToRenderList(m,D),this.info.render.frame++,G===!0&&he.beginShadows();let ce=p.state.shadowsArray;Se.render(ce,D,ne),G===!0&&he.endShadows(),this.info.autoReset===!0&&this.info.reset();let ue=m.opaque,re=m.transmissive;if(p.setupLights(),ne.isArrayCamera){let Ee=ne.cameras;if(re.length>0)for(let Ue=0,ze=Ee.length;Ue<ze;Ue++){let Ge=Ee[Ue];Cn(ue,re,D,Ge)}Ae&&Pe.render(D);for(let Ue=0,ze=Ee.length;Ue<ze;Ue++){let Ge=Ee[Ue];Rn(m,D,Ge,Ge.viewport)}}else re.length>0&&Cn(ue,re,D,ne),Ae&&Pe.render(D),Rn(m,D,ne);A!==null&&S===0&&(L.updateMultisampleRenderTarget(A),L.updateRenderTargetMipmap(A)),D.isScene===!0&&D.onAfterRender(y,D,ne),rt.resetDefaultState(),M=-1,_=null,v.pop(),v.length>0?(p=v[v.length-1],G===!0&&he.setGlobalState(y.clippingPlanes,p.state.camera)):p=null,b.pop(),b.length>0?m=b[b.length-1]:m=null};function Wt(D,ne,ce,ue){if(D.visible===!1)return;if(D.layers.test(ne.layers)){if(D.isGroup)ce=D.renderOrder;else if(D.isLOD)D.autoUpdate===!0&&D.update(ne);else if(D.isLight)p.pushLight(D),D.castShadow&&p.pushShadow(D);else if(D.isSprite){if(!D.frustumCulled||V.intersectsSprite(D)){ue&&we.setFromMatrixPosition(D.matrixWorld).applyMatrix4(_e);let Ue=$.update(D),ze=D.material;ze.visible&&m.push(D,Ue,ze,ce,we.z,null)}}else if((D.isMesh||D.isLine||D.isPoints)&&(!D.frustumCulled||V.intersectsObject(D))){let Ue=$.update(D),ze=D.material;if(ue&&(D.boundingSphere!==void 0?(D.boundingSphere===null&&D.computeBoundingSphere(),we.copy(D.boundingSphere.center)):(Ue.boundingSphere===null&&Ue.computeBoundingSphere(),we.copy(Ue.boundingSphere.center)),we.applyMatrix4(D.matrixWorld).applyMatrix4(_e)),Array.isArray(ze)){let Ge=Ue.groups;for(let et=0,nt=Ge.length;et<nt;et++){let Ze=Ge[et],vt=ze[Ze.materialIndex];vt&&vt.visible&&m.push(D,Ue,vt,ce,we.z,Ze)}}else ze.visible&&m.push(D,Ue,ze,ce,we.z,null)}}let Ee=D.children;for(let Ue=0,ze=Ee.length;Ue<ze;Ue++)Wt(Ee[Ue],ne,ce,ue)}function Rn(D,ne,ce,ue){let re=D.opaque,Ee=D.transmissive,Ue=D.transparent;p.setupLightsView(ce),G===!0&&he.setGlobalState(y.clippingPlanes,ce),ue&&X.viewport(E.copy(ue)),re.length>0&&Z(re,ne,ce),Ee.length>0&&Z(Ee,ne,ce),Ue.length>0&&Z(Ue,ne,ce),X.buffers.depth.setTest(!0),X.buffers.depth.setMask(!0),X.buffers.color.setMask(!0),X.setPolygonOffset(!1)}function Cn(D,ne,ce,ue){if((ce.isScene===!0?ce.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[ue.id]===void 0&&(p.state.transmissionRenderTarget[ue.id]=new Hn(1,1,{generateMipmaps:!0,type:K.has("EXT_color_buffer_half_float")||K.has("EXT_color_buffer_float")?Ir:tr,minFilter:Li,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:mt.workingColorSpace}));let Ee=p.state.transmissionRenderTarget[ue.id],Ue=ue.viewport||E;Ee.setSize(Ue.z*y.transmissionResolutionScale,Ue.w*y.transmissionResolutionScale);let ze=y.getRenderTarget();y.setRenderTarget(Ee),y.getClearColor(N),F=y.getClearAlpha(),F<1&&y.setClearColor(16777215,.5),y.clear(),Ae&&Pe.render(ce);let Ge=y.toneMapping;y.toneMapping=kr;let et=ue.viewport;if(ue.viewport!==void 0&&(ue.viewport=void 0),p.setupLightsView(ue),G===!0&&he.setGlobalState(y.clippingPlanes,ue),Z(D,ce,ue),L.updateMultisampleRenderTarget(Ee),L.updateRenderTargetMipmap(Ee),K.has("WEBGL_multisampled_render_to_texture")===!1){let nt=!1;for(let Ze=0,vt=ne.length;Ze<vt;Ze++){let St=ne[Ze],Yt=St.object,zt=St.geometry,yt=St.material,je=St.group;if(yt.side===Lt&&Yt.layers.test(ue.layers)){let pn=yt.side;yt.side=yn,yt.needsUpdate=!0,ve(Yt,ce,ue,zt,yt,je),yt.side=pn,yt.needsUpdate=!0,nt=!0}}nt===!0&&(L.updateMultisampleRenderTarget(Ee),L.updateRenderTargetMipmap(Ee))}y.setRenderTarget(ze),y.setClearColor(N,F),et!==void 0&&(ue.viewport=et),y.toneMapping=Ge}function Z(D,ne,ce){let ue=ne.isScene===!0?ne.overrideMaterial:null;for(let re=0,Ee=D.length;re<Ee;re++){let Ue=D[re],ze=Ue.object,Ge=Ue.geometry,et=Ue.group,nt=Ue.material;nt.allowOverride===!0&&ue!==null&&(nt=ue),ze.layers.test(ce.layers)&&ve(ze,ne,ce,Ge,nt,et)}}function ve(D,ne,ce,ue,re,Ee){D.onBeforeRender(y,ne,ce,ue,re,Ee),D.modelViewMatrix.multiplyMatrices(ce.matrixWorldInverse,D.matrixWorld),D.normalMatrix.getNormalMatrix(D.modelViewMatrix),re.onBeforeRender(y,ne,ce,ue,D,Ee),re.transparent===!0&&re.side===Lt&&re.forceSinglePass===!1?(re.side=yn,re.needsUpdate=!0,y.renderBufferDirect(ce,ne,ue,re,D,Ee),re.side=ki,re.needsUpdate=!0,y.renderBufferDirect(ce,ne,ue,re,D,Ee),re.side=Lt):y.renderBufferDirect(ce,ne,ue,re,D,Ee),D.onAfterRender(y,ne,ce,ue,re,Ee)}function Ie(D,ne,ce){ne.isScene!==!0&&(ne=Re);let ue=oe.get(D),re=p.state.lights,Ee=p.state.shadowsArray,Ue=re.state.version,ze=fe.getParameters(D,re.state,Ee,ne,ce),Ge=fe.getProgramCacheKey(ze),et=ue.programs;ue.environment=D.isMeshStandardMaterial?ne.environment:null,ue.fog=ne.fog,ue.envMap=(D.isMeshStandardMaterial?j:R).get(D.envMap||ue.environment),ue.envMapRotation=ue.environment!==null&&D.envMap===null?ne.environmentRotation:D.envMapRotation,et===void 0&&(D.addEventListener("dispose",tt),et=new Map,ue.programs=et);let nt=et.get(Ge);if(nt!==void 0){if(ue.currentProgram===nt&&ue.lightsStateVersion===Ue)return Je(D,ze),nt}else ze.uniforms=fe.getUniforms(D),D.onBeforeCompile(ze,y),nt=fe.acquireProgram(ze,Ge),et.set(Ge,nt),ue.uniforms=ze.uniforms;let Ze=ue.uniforms;return(!D.isShaderMaterial&&!D.isRawShaderMaterial||D.clipping===!0)&&(Ze.clippingPlanes=he.uniform),Je(D,ze),ue.needsLights=Ut(D),ue.lightsStateVersion=Ue,ue.needsLights&&(Ze.ambientLightColor.value=re.state.ambient,Ze.lightProbe.value=re.state.probe,Ze.directionalLights.value=re.state.directional,Ze.directionalLightShadows.value=re.state.directionalShadow,Ze.spotLights.value=re.state.spot,Ze.spotLightShadows.value=re.state.spotShadow,Ze.rectAreaLights.value=re.state.rectArea,Ze.ltc_1.value=re.state.rectAreaLTC1,Ze.ltc_2.value=re.state.rectAreaLTC2,Ze.pointLights.value=re.state.point,Ze.pointLightShadows.value=re.state.pointShadow,Ze.hemisphereLights.value=re.state.hemi,Ze.directionalShadowMap.value=re.state.directionalShadowMap,Ze.directionalShadowMatrix.value=re.state.directionalShadowMatrix,Ze.spotShadowMap.value=re.state.spotShadowMap,Ze.spotLightMatrix.value=re.state.spotLightMatrix,Ze.spotLightMap.value=re.state.spotLightMap,Ze.pointShadowMap.value=re.state.pointShadowMap,Ze.pointShadowMatrix.value=re.state.pointShadowMatrix),ue.currentProgram=nt,ue.uniformsList=null,nt}function He(D){if(D.uniformsList===null){let ne=D.currentProgram.getUniforms();D.uniformsList=Aa.seqWithValue(ne.seq,D.uniforms)}return D.uniformsList}function Je(D,ne){let ce=oe.get(D);ce.outputColorSpace=ne.outputColorSpace,ce.batching=ne.batching,ce.batchingColor=ne.batchingColor,ce.instancing=ne.instancing,ce.instancingColor=ne.instancingColor,ce.instancingMorph=ne.instancingMorph,ce.skinning=ne.skinning,ce.morphTargets=ne.morphTargets,ce.morphNormals=ne.morphNormals,ce.morphColors=ne.morphColors,ce.morphTargetsCount=ne.morphTargetsCount,ce.numClippingPlanes=ne.numClippingPlanes,ce.numIntersection=ne.numClipIntersection,ce.vertexAlphas=ne.vertexAlphas,ce.vertexTangents=ne.vertexTangents,ce.toneMapping=ne.toneMapping}function Ve(D,ne,ce,ue,re){ne.isScene!==!0&&(ne=Re),L.resetTextureUnits();let Ee=ne.fog,Ue=ue.isMeshStandardMaterial?ne.environment:null,ze=A===null?y.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:gn,Ge=(ue.isMeshStandardMaterial?j:R).get(ue.envMap||Ue),et=ue.vertexColors===!0&&!!ce.attributes.color&&ce.attributes.color.itemSize===4,nt=!!ce.attributes.tangent&&(!!ue.normalMap||ue.anisotropy>0),Ze=!!ce.morphAttributes.position,vt=!!ce.morphAttributes.normal,St=!!ce.morphAttributes.color,Yt=kr;ue.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(Yt=y.toneMapping);let zt=ce.morphAttributes.position||ce.morphAttributes.normal||ce.morphAttributes.color,yt=zt!==void 0?zt.length:0,je=oe.get(ue),pn=p.state.lights;if(G===!0&&(te===!0||D!==_)){let kn=D===_&&ue.id===M;he.setState(ue,D,kn)}let Tt=!1;ue.version===je.__version?(je.needsLights&&je.lightsStateVersion!==pn.state.version||je.outputColorSpace!==ze||re.isBatchedMesh&&je.batching===!1||!re.isBatchedMesh&&je.batching===!0||re.isBatchedMesh&&je.batchingColor===!0&&re.colorTexture===null||re.isBatchedMesh&&je.batchingColor===!1&&re.colorTexture!==null||re.isInstancedMesh&&je.instancing===!1||!re.isInstancedMesh&&je.instancing===!0||re.isSkinnedMesh&&je.skinning===!1||!re.isSkinnedMesh&&je.skinning===!0||re.isInstancedMesh&&je.instancingColor===!0&&re.instanceColor===null||re.isInstancedMesh&&je.instancingColor===!1&&re.instanceColor!==null||re.isInstancedMesh&&je.instancingMorph===!0&&re.morphTexture===null||re.isInstancedMesh&&je.instancingMorph===!1&&re.morphTexture!==null||je.envMap!==Ge||ue.fog===!0&&je.fog!==Ee||je.numClippingPlanes!==void 0&&(je.numClippingPlanes!==he.numPlanes||je.numIntersection!==he.numIntersection)||je.vertexAlphas!==et||je.vertexTangents!==nt||je.morphTargets!==Ze||je.morphNormals!==vt||je.morphColors!==St||je.toneMapping!==Yt||je.morphTargetsCount!==yt)&&(Tt=!0):(Tt=!0,je.__version=ue.version);let Ti=je.currentProgram;Tt===!0&&(Ti=Ie(ue,ne,re));let zo=!1,jn=!1,il=!1,Nt=Ti.getUniforms(),ci=je.uniforms;if(X.useProgram(Ti.program)&&(zo=!0,jn=!0,il=!0),ue.id!==M&&(M=ue.id,jn=!0),zo||_!==D){X.buffers.depth.getReversed()?(se.copy(D.projectionMatrix),h1(se),f1(se),Nt.setValue(k,"projectionMatrix",se)):Nt.setValue(k,"projectionMatrix",D.projectionMatrix),Nt.setValue(k,"viewMatrix",D.matrixWorldInverse);let zn=Nt.map.cameraPosition;zn!==void 0&&zn.setValue(k,Le.setFromMatrixPosition(D.matrixWorld)),ae.logarithmicDepthBuffer&&Nt.setValue(k,"logDepthBufFC",2/(Math.log(D.far+1)/Math.LN2)),(ue.isMeshPhongMaterial||ue.isMeshToonMaterial||ue.isMeshLambertMaterial||ue.isMeshBasicMaterial||ue.isMeshStandardMaterial||ue.isShaderMaterial)&&Nt.setValue(k,"isOrthographic",D.isOrthographicCamera===!0),_!==D&&(_=D,jn=!0,il=!0)}if(re.isSkinnedMesh){Nt.setOptional(k,re,"bindMatrix"),Nt.setOptional(k,re,"bindMatrixInverse");let kn=re.skeleton;kn&&(kn.boneTexture===null&&kn.computeBoneTexture(),Nt.setValue(k,"boneTexture",kn.boneTexture,L))}re.isBatchedMesh&&(Nt.setOptional(k,re,"batchingTexture"),Nt.setValue(k,"batchingTexture",re._matricesTexture,L),Nt.setOptional(k,re,"batchingIdTexture"),Nt.setValue(k,"batchingIdTexture",re._indirectTexture,L),Nt.setOptional(k,re,"batchingColorTexture"),re._colorsTexture!==null&&Nt.setValue(k,"batchingColorTexture",re._colorsTexture,L));let di=ce.morphAttributes;if((di.position!==void 0||di.normal!==void 0||di.color!==void 0)&&ke.update(re,ce,Ti),(jn||je.receiveShadow!==re.receiveShadow)&&(je.receiveShadow=re.receiveShadow,Nt.setValue(k,"receiveShadow",re.receiveShadow)),ue.isMeshGouraudMaterial&&ue.envMap!==null&&(ci.envMap.value=Ge,ci.flipEnvMap.value=Ge.isCubeTexture&&Ge.isRenderTargetTexture===!1?-1:1),ue.isMeshStandardMaterial&&ue.envMap===null&&ne.environment!==null&&(ci.envMapIntensity.value=ne.environmentIntensity),jn&&(Nt.setValue(k,"toneMappingExposure",y.toneMappingExposure),je.needsLights&&ht(ci,il),Ee&&ue.fog===!0&&me.refreshFogUniforms(ci,Ee),me.refreshMaterialUniforms(ci,ue,P,U,p.state.transmissionRenderTarget[D.id]),Aa.upload(k,He(je),ci,L)),ue.isShaderMaterial&&ue.uniformsNeedUpdate===!0&&(Aa.upload(k,He(je),ci,L),ue.uniformsNeedUpdate=!1),ue.isSpriteMaterial&&Nt.setValue(k,"center",re.center),Nt.setValue(k,"modelViewMatrix",re.modelViewMatrix),Nt.setValue(k,"normalMatrix",re.normalMatrix),Nt.setValue(k,"modelMatrix",re.matrixWorld),ue.isShaderMaterial||ue.isRawShaderMaterial){let kn=ue.uniformsGroups;for(let zn=0,pf=kn.length;zn<pf;zn++){let Bs=kn[zn];Q.update(Bs,Ti),Q.bind(Bs,Ti)}}return Ti}function ht(D,ne){D.ambientLightColor.needsUpdate=ne,D.lightProbe.needsUpdate=ne,D.directionalLights.needsUpdate=ne,D.directionalLightShadows.needsUpdate=ne,D.pointLights.needsUpdate=ne,D.pointLightShadows.needsUpdate=ne,D.spotLights.needsUpdate=ne,D.spotLightShadows.needsUpdate=ne,D.rectAreaLights.needsUpdate=ne,D.hemisphereLights.needsUpdate=ne}function Ut(D){return D.isMeshLambertMaterial||D.isMeshToonMaterial||D.isMeshPhongMaterial||D.isMeshStandardMaterial||D.isShadowMaterial||D.isShaderMaterial&&D.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return S},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(D,ne,ce){let ue=oe.get(D);ue.__autoAllocateDepthBuffer=D.resolveDepthBuffer===!1,ue.__autoAllocateDepthBuffer===!1&&(ue.__useRenderToTexture=!1),oe.get(D.texture).__webglTexture=ne,oe.get(D.depthTexture).__webglTexture=ue.__autoAllocateDepthBuffer?void 0:ce,ue.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(D,ne){let ce=oe.get(D);ce.__webglFramebuffer=ne,ce.__useDefaultFramebuffer=ne===void 0};let sn=k.createFramebuffer();this.setRenderTarget=function(D,ne=0,ce=0){A=D,T=ne,S=ce;let ue=!0,re=null,Ee=!1,Ue=!1;if(D){let Ge=oe.get(D);if(Ge.__useDefaultFramebuffer!==void 0)X.bindFramebuffer(k.FRAMEBUFFER,null),ue=!1;else if(Ge.__webglFramebuffer===void 0)L.setupRenderTarget(D);else if(Ge.__hasExternalTextures)L.rebindTextures(D,oe.get(D.texture).__webglTexture,oe.get(D.depthTexture).__webglTexture);else if(D.depthBuffer){let Ze=D.depthTexture;if(Ge.__boundDepthTexture!==Ze){if(Ze!==null&&oe.has(Ze)&&(D.width!==Ze.image.width||D.height!==Ze.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");L.setupDepthRenderbuffer(D)}}let et=D.texture;(et.isData3DTexture||et.isDataArrayTexture||et.isCompressedArrayTexture)&&(Ue=!0);let nt=oe.get(D).__webglFramebuffer;D.isWebGLCubeRenderTarget?(Array.isArray(nt[ne])?re=nt[ne][ce]:re=nt[ne],Ee=!0):D.samples>0&&L.useMultisampledRTT(D)===!1?re=oe.get(D).__webglMultisampledFramebuffer:Array.isArray(nt)?re=nt[ce]:re=nt,E.copy(D.viewport),C.copy(D.scissor),I=D.scissorTest}else E.copy(W).multiplyScalar(P).floor(),C.copy(J).multiplyScalar(P).floor(),I=ie;if(ce!==0&&(re=sn),X.bindFramebuffer(k.FRAMEBUFFER,re)&&ue&&X.drawBuffers(D,re),X.viewport(E),X.scissor(C),X.setScissorTest(I),Ee){let Ge=oe.get(D.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Ge.__webglTexture,ce)}else if(Ue){let Ge=oe.get(D.texture),et=ne;k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,Ge.__webglTexture,ce,et)}else if(D!==null&&ce!==0){let Ge=oe.get(D.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Ge.__webglTexture,ce)}M=-1},this.readRenderTargetPixels=function(D,ne,ce,ue,re,Ee,Ue){if(!(D&&D.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ze=oe.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&Ue!==void 0&&(ze=ze[Ue]),ze){X.bindFramebuffer(k.FRAMEBUFFER,ze);try{let Ge=D.texture,et=Ge.format,nt=Ge.type;if(!ae.textureFormatReadable(et)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ae.textureTypeReadable(nt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}ne>=0&&ne<=D.width-ue&&ce>=0&&ce<=D.height-re&&k.readPixels(ne,ce,ue,re,We.convert(et),We.convert(nt),Ee)}finally{let Ge=A!==null?oe.get(A).__webglFramebuffer:null;X.bindFramebuffer(k.FRAMEBUFFER,Ge)}}},this.readRenderTargetPixelsAsync=async function(D,ne,ce,ue,re,Ee,Ue){if(!(D&&D.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ze=oe.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&Ue!==void 0&&(ze=ze[Ue]),ze)if(ne>=0&&ne<=D.width-ue&&ce>=0&&ce<=D.height-re){X.bindFramebuffer(k.FRAMEBUFFER,ze);let Ge=D.texture,et=Ge.format,nt=Ge.type;if(!ae.textureFormatReadable(et))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ae.textureTypeReadable(nt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ze=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,Ze),k.bufferData(k.PIXEL_PACK_BUFFER,Ee.byteLength,k.STREAM_READ),k.readPixels(ne,ce,ue,re,We.convert(et),We.convert(nt),0);let vt=A!==null?oe.get(A).__webglFramebuffer:null;X.bindFramebuffer(k.FRAMEBUFFER,vt);let St=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await u1(k,St,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,Ze),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,Ee),k.deleteBuffer(Ze),k.deleteSync(St),Ee}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(D,ne=null,ce=0){let ue=Math.pow(2,-ce),re=Math.floor(D.image.width*ue),Ee=Math.floor(D.image.height*ue),Ue=ne!==null?ne.x:0,ze=ne!==null?ne.y:0;L.setTexture2D(D,0),k.copyTexSubImage2D(k.TEXTURE_2D,ce,0,0,Ue,ze,re,Ee),X.unbindTexture()};let Si=k.createFramebuffer(),Zn=k.createFramebuffer();this.copyTextureToTexture=function(D,ne,ce=null,ue=null,re=0,Ee=null){Ee===null&&(re!==0?(uc("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Ee=re,re=0):Ee=0);let Ue,ze,Ge,et,nt,Ze,vt,St,Yt,zt=D.isCompressedTexture?D.mipmaps[Ee]:D.image;if(ce!==null)Ue=ce.max.x-ce.min.x,ze=ce.max.y-ce.min.y,Ge=ce.isBox3?ce.max.z-ce.min.z:1,et=ce.min.x,nt=ce.min.y,Ze=ce.isBox3?ce.min.z:0;else{let di=Math.pow(2,-re);Ue=Math.floor(zt.width*di),ze=Math.floor(zt.height*di),D.isDataArrayTexture?Ge=zt.depth:D.isData3DTexture?Ge=Math.floor(zt.depth*di):Ge=1,et=0,nt=0,Ze=0}ue!==null?(vt=ue.x,St=ue.y,Yt=ue.z):(vt=0,St=0,Yt=0);let yt=We.convert(ne.format),je=We.convert(ne.type),pn;ne.isData3DTexture?(L.setTexture3D(ne,0),pn=k.TEXTURE_3D):ne.isDataArrayTexture||ne.isCompressedArrayTexture?(L.setTexture2DArray(ne,0),pn=k.TEXTURE_2D_ARRAY):(L.setTexture2D(ne,0),pn=k.TEXTURE_2D),k.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,ne.flipY),k.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,ne.premultiplyAlpha),k.pixelStorei(k.UNPACK_ALIGNMENT,ne.unpackAlignment);let Tt=k.getParameter(k.UNPACK_ROW_LENGTH),Ti=k.getParameter(k.UNPACK_IMAGE_HEIGHT),zo=k.getParameter(k.UNPACK_SKIP_PIXELS),jn=k.getParameter(k.UNPACK_SKIP_ROWS),il=k.getParameter(k.UNPACK_SKIP_IMAGES);k.pixelStorei(k.UNPACK_ROW_LENGTH,zt.width),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,zt.height),k.pixelStorei(k.UNPACK_SKIP_PIXELS,et),k.pixelStorei(k.UNPACK_SKIP_ROWS,nt),k.pixelStorei(k.UNPACK_SKIP_IMAGES,Ze);let Nt=D.isDataArrayTexture||D.isData3DTexture,ci=ne.isDataArrayTexture||ne.isData3DTexture;if(D.isDepthTexture){let di=oe.get(D),kn=oe.get(ne),zn=oe.get(di.__renderTarget),pf=oe.get(kn.__renderTarget);X.bindFramebuffer(k.READ_FRAMEBUFFER,zn.__webglFramebuffer),X.bindFramebuffer(k.DRAW_FRAMEBUFFER,pf.__webglFramebuffer);for(let Bs=0;Bs<Ge;Bs++)Nt&&(k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,oe.get(D).__webglTexture,re,Ze+Bs),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,oe.get(ne).__webglTexture,Ee,Yt+Bs)),k.blitFramebuffer(et,nt,Ue,ze,vt,St,Ue,ze,k.DEPTH_BUFFER_BIT,k.NEAREST);X.bindFramebuffer(k.READ_FRAMEBUFFER,null),X.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(re!==0||D.isRenderTargetTexture||oe.has(D)){let di=oe.get(D),kn=oe.get(ne);X.bindFramebuffer(k.READ_FRAMEBUFFER,Si),X.bindFramebuffer(k.DRAW_FRAMEBUFFER,Zn);for(let zn=0;zn<Ge;zn++)Nt?k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,di.__webglTexture,re,Ze+zn):k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,di.__webglTexture,re),ci?k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,kn.__webglTexture,Ee,Yt+zn):k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,kn.__webglTexture,Ee),re!==0?k.blitFramebuffer(et,nt,Ue,ze,vt,St,Ue,ze,k.COLOR_BUFFER_BIT,k.NEAREST):ci?k.copyTexSubImage3D(pn,Ee,vt,St,Yt+zn,et,nt,Ue,ze):k.copyTexSubImage2D(pn,Ee,vt,St,et,nt,Ue,ze);X.bindFramebuffer(k.READ_FRAMEBUFFER,null),X.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else ci?D.isDataTexture||D.isData3DTexture?k.texSubImage3D(pn,Ee,vt,St,Yt,Ue,ze,Ge,yt,je,zt.data):ne.isCompressedArrayTexture?k.compressedTexSubImage3D(pn,Ee,vt,St,Yt,Ue,ze,Ge,yt,zt.data):k.texSubImage3D(pn,Ee,vt,St,Yt,Ue,ze,Ge,yt,je,zt):D.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,Ee,vt,St,Ue,ze,yt,je,zt.data):D.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,Ee,vt,St,zt.width,zt.height,yt,zt.data):k.texSubImage2D(k.TEXTURE_2D,Ee,vt,St,Ue,ze,yt,je,zt);k.pixelStorei(k.UNPACK_ROW_LENGTH,Tt),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Ti),k.pixelStorei(k.UNPACK_SKIP_PIXELS,zo),k.pixelStorei(k.UNPACK_SKIP_ROWS,jn),k.pixelStorei(k.UNPACK_SKIP_IMAGES,il),Ee===0&&ne.generateMipmaps&&k.generateMipmap(pn),X.unbindTexture()},this.copyTextureToTexture3D=function(D,ne,ce=null,ue=null,re=0){return uc('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(D,ne,ce,ue,re)},this.initRenderTarget=function(D){oe.get(D).__webglFramebuffer===void 0&&L.setupRenderTarget(D)},this.initTexture=function(D){D.isCubeTexture?L.setTextureCube(D,0):D.isData3DTexture?L.setTexture3D(D,0):D.isDataArrayTexture||D.isCompressedArrayTexture?L.setTexture2DArray(D,0):L.setTexture2D(D,0),X.unbindTexture()},this.resetState=function(){T=0,S=0,A=null,X.reset(),rt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return $i}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=mt._getDrawingBufferColorSpace(e),t.unpackColorSpace=mt._getUnpackColorSpace()}};var yS=new ni(-1,1,1,-1,0,1),Wp=class extends dt{constructor(){super(),this.setAttribute("position",new qe([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new qe([0,2,0,0,2,0],2))}},bS=new Wp,sh=class{constructor(e){this._mesh=new it(bS,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,yS)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var qp="makers-workshop-graphics";function oh(){try{return Ft.getItem(qp)||"auto"}catch{return"auto"}}function Z1(n){let e=new Uint16Array(131072);for(let s=0;s<256*128;s++){let o=s%256/256,a=Math.floor(s/256)/128,l=Math.abs(o-.75)<.126&&a>.42&&a<.68,c=Math.abs(o-.5)<.056&&a>.46&&a<.64,d=l?2.6:c?4.2:.065,u=8*Math.exp(-350*(o-.25)**2-180*(a-.46)**2),h=a<.42?.22:.095,f=[d*.81+u+h,d+u*.24+h*.59,d*1.22+u*.04+h*.33,1];for(let g=0;g<4;g++)e[4*s+g]=Al.toHalfFloat(f[g])}let t=new Js(e,256,128,Nn,Ir);t.mapping=va,t.needsUpdate=!0;let i=new Ea(n),r=i.fromEquirectangular(t);return i.dispose(),t.dispose(),r}function j1(n,e){let t=new Hn(1,1,{type:Ir,depthTexture:new eo(1,1)}),i=new Me,r=new sh(new en({depthTest:!1,depthWrite:!1,uniforms:{frame:{value:t.texture},depthMap:{value:t.depthTexture},pixel:{value:i},clip:{value:new Me(e.near,e.far)}},vertexShader:`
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
      }`}));function s(o){let{width:a,height:l}=n.domElement;t.setSize(a,l),i.set(1/a,1/l),n.setRenderTarget(t),n.render(o,e),n.setRenderTarget(null),r.render(n)}return Object.assign(s,{dispose(){t.dispose(),r.material.dispose(),r.dispose()}})}var J1="makers-start-display",fc="fullscreen";try{Ft.getItem(J1)==="windowed"&&(fc="windowed")}catch{}async function Q1(){if(!(fc!=="fullscreen"||!document.fullscreenEnabled||document.fullscreenElement)&&navigator.userActivation?.isActive!==!1)try{await document.documentElement.requestFullscreen()}catch{}}var _S=[["Menus"],["Open menu","Menu","P or Menu"],["Categories","LB / RB","Q / E"],["Pages, parts & stock","LT / RT","Z / C"],["Move selection","Left stick or D-pad","Arrows or WASD"],["Keep selected Forge preset","B","Use plan"],["Select / go back","A / B","Enter / Esc"],["Scroll lists","Right stick","Mouse wheel"],["Type / erase","A / X","Letters / Backspace"],["Finish / cancel text","Y / B","Enter / Esc"],["Workshop"],["Walk / look","Left / right stick","WASD / mouse"],["Fine aim / level view","Hold LT / click right stick",""],["Cursor / release mouse","","Alt / Esc"],["Workshop, Commissions, Collection, Menu","LB / RB then A","Click a heading"],["Walk to a station","Y \u2192 Walk to","Click a label"],["Use station / stop","A or RT / B","E / Esc"],["Journal / inventory","Y / X","J / Inventory"],["Labels / collection","D-pad up / down","H / Collection"],["Map","View","Journal \u2192 Regional map"],["Weapon inspection"],["Turn the weapon","Right stick","Drag or use arrows"],["Zoom in Stock","Hold X + LT / RT","Wheel"],["Zoom in full viewer","LT / RT","Wheel"],["Pan close-up","Hold X + left stick","Drag"],["Turn close-up","Right stick","Shift-drag"],["At the forge"],["Trace a mark","A","Trace with pointer"],["Zone / strike","D-pad / RT","1, 2, 3 / Space"],["Rotate at the hearth","Right stick","Drag"],["Heat / quench","A / RT","Enter / Enter"],["Angle / grind","Left stick / hold RT","\u2190 \u2192 / hold Space"],["Lift from wheel","Release RT","Release Space"],["Redo / accept result","X / A","Click Redo / Enter"],["Set work aside","B before heating, at anvil or wheel",""],["Practice knight"],["Sweep / rise / drop","X / Y / RT","Space / R / F"],["Next item / leave","RB / B","Next item / Esc"],["Regional map"],["Choose / travel","D-pad / A","Tab / Enter"],["Pan / zoom","Right stick / LT or RT","Drag / wheel"],["Book / gifts","Y / X","Click book / gifts"]],wS=`<table aria-label="Controls">
  <thead><tr><th>Action</th><th>Xbox</th><th>Keyboard &amp; mouse</th></tr></thead>
  <tbody>${_S.map(([n,e,t])=>e==null?`<tr><th colspan="3">${n}</th></tr>`:`<tr><th scope="row">${n}</th><td>${e||"\u2014"}</td><td>${t||"\u2014"}</td></tr>`).join("")}</tbody>
</table>`,MS=`<h2>Your first shift</h2>
<p>Walk through the gap in the woven fence or select a station to walk there. Open the journal for routes to every station and accept Osric\u2019s working knife. Make nails at Forge \u2192 Tools to learn the trade and choose your mark. Rest at the cot and visit Trade for daily salvage.</p>
<h2>The maker\u2019s mark</h2>
<p>Trace your mark once. Each new commission bears it automatically. Choose Mark to update it. Earlier pieces keep their original signatures.</p>
<h2>From forge to patron</h2>
<p>Choose parts at Forge and start work. Resume unfinished pieces from the journal. Inspect or sell finished work in Stock. Progress is stored in this browser.</p>
<p>Deliver for 1 guild point or pass the optional guild trial for 2. Match a patron\u2019s preferred finish for 5 extra silver. Select your rank to see unlocks.</p>
<h2>Playing on your device</h2>
<p>Press and release a controller button to begin. Click the workshop to capture the mouse for continuous turning. On touchscreens use the left stick and swipe to look. Pinch a weapon to zoom, then drag to pan.</p>
<h2>Music credits</h2>
<p><a href="https://opengameart.org/content/medieval-the-bards-tale" target="_blank" rel="noopener">The Bard\u2019s Tale</a> by RandomMind (CC0)<br>
<a href="https://incompetech.com/music/royalty-free/index.html?isrc=USUAN2600004" target="_blank" rel="noopener">The Britons</a> by Kevin MacLeod (incompetech.com), licensed under <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener">CC BY 4.0</a>.</p>
<p>Both recordings were trimmed, matched in volume and crossfaded for River Gate.</p>`,SS=`<div class="settingsPage">
  <h2>Workshop settings</h2>
  <label>Current display <button id="fullscreen"></button></label>
  <div id="screenStatus" role="status"></div>
  <label>Start game in <select id="startDisplay"><option value="fullscreen">Fullscreen</option><option value="windowed">Windowed</option></select></label>
  <label>Workshop graphics <select id="graphics"><option value="auto">Automatic</option><option value="low">Performance</option><option value="medium">Balanced</option><option value="high">High</option></select></label>
  <div id="graphicsStatus" role="status"></div>
  <label>Controller look speed <select id="lookSpeed"><option value="0.6">Slow</option><option value="1">Normal</option><option value="1.5">Fast</option></select></label>
  <label>Workshop sound <button id="guideSound"></button></label>
  <label>Music volume <select id="musicVolume"><option value="off">Off</option><option value="faint">Faint</option><option value="soft">Soft</option><option value="full">Full</option></select></label>
</div>`,Xp=["Settings","Controls","Guide"],ex=`<div id="startMenu">
  <div class="bindings" aria-hidden="true"><i></i><i></i><i></i><i></i></div>
  <h1>By The Sword</h1>
  <div class="categoryBar" role="group" aria-label="Menu categories">
    ${Xp.map(n=>`<button aria-controls="start${n}">${n}</button>`).join("")}
  </div>
  <div class="startPage">
    ${[SS,wS,MS].map((n,e)=>`<div id="start${Xp[e]}" hidden>${n}</div>`).join("")}
  </div>
</div>`;function tx(n,e,t,i){let r=p=>document.getElementById(p),s=n.querySelectorAll(".categoryBar button"),o=n.querySelector(".startPage");function a(p){s.forEach((b,v)=>{b.classList.toggle("lit",v===p),b.setAttribute("aria-pressed",String(v===p)),r("start"+Xp[v]).hidden=v!==p}),o.scrollTop=0}s.forEach((p,b)=>p.onclick=()=>a(b)),a(0);let l=r("fullscreen"),c=r("screenStatus"),d=r("startDisplay");d.value=fc,d.disabled=!document.fullscreenEnabled,d.onchange=()=>{fc=d.value;try{Ft.setItem(J1,fc)}catch{c.textContent="Display preference applies to this visit only."}};let u=()=>{l.textContent=document.fullscreenElement?"Exit fullscreen":"Enter fullscreen",l.setAttribute("aria-label",l.textContent),l.disabled=!document.fullscreenEnabled,c.textContent=l.disabled?"Fullscreen is unavailable in this browser or embedded view.":""};u(),document.addEventListener("fullscreenchange",u),n.addEventListener("close",()=>document.removeEventListener("fullscreenchange",u),{once:!0}),l.onclick=async()=>{try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch{c.textContent="Browser blocked fullscreen. Click the button or press Enter to try again."}};let h=r("guideSound"),f=r("musicVolume");f.value=Us,f.onchange=()=>L0(f.value);let g=()=>{f.disabled=!i(),h.textContent=i()?"On":"Off",h.setAttribute("aria-pressed",String(i()))};g(),h.onclick=()=>{r("sound").click(),g()};let x=r("lookSpeed");x.value=String(e),x.onchange=()=>t(Number(x.value));let m=r("graphics");m.value=oh(),m.onchange=()=>{try{Ft.setItem(qp,m.value),r("graphicsStatus").textContent=r("titleScreen")?"Applies when you start the game.":"Applies on reload."}catch{r("graphicsStatus").textContent="Storage unavailable."}}}var nx=["Straight","Slender","Broad","Tapered","Flared","Curved","Swept","Recurved","Arched","Crescent"],ix=["Plain","Swept","Downswept","Compact","Wide","Short","Hooked","Long","Upswept","Bow"],Yp=["Chestnut","Russet","Teal","Ochre","Indigo","Flax","Olive","Black","Crimson","Blue"],rx=Yp,sx=["Plain","Rimmed","Twin rim","Engraved","Gilded","Stepped","Ridged","Inlaid","Ornate","Regal"],$p=Array.from({length:10},(n,e)=>e+2+" bands"),ox=Yp,TS=["Compact","Short","Broad","Wide","Great","Twin","Twin short","Twin broad","Twin wide","Twin great"],AS=["Leaf","Broad leaf","Wide leaf","Great leaf","Slim leaf","Winged","Broad wing","Wide wing","Great wing","Slim wing"],ES=Yp,RS=Array.from({length:10},(n,e)=>e+5+" flutes"),CS=[[nx,ix,rx,sx],[TS,$p,ox],[AS,$p,ES],[nx,ix,rx,sx],[RS,$p,ox]];function Di(n,e,t){return CS[n]?.[e]?.[t-1]||""}var $n=["Rough","Common","Fine","Masterwork"],ah=[.65,1,1.4,2],kS=[12,30,70,10,50],lh=(n,e)=>kS[n]+(e-1)*15;var po=(n,e,t)=>Math.round([85,31,65,19,47][n]*(1+(e-1)*.65)*ah[t]),pc=(n,e)=>n<e?0:Math.min(3,1+Math.floor((n-e)/25));function mo(n,e,t=Math.random()){let i=pc(n,e);return{normal:i,q:Math.max(0,Math.min(3,i+(t<.1?-1:t>=.9?1:0))),target:e}}function Lr(n){return $n.map((e,t)=>n.filter(i=>i===t).length+" "+e).filter(e=>!e.startsWith("0 ")).join(" \xB7 ")}function ax(n){return'<div class="assay"><b>'+n+'</b><div><i style="height:'+n/1.8+'%"></i><em style="bottom:'+n/1.8+'%"></em></div><small>Skill</small></div>'}function lx(n){return'<svg class="labour" viewBox="0 0 160 104" fill="#b4996c">'+(/Refining|Salvage|Charcoal/i.test(n)?'<path class="flame" fill="#dc5924" d="M37 75Q19 55 45 25Q39 47 55 49Q76 26 69 2Q113 29 105 52L124 30Q147 66 120 82Z"/><path class="flame" fill="#ffca59" d="M55 86Q42 58 69 45L70 64L89 31Q119 73 95 85Z"/><path d="M19 72H141L123 93H37Z"/><path fill="#473429" d="M27 76H133L129 81H31Z"/>':'<path d="M14 59H145Q132 73 106 74L99 85L119 94H40L59 85L52 73Q20 72 14 59"/><path fill="#ffac47" d="M34 53H115V59H34Z"/><g class="mallet"><path fill="#ac733a" d="M79 33H152V42H79Z"/><path d="M57 22H91V53H57Z"/><path fill="#f9de9c" d="M57 22H91V27H57Z"/></g><path class="flash" stroke="#ffbe47" stroke-width="3" d="M49 42L32 32M44 50L21 47M98 49L122 42"/>')+"</svg>"}function un(n){return n.lots??=Array.from({length:11},()=>[]),[...n.stock,...n.shift?.goods||[0,0]].forEach((t,i)=>{let r=n.lots[i];for(r.length>t&&r.splice(0,r.length-t);r.length<t;)r.push(1)}),n.lots}function go(n,e,t,i){un(n)[e].fill(i,-t)}function ch(n,e,t,i){let r=un(n)[e].slice(0,t);return Math.round(r.reduce((s,o)=>s+ah[o]*i,0))}var $t=["Hardwood","Charcoal","Iron ore","Crude iron","Wrought iron","Iron","Steel","Fine steel","Thamaskene steel"],Gt=["Sword","Axe","Polearm","Dagger","Mace"],Ni=[["Blade","Guard","Grip","Pommel"],["Head","Shaft","Binding"],["Head","Shaft","Banner"],["Blade","Guard","Grip","Pommel"],["Crown","Shaft","Binding"]],IS=[1,2,3,4,5],ps=n=>(n-1)%5+1;function dh(n){for(;n.parts.length<Ni.length;)n.parts.push(Ni[n.parts.length].map(()=>[1]));return n.serial=Math.max(n.serial??0,...n.items.map(e=>e.id||0)),n.pending??=[],n}var cx=[[10,"Charcoal Burner","Extra charcoal each batch"],[25,"Steel Maker","Direct steel recipe with crude iron returned"],[50,"Journeyman","First mace designs available"],[75,"Curious Smith","Double discovery chance"],[100,"Thamaskene","Refine the highest grade"],[125,"Practical Refiner & Smelter","Half stamina for both tasks"]];function dx(){return{pending:[],day:1,stamina:120,xp:0,end:2,stock:[8,0,5,0,0,0,0,0,0],practice:0,lootDay:0,helper:!1,assistant:!1,energy:100,helperXP:0,parts:Ni.map(n=>n.map(()=>[1])),items:[{type:0,tier:2,name:"River watch relic"},{type:1,tier:2,name:"Abandoned axe"}],equipped:null,serial:0}}var mc=n=>25+n.end*25,Qe=n=>Math.min(mc(n),Math.floor(n.xp/10)),uh=n=>2+Math.floor(Qe(n)/15)-n.end,xo=n=>n.practice>0&&Qe(n)>=5,vo=n=>n.assistant?Math.floor(n.helperXP/10):Qe(n),hh=n=>n.assistant?n.energy:n.stamina,gc=(n,e)=>vo(n)>=125?e/2:e;function ms(n,e,t,i=!1,r=1/0){if(n.assistant&&!i)return n.energy<e?"":(n.energy-=e,n.helperXP+=t,"Mira +"+t+" XP");if(n.stamina<e)return"";let s=Math.max(0,Math.min(Math.min(mc(n),r)*10-n.xp,Math.round(t*.5*(1+n.end*.1))));return n.stamina-=e,n.xp+=s,s?"+"+s+" Smithing XP":Qe(n)>=r?"Mastered \xB7 No XP":"Raise Endurance for more XP"}function xc(n){let e=vo(n);return[[[0,2],[1,e>=10?4:3],0],[[2,1],[3,2],0],[[3,2],[4,2],0],[[4,2],[5,2],0],[[5,2],[6,2],10],[[6,2],[7,2],40],[[7,2],[8,2],100],[[5,1],[6,1],25]]}function ux(n,e){let[[t,i],[r,s],o]=xc(n)[e];if(vo(n)<o||n.stock[t]<i||e&&!n.stock[1])return"";let a=ms(n,gc(n,10),10+e*2,!1,30+o);return a?(n.stock[t]-=i,n.stock[r]+=s,e&&n.stock[1]--,e===7&&n.stock[3]++,a+" \xB7 +"+s+" "+$t[r]+(e===7?" \xB7 +1 Crude iron":"")):""}function yo(n,e){let[t]=n.items.splice(e,1);return(t===n.equipped||t.id&&t.id===n.equipped)&&(n.equipped=null),t}function hx(n,e){let t=n.items[e];if(!t||!n.stock[1])return"";let i=ms(n,gc(n,16),14+t.tier*4,!1,20+10*t.tier);if(!i)return"";yo(n,e),n.stock[1]--;let r=t.id?t.tier+3:Math.max(4,t.tier+2);n.stock[r]+=2,i+=" \xB7 +2 "+$t[r];let s=n.parts[t.type];function o(){let a=s.flatMap((h,f)=>IS.map((g,x)=>[f,x+1]).filter(([,g])=>!h.includes(g)));if(!a.length)return"";let l=Math.min(...a.map(h=>h[1])),c=a.filter(h=>h[1]<=Math.max(l,t.tier)),[d,u]=c[Math.floor(Math.random()*c.length)];return s[d].push(u),s[d].sort()," \xB7 Learned "+Di(t.type,d,u)+" "+Gt[t.type]+" "+Ni[t.type][d]}return t.tier>1&&(i+=o()),Math.random()<(vo(n)>=75?.4:.2)&&(i+=o()),i}function Dr(n,e){let t=Math.max(...e.map(ps)),i=lh(n,t),[r,s,o,a=1]=e.map(l=>ps(l)+(l>5?.5:0));return{tier:t,d:i,mat:t+3,stats:[12+n*3+r*5,48+s*3+o-r,36+o*4+a,45+n*19+r*4+s,(1+(r+s+n)*.15).toFixed(2),28+a*3+o*2+s]}}var bo=40;function fx(n,e,t,i,r){if(!Ni[e]||!Number.isInteger(r)||r<1||r>5||n.pending.length)return!1;let{d:s,mat:o}=Dr(e,t);return!!i&&xo(n)&&Qe(n)>=s&&n.stamina>=bo*r&&n.stock[1]>=r&&n.stock[o]>=2*r&&t.length===Ni[e].length&&t.every((a,l)=>Di(e,l,a)&&n.parts[e][l].includes(ps(a)))}function px(n,e,t,i,r){let{tier:s,stats:o}=Dr(n,e),a=$n[i],l=Math.min(1,[.88,.43,.14,.03][i]+(1-r)*.25),c=Math.round(po(n,s,i)*r);return{type:n,tier:s,name:a+" "+Gt[n],quality:a,wear:l,value:c,stats:o,parts:[...e],...t}}function mx(n,e){return n.animate([{opacity:1},{opacity:0}],{duration:matchMedia("(prefers-reduced-motion: reduce)").matches?0:e,easing:"ease-in-out",fill:"forwards"}).finished}function gx(n,e,t){let i=document.createElement("div");i.id="titleScreen",i.innerHTML=`<div class="titleScene">
    <img src="textures/title.webp" fetchpriority="high" alt="By The Sword">
    <div id="titleActions" role="group" aria-label="Main menu">
      <button id="newGame">New Game</button>
      <button id="titleLoad">Load Game</button>
      <button id="titleSettings">Settings</button>
    </div>
  </div>`;let r=document.querySelectorAll("body > header, #shop, main, #atelier");r.forEach(m=>m.inert=!0),document.body.append(i);let s=document.getElementById("titleActions"),o=i.querySelector("img"),a=document.querySelector("dialog"),l=a.querySelector("article"),c=document.getElementById("newGame");c.focus({preventScroll:!0});let d=new AbortController,u={signal:d.signal,capture:!0},h=!1;document.addEventListener("fullscreenchange",()=>{h=!document.fullscreenElement},u),ui();for(let m of["pointerdown","keydown","click"])document.addEventListener(m,ui,u);window.addEventListener("pagehide",m=>{m.persisted||ld()},u);async function f(m){if(!i.inert){i.inert=!0,i.setAttribute("aria-busy","true"),a.open&&a.close(),ui(),h||Q1();try{await mx(s,320),await Promise.all([e(m),o.decode().catch(()=>{})]),await mx(i,550)}catch(p){console.error(p),i.inert=!1,i.removeAttribute("aria-busy"),s.getAnimations().forEach(v=>v.cancel()),s.innerHTML='<p role="alert">Could not open the workshop. Check WebGL 2 and try again.</p><button>Reload</button>';let b=s.querySelector("button");b.onclick=()=>location.reload(),b.focus();return}d.abort(),l.replaceChildren(),i.remove(),r.forEach(p=>p.inert=!1),t()}}function g(m){if(!n||m===n)return f(m);l.className="titlePage",l.innerHTML=`<h2>${m?"Load game":"New game"}</h2>
      <p>This will replace your current autosave. Named saves will be kept.</p>
      <div class="row"><button id="cancelStart" autofocus>Cancel</button>
      <button id="confirmStart">${m?"Load Game":"New Game"}</button></div>`,document.getElementById("cancelStart").onclick=()=>a.close(),document.getElementById("confirmStart").onclick=()=>f(m),a.open||a.showModal(),document.getElementById("cancelStart").focus()}function x(){l.className="titlePage",l.innerHTML="<h2>Load game</h2>";function m(p,b,v){let y=document.createElement("button");y.textContent=p;let w=document.createElement("span");b.shop&&(w.textContent="Day "+b.shop.day+" \xB7 Smithing "+Qe(b.shop)+" \xB7 "+b.silver+" silver"),v&&(w.textContent+=" \xB7 "+new Date(v).toLocaleString()),y.append(w),y.onclick=()=>g(b),l.append(y)}n&&m("Autosave",n);try{let p=JSON.parse(Ft.getItem(rl)||"[]");for(let b of p)b?.data?.shop&&m(b.name,b.data,b.date);l.querySelector("button")||l.insertAdjacentHTML("beforeend","<p>No saved games yet.</p>")}catch{l.insertAdjacentHTML("beforeend","<p>Save library unavailable.</p>")}a.showModal(),l.querySelector("button")?.focus()}c.onclick=()=>g(),document.getElementById("titleLoad").onclick=x,document.getElementById("titleSettings").onclick=()=>document.getElementById("help").click()}function xx(n,e,t="the others"){return e&&n>0?"I\u2019ll tell "+t+" what fine work you do. "+e:e||(n>0?"I\u2019ll tell "+t+" what fine work you do.":"")}var Rt=(n,e=0,t=1)=>Math.min(t,Math.max(e,n)),_o=(n,e,t)=>n+(e-n)*t,vc=n=>Rt(n)**2*(3-2*Rt(n)),hn=(n,e,t)=>vc((n-e)/(t-e)),Bi=Math.PI,ir=Bi/180,{sin:An,cos:Fr,hypot:wo,round:gs,abs:Ui,min:Or,max:Bn,sqrt:zr}=Math,Br=(n,e)=>n.map((t,i)=>t-e[i]),Ia=(n,e)=>n.map((t,i)=>t+e[i]),Nr=(n,e)=>n.map(t=>t*e),ka=(n,e)=>n[0]*e[0]+n[1]*e[1]+n[2]*e[2],Ur=n=>Nr(n,1/(wo(...n)||1)),fh=(n,e)=>[n[1]*e[2]-n[2]*e[1],n[2]*e[0]-n[0]*e[2],n[0]*e[1]-n[1]*e[0]],Fi=(n,e,t)=>[1,0,0,n,0,1,0,e,0,0,1,t,0,0,0,1],xs=(n,e=n,t=n)=>[n,0,0,0,0,e,0,0,0,0,t,0,0,0,0,1];function Kp(n,e){let t=An(n*ir),i=Fr(n*ir),r=(e+1)%3,s=(e+2)%3,o=xs(1);return o[r*5]=o[s*5]=i,o[r*4+s]=-t,o[s*4+r]=t,o}var ph=n=>Kp(n,0),vs=n=>Kp(n,1),Oi=n=>Kp(n,2);function En(n,e){let t=[];for(let i=0;i<16;i+=4)for(let r=0;r<4;r++)t.push(n[i]*e[r]+n[i+1]*e[r+4]+n[i+2]*e[r+8]+n[i+3]*e[r+12]);return t}var Hr=(...n)=>n.reduce(En),Un=(n,e=0,t=0,i=0)=>[0,4,8].map(r=>n[r]*e+n[r+1]*t+n[r+2]*i+n[r+3]);function yc(n,e){let t=Br(e,n),i=Ur(fh([0,1,0],t)),r=fh(Ur(t),i);return[i[0],r[0],t[0],n[0],i[1],r[1],t[1],n[1],i[2],r[2],t[2],n[2],0,0,0,1]}function Zp(n,e,t,i,r){let s=Br(e,n),o=Bn(.003,wo(...s)),a=Ur(s),l=Ur(Br(t,Nr(a,ka(a,t)))),c=(o*o+i*i-r*r)/(2*o);return Ia(Ia(n,Nr(a,c)),Nr(l,zr(Bn(4e-4,i*i-c*c))))}function vx(n,e){let t=Ur(Br(n,e)),i=Ur(fh([0,0,1],t)),r=fh(t,i);return[...i,-ka(i,n),...r,-ka(r,n),...t,-ka(t,n),0,0,0,1]}function yx(n,e,t){let i=2*wo(...Br(e,t))/n;return En([i,0,0,0,0,i*16/9,0,0,0,0,-1.002,-.1001,0,0,-1,0],vx(e,t))}function bc(n,e,t,i){let r=Un(n,e,t,i),s=n[12]*e+n[13]*t+n[14]*i+n[15];return[.5+.5*r[0]/s,.5-.5*r[1]/s,r[2]/s]}var Mo=Ur([-.7,.76,1]),bx=En(xs(.338,.336,-.123),vx(Nr(Mo,5),[0,0,0]));var gh=["Counterattack","Long reach","Break guard","Quick changes"],OE=[["Sir Aldred","Will Fen",0,1,1,1,0,2,73,62,"A six-flanged head on an ash haft, with a leather grip. I need enough weight up front to knock a buckler aside.","Edwin, his squire",1],["Sir Hugh","Sir Beran",0,0,0,0,0,0,39,81,"A blunted blade, a straight guard and a wheel pommel. I want to strike back before Beran can get his shield up.","The marshal",2],["Adam Cooper","Hugh the Red",2,1,2,0,1,1,55,49,"A long blade with a straight guard and a leather grip. If trouble finds me on my walk home, I want to keep it at arm\u2019s length.","A watchman",3],["Wat Miller","Sir Reynold",1,0,1,0,1,3,71,68,"A light sword with a wheel pommel and a short grip. I\u2019ll show him a high cut, then go under his shield.","His brother Ned",4],["Sir Tobin","Sir Martin",0,0,0,0,0,3,76,69,"A blunt tournament blade with a wheel pommel and a straight guard. I need to change direction in the middle of a cut.","The marshal",5],["Simon the Carter","Ralph Ward",2,2,2,1,0,0,51,54,"An ash haft with a small flanged head and a leather grip. I need to swing back quickly after a block.","The innkeeper",6],["Ned Clay","Robert Pike",1,2,1,1,0,2,59,59,"Six iron flanges and a stout ash haft. I need to hit hard enough to put his guard out of the way.","A woodcutter",7],["Sir Oswin","Sir Giles",0,0,0,0,0,1,68,67,"A long, rebated blade with a straight crossguard and a wheel pommel. I want to reach his sword arm from a step away.","The marshal",0]].map(([n,e,t,i,r,s,o,a,l,c,d,u,h])=>({name:n,opp:e,role:t,foe:i,set:r,mace:s,other:o,request:a,skill:l,rival:c,quote:d,witness:u,next:h}));function jp(n,[e,t,i]){let r=i/100+(n?0:.074),s=(e-(n?10:0))/100;return Number((t*(r**2+(n?.17:.092)*s**2)).toFixed(3))}var _x=[[[77,1.1,8],[91,1.25,11],[83,1.44,15],[76,1.04,7]],[[60,1.05,24],[73,1.21,31],[67,1.36,33],[57,.97,22]]].map((n,e)=>n.map(t=>[...t,jp(e,t)])),PS=["Blade length","Mass","Balance","Inertia"],LS=["cm","kg","cm","kg\xB7m\xB2"],wx=[0,2,0,3],Mx=[1,.01,1,.001];var Pa=(n,e=0)=>Number(n.toFixed(e)),Gr=(n,e)=>n.toFixed(wx[e])+" "+LS[e];var Sx=(n,e)=>e===0?n.mace?"Overall length":"Blade length":PS[e];function mh(n,e){let[t,i,r]=e,s=n?i*(.31*((t-10)/100)**2+.36*(r/100)**2+.016):i*(.105*(t/100)**2+.012+.26*(r/100-.075));return[n?[53,76]:[68,94],n?[.88,1.6]:[.94,1.58],n?[18,38]:[6,18],[Pa(s*.68,3),Pa(s*1.4,3)]]}function Tx(n,e){let t=e.map((i,r)=>Pa(Rt(i,...mh(n,e)[r]),wx[r]));return t[3]=Rt(t[3],...mh(n,t)[3]),t}function xh(n,e,t){return{role:n,mace:e,p:t,arm:e?t[0]/100-.11:t[0]/100+.074}}function La(n,[e,t,i,r],s=100){let o=gs(174+162*zr(r/(n?.116:.086))+47*(t-1.1)+2.8*(i-(n?24:8))+.72*(100-s)),a=t*zr(i/(n?31:12))*(.78+.0022*s),l=e-(n?68:86),c=o<=(n?383:372),d=a>=(n?1.23:1.36),u=l>=0,h=o<=(n?349:339);return{recovery:o,force:a,reach:l,nimble:c,heavy:d,long:u,quick:h}}var _c=n=>n===0||n===4,Vr=(n,e)=>({intent:e,values:[..._x[+(n===4)][e]]});function Ax(n){if(n===1)return{...Vr(0,0),parts:[1,1,1,1]};if(n===2)return{...Vr(0,1),parts:[1,6,6,6]}}var vh=(n,[e,t])=>Math.max(e,Math.min(n,t));function Da(n,e,t){let i=n===4,r=mh(i,t),[s,,,o]=e;i?s>5&&(r[1][0]=1.02):(s>=6&&(r[0][1]-=3),[3,4,8,9].includes(s)&&(r[1][0]=1.12),s===2&&(r[1][1]=1.31),o>=6&&(r[2][1]-=2));let a=t[2]/100+(i?0:.074);return r[3][0]=Math.max(r[3][0],Math.ceil(1e3*t[1]*a**2)/1e3),r}function Wr(n,e,t){let i=Tx(n===4,t.values),r=Da(n,e,i);for(let s=0;s<3;s++)i[s]=vh(i[s],r[s]);return i[3]=vh(jp(n===4,i),Da(n,e,i)[3]),{intent:t.intent,values:i}}function wc(n,e,t,i){let r=n===4,o=(i.reasons.includes("tip-overworked")?1:-1)*(1-i.score/100)*(r?3:e[0]>=6?7:9);return Math.round(vh(t.values[0]+o,Da(n,e,t.values)[0]))}function yh(n){return n>=90?"Sound temper":n>=75?"Soft temper":"Weak temper"}function bh(n,e,t,i,{hammer:r,quench:s,grind:o}){let a=n===4,[l,c,d,u]=i.values,h=wc(n,e,i,r),f=h/l,g=a?0:.074,x=c,m=c*(d/100*f+g),p=u*f**2,b=(a?.06:.05)*(1-.05*(t-4));for(let[w,T]of(o.stockLeft??[]).entries()){let S=g+h/100*(a?[.6,.74,.84]:[.16,.48,.83])[w],A=T*b;x+=A,m+=A*S,p+=A*S**2}let v=[h,Pa(x,2),Math.round((m/x-g)*100),Pa(p,3)],y=Wr(n,e,{...i,values:v}).values;return y[3]=vh(v[3],Da(n,e,y)[3]),{values:y,temper:s.score}}function mi(n){let e=t=>Array.isArray(t)&&t.length===4&&[94,1.6,38,1].every((i,r)=>Number.isFinite(t[r])&&t[r]>0&&t[r]<=i);return _c(n?.type)&&e(n.plan?.values)&&e(n.finished?.values)&&Number.isInteger(n.plan.intent)&&n.plan.intent>=0&&n.plan.intent<4&&Number.isFinite(n.finished.temper)&&n.finished.temper>=0&&n.finished.temper<=100}function Ex(n,e){if(!n||e.type!==0||!mi(e))return;let t=La(!1,e.finished.values);return{parts:n.parts.every((i,r)=>i===e.parts?.[r]),style:n.intent===0?t.nimble:t.long}}function Jp(n,e){let t=Vr(n,e.intent),i=e.values.some((r,s)=>r!==t.values[s]);return gh[e.intent]+(i?" \xB7 Custom":"")}var Rx=n=>[0,1,2,3].map(e=>Sx({mace:n===4},e)),Cx=n=>n.parts.map((e,t)=>Di(0,t,e)).join(" \xB7 ");function kx(n,e,t){return`<button id="designSpecs" aria-haspopup="dialog">
    <span>Design specs</span><b>${Jp(n,e)} \u203A</b>
    <span>${e.values.map(Gr).join("  \xB7  ")}</span></button>`+(t?`<div class="preferred">\u25C6 Requested \xB7 ${Cx(t)}</div>`:"")}function Ix(n,e,t,i,r){let s=Wr(n,e,t),o=n===4,a=document.createElement("dialog");a.id="specSheet",a.setAttribute("aria-labelledby","specTitle"),a.innerHTML=`<small>${o?"Mace":"Sword"} \xB7 Forge</small>
    <h2 id="specTitle">Design specs</h2>
    ${i?`<div class="specNeed"><strong>Requested \xB7 ${gh[i.intent]}</strong>
      <div>${Cx(i)}</div>
      ${i.intent===0?"Return quickly after a block.":"Keep the attacker at a distance."}
      Match the parts and handling for a referral.</div>`:""}
    <div class="specPresets">${gh.map((u,h)=>`<button data-preset="${h}">${u}</button>`).join("")}</div>
    <div class="specHeading"><strong id="draftName"></strong><span>My plan</span>${i?"<span>Target</span>":""}</div>
    ${Rx(n).slice(0,3).map((u,h)=>`<label for="spec${h}"><span>${u}</span><output for="spec${h}"></output>
      ${i?`<span>${Gr(i.values[h],h)}</span>`:""}
      <input id="spec${h}" type="range" step="${Mx[h]}" aria-label="${u}"></label>`).join("")}
    <div class="specHeading"><span>Inertia \xB7 calculated</span><output id="specInertia" for="spec0 spec1 spec2"></output>
      ${i?`<span>${Gr(i.values[3],3)}</span>`:""}</div>
    <div class="specFoot">Balance from the ${o?"hand":"guard"} \xB7 Rotational inertia about the hand</div>
    <div id="specHint" role="status"></div>
    <div class="row"><button id="cancelSpecs">Cancel</button><button id="applySpecs" class="primary">Use plan</button></div>`;let l=Array.from(a.querySelectorAll("input")),c=Array.from(a.querySelectorAll("[data-preset]"));function d(){let u=Da(n,e,s.values);c.forEach((f,g)=>f.setAttribute("aria-pressed",String(g===s.intent))),a.querySelector("#draftName").textContent=Jp(n,s),l.forEach((f,g)=>{let[x,m]=u[g];f.min=String(x),f.max=String(m),f.value=String(s.values[g]),f.setAttribute("aria-valuetext",Gr(s.values[g],g)),f.parentElement.querySelector("output").textContent=Gr(s.values[g],g)}),a.querySelector("#specInertia").textContent=Gr(s.values[3],3);let h=La(o,s.values);a.querySelector("#specHint").textContent=[h.nimble?"Quick return after a block.":"Slow to return. Shorten the weapon or bring the balance closer.",h.long?"Long enough to fight at a distance.":"Add length to keep an opponent farther away.",h.heavy?"Weight up front helps move a shield.":"More weight up front helps move a shield.",h.quick?"Light enough to turn mid-cut.":"A lighter tip makes a change of direction easier."][s.intent]}c.forEach((u,h)=>u.onclick=()=>{a.dataset.presetChosen="true",s=Wr(n,e,Vr(n,h)),d()}),l.forEach((u,h)=>u.oninput=()=>{s.values[h]=u.valueAsNumber,s=Wr(n,e,s),d()}),a.querySelector("#cancelSpecs").onclick=()=>a.close(),a.querySelector("#applySpecs").onclick=()=>{a.close(),r(s)},a.onclose=()=>a.remove(),d(),document.body.append(a),a.showModal(),c[t.intent].focus({preventScroll:!0})}function Na(n){if(!mi(n))return"";let{type:e,plan:t,finished:i}=n,[r,s,,o]=i.values,a=[];return r!==t.values[0]&&a.push(r<t.values[0]?"The draw fell short.":"The tip drew out farther."),s!==t.values[1]?a.push(s>t.values[1]?"Grinding left extra metal.":"Grinding took off extra metal."):r===t.values[0]&&o!==t.values[3]&&a.push("Grinding shifted the weight."),a.push(yh(i.temper)+"."),`<div class="measurements"><strong>${Jp(e,t)}</strong>
    <table><thead><tr><th>Measure</th><th>Planned</th><th>Finished</th></tr></thead>
    <tbody>${Rx(e).map((l,c)=>`<tr><th>${l}</th><td>${Gr(t.values[c],c)}</td><td${i.values[c]!==t.values[c]?' class="changed"':""}>${Gr(i.values[c],c)}</td></tr>`).join("")}</tbody></table>
    <div>${a.join(" ")}</div></div>`}var Ua=[[[10,22],[38,32],[50,49],[62,32],[90,22],[64,55],[50,81],[36,55],[10,22]],[[50,9],[60,40],[88,50],[60,60],[50,91],[40,60],[12,50],[40,40],[50,9]],[[19,77],[19,41],[35,55],[50,17],[65,55],[81,41],[81,77],[19,77]],[[12,70],[34,31],[45,50],[58,19],[88,70],[12,70]]],Mh={value:0},To=["Swallow","North Star","Crown","Peaks","Oak","Lightning","Crescent","Fox","Hourglass","Sun","Sail","Kite","Heart","Fir","Rune","Lotus"];Ua.push(...["50,90 50,61 20,45 12,23 40,34 50,9 60,34 88,23 80,45 50,61 50,90","61,9 17,56 44,56 34,91 83,39 55,39 61,9","68,11 39,14 18,34 16,62 35,84 60,88 82,72 56,73 38,53 44,29 68,11","10,14 43,33 57,33 90,14 79,61 50,89 21,61 10,14","19,15 81,15 19,85 81,85 19,15","50,8 62,27 84,25 74,47 91,65 64,67 50,91 36,67 9,65 26,47 16,25 38,27 50,8","47,11 47,63 13,65 26,83 73,83 88,65 60,63 47,11","50,8 84,39 50,90 16,39 50,8 50,90","50,87 11,45 18,21 37,17 50,32 63,17 82,21 89,45 50,87","50,9 23,45 36,45 13,76 44,76 50,92 56,76 87,76 64,45 77,45 50,9","23,86 23,16 79,50 23,86 79,16 79,86","50,83 18,66 10,32 36,48 50,12 64,48 90,32 82,66 50,83"].map(n=>n.split(" ").map(e=>e.split(",").map(Number))));function DS(){let n=document.createElement("canvas");n.width=n.height=1024;let e=n.getContext("2d"),t=e.createImageData(1024,1024),i=77;function r(){return i=i*16807%2147483647,i/2147483647}for(let o=0;o<t.data.length;o+=4){let a=80+r()*96;t.data.set([a,a,a,255],o)}e.putImageData(t,0,0);for(let o=0;o<22e3;o++){let a=r()*1024,l=r()*1024;e.strokeStyle=r()>.5?"#0005":"#fff6",e.lineWidth=.3+r()*.9,e.beginPath(),e.moveTo(a,l),e.lineTo(a+r()**4*160,l+(r()-.5)*(o<2e4?3:68)),e.stroke()}let s=new ei(n);return s.wrapS=s.wrapT=Jt,s.anisotropy=4,s}var Fx={value:DS()},Ox={value:0};function qr(n,e=0){return new en({side:Lt,uniforms:{age:Ox,tint:{value:new Xe(n)},sun:Mh,mode:{value:e},wear:Fx},vertexShader:`varying vec3 n,p;void main(){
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
}`})}var gi=qr(12237238),Ba=qr(16052713),NS=qr(4407364),Sh=qr(2631207,1),xi=qr(12699598),bs=qr(16119284),BS=qr(5657684),wt=new _t;function _s(n,e,t=0,i=0,r=0){let s=new it(n,e);return s.position.set(t,i,r),wt.add(s),s}function US(n,e,t){_s(new Zl(new Ki(n.map(i=>new H(...i))),n.length*5,e,7,!1),t)}function zx(n,e,t,i,r,s){_s(new vn(i,r,9,52),s,n,e,t)}function FS(n,e,t,i,r,s,o){_s(new Wn(1,32,16),o,n,e,t).scale.set(i,r,s)}var Qp=[[-2.39,1],[-1.55,.97],[3.58,.62],[4.34,.43],[5,0]],Px=[[-.32,0],[-.254,.056],[-.084,.091],[-.062,.068],[.062,.068],[.084,.091],[.254,.056],[.32,0]];function em(n){let e=new dt,t=[];for(let i=2;i<n.length;i+=2)t.push(i-2,i,i-1,i-1,i,i+1);return e.setAttribute("position",new qe(n.flat(),3)),e.setIndex(t),e.computeVertexNormals(),e}var nm=[];for(let n of[-1,1])for(let e=0;e<7;e++)nm.push(_s(new dt,[bs,xi,bs,BS,bs,xi,bs][e]));var Lx=0;function Hx(n,e=!1){let t=e?-n:n;if(t===Lx)return;let i=[1,.72,1.16,1.32,.93,1,.87,1.13,1.25,1.07][n-1],r=[0,0,0,0,-.23,.5,1.19,-.54,.89,1.57][n-1],s=[0,-.08,.25,-.4,.73,.06,.4,.02,-.18,.6][n-1],o=r?Array.from({length:97},(a,l)=>{let c=l/96;return[-2.39+7.39*c,1-.34*c-.18*c*c-.48*c**10]}):e?[Qp[0],[-2.02,1-.03*.37/.84],...Qp.slice(1)]:Qp;nm.forEach((a,l)=>{let c=l%7,d=l<7?-1:1,u=[],h=[];for(let[f,g]of o){let x=(f+2.39)/7.39,m=r*(n===8?x*x*(4*x-3):x*x),p=g*(i+s*x*x),b=e?cn.lerp(Math.min(.48,p),p,cn.smoothstep(f,-2.39,-2.02)):p;for(let[v,y]of[Px[c],Px[c+1]])u.push([f,m+v*b,y*d*g]),h.push((.32-Math.abs(v))*b,0)}if(a.geometry.dispose(),r)a.geometry=em(u);else{let f=em(u);f.setAttribute("uv",new qe(h,2)),a.geometry=f.toNonIndexed(),a.geometry.computeVertexNormals(),f.dispose()}r&&a.geometry.setAttribute("uv",new qe(h,2))}),Lx=t}bs.vertexShader=`varying float margin;
`+bs.vertexShader.replace("n=normalMatrix","margin=uv.x;n=normalMatrix");bs.fragmentShader=`varying float margin;
`+bs.fragmentShader.replace("vec3 N=",`
 float notch=max(0.,1.-abs(fract(p.x*1.51+sign(p.y)*.29)-.5)*13.);
 if(age>0. && margin<age*notch*(.038+.017*sin(12.*p.x)+.008*sin(p.x*620.)))discard;
 vec3 N=`);Hx(1);var Dx=wt.children.length;function im(n,e,t=0,i=0,r=!1){let s=new Mr(n.map(([a,l])=>new Me(l,a)),80),o=_s(s,e,t,0,i);r?o.rotation.x=Math.PI/2:o.rotation.z=-Math.PI/2}im([[-4.55,0],[-4.52,.17],[-4.27,.157],[-3.5,.177],[-2.55,.195]],Sh);var Gx=[];for(let n=0;n<=880;n++){let e=n/880,t=-4.4+e*1.87,i=e*Math.PI*28;for(let r=0;r<=10;r++){let s=r/10,o=.156+.038*e+.015*Math.sin(s*Math.PI)+.003*Math.sin(i*3.7);Gx.push(t+s*.135,o*Math.cos(i),o*Math.sin(i))}}function Vx(n,e,t){let i=new dt,r=[];for(let s=e;s<n.length/3;s++)s%e&&r.push(s-e-1,s-1,s,s-e-1,s,s-e);i.setAttribute("position",new qe(n,3)),i.setIndex(r),i.computeVertexNormals(),_s(i,t)}Vx(Gx,11,Sh);for(let n of[-4.395,-2.536])im([[-.12,0],[-.12,.213],[-.09,.23],[-.074,.228],[-.068,.211],[.064,.205],[.079,.22],[.09,.22],[.105,.196],[.105,0]],gi,n);var Sc=wt.children.length,Wx=n=>-2.37+.205*n*n,qx=n=>.096+.134*Math.exp(-n*n*3.1)+.038*Math.pow(n/1.58,12),Xx=[];for(let n=-90;n<=90;n++){let e=n*1.58/90,t=qx(e),i=Math.min(1,(90-Math.abs(n))*.46);for(let r=0;r<=48;r++){let s=r*Math.PI/24,o=a=>Math.sign(a)*Math.pow(Math.abs(a),.52);Xx.push(Wx(e)+t*o(Math.cos(s))*i,e,(t*.62+.048)*o(Math.sin(s))*i)}}Vx(Xx,49,gi);for(let n of[-1,1])for(let e of[-1,1])for(let t=0;t<14;t++){let i=(.41+t*.078)*e,r=[[0,-.028],[.041,0],[0,.028],[-.041,0],[0,-.028]].map(([s,o])=>[Wx(i+o)+s,i+o,n*(qx(i+o)*.62+.048)]);US(r,.005,NS)}var _h=wt.children.length;im([[-.23,0],[-.225,.21],[-.203,.255],[-.13,.308],[0,.331],[.13,.308],[.203,.255],[.225,.21],[.23,0]],gi,-4.7,0,!0);var wh=document.createElement("canvas");wh.width=wh.height=512;var rm=new ei(wh);rm.colorSpace=ft;for(let n of[-1,1]){zx(-4.7,0,.22*n,.219,.013,Ba);let e=_s(new Vl(.209,64),new gt({map:rm}),-4.7,0,.232*n);e.rotation.y=n===1?0:Math.PI,e.rotation.z=.53*n}var ys=wt.children.slice(),So=qr(14854744),tm=qr(7480350,1),Nx=[4796715,7877920,2380881,6768164,2564931,9998715,3423520,1512992,8789518,2245490],Bx=[12237238,12168345,8754327,11769188,14140052,9997175,12284997,5266037,13530691,16766838],OS=[12699598,8557973,10597052,14073751,15127978,10002343,12100488,5658743,13538424,14343405],Ux=ys[Sc].geometry.attributes.position.array.slice(),Th=-2.39,$x=.82/(5-Th);function Fa(n,e,t="",i=0,r=[1,1,1,1],s=0,o){Ox.value=i;let[a,l,c,d=1]=r,u=s===3,h=!s||u;for(;wt.children.length>ys.length;){let m=wt.children.at(-1);wt.remove(m),m.geometry.dispose()}for(let[m,p]of ys.entries())p.visible=h,p.userData.slot=m<Dx?0:m<Sc?2:m<_h?1:3;if(Sh.uniforms.tint.value.set(Nx[(h?c:l)-1]),gi.uniforms.tint.value.set(Bx[l-1]),So.uniforms.tint.value.set(Bx[(h?d:c)-1]),tm.uniforms.tint.value.set(Nx[c-1]),h){let m=u?-1.36:0;Hx(a,u);let p=!u&&o?o[0]/82:1,b=!u&&o?cn.clamp(Math.sqrt(o[1]/1.2/p),.84,1.16):1;for(let I of nm)I.scale.set(u?.81:p,u?1.36:b,b),I.position.x=u?.93:Th*(1-p);let v=[1,.35,-.6,1.2,.75,0,-1,.55,1.43,-.4][l-1],y=ys[Sc],w=y.geometry.attributes.position;for(let I=0;I<w.count;I++){let N=Ux[I*3+1];w.setX(I,Ux[I*3]+.205*N*N*(v-1))}w.needsUpdate=!0,y.geometry.computeVertexNormals(),y.geometry.computeBoundingSphere();for(let I of ys.slice(Sc,_h))I.visible=I===y||l===1,I.position.x=-m,I.scale.y=(u?.67:1)*[1,.88,1.1,.85,1.12,.78,.91,1.13,.93,1.03][l-1];let T=-4.395+(u?1:0),S=-2.665-m,A=(S-T)/(-2.395+4.395),[M,_,E,C]=ys.slice(Dx,Sc);M.scale.y=A,_.scale.x=A,M.position.x=_.position.x=T+4.395*A,E.position.x=T,C.position.x=S;for(let I of ys.slice(_h))I.position.x=u?-3.7:-4.7,I.scale.y=.94+d*.06,I.material=I===ys[_h]?So:I.material;for(let I=1;I<=c%4;I++){let N=(S+T)/2+(I-(c%4+1)/2)*.28;zx(N,0,0,.2,.018,Ba),wt.children.at(-1).rotation.y=1.57,wt.children.at(-1).userData.slot=2}if(l>1)for(let I of[-1,1])FS(-2.37+.51*v-m,I*y.scale.y*1.56,0,.15,.13,.14,So),wt.children.at(-1).userData.slot=1}else zS(s,a,l,c);xi.uniforms.tint.value.set([OS[a-1],6583689,11971220][n]),xi.uniforms.mode.value=[0,2,3][n];let f=wh.getContext("2d");f.drawImage(Fx.value.image,0,0,512,512);let g=f.createLinearGradient(0,0,300,510);g.addColorStop(0,"#09090bed"),g.addColorStop(.47,"#413c36e0"),g.addColorStop(1,"#100f0ef2"),f.fillStyle=g,f.fillRect(0,0,512,512),f.save(),f.beginPath(),f.arc(256,256,235,0,7),f.strokeStyle="#a39680",f.lineWidth=3,f.stroke();for(let m=1;m<r[3];m++)f.beginPath(),f.arc(256,256,235-m*6,0,7),f.stroke();f.translate(256,t?193:256);let x=t?3.24:4.48;f.scale(x,x),f.beginPath(),Ua[e].forEach(([m,p])=>f.lineTo(m-50,p-50)),f.shadowColor="#000",f.shadowOffsetY=5,f.shadowBlur=4,f.lineJoin="round",f.strokeStyle="#e4d6bf",f.lineWidth=4,f.stroke(),f.fillStyle="#eee2cc",f.font="bold 31px Georgia,serif",f.textAlign="center",f.fillText(t,0,61,87),f.restore(),rm.needsUpdate=!0}To.push("Delta","Lozenge","Gate");Ua.push([[50,15],[86,79],[14,79],[50,15]],[[50,9],[81,50],[50,91],[19,50],[50,9]],[[18,80],[18,25],[82,25],[82,80],[18,80]]);function zS(n,e,t,i){let r=n===2,s=r?2.24:3.94;function o(f,g,x,m,p,b=0){let v=_s(f,g,x,m,b);return v.userData.slot=p,v}function a(f,g,x,m,p=1){let b=o(new Sn(g,g,x,32),m,f,0,p);return b.rotation.z=1.571,b}function l(f,g,x,m,p=0,b=0){return o(new no(x,1),m,f,g,p,b)}function c(f,g,x,m=0){let p=new hs(f.map(([b,v])=>new Me(b,v)));return o(new Kl(p,{depth:.024,bevelThickness:.008,bevelSize:.008,bevelSegments:3}),g,0,0,x,m-.012)}let d=(r?.117:.17)+.012*(t%4);a((s-4.82)/2,d,s+4.82,Sh),a(-4.79,d+.055,.27,gi);for(let f=0;f<t+1;f++)a(-4.38+f*.29,d+.018,.056,gi);for(let f of[-1.76,s-.18])a(f,d+.065,.21,gi);function u(f,g,x,m=0){let p=Array.from({length:65},(b,v)=>f(v/64));for(let b of[-1,1])for(let v=0;v<x.length;v++){let y=[];for(let[w,T,S,A,M]of p)for(let[_,E]of[g[v],g[v+1]])y.push([w+(S-w)*_,T+(A-T)*_,b*M*E]);o(em(y),x[v],0,0,0).rotation.x=m}}function h(f,g,x,m,p){let b=1-p;return f*b**3+3*g*b*b*p+3*x*b*p*p+m*p**3}if(r){let f=.35+e%5*.08;for(let x of[-1,1])u(m=>{let p=2.08+2.81*m,b=Math.sin(Math.PI*m**.72);return[p,0,p,x*f*b,.15*(1-m**2)]},[[0,1],[.15,.73],[.8,.36],[1,0]],[gi,xi,Ba]),e>5&&u(m=>{let p=2.08+.69*m;return[p,0,p-.24*(1-m),x*(.94-.71*m**.55),.084*Math.sin(Math.PI*m)]},[[0,0],[.45,1],[.87,.43],[1,0]],[xi,xi,Ba]);a(2.13,d+.086,.19,gi,0);let g=.86+.13*i;c([[1.95,-.1],[1.19,-.1],[1.13,-g],[1.51,-g+.34],[1.94,-g-.06]],tm,2),l(1.56,-.57,.18,So,2,.02)}else{for(let f=0;f<7+i;f++){let g=a(-1.39+f*.165,d+.035,.149,tm,2);g.rotation.z+=.07}for(let f of[-1.52,-1.39+(7+i)*.165])a(f,d+.07,.1,So,2);if(n===1){let f=1.1+.14*((e-1)%5);for(let g of e>5?[1,-1]:[1])u(x=>{let m=Math.abs(2*x-1),p=x<.5?1.54:1.34,b=x<.5?f-.35:f-.09,v=3.61+Math.sign(x-.5)*h(0,.89,.21,p,m),y=.05+(b-.05)*m*m*(3-2*m),w=h(2.07,2.81,4.24,4.95,x),T=h(f-.35,f+.46,f+.48,f-.09,x);return[v,y*g,w,T*g,.135*Math.sin(Math.PI*x)]},[[0,0],[.08,1],[.78,.44],[.81,.47],[1,0]],[xi,xi,gi,Ba]);a(3.61,d+.057,1.12,gi,0);for(let g of[-1,1])l(3.61,0,.128,So,0,g*(d+.037)).scale.z=.53}else{l(3.46,0,.7,xi).scale.x=1.53;for(let f=0;f<e+4;f++)u(g=>{let x=2.38+2.16*g,m=Math.sin(Math.PI*g);return[x,.12,x,.12+(e>5?1.17:.92)*m**.58,.1*m]},[[0,0],[.43,1],[.89,.66],[1,0]],[xi,f%2?xi:gi,Ba],f*Math.PI*2/(e+4));l(4.59,0,.32,So)}}}var Mc=new Map;function Yx(n,e,t,i=-1){let r=i===-2,s=r?t.plan?.values:mi(t)?t.finished.values:void 0,o=JSON.stringify([t.type,t.parts,t.wear,t.m,t.initials,t.f,i,s]);if(Mc.has(o))return Mc.get(o);Fa(t.f||0,t.m??16,t.initials,t.wear||0,r?t.parts.map(y=>y||1):t.parts,t.type,s),wt.position.set(0,0,0),wt.scale.setScalar(1),wt.rotation.set(r?0:.18,0,i<0?-.48:i===1&&[0,3].includes(t.type)?1.28:-.28,"ZYX"),wt.updateMatrixWorld(!0);let a=new Qt;for(let y of wt.children)i>=0&&y.userData.slot!==i&&(y.visible=!1),y.visible&&a.expandByObject(y),r&&!t.parts[y.userData.slot]&&(y.visible=!1);let l=a.getCenter(new H),c=a.getSize(new H),d=r?1280:224,u=r?720:128,h=Math.max(c.x/d,c.y/u)*.59,f=new ni(-d*h,d*h,u*h,-u*h,.1,120);f.position.set(l.x,l.y,50);let g=new Hn(d,u,{samples:2});g.texture.colorSpace=ft;let x=new Uint8Array(d*u*4);n.setRenderTarget(g),n.render(e,f),n.readRenderTargetPixels(g,0,0,d,u,x),n.setRenderTarget(null),g.dispose();let m=document.createElement("canvas");m.width=d,m.height=u;let p=m.getContext("2d"),b=p.createImageData(d,u);for(let y=0;y<u;y++)b.data.set(x.subarray(y*d*4,(y+1)*d*4),(u-y-1)*d*4);if(r)for(let y=0;y<b.data.length;y+=4)b.data[y]=228,b.data[y+1]=201,b.data[y+2]=148;p.putImageData(b,0,0);let v=m.toDataURL();return Mc.size>260&&Mc.clear(),Mc.set(o,v),v}function Kx(n,e,t=n?-8:3){let i=e.values,{recovery:r,nimble:s,heavy:o,quick:a,long:l,reach:c}=La(!1,i),d=n?(372-r)/3:c*2,u=t+Math.max(-12,Math.min(12,d))>=0,f=(n?s:l)?n?"counter":"reach":o?"break":a?"feint":l?"reach":"counter",g={men:[{...xh(0,!1,i),custom:!0},n?xh(0,!1,[86,1.24,11,.132]):xh(1,!0,[65,1.23,29,.189])],set:n?0:1,recovery:r,win:u,tech:u?f:n?"feint":"break"},x=n?u?"My brother struck back before Beran could raise his shield.":s?"The sword was quick. My brother fell for Beran\u2019s feint.":"My brother was still bringing the blade round when Beran scored.":u?{reach:"My patrolman kept the rebel at the end of his blade.",counter:"My patrolman had to step in close and counter.",break:"My patrolman stepped in and knocked the shield aside.",feint:"My patrolman slipped a low cut under the shield."}[f]:"I saw the rebel break our patrolman\u2019s guard. He fell in the wood.",m=n?u?"Your blade came straight back after the block. I caught Beran before he could raise his shield.":s?"Your blade came back quickly. I fell for Beran\u2019s feint and left my leg open.":"I was still bringing the blade round when Beran scored. I need a quicker return after a block.":void 0,p=[(s?"Quick return":"Slow return")+" \xB7 "+(r/1e3).toFixed(2)+" s",(l?"Kept distance":"Fought close")+" \xB7 "+i[0]+" cm",o?"Enough weight to move a shield":"Light against a shield",a?"Easy to change direction":"Slow to change direction",e.temper>=90?"Edge held":e.temper>=75?"Edge dulled":"Edge nicked"];return{film:g,action:x,fighter:m,observations:p}}function Zx(n){return n.trim().split(`
`).map(e=>e.split(" ").filter(Boolean).map((t,i)=>Number(t)/(i===0?1e3:[1,2,6,7,8,11,12,13].includes(i)?100:1)))}var jx=Zx(`
0 113 88 13 -21 -4 36 -38 138 57 -21 47 27 122 -15
105 106 90 11 -30 -6 20 -39 159 116 -19 48 17 131 -16
180 100 89 15 -8 -2 35 -35 170 98 -10 38 30 120 -8
252 94 85 23 24 3 56 -29 148 46 -1 27 35 112 10
290 91 82 25 37 5 69 -25 128 16 1 19 40 102 19
345 87 78 28 43 7 70 -21 109 -5 2 12 39 96 19
421 90 77 24 32 4 60 -29 96 -23 -16 17 38 96 12
559 95 85 14 -5 -5 36 -48 103 -15 -36 42 28 114 1
690 93 85 10 -18 -6 22 -48 121 31 -32 50 23 111 3
720 93 85 8 -19 -5 20 -47 122 37 -29 49 22 111 2
756 95 82 -3 -9 9 16 -51 119 44 -37 39 26 102 15
843 109 81 -10 4 12 4 -55 104 14 -33 22 34 98 24
944 121 86 1 -8 6 19 -52 101 9 -30 35 28 105 15
1098 135 76 -6 -13 -13 16 -46 83 -9 -22 27 35 91 31
1196 131 73 9 -22 -12 18 -44 82 -3 -29 42 30 102 15
1343 115 84 17 -25 -7 28 -45 94 9 -41 46 22 112 11
1460 103 80 22 8 1 49 -26 101 26 1 32 36 107 14
1510 101 80 18 26 6 64 -16 105 54 38 25 37 110 26
1560 97 82 20 33 7 63 -13 118 65 42 21 41 108 15
1665 82 86 18 21 6 51 -20 140 68 43 27 37 112 0
1776 71 78 26 -14 -5 29 -42 110 48 -27 45 18 125 -9
1900 51 84 22 -41 -9 14 -43 109 55 -40 60 9 133 -21
1958 46 86 21 -49 -3 11 -46 114 65 -39 66 8 137 -34
2086 53 84 15 -29 -4 20 -45 131 74 -49 49 17 121 -15
2183 59 81 15 -21 -2 22 -51 131 51 -69 46 25 116 -6
2268 60 81 21 12 4 45 -43 125 19 -41 30 32 108 3
2320 58 80 26 39 5 59 -28 112 2 -1 18 42 105 22
2390 54 75 31 52 12 67 -9 96 -8 29 7 41 100 41
2470 54 78 22 21 5 56 -22 110 19 12 23 36 104 25
2613 55 91 7 -22 -4 21 -40 158 111 -14 42 20 119 3
2685 48 92 14 0 -2 29 -39 179 104 -4 34 29 119 7
2745 43 90 21 22 2 53 -21 168 57 4 19 39 109 18
2790 40 83 27 37 5 72 -11 140 19 9 11 42 103 24
2813 39 79 31 41 8 75 -11 133 10 0 7 42 99 33
2880 35 71 42 43 15 78 -19 94 -24 -7 3 43 89 35
2981 33 68 49 32 14 72 -29 63 -52 -26 12 39 85 30
3104 36 72 41 25 9 63 -38 68 -60 -36 19 37 93 22
3260 41 79 28 -3 1 46 -45 82 -36 -38 36 31 108 17
3500 39 84 17 -16 -5 32 -37 103 -16 -22 47 22 116 1
3790 42 88 12 -13 -1 28 -31 101 -26 -14 45 24 107 0
4040 42 86 14 -16 -2 25 -34 96 -32 -21 44 25 102 5
`),Jx=Zx(`
0 90 87 13 -14 1 29 -36 129 65 -8 44 24 119 19
190 85 88 15 -27 -6 16 -42 116 51 -25 52 24 129 11
290 86 83 12 -34 0 10 -47 111 48 -23 48 25 142 12
329 92 78 5 -39 7 12 -45 108 50 -27 39 21 122 21
425 101 76 -2 -12 12 15 -44 107 69 -23 25 14 96 36
532 99 88 14 -19 0 21 -33 149 103 -1 30 27 99 23
607 89 91 18 0 -1 30 -38 169 103 -10 35 35 106 12
681 80 88 22 21 5 56 -30 150 49 3 24 39 107 35
720 78 85 27 35 7 69 -17 127 17 11 15 43 101 38
764 75 78 31 44 7 75 -10 108 -2 25 10 47 99 44
836 74 76 34 47 10 65 4 90 -18 38 7 47 90 54
921 74 82 20 28 8 54 8 101 -16 66 13 41 111 42
1036 64 86 19 -8 -5 62 -8 138 5 18 28 32 120 23
1105 56 80 24 -12 -7 69 -21 145 1 -12 34 31 108 17
1197 57 77 20 -35 -11 32 -52 126 12 -81 46 19 102 5
1317 67 89 9 -27 -6 17 -42 160 107 -34 43 27 115 13
1405 69 90 16 1 4 33 -38 173 86 -12 36 30 111 22
1467 68 87 21 21 7 54 -31 165 23 2 25 42 111 34
1510 66 82 25 34 9 59 -27 144 -7 49 15 45 101 41
1551 65 80 29 39 12 61 -29 135 -17 57 13 48 97 37
1653 61 82 24 25 7 55 -36 149 36 -16 21 43 106 28
1774 54 85 19 2 0 33 -51 132 66 -64 24 40 105 46
1900 49 81 23 6 -3 23 -55 117 66 -59 26 43 99 53
1966 57 82 0 -4 5 18 -60 107 74 -65 15 48 94 62
2063 74 83 -10 -19 9 6 -57 102 48 -54 25 43 95 53
2218 99 75 8 -26 4 19 -43 113 54 -12 41 29 111 29
2320 107 80 15 -23 -4 26 -43 112 46 -12 42 27 113 37
2399 111 71 21 33 9 43 -34 102 -10 -34 13 47 87 81
2510 120 69 16 42 15 46 -32 104 -14 -36 4 54 76 98
2660 125 75 12 10 6 35 -41 114 34 -8 10 46 81 64
2790 118 82 19 -11 -3 29 -43 125 44 -5 25 42 98 51
2811 119 81 13 -6 3 32 -46 121 41 -9 23 44 94 59
2893 134 71 -8 12 17 29 -52 99 24 -18 16 56 81 72
3017 144 64 -19 24 18 18 -57 75 -9 -21 6 53 70 78
3170 148 44 -34 19 16 -6 -52 47 -29 -21 3 47 38 65
3338 153 18 -77 8 8 -34 -35 12 -35 4 -27 41 28 44
3403 153 15 -94 5 4 -46 -32 6 -21 21 -39 42 23 23
3472 154 17 -86 3 6 -49 -36 10 -22 20 -44 45 28 16
3621 154 16 -90 1 1 -51 -37 6 -22 12 -44 48 21 19
4040 154 16 -90 1 0 -51 -37 6 -19 14 -44 48 21 21
`),Qx=[[[-.867,[[.035,.247,-.538],[.906,1.115,-1.07],[1.294,1.518,-.572],[1.66,1.895,-.221],[2.168,2.31,-.191],[2.554,2.744,.078],[3.472,3.707,-.154]]],[-1.389,[[.353,.53,-1.187],[.741,.94,-1.614],[1.201,1.354,-1.365],[1.524,1.755,-.997],[2.009,2.208,-.882],[2.885,3.212,-.689]]]],[[-.61,[[.48,.698,-.41],[.914,1.089,-.245],[1.332,1.501,-.323],[1.671,1.856,-.263],[2.048,2.246,-.734],[2.487,2.683,-.882]]],[-1.184,[[.311,.473,-1.277],[.774,.981,-.851],[1.211,1.391,-1.013],[1.907,2.088,-1.23],[2.303,2.54,-1.535]]]]];function Ah(n,e){let t=0;for(;t<n.length-2&&e>n[t+1][0];)t++;let i=n[t],r=n[t+1],s=n[Bn(0,t-1)],o=n[Or(t+2,n.length-1)],a=r[0]-i[0],l=Rt((e-i[0])/a);return i.slice(1).map((c,d)=>{let u=d+1,h=r[u],f=h-c,g=2*(c-s[u])*a/(i[0]-s[0]||1),x=2*(o[u]-h)*a/(o[0]-r[0]||1),m=f*g<=0?0:g*f/(f+g*.5),p=f*x<=0?0:x*f/(f+x*.5);return c+f*l*l*(3-2*l)+l*(1-l)*((1-l)*m-l*p)})}function HS(n,e,t){let[i,r]=Qx[n][e],s=0,o=0;for(let[a,l,c]of r){if(t<=a)break;let d=Rt((t-a)/(l-a));i=_o(i,c,.5-.5*Fr(Bi*d)),s=.086*An(Bi*d),o=17*An(Bi*d)}return[i,s,o]}var ii=(n,e,t)=>n.map((i,r)=>_o(i,e[r],t)),Mt=(n,e,t,i,r)=>hn(n,e,t)*(1-hn(n,i,r)),Tc=[.29,.72,1.51,1.9,2.32,2.79,3.37],GS=[[2.79,1.244,.824,14,-11,-3,.292,-.428,1.246,44,-5,.247,.419,.982,51],[2.865,1.309,.773,2,-15,9,.215,-.436,1.24,56,-18,.196,.436,.847,66],[3.056,1.538,.707,-9,-28,7,.173,-.461,1.038,49,-29,.302,.383,.92,56],[3.258,1.527,.79,2,-19,3,.188,-.371,.935,6,-16,.412,.292,.966,31],[3.526,1.492,.859,12,-7,6,.235,-.394,.922,-19,-29,.366,.353,.968,32],[4.04,1.488,.855,11,-9,4,.23,-.372,.953,-16,-18,.364,.35,1.005,29]];function Eh(n,e,t){let i=t.men[n],r=n===(t.win?0:1)?0:1,s=t.tech,o=!!t.set,a=t.men[t.win?0:1],l=t.men[t.win?1:0],c=Ah(r?o||e<=2.79?Jx:GS:jx,e),[d,u,h,f,g]=c,x=c.slice(5,10),m=c.slice(10,14),p=r&&o?hn(e,3.03,3.389):0,b=Mt(e,.04,.26,.34,.64),v=Mt(e,.455,.68,.772,1.07),y=Mt(e,1.29,1.485,1.579,1.71),w=Mt(e,1.696,1.89,1.98,2.23),T=Mt(e,2.14,2.3,2.394,2.595),S=Mt(e,2.55,2.78,2.845,3.189),A=0,M=0,_=(a.arm-.56)*(a.mace?1:.79),E=l.arm-.924;if(r){if(d+=E*.67*v,x[0]-=E*.24*v,x[2]-=.25*E*v,(!o||a.role===2)&&(x[2]-=.048*v,x[4]+=Mt(e,.712,.79,.857,1.026)*31,x[3]-=Mt(e,.72,.775,.846,.946)*9),A=36*Mt(e,.29,.368,.4,.58)+17*T,M=-19*Mt(e,1.9,1.966,2.003,2.22),s==="feint"){let N=Mt(e,2.019,2.335,2.733,2.925);m=ii(m,[.48,.24,1.448,21],N),x=ii(x,[.189,-.396,1.342,95,-16],N),h-=N*6,f-=N*31,A=-8*N}else if(s==="counter"||s==="reach"){let N=s==="counter",F=Mt(e,2.012,2.274,2.78,2.959);m=ii(m,[.152,.437,.915,46],F),x=ii(x,Ah([[2.01,.184,-.445,1.033,55,-36],[2.173,.207,-.45,1.579,121,-21],[2.23,.342,-.364,1.692,92,-6],[2.32,.684,-.208,1.248,N?11:33,1],[2.37,.683,-.165,1.17,10,13],[2.529,.418,-.483,1.06,-15,-41],[2.8,.31,-.499,1.041,6,-32]],e),F),d-=(.105-.6*E)*T,f+=19*T,h+=5*T}else o||(m=ii(m,[.445,.268,1.34,14],T));s!=="break"&&(d+=.055*S);let I=Mt(e,2.79,2.857,2.902,3.139);M-=I*(s==="break"?33:13),g+=I*6,o||(M*=.6,h+=I*5)}else{d+=b*_*.79,x[2]-=b*(_*.15+(a.mace?0:.065)),x[0]-=b*_*.15,!i.mace&&e<.6&&(x[4]-=10*Mt(e,.3,.4,.46,.6));let I=o?1:.54;if(M=-24*Mt(e,.72,.769,.791,.967)*I,(!o||i.role===2)&&(m=ii(m,[.427,.093,1.385,-14],Mt(e,.513,.694,.747,.881))),!o&&s==="feint"&&(h-=v*2),A=29*Mt(e,.72,.783,.81,.94)-12*w+25*T,s==="feint"){let N=Mt(e,2.02,2.26,2.837,3.122);x=ii(x,Ah([[2.03,.208,-.442,1.233,67,-14],[2.24,.274,-.42,1.644,114,-14],[2.351,.51,-.31,1.469,57,-16],[2.49,.366,-.535,1.007,13,-71],[2.645,.443,-.52,.826,3,-72],[2.737,.589,-.372,.821,-6,-38],[2.79,.7,-.26,.847,o?0:-14,-2],[2.873,.722,.027,.755,-18,44],[2.96,.593,.105,.725,-34,58],[3.13,.482,-.102,.792,-31,13]],e),N),d+=.18*S,u-=.079*S,h+=7*S,f+=8*S}else if(s==="counter"||s==="reach"){let N=s==="counter",F=Mt(e,2.038,2.265,2.91,3.255);N&&(m=ii(m,[.511,.223,1.326,-9],Mt(e,2.09,2.3,2.358,2.57))),x=ii(x,Ah([[2.026,.211,-.413,1.11,74,-23],[2.335,.248,-.408,N?.969:1.1,N?18:33,-27],[2.532,.236,-.464,1.223,N?62:6,-11],[2.702,.396,-.27,1.252,N?35:2,3],[2.79,.721,-.127,1.248,N?9:4,2],[2.845,.765,-.089,1.207,N?-4:1,1],[2.95,.606,-.203,.903,-25,-21],[3.21,.47,-.419,.929,-31,-36]],e),F);let z=_+.037;d+=(z-.036)*S,N||(d+=.17*T,h-=10*T),N&&(d-=.077*T),u+=.015*S,h-=6*S}else d+=_*(.88*T+.77*S),x[0]-=_*.15*(S+T),x[2]-=_*.24*S;if(!o){let N=hn(e,3.25,3.8);x=ii(x,[.322,-.341,1.35,54,-7],N),d+=.136*N}}let C=1-hn(e,2.78,3.02);return x[2]=Bn(x[2],.048-i.arm*An(x[3]*ir)*C),{r,d,z:u,lean:h,twist:f,roll:g,tilt:A,hand:x,guard:m,fall:p,flinch:M}}function VS(n,e,t,i,r){let[s,o,a]=HS(n,e,t),l=.173*i;if(n){if(t>2.79)if(r.set){let c=hn(t,e?3.064:3.14,e?3.477:3.585),d=Mt(t,e?3.06:3.179,e?3.31:3.427,e?3.315:3.434,e?3.574:3.68);s=_o(s,e?-.7:-.633,c),o=.17*d-.009*c,l+=i*.073*c,a=-84*c-14*d}else if(e===1){let c=Rt((t-2.838)/.246);s-=.273*vc(c),o+=.08*An(Bi*c)}else{let c=Rt((t-3.049)/.228);s-=.298*vc(c),o+=.065*An(Bi*c)}}else{if(!r.set&&e===0){let c=Rt((t-3.49)/.225);s-=.148*vc(c)}e===1&&(l-=.082*i*Mt(t,1.722,1.946,2.22,2.57))}return[[s,l,o+.092],a]}function WS(n,e,t,i){let r=e-2.832,s=Eh(n,2.832,i),o=s.hand,a=o[0]-s.d,l=o[1],c=o[2],d=Rt(r/.319),u=hn(r,.3,.665),h=_o(o[3],-3,d)+4*Mt(r,.32,.36,.365,.439),f=_o(o[4],63,d)+76*u,g=Bn(.064-t.arm*An(ir*h),c-1.88*r-4.91*r*r,.066+.086*Mt(r,.319,.372,.387,.46));return Hr(Fi(a+.123*d-.108*u,l+.702*d+.303*u,g),Oi(f),vs(90-h),Oi(74*d+93*u))}function ev(n,e,t,i){let r=i.men[e],s=r.role,o=r.p,{d:a,z:l,lean:c,twist:d,roll:u,tilt:h,hand:f,guard:g,fall:x,flinch:m,r:p}=Eh(e,t,i),b=Oi(180*e),v=(q,W,J=0,ie=0)=>n.items.push({part:q,m:En(b,W),info:[e,s,J,ie]}),y=Fi(-a,0,l),w=Hr(y,vs(c),ph(u),Oi(d));v("coat",En(w,xs(s?.92:1,s?.958:1,1))),v(s?"smock":"skirt",Hr(y,vs(c*(.38+.56*x)),ph(u*.47),Oi(d*.48),xs(1.055-.43*x,1.021,s?.835:1)));let T=Hr(Fi(...Un(w,0,0,.559)),Oi(d*.17),vs(_o((s?4:9)+c*.24+5*hn(t,2.12,2.51)+(!p&&i.set?17*hn(t,2.945,3.512):0)+m,c+4,hn(x,0,.946))),Fi(0,0,.101));v([e?"helmB":"helm","hood","cap"][s],T),n.heads[e]=Un(En(b,T));for(let q=0;q<2;q++){let W=e?1-2*q:2*q-1,J=Un(En(y,Oi(e?-18:17)),0,.112*W,0),[ie,V]=VS(p,q,t,W,i),G=Zp(J,ie,[1,W*(.475+x*2.8),1.42*x],.441,.447);v("thigh",yc(J,G),1),v("calf",yc(G,ie),1),v("boot",Hr(Fi(...ie),Oi((q?48:14)*W),vs(V),Fi(0,0,-.093)),1),n.feet.push(...Un(b,...ie).slice(0,2))}let[S,A,M,_,E]=f,C=Hr(Fi(S-a,A,M),Oi(E),vs(90-_)),I=p&&i.set&&t>2.832?WS(e,t,r,i):C;if(r.mace){v("shaft",En(I,xs(1,1,r.arm/.54)),0,1);let q=Rt(zr(o[1]/1.23)*(1+(o[2]-29)*.009),.83,1.21);v("mace",Hr(I,Fi(0,0,r.arm),xs(q)),0,1)}else r.custom?v("commission",I,0,1):v(i.set?"sword":"rebated",En(I,xs(Rt(zr(o[1]/1.2)*(1+(o[2]-10)*.012),.83,1.19),1,r.arm/.884)),0,1);v("hand",C),n.hands[e]=Un(En(b,I)),n.tips[e]=Un(En(b,I),0,0,r.arm);let[N,F,z,U]=g,P=Hr(Fi(N-a,F,z),Oi(U),vs(h),ph(u*.7+x*77));v(s?"buckler":e?"cross":"heater",P);let O=En(P,Fi(-.093,s?0:-.11,.012));v("hand",O),n.shields[e]=Un(En(b,P),.07,0,0);for(let q of[-1,1]){let W=Un(w,0,q*.218,.411),J=Un(q<0?C:O),ie=Zp(W,J,q<0?[-.27,-.85,-1+.95*x]:[-.84,1,-.64+x],.334,.354);if(q>0){let V=[P[0],P[4],P[8]],G=ka(Br(ie,Un(P)),V);G>-.103&&(ie=Ia(ie,Nr(V,-.103-G)))}x&&(ie=ii(ie,[-a-.123,q*.382,.103],hn(x,.6,1)),ie[2]=Bn(.095,ie[2])),v("upper",yc(W,ie)),v("lower",yc(ie,J))}}function Rh(n,e,t=!1){let i=n.win?0:1,r=i?-1:1,s=hn(e,2.275,2.78)*(1-hn(e,2.879,3.58)),o=hn(e,3.044,3.715),a=Mt(e,1.27,1.86,1.998,2.385),l=Mt(e,.68,1.166,1.341,1.895),c=o*(n.set?.339:.058),d=(.113*a-.32*l+.447*s+.548*o+.115*Mt(e,3.12,3.339,3.46,3.817)*+!!n.set)*r,u=.089*Mt(e,0,.103,.18,.325)+.104*Mt(e,.407,.548,.61,.725)+.115*Mt(e,1.18,1.34,1.426,1.517)+.184*Mt(e,2.426,2.612,2.68,2.806),h=t?4.2:4.37-.17*An(e*3.75)-.72*a-1.014*s+.086*o+u*1.6,f=0,g=0;t||Tc.forEach((v,y)=>{if(y===4&&(!n.set||n.tech==="feint"||n.tech==="reach")||y===6&&!n.set)return;let w=e-v;if(w<0||w>.204)return;let T=[.028,.042,.023,.034,.037,.079,.026][y],S=w*49;f+=Fr(S)*T*Math.exp(-w*19),g+=An(S*1.28)*T*r*(y%2?-1:1)*Math.exp(-w*22)});let x=n.tech==="feint"?-.22:.111,m=[d+g,-.015,1.042+u+s*x+.108*a-c+f],p=[m[0]+(-.669+1.5*hn(e,0,1.49)-1.79*hn(e,1.5,2.46)+1.85*hn(e,2.52,3.795))*r,-5.12,1.244+.23*l+.166*a-.126*s+.266*o],b={target:m,eye:p,width:h,proj:yx(h,p,m),items:[],feet:[],set:n.set,tips:[],shields:[],hands:[],heads:[],frame:[h/5.15,Rt(m[0]/5.15-.057*(p[0]-m[0]),h/10.3-.499,.499-h/10.3),Rt((m[2]-1.08)/2.897,h/10.3-.499,.499-h/10.3),h]};return ev(b,0,e,n),ev(b,1,e,n),b}function qS(n){return new Promise((e,t)=>{let i=new Image;i.onload=()=>e(i),i.onerror=t,i.src=n})}async function XS(n){let e={},t=await fetch(n);if(!t.ok)throw Error("Missing fighters");let i=await new Response(t.body.pipeThrough(new DecompressionStream("deflate"))).arrayBuffer(),r=new DataView(i),s=0;for(;s<i.byteLength;){let l="",c=r.getUint8(s++);for(let g=0;g<c;g++)l+=String.fromCharCode(r.getUint8(s++));let d=r.getUint32(s,!0),u=r.getUint32(s+4,!0);s+=8;let h=new Float32Array(d*12),f=new Uint16Array(u);for(let g=0;g<12;g++)for(let x=g;x<d*12;x+=12)g<3||g===6||g===7?(h[x]=r.getInt16(s,!0)/(g<3?23e3:1e4),s+=2):g<6?h[x]=r.getInt8(s++)/125:h[x]=r.getUint8(s++)/(g<11?255:1);for(let g=0,x=0;g<u;g++)x+=r.getInt16(s,!0),f[g]=x,s+=2;e[l]={v:h,ix:f}}let o=e.sword.v;for(let l=0;l<o.length;l+=12)o[l+11]===6&&o[l+8]<.25&&(o[l+8]=.138,o[l+9]=.36,o[l+10]=.196);let a=o.slice();for(let l=0;l<a.length;l+=12)a[l+2]>.87&&(a[l]=Math.sign(a[l])*Bn(Ui(a[l]),.006),a[l+1]*=1.55);return e.rebated={v:a,ix:e.sword.ix},e}var $S=["marl-ford","blackthorn-wood","tanners-lane"];async function tv(n,e,t){let i=[],[r]=await Promise.all([XS(n+"fighters.bin"),...e.map(async s=>{i[s]=await qS(n+$S[s]+".webp")})]);return t&&(r.commission=t),{meshes:r,art:i}}function nv({off:n,stage:e,view:t,art:i,meshes:r}){let s=n.getContext("webgl2",{alpha:!1,antialias:!0,preserveDrawingBuffer:!0,failIfMajorPerformanceCaveat:!1});if(!s)return null;let o=s.getExtension("WEBGL_debug_renderer_info");if(o&&/swiftshader|llvmpipe|software/i.test(s.getParameter(o.UNMASKED_RENDERER_WEBGL)))return null;let a=n.width,l=n.height;function c(w,T){let S=s.createProgram();for(let[M,_]of[[w,s.VERTEX_SHADER],[T,s.FRAGMENT_SHADER]]){let E=s.createShader(_);if(s.shaderSource(E,`#version 300 es
precision highp float;precision highp int;precision highp sampler2DShadow;
`+M),s.compileShader(E),!s.getShaderParameter(E,s.COMPILE_STATUS))throw Error(s.getShaderInfoLog(E));s.attachShader(S,E)}if(s.linkProgram(S),!s.getProgramParameter(S,s.LINK_STATUS))throw Error(s.getProgramInfoLog(S));let A={};for(let M=0;M<s.getProgramParameter(S,s.ACTIVE_UNIFORMS);M++){let _=s.getActiveUniform(S,M).name;A[_.split("[")[0]]=s.getUniformLocation(S,_)}return{a:S,U:A}}let d=c(`layout(location=0) in vec3 vertex;
 uniform mat4 light,model;
 void main(){gl_Position=light*model*vec4(vertex,1.);}`,"void main(){}"),u=c(`layout(location=0) in vec3 vertex;
 layout(location=1) in vec3 norm;
 layout(location=2) in vec2 uv;
 layout(location=3) in vec4 attr;
 out vec3 pos,nor,loc;
 out vec2 tex;
 out vec4 shade;
 out vec3 base;
 flat out int kind;
 uniform vec4 info;
 uniform mat4 model,proj,light;
 void main(){
 pos=(model*vec4(vertex,1.)).xyz;loc=vertex;
 mat3 nm=mat3(model);
 nor=nm*(norm/vec3(dot(nm[0],nm[0]),dot(nm[1],nm[1]),dot(nm[2],nm[2])));
 tex=uv;shade=light*vec4(pos,1.);
 base=attr.rgb;kind=int(attr.a+.5);
 if(info.x>.5&&base.g>base.r*1.5)base=vec3(.72,.118,.065);
 if(info.y>.5){
  if(kind==11)kind=5;
  if(kind==4){kind=5;base=info.z>.5?vec3(.215,.163,.121):info.x>.5?vec3(.49,.102,.052):vec3(.11,.345,.19);}
  if(info.z>.5&&(kind==1||kind==2)){kind=6;base=vec3(.23,.128,.065);}
 }
 if(info.w>.5&&kind==3&&info.x>.5){kind=1;base=vec3(.68,.67,.61);}
 gl_Position=proj*vec4(pos,1.);
 }`,`in vec3 pos,nor,loc;
in vec2 tex;
in vec4 shade;
out vec4 frag;
uniform sampler2DShadow sm;
uniform sampler2D grain;
uniform vec3 sun,eye;
in vec3 base;
flat in int kind;
uniform vec2 feet[4];
float noise(vec2 p){return texture(grain,p/512.).r;}
float sat(float v){return clamp(v,0.,1.);}
vec3 env(vec3 r,float rough){
 float sky=smoothstep(-.05-rough,.28+rough,r.z);
 vec3 ground=mix(vec3(.43,.33,.23),vec3(.09,.065,.052),smoothstep(-.92,-.01,r.z));
 vec3 color=mix(ground,mix(vec3(1.16,1.16,1.12),vec3(.25,.35,.48),sat(r.z)),sky);
 float a=atan(r.x,r.y);float b=sin(a*6.+r.z)+.4*sin(a*23.+.5)+.6*sin(a*3.);
 color*=1.-.75*smoothstep(.28+rough,.0,abs(r.z-.19))*smoothstep(.3,1.3,b);
 color+=vec3(.95,.76,.45)*(pow(sat(dot(r,sun)),20.)*1.7+pow(sat(dot(r,sun)),110.)*2.);
 return color;
}
void main(){
 vec3 view=normalize(eye-pos);vec3 n=normalize(nor);if(dot(n,view)<0.)n=-n;
 vec3 al=base;
 vec2 st=loc.xz+loc.y*vec2(1.7,.35);
 float dirt=noise(st*36.),grain1=noise(st*340.),small=noise(st*1400.);
 float rough=.1,metal=0.,gloss=.11,ao=1.;
 float h=length(pos-eye);
 if(kind==1||kind==2||kind==3||kind==10){
  metal=1.;rough=kind==2?.21:.09;
  if(kind==10)rough=.025;
  vec2 p=vec2(loc.x*1.2+loc.y,loc.z);
  float streak=noise(p*vec2(29.,1650.));
  float scuff=.55*grain1+.45*dirt;
  al*=.75+.26*scuff+.16*streak+.08*small;
  if(kind!=10)n=normalize(n+(vec3(grain1,dirt,streak)-.5)*.046);
  gloss=.95;
 }else if(kind==4){
  vec2 q=tex*vec2(80.,130.);
  q.x+=mod(floor(q.y),2.)*.5;
  vec2 a=fract(q)-.5;
  float ring=length(a*vec2(1.,.91));float wire=1.-smoothstep(.08,.17,abs(ring-.344));
  float smoothness=sat(length(fwidth(q))*.32);
  float lightRing=wire*(.55+.6*sat(a.y*2.-a.x));
  al*=mix(.25+1.2*lightRing,.78,smoothness)*(.85+.3*grain1);
  n=normalize(n+vec3(a.x,-a.x*.4,a.y)*1.3*wire*(1.-smoothness));
  rough=.25;metal=.62;gloss=.25;
 }else if(kind==5||kind==6||kind==11){
  if(kind==11){
   float v=abs(loc.y),w=loc.z;
   if(abs(loc.x)>.078){
    if(base.g>base.r){
     if(v<.14&&min(abs(w-.241+.59*v),abs(w-.342+.59*v))<.024)al=vec3(.91,.798,.572);
    }else if((v<.028&&w>.135&&w<.405)||(v<.137&&abs(w-.295)<.026))al=vec3(.91,.798,.572);
   }
  }
  al*=.75+.25*dirt+.19*grain1+.04*small;gloss=.055;
  if(kind==5)al*=.75+.25*smoothstep(-.1,.05,loc.z);
  if(kind==6)al*=.86+.26*noise(st*vec2(380.,7.));
 }else if(kind==7){
  vec2 fl=pos.xy;
  al*=.61+.46*noise(fl*5.)+.23*noise(fl*30.)+.25*noise(fl*110.)+.15*noise(fl*380.);
  for(int j=0;j<4;j++)ao*=.46+.54*smoothstep(.01,.32,length((fl-feet[j])*vec2(.8,1.2)));
  ao*=.71+.29*smoothstep(0.,1.4,abs(pos.y));gloss=.01;
 }else if(kind==8){
  al*=.70+.42*noise(vec2(loc.y*350.,loc.z*6.))+.16*grain1;
  if(noise(st*vec2(350.,150.))>.947)al=vec3(.57,.41,.26);
  gloss=.09;
 }else if(kind==9){
  al*=.8+.38*dirt;gloss=.015;
 }
 float vis=1.;
 vec3 s=shade.xyz*.5+.5;float l=dot(n,sun);
 if(max(abs(s.x-.5),abs(s.y-.5))<.496&&s.z<1.){
   s.z-=.00072+.00071*(1.-max(l,0.));
   vis=0.;
   for(int i=-1;i<=1;i++)for(int j=-1;j<=1;j++)vis+=texture(sm,s+vec3(i,j,0)*.00064)/9.;
 }
 float diff=sat(l),fres=pow(1.-sat(dot(n,view)),4.);
 vec3 key=vec3(1.03,.86,.64);vec3 ref=reflect(-view,n);
 vec3 bounce=mix(vec3(.38,.29,.21),vec3(.54,.66,.83),sat(n.z*.6+.5));
 vec3 lit=al*(bounce+.1+key*diff*vis*.84+.17*sat(dot(n,normalize(vec3(1.,-1.,.3)))));
 lit+=gloss*key*(.14*fres+.65*vis*pow(sat(dot(ref,sun)),30.));
 vec3 steel=al*(.105+bounce*.32+env(ref,rough)*.99)+fres*vec3(.52,.49,.45);
 steel+=key*pow(sat(dot(ref,sun)),200.)*vis;
 vec3 c=mix(lit,steel,metal)*ao;
 if(kind!=7&&pos.y<1.5){
  c*=.9+.12*smoothstep(.2,1.65,pos.z);
  c+=vec3(1.,.77,.46)*sat(dot(n,sun))*.15*vis;
  c+=vec3(.41,.30,.17)*pow(1.-abs(dot(view,n)),3.4)*sat(dot(n,sun))*vis;
 }
 c*=.9+.1*smoothstep(0.,1.,pos.z);
 c=mix(c,vec3(.86,.79,.67),1.-exp(-.021*max(pos.y-.8,0.)));
 frag=vec4(c*vec3(1.065,1.082,1.081)+vec3(-.01,.002,.027),1.);
}
`),h=c(`out vec2 uv;
 void main(){uv=vec2((gl_VertexID<<1)&2,gl_VertexID&2);gl_Position=vec4(uv*2.-1.,0.,1.);}`,`in vec2 uv;
 uniform vec3 eye,pt;
 uniform vec4 framing;
 uniform vec2 feet[4];
 uniform mat4 light;
 uniform sampler2D field;
 uniform sampler2DShadow sm;
 out vec4 frag;
 void main(){
 vec2 tuv=(uv-.5)*framing.x+.5+framing.yz;
 vec3 col=texture(field,clamp(tuv,.001,.999)).rgb;
 if(uv.y<.47){
  vec3 forward=normalize(pt-eye);
  vec3 right=normalize(cross(forward,vec3(0.,0.,1.)));
  vec3 ray=pt-eye+framing.w*((uv.x-.5)*right+(.5625*uv.y-.28125)*cross(right,forward));
  vec3 p=eye-ray*(eye.z/min(-.001,ray.z));
  vec3 s=(light*vec4(p,1.)).xyz*.5+.5;
  float vis=0.;
  if(all(lessThan(abs(s.xy-.5),vec2(.497)))&&s.z<1.){
   for(int i=-1;i<=1;i++)for(int j=-1;j<=1;j++)vis+=(1.-texture(sm,s+vec3(i,j,0)*.00165))/9.;
  }
  col*=mix(vec3(1.),vec3(.54,.59,.66),vis);
  for(int j=0;j<4;j++)col*=.40+.60*smoothstep(.045,.34,length((p.xy-feet[j])*vec2(.7,1.1)));
 }
 frag=vec4(col,1.);
 }`),f=(w,T)=>s.uniformMatrix4fv(w,!1,[T[0],T[4],T[8],T[12],T[1],T[5],T[9],T[13],T[2],T[6],T[10],T[14],T[3],T[7],T[11],T[15]]);for(let w of Object.values(r))w.arr=s.createVertexArray(),s.bindVertexArray(w.arr),s.bindBuffer(s.ARRAY_BUFFER,s.createBuffer()),s.bufferData(s.ARRAY_BUFFER,w.v,s.STATIC_DRAW),s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,s.createBuffer()),s.bufferData(s.ELEMENT_ARRAY_BUFFER,w.ix,s.STATIC_DRAW),[3,3,2,4].forEach((T,S)=>{s.enableVertexAttribArray(S),s.vertexAttribPointer(S,T,s.FLOAT,!1,48,[0,12,24,32][S])});s.bindVertexArray(null);let g=s.TEXTURE_2D;function x(w,T=!1){s.activeTexture(s.TEXTURE0+w);let S=s.createTexture();s.bindTexture(g,S);for(let A of[s.TEXTURE_WRAP_S,s.TEXTURE_WRAP_T])s.texParameteri(g,A,T?s.REPEAT:s.CLAMP_TO_EDGE);for(let A of[s.TEXTURE_MIN_FILTER,s.TEXTURE_MAG_FILTER])s.texParameteri(g,A,s.LINEAR);return S}let m=768,p=x(0);s.texImage2D(g,0,s.DEPTH_COMPONENT24,m,m,0,s.DEPTH_COMPONENT,s.UNSIGNED_INT,null),s.texParameteri(g,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(g,s.TEXTURE_COMPARE_FUNC,s.LEQUAL);let b=s.createFramebuffer();if(s.bindFramebuffer(s.FRAMEBUFFER,b),s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,g,p,0),s.drawBuffers([s.NONE]),s.readBuffer(s.NONE),s.checkFramebufferStatus(s.FRAMEBUFFER)!==s.FRAMEBUFFER_COMPLETE)return null;x(1,!0),s.texImage2D(g,0,s.R8,512,512,0,s.RED,s.UNSIGNED_BYTE,Uint8Array.from({length:512*512},()=>Math.random()*256)),s.generateMipmap(g),s.texParameteri(g,s.TEXTURE_MIN_FILTER,s.LINEAR_MIPMAP_LINEAR),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!0),i.forEach((w,T)=>{w&&(x(2+T),s.texImage2D(g,0,s.RGB,s.RGB,s.UNSIGNED_BYTE,w))});let v=w=>(s.useProgram(w.a),f(w.U.light,bx),w.U),y=v(u);return s.uniform1i(y.sm,0),s.uniform1i(y.grain,1),s.uniform3fv(y.sun,Mo),y=v(h),s.uniform1i(y.sm,0),w=>{if(s.isContextLost())return!1;function T(A){for(let M of w.items){f(A.model,M.m),A.info&&s.uniform4fv(A.info,M.info);let _=r[M.part];s.bindVertexArray(_.arr),s.drawElements(s.TRIANGLES,_.ix.length,s.UNSIGNED_SHORT,0)}}s.enable(s.DEPTH_TEST),s.bindFramebuffer(s.FRAMEBUFFER,b),s.viewport(0,0,m,m),s.clear(s.DEPTH_BUFFER_BIT),T(v(d)),s.bindFramebuffer(s.FRAMEBUFFER,null),s.viewport(0,0,a,l),s.bindVertexArray(null),s.disable(s.DEPTH_TEST);let S=v(h);return s.uniform1i(S.field,2+w.set),s.uniform2fv(S.feet,w.feet),s.uniform3fv(S.eye,w.eye),s.uniform3fv(S.pt,w.target),s.uniform4fv(S.framing,w.frame),s.drawArrays(s.TRIANGLES,0,3),s.enable(s.DEPTH_TEST),s.clear(s.DEPTH_BUFFER_BIT),S=v(u),f(S.proj,w.proj),s.uniform3fv(S.eye,w.eye),T(S),t.drawImage(n,0,0,e.width,e.height),!0}}function YS(n,e){let{v:t,ix:i}=n,r={commission:.005,sword:.007,rebated:.007,mace:.009,shaft:.013,helm:.017,helmB:.017,cap:.016,hood:.016,upper:.02,hand:.019,heater:.011,cross:.011,skirt:.013,coat:.016,smock:.012}[e]||.025,s=new Map,o=new Uint16Array(t.length/12),a=[],l=[];for(let c=0;c<t.length;c+=12){let d=((gs(t[c]/r)*160+gs(t[c+1]/r))*240+gs(t[c+2]/r))*32+t[c+11],u=s.get(d);u||(u=a.length/12,a.push(...t.subarray(c,c+12)),u++,s.set(d,u)),o[c/12]=u-1}for(let c=0;c<i.length;c+=3){let d=o[i[c]],u=o[i[c+1]],h=o[i[c+2]];d!==u&&d!==h&&u!==h&&l.push(d,u,h)}return{v:new Float32Array(a),ix:new Uint16Array(l)}}function sm({stage:n,view:e,art:t,meshes:i}){let r={};for(let[p,b]of Object.entries(i))r[p]=YS(b,p);let s=!1,o=document.createElement("canvas"),a=o.getContext("2d",{willReadFrequently:!0,alpha:!1}),l=0,c=0,d,u,h,f=new Float32Array(Math.max(...Object.values(i).map(p=>p.v.length/12))*6),g=Float32Array.from({length:32768},()=>Math.random()-.5);function x(p,b,v,y){let w=f[p],T=f[p+1],S=f[b]-w,A=f[b+1]-T,M=f[v]-w,_=f[v+1]-T,E=S*_-A*M;if(Ui(E)<.127)return;let C=Bn(0,Math.ceil(w+Or(0,S,M))),I=Bn(0,Math.ceil(T+Or(0,A,_))),N=Or(l-1,Math.floor(w+Bn(0,S,M))),F=Or(c-1,Math.floor(T+Bn(0,A,_)));if(N<C||F<I)return;let z=_/E,U=-M/E,P=-A/E,O=S/E,q=f[p+2],W=f[b+2]-q,J=f[v+2]-q,ie=f[p+3],V=f[p+4],G=f[p+5],te=f[b+3]-ie,se=f[b+4]-V,_e=f[b+5]-G,Le=f[v+3]-ie,we=f[v+4]-V,Re=f[v+5]-G;for(let Ae=I;Ae<=F;Ae++){let Y=z*(C-w)+U*(Ae-T),k=P*(C-w)+O*(Ae-T),de=Ae*l+C;for(let K=C;K<=N;K++,de++,Y+=z,k+=P){if(Y<-1e-4||k<-1e-4||Y+k>1.0001)continue;let ae=q+W*Y+J*k;if(ae>=d[de])continue;d[de]=ae;let X=g[de&32767],ee=y===4?X*33+((K+(Ae>>1))%3===0?20:-12):y===1||y===2?X*15:X*9,oe=de*4;h[oe]=ie+Y*te+k*Le+ee,h[oe+1]=V+Y*se+k*we+ee,h[oe+2]=G+Y*_e+k*Re+ee}}}function m(p,b){let{v,ix:y}=s&&r[p.part]||i[p.part],w=p.m,T=En(b.proj,w),[S,A,M,_]=p.info,E=1/(w[0]*w[0]+w[4]*w[4]+w[8]*w[8]),C=1/(w[1]*w[1]+w[5]*w[5]+w[9]*w[9]),I=1/(w[2]*w[2]+w[6]*w[6]+w[10]*w[10]),[N,F,z]=Ur(Br(b.eye,Un(w)));for(let U=0,P=0;U<v.length;U+=12,P+=6){let O=v[U],q=v[U+1],W=v[U+2],J=T[12]*O+T[13]*q+T[14]*W+T[15];f[P]=l*(.5+.5*(T[0]*O+T[1]*q+T[2]*W+T[3])/J),f[P+1]=c*(.5-.5*(T[4]*O+T[5]*q+T[6]*W+T[7])/J),f[P+2]=J;let ie=v[U+3]*E,V=v[U+4]*C,G=v[U+5]*I,te=w[0]*ie+w[1]*V+w[2]*G,se=w[4]*ie+w[5]*V+w[6]*G,_e=w[8]*ie+w[9]*V+w[10]*G,Le=1/(zr(te*te+se*se+_e*_e)||1),we=te*N+se*F+_e*z;we<0&&(Le=-Le),te*=Le,se*=Le,_e*=Le,we=Rt(we*Le);let Re=v[U+8],Ae=v[U+9],Y=v[U+10],k=v[U+11];S&&Ae>Re*1.5&&(Re=.639,Ae=.123,Y=.069),A&&(k===11&&(k=5),k===4&&(k=5,Re=M?.215:S?.44:.11,Ae=M?.163:S?.102:.345,Y=M?.121:S?.052:.19),M&&(k===1||k===2)&&(k=6,Re=.23,Ae=.128,Y=.065)),_&&k===3&&S&&(k=1,Re=.68,Ae=.67,Y=.61);let de=Rt(-te*.487+se*.53+_e*.696),K=1-we;K*=K;let ae=K*K,X=.86+.14*Rt((w[11]+w[10]*W)*.86);if(k===1||k===2||k===3||k===10){let ee=2*we*te-N,oe=2*we*se-F,L=2*we*_e-z,R=L<0?.12-.26*L:L<.19?.12+L*4.6:1.13-L*.65,j=Rt(ee*Mo[0]+oe*Mo[1]+L*Mo[2]),le=j*j;le*=le,le*=le;let B=(k===10?.66:.23)+R*(k===2?.82:1)+g[U&32767]*.122+le*le*1.96;Re=Re*B+.38*ae,Ae=Ae*(B+.024)+.343*ae,Y=Y*(B+.061+L*.078)+.317*ae}else{if(k===11&&Ui(O)>.078){let R=Ui(q);(S?R<.028&&W>.135&&W<.405||R<.137&&Ui(W-.295)<.026:R<.14&&Or(Ui(W-.241+.59*R),Ui(W-.342+.59*R))<.024)&&(Re=.91,Ae=.798,Y=.572)}let ee=.16*de+.15*ae*de,oe=k===4?.86:1,L=(.665+_e*.186+.73*de+.13*Ui(te)+g[U*5&32767]*.124)*oe;Re=Re*L+ee,Ae=Ae*(L+.039)+ee*.79,Y=Y*(L+.062)+ee*.5}f[P+3]=Re*259*X,f[P+4]=Ae*264*X,f[P+5]=Y*264*X+4}for(let U=0;U<y.length;U+=3)x(y[U]*6,y[U+1]*6,y[U+2]*6,A?5:v[y[U]*12+11])}return(p,b)=>{s=b;let v=s?576:896;l!==v&&(l=o.width=v,c=o.height=l*9/16,d=new Float32Array(l*c)),d.fill(99);let[y,w,T]=p.frame;a.drawImage(t[p.set],l*(.5-(.5+w)/y),c*(.5-(.5-T)/y),l/y,c/y),a.beginPath();let S=(A,M,_,E)=>{let C=Un(A,M,_,E),I=bc(p.proj,C[0]+.7*C[2],C[1]-.76*C[2],.003);return[I[0]*l,I[1]*c]};for(let A of p.items){let M={thigh:.105,calf:.072,upper:.08,lower:.067,boot:.109,coat:.207,smock:.229,skirt:.193,helm:.137,helmB:.136,hood:.137,cap:.14,heater:.285,buckler:.197,cross:.285,commission:.02,sword:.02,rebated:.02,shaft:.023,mace:.072}[A.part];if(!M)continue;let[_,E]=S(A.m,0,0,0),[C,I]=S(A.m,0,0,A.part==="coat"?.474:M<.106?.9:0),N=M*l/p.width;a.moveTo((_+C)/2,(E+I)/2),a.ellipse((_+C)/2,(E+I)/2,wo(C-_,I-E)*.54+N,N*.81,Math.atan2(I-E,C-_),0,Bi*2)}a.fillStyle="rgba(19,20,26,.34)",a.fill();for(let A of p.items)if(A.part==="coat"&&A.m[11]<.39){let[M,_]=S(A.m,0,0,.255);a.beginPath(),a.ellipse(M,_,l*.118,c*.035,0,0,2*Bi),a.fill()}for(let A=0;A<8;A+=2){let[M,_]=bc(p.proj,p.feet[A],p.feet[A+1],0);a.beginPath(),a.ellipse(M*l,_*c,l*.046,c*.015,0,0,Bi*2),a.fill()}u=a.getImageData(0,0,l,c),h=u.data;for(let A of p.items)m(A,p);return a.putImageData(u,0,0),e.drawImage(o,0,0,n.width,n.height),!0}}function iv(n,e,t,i,r){if(r<0)return;let s=n.width,o=n.height,a=e.createLinearGradient(0,0,0,o);if(a.addColorStop(0,"#ffdd8a13"),a.addColorStop(.55,"#65331000"),a.addColorStop(1,"#19100720"),e.fillStyle=a,e.fillRect(0,0,s,o),i.set===1){let h=e.createRadialGradient(s*.18,-16,0,s*.18,-16,s*.5);h.addColorStop(0,"#ffdf8b2b"),h.addColorStop(1,"#fab35900"),e.fillStyle=h,e.fillRect(0,0,s,o*.92);for(let f=0;f<41;f++){let g=f*277%s+An(f+r*.85)*9,x=(f*59+r*8+50)%o;e.fillStyle="rgba(255,244,191,"+(.18+.13*Fr(f*12+r*2))+")",e.fillRect(g,x,1.8,1.8)}}let l=t.win?0:1,c=1-l,d=l?-1:1,u=h=>{let f=bc(i.proj,...h);return[f[0]*s,f[1]*o]};if(e.save(),r>.025&&r<3.16)for(let h=0;h<2;h++){let f=Eh(h,r-.021,t),[g,x,m,p,b]=f.hand,v=t.men[h];if(f.r&&r>2.832)continue;let y=h?-1:1,w=Fr(p*ir),T=[y*(g-f.d),y*x,m],S=Ia(T,Nr([y*Fr(b*ir)*w,y*An(b*ir)*w,An(p*ir)],v.arm)),[A,M]=u(i.tips[h]),[_,E]=u(S),[C,I]=u(i.hands[h]),[N,F]=u(T),z=wo(A-_,M-E);if(z<19)continue;let U=Rt((z-19)/58),P=e.createLinearGradient(_,E,A,M);if(P.addColorStop(0,"rgba(170,165,147,0)"),P.addColorStop(.85,v.mace?"#906945":"#cbd3df"),P.addColorStop(1,v.mace?"#5b4335":"#f8f8ff"),e.globalAlpha=.207*U,e.fillStyle=P,e.beginPath(),e.moveTo(C,I),e.lineTo(A,M),e.lineTo(_,E),e.lineTo(N,F),e.fill(),v.mace){let O=e.createLinearGradient(_,E,A,M);O.addColorStop(0,"#90939c00"),O.addColorStop(.7,"#848186aa"),O.addColorStop(1,"#d6d5cb"),e.strokeStyle=O,e.lineWidth=s*.127/i.width,e.globalAlpha=.39*U,e.beginPath(),e.moveTo(_,E),e.lineTo(A,M),e.stroke()}e.globalAlpha=.19*U,e.strokeStyle=P,e.lineWidth=1.4,e.beginPath(),e.moveTo(_,E),e.lineTo(A,M),e.stroke()}for(let[h,f]of Tc.entries()){let g=r-f;if(h===6||g<0||g>.152||h===4&&["feint","reach"].includes(t.tech))continue;let x=Rh(t,f),m=[x.shields[c],t.set&&t.men[l].role!==2?x.heads[l]:x.shields[l],[-.177*d,.002,1.385],x.shields[l],t.tech==="break"?x.shields[c]:x.shields[l],t.tech==="break"?x.tips[l]:ii(x.hands[l],x.tips[l],.92)][h],[p,b]=u(m),v=[.73,.75,1,.4,.71,1.15][h],y=gs(v*14),w=h===3||h===0&&!t.men[c].role||h===1&&!t.set||h===5&&(t.tech!=="break"||t.men[c].role===2);e.globalCompositeOperation=w?"source-over":"lighter";let T=Rt(1-g/.061);if(T>0&&!w){let S=e.createRadialGradient(p,b,0,p,b,34*v);S.addColorStop(0,"#ffefcf"),S.addColorStop(.25,"#ffb64078"),S.addColorStop(1,"#ff963500"),e.globalAlpha=T*.76,e.fillStyle=S,e.fillRect(p-45,b-45,90,90)}for(let S=0;S<y;S++){let A=g+.009,M=h*9+S*2.4,_=v*(163+S*143%424),E=Fr(M)*_,C=An(M)*_-.14*_,I=p+E*A,N=b+C*A+342*A*A;e.strokeStyle=w?S%2?"#604021":"#ffe0a6":S%2?"#ffa645":"#fff0c2",e.globalAlpha=Rt(1-g/(.079+S*.005))*(w?.76:.94),e.lineWidth=S%3===2?1:1.8,e.beginPath(),e.moveTo(I,N),e.lineTo(I+E*.017,N+C*.017),e.stroke()}e.globalCompositeOperation="source-over"}for(let[h,f,g]of[[.246,-.54,.4],[.472,1.24,.38],[.944,-1.57,.6],[1.097,.25,.54],[1.504,-.57,.54],[1.895,-.225,.7],[2.11,1.18,.53],[2.739,.07,.66],[3.15,.63,.45],[3.356,1.59,1.52]]){let x=r-h;if(x<0||x>.45||h>3&&!i.set)continue;let[m,p]=u([d*f,-.19,.032]);for(let b=0;b<(g>1?18:6);b++){let v=An(b*17+h)*g,y=b*47%120*g,w=m+v*(39+190*x),T=p-y*x,S=(.68+g)*(5+x*37);e.globalAlpha=.27*(1-x/.45);let A=e.createRadialGradient(w,T,0,w,T,S);A.addColorStop(0,"#ffeac0"),A.addColorStop(1,"#d0ae7700"),e.fillStyle=A,e.fillRect(w-S,T-S,2*S,2*S);let M=y*2.5*x-420*x*x;M>0&&(e.fillStyle=b%2?"#bfa261":"#3b2d1e",e.globalAlpha=.8*(1-x/.45),e.fillRect(w+v*16,p-M,2+b%3,2))}}e.restore()}var zi=4.04;function rv(n,{base:e="assets/",sets:t=[0,1,2],weapon:i,onFrame:r=()=>{},onEnd:s=()=>{},sound:o=!0,low:a=!1}={}){let l=document.createElement("canvas"),c=n.getContext("2d",{alpha:!1});l.width=n.width=896,l.height=n.height=504;let d,u,h,f,g=0,x=!1,m,p=!1,b=1,v,y,w,T,S=[],A=tv(e,t,i);for(let O of new Set(t.map(q=>+(q!==0)))){let q=O?"combat.mp3":"tournament.mp3";S[O]=fetch(e+q).then(W=>W.arrayBuffer()).then(async W=>new OfflineAudioContext(1,1024,44100).decodeAudioData(W)).catch(()=>null)}let M=A.then(O=>{if(!p){if(d={...O,off:l,stage:n,view:c},!a)try{u=nv(d)}catch(q){console.warn("Using software rendering",q)}u||(h=sm(d))}});function _(O=!1){if(p||!f||!d)return;let q=Rh(f,g,O);(!u||!u(q))&&(u=null,h??=sm(d),h(q,x)),iv(n,c,f,q,g),r(g,x)}function E(){y&&(T&&y.stop(),y.disconnect()),y=w=T=null}async function C(){try{v??=new AudioContext({latencyHint:"interactive"});let O=y=v.createBufferSource(),[q]=await Promise.all([S[f.set?1:0],v.resume()]);if(!q||O!==y||!x||g>=zi)return;let W=v.createGain();w=v.createGain(),w.gain.value=o?1:0,O.connect(W).connect(w).connect(v.destination);let J=v.currentTime;if(O.buffer=q,O.playbackRate.value=b,f.set&&["feint","reach"].includes(f.tech))for(let[ie,V]of[[2.267,1],[2.308,.09],[2.477,.09],[2.563,1]])g>=ie?W.gain.value=V:W.gain.linearRampToValueAtTime(V,J+(ie-g)/b);O.start(J,g),T={now:J,offset:g}}catch{p||(T=null)}}function I(){x=!1,cancelAnimationFrame(m),E()}function N(O,q=0,W=!1){f=O,F(q,W)}function F(O,q=!1){I(),g=Rt(O,0,zi),_(q)}function z(){if(!f||!d||p||x)return;g>=zi&&(g=0),x=!0,b=Rt(1+(450-f.recovery)*32e-5,.968,1.047),o&&C();let O=g,q=performance.now();function W(){if(!x||p)return;let J=O+(performance.now()-q)*.001*b;if(T&&v.state==="running"){let ie=T.offset+(v.currentTime-T.now-Math.min(.06,v.outputLatency||.01))*b;ie>=0&&Math.abs(ie-J)<.6&&(J=ie+(u?.006:.016))}for(let ie of Tc)if(g<ie&&J>=ie-.005&&J<ie+.103){J=ie+.005;break}if(g=Rt(J,g,zi),g>=zi){I(),_(),s();return}_(),m=requestAnimationFrame(W)}m=requestAnimationFrame(W)}function U(O){o=O,w?w.gain.setTargetAtTime(O?1:0,v.currentTime,.005):O&&x&&(E(),C())}function P(){p=!0,I(),v?.close().catch(()=>{}),a||l.getContext("webgl2")?.getExtension("WEBGL_lose_context")?.loseContext(),u=h=d=null}return{ready:M,select:N,play:z,pause:I,seek:F,setSound:U,dispose:P,get playing(){return x},get time(){return g}}}function KS(n){if(n.type!==0||n.parts?.length!==4||!n.verdict||!["hammer","quench","grind"].every(h=>Number.isFinite(n.results?.[h]?.score)))return;let e=n.patronId==="mara"&&n.title==="Last Crossing";if(!e&&!(n.patronId==="iven"&&n.title==="First Light"))return;let t=mi(n),i=t?Kx(e,n.finished):ZS(e,n),{film:r,action:s,observations:o}=i,{win:a}=r,l=t?n.plan.intent:0,c=e?0:1,d=t?[c,l===c?1-c:l,4].map(h=>o[h]):o;return{film:r,result:e?a?"Won the final 2\u20131":"Lost the final 1\u20132":a?"The patrolman survived":"The patrolman fell",action:s,notes:d,maraDemo:e&&ur==="last-crossing",fighter:"fighter"in i?i.fighter:void 0,witness:!e&&!a,measured:t,label:e?"Watch final":"Watch fight",title:e?"Marl Ford \xB7 Tournament final":"Blackthorn Wood \xB7 Ambush",fighters:e?["Mara\u2019s brother","Sir Beran"]:["Iven\u2019s patrolman","Will Fen"]}}function ZS(n,e){let[,t,i,r,s,o]=Array.isArray(e.stats)&&e.stats.length===6&&e.stats.every(b=>Number.isFinite(+b))?e.stats:Dr(0,e.parts).stats,{hammer:a,quench:l,grind:c}=e.results,d=(a.score+l.score+c.score)/3,u=Math.min(1,.82+(Number(r)-50)*.004),h=Math.round(385+(+s-1.3)*42-(t-50)*4-(i-41)*2+(100-d)*.95),g=(n?-8:3)+(d-72)*.38+(i-41)*.22>=0,x=u>.894?"reach":h<364?"feint":"counter",m={men:[{role:0,mace:!1,custom:!0,arm:u,p:[(u-.074)*100,+s,o]},{role:n?0:1,mace:!n,arm:n?.934:.54,p:n?[86,1.24,11]:[65,1.23,29]}],set:n?0:1,recovery:h,win:g,tech:g?x:n?"feint":"break"},p=g?{reach:"He kept his distance and landed the point as the other man stepped in.",counter:"He turned the blow aside and struck before the guard came back up.",feint:"He drew the guard high and cut beneath it."}[x]:n?"My brother took the bait. He raised his shield and left his leg open.":"The rebel knocked his guard aside. He never got it back up.";return{film:m,action:p,observations:["Shape "+a.score,"Quench "+l.score,"Edge "+c.score]}}function jS(n,e){let t=[],i=[],r=new H,s=new H,o=new at,a=e?$x:n/8.15;for(let l of wt.children){if(!l.visible||l.geometry.type==="TubeGeometry")continue;let c=l.geometry,{position:d,normal:u}=c.attributes;if(!d||!u||l.userData.slot===2&&d.count>2e3)continue;l.updateMatrix(),o.getNormalMatrix(l.matrix);let f=l.material.uniforms?.tint?.value?.clone().convertLinearToSRGB(),g=l.userData.slot===2?6:l.userData.slot===0?1:3,x=t.length/12;for(let p=0;p<d.count;p++)r.fromBufferAttribute(d,p).applyMatrix4(l.matrix),s.fromBufferAttribute(u,p).applyNormalMatrix(o),t.push(r.y*a,r.z*a,e?(r.x-Th)*a+.074:(r.x+3.15)*a,s.y,s.z,s.x,0,0,f?.r??.29,f?.g??.21,f?.b??.13,g);let m=c.getIndex();for(let p=0;p<(m?.count??d.count);p++)i.push(x+(m?m.getX(p):p))}return{v:new Float32Array(t),ix:new Uint16Array(i)}}function om(n,e,t,i,r,s="collection"){let o=KS(e);if(!o)return;let a=document.createElement("button");a.id="watchEncounter",a.textContent=o.label+" \xB7 "+o.title.split(" \xB7 ")[0],n.querySelector("#back").before(a);let l=()=>{let{film:c,title:d,fighters:u,result:h,action:f,notes:g,witness:x}=o;i.className=o.maraDemo?"encounter maraDemo":"encounter",i.innerHTML=`<small>${d}</small>
    <div class="sides"><strong>\u25C6 ${u[0]} \xB7 Your sword</strong><span>${u[1]} \u25C6</span></div>
    <canvas role="img" aria-label="${u[0]} in green against ${u[1]} in red"></canvas>
    <div class="playback"><button id="runFilm" disabled>Loading\u2026</button>
    <input aria-label="Fight timeline" type="range" min="0" max="${zi*1e3}" step="1" disabled>
    <button id="filmSound" aria-label="Fight sound"></button><button id="showResult">Report</button></div>
    <section class="boutResult" hidden aria-live="polite"><small>${h}</small>
    <p></p><div class="by"></div><div class="standing"></div></section>`;let m=i.querySelector("#runFilm"),p=i.querySelector("#filmSound"),b=i.querySelector("input"),v=i.querySelector(".boutResult"),y=i.querySelector("small"),w=i.querySelector(".boutResult .by"),T=i.querySelector("#showResult"),S=v.querySelector("p"),A=e.promise||e.verdict;if(o.maraDemo&&o.fighter){S.textContent="\u201C"+o.fighter+"\u201D \u2014 "+u[0];let U=document.createElement("p");U.textContent="\u201C"+e.verdict+"\u201D \u2014 "+e.client,S.after(U)}else S.textContent="\u201C"+f+(x?"":" "+A)+"\u201D \u2014 "+(x?"A surviving scout":e.client);w.textContent=g.join("  \xB7  ");let M=[e.standing>0&&"+"+e.standing+" standing in "+e.regionId,e.referral&&"Referral"];v.querySelector(".standing").textContent=M.filter(Boolean).join(" \xB7 ");let _=r(),E=!1;function C(){p.textContent=_?"Sound on":"Muted",p.setAttribute("aria-pressed",String(_))}function I(){v.hidden=!1,m.textContent="Replay",o.maraDemo&&v.scrollIntoView({block:"nearest"})}C();let N=rv(i.querySelector("canvas"),{base:"encounters/assets/",sets:[c.set],weapon:jS(c.men[0].arm,o.measured),sound:_,onFrame(U,P){b.value=String(Math.round(U*1e3));let O=P?"Pause":U>=zi?"Replay":"Resume";m.textContent!==O&&(m.textContent=O)},onEnd:I});function F(){E||(E=!0,N.dispose(),document.removeEventListener("visibilitychange",z),i.contains(m)&&(i.replaceChildren(),i.className=""),a.isConnected&&!t.open&&a.focus())}function z(){document.hidden&&N.playing&&N.seek(N.time)}document.addEventListener("visibilitychange",z),t.addEventListener("close",F,{once:!0}),t.showModal(),ad(t),N.ready.then(()=>{E||!t.open||!i.contains(m)||(m.disabled=b.disabled=!1,N.select(c,v.hidden?0:zi),v.hidden&&!document.hidden&&N.play(),document.activeElement?.id==="close"&&m.focus({preventScroll:!0}))}).catch(()=>{E||(y.textContent="The fight could not load. Your delivery is safe.",m.hidden=b.hidden=p.hidden=!0,i.querySelector("canvas").hidden=!0,I())}),T.onclick=()=>{N.seek(zi),I()},m.onclick=()=>{N.playing?N.seek(N.time):(v.hidden=!0,o.maraDemo&&(t.scrollTop=0),N.play())},b.oninput=()=>{N.seek(+b.value/1e3),v.hidden=N.time<zi},p.onclick=()=>{_=!_,N.setSound(_),C()}};a.onclick=l,o.maraDemo&&s==="delivery"&&l()}var sv=["a","b","x","y","lb","rb","lt","rt","view","menu",null,"rs","up","down","left","right"],vi=new WeakMap;function ov(n=0,e=0){let t=Math.hypot(n,e);if(t<=.2)return[0,0];let i=(Math.min(1,t)-.2)/(.8*t);return[n*i,e*i]}function JS(){let n=0,e=0;return(t,i,r,s)=>{let o=Math.abs(r),a=Math.abs(s),c=o>a+(Math.abs(n)===1?-.12:n?.12:0)?Math.sign(r):2*Math.sign(s),d=i||(Math.max(o,a)>=(n?.32:.45)?c:0),u=d!==n||t>=e?d:0;return u&&(e=t+(d===n?115:380)),n=d,u}}function av(n){if(!navigator.getGamepads)return;let e=0,t=0,i="",r=JS(),s=[],o=!1,a=document.hasFocus();function l(){o&&n(null),o=!1,i="",t=0,r(0,0,0,0),s=[]}function c(f){if(e=requestAnimationFrame(c),document.hidden||!a)return;let g;try{g=Array.from(navigator.getGamepads()).find(E=>E?.connected&&E.mapping==="standard")}catch{cancelAnimationFrame(e),l();return}if(!g){i&&l();return}let x=g.index+":"+g.id;i!==x&&l();let[m,p]=ov(g.axes[0],g.axes[1]),[b,v]=ov(g.axes[2],g.axes[3]),y=sv.map((E,C)=>{let I=g.buttons[C];return!E||!I?!1:C===6||C===7?I.value>=(s[C]?.3:.55):I.pressed}),w=Math.max(0,Math.min(.1,(f-t)/1e3));if(t=f,!i){!y.some(Boolean)&&!m&&!p&&!b&&!v&&(i=x);return}let T=sv.find((E,C)=>y[C]&&!s[C])??null,S=s[7]&&!y[7];s=y;let A=Number(y[15])-Number(y[14]),M=Number(y[13])-Number(y[12]),_=r(f,A||M*2,m,p);(T||m||p||b||v||_)&&(o=!0),o&&n({press:T,direction:_,lx:m,ly:p,rx:b,ry:v,dt:w,lift:S,lt:y[6]?g.buttons[6].value:0,rt:y[7]?g.buttons[7].value:0,xHeld:y[2]})}e=requestAnimationFrame(c);let d=new AbortController,u={signal:d.signal,capture:!0};function h(){o&&(o=!1,n(null))}window.addEventListener("keydown",h,u),window.addEventListener("pointerdown",h,u),window.addEventListener("wheel",h,u),window.addEventListener("pointermove",h,u),window.addEventListener("blur",()=>{a=!1,l()},{signal:d.signal}),window.addEventListener("focus",()=>{a=!0},{signal:d.signal}),document.addEventListener("visibilitychange",l,u),window.addEventListener("gamepaddisconnected",l,u),window.addEventListener("pagehide",f=>{l(),f.persisted||(cancelAnimationFrame(e),d.abort())},u)}function lv(n,e){let t=document.createElement("dialog");return t.className="padSheet",t.setAttribute("aria-label",n),t.innerHTML="<small></small>"+e,t.querySelector("small").textContent=n,t.onclose=()=>t.remove(),document.body.append(t),t}function fn(n,e){if(!document.body.classList.contains("usingPad")){confirm(n)&&e();return}let t=lv("Confirm action",'<p></p><div class="row"><button autofocus id="declineAction">Cancel</button><button id="confirmAction">Confirm</button></div>');t.querySelector("p").textContent=n,t.querySelector("#declineAction").onclick=()=>t.close(),t.querySelector("#confirmAction").onclick=()=>{t.open&&(t.close(),e())},t.showModal()}function cv(n){if(document.body.classList.contains("usingPad"))return am(null,n);let e=prompt("Save name")?.trim().slice(0,48);e&&n(e)}function am(n,e){let t=n?.maxLength??48,i="ABCDEFGHIJKLMNOPQRSTUVWXYZ"+(n?"":"0123456789"),r=lv(n?"Initials":"Save name",`
    <output></output>
    <div class="padKeys">${Array.from(i,c=>"<button data-letter>"+c+"</button>").join("")}</div>
    <div class="row">
      ${n?"":'<button id="spaceKey">Space</button>'}
      <button id="eraseKey">Erase</button><button id="cancelKey">Cancel</button>
      <button id="doneKey">Done</button>
    </div>`),s=r.querySelector("#doneKey"),o=n?.value??"";function a(c){o=c.slice(0,t),r.querySelector("output").textContent=o+(o.length<t?"\u258F":""),s.disabled=!n&&!o.trim()}for(let c of r.querySelectorAll("[data-letter]"))c.onclick=()=>a(o+c.textContent);let l=r.querySelector("#spaceKey");l&&(l.onclick=()=>a(o+" ")),r.querySelector("#eraseKey").onclick=()=>a(o.slice(0,-1)),r.querySelector("#cancelKey").onclick=()=>r.close(),s.onclick=()=>{!r.open||s.disabled||(r.close(),e(o.trim()))},a(o),r.showModal()}function lm(n){return!n.matches(":disabled")&&n.checkVisibility({visibilityProperty:!0})}function Fn(n,e="button,select,input"){return Array.from(n.querySelectorAll(e)).filter(lm)}function Oa(n){let t=n.getRootNode().activeElement;if(t instanceof HTMLElement&&n.contains(t)&&t.matches("button,select,input")&&lm(t))return t}function Hi(n){n&&(n.focus({preventScroll:!0}),n.matches(".town,.post-office")||n.scrollIntoView({block:"nearest",inline:"nearest"}))}var Ac=new WeakMap;function cm(n){let e=n.querySelector(".categoryBar .lit");return e?.id||e?.textContent||""}function Ch(n,e){e.closest(".categoryBar,.slotbar,.toolKinds")||e.matches(".leafTitle,#shut,#leave")||(Ac.has(n)||Ac.set(n,new Map),Ac.get(n).set(cm(n),QS(e)))}function QS(n){if(/^(sell|smelt|delete|slot|decline|scrap|releaseBrief)/.test(n.id))return"";if(n.id)return"#"+CSS.escape(n.id);for(let e of["family","slot","tier","pattern","good","stock","region","stop"])if(n.dataset[e]!=null)return"[data-"+e+'="'+CSS.escape(n.dataset[e])+'"]';return""}function Ao(n){let e=Oa(n);if(e)return e;let t=Ac.get(n)?.get(cm(n)),i=t?n.querySelector(t):null,r=n instanceof ShadowRoot?"#pauseJourney,#atRest":n.id==="desk"?"#brief0,#next,#resume,#stamp,#forgeStudio,#saveGame,#stockStudio,#raise,#ref0,#loot,#advice button":n.id==="atelier"?"#makeTools,[data-pattern],[data-stock].lit,#newA":n.matches("main")?"#panel .choice,#back,#keepPiece":"#step,[autofocus]",s=Fn(n,r)[0],o=Fn(n,".scrollDesk button:not(.leafTitle),[data-good].lit")[0]??Fn(n,".categoryBar .lit")[0],a=i&&lm(i)?i:s??o??Fn(n)[0];return Hi(a),a}function Ec(n,e,t){let i=e?n.indexOf(e):-1;return n[(i<0?t>0?0:n.length-1:i+t+n.length)%n.length]}function dv(n,e){if(n instanceof HTMLSelectElement){let t=Array.from(n.options).filter(s=>!s.disabled),i=t.indexOf(n.selectedOptions[0]),r=t[(i+e+t.length)%t.length];return r&&(n.selectedIndex=r.index,n.dispatchEvent(new Event("change",{bubbles:!0}))),!0}return n instanceof HTMLInputElement&&n.type==="range"?(n.stepUp(e*(n.closest("#specSheet")?1:5)),n.dispatchEvent(new Event("input",{bubbles:!0})),!0):!1}function uv(n){let e=n.getBoundingClientRect(),t=e.top;for(let i=n.parentElement;i&&i!==document.body;i=i.parentElement)t+=i.scrollTop;if(n.closest("#purchase")){let i=document.getElementById("catalog");t+=i.scrollHeight-i.clientHeight}return{el:n,x:e.left+e.width/2,y:t+e.height/2,w:e.width,h:e.height,group:n.closest(".leaf,#panel,section")}}var hv=0,fv;function eT(n,e,t){let i=uv(e),r=Math.abs(t)===1,s=Math.sign(t);(r||e!==fv)&&(hv=i.x);let o=Fn(n),a,l=1/0;for(let c of o){if(c===e)continue;let d=uv(c),u=(d.x-i.x)*s,h=(d.y-i.y)*s,f=Math.abs(h)<(i.h+d.h)/2-1,g;if(r){if(u<(i.w+d.w)/2-1||!f&&(!i.group||!d.group||i.group===d.group))continue;g=u+Math.abs(h)*2+(f?0:1e3)}else{if(f||h<=0)continue;if(i.group&&d.group&&i.group!==d.group){let x=i.group.getBoundingClientRect(),m=d.group.getBoundingClientRect();if(x.left>=m.right||m.left>=x.right)continue}g=h*3+Math.abs(d.x-hv)}g<l&&(l=g,a=c)}return a&&(fv=r?void 0:a),a}function pv(n,e,t){if(t&&!Oa(n)){Ao(n);return}let i=Ao(n);if(!i)return;if(t){if(i.matches("[id^=visit],#next")?Ac.get(n)?.delete(cm(n)):Ch(n,i),i instanceof HTMLInputElement&&i.id==="letters")am(i,o=>{i.value=o,i.dispatchEvent(new Event("input",{bubbles:!0}))});else if(i.matches("[id^=sell]:not(#sellTools),#releaseBrief,[id^=decline]:not(#declineAction),[id^=smelt]")){let o=i.id.startsWith("decline")?"Decline this order and lose one trust?":i.id.startsWith("smelt")?"Smelt this piece? It will be consumed.":i.id==="releaseBrief"?"Release this brief?":"Sell this piece? It will leave your stock.";fn(o,()=>i.click())}else dv(i,1)||(i.click(),i.hasAttribute("data-stock")&&Hi(Fn(n,"#commission,#sellA")[0]));return}let r=Math.sign(e);if(Math.abs(e)===1&&dv(i,r))return;let s=n instanceof ShadowRoot?Ec(Fn(n),i,r):eT(n,i,e);s&&(Hi(s),Ch(n,s))}function dm(n,e){let t=n.querySelector(".scrollDesk,#catalog,#journalPage,.startPage,.account")??n;t.scrollHeight>t.clientHeight&&/auto|scroll/.test(getComputedStyle(t).overflowY)?t.scrollTop+=e:window.scrollBy(0,e)}var Vt=n=>document.getElementById(n);function kh(){let n=Array.from(document.querySelectorAll("dialog[open]")).at(-1);if(n?.classList.contains("county")){let t=n.querySelector("div").shadowRoot;return t.querySelector("dialog[open]")??t}if(n)return n;let e=document.getElementById("titleScreen");return e||(Vt("shop").hidden?Vt("atelier").hidden?document.querySelector("main"):Vt("atelier"):Vt("shop").classList.contains("reading")?Vt("desk"):Vt("world"))}function um(n,e,t=!1){if(n instanceof ShadowRoot){Hi(Fn(n,e>0?"#atRest,#pauseJourney":"#openGifts")[0]);return}let i=n.querySelector("#startMenu"),r="",s="";if(n.id==="desk"||n.id==="atelier"||i){if(t&&i)return;r=t?n.id==="desk"?".leafTitle":"[data-slot],[data-good],[data-stock]":".categoryBar button";let l=Fn(n,r);if(l.length<2)return;let c=l.findIndex(u=>u.matches(".lit,[aria-pressed=true]")),d=t?l[c+e]:Ec(l,l[c],e);if(!d)return;if(d.click(),i)Hi(d);else if(t&&n.id==="atelier"){let u=Fn(n,"[data-pattern].lit,[data-stock].lit,#makeTools")[0];Hi(u??Fn(n,"[data-pattern],[data-good].lit")[0])}else Ao(n);return}if(t)return;if(n.id==="journal")r="#townIndex,#logIndex",s="[aria-pressed=true]";else if(n.matches(".couriers"))r="[data-region]",s="[aria-pressed=true]";else return;let o=Fn(n,r),a=Ec(o,o.find(l=>l.matches(s)),e);a?.click(),n.id==="journal"&&Hi(a)}function mv(n,e,t){Math.abs(e)===2&&n instanceof HTMLDialogElement&&n.querySelector("#startSettings[hidden]")?dm(n,e*38):pv(n,e,t)}function tT(){let n={arrowleft:-1,arrowright:1,arrowup:-2,arrowdown:2,a:-1,d:1,w:-2,s:2},e=()=>document.body.classList.remove("usingKeys");window.addEventListener("pointerdown",e,!0),window.addEventListener("pointermove",e,!0),window.addEventListener("wheel",e,!0),document.addEventListener("keydown",i=>{if(i.defaultPrevented||i.ctrlKey||i.altKey||i.metaKey||i.isComposing)return;let r=kh();if(r instanceof HTMLElement&&r.inert)return;let s=i.composedPath()[0];if(r instanceof ShadowRoot||r.id==="working"||vi.has(r))return;let o=i.key.toLowerCase(),a=r.querySelector("#startMenu");if(o==="p"&&(a||!(r instanceof HTMLDialogElement))&&!(s instanceof HTMLElement&&s.matches("textarea,input,[contenteditable]"))){if(i.preventDefault(),i.repeat)return;document.body.classList.add("usingKeys"),r instanceof HTMLDialogElement?r.close():Vt("help").click();return}if(r.id==="world"){["e","j"].includes(i.key.toLowerCase())&&document.body.classList.add("usingKeys");return}if(i.key==="Escape"&&r.matches("main")){i.preventDefault(),Vt("bench").click();return}if(s instanceof HTMLElement&&(s.isContentEditable||s.matches("input,textarea,select,#scene"))&&!(a&&(o==="q"||o==="e")))return;let l=n[o],c=o==="q"||o==="e",d=o==="z"||o==="c";if(o==="tab"||o==="enter"||o===" "){document.body.classList.add("usingKeys");let u=Oa(r);u?Ch(r,u):o!=="tab"&&s===document.body&&(i.preventDefault(),Ao(r));return}!l&&!c&&!d||(document.body.classList.add("usingKeys"),i.preventDefault(),l?mv(r,l,!1):i.repeat||um(r,o==="q"||o==="z"?-1:1,d))},{capture:!0});let t=new MutationObserver(()=>{if(!document.body.classList.contains("usingKeys")||document.activeElement!==document.body&&!Vt("world").contains(document.activeElement))return;let i=kh();i instanceof HTMLElement&&i.matches("#desk,#atelier,main")&&Ao(i)});window.addEventListener("resize",()=>{if(!document.body.matches(".usingKeys,.usingPad"))return;let i=kh();i instanceof HTMLElement&&i.matches("#desk,#atelier")&&Hi(Oa(i))});for(let i of[Vt("desk"),Vt("atelier"),Vt("panel")])t.observe(i,{childList:!0,subtree:!0})}function gv(n,e,t){let i=Vt("bench").parentElement,r=Array.from(i.querySelectorAll("button")),s;function o(d){if(s!==d){s?.blur(),s=d,i.classList.toggle("choosing",!!d);for(let u of r)u.classList.toggle("active",u===(d??r[0]));d?.focus({preventScroll:!0})}}let a,l=!1,c=!1;tT(),av(d=>{let u=n(),h=d?kh():void 0,f=h!==a;if(f&&a&&(c=!1,vi.get(a)?.(null),a===Vt("world")&&(o(),u.pad(null)),l=!!(d?.lt||d?.rt)&&d.press!=="rt"&&d.press!=="lt"),a=h,!d||!h){document.body.classList.remove("usingPad");return}f&&(document.body.classList.remove("usingKeys"),document.body.classList.add("usingPad"),h instanceof HTMLDialogElement&&(h.querySelector("#step")?Hi(Vt("step")):h.querySelector("#startMenu")&&Oa(h)?.id==="close"&&Hi(Fn(h,"#fullscreen,#graphics")[0]))),l&&(!d.lt&&!d.rt?l=!1:d={...d,lt:0,rt:0,lift:!1,press:d.press==="rt"||d.press==="lt"?null:d.press});let{press:g,ly:x,dt:m}=d,p=h instanceof HTMLElement?h.id:"";if(p==="working"||h instanceof HTMLElement&&h.inert)return;p==="heat"&&e(d,"heat");let b=vi.get(h);if(b&&(b(d),!(h instanceof ShadowRoot)))return;if(h instanceof HTMLDialogElement){if(g==="b"&&p==="commissionBoard"&&Fn(h,"#allOrders").length)return Vt("allOrders").click();if(g==="b"&&h.matches("#specSheet[data-preset-chosen]"))return Vt("applySpecs").click();if(g==="b"||g==="menu"&&h.querySelector("#startMenu"))return h.close();if(g==="x"&&h.querySelector("#eraseKey"))return Vt("eraseKey").click();if(g==="y"&&h.querySelector("#doneKey"))return Vt("doneKey").click()}else if(h instanceof ShadowRoot){if(g==="b")return h.getElementById("leaveMap").click();if(g==="x")return h.getElementById("openGifts").click();if(g==="y")return h.getElementById("journalOpen").click()}else{if(g==="menu")return Vt("help").click();if((p==="world"||p==="desk")&&!h.classList.contains("testing")&&g==="view")return u.map();if(p==="world"){if(h.classList.contains("testing"))return o(),u.pad(d,t());if(g==="lb"||g==="rb")o(Ec(r,s??r[0],g==="lb"?-1:1));else if(s&&(g==="a"||g==="b")){let w=s;o(),g==="a"&&w.click();return}else s&&(g||d.lx||x||d.rx||d.ry)&&o();return g==="down"?Vt("library").click():u.pad(d,t())}if(g==="b"&&p!=="titleScreen")return Vt(p==="desk"?"shut":p==="atelier"?"leave":"bench").click();if(p==="desk"){if(g==="y")return h.querySelector(".deskNav button").click();if(g==="x")return u.inventory()}}let v=p==="atelier"&&h.querySelector("[data-stock].lit");if(v||h instanceof HTMLElement&&h.matches("main")){if(e(d,v?"stock":"viewer"),d.xHeld){c=!!(d.lx||x);return}}else d.ry&&h instanceof HTMLElement&&dm(h,d.ry*m*620);if(g==="lb"||g==="rb")return um(h,g==="lb"?-1:1);if(!(h instanceof ShadowRoot)&&(g==="lt"||g==="rt"))return um(h,g==="lt"?-1:1,!0);!d.lx&&!x&&(c=!1);let y=c?0:d.direction;y||g==="a"?mv(h,y,g==="a"):Ao(h)})}var Xr="river-gate";function Eo(n,e){let t=n.items.findIndex(i=>i.id&&i.id===e);return t<0?null:yo(n,t)}function xv(n,e,t){let i=Eo(n,e);return i&&t.push(i),i}function ws(n,e){return e===Xr?n.shop.shift.rep:n.regions?.[e]??0}function Ro(n,e,t){let i=Math.max(0,ws(n,e)+t);return e===Xr?n.shop.shift.rep=i:(n.regions??={})[e]=i,i}var za=n=>(n.day-1)*1440+n.shift.minute;function vv(n,e,t,i,r,s){if(!Number.isSafeInteger(r)||r<0||r>n.silver||!Number.isFinite(s)||s<=za(n.shop)||!t||!i)return null;let o=Eo(n.shop,e);if(!o)return null;n.silver-=r;let a={id:"gift-"+e,patronId:t,regionId:i,item:o,fee:r,arrival:s,status:"sent"};return n.shipments??=[],n.shipments.push(a),a}function Ih(n){for(let e of n.shipments??[])e.status==="sent"&&e.arrival<=za(n.shop)&&(e.status="arrived")}function yv(n,e,t,i){let r=n.shipments?.find(s=>s.id===e);return r?.status!=="arrived"?!1:(r.reply=t,r.status="answered",Ro(n,r.regionId,i),!0)}function rr(n){return[n.pending,...n.held??[]].filter(e=>e?.length)}function bv(n,e,t){let i=rr(n),r=i.find(o=>t!=null?o[0].id===t:o[0].commission?.orderId===e);n.pending=r??[];let s=i.filter(o=>o!==r);s.length?n.held=s:delete n.held}function Ha(n,e){if(e){for(let t of[...n.items,...rr(n).flat()])t.commission?.orderId===e&&delete t.commission;n.forgeOrder===e&&(n.forgeOrder=null)}}var _v=`<svg class="labour dawn" viewBox="0 0 280 100" aria-hidden="true">
<defs><linearGradient id="sunrise" x2="0" y2="1"><stop stop-color="#6483a1"/><stop offset=".67" stop-color="#ffc278"/><stop offset="1" stop-color="#ff9347"/></linearGradient><radialGradient id="halo"><stop stop-color="#fffaca"/><stop offset="1" stop-color="#ffcd5e" stop-opacity="0"/></radialGradient></defs>
<rect width="280" height="100" fill="#101d38"/><g fill="#ffefc6">${Array.from({length:33},(n,e)=>`<circle cx="${e*71%279}" cy="${e*e*7%65}" r="${e%3*.4+.4}"/>`).join("")}</g>
<rect class="daylight" width="280" height="100" fill="url(#sunrise)"/>
<path class="moon" fill="#fff5cb" d="M74 12a17 17 0 1 0 14 26A19 19 0 0 1 74 12"/>
<g class="sun"><circle cx="189" cy="33" r="55" fill="url(#halo)"/><circle cx="189" cy="33" r="16" fill="#fffbd8"/></g>
<path fill="#494044" d="M0 56L32 44L66 60L122 40L160 67L202 56L220 65L258 42L280 53V100H0Z"/>
<path fill="#1e1c20" d="M0 64L41 73V59H35L60 42L82 59H77V77L110 82L157 76L181 81L224 67V52L219 55L231 28L243 55L237 52V68L280 50V100H0Z"/>
<path fill="#edb565" d="M53 62h5v7h-5zM63 62h5v7h-5z"/></svg>`;function wv(n){for(let e of n.orders)e.patronId??=["osric","edwin","matthias","agnes"][e.id],e.regionId??=Xr,e.orderId??="village-"+(n.orderSerial=(n.orderSerial??0)+1)}var Rc=4,nT=15,si=[{name:"Nails",count:10,ore:1,energy:8,mastery:10,seconds:3,price:3,xp:18},{name:"Horseshoes",count:4,ore:2,energy:11,mastery:25,seconds:4,price:7,xp:22},{name:"Charcoal",count:3,ore:2,energy:10,seconds:2.5,price:0,xp:10},{name:"Gather hardwood",count:2,ore:0,energy:18,seconds:6,price:0,xp:6}],Cc=[35,51,96,210],jt=[["Osric","Village carpenter","The millwright finally laid the sill. Can you keep my lads in nails until the roof goes on?",100,3,2],["Edwin","Stablemaster","Six horses still stand barefoot. The south road is all flint.",24,2,3],["Matthias","Travelling merchant","Three marked daggers for the river fair. My buyers know good work.",3,2,4],["Agnes","Household steward","His lordship wants a ceremonial sword with a Swept guard for the oath taking.",1,4,8]];function rn(n){n.assistant=!1,un(n);let e=n.shift??={minute:420,rep:0,relations:[0,0,0,0],goods:[0,0],queue:[],orders:[],message:"",tools:!1,debt:0};if(e.queueUnit!=="minutes"){for(let t of e.queue)t.left*=nT;e.queueUnit="minutes"}return!e.visitsStarted&&Qe(n)>=30&&(e.visitsStarted=!0,Gi(n).length||e.orders.push({id:0})),wv(e),e}var hm=[0,2,5,10];function Ph(n,e){return Qe(n)>=30&&n.shift.rep>=hm[e]&&(e!==3||n.shift.relations[2]>0)}var Gi=n=>n.shift.orders.filter(e=>e.due||Ph(n,e.id));function Lh(n,e){let t=rn(n),i=e.id;return!Ph(n,i)||!t.orders.includes(e)||e.due?!1:(e.due=n.day+jt[i][4],e.pay=Cc[i]+Math.max(0,t.relations[i])*2,!0)}function kc(n){if(Qe(n)<30)return"First visitors at Smithing 30";let e=hm.findIndex((t,i)=>i>0&&!Ph(n,i));return e<0?"All visitor ranks unlocked":jt[e][1]+" \xB7 "+hm[e]+" renown"+(e===3&&n.shift.relations[2]<=0?" and merchant trust":"")}var fm=[{name:"Black coffee",gain:8,price:1},{name:"Bread & cheese",gain:15,price:2}];function Mv(n,e){let t=n.shop,i=rn(t),r=fm[e];if(!r||t.stamina>=120||n.silver<r.price||i.meals?.[e]===t.day)return"";let s=Math.min(r.gain,120-t.stamina);return n.silver-=r.price,t.stamina+=s,(i.meals??=[])[e]=t.day,r.name+" \xB7 +"+s+" stamina"}function Dh(n){let e=Qe(n),i=[[5,"Choose your mark"],[10,"First dagger"],[12,"First sword"],[30,"Visiting customers and axes"],[40,"Fine steel"],[50,"First mace"],[70,"First polearm"],[72,"Tier V swords"],[75,"More discoveries"],[122,"Masterwork Tier V swords"],[125,"Lower refining costs"]].find(([r])=>e<r);return e>=25+n.end*25?"Raise Endurance in Perks to keep learning":i?i[1]+" at Smithing "+i[0]:"Next goal \xB7 Earn "+(n.shift.rep+1)+" renown"}function $r(n){let e=Math.floor(rn(n).minute),t=Math.floor(e/60);return[t,e%60].map(i=>String(i).padStart(2,"0")).join(":")+" \xB7 "+(t<6?"Night":t<12?"Morning":t<17?"Afternoon":t<21?"Evening":"Night")}function Sv(n){let e=n.shop,t=rn(e),i=t.minute<420?420-t.minute:1860-t.minute;Tv(n,i),t.minute=420,e.energy=100,e.stamina=120}function Ic(n,e,t=!1){return Math.round(e*10*(n.shift?.tools?.9:1)*(1-Math.min(.2,(t?n.helperXP/10:Qe(n))*.002)))/10}function Tv(n,e){if(!Number.isFinite(e)||e<=0)return;let t=e,i=n.shop,r=rn(i);for(r.minute+=e;r.minute>=1440;){if(r.minute-=1440,i.day++,i.energy=100,i.helper){r.debt+=Rc;let a=Math.min(r.debt,n.silver);n.silver-=a,r.debt-=a,r.message="Mira received "+a+" silver. Balance due "+r.debt}let s=new Set;r.orders=r.orders.filter(a=>a.due&&a.due<=i.day?(Ha(i,a.orderId),s.add(a.id),r.rep=Math.max(0,r.rep-1),r.relations[a.id]--,r.message=jt[a.id][0]+" left disappointed. \u22121 renown",!1):!0);let o=[3,2,1,0].find(a=>!s.has(a)&&!r.orders.some(l=>l.id===a)&&Ph(i,a));Qe(i)>=30&&o!=null&&Gi(i).length<3&&r.orders.push({id:o})}for(wv(r),Ih(n);t>0&&r.queue.length;){let s=r.queue[0],o=Math.min(s.left,t);if(t-=o,s.left-=o,s.left>0)break;if(s.outputs){for(let[c,d]of s.outputs)i.stock[c]+=d;un(i),i.helperXP+=s.xp,r.message="Mira finished "+s.name,r.queue.shift();continue}let a=si[s.id];s.id===3?i.stock[0]+=s.output:s.id===2?i.stock[1]+=s.output:r.goods[s.id]+=s.output;let l=mo(Math.floor(i.helperXP/10),[0,5,0,0][s.id]).q;go(i,[9,10,1,0][s.id],s.output,l),i.helperXP+=a.xp,r.queue.shift(),r.message="Mira finished "+$n[l]+" \xB7 "+s.output+" "+a.name+" \xB7 +"+a.xp+" XP"}}function pm(n,e,t){let i=rn(n),r=si[e],s=e===2?0:2;if(!r||!n.helper||i.debt||!Number.isInteger(t)||t<1||t>10||n.energy<t*r.energy||n.stock[s]<t*r.ore)return!1;n.energy-=t*r.energy,n.stock[s]-=t*r.ore;for(let o=0;o<t;o++)i.queue.push({id:e,left:[45,60,30,30][e],day:n.day,output:e===2&&n.helperXP>=100?4:r.count});return un(n),!0}function Ga(n,e){let t=n.shift.orders.find(i=>i.id===e&&i.due);return n.items.filter(i=>i.id&&(!i.commission||i.commission.orderId===t?.orderId)&&i.quality&&i.quality!=="Rough"&&(e===2?i.type===3:i.type===0&&i.parts?.[1]===2)).sort((i,r)=>+!!r.commission-+!!i.commission||i.value-r.value)}function Nh(n,e){let t=n.shop,i=rn(t),r=e.id,[s,,,o,,a]=jt[r];if(!i.orders.includes(e)||!(e.due>t.day))return"";let l=[];if(r<2){if(i.goods[r]<o)return"";i.goods[r]-=o}else{let c=Ga(t,r).slice(0,o);if(c.length<o)return"";for(let d of c)xv(t,d.id,l)}return Ha(t,e.orderId),n.silver+=e.pay,i.deliveries??=[],i.deliveries.push({...e,items:l,day:t.day}),Ro(n,e.regionId,a),i.relations[r]++,i.orders.splice(i.orders.indexOf(e),1),s+" paid "+e.pay+" silver \xB7 +"+a+" renown"}var ri=null;function Bh(n,e,t,i,r,s=!1){if(ri)return;let o=e==="Until morning";ri=n;let a=document.createElement("dialog");a.id="working",a.oncancel=u=>u.preventDefault(),a.innerHTML='<small>RIVER GATE \xB7 AT WORK</small><h2></h2><progress max="1"></progress><p></p>',o&&(a.querySelector("small").textContent="RIVER GATE \xB7 REST"),a.querySelector("h2").textContent=e,a.querySelector("h2").insertAdjacentHTML("afterend",(o?_v:lx(e))+'<div id="temper"></div>'),document.body.append(a),a.showModal();let l=performance.now();a.querySelector("p").textContent=t.toFixed(1)+" seconds remaining",a.querySelector("progress").value=0;let c=-1,d=setInterval(()=>{let u=(performance.now()-l)/1e3;if(!o&&Math.floor(u*1.6)!==c&&(c=Math.floor(u*1.6),i(/Refining|Salvage/i.test(e)?85+Math.random()*45:c%2?460:290)),a.querySelector("progress").value=u/t,a.querySelector("p").textContent=Math.max(0,t-u).toFixed(1)+" seconds remaining",u<t)return;if(clearInterval(d),a.close(),a.remove(),s){r(()=>{ri=null});return}ri=null;let h=[...n.stock],f=n.xp,g=n.serial;if(r(),o){i(530);return}let x=n.stock.map((p,b)=>p===h[b]?"":(p>h[b]?"+":"")+(p-h[b])+" "+$t[b]).filter(Boolean),m=document.createElement("div");m.className="receipt",m.textContent=[n.serial!==g?n.items[0].name:e,...x,"+"+(n.xp-f)+" XP"].join(" \xB7 "),document.body.append(m),setTimeout(()=>m.remove(),3200),i(730)},80)}function Av(n,e){return n<420?420-n+e:n>=1320?1860-n+e:e+(n+e>1320?540:0)}function sr(n,e){let t=rn(n.shop).minute;Tv(n,Av(t,e))}function or(n,e,t=!1){let i=n.shift.minute+(t?e:Av(n.shift.minute,Math.ceil(e))),r=[Math.floor(i/60)%24,Math.floor(i%60)].map(s=>String(s).padStart(2,"0")).join(":");return e+" min \u2192 "+(i>=1440?"D"+(n.day+Math.floor(i/1440))+" ":"")+r}function Ev(n){let e=xc(n).slice(1).map(([[t,i],[r,s],o],a)=>({name:"Refine "+$t[r],inputs:[[t,i],[1,1]],outputs:a===6?[[r,s],[3,1]]:[[r,s]],energy:10,minutes:30,min:o,xp:12+a*2,item:null}));for(let t of n.items)t.id||e.push({name:"Smelt "+t.name,inputs:[[1,1]],outputs:[[Math.max(4,t.tier+2),2]],energy:16,minutes:45,min:0,xp:14+t.tier*4,item:t});return e}function Rv(n,e){let t=rn(n);if(!n.helper||t.debt||!e||n.helperXP<e.min*10||n.energy<e.energy||e.inputs.some(([i,r])=>n.stock[i]<r)||e.item&&!n.items.includes(e.item))return!1;e.item&&n.items.splice(n.items.indexOf(e.item),1);for(let[i,r]of e.inputs)n.stock[i]-=r;return n.energy-=e.energy,un(n),t.queue.push({...e,day:n.day,left:e.minutes}),!0}function Cv(n,e){let t=rn(n);if(!Number.isInteger(e)||e<1||e>=t.queue.length)return!1;let[i]=t.queue.splice(e,1),r=si[i.id];for(let[s,o]of i.inputs??[[i.id===2?0:2,r.ore]])n.stock[s]+=o;return i.item&&n.items.push(i.item),i.day===n.day&&(n.energy=Math.min(100,n.energy+(i.energy??r.energy))),un(n),!0}var Ms=["hammer","quench","grind"];function gm(n){let e=(n-1)*15;return{hammer:95+e,quench:85+e,grind:90+e}}var Uh=[[0,.55],[10,.65],[25,.78],[40,.9],[50,1]];function mm(n){if(n<=0)return Uh[0][1];for(let e=1;e<Uh.length;e++){let[t,i]=Uh[e];if(n===t)return i;if(n<t){let[r,s]=Uh[e-1];return s+(i-s)*(n-r)/(t-r)}}return 1}function iT(n,e){return n===3?{version:1,fraction:mm(e)}:{version:2,fraction:e<88?mm(0)*(.5+e/176):mm(e-88)}}function Va(n){return n?.version===2?Math.min(1,n.fraction/.55):1}function kv(n,e,t,i,r,s,o,a){if(!fx(n,e,t,i,r))return!1;let{d:l,tier:c,mat:d}=Dr(e,t),u=gm(c),h=Qe(n),f={difficulty:l,ceiling:pc(h,l),timing:iT(e,h-l)},g=o&&{patronId:o.patronId,orderId:o.orderId,regionId:o.regionId};return n.pending=Array.from({length:r},()=>({id:++n.serial,type:e,parts:[...t],material:d,..._c(e)&&{plan:Wr(e,t,a??Vr(e,o?.request?.intent??(e===4?2:0)))},stamp:{...i},commission:g,stage:"hammer",results:{},challenges:{hammer:{...f,minutes:u.hammer,stamina:16},quench:{...f,minutes:u.quench,stamina:12},grind:{...f,minutes:u.grind,stamina:12}}})),n.stock[1]-=r,n.stock[d]-=2*r,un(n),s(),!0}function Fh(n){return n.pending.reduce((e,t)=>e+Ms.slice(Ms.indexOf(t.stage)).reduce((i,r)=>i+t.challenges[r].stamina,0),0)}function Oh(n,e,t){return!n.pending.length||n.pending[0].id!==e?!1:(n.pending=[],t(),!0)}function rT(n){let e=Ms.map(r=>n.results[r]),t=Math.min(e.every(r=>r.score>=90)?3:2,n.challenges.hammer.ceiling,...e.map(r=>r.gradeCap??3)),i=Math.min(...e.map(r=>r.valueFactor??1));return{...px(n.type,n.parts,n.stamp,t,i),id:n.id,material:n.material,...n.plan&&{plan:n.plan,finished:bh(n.type,n.parts,n.material,n.plan,n.results)},commission:n.commission,results:n.results}}function Pc(n,e,t,i,r,s){let o=n.shop,a=o.pending;if(!a.length||a[0].id!==e||a.some(u=>u.stage!==t||u.results[t]))return!1;let l=a.reduce((u,h)=>u+h.challenges[t].stamina,0);if(o.stamina<l)return!1;let c=a.map(u=>i(u,u.challenges[t],r));for(let u of c){let h=u.gradeCap??3,f=u.valueFactor??1;if(!Array.isArray(u.reasons)||!u.reasons.every(g=>typeof g=="string")||!Number.isFinite(u.score)||u.score<0||u.score>100||!Number.isInteger(h)||h<0||h>3||!Number.isFinite(f)||f<0||f>1||!["continue","scrap"].includes(u.disposition))throw Error("Invalid stage result")}let d=Ms[Ms.indexOf(t)+1];return o.pending=[],a.forEach((u,h)=>{let f=u.results[t]=c[h],{tier:g,d:x}=Dr(u.type,u.parts);ms(o,u.challenges[t].stamina,d?0:28+g*7,!0,x+50),f.disposition!=="scrap"&&(d?(u.stage=d,o.pending.push(u)):o.items.unshift(rT(u)))}),sr(n,a.reduce((u,h)=>u+h.challenges[t].minutes,0)),s(),!0}var On=["Base","Center","Tip"],Ss=5,Hh=12;function ym(n){return n.timing?3200:3600-200*Math.max(0,n.ceiling-1)}var Iv=5;function bm({timing:n}){return Iv*(n?.fraction??1)}var Lc=(n,e)=>Math.min(100,n*100/e),_m=n=>n===1?-1:1,zh=(n,e,t)=>n+_m(e)*t*.24,xm=5,Wa=(n,e=xm)=>Math.abs(n-50)<=e+1e-9;function wm(n,e,t){let i=ym(t),r=bm(t),s=Lc(n.lift,i),o=n.angle,a=0,l=0,c=100,d=0;if(!Number.isFinite(n.lift)||n.lift<0||!Number.isInteger(o/Ss)||o<0||o>100)throw Error("Invalid contact");function u(v){if(!Number.isFinite(v)||v<a||v>n.lift)throw Error("Invalid contact time");let y=zh(o,e,Lc(a,i))-50,w=zh(o,e,Lc(v,i))-50;(v>a||n.lift===0)&&(c=Math.min(c,y,w),d=Math.max(d,y,w),l+=(v-a)*(y*y+y*w+w*w)/3),a=v}for(let v of n.turns){if(v.at>=i)throw Error("Turn after sweep");if(u(v.at),o+=v.delta,Math.abs(v.delta)!==Ss||o<0||o>100)throw Error("Invalid turn")}a<i&&n.lift>i&&u(i),u(n.lift);let h=[];c<-xm-1e-9&&h.push("angle-low"),d>xm+1e-9&&h.push("angle-high"),Wa(s,r)||h.push(s<50?"early":"late");let f=Math.sqrt(l/(n.lift||1)),g=Math.max(0,1-Math.max(0,f-4)/30),x=Math.abs(s-50)/Va(t.timing),m=Math.max(0,1-Math.max(0,x-Iv)/40),p=(55*g+45*m)*Math.min(1,s/20),b=On[e].toLowerCase();return{score:h.length?Math.min(99,Math.round(p)):100,reasons:(h.length?h:["steady"]).map(v=>b+"-"+v)}}function vm(n,e){let t=n.map((c,d)=>wm(c,d,e)),i=t.map(c=>c.score),r=Math.max(...i)-Math.min(...i),s=t.flatMap(c=>c.reasons);r>=20&&s.push("uneven");let o=i.reduce((c,d)=>c+d)/On.length,a=o===100?100:Math.round(.89*(o-r*.15)),l=t.map(({score:c,reasons:d})=>c===100?0:(d.some(h=>h.endsWith("-early"))||!d.some(h=>h.endsWith("-late"))&&d.some(h=>h.endsWith("-low"))?1:-1)*(100-c)/100);return{score:a,reasons:s,stockLeft:l,weakest:i.indexOf(Math.min(...i))}}var Mm=(n,e,t)=>{if(t.passes.length!==On.length)throw Error("Expected three passes");let i=vm(t.passes,e),{score:r,reasons:s,stockLeft:o}=i;if(t.rework){if(i.score>=90)throw Error("Edge already excellent");let a=[...t.passes];a[i.weakest]=t.rework;let l=vm(a,e);o=l.stockLeft,r=Math.min(l.score,i.score+Hh);let c=On[i.weakest].toLowerCase();s=[...l.reasons,"reworked-"+c,...i.reasons.filter(d=>d.startsWith(c+"-")).map(d=>"first-"+d)],r<l.score&&s.push("limited")}return{score:r,reasons:s,stockLeft:o,disposition:"continue",gradeCap:r>=90?3:r>=75?2:r>=50?1:0,valueFactor:.5+r/200}};function Sm(n,e){let t=n.pending,i=vm(e,t[0].challenges.grind),r=t.reduce((a,l)=>a+l.challenges.grind.stamina,0),s=t.reduce((a,l)=>a+l.challenges.grind.minutes,0),o=Math.ceil(r/2);return{section:i.weakest,stamina:o,minutes:Math.ceil(s/2),eligible:i.score<90&&n.stamina>=r+o}}function Pv(n,e,t,i){let r=n.shop;if(r.pending[0]?.id!==e||r.pending[0].stage!=="grind")return!1;let s=t.rework&&Sm(r,t.passes);return s&&!s.eligible?!1:Pc(n,e,"grind",Mm,t,()=>{s&&(ms(r,s.stamina,0,!0),sr(n,s.minutes)),i()})}var Dc=n=>n*.4;function Lv(n){n.width=1200,n.height=420;let e=n.getContext("2d");e.scale(2,2);let t=matchMedia("(prefers-reduced-motion: reduce)").matches,{sin:i,cos:r,PI:s}=Math,o=282,a=103,l=91,c=43,d=.83,u=-.135,h=.56,f=.2,g=.97,x=a+g*l,m=o-c*d,p=x-c*u,b=17;function v(){return b=Math.imul(b,1664525)+1013904223>>>0,b/4294967296}let y=document.createElement("canvas");y.width=y.height=512;let w=y.getContext("2d"),T=w.createImageData(512,512);for(let W=0;W<T.data.length;W+=4)T.data.fill(v()<.5?255:0,W,W+3),T.data[W+3]=v()*66;w.putImageData(T,0,0);let S=e.createPattern(y,"repeat");function A(W,J,ie,V,...G){let te=e.createLinearGradient(W,J,ie,V);return G.forEach((se,_e)=>te.addColorStop(_e/(G.length-1),se)),te}function M(W,...J){e.beginPath();for(let ie=0;ie<J.length;ie+=2)e.lineTo(J[ie],J[ie+1]);e.closePath(),e.fillStyle=W,e.fill()}function _(W,J){e.beginPath(),e.arc(0,0,W,0,2*s),e.fillStyle=J,e.fill()}function E(W,J,ie){let V=e.createRadialGradient(0,0,0,0,0,W);V.addColorStop(0,J),V.addColorStop(.4,ie),V.addColorStop(1,"transparent"),_(W,V)}let C=-Math.atan2(f-u*h/d,g),I=W=>[o+l*h*i(W),x+l*(f*i(W)-g*r(W))],N=Array.from({length:360},()=>[v()*s*2,v(),v()*13+1,v()]);function F(W){let J=d*c,ie=u*c,V=A(o,a-6,o-u*135,a+105,"#fff2c7","#bcaa8d","#a5967d","#706a60","#625849","#3e3a35","#292623");e.beginPath();for(let G=0;G<=40;G++){let[te,se]=I(C+s*G/40);e.lineTo(te+J,se+ie)}for(let G=40;G>=0;G--){let[te,se]=I(C+s*G/40);e.lineTo(te-J,se-ie)}e.closePath(),e.fillStyle=V,e.fill(),e.save(),e.clip(),e.save(),e.transform(.5,u/d*.5,0,.5,o,a),e.fillStyle=S,e.fillRect(-250,-100,500,550),e.restore();for(let G of[-.95,-.87,-.74,-.15,.68,.91,.98]){e.beginPath();for(let te=0;te<=32;te++){let[se,_e]=I(C+s*te/32);e.lineTo(se+G*J,_e+G*ie)}e.strokeStyle=G===-.95||G===.98?"#ffefd282":"#2a1d122c",e.lineWidth=1,e.stroke()}for(let[G,te,se,_e]of N){let Le=(G+W)%(2*s)+C;if(Le>s)continue;let[we,Re]=I(Le),[Ae,Y]=I(Le+se/l);e.strokeStyle=_e<.5?"#241f1a40":"#ffebc53b",e.lineWidth=.3+_e*.6,e.beginPath(),e.moveTo(we+(2*te-1)*J,Re+(2*te-1)*ie),e.lineTo(Ae+(2*te-1)*J,Y+(2*te-1)*ie),e.stroke()}e.restore(),e.save(),e.transform(h,f,0,g,m,p),_(l,A(0,-l,0,l,"#f7dfad","#46392d","#77634f")),_(l-2,A(0,-l,0,30,"#9f8f77","#716858","#514c42","#332d27")),e.save(),e.rotate(W),e.scale(.55,.55),_((l-2)/.55,S),e.restore();for(let G of[87,84,78,67,66,50,43,42])e.beginPath(),e.arc(0,0,G,0,2*s),e.strokeStyle=G%2?"#21190e55":"#eedaba35",e.lineWidth=1,e.stroke();_(38,"#251d17"),_(36,A(0,-36,0,36,"#fed090","#69513b","#32271d")),_(33,A(-20,-30,4,35,"#62605a","#131515","#615748")),e.rotate(W);for(let G=0;G<6;G++)e.rotate(s/3),e.translate(0,-26),_(4,"#141516"),_(3,"#aa8a61"),e.translate(0,26);e.restore(),e.save(),e.translate(m,p),e.transform(d,u,0,1,0,0),e.fillStyle=A(0,-19,0,19,"#171717","#a39170","#53483c","#1f1916","#0a0908"),e.fillRect(-150,-19,150,38),e.fillStyle=A(-123,0,-55,0,"#281910","#87502a","#3f2114"),e.fillRect(-123,-25,68,80),e.fillStyle=A(0,-42,0,0,"#f6bd72","#725641","#231917","#614737"),e.fillRect(-126,-42,74,41),e.fillStyle="#d5a574",e.fillRect(-126,-42,74,2);for(let G of[-111,-66])e.save(),e.translate(G,-25),_(7,"#201812"),_(5,A(0,-5,0,4,"#cfb98f","#594b3d","#2f271e")),e.restore();e.restore()}let z=Array.from({length:95},()=>[v()*405,v()*48,v()*52]);function U(W,J,ie){let V=Dc(J)*s/180,G=-[77,226,350][W];e.save(),e.transform(d,u,-h*r(V),-f*r(V)-g*i(V),o,a-(ie?0:20)),e.translate(G,0),M(A(0,10,0,36,"#282728","#968974","#46433e","#b9a990"),-140,14,0,9,0,39,-140,34),M(A(0,0,0,49,"#fff4d0","#666864","#abb8ba","#73808b","#434f58","#b0b9b9","#fef1cb"),0,0,390,0,430,6,475,22,400,43,0,49),e.clip(),M("#1b2d3a91",8,19,380,19,425,24,389,29,8,32),M("#e6f6ff90",8,31,389,28,425,24,389,30,8,33),M(A(0,0,0,10,"#fff6dc","#dbe5e8","#9eadaf","#6f797b"),0,0,390,0,430,6,475,22,388,8,0,10),e.fillStyle="#f8ffff",e.fillRect(0,0,397,1.8),e.fillStyle="#fffbe438";for(let[te,se,_e]of z)e.fillRect(te,se,_e,.42);e.fillStyle=A(-G-95,0,-G+78,60,"#0000004d","#ffce8028","#fffef065","#1424350a","#0208125e"),e.fillRect(0,0,480,50),e.restore()}let P=Array.from({length:74},()=>[v(),v()*72-36,v()*190+48,v()*105-21]);function O(W){e.save(),e.translate(130,65),e.scale(.76,.76),e.fillStyle="#e2ccb482",e.fillRect(-125,0,143,1),e.beginPath(),e.moveTo(0,0),e.arc(0,0,126,s+18*s/180,s+22*s/180),e.fillStyle="#f9bb4cb0",e.fill(),e.beginPath(),e.arc(0,0,103,s,s+Dc(W)*s/180),e.strokeStyle="#e6bc79",e.lineWidth=2,e.stroke(),e.rotate(Dc(W)*s/180),M(A(0,0,0,-13,"#fffbe5","#7c8f97","#304353","#c3d1d4"),0,0,-87,0,-87,-13,-19,-5),M("#fff9df",0,0,-19,-5,-19,-3),_(3.5,"#fff0bd"),e.restore()}function q(W){e.save(),e.translate(o,a),e.globalCompositeOperation="lighter",E(68,"#ffa028cc","#ec581451");for(let[J,ie,V,G]of P){let te=(J+W/(180+V))%1,se=Ae=>[ie*d+V*Ae,ie*u+G*Ae+38*Ae*Ae],[_e,Le]=se(te),[we,Re]=se(Math.max(0,te-.09));e.globalAlpha=1-te*te,e.lineWidth=J*1.6+.4,e.strokeStyle=te<.23?"#fff7ad":te<.55?"#ffb736":"#ff6112",e.beginPath(),e.moveTo(we,Re),e.lineTo(_e,Le),e.stroke()}e.globalAlpha=1,e.transform(d,u,0,.16,0,0),E(55,"#ffffec","#ffbd38"),e.restore()}return(W,J,ie,V)=>{e.clearRect(0,0,600,210);let G=t?0:V;F(G*.012),U(W,J,ie),ie&&q(G),O(J)}}function Gh(n,e){let t=i=>n.includes(e.toLowerCase()+"-"+i);return[t("angle-low")&&t("angle-high")?"angle unsteady":t("angle-low")?"angle low":t("angle-high")?"angle high":"",t("early")?"ended early":t("late")?"ended late":""].filter(Boolean).join(", ")||"steady"}function Nv(n,e=!0){let{score:t,reasons:i}=n,r=t>=90?"Excellent":t>=75?"Good":t>=50?"Fair":"Rough",s=["Edge "+t+"/100",r];e&&s.push(...On.map(a=>a+" "+Gh(i,a))),i.includes("uneven")&&s.push("Uneven edge");let o=On.find(a=>i.includes("reworked-"+a.toLowerCase()));if(o){let a=i.filter(l=>l.startsWith("first-")).map(l=>l.slice(6));s.push(o+" reworked (was "+Gh(a,o)+")"),i.includes("limited")&&s.push("Gain capped at +"+Hh)}return s.join(" \xB7 ")}function Bv(n){return n&&!n.reasons.includes("automatic")?'<p class="edge-report">'+Nv(n)+"</p>":""}function Uv(n){if(!n||n.reasons.includes("automatic"))return"";if(n.score>=90)return" The edge is even from base to tip.";let e=On.find(r=>Gh(n.reasons,r)!=="steady");if(!e)return" I can still see where the edge was reworked.";let t=r=>n.reasons.includes(e.toLowerCase()+"-"+r),i=" at the "+e.toLowerCase();return t("early")?" The edge looks rushed"+i+".":t("late")?" You lingered too long"+i+".":" The angle wanders"+i+"."}var sT=(n,e=5)=>Wa(n,e)?Math.round(n):n<50?Math.floor(n):Math.ceil(n),Dv=(n,e)=>`
  <div class="readout">${e}<span class="${n}-text"></span></div>
  <div class="gauge"><b class="${n}"></b></div>`;function Fv(n,e,t,i){let r=n.pending[0],s=r.challenges.grind,o=ym(s),a=bm(s),l={passes:[]},c=document.createElement("dialog");c.id="grind",c.setAttribute("aria-labelledby","wheel-title"),c.innerHTML=`
    <small>Grinding wheel \xB7 3 of 3</small>
    <h2 id="wheel-title"></h2>
    <div class="passes">${On.map(G=>"<div>"+G+"<span></span></div>").join("")}</div>
    <div class="scene" aria-hidden="true">
      <canvas></canvas>
    </div>
    <div class="play">
      ${Dv("angle","Bevel \xB7 18\u201322\xB0")}${Dv("time","Lift")}
      <p><span class="forgeKeys">Use \u2190 / \u2192</span><span class="forgePad" data-pad="LS">Steer</span> to keep the angle in gold.<br>Hold <span class="forgeKeys">Space or Contact</span><span class="forgePad" data-pad="RT"></span> and release when Lift reaches gold.</p>
      <div class="keys">
        <button data-pad="LS" aria-label="Lower angle">\u2190</button>
        <button class="primary" data-pad="RT" autofocus>Contact</button>
        <button data-pad="LS" aria-label="Raise angle">\u2192</button>
      </div>
    </div>
    <p role="status"></p>
    <button class="redo" data-pad="X" hidden></button>
    <button class="accept primary" data-pad="A" hidden>Finish &amp; stock</button>
    <button class="setAside" data-pad="B">Set aside</button>`;let d=G=>c.querySelector(G);d("h2").textContent=e;let u=[...c.querySelectorAll(".passes div")],h=d(".play"),f=d("[role=status]"),g=d(".angle"),x=d(".time"),m=Lv(c.querySelector("canvas"));x.parentElement.style.setProperty("--inset",50-a+"%");let p=d(".angle-text"),b=d(".time-text"),[v,y,w,T,S]=c.querySelectorAll("button"),A=0,M=0,_=0,E=0,C,I;function N(G){let te=Lc(G,o),se=Math.max(0,Math.min(100,zh(M,A,te)));g.style.left=se+"%",x.style.left=te+"%",m(A,se,C!==void 0,G);let _e=Dc(se),Le=Wa(se)?Math.round(_e):se<45?Math.floor(_e):Math.ceil(_e);p.textContent=Le+"\xB0 \xB7 "+(Wa(se)?"Aligned":se<45?"Raise \u2192":"\u2190 Lower"),b.textContent=sT(te,a)+" \xB7 "+(C===void 0?"Ready":Wa(te,a)?"Lift now":te<50?"Hold":"Late")}function F(G){A=G,M=[30,70,25][A],h.hidden=!1,T.hidden=S.hidden=!0,u.forEach((te,se)=>te.classList.toggle("current",se===A)),u[A].querySelector("span").textContent=_m(A)>0?"Drifts \u2192":"\u2190 Drifts",f.textContent=(l.passes.length===On.length?"Rework \xB7 ":"")+On[A]+" pass \xB7 Adjust even while holding.",y.focus(),N(0)}function z(){N(0),h.hidden=!0,u[A].classList.remove("current");let G=Mm(r,s,l);if(f.textContent=Nv(G,!1),r.plan){let{values:se}=bh(r.type,r.parts,r.material,r.plan,{hammer:r.results.hammer,quench:r.results.quench,grind:G});f.textContent+=" \xB7 "+se[1].toFixed(2)+" kg \xB7 Balance "+se[2]+" cm from the "+(r.type===4?"hand":"guard")}if(S.hidden=!1,S.focus(),l.rework||G.score>=90)return;let te=Sm(n,l.passes);T.hidden=!1,T.disabled=!te.eligible,T.textContent="Rework "+On[te.section]+" \xB7 +"+te.minutes+" min \xB7 "+te.stamina+" stamina",f.textContent+=te.eligible?". One retry replaces this pass, even if worse. Gain up to "+Hh+" points.":". Too little stamina for rework.",T.onclick=()=>{!T.hidden&&!T.disabled&&!l.rework&&F(te.section)}}function U(){let G=Math.max(0,performance.now()-_);N(G),E=requestAnimationFrame(U)}function P(G,te){h.hidden||C!==void 0||document.hidden||(C=G,_=te,I={angle:M,turns:[],lift:0},c.classList.add("holding"),y.textContent="Grinding",U())}function O(G,te){if(h.hidden||document.hidden||M+G<0||M+G>100)return;let se=C===void 0?0:Math.max(0,te-_);se>=o||(M+=G,C!==void 0&&I.turns.push({at:se,delta:G}),N(se))}function q(){C=void 0,cancelAnimationFrame(E),c.classList.remove("holding"),y.textContent="Contact"}function W(){C!==void 0&&(q(),N(0),f.textContent="Contact interrupted. Hold again to restart this pass.")}function J(G,te){if(C!==G)return;if(document.hidden)return W();q(),I.lift=Math.max(0,te-_);let se=wm(I,A,s);u[A].querySelector("span").textContent=Gh(se.reasons,On[A]),l.passes.length===On.length?l.rework=I:l.passes.push(I),l.passes.length<On.length?F(l.passes.length):z()}let ie=d(".setAside");ie.onclick=()=>{W(),fn("Set the piece aside? Your next attempt starts at the first grinding pass.",()=>{V(),i()})},vi.set(c,G=>{if(!G){C==="pad"&&W();return}let{press:te,direction:se,lift:_e}=G;if(te==="b")return ie.click();if(h.hidden){te==="x"&&!T.hidden&&T.click(),te==="a"&&S.click();return}let Le=performance.now();if(_e)return J("pad",Le);Math.abs(se)===1&&O(se*Ss,Le),te==="rt"&&P("pad",Le)}),y.onpointerdown=G=>{G.button!==0||C!==void 0||(y.setPointerCapture(G.pointerId),P(G.pointerId,G.timeStamp))},y.oncontextmenu=G=>G.preventDefault(),y.onpointerup=G=>J(G.pointerId,G.timeStamp),y.onlostpointercapture=G=>{C===G.pointerId&&W()};for(let G of[v,w]){let te=G===v?-Ss:Ss;G.onpointerdown=se=>{se.button===0&&O(te,se.timeStamp)},G.onclick=se=>{se.detail||O(te,se.timeStamp)}}c.oncancel=G=>G.preventDefault(),c.onkeydown=G=>{if(G.stopPropagation(),G.repeat&&(G.key===" "||G.key==="Enter"))return G.preventDefault();h.hidden||G.altKey||G.ctrlKey||G.metaKey||["ArrowLeft","ArrowRight"," "].includes(G.key)&&(G.preventDefault(),G.key===" "?P("space",G.timeStamp):O(G.key==="ArrowLeft"?-Ss:Ss,G.timeStamp))},c.onkeyup=G=>{G.key===" "&&C==="space"&&(G.preventDefault(),J("space",G.timeStamp))},window.addEventListener("blur",W),document.addEventListener("visibilitychange",W);function V(){q(),window.removeEventListener("blur",W),document.removeEventListener("visibilitychange",W),c.close(),c.remove()}S.onclick=()=>{!c.open||S.hidden||(V(),t(l))},document.body.append(c),c.showModal(),F(0)}var yi=[{id:Xr,name:"River Gate",kingdom:"Acworth",kind:"Home",patron:"mara",contact:"Lady Mara",type:0,stage:"hammer",taste:"even shaping",fee:1,minutes:60},{id:"woolford",name:"Woolford",kingdom:"Wulfhamstead",kind:"Market",patron:"nell",contact:"Nell the factor",type:3,stage:"grind",taste:"a clean finish",fee:3,minutes:180,refers:"ashwick"},{id:"bellminster",name:"Bellminster",kingdom:"Thornburh",kind:"Guild",patron:"roan",contact:"Guildmaster Roan",type:0,stage:"quench",taste:"a sound quench",fee:5,minutes:300,refers:"highcourt"},{id:"ashwick",name:"Ashwick",kingdom:"Ashwold Keep",kind:"Estate",patron:"enid",contact:"Lady Enid",type:0,stage:"grind",taste:"a clean finish",fee:6,minutes:420,via:"woolford"},{id:"highcourt",name:"Highcourt",kingdom:"Eorlstan",kind:"Royal seat",patron:"steward",contact:"Royal Steward",type:0,stage:"hammer",taste:"even shaping",fee:9,minutes:600,via:"bellminster"}],Yr=n=>yi.find(e=>e.id===n),Kr=n=>n.shipments??[],Nc=(n,e)=>!e.via||n.archive?.some(t=>t.patronId===e.patron)||Kr(n).some(t=>t.introduction===e.id||t.patronId===e.patron);function Vh(n){let e=new Set(Kr(n).map(t=>t.item.id));return n.shop.items.filter(t=>Number.isSafeInteger(t.id)&&t.id>0&&!t.commission&&!e.has(t.id))}function Tm(n,e){let t=n.results?.[e.stage]?.score;return n.type!==e.type?{good:!1,reason:"I was looking for a "+Gt[e.type].toLowerCase()+"."}:t!=null&&t<70?{good:!1,reason:"I need "+e.taste+" ("+e.stage+" "+t+"/100)."}:{good:!0,reason:t==null?"Just the design I asked for.":"You gave me "+e.taste+" ("+e.stage+" "+t+"/100)."}}function Am(n,e){return Kr(n).reduce((t,i)=>i.patronId===e.patron?Math.max(t,i.arrival+1440):t,0)}function Ov(n,e,t,i){let r=Yr(t),s=za(n.shop);if(!Number.isFinite(n.silver)||!r||!Nc(n,r)||s<Am(n,r)||!Vh(n).some(a=>a.id===e))return null;let o=vv(n,e,r.patron,r.id,r.fee,s+r.minutes);return o&&i(),o}function Bc(n){Ih(n);let e=!1;for(let t of Kr(n)){if(t.status!=="arrived")continue;let i=Yr(t.regionId);if(!i||i.patron!==t.patronId)continue;let{good:r,reason:s}=Tm(t.item,i),o=r&&!Kr(n).some(d=>d.patronId===i.patron&&d.recognition),a=o&&i.refers?Yr(i.refers):void 0,l=o?2:r?1:0,c=(r?"I\u2019ll display it here. ":"Thank you. I\u2019ve passed it to the town stores. ")+s+(a?" I\u2019ve written to "+a.contact+" at "+a.name+".":"");yv(n,t.id,c,l)&&(t.recognition=l,a&&(t.introduction=a.id,Ro(n,a.id,1)),e=!0)}return e}var Wh=14,ar=[{name:"Apprentice",skill:0,marks:[16,17,18]},{name:"Journeyman",skill:3,marks:[3,5,8,10,11]},{name:"Artisan",skill:8,marks:[0,1,6,7,12,14]},{name:"Master",skill:15,marks:[2,4,9,13,15]}],Hv=n=>ar.filter(e=>n>=e.skill).length-1,Gv=[{patronId:"osric",client:"Osric",title:"The working knife",finish:0,brief:"A working knife for the mill. I\u2019ll supply the ore for your nail work. Show me an even shape."},{patronId:"mara",client:"Lady Mara",title:"Last Crossing",finish:2,brief:"My brother retires as captain of the river guard after Marl Ford. My gift to him is a straight blade, plain guard, chestnut grip and plain pommel. He needs to strike back the instant he blocks."},{patronId:"iven",client:"Quartermaster Iven",title:"First Light",finish:0,brief:"For my patrol in Blackthorn Wood, fit a straight blade with a short guard, flax grip and stepped pommel. I want to keep a mace at arm\u2019s length."},{patronId:"iven",client:"Quartermaster Iven",title:"Tide Line",finish:1,brief:"This one goes on parade. Pay special attention to the finished edge."},{patronId:"nell",client:"Nell the factor",title:"Market day",finish:2,brief:"I want a knife to set out at my stall. A clean finish will draw the crowd."},{patronId:"roan",client:"Guildmaster Roan",title:"The Winter Hall",finish:0,brief:"A sword for the guild exhibition. Show us consistency across all three stages."},{patronId:"enid",client:"Lady Enid",title:"The Orchard",finish:2,brief:"I want a sword to present at court. The finish must be immaculate."},{patronId:"steward",client:"Royal Steward",title:"Vigil",finish:1,brief:"A ceremonial sword for the hall. I need an even shape from end to end."},{patronId:"edric",client:"King Edric",title:"The King\u2019s Oath",finish:0,brief:"Bring a sword worthy of the oath hall."}];function Vv(n){return Math.max(n.letterSerial??0,n.count+ +!!n.active)}function Wv(n){return n.count===2&&n.archive.some(e=>e.patronId==="mara"&&e.title==="Last Crossing"&&e.referral===!0)}function qh(n,e){return e===2&&Wv(n)?"Recommended by Lady Mara":e===1&&n.count===1&&n.archive.some(t=>t.patronId==="osric"&&t.title==="The working knife"&&t.referral===!0)?"Recommended by Osric":""}function zv(n,e){let t=Gv[e],i=yi.find(f=>f.patron===t.patronId),r=e===8?"highcourt":i?.id??Xr,s=e===0||e===4?3:0,o=e===0||e===7?["hammer"]:e===1?["hammer","quench"]:e===3||e===4||e===6?["grind"]:Ms,a=[0,0,40,60,55,65,75,75,90][e],l=e>=6?2:1,c=[20,30,42,48,50,65,90,100,180][e],d=e===0?5:e===1?6:0,u=e===8?Xh(n).referral:void 0,h=t.brief;return u&&(h="I remember your work for "+u.client+" on "+u.title+". "+h),e===2&&Wv(n)&&(h="Lady Mara wrote to me about Last Crossing, the sword you made for her brother. "+h),{...t,request:Ax(e),brief:h,index:e,regionId:r,type:s,focus:o,minimum:a,tier:l,fee:c,deposit:d,orderId:"letter-"+Vv(n),days:e===0?5:3,material:e===8?5:4}}function Xh(n){let e=new Set(n.archive.filter(i=>i.excellent).map(i=>i.title)).size,t=n.archive.find(i=>i.referral&&(n.trust?.[i.patronId]??0)>=4&&ws(n,i.regionId)>=6&&i.regionId!==Xr);return{excellent:e,referral:t,ready:n.legacyCourt||!!t&&e>=3&&n.skill>=15}}function Ts(n){return n.active?[n.active,...n.otherBriefs??[]]:[]}function qv(n){if(n.count<4)return[zv(n,n.count)];let e=[2,3];for(let t of[4,5,6,7]){let i=yi.find(r=>r.patron===Gv[t].patronId);Nc(n,i)&&(n.archive.some(r=>r.patronId==="iven"&&r.referral)||ws(n,i.id)>0||n.royal)&&e.push(t)}return(n.royal||Xh(n).ready)&&e.unshift(8),e.map(t=>zv(n,t))}function qa(n){let e=Ts(n);return[...e,...qv(n).filter(t=>!e.some(i=>i.index===t.index))]}function Co(n,e){if(e)return Ts(n).find(t=>t.orderId===e)??n.shop.shift?.orders.find(t=>t.due&&t.orderId===e)}function ko(n){let e=n.shop.forgeOrder;return e===void 0?n.active:Co(n,e)}function Io(n,e,t){if(e?.index!=null&&n.active!==e){let i=Ts(n);if(!i.includes(e))throw Error("Unknown commission");n.otherBriefs=i.filter(r=>r!==e),n.active=e}n.shop.forgeOrder=e?.orderId??null,bv(n.shop,e?.orderId,t)}function Xv(n,e){if(e.index<2||!Ts(n).includes(e)||rr(n.shop).some(r=>r[0].commission?.orderId===e.orderId))return!1;Ha(n.shop,e.orderId);let[t,...i]=Ts(n).filter(r=>r!==e);return n.active=t,n.otherBriefs=i,!0}function Em(n){return n.active??qa(n)[0]}function Uc(n,e=Em(n).index){if(Ts(n).some(i=>i.index===e))return!1;let t=qv(n).find(i=>i.index===e);return t?(n.letterSerial=Vv(n)+1,n.otherBriefs=Ts(n),n.active={...t,due:n.shop.day+t.days-1},Io(n,n.active),n.silver+=t.deposit,e||(n.shop.stock[2]+=6),e<2&&(n.shop.stock[1]++,n.shop.stock[4]+=2),!0):!1}function $v(n){let e=n.shop;for(let t of Ts(n)){let i=rr(e).find(r=>r[0].commission?.orderId===t.orderId);i?t.attempt=i[0].id:t.attempt&&(t.index<2&&!t.replacement&&!e.items.some(r=>r.id===t.attempt)&&(e.stock[1]++,e.stock[4]+=2,t.replacement=!0),delete t.attempt)}}function Zr(n,e,t=1){let i=Ms.map(A=>e.results?.[A]?.score??0),r=Math.min(...i),s=n.focus.map(A=>({key:A,score:e.results?.[A]?.score??0})),o=s.reduce((A,M)=>A.score<=M.score?A:M),a=t>n.due,l=e.commission&&e.commission.orderId!==n.orderId?"This piece belongs to another commission.":!e.id||e.type!==n.type?"Bring a signed "+(n.type?"working knife":"sword")+".":e.tier<n.tier||(e.material??e.tier+3)<n.material?"I need tier "+n.tier+" or better.":o.score<n.minimum?"Try another piece. Your "+o.key+" score was "+o.score+" and I need "+n.minimum+".":n.index===8&&e.quality!=="Masterwork"?"Bring a Masterwork for the oath hall.":"",c=!l,d=c&&!a&&o.score>=75,u=c&&!a&&n.finish===e.f?5:0,h=c?n.fee-n.deposit+u+(e.value||0):0,f=c&&!a&&r>=90&&e.quality==="Masterwork",g=c?d?2:1:0,x=["I\u2019ll send Lady Mara to your forge.","I\u2019ll recommend you to Quartermaster Iven.","I\u2019ll recommend you to Guildmaster Roan and Nell the factor.","I\u2019ll vouch for you before the guild.","I\u2019ll recommend your forge to the estate steward.","I\u2019ll send my recommendation to court.","I\u2019ll recommend you to the king.","I\u2019ll put your name before the king.","I\u2019ll recommend your forge to the royal household."][n.index],m=["the millers","my household","the watch","the other officers","the traders","the guild","my household","the other stewards","my knights"][n.index],p=Ex(n.request,e),b=p&&(p.parts?p.style?"":n.request.intent===0?"It\u2019s slow to come back after a block.":"The blade falls short of the reach I asked for.":"Those aren\u2019t the parts I asked for."),v=d&&!b,y=xx(g,v?x:"",m),w=a?"You kept me waiting. I\u2019ll take it, but the extra silver stays in my purse.":d?{hammer:"The shape is true.",quench:"The steel took the quench well.",grind:"That\u2019s a clean finish."}[o.key]:"I\u2019ll take it. Next time, "+{hammer:"keep the shape more even.",quench:"take more care with the quench.",grind:"give the edge a steadier finish."}[o.key],T=n.index===2||!v?"":" "+y,S=l||(b||w)+T;return{accepted:c,checks:s,late:a,strong:d,excellent:f,bonus:u,paid:h,standing:g,verdict:S,referral:v,praise:y,mismatch:b}}function Yv(n,e,t){let i=n.active;if(!i||!n.shop||!n.signature||!n.shop.items.includes(t))throw Error("No active delivery");let r=Zr(i,{...t,f:n.finish},n.shop.day);if(!r.accepted||!Eo(n.shop,t.id))throw Error(r.verdict);let{paid:s,excellent:o,strong:a,verdict:l,standing:c}=r,{orderId:d,patronId:u,regionId:h,title:f,client:g}=i,x=r.late?0:a?2:1,m={...n.trust,[u]:(n.trust?.[u]??0)+x};Ro(n,h,c);let b=n.archive.filter(T=>T.title===f).length>=2&&!o?0:e?2:1,v={...structuredClone(t),orderId:d,patronId:u,regionId:h,title:f,client:g,f:n.finish,paid:s,gain:b,trustGain:x,standing:c,verdict:l,excellent:o,referral:r.referral,...i.request&&{request:structuredClone(i.request)},...(i.request||i.index===2)&&{promise:r.praise},day:n.shop.day};Ha(n.shop,d);let[y,...w]=n.otherBriefs??[];return{...n,active:y,otherBriefs:w,trust:m,royal:n.royal||i.index===8,skill:n.skill+b,silver:n.silver+s,count:n.count+1,finish:0,archive:[v,...n.archive]}}function Po(n){if(n===1)return"mara";if(n===2)return"iven"}function Fc(n,e){let t=document.createElement("dialog");t.className="conversation",t.setAttribute("aria-labelledby","speaker"),t.innerHTML=`<div class="likeness"><img alt=""></div>
    <div class="speech">
      <div class="account"><small></small><h2 id="speaker"></h2><blockquote></blockquote>
        <h3></h3><div class="conditions"></div>
      </div>
      <div class="answers"><button class="primary" autofocus></button><button></button></div>
    </div>`;let i=t.querySelector("img");i.onerror=()=>t.classList.add("textOnly"),i.src="textures/portraits/"+n.portrait+".webp",t.querySelector("small").textContent=n.place,t.querySelector("h2").textContent=n.speaker,t.querySelector("blockquote").textContent="\u201C"+n.message+"\u201D",t.querySelector("h3").textContent=n.heading;for(let o of n.terms){let a=document.createElement("p");a.textContent=o,t.querySelector(".conditions").append(a)}let[r,s]=t.querySelectorAll("button");r.textContent=n.action,s.textContent=n.back,r.onclick=()=>{t.open&&t.close("confirm")},s.onclick=()=>t.close(),t.onclose=()=>{t.remove(),e.focus({preventScroll:!0}),t.returnValue==="confirm"?n.confirm():n.dismiss?.()},document.body.append(t),t.showModal()}function As(n){return[1,2,3].includes(n?.trialHits)?n.trialHits:0}function Xa(n){let e=As(n);return e===3?"\u2713 Tested":e?"Testing \xB7 "+e+"/3":"Untested"}var oT={refine:"M17 2c2 8-5 8-3 15-3-2-4-4-4-6-8 9-2 19 6 19s15-8 7-20c1 5-2 6-2 6 2-7-4-14-4-14Z M16 30c-6-2-4-7 0-11 0 4 7 7 0 11Z",smelt:"M3 7h24l-4 5-4 13H9L6 12Zm3 5h17M11 15l2 7m-7 7h16M27 15s-5 6 0 6 0-6 0-6Z",trade:"M16 3v24m-6 1h12M3 10l13-4 13 4M7 9l-5 11h10Zm18 0-5 11h10ZM2 20q5 7 10 0m8 0q5 7 10 0",forge:"M2 14h9v-3h18v6h-5c-6 4-5 7 0 9v2H9v-2c5-2 6-6 2-7-4 0-7-2-9-5ZM12 14h17M17 7l-2-4m6 4 3-5M8 6l3 2",rest:"M19 3A13 13 0 1 0 29 21 12 12 0 0 1 19 3ZM24 6l1.5 4L30 11l-4.5 1L24 16l-1.5-4L19 11l3.5-1Z",poster:"M8 4h17q5 0 4 6h-5m0 13V8q0-4 2-4M8 4Q5 4 5 8v15m-3 0h18q0 5 3 5H6q-4 0-4-5ZM24 23h3q0 5-4 5M10 10h9m-9 4h9m-9 4h5",market:"M3 12l4-8h18l4 8ZM3 12q2 8 7 1 6 7 12 0 5 7 7-1M6 16v12h20V16M4 28h24M12 28v-8h8v8M11 12l2-8m6 0 2 8",food:"M4 12h19v5q0 10-10 10T4 17Zm19 2h4q5 0 1 6l-6 2M3 29h22M10 9c-4-4 3-4 0-7m6 7c-4-4 3-4 0-7",display:"M5 22h22M7 27V13m18 14V13M13 18V7l3-5 3 5v11m-9-2h12M16 18v8m-2 1h4M3 29h26",knight:"M5 5l11-3 11 3v10q0 9-11 15Q5 24 5 15ZM16 6v20M9 10h14m-12 3h10"};function Es(n){return'<svg aria-hidden="true" viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="'+oT[n]+'"/></svg>'}function Rs(n,e){return'<div class="spread">'+[n,e].map(([t,i],r)=>'<div class="leaf"><button class="leafTitle" aria-pressed="'+!r+'" aria-controls="leaf'+r+'">'+t+'</button><div class="leafBody" id="leaf'+r+'">'+i+"</div></div>").join("")+"</div>"}var $h=n=>`<svg viewBox="0 0 180 120" aria-hidden="true"><defs><linearGradient id="iron${n}" x2=".8" y2="1"><stop stop-color="#656057"/><stop offset=".34" stop-color="#fbedd0"/><stop offset=".58" stop-color="#89867d"/><stop offset=".8" stop-color="#dfd5bb"/><stop offset="1" stop-color="#575349"/></linearGradient></defs><g fill="url(#iron${n})" stroke="#393229" stroke-width="1.4">${n===0?[0,1,2].map(e=>`<g transform="translate(${48+e*36} 15) rotate(${12-e*13} 4 42)"><path d="M0 9H10L8 76L4 94L1 77Z"/><path d="M-7 4L0 0H12L17 4V12L10 15H-3L-7 12Z"/><path d="M-7 4L-2 8H11L17 4" fill="none"/></g>`).join(""):`<path d="M55 108Q33 72 43 43C58 -4 122 -4 137 43Q147 72 125 108L105 101C144 15 36 15 75 101Z"/><path fill="none" stroke="#655b4c" stroke-width="3" d="M62 96C5 -5 175 -5 118 96"/>${[0,1].map(e=>[0,1,2].map(t=>`<circle fill="#211d18" cx="${90+(e?1:-1)*[32,36,32][t]}" cy="${41+21*t}" r="3.8"/>`).join("")).join("")}`}</g></svg>`;function Lo(n,e,t){let i=si[e],r=rn(n),s=t*i.count,o=t*i.energy,a=t*i.ore,l=Number.isInteger(t)&&t>=1&&t<=10&&n.stamina>=o&&n.stock[2]>=a,c=r.orders.find(d=>d.id===e&&d.due);return{j:i,qty:s,energy:o,ore:a,make:l,seconds:t*Ic(n,i.seconds),stock:r.goods[e],sale:r.goods[e]>=s?ch(n,9+e,s,i.price/i.count):0,order:c?jt[e][0]+" \xB7 "+r.goods[e]+" / "+jt[e][3]+" \xB7 Due day "+(c.due-1):""}}function Kv(n,e,t){let{make:i,j:r,ore:s,energy:o,qty:a}=Lo(n,e,t);if(!i)return"";let l=Array.from({length:t},()=>mo(Qe(n),e*5).q),c=ms(n,o,t*r.xp,!0,r.mastery);if(!c)return"";n.stock[2]-=s;for(let d of l)n.shift.goods[e]+=r.count,go(n,e+9,r.count,d);return e||(n.practice+=t),c+" \xB7 "+Lr(l)+" \xB7 Added "+a+" "+r.name}function Yh(n,e,t){let i=n.shop,{qty:r,sale:s}=Lo(i,e,t);return!s||!Number.isInteger(t)||t<1?"":(i.shift.goods[e]-=r,un(i),n.silver+=s,"Sold "+r+" \xB7 +"+s+" silver")}function Zv(n,e,t,i,r){let{j:s,qty:o,energy:a,ore:l,make:c,seconds:d,stock:u,sale:h,order:f}=Lo(n,e,t),g=i?c?"Finished goods stay in stock for orders.":"Check your ore and stamina.":"Visit the Forge to make tools.";return{drawing:'<div id="drawing" class="toolArt">'+$h(e)+"</div>",list:`<div class="eyebrow">Tools <span>In stock</span></div><div class="toolKinds">${si.slice(0,2).map((x,m)=>`<button data-good="${m}" class="${e===m?"lit":""}" >${$h(m)}${x.name} \xB7 ${n.shift.goods[m]}</button>`).join("")}</div>
 <p>${f||g}</p> <p>${o} ${s.name.toLowerCase()} \xB7 ${l} iron ore \xB7 ${a} stamina<br>Trains to Smithing ${s.mastery} \xB7 Common sale \xB7 ${s.price*t} silver</p>
 <div class="eyebrow">Stock \xB7 ${u}</div><p>${Lr(un(n)[9+e])||"None yet"}</p>
 <div class="sale"><button id="sellTools" ${h?"":"disabled"}>Sell ${o}${h?" \xB7 "+h+" silver":""}</button></div>`,purchase:`<div role="status">${r||(!i||!c?g:l+" iron ore \xB7 "+a+" stamina \xB7 ~"+s.price*t+" silver")}</div><button id="makeTools" ${i&&c?"":"disabled"}>Make ${o} ${s.name} \xB7 ${or(n,e?60:45)}</button>`,ore:l}}var aT=["Nails","Horseshoes","Marked daggers","Swept guard sword"],Rm=n=>n?.type??(n?.id===2?3:n?.id===3?0:void 0),lr=n=>n.title??aT[n.id],Cs=n=>n.client??jt[n.id][0];function jv(n,{atForge:e,start:t,test:i,inspect:r,changed:s,meetPatron:o}){let a=n.shop,l=document.createElement("dialog");l.id="commissionBoard",l.setAttribute("aria-labelledby","boardTitle"),document.body.append(l),l.onclose=()=>l.remove();let c=new Map;function d(v,y,w="",T=!1,S=!0){let A=String(c.size);return c.set(A,y),`<button data-task="${A}" ${w?'id="'+w+'"':""} class="${T?"orderPrimary":""}" ${S?"":"disabled"}>${v}</button>`}function u(v){return rr(a).find(y=>y[0].commission?.orderId===v.orderId)}let h=v=>a.items.filter(y=>y.commission?.orderId===v.orderId);function f(v){if(!v.due)return"Available";let y=u(v)?.[0];if(y)return"Resume \xB7 "+y.stage;if(v.id!=null){let T=v.id<2?a.shift.goods[v.id]:Ga(a,v.id).length;return T>=jt[v.id][3]?"Ready to deliver":T+" / "+jt[v.id][3]+" in stock"}let w=h(v);return w.length?w.some(T=>Zr(v,T,a.day).accepted)?"Ready to deliver":"Review work":v.draft?"Design in progress":"Accepted"}function g(v,y=!1,w){Io(n,v,w),l.close(),s(),t(v,y)}function x(v){v&&delete v.draft,g(v)}function m(v,y){let w=v.index!=null?Zr(v,y,a.day):null,T=y.value||5,S=w?.accepted?d("Deliver \xB7 Review finish",()=>{a.items.includes(y)&&(Io(n,v),l.close(),s(),r(y))},"",!0):"",A=i&&y.parts?d((As(y)===3?"Practice":"Test")+" at straw knight",()=>{l.close(),i(y.id)}):"",M=d("Sell \xB7 "+T+" silver",()=>fn("Sell #"+y.id+" for "+T+" silver? The commission stays open.",()=>{Eo(a,y.id)&&(n.silver+=T,s(),b(v,"Sold #"+y.id+" \xB7 +"+T+" silver"))})),_=d("Scrap & restart",()=>fn("Scrap #"+y.id+" and restart this commission? Materials are spent.",()=>{Eo(a,y.id)&&x(v)}));return`<div class="orderPiece"><strong>${y.name} \xB7 #${y.id}</strong> \xB7 ${Xa(y)}
      ${w&&!w.accepted?"<p>"+w.verdict+"</p>":""}
      <div class="orderActions">${S+A+M+_}</div></div>`}function p(v){if(Po(v.index)&&!v.due){let C=v.index===1?"meetMara":"meetIven",I=qh(n,v.index);return"<small>"+Cs(v)+"</small><h2>"+lr(v)+"</h2>"+(I?"<p>"+I+"</p>":"")+d("Speak to "+Cs(v),()=>o(v,l.querySelector("#"+C),()=>g(n.active),N=>b(null,N)),C,!0)}let y=v.id!=null,w=y?jt[v.id][4]:v.days,T=v.due?v.due-Number(y):null,S=y?v.pay??Cc[v.id]+Math.max(0,a.shift.relations[v.id])*2:v.fee,A=y?jt[v.id][3]+" \xD7 "+lr(v)+(v.id>1?" \xB7 Common or better":""):Gt[v.type]+" \xB7 Tier "+v.tier+"+ \xB7 "+v.focus.join(", ")+(v.minimum?" \u2265 "+v.minimum:" preferred")+(v.index===8?" \xB7 Masterwork":""),M=`<small>${Cs(v)} \xB7 ${T?T<a.day?"Late":"Due day "+T:w+" days"}</small>
      <h2>${lr(v)}</h2><p>\u201C${y?jt[v.id][2]:v.brief}\u201D</p>
      <div class="orderTerms">${A}<br>${S} silver${y?"":" + stock value"+(v.deposit?" \xB7 "+v.deposit+" deposit included":"")}</div>`;if(!v.due)return M+d("Accept & start",()=>{(y?Lh(a,v):Uc(n,v.index))&&g(y?v:n.active)},"startOrder",!0);let _=u(v),E=h(v);if(_){let C=_[0],I=a.stamina>=Fh({...a,pending:_});M+=`<p>#${C.id} \xB7 Materials reserved${I?"":" \xB7 Rest before continuing"}</p>`,M+='<div class="orderActions">'+d("Resume "+C.stage,()=>g(v,!0),"resumeOrder",!0,I)+d("Scrap & restart",()=>fn("Discard the unfinished work and restart? Committed materials are spent.",()=>{Io(n,v),Oh(a,C.id,()=>{})&&x(v)}),"scrapOrder")+"</div>"}else{if(v.draft){let C=v.draft.parts.filter(Boolean).length;M+="<p>Design saved \xB7 "+C+" / "+v.draft.parts.length+" parts selected</p>"}M+=d(v.draft?"Resume design":E.length?"Start another piece":"Start work",()=>g(v),"startOrder",!E.length),v.draft&&(M+=d("Restart design",()=>fn("Clear the selected parts and plan? No materials have been spent on this design.",()=>x(v))))}if(y){let C=v.id,I=C<2?a.shift.goods[C]:Ga(a,C).length;M+='<div class="orderActions">'+d("Deliver from stock \xB7 "+I+" / "+jt[C][3],()=>{let N=Nh(n,v);N&&(s(),b(null,N))},"sendOrder",!0,I>=jt[C][3]),C<2&&Lo(a,C,1).sale&&(M+=d("Sell one batch",()=>{let N=Yh(n,C,1);s(),b(v,N)})),M+="</div>"}return M+=E.map(C=>m(v,C)).join(""),M}function b(v=null,y=""){c.clear();let w=[...qa(n),...Gi(a)],T=ko(n),S=N=>w.filter(F=>!!F.due===N).map(F=>{let z=String(c.size);return c.set(z,()=>b(F)),`<button data-task="${z}" data-brief="${F.index??F.orderId}" aria-expanded="${F.index!=null?F.index===v?.index:F===v}">
        ${Es(F===T?"forge":"poster")}<span><b>${lr(F)}</b>
        ${Cs(F)}<br><em>${F===T?"Selected \xB7 ":""}${f(F)}</em></span></button>`}).join(""),A=S(!0),M=S(!1),_=rr(a).filter(N=>!N[0].commission),E=_.map(N=>d("Resume stock #"+N[0].id,()=>g(null,!0,N[0].id))).join("")+(e&&!_.length?d("Make for stock",()=>g(null),"freeDesign"):"");l.innerHTML=`<div class="boardHead"><h2 id="boardTitle">Commissions</h2>
      <span>Day ${a.day} \xB7 ${n.silver} silver</span><button id="closeBoard" aria-label="Close commissions">\xD7</button></div>
      <div class="boardBody"><div class="orderList">${A?"<small>Active</small>"+A:""}
      ${M?"<small>Available</small>"+M:""}${E}</div>
      ${v?'<button id="allOrders">\u2039 All commissions</button>':""}
      <div class="orderDetail">${y?'<div role="status">'+y+"</div>":""}
      ${v?p(v):'<div class="boardIntro">'+Es("poster")+"<h2>Choose a commission</h2><p>Review the brief, work in progress and finished pieces.</p></div>"}
      ${v&&!e?'<div class="orderHint">Select your work here, then walk to the Forge to make it.</div>':""}</div></div>`,l.querySelector("#closeBoard").onclick=()=>l.close(),l.querySelectorAll("[data-task]").forEach(N=>N.onclick=c.get(N.dataset.task));let C=l.querySelector("#allOrders");C&&(C.onclick=()=>b()),(l.querySelector(".orderDetail .orderPrimary:enabled")??l.querySelector(v?".orderDetail button:enabled":"[data-brief]"))?.focus({preventScroll:!0}),v&&l.querySelector(".orderDetail").scrollIntoView({block:"nearest"})}b(),l.showModal(),l.querySelector("[data-brief]")?.focus({preventScroll:!0})}var ks=["Base","Middle","Tip"],Cm=200;function km({difficulty:n,timing:e},t){let i=n-lh(t,1),r=i>=45?2:i>=15?1:0,s=[[2,2,2],[2,3,1],[3,2,3]][r],o=[.15,.11,.08][r];return{targets:s,count:s.reduce((a,l)=>a+l),sweep:[1200,1050,900][r],tolerance:o*(e?.fraction??1),near:2*o*Va(e)}}function Im(n,e){return 1-Math.abs(1-n/e%2)}function Pm(n,e){let t=e.strikes.slice(0,n.count);if(e.replace!==void 0){if(!Number.isInteger(e.replace)||!t[e.replace]||t.length!==n.count)throw Error("Invalid correction");e.strikes.length>n.count?t[e.replace]=e.strikes[n.count]:t.splice(e.replace,1)}let i=ks.map(()=>0),r=t.map(({zone:s,elapsed:o})=>{if(!Number.isInteger(s)||!ks[s]||!Number.isFinite(o)||o<Cm)throw Error("Invalid strike");i[s]++;let a=Math.abs(Im(o,n.sweep)-.5);return a<=n.tolerance+1e-9?1:a<=n.near?.5:0});return{counts:i,timing:r}}var Oc=(n,e,t)=>{let i=km(e,n.type),{counts:r,timing:s}=Pm(i,t);if(s.length!==i.count||t.strikes.length!==i.count+ +(t.replace!==void 0))throw Error("Incomplete or excess hammer input");let o=[],a=0;r.forEach((d,u)=>{let h=i.targets[u];d!==h&&o.push(ks[u].toLowerCase()+(d<h?"-underworked":"-overworked")),a+=Math.min(d,h)});let l=s.reduce((d,u)=>d+u,0)/i.count;l<1&&o.push("off-beat");let c=Math.round(100*(a/i.count)**2*(.4+.6*l));return{score:c,reasons:o.length?o:["even"],disposition:c<10?"scrap":"continue",gradeCap:c>=90?3:c>=75?2:c>=50?1:0,valueFactor:.5+c/200}};function Jv(n,e,t,i){let r=n.challenges.hammer,s=km(r,n.type),o={strikes:[]},a=document.createElement("dialog");a.id="anvil",a.setAttribute("aria-labelledby","anvil-title"),a.innerHTML=`
    <small>THE ANVIL \xB7 1 OF 3</small>
    <h2 id="anvil-title"></h2>
    <p>Strike <span class="forgeKeys">with Space</span><span class="forgePad" data-pad="RT"></span> as the line crosses the bracket.<br>Zones advance automatically. <span class="forgeKeys">Use 1\u20133 to switch.</span><span class="forgePad" data-pad="LS">Change zone</span></p>
    <div class="work" aria-hidden="true">
      <div class="blank"></div>
      <div class="impact"></div>
      <svg class="smithHammer" viewBox="0 0 144 80">
        <defs>
          <linearGradient id="haft" x2="0" y2="1">
            <stop stop-color="#573018"/><stop offset=".27" stop-color="#e3aa5c"/>
            <stop offset=".48" stop-color="#a9612b"/><stop offset="1" stop-color="#341c13"/>
          </linearGradient>
          <linearGradient id="head" x2="1" y2=".15">
            <stop stop-color="#3d4145"/><stop offset=".13" stop-color="#acb5b6"/>
            <stop offset=".25" stop-color="#616164"/><stop offset=".7" stop-color="#42454a"/>
            <stop offset=".82" stop-color="#27272b"/><stop offset="1" stop-color="#90979a"/>
          </linearGradient>
        </defs>
        <path d="M2 32Q70 33 133 29Q143 29 141 47Q72 43 2 46Z" fill="url(#haft)" stroke="#341a12"/>
        <path d="M40 34L136 32M34 39L130 36M32 43L128 42" stroke="#562e18" opacity=".48"/>
        <path d="M100 32l4 13m4-13 4 13m4-13 4 13m4-13 4 13m4-13 4 13" stroke="#49291a" stroke-width="5"/>
        <path d="M7 14L10 6H36L40 14L37 27L40 31V48L36 52L41 68L37 75H6L2 68L7 52L4 48V31L8 27Z" fill="url(#head)" stroke="#181717" stroke-width="2"/>
        <path d="M7 14L10 6H36L40 14ZM4 31L8 27H37L40 31ZM7 52H36L40 48L4 48Z" fill="#adaca1" opacity=".7"/>
        <path d="M3 68H41L37 75H6Z" fill="#e89652"/><path d="M6 74H37M10 7H35" stroke="#ffdfab" stroke-width="2"/>
        <path d="M13 38l5-4 5 4-5 4Z" fill="#c89c55" stroke="#352f29"/>
      </svg>
    </div>
    <div class="zones">${ks.map((F,z)=>`
      <button><b><em class="forgeKeys">${z+1} \xB7 </em>${F}</b><span></span></button>`).join("")}</div>
    <div class="beat"><i></i><strong></strong></div>
    <p role="status"></p>
    <button class="primary" data-pad="RT" autofocus>Strike</button>
    <button class="redo" data-pad="X" hidden></button>
    <button class="accept" data-pad="A" hidden></button>
    <button class="setAside" data-pad="B">Set aside</button>`,a.querySelector("h2").textContent=e;let l=[...a.querySelectorAll(".zones button")],c=a.querySelector("strong"),d=a.querySelector(".beat");d.querySelector("i").style.width=s.tolerance*200+"%";let u=a.querySelector("[role=status]"),h=a.querySelector(".primary"),f=a.querySelector(".redo"),g=a.querySelector(".accept"),x=a.querySelector(".smithHammer"),m=a.querySelector(".impact"),p=new Audio("audio/hammer.wav");p.preload="auto",p.volume=.42,p.preservesPitch=!1;let b=F=>(F+.5)*100/3+"%";function v(F){let z=b(F);m.style.left=z,m.animate([{opacity:0},{opacity:1,offset:.27},{opacity:0}],200),matchMedia("(prefers-reduced-motion: reduce)").matches||(x.getAnimations().forEach(U=>U.cancel()),x.animate([{left:z,transform:"rotate(34deg)"},{left:z,transform:"rotate(0deg)",offset:.24},{left:z,transform:"rotate(8deg)",offset:.42},{left:b(y),transform:"rotate(34deg)"}],{duration:240,easing:"linear"})),In&&(p.currentTime=0,p.playbackRate=[.94,1,1.08][F],p.play().catch(()=>{}))}let y=0,w=performance.now(),T=0,S;function A(F){y=F,x.style.left=b(F),l.forEach((z,U)=>z.setAttribute("aria-pressed",String(U===y))),h.textContent="Strike \xB7 "+ks[y]}l.forEach((F,z)=>F.onclick=()=>A(z));function M(){c.style.left=Im(performance.now()-w,s.sweep)*100+"%",T=requestAnimationFrame(M)}function _(){document.hidden?S=performance.now():S!==void 0&&(w+=performance.now()-S,S=void 0)}function E(F=!1){let{counts:z,timing:U}=Pm(s,o),P=U.length===s.count;if(l.forEach((V,G)=>{let te=z[G],se=s.targets[G];V.querySelector("span").textContent=te+"/"+se+" \xB7 "+(te<se?"Low":te>se?"High":"On target"),V.disabled=P}),h.hidden=d.hidden=P,g.hidden=!P,f.hidden=!0,!P){if(F&&z[y]>=s.targets[y]){let G=[1,2].map(te=>(y+te)%ks.length).find(te=>z[te]<s.targets[te]);G!==void 0&&A(G)}let V=U.at(-1);u.textContent=o.replace!==void 0?"One replacement strike remaining.":U.length+" / "+s.count+" strikes"+(V===void 0?"":" \xB7 "+(V===1?"On beat":V?"Near beat":"Off beat"));return}g.focus(),cancelAnimationFrame(T);let O=Oc(n,r,o),q=O.disposition==="scrap"?"Scrap":"Max "+$n[Math.min(r.ceiling,O.gradeCap??3)],W=O.reasons.map(V=>V==="off-beat"?"Off beat":V==="even"?"Even and on beat":V[0].toUpperCase()+V.slice(1).replace("-"," "));if(n.plan&&O.disposition!=="scrap"){let V=wc(n.type,n.parts,n.plan,O);W.push("Drawn to "+V+" cm of "+n.plan.values[0]+" cm planned")}if(u.textContent=[O.score+"/100",q,...W].join(" \xB7 "),g.textContent=O.disposition==="scrap"?"Scrap \xB7 materials lost":"Commit & continue to Quench",o.replace!==void 0)return;let J=z.some((V,G)=>V>s.targets[G]),ie=-1;if(o.strikes.forEach(({zone:V},G)=>{J&&z[V]<=s.targets[V]||(ie<0||U[G]<U[ie])&&(ie=G)}),J||U[ie]<1){let V=o.strikes[ie].zone;f.hidden=!1,f.textContent="Redo one "+ks[V]+" strike",f.onclick=()=>{o.replace=ie,A(J?z.findIndex((G,te)=>G<s.targets[te]):V),w=performance.now(),E(),M(),h.focus()}}}function C(){let F=performance.now(),z=F-w;if(S!==void 0||h.hidden||z<Cm)return;let U=y;o.strikes.push({zone:U,elapsed:z}),w=F,E(!0),v(U)}let I=a.querySelector(".setAside");I.onclick=()=>fn("Set the piece aside? Your next attempt starts at the first hammer strike.",()=>{N(),i()}),vi.set(a,F=>{if(!F)return;let{press:z,direction:U}=F;if(z==="b")return I.click();h.hidden?(z==="x"&&!f.hidden&&f.click(),z==="a"&&(Oc(n,r,o).disposition==="scrap"?fn("Scrap this piece and lose the materials?",()=>g.click()):g.click())):z==="rt"?C():U&&A((y+Math.sign(U)+l.length)%l.length)}),h.onclick=C,a.oncancel=F=>F.preventDefault(),a.onkeydown=F=>{if(F.stopPropagation(),F.repeat&&[" ","Enter"].includes(F.key))return F.preventDefault();h.hidden||F.altKey||F.ctrlKey||F.metaKey||(F.key===" "?(F.preventDefault(),C()):/^[123]$/.test(F.key)&&A(Number(F.key)-1))};function N(){cancelAnimationFrame(T),document.removeEventListener("visibilitychange",_),a.close(),a.remove()}g.onclick=()=>{g.hidden||!a.open||(N(),t(o))},document.addEventListener("visibilitychange",_),document.body.append(a),A(0),E(),a.showModal(),M()}var Qv=4400,Dm=3.3,ey=Math.expm1(Dm);function Kh(n){let e=Math.min(1,Math.max(0,n/Qv));return 100*(Math.expm1(Dm*e)/ey)}function Lm(n){return Qv*Math.log1p(n/100*ey)/Dm}function ty({ceiling:n,timing:e}){if(e){let s=Lm(60),o=167*e.fraction/2;return{low:Kh(s-o),high:Kh(s+o),safeLow:27,safeHigh:93}}let t=Math.max(0,n-1),i=8-2*t,r=25-2*t;return{low:60-i,high:60+i,safeLow:60-i-r,safeHigh:60+i+r}}function ny(n,e){let{low:t,high:i,safeLow:r,safeHigh:s}=ty(e),o=Math.max(t-n,n-i)/Va(e.timing),a=n>=100?"timeout":n<t?"early":n>i?"late":"ideal",l=o<=0?0:o<=7?1:o<=15?2:n>=r&&n<=s?3:4;return{reason:a,label:["Excellent","Good","Fair","Poor","Critical failure"][l],grade:Math.max(0,e.ceiling-[0,0,1,2,3][l]),factor:[1,.92,.85,.6,0][l],pitch:[784,587,440,262,110][l]}}function iy(n,e,t,i,r,s,o){let{low:a,high:l,safeLow:c,safeHigh:d}=ty(t),u=document.createElement("dialog");u.id="heat",u.onkeydown=C=>{C.repeat&&(C.key==="Enter"||C.key===" ")&&C.preventDefault()},u.oncancel=C=>C.preventDefault(),u.innerHTML=`
    <small>HEAT TREATMENT</small>
    <h2>${e} \xB7 Unfinished</h2>
    <div class="metalView"></div>
    <div class="scale"><span>Low</span><b>Ideal</b><span>High</span></div>
    <div class="track"><em></em><i></i><strong>\u25B2</strong></div>
    <p role="status"><span class="forgeKeys">Drag</span><span class="forgePad" data-pad="RS">Turn</span> to inspect \xB7 Max ${$n[t.ceiling]}<br>Aim for gold. Outside the bronze band, the piece is lost.</p>
    <button class="primary" data-pad="A" autofocus>Heat Treat</button>
    <button class="setAside" data-pad="B">Set aside</button>`;let h=u.querySelector(".metalView"),f=u.querySelector("strong"),g=u.querySelector("button"),x=u.querySelector("p"),m=u.querySelector("h2"),p=n.parentElement;h.append(n),n.style.visibility="visible",u.style.setProperty("--ideal",a+"%"),u.style.setProperty("--span",l-a+"%"),u.style.setProperty("--safe",c+"%"),u.style.setProperty("--safe-span",d-c+"%"),document.body.append(u),u.showModal();let b,v,y,w=!1;function T(){p.prepend(n),u.close(),u.remove()}let S=u.querySelector(".setAside");S.onclick=()=>{b===void 0&&(T(),o())},vi.set(u,C=>{if(C?.press==="b"&&b===void 0)return S.click();C?.press===(b!==void 0&&!w?"rt":"a")&&g.click()});function A(C){f.style.left=C+"%",h.style.setProperty("--heat",String(C/100)),u.classList.toggle("approaching",!w&&C>=c&&C<a)}function M(C){if(w)return;w=!0,cancelAnimationFrame(y),document.removeEventListener("visibilitychange",E),A(C);let I=ny(C,t),N=I.reason==="early",F=Math.abs(Lm(C)-Lm(N?a:l)),z=I.reason==="timeout"?"Time ran out":I.reason==="ideal"?"Right on target":(N?"Early":"Late")+" by "+Math.ceil(F)+" ms";m.textContent=I.label+(I.factor?" \xB7 "+$n[I.grade]:" \xB7 Piece lost"),x.textContent=z+" \xB7 "+r(C),h.classList.add("cooled"),i(I.pitch),setTimeout(()=>i(I.pitch*(I.factor?1.5:.75)),130),g.textContent=I.factor?"Continue to Grind":"Return to Design",g.dataset.pad="A",g.onclick=U=>{U.detail>1||(T(),s())}}function _(){if(w||v!==void 0)return;let C=Kh(performance.now()-b);if(C>=100)return M(100);A(C),y=requestAnimationFrame(_)}function E(){document.hidden&&v===void 0?(v=performance.now(),cancelAnimationFrame(y)):!document.hidden&&v!==void 0&&(b+=performance.now()-v,v=void 0,_())}g.onclick=C=>{S.hidden=!0,b=C.timeStamp,m.textContent=e+" \xB7 Heating",x.innerHTML="The arrow speeds up. Watch for the glow.<br>Quench inside the gold band.",g.textContent="Quench",g.dataset.pad="RT",i(196),g.onclick=I=>{v===void 0&&I.detail<2&&M(Kh(I.timeStamp-b))},document.addEventListener("visibilitychange",E),E(),_()}}var ry=(n,e,t)=>{let i=ny(t,e);return{score:Math.round(i.factor*100),reasons:[i.reason],disposition:i.factor?"continue":"scrap",gradeCap:i.grade,valueFactor:i.factor}};var xt=n=>document.getElementById(n),Zh=["I","II","III","IV","V"],zc=n=>Ni[n].map(()=>1),$a=(n,e=zc(n))=>({type:n,parts:e,m:16});function sy(n){return'<svg viewBox="0 0 60 36" width="47"><g fill="'+["#a8794b","#424140","#8c6350","#6c6053","#948478","#aaa9a4","#b6c2cb","#fce4b6","#d7ccf5"][n]+'">'+(n===0?'<path d="M2 20L36 4l19 4v12L20 34 2 31Z"/><path fill="#0006" d="M20 21L55 8v12L20 34Z"/><path stroke="#ffe2b265" d="M10 21L43 6M16 22L51 8"/>':n<3?'<path d="M4 26L9 13 24 5 34 9 43 7 57 23 49 31 24 33Z"/><path fill="#fff4" d="M9 13L24 5 34 9 21 21Z"/><path fill="#0007" d="M21 21L34 9 38 24 57 23 49 31 24 33Z"/>':'<path d="M4 18L37 5 54 9 58 20 23 33 2 29Z"/><path fill="#0006" d="M4 18L23 22 54 9 58 20 23 33 2 29Z"/><path fill="#fff4" d="M4 18L23 22 23 33 2 29Z"/><path fill="none" stroke="#fff9" d="M4 18L23 22 54 9"/>')+"</g></svg>"}function Hc(n){let e=n+3;return'<span aria-hidden="true" class="supplyIcon" style="background-position:'+e%4*100/3+"% "+Math.floor(e/4)*50+'%"></span>'}function oy(n,e,t,i,r,s,o,a,l){let c=!1,d=xt("atelier"),u=document.querySelector("section"),h=document.querySelector("main");xt("families").className="categoryBar",xt("families").setAttribute("role","group"),xt("families").setAttribute("aria-label","Forge categories");let f=!1,g=0,x=!1,m=0,p=0,b=0,v=0,y="",w=Gt.map((U,P)=>zc(P).fill(0)),T=new Map;function S(){d.hidden||(window.scrollTo(0,0),u.style.visibility="",d.hidden=!0,h.prepend(u),xt("parts").hidden=!1,xt("bench").classList.add("active"),document.body.classList.remove("designing"))}let A=(U,P=-1)=>'<img alt="" src="'+i(U,P)+'">';function M(U=!1,P=-1){f=P>=0,g=f?P:0;let O=ko(n);w=Gt.map((q,W)=>zc(W).fill(0)),m=Rm(O)??0,p=0,T.clear(),O?.draft&&(w[m]=[...O.draft.parts],p=Math.max(0,w[m].indexOf(0)),O.draft.plan&&T.set(m,O.draft.plan)),x=U,b=v=0,y="",dh(n.shop),document.exitPointerLock?.(),xt("shop").hidden=!0,h.hidden=!0,d.hidden=!1,document.body.classList.add("designing"),window.scrollTo(0,0),xt("bench").classList.remove("active"),xt("display").prepend(u),xt("parts").hidden=!0,a(),C()}function _(){let U=ko(n);return(f?U?.id===g:Rm(U)===m)?U:void 0}function E(){let U=_();U&&!x&&!f&&(U.draft={parts:[...w[m]],plan:T.get(m)},e())}function C(){let U=n,P=U.shop,O=w[m],q=Dr(m,O.map(X=>X||1)),W=Qe(P);b=Math.max(0,Math.min(b,P.items.length-1));let J=P.items[b],ie=x?J:{...$a(m,O),...U.signature},V=x?Co(n,J?.commission?.orderId):_(),G=V?"\u25C6 "+lr(V)+" \xB7 "+Cs(V):"Workshop stock",te=O.some((X,ee)=>X&&!P.parts[m][ee].includes(ps(X))),se=pc(W,q.d),_e=Object.values(gm(q.tier)).reduce((X,ee)=>X+ee,0),Le=P.pending.length?"Resume or scrap unfinished work in Commissions":O.includes(0)?"Select "+Ni[m].filter((X,ee)=>!O[ee]).join(", "):xt("shop").dataset.station!=="3"?"Visit Forge to craft":xo(P)?U.signature?W<q.d?"Requires Smithing "+q.d:te?"Learn this tier at Smelt":P.stamina<bo?"Rest to recover stamina":P.stock[1]<1?"Need charcoal":P.stock[q.mat]<2?"Need 2 "+$t[q.mat]:"":"Choose a mark at the Forge":"Make nails and reach Smithing 5";if(xt("aTop").innerHTML='<div><small>River Gate \xB7 Career</small><b id="forgeSkill">Smithing '+W+"</b><strong>"+U.silver+" silver</strong><span>"+P.stamina+" stamina \xB7 "+$r(P).slice(0,5)+'</span></div><div><button id="blueprint" '+(x||f?"":"hidden")+'>Design</button><button id="leave">Exit \xD7</button></div>',xt("families").innerHTML=Gt.map((X,ee)=>'<button data-family="'+ee+'" class="'+(!f&&!x&&m===ee?"lit":"")+'">'+A($a(ee))+"<span>"+X+"</span></button>").join("")+'<button id="toolsFamily" class="'+(f?"lit":"")+'">'+$h(1)+'<span>Tools</span></button><button id="stock" class="'+(x?"lit":"")+'">'+Es("display")+"<span>Stock \xB7 "+P.items.length+"</span></button>",d.querySelectorAll("#families button").forEach(X=>X.setAttribute("aria-pressed",String(X.classList.contains("lit")))),xt("aTop").querySelector("small").textContent=G,f){let X=Zv(P,g,1,xt("shop").dataset.station==="3",y);u.style.visibility="hidden",xt("drawing")?.remove(),xt("display").insertAdjacentHTML("beforeend",X.drawing),xt("captionA").innerHTML="<small>Tools \xB7 Batch production</small><h2>"+(g?"Horseshoes":"Nails")+"</h2>",xt("stores").innerHTML=$t.map((ee,oe)=>'<div title="'+ee+'" class="'+(oe!==2?"":P.stock[oe]<X.ore?"short":"used")+'">'+Hc(oe)+"<b>"+P.stock[oe]+(oe===2?" <em>\u2212"+X.ore+"</em>":"")+"</b><span>"+ee+"</span></div>").join(""),xt("catalog").innerHTML=X.list,ae(),xt("purchase").innerHTML=X.purchase;return}xt("captionA").innerHTML="<small>"+(x?J?"In stock \xB7 Tier "+Zh[J.tier-1]:"Stockroom":"Design \xB7 "+O.filter(Boolean).length+" / "+O.length+" parts")+"</small><h2>"+(x?J?.name||"Empty rack":Gt[m]+(O[0]?" \xB7 "+Di(m,0,O[0]):""))+"</h2>",xt("stores").innerHTML=$t.map((X,ee)=>{let oe=x?0:ee===1?1:ee===q.mat?2:0;return'<div title="'+X+'" class="'+(oe?P.stock[ee]<oe?"short":"used":"")+'">'+Hc(ee)+"<b>"+P.stock[ee]+(oe?" <em>\u2212"+oe+"</em>":"")+"</b><span>"+X+"</span></div>"}).join("");let we=ie?.parts||zc(ie?.type||0),Re=x?J?.stats:q.stats,Ae=xt("catalog"),Y=Ae.scrollTop,k=m===0?V?.request:void 0,de=!x&&_c(m)?Wr(m,O,T.get(m)??Vr(m,k?.intent??(m===4?2:0))):void 0,K=Ni[m];Ae.innerHTML=x?'<div class="eyebrow '+(P.items.length>1?"stockIndex":"")+'">Workshop inventory <span>'+P.items.length+" pieces</span></div>"+(P.items.map((X,ee)=>'<button class="stockRow '+(ee===b?"lit":"")+'" data-stock="'+ee+'">'+A(X)+"<div>"+X.name+"<span>Tier "+Zh[X.tier-1]+(X.id?" \xB7 \u2116 "+X.id+(X.parts?" \xB7 "+Xa(X):""):" \xB7 Salvage")+"</span></div><b>"+(X.value||5)+" silver</b></button>").join("")||"<p>Your rack is empty. Forge a piece to put it up for sale.</p>"):(de?kx(m,de,k):"")+'<div class="slotbar">'+K.map((X,ee)=>'<button data-slot="'+ee+'" aria-pressed="'+(p===ee)+'" class="'+(p===ee?"lit":"")+'">'+X+"<span>"+(Di(m,ee,O[ee])||"Choose")+"</span></button>").join("")+'</div><div class="tierbar">'+["All",...Zh].map((X,ee)=>'<button data-tier="'+ee+'" class="'+(v===ee?"lit":"")+'">'+X+"</button>").join("")+'</div><div class="motifs">'+[1,6,2,7,3,8,4,9,5,10].filter(X=>!v||ps(X)===v).map(X=>{let ee=zc(m);ee[p]=X;let oe=P.parts[m][p].includes(ps(X));return'<button class="'+(O[p]===X?"lit":"")+'" data-pattern="'+X+'" '+(k?.parts[p]===X?"data-requested ":"")+'aria-label="'+Di(m,p,X)+" "+K[p]+(oe?"":" locked")+(k?.parts[p]===X?" requested":"")+'"><i>'+Zh[ps(X)-1]+"</i>"+A($a(m,ee),p)+"<span>"+Di(m,p,X)+(oe?"":'<small class="lock">Locked</small>')+"</span></button>"}).join("")+"</div>",Ae.innerHTML+=(x&&J?.parts?"<p>"+we.map((X,ee)=>Ni[J.type][ee]+" \u2014 "+Di(J.type,ee,X)).join(" \xB7 ")+"</p>":"")+(Re?'<div class="eyebrow">'+(x?"Appraisal":"Smithing "+W+" / Difficulty "+q.d)+"<span>"+(x?J.quality:W<q.d?"Locked":"Max \xB7 "+$n[se]+" \xB7 "+po(m,q.tier,se)+" silver")+"</span></div>"+(de||mi(J)&&x?"":'<div class="ratings">'+["Damage","Speed","Handling","Length","Weight","Balance"].map((X,ee)=>"<div>"+X+" <b>"+Number((+Re[ee]).toFixed(2))+'</b><div><div style="width:'+Math.min(100,100*Re[ee]/[65,75,70,150,4,70][ee])+'%"></div></div></div>').join("")+"</div>"):""),x&&J&&Ae.insertAdjacentHTML("beforeend",Na(J)+Bv(J.results?.grind));function ae(){let X=document.createElement("button");X.id="selectCommission",X.setAttribute("aria-haspopup","dialog"),X.innerHTML="<span>Commissions \u203A</span><b></b>",X.querySelector("b").textContent=G,xt("catalog").prepend(X)}ae(),de&&(xt("designSpecs").onclick=()=>{Ix(m,O,de,k,X=>{T.set(m,X),E(),C(),xt("designSpecs").focus({preventScroll:!0})})}),Ae.scrollTop=Y,xt("purchase").innerHTML='<div role="status">'+(y||(x?J?"After sale \xB7 "+(U.silver+(J.value||5))+" silver":"Choose Design to begin":Le||"2 "+$t[q.mat]+" \xB7 1 charcoal \xB7 "+bo+" stamina \xB7 ~"+po(m,q.tier,se)+" silver"))+"</div>"+(x?J?'<div class="sale">'+(J.id&&[0,3].includes(J.type)?'<button id="commission">Commission</button>':"")+'<button id="sellA">Sell \xB7 '+(J.value||5)+" silver</button></div>":'<button id="newA">New design</button>':'<button id="makeA" '+(Le?"disabled":"")+">Forge "+Gt[m]+" \xB7 "+or(P,_e)+"</button>"),u.style.visibility=x&&ie?"visible":"hidden",xt("drawing")?.remove(),x?t(ie||$a(m)):xt("display").insertAdjacentHTML("beforeend",'<div id="drawing">'+ax(O.some(Boolean)?q.d:0)+(O.some(Boolean)?A({...$a(m,O),plan:de},-2):'<div class="study">'+Es("forge")+"<div>Choose a "+K[p].toLowerCase()+" style</div></div>")+"</div>")}d.addEventListener("click",U=>{let P=U.target.closest("button");if(!P||P.disabled||c||ri||P.closest("section"))return;let O=P.dataset,q=n.shop;if(y="",P.id!=="designSpecs"){if(P.id==="selectCommission"||P.id==="commission"&&Co(n,q.items[b]?.commission?.orderId)?.id!=null){xt("commissions").click();return}if(P.id==="leave"){r();return}if(P.id==="commission"){let W=q.items[b];S(),s(W);return}if(P.id==="toolsFamily"&&(f=!0,x=!1),O.good!=null&&(g=+O.good),P.id==="makeTools"&&!ri&&!P.disabled){let W=Lo(q,g,1);if(!W.make||xt("shop").dataset.station!=="3")return;Bh(q,W.qty+" "+W.j.name,W.seconds,o,()=>{let J=Qe(q);y=Kv(q,g,1),y&&sr(n,g?60:45),e();let ie=J<5&&Qe(q)>=5||J<10&&Qe(q)>=10;(g!==0||!ie||!y||!l("nails",y))&&C()});return}if(P.id==="sellTools"&&(y=Yh(n,g,1),e(),o(740)),(P.id==="blueprint"||P.id==="newA")&&(x=!1),(["blueprint","newA","stock"].includes(P.id)||O.family!=null)&&(f=!1),P.id==="stock"&&(b=0,x=!0),O.family!=null&&(m=+O.family,v=p=0,x=!1),O.slot!=null&&(p=+O.slot,v=0),O.pattern!=null){w[m][p]=+O.pattern,E();let W=w[m].indexOf(0);W>=0&&(p=W,v=0)}if(O.tier!=null&&(v=+O.tier),O.stock!=null&&(b=+O.stock),P.id==="makeA"){if(xt("shop").dataset.station!=="3")return;let W=_();kv(q,m,w[m],n.signature,1,()=>{W&&delete W.draft,e()},W,T.get(m))&&F();return}if(P.id==="sellA"&&q.items[b]){let W=yo(q,b);n.silver+=W.value||5,y="Sold "+W.name+" \xB7 +"+(W.value||5)+" silver",b=Math.max(0,Math.min(b,q.items.length-1)),o(800),e()}O.pattern==null&&O.tier==null&&(xt("catalog").scrollTop=0),x&&["makeA","stock"].includes(P.id)&&window.innerWidth<=800&&window.scrollTo(0,0),(O.family!=null||O.stock!=null||["stock","makeA","sellA","blueprint","newA"].includes(P.id))&&a(),C()}}),document.addEventListener("keydown",U=>{U.key!=="Escape"||c||ri||d.hidden||document.querySelector("dialog[open]")||(U.preventDefault(),r())});function I(){return!!n.shop.pending.length&&n.shop.stamina>=Fh(n.shop)}function N(){ri||!I()||(M(),F())}function F(){let U=n.shop,P=U.pending[0],{id:O,stage:q}=P;c=!0,m=P.type,w[m]=[...P.parts],P.plan&&T.set(m,P.plan);let W=Co(n,P.commission?.orderId),J=(W?lr(W)+" \xB7 ":"")+Gt[m]+" \xB7 "+$r(U).slice(0,5)+" \xB7 "+P.challenges[q].minutes+" min \xB7 "+P.challenges[q].stamina+" stamina";function ie(){c=!1,b=p=v=0,x&&(w.forEach(G=>G.fill(0)),T.clear()),a(),C(),window.scrollTo(0,0)}function V(){c=!1,r()}if(q==="hammer"){Jv(P,J,G=>{if(!Pc(n,O,q,Oc,G,e))return ie();if(U.pending.length)return F();y="Materials spent",ie()},V);return}if(q==="quench"){a(),iy(u,J,P.challenges.quench,o,te=>(Pc(n,O,q,ry,te,e),y=U.pending.length?"Ready to grind":"Materials spent",U.pending.length&&P.plan?yh(P.results.quench.score)+" \xB7 "+y:y),()=>U.pending.length?F():ie(),V);let G=P.plan&&[wc(m,P.parts,P.plan,P.results.hammer),P.plan.values[1]];t({...$a(m,P.parts),...P.stamp,wear:.65,drawn:G});return}Fv(U,J,G=>{let te=U.xp;if(!Pv(n,O,G,e))return ie();if(U.pending.length)return F();x=!0,y=J+" \xB7 "+U.items[0].name+" \xB7 +"+(U.xp-te)+" XP",ie()},V)}function z(){Oh(n.shop,n.shop.pending[0]?.id,e)}return{open:M,close:S,image:A,resume:N,scrap:z,canResume:I,running:()=>c,refresh(){!d.hidden&&!xt("heat")&&C()}}}var ay=`<svg aria-hidden="true" class="defs" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <symbol id="book" viewBox="0 0 24 24">
      <path
        d="M12 6.4C9 4.5 5.8 4.3 2 5v14c3.7-.9 7-.7 10 1 3-1.7 6.3-1.9 10-1V5c-3.8-.7-7-.5-10 1.4V20M5 9q2-.5 4 .5M5 12q2-.5 4 .5M15 9.5q2-.95 4-.5M15 12.5q2-.95 4-.5"
      />
    </symbol>
    <symbol id="muted" viewBox="0 0 24 24">
      <path d="M11.5 4 6 9H2v6h4l5.5 5zM16.5 9.5l5 5m0-5-5 5" />
    </symbol>
    <symbol id="sound" viewBox="0 0 24 24">
      <path d="M11.5 4 6 9H2v6h4l5.5 5zM15.5 8q4 4 0 8M18.5 5q7 7 0 14" />
    </symbol>
    <symbol id="mail" viewBox="0 0 24 24">
      <rect x="2" y="5" width="20" height="14" rx="2" />
      <path d="m3 6 9 7 9-7M3 18l6-6m12 6-6-6" />
    </symbol>
    <symbol id="add" viewBox="0 0 24 24"><path d="M4.5 12h15M12 4.5v15" /></symbol>
    <symbol id="subtract" viewBox="0 0 24 24"><path d="M4.5 12h15" /></symbol>
    <symbol id="focus" viewBox="0 0 24 24">
      <circle cx="12" cy="12" r="7.3" />
      <path d="M12 1v4M12 19v4M1 12h4M19 12h4" />
      <circle cx="12" cy="12" r="2.3" fill="currentColor" stroke="none" />
    </symbol>
    <symbol id="close" viewBox="0 0 24 24"><path d="m5 5 14 14M19 5 5 19" /></symbol>
    <symbol id="pause" viewBox="0 0 24 24"><path d="M8 5v14m8-14v14" stroke-width="4" /></symbol>
    <symbol id="play" viewBox="0 0 24 24"><path d="m7 4 12 8-12 8z" fill="currentColor" /></symbol>
    <symbol id="skip" viewBox="0 0 24 24">
      <path d="m4 5 11 7-11 7z" fill="currentColor" />
      <path d="M19 5v14" stroke-width="2.8" />
    </symbol>
    <symbol id="next" viewBox="0 0 24 24"><path d="m8.5 5 7 7-7 7" /></symbol>
    <symbol id="pin" viewBox="0 0 24 24">
      <path d="M20 10c0 5-8 12-8 12s-8-7-8-12a8 8 0 1 1 16 0Z" />
      <circle cx="12" cy="10" r="3" />
    </symbol>
    <symbol id="corner" viewBox="0 0 66 66">
      <path
        d="M1 64V1H64M5 57V5H57M8 33Q8 8 33 8"
        fill="none"
        stroke="currentColor"
        stroke-width="1.2"
      />
      <path
        d="M8 8L20 13 13 20ZM10 28Q13 18 22 18 18 22 22 25 14 22 10 28M28 10Q18 13 18 22 22 18 25 22 22 14 28 10M5 37l3 5-3 6-3-6ZM37 5l5 3 6-3-6-3Z"
        fill="currentColor"
      />
    </symbol>
  </defs>
</svg>
<div id="game" aria-label="Makers Mark, interactive travel map">
  <div
    id="viewport"
    tabindex="0"
    autofocus
    aria-label="Map of the Twelve Kingdoms. Select a town to travel. Drag or use the arrow keys to pan, and plus or minus to zoom."
  >
    <div id="world">
      <img
        src="textures/kingdoms/england.webp"
        class="terrain"
        width="1586"
        height="992"
        alt=""
        draggable="false"
        fetchpriority="high"
      />
      <svg class="domains" viewBox="0 0 1586 992" preserveAspectRatio="none" aria-hidden="true">
        <defs>
          <clipPath id="shore">
            <path
              d="M420 0L450 18 440 35 472 24 484 53 451 90 449 117 478 108 505 132 477 141 450 112 372 131 349 116 320 144 261 205 207 234 191 265 255 234 272 244 301 233 277 262 305 301 277 338 214 352 175 381 126 369 64 412 26 416 39 434 84 425 62 443 102 435 131 454 95 464 83 500 98 500 30 550 95 529 139 501 160 513 194 492 202 468 242 498 198 511 230 539 188 587 242 567 250 590 296 586 324 600 327 618 375 628 414 594 447 595 462 547 508 513 482 542 461 585 419 610 386 668 347 690 272 665 234 670 211 717 183 711 173 745 116 747 100 788 55 811 49 857 0 913V992H79L115 958 174 942 219 918 243 951 277 935 303 870 380 837 471 862 497 900 540 848 600 866 634 845 689 853 723 831 754 834 775 812 811 815 857 854 879 886 910 843 999 819 1028 831 1092 845 1155 856 1171 820 1230 822 1254 789 1302 754 1366 742 1387 659 1358 642 1255 665 1189 655 1142 667 1172 631 1216 639 1186 615 1122 613 1108 639 1059 631 1114 624 1156 599 1252 618 1222 571 1269 565 1290 580 1336 554 1364 504 1393 474 1422 413 1423 371 1399 336 1362 298 1338 291 1297 259 1250 247 1198 242 1168 260 1151 300 1126 315 1094 305 1072 259 1102 242 1118 212 1105 168 1061 147 1110 163 1092 119 1065 78 1046 26 1070 13 1062 0Z M710 893L747 862 779 848 828 883 773 925 759 901Z M255 138L288 93 304 73 340 85 332 115 294 140Z"
            />
          </clipPath>
        </defs>
        <g id="realms" clip-path="url(#shore)"></g>
      </svg>
      <span class="beast leviathan" aria-hidden="true"></span>
      <span class="beast serpent" aria-hidden="true"></span>
      <svg class="geography" viewBox="0 0 1586 992" preserveAspectRatio="none" aria-hidden="true">
        <defs>
          <path id="northSea" d="M1128 213 Q1248 122 1395 152" />
          <path id="channel" d="M800 964 Q1010 956 1210 893" />
        </defs>
        <g class="seas">
          <text><textPath href="#northSea" startOffset="50%">North Sea</textPath></text>
          <text><textPath href="#channel" startOffset="50%">English Channel</textPath></text>
        </g>
        <g id="roads"></g>
        <g id="highlight"></g>
      </svg>
      <div id="towns"></div>
      <div id="traveler" role="img" aria-label="Your horse and wagon in Acworth">
        <div class="wagon"></div>
      </div>
    </div>
  </div>
  <div class="vignette"></div>
  <div class="page-border" aria-hidden="true"></div>
  <header class="mast">
    <div class="treasure shield"></div>
    <div class="wordmark">
      <h1>Makers Mark</h1>
      <div class="subtitle"><i></i>The Twelve Kingdoms<i></i></div>
    </div>
  </header>
  <div class="utilities" aria-label="Game controls">
    <button class="medal" id="openGifts" aria-label="Gifts and correspondence">
      <svg><use href="#mail" /></svg><span>Gifts</span>
    </button>
    <button class="medal" id="journalOpen" aria-label="Travel journal">
      <svg><use href="#book" /></svg>
    </button>
    <button class="medal" id="audio" aria-label="Play map music" aria-pressed="false">
      <svg><use href="#muted" /></svg>
    </button>
    <button class="medal" id="leaveMap" data-close aria-label="Back to workshop journal">
      <svg><use href="#close" /></svg>
    </button>
  </div>
  <div class="compass-wrap" aria-hidden="true">
    <div class="treasure compass"></div>
    <span>N</span><span>E</span><span>S</span><span>W</span>
  </div>
  <div class="map-tools" aria-label="Map controls">
    <button class="medal" id="out" aria-label="Zoom out">
      <svg><use href="#subtract" /></svg>
    </button>
    <button class="medal" id="center" aria-label="Find traveler">
      <svg><use href="#focus" /></svg>
    </button>
    <button class="medal" id="in" aria-label="Zoom in">
      <svg><use href="#add" /></svg>
    </button>
  </div>
  <section class="location-panel framed" aria-label="Your journey">
    <button id="atRest" aria-label="Choose a destination">
      <span class="treasure satchel"></span>
      <span class="location-text">
        <span class="eyebrow" id="restLabel">Current location</span>
        <span class="city" id="current">Acworth</span>
        <span class="flourish"></span>
        <span class="instruction" id="instruction">Select a town to travel</span>
      </span>
      <svg class="chevron"><use href="#next" /></svg>
    </button>
    <div id="onRoad" hidden>
      <div class="road-details">
        <div class="eyebrow" id="via"></div>
        <div class="city" id="target"></div>
        <div
          id="progress"
          role="progressbar"
          aria-label="Travel progress"
          aria-valuemin="0"
          aria-valuemax="100"
        >
          <i></i>
        </div>
        <div class="instruction" id="miles"></div>
      </div>
      <div class="journey-tools">
        <button class="medal" id="pauseJourney" aria-label="Pause">
          <svg><use href="#pause" /></svg>
        </button>
        <button class="medal" id="skipJourney" aria-label="Skip to arrival">
          <svg><use href="#skip" /></svg>
        </button>
      </div>
    </div>
  </section>
  <span id="announce" class="visually-hidden" role="status" aria-live="polite"></span>
</div>
<dialog id="journal" aria-labelledby="journalHeading" class="framed">
  <button class="medal" id="journalClose" aria-label="Close journal">
    <svg><use href="#close" /></svg>
  </button>
  <h2 id="journalHeading">Travel Journal</h2>
  <div class="flourish"></div>
  <nav aria-label="Travel journal pages">
    <button id="townIndex" aria-pressed="true">Kingdoms</button>
    <button id="logIndex" aria-pressed="false">Journeys</button>
  </nav>
  <div id="journalPage"></div>
  <div id="summary"></div>
</dialog>
`;var ly=`:host {
  --cream: #fff0c6;
  --gold: #e6bd72;
  --frame: #ac7940;
  --metal: linear-gradient(
    145deg,
    #8a531e,
    #ffdf8d 16%,
    #ad7229 31%,
    #ffe7a4 45%,
    #976123 58%,
    #c49b4c 74%,
    #fff1aa 90%,
    #774115
  );
  --leather:
    url(textures/kingdoms/grain.svg),
    radial-gradient(ellipse at 40% 10%, #2a3631, #172521 52%, #101714);
  --corner: max(25px, 2.2vmin + 12px);
  --control: clamp(44px, 5.35vmin, 56px);
  font:
    16px/1.2 Fell,
    Georgia,
    serif;
  color: var(--cream);
  background: #153a3b;
}
* {
  box-sizing: border-box;
}
[hidden] {
  display: none !important;
}
h1,
h2 {
  margin: 0;
}
:host {
  display: block;
  position: absolute;
  inset: 0;
  overflow: hidden;
  overscroll-behavior: none;
}
button {
  padding: 0;
  cursor: pointer;
  appearance: none;
  border: none;
  background: none;
  color: inherit;
  font: inherit;
  -webkit-tap-highlight-color: transparent;
  touch-action: manipulation;
}
button:disabled {
  cursor: default;
}
button:focus-visible {
  outline: 2px solid #fff3ae;
  outline-offset: 3px;
}
button svg {
  display: block;
  width: 1.5em;
  height: 1.5em;
  fill: none;
  stroke: currentColor;
  stroke-width: 1.8;
  stroke-linejoin: round;
  stroke-linecap: round;
}
.defs,
.visually-hidden {
  width: 0;
  height: 0;
  overflow: hidden;
  position: absolute;
}
#game,
#viewport,
.vignette,
.terrain,
.geography {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  overflow: hidden;
}
#game {
  isolation: isolate;
  user-select: none;
  -webkit-user-select: none;
}
#viewport {
  touch-action: none;
  cursor: grab;
  outline: none;
}
#viewport.dragging,
#viewport.dragging * {
  cursor: grabbing !important;
}
#world {
  position: absolute;
  left: 0;
  top: 0;
  transform-origin: 0 0;
  will-change: transform;
}
.terrain,
.geography {
  pointer-events: none;
}
.terrain {
  filter: saturate(0.9) brightness(1.015);
}
.seas,
.region {
  font-size: 37px;
  letter-spacing: 4px;
  font-style: italic;
  text-anchor: middle;
  fill: #f6e3b4;
  stroke: #134548;
  stroke-width: 3.5px;
  paint-order: stroke fill;
  filter: drop-shadow(0 2px 2px #02373b);
}
.region {
  font:
    700 31px Cinzel,
    serif;
  text-transform: uppercase;
  letter-spacing: 10px;
  fill: #432813;
  stroke: #ffdf9f;
  stroke-width: 3px;
  filter: drop-shadow(0 0 5px #fff1a2);
}
#roads,
#highlight {
  stroke-linecap: round;
  stroke-linejoin: round;
  fill: none;
}
.dirt {
  stroke: #f9d28c;
  stroke-width: 8;
  opacity: 0.8;
}
.track {
  stroke: #63341c;
  stroke-width: 3.8;
  stroke-dasharray: 5.5 8.5;
}
#highlight {
  filter: drop-shadow(0 0 4px #ffea64);
}
#highlight .dirt {
  stroke: #fff09e;
  stroke-width: 10;
  opacity: 1;
}
#highlight .track {
  stroke: #af2719;
  stroke-width: 5.2;
  stroke-dasharray: 6 8;
}
#highlight.tracing .track {
  animation: trail 1s linear infinite;
}
@keyframes trail {
  to {
    stroke-dashoffset: -28;
  }
}
/* Locations share one illustrated atlas. Each label and town is a single control. */
.town {
  position: absolute;
  width: var(--tw);
  height: var(--th);
  transform: translate(-50%, -100%);
  overflow: visible;
  outline: none;
  cursor: pointer;
  transition: filter 0.22s;
}
.town-inner {
  position: absolute;
  inset: 0;
  transition: transform 0.22s;
  transform-origin: 50% 90%;
}
.town-inner:before {
  content: '';
  position: absolute;
  inset: 81% -7% -16%;
  border-radius: 50%;
  background: radial-gradient(ellipse, #3d2915c9 10%, #613d259e 36%, transparent 69%);
  filter: blur(0.9em);
}
.sprite {
  background-image: url(textures/kingdoms/towns.webp);
  background-size: 400% 300%;
  background-position: var(--pos);
  display: block;
}
.town .sprite {
  position: absolute;
  inset: 0;
  transform: translateY(7%);
  filter: drop-shadow(0 2em 1.1em #3c211a88);
}
.ribbon {
  position: absolute;
  display: grid;
  place-items: center;
  top: 91%;
  left: 50%;
  transform: translateX(-50%);
  width: max-content;
  padding: 0 22em;
  white-space: nowrap;
  height: 43em;
  min-width: 110em;
  filter: drop-shadow(0 2.4em 1.4em #421f1280);
}
.ribbon svg {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  stroke: none;
  overflow: visible;
}
.ribbon b {
  position: relative;
  padding-top: 0.09em;
  font:
    400 max(23em, var(--minLabel)) / 0.95 Fell,
    Georgia,
    serif;
  color: #301809;
  -webkit-text-stroke: 0.025em currentColor;
  text-shadow: 0 1px 0.03em #fff5cb;
}
.town.here .ribbon b {
  color: #fff2c9;
  text-shadow: 0 0.05em 0.06em #490c05;
}
.town.here .ribbon {
  min-width: 143em;
}
.town.here {
  filter: drop-shadow(0 0 8em #ffe561);
}
.town.here .ribbon b {
  font-size: max(24em, var(--minLabel));
}
.town.here,
.town.over {
  z-index: 2;
}
.town.over .town-inner {
  transform: translateY(-4em) scale(1.07);
}
.town.over,
.town:focus-visible {
  filter: drop-shadow(0 0 5em #fff9cf) drop-shadow(0 0 9em #ffb01d);
}
.town:focus-visible .ribbon {
  outline: 3px solid #fff9cf;
  border-radius: 9em;
}
#world.moving .town {
  cursor: default;
}
.domains,
.beast {
  position: absolute;
  pointer-events: none;
}
.domains {
  top: calc(0px - var(--topInset));
  left: 0;
  width: 100%;
  height: calc(100% + var(--topInset));
}
#realms path {
  fill-opacity: 0.45;
  stroke: var(--ink);
  stroke-width: 4;
  stroke-linejoin: round;
  stroke-opacity: 0.48;
}
#realms polyline {
  fill: none;
  stroke: #51321ddd;
  stroke-width: 1.8;
  stroke-linecap: round;
  stroke-dasharray: 6 4;
}
.beast,
.wagon {
  background-image: url(textures/kingdoms/voyage.webp);
  background-size: 300% 100%;
}
.beast {
  aspect-ratio: 1;
  transform: translate(-50%, -50%);
  filter: drop-shadow(0 3em 1em #0c2a24a8) saturate(0.84);
}
.serpent {
  width: 11.3%;
  left: 92.7%;
  top: 56.5%;
  background-position: center;
}
.leviathan {
  width: 8.2%;
  left: 6.3%;
  top: 63%;
  background-position: right;
}
#traveler {
  position: absolute;
  width: 134em;
  height: 88em;
  z-index: 4;
  pointer-events: none;
  transform: translate(-50%, -100%);
}
#traveler:before {
  content: '';
  position: absolute;
  inset: -15% -10% -14%;
  background: radial-gradient(ellipse, #ffec99 10%, #ffe4a3ae 43%, transparent 71%);
}
#traveler:after {
  content: '';
  position: absolute;
  bottom: -7%;
  left: 2%;
  width: 96%;
  height: 16%;
  background: radial-gradient(ellipse, #3d1f0cca, transparent 71%);
}
.wagon {
  width: 100%;
  aspect-ratio: 1;
  position: absolute;
  bottom: -30%;
  background-position: left;
  z-index: 1;
  filter: drop-shadow(0 2em 1em #311500cc) drop-shadow(0 0 2em #fff1bb) drop-shadow(0 0 6em #ffe595);
}
.west .wagon {
  scale: -1 1;
}
.moving .wagon {
  animation: trot 0.45s ease-in-out infinite;
}
@keyframes trot {
  0%,
  100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-2em);
  }
}
@media (max-width: 550px) {
  .town .ribbon b,
  .town.here .ribbon b {
    font-size: clamp(13px, 22em, 17px);
  }
  .town .ribbon {
    padding-inline: 20em;
  }
  .city,
  #current {
    font-size: 22px;
  }
}
/* Edges of the sheet and game interface */
.vignette {
  pointer-events: none;
  background:
    radial-gradient(ellipse at 50% 50%, transparent 47%, #25120420 85%, #130c056e),
    radial-gradient(ellipse 451px 174px at 115px 45px, #0d241ff5, #101c16af 43%, transparent 80%);
  box-shadow: inset 0 0 27px 2px #1b130995;
}
.page-border {
  position: absolute;
  inset: 10px;
  pointer-events: none;
  box-shadow:
    0 0 0 1px #59391881,
    0 0 4px #3c250ddd,
    inset 0 0 0 1px #40200669;
  border: 1px solid #e1bb6fcf;
}
.page-border:before {
  content: '';
  position: absolute;
  inset: 3px;
  border: 1px solid #ffdc8977;
}
.ornament {
  position: absolute;
  top: 0;
  left: 0;
  pointer-events: none;
  width: 63px;
  height: 63px;
  color: #e9c377;
  filter: drop-shadow(1px 1px 1px #331607);
}
.ornament:nth-of-type(2) {
  left: auto;
  right: 0;
  transform: scaleX(-1);
}
.ornament:nth-of-type(3) {
  top: auto;
  bottom: 0;
  transform: scaleY(-1);
}
.ornament:nth-of-type(4) {
  top: auto;
  bottom: 0;
  left: auto;
  right: 0;
  transform: scale(-1);
}
.treasure {
  display: block;
  flex: none;
  width: 1em;
  height: 1em;
  background-image: url(textures/kingdoms/treasures.webp);
  background-size: 300% 100%;
  filter: drop-shadow(1px 4px 3px #180f0cc2);
}
.mast {
  display: flex;
  align-items: center;
  gap: 0.1em;
  position: absolute;
  top: calc(var(--corner) - 3px);
  left: calc(var(--corner) - 5px);
  font-size: clamp(78px, 10.2vmin, 110px);
  pointer-events: none;
}
.wordmark {
  position: relative;
  text-align: center;
  filter: drop-shadow(0 2px 1px #200d03) drop-shadow(0 0 7px #170e08f0);
}
h1 {
  font:
    400 0.59em/.98 Pirata,
    Georgia,
    serif;
  letter-spacing: 0.013em;
  background: linear-gradient(#fff6cb 23%, #ffe4a4 58%, #e8bb64 94%);
  background-clip: text;
  -webkit-background-clip: text;
  color: transparent;
}
.subtitle,
.eyebrow {
  font-family: Cinzel, Georgia, serif;
  letter-spacing: 0.14em;
  font-weight: 700;
  color: #eecd87;
  text-transform: uppercase;
}
.subtitle {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.64em;
  margin-top: 0.52em;
  font-size: 0.136em;
  letter-spacing: 0.13em;
  color: #ffe4a1;
}
.subtitle i {
  background: linear-gradient(to right, transparent, #d4a453 80%);
  height: 1px;
  flex: 1;
  position: relative;
}
.subtitle i:after,
.flourish:after {
  content: '';
  width: 5px;
  height: 5px;
  position: absolute;
  right: 0;
  top: 50%;
  transform: translate(0, -50%) rotate(45deg);
  background: #edc679;
}
.subtitle i:last-child {
  transform: scaleX(-1);
}
.utilities,
.map-tools {
  position: absolute;
  right: var(--corner);
  display: flex;
  gap: clamp(9px, 1.4vmin, 15px);
}
.utilities {
  top: var(--corner);
}
.map-tools {
  bottom: var(--corner);
}
.medal {
  position: relative;
  display: grid;
  place-items: center;
  background: var(--metal);
  width: var(--control);
  height: var(--control);
  font-size: calc(var(--control) * 0.35);
  border-radius: 50%;
  color: #ffe4a3;
  box-shadow:
    0 0 0 1.5px #402709,
    0 2px 1px 2px #1811098f,
    0 4px 9px #2312069e,
    inset 0 0 0 1px #f5dc8c;
  transition:
    filter 0.15s,
    transform 0.15s;
}
.medal:before {
  content: '';
  position: absolute;
  inset: 3px;
  border-radius: 50%;
  background: var(--leather);
  background-blend-mode: soft-light, normal;
  border: 1.5px solid #2d1909;
  box-shadow:
    0 0 0 1px #794818,
    inset 0 0 0 1px #b09350,
    inset 0 2px 7px #040e0d;
}
.medal svg {
  position: relative;
  filter: drop-shadow(0 1px 1px #0e110d);
}
.medal:active {
  transform: translateY(2px);
}
.medal:disabled svg {
  opacity: 0.45;
}
@media (hover: hover) {
  .medal:enabled:hover {
    filter: brightness(1.22);
  }
  .medal:enabled:hover:after,
  .medal:focus-visible:after {
    pointer-events: none;
    content: attr(aria-label);
    position: absolute;
    top: calc(100% + 10px);
    right: -3px;
    width: max-content;
    border-radius: 3px;
    background: #151e1bf5;
    color: #ffebbc;
    padding: 7px 12px;
    box-shadow:
      0 0 0 1px #cfac65,
      0 3px 10px #2417097d;
    font-size: 16px;
    animation: appear 0.15s both 0.35s;
  }
  .map-tools .medal:hover:after,
  .journey-tools .medal:hover:after {
    top: auto;
    bottom: calc(100% + 10px);
  }
}
@keyframes appear {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}
.compass-wrap {
  position: absolute;
  bottom: calc(var(--corner) + var(--control) + 42px);
  right: calc(var(--corner) + var(--control) * 1.7 + 12px);
  transform: translateX(50%);
  font-size: clamp(106px, 14vmin, 175px);
  pointer-events: none;
}
.compass {
  background-position: center;
}
.compass-wrap span {
  position: absolute;
  font:
    700 0.15em/1 Cinzel,
    Georgia,
    serif;
  transform: translate(-50%, -50%);
  color: #fff0bf;
  text-shadow:
    0 1px 2px #180c02,
    0 1px 4px #201602,
    0 0 7px #0a2422;
}
.compass-wrap span:nth-child(2) {
  left: 50%;
  top: -7%;
}
.compass-wrap span:nth-child(3) {
  left: 100%;
  top: 49%;
}
.compass-wrap span:nth-child(4) {
  left: 50%;
  top: 102%;
}
.compass-wrap span:nth-child(5) {
  left: 0;
  top: 49%;
}
.framed {
  background: var(--leather);
  background-blend-mode: soft-light, normal;
  box-shadow:
    0 0 0 1px #e4bc70,
    0 0 0 3px #4c2e12,
    0 0 0 4px #c09955,
    0 6px 17px 3px #170d05a8,
    inset 0 0 28px #100f07ab;
  border-radius: 4px;
  border: 1px solid #503217;
  color: var(--cream);
}
.framed:before {
  content: '';
  position: absolute;
  inset: 4px;
  pointer-events: none;
  border: 1px solid #ab894eab;
  border-radius: 2px;
}
.framed .ornament {
  width: 38px;
  height: 38px;
}
.location-panel {
  position: absolute;
  left: var(--corner);
  bottom: var(--corner);
  font-size: clamp(14px, 1.8vmin, 18px);
}
#atRest,
#onRoad {
  display: flex;
  align-items: center;
  position: relative;
  text-align: left;
  padding: 1.23em 1.16em 1.23em 0.98em;
  gap: 0.8em;
  min-height: 7.4em;
}
.satchel {
  background-position: right;
  width: 5.1em;
  height: 5.1em;
  transition: transform 0.25s;
}
.eyebrow {
  font-size: 0.704em;
  line-height: 1.4;
  display: block;
  white-space: nowrap;
}
.city {
  font:
    400 2.1em/1.18 Fell,
    Georgia,
    serif;
  display: block;
  letter-spacing: 0.012em;
  text-shadow: 0 2px 2px #0009;
  padding-top: 0.07em;
}
.instruction {
  font:
    italic 1.06em/1.2 Fell,
    Georgia,
    serif;
  color: #f7e5be;
  display: block;
  white-space: nowrap;
}
.flourish {
  position: relative;
  display: block;
  height: 1px;
  background: linear-gradient(to right, #85612b00, #c89a53 32%, #c89a53 68%, #85612b00);
  margin: 0.18em 0 0.51em;
}
.flourish:after {
  left: 50%;
  right: auto;
  transform: translate(-50%, -50%) rotate(45deg);
  outline: 2px solid #1a231b;
}
.chevron {
  width: 1em;
  height: 1.25em;
  color: #d9b467;
  transition: transform 0.25s;
}
#atRest:hover .chevron {
  transform: translateX(2px);
}
#atRest:hover .satchel {
  transform: rotate(-4deg) scale(1.04);
}
#onRoad {
  padding: 1.2em 1.45em;
  gap: 1.3em;
}
.road-details {
  min-width: 10.7em;
}
#progress {
  height: 6px;
  overflow: hidden;
  background: #12100a;
  border: 1px solid #9b763a;
  border-radius: 99px;
  margin: 0.23em 0 0.52em;
}
#progress i {
  display: block;
  width: 100%;
  height: 100%;
  transform: scaleX(0);
  transform-origin: left;
  background: linear-gradient(#ffe996, #bf831f);
}
.journey-tools {
  display: flex;
  gap: 0.65em;
  --control: 2.55em;
  font-size: 16px;
}
.journey-tools .medal {
  font-size: 14px;
  width: 2.9em;
  height: 2.9em;
}
/* Travel journal */
dialog {
  position: fixed;
  inset: 0;
  margin: auto;
  padding: 1.55em 1.4em 1.1em;
  width: min(456px, 91vw);
  max-height: 90dvh;
  overflow: visible;
  font-size: 17px;
}
dialog[open] {
  display: flex;
  flex-direction: column;
  animation: appear 0.18s;
}
dialog::backdrop {
  background: #13160ec2;
  backdrop-filter: blur(4px);
}
#journalClose {
  position: absolute;
  right: 16px;
  top: 16px;
  --control: 34px;
}
h2 {
  text-align: center;
  font:
    400 2.2em/1.2 Pirata,
    Fell,
    serif;
  color: #ffe3a4;
}
dialog .flourish {
  margin: 0.6em 1em;
}
dialog nav {
  display: flex;
  justify-content: space-around;
}
dialog nav button {
  flex: 1;
  padding: 0.83em 0;
  font:
    700 0.75em Cinzel,
    serif;
  text-transform: uppercase;
  letter-spacing: 0.12em;
  color: #cbbd9e;
  border-bottom: 1px solid #d3b36c60;
}
dialog nav button[aria-pressed='true'] {
  color: #ffde8a;
  border-color: #ffde8a;
  background: linear-gradient(transparent, #cb9b4c1a);
}
#journalPage {
  overflow-y: auto;
  scrollbar-width: thin;
  scrollbar-color: #98763e #1c261e;
  max-height: 55dvh;
  overscroll-behavior: contain;
}
.journal-row {
  display: flex;
  width: 100%;
  text-align: left;
  padding: 0.48em 0.65em;
  align-items: center;
  gap: 0.8em;
  border-bottom: 1px solid #d3b36c36;
}
.journal-row:enabled:hover,
.journal-row:focus-visible {
  background: #c392432e;
}
.journal-row:focus-visible {
  outline-offset: -2px;
}
.journal-row .sprite {
  width: 2.95em;
  height: 2.6em;
}
.journal-row .name {
  flex: 1;
  font-size: 1.16em;
}
.journal-row small {
  font-style: italic;
  color: #e6c17e;
  font-size: 0.93em;
}
.journal-row svg {
  color: var(--gold);
  width: 1em;
}
.log {
  padding: 0.95em 0.2em;
}
.log .name {
  font-size: 1.07em;
}
#summary {
  text-align: center;
  font:
    italic 1em Fell,
    serif;
  color: #e6ca8f;
  padding-top: 0.84em;
}
.empty {
  text-align: center;
  padding: 2em 1em;
  font-style: italic;
  line-height: 1.5;
}
@media (max-width: 960px), (max-height: 660px) {
  :host {
    --corner: 23px;
    --control: 40px;
  }
  .page-border {
    inset: 6px;
  }
  .mast {
    font-size: 68px;
  }
  .location-panel {
    font-size: 13.5px;
  }
  .compass-wrap {
    font-size: 86px;
    bottom: calc(var(--corner) + var(--control) + 26px);
  }
  .map-tools,
  .utilities {
    gap: 8px;
  }
  .vignette {
    background: radial-gradient(
      ellipse 335px 133px at 70px 25px,
      #0e241ef5,
      #101c16ad 43%,
      transparent 80%
    );
  }
}
@media (max-width: 700px), (max-height: 520px) {
  :host {
    --corner: 18px;
    --control: 38px;
  }
  .ornament {
    width: 38px;
    height: 38px;
  }
  .mast {
    font-size: 55px;
    gap: 0;
  }
  .mast h1 {
    font-size: 0.64em;
  }
  .subtitle {
    font-size: 0.15em;
  }
  .location-panel {
    font-size: 12.6px;
  }
  .compass-wrap {
    display: none;
  }
  .journey-tools .medal {
    font-size: 13px;
  }
  .utilities {
    gap: 6px;
  }
  #atRest,
  #onRoad {
    min-height: 0;
    gap: 8px;
    padding: 11px 14px;
  }
  .satchel {
    width: 4.7em;
    height: 4.7em;
  }
  .eyebrow {
    font-size: 10px;
  }
  .city {
    font-size: 25px;
  }
  .instruction {
    font-size: 15px;
  }
  #onRoad {
    gap: 12px;
  }
  .road-details {
    min-width: 125px;
  }
  .chevron {
    width: 12px;
  }
  dialog {
    font-size: 16px;
  }
  #journalClose {
    right: 11px;
    top: 12px;
  }
}
@media (max-width: 560px) and (orientation: portrait) {
  .map-tools {
    flex-direction: column-reverse;
    gap: 9px;
  }
  #atRest,
  #onRoad {
    padding: 15px;
  }
  .location-panel {
    left: 20px;
    bottom: 21px;
  }
  .map-tools {
    bottom: 22px;
  }
  .utilities {
    top: 23px;
  }
  .journey-tools .medal {
    font-size: 13px;
  }
  #current {
    font-size: 27px;
  }
  .vignette {
    background: linear-gradient(#10150ebd, transparent 15%, transparent 82%, #0d170e99);
    box-shadow: inset 0 0 20px #1a0f0a95;
  }
  .mast {
    font-size: clamp(45px, 13vw, 61px);
  }
  .mast h1 {
    font-size: 0.7em;
  }
  .mast .subtitle {
    font-size: 0.158em;
  }
}
@media (max-width: 375px) {
  :host {
    --control: 35px;
  }
  .mast {
    font-size: 44px;
  }
  .utilities {
    gap: 5px;
    top: 20px;
  }
  .location-panel {
    left: 17px;
  }
  .satchel {
    width: 3.45em;
    height: 3.45em;
  }
  #atRest,
  #onRoad {
    padding: 13px 11px;
  }
  #onRoad {
    gap: 6px;
  }
  .journey-tools {
    gap: 6px;
  }
  .journey-tools .medal {
    font-size: 12px;
  }
  .instruction {
    font-size: 14px;
  }
  .eyebrow {
    font-size: 9px;
  }
}
@media (max-height: 480px) {
  #atRest,
  #onRoad {
    padding: 9px 12px;
  }
  .city {
    font-size: 22px;
  }
  .satchel {
    height: 3.9em;
    width: 3.9em;
  }
  .eyebrow {
    font-size: 9px;
  }
  .instruction {
    font-size: 13px;
  }
  .mast {
    font-size: 48px;
  }
  dialog {
    padding: 10px 18px;
  }
  dialog h2 {
    font-size: 1.7em;
  }
  dialog .flourish {
    display: none;
  }
}
@media (prefers-reduced-motion: reduce) {
  *,
  *:before,
  *:after {
    transition: none !important;
    animation: none !important;
  }
}
.terrain {
  top: calc(0px - var(--topInset));
  height: calc(100% + var(--topInset));
}
.location-text {
  min-width: 9.85em;
}
@media (min-width: 961px) and (max-width: 1280px) {
  .mast {
    font-size: clamp(66px, 6.55vw, 80px);
  }
  .compass-wrap {
    font-size: min(11vmin, 118px);
    right: calc(var(--corner) + 7vw);
  }
}
@media (min-width: 701px) and (max-width: 960px) {
  .mast {
    font-size: clamp(57px, 7vw, 67px);
  }
  .map-tools {
    right: 20px;
  }
}
@media (max-width: 700px) {
  .location-text {
    min-width: 10.8em;
  }
}
@media (max-width: 375px) {
  .location-text {
    min-width: 10em;
  }
}
#viewport {
  overflow: clip;
}
@media (max-width: 960px) and (orientation: landscape) {
  .compass-wrap {
    display: none;
  }
  .mast {
    font-size: clamp(48px, 6.5vw, 62px);
  }
  .location-panel {
    font-size: 12.5px;
  }
  #atRest,
  #onRoad {
    padding: 12px;
    gap: 10px;
    min-height: 0;
  }
  .satchel {
    width: 4.3em;
    height: 4.3em;
  }
  .instruction {
    font-size: 14px;
  }
}
@media (max-aspect-ratio: 9/10) {
  .region {
    display: none;
  }
}
@media (max-width: 560px) and (orientation: portrait) {
  .seas text:last-child {
    display: none;
  }
}
@media (max-width: 350px) and (orientation: portrait) {
  .mast {
    font-size: 39px;
  }
  :host {
    --control: 33px;
  }
  .mast h1 {
    letter-spacing: normal;
  }
}
@media (max-height: 680px) and (orientation: portrait) {
  #atRest,
  #onRoad {
    padding: 9px 13px;
  }
  .satchel {
    width: 4em;
    height: 4em;
  }
  .location-panel .flourish {
    display: none;
  }
  .city,
  #current {
    font-size: 22px;
  }
  .location-panel {
    bottom: 14px;
  }
  .map-tools {
    bottom: 16px;
  }
}
@media (max-height: 720px) and (orientation: landscape) {
  #atRest,
  #onRoad {
    min-height: 0;
    padding: 10px 14px;
  }
  .location-panel {
    font-size: 12px;
    bottom: 19px;
  }
  .location-panel .instruction {
    font-size: 14px;
  }
  .location-panel .eyebrow {
    font-size: 10px;
  }
}
@media (max-height: 590px) and (orientation: landscape) {
  .location-panel .flourish,
  .satchel {
    display: none;
  }
  .location-panel .city {
    font-size: 19px;
  }
  .location-panel .instruction {
    font-size: 13px;
  }
  #atRest,
  #onRoad {
    padding: 9px 14px;
  }
}
#realms path[data-realm='Bastards Haven'] {
  fill-opacity: 0.56;
  stroke: #812122;
  stroke-width: 5;
}
.town .rebel-flag {
  position: absolute;
  left: 54%;
  top: -8%;
  width: 43%;
  height: auto;
  filter: drop-shadow(1px 1px 1px #25070799);
}
.town.rebel:not(.here) .ribbon svg {
  filter: brightness(0.28) saturate(0.5);
}
.town.rebel:not(.here) .ribbon b {
  color: #ffe7bb;
  text-shadow: 0 1px 2px #000;
}
.journal-row .rebel-note {
  display: block;
  color: #efa68e;
  font-size: 0.76em;
}

#openGifts {
  border-radius: 40px;
  width: auto;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5em;
  padding: 0 1.05em;
}
#openGifts::before {
  border-radius: 40px;
}
#openGifts span {
  position: relative;
  font:
    600 0.94em Cinzel,
    serif;
}
.post-office {
  position: absolute;
  transform: translate(-50%, -50%);
  width: 34em;
  height: 34em;
  min-width: 25px;
  min-height: 25px;
  display: grid;
  place-items: center;
  border: 1px solid #432609;
  outline: 1px solid #ffdb86;
  outline-offset: -2px;
  background: radial-gradient(#723925, #401b13);
  box-shadow: 0 2px 5px #291303ad;
  border-radius: 50%;
  color: #ffedb2;
  z-index: 3;
}
.post-office svg {
  width: 56%;
  height: 56%;
}
.post-office:focus-visible,
.post-office:hover {
  background: #a52d17;
  box-shadow: 0 0 8px 3px #ffe589;
}
.post-office.pending:after {
  content: '';
  position: absolute;
  top: -2px;
  right: -2px;
  width: 28%;
  height: 28%;
  border-radius: 50%;
  background: #fcce58;
  border: 1px solid #652b17;
}
@media (max-width: 740px) {
  #openGifts {
    width: var(--control);
    padding: 0;
  }
  #openGifts span {
    display: none;
  }
  #audio {
    position: absolute;
    right: 0;
    top: calc(var(--control) + 8px);
  }
  .post-office {
    min-width: 23px;
    min-height: 23px;
  }
}
@media (max-width: 560px) {
  #current,
  #target {
    font-size: clamp(18px, 5.6vw, 25px);
  }
  #onRoad {
    max-width: calc(100vw - 96px);
  }
  .road-details {
    min-width: 0;
    flex: 1;
  }
  .journey-tools {
    flex-shrink: 0;
  }
  .eyebrow {
    white-space: normal;
  }
  .journal-row {
    padding-inline: 0.25em;
    gap: 0.48em;
  }
  .journal-row .name {
    font-size: 1.05em;
  }
}
:host-context(.usingPad) button:focus {
  outline: 3px solid #fff3ae;
  outline-offset: -3px;
}
:host-context(.usingPad) *, :host-context(.usingPad) *::before,
:host-context(.usingPad) *::after, :host-context(.usingPad) dialog::backdrop {
  cursor:none !important;
}
`;var bi={Stanburh:[274,423,124,108,11],Oakhaven:[275,734,112,97,8],Eorlstan:[872,133,136,116,1],"Bastards Haven":[518,164,119,101,3],"Ashwold Keep":[759,310,128,106,2],Thorncastel:[1255,381,122,104,5],Dunstanmere:[1025,362,111,94,10],Thornburh:[719,528,118,101,4],Brackenford:[447,603,129,108,6],Acworth:[988,650,159,132,0],Hrafnaburh:[1233,740,116,100,7],Wulfhamstead:[701,754,124,107,9]},Bm=[["Bastards Haven","Stanburh",88,"C449 182 435 235 414 254 S353 267 357 314 S293 367 274 423"],["Stanburh","Brackenford",84,"C312 459 397 413 415 451 S442 470 464 509 Q483 534 447 603"],["Brackenford","Oakhaven",75,"C436 650 406 685 373 709 S313 693 275 734"],["Oakhaven","Wulfhamstead",128,"C298 795 393 795 421 768 S497 741 527 758 S605 797 641 774 Q679 755 701 754"],["Bastards Haven","Eorlstan",100,"C568 160 570 109 627 115 S686 136 714 118 S786 93 810 114 Q842 136 872 133"],["Eorlstan","Ashwold Keep",88,"C853 206 807 195 814 232 S773 274 759 310"],["Bastards Haven","Ashwold Keep",94,"C570 162 586 227 633 222 S671 270 714 281 Q744 291 759 310"],["Bastards Haven","Brackenford",159,"C541 248 511 272 536 318 S555 382 521 413 S499 471 477 497 S455 546 447 603"],["Ashwold Keep","Thornburh",98,"C774 372 709 372 726 422 S694 470 719 528"],["Ashwold Keep","Dunstanmere",89,"C838 328 846 290 885 309 S917 353 956 348 S994 366 1025 362"],["Dunstanmere","Thorncastel",64,"C1073 382 1091 426 1133 407 S1189 393 1255 381"],["Dunstanmere","Acworth",58,"C1020 432 938 394 931 454 S879 524 907 560 S946 607 988 650"],["Thorncastel","Acworth",114,"C1254 435 1200 439 1195 479 S1119 504 1104 553 S1041 620 988 650"],["Brackenford","Thornburh",73,"C495 586 513 529 565 548 S650 499 719 528"],["Thornburh","Acworth",60,"C752 571 766 551 803 558 S838 620 882 624 S936 659 988 650"],["Thornburh","Wulfhamstead",64,"C718 577 661 602 684 651 S677 707 701 754"],["Brackenford","Wulfhamstead",78,"C470 667 537 641 547 681 S593 688 621 720 S666 742 701 754"],["Wulfhamstead","Acworth",68,"C736 747 793 772 820 727 S896 734 930 681 Q957 663 988 650"],["Acworth","Hrafnaburh",61,"C1055 650 1048 703 1102 697 S1154 755 1233 740"]],Ya="Bastards Haven",Is=Object.keys(bi),Nm=new Map(Is.map(n=>[n,[]]));Bm.forEach(([n,e,t],i)=>{Nm.get(n).push({to:e,miles:t,index:i,reverse:!1}),Nm.get(e).push({to:n,miles:t,index:i,reverse:!0})});function cy(n,e){let t=new Set(Is),i=new Map;for(i.set(n,{miles:0,legs:[]});t.size;){let r,s=1/0;for(let a of t){let l=i.get(a)?.miles??1/0;l<s&&(r=a,s=l)}if(!r)break;let o=i.get(r);if(r===e)return o;t.delete(r);for(let a of Nm.get(r)){let l=o.miles+a.miles;l<(i.get(a.to)?.miles??1/0)&&i.set(a.to,{miles:l,legs:[...o.legs,a]})}}throw new Error("Unreachable kingdom: "+e)}var Um={"Bastards Haven":["#531f38","a b e f h g"],Eorlstan:["#4b92d5","b c r d e"],Stanburh:["#9473ca","g h k l m n"],"Ashwold Keep":["#f8ad21","e d i j k h f"],Dunstanmere:["#aa68bc","d r s t u j i"],Thorncastel:["#26ad76","r A B J C s"],Brackenford:["#20a09c","l k j o p q v m"],Thornburh:["#76b849","j u w x p o"],Acworth:["#e2464d","u t s C D E F x w"],Oakhaven:["#e8803c","n m v q G H"],Wulfhamstead:["#daa128","q p x F I G"],Hrafnaburh:["#6465c9","E D C J K I F"]},dy={a:[0,-20],b:[698,-20],c:[1170,-20],d:[931,209],e:[689,203],f:[636,263],g:[-10,226],h:[538,294],i:[888,280],j:[822,423],k:[572,399],l:[445,434],m:[409,628],n:[-10,613],o:[576,501],p:[605,634],q:[496,703],r:[1125,174],s:[1134,493],t:[1027,458],u:[892,480],v:[441,677],w:[828,554],x:[797,641],A:[1596,160],B:[1596,549],C:[1171,620],D:[1150,643],E:[1101,670],F:[889,721],G:[464,1012],H:[-10,1012],I:[1002,1012],J:[1596,601],K:[1596,1012]};function uy(n){let e="http://www.w3.org/2000/svg",t=new Map;function i(r,s){if(r>s)return i(s,r).slice().reverse();let o=r+s;if(!t.has(o)){let l=function([c,d],[u,h]){if(Math.hypot(u-c,h-d)<10)return[[c,d],[u,h]];a=a*16807%2147483647;let f=(a/2147483647-.5)*.28,g=[(c+u)/2+(h-d)*f,(d+h)/2-(u-c)*f];return[...l([c,d],g).slice(0,-1),...l(g,[u,h])]},a=r.charCodeAt(0)*5569+s.charCodeAt(0)*5791;t.set(o,l(dy[r],dy[s]))}return t.get(o)}for(let[r,[s,o]]of Object.entries(Um)){let a=o.split(" "),l=a.flatMap((d,u)=>i(d,a[(u+1)%a.length]).slice(0,-1)),c=document.createElementNS(e,"path");c.setAttribute("d","M"+l.map(d=>d.map(u=>u.toFixed(1)).join(" ")).join("L")+"Z"),c.setAttribute("fill",s),c.style.setProperty("--ink",s),c.dataset.realm=r,n.append(c)}for(let r of t.values()){let s=document.createElementNS(e,"polyline");s.setAttribute("points",r.map(o=>o.join(",")).join(" ")),n.append(s)}}var hy=(n,e)=>{let t="shade"+n.replaceAll(" ",""),i=e?["#54100c","#a72317","#c63c25","#7b1610","#ffdf88","#761d10"]:["#8a4b22","#e7b773","#ffebbe","#cf8943","#633116","#c48d4c"];return`<svg viewBox="0 0 160 45" preserveAspectRatio="none" aria-hidden="true">
 <defs><linearGradient id="${t}" x1="0" x2="0" y1="0" y2="1">
 <stop stop-color="${i[3]}"/><stop offset=".11" stop-color="${i[2]}"/><stop offset=".29" stop-color="${i[e?1:2]}"/><stop offset=".8" stop-color="${i[1]}"/><stop offset="1" stop-color="${i[3]}"/></linearGradient></defs>
 <g stroke="#492610" stroke-width="1.65" stroke-linejoin="round">
 <path fill="${i[5]}" d="M23 14 2 10 8 25 1 40 24 38 28 21ZM137 14 158 10 152 25 159 40 136 38 132 21Z"/>
 <path fill="${i[0]}" d="m12 37 11 6 4-10m121 4-11 6-4-10"/>
 <path fill="url(#${t})" d="M12 5Q80 1 148 5Q143 21 148 37Q83 34 12 37Q17 21 12 5Z"/>
 </g><path d="M15 7Q80 3 145 7M15 35Q80 32 145 35" fill="none" stroke="${i[4]}" stroke-width="1" opacity=".8"/>
 </svg>`};function fy(n,e){let t,i,r=!1,s;function o(h,f,g=.13,x=1.7){if(!r)return;let m=t.currentTime+f;[1,2,3,4].forEach((p,b)=>{let v=t.createOscillator(),y=t.createGain();v.frequency.value=h*p,v.type="sine",y.gain.setValueAtTime(1e-5,m),y.gain.exponentialRampToValueAtTime(g/[1,3,5,12][b],m+.012),y.gain.exponentialRampToValueAtTime(1e-5,m+x/(b*.7+1)),v.connect(y),y.connect(i),v.start(m),v.stop(m+x+.06)})}function a(){[293.66,440].forEach((h,f)=>o(h,f*.14))}function l(){[392,493.88,587.33,784].forEach((h,f)=>o(h,f*.14))}let c=0,d=[[146.83,293.66,440,392,329.63,293.66,220,246.94],[130.81,261.63,329.63,392,523.25,392,329.63,261.63],[98,196,293.66,392,493.88,392,293.66,246.94],[110,220,329.63,440,392,329.63,293.66,220],[146.83,293.66,440,587.33,659.26,587.33,493.88,440],[130.81,261.63,392,523.25,493.88,392,329.63,261.63],[110,220,329.63,392,440,329.63,261.63,246.94],[146.83,220,293.66,369.99,440,293.66,0,0]];function u(){d[c++%d.length].forEach((h,f)=>{h&&o(h,f*.51,f===0?.125:.075,f===0?3.6:2.1)}),s=setTimeout(u,4080)}return n.onclick=async()=>{t||(t=new AudioContext,i=t.createGain(),i.connect(t.destination)),await t.resume(),n.isConnected&&(r=!r,i.gain.setTargetAtTime(r?.75:0,t.currentTime,.045),r?u():clearTimeout(s),e(n,r?"Mute map music":"Play map music",r?"sound":"muted"),n.setAttribute("aria-pressed",String(r)))},{playDeparture:a,playArrival:l,close(){clearTimeout(s),t?.close()}}}function py(n,{state:e,save:t,close:i,post:r,openPost:s,visitNell:o}){let a=n.attachShadow({mode:"open"});a.innerHTML="<style>"+ly+"</style>"+ay;let l=Z=>a.getElementById(Z),c=new AbortController,d=(Z,ve)=>window.addEventListener(Z,ve,{signal:c.signal}),u="http://www.w3.org/2000/svg",h=1586,f=992,g=(Z,ve,Ie)=>Math.min(Ie,Math.max(Z,ve)),x=Z=>Z*Z*(3-2*Z),m=matchMedia("(prefers-reduced-motion: reduce)"),p=l("world"),b=l("viewport"),v=l("traveler"),y=l("journal"),w=Z=>'<svg aria-hidden="true"><use href="#'+Z+'"/></svg>',T=(Z,ve,Ie)=>{Z.setAttribute("aria-label",ve),Z.querySelector("use").setAttribute("href","#"+Ie)};a.querySelectorAll(".page-border,.framed").forEach(Z=>{Z.insertAdjacentHTML("beforeend",'<svg class="ornament" aria-hidden="true"><use href="#corner"/></svg>'.repeat(4))});let S=fy(l("audio"),T);uy(l("realms"));let A={},M=[],_=new Set(["Acworth"]),E="Acworth",C=null,I=null,N=Z=>cy(E,Z);function F(Z,ve){M.push({from:E,stops:ve.legs.map(Ie=>Ie.to),miles:ve.miles});for(let Ie of ve.legs)_.add(Ie.to);E=Z}let z=e.travel?.destinations,U=Array.isArray(z)?z.filter(Z=>Is.includes(Z)):[];for(let Z of U)F(Z,N(Z));let P=yi.find(Z=>Z.patron==="nell"),O=E===P.kingdom&&e.travel?.pendingVisit===E;l("current").textContent=E,l("restLabel").textContent=E===Ya?"Rebel territory":"Current location",v.setAttribute("aria-label","Your horse and wagon in "+E);function q(){e.travel={destinations:U},O&&(e.travel.pendingVisit=E),C&&(e.travel.underway={target:C.dest,progress:C.elapsed/C.duration,paused:C.paused&&!Te}),t()}let W=!1,J=0,ie=(Z,ve,Ie)=>{Z.style.left=ve/h*100+"%",Z.style.top=Ie/f*100+"%"},V=Z=>"--pos:"+bi[Z][4]%4/3*100+"% "+Math.floor(bi[Z][4]/4)*50+"%",G=(Z,ve)=>{let Ie=A[Z];Ie.classList.toggle("here",ve),Ie.querySelector(".ribbon").innerHTML=hy(Z,ve)+"<b>"+Z+"</b>",Ie.setAttribute("aria-label",ve?Z===P.kingdom?Z+", current location. Visit "+P.contact:Z+", current location. Open travel journal":"Travel to "+Z)};for(let Z of Is){let[ve,Ie,He,Je]=bi[Z],Ve=A[Z]=document.createElement("button");Ve.className="town",Ve.style.cssText="--tw:"+He+"em;--th:"+Je+"em;"+V(Z),ie(Ve,ve,Ie),Ve.innerHTML='<span class="town-inner"><span class="sprite"></span><span class="ribbon"></span></span>',Z===Ya&&(Ve.classList.add("rebel"),Ve.title="Bastards Haven \xB7 Rebel territory",Ve.querySelector(".town-inner").insertAdjacentHTML("beforeend",`<svg class="rebel-flag" viewBox="0 0 54 47" aria-hidden="true">
   <path d="M4 45V4" stroke="#422714" stroke-width="3"/>
   <circle cx="4" cy="4" r="3" fill="#f4cc70" stroke="#492913"/>
   <path d="M5 6C20 0 31 16 52 7L41 18L50 25Q38 23 32 29C22 29 16 21 5 26Z" fill="#191617" stroke="#d9ae68" stroke-width="1.3"/>
   <path d="M13 10L29 24M14 23L28 11" stroke="#fbe3a8" stroke-width="3"/>
  </svg>`)),G(Z,Z===E),l("towns").append(Ve),Ve.addEventListener("pointerenter",ht=>{ht.pointerType==="mouse"&&!R.size&&!W&&Le(Z)}),Ve.addEventListener("pointermove",ht=>{ht.pointerType==="mouse"&&!R.size&&!W&&I!==Z&&Le(Z)}),Ve.addEventListener("pointerleave",()=>{I===Z&&Le(null)}),Ve.addEventListener("focus",()=>{(Ve.matches(":focus-visible")||document.body.classList.contains("usingPad"))&&!C&&(Ce(Z),Le(Z))}),Ve.addEventListener("blur",()=>{I===Z&&Le(null)}),Ve.addEventListener("click",ht=>{C||performance.now()<J||ht.detail>1||(Z===E&&Z===P.kingdom?tt():Z===E?lt(!1):pe(Z))})}function te(Z,ve){let Ie;for(let He of["dirt","track"])Ie=document.createElementNS(u,"path"),Ie.setAttribute("d",ve),Ie.setAttribute("class",He),Z.append(Ie);return Ie}let se=Bm.map(([Z,ve,,Ie])=>{let[He,Je]=bi[Z],Ve="M"+He+" "+Je+Ie,ht=te(l("roads"),Ve);return{a:Z,b:ve,d:Ve,line:ht,length:ht.getTotalLength()}});function _e(Z){l("highlight").replaceChildren();for(let ve of Z?.legs||[])te(l("highlight"),se[ve.index].d)}function Le(Z){if(C)return;I&&A[I].classList.remove("over"),I=Z===E?null:Z,I&&A[I].classList.add("over");let ve=I?N(I):null;_e(ve),l("instruction").textContent=ve?(I===Ya?"Rebel territory":I)+" \xB7 "+ve.miles+" miles":"Select a town to travel"}let we,Re,Ae,Y,k=0,de,K=1,ae=0,X=0,ee,oe={x:0,y:0},L=!0,R=new Map,j,le,B,$=()=>we>=Re*1.17;function fe(Z,ve,Ie){K=g(Ie,1,3.5),ae=g(Z,we-Ae*K,0),X=g(ve,Re-(Y+k)*K,0),p.style.transform="translate3d("+ae+"px,"+(X+k*K)+"px,0) scale("+K+")",l("out").disabled=K<=1.001,l("in").disabled=K>=3.499}function me(Z,ve,Ie,He=300){cancelAnimationFrame(ee);let Je=performance.now(),Ve=ae,ht=X,Ut=K;Z=g(Z,we-Ae*Ie,0),ve=g(ve,Re-(Y+k)*Ie,0);function sn(Si){let Zn=He&&!m.matches?x(g((Si-Je)/He,0,1)):1;fe(Ve+(Z-Ve)*Zn,ht+(ve-ht)*Zn,Ut+(Ie-Ut)*Zn),Zn<1&&(ee=requestAnimationFrame(sn))}sn(Je)}function xe(Z,ve,Ie=K,He=300){me(we/2-Z*Ae/h*Ie,Re/2-(k+ve*Y/f)*Ie,Ie,He)}function Ce(Z,ve=K,Ie=300){let[He,Je]=bi[Z];xe(He+(Z==="Eorlstan"||Z==="Bastards Haven"?25:0),Je-50,ve,Ie)}function he(Z){let[ve,Ie,,He]=bi[Z],Je=de*h/Ae,Ve=de*f/Y;return Ie<(He*.8+118)*Ve||Z==="Eorlstan"||Z==="Bastards Haven"?{x:ve+123*Je,y:Ie-6*Ve}:Z==="Thornburh"||Z==="Wulfhamstead"?{x:ve-22*Je,y:Ie-He*.8*Ve}:{x:ve,y:Ie-He*.9*Ve}}function Se(Z,ve){oe={x:Z,y:ve},ie(v,Z,ve)}function Pe(){let Z=he(E);Se(Z.x,Z.y)}function ke(Z=!1){let ve=we?[(we/2-ae)*h/(Ae*K),(Re/2-X-k*K)*f/(Y*K)]:null;we=b.clientWidth,Re=b.clientHeight;let Ie=we/Re,He=Ie<.7;k=Ie<1.2?Math.min(61,Math.max(38,Re*.063)):0;let Ve=He?Math.min(Re*1.5,we*2.98):Math.min(Re*1.26,we*1.53);Ae=Math.max(we,Ve,Math.min(860,we*1.81)),Y=Math.max(Re,Ae/2.01,530)-k,p.style.setProperty("--topInset",k+"px"),de=Math.min(Y/f*1.09,Ae/h*1.13,(Y/f+Ae/h)/2),p.style.width=Ae+"px",p.style.height=Y+"px",p.style.fontSize=de+"px",p.style.setProperty("--minLabel",Math.min(17,31*de)+"px"),kt(),C?C.paused&&Be(C.elapsed/C.duration):Pe(),Z&&E!=="Acworth"?Ce(E,1,0):Z||!ve||K===1&&E==="Acworth"&&!C?xe($()?h/2:He?873:852,480,1,0):xe(...ve,K,0)}function be(Z,ve,Ie,He=220){Le(null);let Je=g(Ie,1,3.5);me(Z-(Z-ae)*Je/K,ve-(ve-X)*Je/K,Je,He)}function Ke(){L=!0,C?xe(oe.x,oe.y-50):Ce(E)}l("in").onclick=()=>be(we/2,Re/2,K*1.33),l("out").onclick=()=>be(we/2,Re/2,K/1.33),l("center").onclick=Ke,vi.set(a,Z=>{if(!Z)return;let{rx:ve,ry:Ie,lt:He,rt:Je,dt:Ve}=Z;!ve&&!Ie&&!He&&!Je||(C&&(L=!1),cancelAnimationFrame(ee),(He||Je)&&be(we/2,Re/2,K*Math.exp((Je-He)*Ve),0),(ve||Ie)&&fe(ae-ve*560*Ve,X-Ie*560*Ve,K))}),b.addEventListener("wheel",Z=>{if(Z.ctrlKey||Z.deltaY){Z.preventDefault();let ve=Z.deltaY*(Z.deltaMode?18:1);be(Z.clientX,Z.clientY,K*Math.exp(-ve*.002),0),C&&(L=!1)}},{passive:!1}),b.addEventListener("dblclick",Z=>{Z.target.closest("button")||be(Z.clientX,Z.clientY,K>1.5?1:2)});let We=(Z,ve)=>Math.hypot(Z.x-ve.x,Z.y-ve.y);function rt(){let[Z,ve]=R.values();return{x:(Z.x+ve.x)/2,y:(Z.y+ve.y)/2,d:Math.max(1,We(Z,ve))}}b.addEventListener("pointerdown",Z=>{Z.button===0&&(cancelAnimationFrame(ee),R.set(Z.pointerId,{x:Z.clientX,y:Z.clientY}),R.size===1?(B=!1,j={x:Z.clientX,y:Z.clientY,tx:ae,ty:X}):R.size===2&&(le={...rt(),tx:ae,ty:X,zoom:K},B=!0))}),d("pointermove",Z=>{if(Z.pointerType==="mouse"&&(W=!1),!R.has(Z.pointerId))return;let ve={x:Z.clientX,y:Z.clientY};if(R.set(Z.pointerId,ve),!(!B&&We(ve,j)<5))if(B=!0,L=!1,Le(null),b.classList.add("dragging"),R.size>=2){let{d:Ie,x:He,y:Je}=rt(),Ve=le,ht=g(Ve.zoom*Ie/Ve.d,1,3.5);fe(He-(Ve.x-Ve.tx)*ht/Ve.zoom,Je-(Ve.y-Ve.ty)*ht/Ve.zoom,ht)}else fe(j.tx+ve.x-j.x,j.ty+ve.y-j.y,K)});function Q(Z){R.delete(Z.pointerId)&&(R.size===1&&(j={...[...R.values()][0],tx:ae,ty:X}),R.size===0&&b.classList.remove("dragging"),B&&(J=performance.now()+120))}d("pointerup",Q),d("pointercancel",Q),d("resize",()=>ke()),a.addEventListener("keydown",Z=>{if(y.open||Z.ctrlKey||Z.altKey||Z.metaKey)return;let ve={ArrowLeft:[95,0],ArrowUp:[0,95],ArrowRight:[-95,0],ArrowDown:[0,-95]};if(Z.key in ve){Z.preventDefault(),L=!1;let[Ie,He]=ve[Z.key];me(ae+Ie,X+He,K,110)}(Z.key==="+"||Z.key==="=")&&l("in").click(),Z.key==="-"&&l("out").click(),(Z.key==="0"||Z.key==="Home")&&(Z.preventDefault(),Ce(E,1)),Z.key===" "&&C&&!Z.target.closest("button")&&(Z.preventDefault(),Ne())});let De;function pe(Z,ve){if(C||Z===E)return;let Ie=N(Z);clearTimeout(De),Le(null),_e(Ie),[...l("highlight").querySelectorAll(".track")].forEach((Ut,sn)=>{Ie.legs[sn].reverse&&(Ut.style.animationDirection="reverse")}),l("highlight").classList.add("tracing");let He=m.matches?950:Math.min(14500,2200+Ie.miles*36),Je=Number.isFinite(ve?.progress)?g(ve.progress,0,1):0;C={...Ie,dest:Z,duration:He,elapsed:Je*He,paused:!1,last:0},L=!0,W=!0,G(E,!1);for(let Ut of Object.values(A))Ut.disabled=!0;p.classList.add("moving"),l("atRest").hidden=!0,l("onRoad").hidden=!1,l("target").textContent=Z,l("via").textContent="Traveling to",l("announce").textContent="Traveling from "+E+" to "+Z+", "+Ie.miles+" miles.",v.setAttribute("aria-label","Traveling to "+Z),T(l("pauseJourney"),"Pause","pause");let[Ve,ht]=bi[E];(Ve/h*Ae*K+ae<40||Ve/h*Ae*K+ae>we-40||(k+ht/f*Y)*K+X<60||(k+ht/f*Y)*K+X>Re-65)&&Ce(E,1,0),b.focus({preventScroll:!0}),ve||S.playDeparture(),Be(Je),ve?.paused?Ne(!1):C.frame=requestAnimationFrame(ye),ve||q()}function ye(Z){if(!C||C.paused)return;C.last&&(C.elapsed+=Math.min(80,Z-C.last)),C.last=Z;let ve=Math.min(1,C.elapsed/C.duration);Be(ve),ve>=1?Ct():C.frame=requestAnimationFrame(ye)}function Be(Z){let ve=C,Ie=g(460/ve.duration,.035,.12),He=g((Z-Ie)/(1-2*Ie),0,1),Je=He*ve.miles,Ve=Je,ht;for(ht of ve.legs){if(Ve<=ht.miles||ht.to===ve.dest)break;Ve-=ht.miles}let Ut=g(Ve/ht.miles,0,1),sn=se[ht.index];v.classList.toggle("west",bi[ht.to][0]<bi[ht.reverse?sn.b:sn.a][0]);let{x:Si,y:Zn}=sn.line.getPointAtLength((ht.reverse?1-Ut:Ut)*sn.length);if(Z<Ie||Z>1-Ie){let ce=he(Z<Ie?E:ve.dest),ue=x(g(Math.min(Z,1-Z)/Ie,0,1));Si=ce.x+(Si-ce.x)*ue,Zn=ce.y+(Zn-ce.y)*ue}if(m.matches||Se(Si,Zn),L&&!m.matches){let ce=Si*Ae/h*K+ae,ue=(k+Zn*Y/f)*K+X,re=Math.min(140*K,we*.32),Ee=Math.min(118*de*K+40,Re*.36),Ue=Math.min(170,Re*.32),ze=ce-g(ce,re,we-re),Ge=ue-g(ue,Ee,Re-Ue);(ze||Ge)&&(cancelAnimationFrame(ee),fe(ae-ze,X-Ge,K))}l("progress").firstElementChild.style.transform="scaleX("+He+")",l("progress").setAttribute("aria-valuenow",Math.round(He*100));let D=Math.max(0,Math.ceil(ve.miles-Je)),ne=D+(D===1?" mile left":" miles left");l("miles").textContent!==ne&&(l("miles").textContent=ne)}function Ne(Z=!0){if(!C)return;C.paused=!C.paused,v.firstElementChild.style.animationPlayState=C.paused?"paused":"running";let ve=C.paused;T(l("pauseJourney"),ve?"Resume":"Pause",ve?"play":"pause"),l("via").textContent=ve?"Paused en route to":"Traveling to",l("highlight").classList.toggle("tracing",!ve),ve?cancelAnimationFrame(C.frame):(C.last=0,C.frame=requestAnimationFrame(ye)),Z&&q()}function tt(){o(P,A[E],()=>{O&&(O=!1,q())},()=>Rn(P))}function Ct(){if(C){cancelAnimationFrame(C.frame),F(C.dest,C),U.push(E),C=null,O=E===P.kingdom,q(),l("highlight").classList.remove("tracing"),_e(null),G(E,!0),p.classList.remove("moving"),v.firstElementChild.style.animationPlayState="running",Pe();for(let Z of Object.values(A))Z.disabled=!1;l("atRest").hidden=!1,l("onRoad").hidden=!0,l("current").textContent=E,l("restLabel").textContent="Arrived in",l("announce").textContent="You have arrived in "+E,v.setAttribute("aria-label","Your horse and wagon in "+E),De=setTimeout(()=>l("restLabel").textContent=E===Ya?"Rebel territory":"Current location",3e3),(!$()||K>1||Y+k>Re)&&Ce(E,K,380),S.playArrival(),O&&tt()}}l("pauseJourney").onclick=()=>Ne(),l("skipJourney").onclick=Ct;function ge(Z){l("townIndex").setAttribute("aria-pressed",String(!Z)),l("logIndex").setAttribute("aria-pressed",String(Z)),l("summary").textContent=_.size+" of "+Is.length+" kingdoms visited   \xB7   "+M.reduce((Ie,He)=>Ie+He.miles,0)+" miles traveled";let ve=l("journalPage");if(ve.replaceChildren(),Z){M.length||(ve.innerHTML='<div class="empty">Your journey begins in '+E+".<br>Choose a town to take to the road.</div>");for(let Ie of M.slice().reverse()){let He=document.createElement("div");He.className="journal-row log",He.innerHTML=w("pin")+'<span class="name">'+[Ie.from,...Ie.stops].join(" \u2192 ")+"</span><small>"+Ie.miles+" mi</small>",ve.append(He)}}else{let Ie=Is.map(He=>({name:He,miles:N(He).miles})).sort((He,Je)=>He.miles-Je.miles);for(let{name:He,miles:Je}of Ie){let Ve=document.createElement("button");Ve.className="journal-row",Ve.style.borderLeft="4px solid "+Um[He][0],Ve.innerHTML='<span class="sprite" style="'+V(He)+'"></span><span class="name">'+He+(He===Ya?'<small class="rebel-note">Rebel territory</small>':"")+"</span><small>"+(Je?Je+" mi":"You are here")+"</small>"+w(Je?"next":"pin"),C&&(Ve.disabled=!0),Ve.setAttribute("aria-label",Je?"Travel to "+He+", "+Je+" miles":"Find "+He),Ve.onclick=()=>{y.close(),Je?pe(He):Ke()},ve.append(Ve)}}ve.scrollTop=0}let Te=!1;function Oe(){Le(null),Te=C&&!C.paused,Te&&Ne(!1)}function lt(Z){Oe(),ge(Z),y.showModal()}function st(){Te&&C?.paused&&Ne(!1),Te=!1}y.addEventListener("close",st),y.addEventListener("click",Z=>{if(Z.target!==y)return;let ve=y.getBoundingClientRect();(Z.clientX<ve.left||Z.clientX>ve.right||Z.clientY<ve.top||Z.clientY>ve.bottom)&&y.close()}),l("journalClose").onclick=()=>y.close(),l("journalOpen").onclick=()=>lt(!0),l("atRest").onclick=()=>lt(!1),l("townIndex").onclick=()=>ge(!1),l("logIndex").onclick=()=>ge(!0);let Bt=yi.map(Z=>{let ve=document.createElement("button");return ve.className="post-office",ve.dataset.stop=Z.id,ve.innerHTML=w("mail"),ve.title=Z.name+" \xB7 "+Z.contact+" \xB7 Gifts and letters",ve.setAttribute("aria-label",ve.title),ve.onclick=()=>{performance.now()>=J&&Rn(Z)},ve.onfocus=()=>{(ve.matches(":focus-visible")||document.body.classList.contains("usingPad"))&&Ce(Z.kingdom)},l("towns").append(ve),{stop:Z,button:ve}});function kt(){for(let{stop:Z,button:ve}of Bt){let[Ie,He,Je,Ve]=bi[Z.kingdom];ie(ve,Ie+Je*.39*de*h/Ae,He-Ve*.56*de*f/Y)}}function Wt(){for(let{stop:Z,button:ve}of Bt){let Ie=Kr(e).some(He=>He.regionId===Z.id&&He.status!=="answered");ve.classList.toggle("pending",Ie)}}function Rn(Z){Oe(),s(Z)}r.addEventListener("close",()=>{Wt(),st()}),l("openGifts").onclick=()=>Rn(yi.find(Z=>Z.kingdom===E)??yi[0]),l("leaveMap").onclick=i,Wt(),ke(!0),b.focus({preventScroll:!0});let Cn=e.travel?.underway;return O?tt():Is.includes(Cn?.target)&&pe(Cn.target,Cn),d("pagehide",()=>{C&&q()}),()=>{c.abort(),clearTimeout(De),cancelAnimationFrame(ee),S.close(),C&&(cancelAnimationFrame(C.frame),q())}}var Gc=n=>String(n).replaceAll("&","&amp;").replaceAll("<","&lt;"),Do=n=>"Day "+(1+Math.floor(n/1440))+" \xB7 "+[Math.floor(n/60)%24,Math.floor(n%60)].map(e=>String(e).padStart(2,"0")).join(":"),jh=n=>"#"+n.id+" "+Gc(n.name);function dT(n,e){let t=(n.shop.shift.deliveries??[]).filter(r=>r.regionId===e).slice(-3).reverse(),i=n.archive.filter(r=>r.regionId===e).slice(0,3);return t.map(r=>{let s=jt[r.id];return s?`<p>Day ${r.day} \xB7 ${s[0]} received ${r.items?.length?r.items.map(jh).join(", "):s[3]+(r.id===0?" nails":" horseshoes")}.
      +${s[5]} standing \xB7 +1 trust (now ${n.shop.shift.relations[r.id]})</p>`:""}).join("")+i.map(r=>`<p>${Gc(r.client||r.patronId)} \xB7
    ${Gc(r.title||r.orderId)} delivered here${r.standing!=null?" \xB7 +"+r.standing+" standing \xB7 +"+r.trustGain+" personal trust":""}</p>`).join("")}function my(n,e,t,i){return e("Regional map & gifts",()=>uT(n,t,i),!0,"regionalMap")}function uT(n,e,t){let i=document.createElement("dialog");i.className="county",i.setAttribute("aria-label","Regional map and gifts");let r=document.createElement("div"),s=document.createElement("dialog");s.className="couriers",s.setAttribute("aria-label","Gifts and correspondence");let o=document.createElement("link");o.rel="stylesheet",o.href="textures/kingdoms/fonts.css",i.append(o,r,s),document.body.append(i),Bc(n)&&e(),i.showModal(),ad(i);let a=yi[0],l=0,c=py(r,{state:n,save:e,close:()=>i.close(),post:s,visitNell(u,h,f,g){let x=Vh(n).length;Fc({speaker:u.contact,portrait:"nell",place:u.name+" market \xB7 "+u.kingdom,heading:"At the knife stall",message:"See how the light catches this edge? A clean finish sells a knife here. Send me a sample and I\u2019ll show it to my customers.",terms:["Dagger \xB7 "+u.taste+" \xB7 "+u.stage+" 70+ when recorded","Gift by courier \xB7 "+u.fee+" silver \xB7 "+u.minutes/60+" hours",ws(n,u.id)+" local standing \xB7 "+x+(x===1?" piece":" pieces")+" available to send"],action:"Gifts & letters",back:"Back to map",confirm(){f(),g()},dismiss:f},h)},openPost(u){a=u,l=0,d(),s.showModal(),s.scrollTop=0}});i.onclose=()=>{c(),i.remove(),t(),document.getElementById("regionalMap")?.focus({preventScroll:!0})};function d(u=""){Bc(n)&&e();let h=a,f=za(n.shop),g=Kr(n).slice().reverse(),x=Vh(n),m=x.find(_=>_.id===l),p=Nc(n,h),b=Am(n,h),v=b>f?"Next courier accepted "+Do(b):n.silver<h.fee?"Insufficient silver for this courier.":"",y=g.filter(_=>_.regionId===h.id),w=y.map(_=>`<p><b>${jh(_.item)} \u2192 ${Gc(_.patronId===h.patron?h.contact:_.patronId)}</b>
      \xB7 ${_.fee} silver<br>${_.status==="answered"?Do(_.arrival)+" \xB7 \u201C"+Gc(_.reply)+"\u201D"+(_.recognition!=null?" +"+_.recognition+" standing here.":"")+(_.introduction?" +1 standing in "+Yr(_.introduction)?.name+".":""):"En route \xB7 Due "+Do(_.arrival)}</p>`).join(""),T=g.filter(_=>_.introduction===h.id).map(_=>`<p>${Do(_.arrival)} \xB7 +1 standing from ${Yr(_.regionId)?.contact}\u2019s recommendation
      after receiving ${jh(_.item)}.</p>`).join(""),S=m&&Tm(m,h);s.innerHTML=`<div class="countyHead"><h2>Gifts &amp; letters</h2><button data-back>Back to map</button></div>
      <div role="group" aria-label="Destinations">${yi.map(_=>{let E=g.filter(I=>I.regionId===_.id),C=E.filter(I=>I.status!=="answered").length;return`<button data-region="${_.id}" aria-pressed="${_===h}"><b>${_.name}</b> \xB7 ${_.kingdom}
          <span>${ws(n,_.id)} standing${C?" \xB7 "+C+" en route":E.length?" \xB7 "+E.length+" answered":""}</span></button>`}).join("")}</div>
      <div role="status">${u}</div>
      <h3>${h.name}, ${h.kingdom}</h3><p>${h.kind} \xB7 ${ws(n,h.id)} standing</p>
      ${p?`<p><b>${h.contact}</b> \xB7 Trust ${n.trust?.[h.patron]??0} \xB7 Seeks a ${Gt[h.type].toLowerCase()} with ${h.taste}
        (${h.stage} 70+ when recorded). ${y.some(_=>_.recognition)?"Recognises your mark.":""}</p>
        <p>${Do(f)} \xB7 ${n.silver} silver in hand \xB7 Courier ${h.fee} silver \xB7 Due ${Do(f+h.minutes)}</p>
        ${x.length?`<label>Send from stock <select><option value="">Choose a piece</option>
          ${x.map(_=>`<option value="${_.id}" ${_===m?"selected":""}>${jh(_)} \xB7 ${_.value||5} silver</option>`).join("")}</select></label>
          ${m?`<p>${S.good?"Likely welcome":"Poor fit"} \xB7 \u201C${S.reason}\u201D
            <br>Give up ${m.value||5} silver in sale value${n.shop.equipped===m.id?" and unequip this piece":""}.
            Gifts leave stock permanently. No order is promised.</p>
            <button data-send ${v?"disabled":""}>Confirm gift #${m.id} to ${h.contact} \xB7 Pay ${h.fee} silver</button>`:""}`:"<p>No uncommitted finished pieces in stock.</p>"}
        <p>${v}</p>`:`<p>Seek an introduction from ${Yr(h.via)?.contact} in ${Yr(h.via)?.name}.</p>`}
      <h3>Correspondence & deliveries</h3>
      ${T+w+dT(n,h.id)||"<p>No letters or deliveries here yet.</p>"}`,s.querySelector("[data-back]").onclick=()=>s.close(),s.querySelectorAll("[data-region]").forEach(_=>{_.onclick=()=>{a=Yr(_.dataset.region),d(),s.querySelector("[aria-pressed=true]").focus()}});let A=s.querySelector("select");A&&(A.onchange=()=>{l=Number(A.value),d(),s.querySelector("select")?.focus()});let M=s.querySelector("[data-send]");M&&(M.onclick=()=>{let _=Ov(n,m.id,h.id,e);l=0,d(_?"Dispatched to "+h.contact+" \xB7 Due "+Do(_.arrival):"Dispatch unavailable. Check stock and funds."),s.querySelector("[aria-pressed=true]").focus()})}}var hT=[...si.slice(0,2).map(n=>[n.count+" "+n.name,...ah.map(e=>Math.round(e*n.price))]),...[3,1,4,2,0].map(n=>[Gt[n],...$n.map((e,t)=>po(n,1,t))])],Fm="data:image/svg+xml;charset=utf-8,"+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="740" height="920" viewBox="0 0 740 920">
<defs><radialGradient id="p"><stop stop-color="#ffe8b9"/><stop offset="1" stop-color="#c39357"/></radialGradient></defs>
<rect width="740" height="920" fill="url(#p)"/><g fill="none" stroke="#702f19"><rect x="20" y="20" width="700" height="880" stroke-width="6"/><rect x="31" y="31" width="678" height="858"/><path d="M65 165H675M65 235H675M65 740H675"/></g>
<g font-family="Georgia,serif" text-anchor="middle" fill="#462514">
<text x="370" y="94" font-size="54" font-weight="bold">Ye Market Rates</text><text x="370" y="139" font-size="31">Ever in demand at River Gate</text>
${[["Goods","Rough","Common","Fine","Master"],...hT].map((n,e)=>n.map((t,i)=>`<text x="${[54,320,440,551,642][i]}" text-anchor="${i?"middle":"start"}" y="${211+e*71}" font-size="${e?33:27}" fill="${e?"#462514":"#782f18"}">${t}</text>`).join("")).join("")}
<text x="370" y="793" font-size="30">Prices in silver \xB7 Tier I \xB7 Masterwork at right</text>
<text x="370" y="846" font-size="29">Sell batches at Production, pieces from Stock.</text></g></svg>`);function fT(n,e){let t=new ln().load(Fm);t.colorSpace=ft;let i=new it(new an(1.23,1.53),new gt({map:t,color:15258288}));i.rotation.y=Math.PI/2,i.position.set(...e),n.add(i)}function gy(n,e){e&&fT(n,e);let t=(a,l,c,d,u)=>{let h=new it(a,new io({color:l}));return h.position.set(c,d,u),n.add(h),h},i=new Pi(16764551,1.9,2.25);i.position.set(-3.83,1.81,.34),n.add(i);let r=11700549;for(let a=0;a<5;a++){let l=.49+a*.57;for(let c of[1.52,2.12])t(new Sn(.024,.024,.21,10),r,4.88,c,l).rotation.z=Math.PI/2}let s=(a,l,c,d,u)=>t(new Sn(a,l,c,24),d,-4.55,u,.23);s(.104,.075,.155,10703920,1.01),s(.093,.093,.01,2691081,1.088),t(new vn(.055,.014,8,20),11360563,-4.55,1.02,.119).rotation.y=Math.PI/2,t(new Sn(.227,.18,.048,32),12884321,-4.55,.96,.78),t(new Wn(.144,16,12),12681272,-4.59,1.022,.75).scale.set(.79,.64,1.24),t(new Sn(.106,.106,.07,3),16766081,-4.435,1.02,.83);let o=Array.from({length:3},(a,l)=>{let c=t(new Wn(.026,8,6),16772559,-4.55,1.13,.23);return c.material.transparent=!0,c.material.depthWrite=!1,c});return a=>o.forEach((l,c)=>{let d=(a*.57+c/3)%1;l.position.y=1.13+d*.28,l.position.z=.23+.04*Math.sin(7*d+c),l.scale.set(.6,1+d,.7),l.material.opacity=.21*(1-d)})}function Jh(n,e){return n.filter(t=>t.id&&t.parts&&t.type===3===e).sort((t,i)=>i.value-t.value||i.id-t.id).slice(0,5)}function xy(n,e,t){let i="",r=new _t;return n.add(r),s=>{let o=Jh(s,!1),a=Jh(s,!0),l=JSON.stringify([o,a]);if(i===l)return;i=l,r.traverse(d=>{d.isMesh&&(d.geometry.dispose(),d.material.map&&d.material.map.dispose(),d.material.dispose())}),r.clear();function c(d,u,h){let{frame:f,size:g}=Om(d,e,t);f.scale.setScalar(Math.min((h?.65:1.48)/g.x,(h?.36:.49)/g.y)),h?(f.rotation.set(-Math.PI/2,0,Math.PI/2),f.position.set(2.95+u*.39,.96+g.z*f.scale.x/2,2.9)):(f.rotation.set(0,-Math.PI/2,-Math.PI/2,"YXZ"),f.position.set(4.78,1.84,.49+u*.57)),r.add(f)}o.forEach((d,u)=>c(d,u,!1)),a.forEach((d,u)=>c(d,u,!0))}}function Om(n,e,t){t(n.f||0,n.m??16,n.initials||"",n.wear||0,n.parts,n.type);let i=new _t,r=new Map;for(let l of e.children){if(!l.visible)continue;let c=l.clone();if(c.geometry=l.geometry.clone(),r.has(l.material))c.material=r.get(l.material);else{if(c.material=l.material.clone(),c.material.uniforms?.wear&&(c.material.uniforms.wear.value=l.material.uniforms.wear.value),l.material.map?.image instanceof HTMLCanvasElement){let d=l.material.map.image,u=document.createElement("canvas");u.width=d.width,u.height=d.height,u.getContext("2d").drawImage(d,0,0),c.material.map=new ei(u),c.material.map.colorSpace=ft}r.set(l.material,c.material)}i.add(c)}let s=new Qt().setFromObject(i),o=s.getSize(new H);i.position.copy(s.getCenter(new H)).negate();let a=new _t;return a.add(i),{frame:a,size:o}}var pT=[[0,"I   Gather thy stores","Seek ore and wood at Trade each dawn."],[1,"II   Tend the coals","Visit Refine. Two woods yield three coals."],[4,"III   Reclaim the old","At Smelt, salvage yieldeth metal and designs."],[2,"IV   Earn thy keep","Make nails. Set thy mark at skill five."],[5,"V   Choose each part","Dagger 10 \xB7 Axe 30 \xB7 Mace 50","Polearm 70 \xB7 Sword 12 \xB7 Each tier adds 15."],[6,"VI   Watch the line","Above, a finer piece. Below, a lesser one.","Each piece taketh the full measure of time."],[7,"VII   Bring thy work to market","Sell thy stock or fulfil an order.","At the cot, save thy day and take thy rest."]],mT='<svg xmlns="http://www.w3.org/2000/svg" width="640" height="930" viewBox="0 0 640 930"><defs><radialGradient id="vellum"><stop stop-color="#fae4ae"/><stop offset="1" stop-color="#bc8e53"/></radialGradient></defs><rect width="640" height="930" fill="url(#vellum)"/><g stroke="#6c361e" fill="none"><rect x="17" y="17" width="606" height="896" stroke-width="5"/><rect x="26" y="26" width="588" height="878"/><path d="M60 117H580M60 125H580"/></g><g font-family="Georgia,serif" fill="#432516"><text x="320" y="85" font-weight="bold" text-anchor="middle" font-size="48">Ye Smith\u2019s Calling</text>'+pT.map(([n,e,t,i],r)=>'<g transform="translate(42 '+(164+r*105)+')">'+sy(n).replace("<svg ",'<svg y="-16" height="45" ')+'<text x="70" font-size="31" fill="#702c18" font-weight="bold">'+e+'</text><text x="70" y="32" font-size="24">'+t+'</text><text x="70" y="60" font-size="24">'+(i||"")+"</text></g>").join("")+"</g></svg>",zm="data:image/svg+xml;charset=utf-8,"+encodeURIComponent(mT);function vy(n,e){let t=new ln().load(zm);t.colorSpace=ft;let i=new it(new an(1.12,1.63),new gt({map:t,color:14272421}));i.rotation.y=Math.PI/2,i.position.set(...e),n.add(i)}var gT=n=>n.replaceAll("&","&amp;").replaceAll("<","&lt;"),yy=n=>`<svg width="62" height="70" viewBox="0 0 64 74" style="float:left;margin-right:13px" aria-hidden="true">
<ellipse cx="32" cy="37" rx="30" ry="35" fill="#35261d" stroke="#bd9a5e"/>
<clipPath id="frame${n}"><ellipse cx="32" cy="37" rx="29" ry="34"/></clipPath>
<g clip-path="url(#frame${n})"><path fill="${["#956443","#495f56","#88453a","#514665","#43626a"][n]}" d="M0 76Q3 50 26 48L38 47Q61 51 66 76"/>
<path fill="#b07850" d="M18 20L46 21L43 43L32 54L20 44Z"/><path fill="#dca374" d="M31 24L44 25L41 40L34 46L30 38L34 37Z"/>
<path stroke="#40251a" stroke-width="2" d="M21 31l7 1m7 0l6-2M29 42h7"/>
<path fill="${n===1?"#aaa092":"#56321f"}" d="${n<3?"M18 32L26 41L34 39L43 37L39 55L30 59L20 50Z":"M16 18L22 22L17 54L9 57Z"}"/>
<path fill="${["#66372b","#362b22","#915326","#c9b897","#997143"][n]}" d="M12 28L16 ${12+n*2}L36 7L49 17L53 26L32 23Z"/><path stroke="#c5a26a" fill="none" d="M11 28L32 23L54 26M18 51L32 65L46 51"/></g></svg>`;function by(n,e,t,i,r,s){let o=n.shop,a=1,l="";function c(){let f=rn(o);return(o.helper?'<hr><small>Mira \xB7 repeated jobs</small><div class="row">'+[1,2,3,4,5,6,7,8,9,10].map(g=>e((g===a?"\u25C6 ":"")+g,()=>{a=g,i(7)},!0,"qty"+g,"link")).join("")+"</div>":"")+si.map((g,x)=>{if(x===3)return o.helper?e("Mira \xB7 Gather "+a*2+" hardwood \xB7 "+a*g.energy+" stamina \xB7 "+[45,60,30,30][x]*a+" min \xB7 wage included",()=>{pm(o,x,a)&&t("Mira left for the woodlot")},o.energy>=a*g.energy&&!f.debt,"assign3"):"";if(x===2&&!o.helper)return"";let m=x===2?0:2,p=a*g.ore,b=a*g.energy,v=a*(x===2&&Qe(o)>=10?4:g.count),y=x<2?ch(o,x+9,v,g.price/g.count):0,w=o.stock[m]>=p;return"<hr><b>"+g.name+" \xB7 "+(x===2?o.stock[1]:f.goods[x])+' in stock</b><div class="by">'+Lr(un(o)[x===2?1:x+9])+"</div><p>"+p+(m?" ore":" hardwood")+" of "+o.stock[m]+" \xB7 "+b+" stamina"+(g.price?" \xB7 Base sale "+a*g.price+" silver":"")+"</p>"+(x<2?e("Walk to Forge \u2192 Tools",s,!0,"walkTools"+x):"")+(o.helper?e("Mira \xB7 "+(x===2&&o.helperXP>=100?a*4:a*g.count)+" units \xB7 "+[45,60,30,30][x]*a+" min + queue \xB7 wage included",()=>{pm(o,x,a)&&t("Reserved supplies \xB7 "+g.name+" assigned")},w&&o.energy>=b&&!f.debt,"assign"+x):"")+(x<2?e("Sell "+v+" \xB7 "+y+" silver",()=>{f.goods[x]-=v,n.silver+=y,t("Stock sold")},f.goods[x]>=v,"goods"+x):"")}).join("")}function d(){let f=rn(o);return o.helper?Rs(["Staff",yy(4)+"<b>Mira \xB7 Charcoal burner</b><p>Smithing "+Math.floor(o.helperXP/10)+" \xB7 "+o.helperXP+" XP \xB7 "+o.energy+" stamina \xB7 "+Rc+' silver/day</p><div class="by">At Smithing 10 Mira produces four charcoal per batch.</div>'+(f.debt?e("Pay arrears \xB7 "+f.debt,()=>{n.silver-=f.debt,f.debt=0,t("Wages settled")},n.silver>=f.debt):"")+'<p id="queue">'+Hm(o)+"</p>"+f.queue.map((g,x)=>x?e("Cancel "+(g.name||si[g.id].name)+" \xB7 Return supplies",()=>{Cv(o,x)&&t("Unstarted job cancelled")},!0,"cancelJob"+x):"").join("")+Ev(o).map((g,x)=>e("Mira \xB7 "+g.name+" \xB7 "+g.inputs.map(([m,p])=>p+" "+$t[m]).join(" + ")+" \xB7 "+g.energy+" stamina \xB7 "+g.minutes+" min"+(g.min?" \xB7 Smithing "+g.min:""),()=>{Rv(o,g)&&t("Reserved supplies \xB7 "+g.name)},!f.debt&&o.helperXP>=g.min*10&&o.energy>=g.energy&&g.inputs.every(([m,p])=>o.stock[m]>=p),"job"+x)).join("")+'<div class="by">'+f.message+"</div>"],["Production",c()]):"<p>Hire a charcoal burner at Trade for 30 silver and "+Rc+" silver per day.</p>"+c()}function u(f=null,g=e){let x=rn(o);return!f&&!Gi(o).length?"<p>"+(Qe(o)<30?"Customers begin visiting at Smithing 30.":"Renown "+x.rep+" \xB7 "+kc(o)+". Check back tomorrow.")+"</p>"+e("Plan production \u2192",()=>i(7)):"<small>RIVER GATE \xB7 RENOWN "+x.rep+"</small><p>"+(f?"":kc(o)+"<br>")+x.message+"</p>"+(f?[f]:Gi(o)).map(m=>{let p=m.id,[b,v,y,w,T,S]=jt[p],A=Ga(o,p),M=p<2?x.goods[p]:A.length,_=m.pay??Cc[p]+Math.max(0,x.relations[p])*2;return"<hr>"+yy(p)+"<b>"+b+"</b><p>"+v+" \xB7 Trust "+x.relations[p]+'</p><p style="clear:both"><i>\u201C'+y+"\u201D</i></p><b>"+Math.min(w,M)+" / "+w+" "+["nails","horseshoes","marked daggers \xB7 Common or better","Swept guard sword \xB7 Common or better"][p]+"</b><p>"+_+" silver \xB7 +"+S+" renown \xB7 +1 trust<br>"+(m.due?"Deliver by end of day "+(m.due-1):T+" days including today")+" \xB7 Late \u22121 trust & renown</p>"+(p<2?'<p class="by">Forge \u2192 Tools \u2192 '+si[p].name+" \xB7 Keep the batch in stock.</p>":"")+(m.due?g("Deliver from stock"+(p>=2?" \xB7 "+A.slice(0,w).map(E=>"#"+E.id).join(", "):""),()=>t(Nh(n,m)),M>=w,"deliver"+p):g("Accept order",()=>{Lh(o,m)&&t(b+" expects delivery")},!0,"accept"+p)+g("Decline",()=>{x.orders.splice(x.orders.indexOf(m),1),x.relations[p]--,t("Declined \xB7 \u22121 trust")},!0,"decline"+p,"link"))}).join("")+(f?"":e("Production & staff \u2192",()=>i(7)))}function h(){let f=[];try{f=JSON.parse(Ft.getItem(rl)||"[]")}catch{return"<p>Save library unavailable</p>"}function g(b){try{Ft.setItem(rl,JSON.stringify(f)),t(b)}catch{t("Storage full \xB7 save failed")}}function x(b){try{Ft.setItem(Ho,JSON.stringify(b)),history.replaceState({...history.state,restoreCareer:!0},""),n.loading=!0,location.reload()}catch{t("Load failed \xB7 check browser storage")}}function m(b){return{name:b,date:Date.now(),data:{...structuredClone(n),version:Wh}}}let p=rn(o);return Rs(["Recovery","<p>Morning at 07:00 \xB7 Stamina restored."+(o.helper?" Mira works during the hours you skip. Wages "+Rc+" silver.":"")+"</p>"+e("Rest until morning",()=>r("Until morning",3,()=>{Sv(n),t("Day "+o.day+" \xB7 Stamina restored"+(p.message?" \xB7 "+p.message:""),"rest")}),!0,"sleep","primary")],["Save & load",e("Save game",()=>{l="save",i(4)},!0,"saveGame")+e("Load game",()=>{l="load",i(4)},!0,"loadGame")+e("Return to workshop",()=>{l="",document.getElementById("shut").click()})+(l==="save"?e("Name a new save\u2026",()=>cv(b=>{let v=f.findIndex(w=>w.name===b),y=()=>{f[v<0?f.length:v]=m(b),g("Game saved")};v<0?y():fn("Overwrite "+b+"?",y)}),!0,"newSave"):"")+(l?f.map((b,v)=>{let y=b.data.shop;return"<hr><b>"+gT(b.name)+"</b><p>"+new Date(b.date).toLocaleString()+"<br>Day "+y.day+" \xB7 "+$r(y)+"<br>Smithing "+Qe(y)+" \xB7 "+b.data.silver+" silver \xB7 Renown "+y.shift.rep+"<br>"+(y.shift.tools?"Improved":"Rented")+" bench \xB7 "+(y.helper?"Staff employed":"Solo")+"</p>"+e(l==="save"?"Overwrite":"Load",()=>fn((l==="save"?"Overwrite ":"Restore and replace current progress with ")+b.name+"?",()=>{l==="save"?(f[v]=m(b.name),g("Overwritten")):x(b.data)}),!0,"slot"+v)+e("Delete",()=>fn("Delete "+b.name+"?",()=>{f.splice(v,1),g("Deleted")}),!0,"delete"+v,"link")}).join("")||"<p>No named saves yet.</p>":"")])}return{staff:d,orders:u,bed:h}}var Hm=n=>n.shift.queue.length?"Finish \xB7 "+or(n,Math.ceil(n.shift.queue.reduce((e,t)=>e+t.left,0)),!0)+" \xB7 "+n.shift.queue.map((e,t)=>(t?"Next":"Working")+" \xB7 "+(e.name||si[e.id].name)).join(" / "):"Available for work";function xT(n){let e=n.createBuffer(1,Math.ceil(n.sampleRate*.32),n.sampleRate),t=e.getChannelData(0),i=.075+Math.random()*.035,r=0,s=0,o=0,a=0,l=0,c=g=>1-Math.exp(-Math.PI*2*g/n.sampleRate),d=c(174+Math.random()*68),u=c(126),h=c(470+Math.random()*100);for(let g=0;g<t.length;g++){let x=g/n.sampleRate,m=Math.random()*2-1;r+=(m-r)*d,s+=(r-s)*u,o+=(m-o)*h,a+=(o-a)*h;let p=(1-Math.exp(-x*74))*Math.exp(-x*17),b=Math.exp(-(((x-i)/.054)**2)),v=Math.min(1,x/.01,(t.length-g-1)/(.045*n.sampleRate));t[g]=v*(s*(p*2.5+.48*b)+(a-r)*(.19*b+.34*p)),l=Math.max(l,Math.abs(t[g]))}let f=(.057+Math.random()*.012)/l;for(let g=0;g<t.length;g++)t[g]*=f;return e}function _y(n,e,t){let i,r,s,o=0,a=0,l,c,d,u,h=18,f=9,g=[],x,m,p=6;function b(){if(!n()||!window.AudioContext)return;if(i){i.state==="suspended"&&i.resume();return}i=new AudioContext;let T=i.createBuffer(1,i.sampleRate*7,i.sampleRate),S=T.getChannelData(0),A=i.createBuffer(1,T.length,i.sampleRate),M=A.getChannelData(0),_=0,E=0;for(let P=0;P<S.length;P++){let O=Math.random()*2-1;Math.random()<69e-6&&(E=.25+Math.random()*.62),E*=.993,_=_*.975+O*.025,M[P]=_,S[P]=O*(.011+E)}l=i.createStereoPanner(),l.connect(i.destination),c=i.createStereoPanner(),c.connect(i.destination);function C(P,O=l){let q=i.createBufferSource();q.buffer=P,q.loop=!0;let W=i.createGain();return W.gain.value=0,q.connect(W),W.connect(O),q.start(),W}r=C(T),s=C(A);async function I(){try{let P=await fetch("audio/birds.mp3",{signal:t});if(!P.ok)return;let O=await i.decodeAudioData(await P.arrayBuffer());t.aborted||(u=C(O,i.destination))}catch{}}I();let N=i.createBiquadFilter();N.type="lowpass",N.frequency.value=510,N.Q.value=1.4,N.connect(c),d=C(A,N);for(let P=0;P<10;P++)g.push(xT(i));x=i.createGain(),x.gain.value=0,x.connect(c),m=i.createBuffer(1,i.sampleRate,i.sampleRate);let F=m.getChannelData(0),z=0,U=0;for(let P=0;P<F.length;P++){let O=P/i.sampleRate,q=O<.49?O:O-.49,W=(O<.49?107:91)+32*Math.sin(q*10)-48*q+3*Math.sin(94*q);z+=Math.PI*2*W/i.sampleRate,U=.81*U+.19*(Math.random()*2-1);let J=Math.sin(Math.PI*Math.min(1,q/.34))**2,ie=.13*Math.sin(z*2)+.21*Math.sin(z*4)+.08*Math.sin(z*5);F[P]=J*(ie*(.36+.64*Math.max(0,Math.sin(z)))+U*.34)}}function v(T=0,S=0,A=0){if(u){let M=n()&&!document.hidden?A:0;u.gain.setTargetAtTime(M,i.currentTime,M?.35:.04)}i&&(!T||!n()||document.hidden)&&d.gain.setTargetAtTime(0,i.currentTime,.08),i&&s.gain.setTargetAtTime(n()&&!document.hidden?S:0,i.currentTime,.11),i&&(!T||!n()||document.hidden)&&x.gain.setTargetAtTime(0,i.currentTime,.04),i&&r.gain.setTargetAtTime(n()&&!document.hidden?T:0,i.currentTime,.065)}document.addEventListener("visibilitychange",()=>v(),{signal:t}),t.addEventListener("abort",()=>{i?.close()},{once:!0});function y(T,S,A,M){if(!i)return;let[_,E]=e.hearth,[C,I]=e.street,N=Math.hypot(_-S,E-A);if(v(.045+.38/(1+N),.064*Math.max(0,Math.min(1,(3.4-N)/1.8))**2,.042+.078*Math.max(0,Math.min(1,(N-3)/7))),!n()||document.hidden)return;let F=i.currentTime;function z(O,q,W){O.pan.setTargetAtTime(.81*(q*Math.cos(M)-W*Math.sin(M))/Math.max(1,Math.hypot(q,W)),F,.12)}if(z(l,_-S,E-A),z(c,C-S,I-A),d.gain.setTargetAtTime((.016+.008*Math.sin(F*.48)+.005*Math.sin(F*.79))/(1+.13*Math.hypot(C-S,I-A)),F,.32),F>h){for(let[O,q,W]of[[246,.18,3],[493,.14,2.3],[589,.073,1.6],[1011,.045,.7]]){let J=i.createOscillator(),ie=i.createGain();J.frequency.value=O,ie.gain.setValueAtTime(0,F),ie.gain.linearRampToValueAtTime(q,F+.022),ie.gain.exponentialRampToValueAtTime(1e-4,F+W),J.connect(ie),ie.connect(x),J.start(F),J.stop(F+W)}h=F+62+Math.random()*48}if(F>f){let O=i.createOscillator(),q=i.createGain();O.type="triangle",O.frequency.setValueAtTime(172,F),O.frequency.exponentialRampToValueAtTime(99+Math.random()*28,F+.41),q.gain.setValueAtTime(0,F),q.gain.linearRampToValueAtTime(.045,F+.11),q.gain.linearRampToValueAtTime(0,F+.49),O.connect(q),q.connect(r),O.start(),O.stop(F+.51),f=F+15+Math.random()*27}if(x.gain.setTargetAtTime(Math.max(.004,Math.min(.051,(N-4)*.006)),i.currentTime,.16),i.currentTime>=p&&N>7.5){let O=i.createBufferSource();O.buffer=m,O.playbackRate.value=.79+Math.random()*.29,O.connect(x),O.start(),p=i.currentTime+23+Math.random()*26}if(!T||F<o)return;let U=i.createBufferSource(),P=i.createStereoPanner();P.pan.value=a%2?.11:-.11,U.buffer=g[a++%g.length],U.playbackRate.value=.94+.1*Math.random(),U.connect(P).connect(i.destination),U.start(),o=F+.2}function w(T,S,A=!1){if(b(),!i||!n())return;let M=i.createBuffer(1,Math.ceil(i.sampleRate*.35),i.sampleRate),_=M.getChannelData(0),E=0;for(let I=0;I<_.length;I++){let N=I/i.sampleRate;E+=.23*(Math.random()*2-1-E);let F=Math.sin((104-S*11)*6.28*N+3*(1-Math.exp(-80*N)));_[I]=T?(F*.22+E*.45)*Math.exp(-21*N):E*.18*Math.sin(N*9)**2}let C=i.createBufferSource();if(C.buffer=M,C.playbackRate.value=1.1-S*.1,C.connect(i.destination),C.start(),A)for(let[I,N]of[392,493.88,587.33].entries()){let F=i.createOscillator(),z=i.createGain(),U=i.currentTime+.09+I*.08;F.frequency.value=N,z.gain.setValueAtTime(0,U),z.gain.linearRampToValueAtTime(.042,U+.012),z.gain.exponentialRampToValueAtTime(1e-4,U+.7),F.connect(z).connect(i.destination),F.start(U),F.stop(U+.71)}}return{start:b,volume:v,update:y,trial:w}}var Yn=[{id:"refine",name:"Refine",panel:0,visit:"visit0"},{id:"smelt",name:"Smelt",panel:1,visit:"visit1"},{id:"trade",name:"Trade",panel:2,visit:"visit2"},{id:"forge",name:"Forge",panel:3,visit:"visit3"},{id:"rest",name:"Rest",panel:4,visit:"visit4"},{id:"poster",name:"Guild poster",panel:9,visit:"visitPoster"},{id:"market",name:"Market rates",panel:10,visit:"visitMarket"},{id:"food",name:"Coffee & food",panel:11,visit:"visitFood"},{id:"display",name:"Display",panel:12,visit:"visitDisplay"},{id:"knight",name:"Straw knight",panel:null,visit:"visitKnight"}];var Vc={speed:1.9,frame:.42},Wc=(n,e)=>Math.hypot(e.x-n.x,e.z-n.z),Ka=(n,e,t)=>({x:n.x+(e.x-n.x)*t,z:n.z+(e.z-n.z)*t}),wy=(n,e,[t,i,r,s])=>n>t&&n<i&&e>r&&e<s;function My({x:n,z:e},t,i,[r,s,o,a]){if(!t&&(n<=r||n>=s)||!i&&(e<=o||e>=a))return;let l=Math.max(t?((t>0?r:s)-n)/t:-1/0,i?((i>0?o:a)-e)/i:-1/0),c=Math.min(t?((t>0?s:r)-n)/t:1/0,i?((i>0?a:o)-e)/i:1/0);if(l<c&&l<1&&c>0)return{enter:l,exit:c}}function Ty({floor:n,obstacles:e,equipment:t}){let i=[...e];for(let c of Object.values(t))c?.obstacle&&i.push(c.obstacle);let r=i.map(([c,d,u,h])=>[c-.22,d+.22,u-.22,h+.22]);function s(c,d){return n.some(u=>wy(c,d,u))&&!r.some(u=>wy(c,d,u))}function o({x:c,z:d}){let u=0;for(let[g,x,m,p]of n)u=Math.max(u,Math.min(c-g,x-c,d-m,p-d));for(let[g,x,m,p]of r)u=Math.min(u,Math.max(g-c,c-x,m-d,d-p));let h=.018,f=u-Vc.speed*Vc.frame-h;return h*Math.max(0,Math.min(1,f/.25))}function a(c,d){let u=d.x-c.x,h=d.z-c.z,f=Math.min(c.x,d.x),g=Math.max(c.x,d.x),x=Math.min(c.z,d.z),m=Math.max(c.z,d.z);for(let b of r)if(!(g<=b[0]||f>=b[1]||m<=b[2]||x>=b[3])&&My(c,u,h,b))return!1;for(let b of n)if(f>b[0]&&g<b[1]&&x>b[2]&&m<b[3])return!0;let p=0;for(;;){let b=p;for(let v of n){let y=My(c,u,h,v);if(y&&y.enter<p&&y.exit>p&&(p=y.exit),p>1)return!0}if(p===b)return!1}}function l(c,d,u,h){if(!s(c,d)||!s(u,h))return[];let f={x:c,z:d},g={x:u,z:h};if(a(f,g))return[g];let x=.16,m=Math.max(...n.map(y=>y[1]))-Math.min(...n.map(y=>y[0])),p=Math.ceil(m/x)+1,b=[{x:c,z:d,id:0,prev:null}],v=new Set([0]);for(let y=0;y<b.length;y++){let w=b[y];if(Wc(w,g)<.5&&a(w,g)){let T=[g];for(let S=w;S.prev;S=S.prev)T.push({x:S.x,z:S.z});return T.push(f),vT(T.reverse(),a)}for(let T=-1;T<=1;T++)for(let S=-1;S<=1;S++){let A=w.id+T+S*p;if(v.has(A))continue;let M={x:w.x+x*T,z:w.z+x*S,id:A,prev:w};a(w,M)&&(v.add(A),b.push(M))}}return[]}return{free:s,clear:a,swayRadius:o,route:l}}function vT(n,e){let t=[n[0]];for(let r=0;r<n.length-1;){let s=n.length-1;for(;s>r+1&&!e(n[r],n[s]);)s--;t.push(n[s]),r=s}let i=[];for(let r=1;r<t.length-1;r++){let s=t[r-1],o=t[r],a=t[r+1],l=Wc(s,o),c=Wc(o,a),d=Math.min(.75,l*.45,c*.45),u=[o];for(;d>=.04;d/=2){let h=Ka(o,s,d/l),f=Ka(o,a,d/c),g=[h];for(let x of[.25,.5,.75])g.push(Ka(Ka(h,o,x),Ka(o,f,x),x));if(g.push(f),g.every((x,m)=>!m||e(g[m-1],x))){u=g;break}}i.push(...u)}return i.push(t[t.length-1]),i}function Sy(n,e,t,i){let r=n,s=0,o=0;for(let a of e){let l=Wc(r,a),c=t-s,d=c<l?Ka(r,a,c/l):a;if(o&&i&&!i(n,d)||(r=d,s+=Math.min(c,l),c<l))break;o++}return{position:r,travelled:s,passed:o}}function Ay(n,e,t){let i=e.slice(),r={x:n.x,z:n.z},s=0,o=i.reduce((a,l,c)=>a+Wc(c?i[c-1]:r,l),0);return a=>{s=Math.min(Vc.speed,s+a*6,.55+o*2.6);let{position:l,travelled:c,passed:d}=Sy(r,i,s*a,t);r=l,d&&i.splice(0,d),o=i.length?Math.max(0,o-c):0;let u=Sy(r,i,1.35).position;return{position:r,travelled:c,ahead:u,remaining:o,arrived:!i.length}}}function Ey(n,e,t,i,r,s,o,a,l,c,d){let{spawn:u,equipment:h}=n,{swayRadius:f,clear:g,route:x}=Ty(n),m=Yn.map(ge=>h[ge.id]),p=new AbortController,{signal:b}=p,v=new ResizeObserver(fe);e.innerHTML='<canvas id="walkCanvas" tabindex="0" aria-label="First-person workshop"></canvas><div class="edges"></div><div id="aim"></div><div id="stick"><div></div></div><div id="places"></div><button id="use"></button>';let y=ge=>document.getElementById(ge),w=y("walkCanvas"),T=y("use"),S=y("stick"),A=new Map,M=new ResizeObserver(ge=>{for(let Te of ge)Te.borderBoxSize[0]?.inlineSize&&A.set(Te.target,Te.borderBoxSize[0].inlineSize);ee=!0}),_=Yn.map(({name:ge},Te)=>{if(!m[Te])return null;let Oe=document.createElement("button");return Oe.className="pin",Oe.id="walk"+Te,Oe.textContent=ge,Oe.onclick=()=>be(Te),y("places").append(Oe),M.observe(Oe),Oe}),E,C,I,N,F,z,U=document.querySelector("#scene").getContext("webgl2"),P=U?.getExtension("WEBGL_debug_renderer_info"),O=oh(),q=!1,W,J=P&&/swiftshader|llvmpipe|software/i.test(U.getParameter(P.UNMASKED_RENDERER_WEBGL)),ie=O==="low"||O==="auto"&&J,V=new H(...u.position),G=new H,te=0,se=u.yaw,_e=u.pitch,Le=0,we=0,Re=.5,Ae=0,Y=-1,k,de=0,K=0,ae=null,X=!1,ee=!0,oe=0,L=0,R=!1,j=new Set,le=(ge,Te,Oe)=>Math.min(Oe,Math.max(Te,ge)),B=_y(o,n.sounds,b);function $(ge){ge?.target instanceof Element&&ge.target.closest("#sound,#guideSound")||(ui(),X&&i()&&B.start())}document.addEventListener("pointerdown",$,{signal:b}),document.addEventListener("keydown",$,{signal:b}),y("sound").addEventListener("click",()=>{X&&B.start(),B.volume()},{signal:b});function fe(){if(!I||!w.clientWidth)return;let ge=w.clientWidth,Te=w.clientHeight;C.aspect=ge/Te,C.fov=le(89-17*ge/Te,56,82),C.updateProjectionMatrix(),I.setPixelRatio(Math.min(devicePixelRatio,1.55,Math.sqrt((ie?J?24e4:61e4:q?33e5:165e4)/(ge*Te)))),I.setSize(ge,Te,!1),ee=!0}function me(){E=new Ks,C=new Zt(64,1,.038,78),I=new Ra({canvas:w,antialias:!ie,powerPreference:"high-performance"});let ge=I.extensions.has("EXT_color_buffer_float");q=!!(ge&&!ie&&(O==="high"||O==="auto"&&!matchMedia("(pointer: coarse)").matches)),ge&&!ie&&(N=Z1(I),E.environment=N.texture,E.environmentIntensity=.22),W=q?j1(I,C):Te=>I.render(Te,C),F=n.mount({scene:E,camera:C,root:e,software:ie,equipment:h,signal:b,sword:a,style:l,player:c,sound:B.trial,save:d}),z=F.trial,v.observe(w),fe()}async function xe(){let ge=eh,Te=new Promise(lt=>{let st=ge.onLoad;ge.onLoad=()=>{ge.onLoad=st,st?.(),lt()},ge.itemStart(n.id),ge.itemEnd(n.id)}),Oe=["binding","metalwork","stores"].map(lt=>{let st=new Image;return st.src="textures/guild/"+lt+".webp",st.decode().catch(()=>{})});await Promise.all([Te,document.fonts.ready,...Oe]),fe(),C.position.copy(V),ye(performance.now()),await new Promise(requestAnimationFrame)}function Ce(){k=void 0,ee=!0}function he(){Ce(),oe=L=0,Pe=0,e.classList.remove("steering"),j.clear(),ae=null,de=K=0,S.firstElementChild.style.transform=""}let Se=!1,Pe=0;function ke(){!Se&&!r()&&!z?.active&&!k&&!document.pointerLockElement&&w.requestPointerLock?.()?.catch?.(()=>{})}function be(ge,Te){let Oe=m[ge];if(!X||!Oe)return;s(),he();let[lt,st]=Oe.stand,Bt=x(V.x,V.z,lt,st);Bt.length&&(k={station:ge,itemId:Te,advance:Ay(V,Bt,g)})}function Ke(ge,Te){if(he(),document.pointerLockElement===w&&document.exitPointerLock(),ge===-1)return t(-1);let Oe=m[ge];if(Oe){if(Yn[ge].id==="knight"){if(!z||!c())return;V.set(Oe.stand[0],u.position[1],Oe.stand[1]),se=0,_e=-.18,ee=!0,z.enter(Te);return}t(Yn[ge].panel)}}function We(ge,Te){!X||!i()||r()||z?.active||(Ce(),se-=ge*.0036,_e=le(_e-Te*.0036,-1.24,1.27),ee=!0)}function rt(){Y!==-1&&Ke(Y)}T.onclick=rt;function Q(){Y=-1;let ge=1/0,Te=w.clientWidth,Oe=w.clientHeight;for(let st=0;st<m.length;st++){let Bt=m[st],kt=_[st];if(!Bt||!kt)continue;if(Yn[st].id==="knight"&&!c()){kt.hidden=!0;continue}let[Wt,Rn,Cn]=Bt.at,Z=Math.hypot(Wt-V.x,Cn-V.z);G.set(Wt,Rn,Cn).project(C);let ve=Ct(st),Ie=Math.abs(G.x)+Z*.13;if(ve&&G.z<1&&Math.abs(G.x)<1.18&&Ie<ge&&(Y=st,ge=Ie),kt.hidden=V.z>(Bt.maxZ??1/0)||V.z<(Bt.minZ??-1/0)||G.z>1||G.z<0||Math.abs(G.x)>.94||G.y>.84||G.y<-.88||!!k,!kt.hidden){let He=(A.get(kt)??84)/2+6;kt.style.left=le((G.x+1)*Te/2,He,Te-He)+"px",kt.style.top=le((1-G.y)*Oe/2,70,Oe-96)+"px"}}Y>=0&&(_[Y].hidden=!0);let lt=_.filter(st=>!!st&&!st.hidden);for(let st=0;st<lt.length;st++)for(let Bt=0;Bt<st;Bt++){let kt=lt[st],Wt=lt[Bt],Rn=((A.get(kt)??100)+(A.get(Wt)??100))/2+6;Math.abs(parseFloat(kt.style.left)-parseFloat(Wt.style.left))<Rn&&Math.abs(parseFloat(kt.style.top)-parseFloat(Wt.style.top))<43&&(kt.style.top=parseFloat(Wt.style.top)+46+"px")}T.hidden=!k&&Y<0,T.hidden||(T.textContent=k?"Walking to "+Yn[k.station].name+"\u2026":(R?"A  \xB7  ":"E  \xB7  ")+Yn[Y].name),T.disabled=!!k}function De(ge,Te=1){if(!ge){R&&(oe=L=0,R=!1,ee=!0);return}if(!X||!i()||r())return;let{press:Oe,lx:lt,ly:st,rx:Bt,ry:kt,dt:Wt,lt:Rn}=ge;if(R||(R=!0,Pe=0,ee=!0,$()),oe=lt,L=st,z?.active){Oe==="b"&&(he(),z.leave(),ee=!0),(Oe==="x"||Oe==="y"||Oe==="rt")&&z.swing(Oe==="x"?0:Oe==="y"?1:2),(Oe==="rb"||Oe==="lb")&&e.querySelector("#cycle:not([hidden])")?.click();return}if(lt||st||Bt||kt){Ce();let Cn=Wt*Te*(Rn?.35:1);(Bt||kt)&&We(Bt*Cn*580,kt*Cn*420)}Oe==="rs"&&(_e=u.pitch,ee=!0),Oe==="up"&&e.classList.toggle("quiet"),Oe==="b"&&(he(),ee=!0),Oe==="y"&&Ke(-1),Oe==="x"&&(Be(),t(5)),!k&&(Oe==="a"||Oe==="rt")&&rt()}function pe(ge){if(!X)return;if(we=requestAnimationFrame(pe),!i()){he(),B.volume(),ee=!0,Le=ge;return}let Te=Math.max(0,Math.min(k?Vc.frame:.12,(ge-Le)/1e3));Le=ge;let Oe=Je=>Number(j.has(Je)),lt=Oe("d")-Oe("a")+de+oe,st=Oe("s")-Oe("w")+K+L,Bt=V.x,kt=V.z,Wt=!1,Rn=!1,Cn=0;if(ie&&!Pe&&!z?.active&&!ee&&!k&&!j.size&&!de&&!K&&!oe&&!L&&ge-te<(r()?1500:160))return;if(te=ge,z?.active&&h.knight){lt+=Oe("arrowright")-Oe("arrowleft"),st+=Oe("arrowdown")-Oe("arrowup");let Je=Te*1.35/Math.max(1,Math.hypot(lt,st)),[Ve,,ht]=h.knight.at,Ut=le(Math.hypot(V.x-Ve,V.z-ht)+st*Je,1.41,3.25);se=le(se+lt*Je/Ut,-.78,.78),V.x=Ve+Ut*Math.sin(se),V.z=ht+Ut*Math.cos(se),_e=-Math.atan2(.29,Ut),Wt=!!(lt||st)}else if(!r()){let Je=Oe("arrowright")-Oe("arrowleft"),Ve=Oe("arrowdown")-Oe("arrowup");if((Je||Ve||Pe)&&We((Je+Pe)*Te*500,Ve*Te*400),k){let{at:[ht,,Ut],tilt:sn=-.26}=m[k.station],{position:Si,travelled:Zn,ahead:D,remaining:ne,arrived:ce}=k.advance(Te);V.x=Si.x,V.z=Si.z,Cn=Zn;let ue=le(1-ne/1.8,0,1),re=Math.atan2(V.x-ht,V.z-Ut),Ee=ce?re:Math.atan2(V.x-D.x,V.z-D.z),Ue=et=>Math.atan2(Math.sin(et),Math.cos(et)),ze=Ee+Ue(re-Ee)*ue,Ge=1-Math.exp(-Te*6);se+=Ue(ze-se)*Ge,_e+=(-.12+(sn+.12)*ue-_e)*Ge,Wt=!0,Rn=ce}else if(lt||st){let ht=Te*2.35/Math.max(1,Math.hypot(lt,st)),Ut=V.x+(lt*Math.cos(se)+st*Math.sin(se))*ht,sn=V.z+(st*Math.cos(se)-lt*Math.sin(se))*ht;g(V,{x:Ut,z:sn})?(V.x=Ut,V.z=sn):g(V,{x:Ut,z:V.z})?V.x=Ut:g(V,{x:V.x,z:sn})&&(V.z=sn),Wt=!0}}let Z=Cn||Math.hypot(V.x-Bt,V.z-kt),ve=Math.floor(Re);Re+=Z/.84;let Ie=Math.floor(Re)>ve;Ae+=((Z>0?1:0)-Ae)*(1-Math.exp(-Te*12));let He=f(V)*Math.sin(Re*Math.PI)*Ae;C.position.copy(V),C.position.x+=He*Math.cos(se),C.position.z-=He*Math.sin(se),C.position.y-=.024*Math.cos(Re*2*Math.PI)*Ae,ye(ge,Wt,Rn,Ie)}function ye(ge,Te=!1,Oe=!1,lt=!1){C.rotation.set(_e,se,0,"YXZ"),C.updateMatrixWorld(),(Te||ee)&&(Q(),ee=!1),Oe&&k&&Ke(k.station,k.itemId),B.update(lt,V.x,V.z,se),F.update(ge),W(E)}document.addEventListener("keydown",ge=>{if(ge.key==="Alt"&&X&&i()&&!r()&&!z?.active){if(ge.preventDefault(),ge.repeat)return;Se=!Se,Pe=0,e.classList.toggle("steering",!Se),Se?document.pointerLockElement===w&&document.exitPointerLock():ke();return}if(ge.defaultPrevented||document.getElementById("working")||!X||!i()||ge.altKey||ge.ctrlKey||ge.metaKey)return;let Te=ge.key.toLowerCase(),Oe=["w","a","s","d","arrowleft","arrowright","arrowup","arrowdown"].includes(Te);if(z?.active){Te==="escape"&&(he(),z.leave(),ee=!0),Oe&&(ge.preventDefault(),j.add(Te));let lt=[" ","r","f"].indexOf(Te);lt>=0&&(ge.preventDefault(),ge.repeat||z.swing(lt));return}if(Te==="h"&&!ge.repeat&&!r()){e.classList.toggle("quiet");return}if(Te==="j"&&!r()&&!ge.repeat){Ke(-1);return}if(Te==="escape"){he(),s();return}r()||["INPUT","SELECT"].includes(ge.target.tagName)||(Te==="e"&&!ge.repeat&&!k&&Y>=0&&rt(),Oe&&(ge.preventDefault(),j.add(Te),Ce()))},{signal:b}),window.addEventListener("keyup",ge=>j.delete(ge.key.toLowerCase()),{signal:b}),window.addEventListener("blur",he,{signal:b}),w.oncontextmenu=ge=>{z?.active&&ge.preventDefault()},w.onpointerdown=ge=>{if(z?.active){z.swing(ge.button===2?1:ge.button===1?2:0);return}if(r()){s();return}ge.pointerType==="mouse"&&ke(),w.focus(),w.setPointerCapture(ge.pointerId),ae={id:ge.pointerId,x:ge.clientX,y:ge.clientY}},e.onpointermove=ge=>{if(document.pointerLockElement!==w){if(ge.pointerType==="mouse"){let Te=!Se&&!ge.altKey&&!k&&X&&i()&&!r()&&!z?.active;e.classList.toggle("steering",Te),Pe=Te?ge.clientX<=4?-1:ge.clientX>=innerWidth-5?1:0:0,Te&&We(ge.movementX,ge.movementY);return}ae?.id===ge.pointerId&&(We(ge.clientX-ae.x,ge.clientY-ae.y),ae.x=ge.clientX,ae.y=ge.clientY)}},e.onpointerleave=()=>{Pe=0,e.classList.remove("steering")},w.onlostpointercapture=()=>ae=null,w.ondblclick=ke,document.addEventListener("pointerlockchange",()=>{Pe=0,document.pointerLockElement===w&&(Se||r()||!i()||!X)&&document.exitPointerLock()},{signal:b}),document.addEventListener("mousemove",ge=>{!Se&&document.pointerLockElement===w&&!k&&!ge.altKey&&We(ge.movementX,ge.movementY)},{signal:b}),S.onpointerdown=ge=>{S.setPointerCapture(ge.pointerId),Ce(),S.onpointermove(ge)},S.onpointermove=ge=>{if(!S.hasPointerCapture(ge.pointerId))return;let Te=S.getBoundingClientRect(),Oe=ge.clientX-Te.left-Te.width/2,lt=ge.clientY-Te.top-Te.height/2,st=Math.max(28,Math.hypot(Oe,lt));de=Oe/st,K=lt/st,S.firstElementChild.style.transform="translate("+de*27+"px,"+K*27+"px)"},S.onlostpointercapture=()=>{de=K=0,S.firstElementChild.style.transform=""};function Be(){z?.leave(),document.pointerLockElement===w&&document.exitPointerLock(),he(),ee=!0}function Ne(ge){b.aborted||(Be(),B.volume(),cancelAnimationFrame(we),X=ge,ge&&(I||me(),fe(),Le=performance.now(),we=requestAnimationFrame(pe)))}function tt(){b.aborted||(Ne(!1),p.abort(),ld(),v.disconnect(),M.disconnect(),F?.dispose(),W?.dispose?.(),N?.dispose(),I?.dispose(),e.onpointermove=e.onpointerleave=null,e.replaceChildren())}function Ct(ge){let Te=m[ge];return!!Te&&Math.hypot(Te.at[0]-V.x,Te.at[2]-V.z)<2.18}return{go:be,pad:De,nearby:Ct,exhibit(ge){F?.exhibit(ge)},set:Ne,pause:Be,dispose:tt,ready:xe,listen:$}}var Za={5:"Inventory",6:"Perks",7:"Production",8:"Village orders"};for(let n of Yn)n.panel!==null&&(Za[n.panel]=n.id==="display"?"Finest stock":n.name);function Ry(n,e,t,i,r,s,o,a,l,c,d){let u=B=>document.getElementById(B),h=u("desk"),f=u("shop"),g=document.querySelector("main"),x=-1,m=-1,p="",b=!1,v="",y=()=>!f.inert&&!f.hidden&&!document.querySelector("dialog[open]:not(#working)"),w=Ey(n,u("world"),I,y,()=>b,A,c,wt,Fa,()=>t,i),T=B=>!!n.equipment[Yn[B].id];function S(B){T(B)?w.go(B):I(-1,Yn[B].name+" is unavailable in this workshop.")}function A(){m=x=-1,b=!1,f.classList.remove("reading"),w.pause()}u("log").onclick=()=>b?A():I();let M=new MutationObserver(()=>{f.hidden&&w.set(!1)});M.observe(f,{attributes:!0,attributeFilter:["hidden"]});let _=new Map;function E(B,$,fe=!0,me="",xe="action"){let Ce="act"+_.size;return _.set(Ce,$),`<button data-act="${Ce}" ${me?'id="'+me+'"':""} class="${xe}" ${fe?"":"disabled"}>${B}</button>`}let C=(B,$,fe="")=>E(B,$,!0,fe,"link");function I(B=-1,$=""){u("orderCue")?.remove(),w.pause(),b=!0,f.classList.add("reading"),Yn.some(fe=>fe.panel===B)&&(m=B),x=B,p=$,L(),h.scrollTop=0}function N(B,$){return!B||v!==B?!1:(d.close(),R(!0,$),!0)}function F(B,$=""){B&&(i(),r(330+Qe(t)*2),N($,B)||(p=B,L(),h.scrollTop=0))}function z(){return'<div class="bag">'+$t.map((B,$)=>`<div>${Hc($)}<div><b>${t.stock[$]}</b> ${B}<div class="by">${Lr(un(t)[$])}</div></div></div>`).join("")+"</div>"}function U(){return t.pending?.length?[3,"Resume your unfinished work. Materials are already paid."]:e.active&&t.items.some(B=>Zr(a(),B,t.day).accepted)?[5,"Choose Inspect beside the finished piece to deliver."]:t.stamina<10?[4,"Sleep at the cot to recover stamina and refresh daily salvage.","rest"]:!t.stock[1]&&t.stock[0]<2&&t.lootDay===t.day?[4,"Rest to refresh daily salvage.","rest"]:t.stock[1]?!t.stock[4]&&t.items.some(B=>!B.id)?t.stamina<16?[4,"Rest before smelting.","rest"]:[1,"Smelt a spare relic for metal and a design.","smelt"]:Qe(t)<10&&!t.stock[2]?t.lootDay===t.day?[4,"Rest to refresh daily salvage.","rest"]:[2,"Collect ore with your daily salvage.","loot"]:!t.practice||Qe(t)<5&&t.stock[2]?[3,"Choose Forge \u2192 Tools and make nails. Reach Smithing 5 to choose your mark. You can sell nails later in Production.","nails"]:xo(t)&&!e.signature?[3,"Choose your mark, then trace the points or use the step button.","mark"]:uh(t)>0&&Qe(t)>=mc(t)?[6,"Raise Endurance to keep gaining Smithing XP."]:e.active?.type===0&&Qe(t)<12?t.stock[2]<2?t.lootDay===t.day?[4,"Rest to refresh daily salvage.","rest"]:[2,"Collect daily salvage for horseshoe ore.","loot"]:t.stamina<11?[4,"Rest for horseshoe work.","rest"]:[3,"Make horseshoes in Tools to reach Smithing 12."]:Qe(t)<10||t.stock[4]<2?xo(t)&&Qe(t)<10&&t.stock[2]?[3,"Make nails at Tools to reach Smithing 10 for your first dagger.","nails"]:t.stock[3]>=2?[0,"Refine two crude iron into wrought iron.","ref2"]:t.stock[2]?[0,"Refine one iron ore into crude iron.","ref1"]:t.lootDay===t.day?[4,"Rest to refresh daily salvage.","rest"]:[2,"Collect daily salvage for ore and spare metal.","loot"]:t.stamina<bo?[4,"Rest before starting a piece.","rest"]:[3,a().type===3?"Choose Dagger for the working knife. Choose a style for each part.":"Choose four sword parts. After hammering, quench in the gold band and finish grinding."]:t.stock[0]>=2?[0,"Turn two hardwood into charcoal at Refine.","ref0"]:[2,"Collect daily salvage for more hardwood.","loot"]}function P(){let[B,$]=U(),fe=a(),me=!e.active&&!t.pending?.length&&Po(fe.index),xe=e.archive[0],Ce=xe?.results?.hammer,he="Loosen those last two fingers. Feel the hammer come back up? I\u2019ve had that anvil doing half my work for forty years.";if(t.pending?.length){let Pe=t.pending[0].stage;Pe==="quench"&&(he="I lost my first sword watching my master to see if he was watching me. He was. Neither of us was watching the colour of the steel."),Pe==="grind"&&(he="Watch my wrist when the point comes round. See? I\u2019m already lifting.")}else e.active?.index===0&&e.active.deposit?he="You got money out of Osric before you started? Here, sit on my stool. I\u2019ll stand and learn.":me==="mara"?he="Lady Mara\u2019s here. Wipe your hands before you take that letter. I\u2019ve already put one thumbprint on it.":me==="iven"?he=xe?.title==="Last Crossing"&&Ce?.reasons?.includes("even")?"Straight from end to end. Well, that\u2019s a nuisance. I had a lovely long lecture ready.":"Let Iven finish. Last time I guessed what the watch wanted, I spent a week shortening spear shafts.":e.active?.index===1&&e.active.replacement?he="You\u2019ve seen my first sword. It\u2019s holding the shutter open. Come on, there\u2019s another blank.":!e.count&&!e.active&&!t.practice&&(he="Osric wants a knife? Get a deposit. Last time he paid me in flour. I was shaking it out of my apron till Easter.");let Se="Speak to "+fe.client;Fc({speaker:"Master Blacksmith",portrait:"master",place:"River Gate \xB7 Smithy",message:he,heading:me?fe.title:"Next step",terms:[me?Se+" to hear the request.":$],action:me?Se:(B>=5?"Open ":"Walk to ")+Za[B],back:"Back to journal",confirm(){me?u("brief"+fe.index)?.click():B>=5?I(B):S(B)}},u("askMaster"))}function O(){let[B,$,fe]=U();v=e.count===0&&(!e.signature||Qe(t)<10)?fe??"":"";let xe=B>=5?()=>I(B):()=>S(B),Ce=x<0?J():"",he=t.pending?.[0];if(x<0&&!he&&!e.active&&Po(a().index))return Ce;let Se=he?E("Resume "+he.stage+" \xB7 "+t.pending.length+" \xD7 "+Gt[he.type],()=>d.resume(),T(3)&&d.canResume(),"resume","primary")+E("Scrap unfinished work \xB7 materials spent",()=>fn("Discard unfinished work? All committed materials will be lost.",()=>{d.scrap(),F("Work scrapped")}),!0,"scrap")+(d.canResume()?"":E("Rest to recover stamina",()=>S(4))):"";if(x>=0&&x!==B)return"";let Pe=B===3?"":E((B>=5?"Open ":"Walk to ")+Za[B]+" \u2192",xe,B>=5||T(B),"next"),ke="<p>"+$+(B===3&&x<0&&!he?" Walk to the Forge to begin.":"")+"</p>"+(he?Se:x===B?"":Pe);if(x>=0)return ke;let be="<small>Next step</small>"+ke;return p||he||!e.count&&t.xp>0?be+"<hr>"+Ce:Ce+"<hr>"+be}function q(B){let $=(B.type?"Working knife (Dagger) \xB7 Smithing 10":"Sword \xB7 Smithing "+(12+(B.tier-1)*15))+" \xB7 Tier "+B.tier+"+ \xB7 "+$t[Math.max(B.material,B.tier+3)]+" or better \xB7 "+B.focus.join(", ")+(B.minimum?" \u2265 "+B.minimum:" preferred")+(B.index===8?" \xB7 Masterwork":""),fe=B.due?"Due day "+B.due:B.days+" days including today",me=B.fee+" silver"+(B.deposit?" including "+B.deposit+" deposit":"")+" plus stock value \xB7 +5 for "+["Moonsteel","Midnight","River mist"][B.finish]+" on time";return{terms:$,due:fe,pay:me}}function W(B,$,fe,me){let xe=t.day,{terms:Ce,due:he,pay:Se}=q(B),Pe=[Ce,he+" \xB7 Due day "+(xe+B.days-1),Se];B.index===1&&Pe.push("Metal and charcoal supplied"),Fc({speaker:B.client,portrait:Po(B.index),place:"River Gate \xB7 Commission",heading:B.title,message:B.brief,terms:Pe,action:"Accept brief",back:"Review later",confirm(){let ke=qa(e).find(Ke=>Ke.index===B.index);xe===t.day&&ke&&!ke.due&&ke.orderId===B.orderId&&ke.brief===B.brief&&Uc(e,B.index)?fe():me("The offer has changed. Review the current terms.")}},$),r(580)}function J(){let B=Xh(e),$=e.count>=4&&!e.royal?"<p>Court \xB7 "+B.excellent+"/3 distinct Masterwork briefs \xB7 "+e.skill+"/15 guild points \xB7 "+(B.referral?"Regional referral earned":"Earn a recommendation with 4 personal trust and 6 standing in that region.")+"</p>":"",fe=e.archive[0];return(e.count>2&&fe?.verdict?"<p>"+fe.client+" \xB7 "+fe.verdict+"</p>":"")+$+qa(e).map(xe=>{let Ce=!!xe.due,he='<small class="briefTitle">'+xe.client+" \xB7 "+xe.title+"</small>";if(Po(xe.index)&&!Ce){let We=qh(e,xe.index),rt=()=>W(xe,u("brief"+xe.index),()=>{F("Accepted \xB7 "+xe.title),h.querySelector(".leafTitle")?.focus()},Q=>I(-1,Q));return(We?'<p class="request">'+We+"</p>":"")+he+E("Speak to "+xe.client,rt,!0,"brief"+xe.index)}let{terms:Se,due:Pe,pay:ke}=q(xe),be=()=>{Uc(e,xe.index)&&F("Accepted \xB7 "+xe.title)},Ke=Ce?(xe.replacement?"<p>Replacement supplies issued.</p>":"")+(t.day>xe.due?"<p>Late delivery accepted without premium or trust.</p>":"")+(xe.index>=2&&!rr(t).some(We=>We[0].commission?.orderId===xe.orderId)?E("Release brief",()=>{Xv(e,xe)&&F("Brief released. Your stock is unchanged.")},!0,xe===e.active?"releaseBrief":"releaseBrief"+xe.index,"link"):""):E("Accept \xB7 "+xe.client,be,!0,"brief"+xe.index);return he+'<p class="request">\u201C'+xe.brief+'\u201D</p><div class="by">'+Se+"<br>"+Pe+" \xB7 "+ke+"<br>Personal trust "+(e.trust?.[xe.patronId]??0)+(xe.index<2?" \xB7 Metal and charcoal supplied":"")+"</div>"+Ke}).join("<hr>")}function ie(){return'<div class="waypoints">'+Yn.map(({id:$,name:fe,visit:me},xe)=>T(xe)?E(Es($)+($==="knight"?"Yard \xB7 ":"")+fe,()=>S(xe),!0,me):"").join("")+"</div>"+my(e,E,i,L)+'<div class="milestone">'+Dh(t)+"<br>Renown "+t.shift.rep+" \xB7 "+(Qe(t)<30?"Visitors at Smithing 30":kc(t))+"</div>"}function V(){return'<div class="by">Smithing '+Qe(t)+" \xB7 "+t.stamina+" stamina</div>"}let G=(B,$,fe)=>Bh(t,B,$,r,fe),te=by(e,E,F,I,G,()=>S(3));function se(){if(!y()||ri||t.pending?.length||Qe(t)<30||document.hidden)return;let B=t.shift,$=Gi(t).find(Ce=>!Ce.due&&!Ce.seen);if(!$||B.visitDay===t.day)return;w.pause();let fe=document.createElement("dialog");fe.id="visitor";let me={},xe=(Ce,he,Se,Pe)=>(me[Pe]=he,'<button id="'+Pe+'" class="'+(Pe.startsWith("accept")?"primary":"sub")+'">'+Ce+"</button>");fe.innerHTML="<small>A VISITOR AT THE SMITHY</small><br>"+te.orders($,xe)+'<button id="later" class="sub">Review later in the journal</button>',document.body.append(fe),fe.onclose=()=>fe.remove(),fe.onclick=Ce=>{let he=Ce.target.id;(he==="later"||me[he])&&(fe.close(),fe.remove(),me[he]&&(I(8),me[he]()))},fe.showModal(),$.seen=!0,B.visitDay=t.day,i(),r(580)}function _e(){return"<p>One serving of each per day. Stamina stops at 120.</p>"+fm.map((B,$)=>{let fe=t.shift.meals?.[$]===t.day;return E(B.name+" \xB7 "+B.price+' silver<div class="by">'+(fe?"Back tomorrow":"+"+B.gain+" stamina")+"</div>",()=>F(Mv(e,$)),!fe&&t.stamina<120&&e.silver>=B.price,"meal"+$)}).join("")+E("Return to work",A)}function Le(){return[!1,!0].map(B=>"<small>"+(B?"Dagger table":"Wall rack")+"</small>"+(Jh(t.items,B).map($=>'<p class="stockLine">'+d.image($)+$.name+" \xB7 #"+$.id+" \xB7 "+$.value+" silver</p>").join("")||"<p>Space for five pieces.</p>")).join("<hr>")+E("Inspect stock",()=>d.open(!0))}function we(){u("log").textContent="Day "+t.day+" \xB7 "+$r(t)+" \xB7 Journal",u("world").style.filter="brightness("+(t.shift.minute<360||t.shift.minute>=1260?.57:t.shift.minute>=1020?.8:1)+")",u("deskTime")&&(u("deskTime").textContent="D"+t.day+" \xB7 "+$r(t).slice(0,5)),u("queue")&&(u("queue").textContent=Hm(t))}let Re=setInterval(()=>{e.loading||se(),we()},500);function Ae(){return V()+xc(t).map(([[B,$],[fe,me],xe],Ce)=>{let he=gc(t,10),Se=Ic(t,Ce?Ce<4?3.5:5:2.5),Pe=vo(t)>=xe&&t.stock[B]>=$&&(!Ce||t.stock[1]>=1)&&hh(t)>=he;return E($+" "+$t[B]+" \u2192 "+me+" "+$t[fe]+(Ce===7?" + 1 crude iron":"")+'<div class="by">'+(vo(t)<xe?"Requires Smithing "+xe:(Ce?"1 charcoal \xB7 ":"")+he+" stamina \xB7 "+or(t,30))+"</div>",()=>G("Refining "+$t[fe],Se,()=>{let ke=mo(Qe(t),xe).q,be=ux(t,Ce);be&&(go(t,fe,me,ke),sr(e,30),F(Lr([ke])+" \xB7 "+be,"ref"+Ce))}),Pe,"ref"+Ce)}).join("")}function Y(){return V()+"<p>One piece per firing.</p>"+(t.items.map((B,$)=>{let fe=gc(t,16);return E(B.name+(B.id?" #"+B.id:"")+" \xB7 1 charcoal \xB7 "+fe+" stamina \xB7 "+or(t,45),()=>G("Salvage \xB7 "+B.name,Ic(t,3+B.tier*.55),()=>{let me=hx(t,$);me&&(go(t,B.id?3+B.tier:Math.max(4,B.tier+2),2,mo(Qe(t),B.tier*5).q),sr(e,45),F(me,"smelt"))}),t.stock[1]>=1&&hh(t)>=fe,"smelt"+$)}).join("")||"<p>No salvage. Visit Trade.</p>")}function k(B){let $=e.silver-B;return $<0?-$+" silver short":$+" silver left"}function de(){return(t.shift.tools?"":E("Improve bench \xB7 45 silver \xB7 10% faster routine work",()=>{e.silver-=45,t.shift.tools=!0,F("Bench improved")},e.silver>=45))+E("Sell from stock \u2192",()=>d.open(!0),!0,"tradeStudio")+E("Collect salvage \xB7 Free daily",()=>{let B=(t.day-1)%Gt.length,$=Math.min(5,2+Math.floor(Qe(t)/20));t.items.push({type:B,tier:$,name:"Salvaged "+Gt[B]}),t.stock[0]+=4,t.stock[2]+=2,t.lootDay=t.day,F("+4 hardwood \xB7 +2 ore \xB7 "+Gt[B],"loot")},t.lootDay!==t.day,"loot")+[0,2,1].map(B=>{let $=[3,5,4][B];return E("Buy 4 "+$t[B]+" \xB7 "+$+' silver<div class="by">'+t.stock[B]+" in stock \xB7 "+or(t,15)+" \xB7 "+k($)+"</div>",()=>{e.silver-=$,sr(e,15),t.stock[B]+=4,F("Bought 4 "+$t[B]+" \xB7 \u2212"+$+" silver")},e.silver>=$,"buy"+B)}).join("")+(t.helper?"<p>Mira \xB7 "+t.energy+" stamina</p>":E('Hire a charcoal burner \xB7 30 silver<div class="by">'+k(30)+"</div>",()=>{e.silver-=30,t.helper=!0,F("Mira hired \xB7 Open Production to assign work")},e.silver>=30,"hire"))}function K(){if(ri||d.running()||document.querySelector("dialog[open]"))return;let B=m===3||w.nearby(3);w.pause(),jv(e,{atForge:B,meetPatron:W,changed(){i(),g.hidden?(L(),d.refresh()):R()},inspect:s,test:T(9)?$=>{d.close(),R(),w.go(9,$)}:null,start($,fe){if(B){m=x=3,L(),fe?d.resume():d.open(!1,$?.id<2?$.id:-1);return}d.close(),R(),A();let me=document.createElement("div");me.id="orderCue",me.setAttribute("role","status"),me.textContent=($?lr($):"Workshop stock")+" \xB7 Walk to the Forge to "+(fe?"resume":"begin"),u("orderCue")?.remove(),f.append(me),setTimeout(()=>me.remove(),6500)}})}u("commissions").onclick=K;function ae(){let B=ko(e),$=E("Open forge \u2192",()=>d.open(!1,B?.id<2?B.id:-1),!0,"forgeStudio","primary")+E("Commissions"+(B?" \xB7 "+lr(B)+" \xB7 "+Cs(B):" \xB7 Select work"),K,!0,"forgeOrders"),fe=E("Tools \xB7 Nails & horseshoes",()=>d.open(!1,0),!0,"openTools")+E("Production & staff",()=>I(7));return xo(t)?(e.signature?"":E("Choose your mark",o,!0,"stamp","primary"))+$+fe:$+fe+"<p>Make nails and reach Smithing 5 to sign your mark. First dagger at 10.</p>"}function X(){return te.bed()}function ee(){return Rs(["Stock",E(t.shift.goods[0]+" nails \xB7 "+t.shift.goods[1]+" horseshoes \u2192",()=>I(7))+E("Browse stock in 3D \u2192",()=>d.open(!0),!0,"stockStudio","primary")+(t.items.map((B,$)=>'<p class="stockLine">'+d.image(B)+B.name+" \xB7 Tier "+B.tier+(B.id&&B.parts?" \xB7 #"+B.id+' <b class="testStatus">'+Xa(B)+"</b>":"")+(B.id===t.equipped?" \xB7 Equipped":"")+'</p><div class="row">'+(B.id&&B.parts&&T(9)?C(As(B)===3?"Practice":As(B)?"Continue test":"Test",()=>w.go(9,B.id),"testPiece"+B.id):"")+(B.id&&[0,3].includes(B.type)?C("Inspect",()=>s(B),"inspect"+$):"")+(B.id?C(B.id===t.equipped?"Unequip":"Equip",()=>{t.equipped=t.equipped===B.id?null:B.id,F("Loadout updated")}):"")+C("Sell \xB7 "+(B.value||5),()=>{yo(t,$),e.silver+=B.value||5,F("Sold "+B.name)},"sell"+$)+C("Smelt \u2192",()=>S(1))+"</div><hr>").join("")||"<p>No weapons in stock.</p>")],["Supplies",z()])}function oe(){return Rs(["Endurance","<p>"+Dh(t)+"</p><p>Endurance "+t.end+" \xB7 +"+t.end*10+"% XP<br>Learning limit "+mc(t)+" \xB7 "+t.xp+" XP</p>"+E("Raise Endurance \xB7 "+uh(t)+" points",()=>{t.end++,F("Learning limit raised")},uh(t)>0,"raise")+'<div class="by">Earn a point every 15 levels. Nails train to 10, horseshoes to 25. Forged designs train 50 levels past their requirement.</div>'],["Unlocks",cx.map(([B,$,fe])=>"<p>"+(Qe(t)>=B?"\u2713 ":"")+B+" \xB7 "+$+'</p><div class="by">'+fe+"</div>").join("")+(t.helper?"<p>Mira \xB7 Smithing "+Math.floor(t.helperXP/10)+" \xB7 "+t.energy+" stamina</p>":"")])}function L(){_.clear(),rn(t),we(),f.hidden||w.exhibit(t.items),f.dataset.station=String(x),u("meters").innerHTML=C("Smithing "+Qe(t)+" \u203A",()=>I(6),"skills")+'<span class="energy">Stamina <span class="bar"><div style="width:'+100*t.stamina/120+'%"></div></span>'+t.stamina+'</span><span class="coins">'+e.silver+" silver</span>"+C("Inventory ("+t.items.length+")",()=>I(5),"bag");let B='<div id="funds"><b id="balance">'+e.silver+' silver</b><span class="energy">'+t.stamina+' stamina</span><strong>Guild Ledger</strong><span class="deskSkill">Smithing '+Qe(t)+" \xB7 "+t.xp+' XP</span><span id="deskTime">D'+t.day+" \xB7 "+$r(t).slice(0,5)+"</span>"+E("\xD7 Close",A,!0,"shut","link")+"</div>",$=new Map([[-1,"Overview"],[5,"Inventory"],[6,"Perks"],[8,Gi(t).length?"Orders \xB7 "+Gi(t).length:"Orders"],[7,"Staff"]]);m>=0&&$.set(m,Za[m]);let fe='<div class="deskNav"><div class="categoryBar" role="group" aria-label="Journal categories">'+Array.from($,([ke,be])=>E(be,()=>I(ke),!0,ke===8?"orders":ke===7?"staff":"",ke===x?"lit":"")).join("")+"</div>"+(e.signature?C("Mark",o,"editMark"):"")+"</div>",me="<h1>"+Za[x]+"</h1>",xe='<div id="advice">'+O()+(x<0?C("Ask the master",P,"askMaster"):"")+"</div>",Ce=x<0?Rs(["Commission",xe],["Walk to",ie()]):xe+(x<=3&&(x===3?t.stamina:hh(t))<bo?E("Low stamina \xB7 Walk to rest",()=>S(4)):"")+[Ae,Y,de,ae,X,ee,oe,te.staff,te.orders,()=>'<img style="width:100%" src="'+zm+'" alt="Ye Smith\u2019s Calling \xB7 A guide to the trade">',()=>'<img style="width:100%" src="'+Fm+'" alt="Market rates by quality in silver">',_e,Le][x](),he=x<0?Ce:x<=3?Rs([Za[x],Ce],["Supplies",z()]):me+Ce,Se='<div class="resources">'+$t.map((ke,be)=>'<span title="'+ke+" \xB7 "+Lr(un(t)[be])+'">'+Hc(be)+t.stock[be]+"</span>").join("")+"</div>";u("purse")?.remove(),f.insertAdjacentHTML("beforeend",'<div id="purse"><div class="milestone">'+(Qe(t)<30?"Visitors at Smithing 30 \xB7 "+Qe(t)+" / 30":Dh(t))+"</div>"+Se+"</div>");let Pe='<div class="bindings" aria-hidden="true"><i></i><i></i><i></i><i></i></div>';h.innerHTML=Pe+B+Se+fe+'<div class="scrollDesk">'+(l()?"":"<p>Session only \xB7 Storage unavailable</p>")+(p?'<div role="status" id="notice">'+p+"</div>":"")+he+"</div>",h.querySelectorAll(".categoryBar button").forEach(ke=>ke.setAttribute("aria-pressed",String(ke.classList.contains("lit")))),document.querySelectorAll("#shop [data-act]").forEach(ke=>ke.onclick=_.get(ke.dataset.act))}h.addEventListener("focusin",B=>{let $=B.target.closest(".leaf");$&&h.querySelectorAll(".leafTitle").forEach(fe=>fe.setAttribute("aria-pressed",String($.contains(fe))))}),h.addEventListener("click",B=>{let $=B.target.closest(".leafTitle");if(!$)return;let me=$.nextElementSibling.querySelector("button:enabled")??$;$.scrollIntoView({block:"start"}),me.focus({preventScroll:!0}),me.scrollIntoView({block:"nearest"})});function R(B=!1,$=""){let fe=f.hidden,me=x;if(f.hidden=!1,g.hidden=!0,p="",A(),w.set(!0),B)return I(-1,$);fe&&me>=0?I(me):L()}function j(){clearInterval(Re),M.disconnect(),u("log").onclick=null,f.querySelectorAll("button[data-act]").forEach(B=>B.onclick=null),_.clear(),w.dispose()}function le(){!y()||ri||((!b||x!==-1)&&I(),u("regionalMap").click())}return Object.assign(R,{follow:N,dispose:j,map:le,pad:w.pad,ready:w.ready,listen:w.listen,inventory:()=>I(5)})}function Qh(n){let e=new Set;n.traverse(t=>{let{geometry:i,material:r}=t;if(i&&e.add(i),!!r){for(let s of Array.isArray(r)?r:[r])if(!e.has(s)){e.add(s);for(let o of Object.values(s))o instanceof Xt&&e.add(o)}}});for(let t of e)t.dispose();n.clear()}function ef(n,e=!1){let t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),r=new Set(Object.keys(n[0].morphAttributes)),s={},o={},a=n[0].morphTargetsRelative,l=new dt,c=0;for(let d=0;d<n.length;++d){let u=n[d],h=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in u.attributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;s[f]===void 0&&(s[f]=[]),s[f].push(u.attributes[f]),h++}if(h!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in u.morphAttributes){if(!r.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(u.morphAttributes[f])}if(e){let f;if(t)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,f,d),c+=f}}if(t){let d=0,u=[];for(let h=0;h<n.length;++h){let f=n[h].index;for(let g=0;g<f.count;++g)u.push(f.getX(g)+d);d+=n[h].attributes.position.count}l.setIndex(u)}for(let d in s){let u=Cy(s[d]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+d+" attribute."),null;l.setAttribute(d,u)}for(let d in o){let u=o[d][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[d]=[];for(let h=0;h<u;++h){let f=[];for(let x=0;x<o[d].length;++x)f.push(o[d][x][h]);let g=Cy(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+d+" morphAttribute."),null;l.morphAttributes[d].push(g)}}return l}function Cy(n){let e,t,i,r=-1,s=0;for(let c=0;c<n.length;++c){let d=n[c];if(e===void 0&&(e=d.array.constructor),e!==d.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=d.itemSize),t!==d.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=d.normalized),i!==d.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=d.gpuType),r!==d.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=d.count*t}let o=new e(s),a=new qt(o,t,i),l=0;for(let c=0;c<n.length;++c){let d=n[c];if(d.isInterleavedBufferAttribute){let u=l/t;for(let h=0,f=d.count;h<f;h++)for(let g=0;g<t;g++){let x=d.getComponent(h,g);a.setComponent(h+u,g,x)}}else o.set(d.array,l);l+=d.count*t}return r!==void 0&&(a.gpuType=r),a}function Gm(n,e){if(e===yp)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),n;if(e===Ma||e===dc){let t=n.getIndex();if(t===null){let o=[],a=n.getAttribute("position");if(a!==void 0){for(let l=0;l<a.count;l++)o.push(l);n.setIndex(o),t=n.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),n}let i=t.count-2,r=[];if(e===Ma)for(let o=1;o<=i;o++)r.push(t.getX(0)),r.push(t.getX(o)),r.push(t.getX(o+1));else for(let o=0;o<i;o++)o%2===0?(r.push(t.getX(o)),r.push(t.getX(o+1)),r.push(t.getX(o+2))):(r.push(t.getX(o+2)),r.push(t.getX(o+1)),r.push(t.getX(o)));r.length/3!==i&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let s=n.clone();return s.setIndex(r),s.clearGroups(),s}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),n}var tf=class extends Qi{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Km(t)}),this.register(function(t){return new Zm(t)}),this.register(function(t){return new s0(t)}),this.register(function(t){return new o0(t)}),this.register(function(t){return new a0(t)}),this.register(function(t){return new Jm(t)}),this.register(function(t){return new Qm(t)}),this.register(function(t){return new e0(t)}),this.register(function(t){return new t0(t)}),this.register(function(t){return new Ym(t)}),this.register(function(t){return new n0(t)}),this.register(function(t){return new jm(t)}),this.register(function(t){return new r0(t)}),this.register(function(t){return new i0(t)}),this.register(function(t){return new Xm(t)}),this.register(function(t){return new l0(t)}),this.register(function(t){return new c0(t)})}load(e,t,i,r){let s=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let c=Er.extractUrlBase(e);o=Er.resolveURL(c,this.path)}else o=Er.extractUrlBase(e);this.manager.itemStart(e);let a=function(c){r?r(c):console.error(c),s.manager.itemError(e),s.manager.itemEnd(e)},l=new xa(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{s.parse(c,o,function(d){t(d),s.manager.itemEnd(e)},a)}catch(d){a(d)}},i,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,i,r){let s,o={},a={},l=new TextDecoder;if(typeof e=="string")s=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===Dy){try{o[pt.KHR_BINARY_GLTF]=new d0(e)}catch(u){r&&r(u);return}s=JSON.parse(o[pt.KHR_BINARY_GLTF].content)}else s=JSON.parse(l.decode(e));else s=e;if(s.asset===void 0||s.asset.version[0]<2){r&&r(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new x0(s,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let d=0;d<this.pluginCallbacks.length;d++){let u=this.pluginCallbacks[d](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[u.name]=u,o[u.name]=!0}if(s.extensionsUsed)for(let d=0;d<s.extensionsUsed.length;++d){let u=s.extensionsUsed[d],h=s.extensionsRequired||[];switch(u){case pt.KHR_MATERIALS_UNLIT:o[u]=new $m;break;case pt.KHR_DRACO_MESH_COMPRESSION:o[u]=new u0(s,this.dracoLoader);break;case pt.KHR_TEXTURE_TRANSFORM:o[u]=new h0;break;case pt.KHR_MESH_QUANTIZATION:o[u]=new f0;break;default:h.indexOf(u)>=0&&a[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(i,r)}parseAsync(e,t){let i=this;return new Promise(function(r,s){i.parse(e,t,r,s)})}};function yT(){let n={};return{get:function(e){return n[e]},add:function(e,t){n[e]=t},remove:function(e){delete n[e]},removeAll:function(){n={}}}}var pt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Xm=class{constructor(e){this.parser=e,this.name=pt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let i=0,r=t.length;i<r;i++){let s=t[i];s.extensions&&s.extensions[this.name]&&s.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,s.extensions[this.name].light)}}_loadLight(e){let t=this.parser,i="light:"+e,r=t.cache.get(i);if(r)return r;let s=t.json,l=((s.extensions&&s.extensions[this.name]||{}).lights||[])[e],c,d=new Xe(16777215);l.color!==void 0&&d.setRGB(l.color[0],l.color[1],l.color[2],gn);let u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new nc(d),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new Pi(d),c.distance=u;break;case"spot":c=new tc(d),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),jr(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),r=Promise.resolve(c),t.cache.add(i,r),r}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,i=this.parser,s=i.json.nodes[e],a=(s.extensions&&s.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return i._getNodeRef(t.cache,a,l)})}},$m=class{constructor(){this.name=pt.KHR_MATERIALS_UNLIT}getMaterialType(){return gt}extendParams(e,t,i){let r=[];e.color=new Xe(1,1,1),e.opacity=1;let s=t.pbrMetallicRoughness;if(s){if(Array.isArray(s.baseColorFactor)){let o=s.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],gn),e.opacity=o[3]}s.baseColorTexture!==void 0&&r.push(i.assignTexture(e,"map",s.baseColorTexture,ft))}return Promise.all(r)}},Ym=class{constructor(e){this.parser=e,this.name=pt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let r=this.parser.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=r.extensions[this.name].emissiveStrength;return s!==void 0&&(t.emissiveIntensity=s),Promise.resolve()}},Km=class{constructor(e){this.parser=e,this.name=pt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:qn}extendMaterialParams(e,t){let i=this.parser,r=i.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],o=r.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&s.push(i.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&s.push(i.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(s.push(i.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Me(a,a)}return Promise.all(s)}},Zm=class{constructor(e){this.parser=e,this.name=pt.KHR_MATERIALS_DISPERSION}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:qn}extendMaterialParams(e,t){let r=this.parser.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=r.extensions[this.name];return t.dispersion=s.dispersion!==void 0?s.dispersion:0,Promise.resolve()}},jm=class{constructor(e){this.parser=e,this.name=pt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:qn}extendMaterialParams(e,t){let i=this.parser,r=i.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],o=r.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&s.push(i.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&s.push(i.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(s)}},Jm=class{constructor(e){this.parser=e,this.name=pt.KHR_MATERIALS_SHEEN}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:qn}extendMaterialParams(e,t){let i=this.parser,r=i.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[];t.sheenColor=new Xe(0,0,0),t.sheenRoughness=0,t.sheen=1;let o=r.extensions[this.name];if(o.sheenColorFactor!==void 0){let a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],gn)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&s.push(i.assignTexture(t,"sheenColorMap",o.sheenColorTexture,ft)),o.sheenRoughnessTexture!==void 0&&s.push(i.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(s)}},Qm=class{constructor(e){this.parser=e,this.name=pt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:qn}extendMaterialParams(e,t){let i=this.parser,r=i.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],o=r.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&s.push(i.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(s)}},e0=class{constructor(e){this.parser=e,this.name=pt.KHR_MATERIALS_VOLUME}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:qn}extendMaterialParams(e,t){let i=this.parser,r=i.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],o=r.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&s.push(i.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;let a=o.attenuationColor||[1,1,1];return t.attenuationColor=new Xe().setRGB(a[0],a[1],a[2],gn),Promise.all(s)}},t0=class{constructor(e){this.parser=e,this.name=pt.KHR_MATERIALS_IOR}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:qn}extendMaterialParams(e,t){let r=this.parser.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=r.extensions[this.name];return t.ior=s.ior!==void 0?s.ior:1.5,Promise.resolve()}},n0=class{constructor(e){this.parser=e,this.name=pt.KHR_MATERIALS_SPECULAR}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:qn}extendMaterialParams(e,t){let i=this.parser,r=i.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],o=r.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&s.push(i.assignTexture(t,"specularIntensityMap",o.specularTexture));let a=o.specularColorFactor||[1,1,1];return t.specularColor=new Xe().setRGB(a[0],a[1],a[2],gn),o.specularColorTexture!==void 0&&s.push(i.assignTexture(t,"specularColorMap",o.specularColorTexture,ft)),Promise.all(s)}},i0=class{constructor(e){this.parser=e,this.name=pt.EXT_MATERIALS_BUMP}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:qn}extendMaterialParams(e,t){let i=this.parser,r=i.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],o=r.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&s.push(i.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(s)}},r0=class{constructor(e){this.parser=e,this.name=pt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:qn}extendMaterialParams(e,t){let i=this.parser,r=i.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],o=r.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&s.push(i.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(s)}},s0=class{constructor(e){this.parser=e,this.name=pt.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,i=t.json,r=i.textures[e];if(!r.extensions||!r.extensions[this.name])return null;let s=r.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(i.extensionsRequired&&i.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,s.source,o)}},o0=class{constructor(e){this.parser=e,this.name=pt.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){let t=this.name,i=this.parser,r=i.json,s=r.textures[e];if(!s.extensions||!s.extensions[t])return null;let o=s.extensions[t],a=r.images[o.source],l=i.textureLoader;if(a.uri){let c=i.options.manager.getHandler(a.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return i.loadTextureImage(e,o.source,l);if(r.extensionsRequired&&r.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return i.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},a0=class{constructor(e){this.parser=e,this.name=pt.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){let t=this.name,i=this.parser,r=i.json,s=r.textures[e];if(!s.extensions||!s.extensions[t])return null;let o=s.extensions[t],a=r.images[o.source],l=i.textureLoader;if(a.uri){let c=i.options.manager.getHandler(a.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return i.loadTextureImage(e,o.source,l);if(r.extensionsRequired&&r.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return i.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},l0=class{constructor(e){this.name=pt.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,i=t.bufferViews[e];if(i.extensions&&i.extensions[this.name]){let r=i.extensions[this.name],s=this.parser.getDependency("buffer",r.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return s.then(function(a){let l=r.byteOffset||0,c=r.byteLength||0,d=r.count,u=r.byteStride,h=new Uint8Array(a,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(d,u,h,r.mode,r.filter).then(function(f){return f.buffer}):o.ready.then(function(){let f=new ArrayBuffer(d*u);return o.decodeGltfBuffer(new Uint8Array(f),d,u,h,r.mode,r.filter),f})})}else return null}},c0=class{constructor(e){this.name=pt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,i=t.nodes[e];if(!i.extensions||!i.extensions[this.name]||i.mesh===void 0)return null;let r=t.meshes[i.mesh];for(let c of r.primitives)if(c.mode!==_i.TRIANGLES&&c.mode!==_i.TRIANGLE_STRIP&&c.mode!==_i.TRIANGLE_FAN&&c.mode!==void 0)return null;let o=i.extensions[this.name].attributes,a=[],l={};for(let c in o)a.push(this.parser.getDependency("accessor",o[c]).then(d=>(l[c]=d,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(c=>{let d=c.pop(),u=d.isGroup?d.children:[d],h=c[0].count,f=[];for(let g of u){let x=new ot,m=new H,p=new Dn,b=new H(1,1,1),v=new Dl(g.geometry,g.material,h);for(let y=0;y<h;y++)l.TRANSLATION&&m.fromBufferAttribute(l.TRANSLATION,y),l.ROTATION&&p.fromBufferAttribute(l.ROTATION,y),l.SCALE&&b.fromBufferAttribute(l.SCALE,y),v.setMatrixAt(y,x.compose(m,p,b));for(let y in l)if(y==="_COLOR_0"){let w=l[y];v.instanceColor=new us(w.array,w.itemSize,w.normalized)}else y!=="TRANSLATION"&&y!=="ROTATION"&&y!=="SCALE"&&g.geometry.setAttribute(y,l[y]);Pt.prototype.copy.call(v,g),this.parser.assignFinalMaterial(v),f.push(v)}return d.isGroup?(d.clear(),d.add(...f),d):f[0]}))}},Dy="glTF",qc=12,ky={JSON:1313821514,BIN:5130562},d0=class{constructor(e){this.name=pt.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,qc),i=new TextDecoder;if(this.header={magic:i.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Dy)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let r=this.header.length-qc,s=new DataView(e,qc),o=0;for(;o<r;){let a=s.getUint32(o,!0);o+=4;let l=s.getUint32(o,!0);if(o+=4,l===ky.JSON){let c=new Uint8Array(e,qc+o,a);this.content=i.decode(c)}else if(l===ky.BIN){let c=qc+o;this.body=e.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},u0=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=pt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let i=this.json,r=this.dracoLoader,s=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},l={},c={};for(let d in o){let u=m0[d]||d.toLowerCase();a[u]=o[d]}for(let d in e.attributes){let u=m0[d]||d.toLowerCase();if(o[d]!==void 0){let h=i.accessors[e.attributes[d]],f=ja[h.componentType];c[u]=f.name,l[u]=h.normalized===!0}}return t.getDependency("bufferView",s).then(function(d){return new Promise(function(u,h){r.decodeDracoFile(d,function(f){for(let g in f.attributes){let x=f.attributes[g],m=l[g];m!==void 0&&(x.normalized=m)}u(f)},a,c,gn,h)})})}},h0=class{constructor(){this.name=pt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},f0=class{constructor(){this.name=pt.KHR_MESH_QUANTIZATION}},nf=class extends Sr{constructor(e,t,i,r){super(e,t,i,r)}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,s=e*r*3+r;for(let o=0;o!==r;o++)t[o]=i[s+o];return t}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,d=r-t,u=(i-t)/d,h=u*u,f=h*u,g=e*c,x=g-c,m=-2*f+3*h,p=f-h,b=1-m,v=p-h+u;for(let y=0;y!==a;y++){let w=o[x+y+a],T=o[x+y+l]*d,S=o[g+y+a],A=o[g+y]*d;s[y]=b*w+v*T+m*S+p*A}return s}},bT=new Dn,p0=class extends nf{interpolate_(e,t,i,r){let s=super.interpolate_(e,t,i,r);return bT.fromArray(s).normalize().toArray(s),s}},_i={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},ja={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Iy={9728:mn,9729:Ln,9984:yu,9985:ya,9986:ao,9987:Li},Py={33071:Xi,33648:aa,10497:Jt},Vm={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},m0={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Ps={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},_T={CUBICSPLINE:void 0,LINEAR:Xs,STEP:qs},Wm={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function wT(n){return n.DefaultMaterial===void 0&&(n.DefaultMaterial=new Ht({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:ki})),n.DefaultMaterial}function No(n,e,t){for(let i in t.extensions)n[i]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[i]=t.extensions[i])}function jr(n,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(n.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function MT(n,e,t){let i=!1,r=!1,s=!1;for(let c=0,d=e.length;c<d;c++){let u=e[c];if(u.POSITION!==void 0&&(i=!0),u.NORMAL!==void 0&&(r=!0),u.COLOR_0!==void 0&&(s=!0),i&&r&&s)break}if(!i&&!r&&!s)return Promise.resolve(n);let o=[],a=[],l=[];for(let c=0,d=e.length;c<d;c++){let u=e[c];if(i){let h=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):n.attributes.position;o.push(h)}if(r){let h=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):n.attributes.normal;a.push(h)}if(s){let h=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):n.attributes.color;l.push(h)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){let d=c[0],u=c[1],h=c[2];return i&&(n.morphAttributes.position=d),r&&(n.morphAttributes.normal=u),s&&(n.morphAttributes.color=h),n.morphTargetsRelative=!0,n})}function ST(n,e){if(n.updateMorphTargets(),e.weights!==void 0)for(let t=0,i=e.weights.length;t<i;t++)n.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(n.morphTargetInfluences.length===t.length){n.morphTargetDictionary={};for(let i=0,r=t.length;i<r;i++)n.morphTargetDictionary[t[i]]=i}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function TT(n){let e,t=n.extensions&&n.extensions[pt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+qm(t.attributes):e=n.indices+":"+qm(n.attributes)+":"+n.mode,n.targets!==void 0)for(let i=0,r=n.targets.length;i<r;i++)e+=":"+qm(n.targets[i]);return e}function qm(n){let e="",t=Object.keys(n).sort();for(let i=0,r=t.length;i<r;i++)e+=t[i]+":"+n[t[i]]+";";return e}function g0(n){switch(n){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function AT(n){return n.search(/\.jpe?g($|\?)/i)>0||n.search(/^data\:image\/jpeg/)===0?"image/jpeg":n.search(/\.webp($|\?)/i)>0||n.search(/^data\:image\/webp/)===0?"image/webp":n.search(/\.ktx2($|\?)/i)>0||n.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var ET=new ot,x0=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new yT,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let i=!1,r=-1,s=!1,o=-1;if(typeof navigator<"u"){let a=navigator.userAgent;i=/^((?!chrome|android).)*safari/i.test(a)===!0;let l=a.match(/Version\/(\d+)/);r=i&&l?parseInt(l[1],10):-1,s=a.indexOf("Firefox")>-1,o=s?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||i&&r<17||s&&o<98?this.textureLoader=new ln(this.options.manager):this.textureLoader=new ic(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new xa(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let i=this,r=this.json,s=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([i.getDependencies("scene"),i.getDependencies("animation"),i.getDependencies("camera")])}).then(function(o){let a={scene:o[0][r.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:r.asset,parser:i,userData:{}};return No(s,a,r),jr(a,r),Promise.all(i._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(let l of a.scenes)l.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],i=this.json.meshes||[];for(let r=0,s=t.length;r<s;r++){let o=t[r].joints;for(let a=0,l=o.length;a<l;a++)e[o[a]].isBone=!0}for(let r=0,s=e.length;r<s;r++){let o=e[r];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(i[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,i){if(e.refs[t]<=1)return i;let r=i.clone(),s=(o,a)=>{let l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(let[c,d]of o.children.entries())s(d,a.children[c])};return s(i,r),r.name+="_instance_"+e.uses[t]++,r}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let i=0;i<t.length;i++){let r=e(t[i]);if(r)return r}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let i=[];for(let r=0;r<t.length;r++){let s=e(t[r]);s&&i.push(s)}return i}getDependency(e,t){let i=e+":"+t,r=this.cache.get(i);if(!r){switch(e){case"scene":r=this.loadScene(t);break;case"node":r=this._invokeOne(function(s){return s.loadNode&&s.loadNode(t)});break;case"mesh":r=this._invokeOne(function(s){return s.loadMesh&&s.loadMesh(t)});break;case"accessor":r=this.loadAccessor(t);break;case"bufferView":r=this._invokeOne(function(s){return s.loadBufferView&&s.loadBufferView(t)});break;case"buffer":r=this.loadBuffer(t);break;case"material":r=this._invokeOne(function(s){return s.loadMaterial&&s.loadMaterial(t)});break;case"texture":r=this._invokeOne(function(s){return s.loadTexture&&s.loadTexture(t)});break;case"skin":r=this.loadSkin(t);break;case"animation":r=this._invokeOne(function(s){return s.loadAnimation&&s.loadAnimation(t)});break;case"camera":r=this.loadCamera(t);break;default:if(r=this._invokeOne(function(s){return s!=this&&s.getDependency&&s.getDependency(e,t)}),!r)throw new Error("Unknown type: "+e);break}this.cache.add(i,r)}return r}getDependencies(e){let t=this.cache.get(e);if(!t){let i=this,r=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(r.map(function(s,o){return i.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],i=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[pt.KHR_BINARY_GLTF].body);let r=this.options;return new Promise(function(s,o){i.load(Er.resolveURL(t.uri,r.path),s,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(i){let r=t.byteLength||0,s=t.byteOffset||0;return i.slice(s,s+r)})}loadAccessor(e){let t=this,i=this.json,r=this.json.accessors[e];if(r.bufferView===void 0&&r.sparse===void 0){let o=Vm[r.type],a=ja[r.componentType],l=r.normalized===!0,c=new a(r.count*o);return Promise.resolve(new qt(c,o,l))}let s=[];return r.bufferView!==void 0?s.push(this.getDependency("bufferView",r.bufferView)):s.push(null),r.sparse!==void 0&&(s.push(this.getDependency("bufferView",r.sparse.indices.bufferView)),s.push(this.getDependency("bufferView",r.sparse.values.bufferView))),Promise.all(s).then(function(o){let a=o[0],l=Vm[r.type],c=ja[r.componentType],d=c.BYTES_PER_ELEMENT,u=d*l,h=r.byteOffset||0,f=r.bufferView!==void 0?i.bufferViews[r.bufferView].byteStride:void 0,g=r.normalized===!0,x,m;if(f&&f!==u){let p=Math.floor(h/f),b="InterleavedBuffer:"+r.bufferView+":"+r.componentType+":"+p+":"+r.count,v=t.cache.get(b);v||(x=new c(a,p*f,r.count*f/d),v=new Zs(x,f/d),t.cache.add(b,v)),m=new cs(v,l,h%f/d,g)}else a===null?x=new c(r.count*l):x=new c(a,h,r.count*l),m=new qt(x,l,g);if(r.sparse!==void 0){let p=Vm.SCALAR,b=ja[r.sparse.indices.componentType],v=r.sparse.indices.byteOffset||0,y=r.sparse.values.byteOffset||0,w=new b(o[1],v,r.sparse.count*p),T=new c(o[2],y,r.sparse.count*l);a!==null&&(m=new qt(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let S=0,A=w.length;S<A;S++){let M=w[S];if(m.setX(M,T[S*l]),l>=2&&m.setY(M,T[S*l+1]),l>=3&&m.setZ(M,T[S*l+2]),l>=4&&m.setW(M,T[S*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=g}return m})}loadTexture(e){let t=this.json,i=this.options,s=t.textures[e].source,o=t.images[s],a=this.textureLoader;if(o.uri){let l=i.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(e,s,a)}loadTextureImage(e,t,i){let r=this,s=this.json,o=s.textures[e],a=s.images[t],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,i).then(function(d){d.flipY=!1,d.name=o.name||a.name||"",d.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(d.name=a.uri);let h=(s.samplers||{})[o.sampler]||{};return d.magFilter=Iy[h.magFilter]||Ln,d.minFilter=Iy[h.minFilter]||Li,d.wrapS=Py[h.wrapS]||Jt,d.wrapT=Py[h.wrapT]||Jt,d.generateMipmaps=!d.isCompressedTexture&&d.minFilter!==mn&&d.minFilter!==Ln,r.associations.set(d,{textures:e}),d}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let i=this,r=this.json,s=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());let o=r.images[e],a=self.URL||self.webkitURL,l=o.uri||"",c=!1;if(o.bufferView!==void 0)l=i.getDependency("bufferView",o.bufferView).then(function(u){c=!0;let h=new Blob([u],{type:o.mimeType});return l=a.createObjectURL(h),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let d=Promise.resolve(l).then(function(u){return new Promise(function(h,f){let g=h;t.isImageBitmapLoader===!0&&(g=function(x){let m=new Xt(x);m.needsUpdate=!0,h(m)}),t.load(Er.resolveURL(u,s.path),g,void 0,f)})}).then(function(u){return c===!0&&a.revokeObjectURL(l),jr(u,o),u.userData.mimeType=o.mimeType||AT(o.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),u});return this.sourceCache[e]=d,d}assignTexture(e,t,i,r){let s=this;return this.getDependency("texture",i.index).then(function(o){if(!o)return null;if(i.texCoord!==void 0&&i.texCoord>0&&(o=o.clone(),o.channel=i.texCoord),s.extensions[pt.KHR_TEXTURE_TRANSFORM]){let a=i.extensions!==void 0?i.extensions[pt.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let l=s.associations.get(o);o=s.extensions[pt.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),s.associations.set(o,l)}}return r!==void 0&&(o.colorSpace=r),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,i=e.material,r=t.attributes.tangent===void 0,s=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+i.uuid,l=this.cache.get(a);l||(l=new Ii,Mn.prototype.copy.call(l,i),l.color.copy(i.color),l.map=i.map,l.sizeAttenuation=!1,this.cache.add(a,l)),i=l}else if(e.isLine){let a="LineBasicMaterial:"+i.uuid,l=this.cache.get(a);l||(l=new pa,Mn.prototype.copy.call(l,i),l.color.copy(i.color),l.map=i.map,this.cache.add(a,l)),i=l}if(r||s||o){let a="ClonedMaterial:"+i.uuid+":";r&&(a+="derivative-tangents:"),s&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=i.clone(),s&&(l.vertexColors=!0),o&&(l.flatShading=!0),r&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(i))),i=l}e.material=i}getMaterialType(){return Ht}loadMaterial(e){let t=this,i=this.json,r=this.extensions,s=i.materials[e],o,a={},l=s.extensions||{},c=[];if(l[pt.KHR_MATERIALS_UNLIT]){let u=r[pt.KHR_MATERIALS_UNLIT];o=u.getMaterialType(),c.push(u.extendParams(a,s,t))}else{let u=s.pbrMetallicRoughness||{};if(a.color=new Xe(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){let h=u.baseColorFactor;a.color.setRGB(h[0],h[1],h[2],gn),a.opacity=h[3]}u.baseColorTexture!==void 0&&c.push(t.assignTexture(a,"map",u.baseColorTexture,ft)),a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),c.push(t.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture))),o=this._invokeOne(function(h){return h.getMaterialType&&h.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(h){return h.extendMaterialParams&&h.extendMaterialParams(e,a)})))}s.doubleSided===!0&&(a.side=Lt);let d=s.alphaMode||Wm.OPAQUE;if(d===Wm.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,d===Wm.MASK&&(a.alphaTest=s.alphaCutoff!==void 0?s.alphaCutoff:.5)),s.normalTexture!==void 0&&o!==gt&&(c.push(t.assignTexture(a,"normalMap",s.normalTexture)),a.normalScale=new Me(1,1),s.normalTexture.scale!==void 0)){let u=s.normalTexture.scale;a.normalScale.set(u,u)}if(s.occlusionTexture!==void 0&&o!==gt&&(c.push(t.assignTexture(a,"aoMap",s.occlusionTexture)),s.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=s.occlusionTexture.strength)),s.emissiveFactor!==void 0&&o!==gt){let u=s.emissiveFactor;a.emissive=new Xe().setRGB(u[0],u[1],u[2],gn)}return s.emissiveTexture!==void 0&&o!==gt&&c.push(t.assignTexture(a,"emissiveMap",s.emissiveTexture,ft)),Promise.all(c).then(function(){let u=new o(a);return s.name&&(u.name=s.name),jr(u,s),t.associations.set(u,{materials:e}),s.extensions&&No(r,u,s),u})}createUniqueName(e){let t=It.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,i=this.extensions,r=this.primitiveCache;function s(a){return i[pt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(l){return Ly(l,a,t)})}let o=[];for(let a=0,l=e.length;a<l;a++){let c=e[a],d=TT(c),u=r[d];if(u)o.push(u.promise);else{let h;c.extensions&&c.extensions[pt.KHR_DRACO_MESH_COMPRESSION]?h=s(c):h=Ly(new dt,c,t),r[d]={primitive:c,promise:h},o.push(h)}}return Promise.all(o)}loadMesh(e){let t=this,i=this.json,r=this.extensions,s=i.meshes[e],o=s.primitives,a=[];for(let l=0,c=o.length;l<c;l++){let d=o[l].material===void 0?wT(this.cache):this.getDependency("material",o[l].material);a.push(d)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(l){let c=l.slice(0,l.length-1),d=l[l.length-1],u=[];for(let f=0,g=d.length;f<g;f++){let x=d[f],m=o[f],p,b=c[f];if(m.mode===_i.TRIANGLES||m.mode===_i.TRIANGLE_STRIP||m.mode===_i.TRIANGLE_FAN||m.mode===void 0)p=s.isSkinnedMesh===!0?new Pl(x,b):new it(x,b),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),m.mode===_i.TRIANGLE_STRIP?p.geometry=Gm(p.geometry,dc):m.mode===_i.TRIANGLE_FAN&&(p.geometry=Gm(p.geometry,Ma));else if(m.mode===_i.LINES)p=new Nl(x,b);else if(m.mode===_i.LINE_STRIP)p=new Qs(x,b);else if(m.mode===_i.LINE_LOOP)p=new Bl(x,b);else if(m.mode===_i.POINTS)p=new Yi(x,b);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(p.geometry.morphAttributes).length>0&&ST(p,s),p.name=t.createUniqueName(s.name||"mesh_"+e),jr(p,s),m.extensions&&No(r,p,m),t.assignFinalMaterial(p),u.push(p)}for(let f=0,g=u.length;f<g;f++)t.associations.set(u[f],{meshes:e,primitives:f});if(u.length===1)return s.extensions&&No(r,u[0],s),u[0];let h=new _t;s.extensions&&No(r,h,s),t.associations.set(h,{meshes:e});for(let f=0,g=u.length;f<g;f++)h.add(u[f]);return h})}loadCamera(e){let t,i=this.json.cameras[e],r=i[i.type];if(!r){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return i.type==="perspective"?t=new Zt(cn.radToDeg(r.yfov),r.aspectRatio||1,r.znear||1,r.zfar||2e6):i.type==="orthographic"&&(t=new ni(-r.xmag,r.xmag,r.ymag,-r.ymag,r.znear,r.zfar)),i.name&&(t.name=this.createUniqueName(i.name)),jr(t,i),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],i=[];for(let r=0,s=t.joints.length;r<s;r++)i.push(this._loadNodeShallow(t.joints[r]));return t.inverseBindMatrices!==void 0?i.push(this.getDependency("accessor",t.inverseBindMatrices)):i.push(null),Promise.all(i).then(function(r){let s=r.pop(),o=r,a=[],l=[];for(let c=0,d=o.length;c<d;c++){let u=o[c];if(u){a.push(u);let h=new ot;s!==null&&h.fromArray(s.array,c*16),l.push(h)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new Ll(a,l)})}loadAnimation(e){let t=this.json,i=this,r=t.animations[e],s=r.name?r.name:"animation_"+e,o=[],a=[],l=[],c=[],d=[];for(let u=0,h=r.channels.length;u<h;u++){let f=r.channels[u],g=r.samplers[f.sampler],x=f.target,m=x.node,p=r.parameters!==void 0?r.parameters[g.input]:g.input,b=r.parameters!==void 0?r.parameters[g.output]:g.output;x.node!==void 0&&(o.push(this.getDependency("node",m)),a.push(this.getDependency("accessor",p)),l.push(this.getDependency("accessor",b)),c.push(g),d.push(x))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(d)]).then(function(u){let h=u[0],f=u[1],g=u[2],x=u[3],m=u[4],p=[];for(let b=0,v=h.length;b<v;b++){let y=h[b],w=f[b],T=g[b],S=x[b],A=m[b];if(y===void 0)continue;y.updateMatrix&&y.updateMatrix();let M=i._createAnimationTracks(y,w,T,S,A);if(M)for(let _=0;_<M.length;_++)p.push(M[_])}return new Jl(s,void 0,p)})}createNodeMesh(e){let t=this.json,i=this,r=t.nodes[e];return r.mesh===void 0?null:i.getDependency("mesh",r.mesh).then(function(s){let o=i._getNodeRef(i.meshCache,r.mesh,s);return r.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,c=r.weights.length;l<c;l++)a.morphTargetInfluences[l]=r.weights[l]}),o})}loadNode(e){let t=this.json,i=this,r=t.nodes[e],s=i._loadNodeShallow(e),o=[],a=r.children||[];for(let c=0,d=a.length;c<d;c++)o.push(i.getDependency("node",a[c]));let l=r.skin===void 0?Promise.resolve(null):i.getDependency("skin",r.skin);return Promise.all([s,Promise.all(o),l]).then(function(c){let d=c[0],u=c[1],h=c[2];h!==null&&d.traverse(function(f){f.isSkinnedMesh&&f.bind(h,ET)});for(let f=0,g=u.length;f<g;f++)d.add(u[f]);return d})}_loadNodeShallow(e){let t=this.json,i=this.extensions,r=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let s=t.nodes[e],o=s.name?r.createUniqueName(s.name):"",a=[],l=r._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&a.push(l),s.camera!==void 0&&a.push(r.getDependency("camera",s.camera).then(function(c){return r._getNodeRef(r.cameraCache,s.camera,c)})),r._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){a.push(c)}),this.nodeCache[e]=Promise.all(a).then(function(c){let d;if(s.isBone===!0?d=new ha:c.length>1?d=new _t:c.length===1?d=c[0]:d=new Pt,d!==c[0])for(let u=0,h=c.length;u<h;u++)d.add(c[u]);if(s.name&&(d.userData.name=s.name,d.name=o),jr(d,s),s.extensions&&No(i,d,s),s.matrix!==void 0){let u=new ot;u.fromArray(s.matrix),d.applyMatrix4(u)}else s.translation!==void 0&&d.position.fromArray(s.translation),s.rotation!==void 0&&d.quaternion.fromArray(s.rotation),s.scale!==void 0&&d.scale.fromArray(s.scale);return r.associations.has(d)||r.associations.set(d,{}),r.associations.get(d).nodes=e,d}),this.nodeCache[e]}loadScene(e){let t=this.extensions,i=this.json.scenes[e],r=this,s=new _t;i.name&&(s.name=r.createUniqueName(i.name)),jr(s,i),i.extensions&&No(t,s,i);let o=i.nodes||[],a=[];for(let l=0,c=o.length;l<c;l++)a.push(r.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let d=0,u=l.length;d<u;d++)s.add(l[d]);let c=d=>{let u=new Map;for(let[h,f]of r.associations)(h instanceof Mn||h instanceof Xt)&&u.set(h,f);return d.traverse(h=>{let f=r.associations.get(h);f!=null&&u.set(h,f)}),u};return r.associations=c(s),s})}_createAnimationTracks(e,t,i,r,s){let o=[],a=e.name?e.name:e.uuid,l=[];Ps[s.path]===Ps.weights?e.traverse(function(h){h.morphTargetInfluences&&l.push(h.name?h.name:h.uuid)}):l.push(a);let c;switch(Ps[s.path]){case Ps.weights:c=Zi;break;case Ps.rotation:c=ji;break;case Ps.translation:case Ps.scale:c=Ji;break;default:i.itemSize===1?c=Zi:c=Ji;break}let d=r.interpolation!==void 0?_T[r.interpolation]:Xs,u=this._getArrayFromAccessor(i);for(let h=0,f=l.length;h<f;h++){let g=new c(l[h]+"."+Ps[s.path],t.array,u,d);r.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),o.push(g)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let i=g0(t.constructor),r=new Float32Array(t.length);for(let s=0,o=t.length;s<o;s++)r[s]=t[s]*i;t=r}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(i){let r=this instanceof ji?p0:nf;return new r(this.times,this.values,this.getValueSize()/3,i)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function RT(n,e,t){let i=e.attributes,r=new Qt;if(i.POSITION!==void 0){let a=t.json.accessors[i.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(r.set(new H(l[0],l[1],l[2]),new H(c[0],c[1],c[2])),a.normalized){let d=g0(ja[a.componentType]);r.min.multiplyScalar(d),r.max.multiplyScalar(d)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let s=e.targets;if(s!==void 0){let a=new H,l=new H;for(let c=0,d=s.length;c<d;c++){let u=s[c];if(u.POSITION!==void 0){let h=t.json.accessors[u.POSITION],f=h.min,g=h.max;if(f!==void 0&&g!==void 0){if(l.setX(Math.max(Math.abs(f[0]),Math.abs(g[0]))),l.setY(Math.max(Math.abs(f[1]),Math.abs(g[1]))),l.setZ(Math.max(Math.abs(f[2]),Math.abs(g[2]))),h.normalized){let x=g0(ja[h.componentType]);l.multiplyScalar(x)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}r.expandByVector(a)}n.boundingBox=r;let o=new Gn;r.getCenter(o.center),o.radius=r.min.distanceTo(r.max)/2,n.boundingSphere=o}function Ly(n,e,t){let i=e.attributes,r=[];function s(o,a){return t.getDependency("accessor",o).then(function(l){n.setAttribute(a,l)})}for(let o in i){let a=m0[o]||o.toLowerCase();a in n.attributes||r.push(s(i[o],a))}if(e.indices!==void 0&&!n.index){let o=t.getDependency("accessor",e.indices).then(function(a){n.setIndex(a)});r.push(o)}return mt.workingColorSpace!==gn&&"COLOR_0"in i&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${mt.workingColorSpace}" not supported.`),jr(n,e),RT(n,e,t),Promise.all(r).then(function(){return e.targets!==void 0?MT(n,e.targets,t):n})}function Ny(n,e,t,i){let r=new ln;function s(d){let u=r.load("textures/"+d+".jpg");return u.wrapS=u.wrapT=Jt,u.anisotropy=4,u}t.normalMap=s("wood_normal"),t.normalScale.setScalar(.68),t.roughnessMap=s("wood_rough"),t.bumpMap=null;let o=s("rock_ao");o.channel=0;let a=new Ht({vertexColors:!0,map:s("rock_diff"),normalMap:s("rock_nor_gl"),roughnessMap:s("rock_rough"),aoMap:o,aoMapIntensity:.86});a.map.colorSpace=ft;let l=new Ht({vertexColors:!0,roughness:.44}),c=new Ht({vertexColors:!0,roughness:1,bumpMap:a.map,bumpScale:.002});new tf().load("textures/workshop.glb",({scene:d})=>{if(i.aborted)return Qh(d);d.traverse(u=>{u instanceof it&&(u.material=u.name==="Gritstone"?a:u.name==="Clay"?l:c)}),n.add(d),e.visible=!1},void 0,()=>{i.aborted||console.warn("Workshop masonry unavailable, retaining iron hood")})}function By({box:n,cyl:e,piece:t,timber:i,metal:r,iron:s,beam:o,oak:a,brick:l,rand:c,software:d,lit:u,halo:h}){let f=Math.PI;for(let m of[-1,1]){for(let p of[-4.24,4.26])for(let b of[m*1.74,m*5]){let v=Math.abs(b)>3?-m:m;n(b+v*.54,2.85,p,.168,1.42,.156,i,o,.014,0,-v*.79),n(b,3.34,p,.154,.149,.39,i,a,.012);for(let y of[2.48,3.26])e(b,y,p,.027,.027,.29,i,a,f/2,0,9)}for(let p of[2])n(m*4.94,1.69,p,.185,3.39,.17,i,o,.012),n(m*4.51,2.82,p,.16,1.36,.14,i,o,.012,0,m*.78);for(let p=0;p<8;p++)n(m*(1.99+p*.178),1.21,4.47,.173,2.34,.081,i,p%3?o:a,.008);for(let p of[.42,1.98]){n(m*2.56,p,4.53,1.48,.104,.052,r,s,.009),e(m*1.82,p,4.52,.048,.048,.25);for(let b=0;b<6;b++)e(m*(1.99+.223*b),p,4.57,.023,.023,.036,r,8615015,f/2,0,8)}if(n(m*2.61,1.18,4.54,.124,1.86,.058,i,o,.009,0,-m*.72),m<0)for(let p of[1.08,2.96])n(3.36,p,-4.29,3.31,.155,.28,i,o,.013),n(5,p,-2.14,.28,.155,4.12,i,o,.013);n(3.33+m*.87,2.01,-4.29,.093,1.87,.14,i,o,.008),n(5,2.01,-2.12+m*.96,.13,1.87,.105,i,o,.009)}for(let m=0;m<17;m++){let p=1.92+m*.18;n(p,2.69,-4.26,.023,.48,.029,r,s,0,0,m%2?.39:-.39)}n(3.35,2.46,-4.29,3.28,.067,.13,i,o);for(let m of[1.52,2.12]){n(4.78,m,1.64,.42,.118,2.91,i,a,.012);for(let p of[.44,2.78])n(4.81,m-.18,p,.067,.41,.088,i,o,.007,0,-.81)}let g=new an(1.74,1.38,36,26),x=g.attributes.position;for(let m=0;m<x.count;m++){let p=x.getX(m),b=x.getY(m),v=Math.max(0,Math.abs(p)-.56);x.setXYZ(m,Math.sign(p)*(Math.min(.56,Math.abs(p))+.09*Math.sin(v*5))+.009*Math.cos(27*b),.74-v*.84+.015*Math.sin(21*p+2*Math.sin(b*5))+.007*Math.sin(39*b+5*p),-b+.022*Math.sin(9*p))}if(g.computeVertexNormals(),t(g,l,3625042,4.29,0,1.56),!d){for(let m of[-1,1]){let p=m*1.52,b=-2.04;for(let v=0;v<12;v++)t(new vn(.041,.009,5,12).scale(.78,1.55,1),r,s,p,3.17-v*.102,b,0,v%2?1.48:.14);t(new vn(.081,.014,7,18,4.85),r,s,p,1.905,b,0,.33,1.57)}for(let m of[-1,1]){for(let p=0;p<4;p++)n(4.11,.09+p*.119,2.9+m*.29,.92,.11,.04,i,o,.006),n(4.11+m*.44,.09+p*.119,2.9,.05,.11,.56,i,a,.006);for(let p of[-1,1]){n(4.11+m*.39,.27,2.9+p*.323,.076,.53,.038,i,a,.006);for(let b of[.09,.45])e(4.11+m*.39,b,2.9+p*.345,.014,.014,.014,r,s,f/2,0,7)}}for(let m=0;m<18;m++)t(new vn(.221+m*.003,.013,5,28),i,m%2?a:o,3.59,.027+m*.023,-3.45,f/2);for(let m=0;m<16;m++){let p=m*f/8;n(3.59+.25*Math.sin(p),.22,-3.45+.25*Math.cos(p),.016,.44,.019,i,a,0,p,0,.13)}for(let m of[3.92,4.05,4.17]){let p=.11+c()*.14;e(m,.94+p/2,-3.4,.033,.041,p,l,16505244),e(m,.965+p,-3.4,.001,.014,.057,u,16767107),h(m,.965+p,-3.4,.24,16758360,.46)}}}function Uy(n,e){let t={value:0};for(let[o,a]of[[2.18,.68],[3.26,1.37],[4.5,.72]]){let l=new it(new an(1,1),new en({side:Lt,transparent:!0,depthWrite:!1,blending:Cr,uniforms:{origin:{value:o},width:{value:a},time:t},vertexShader:`uniform float origin,width; varying vec2 v; varying float fade;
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
       }`}));l.frustumCulled=!1,n.add(l)}let i=new dt,r=new qe(new Float32Array(72),3);i.setAttribute("position",r);let s=new Yi(i,new Ii({size:.59,map:e,transparent:!0,opacity:.12,color:11773082,depthWrite:!1}));return s.frustumCulled=!1,n.add(s),o=>{t.value=o;for(let a=0;a<24;a++){let l=(o*.39+a*.618)%1;r.setXYZ(a,(1-l*.64)*.75*Math.sin(a*5)+.1*Math.sin(o+l*7),1.02+l*1.34,-3.08-.31*l)}r.needsUpdate=!0}}function Fy({shadow:n,piece:e,software:t,box:i,cyl:r,timber:s,beam:o,oak:a,metal:l,iron:c,brick:d,brass:u,lump:h,rand:f}){let g=Math.PI;function x(p,b){n(p,b,3.6,1.95);for(let v of[-1,1]){for(let y of[-1,1])i(p+.96*v,.43,b+y*.31,.125,.86,.125,s,o,.01),n(p+.96*v,b+y*.31,.51,.51);i(p,.73,b+v*.32,2.16,.17,.09,s,o),i(p+.96*v,.28,b,.1,.12,.81)}for(let v of[-1,1]){i(p+.731*v,.52,b,.082,.76,.094,s,o,.009,0,v*.72);for(let y=-2;y<=2;y++)r(p+.96*v,.932,b+y*.193,.013,.014,.005,l,c,0,0,8)}i(p,.22,b,2.11,.1,.11);for(let v=-2;v<=2;v++)i(p,.87,b+v*.193,2.32,.125,.19,s,a,.009);for(let v of[-1,1])r(p+.96*v,.74,b+.38,.025,.025,.04,l,c,g/2)}function m(p,b,v=1){if(n(p,b,1.46*v,1.46*v),!t){for(let y=0;y<20;y++){let w=new hs;w.moveTo(.36,0),w.bezierCurveTo(.45,.28,.45,.64,.36,.92),w.lineTo(.336,.92),w.bezierCurveTo(.426,.64,.426,.28,.336,0),w.closePath();let T=w.getPoints(5).map(A=>A.multiplyScalar(v)),S=new Mr(T,2,y*g/10,g/10-.006);e(S,s,[10777161,12158553,9856061,9066292,11631700][y%5],p,0,b)}for(let[y,w]of[[.09,.386],[.36,.428],[.57,.428],[.83,.386]]){r(p,y*v,b,(w+.011)*v,(w+.011)*v,.048*v,l,c,0,0,40);for(let T=0;T<10;T++)e(new no(.014*v),l,8681063,p+v*(w+.01)*Math.cos(.628*T),y*v,b+v*(w+.01)*Math.sin(.628*T))}for(let y=-3;y<=3;y++)i(p+y*.095*v,.91*v,b,.093*v,.029*v,2*v*Math.sqrt(.335**2-(y*.095)**2),s,o,.004);return}r(p,.23*v,b,.434*v,.369*v,.46*v,s,o,0,0,14),r(p,.69*v,b,.37*v,.434*v,.46*v,s,a,0,0,14);for(let y of[.09,.36,.57,.84]){let w=(y>.2&&y<.7?.438:.398)*v;r(p,y*v,b,w,w,.062*v,l,c,0,0,14)}r(p,.923*v,b,.357*v,.357*v,.02,s,o)}x(-3.25,-3.65),x(3.25,-3.65),m(-4.45,-2.74),m(-4.34,-1.78,.84),x(3.73,2.9),i(3.73,.942,2.9,2.21,.014,.85,d,6104348);for(let p of[2.5,3.3])i(3.73,.952,p,2.2,.006,.014,l,u);for(let p of[1.52,2.12])i(4.99,p,1.63,.1,.125,2.95,s,o);i(-4.57,.87,.54,.78,.125,1.24,s,a);for(let p of[-4.83,-4.31])for(let b of[.04,1.05])i(p,.42,b,.09,.85,.09,s,o);i(-4.57,.65,.54,.75,.15,1.13,s,o);for(let p=0;p<4;p++)for(let b=0;b<5-p;b++){let v=-4.1+b*.19+p*.09,y=-3.53+f()*.15;r(v,1.02+p*.16,y,.097,.094,.67,s,o,g/2,0,9),r(v,1.02+p*.16,y+.338,.082,.082,.01,s,13345139,g/2,0,9)}for(let p of[-1,1])i(-2.76+p*.38,1.06,-3.61,.049,.26,.74),i(-2.76,1.06,-3.61+p*.36,.8,.26,.045);for(let p=0;p<35;p++)h(-3.03+f()*.54,1.19+f()*.1,-3.87+f()*.51,.104,.113,.098,d,f()<.5?3289907:6841185);for(let p=0;p<3;p++)i(-3.05,1.92+p*.33,-4.17,2.12,.137,.081,s,o);for(let p=0;p<7;p++){let b=-3.96+p*.282,v=1.95+f()*.25;r(b,v,-4.03,.022,.025,.7,s,a),i(b,v+.31,-4.03,.216,.131,.12,l,c,.015),r(b,2.25,-4.07,.015,.015,.19,l,u,g/2)}}function cr(n){return()=>(n=n*16807%2147483647,n/2147483647)}function Bo(n,e,t){let i=document.createElement("canvas");i.width=n,i.height=e,t(i.getContext("2d"));let r=new ei(i);return r.wrapS=r.wrapT=Jt,r.anisotropy=4,r}function Oy(){let n=cr(321),e=Float32Array.from({length:65536},()=>n()-.5);function t(u,h,f){u*=f,h*=f;let g=Math.floor(u),x=Math.floor(h),m=g&f-1,p=g+1&f-1,b=(x&f-1)*256,v=(x+1&f-1)*256;return u-=g,h-=x,u=u*u*(3-2*u),h=h*h*(3-2*h),(e[m+b]*(1-u)+e[p+b]*u)*(1-h)+(e[m+v]*(1-u)+e[p+v]*u)*h}let i=Bo(512,512,u=>{let h=u.createImageData(512,512);for(let f=0;f<512*512;f++){let g=f%512/512,x=(f>>9)/512,m=t(g,x,4)*.4+t(g,x,8)*.3+t(g,x,16)*.19,p=t(g,x,32)*.2+t(g,x,64)*.16+t(g,x,128)*.22,v=(.68+m+p+t(g,x,256)*.27+(n()-.5)*.27)*255;h.data.set([v,v,v,255],f*4)}u.putImageData(h,0,0);for(let f=0;f<3300;f++){u.strokeStyle=n()<.5?"#140d0744":"#fff5dc27",u.lineWidth=n()*1.4;let g=n()*512,x=n()*512;u.beginPath(),u.moveTo(g,x),u.lineTo(g+4*n(),x+(n()-.5)*3),u.stroke()}}),r=new Ht({roughness:.84,vertexColors:!0}),s=new Ht({map:i,bumpMap:i,bumpScale:.004,roughness:.92,vertexColors:!0}),o=new Ht({bumpMap:i,bumpScale:.0015,roughnessMap:i,roughness:.69,metalness:.74,vertexColors:!0}),a=new io({vertexColors:!0}),l=new gt({vertexColors:!0}),c=Bo(128,128,u=>{let h=u.createRadialGradient(64,64,0,64,64,64);h.addColorStop(0,"#000f"),h.addColorStop(.46,"#000b"),h.addColorStop(1,"#0000"),u.fillStyle=h,u.fillRect(0,0,128,128)}),d=Bo(128,128,u=>{let h=u.createRadialGradient(64,64,0,64,64,64);for(let[f,g]of[[0,1],[.12,.65],[.36,.21],[.66,.06],[1,0]])h.addColorStop(f,"rgba(255,255,255,"+g+")");u.fillStyle=h,u.fillRect(0,0,128,128)});return{timber:r,brick:s,metal:o,flat:a,lit:l,shade:c,glow:d}}function zy(n,e,t,i){let r={value:0},s=new en({transparent:!0,depthWrite:!1,blending:Cr,side:Lt,uniforms:{time:r},vertexShader:"varying vec2 q;void main(){q=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 q;uniform float time;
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
 `});for(let o=0;o<3;o++){let a=new it(new an(1.65-o*.22,1.1-o*.23),s);a.position.set(e+.07*o,t+.55-o*.115,i+o*.19),a.rotation.y=(o-1)*.37,n.add(a)}return r}var Xc=[{form:"porch",x:-9.8,z:26,yaw:2.05,half:4.05,rise:.24},{form:"croft",x:23,z:4,yaw:-1.87,half:3.82,rise:.14},{form:"hall",x:-23,z:-.8,yaw:1.7,half:3.38,rise:.08},{form:"hall",x:9,z:-23,yaw:-.92,half:3.92,rise:.24},{form:"croft",x:18,z:-28,yaw:-.15,half:3.27,rise:0},{form:"croft",x:-28,z:15,yaw:1.22,half:3.55,rise:.04}];function Hy(n,e){let t=Math.hypot(n,e);return cn.smoothstep(t,13,32)*(1.15+.44*Math.sin(.31*n+.16*e)+.35*Math.cos(.33*e-.11*n))}function $c(n,e){let t=Hy(n,e);for(let i of Xc){let r=(n-i.x)**2+(e-i.z)**2;r<49&&(t=cn.lerp(Hy(i.x,i.z),t,cn.smoothstep(r,16,49)))}return t}var v0=[[15,19,11.9,10,1],[19,22,8,-6,0],[24,26,12,9,0],[10,25,7.2,-6.2,1],[26,15,9.6,8,1],[30,19,6,4.6,0],[-16,-17,13,-11,1],[-22,-21,11,7,0],[-18,-25,8,7,1],[-12,-19,8,6,0],[-22,-10,8.1,7.7,1],[-14.5,16.2,10.8,-9.2,1],[-18,18.7,8,6,0],[-16.5,29,11,-8.2,0],[-22,31,11.7,11,1],[-5,34,6.3,4.8,1],[7.2,35,4.9,-3.8,0],[12.6,8.7,10.3,8,0],[26,-1,8,-7.2,1],[32,-3,12,8,0],[16,-13,10.9,9.1,1],[18,-11,7,-5,0],[32,-20,9,8,1],[2.6,-29,9.7,8.2,1],[-3.5,-16,7.7,5,0],[-13.7,4.5,9,7,0],[-29,4,10,9,1],[-35,10,7,-5,0]];function Gy(n,e){let t=cr(608);for(let{x:r,z:s,half:o,yaw:a}of Xc)e(r-1.25,s-.65,o*2+1.7,6.1,.48,5,-a),e(r,s,o*2+.54,4.85,.78,3,-a);let i=n.createRadialGradient(0,0,0,0,0,1);i.addColorStop(0,"rgba(0,0,0,.32)"),i.addColorStop(1,"rgba(0,0,0,0)"),n.fillStyle=i;for(let[r,s,o,a]of v0){e(r,s,1.35,.97,.66,5),e(r-o*.24,s-o*.13,o*.56,.32,.42,3,.5),e(r-o*.56,s-o*.28,Math.abs(a)*.8,Math.abs(a)*.48,.33,17,.45);for(let l=0;l<46;l++){let c=Math.sqrt(t())*a*.45,d=t()*Math.PI*2;n.save(),n.translate(r-o*.67+c*Math.cos(d),s-o*.19+c*.7*Math.sin(d)),n.scale(.7+t(),.4+t()),n.fillRect(-1,-1,2,2),n.restore()}}}function CT(n){let e=new ln().load("textures/vale.png");e.colorSpace=ft;let t=new gt({map:e,side:yn,fog:!1});t.onBeforeCompile=r=>{r.fragmentShader=r.fragmentShader.replace("#include <map_fragment>",`
      vec2 p = vec2((1.-vMapUv.x)*.89, .39 + (vMapUv.y-.5)*3.95);
      vec3 field = texture2D(map,p).rgb;
      vec3 end = texture2D(map,p+vec2(.89,0.)).rgb;
      field = mix(end,field,smoothstep(0.,.11,p.x));
      vec3 blue = mix(vec3(.61,.72,.83),vec3(.23,.39,.62),smoothstep(.56,.9,vMapUv.y));
      field = field*vec3(1.13,1.17,1.23) + vec3(.035,.044,.052);
      field = mix(vec3(.244,.209,.13),field,smoothstep(.368,.434,p.y));
      diffuseColor.rgb = mix(field,blue,smoothstep(.58,1.,p.y));
    `)};let i=new Wn(56,48,32,.78*Math.PI,Math.PI);for(let r of[0,Math.PI]){let s=new it(i,t);s.rotation.y=r,s.position.set(0,1.59,4),s.renderOrder=12,n.add(s)}}function Vy(n,e){CT(n);let t=cr(716),i=[],r=[],s=[],o=[];function a(m,p,b,v,y,w,T,S,A,M,_,E){let C=v<2,I=new Xe(w).multiplyScalar(E),N=Math.cos(y),F=-Math.sin(y),z=i.length/3,U=C?3:1;for(let P=0;P<=U;P++){let O=P/U,q=b*(O-(_-T)/(A-T)),W=m+q*N,J=p+q*F,ie=C&&(P===0||P===U),V=$c(W,J)-(C?v*.18:.23);for(let G of ie?[.18]:[0,1]){let te=G?1:C?.89:.42;i.push(W,V+G*v,J),r.push(I.r*te,I.g*te,I.b*te,ie?0:C&&!G?.17:1),s.push((T+O*(A-T))/1536,1-(M+G*(S-M))/1024)}}C?o.push(z,z+1,z+2,z+1,z+3,z+4,z+1,z+4,z+2,z+3,z+5,z+4):o.push(z,z+2,z+3,z,z+3,z+1)}for(let[m,p,b,v,y]of v0){let w=Math.atan2(-m,5-p),T=t()>.5?16773086:15201260;y?a(m,p,v,b,w,T,740,0,1535,834,1075,1.25):a(m,p,v,b,w,T,0,0,729,834,365,.94)}let l=o.length;function c(m,p,b,v,y){let w=t()*1060;b*=1-.9*cn.smoothstep(e(m,p),.02,.51),a(m,p,b*(2.5+t()),b,v,12636066,w,848,w+440,1015,w+220,y)}function d(m,p,b,v,y){for(let w=0;w<v;w++){let T=t()*Math.PI*2,S=t()*b;c(m+Math.cos(T)*S,p+Math.sin(T)*S,y*(.46+t()*.64),Math.atan2(-m,5-p)+Math.sin(T)*.9,.78+t()*.6)}}for(let[m,p]of v0)d(m,p,2.4,17,.74);for(let{x:m,z:p,half:b,yaw:v}of Xc)for(let y of[-1,1])for(let w=0;w<46;w++){let T=w<16,S=T?y*(b+.16+t()*.55):(t()*2-1)*(b+.5),A=T?t()*5-2.5:y*(2.25+t()*.72);!T&&y===1&&Math.abs(S)<1.15||c(m+S*Math.cos(v)+A*Math.sin(v),p-S*Math.sin(v)+A*Math.cos(v),.38+t()*.64,v+(T?Math.PI/2:0)+t()-.5,.4+t()*.46)}for(let m=0;m<230;m++){let p=t()*Math.PI*2,b=30+t()*9;d(Math.cos(p)*b,Math.sin(p)*b,3.3,6,.78+t()*.72)}for(let m=0;m<115;m++){let p=t()*44-22,b=t()*41-19;Math.abs(p)<11&&b<13&&b>-10||d(p,b,2.5,10,.47+t()*.33)}for(let[m,p]of[[16,30],[11,33],[20,29],[-14,28],[-22,21],[9,20]])d(m,p,5.6,28,1.08);for(let[m,p]of[[5,14],[6,18],[10,14],[-4,15],[-7,18],[-10,14],[2,12],[-1,12],[9,7],[-10,8],[13,3],[-13,10]])d(m,p,2.7,20,.56);let u=new dt;u.setAttribute("position",new qe(i,3)),u.setAttribute("color",new qe(r,4)),u.setAttribute("uv",new qe(s,2)),u.setIndex(o);let h=new ln().load("textures/meadow.webp");h.colorSpace=ft;let f=new gt({map:h,vertexColors:!0,side:Lt,alphaTest:.37}),g=new gt({map:h,vertexColors:!0,side:Lt,transparent:!0,opacity:.91,forceSinglePass:!0,depthWrite:!1});u.addGroup(0,l,0),u.addGroup(l,o.length-l,1);let x=new it(u,[f,g]);x.renderOrder=9,n.add(x)}var kT=[[[0,2],[0,4.3],[-.28,7],[.76,11.56],[1.97,15.4],[.92,18.8],[-2.4,23.3],[-2.7,26],[.9,30],[3,34]],[[1.97,15.4],[4.7,16.9],[9,16.1],[15,12.8],[17.3,8],[16.6,3.9],[12.7,-1.9],[10,-5.4],[10.9,-11],[11.5,-14.9],[8.1,-16.4],[4.8,-19.5],[-2,-22.5],[-6.8,-30],[-8,-34]],[[.92,18.8],[-3.5,20.5],[-9,19.4],[-12,16],[-17.4,11.8],[-18.5,5.7],[-17.2,-.7],[-13,-5.7],[-8,-10],[-5,-14],[-6,-20]]],IT=[[[-2.4,23.3],[-4.8,23.7],[-7.1,24.6]],[[16.6,3.9],[18.8,3.6],[20.9,3.4]],[[-17.2,-.7],[-19,.1],[-20.9,-1]],[[4.8,-19.5],[6,-20.1],[7.3,-21.7]],[[-6,-20],[-4.6,-21.8],[-2,-22.5]],[[10,-5.4],[7.4,-5.85],[3,-5.83]],[[11.5,-14.9],[16.5,-21.6],[17.7,-25.6]],[[-17.4,11.8],[-22,12.9],[-25.3,16]]];function PT(n){return new Ki(n.map(([e,t])=>new H(e,0,t)))}function Wy(n,e){let t=PT(n),i=new Path2D,r=new Path2D,s=t.getSpacedPoints(Math.ceil(t.getLength()*5));for(let o of e?[0,-.76,.76]:[0]){let a=o?r:i;s.forEach(({x:l,z:c},d)=>{let u=s[Math.max(0,d-1)],h=s[Math.min(d+1,s.length-1)],f=h.x-u.x,g=h.z-u.z,x=o*(1+.037*Math.sin(d*.31))/Math.hypot(f,g);d===0?a.moveTo(l+x*g,c-x*f):a.lineTo(l+x*g,c-x*f)})}return{centre:i,tracks:r}}function qy(n){n.save(),n.globalCompositeOperation="multiply",n.fillStyle="#f00",n.fillRect(-32,-32,64,64),n.globalCompositeOperation="lighter",n.lineJoin=n.lineCap="round";function e(t,i,r){n.strokeStyle=r;for(let s of i)n.lineWidth=s,n.stroke(t)}for(let t of kT){let{centre:i,tracks:r}=Wy(t,!0);e(i,[3.84,3.35,2.92,2.46],"#002000"),e(r,[1.56,1.07,.71,.42],"#001f00"),e(r,[.73,.51,.37,.28,.21,.14,.08],"#000024")}for(let t of IT)e(Wy(t,!1).centre,[1.71,1.33,1.07,.77,.54],"#002b00");n.restore()}function Xy(n){let{width:e,height:t}=n,{data:i}=n.getContext("2d").getImageData(0,0,e,t);return(r,s)=>{let o=Math.floor((.5+r/64)*e),a=Math.floor((.5+s/64)*t);return o<0||o>=e||a<0||a>=t?0:i[(a*e+o)*4+2]/255}}function $y(){let n=cr(381);return Bo(384,384,e=>{e.fillStyle="#423930",e.fillRect(0,0,384,384);for(let t=0;t<12;t++)for(let i=0;i<16;i++){let r=i*24+t%2*12,s=.64+n()*.48,o=Math.floor(n()*3);for(let a of[r,r-384]){if(a+24<0)continue;let l=t*32,c=e.createLinearGradient(0,l,0,l+32);c.addColorStop(0,"#5b5144"),c.addColorStop(.16,"#998f7f"),c.addColorStop(.93,"#d3caba"),c.addColorStop(1,"#fdf0d5"),e.fillStyle=c,e.globalAlpha=Math.min(1,s),e.fillRect(a,l,22,32-o),e.globalAlpha=1;for(let d=0;d<9;d++)e.fillStyle=d%3?"#45352c30":"#fff7dd2c",e.fillRect(a+Math.floor(n()*21),l+n()*6,1+n(),12+n()*14)}}})}function Yy(n,e,t){let{x:i,z:r,yaw:s,half:o,rise:a,form:l}=n,c=l==="hall",d=l==="croft",u=$c(i,r),h=9006934,f=6507322,g=2.15,x=(d?2.23:2.36)+a,m=x+(c?3.32:d?2.15:2.82),p=(m-x+.23)/(g+.42),b=0,v=1,y=2,w=3,T=4,S=5;function A(U,P=new H(i,u,r)){let O=Math.sin(U),q=Math.cos(U);return(W,J,ie)=>new H(P.x+q*W+O*ie,P.y+J,P.z-O*W+q*ie)}function M(U,P,O,q,W,J,ie,V,G=1){e(ie,V,U(P,q,J),U(O,q,J),U(O,W,J),U(P,W,J),(O-P)*.57,(W-q)*.53,G)}function _(U,P,O,q,W,J){let ie=2*Math.ceil(P/.22),V=G=>W-J*Math.abs(G)-.025;for(let G=0;G<ie;G++){let te=P*(2*G/ie-1),se=P*(2*(G+1)/ie-1);e(b,12426099,U(te,q,O),U(se,q,O),U(se,V(se),O),U(te,V(te),O),.14,1,.56)}t(U(-P,q,O),U(P,q,O),.105,f,4)}function E(U,P,O,q,W){for(let J of[-1,1]){let ie=U(-P*J,q,O*J),V=U(P*J,q,O*J),G=U(P*J,W,0),te=U(-P*J,W,0);if(c){let se=new H(0,.24,0),_e=ie.clone().add(se),Le=V.clone().add(se),we=G.clone().add(se),Re=te.clone().add(se);e(y,11771255,_e,Le,we,Re,P*.76,1.23,1.16),e(b,3548694,te,G,V,ie,P,1.23),e(y,9532230,ie,V,Le,_e,P*.9,.13),e(y,9202489,V,G,we,Le,1.6,.1),e(y,9202489,te,ie,_e,Re,1.6,.1),J===1&&t(we,Re,.19,9795657,6);for(let Ae=-4;Ae<=4;Ae++)t(U(P*Ae/4.3,W+.48,-J*.15),U(P*Ae/4.3,W-.41,J*.58),.055,f,4)}else e(S,d?8881272:12039337,ie,V,G,te,P*.65,ie.distanceTo(te)*.28,1.25);t(ie,V,.107,f,4),t(V,G,.098,h,5),t(te,ie,.098,h,5)}t(U(-P-.06,W,0),U(P+.06,W,0),.13,9798772,6)}function C(U,P,O){M(U,P-.58,P+.58,.62,2.03,O+.055,b,f),M(U,P-.46,P+.46,.78,1.91,O+.09,T,4477019,.55);for(let q=-1;q<=1;q++)t(U(P+q*.24,.77,O+.12),U(P+q*.24,1.93,O+.12),.025,h,4);for(let q of[.72,1.32,1.96])t(U(P-.57,q,O+.13),U(P+.57,q,O+.13),q===1.32?.044:.068,h,4)}let I=A(s);for(let U=0;U<4;U++){let P=A(s+U*Math.PI/2),O=U%2===1,q=O?g:o,W=O?o:g;if(M(P,-q,q,-.74,.39,W,w,7892063),M(P,-q,q,.39,O?x:m-p*g-.027,W,c||d?v:w,c?14860943:d?16313040:11434077,.44),c)for(let J of[-1,1])t(P(J*q,.47,W+.07),P(J*(q-.81),x-.16,W+.07),.074,f,4);for(let J of[.36,x-.07])t(P(-q,J,W+.035),P(q,J,W+.035),.105,h,4);for(let J of O?[-q,q]:[-q,-q*.39,q*.39,q])t(P(J,-.09,W+.035),P(J,x+.04,W+.035),.119,h,4);if(O){if(_(P,g,W,x,m,p),d||C(P,0,W),c){t(P(0,x,W+.04),P(0,m,W+.04),.11,f,4);continue}let J=P(0,m-1.16,W+.045),ie=V=>P(.31*Math.cos(V*Math.PI/6),m-1.16+.31*Math.sin(V*Math.PI/6),W+.045);for(let V=0;V<12;V++){let G=ie(V),te=ie(V+1);e(T,3156259,J,G,te,te),t(G,te,.032,f,4)}}else{for(let J of d?[1]:[-1,1])C(P,J*q*.66,W);if(d)for(let J of[-1,1]){let ie=q*.66+J*.8;M(P,ie-.19,ie+.19,.69,1.98,W+.09,b,7043424)}}}E(I,o+.35,g+.42,x-.23,m);let N=.92,F=g+(l==="porch"?.87:.04);if(l==="porch"){_(I,N,F,2.15,3.34,(3.34-2.12)/1.06);for(let U of[-1,1]){let P=A(s+U*Math.PI/2,I(0,0,g+.435));M(P,-.435,.435,-.22,2.25,N,b,h,.62),t(I(U*N,-.2,F),I(U*N,2.18,F),.1,h,5)}E(A(s+Math.PI/2,I(0,0,g+.05)),1.24,1.06,2.12,3.34),M(I,-N,N,-.18,2.15,F,b,9864302)}else{for(let U of[-1,1])t(I(U*.69,-.08,F+.02),I(U*.69,2.17,F+.02),.092,h,4);if(t(I(-.83,2.08,F+.04),I(.83,2.08,F+.04),.12,f,4),d){e(S,8945779,I(-1,2.08,F+.78),I(1,2.08,F+.78),I(1,2.48,g),I(-1,2.48,g),.7,.28);for(let U of[-1,1])t(I(U*.74,1.55,F),I(U*.74,2.08,F+.65),.07,f,4)}}M(I,-.62,.62,0,2.08,F+.032,T,3746079);for(let U=0;U<6;U++)M(I,-.54+U*.18,-.37+U*.18,0,1.99,F+.064,b,10652529,.72);for(let U of[.38,1.59])t(I(-.54,U,F+.09),I(.52,U,F+.09),.047,f,4);if(d)return;let z=I(o*(c?.64:-.53),m+(c?.8:.56),-.26);for(let U=0;U<4;U++){let P=A(s+U*Math.PI/2,z);M(P,-.245,.245,-1.7,0,.245,w,8741194,.69),M(P,-.31,.31,-.09,.09,.31,w,5654588)}return z}function Ky(n,e,t,i){let r=cr(117),s=Math.PI*2,o=Math.PI,a=Bo(1024,1024,S=>{S.fillStyle="#fff",S.fillRect(0,0,1024,1024),S.translate(512,512),S.scale(16,16);function A(M,_,E,C,I,N,F=0){S.save(),S.translate(M,_),S.rotate(F),S.filter="blur("+N+"px)",S.fillStyle="rgba(0,0,0,"+I+")",S.fillRect(-E/2,-C/2,E,C),S.restore()}A(0,1,10.7,10,.42,5),A(-1.32,2.83,10.7,8.6,.38,2);for(let M of[-4.8,-1.68,1.68,4.8])A(M-.51,5.52,.22,3.35,.52,1,.38);for(let M of[-1,1])A(M*3.13-.22,4.74,3.6,.93,.61,2),A(M*7.58,7.86,.63,7,.72,3),A(M*4.92,0,.68,9,.62,4);A(4.04,7.58,2.34,2.62,.65,4,-.38),A(4.38,7.1,2.2,1.22,.83,4,-.36),A(0,11.8,16,.81,.76,3),Gy(S,A);for(let M=0;M<550;M++){let _=r()*26-13,E=r()*27-13;Math.abs(_)<5||Math.abs(_)<7&&E>6||(S.fillStyle="rgba(0,0,0,.12)",S.beginPath(),S.ellipse(_,E,r()*.88,r()*.4,0,0,s),S.fill())}qy(S)}),l=Xy(a.image);Vy(n,l);let c=$y();i&&(a.anisotropy=c.anisotropy=1);let d=[e("rough_woodDiffuse"),e("plastered_wall_03Diffuse"),e("reed_roof_04Diffuse"),e("old_stone_wallDiffuse"),null,c],u=d.map(()=>({p:[],uv:[],c:[]})),h=H,f=new h(.56,.79,.24).normalize(),g=new h,x=0;function m(S,A,M){return new h(S*Math.cos(x)+M*Math.sin(x)+g.x,A,-S*Math.sin(x)+M*Math.cos(x)+g.z)}function p(S,A,M,_,E,C,I=1,N=1,F=1){let z=u[S],U=new h().crossVectors(_.clone().sub(M),C.clone().sub(M)).normalize(),P=.24+.92*Math.max(0,U.dot(f))+.1*U.y,O=new Xe(A).multiplyScalar(P*(S===2?1:.81+r()*.32)),q=r()*.8;for(let W of E===C?[0,1,2]:[0,1,2,0,2,3]){let J=[M,_,E,C][W],ie=(W>1?F:1)*(.6+.4*Math.min(1,Math.max(0,J.y*3)));z.p.push(J.x,J.y,J.z),z.uv.push(q+(W===1||W===2?I:0),W>1?N:0),z.c.push(O.r*ie,O.g*ie,O.b*ie)}}function b(S,A,M,_,E=5,C=!1){let I=A.clone().sub(S).normalize(),N=new h().crossVectors(I,Math.abs(I.y)>.92?new h(0,0,1):new h(0,1,0)).normalize(),F=new h().crossVectors(I,N),z=O=>N.clone().multiplyScalar(M*Math.cos(s*O/E)).addScaledVector(F,M*Math.sin(s*O/E));for(let O=0;O<E;O++){let q=z(O),W=z(O+1);p(0,_,S.clone().add(q),S.clone().add(W),A.clone().add(W),A.clone().add(q),M*2.5,S.distanceTo(A)*.86)}if(!C)return;let U=u[0],P=new Xe(_).multiplyScalar(.92);for(let O=1;O<E-1;O++)for(let q of[0,O,O+1]){let W=z(q);U.p.push(A.x+W.x,A.y+W.y,A.z+W.z),U.uv.push(.5+W.dot(N),.5+W.dot(F)),U.c.push(P.r,P.g,P.b)}}function v(S,A,M,_,E=1){g.set(S,0,A),x=_;let C=Math.round(M/.51),I=M/C;for(let N=0;N<=C;N++){let F=N===0||N===C,z=E+.065+r()*.17,U=m(N*I,-.08,0),P=m(N*I+r()*.13-.065,z,r()*.04);b(U,P,F?.085:.043,9860183,5,!0),b(P,P.clone().add(new h(.008,.05,0)),F?.066:.031,12231556,5,!0)}for(let N=0;N<Math.floor(E/.065);N++){let F;for(let z=0;z<=C*2;z++){let U=m(z*I/2,.044+N*.065+.021*Math.sin(z*.7+N*.26)+r()*.012,.069*Math.cos(z*o/2+N*o)+r()*.015);F&&b(F,U,.026+r()*.012,[11242086,9728341,7691850,10389102][N%4],4),F=U}}}v(-5,4.29,3.52,0,1.13),v(1.48,4.29,3.52,0,1.13),v(-7.6,4.31,2.6,0),v(5,4.31,2.6,0),v(7.6,4.3,7.26,-o/2,.86),v(-7.6,4.3,7.26,-o/2,.86),v(-7.6,11.56,6.86,0,.89),v(2.26,11.56,5.34,0,.89),g.set(.76,0,11.56),x=0;for(let S of[-1,1]){let A=1.48*S;b(m(A,-.06,0),m(A,1.18,0),.116,7689017,6),b(m(A,1.16,0),m(A,1.23,0),.127,5458242,6,!0),b(m(0,.15,.04),m(A,.88,.04),.057,9794124,4);for(let M of[.19,.54,.87])b(m(-.02*S,M,0),m(A,M,0),.087,10058069,4),b(m(A*.82,M,-.048),m(A,M,-.048),.064,4867130,4)}b(m(0,.08,0),m(0,.99,0),.073,8805696,5,!0),v(5.08,-4.22,4.27,-o/2,.86),v(-1,-7.2,9,0,.83);let y=Xc.map(S=>Yy(S,p,b)).filter(S=>S!==void 0);g.set(0,0,0),x=0;for(let S=0;S<42;S++){let A=-5.46+S*.26,M=3.86+.037*Math.cos(S*.81);p(2,10453843,m(A,M,5.22),m(A+.27,M,5.22),m(A+.27,4.31,5.11),m(A,4.31,5.11),.147,.34);for(let _=0;_<13;_++){let E=A+r()*.26,C=m(E,M-.043-r()*.185,5.244);p(4,8874045,C,C,m(E+.026,M+.05,5.23),m(E,M+.05,5.23))}}g.set(4.46,0,7.07),x=-.36;for(let S of[-1,1]){let A=S*.91,M=m(A,.62,0);for(let _=0;_<24;_++){let E=(C,I)=>m(A,.62+I*Math.cos(C*s/24),I*Math.sin(C*s/24));b(E(_,.574),E(_+1,.574),.058,9069115),b(E(_,.624),E(_+1,.624),.017,3683638),_%2===0&&b(M,E(_,.57),.034,11371090)}b(m(A-.19,.62,0),m(A+.19,.62,0),.12,8872003,8),b(m(A*.66,.68,-1.01),m(A*.66,.147,2.19),.057,7360822);for(let _=0;_<5;_++){let E=.64+.133*_,C=S*(.538+_*.048);p(0,9596753,m(C,E,-.92),m(C,E,1.05),m(C+S*.04,E+.113,1.05),m(C+S*.04,E+.113,-.92),.88,.09),_<4&&p(0,9596494,m(-.565,E,S*.928),m(.565,E,S*.928),m(.62,E+.116,S*.928),m(-.62,E+.116,S*.928),.8,.08)}for(let _ of[-.79,.79])b(m(.5*S,.53,_),m(.778*S,1.4,_),.046,7624254)}p(0,7951667,m(-.57,.61,-1),m(-.57,.61,1),m(.57,.61,1),m(.57,.61,-1)),b(m(-.94,.62,0),m(.94,.62,0),.082,5388072);for(let S=0;S<5900;S++){let A=r()*28-14,M=r()*26-13;if(!(Math.abs(A)>8.8||M<-8||M>12.8||Math.abs(A)<5.28&&M<4.21&&M>-4.83)&&(Math.abs(M-4.48)<.63&&Math.abs(A)>1.58||Math.abs(Math.abs(A)-7.6)<.57||Math.abs(M-11.56)<.81||Math.abs(A)>8||M<-6.8||M>11.2||M>5&&Math.abs(A)>3.4&&r()<.24)){if(l(A+.08,M+.08)>.13)continue;let _=.06+r()**2*.32;for(let E=0;E<8;E++){let C=new h(A+r()*.16,-.01,M+r()*.17),I=C.clone().add(new h(.016+r()*.017,0,.014)),N=C.clone().add(new h(r()*.38-.14,_*(.54+r()*.78),r()*.27-.11));p(4,[7694389,7629108,10454337,6314029][E%4],C,I,N,N,1,1,2.05)}}}let w=e("brown_mud_02Diffuse");u.forEach((S,A)=>{let M=new dt;for(let[E,C,I]of[["position",S.p,3],["color",S.c,3],["uv",S.uv,2]])M.setAttribute(E,new qe(C,I));let _=new gt({vertexColors:!0,map:d[A],side:Lt});d[A]&&(_.customProgramCacheKey=()=>"weather"+A,_.onBeforeCompile=E=>{E.uniforms.grit={value:w},E.vertexShader=`varying vec3 wPos;
`+E.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
wPos=position;`),E.fragmentShader=`uniform sampler2D grit;varying vec3 wPos;
`+E.fragmentShader.replace("#include <color_fragment>",`
 #include <color_fragment>
 vec2 p=vec2(wPos.x+.73*wPos.z,wPos.y+.12*wPos.z);
 float stain=texture2D(grit,p*.31).r;
 float speck=texture2D(grit,p*1.47).r;
 float foot=smoothstep(0.,.8,wPos.y+stain*.68);
 diffuseColor.rgb*=clamp(.54+1.35*stain+.75*speck,.53,1.66)*mix(.38,1.,foot);
 ${A===5?"diffuseColor.rgb*=gl_FrontFacing ? clamp(.39+stain*1.8+speck,.58,1.4) : .16;":""}
 ${A===3?"diffuseColor.rgb*=clamp(.24+2.6*stain+1.65*speck,.52,1.74);":""}
 ${A===2?"diffuseColor.rgb*=clamp(.04+1.74*stain+1.49*speck,.4,1.42);":""}
 ${A===1?"diffuseColor.rgb*=.67+.44*smoothstep(.02,.83,sin(wPos.y*1.64+stain*1.13));":""}
 `)}),n.add(new it(M,_))});let T=y.flatMap((S,A)=>Array.from({length:6},(M,_)=>{let E=new js(new ds({map:t,transparent:!0,depthWrite:!1,color:12695461}));return n.add(E),{p:S,k:A,i:_,o:E}}));return{shade:a,update(S){for(let{p:A,k:M,i:_,o:E}of T){let C=(_/6+S*.095+M*.13)%1;E.position.set(A.x-C*C*1.75+Math.sin(_+S)*.09,A.y+C*3.1,A.z+.11*Math.cos(_*S)),E.scale.setScalar(.86+3.61*C),E.material.opacity=.65*(1-C)}}}}function Zy({scene:n,software:e,timber:t,glow:i,rand:r,box:s,flat:o,lump:a,brick:l}){let c=Math.PI,d=new ln;function u(T){let S=d.load("textures/"+T+".jpg");return S.wrapS=S.wrapT=Jt,S.anisotropy=e?1:6,S}t.map=u("rough_woodDiffuse"),t.bumpMap=t.map,t.bumpScale=.003;let h=new Ht({roughness:.94,map:u("old_stone_wallDiffuse"),vertexColors:!0});h.bumpMap=h.map,h.bumpScale=.009;let f=Ky(n,u,i,e),g=u("brown_mud_02Diffuse"),x=u("sparse_grassDiffuse");g.colorSpace=x.colorSpace=ft;let m=u("dirt_floorDiffuse"),p=u("dirt_floornor_gl");m.colorSpace=ft,m.repeat.set(13,13),p.repeat.copy(m.repeat);let b=LT(r),v=new gt({vertexColors:!0,map:m}),y={value:1};v.onBeforeCompile=T=>{T.uniforms.hearthLight=y,T.uniforms.grain={value:p},T.uniforms.sod={value:x},T.uniforms.mud={value:g},T.uniforms.ao={value:f.shade},T.fragmentShader=`uniform float hearthLight; uniform sampler2D grain,mud,sod,ao;
`+T.fragmentShader.replace("#include <map_fragment>",`
 #include <map_fragment>
 vec2 uv=vMapUv/13.;
 vec2 w=(uv-.5)*vec2(64.,-64.);
 vec3 wet=texture2D(mud,vMapUv*.84).rgb;
 vec3 lawn=texture2D(sod,vMapUv*1.4).rgb;
 float lane=max(w.y-3.,max(-w.y-4.,abs(w.x)-5.));
 float field=smoothstep(6.,13.,max(abs(w.x),abs(w.y-3.)));
 float edge=smoothstep(27.,31.8,max(abs(w.x),abs(w.y)));
 // One lookup keeps shadows and tracks on the ground. Vary the
 // wear thresholds with two scales of soil to break up the edges.
 vec3 masks=texture2D(ao,uv).rgb;
 float light=mix(masks.r,1.,edge);
 vec2 road=masks.gb*(1.-edge);
 float meadowNoise=texture2D(sod,vMapUv*.23).g;
 float noise=clamp((wet.g-.054)*3.4+(meadowNoise-.095)*2.7,-.33,.36);
 float rut=smoothstep(.12,.78,road.y+noise*.38);
 float wear=smoothstep(.32,.89,road.x+noise);
 float yard=(1.-smoothstep(2.9,6.7,abs(w.x)))*(1.-smoothstep(6.,12.,w.y))*(1.-smoothstep(4.,7.,-w.y));
 vec3 pasture=(lawn*vec3(2.,2.8,1.56)+vec3(.077,.092,.04))*(.72+2.15*meadowNoise);
 vec3 dirt=wet*1.91+vec3(.122,.088,.055);
 dirt*=.89+noise*.46;
 vec3 track=mix(dirt,wet*1.25+vec3(.032,.023,.014),rut);
 track+=vec3(.048,.053,.058)*smoothstep(.56,.92,road.y)*smoothstep(.05,.1,wet.g);
 vec3 outdoor=mix(pasture,track,max(max(wear,rut),yard*(1.-field*.42)));
 diffuseColor.rgb=mix(diffuseColor.rgb,outdoor,smoothstep(-.84,1.71,lane));
 diffuseColor.rgb*=mix(1.,light,smoothstep(-.64,.9,lane));
 diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.208,.184,.096),smoothstep(29.,47.,length(w))*.7);
 vec2 hearth=w-vec2(0.,-2.74);
 diffuseColor.rgb*=1.+(hearthLight-1.)*exp(-.38*dot(hearth,hearth))*vec3(1.,.73,.42);
 vec3 grainN=texture2D(grain,vMapUv).rgb*2.-1.;
 diffuseColor.rgb*=clamp(1.+1.52*grainN.x+1.74*grainN.y,.17,1.96);
 `)};let w=new it(b,v);w.renderOrder=4,n.add(w);for(let T=0;T<780;T++){let S=r()*10-5,A=r()*8.7-4.35;if(!(Math.abs(S)<2.8&&Math.abs(A)<2.8&&r()<.88))if(r()<.48)s(S,.006,A,.005+r()*.008,.004,.06+r()*.18,o,r()<.5?11635530:8480311,0,r()*c);else{let M=.009+r()**3*.055;a(S,.003,A,M,M*.45,M*.71,l,r()<.65?6837056:3156261)}}return{yard:f,rubble:h,hearthLight:y}}function LT(n){let e=new an(64,64,144,144);e.rotateX(-Math.PI/2);let t=e.attributes.position,i=[],r=s=>s+Math.sign(s)*(Math.max(0,Math.abs(s)-16)/16)**2*18;for(let s=0;s<t.count;s++){let o=r(t.getX(s)),a=r(t.getZ(s));t.setX(s,o),t.setZ(s,a),e.attributes.uv.setXY(s,.5+o/64,.5-a/64);let l=Math.max(Math.min((o-1.75)*2,(-a-3.6)*1.1),Math.min((o-4)*1.2,(-a+.42)*2)),c=cn.smoothstep(Math.max(l,a-3.9,Math.abs(o)-5,-a-4),-1.25,1.25),d=Math.exp(-.83*o*o-.52*(a+2.48)**2),u=.64+.16*Math.sin(3*o+a)*Math.cos(2*a)+n()*.16-d*.42,h=Math.exp(-.44*o*o-.46*(a+2.74)**2);i.push(u*(.169+c*.59)+h*.74,u*(.146+c*.66)+h*.22,u*(.133+c*.71)+h*.06),t.setY(s,$c(o,a)-.006+n()*.009+c*.004*Math.sin(4*a+o))}return e.computeVertexNormals(),e.setAttribute("color",new qe(i,3)),e}var Yc=new H;function wi(n,e,t,i,r,s){let o=2*Math.PI*r/4,a=Math.max(s-2*r,0),l=Math.PI/4;Yc.copy(e),Yc[i]=0,Yc.normalize();let c=.5*o/(o+a),d=1-Yc.angleTo(n)/l;return Math.sign(Yc[t])===1?d*c:a/(o+a)+c+c*(1-d)}var rf=class extends xn{constructor(e=1,t=1,i=1,r=2,s=.1){if(r=r*2+1,s=Math.min(e/2,t/2,i/2,s),super(1,1,1,r,r,r),r===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let a=new H,l=new H,c=new H(e,t,i).divideScalar(2).subScalar(s),d=this.attributes.position.array,u=this.attributes.normal.array,h=this.attributes.uv.array,f=d.length/6,g=new H,x=.5/r;for(let m=0,p=0;m<d.length;m+=3,p+=2)switch(a.fromArray(d,m),l.copy(a),l.x-=Math.sign(l.x)*x,l.y-=Math.sign(l.y)*x,l.z-=Math.sign(l.z)*x,l.normalize(),d[m+0]=c.x*Math.sign(a.x)+l.x*s,d[m+1]=c.y*Math.sign(a.y)+l.y*s,d[m+2]=c.z*Math.sign(a.z)+l.z*s,u[m+0]=l.x,u[m+1]=l.y,u[m+2]=l.z,Math.floor(m/f)){case 0:g.set(1,0,0),h[p+0]=wi(g,l,"z","y",s,i),h[p+1]=1-wi(g,l,"y","z",s,t);break;case 1:g.set(-1,0,0),h[p+0]=1-wi(g,l,"z","y",s,i),h[p+1]=1-wi(g,l,"y","z",s,t);break;case 2:g.set(0,1,0),h[p+0]=1-wi(g,l,"x","z",s,e),h[p+1]=wi(g,l,"z","x",s,i);break;case 3:g.set(0,-1,0),h[p+0]=1-wi(g,l,"x","z",s,e),h[p+1]=1-wi(g,l,"z","x",s,i);break;case 4:g.set(0,0,1),h[p+0]=1-wi(g,l,"x","y",s,e),h[p+1]=1-wi(g,l,"y","x",s,t);break;case 5:g.set(0,0,-1),h[p+0]=wi(g,l,"x","y",s,e),h[p+1]=1-wi(g,l,"y","x",s,t);break}}};function jy({scene:n,fallback:e,hoodIron:t,software:i,piece:r,metal:s,iron:o,cyl:a,lit:l,box:c,halo:d,light:u,batches:h,streetStone:f,streetWood:g}){let x=Math.PI,m=H;function p(y,w,T){for(let S=w+.23;S<3.42;S+=.114)r(new vn(.047,.009,5,10).scale(.73,1.6,1),s,o,y,S,T,0,S%.228<.114?0:x/2);a(y,w,T,.106,.106,.298,l,16763498);for(let S=0;S<6;S++)c(y+.112*Math.sin(S*x/3),w,T+.112*Math.cos(S*x/3),.018,.341,.018,s);a(y,w+.205,T,.052,.175,.131),a(y,w-.167,T,.142,.119,.058),d(y,w,T,.99,16755277,.53),u(y,w,T,16753232,1.64,4)}p(-2.33,2.34,-2.96),p(-1.87,2.54,3.26),n.add(new Ql(12179455,14194018,.46)),u(3.59,2.2,-4.75,12902911,10.8,7),u(5.46,2.51,-1.18,12902911,9.8,7),u(0,2.24,5.43,16772559,17,7),u(-1.4,2.7,.7,16758132,1.32,4.8);let b=n.children.filter(y=>y.isPointLight),v={value:0};for(let[y,w]of h){let T=ef(w);if(y===f||y===g){let{position:M,normal:_,color:E}=T.attributes;for(let C=0;C<M.count;C++){let I=.46+.35*Math.min(1,M.getY(C)*.52)+.16*_.getZ(C)+.19*_.getY(C);E.setXYZ(C,I*E.getX(C),I*E.getY(C),I*E.getZ(C))}}w.forEach(M=>M.dispose());let S=y;if(i&&!y.isMeshBasicMaterial){let{position:M,normal:_,color:E}=T.attributes,C=new m,I=new m,N=new m;for(let F=0;F<M.count;F++){C.fromBufferAttribute(M,F),I.fromBufferAttribute(_,F);let z=.078+.004*I.y,U=.073+.035*I.y,P=.079+.057*I.y;for(let O of b){N.subVectors(O.position,C);let q=N.length();if(q>=O.distance)continue;let W=Math.max(0,I.dot(N)/q),J=O.intensity*W*(1-(q/O.distance)**4)**2/(x*Math.max(.05,q**1.65));z+=O.color.r*J,U+=O.color.g*J,P+=O.color.b*J}E.setXYZ(F,z*E.getX(F),U*E.getY(F),P*E.getZ(F))}y.map&&(y.map.anisotropy=1),S=new gt({map:y.map,vertexColors:!0})}i&&!y.isMeshBasicMaterial&&(S.onBeforeCompile=M=>{M.uniforms.pulse=v,M.vertexShader=`uniform float pulse;
`+M.vertexShader.replace("#include <color_vertex>",`
          #include <color_vertex>
          vec3 hearth = position - vec3(0.,1.26,-2.78);
          vColor.rgb *= 1. + pulse * exp(-.32*dot(hearth,hearth));`)}),(y===t?e:n).add(new it(T,S))}return v}function Vi(n,e,t,i=0,r=0,s=0){let o=new it(e,t);return o.position.set(i,r,s),n.add(o),o}var Uo=n=>new Ht({color:n,roughness:.85}),DT=new Wn(1,16,12);function Fo(n,e,t,i,r,s,o,a){let l=Vi(n,DT,e,t,i,r);return l.scale.set(s,o,a),l}function Kc(n,e,t,i,r,s=i){return Vi(n,new Sn(i,s,r,32),e,0,t)}function b0(n){let e=new Map;for(let t of n.children){t.updateMatrix(),e.has(t.material)||e.set(t.material,[]);let i=t.geometry.clone().applyMatrix4(t.matrix);e.get(t.material).push(i.index?i.toNonIndexed():i)}n.clear();for(let[t,i]of e)Vi(n,ef(i),t)}function Jy(n){let e=new _t;n.add(e);let t=Uo(11832161),i=Uo(5647131),r=Uo(16307343),s=Uo(3152917);t.map=new ln().load("textures/oak.png"),t.map.colorSpace=ft;let o=document.createElement("canvas");o.width=o.height=256;let a=o.getContext("2d");a.fillStyle="#cfcbc3",a.fillRect(0,0,256,256);for(let x=0;x<256;x++)a.fillStyle=x%4?"#ffffff30":"#29160555",a.fillRect(x,0,1,256),a.fillRect(0,x,256,1);for(let x=0;x<9e3;x++)a.fillStyle=x%2?"#27150840":"#ffffff55",a.fillRect(Math.random()*256,Math.random()*256,1,4);let l=new ei(o);l.wrapS=l.wrapT=Jt,l.repeat.set(4,2);let c=x=>new Ht({color:x,map:l,bumpMap:l,bumpScale:.002}),d=c(15185525),u=c(11615017),h=Uo(13535546);for(let x of[-1,1])Vi(n,new xn(1,.12,.14),t,0,.06).rotation.y=x*.8;Vi(e,new xn(.15,1.68,.16),t,0,.84),Vi(e,new xn(1.55,.12,.12),t,0,1.36);function f(x,m,p,b){let v=new Mr(m.map(([w,T])=>new Me(w,T)),64),y=v.attributes.position;for(let w=0;w<y.count;w++){let T=Math.atan2(y.getX(w),y.getZ(w)),S=y.getY(w),A=1+.019*Math.sin(T*15+S*6)+.012*Math.cos(T*23-S*11);y.setXYZ(w,y.getX(w)*A,S+.006*Math.sin(T*7),y.getZ(w)*A*b)}v.computeVertexNormals(),Vi(e,v,x,0,p)}f(d,[[0,0],[.23,.02],[.26,.19],[.278,.4],[.31,.63],[.27,.72],[0,.78]],.75,.76),f(u,[[.29,0],[.32,.13],[.35,.26],[.38,.38],[.3,.46],[.16,.49]],1.02,.77),f(d,[[0,0],[.14,.035],[.185,.14],[.18,.32],[.13,.39],[.06,.41],[0,.42]],1.52,.91);for(let x of[1.49,1.52,1.55])Kc(e,u,x,.204-(x-1.49),.039);for(let x of[.83,.88,1.04])Kc(e,i,x,x>1?.31:.27,.048).scale.z=.81;for(let x of[-1,1]){for(let[m,p,b,v]of[[.485,.132,.34,d],[.37,.159,.15,u],[.44,.162,.025,h],[.604,.14,.059,i],[.645,.143,.014,r]]){let y=Kc(e,v,1.36,p,b);y.position.x=x*m,y.rotation.z=Math.PI/2}for(let m of[-1,1]){Fo(e,s,x*.07,1.765,.154,.012,.04,.011).rotation.z=m*.76;for(let p=0;p<8;p++)Fo(e,r,x*(.182+p*.01),1.13+p*.038,.208+p*.0018,.004,.018,.006).rotation.z=m*.9}}for(let x=-4;x<=4;x++)Fo(e,s,x*.019,1.664+x*x*.0016,.17-x*x*.0013,.004,.013,.006).rotation.z=.35;for(let[x,m,p]of[[.219,.274,i],[.184,.287,d],[.082,.3,u]])Vi(e,new xn(x,x,.022),p,0,1.278,m).rotation.z=Math.PI/4;for(let x=0;x<4;x++)for(let m=-4;m<=4;m++){let p=(x+.5)*Math.PI/2;Fo(e,r,.099*Math.cos(p)-m*.021*Math.sin(p),1.278+.099*Math.sin(p)+m*.021*Math.cos(p),.288,.003,.007,.003).rotation.z=p}let g=[h,r,Uo(9984032)];for(let x=0;x<360;x++){let m=x*2.4,p=x%2?1:-1,b=.065+Math.random()*.13,v=new Sn(.001,.004,b,4);x<180?Vi(e,v,g[x%3],.21*Math.sin(m),.79-b*.34,.15*Math.cos(m)).rotation.z=.4*Math.sin(m):Vi(e,v,g[x%3],p*(.64+b*.36),1.36+.109*Math.sin(m),.102*Math.cos(m)).rotation.z=-p*(1.64+.32*Math.sin(m))}return b0(e),e}var Qy=24;function y0(n,e,t,i=[]){let r=new Ki(t.map(([m,p,b])=>new H(m,p,b)),!1,"catmullrom",.43),s=[],o=[],a=[],l=[],c=Qy,d=(t.length-1)*6,u=new H(1,0,0),h=new H,f=new H,g=m=>Math.sign(m)*Math.abs(m)**.76;for(let m=0;m<=d;m++){let p=m/d,b=r.getPoint(p),v=r.getTangent(Math.min(p,1-12/d));f.crossVectors(v,u).normalize(),h.crossVectors(f,v).normalize();let y=Math.min(Math.floor(m/6),t.length-2),w=S=>cn.lerp(t[y][S],t[y+1][S],m/6-y),T=0;for(let S of i)T+=Math.exp(-(((p-S)*d/1.15)**2));for(let S=0;S<c;S++){let A=S*2*Math.PI/c,M=g(Math.cos(A)),_=g(Math.sin(A)),E=b.clone().addScaledVector(h,M*w(3)*(1-.06*T)).addScaledVector(f,_*w(4)*(1-.11*T));s.push(E.x/1e3,E.y/1e3,E.z/1e3);let C=(1-.49*Math.abs(M)**6)*(1-.42*T)*(.65+.35*Math.min(1,p*5));if(l.push(C,C,C),a.push(S/c,p*1.8),m<d){let I=m*c+S,N=m*c+(S+1)%c;o.push(I,N,I+c,N,N+c,I+c)}}}let x=new dt;return x.setAttribute("position",new qe(s,3)),x.setAttribute("uv",new qe(a,2)),x.setAttribute("color",new qe(l,3)),x.setIndex(o),x.computeVertexNormals(),Vi(n,x,e)}function NT(){let n=document.createElement("canvas");n.width=n.height=256;let e=n.getContext("2d"),t=e.createImageData(256,256),i=913;for(let s=0;s<t.data.length;s+=4){i=Math.imul(i,1664525)+1013904223>>>0;let o=135+(i>>>25)*.9;t.data.set([o,o,o,255],s)}e.putImageData(t,0,0);let r=new ei(n);return r.wrapS=r.wrapT=Jt,r.anisotropy=4,r}function eb(n){let e=NT(),t=(m,p=!1)=>new Ht({color:m,vertexColors:p,map:e,bumpMap:e,bumpScale:55e-5,roughness:.69}),i=t(7750957,!0),r=t(5779743,!0),s=t(9458227),o=t(3480597),a=t(4728604),l=new Ht({color:13014866,metalness:.6,roughness:.42}),c=Uo(13738858);y0(n,r,[[-31,-85,44,1,1],[-24,-72,36,40,34],[-15,-58,28,48,37],[-5,-45,18,55,39],[0,-33,10,59,36],[0,-25,3,55,24],[0,-21,0,1,1]],[.34,.41]);let d=[];for(let m=0;m<4;m++){let p=new _t;n.add(p),d.push(p),p.position.set([.043,.013,-.016,-.043][m],-.029,.026);let b=[15.2,15.6,14.6,12.8][m],v=[1,1.04,.985,.9][m];p.scale.set(1,v,v);let y=y0(p,i,[[0,-22,-9,1,1],[0,-12,2,b,19],[0,4,10,b,18],[0,22,12,b,16],[0,42,10,b,16],[0,56,3,b,15],[0,63,-12,b*.97,14],[0,65,-29,b*.94,14],[0,59,-47,b*.93,13],[0,45,-58,b*.89,13],[0,32,-61,b*.78,11],[0,25,-61,b*.52,7],[0,22,-61,b*.3,4],[0,21,-61,0,0]],[.27,.32,.51,.555,.72]),w=new _t;p.add(w);let T=y.geometry.attributes.position,S=A=>new H().fromBufferAttribute(T,A*Qy+20);for(let A=12;A<47;A+=3){let M=S(A),_=S(A+1).sub(S(A-1));Fo(w,c,M.x,M.y,M.z,75e-5,_.length()*.44,75e-5).quaternion.setFromUnitVectors(new H(0,1,0),_.normalize())}b0(w)}let u=new _t;n.add(u),u.position.set(.025,-.04,-.016),y0(u,i,[[-16,-8,12,0,0],[1,0,2,27,25],[17,14,-9,24,22],[25,34,-16,20,20],[25,54,-24,19,18],[17,72,-31,18,17],[5,82,-31,17,16],[-6,85,-28,16,15],[-14,86,-23,13,13],[-18,86,-20,9,9],[-20,86,-18.5,5,5],[-21,86,-17.75,0,0]],[.27,.38,.43]);let h=new _t;n.parent.add(h),Kc(h,a,-.67,.045,1.32,.113);for(let[m,p,b,v]of[[-.083,.063,.112,s],[-.03,.065,.012,o],[-.137,.069,.014,o],[-.047,.064,.003,o],[-.118,.064,.003,o],[-.08,.065,.042,a],[-.082,.066,.026,s],[-.181,.063,.066,a],[-.214,.067,.01,o],[-.239,.065,.04,s],[-.26,.067,.008,o]])Kc(h,v,m,p,b);for(let m=0;m<48;m++){let p=m*Math.PI/24;for(let b of[-.041,-.125])Fo(h,c,.063*Math.sin(p),b,.063*Math.cos(p),.0027,85e-5,.0011).rotation.y=p;if(m%6===0)for(let[b,v,y]of[[.066,.0075,o],[.067,.0056,l]])Fo(h,y,b*Math.sin(p),-.082,b*Math.cos(p),v,v,.0026).rotation.y=p}b0(h);let f=new H(0,-1,0),g=new H,x=new H(-.022,-.053,.031);return m=>{h.position.copy(x).applyQuaternion(n.quaternion).add(n.position),g.set(.47,-.52,-.17).sub(h.position),h.quaternion.setFromUnitVectors(f,g.normalize()),d.forEach((p,b)=>p.rotation.x=(1-m)*(.055+b*.025)),u.rotation.x=.09*(1-m)}}var _0=[{name:"Sweep",duration:670,side:1,lift:0,impact:.39,ready:[.46,-.04,-.64,.8,.35,.48],touch:[.92,2.05,.04],finish:[-.29,-.1,-.69,1.4,2.8,.18]},{name:"Rise",duration:790,side:-1,lift:-1,impact:.43,ready:[-.16,-.35,-.7,-.65,2.35,-.45],touch:[-.55,1.31,.43],finish:[.28,.19,-.64,-.44,.86,1.18]},{name:"Drop",duration:930,side:0,lift:1,impact:.52,ready:[.12,.26,-.57,.08,.48,1.79],touch:[.13,1.53,-.39],finish:[-.045,-.32,-.68,.25,1.85,-1.04]}];function tb(n,e,t,i,r,s,o,a,l){let c=new _t,d=new _t,u=new _t,h=new _t;c.position.set(l[0],0,l[2]),n.add(c,e),e.add(d),d.add(u),u.add(h);let f=new Pi(16770508,2.3,2.7);f.position.set(-.4,1.87,1.34),c.add(f);let g=Jy(c),x=eb(u);d.visible=!1;let m=new _t;c.add(m);let p=new xn(.005,.047,.006),b=new Wn(.007,5,4),v=new gt({color:16768928}),y=new gt({color:13273149});for(let k=0;k<42;k++)m.add(new it(k%3?p:b,k%2?v:y));m.visible=!1;let w=document.createElement("div");w.id="trial",w.hidden=!0,w.innerHTML=`<div><small>Item testing</small><strong></strong>
 <span class="assessment"><label for="testingProgress">Testing progress</label><b></b>
 <progress id="testingProgress" max="3"></progress></span>
 <output aria-live="polite"></output><span class="range"></span></div>
 <footer><button id="cycle">Next item</button><button class="primary" id="swing">Sweep</button><button id="rise">Rise</button><button id="drop">Drop</button><button id="leaveTrial">Leave</button></footer>`,t.append(w);let T=k=>w.querySelector("#"+k),S=w.querySelector("output"),A=w.querySelector("progress"),M=w.querySelector(".range"),_=()=>"Assessment complete \xB7 "+N[F].quality+" \xB7 Practice freely",E=!1,C=null,I=["swing","rise","drop"].map(T),N=[],F=0,z=0,U=0,P=null,O=!1,q=_0[0],W=0;function J(){h.traverse(k=>{k.isMesh&&(k.geometry.dispose(),k.material.map?.image instanceof HTMLCanvasElement&&k.material.map.dispose(),k.material.dispose())}),h.clear(),C=null,E=!1,g.position.y=0,g.scale.y=1,g.rotation.set(0,0,0),m.visible=d.visible=!1,P=null,I.forEach(k=>k.classList.remove("acting")),w.ariaBusy="false",O=!1}function ie(){A.value=z,w.querySelector(".assessment").classList.toggle("complete",z===3),w.querySelector("label").textContent=z===3?"\u2713 Tested":"Testing progress",w.querySelector("b").textContent=Math.round(z/3*100)+"%"}function V(){J();let k=N[F];if(z=As(k),M.textContent="",ie(),T("cycle").hidden=N.length<2,I.forEach(X=>X.hidden=!k),w.querySelector(".assessment").hidden=!k,w.querySelector("strong").textContent=k?k.name+" \xB7 Tier "+k.tier+" \xB7 #"+k.id:"The straw knight",S.textContent=k?z===3?_():z?"Assessment in progress\u2026":"Choose an action or tap the scene.":"Forge a piece and bring it here to test.",!k)return;let{frame:de,size:K}=Om(k,i,r),ae=[.83,.71,1,.53,.72][k.type]??.78;de.scale.setScalar(ae/K.x),de.position.x=ae*[.35,.29,.19,.27,.29][k.type],U=de.position.x+ae*.47,h.add(de),W=performance.now(),d.visible=!0}function G(){J(),w.hidden=!0,t.classList.remove("testing"),N=[]}function te(k=0){if(N.length){if(P!==null){E&&(C=k);return}C=null,q=_0[k],P=performance.now(),I.forEach((de,K)=>de.classList.toggle("acting",K===k)),w.ariaBusy="true",O=!1,z<3&&(S.textContent=q.name+"\u2026"),o(!1,k)}}T("leaveTrial").onclick=G,I.forEach((k,de)=>k.onclick=()=>te(de)),T("cycle").onclick=()=>{N.length&&(F=(F+1)%N.length,V())};let se=k=>cn.smoothstep(k,0,1),_e=new H,Le=new H,we=new H,Re=new Dn,Ae=new Dn,Y=new Vn;return{get active(){return!w.hidden},leave:G,swing:te,enter(k){let de=s();de&&(N=de.items.filter(K=>K.id&&K.parts),F=Math.max(0,N.findIndex(K=>K.id===(k??de.equipped))),w.hidden=!1,t.classList.add("testing"),V())},update(k){if(w.hidden||!N.length)return;let{duration:de,side:K,lift:ae,name:X,impact:ee,ready:oe,touch:L,finish:R}=q,j=Math.hypot(e.position.x-l[0],e.position.z-l[2]),le=j<=1.74+U*.32,B=(le?"In range":"Move closer")+" \xB7 "+j.toFixed(1)+" m";M.textContent!==B&&(M.textContent=B),M.classList.toggle("far",!le);let $=P===null?0:Math.min(1,Math.max(0,(k-P)/de));if(!E&&$>=ee)if(E=!0,P=k-ee*de,$=ee,O=le,O){let be=z===2;z<3&&(N[F].trialHits=++z,a(),ie()),S.textContent=z===3?_():X+" strike \xB7 Assessment in progress\u2026",o(!0,_0.indexOf(q),be)}else S.textContent=z===3?_():"Out of range \xB7 Move closer";let fe=k*.0023,me=se((k-W)/360),xe=Math.min(.31,.31*e.aspect);u.position.set(xe+.006*Math.sin(fe),-.162+.009*Math.cos(fe),-.72),u.rotation.set(.04,.32+.02*Math.cos(fe),1.54+.025*Math.sin(fe),"YXZ");let Ce=se($/(ee-.18)),he=se(($-ee+.18)/.18),Se=se(($-ee-.045)/.205),Pe=se(($-ee-.25)/(.75-ee)),ke=Ce*(1-Pe);if(ke>0){let be=Math.min(1,e.aspect+.18);_e.set(oe[0]*be,oe[1],oe[2]),Ae.setFromEuler(Y.set(oe[3],oe[4],oe[5],"YXZ")),Re.setFromEuler(Y.set(L[0],L[1],L[2],"YXZ")),we.set(l[0],1.28,l[2]+.31),e.worldToLocal(we),we.z=Math.max(we.z,-(1.43+U*.32)),Le.set(-U,0,0).applyQuaternion(Re),_e.lerp(we.add(Le),he),Ae.slerp(Re,he),we.set(R[0]*be,R[1],R[2]),_e.lerp(we,Se),Ae.slerp(Re.setFromEuler(Y.set(R[3],R[4],R[5],"YXZ")),Se),u.position.lerp(_e,ke),u.quaternion.slerp(Ae,ke)}if(u.position.y-=.32*(1-me)*(1-ke),x(.3+.65*ke+.05*Math.sin(fe)),O){let be=Math.min(1,($-ee)/(1-ee)),Ke=Math.sin(be*10)*(1-be)**2;g.rotation.set(-(.1+.06*ae)*Ke,-K*.26*Ke,K*.085*Ke),g.position.y=-ae*.12*Ke,g.scale.y=1-Math.max(ae,0)*.045*Ke,u.position.z+=.08*Ke,m.visible=be<1,m.children.forEach((We,rt)=>{We.position.set(be*(.55*Math.sin(rt*7)-K*.47),1.28+be*(.98+Math.cos(rt*7)-ae*.68)-1.64*be*be,.32+be*(rt%7)*.093),We.rotation.set(be*11,rt,rt+be*9),We.scale.setScalar(1-be)})}$>=1&&(P=null,I.forEach(be=>be.classList.remove("acting")),w.ariaBusy="false",O=E=!1,C!==null&&te(C))}}}var nb=n=>{let{scene:e,camera:t,root:i,software:r,equipment:s,signal:o,sword:a,style:l,player:c,sound:d,save:u}=n,h=BT(e,r,s,o);s.poster&&vy(e,s.poster.at);let f=gy(e,s.market?.at),g=s.display&&xy(e,a,l),x=s.knight&&tb(e,t,i,a,l,c,d,u,s.knight.at);return{trial:x,exhibit(m){g?.(m)},update(m){h(m*.001),f(m*.001),x?.update(m)},dispose(){Qh(e)}}};function BT(n,e,t,i){let r=cr(587),s=Math.PI,{timber:o,brick:a,metal:l,flat:c,lit:d,shade:u,glow:h}=Oy(),f=14394748,g=10253138,x=8880505,m=4736840,p=10778957,b=new Map;function v(Y,k,de,K,ae,X,ee=0,oe=0,L=0){let R=Y.index?Y.toNonIndexed():Y,{position:j,normal:le,uv:B}=R.attributes,$=new Xe(de),fe=[],me=r(),xe=r(),Ce=k===o;for(let he=0;he<j.count;he++){let Se=j.getX(he),Pe=j.getY(he),ke=j.getZ(he),be=Math.abs(le.getY(he))>.65,Ke=Math.abs(le.getX(he))>.65,We=Y.parameters,rt=Ce&&We?.depth>Math.max(We.width,We.height),Q=Ce&&We?.height>We?.width,De=Ke?ke:Se,pe=be?ke:Pe;B.setXY(he,me+(Ce?(rt?Ke?Pe:Se:Q?De:pe)*.69:De*.41),xe+(Ce?(rt?ke:Q?pe:De)*.37:pe*.41)),fe.push($.r,$.g,$.b)}R.setAttribute("color",new qe(fe,3)),R.rotateZ(L),R.rotateX(ee),R.rotateY(oe),R.translate(K,ae,X),b.has(k)||b.set(k,[]),b.get(k).push(R)}function y(Y,k,de,K,ae,X,ee=o,oe=f,L=0,R=0,j=0,le=0){v(L&&!(e&&ee===a&&L<=.025)?new rf(K,ae,X,1,L):new xn(K,ae,X),ee,oe,Y,k,de,le,R,j)}function w(Y,k,de,K,ae,X,ee=l,oe=m,L=0,R=0,j=16){v(new Sn(K,ae,X,j),ee,oe,Y,k,de,L,0,R)}function T(Y,k,de,K,ae,X,ee=a,oe=x){v(new ql(1,0).scale(K,ae,X),ee,oe,Y,k,de,0,r()*6,r()*.4)}function S(Y,k,de,K,ae,X,ee=0){let oe=new it(new an(ae,X),new gt({map:Y,side:Lt,transparent:!0,depthWrite:!1}));return oe.position.set(k,de,K),oe.rotation.y=ee,n.add(oe),oe}function A(Y,k,de,K,ae=.012,X=.91){let ee=S(u,Y,ae,k,de,K);ee.rotation.x=-s/2,ee.material.opacity=X}function M(Y,k,de,K,ae,X){let ee=new js(new ds({map:h,color:ae,opacity:X,depthWrite:!1,blending:Cr}));return ee.position.set(Y,k,de),ee.scale.setScalar(K),n.add(ee),ee}function _(Y,k,de,K,ae,X){let ee=new Pi(K,ae,X,1.65);return ee.position.set(Y,k,de),n.add(ee),ee}let{yard:E,rubble:C,hearthLight:I}=Zy({scene:n,software:e,timber:o,glow:h,rand:r,box:y,flat:c,lump:T,brick:a}),N=[9985332,10053956,8606775,7557431,10713430],F=()=>N[Math.floor(r()*N.length)];for(let Y of[-1,1]){for(let k=0;k<36;k++){let de=(k-17.5)*.29;if(Y===1||de>1.66)continue;let K=3.55+r()*.11;y(de,K/2-.04,Y*(4.46+r()*.034),.289,K,.089,o,F(),0,0,(r()-.5)*.002)}for(let k=0;k<31;k++){let de=(k-15)*.29;Y===1&&de<.04||y(Y*(5.14+r()*.036),1.76,de,.29,3.65,.088,o,F(),0,s/2)}for(let k of[-5,-1.74,1.74,5])y(k,1.79,Y*4.29,.222,3.65,.24,o,g,.009),A(k,Y*4.29,1.05,1.17),Y>0&&A(k-.24,3.46,.76,3.4,.013,.48),y(k,.145,Y*4.29,.285,.31,.295,a,x,.025);for(let k of[-4.25,-.07,4.25])y(Y*5,1.8,k,.235,3.65,.24,o,g,.014),y(Y*4.52,2.92,k,.147,1.67,.169,o,g,.008,0,Y*.79);y(0,3.38,Y*4.25,10.4,.26,.25,o,g),y(Y*5,3.38,0,.25,.26,9,o,g),y(-1.67,.24,-4.32,6.56,.14,.12,o,g),Y<0&&A(0,Y*4.34,17,2.45),A(4.8*Y,0,2,12)}for(let Y=-12;Y<=12;Y++)y(Y*.46,3.74,0,.455,.1,10.32,o,F(),0,0,0,-.044);for(let Y of[-4.25,-2,0,2,4.25])y(0,3.375+.044*Y,Y,10.4,.216,.22,o,g,.01);for(let Y=-5;Y<=5;Y++)y(Y,3.58,0,.13,.167,10.18,o,g,0,0,0,-.044);y(0,.37,-3.63,2.35,.76,1.51,C,6771781),y(0,1.44,-4.075,2.35,1.59,.42,C,2300952),y(0,.745,-3.53,2.68,.138,1.67,a,4800053,.024);for(let Y of[-1.066,1.066])y(Y,1.375,-3.635,.208,1.192,1.275,C,7690051),y(Y,1.475,-3.03,.074,1.38,.074,l,m);let z=new _t,U=l.clone();n.add(z),e||Ny(n,z,o,i),By({box:y,cyl:w,piece:v,timber:o,metal:l,iron:m,beam:g,oak:f,brick:a,rand:r,software:e,lit:d,halo:M});let P=new Sn(.39,1,1.08,4,1,!1,s/4);P.scale(1.92,1,1.21),v(P,U,3550504,0,2.63,-3.62),y(0,2.073,-3.62,2.77,.149,1.763,U,m,.019),y(0,3.418,-3.62,1.06,.77,.685,U,2695972);for(let Y=-1.27;Y<1.34;Y+=.19)w(Y,2.072,-2.73,.018,.018,.034,U,8880506,s/2,0,8);for(let Y=0;Y<110;Y++){let k=r()*1.86-.93,de=-2.88-r()*.47;T(k,.82+r()*.07,de,.1,.069,.081,r()<.32?d:a,r()<.5?14958344:4726806)}for(let Y=0;Y<90;Y++){let k=r()*1.65-.825,de=-3.42+r()*.48;T(k,.865+r()*.035,de,.057,.024,.044,d,r()<.28?16759367:13184004)}if(!e)for(let Y=0;Y<150;Y++){let k=(r()-.5)*2.83,de=-2.69+r()**2*1.38,K=Math.abs(k)<1.47&&de<-1.84?.037:.005,ae=.009+r()**4*.044;T(k,K,de,ae,.45*ae,.74*ae,a,r()<.28?11183258:2762274)}let O=e?null:Uy(n,h),q=zy(n,0,.81,-3.26),W=_(0,1.26,-2.78,16742438,8,6),J=M(0,1.18,-2.7,3.6,16737557,.58);if(A(0,-3.04,5,2.4),Fy({piece:v,software:e,shadow:A,box:y,cyl:w,timber:o,beam:g,oak:f,metal:l,iron:m,brick:a,brass:p,lump:T,rand:r}),t.forge){let[Y,,k]=t.forge.at,de=Y+.02;A(de,k,2.2,1.8),A(de-.36,k-.24,1.86,1.23,.013,.62),w(de,.325,k,.38,.444,.65,o,g,0,0,13);for(let K of[.095,.58])w(de,K,k,K<.4?.46:.404,K<.4?.46:.404,.054);y(de,.69,k,.68,.126,.361,l,m,.024),y(de,.812,k,.378,.23,.29,l,m,.03),y(de,.953,k,.832,.179,.338,l,5855321,.028),y(de,1.055,k,.876,.065,.342,l,11183521,.012),w(de-.62,.975,k,.017,.145,.473,l,7367783,0,s/2),y(de+.45,.93,k,.25,.134,.282,l,m,.02),y(de+.12,1.105,k+.12,.066,.056,.58,o,f,.012,-.53),y(de+.22,1.158,k-.057,.32,.138,.136,l,6380629,.016,-.53)}for(let Y=0;Y<5;Y++)for(let k=0;k<5-Y;k++)w(-4.5+k*.38+Y*.19,.19+Y*.33,3.51,.19,.19,1+r()*.21,o,f,s/2,0,10);y(0,2.86,4.49,1.16,.57,.088,o,9657912,.012);for(let Y of[-.442,.442]){y(Y,3.21,4.459,.045,.36,.048,l,m);for(let k of[2.67,3.05])w(Y,k,4.55,.024,.022,.04,l,9799028,s/2)}G(0,2.875,4.553,.19,0),A(4.21,1.12,2.52,3.6),y(4.29,.392,1.12,1.32,.19,2.31,o,g,.027);for(let Y of[-1,1])for(let k of[-1,1])y(4.29+Y*.598,.34,1.12+k*1.08,.126,.681,.126,o,f,.019);y(4.29,.552,1.12,1.21,.231,2.17,a,14796193,.087),y(4.29,.696,.421,.94,.222,.491,a,15126954,.1,.062),y(4.29,.652,1.52,1.237,.125,1.374,a,6702388,.04);let ie=new gt({map:o.map,vertexColors:!0}),V=new gt({map:C.map,vertexColors:!0});n.background=new Xe(11381148),n.fog=new Il(9602163,.017);for(let[Y,k,de]of[[6.8,-7.73,.46],[7.72,-7.86,.38],[9.35,-.87,.49],[9.11,.04,.4],[1.48,-8.45,.46]]){A(Y,k,1.83,1.68,.023,.7),w(Y,.55*de,k,de,.83*de,1.1*de,ie,f),w(Y,1.65*de,k,.83*de,de,1.1*de,ie,g);for(let K of[.24,1,1.95])w(Y,K*de,k,(K===1?1.01:.89)*de,(K===1?1.01:.89)*de,.06,d,4470834)}for(let Y=0;Y<5;Y++){let k=2.37+Y%3*.75,de=Y<3?.332:.98;y(k,de,-8.43,.721,.635,.619,ie,f);for(let K of[-1,1])y(k,de+.269*K,-8.1,.732,.073,.054,ie,g);y(k,de,-8.086,.818,.067,.041,ie,g,0,0,.658)}v(new vn(.682,.05,7,44),ie,g,3.42,.69,-7.93,.18);for(let Y=0;Y<7;Y++)y(3.42,.69,-7.93,.034,1.39,.036,ie,g,0,0,Y*s/7,.18);w(3.42,.69,-7.93,.104,.104,.25,ie,f,s/2),A(3.13,-8.47,4.3,2.26,.023,.8);for(let Y=0;Y<350;Y++){let k=1.69+r()*8.04,de=-4.7-r()*3.92,K=.023+r()**3*.086;T(k,.002,de,K,K*.49,K*.695,V,r()<.6?8546373:7693658)}for(let Y=0;Y<5;Y++)v(new vn(.162+Y*.011,.011,6,22).scale(.79,1.82,1),o,15711864,-2.024,2.47,-3.993+Y*.018,0,.21,Y*.046);function G(Y,k,de,K,ae){let X=new vn(K,.024,6,26,s*1.52);X.scale(1,1.19,.48),X.rotateZ(s*.746+ae),v(X,l,9801866,Y,k,de),w(Y,k+K*1.01,de-.03,.017,.017,.132,l,m,s/2);for(let ee=0;ee<7;ee++){let oe=ae+s*(.84+.22*ee);w(Y+K*Math.cos(oe),k+1.19*K*Math.sin(oe),de+.014,.009,.009,.004,c,1380622,s/2,0,6)}}y(-3.01,2.73,-4.177,2.55,.203,.119,o,f);for(let Y=0;Y<6;Y++)G(-4.02+Y*.388,2.62,-4.044,.121+r()*.03,r()*.37-.18);for(let Y of[-1.74,1.74])for(let k=0;k<2;k++)G(Y,1.59+k*.39,-4.109,.127,r()*.27-.145);y(-1.54,.079,-.586,.66,.128,.512,o,f);for(let Y of[-1,1])y(-1.54+Y*.312,.18,-.586,.04,.19,.51,o,g),y(-1.54,.18,-.586+Y*.24,.635,.19,.042,o,g);for(let Y=0;Y<47;Y++){let k=-1.74+r()*.4,de=-.73+r()*.31,K=.153+Y*.0019;w(k,K,de,.01,.001,.137,l,8617073,0,s/2,6),w(k-.065,K,de,.02,.02,.011,l,11182743,0,s/2,6)}A(-1.54,-.61,1.03,.93);for(let Y=0;Y<1;Y++)y(3.98,.982+Y*.092,-3.78,.396,.088,.48,a,[7613985,2572346,g,8274468][Y],.016,Y*.113);for(let Y of[-1,1]){y(3.17+Y*.161,.954,-3.42,.31,.046,.432,c,15390384,.008,0,Y*.062);for(let k=0;k<10;k++)y(3.17+Y*.161,.988,-3.57+k*.033,.172+r()*.059,.003,.006,c,g)}w(2.61,1.279,-3.65,.022,.028,.68,l,p),w(2.61,.97,-3.65,.114,.165,.075,l,p),y(2.61,1.57,-3.65,.674,.027,.034,l,p);for(let Y of[-1,1]){let k=2.61+Y*.27;w(k,1.21,-3.65,.144,.083,.056,l,p);for(let de of[-1,1])y(k+.053*de,1.4,-3.65,.008,.361,.008,l,p,0,0,de*.32)}let te=jy({fallback:z,hoodIron:U,scene:n,software:e,piece:v,metal:l,iron:m,cyl:w,lit:d,box:y,halo:M,light:_,batches:b,streetStone:V,streetWood:ie}),se=new dt,_e=[],Le=[];for(let Y=0;Y<300;Y++)_e.push(r()*8-4,r()*3.5,r()*7-3.5),Le.push(.85,.65,.31);se.setAttribute("position",new qe(_e,3)),se.setAttribute("color",new qe(Le,3));let we=new Yi(se,new Ii({size:.023,map:h,vertexColors:!0,transparent:!0,opacity:.62,depthWrite:!1}));n.add(we);let Re=new dt,Ae=new qe(new Float32Array(135),3);return Re.setAttribute("position",Ae),n.add(new Yi(Re,new Ii({size:.016,color:16756039}))),Y=>{O?.(Y),E.update(Y),q.value=Y;let k=document.querySelector("#working:not(:has(.dawn))")?1:0;we.position.y=.13*Math.sin(Y*.47);for(let de=0;de<45;de++){let K=(Y*(.5+.24*Math.cos(de))+de*.3351)%1;Ae.setXYZ(de,Math.cos(de*74)*.79+.065*Math.sin(Y*3+de),.86+K*(1+k*.6),-2.78-.14*Math.sin(de))}Ae.needsUpdate=!0,W.intensity=10.8+k*(4+3*Math.sin(Y*10))+.64*Math.sin(12*Y)+.42*Math.sin(18.4*Y),W.intensity+=.88*Math.sin(6.3*Y+Math.sin(4.9*Y)),te.value=W.intensity/8-1,I.value=W.intensity/9,J.material.opacity=.56+.055*Math.sin(12*Y)}}var ib={id:"river-gate",spawn:{position:[-1.48,1.59,10.43],yaw:-.202,pitch:-.058},floor:[[-4.56,4.56,-3.78,3.95],[-1.2,1.2,3.9,4.85],[-7.26,7.26,4.63,11.22]],obstacles:[[3.08,5.8,5.78,8.17],[2.96,4.93,8.1,9.32],[-5.2,-3.82,-3.45,-1.18],[-1.86,-1.21,-.85,-.33],[-5,-2.48,3.07,4.5]],equipment:{refine:{at:[-3.23,1.45,-3.52],stand:[-3.22,-2.13],obstacle:[-5.2,-1.88,-4.5,-3.09]},smelt:{at:[0,1.85,-3.1],stand:[0,-1.62],obstacle:[-1.58,1.58,-4.5,-2.7]},trade:{at:[3.28,1.55,-3.62],stand:[3.28,-2.18],obstacle:[1.9,4.6,-4.5,-3.1],maxZ:5},forge:{at:[-1.74,1.32,.46],stand:[-1.72,1.85],obstacle:[-2.64,-1.12,.02,.9],maxZ:5},rest:{at:[4.33,1.04,1.2],stand:[2.68,1.19],obstacle:[3.53,5.2,-.15,2.42],maxZ:5},poster:{at:[-5.03,1.77,1.85],stand:[-3.42,1.85],tilt:.1,maxZ:5},market:{at:[-5.02,1.95,-1.98],stand:[-3.16,-1.88],tilt:.1,maxZ:5},food:{at:[-4.55,1.12,.53],stand:[-3.23,.55],obstacle:[-5,-4.16,-.09,1.17],tilt:-.4,maxZ:5},display:{at:[3.77,1.13,2.86],stand:[1.02,2.12],obstacle:[2.54,5,2.41,3.4],tilt:-.04,maxZ:5},knight:{at:[-3.7,1.45,6.5],stand:[-3.7,8.12],obstacle:[-4.33,-3.07,6,7],minZ:4.6}},sounds:{hearth:[0,-3.2],street:[5,-2]},mount:nb};var Ye=n=>document.getElementById(n);document.addEventListener("keydown",n=>{if(!n.repeat||!["Enter"," ","Escape"].includes(n.key))return;let e=n.composedPath()[0];e instanceof HTMLElement&&(e.isContentEditable||e.matches("input, textarea, select"))||(n.preventDefault(),n.stopPropagation())},{capture:!0});var Mi=Ye("scene"),ai=Ye("panel"),Oo=document.querySelector("dialog"),Qc=document.querySelector("article"),T0=new Ks,af=new ni(-6,6,4,-4,.1,1e4);af.position.z=5e3;T0.add(wt);var Zc,li=1,td=.095,nd=0,Wi,Kn,sf,Ls,A0=0,Ds=0,es=0,ab=0,lb=new H,cb=new H,Qa=new Map;function ts(){wt.rotation.set(td,nd,sf,"ZYX"),wt.scale.setScalar(Ls*li);let n=new H(A0,0,0);Ye("heat")&&n.add(lb),n.applyQuaternion(wt.quaternion).multiplyScalar(-Ls*li),wt.position.set(n.x+Ds,n.y+es+Kn*.015,0),Zc.render(T0,af),Ye("zoom").textContent=Math.round(li*100)+"%"}var UT=({rx:n,ry:e,lx:t,ly:i,rt:r,lt:s,xHeld:o,dt:a},l)=>{let c=l==="heat";!c&&(l==="viewer"||o)&&(s||r)&&nl(Math.exp((r-s)*a*1.4));let[d,u]=!c&&o&&li>1?[t,i]:[0,0];!n&&!e&&!d&&!u||(c&&o&&li>1?(Ds+=n*a*360,es-=e*a*360):(td+=e*a*2.4,nd+=n*a*2.4),li>1&&(Ds+=d*a*360,es-=u*a*360),ts())};function uf(n,e){li=e,A0=n,Ds=es=nd=0,td=.095,ts()}function dr(){Mh.value=0,Ye("light").value=0,uf(0,1)}function E0(){if(!Mi.clientWidth)return;Wi=Mi.clientWidth,Kn=Mi.clientHeight;let n=!Ye("atelier").hidden&&!Ye("heat"),e=n&&[1,2,4].includes(ab),t=n?Math.max(0,Kn-(e?185:155))*(e?.43:.72):Kn*.59,i=e?Math.min(Wi*.78,Math.max(Kn-110,80)*2.35):Wi*.83;if(sf=-Math.atan2(t,i),Ls=Math.hypot(t,i)/10,Ye("heat")){let{x:r,y:s}=cb,o=Math.cos(sf),a=Math.abs(Math.sin(sf));Ls=.85*Math.min(Wi/(r*o+s*a),Kn/(r*a+s*o))}Zc.setSize(Wi,Kn,!1),Object.assign(af,{left:-Wi/2,right:Wi/2,top:Kn/2,bottom:-Kn/2}),af.updateProjectionMatrix(),ts()}new ResizeObserver(E0).observe(Mi);function nl(n,e=Wi/2,t=Kn*.485){let i=Math.max(1,Math.min(10,li*n));Ds=(Ds-e+Wi/2)*i/li+e-Wi/2,es=(es+t-Kn*.485)*i/li-t+Kn*.485,li=i,i===1&&(A0=Ds=es=0),ts()}Ye("minus").onclick=()=>nl(.8);Ye("plus").onclick=()=>nl(1.25);Ye("reset").onclick=dr;Ye("blade").onclick=()=>uf(1.1,2.55);Ye("hilt").onclick=()=>{let n=Math.min(2.4,(Kn-165)/Ls/3.38,Wi/Ls/4.35);uf(-3.21,n),es=.39*Ls*n,ts()};Ye("seal").onclick=()=>uf(-4.7,Math.min(7,Kn/Ls*.88));Ye("light").oninput=n=>{Mh.value=n.target.value*.016,ts()};Mi.onwheel=n=>{n.preventDefault(),nl(Math.exp(-n.deltaY*.0016),n.offsetX,n.offsetY)};Mi.ondblclick=n=>li>1?dr():nl(3,n.offsetX,n.offsetY);Mi.onpointerdown=n=>{Mi.setPointerCapture(n.pointerId),Qa.set(n.pointerId,n)};Mi.onlostpointercapture=n=>Qa.delete(n.pointerId);Mi.onpointermove=n=>{let e=Qa.get(n.pointerId);if(!e)return;Qa.set(n.pointerId,n);let t=n.clientX-e.clientX,i=n.clientY-e.clientY;if(Qa.size===2){let r=[...Qa.values()].find(o=>o!==n),s=o=>Math.max(1,Math.hypot(o.clientX-r.clientX,o.clientY-r.clientY));nl(s(n)/s(e),(r.offsetX+n.offsetX)/2,(r.offsetY+n.offsetY)/2)}else li>1&&!n.shiftKey?(Ds+=t,es-=i):(td+=i*.014,nd+=t*.008);ts()};Mi.onkeydown=n=>{n.key.startsWith("Arrow")&&(n.preventDefault(),nd+=n.key==="ArrowRight"?.15:n.key==="ArrowLeft"?-.15:0,td+=n.key==="ArrowUp"?.15:n.key==="ArrowDown"?-.15:0,ts())};var Ja;function Ns(n=470){if(!In||Ye("shop").inert||!window.AudioContext)return;Ja??=new AudioContext;let e=Ja.createOscillator(),t=Ja.createGain();e.frequency.value=n,e.connect(t),t.connect(Ja.destination),t.gain.value=.05,t.gain.exponentialRampToValueAtTime(1e-4,Ja.currentTime+.7),e.start(),e.stop(Ja.currentTime+.71)}function db(){Ye("sound").setAttribute("aria-pressed",String(In)),Ye("sound").innerHTML='<svg width="18" height="18" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.6" fill="none"><path d="M3 9H7L12 4V20L7 15H3Z '+(In?"M15 8Q19 12 15 16M18 4Q26 12 18 20":"M16 9L22 15M22 9L16 15")+'"/></svg>'}db();Ye("sound").onclick=()=>{P0(),db(),Ns()};var jc=["Moonsteel","Midnight","River mist"],FT=["#697580,#f6fcff,#919fa8","#223241,#9aafcd,#364962","#817463,#efe8d5,#80796c"];function hf(n){return'<svg width="41" height="41" viewBox="0 0 100 100"><path fill="none" stroke="currentColor" stroke-width="4" d="M'+Ua[n].join(" L")+'"/></svg>'}function ub(){return{signature:null,skill:0,silver:0,count:0,archive:[],finish:0,royal:!1}}var $e,ed=!0;function OT(){try{let n=Ft.getItem(Ho);if(n){let t=JSON.parse(n);return!t.version&&!Ft.getItem("makers-before-09")&&Ft.setItem("makers-before-09",n),t}let e=JSON.parse(Ft.getItem("makers-v1")||"[]").map(({m:t,f:i,initials:r})=>({m:t,f:i,initials:r||""}));if(e.length)return{...ub(),archive:e}}catch{ed=!1}}var of=null;function R0(){let n=performance.now();of!=null&&($e.playMs=($e.playMs??0)+n-of),of=document.hidden?null:n}function el(){R0(),$e.shop?.shift&&(Bc($e),$v($e),$e.shop.pending.some(n=>n.type===0)&&($e.firstSwordMs??=$e.playMs)),hb()}function hb(){$e.version=Wh;try{Ft.setItem(Ho,JSON.stringify($e)),ed=!0}catch{ed=!1}}var Jr=()=>Hv($e.skill),C0=()=>Em($e),M0=n=>To[n.m]+(n.initials?" \xB7 "+n.initials:"");function tl(n){Fa(n.f,n.m,n.initials,n.wear??(Dt?.wear||0),n.parts||Dt?.parts,n.type??Dt?.type??0,mi(n)?n.finished.values:void 0),ts()}function ff(n,e=""){Qc.className=e,Qc.innerHTML=n,Oo.showModal()}Ye("close").onclick=()=>Oo.close();Ye("bench").onclick=()=>Jc();Ye("bench").insertAdjacentHTML("afterend",'<button id="commissions" aria-haspopup="dialog">Commissions</button>');Ye("hint").textContent="RS \xB7 Rotate";Ye("bench").parentElement.append(Ye("help"));Ye("help").textContent="Menu";Ye("help").removeAttribute("aria-label");Ye("help").title="Menu (P)";Ye("help").onclick=()=>{document.pointerLockElement&&document.exitPointerLock(),ff(ex),tx(Oo,S0,n=>S0=n,()=>In)};function lf(){let n=Jr(),e=ar[n+1];return`<button id="career"><span>${ar[n].name} \u203A</span><span>${$e.silver} silver</span></button>
 <div class="track"><div style="width:${e?100*($e.skill-ar[n].skill)/(e.skill-ar[n].skill):100}%"></div></div>
 <div class="by stats">${$e.skill} guild points \xB7 ${e?e.skill-$e.skill+" to "+e.name:"All marks unlocked"}</div>
 ${ed?"":"<p>Storage unavailable. Progress lasts for this session only.</p>"}`}function fb(){ff("<small>GUILD REGISTER</small><h2>Mark progression</h2><p>"+$e.skill+" guild points \xB7 "+$e.count+" delivered \xB7 "+$e.silver+" silver</p>"+ar.map((n,e)=>`
 <div class="tier ${e>Jr()?"locked":""}"><div class="label">${n.name}<span>${n.skill} guild points \xB7 ${e?e+" letter"+(e>1?"s":""):"No letters"}</span></div>
 <div class="row">${n.marks.map(t=>hf(t)).join("")}</div></div>`).join("")+"<p>New briefs earn one point or two with the trial. Repeated work needs excellence after two deliveries. Read court requirements in the journal.</p>")}function cf(){Ye("career").onclick=fb}function id(){if(!Dt)return Jc();if(!$e.signature)return k0();let n=C0(),e=Zr(n,{...Dt,f:$e.finish},oi.day);if(!$e.active||!e.accepted){ai.innerHTML=lf()+"<h1>"+Dt.name+"</h1>"+Na(Dt)+"<p>"+($e.active?e.verdict:"Accept a brief in the journal first.")+'</p><button class="primary" id="keepPiece">Keep in stock</button>',Ye("keepPiece").onclick=Jc,cf(),tl(Dt);return}ai.innerHTML=lf()+`<small>${Dt.quality.toUpperCase()} \xB7 COMMISSION &nbsp; ${String($e.count+1).padStart(2,"0")}</small><h1>${n.title}</h1>
 <p>\u201C${n.brief}\u201D</p><div class="by">\u2014 ${n.client}</div>
 ${Na(Dt)}
 ${e.mismatch?'<div class="by">'+e.mismatch+" No referral.</div>":""}
 <div class="label">Finish<span>${jc[$e.finish]}</span></div><div class="row">${FT.map((t,i)=>`<button title="${jc[i]}" aria-pressed="${i===$e.finish}" class="metal choice ${i===$e.finish?"selected":""}" style="background:linear-gradient(130deg,${t})"></button>`).join("")}</div>
 <div class="by">${e.checks.map(t=>t.key+" "+t.score).join(" \xB7 ")} \xB7 ${e.late?"Late \xB7 no premium":"+5 silver for "+jc[n.finish]}</div>
 <button id="edit">${hf(Dt.m)}<span>${M0(Dt)}</span><span>Keep in stock \u203A</span></button>
 <button class="primary" id="deliver">Deliver \xB7 ${e.paid} silver</button>
 <button id="guildTrial" class="sub">Guild trial \xB7 +1 bonus guild point</button>`,cf(),ai.querySelectorAll(".metal").forEach((t,i)=>t.onclick=()=>{$e.finish=i,Dt.f=i,el(),Ns(),id(),ai.querySelectorAll(".metal")[i].focus()}),Ye("edit").onclick=Jc,Ye("deliver").onclick=()=>pb(!1),Ye("guildTrial").onclick=HT,tl({...Dt,f:$e.finish})}function k0(){Dt=null,I0(),dr();let n={...$e.signature||{m:16,initials:""}},e=Jr(),t=ar.slice(0,e+1).flatMap(r=>r.marks);ai.innerHTML=lf()+`<small>SMITH\u2019S SIGNATURE</small><h1>${$e.signature?"Change your mark":"Choose your mark"}</h1>
 <p>${$e.signature?"Your new mark will appear on future pieces. Your collection keeps its original seals.":"Every piece you deliver will carry this mark. You can change it as your skill grows."}</p>
 <div class="label">Symbol<span id="symbol"></span></div>
 <div class="marks ${e===0?"starter":""}">${t.map(r=>`<button title="${To[r]}" class="choice">${hf(r)}</button>`).join("")}</div>
 ${e?`<label class="label">Initials \xB7 up to ${e}<input id="letters" maxlength="${e}" placeholder="${"ABC".slice(0,e)}" autocomplete="off"></label>`:'<div class="by bonus">Lettering unlocks at Journeyman \xB7 3 guild points</div>'}
 <button class="primary" id="sign">${$e.signature?"Update":"Set"} maker\u2019s mark</button>
 <button class="sub" id="cancel">${$e.signature?"Keep current mark":"View skill unlocks"}</button>`,cf();function i(){Ye("symbol").textContent=To[n.m],ai.querySelectorAll(".choice").forEach((r,s)=>{r.classList.toggle("selected",t[s]===n.m),r.setAttribute("aria-pressed",String(t[s]===n.m))}),tl({...n,f:0,wear:Math.max(0,1-Qe(oi)/28)})}ai.querySelectorAll(".choice").forEach((r,s)=>r.onclick=()=>{n.m=t[s],Ns(),i(),Ye("seal").click()}),e&&(Ye("letters").value=n.initials,Ye("letters").oninput=r=>{n.initials=r.target.value.toUpperCase().replace(/[^A-Z]/g,"").slice(0,e),r.target.value=n.initials,i(),Ye("seal").click()}),Ye("sign").onclick=()=>zT(n),Ye("cancel").onclick=$e.signature?()=>{dr(),id()}:fb,i()}Ye("library").onclick=()=>{let n=$e.archive;ff("<small>WORKSHOP ARCHIVE</small><h2>Collection</h2>"+(n.length?n.map((e,t)=>`<button class="entry">${hf(e.m)}<div>${e.title||"Prototype"} \xB7 #${n.length-t}<div class="by">${jc[e.f]} \xB7 ${M0(e)}</div></div></button>`).join(""):"<p>Deliver your first commission to display it here.</p>"),"archive"),Qc.querySelectorAll(".entry").forEach((e,t)=>e.onclick=()=>{Oo.close(),Dt=null,I0(),dr();let i=n[t];tl(i),ai.innerHTML=`<small>COLLECTION \xB7 #${n.length-t}</small><h1>${i.title||"Prototype"}</h1><p>${i.client||"From your original workshop"}</p><div class="by">${i.quality||""}</div>${Na(i)}
 <div class="divider"></div><p>${jc[i.f]} \xB7 ${M0(i)}</p>${i.paid?`<p>${i.paid} silver \xB7 +${i.gain} guild points${i.standing==null?"":`<br>+${i.trustGain} trust \xB7 +${i.standing} standing in ${i.regionId}${i.referral?" \xB7 Referral":""}`}</p>`:""}
 <button class="primary" id="back">Return to workshop</button>`,om(ai,i,Oo,Qc,()=>In),Ye("back").onclick=Ye("bench").onclick})};function pb(n){let e=Jr(),t=C0();if(!$e.active||!Dt||!oi.items.includes(Dt)||!Zr($e.active,Dt,oi.day).accepted)return;let i=Yv($e,n,Dt);Object.assign($e,i),R0(),Dt.type===0&&($e.firstSwordDeliveryMs??=$e.playMs),Dt=null,el(),Ns(780);let r=i.archive[0];dr(),tl(r);let s=t.index===2?"":Uv(r.results?.grind);ai.innerHTML=lf()+`<small>COMMISSION DELIVERED</small><h1>${t.title}</h1><p>\u201C${r.verdict}${s}\u201D</p><div class="by">\u2014 ${t.client}</div>
 <div class="divider"></div><p>+${r.paid} silver &nbsp; \xB7 &nbsp; +${r.gain} guild points<br>+${r.trustGain} trust \xB7 +${r.standing} standing in ${r.regionId}${r.referral?" \xB7 Referral":""}</p>
 ${e<Jr()?`<button class="promotion" id="upgrade">Promoted to ${ar[Jr()].name}<br><span>${ar[Jr()].marks.length} new symbols \xB7 ${Jr()} initial${Jr()>1?"s":""} \u203A</span></button>`:""}
 <button class="primary" id="back">Return to workshop \u2192</button>`,cf(),Ye("upgrade")&&(Ye("upgrade").onclick=k0),Ye("back").onclick=id,om(ai,r,Oo,Qc,()=>In,"delivery")}function zT(n){let e=Ua[n.m],t=0;ff("<small>YOUR SIGNATURE</small><h2>"+To[n.m]+'</h2><p>Trace the gold points in order, returning to the start. Drag or tap each point.</p><svg id="trace" viewBox="0 0 100 100"></svg><button class="primary" id="step"></button>');let i=Ye("trace");function r(){i.innerHTML='<circle cx="50" cy="50" r="48" stroke="#977443" fill="#101617"/><path stroke="#73634a" stroke-dasharray="2 2" fill="none" d="M'+e.join(" L")+'"/>'+(t?'<path stroke="#fbd489" stroke-width="2" fill="none" d="M'+e.slice(0,t).join(" L")+'"/>':"")+e.slice(0,-1).map(([a,l])=>'<circle cx="'+a+'" cy="'+l+'" r="1.5" fill="#b9a681"/>').join("")+'<circle cx="'+e[t][0]+'" cy="'+e[t][1]+'" r="5" fill="#f4c77d"/><text x="'+e[t][0]+'" y="'+(e[t][1]+2)+'" text-anchor="middle" fill="#101010" font-size="7">'+(t+1)+"</text>",Ye("step").textContent="Trace point "+(t+1)+" of "+e.length}function s(){if(Ns(350+t*45),++t<e.length)return r();$e.signature={...n},el(),Oo.close(),dr(),Qr.follow("mark","Your mark is ready")||id()}Ye("step").onclick=s,i.onpointerdown=a=>{i.setPointerCapture(a.pointerId),o(a)},i.onpointermove=a=>{a.buttons&&o(a)};function o(a){if(t>=e.length)return;let l=i.getBoundingClientRect(),[c,d]=e[t];Math.hypot((a.clientX-l.left)*100/l.width-c,(a.clientY-l.top)*100/l.height-d)<8&&s()}r()}function HT(){let n={...Dt,f:$e.finish};dr();let e=[n,{...n,m:(n.m+1)%To.length},{...n,f:(n.f+1)%3}];for(let r=2;r;r--){let s=Math.floor(Math.random()*(r+1));[e[r],e[s]]=[e[s],e[r]]}ai.innerHTML='<small>GUILD TRIAL</small><h1>Find your work</h1><p>Compare all three pieces. Look closely at the finish and your seal.</p><div class="row">'+["I","II","III"].map(r=>'<button class="choice">'+r+"</button>").join("")+'</div><p id="note" role="status"></p><button class="primary" id="pick">Identify & deliver</button><button class="sub" id="leave">Return to workshop</button>';let t=ai.querySelectorAll(".choice"),i;t.forEach((r,s)=>r.onclick=()=>{i=s,t.forEach(o=>o.classList.toggle("selected",o===r)),tl(e[s]),Ye("note").textContent=""}),Ye("leave").onclick=Ye("bench").onclick,t[0].click(),Ye("pick").onclick=()=>{if(e[i]!==n){Ns(170),Ye("note").textContent="Look again. The "+(e[i].m===n.m?"finish":"mark")+" is different.";return}pb(!0)}}var oi,df,Qr,Dt=null;function I0(){df.close(),Ye("shop").hidden=!0,document.querySelector("main").hidden=!1,E0()}function rb(n){let e=Co($e,n.commission?.orderId);e?.index!=null&&e!==$e.active&&(Io($e,e),el()),Dt=n,$e.finish=n.f||0,I0(),dr(),id()}function Jc(){df.close(),Dt=null,Qr(!!oi.pending.length)}function sb(n=ub()){$e=n,oi=$e.shop??=dx(),Zc=new Ra({canvas:Mi,alpha:!0,antialias:!0}),Zc.setPixelRatio(Math.min(devicePixelRatio,2)),dh(oi);for(let e of[$e.active,...$e.otherBriefs??[],...$e.archive])e?.patronId==="mara"&&e.client==="Captain Mara"&&(e.client="Lady Mara");if(($e.version??0)<14){$e.count>=8&&$e.skill>=15&&(oi.shift?.rep??0)>=20&&($e.legacyCourt=!0);for(let e of[...oi.pending,...oi.items])e.commission?.orderId?.startsWith("letter-")&&delete e.commission}df=oy($e,el,e=>{if(ab=e.type,Fa(e.f||0,e.m??16,e.initials,e.wear||0,e.parts,e.type,mi(e)?e.finished.values:e.drawn),Ye("heat")){wt.position.set(0,0,0),wt.rotation.set(0,0,0),wt.scale.setScalar(1),wt.updateMatrixWorld(!0);let t=new Qt;for(let i of wt.children)i.userData.slot!==0&&(i.visible=!1),i.visible&&t.expandByObject(i,!0);t.getCenter(lb),t.getSize(cb)}E0()},(e,t)=>Yx(Zc,T0,e,t),Jc,rb,Ns,dr,(e,t)=>Qr.follow(e,t)),Qr=Ry(ib,$e,oi,el,Ns,rb,k0,C0,()=>ed,()=>In,df),window.addEventListener("pagehide",e=>{e.persisted||Qr.dispose()}),document.body.classList.add("inGame"),Qr(!!ur||!!oi.pending?.length||!$e.count&&Qe(oi)<30)}function ob(){of=document.hidden?null:performance.now(),document.addEventListener("visibilitychange",R0)}var S0=1,w0=OT(),mb=history.state?.restoreCareer;if(mb){let{restoreCareer:n,...e}=history.state;history.replaceState(e,"")}ur||mb||new URLSearchParams(location.search).get("career")==="1"?(sb(w0),ob()):gx(w0,async n=>{sb(n),await Qr.ready(),(!n||n!==w0)&&hb()},()=>{ob(),Qr.listen()});gv(()=>Qr,UT,()=>S0);})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
