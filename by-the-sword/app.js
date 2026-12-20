(()=>{var od=typeof document<"u"&&document.getElementById("commissionDemo"),ur=od&&od.dataset.name,Vo="makers-career-v2",sl="makers-slots-09",Ft={getItem(n){if(!ur||!od)return localStorage.getItem(n);let e=sessionStorage.getItem(ur+"/"+n);return e!==null?e:n===Vo?od.textContent:n==="makers-workshop-graphics"?"low":null},setItem(n,e){ur?sessionStorage.setItem(ur+"/"+n,e):localStorage.setItem(n,e)}};var ld={off:0,faint:.066,soft:.144,full:.282},Nn=!0,Us="soft";try{Nn=Ft.getItem("makers-sound")!=="off";let n=Ft.getItem("makers-music");n&&Object.hasOwn(ld,n)&&(Us=n)}catch{}var Sn,ad,ol;function mf(){return Nn&&ld[Us]>0&&!document.hidden&&!ad}function _y(){let n=new Audio;return n.loop=!0,n.onpause=()=>{!n.paused||n.error||!mf()||ol!==void 0||(ol=setTimeout(()=>{ol=void 0,Sn===n&&n.paused&&mf()&&pi()},250))},document.addEventListener("visibilitychange",pi),n.src="audio/river-gate.mp3?v=027c0d2cb354",n}function pi(){if(!mf()){Sn?.pause();return}Sn??=_y(),Sn.volume!==ld[Us]&&(Sn.volume=ld[Us]),Sn.paused&&!Sn.error&&Sn.play().catch(()=>{})}function cd(n){ad=n,Sn?.pause(),n.addEventListener("close",()=>{ad===n&&(ad=void 0,Sn&&pi())},{once:!0})}function P0(){Nn=!Nn,pi();try{Ft.setItem("makers-sound",Nn?"on":"off")}catch{}}function L0(n){Us=n,pi();try{Ft.setItem("makers-music",n)}catch{}}function dd(){Sn&&(document.removeEventListener("visibilitychange",pi),clearTimeout(ol),ol=void 0,Sn.onpause=null,Sn.pause(),Sn.removeAttribute("src"),Sn.load(),Sn=void 0)}var wg=0,sp=1,Mg=2;var op=1,Sg=2,er=3,ki=0,Mn=1,Dt=2,Rr=0,Vs=1,Cr=2,ap=3,lp=4,Tg=5,ls=100,Ag=101,Eg=102,Rg=103,Cg=104,kg=200,Ig=201,Pg=202,Lg=203,Gd=204,Vd=205,Dg=206,Ng=207,Bg=208,Ug=209,Fg=210,Og=211,zg=212,Hg=213,Gg=214,hu=0,fu=1,pu=2,Ws=3,mu=4,gu=5,xu=6,vu=7,bu=0,Vg=1,Wg=2,kr=0,qg=1,Xg=2,$g=3,Yg=4,Kg=5,Zg=6,jg=7,qf="attached",Jg="detached",cp=300,so=301,oo=302,ya=303,yu=304,sc=306,tn=1e3,Xi=1001,ca=1002,bn=1003,_u=1004;var ao=1005;var Un=1006,_a=1007;var Li=1008;var tr=1009,dp=1010,up=1011,wa=1012,wu=1013,fs=1014,xi=1015,Ir=1016,Mu=1017,Su=1018,Ma=1020,hp=35902,fp=1021,pp=1022,On=1023,mp=1024,gp=1025,da=1026,Sa=1027,Tu=1028,Au=1029,xp=1030,Eu=1031;var Ru=1033,oc=33776,ac=33777,lc=33778,cc=33779,Cu=35840,ku=35841,Iu=35842,Pu=35843,Lu=36196,Du=37492,Nu=37496,Bu=37808,Uu=37809,Fu=37810,Ou=37811,zu=37812,Hu=37813,Gu=37814,Vu=37815,Wu=37816,qu=37817,Xu=37818,$u=37819,Yu=37820,Ku=37821,dc=36492,Zu=36494,ju=36495,vp=36283,Ju=36284,Qu=36285,eh=36286;var qs=2300,Xs=2301,Hd=2302,Xf=2400,$f=2401,Yf=2402,Qg=2500;var bp=0,uc=1,Ta=2,e1=3200,t1=3201;var th=0,n1=1,Pr="",pt="srgb",yn="srgb-linear",Ml="linear",Rt="srgb";var Gs=7680;var Kf=519,i1=512,r1=513,s1=514,yp=515,o1=516,a1=517,l1=518,c1=519,Wd=35044;var _p="300 es",$i=2e3,Sl=2001;var wr=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let r=i[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}},Tn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],D0=1234567,bl=Math.PI/180,$s=180/Math.PI;function gi(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Tn[n&255]+Tn[n>>8&255]+Tn[n>>16&255]+Tn[n>>24&255]+"-"+Tn[e&255]+Tn[e>>8&255]+"-"+Tn[e>>16&15|64]+Tn[e>>24&255]+"-"+Tn[t&63|128]+Tn[t>>8&255]+"-"+Tn[t>>16&255]+Tn[t>>24&255]+Tn[i&255]+Tn[i>>8&255]+Tn[i>>16&255]+Tn[i>>24&255]).toLowerCase()}function lt(n,e,t){return Math.max(e,Math.min(t,n))}function wp(n,e){return(n%e+e)%e}function wy(n,e,t,i,r){return i+(n-e)*(r-i)/(t-e)}function My(n,e,t){return n!==e?(t-n)/(e-n):0}function yl(n,e,t){return(1-t)*n+t*e}function Sy(n,e,t,i){return yl(n,e,1-Math.exp(-t*i))}function Ty(n,e=1){return e-Math.abs(wp(n,e*2)-e)}function Ay(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function Ey(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function Ry(n,e){return n+Math.floor(Math.random()*(e-n+1))}function Cy(n,e){return n+Math.random()*(e-n)}function ky(n){return n*(.5-Math.random())}function Iy(n){n!==void 0&&(D0=n);let e=D0+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Py(n){return n*bl}function Ly(n){return n*$s}function Dy(n){return(n&n-1)===0&&n!==0}function Ny(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function By(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Uy(n,e,t,i,r){let s=Math.cos,o=Math.sin,a=s(t/2),l=o(t/2),c=s((e+i)/2),d=o((e+i)/2),u=s((e-i)/2),h=o((e-i)/2),p=s((i-e)/2),m=o((i-e)/2);switch(r){case"XYX":n.set(a*d,l*u,l*h,a*c);break;case"YZY":n.set(l*h,a*d,l*u,a*c);break;case"ZXZ":n.set(l*u,l*h,a*d,a*c);break;case"XZX":n.set(a*d,l*m,l*p,a*c);break;case"YXY":n.set(l*p,a*d,l*m,a*c);break;case"ZYZ":n.set(l*m,l*p,a*d,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function Ci(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Et(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var fn={DEG2RAD:bl,RAD2DEG:$s,generateUUID:gi,clamp:lt,euclideanModulo:wp,mapLinear:wy,inverseLerp:My,lerp:yl,damp:Sy,pingpong:Ty,smoothstep:Ay,smootherstep:Ey,randInt:Ry,randFloat:Cy,randFloatSpread:ky,seededRandom:Iy,degToRad:Py,radToDeg:Ly,isPowerOfTwo:Dy,ceilPowerOfTwo:Ny,floorPowerOfTwo:By,setQuaternionFromProperEuler:Uy,normalize:Et,denormalize:Ci},Me=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=lt(this.x,e.x,t.x),this.y=lt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=lt(this.x,e,t),this.y=lt(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(lt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(lt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*i-o*r+e.x,this.y=s*r+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},at=class n{constructor(e,t,i,r,s,o,a,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,l,c)}set(e,t,i,r,s,o,a,l,c){let d=this.elements;return d[0]=e,d[1]=r,d[2]=a,d[3]=t,d[4]=s,d[5]=l,d[6]=i,d[7]=o,d[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],d=i[4],u=i[7],h=i[2],p=i[5],m=i[8],x=r[0],g=r[3],f=r[6],y=r[1],v=r[4],b=r[7],w=r[2],M=r[5],T=r[8];return s[0]=o*x+a*y+l*w,s[3]=o*g+a*v+l*M,s[6]=o*f+a*b+l*T,s[1]=c*x+d*y+u*w,s[4]=c*g+d*v+u*M,s[7]=c*f+d*b+u*T,s[2]=h*x+p*y+m*w,s[5]=h*g+p*v+m*M,s[8]=h*f+p*b+m*T,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],d=e[8];return t*o*d-t*a*c-i*s*d+i*a*l+r*s*c-r*o*l}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],d=e[8],u=d*o-a*c,h=a*l-d*s,p=c*s-o*l,m=t*u+i*h+r*p;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return e[0]=u*x,e[1]=(r*c-d*i)*x,e[2]=(a*i-r*o)*x,e[3]=h*x,e[4]=(d*t-r*l)*x,e[5]=(r*s-a*t)*x,e[6]=p*x,e[7]=(i*l-c*t)*x,e[8]=(o*t-i*s)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,o,a){let l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-r*c,r*l,-r*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(gf.makeScale(e,t)),this}rotate(e){return this.premultiply(gf.makeRotation(-e)),this}translate(e,t){return this.premultiply(gf.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},gf=new at;function Mp(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function ua(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function d1(){let n=ua("canvas");return n.style.display="block",n}var N0={};function hc(n){n in N0||(N0[n]=!0,console.warn(n))}function u1(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}function h1(n){let e=n.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function f1(n){let e=n.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var B0=new at().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),U0=new at().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Fy(){let n={enabled:!0,workingColorSpace:yn,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===Rt&&(r.r=_r(r.r),r.g=_r(r.g),r.b=_r(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Rt&&(r.r=aa(r.r),r.g=aa(r.g),r.b=aa(r.b))),r},fromWorkingColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},toWorkingColorSpace:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Pr?Ml:this.spaces[r].transfer},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[yn]:{primaries:e,whitePoint:i,transfer:Ml,toXYZ:B0,fromXYZ:U0,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:pt},outputColorSpaceConfig:{drawingBufferColorSpace:pt}},[pt]:{primaries:e,whitePoint:i,transfer:Rt,toXYZ:B0,fromXYZ:U0,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:pt}}}),n}var gt=Fy();function _r(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function aa(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Wo,qd=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Wo===void 0&&(Wo=ua("canvas")),Wo.width=e.width,Wo.height=e.height;let r=Wo.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=Wo}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ua("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=_r(s[o]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(_r(t[i]/255)*255):t[i]=_r(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Oy=0,ha=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Oy++}),this.uuid=gi(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(xf(r[o].image)):s.push(xf(r[o]))}else s=xf(r);i.url=s}return t||(e.images[this.uuid]=i),i}};function xf(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?qd.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var zy=0,$t=class n extends wr{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Xi,r=Xi,s=Un,o=Li,a=On,l=tr,c=n.DEFAULT_ANISOTROPY,d=Pr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:zy++}),this.uuid=gi(),this.name="",this.source=new ha(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Me(0,0),this.repeat=new Me(1,1),this.center=new Me(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new at,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==cp)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case tn:e.x=e.x-Math.floor(e.x);break;case Xi:e.x=e.x<0?0:1;break;case ca:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case tn:e.y=e.y-Math.floor(e.y);break;case Xi:e.y=e.y<0?0:1;break;case ca:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};$t.DEFAULT_IMAGE=null;$t.DEFAULT_MAPPING=cp;$t.DEFAULT_ANISOTROPY=1;var _t=class n{constructor(e=0,t=0,i=0,r=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*i+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s,l=e.elements,c=l[0],d=l[4],u=l[8],h=l[1],p=l[5],m=l[9],x=l[2],g=l[6],f=l[10];if(Math.abs(d-h)<.01&&Math.abs(u-x)<.01&&Math.abs(m-g)<.01){if(Math.abs(d+h)<.1&&Math.abs(u+x)<.1&&Math.abs(m+g)<.1&&Math.abs(c+p+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let v=(c+1)/2,b=(p+1)/2,w=(f+1)/2,M=(d+h)/4,T=(u+x)/4,E=(m+g)/4;return v>b&&v>w?v<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(v),r=M/i,s=T/i):b>w?b<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(b),i=M/r,s=E/r):w<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(w),i=T/s,r=E/s),this.set(i,r,s,t),this}let y=Math.sqrt((g-m)*(g-m)+(u-x)*(u-x)+(h-d)*(h-d));return Math.abs(y)<.001&&(y=1),this.x=(g-m)/y,this.y=(u-x)/y,this.z=(h-d)/y,this.w=Math.acos((c+p+f-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=lt(this.x,e.x,t.x),this.y=lt(this.y,e.y,t.y),this.z=lt(this.z,e.z,t.z),this.w=lt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=lt(this.x,e,t),this.y=lt(this.y,e,t),this.z=lt(this.z,e,t),this.w=lt(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(lt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Xd=class extends wr{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new _t(0,0,e,t),this.scissorTest=!1,this.viewport=new _t(0,0,e,t);let r={width:e,height:t,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Un,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let s=new $t(r,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);s.flipY=!1,s.generateMipmaps=i.generateMipmaps,s.internalFormat=i.internalFormat,this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new ha(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},qn=class extends Xd{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Tl=class extends $t{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=bn,this.minFilter=bn,this.wrapR=Xi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var $d=class extends $t{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=bn,this.minFilter=bn,this.wrapR=Xi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Fn=class{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,o,a){let l=i[r+0],c=i[r+1],d=i[r+2],u=i[r+3],h=s[o+0],p=s[o+1],m=s[o+2],x=s[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=d,e[t+3]=u;return}if(a===1){e[t+0]=h,e[t+1]=p,e[t+2]=m,e[t+3]=x;return}if(u!==x||l!==h||c!==p||d!==m){let g=1-a,f=l*h+c*p+d*m+u*x,y=f>=0?1:-1,v=1-f*f;if(v>Number.EPSILON){let w=Math.sqrt(v),M=Math.atan2(w,f*y);g=Math.sin(g*M)/w,a=Math.sin(a*M)/w}let b=a*y;if(l=l*g+h*b,c=c*g+p*b,d=d*g+m*b,u=u*g+x*b,g===1-a){let w=1/Math.sqrt(l*l+c*c+d*d+u*u);l*=w,c*=w,d*=w,u*=w}}e[t]=l,e[t+1]=c,e[t+2]=d,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,r,s,o){let a=i[r],l=i[r+1],c=i[r+2],d=i[r+3],u=s[o],h=s[o+1],p=s[o+2],m=s[o+3];return e[t]=a*m+d*u+l*p-c*h,e[t+1]=l*m+d*h+c*u-a*p,e[t+2]=c*m+d*p+a*h-l*u,e[t+3]=d*m-a*u-l*h-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),d=a(r/2),u=a(s/2),h=l(i/2),p=l(r/2),m=l(s/2);switch(o){case"XYZ":this._x=h*d*u+c*p*m,this._y=c*p*u-h*d*m,this._z=c*d*m+h*p*u,this._w=c*d*u-h*p*m;break;case"YXZ":this._x=h*d*u+c*p*m,this._y=c*p*u-h*d*m,this._z=c*d*m-h*p*u,this._w=c*d*u+h*p*m;break;case"ZXY":this._x=h*d*u-c*p*m,this._y=c*p*u+h*d*m,this._z=c*d*m+h*p*u,this._w=c*d*u-h*p*m;break;case"ZYX":this._x=h*d*u-c*p*m,this._y=c*p*u+h*d*m,this._z=c*d*m-h*p*u,this._w=c*d*u+h*p*m;break;case"YZX":this._x=h*d*u+c*p*m,this._y=c*p*u+h*d*m,this._z=c*d*m-h*p*u,this._w=c*d*u-h*p*m;break;case"XZY":this._x=h*d*u-c*p*m,this._y=c*p*u-h*d*m,this._z=c*d*m+h*p*u,this._w=c*d*u+h*p*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],r=t[4],s=t[8],o=t[1],a=t[5],l=t[9],c=t[2],d=t[6],u=t[10],h=i+a+u;if(h>0){let p=.5/Math.sqrt(h+1);this._w=.25/p,this._x=(d-l)*p,this._y=(s-c)*p,this._z=(o-r)*p}else if(i>a&&i>u){let p=2*Math.sqrt(1+i-a-u);this._w=(d-l)/p,this._x=.25*p,this._y=(r+o)/p,this._z=(s+c)/p}else if(a>u){let p=2*Math.sqrt(1+a-i-u);this._w=(s-c)/p,this._x=(r+o)/p,this._y=.25*p,this._z=(l+d)/p}else{let p=2*Math.sqrt(1+u-i-a);this._w=(o-r)/p,this._x=(s+c)/p,this._y=(l+d)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(lt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,r=e._y,s=e._z,o=e._w,a=t._x,l=t._y,c=t._z,d=t._w;return this._x=i*d+o*a+r*c-s*l,this._y=r*d+o*l+s*a-i*c,this._z=s*d+o*c+i*l-r*a,this._w=o*d-i*a-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,r=this._y,s=this._z,o=this._w,a=o*e._w+i*e._x+r*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=r,this._z=s,this;let l=1-a*a;if(l<=Number.EPSILON){let p=1-t;return this._w=p*o+t*this._w,this._x=p*i+t*this._x,this._y=p*r+t*this._y,this._z=p*s+t*this._z,this.normalize(),this}let c=Math.sqrt(l),d=Math.atan2(c,a),u=Math.sin((1-t)*d)/c,h=Math.sin(t*d)/c;return this._w=o*u+this._w*h,this._x=i*u+this._x*h,this._y=r*u+this._y*h,this._z=s*u+this._z*h,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},H=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(F0.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(F0.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,r=this.z,s=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*r-a*i),d=2*(a*t-s*r),u=2*(s*i-o*t);return this.x=t+l*c+o*u-a*d,this.y=i+l*d+a*c-s*u,this.z=r+l*u+s*d-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=lt(this.x,e.x,t.x),this.y=lt(this.y,e.y,t.y),this.z=lt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=lt(this.x,e,t),this.y=lt(this.y,e,t),this.z=lt(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(lt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,r=e.y,s=e.z,o=t.x,a=t.y,l=t.z;return this.x=r*l-s*a,this.y=s*o-i*l,this.z=i*a-r*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return vf.copy(this).projectOnVector(e),this.sub(vf)}reflect(e){return this.sub(vf.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(lt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},vf=new H,F0=new Fn,nn=class{constructor(e=new H(1/0,1/0,1/0),t=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Ai.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Ai.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Ai.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Ai):Ai.fromBufferAttribute(s,o),Ai.applyMatrix4(e.matrixWorld),this.expandByPoint(Ai);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ud.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ud.copy(i.boundingBox)),ud.applyMatrix4(e.matrixWorld),this.union(ud)}let r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ai),Ai.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(al),hd.subVectors(this.max,al),qo.subVectors(e.a,al),Xo.subVectors(e.b,al),$o.subVectors(e.c,al),ns.subVectors(Xo,qo),is.subVectors($o,Xo),Fs.subVectors(qo,$o);let t=[0,-ns.z,ns.y,0,-is.z,is.y,0,-Fs.z,Fs.y,ns.z,0,-ns.x,is.z,0,-is.x,Fs.z,0,-Fs.x,-ns.y,ns.x,0,-is.y,is.x,0,-Fs.y,Fs.x,0];return!bf(t,qo,Xo,$o,hd)||(t=[1,0,0,0,1,0,0,0,1],!bf(t,qo,Xo,$o,hd))?!1:(fd.crossVectors(ns,is),t=[fd.x,fd.y,fd.z],bf(t,qo,Xo,$o,hd))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ai).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ai).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(hr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),hr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),hr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),hr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),hr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),hr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),hr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),hr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(hr),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},hr=[new H,new H,new H,new H,new H,new H,new H,new H],Ai=new H,ud=new nn,qo=new H,Xo=new H,$o=new H,ns=new H,is=new H,Fs=new H,al=new H,hd=new H,fd=new H,Os=new H;function bf(n,e,t,i,r){for(let s=0,o=n.length-3;s<=o;s+=3){Os.fromArray(n,s);let a=r.x*Math.abs(Os.x)+r.y*Math.abs(Os.y)+r.z*Math.abs(Os.z),l=e.dot(Os),c=t.dot(Os),d=i.dot(Os);if(Math.max(-Math.max(l,c,d),Math.min(l,c,d))>a)return!1}return!0}var Hy=new nn,ll=new H,yf=new H,Xn=class{constructor(e=new H,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Hy.setFromPoints(e).getCenter(i);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ll.subVectors(e,this.center);let t=ll.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(ll,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(yf.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ll.copy(e.center).add(yf)),this.expandByPoint(ll.copy(e.center).sub(yf))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},fr=new H,_f=new H,pd=new H,rs=new H,wf=new H,md=new H,Mf=new H,Ys=class{constructor(e=new H,t=new H(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,fr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=fr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(fr.copy(this.origin).addScaledVector(this.direction,t),fr.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){_f.copy(e).add(t).multiplyScalar(.5),pd.copy(t).sub(e).normalize(),rs.copy(this.origin).sub(_f);let s=e.distanceTo(t)*.5,o=-this.direction.dot(pd),a=rs.dot(this.direction),l=-rs.dot(pd),c=rs.lengthSq(),d=Math.abs(1-o*o),u,h,p,m;if(d>0)if(u=o*l-a,h=o*a-l,m=s*d,u>=0)if(h>=-m)if(h<=m){let x=1/d;u*=x,h*=x,p=u*(u+o*h+2*a)+h*(o*u+h+2*l)+c}else h=s,u=Math.max(0,-(o*h+a)),p=-u*u+h*(h+2*l)+c;else h=-s,u=Math.max(0,-(o*h+a)),p=-u*u+h*(h+2*l)+c;else h<=-m?(u=Math.max(0,-(-o*s+a)),h=u>0?-s:Math.min(Math.max(-s,-l),s),p=-u*u+h*(h+2*l)+c):h<=m?(u=0,h=Math.min(Math.max(-s,-l),s),p=h*(h+2*l)+c):(u=Math.max(0,-(o*s+a)),h=u>0?s:Math.min(Math.max(-s,-l),s),p=-u*u+h*(h+2*l)+c);else h=o>0?-s:s,u=Math.max(0,-(o*h+a)),p=-u*u+h*(h+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(_f).addScaledVector(pd,h),p}intersectSphere(e,t){fr.subVectors(e.center,this.origin);let i=fr.dot(this.direction),r=fr.dot(fr)-i*i,s=e.radius*e.radius;if(r>s)return null;let o=Math.sqrt(s-r),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,o,a,l,c=1/this.direction.x,d=1/this.direction.y,u=1/this.direction.z,h=this.origin;return c>=0?(i=(e.min.x-h.x)*c,r=(e.max.x-h.x)*c):(i=(e.max.x-h.x)*c,r=(e.min.x-h.x)*c),d>=0?(s=(e.min.y-h.y)*d,o=(e.max.y-h.y)*d):(s=(e.max.y-h.y)*d,o=(e.min.y-h.y)*d),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),u>=0?(a=(e.min.z-h.z)*u,l=(e.max.z-h.z)*u):(a=(e.max.z-h.z)*u,l=(e.min.z-h.z)*u),i>l||a>r)||((a>i||i!==i)&&(i=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,fr)!==null}intersectTriangle(e,t,i,r,s){wf.subVectors(t,e),md.subVectors(i,e),Mf.crossVectors(wf,md);let o=this.direction.dot(Mf),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;rs.subVectors(this.origin,e);let l=a*this.direction.dot(md.crossVectors(rs,md));if(l<0)return null;let c=a*this.direction.dot(wf.cross(rs));if(c<0||l+c>o)return null;let d=-a*rs.dot(Mf);return d<0?null:this.at(d/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ot=class n{constructor(e,t,i,r,s,o,a,l,c,d,u,h,p,m,x,g){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,l,c,d,u,h,p,m,x,g)}set(e,t,i,r,s,o,a,l,c,d,u,h,p,m,x,g){let f=this.elements;return f[0]=e,f[4]=t,f[8]=i,f[12]=r,f[1]=s,f[5]=o,f[9]=a,f[13]=l,f[2]=c,f[6]=d,f[10]=u,f[14]=h,f[3]=p,f[7]=m,f[11]=x,f[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,r=1/Yo.setFromMatrixColumn(e,0).length(),s=1/Yo.setFromMatrixColumn(e,1).length(),o=1/Yo.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,r=e.y,s=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(r),c=Math.sin(r),d=Math.cos(s),u=Math.sin(s);if(e.order==="XYZ"){let h=o*d,p=o*u,m=a*d,x=a*u;t[0]=l*d,t[4]=-l*u,t[8]=c,t[1]=p+m*c,t[5]=h-x*c,t[9]=-a*l,t[2]=x-h*c,t[6]=m+p*c,t[10]=o*l}else if(e.order==="YXZ"){let h=l*d,p=l*u,m=c*d,x=c*u;t[0]=h+x*a,t[4]=m*a-p,t[8]=o*c,t[1]=o*u,t[5]=o*d,t[9]=-a,t[2]=p*a-m,t[6]=x+h*a,t[10]=o*l}else if(e.order==="ZXY"){let h=l*d,p=l*u,m=c*d,x=c*u;t[0]=h-x*a,t[4]=-o*u,t[8]=m+p*a,t[1]=p+m*a,t[5]=o*d,t[9]=x-h*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let h=o*d,p=o*u,m=a*d,x=a*u;t[0]=l*d,t[4]=m*c-p,t[8]=h*c+x,t[1]=l*u,t[5]=x*c+h,t[9]=p*c-m,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let h=o*l,p=o*c,m=a*l,x=a*c;t[0]=l*d,t[4]=x-h*u,t[8]=m*u+p,t[1]=u,t[5]=o*d,t[9]=-a*d,t[2]=-c*d,t[6]=p*u+m,t[10]=h-x*u}else if(e.order==="XZY"){let h=o*l,p=o*c,m=a*l,x=a*c;t[0]=l*d,t[4]=-u,t[8]=c*d,t[1]=h*u+x,t[5]=o*d,t[9]=p*u-m,t[2]=m*u-p,t[6]=a*d,t[10]=x*u+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Gy,e,Vy)}lookAt(e,t,i){let r=this.elements;return ei.subVectors(e,t),ei.lengthSq()===0&&(ei.z=1),ei.normalize(),ss.crossVectors(i,ei),ss.lengthSq()===0&&(Math.abs(i.z)===1?ei.x+=1e-4:ei.z+=1e-4,ei.normalize(),ss.crossVectors(i,ei)),ss.normalize(),gd.crossVectors(ei,ss),r[0]=ss.x,r[4]=gd.x,r[8]=ei.x,r[1]=ss.y,r[5]=gd.y,r[9]=ei.y,r[2]=ss.z,r[6]=gd.z,r[10]=ei.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],d=i[1],u=i[5],h=i[9],p=i[13],m=i[2],x=i[6],g=i[10],f=i[14],y=i[3],v=i[7],b=i[11],w=i[15],M=r[0],T=r[4],E=r[8],S=r[12],_=r[1],A=r[5],R=r[9],I=r[13],L=r[2],O=r[6],B=r[10],D=r[14],P=r[3],G=r[7],V=r[11],q=r[15];return s[0]=o*M+a*_+l*L+c*P,s[4]=o*T+a*A+l*O+c*G,s[8]=o*E+a*R+l*B+c*V,s[12]=o*S+a*I+l*D+c*q,s[1]=d*M+u*_+h*L+p*P,s[5]=d*T+u*A+h*O+p*G,s[9]=d*E+u*R+h*B+p*V,s[13]=d*S+u*I+h*D+p*q,s[2]=m*M+x*_+g*L+f*P,s[6]=m*T+x*A+g*O+f*G,s[10]=m*E+x*R+g*B+f*V,s[14]=m*S+x*I+g*D+f*q,s[3]=y*M+v*_+b*L+w*P,s[7]=y*T+v*A+b*O+w*G,s[11]=y*E+v*R+b*B+w*V,s[15]=y*S+v*I+b*D+w*q,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],o=e[1],a=e[5],l=e[9],c=e[13],d=e[2],u=e[6],h=e[10],p=e[14],m=e[3],x=e[7],g=e[11],f=e[15];return m*(+s*l*u-r*c*u-s*a*h+i*c*h+r*a*p-i*l*p)+x*(+t*l*p-t*c*h+s*o*h-r*o*p+r*c*d-s*l*d)+g*(+t*c*u-t*a*p-s*o*u+i*o*p+s*a*d-i*c*d)+f*(-r*a*d-t*l*u+t*a*h+r*o*u-i*o*h+i*l*d)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],d=e[8],u=e[9],h=e[10],p=e[11],m=e[12],x=e[13],g=e[14],f=e[15],y=u*g*c-x*h*c+x*l*p-a*g*p-u*l*f+a*h*f,v=m*h*c-d*g*c-m*l*p+o*g*p+d*l*f-o*h*f,b=d*x*c-m*u*c+m*a*p-o*x*p-d*a*f+o*u*f,w=m*u*l-d*x*l-m*a*h+o*x*h+d*a*g-o*u*g,M=t*y+i*v+r*b+s*w;if(M===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let T=1/M;return e[0]=y*T,e[1]=(x*h*s-u*g*s-x*r*p+i*g*p+u*r*f-i*h*f)*T,e[2]=(a*g*s-x*l*s+x*r*c-i*g*c-a*r*f+i*l*f)*T,e[3]=(u*l*s-a*h*s-u*r*c+i*h*c+a*r*p-i*l*p)*T,e[4]=v*T,e[5]=(d*g*s-m*h*s+m*r*p-t*g*p-d*r*f+t*h*f)*T,e[6]=(m*l*s-o*g*s-m*r*c+t*g*c+o*r*f-t*l*f)*T,e[7]=(o*h*s-d*l*s+d*r*c-t*h*c-o*r*p+t*l*p)*T,e[8]=b*T,e[9]=(m*u*s-d*x*s-m*i*p+t*x*p+d*i*f-t*u*f)*T,e[10]=(o*x*s-m*a*s+m*i*c-t*x*c-o*i*f+t*a*f)*T,e[11]=(d*a*s-o*u*s-d*i*c+t*u*c+o*i*p-t*a*p)*T,e[12]=w*T,e[13]=(d*x*r-m*u*r+m*i*h-t*x*h-d*i*g+t*u*g)*T,e[14]=(m*a*r-o*x*r-m*i*l+t*x*l+o*i*g-t*a*g)*T,e[15]=(o*u*r-d*a*r+d*i*l-t*u*l-o*i*h+t*a*h)*T,this}scale(e){let t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),r=Math.sin(t),s=1-i,o=e.x,a=e.y,l=e.z,c=s*o,d=s*a;return this.set(c*o+i,c*a-r*l,c*l+r*a,0,c*a+r*l,d*a+i,d*l-r*o,0,c*l-r*a,d*l+r*o,s*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,o){return this.set(1,i,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){let r=this.elements,s=t._x,o=t._y,a=t._z,l=t._w,c=s+s,d=o+o,u=a+a,h=s*c,p=s*d,m=s*u,x=o*d,g=o*u,f=a*u,y=l*c,v=l*d,b=l*u,w=i.x,M=i.y,T=i.z;return r[0]=(1-(x+f))*w,r[1]=(p+b)*w,r[2]=(m-v)*w,r[3]=0,r[4]=(p-b)*M,r[5]=(1-(h+f))*M,r[6]=(g+y)*M,r[7]=0,r[8]=(m+v)*T,r[9]=(g-y)*T,r[10]=(1-(h+x))*T,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){let r=this.elements,s=Yo.set(r[0],r[1],r[2]).length(),o=Yo.set(r[4],r[5],r[6]).length(),a=Yo.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],Ei.copy(this);let c=1/s,d=1/o,u=1/a;return Ei.elements[0]*=c,Ei.elements[1]*=c,Ei.elements[2]*=c,Ei.elements[4]*=d,Ei.elements[5]*=d,Ei.elements[6]*=d,Ei.elements[8]*=u,Ei.elements[9]*=u,Ei.elements[10]*=u,t.setFromRotationMatrix(Ei),i.x=s,i.y=o,i.z=a,this}makePerspective(e,t,i,r,s,o,a=$i){let l=this.elements,c=2*s/(t-e),d=2*s/(i-r),u=(t+e)/(t-e),h=(i+r)/(i-r),p,m;if(a===$i)p=-(o+s)/(o-s),m=-2*o*s/(o-s);else if(a===Sl)p=-o/(o-s),m=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=d,l[9]=h,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,r,s,o,a=$i){let l=this.elements,c=1/(t-e),d=1/(i-r),u=1/(o-s),h=(t+e)*c,p=(i+r)*d,m,x;if(a===$i)m=(o+s)*u,x=-2*u;else if(a===Sl)m=s*u,x=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-h,l[1]=0,l[5]=2*d,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=x,l[14]=-m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},Yo=new H,Ei=new ot,Gy=new H(0,0,0),Vy=new H(1,1,1),ss=new H,gd=new H,ei=new H,O0=new ot,z0=new Fn,$n=class n{constructor(e=0,t=0,i=0,r=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let r=e.elements,s=r[0],o=r[4],a=r[8],l=r[1],c=r[5],d=r[9],u=r[2],h=r[6],p=r[10];switch(t){case"XYZ":this._y=Math.asin(lt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-d,p),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-lt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(lt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-lt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(h,p),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(lt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-d,c),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-lt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-d,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return O0.makeRotationFromQuaternion(e),this.setFromRotationMatrix(O0,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return z0.setFromEuler(this),this.setFromQuaternion(z0,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};$n.DEFAULT_ORDER="XYZ";var Al=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Wy=0,H0=new H,Ko=new Fn,pr=new ot,xd=new H,cl=new H,qy=new H,Xy=new Fn,G0=new H(1,0,0),V0=new H(0,1,0),W0=new H(0,0,1),q0={type:"added"},$y={type:"removed"},Zo={type:"childadded",child:null},Sf={type:"childremoved",child:null},Lt=class n extends wr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Wy++}),this.uuid=gi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new H,t=new $n,i=new Fn,r=new H(1,1,1);function s(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new ot},normalMatrix:{value:new at}}),this.matrix=new ot,this.matrixWorld=new ot,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Al,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ko.setFromAxisAngle(e,t),this.quaternion.multiply(Ko),this}rotateOnWorldAxis(e,t){return Ko.setFromAxisAngle(e,t),this.quaternion.premultiply(Ko),this}rotateX(e){return this.rotateOnAxis(G0,e)}rotateY(e){return this.rotateOnAxis(V0,e)}rotateZ(e){return this.rotateOnAxis(W0,e)}translateOnAxis(e,t){return H0.copy(e).applyQuaternion(this.quaternion),this.position.add(H0.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(G0,e)}translateY(e){return this.translateOnAxis(V0,e)}translateZ(e){return this.translateOnAxis(W0,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(pr.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?xd.copy(e):xd.set(e,t,i);let r=this.parent;this.updateWorldMatrix(!0,!1),cl.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?pr.lookAt(cl,xd,this.up):pr.lookAt(xd,cl,this.up),this.quaternion.setFromRotationMatrix(pr),r&&(pr.extractRotation(r.matrixWorld),Ko.setFromRotationMatrix(pr),this.quaternion.premultiply(Ko.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(q0),Zo.child=e,this.dispatchEvent(Zo),Zo.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent($y),Sf.child=e,this.dispatchEvent(Sf),Sf.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),pr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),pr.multiply(e.parent.matrixWorld)),e.applyMatrix4(pr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(q0),Zo.child=e,this.dispatchEvent(Zo),Zo.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(cl,e,qy),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(cl,Xy,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()}));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,d=l.length;c<d;c++){let u=l[c];s(e.shapes,u)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(e.materials,this.material[l]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];r.animations.push(s(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),d=o(e.images),u=o(e.shapes),h=o(e.skeletons),p=o(e.animations),m=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),d.length>0&&(i.images=d),u.length>0&&(i.shapes=u),h.length>0&&(i.skeletons=h),p.length>0&&(i.animations=p),m.length>0&&(i.nodes=m)}return i.object=r,i;function o(a){let l=[];for(let c in a){let d=a[c];delete d.metadata,l.push(d)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let r=e.children[i];this.add(r.clone())}return this}};Lt.DEFAULT_UP=new H(0,1,0);Lt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Lt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ri=new H,mr=new H,Tf=new H,gr=new H,jo=new H,Jo=new H,X0=new H,Af=new H,Ef=new H,Rf=new H,Cf=new _t,kf=new _t,If=new _t,vr=class n{constructor(e=new H,t=new H,i=new H){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),Ri.subVectors(e,t),r.cross(Ri);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){Ri.subVectors(r,t),mr.subVectors(i,t),Tf.subVectors(e,t);let o=Ri.dot(Ri),a=Ri.dot(mr),l=Ri.dot(Tf),c=mr.dot(mr),d=mr.dot(Tf),u=o*c-a*a;if(u===0)return s.set(0,0,0),null;let h=1/u,p=(c*l-a*d)*h,m=(o*d-a*l)*h;return s.set(1-p-m,m,p)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,gr)===null?!1:gr.x>=0&&gr.y>=0&&gr.x+gr.y<=1}static getInterpolation(e,t,i,r,s,o,a,l){return this.getBarycoord(e,t,i,r,gr)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,gr.x),l.addScaledVector(o,gr.y),l.addScaledVector(a,gr.z),l)}static getInterpolatedAttribute(e,t,i,r,s,o){return Cf.setScalar(0),kf.setScalar(0),If.setScalar(0),Cf.fromBufferAttribute(e,t),kf.fromBufferAttribute(e,i),If.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(Cf,s.x),o.addScaledVector(kf,s.y),o.addScaledVector(If,s.z),o}static isFrontFacing(e,t,i,r){return Ri.subVectors(i,t),mr.subVectors(e,t),Ri.cross(mr).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ri.subVectors(this.c,this.b),mr.subVectors(this.a,this.b),Ri.cross(mr).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return n.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,r=this.b,s=this.c,o,a;jo.subVectors(r,i),Jo.subVectors(s,i),Af.subVectors(e,i);let l=jo.dot(Af),c=Jo.dot(Af);if(l<=0&&c<=0)return t.copy(i);Ef.subVectors(e,r);let d=jo.dot(Ef),u=Jo.dot(Ef);if(d>=0&&u<=d)return t.copy(r);let h=l*u-d*c;if(h<=0&&l>=0&&d<=0)return o=l/(l-d),t.copy(i).addScaledVector(jo,o);Rf.subVectors(e,s);let p=jo.dot(Rf),m=Jo.dot(Rf);if(m>=0&&p<=m)return t.copy(s);let x=p*c-l*m;if(x<=0&&c>=0&&m<=0)return a=c/(c-m),t.copy(i).addScaledVector(Jo,a);let g=d*m-p*u;if(g<=0&&u-d>=0&&p-m>=0)return X0.subVectors(s,r),a=(u-d)/(u-d+(p-m)),t.copy(r).addScaledVector(X0,a);let f=1/(g+x+h);return o=x*f,a=h*f,t.copy(i).addScaledVector(jo,o).addScaledVector(Jo,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},p1={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},os={h:0,s:0,l:0},vd={h:0,s:0,l:0};function Pf(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var qe=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=pt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,gt.toWorkingColorSpace(this,t),this}setRGB(e,t,i,r=gt.workingColorSpace){return this.r=e,this.g=t,this.b=i,gt.toWorkingColorSpace(this,r),this}setHSL(e,t,i,r=gt.workingColorSpace){if(e=wp(e,1),t=lt(t,0,1),i=lt(i,0,1),t===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+t):i+t-i*t,o=2*i-s;this.r=Pf(o,s,e+1/3),this.g=Pf(o,s,e),this.b=Pf(o,s,e-1/3)}return gt.toWorkingColorSpace(this,r),this}setStyle(e,t=pt){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=pt){let i=p1[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=_r(e.r),this.g=_r(e.g),this.b=_r(e.b),this}copyLinearToSRGB(e){return this.r=aa(e.r),this.g=aa(e.g),this.b=aa(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=pt){return gt.fromWorkingColorSpace(An.copy(this),e),Math.round(lt(An.r*255,0,255))*65536+Math.round(lt(An.g*255,0,255))*256+Math.round(lt(An.b*255,0,255))}getHexString(e=pt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=gt.workingColorSpace){gt.fromWorkingColorSpace(An.copy(this),t);let i=An.r,r=An.g,s=An.b,o=Math.max(i,r,s),a=Math.min(i,r,s),l,c,d=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=d<=.5?u/(o+a):u/(2-o-a),o){case i:l=(r-s)/u+(r<s?6:0);break;case r:l=(s-i)/u+2;break;case s:l=(i-r)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=d,e}getRGB(e,t=gt.workingColorSpace){return gt.fromWorkingColorSpace(An.copy(this),t),e.r=An.r,e.g=An.g,e.b=An.b,e}getStyle(e=pt){gt.fromWorkingColorSpace(An.copy(this),e);let t=An.r,i=An.g,r=An.b;return e!==pt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(os),this.setHSL(os.h+e,os.s+t,os.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(os),e.getHSL(vd);let i=yl(os.h,vd.h,t),r=yl(os.s,vd.s,t),s=yl(os.l,vd.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},An=new qe;qe.NAMES=p1;var Yy=0,En=class extends wr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Yy++}),this.uuid=gi(),this.name="",this.type="Material",this.blending=Vs,this.side=ki,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Gd,this.blendDst=Vd,this.blendEquation=ls,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new qe(0,0,0),this.blendAlpha=0,this.depthFunc=Ws,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Kf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Gs,this.stencilZFail=Gs,this.stencilZPass=Gs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Vs&&(i.blending=this.blending),this.side!==ki&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Gd&&(i.blendSrc=this.blendSrc),this.blendDst!==Vd&&(i.blendDst=this.blendDst),this.blendEquation!==ls&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Ws&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Kf&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Gs&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Gs&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Gs&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){let o=[];for(let a in s){let l=s[a];delete l.metadata,o.push(l)}return o}if(t){let s=r(e.textures),o=r(e.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},xt=class extends En{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new qe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $n,this.combine=bu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},br=Ky();function Ky(){let n=new ArrayBuffer(4),e=new Float32Array(n),t=new Uint32Array(n),i=new Uint32Array(512),r=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(i[l]=0,i[l|256]=32768,r[l]=24,r[l|256]=24):c<-14?(i[l]=1024>>-c-14,i[l|256]=1024>>-c-14|32768,r[l]=-c-1,r[l|256]=-c-1):c<=15?(i[l]=c+15<<10,i[l|256]=c+15<<10|32768,r[l]=13,r[l|256]=13):c<128?(i[l]=31744,i[l|256]=64512,r[l]=24,r[l|256]=24):(i[l]=31744,i[l|256]=64512,r[l]=13,r[l|256]=13)}let s=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,d=0;for(;(c&8388608)===0;)c<<=1,d-=8388608;c&=-8388609,d+=947912704,s[l]=c|d}for(let l=1024;l<2048;++l)s[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)o[l]=l<<23;o[31]=1199570944,o[32]=2147483648;for(let l=33;l<63;++l)o[l]=2147483648+(l-32<<23);o[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(a[l]=1024);return{floatView:e,uint32View:t,baseTable:i,shiftTable:r,mantissaTable:s,exponentTable:o,offsetTable:a}}function Zy(n){Math.abs(n)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),n=lt(n,-65504,65504),br.floatView[0]=n;let e=br.uint32View[0],t=e>>23&511;return br.baseTable[t]+((e&8388607)>>br.shiftTable[t])}function jy(n){let e=n>>10;return br.uint32View[0]=br.mantissaTable[br.offsetTable[e]+(n&1023)]+br.exponentTable[e],br.floatView[0]}var El=class{static toHalfFloat(e){return Zy(e)}static fromHalfFloat(e){return jy(e)}},jt=new H,bd=new Me,Jy=0,zt=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Jy++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Wd,this.updateRanges=[],this.gpuType=xi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)bd.fromBufferAttribute(this,t),bd.applyMatrix3(e),this.setXY(t,bd.x,bd.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)jt.fromBufferAttribute(this,t),jt.applyMatrix3(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)jt.fromBufferAttribute(this,t),jt.applyMatrix4(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)jt.fromBufferAttribute(this,t),jt.applyNormalMatrix(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)jt.fromBufferAttribute(this,t),jt.transformDirection(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Ci(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Et(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Ci(t,this.array)),t}setX(e,t){return this.normalized&&(t=Et(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Ci(t,this.array)),t}setY(e,t){return this.normalized&&(t=Et(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Ci(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Et(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Ci(t,this.array)),t}setW(e,t){return this.normalized&&(t=Et(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=Et(t,this.array),i=Et(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=Et(t,this.array),i=Et(i,this.array),r=Et(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=Et(t,this.array),i=Et(i,this.array),r=Et(r,this.array),s=Et(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Wd&&(e.usage=this.usage),e}};var Rl=class extends zt{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Cl=class extends zt{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var We=class extends zt{constructor(e,t,i){super(new Float32Array(e),t,i)}},Qy=0,mi=new ot,Lf=new Lt,Qo=new H,ti=new nn,dl=new nn,dn=new H,ct=class n extends wr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Qy++}),this.uuid=gi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Mp(e)?Cl:Rl)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new at().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return mi.makeRotationFromQuaternion(e),this.applyMatrix4(mi),this}rotateX(e){return mi.makeRotationX(e),this.applyMatrix4(mi),this}rotateY(e){return mi.makeRotationY(e),this.applyMatrix4(mi),this}rotateZ(e){return mi.makeRotationZ(e),this.applyMatrix4(mi),this}translate(e,t,i){return mi.makeTranslation(e,t,i),this.applyMatrix4(mi),this}scale(e,t,i){return mi.makeScale(e,t,i),this.applyMatrix4(mi),this}lookAt(e){return Lf.lookAt(e),Lf.updateMatrix(),this.applyMatrix4(Lf.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Qo).negate(),this.translate(Qo.x,Qo.y,Qo.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let r=0,s=e.length;r<s;r++){let o=e[r];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new We(i,3))}else{let i=Math.min(e.length,t.count);for(let r=0;r<i;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new nn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){let s=t[i];ti.setFromBufferAttribute(s),this.morphTargetsRelative?(dn.addVectors(this.boundingBox.min,ti.min),this.boundingBox.expandByPoint(dn),dn.addVectors(this.boundingBox.max,ti.max),this.boundingBox.expandByPoint(dn)):(this.boundingBox.expandByPoint(ti.min),this.boundingBox.expandByPoint(ti.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Xn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new H,1/0);return}if(e){let i=this.boundingSphere.center;if(ti.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){let a=t[s];dl.setFromBufferAttribute(a),this.morphTargetsRelative?(dn.addVectors(ti.min,dl.min),ti.expandByPoint(dn),dn.addVectors(ti.max,dl.max),ti.expandByPoint(dn)):(ti.expandByPoint(dl.min),ti.expandByPoint(dl.max))}ti.getCenter(i);let r=0;for(let s=0,o=e.count;s<o;s++)dn.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(dn));if(t)for(let s=0,o=t.length;s<o;s++){let a=t[s],l=this.morphTargetsRelative;for(let c=0,d=a.count;c<d;c++)dn.fromBufferAttribute(a,c),l&&(Qo.fromBufferAttribute(e,c),dn.add(Qo)),r=Math.max(r,i.distanceToSquared(dn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new zt(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let E=0;E<i.count;E++)a[E]=new H,l[E]=new H;let c=new H,d=new H,u=new H,h=new Me,p=new Me,m=new Me,x=new H,g=new H;function f(E,S,_){c.fromBufferAttribute(i,E),d.fromBufferAttribute(i,S),u.fromBufferAttribute(i,_),h.fromBufferAttribute(s,E),p.fromBufferAttribute(s,S),m.fromBufferAttribute(s,_),d.sub(c),u.sub(c),p.sub(h),m.sub(h);let A=1/(p.x*m.y-m.x*p.y);isFinite(A)&&(x.copy(d).multiplyScalar(m.y).addScaledVector(u,-p.y).multiplyScalar(A),g.copy(u).multiplyScalar(p.x).addScaledVector(d,-m.x).multiplyScalar(A),a[E].add(x),a[S].add(x),a[_].add(x),l[E].add(g),l[S].add(g),l[_].add(g))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let E=0,S=y.length;E<S;++E){let _=y[E],A=_.start,R=_.count;for(let I=A,L=A+R;I<L;I+=3)f(e.getX(I+0),e.getX(I+1),e.getX(I+2))}let v=new H,b=new H,w=new H,M=new H;function T(E){w.fromBufferAttribute(r,E),M.copy(w);let S=a[E];v.copy(S),v.sub(w.multiplyScalar(w.dot(S))).normalize(),b.crossVectors(M,S);let A=b.dot(l[E])<0?-1:1;o.setXYZW(E,v.x,v.y,v.z,A)}for(let E=0,S=y.length;E<S;++E){let _=y[E],A=_.start,R=_.count;for(let I=A,L=A+R;I<L;I+=3)T(e.getX(I+0)),T(e.getX(I+1)),T(e.getX(I+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new zt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let h=0,p=i.count;h<p;h++)i.setXYZ(h,0,0,0);let r=new H,s=new H,o=new H,a=new H,l=new H,c=new H,d=new H,u=new H;if(e)for(let h=0,p=e.count;h<p;h+=3){let m=e.getX(h+0),x=e.getX(h+1),g=e.getX(h+2);r.fromBufferAttribute(t,m),s.fromBufferAttribute(t,x),o.fromBufferAttribute(t,g),d.subVectors(o,s),u.subVectors(r,s),d.cross(u),a.fromBufferAttribute(i,m),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,g),a.add(d),l.add(d),c.add(d),i.setXYZ(m,a.x,a.y,a.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let h=0,p=t.count;h<p;h+=3)r.fromBufferAttribute(t,h+0),s.fromBufferAttribute(t,h+1),o.fromBufferAttribute(t,h+2),d.subVectors(o,s),u.subVectors(r,s),d.cross(u),i.setXYZ(h+0,d.x,d.y,d.z),i.setXYZ(h+1,d.x,d.y,d.z),i.setXYZ(h+2,d.x,d.y,d.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)dn.fromBufferAttribute(e,t),dn.normalize(),e.setXYZ(t,dn.x,dn.y,dn.z)}toNonIndexed(){function e(a,l){let c=a.array,d=a.itemSize,u=a.normalized,h=new c.constructor(l.length*d),p=0,m=0;for(let x=0,g=l.length;x<g;x++){a.isInterleavedBufferAttribute?p=l[x]*a.data.stride+a.offset:p=l[x]*d;for(let f=0;f<d;f++)h[m++]=c[p++]}return new zt(h,d,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,r=this.attributes;for(let a in r){let l=r[a],c=e(l,i);t.setAttribute(a,c)}let s=this.morphAttributes;for(let a in s){let l=[],c=s[a];for(let d=0,u=c.length;d<u;d++){let h=c[d],p=e(h,i);l.push(p)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let r={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],d=[];for(let u=0,h=c.length;u<h;u++){let p=c[u];d.push(p.toJSON(e.data))}d.length>0&&(r[l]=d,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let r=e.attributes;for(let c in r){let d=r[c];this.setAttribute(c,d.clone(t))}let s=e.morphAttributes;for(let c in s){let d=[],u=s[c];for(let h=0,p=u.length;h<p;h++)d.push(u[h].clone(t));this.morphAttributes[c]=d}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,d=o.length;c<d;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},$0=new ot,zs=new Ys,yd=new Xn,Y0=new H,_d=new H,wd=new H,Md=new H,Df=new H,Sd=new H,K0=new H,Td=new H,rt=class extends Lt{constructor(e=new ct,t=new xt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){let i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(r,e);let a=this.morphTargetInfluences;if(s&&a){Sd.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let d=a[l],u=s[l];d!==0&&(Df.fromBufferAttribute(u,e),o?Sd.addScaledVector(Df,d):Sd.addScaledVector(Df.sub(t),d))}t.add(Sd)}return t}raycast(e,t){let i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),yd.copy(i.boundingSphere),yd.applyMatrix4(s),zs.copy(e.ray).recast(e.near),!(yd.containsPoint(zs.origin)===!1&&(zs.intersectSphere(yd,Y0)===null||zs.origin.distanceToSquared(Y0)>(e.far-e.near)**2))&&($0.copy(s).invert(),zs.copy(e.ray).applyMatrix4($0),!(i.boundingBox!==null&&zs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,zs)))}_computeIntersections(e,t,i){let r,s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,d=s.attributes.uv1,u=s.attributes.normal,h=s.groups,p=s.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,x=h.length;m<x;m++){let g=h[m],f=o[g.materialIndex],y=Math.max(g.start,p.start),v=Math.min(a.count,Math.min(g.start+g.count,p.start+p.count));for(let b=y,w=v;b<w;b+=3){let M=a.getX(b),T=a.getX(b+1),E=a.getX(b+2);r=Ad(this,f,e,i,c,d,u,M,T,E),r&&(r.faceIndex=Math.floor(b/3),r.face.materialIndex=g.materialIndex,t.push(r))}}else{let m=Math.max(0,p.start),x=Math.min(a.count,p.start+p.count);for(let g=m,f=x;g<f;g+=3){let y=a.getX(g),v=a.getX(g+1),b=a.getX(g+2);r=Ad(this,o,e,i,c,d,u,y,v,b),r&&(r.faceIndex=Math.floor(g/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,x=h.length;m<x;m++){let g=h[m],f=o[g.materialIndex],y=Math.max(g.start,p.start),v=Math.min(l.count,Math.min(g.start+g.count,p.start+p.count));for(let b=y,w=v;b<w;b+=3){let M=b,T=b+1,E=b+2;r=Ad(this,f,e,i,c,d,u,M,T,E),r&&(r.faceIndex=Math.floor(b/3),r.face.materialIndex=g.materialIndex,t.push(r))}}else{let m=Math.max(0,p.start),x=Math.min(l.count,p.start+p.count);for(let g=m,f=x;g<f;g+=3){let y=g,v=g+1,b=g+2;r=Ad(this,o,e,i,c,d,u,y,v,b),r&&(r.faceIndex=Math.floor(g/3),t.push(r))}}}};function e2(n,e,t,i,r,s,o,a){let l;if(e.side===Mn?l=i.intersectTriangle(o,s,r,!0,a):l=i.intersectTriangle(r,s,o,e.side===ki,a),l===null)return null;Td.copy(a),Td.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(Td);return c<t.near||c>t.far?null:{distance:c,point:Td.clone(),object:n}}function Ad(n,e,t,i,r,s,o,a,l,c){n.getVertexPosition(a,_d),n.getVertexPosition(l,wd),n.getVertexPosition(c,Md);let d=e2(n,e,t,i,_d,wd,Md,K0);if(d){let u=new H;vr.getBarycoord(K0,_d,wd,Md,u),r&&(d.uv=vr.getInterpolatedAttribute(r,a,l,c,u,new Me)),s&&(d.uv1=vr.getInterpolatedAttribute(s,a,l,c,u,new Me)),o&&(d.normal=vr.getInterpolatedAttribute(o,a,l,c,u,new H),d.normal.dot(i.direction)>0&&d.normal.multiplyScalar(-1));let h={a,b:l,c,normal:new H,materialIndex:0};vr.getNormal(_d,wd,Md,h.normal),d.face=h,d.barycoord=u}return d}var _n=class n extends ct{constructor(e=1,t=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};let a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let l=[],c=[],d=[],u=[],h=0,p=0;m("z","y","x",-1,-1,i,t,e,o,s,0),m("z","y","x",1,-1,i,t,-e,o,s,1),m("x","z","y",1,1,e,i,t,r,o,2),m("x","z","y",1,-1,e,i,-t,r,o,3),m("x","y","z",1,-1,e,t,i,r,s,4),m("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new We(c,3)),this.setAttribute("normal",new We(d,3)),this.setAttribute("uv",new We(u,2));function m(x,g,f,y,v,b,w,M,T,E,S){let _=b/T,A=w/E,R=b/2,I=w/2,L=M/2,O=T+1,B=E+1,D=0,P=0,G=new H;for(let V=0;V<B;V++){let q=V*A-I;for(let te=0;te<O;te++){let ne=te*_-R;G[x]=ne*y,G[g]=q*v,G[f]=L,c.push(G.x,G.y,G.z),G[x]=0,G[g]=0,G[f]=M>0?1:-1,d.push(G.x,G.y,G.z),u.push(te/T),u.push(1-V/E),D+=1}}for(let V=0;V<E;V++)for(let q=0;q<T;q++){let te=h+q+O*V,ne=h+q+O*(V+1),W=h+(q+1)+O*(V+1),z=h+(q+1)+O*V;l.push(te,ne,z),l.push(ne,W,z),P+=6}a.addGroup(p,P,S),p+=P,h+=D}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function lo(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let r=n[t][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone():Array.isArray(r)?e[t][i]=r.slice():e[t][i]=r}}return e}function Cn(n){let e={};for(let t=0;t<n.length;t++){let i=lo(n[t]);for(let r in i)e[r]=i[r]}return e}function t2(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Sp(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:gt.workingColorSpace}var m1={clone:lo,merge:Cn},n2=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,i2=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,rn=class extends En{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=n2,this.fragmentShader=i2,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=lo(e.uniforms),this.uniformsGroups=t2(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},kl=class extends Lt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ot,this.projectionMatrix=new ot,this.projectionMatrixInverse=new ot,this.coordinateSystem=$i}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},as=new H,Z0=new Me,j0=new Me,Jt=class extends kl{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=$s*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(bl*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return $s*2*Math.atan(Math.tan(bl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){as.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(as.x,as.y).multiplyScalar(-e/as.z),as.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(as.x,as.y).multiplyScalar(-e/as.z)}getViewSize(e,t){return this.getViewBounds(e,Z0,j0),t.subVectors(j0,Z0)}setViewOffset(e,t,i,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(bl*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*r/l,t-=o.offsetY*i/c,r*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},ea=-90,ta=1,Yd=class extends Lt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Jt(ea,ta,e,t);r.layers=this.layers,this.add(r);let s=new Jt(ea,ta,e,t);s.layers=this.layers,this.add(s);let o=new Jt(ea,ta,e,t);o.layers=this.layers,this.add(o);let a=new Jt(ea,ta,e,t);a.layers=this.layers,this.add(a);let l=new Jt(ea,ta,e,t);l.layers=this.layers,this.add(l);let c=new Jt(ea,ta,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,r,s,o,a,l]=t;for(let c of t)this.remove(c);if(e===$i)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Sl)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,l,c,d]=this.children,u=e.getRenderTarget(),h=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(t,s),e.setRenderTarget(i,1,r),e.render(t,o),e.setRenderTarget(i,2,r),e.render(t,a),e.setRenderTarget(i,3,r),e.render(t,l),e.setRenderTarget(i,4,r),e.render(t,c),i.texture.generateMipmaps=x,e.setRenderTarget(i,5,r),e.render(t,d),e.setRenderTarget(u,h,p),e.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},Il=class extends $t{constructor(e=[],t=so,i,r,s,o,a,l,c,d){super(e,t,i,r,s,o,a,l,c,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Kd=class extends qn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new Il(r,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Un}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new _n(5,5,5),s=new rn({name:"CubemapFromEquirect",uniforms:lo(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Mn,blending:Rr});s.uniforms.tEquirect.value=t;let o=new rt(r,s),a=t.minFilter;return t.minFilter===Li&&(t.minFilter=Un),new Yd(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){let s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,r);e.setRenderTarget(s)}},Mt=class extends Lt{constructor(){super(),this.isGroup=!0,this.type="Group"}},r2={type:"move"},fa=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Mt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Mt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Mt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let x of e.hand.values()){let g=t.getJointPose(x,i),f=this._getHandJoint(c,x);g!==null&&(f.matrix.fromArray(g.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=g.radius),f.visible=g!==null}let d=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],h=d.position.distanceTo(u.position),p=.02,m=.005;c.inputState.pinching&&h>p+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&h<=p-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(r2)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Mt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Pl=class n{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new qe(e),this.density=t}clone(){return new n(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Ks=class extends Lt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new $n,this.environmentIntensity=1,this.environmentRotation=new $n,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Zs=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Wd,this.updateRanges=[],this.version=0,this.uuid=gi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=t.array[i+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=gi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=gi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Bn=new H,cs=class n{constructor(e,t,i,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)Bn.fromBufferAttribute(this,t),Bn.applyMatrix4(e),this.setXYZ(t,Bn.x,Bn.y,Bn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Bn.fromBufferAttribute(this,t),Bn.applyNormalMatrix(e),this.setXYZ(t,Bn.x,Bn.y,Bn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Bn.fromBufferAttribute(this,t),Bn.transformDirection(e),this.setXYZ(t,Bn.x,Bn.y,Bn.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=Ci(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Et(i,this.array)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=Et(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Et(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Et(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Et(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Ci(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Ci(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Ci(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Ci(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=Et(t,this.array),i=Et(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Et(t,this.array),i=Et(i,this.array),r=Et(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=Et(t,this.array),i=Et(i,this.array),r=Et(r,this.array),s=Et(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return new zt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},ds=class extends En{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new qe(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},na,ul=new H,ia=new H,ra=new H,sa=new Me,hl=new Me,g1=new ot,Ed=new H,fl=new H,Rd=new H,J0=new Me,Nf=new Me,Q0=new Me,js=class extends Lt{constructor(e=new ds){if(super(),this.isSprite=!0,this.type="Sprite",na===void 0){na=new ct;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Zs(t,5);na.setIndex([0,1,2,0,2,3]),na.setAttribute("position",new cs(i,3,0,!1)),na.setAttribute("uv",new cs(i,2,3,!1))}this.geometry=na,this.material=e,this.center=new Me(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ia.setFromMatrixScale(this.matrixWorld),g1.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),ra.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ia.multiplyScalar(-ra.z);let i=this.material.rotation,r,s;i!==0&&(s=Math.cos(i),r=Math.sin(i));let o=this.center;Cd(Ed.set(-.5,-.5,0),ra,o,ia,r,s),Cd(fl.set(.5,-.5,0),ra,o,ia,r,s),Cd(Rd.set(.5,.5,0),ra,o,ia,r,s),J0.set(0,0),Nf.set(1,0),Q0.set(1,1);let a=e.ray.intersectTriangle(Ed,fl,Rd,!1,ul);if(a===null&&(Cd(fl.set(-.5,.5,0),ra,o,ia,r,s),Nf.set(0,1),a=e.ray.intersectTriangle(Ed,Rd,fl,!1,ul),a===null))return;let l=e.ray.origin.distanceTo(ul);l<e.near||l>e.far||t.push({distance:l,point:ul.clone(),uv:vr.getInterpolation(ul,Ed,fl,Rd,J0,Nf,Q0,new Me),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function Cd(n,e,t,i,r,s){sa.subVectors(n,t).addScalar(.5).multiply(i),r!==void 0?(hl.x=s*sa.x-r*sa.y,hl.y=r*sa.x+s*sa.y):hl.copy(sa),n.copy(e),n.x+=hl.x,n.y+=hl.y,n.applyMatrix4(g1)}var eg=new H,tg=new _t,ng=new _t,s2=new H,ig=new ot,kd=new H,Bf=new Xn,rg=new ot,Uf=new Ys,Ll=class extends rt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=qf,this.bindMatrix=new ot,this.bindMatrixInverse=new ot,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new nn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,kd),this.boundingBox.expandByPoint(kd)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Xn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,kd),this.boundingSphere.expandByPoint(kd)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let i=this.material,r=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Bf.copy(this.boundingSphere),Bf.applyMatrix4(r),e.ray.intersectsSphere(Bf)!==!1&&(rg.copy(r).invert(),Uf.copy(e.ray).applyMatrix4(rg),!(this.boundingBox!==null&&Uf.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Uf)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new _t,t=this.geometry.attributes.skinWeight;for(let i=0,r=t.count;i<r;i++){e.fromBufferAttribute(t,i);let s=1/e.manhattanLength();s!==1/0?e.multiplyScalar(s):e.set(1,0,0,0),t.setXYZW(i,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===qf?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Jg?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let i=this.skeleton,r=this.geometry;tg.fromBufferAttribute(r.attributes.skinIndex,e),ng.fromBufferAttribute(r.attributes.skinWeight,e),eg.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let s=0;s<4;s++){let o=ng.getComponent(s);if(o!==0){let a=tg.getComponent(s);ig.multiplyMatrices(i.bones[a].matrixWorld,i.boneInverses[a]),t.addScaledVector(s2.copy(eg).applyMatrix4(ig),o)}}return t.applyMatrix4(this.bindMatrixInverse)}},pa=class extends Lt{constructor(){super(),this.isBone=!0,this.type="Bone"}},Js=class extends $t{constructor(e=null,t=1,i=1,r,s,o,a,l,c=bn,d=bn,u,h){super(null,o,a,l,c,d,r,s,u,h),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},sg=new ot,o2=new ot,Dl=class n{constructor(e=[],t=[]){this.uuid=gi(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,r=this.bones.length;i<r;i++)this.boneInverses.push(new ot)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let i=new ot;this.bones[e]&&i.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&i.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let e=this.bones,t=this.boneInverses,i=this.boneMatrices,r=this.boneTexture;for(let s=0,o=e.length;s<o;s++){let a=e[s]?e[s].matrixWorld:o2;sg.multiplyMatrices(a,t[s]),sg.toArray(i,s*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new n(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let i=new Js(t,e,e,On,xi);return i.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=i,this}getBoneByName(e){for(let t=0,i=this.bones.length;t<i;t++){let r=this.bones[t];if(r.name===e)return r}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let i=0,r=e.bones.length;i<r;i++){let s=e.bones[i],o=t[s];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",s),o=new pa),this.bones.push(o),this.boneInverses.push(new ot().fromArray(e.boneInverses[i]))}return this.init(),this}toJSON(){let e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,i=this.boneInverses;for(let r=0,s=t.length;r<s;r++){let o=t[r];e.bones.push(o.uuid);let a=i[r];e.boneInverses.push(a.toArray())}return e}},us=class extends zt{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},oa=new ot,og=new ot,Id=[],ag=new nn,a2=new ot,pl=new rt,ml=new Xn,Nl=class extends rt{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new us(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,a2)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new nn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,oa),ag.copy(e.boundingBox).applyMatrix4(oa),this.boundingBox.union(ag)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Xn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,oa),ml.copy(e.boundingSphere).applyMatrix4(oa),this.boundingSphere.union(ml)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=i.length+1,o=e*s+1;for(let a=0;a<i.length;a++)i[a]=r[o+a]}raycast(e,t){let i=this.matrixWorld,r=this.count;if(pl.geometry=this.geometry,pl.material=this.material,pl.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ml.copy(this.boundingSphere),ml.applyMatrix4(i),e.ray.intersectsSphere(ml)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,oa),og.multiplyMatrices(i,oa),pl.matrixWorld=og,pl.raycast(e,Id);for(let o=0,a=Id.length;o<a;o++){let l=Id[o];l.instanceId=s,l.object=this,t.push(l)}Id.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new us(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let i=t.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new Js(new Float32Array(r*this.count),r,this.count,Tu,xi));let s=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=r*e;s[l]=a,s.set(i,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Ff=new H,l2=new H,c2=new at,qi=class{constructor(e=new H(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let r=Ff.subVectors(i,t).cross(l2.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(Ff),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(i,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||c2.getNormalMatrix(e),r=this.coplanarPoint(Ff).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Hs=new Xn,Pd=new H,ma=class{constructor(e=new qi,t=new qi,i=new qi,r=new qi,s=new qi,o=new qi){this.planes=[e,t,i,r,s,o]}set(e,t,i,r,s,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=$i){let i=this.planes,r=e.elements,s=r[0],o=r[1],a=r[2],l=r[3],c=r[4],d=r[5],u=r[6],h=r[7],p=r[8],m=r[9],x=r[10],g=r[11],f=r[12],y=r[13],v=r[14],b=r[15];if(i[0].setComponents(l-s,h-c,g-p,b-f).normalize(),i[1].setComponents(l+s,h+c,g+p,b+f).normalize(),i[2].setComponents(l+o,h+d,g+m,b+y).normalize(),i[3].setComponents(l-o,h-d,g-m,b-y).normalize(),i[4].setComponents(l-a,h-u,g-x,b-v).normalize(),t===$i)i[5].setComponents(l+a,h+u,g+x,b+v).normalize();else if(t===Sl)i[5].setComponents(a,u,x,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Hs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Hs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Hs)}intersectsSprite(e){return Hs.center.set(0,0,0),Hs.radius=.7071067811865476,Hs.applyMatrix4(e.matrixWorld),this.intersectsSphere(Hs)}intersectsSphere(e){let t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let r=t[i];if(Pd.x=r.normal.x>0?e.max.x:e.min.x,Pd.y=r.normal.y>0?e.max.y:e.min.y,Pd.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Pd)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var ga=class extends En{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new qe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Zd=new H,jd=new H,lg=new ot,gl=new Ys,Ld=new Xn,Of=new H,cg=new H,Qs=class extends Lt{constructor(e=new ct,t=new ga){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let r=1,s=t.count;r<s;r++)Zd.fromBufferAttribute(t,r-1),jd.fromBufferAttribute(t,r),i[r]=i[r-1],i[r]+=Zd.distanceTo(jd);e.setAttribute("lineDistance",new We(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let i=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Ld.copy(i.boundingSphere),Ld.applyMatrix4(r),Ld.radius+=s,e.ray.intersectsSphere(Ld)===!1)return;lg.copy(r).invert(),gl.copy(e.ray).applyMatrix4(lg);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,d=i.index,h=i.attributes.position;if(d!==null){let p=Math.max(0,o.start),m=Math.min(d.count,o.start+o.count);for(let x=p,g=m-1;x<g;x+=c){let f=d.getX(x),y=d.getX(x+1),v=Dd(this,e,gl,l,f,y,x);v&&t.push(v)}if(this.isLineLoop){let x=d.getX(m-1),g=d.getX(p),f=Dd(this,e,gl,l,x,g,m-1);f&&t.push(f)}}else{let p=Math.max(0,o.start),m=Math.min(h.count,o.start+o.count);for(let x=p,g=m-1;x<g;x+=c){let f=Dd(this,e,gl,l,x,x+1,x);f&&t.push(f)}if(this.isLineLoop){let x=Dd(this,e,gl,l,m-1,p,m-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function Dd(n,e,t,i,r,s,o){let a=n.geometry.attributes.position;if(Zd.fromBufferAttribute(a,r),jd.fromBufferAttribute(a,s),t.distanceSqToSegment(Zd,jd,Of,cg)>i)return;Of.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(Of);if(!(c<e.near||c>e.far))return{distance:c,point:cg.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}var dg=new H,ug=new H,Bl=class extends Qs{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let r=0,s=t.count;r<s;r+=2)dg.fromBufferAttribute(t,r),ug.fromBufferAttribute(t,r+1),i[r]=r===0?0:i[r-1],i[r+1]=i[r]+dg.distanceTo(ug);e.setAttribute("lineDistance",new We(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Ul=class extends Qs{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Ii=class extends En{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new qe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},hg=new ot,Zf=new Ys,Nd=new Xn,Bd=new H,Yi=class extends Lt{constructor(e=new ct,t=new Ii){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let i=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Nd.copy(i.boundingSphere),Nd.applyMatrix4(r),Nd.radius+=s,e.ray.intersectsSphere(Nd)===!1)return;hg.copy(r).invert(),Zf.copy(e.ray).applyMatrix4(hg);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,u=i.attributes.position;if(c!==null){let h=Math.max(0,o.start),p=Math.min(c.count,o.start+o.count);for(let m=h,x=p;m<x;m++){let g=c.getX(m);Bd.fromBufferAttribute(u,g),fg(Bd,g,l,r,e,t,this)}}else{let h=Math.max(0,o.start),p=Math.min(u.count,o.start+o.count);for(let m=h,x=p;m<x;m++)Bd.fromBufferAttribute(u,m),fg(Bd,m,l,r,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function fg(n,e,t,i,r,s,o){let a=Zf.distanceSqToPoint(n);if(a<t){let l=new H;Zf.closestPointToPoint(n,l),l.applyMatrix4(i);let c=r.ray.origin.distanceTo(l);if(c<r.near||c>r.far)return;s.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var ni=class extends $t{constructor(e,t,i,r,s,o,a,l,c){super(e,t,i,r,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},eo=class extends $t{constructor(e,t,i=fs,r,s,o,a=bn,l=bn,c,d=da){if(d!==da&&d!==Sa)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");super(null,r,s,o,a,l,d,i,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ha(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},ii=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,r=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),s+=i.distanceTo(r),t.push(s),r=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),r=0,s=i.length,o;t?o=t:o=e*i[s-1];let a=0,l=s-1,c;for(;a<=l;)if(r=Math.floor(a+(l-a)/2),c=i[r]-o,c<0)a=r+1;else if(c>0)l=r-1;else{l=r;break}if(r=l,i[r]===o)return r/(s-1);let d=i[r],h=i[r+1]-d,p=(o-d)/h;return(r+p)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);let o=this.getPoint(r),a=this.getPoint(s),l=t||(o.isVector2?new Me:new H);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new H,r=[],s=[],o=[],a=new H,l=new ot;for(let p=0;p<=e;p++){let m=p/e;r[p]=this.getTangentAt(m,new H)}s[0]=new H,o[0]=new H;let c=Number.MAX_VALUE,d=Math.abs(r[0].x),u=Math.abs(r[0].y),h=Math.abs(r[0].z);d<=c&&(c=d,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),h<=c&&i.set(0,0,1),a.crossVectors(r[0],i).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let p=1;p<=e;p++){if(s[p]=s[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(r[p-1],r[p]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(lt(r[p-1].dot(r[p]),-1,1));s[p].applyMatrix4(l.makeRotationAxis(a,m))}o[p].crossVectors(r[p],s[p])}if(t===!0){let p=Math.acos(lt(s[0].dot(s[e]),-1,1));p/=e,r[0].dot(a.crossVectors(s[0],s[e]))>0&&(p=-p);for(let m=1;m<=e;m++)s[m].applyMatrix4(l.makeRotationAxis(r[m],p*m)),o[m].crossVectors(r[m],s[m])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},xa=class extends ii{constructor(e=0,t=0,i=1,r=1,s=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new Me){let i=t,r=Math.PI*2,s=this.aEndAngle-this.aStartAngle,o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);let a=this.aStartAngle+e*s,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let d=Math.cos(this.aRotation),u=Math.sin(this.aRotation),h=l-this.aX,p=c-this.aY;l=h*d-p*u+this.aX,c=h*u+p*d+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Jd=class extends xa{constructor(e,t,i,r,s,o){super(e,t,i,i,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Tp(){let n=0,e=0,t=0,i=0;function r(s,o,a,l){n=s,e=a,t=-3*s+3*o-2*a-l,i=2*s-2*o+a+l}return{initCatmullRom:function(s,o,a,l,c){r(o,a,c*(a-s),c*(l-o))},initNonuniformCatmullRom:function(s,o,a,l,c,d,u){let h=(o-s)/c-(a-s)/(c+d)+(a-o)/d,p=(a-o)/d-(l-o)/(d+u)+(l-a)/u;h*=d,p*=d,r(o,a,h,p)},calc:function(s){let o=s*s,a=o*s;return n+e*s+t*o+i*a}}}var Ud=new H,zf=new Tp,Hf=new Tp,Gf=new Tp,Ki=class extends ii{constructor(e=[],t=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=r}getPoint(e,t=new H){let i=t,r=this.points,s=r.length,o=(s-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let c,d;this.closed||a>0?c=r[(a-1)%s]:(Ud.subVectors(r[0],r[1]).add(r[0]),c=Ud);let u=r[a%s],h=r[(a+1)%s];if(this.closed||a+2<s?d=r[(a+2)%s]:(Ud.subVectors(r[s-1],r[s-2]).add(r[s-1]),d=Ud),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(u),p),x=Math.pow(u.distanceToSquared(h),p),g=Math.pow(h.distanceToSquared(d),p);x<1e-4&&(x=1),m<1e-4&&(m=x),g<1e-4&&(g=x),zf.initNonuniformCatmullRom(c.x,u.x,h.x,d.x,m,x,g),Hf.initNonuniformCatmullRom(c.y,u.y,h.y,d.y,m,x,g),Gf.initNonuniformCatmullRom(c.z,u.z,h.z,d.z,m,x,g)}else this.curveType==="catmullrom"&&(zf.initCatmullRom(c.x,u.x,h.x,d.x,this.tension),Hf.initCatmullRom(c.y,u.y,h.y,d.y,this.tension),Gf.initCatmullRom(c.z,u.z,h.z,d.z,this.tension));return i.set(zf.calc(l),Hf.calc(l),Gf.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new H().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function pg(n,e,t,i,r){let s=(i-e)*.5,o=(r-t)*.5,a=n*n,l=n*a;return(2*t-2*i+s+o)*l+(-3*t+3*i-2*s-o)*a+s*n+t}function d2(n,e){let t=1-n;return t*t*e}function u2(n,e){return 2*(1-n)*n*e}function h2(n,e){return n*n*e}function _l(n,e,t,i){return d2(n,e)+u2(n,t)+h2(n,i)}function f2(n,e){let t=1-n;return t*t*t*e}function p2(n,e){let t=1-n;return 3*t*t*n*e}function m2(n,e){return 3*(1-n)*n*n*e}function g2(n,e){return n*n*n*e}function wl(n,e,t,i,r){return f2(n,e)+p2(n,t)+m2(n,i)+g2(n,r)}var Fl=class extends ii{constructor(e=new Me,t=new Me,i=new Me,r=new Me){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new Me){let i=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(wl(e,r.x,s.x,o.x,a.x),wl(e,r.y,s.y,o.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Qd=class extends ii{constructor(e=new H,t=new H,i=new H,r=new H){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new H){let i=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(wl(e,r.x,s.x,o.x,a.x),wl(e,r.y,s.y,o.y,a.y),wl(e,r.z,s.z,o.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ol=class extends ii{constructor(e=new Me,t=new Me){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Me){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Me){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},eu=class extends ii{constructor(e=new H,t=new H){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new H){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new H){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},zl=class extends ii{constructor(e=new Me,t=new Me,i=new Me){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new Me){let i=t,r=this.v0,s=this.v1,o=this.v2;return i.set(_l(e,r.x,s.x,o.x),_l(e,r.y,s.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Hl=class extends ii{constructor(e=new H,t=new H,i=new H){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new H){let i=t,r=this.v0,s=this.v1,o=this.v2;return i.set(_l(e,r.x,s.x,o.x),_l(e,r.y,s.y,o.y),_l(e,r.z,s.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Gl=class extends ii{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Me){let i=t,r=this.points,s=(r.length-1)*e,o=Math.floor(s),a=s-o,l=r[o===0?o:o-1],c=r[o],d=r[o>r.length-2?r.length-1:o+1],u=r[o>r.length-3?r.length-1:o+2];return i.set(pg(a,l.x,c.x,d.x,u.x),pg(a,l.y,c.y,d.y,u.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new Me().fromArray(r))}return this}},tu=Object.freeze({__proto__:null,ArcCurve:Jd,CatmullRomCurve3:Ki,CubicBezierCurve:Fl,CubicBezierCurve3:Qd,EllipseCurve:xa,LineCurve:Ol,LineCurve3:eu,QuadraticBezierCurve:zl,QuadraticBezierCurve3:Hl,SplineCurve:Gl}),nu=class extends ii{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new tu[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),r=this.getCurveLengths(),s=0;for(;s<r.length;){if(r[s]>=i){let o=r[s]-i,a=this.curves[s],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,r=this.curves.length;i<r;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let r=0,s=this.curves;r<s.length;r++){let o=s[r],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let d=l[c];i&&i.equals(d)||(t.push(d),i=d)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let r=e.curves[t];this.curves.push(new tu[r.type]().fromJSON(r))}return this}},Vl=class extends nu{constructor(e){super(),this.type="Path",this.currentPoint=new Me,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new Ol(this.currentPoint.clone(),new Me(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,r){let s=new zl(this.currentPoint.clone(),new Me(e,t),new Me(i,r));return this.curves.push(s),this.currentPoint.set(i,r),this}bezierCurveTo(e,t,i,r,s,o){let a=new Fl(this.currentPoint.clone(),new Me(e,t),new Me(i,r),new Me(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new Gl(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,r,s,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,i,r,s,o),this}absarc(e,t,i,r,s,o){return this.absellipse(e,t,i,i,r,s,o),this}ellipse(e,t,i,r,s,o,a,l){let c=this.currentPoint.x,d=this.currentPoint.y;return this.absellipse(e+c,t+d,i,r,s,o,a,l),this}absellipse(e,t,i,r,s,o,a,l){let c=new xa(e,t,i,r,s,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let d=c.getPoint(1);return this.currentPoint.copy(d),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Mr=class n extends ct{constructor(e=[new Me(0,-.5),new Me(.5,0),new Me(0,.5)],t=12,i=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:r},t=Math.floor(t),r=lt(r,0,Math.PI*2);let s=[],o=[],a=[],l=[],c=[],d=1/t,u=new H,h=new Me,p=new H,m=new H,x=new H,g=0,f=0;for(let y=0;y<=e.length-1;y++)switch(y){case 0:g=e[y+1].x-e[y].x,f=e[y+1].y-e[y].y,p.x=f*1,p.y=-g,p.z=f*0,x.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case e.length-1:l.push(x.x,x.y,x.z);break;default:g=e[y+1].x-e[y].x,f=e[y+1].y-e[y].y,p.x=f*1,p.y=-g,p.z=f*0,m.copy(p),p.x+=x.x,p.y+=x.y,p.z+=x.z,p.normalize(),l.push(p.x,p.y,p.z),x.copy(m)}for(let y=0;y<=t;y++){let v=i+y*d*r,b=Math.sin(v),w=Math.cos(v);for(let M=0;M<=e.length-1;M++){u.x=e[M].x*b,u.y=e[M].y,u.z=e[M].x*w,o.push(u.x,u.y,u.z),h.x=y/t,h.y=M/(e.length-1),a.push(h.x,h.y);let T=l[3*M+0]*b,E=l[3*M+1],S=l[3*M+0]*w;c.push(T,E,S)}}for(let y=0;y<t;y++)for(let v=0;v<e.length-1;v++){let b=v+y*e.length,w=b,M=b+e.length,T=b+e.length+1,E=b+1;s.push(w,M,E),s.push(T,E,M)}this.setIndex(s),this.setAttribute("position",new We(o,3)),this.setAttribute("uv",new We(a,2)),this.setAttribute("normal",new We(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}};var Wl=class n extends ct{constructor(e=1,t=32,i=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:r},t=Math.max(3,t);let s=[],o=[],a=[],l=[],c=new H,d=new Me;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,h=3;u<=t;u++,h+=3){let p=i+u/t*r;c.x=e*Math.cos(p),c.y=e*Math.sin(p),o.push(c.x,c.y,c.z),a.push(0,0,1),d.x=(o[h]/e+1)/2,d.y=(o[h+1]/e+1)/2,l.push(d.x,d.y)}for(let u=1;u<=t;u++)s.push(u,u+1,0);this.setIndex(s),this.setAttribute("position",new We(o,3)),this.setAttribute("normal",new We(a,3)),this.setAttribute("uv",new We(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Rn=class n extends ct{constructor(e=1,t=1,i=1,r=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};let c=this;r=Math.floor(r),s=Math.floor(s);let d=[],u=[],h=[],p=[],m=0,x=[],g=i/2,f=0;y(),o===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(d),this.setAttribute("position",new We(u,3)),this.setAttribute("normal",new We(h,3)),this.setAttribute("uv",new We(p,2));function y(){let b=new H,w=new H,M=0,T=(t-e)/i;for(let E=0;E<=s;E++){let S=[],_=E/s,A=_*(t-e)+e;for(let R=0;R<=r;R++){let I=R/r,L=I*l+a,O=Math.sin(L),B=Math.cos(L);w.x=A*O,w.y=-_*i+g,w.z=A*B,u.push(w.x,w.y,w.z),b.set(O,T,B).normalize(),h.push(b.x,b.y,b.z),p.push(I,1-_),S.push(m++)}x.push(S)}for(let E=0;E<r;E++)for(let S=0;S<s;S++){let _=x[S][E],A=x[S+1][E],R=x[S+1][E+1],I=x[S][E+1];(e>0||S!==0)&&(d.push(_,A,I),M+=3),(t>0||S!==s-1)&&(d.push(A,R,I),M+=3)}c.addGroup(f,M,0),f+=M}function v(b){let w=m,M=new Me,T=new H,E=0,S=b===!0?e:t,_=b===!0?1:-1;for(let R=1;R<=r;R++)u.push(0,g*_,0),h.push(0,_,0),p.push(.5,.5),m++;let A=m;for(let R=0;R<=r;R++){let L=R/r*l+a,O=Math.cos(L),B=Math.sin(L);T.x=S*B,T.y=g*_,T.z=S*O,u.push(T.x,T.y,T.z),h.push(0,_,0),M.x=O*.5+.5,M.y=B*.5*_+.5,p.push(M.x,M.y),m++}for(let R=0;R<r;R++){let I=w+R,L=A+R;b===!0?d.push(L,L+1,I):d.push(L+1,L,I),E+=3}c.addGroup(f,E,b===!0?1:2),f+=E}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var ql=class n extends ct{constructor(e=[],t=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:r};let s=[],o=[];a(r),c(i),d(),this.setAttribute("position",new We(s,3)),this.setAttribute("normal",new We(s.slice(),3)),this.setAttribute("uv",new We(o,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function a(y){let v=new H,b=new H,w=new H;for(let M=0;M<t.length;M+=3)p(t[M+0],v),p(t[M+1],b),p(t[M+2],w),l(v,b,w,y)}function l(y,v,b,w){let M=w+1,T=[];for(let E=0;E<=M;E++){T[E]=[];let S=y.clone().lerp(b,E/M),_=v.clone().lerp(b,E/M),A=M-E;for(let R=0;R<=A;R++)R===0&&E===M?T[E][R]=S:T[E][R]=S.clone().lerp(_,R/A)}for(let E=0;E<M;E++)for(let S=0;S<2*(M-E)-1;S++){let _=Math.floor(S/2);S%2===0?(h(T[E][_+1]),h(T[E+1][_]),h(T[E][_])):(h(T[E][_+1]),h(T[E+1][_+1]),h(T[E+1][_]))}}function c(y){let v=new H;for(let b=0;b<s.length;b+=3)v.x=s[b+0],v.y=s[b+1],v.z=s[b+2],v.normalize().multiplyScalar(y),s[b+0]=v.x,s[b+1]=v.y,s[b+2]=v.z}function d(){let y=new H;for(let v=0;v<s.length;v+=3){y.x=s[v+0],y.y=s[v+1],y.z=s[v+2];let b=g(y)/2/Math.PI+.5,w=f(y)/Math.PI+.5;o.push(b,1-w)}m(),u()}function u(){for(let y=0;y<o.length;y+=6){let v=o[y+0],b=o[y+2],w=o[y+4],M=Math.max(v,b,w),T=Math.min(v,b,w);M>.9&&T<.1&&(v<.2&&(o[y+0]+=1),b<.2&&(o[y+2]+=1),w<.2&&(o[y+4]+=1))}}function h(y){s.push(y.x,y.y,y.z)}function p(y,v){let b=y*3;v.x=e[b+0],v.y=e[b+1],v.z=e[b+2]}function m(){let y=new H,v=new H,b=new H,w=new H,M=new Me,T=new Me,E=new Me;for(let S=0,_=0;S<s.length;S+=9,_+=6){y.set(s[S+0],s[S+1],s[S+2]),v.set(s[S+3],s[S+4],s[S+5]),b.set(s[S+6],s[S+7],s[S+8]),M.set(o[_+0],o[_+1]),T.set(o[_+2],o[_+3]),E.set(o[_+4],o[_+5]),w.copy(y).add(v).add(b).divideScalar(3);let A=g(w);x(M,_+0,y,A),x(T,_+2,v,A),x(E,_+4,b,A)}}function x(y,v,b,w){w<0&&y.x===1&&(o[v]=y.x-1),b.x===0&&b.z===0&&(o[v]=w/2/Math.PI+.5)}function g(y){return Math.atan2(y.z,-y.x)}function f(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.details)}},Xl=class n extends ql{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,r=1/i,s=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-i,0,-r,i,0,r,-i,0,r,i,-r,-i,0,-r,i,0,r,-i,0,r,i,0,-i,0,-r,i,0,-r,-i,0,r,i,0,r],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(s,o,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}};var hs=class extends Vl{constructor(e){super(e),this.uuid=gi(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,r=this.holes.length;i<r;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let r=e.holes[t];this.holes.push(new Vl().fromJSON(r))}return this}};function x2(n,e,t=2){let i=e&&e.length,r=i?e[0]*t:n.length,s=x1(n,0,r,t,!0),o=[];if(!s||s.next===s.prev)return o;let a,l,c;if(i&&(s=w2(n,e,s,t)),n.length>80*t){a=1/0,l=1/0;let d=-1/0,u=-1/0;for(let h=t;h<r;h+=t){let p=n[h],m=n[h+1];p<a&&(a=p),m<l&&(l=m),p>d&&(d=p),m>u&&(u=m)}c=Math.max(d-a,u-l),c=c!==0?32767/c:0}return $l(s,o,t,a,l,c,0),o}function x1(n,e,t,i,r){let s;if(r===L2(n,e,t,i)>0)for(let o=e;o<t;o+=i)s=mg(o/i|0,n[o],n[o+1],s);else for(let o=t-i;o>=e;o-=i)s=mg(o/i|0,n[o],n[o+1],s);return s&&va(s,s.next)&&(Kl(s),s=s.next),s}function to(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(va(t,t.next)||Ot(t.prev,t,t.next)===0)){if(Kl(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function $l(n,e,t,i,r,s,o){if(!n)return;!o&&s&&E2(n,i,r,s);let a=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(s?b2(n,i,r,s):v2(n)){e.push(l.i,n.i,c.i),Kl(n),n=c.next,a=c.next;continue}if(n=c,n===a){o?o===1?(n=y2(to(n),e),$l(n,e,t,i,r,s,2)):o===2&&_2(n,e,t,i,r,s):$l(to(n),e,t,i,r,s,1);break}}}function v2(n){let e=n.prev,t=n,i=n.next;if(Ot(e,t,i)>=0)return!1;let r=e.x,s=t.x,o=i.x,a=e.y,l=t.y,c=i.y,d=Math.min(r,s,o),u=Math.min(a,l,c),h=Math.max(r,s,o),p=Math.max(a,l,c),m=i.next;for(;m!==e;){if(m.x>=d&&m.x<=h&&m.y>=u&&m.y<=p&&vl(r,a,s,l,o,c,m.x,m.y)&&Ot(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function b2(n,e,t,i){let r=n.prev,s=n,o=n.next;if(Ot(r,s,o)>=0)return!1;let a=r.x,l=s.x,c=o.x,d=r.y,u=s.y,h=o.y,p=Math.min(a,l,c),m=Math.min(d,u,h),x=Math.max(a,l,c),g=Math.max(d,u,h),f=jf(p,m,e,t,i),y=jf(x,g,e,t,i),v=n.prevZ,b=n.nextZ;for(;v&&v.z>=f&&b&&b.z<=y;){if(v.x>=p&&v.x<=x&&v.y>=m&&v.y<=g&&v!==r&&v!==o&&vl(a,d,l,u,c,h,v.x,v.y)&&Ot(v.prev,v,v.next)>=0||(v=v.prevZ,b.x>=p&&b.x<=x&&b.y>=m&&b.y<=g&&b!==r&&b!==o&&vl(a,d,l,u,c,h,b.x,b.y)&&Ot(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;v&&v.z>=f;){if(v.x>=p&&v.x<=x&&v.y>=m&&v.y<=g&&v!==r&&v!==o&&vl(a,d,l,u,c,h,v.x,v.y)&&Ot(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;b&&b.z<=y;){if(b.x>=p&&b.x<=x&&b.y>=m&&b.y<=g&&b!==r&&b!==o&&vl(a,d,l,u,c,h,b.x,b.y)&&Ot(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function y2(n,e){let t=n;do{let i=t.prev,r=t.next.next;!va(i,r)&&b1(i,t,t.next,r)&&Yl(i,r)&&Yl(r,i)&&(e.push(i.i,t.i,r.i),Kl(t),Kl(t.next),t=n=r),t=t.next}while(t!==n);return to(t)}function _2(n,e,t,i,r,s){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&k2(o,a)){let l=y1(o,a);o=to(o,o.next),l=to(l,l.next),$l(o,e,t,i,r,s,0),$l(l,e,t,i,r,s,0);return}a=a.next}o=o.next}while(o!==n)}function w2(n,e,t,i){let r=[];for(let s=0,o=e.length;s<o;s++){let a=e[s]*i,l=s<o-1?e[s+1]*i:n.length,c=x1(n,a,l,i,!1);c===c.next&&(c.steiner=!0),r.push(C2(c))}r.sort(M2);for(let s=0;s<r.length;s++)t=S2(r[s],t);return t}function M2(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),r=(e.next.y-e.y)/(e.next.x-e.x);t=i-r}return t}function S2(n,e){let t=T2(n,e);if(!t)return e;let i=y1(t,n);return to(i,i.next),to(t,t.next)}function T2(n,e){let t=e,i=n.x,r=n.y,s=-1/0,o;if(va(n,t))return t;do{if(va(n,t.next))return t.next;if(r<=t.y&&r>=t.next.y&&t.next.y!==t.y){let u=t.x+(r-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=i&&u>s&&(s=u,o=t.x<t.next.x?t:t.next,u===i))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,l=o.x,c=o.y,d=1/0;t=o;do{if(i>=t.x&&t.x>=l&&i!==t.x&&v1(r<c?i:s,r,l,c,r<c?s:i,r,t.x,t.y)){let u=Math.abs(r-t.y)/(i-t.x);Yl(t,n)&&(u<d||u===d&&(t.x>o.x||t.x===o.x&&A2(o,t)))&&(o=t,d=u)}t=t.next}while(t!==a);return o}function A2(n,e){return Ot(n.prev,n,e.prev)<0&&Ot(e.next,n,n.next)<0}function E2(n,e,t,i){let r=n;do r.z===0&&(r.z=jf(r.x,r.y,e,t,i)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==n);r.prevZ.nextZ=null,r.prevZ=null,R2(r)}function R2(n){let e,t=1;do{let i=n,r;n=null;let s=null;for(e=0;i;){e++;let o=i,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||i.z<=o.z)?(r=i,i=i.nextZ,a--):(r=o,o=o.nextZ,l--),s?s.nextZ=r:n=r,r.prevZ=s,s=r;i=o}s.nextZ=null,t*=2}while(e>1);return n}function jf(n,e,t,i,r){return n=(n-t)*r|0,e=(e-i)*r|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function C2(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function v1(n,e,t,i,r,s,o,a){return(r-o)*(e-a)>=(n-o)*(s-a)&&(n-o)*(i-a)>=(t-o)*(e-a)&&(t-o)*(s-a)>=(r-o)*(i-a)}function vl(n,e,t,i,r,s,o,a){return!(n===o&&e===a)&&v1(n,e,t,i,r,s,o,a)}function k2(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!I2(n,e)&&(Yl(n,e)&&Yl(e,n)&&P2(n,e)&&(Ot(n.prev,n,e.prev)||Ot(n,e.prev,e))||va(n,e)&&Ot(n.prev,n,n.next)>0&&Ot(e.prev,e,e.next)>0)}function Ot(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function va(n,e){return n.x===e.x&&n.y===e.y}function b1(n,e,t,i){let r=Od(Ot(n,e,t)),s=Od(Ot(n,e,i)),o=Od(Ot(t,i,n)),a=Od(Ot(t,i,e));return!!(r!==s&&o!==a||r===0&&Fd(n,t,e)||s===0&&Fd(n,i,e)||o===0&&Fd(t,n,i)||a===0&&Fd(t,e,i))}function Fd(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function Od(n){return n>0?1:n<0?-1:0}function I2(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&b1(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function Yl(n,e){return Ot(n.prev,n,n.next)<0?Ot(n,e,n.next)>=0&&Ot(n,n.prev,e)>=0:Ot(n,e,n.prev)<0||Ot(n,n.next,e)<0}function P2(n,e){let t=n,i=!1,r=(n.x+e.x)/2,s=(n.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&r<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function y1(n,e){let t=Jf(n.i,n.x,n.y),i=Jf(e.i,e.x,e.y),r=n.next,s=e.prev;return n.next=e,e.prev=n,t.next=r,r.prev=t,i.next=t,t.prev=i,s.next=i,i.prev=s,i}function mg(n,e,t,i){let r=Jf(n,e,t);return i?(r.next=i.next,r.prev=i,i.next.prev=r,i.next=r):(r.prev=r,r.next=r),r}function Kl(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Jf(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function L2(n,e,t,i){let r=0;for(let s=e,o=t-i;s<t;s+=i)r+=(n[o]-n[s])*(n[s+1]+n[o+1]),o=s;return r}var Qf=class{static triangulate(e,t,i=2){return x2(e,t,i)}},la=class n{static area(e){let t=e.length,i=0;for(let r=t-1,s=0;s<t;r=s++)i+=e[r].x*e[s].y-e[s].x*e[r].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],r=[],s=[];gg(e),xg(i,e);let o=e.length;t.forEach(gg);for(let l=0;l<t.length;l++)r.push(o),o+=t[l].length,xg(i,t[l]);let a=Qf.triangulate(i,r);for(let l=0;l<a.length;l+=3)s.push(a.slice(l,l+3));return s}};function gg(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function xg(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var Zl=class n extends ct{constructor(e=new hs([new Me(.5,.5),new Me(-.5,.5),new Me(-.5,-.5),new Me(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,r=[],s=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new We(r,3)),this.setAttribute("uv",new We(s,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,d=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,h=t.bevelEnabled!==void 0?t.bevelEnabled:!0,p=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:p-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,f=t.extrudePath,y=t.UVGenerator!==void 0?t.UVGenerator:D2,v,b=!1,w,M,T,E;f&&(v=f.getSpacedPoints(d),b=!0,h=!1,w=f.computeFrenetFrames(d,!1),M=new H,T=new H,E=new H),h||(g=0,p=0,m=0,x=0);let S=a.extractPoints(c),_=S.shape,A=S.holes;if(!la.isClockWise(_)){_=_.reverse();for(let Y=0,K=A.length;Y<K;Y++){let Z=A[Y];la.isClockWise(Z)&&(A[Y]=Z.reverse())}}function I(Y){let Z=10000000000000001e-36,oe=Y[0];for(let ae=1;ae<=Y.length;ae++){let N=ae%Y.length,C=Y[N],J=C.x-oe.x,le=C.y-oe.y,F=J*J+le*le,$=Math.max(Math.abs(C.x),Math.abs(C.y),Math.abs(oe.x),Math.abs(oe.y)),he=Z*$*$;if(F<=he){Y.splice(N,1),ae--;continue}oe=C}}I(_),A.forEach(I);let L=A.length,O=_;for(let Y=0;Y<L;Y++){let K=A[Y];_=_.concat(K)}function B(Y,K,Z){return K||console.error("THREE.ExtrudeGeometry: vec does not exist"),Y.clone().addScaledVector(K,Z)}let D=_.length;function P(Y,K,Z){let oe,ae,N,C=Y.x-K.x,J=Y.y-K.y,le=Z.x-Y.x,F=Z.y-Y.y,$=C*C+J*J,he=C*F-J*le;if(Math.abs(he)>Number.EPSILON){let fe=Math.sqrt($),me=Math.sqrt(le*le+F*F),ke=K.x-J/fe,pe=K.y+C/fe,Ae=Z.x-F/me,Re=Z.y+le/me,Te=((Ae-ke)*F-(Re-pe)*le)/(C*F-J*le);oe=ke+C*Te-Y.x,ae=pe+J*Te-Y.y;let be=oe*oe+ae*ae;if(be<=2)return new Me(oe,ae);N=Math.sqrt(be/2)}else{let fe=!1;C>Number.EPSILON?le>Number.EPSILON&&(fe=!0):C<-Number.EPSILON?le<-Number.EPSILON&&(fe=!0):Math.sign(J)===Math.sign(F)&&(fe=!0),fe?(oe=-J,ae=C,N=Math.sqrt($)):(oe=C,ae=J,N=Math.sqrt($/2))}return new Me(oe/N,ae/N)}let G=[];for(let Y=0,K=O.length,Z=K-1,oe=Y+1;Y<K;Y++,Z++,oe++)Z===K&&(Z=0),oe===K&&(oe=0),G[Y]=P(O[Y],O[Z],O[oe]);let V=[],q,te=G.concat();for(let Y=0,K=L;Y<K;Y++){let Z=A[Y];q=[];for(let oe=0,ae=Z.length,N=ae-1,C=oe+1;oe<ae;oe++,N++,C++)N===ae&&(N=0),C===ae&&(C=0),q[oe]=P(Z[oe],Z[N],Z[C]);V.push(q),te=te.concat(q)}let ne=[],W=[];for(let Y=0;Y<g;Y++){let K=Y/g,Z=p*Math.cos(K*Math.PI/2),oe=m*Math.sin(K*Math.PI/2)+x;for(let ae=0,N=O.length;ae<N;ae++){let C=B(O[ae],G[ae],oe);Se(C.x,C.y,-Z),K==0&&ne.push(C)}for(let ae=0,N=L;ae<N;ae++){let C=A[ae];q=V[ae];let J=[];for(let le=0,F=C.length;le<F;le++){let $=B(C[le],q[le],oe);Se($.x,$.y,-Z),K==0&&J.push($)}K==0&&W.push(J)}}let z=la.triangulateShape(ne,W),ee=z.length,ie=m+x;for(let Y=0;Y<D;Y++){let K=h?B(_[Y],te[Y],ie):_[Y];b?(T.copy(w.normals[0]).multiplyScalar(K.x),M.copy(w.binormals[0]).multiplyScalar(K.y),E.copy(v[0]).add(T).add(M),Se(E.x,E.y,E.z)):Se(K.x,K.y,0)}for(let Y=1;Y<=d;Y++)for(let K=0;K<D;K++){let Z=h?B(_[K],te[K],ie):_[K];b?(T.copy(w.normals[Y]).multiplyScalar(Z.x),M.copy(w.binormals[Y]).multiplyScalar(Z.y),E.copy(v[Y]).add(T).add(M),Se(E.x,E.y,E.z)):Se(Z.x,Z.y,u/d*Y)}for(let Y=g-1;Y>=0;Y--){let K=Y/g,Z=p*Math.cos(K*Math.PI/2),oe=m*Math.sin(K*Math.PI/2)+x;for(let ae=0,N=O.length;ae<N;ae++){let C=B(O[ae],G[ae],oe);Se(C.x,C.y,u+Z)}for(let ae=0,N=A.length;ae<N;ae++){let C=A[ae];q=V[ae];for(let J=0,le=C.length;J<le;J++){let F=B(C[J],q[J],oe);b?Se(F.x,F.y+v[d-1].y,v[d-1].x+Z):Se(F.x,F.y,u+Z)}}}ye(),Pe();function ye(){let Y=r.length/3;if(h){let K=0,Z=D*K;for(let oe=0;oe<ee;oe++){let ae=z[oe];Ce(ae[2]+Z,ae[1]+Z,ae[0]+Z)}K=d+g*2,Z=D*K;for(let oe=0;oe<ee;oe++){let ae=z[oe];Ce(ae[0]+Z,ae[1]+Z,ae[2]+Z)}}else{for(let K=0;K<ee;K++){let Z=z[K];Ce(Z[2],Z[1],Z[0])}for(let K=0;K<ee;K++){let Z=z[K];Ce(Z[0]+D*d,Z[1]+D*d,Z[2]+D*d)}}i.addGroup(Y,r.length/3-Y,0)}function Pe(){let Y=r.length/3,K=0;we(O,K),K+=O.length;for(let Z=0,oe=A.length;Z<oe;Z++){let ae=A[Z];we(ae,K),K+=ae.length}i.addGroup(Y,r.length/3-Y,1)}function we(Y,K){let Z=Y.length;for(;--Z>=0;){let oe=Z,ae=Z-1;ae<0&&(ae=Y.length-1);for(let N=0,C=d+g*2;N<C;N++){let J=D*N,le=D*(N+1),F=K+oe+J,$=K+ae+J,he=K+ae+le,fe=K+oe+le;X(F,$,he,fe)}}}function Se(Y,K,Z){l.push(Y),l.push(K),l.push(Z)}function Ce(Y,K,Z){k(Y),k(K),k(Z);let oe=r.length/3,ae=y.generateTopUV(i,r,oe-3,oe-2,oe-1);de(ae[0]),de(ae[1]),de(ae[2])}function X(Y,K,Z,oe){k(Y),k(K),k(oe),k(K),k(Z),k(oe);let ae=r.length/3,N=y.generateSideWallUV(i,r,ae-6,ae-3,ae-2,ae-1);de(N[0]),de(N[1]),de(N[3]),de(N[1]),de(N[2]),de(N[3])}function k(Y){r.push(l[Y*3+0]),r.push(l[Y*3+1]),r.push(l[Y*3+2])}function de(Y){s.push(Y.x),s.push(Y.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return N2(t,i,e)}static fromJSON(e,t){let i=[];for(let s=0,o=e.shapes.length;s<o;s++){let a=t[e.shapes[s]];i.push(a)}let r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new tu[r.type]().fromJSON(r)),new n(i,e.options)}},D2={generateTopUV:function(n,e,t,i,r){let s=e[t*3],o=e[t*3+1],a=e[i*3],l=e[i*3+1],c=e[r*3],d=e[r*3+1];return[new Me(s,o),new Me(a,l),new Me(c,d)]},generateSideWallUV:function(n,e,t,i,r,s){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[i*3],d=e[i*3+1],u=e[i*3+2],h=e[r*3],p=e[r*3+1],m=e[r*3+2],x=e[s*3],g=e[s*3+1],f=e[s*3+2];return Math.abs(a-d)<Math.abs(o-c)?[new Me(o,1-l),new Me(c,1-u),new Me(h,1-m),new Me(x,1-f)]:[new Me(a,1-l),new Me(d,1-u),new Me(p,1-m),new Me(g,1-f)]}};function N2(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,r=n.length;i<r;i++){let s=n[i];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var no=class n extends ql{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,r=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}};var un=class n extends ct{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};let s=e/2,o=t/2,a=Math.floor(i),l=Math.floor(r),c=a+1,d=l+1,u=e/a,h=t/l,p=[],m=[],x=[],g=[];for(let f=0;f<d;f++){let y=f*h-o;for(let v=0;v<c;v++){let b=v*u-s;m.push(b,-y,0),x.push(0,0,1),g.push(v/a),g.push(1-f/l)}}for(let f=0;f<l;f++)for(let y=0;y<a;y++){let v=y+c*f,b=y+c*(f+1),w=y+1+c*(f+1),M=y+1+c*f;p.push(v,b,M),p.push(b,w,M)}this.setIndex(p),this.setAttribute("position",new We(m,3)),this.setAttribute("normal",new We(x,3)),this.setAttribute("uv",new We(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};var Yn=class n extends ct{constructor(e=1,t=32,i=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,d=[],u=new H,h=new H,p=[],m=[],x=[],g=[];for(let f=0;f<=i;f++){let y=[],v=f/i,b=0;f===0&&o===0?b=.5/t:f===i&&l===Math.PI&&(b=-.5/t);for(let w=0;w<=t;w++){let M=w/t;u.x=-e*Math.cos(r+M*s)*Math.sin(o+v*a),u.y=e*Math.cos(o+v*a),u.z=e*Math.sin(r+M*s)*Math.sin(o+v*a),m.push(u.x,u.y,u.z),h.copy(u).normalize(),x.push(h.x,h.y,h.z),g.push(M+b,1-v),y.push(c++)}d.push(y)}for(let f=0;f<i;f++)for(let y=0;y<t;y++){let v=d[f][y+1],b=d[f][y],w=d[f+1][y],M=d[f+1][y+1];(f!==0||o>0)&&p.push(v,b,M),(f!==i-1||l<Math.PI)&&p.push(b,w,M)}this.setIndex(p),this.setAttribute("position",new We(m,3)),this.setAttribute("normal",new We(x,3)),this.setAttribute("uv",new We(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var wn=class n extends ct{constructor(e=1,t=.4,i=12,r=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:r,arc:s},i=Math.floor(i),r=Math.floor(r);let o=[],a=[],l=[],c=[],d=new H,u=new H,h=new H;for(let p=0;p<=i;p++)for(let m=0;m<=r;m++){let x=m/r*s,g=p/i*Math.PI*2;u.x=(e+t*Math.cos(g))*Math.cos(x),u.y=(e+t*Math.cos(g))*Math.sin(x),u.z=t*Math.sin(g),a.push(u.x,u.y,u.z),d.x=e*Math.cos(x),d.y=e*Math.sin(x),h.subVectors(u,d).normalize(),l.push(h.x,h.y,h.z),c.push(m/r),c.push(p/i)}for(let p=1;p<=i;p++)for(let m=1;m<=r;m++){let x=(r+1)*p+m-1,g=(r+1)*(p-1)+m-1,f=(r+1)*(p-1)+m,y=(r+1)*p+m;o.push(x,g,y),o.push(g,f,y)}this.setIndex(o),this.setAttribute("position",new We(a,3)),this.setAttribute("normal",new We(l,3)),this.setAttribute("uv",new We(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var jl=class n extends ct{constructor(e=new Hl(new H(-1,-1,0),new H(-1,1,0),new H(1,1,0)),t=64,i=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:r,closed:s};let o=e.computeFrenetFrames(t,s);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new H,l=new H,c=new Me,d=new H,u=[],h=[],p=[],m=[];x(),this.setIndex(m),this.setAttribute("position",new We(u,3)),this.setAttribute("normal",new We(h,3)),this.setAttribute("uv",new We(p,2));function x(){for(let v=0;v<t;v++)g(v);g(s===!1?t:0),y(),f()}function g(v){d=e.getPointAt(v/t,d);let b=o.normals[v],w=o.binormals[v];for(let M=0;M<=r;M++){let T=M/r*Math.PI*2,E=Math.sin(T),S=-Math.cos(T);l.x=S*b.x+E*w.x,l.y=S*b.y+E*w.y,l.z=S*b.z+E*w.z,l.normalize(),h.push(l.x,l.y,l.z),a.x=d.x+i*l.x,a.y=d.y+i*l.y,a.z=d.z+i*l.z,u.push(a.x,a.y,a.z)}}function f(){for(let v=1;v<=t;v++)for(let b=1;b<=r;b++){let w=(r+1)*(v-1)+(b-1),M=(r+1)*v+(b-1),T=(r+1)*v+b,E=(r+1)*(v-1)+b;m.push(w,M,E),m.push(M,T,E)}}function y(){for(let v=0;v<=t;v++)for(let b=0;b<=r;b++)c.x=v/t,c.y=b/r,p.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new n(new tu[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var Vt=class extends En{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new qe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new qe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=th,this.normalScale=new Me(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $n,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Kn=class extends Vt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Me(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return lt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new qe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new qe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new qe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var io=class extends En{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new qe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new qe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=th,this.normalScale=new Me(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $n,this.combine=bu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},iu=class extends En{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=e1,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ru=class extends En{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function zd(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function B2(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function U2(n){function e(r,s){return n[r]-n[s]}let t=n.length,i=new Array(t);for(let r=0;r!==t;++r)i[r]=r;return i.sort(e),i}function vg(n,e,t){let i=n.length,r=new n.constructor(i);for(let s=0,o=0;o!==i;++s){let a=t[s]*e;for(let l=0;l!==e;++l)r[o++]=n[a+l]}return r}function _1(n,e,t,i){let r=1,s=n[0];for(;s!==void 0&&s[i]===void 0;)s=n[r++];if(s===void 0)return;let o=s[i];if(o!==void 0)if(Array.isArray(o))do o=s[i],o!==void 0&&(e.push(s.time),t.push(...o)),s=n[r++];while(s!==void 0);else if(o.toArray!==void 0)do o=s[i],o!==void 0&&(e.push(s.time),o.toArray(t,t.length)),s=n[r++];while(s!==void 0);else do o=s[i],o!==void 0&&(e.push(s.time),t.push(o)),s=n[r++];while(s!==void 0)}var Sr=class{constructor(e,t,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,r=t[i],s=t[i-1];n:{e:{let o;t:{i:if(!(e<r)){for(let a=i+2;;){if(r===void 0){if(e<s)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(s=r,r=t[++i],e<r)break e}o=t.length;break t}if(!(e>=s)){let a=t[1];e<a&&(i=2,s=a);for(let l=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(r=s,s=t[--i-1],e>=s)break e}o=i,i=0;break t}break n}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(r=t[i],s=t[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,r)}return this.interpolate_(i,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,s=e*r;for(let o=0;o!==r;++o)t[o]=i[s+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},su=class extends Sr{constructor(e,t,i,r){super(e,t,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Xf,endingEnd:Xf}}intervalChanged_(e,t,i){let r=this.parameterPositions,s=e-2,o=e+1,a=r[s],l=r[o];if(a===void 0)switch(this.getSettings_().endingStart){case $f:s=e,a=2*t-i;break;case Yf:s=r.length-2,a=t+r[s]-r[s+1];break;default:s=e,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case $f:o=e,l=2*i-t;break;case Yf:o=1,l=i+r[1]-r[0];break;default:o=e-1,l=t}let c=(i-t)*.5,d=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-i),this._offsetPrev=s*d,this._offsetNext=o*d}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,d=this._offsetPrev,u=this._offsetNext,h=this._weightPrev,p=this._weightNext,m=(i-t)/(r-t),x=m*m,g=x*m,f=-h*g+2*h*x-h*m,y=(1+h)*g+(-1.5-2*h)*x+(-.5+h)*m+1,v=(-1-p)*g+(1.5+p)*x+.5*m,b=p*g-p*x;for(let w=0;w!==a;++w)s[w]=f*o[d+w]+y*o[c+w]+v*o[l+w]+b*o[u+w];return s}},ou=class extends Sr{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,d=(i-t)/(r-t),u=1-d;for(let h=0;h!==a;++h)s[h]=o[c+h]*u+o[l+h]*d;return s}},au=class extends Sr{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Zn=class{constructor(e,t,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=zd(t,this.TimeBufferType),this.values=zd(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:zd(e.times,Array),values:zd(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new au(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ou(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new su(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case qs:t=this.InterpolantFactoryMethodDiscrete;break;case Xs:t=this.InterpolantFactoryMethodLinear;break;case Hd:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return qs;case this.InterpolantFactoryMethodLinear:return Xs;case this.InterpolantFactoryMethodSmooth:return Hd}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]*=e}return this}trim(e,t){let i=this.times,r=i.length,s=0,o=r-1;for(;s!==r&&i[s]<e;)++s;for(;o!==-1&&i[o]>t;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=i.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,s=i.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==s;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(r!==void 0&&B2(r))for(let a=0,l=r.length;a!==l;++a){let c=r[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===Hd,s=e.length-1,o=1;for(let a=1;a<s;++a){let l=!1,c=e[a],d=e[a+1];if(c!==d&&(a!==1||c!==e[0]))if(r)l=!0;else{let u=a*i,h=u-i,p=u+i;for(let m=0;m!==i;++m){let x=t[u+m];if(x!==t[h+m]||x!==t[p+m]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let u=a*i,h=o*i;for(let p=0;p!==i;++p)t[h+p]=t[u+p]}++o}}if(s>0){e[o]=e[s];for(let a=s*i,l=o*i,c=0;c!==i;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,r=new i(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};Zn.prototype.ValueTypeName="";Zn.prototype.TimeBufferType=Float32Array;Zn.prototype.ValueBufferType=Float32Array;Zn.prototype.DefaultInterpolation=Xs;var Tr=class extends Zn{constructor(e,t,i){super(e,t,i)}};Tr.prototype.ValueTypeName="bool";Tr.prototype.ValueBufferType=Array;Tr.prototype.DefaultInterpolation=qs;Tr.prototype.InterpolantFactoryMethodLinear=void 0;Tr.prototype.InterpolantFactoryMethodSmooth=void 0;var Jl=class extends Zn{constructor(e,t,i,r){super(e,t,i,r)}};Jl.prototype.ValueTypeName="color";var Zi=class extends Zn{constructor(e,t,i,r){super(e,t,i,r)}};Zi.prototype.ValueTypeName="number";var lu=class extends Sr{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-t)/(r-t),c=e*a;for(let d=c+a;c!==d;c+=4)Fn.slerpFlat(s,0,o,c-a,o,c,l);return s}},ji=class extends Zn{constructor(e,t,i,r){super(e,t,i,r)}InterpolantFactoryMethodLinear(e){return new lu(this.times,this.values,this.getValueSize(),e)}};ji.prototype.ValueTypeName="quaternion";ji.prototype.InterpolantFactoryMethodSmooth=void 0;var Ar=class extends Zn{constructor(e,t,i){super(e,t,i)}};Ar.prototype.ValueTypeName="string";Ar.prototype.ValueBufferType=Array;Ar.prototype.DefaultInterpolation=qs;Ar.prototype.InterpolantFactoryMethodLinear=void 0;Ar.prototype.InterpolantFactoryMethodSmooth=void 0;var Ji=class extends Zn{constructor(e,t,i,r){super(e,t,i,r)}};Ji.prototype.ValueTypeName="vector";var Ql=class{constructor(e="",t=-1,i=[],r=Qg){this.name=e,this.tracks=i,this.duration=t,this.blendMode=r,this.uuid=gi(),this.duration<0&&this.resetDuration()}static parse(e){let t=[],i=e.tracks,r=1/(e.fps||1);for(let o=0,a=i.length;o!==a;++o)t.push(O2(i[o]).scale(r));let s=new this(e.name,e.duration,t,e.blendMode);return s.uuid=e.uuid,s}static toJSON(e){let t=[],i=e.tracks,r={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let s=0,o=i.length;s!==o;++s)t.push(Zn.toJSON(i[s]));return r}static CreateFromMorphTargetSequence(e,t,i,r){let s=t.length,o=[];for(let a=0;a<s;a++){let l=[],c=[];l.push((a+s-1)%s,a,(a+1)%s),c.push(0,1,0);let d=U2(l);l=vg(l,1,d),c=vg(c,1,d),!r&&l[0]===0&&(l.push(s),c.push(c[0])),o.push(new Zi(".morphTargetInfluences["+t[a].name+"]",l,c).scale(1/i))}return new this(e,-1,o)}static findByName(e,t){let i=e;if(!Array.isArray(e)){let r=e;i=r.geometry&&r.geometry.animations||r.animations}for(let r=0;r<i.length;r++)if(i[r].name===t)return i[r];return null}static CreateClipsFromMorphTargetSequences(e,t,i){let r={},s=/^([\w-]*?)([\d]+)$/;for(let a=0,l=e.length;a<l;a++){let c=e[a],d=c.name.match(s);if(d&&d.length>1){let u=d[1],h=r[u];h||(r[u]=h=[]),h.push(c)}}let o=[];for(let a in r)o.push(this.CreateFromMorphTargetSequence(a,r[a],t,i));return o}static parseAnimation(e,t){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let i=function(u,h,p,m,x){if(p.length!==0){let g=[],f=[];_1(p,g,f,m),g.length!==0&&x.push(new u(h,g,f))}},r=[],s=e.name||"default",o=e.fps||30,a=e.blendMode,l=e.length||-1,c=e.hierarchy||[];for(let u=0;u<c.length;u++){let h=c[u].keys;if(!(!h||h.length===0))if(h[0].morphTargets){let p={},m;for(m=0;m<h.length;m++)if(h[m].morphTargets)for(let x=0;x<h[m].morphTargets.length;x++)p[h[m].morphTargets[x]]=-1;for(let x in p){let g=[],f=[];for(let y=0;y!==h[m].morphTargets.length;++y){let v=h[m];g.push(v.time),f.push(v.morphTarget===x?1:0)}r.push(new Zi(".morphTargetInfluence["+x+"]",g,f))}l=p.length*o}else{let p=".bones["+t[u].name+"]";i(Ji,p+".position",h,"pos",r),i(ji,p+".quaternion",h,"rot",r),i(Ji,p+".scale",h,"scl",r)}}return r.length===0?null:new this(s,l,r,a)}resetDuration(){let e=this.tracks,t=0;for(let i=0,r=e.length;i!==r;++i){let s=this.tracks[i];t=Math.max(t,s.times[s.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};function F2(n){switch(n.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Zi;case"vector":case"vector2":case"vector3":case"vector4":return Ji;case"color":return Jl;case"quaternion":return ji;case"bool":case"boolean":return Tr;case"string":return Ar}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+n)}function O2(n){if(n.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=F2(n.type);if(n.times===void 0){let t=[],i=[];_1(n.keys,t,i,"value"),n.times=t,n.values=i}return e.parse!==void 0?e.parse(n):new e(n.name,n.times,n.values,n.interpolation)}var yr={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(this.files[n]=e)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}},cu=class{constructor(e,t,i){let r=this,s=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.itemStart=function(d){a++,s===!1&&r.onStart!==void 0&&r.onStart(d,o,a),s=!0},this.itemEnd=function(d){o++,r.onProgress!==void 0&&r.onProgress(d,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(d){r.onError!==void 0&&r.onError(d)},this.resolveURL=function(d){return l?l(d):d},this.setURLModifier=function(d){return l=d,this},this.addHandler=function(d,u){return c.push(d,u),this},this.removeHandler=function(d){let u=c.indexOf(d);return u!==-1&&c.splice(u,2),this},this.getHandler=function(d){for(let u=0,h=c.length;u<h;u+=2){let p=c[u],m=c[u+1];if(p.global&&(p.lastIndex=0),p.test(d))return m}return null}}},nh=new cu,Qi=class{constructor(e){this.manager=e!==void 0?e:nh,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(r,s){i.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Qi.DEFAULT_MATERIAL_NAME="__DEFAULT";var xr={},ep=class extends Error{constructor(e,t){super(e),this.response=t}},ba=class extends Qi{constructor(e){super(e),this.mimeType="",this.responseType=""}load(e,t,i,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=yr.get(e);if(s!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(s),this.manager.itemEnd(e)},0),s;if(xr[e]!==void 0){xr[e].push({onLoad:t,onProgress:i,onError:r});return}xr[e]=[],xr[e].push({onLoad:t,onProgress:i,onError:r});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let d=xr[e],u=c.body.getReader(),h=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),p=h?parseInt(h):0,m=p!==0,x=0,g=new ReadableStream({start(f){y();function y(){u.read().then(({done:v,value:b})=>{if(v)f.close();else{x+=b.byteLength;let w=new ProgressEvent("progress",{lengthComputable:m,loaded:x,total:p});for(let M=0,T=d.length;M<T;M++){let E=d[M];E.onProgress&&E.onProgress(w)}f.enqueue(b),y()}},v=>{f.error(v)})}}});return new Response(g)}else throw new ep(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(d=>new DOMParser().parseFromString(d,a));case"json":return c.json();default:if(a==="")return c.text();{let u=/charset="?([^;"\s]*)"?/i.exec(a),h=u&&u[1]?u[1].toLowerCase():void 0,p=new TextDecoder(h);return c.arrayBuffer().then(m=>p.decode(m))}}}).then(c=>{yr.add(e,c);let d=xr[e];delete xr[e];for(let u=0,h=d.length;u<h;u++){let p=d[u];p.onLoad&&p.onLoad(c)}}).catch(c=>{let d=xr[e];if(d===void 0)throw this.manager.itemError(e),c;delete xr[e];for(let u=0,h=d.length;u<h;u++){let p=d[u];p.onError&&p.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}};var du=class extends Qi{constructor(e){super(e)}load(e,t,i,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,o=yr.get(e);if(o!==void 0)return s.manager.itemStart(e),setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0),o;let a=ua("img");function l(){d(),yr.add(e,this),t&&t(this),s.manager.itemEnd(e)}function c(u){d(),r&&r(u),s.manager.itemError(e),s.manager.itemEnd(e)}function d(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),s.manager.itemStart(e),a.src=e,a}};var hn=class extends Qi{constructor(e){super(e)}load(e,t,i,r){let s=new $t,o=new du(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){s.image=a,s.needsUpdate=!0,t!==void 0&&t(s)},i,r),s}},ro=class extends Lt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new qe(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},ec=class extends ro{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Lt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new qe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Vf=new ot,bg=new H,yg=new H,tc=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Me(512,512),this.map=null,this.mapPass=null,this.matrix=new ot,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ma,this._frameExtents=new Me(1,1),this._viewportCount=1,this._viewports=[new _t(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;bg.setFromMatrixPosition(e.matrixWorld),t.position.copy(bg),yg.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(yg),t.updateMatrixWorld(),Vf.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Vf),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Vf)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},tp=class extends tc{constructor(){super(new Jt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){let t=this.camera,i=$s*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height,s=e.distance||t.far;(i!==t.fov||r!==t.aspect||s!==t.far)&&(t.fov=i,t.aspect=r,t.far=s,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},nc=class extends ro{constructor(e,t,i=0,r=Math.PI/3,s=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Lt.DEFAULT_UP),this.updateMatrix(),this.target=new Lt,this.distance=i,this.angle=r,this.penumbra=s,this.decay=o,this.map=null,this.shadow=new tp}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},_g=new ot,xl=new H,Wf=new H,np=class extends tc{constructor(){super(new Jt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Me(4,2),this._viewportCount=6,this._viewports=[new _t(2,1,1,1),new _t(0,1,1,1),new _t(3,1,1,1),new _t(1,1,1,1),new _t(3,0,1,1),new _t(1,0,1,1)],this._cubeDirections=[new H(1,0,0),new H(-1,0,0),new H(0,0,1),new H(0,0,-1),new H(0,1,0),new H(0,-1,0)],this._cubeUps=[new H(0,1,0),new H(0,1,0),new H(0,1,0),new H(0,1,0),new H(0,0,1),new H(0,0,-1)]}updateMatrices(e,t=0){let i=this.camera,r=this.matrix,s=e.distance||i.far;s!==i.far&&(i.far=s,i.updateProjectionMatrix()),xl.setFromMatrixPosition(e.matrixWorld),i.position.copy(xl),Wf.copy(i.position),Wf.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(Wf),i.updateMatrixWorld(),r.makeTranslation(-xl.x,-xl.y,-xl.z),_g.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(_g)}},Pi=class extends ro{constructor(e,t,i=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new np}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},ri=class extends kl{constructor(e=-1,t=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=i-e,o=i+e,a=r+t,l=r-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=d*this.view.offsetY,l=a-d*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},ip=class extends tc{constructor(){super(new ri(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ic=class extends ro{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Lt.DEFAULT_UP),this.updateMatrix(),this.target=new Lt,this.shadow=new ip}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Er=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var rc=class extends Qi{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,i,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,o=yr.get(e);if(o!==void 0){if(s.manager.itemStart(e),o.then){o.then(c=>{t&&t(c),s.manager.itemEnd(e)}).catch(c=>{r&&r(c)});return}return setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader;let l=fetch(e,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(s.options,{colorSpaceConversion:"none"}))}).then(function(c){return yr.add(e,c),t&&t(c),s.manager.itemEnd(e),c}).catch(function(c){r&&r(c),yr.remove(e),s.manager.itemError(e),s.manager.itemEnd(e)});yr.add(e,l),s.manager.itemStart(e)}};var uu=class extends Jt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e,this.index=0}};var Ap="\\[\\]\\.:\\/",z2=new RegExp("["+Ap+"]","g"),Ep="[^"+Ap+"]",H2="[^"+Ap.replace("\\.","")+"]",G2=/((?:WC+[\/:])*)/.source.replace("WC",Ep),V2=/(WCOD+)?/.source.replace("WCOD",H2),W2=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ep),q2=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ep),X2=new RegExp("^"+G2+V2+W2+q2+"$"),$2=["material","materials","bones","map"],rp=class{constructor(e,t,i){let r=i||It.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=i.length;r!==s;++r)i[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},It=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(z2,"")}static parseTrackName(e){let t=X2.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=i.nodeName.substring(r+1);$2.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===t||a.uuid===t)return a;let l=i(a.children);if(l)return l}return null},r=i(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)e[t++]=i[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let d=0;d<e.length;d++)if(e[d].name===c){c=d;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[r];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};It.Composite=rp;It.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};It.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};It.prototype.GetterByBindingType=[It.prototype._getValue_direct,It.prototype._getValue_array,It.prototype._getValue_arrayElement,It.prototype._getValue_toArray];It.prototype.SetterByBindingTypeAndVersioning=[[It.prototype._setValue_direct,It.prototype._setValue_direct_setNeedsUpdate,It.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[It.prototype._setValue_array,It.prototype._setValue_array_setNeedsUpdate,It.prototype._setValue_array_setMatrixWorldNeedsUpdate],[It.prototype._setValue_arrayElement,It.prototype._setValue_arrayElement_setNeedsUpdate,It.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[It.prototype._setValue_fromArray,It.prototype._setValue_fromArray_setNeedsUpdate,It.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var JT=new Float32Array(1);function Rp(n,e,t,i){let r=Y2(i);switch(t){case fp:return n*e;case mp:return n*e;case gp:return n*e*2;case Tu:return n*e/r.components*r.byteLength;case Au:return n*e/r.components*r.byteLength;case xp:return n*e*2/r.components*r.byteLength;case Eu:return n*e*2/r.components*r.byteLength;case pp:return n*e*3/r.components*r.byteLength;case On:return n*e*4/r.components*r.byteLength;case Ru:return n*e*4/r.components*r.byteLength;case oc:case ac:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case lc:case cc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case ku:case Pu:return Math.max(n,16)*Math.max(e,8)/4;case Cu:case Iu:return Math.max(n,8)*Math.max(e,8)/2;case Lu:case Du:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Nu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Bu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Uu:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Fu:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Ou:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case zu:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Hu:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Gu:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Vu:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Wu:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case qu:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Xu:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case $u:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Yu:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Ku:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case dc:case Zu:case ju:return Math.ceil(n/4)*Math.ceil(e/4)*16;case vp:case Ju:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Qu:case eh:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Y2(n){switch(n){case tr:case dp:return{byteLength:1,components:1};case wa:case up:case Ir:return{byteLength:2,components:1};case Mu:case Su:return{byteLength:2,components:4};case fs:case wu:case xi:return{byteLength:4,components:1};case hp:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"175"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="175");function q1(){let n=null,e=!1,t=null,i=null;function r(s,o){t(s,o),i=n.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function Z2(n){let e=new WeakMap;function t(a,l){let c=a.array,d=a.usage,u=c.byteLength,h=n.createBuffer();n.bindBuffer(l,h),n.bufferData(l,c,d),a.onUploadCallback();let p;if(c instanceof Float32Array)p=n.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=n.SHORT;else if(c instanceof Uint32Array)p=n.UNSIGNED_INT;else if(c instanceof Int32Array)p=n.INT;else if(c instanceof Int8Array)p=n.BYTE;else if(c instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:h,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,l,c){let d=l.array,u=l.updateRanges;if(n.bindBuffer(c,a),u.length===0)n.bufferSubData(c,0,d);else{u.sort((p,m)=>p.start-m.start);let h=0;for(let p=1;p<u.length;p++){let m=u[h],x=u[p];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++h,u[h]=x)}u.length=h+1;for(let p=0,m=u.length;p<m;p++){let x=u[p];n.bufferSubData(c,x.start*d.BYTES_PER_ELEMENT,d,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(n.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let d=e.get(a);(!d||d.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:r,remove:s,update:o}}var j2=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,J2=`#ifdef USE_ALPHAHASH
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
#endif`,Q2=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,e_=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,t_=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,n_=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,i_=`#ifdef USE_AOMAP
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
#endif`,r_=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,s_=`#ifdef USE_BATCHING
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
#endif`,o_=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,a_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,l_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,c_=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,d_=`#ifdef USE_IRIDESCENCE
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
#endif`,u_=`#ifdef USE_BUMPMAP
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
#endif`,h_=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,f_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,p_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,m_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,g_=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,x_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,v_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,b_=`#if defined( USE_COLOR_ALPHA )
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
#endif`,y_=`#define PI 3.141592653589793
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
} // validated`,__=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,w_=`vec3 transformedNormal = objectNormal;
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
#endif`,M_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,S_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,T_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,A_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,E_="gl_FragColor = linearToOutputTexel( gl_FragColor );",R_=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,C_=`#ifdef USE_ENVMAP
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
#endif`,k_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,I_=`#ifdef USE_ENVMAP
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
#endif`,P_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,L_=`#ifdef USE_ENVMAP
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
#endif`,D_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,N_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,B_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,U_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,F_=`#ifdef USE_GRADIENTMAP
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
}`,O_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,z_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,H_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,G_=`uniform bool receiveShadow;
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
#endif`,V_=`#ifdef USE_ENVMAP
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
#endif`,W_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,q_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,X_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,$_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Y_=`PhysicalMaterial material;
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
#endif`,K_=`struct PhysicalMaterial {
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
}`,Z_=`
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
#endif`,j_=`#if defined( RE_IndirectDiffuse )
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
#endif`,J_=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Q_=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ew=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,tw=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,nw=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,iw=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,rw=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,sw=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,ow=`#if defined( USE_POINTS_UV )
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
#endif`,aw=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,lw=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,cw=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,dw=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,uw=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,hw=`#ifdef USE_MORPHTARGETS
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
#endif`,fw=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,pw=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,mw=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,gw=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,xw=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,vw=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,bw=`#ifdef USE_NORMALMAP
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
#endif`,yw=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,_w=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ww=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Mw=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Sw=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Tw=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Aw=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ew=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Rw=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Cw=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,kw=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Iw=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Pw=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Lw=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Dw=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Nw=`float getShadowMask() {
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
}`,Bw=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Uw=`#ifdef USE_SKINNING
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
#endif`,Fw=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ow=`#ifdef USE_SKINNING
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
#endif`,zw=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Hw=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Gw=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Vw=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ww=`#ifdef USE_TRANSMISSION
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
#endif`,qw=`#ifdef USE_TRANSMISSION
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
#endif`,Xw=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$w=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Yw=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Kw=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Zw=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,jw=`uniform sampler2D t2D;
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
}`,Jw=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Qw=`#ifdef ENVMAP_TYPE_CUBE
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
}`,eM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,tM=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,nM=`#include <common>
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
}`,iM=`#if DEPTH_PACKING == 3200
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
}`,rM=`#define DISTANCE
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
}`,sM=`#define DISTANCE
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
}`,oM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,aM=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,lM=`uniform float scale;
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
}`,cM=`uniform vec3 diffuse;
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
}`,dM=`#include <common>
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
}`,uM=`uniform vec3 diffuse;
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
}`,hM=`#define LAMBERT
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
}`,fM=`#define LAMBERT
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
}`,pM=`#define MATCAP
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
}`,mM=`#define MATCAP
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
}`,gM=`#define NORMAL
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
}`,xM=`#define NORMAL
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
}`,vM=`#define PHONG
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
}`,bM=`#define PHONG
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
}`,yM=`#define STANDARD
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
}`,_M=`#define STANDARD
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
}`,wM=`#define TOON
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
}`,MM=`#define TOON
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
}`,SM=`uniform float size;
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
}`,TM=`uniform vec3 diffuse;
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
}`,AM=`#include <common>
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
}`,EM=`uniform vec3 color;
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
}`,RM=`uniform float rotation;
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
}`,CM=`uniform vec3 diffuse;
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
}`,dt={alphahash_fragment:j2,alphahash_pars_fragment:J2,alphamap_fragment:Q2,alphamap_pars_fragment:e_,alphatest_fragment:t_,alphatest_pars_fragment:n_,aomap_fragment:i_,aomap_pars_fragment:r_,batching_pars_vertex:s_,batching_vertex:o_,begin_vertex:a_,beginnormal_vertex:l_,bsdfs:c_,iridescence_fragment:d_,bumpmap_pars_fragment:u_,clipping_planes_fragment:h_,clipping_planes_pars_fragment:f_,clipping_planes_pars_vertex:p_,clipping_planes_vertex:m_,color_fragment:g_,color_pars_fragment:x_,color_pars_vertex:v_,color_vertex:b_,common:y_,cube_uv_reflection_fragment:__,defaultnormal_vertex:w_,displacementmap_pars_vertex:M_,displacementmap_vertex:S_,emissivemap_fragment:T_,emissivemap_pars_fragment:A_,colorspace_fragment:E_,colorspace_pars_fragment:R_,envmap_fragment:C_,envmap_common_pars_fragment:k_,envmap_pars_fragment:I_,envmap_pars_vertex:P_,envmap_physical_pars_fragment:V_,envmap_vertex:L_,fog_vertex:D_,fog_pars_vertex:N_,fog_fragment:B_,fog_pars_fragment:U_,gradientmap_pars_fragment:F_,lightmap_pars_fragment:O_,lights_lambert_fragment:z_,lights_lambert_pars_fragment:H_,lights_pars_begin:G_,lights_toon_fragment:W_,lights_toon_pars_fragment:q_,lights_phong_fragment:X_,lights_phong_pars_fragment:$_,lights_physical_fragment:Y_,lights_physical_pars_fragment:K_,lights_fragment_begin:Z_,lights_fragment_maps:j_,lights_fragment_end:J_,logdepthbuf_fragment:Q_,logdepthbuf_pars_fragment:ew,logdepthbuf_pars_vertex:tw,logdepthbuf_vertex:nw,map_fragment:iw,map_pars_fragment:rw,map_particle_fragment:sw,map_particle_pars_fragment:ow,metalnessmap_fragment:aw,metalnessmap_pars_fragment:lw,morphinstance_vertex:cw,morphcolor_vertex:dw,morphnormal_vertex:uw,morphtarget_pars_vertex:hw,morphtarget_vertex:fw,normal_fragment_begin:pw,normal_fragment_maps:mw,normal_pars_fragment:gw,normal_pars_vertex:xw,normal_vertex:vw,normalmap_pars_fragment:bw,clearcoat_normal_fragment_begin:yw,clearcoat_normal_fragment_maps:_w,clearcoat_pars_fragment:ww,iridescence_pars_fragment:Mw,opaque_fragment:Sw,packing:Tw,premultiplied_alpha_fragment:Aw,project_vertex:Ew,dithering_fragment:Rw,dithering_pars_fragment:Cw,roughnessmap_fragment:kw,roughnessmap_pars_fragment:Iw,shadowmap_pars_fragment:Pw,shadowmap_pars_vertex:Lw,shadowmap_vertex:Dw,shadowmask_pars_fragment:Nw,skinbase_vertex:Bw,skinning_pars_vertex:Uw,skinning_vertex:Fw,skinnormal_vertex:Ow,specularmap_fragment:zw,specularmap_pars_fragment:Hw,tonemapping_fragment:Gw,tonemapping_pars_fragment:Vw,transmission_fragment:Ww,transmission_pars_fragment:qw,uv_pars_fragment:Xw,uv_pars_vertex:$w,uv_vertex:Yw,worldpos_vertex:Kw,background_vert:Zw,background_frag:jw,backgroundCube_vert:Jw,backgroundCube_frag:Qw,cube_vert:eM,cube_frag:tM,depth_vert:nM,depth_frag:iM,distanceRGBA_vert:rM,distanceRGBA_frag:sM,equirect_vert:oM,equirect_frag:aM,linedashed_vert:lM,linedashed_frag:cM,meshbasic_vert:dM,meshbasic_frag:uM,meshlambert_vert:hM,meshlambert_frag:fM,meshmatcap_vert:pM,meshmatcap_frag:mM,meshnormal_vert:gM,meshnormal_frag:xM,meshphong_vert:vM,meshphong_frag:bM,meshphysical_vert:yM,meshphysical_frag:_M,meshtoon_vert:wM,meshtoon_frag:MM,points_vert:SM,points_frag:TM,shadow_vert:AM,shadow_frag:EM,sprite_vert:RM,sprite_frag:CM},Fe={common:{diffuse:{value:new qe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new at},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new at}},envmap:{envMap:{value:null},envMapRotation:{value:new at},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new at}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new at}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new at},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new at},normalScale:{value:new Me(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new at},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new at}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new at}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new at}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new qe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new qe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0},uvTransform:{value:new at}},sprite:{diffuse:{value:new qe(16777215)},opacity:{value:1},center:{value:new Me(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new at},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0}}},nr={basic:{uniforms:Cn([Fe.common,Fe.specularmap,Fe.envmap,Fe.aomap,Fe.lightmap,Fe.fog]),vertexShader:dt.meshbasic_vert,fragmentShader:dt.meshbasic_frag},lambert:{uniforms:Cn([Fe.common,Fe.specularmap,Fe.envmap,Fe.aomap,Fe.lightmap,Fe.emissivemap,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.fog,Fe.lights,{emissive:{value:new qe(0)}}]),vertexShader:dt.meshlambert_vert,fragmentShader:dt.meshlambert_frag},phong:{uniforms:Cn([Fe.common,Fe.specularmap,Fe.envmap,Fe.aomap,Fe.lightmap,Fe.emissivemap,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.fog,Fe.lights,{emissive:{value:new qe(0)},specular:{value:new qe(1118481)},shininess:{value:30}}]),vertexShader:dt.meshphong_vert,fragmentShader:dt.meshphong_frag},standard:{uniforms:Cn([Fe.common,Fe.envmap,Fe.aomap,Fe.lightmap,Fe.emissivemap,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.roughnessmap,Fe.metalnessmap,Fe.fog,Fe.lights,{emissive:{value:new qe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:dt.meshphysical_vert,fragmentShader:dt.meshphysical_frag},toon:{uniforms:Cn([Fe.common,Fe.aomap,Fe.lightmap,Fe.emissivemap,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.gradientmap,Fe.fog,Fe.lights,{emissive:{value:new qe(0)}}]),vertexShader:dt.meshtoon_vert,fragmentShader:dt.meshtoon_frag},matcap:{uniforms:Cn([Fe.common,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.fog,{matcap:{value:null}}]),vertexShader:dt.meshmatcap_vert,fragmentShader:dt.meshmatcap_frag},points:{uniforms:Cn([Fe.points,Fe.fog]),vertexShader:dt.points_vert,fragmentShader:dt.points_frag},dashed:{uniforms:Cn([Fe.common,Fe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:dt.linedashed_vert,fragmentShader:dt.linedashed_frag},depth:{uniforms:Cn([Fe.common,Fe.displacementmap]),vertexShader:dt.depth_vert,fragmentShader:dt.depth_frag},normal:{uniforms:Cn([Fe.common,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,{opacity:{value:1}}]),vertexShader:dt.meshnormal_vert,fragmentShader:dt.meshnormal_frag},sprite:{uniforms:Cn([Fe.sprite,Fe.fog]),vertexShader:dt.sprite_vert,fragmentShader:dt.sprite_frag},background:{uniforms:{uvTransform:{value:new at},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:dt.background_vert,fragmentShader:dt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new at}},vertexShader:dt.backgroundCube_vert,fragmentShader:dt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:dt.cube_vert,fragmentShader:dt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:dt.equirect_vert,fragmentShader:dt.equirect_frag},distanceRGBA:{uniforms:Cn([Fe.common,Fe.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:dt.distanceRGBA_vert,fragmentShader:dt.distanceRGBA_frag},shadow:{uniforms:Cn([Fe.lights,Fe.fog,{color:{value:new qe(0)},opacity:{value:1}}]),vertexShader:dt.shadow_vert,fragmentShader:dt.shadow_frag}};nr.physical={uniforms:Cn([nr.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new at},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new at},clearcoatNormalScale:{value:new Me(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new at},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new at},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new at},sheen:{value:0},sheenColor:{value:new qe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new at},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new at},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new at},transmissionSamplerSize:{value:new Me},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new at},attenuationDistance:{value:0},attenuationColor:{value:new qe(0)},specularColor:{value:new qe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new at},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new at},anisotropyVector:{value:new Me},anisotropyMap:{value:null},anisotropyMapTransform:{value:new at}}]),vertexShader:dt.meshphysical_vert,fragmentShader:dt.meshphysical_frag};var ih={r:0,b:0,g:0},co=new $n,kM=new ot;function IM(n,e,t,i,r,s,o){let a=new qe(0),l=s===!0?0:1,c,d,u=null,h=0,p=null;function m(v){let b=v.isScene===!0?v.background:null;return b&&b.isTexture&&(b=(v.backgroundBlurriness>0?t:e).get(b)),b}function x(v){let b=!1,w=m(v);w===null?f(a,l):w&&w.isColor&&(f(w,1),b=!0);let M=n.xr.getEnvironmentBlendMode();M==="additive"?i.buffers.color.setClear(0,0,0,1,o):M==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||b)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function g(v,b){let w=m(b);w&&(w.isCubeTexture||w.mapping===sc)?(d===void 0&&(d=new rt(new _n(1,1,1),new rn({name:"BackgroundCubeMaterial",uniforms:lo(nr.backgroundCube.uniforms),vertexShader:nr.backgroundCube.vertexShader,fragmentShader:nr.backgroundCube.fragmentShader,side:Mn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),d.geometry.deleteAttribute("normal"),d.geometry.deleteAttribute("uv"),d.onBeforeRender=function(M,T,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(d.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(d)),co.copy(b.backgroundRotation),co.x*=-1,co.y*=-1,co.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(co.y*=-1,co.z*=-1),d.material.uniforms.envMap.value=w,d.material.uniforms.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,d.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,d.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,d.material.uniforms.backgroundRotation.value.setFromMatrix4(kM.makeRotationFromEuler(co)),d.material.toneMapped=gt.getTransfer(w.colorSpace)!==Rt,(u!==w||h!==w.version||p!==n.toneMapping)&&(d.material.needsUpdate=!0,u=w,h=w.version,p=n.toneMapping),d.layers.enableAll(),v.unshift(d,d.geometry,d.material,0,0,null)):w&&w.isTexture&&(c===void 0&&(c=new rt(new un(2,2),new rn({name:"BackgroundMaterial",uniforms:lo(nr.background.uniforms),vertexShader:nr.background.vertexShader,fragmentShader:nr.background.fragmentShader,side:ki,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=w,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.toneMapped=gt.getTransfer(w.colorSpace)!==Rt,w.matrixAutoUpdate===!0&&w.updateMatrix(),c.material.uniforms.uvTransform.value.copy(w.matrix),(u!==w||h!==w.version||p!==n.toneMapping)&&(c.material.needsUpdate=!0,u=w,h=w.version,p=n.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null))}function f(v,b){v.getRGB(ih,Sp(n)),i.buffers.color.setClear(ih.r,ih.g,ih.b,b,o)}function y(){d!==void 0&&(d.geometry.dispose(),d.material.dispose(),d=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,b=1){a.set(v),l=b,f(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(v){l=v,f(a,l)},render:x,addToRenderList:g,dispose:y}}function PM(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=h(null),s=r,o=!1;function a(_,A,R,I,L){let O=!1,B=u(I,R,A);s!==B&&(s=B,c(s.object)),O=p(_,I,R,L),O&&m(_,I,R,L),L!==null&&e.update(L,n.ELEMENT_ARRAY_BUFFER),(O||o)&&(o=!1,b(_,A,R,I),L!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(L).buffer))}function l(){return n.createVertexArray()}function c(_){return n.bindVertexArray(_)}function d(_){return n.deleteVertexArray(_)}function u(_,A,R){let I=R.wireframe===!0,L=i[_.id];L===void 0&&(L={},i[_.id]=L);let O=L[A.id];O===void 0&&(O={},L[A.id]=O);let B=O[I];return B===void 0&&(B=h(l()),O[I]=B),B}function h(_){let A=[],R=[],I=[];for(let L=0;L<t;L++)A[L]=0,R[L]=0,I[L]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:A,enabledAttributes:R,attributeDivisors:I,object:_,attributes:{},index:null}}function p(_,A,R,I){let L=s.attributes,O=A.attributes,B=0,D=R.getAttributes();for(let P in D)if(D[P].location>=0){let V=L[P],q=O[P];if(q===void 0&&(P==="instanceMatrix"&&_.instanceMatrix&&(q=_.instanceMatrix),P==="instanceColor"&&_.instanceColor&&(q=_.instanceColor)),V===void 0||V.attribute!==q||q&&V.data!==q.data)return!0;B++}return s.attributesNum!==B||s.index!==I}function m(_,A,R,I){let L={},O=A.attributes,B=0,D=R.getAttributes();for(let P in D)if(D[P].location>=0){let V=O[P];V===void 0&&(P==="instanceMatrix"&&_.instanceMatrix&&(V=_.instanceMatrix),P==="instanceColor"&&_.instanceColor&&(V=_.instanceColor));let q={};q.attribute=V,V&&V.data&&(q.data=V.data),L[P]=q,B++}s.attributes=L,s.attributesNum=B,s.index=I}function x(){let _=s.newAttributes;for(let A=0,R=_.length;A<R;A++)_[A]=0}function g(_){f(_,0)}function f(_,A){let R=s.newAttributes,I=s.enabledAttributes,L=s.attributeDivisors;R[_]=1,I[_]===0&&(n.enableVertexAttribArray(_),I[_]=1),L[_]!==A&&(n.vertexAttribDivisor(_,A),L[_]=A)}function y(){let _=s.newAttributes,A=s.enabledAttributes;for(let R=0,I=A.length;R<I;R++)A[R]!==_[R]&&(n.disableVertexAttribArray(R),A[R]=0)}function v(_,A,R,I,L,O,B){B===!0?n.vertexAttribIPointer(_,A,R,L,O):n.vertexAttribPointer(_,A,R,I,L,O)}function b(_,A,R,I){x();let L=I.attributes,O=R.getAttributes(),B=A.defaultAttributeValues;for(let D in O){let P=O[D];if(P.location>=0){let G=L[D];if(G===void 0&&(D==="instanceMatrix"&&_.instanceMatrix&&(G=_.instanceMatrix),D==="instanceColor"&&_.instanceColor&&(G=_.instanceColor)),G!==void 0){let V=G.normalized,q=G.itemSize,te=e.get(G);if(te===void 0)continue;let ne=te.buffer,W=te.type,z=te.bytesPerElement,ee=W===n.INT||W===n.UNSIGNED_INT||G.gpuType===wu;if(G.isInterleavedBufferAttribute){let ie=G.data,ye=ie.stride,Pe=G.offset;if(ie.isInstancedInterleavedBuffer){for(let we=0;we<P.locationSize;we++)f(P.location+we,ie.meshPerAttribute);_.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=ie.meshPerAttribute*ie.count)}else for(let we=0;we<P.locationSize;we++)g(P.location+we);n.bindBuffer(n.ARRAY_BUFFER,ne);for(let we=0;we<P.locationSize;we++)v(P.location+we,q/P.locationSize,W,V,ye*z,(Pe+q/P.locationSize*we)*z,ee)}else{if(G.isInstancedBufferAttribute){for(let ie=0;ie<P.locationSize;ie++)f(P.location+ie,G.meshPerAttribute);_.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=G.meshPerAttribute*G.count)}else for(let ie=0;ie<P.locationSize;ie++)g(P.location+ie);n.bindBuffer(n.ARRAY_BUFFER,ne);for(let ie=0;ie<P.locationSize;ie++)v(P.location+ie,q/P.locationSize,W,V,q*z,q/P.locationSize*ie*z,ee)}}else if(B!==void 0){let V=B[D];if(V!==void 0)switch(V.length){case 2:n.vertexAttrib2fv(P.location,V);break;case 3:n.vertexAttrib3fv(P.location,V);break;case 4:n.vertexAttrib4fv(P.location,V);break;default:n.vertexAttrib1fv(P.location,V)}}}}y()}function w(){E();for(let _ in i){let A=i[_];for(let R in A){let I=A[R];for(let L in I)d(I[L].object),delete I[L];delete A[R]}delete i[_]}}function M(_){if(i[_.id]===void 0)return;let A=i[_.id];for(let R in A){let I=A[R];for(let L in I)d(I[L].object),delete I[L];delete A[R]}delete i[_.id]}function T(_){for(let A in i){let R=i[A];if(R[_.id]===void 0)continue;let I=R[_.id];for(let L in I)d(I[L].object),delete I[L];delete R[_.id]}}function E(){S(),o=!0,s!==r&&(s=r,c(s.object))}function S(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:E,resetDefaultState:S,dispose:w,releaseStatesOfGeometry:M,releaseStatesOfProgram:T,initAttributes:x,enableAttribute:g,disableUnusedAttributes:y}}function LM(n,e,t){let i;function r(c){i=c}function s(c,d){n.drawArrays(i,c,d),t.update(d,i,1)}function o(c,d,u){u!==0&&(n.drawArraysInstanced(i,c,d,u),t.update(d,i,u))}function a(c,d,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,d,0,u);let p=0;for(let m=0;m<u;m++)p+=d[m];t.update(p,i,1)}function l(c,d,u,h){if(u===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let m=0;m<c.length;m++)o(c[m],d[m],h[m]);else{p.multiDrawArraysInstancedWEBGL(i,c,0,d,0,h,0,u);let m=0;for(let x=0;x<u;x++)m+=d[x]*h[x];t.update(m,i,1)}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function DM(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let T=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(T){return!(T!==On&&i.convert(T)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(T){let E=T===Ir&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(T!==tr&&i.convert(T)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==xi&&!E)}function l(T){if(T==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",d=l(c);d!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",d,"instead."),c=d);let u=t.logarithmicDepthBuffer===!0,h=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),f=n.getParameter(n.MAX_VERTEX_ATTRIBS),y=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),v=n.getParameter(n.MAX_VARYING_VECTORS),b=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),w=m>0,M=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:h,maxTextures:p,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:g,maxAttributes:f,maxVertexUniforms:y,maxVaryings:v,maxFragmentUniforms:b,vertexTextures:w,maxSamples:M}}function NM(n){let e=this,t=null,i=0,r=!1,s=!1,o=new qi,a=new at,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,h){let p=u.length!==0||h||i!==0||r;return r=h,i=u.length,p},this.beginShadows=function(){s=!0,d(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,h){t=d(u,h,0)},this.setState=function(u,h,p){let m=u.clippingPlanes,x=u.clipIntersection,g=u.clipShadows,f=n.get(u);if(!r||m===null||m.length===0||s&&!g)s?d(null):c();else{let y=s?0:i,v=y*4,b=f.clippingState||null;l.value=b,b=d(m,h,v,p);for(let w=0;w!==v;++w)b[w]=t[w];f.clippingState=b,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function d(u,h,p,m){let x=u!==null?u.length:0,g=null;if(x!==0){if(g=l.value,m!==!0||g===null){let f=p+x*4,y=h.matrixWorldInverse;a.getNormalMatrix(y),(g===null||g.length<f)&&(g=new Float32Array(f));for(let v=0,b=p;v!==x;++v,b+=4)o.copy(u[v]).applyMatrix4(y,a),o.normal.toArray(g,b),g[b+3]=o.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,g}}function BM(n){let e=new WeakMap;function t(o,a){return a===ya?o.mapping=so:a===yu&&(o.mapping=oo),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===ya||a===yu)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Kd(l.height);return c.fromEquirectangularTexture(n,o),e.set(o,c),o.addEventListener("dispose",r),t(c.texture,o.mapping)}else return null}}return o}function r(o){let a=o.target;a.removeEventListener("dispose",r);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function s(){e=new WeakMap}return{get:i,dispose:s}}var Ea=4,w1=[.125,.215,.35,.446,.526,.582],fo=20,Cp=new ri,M1=new qe,kp=null,Ip=0,Pp=0,Lp=!1,ho=(1+Math.sqrt(5))/2,Aa=1/ho,S1=[new H(-ho,Aa,0),new H(ho,Aa,0),new H(-Aa,0,ho),new H(Aa,0,ho),new H(0,ho,-Aa),new H(0,ho,Aa),new H(-1,1,-1),new H(1,1,-1),new H(-1,1,1),new H(1,1,1)],UM=new H,Ca=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,r=100,s={}){let{size:o=256,position:a=UM}=s;kp=this._renderer.getRenderTarget(),Ip=this._renderer.getActiveCubeFace(),Pp=this._renderer.getActiveMipmapLevel(),Lp=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,i,r,l,a),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=E1(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=A1(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(kp,Ip,Pp),this._renderer.xr.enabled=Lp,e.scissorTest=!1,rh(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===so||e.mapping===oo?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),kp=this._renderer.getRenderTarget(),Ip=this._renderer.getActiveCubeFace(),Pp=this._renderer.getActiveMipmapLevel(),Lp=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Un,minFilter:Un,generateMipmaps:!1,type:Ir,format:On,colorSpace:yn,depthBuffer:!1},r=T1(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=T1(e,t,i);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=FM(s)),this._blurMaterial=OM(s,e,t)}return r}_compileMaterial(e){let t=new rt(this._lodPlanes[0],e);this._renderer.compile(t,Cp)}_sceneToCubeUV(e,t,i,r,s){let l=new Jt(90,1,t,i),c=[1,-1,1,1,1,1],d=[1,1,1,-1,-1,-1],u=this._renderer,h=u.autoClear,p=u.toneMapping;u.getClearColor(M1),u.toneMapping=kr,u.autoClear=!1;let m=new xt({name:"PMREM.Background",side:Mn,depthWrite:!1,depthTest:!1}),x=new rt(new _n,m),g=!1,f=e.background;f?f.isColor&&(m.color.copy(f),e.background=null,g=!0):(m.color.copy(M1),g=!0);for(let y=0;y<6;y++){let v=y%3;v===0?(l.up.set(0,c[y],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x+d[y],s.y,s.z)):v===1?(l.up.set(0,0,c[y]),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y+d[y],s.z)):(l.up.set(0,c[y],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y,s.z+d[y]));let b=this._cubeSize;rh(r,v*b,y>2?b:0,b,b),u.setRenderTarget(r),g&&u.render(x,l),u.render(e,l)}x.geometry.dispose(),x.material.dispose(),u.toneMapping=p,u.autoClear=h,e.background=f}_textureToCubeUV(e,t){let i=this._renderer,r=e.mapping===so||e.mapping===oo;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=E1()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=A1());let s=r?this._cubemapMaterial:this._equirectMaterial,o=new rt(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=e;let l=this._cubeSize;rh(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(o,Cp)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let s=1;s<r;s++){let o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=S1[(r-s-1)%S1.length];this._blur(e,s-1,s,o,a)}t.autoClear=i}_blur(e,t,i,r,s){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,r,"latitudinal",s),this._halfBlur(o,e,i,i,r,"longitudinal",s)}_halfBlur(e,t,i,r,s,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let d=3,u=new rt(this._lodPlanes[r],c),h=c.uniforms,p=this._sizeLods[i]-1,m=isFinite(s)?Math.PI/(2*p):2*Math.PI/(2*fo-1),x=s/m,g=isFinite(s)?1+Math.floor(d*x):fo;g>fo&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${fo}`);let f=[],y=0;for(let T=0;T<fo;++T){let E=T/x,S=Math.exp(-E*E/2);f.push(S),T===0?y+=S:T<g&&(y+=2*S)}for(let T=0;T<f.length;T++)f[T]=f[T]/y;h.envMap.value=e.texture,h.samples.value=g,h.weights.value=f,h.latitudinal.value=o==="latitudinal",a&&(h.poleAxis.value=a);let{_lodMax:v}=this;h.dTheta.value=m,h.mipInt.value=v-i;let b=this._sizeLods[r],w=3*b*(r>v-Ea?r-v+Ea:0),M=4*(this._cubeSize-b);rh(t,w,M,3*b,2*b),l.setRenderTarget(t),l.render(u,Cp)}};function FM(n){let e=[],t=[],i=[],r=n,s=n-Ea+1+w1.length;for(let o=0;o<s;o++){let a=Math.pow(2,r);t.push(a);let l=1/a;o>n-Ea?l=w1[o-n+Ea-1]:o===0&&(l=0),i.push(l);let c=1/(a-2),d=-c,u=1+c,h=[d,d,u,d,u,u,d,d,u,u,d,u],p=6,m=6,x=3,g=2,f=1,y=new Float32Array(x*m*p),v=new Float32Array(g*m*p),b=new Float32Array(f*m*p);for(let M=0;M<p;M++){let T=M%3*2/3-1,E=M>2?0:-1,S=[T,E,0,T+2/3,E,0,T+2/3,E+1,0,T,E,0,T+2/3,E+1,0,T,E+1,0];y.set(S,x*m*M),v.set(h,g*m*M);let _=[M,M,M,M,M,M];b.set(_,f*m*M)}let w=new ct;w.setAttribute("position",new zt(y,x)),w.setAttribute("uv",new zt(v,g)),w.setAttribute("faceIndex",new zt(b,f)),e.push(w),r>Ea&&r--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function T1(n,e,t){let i=new qn(n,e,t);return i.texture.mapping=sc,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function rh(n,e,t,i,r){n.viewport.set(e,t,i,r),n.scissor.set(e,t,i,r)}function OM(n,e,t){let i=new Float32Array(fo),r=new H(0,1,0);return new rn({name:"SphericalGaussianBlur",defines:{n:fo,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Vp(),fragmentShader:`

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
		`,blending:Rr,depthTest:!1,depthWrite:!1})}function A1(){return new rn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Vp(),fragmentShader:`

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
		`,blending:Rr,depthTest:!1,depthWrite:!1})}function E1(){return new rn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Vp(),fragmentShader:`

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
	`}function zM(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){let l=a.mapping,c=l===ya||l===yu,d=l===so||l===oo;if(c||d){let u=e.get(a),h=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==h)return t===null&&(t=new Ca(n)),u=c?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{let p=a.image;return c&&p&&p.height>0||d&&p&&r(p)?(t===null&&(t=new Ca(n)),u=c?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",s),u.texture):null}}}return a}function r(a){let l=0,c=6;for(let d=0;d<c;d++)a[d]!==void 0&&l++;return l===c}function s(a){let l=a.target;l.removeEventListener("dispose",s);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function HM(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let r;switch(i){case"WEBGL_depth_texture":r=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=n.getExtension(i)}return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let r=t(i);return r===null&&hc("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function GM(n,e,t,i){let r={},s=new WeakMap;function o(u){let h=u.target;h.index!==null&&e.remove(h.index);for(let m in h.attributes)e.remove(h.attributes[m]);h.removeEventListener("dispose",o),delete r[h.id];let p=s.get(h);p&&(e.remove(p),s.delete(h)),i.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,t.memory.geometries--}function a(u,h){return r[h.id]===!0||(h.addEventListener("dispose",o),r[h.id]=!0,t.memory.geometries++),h}function l(u){let h=u.attributes;for(let p in h)e.update(h[p],n.ARRAY_BUFFER)}function c(u){let h=[],p=u.index,m=u.attributes.position,x=0;if(p!==null){let y=p.array;x=p.version;for(let v=0,b=y.length;v<b;v+=3){let w=y[v+0],M=y[v+1],T=y[v+2];h.push(w,M,M,T,T,w)}}else if(m!==void 0){let y=m.array;x=m.version;for(let v=0,b=y.length/3-1;v<b;v+=3){let w=v+0,M=v+1,T=v+2;h.push(w,M,M,T,T,w)}}else return;let g=new(Mp(h)?Cl:Rl)(h,1);g.version=x;let f=s.get(u);f&&e.remove(f),s.set(u,g)}function d(u){let h=s.get(u);if(h){let p=u.index;p!==null&&h.version<p.version&&c(u)}else c(u);return s.get(u)}return{get:a,update:l,getWireframeAttribute:d}}function VM(n,e,t){let i;function r(h){i=h}let s,o;function a(h){s=h.type,o=h.bytesPerElement}function l(h,p){n.drawElements(i,p,s,h*o),t.update(p,i,1)}function c(h,p,m){m!==0&&(n.drawElementsInstanced(i,p,s,h*o,m),t.update(p,i,m))}function d(h,p,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,s,h,0,m);let g=0;for(let f=0;f<m;f++)g+=p[f];t.update(g,i,1)}function u(h,p,m,x){if(m===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let f=0;f<h.length;f++)c(h[f]/o,p[f],x[f]);else{g.multiDrawElementsInstancedWEBGL(i,p,0,s,h,0,x,0,m);let f=0;for(let y=0;y<m;y++)f+=p[y]*x[y];t.update(f,i,1)}}this.setMode=r,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=d,this.renderMultiDrawInstances=u}function WM(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(s/3);break;case n.LINES:t.lines+=a*(s/2);break;case n.LINE_STRIP:t.lines+=a*(s-1);break;case n.LINE_LOOP:t.lines+=a*s;break;case n.POINTS:t.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function qM(n,e,t){let i=new WeakMap,r=new _t;function s(o,a,l){let c=o.morphTargetInfluences,d=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=d!==void 0?d.length:0,h=i.get(a);if(h===void 0||h.count!==u){let S=function(){T.dispose(),i.delete(a),a.removeEventListener("dispose",S)};h!==void 0&&h.texture.dispose();let p=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],f=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],v=0;p===!0&&(v=1),m===!0&&(v=2),x===!0&&(v=3);let b=a.attributes.position.count*v,w=1;b>e.maxTextureSize&&(w=Math.ceil(b/e.maxTextureSize),b=e.maxTextureSize);let M=new Float32Array(b*w*4*u),T=new Tl(M,b,w,u);T.type=xi,T.needsUpdate=!0;let E=v*4;for(let _=0;_<u;_++){let A=g[_],R=f[_],I=y[_],L=b*w*4*_;for(let O=0;O<A.count;O++){let B=O*E;p===!0&&(r.fromBufferAttribute(A,O),M[L+B+0]=r.x,M[L+B+1]=r.y,M[L+B+2]=r.z,M[L+B+3]=0),m===!0&&(r.fromBufferAttribute(R,O),M[L+B+4]=r.x,M[L+B+5]=r.y,M[L+B+6]=r.z,M[L+B+7]=0),x===!0&&(r.fromBufferAttribute(I,O),M[L+B+8]=r.x,M[L+B+9]=r.y,M[L+B+10]=r.z,M[L+B+11]=I.itemSize===4?r.w:1)}}h={count:u,texture:T,size:new Me(b,w)},i.set(a,h),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let p=0;for(let x=0;x<c.length;x++)p+=c[x];let m=a.morphTargetsRelative?1:1-p;l.getUniforms().setValue(n,"morphTargetBaseInfluence",m),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",h.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",h.size)}return{update:s}}function XM(n,e,t,i){let r=new WeakMap;function s(l){let c=i.render.frame,d=l.geometry,u=e.get(l,d);if(r.get(u)!==c&&(e.update(u),r.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),r.get(l)!==c&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){let h=l.skeleton;r.get(h)!==c&&(h.update(),r.set(h,c))}return u}function o(){r=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:s,dispose:o}}var X1=new $t,R1=new eo(1,1),$1=new Tl,Y1=new $d,K1=new Il,C1=[],k1=[],I1=new Float32Array(16),P1=new Float32Array(9),L1=new Float32Array(4);function Ia(n,e,t){let i=n[0];if(i<=0||i>0)return n;let r=e*t,s=C1[r];if(s===void 0&&(s=new Float32Array(r),C1[r]=s),e!==0){i.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(s,a)}return s}function sn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function on(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function oh(n,e){let t=k1[e];t===void 0&&(t=new Int32Array(e),k1[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function $M(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function YM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(sn(t,e))return;n.uniform2fv(this.addr,e),on(t,e)}}function KM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(sn(t,e))return;n.uniform3fv(this.addr,e),on(t,e)}}function ZM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(sn(t,e))return;n.uniform4fv(this.addr,e),on(t,e)}}function jM(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(sn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),on(t,e)}else{if(sn(t,i))return;L1.set(i),n.uniformMatrix2fv(this.addr,!1,L1),on(t,i)}}function JM(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(sn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),on(t,e)}else{if(sn(t,i))return;P1.set(i),n.uniformMatrix3fv(this.addr,!1,P1),on(t,i)}}function QM(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(sn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),on(t,e)}else{if(sn(t,i))return;I1.set(i),n.uniformMatrix4fv(this.addr,!1,I1),on(t,i)}}function e3(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function t3(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(sn(t,e))return;n.uniform2iv(this.addr,e),on(t,e)}}function n3(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(sn(t,e))return;n.uniform3iv(this.addr,e),on(t,e)}}function i3(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(sn(t,e))return;n.uniform4iv(this.addr,e),on(t,e)}}function r3(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function s3(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(sn(t,e))return;n.uniform2uiv(this.addr,e),on(t,e)}}function o3(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(sn(t,e))return;n.uniform3uiv(this.addr,e),on(t,e)}}function a3(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(sn(t,e))return;n.uniform4uiv(this.addr,e),on(t,e)}}function l3(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?(R1.compareFunction=yp,s=R1):s=X1,t.setTexture2D(e||s,r)}function c3(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||Y1,r)}function d3(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTextureCube(e||K1,r)}function u3(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||$1,r)}function h3(n){switch(n){case 5126:return $M;case 35664:return YM;case 35665:return KM;case 35666:return ZM;case 35674:return jM;case 35675:return JM;case 35676:return QM;case 5124:case 35670:return e3;case 35667:case 35671:return t3;case 35668:case 35672:return n3;case 35669:case 35673:return i3;case 5125:return r3;case 36294:return s3;case 36295:return o3;case 36296:return a3;case 35678:case 36198:case 36298:case 36306:case 35682:return l3;case 35679:case 36299:case 36307:return c3;case 35680:case 36300:case 36308:case 36293:return d3;case 36289:case 36303:case 36311:case 36292:return u3}}function f3(n,e){n.uniform1fv(this.addr,e)}function p3(n,e){let t=Ia(e,this.size,2);n.uniform2fv(this.addr,t)}function m3(n,e){let t=Ia(e,this.size,3);n.uniform3fv(this.addr,t)}function g3(n,e){let t=Ia(e,this.size,4);n.uniform4fv(this.addr,t)}function x3(n,e){let t=Ia(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function v3(n,e){let t=Ia(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function b3(n,e){let t=Ia(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function y3(n,e){n.uniform1iv(this.addr,e)}function _3(n,e){n.uniform2iv(this.addr,e)}function w3(n,e){n.uniform3iv(this.addr,e)}function M3(n,e){n.uniform4iv(this.addr,e)}function S3(n,e){n.uniform1uiv(this.addr,e)}function T3(n,e){n.uniform2uiv(this.addr,e)}function A3(n,e){n.uniform3uiv(this.addr,e)}function E3(n,e){n.uniform4uiv(this.addr,e)}function R3(n,e,t){let i=this.cache,r=e.length,s=oh(t,r);sn(i,s)||(n.uniform1iv(this.addr,s),on(i,s));for(let o=0;o!==r;++o)t.setTexture2D(e[o]||X1,s[o])}function C3(n,e,t){let i=this.cache,r=e.length,s=oh(t,r);sn(i,s)||(n.uniform1iv(this.addr,s),on(i,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||Y1,s[o])}function k3(n,e,t){let i=this.cache,r=e.length,s=oh(t,r);sn(i,s)||(n.uniform1iv(this.addr,s),on(i,s));for(let o=0;o!==r;++o)t.setTextureCube(e[o]||K1,s[o])}function I3(n,e,t){let i=this.cache,r=e.length,s=oh(t,r);sn(i,s)||(n.uniform1iv(this.addr,s),on(i,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||$1,s[o])}function P3(n){switch(n){case 5126:return f3;case 35664:return p3;case 35665:return m3;case 35666:return g3;case 35674:return x3;case 35675:return v3;case 35676:return b3;case 5124:case 35670:return y3;case 35667:case 35671:return _3;case 35668:case 35672:return w3;case 35669:case 35673:return M3;case 5125:return S3;case 36294:return T3;case 36295:return A3;case 36296:return E3;case 35678:case 36198:case 36298:case 36306:case 35682:return R3;case 35679:case 36299:case 36307:return C3;case 35680:case 36300:case 36308:case 36293:return k3;case 36289:case 36303:case 36311:case 36292:return I3}}var Np=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=h3(t.type)}},Bp=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=P3(t.type)}},Up=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let r=this.seq;for(let s=0,o=r.length;s!==o;++s){let a=r[s];a.setValue(e,t[a.id],i)}}},Dp=/(\w+)(\])?(\[|\.)?/g;function D1(n,e){n.seq.push(e),n.map[e.id]=e}function L3(n,e,t){let i=n.name,r=i.length;for(Dp.lastIndex=0;;){let s=Dp.exec(i),o=Dp.lastIndex,a=s[1],l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===r){D1(t,c===void 0?new Np(a,n,e):new Bp(a,n,e));break}else{let u=t.map[a];u===void 0&&(u=new Up(a),D1(t,u)),t=u}}}var Ra=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){let s=e.getActiveUniform(t,r),o=e.getUniformLocation(t,s.name);L3(s,o,this)}}setValue(e,t,i,r){let s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){let r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,o=t.length;s!==o;++s){let a=t[s],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,r)}}static seqWithValue(e,t){let i=[];for(let r=0,s=e.length;r!==s;++r){let o=e[r];o.id in t&&i.push(o)}return i}};function N1(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var D3=37297,N3=0;function B3(n,e){let t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}var B1=new at;function U3(n){gt._getMatrix(B1,gt.workingColorSpace,n);let e=`mat3( ${B1.elements.map(t=>t.toFixed(4))} )`;switch(gt.getTransfer(n)){case Ml:return[e,"LinearTransferOETF"];case Rt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function U1(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=n.getShaderInfoLog(e).trim();if(i&&r==="")return"";let s=/ERROR: 0:(\d+)/.exec(r);if(s){let o=parseInt(s[1]);return t.toUpperCase()+`

`+r+`

`+B3(n.getShaderSource(e),o)}else return r}function F3(n,e){let t=U3(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function O3(n,e){let t;switch(e){case qg:t="Linear";break;case Xg:t="Reinhard";break;case $g:t="Cineon";break;case Yg:t="ACESFilmic";break;case Zg:t="AgX";break;case jg:t="Neutral";break;case Kg:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var sh=new H;function z3(){gt.getLuminanceCoefficients(sh);let n=sh.x.toFixed(4),e=sh.y.toFixed(4),t=sh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function H3(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(fc).join(`
`)}function G3(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function V3(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){let s=n.getActiveAttrib(e,r),o=s.name,a=1;s.type===n.FLOAT_MAT2&&(a=2),s.type===n.FLOAT_MAT3&&(a=3),s.type===n.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function fc(n){return n!==""}function F1(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function O1(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var W3=/^[ \t]*#include +<([\w\d./]+)>/gm;function Fp(n){return n.replace(W3,X3)}var q3=new Map;function X3(n,e){let t=dt[e];if(t===void 0){let i=q3.get(e);if(i!==void 0)t=dt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Fp(t)}var $3=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function z1(n){return n.replace($3,Y3)}function Y3(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function H1(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function K3(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===op?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===Sg?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===er&&(e="SHADOWMAP_TYPE_VSM"),e}function Z3(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case so:case oo:e="ENVMAP_TYPE_CUBE";break;case sc:e="ENVMAP_TYPE_CUBE_UV";break}return e}function j3(n){let e="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===oo&&(e="ENVMAP_MODE_REFRACTION"),e}function J3(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case bu:e="ENVMAP_BLENDING_MULTIPLY";break;case Vg:e="ENVMAP_BLENDING_MIX";break;case Wg:e="ENVMAP_BLENDING_ADD";break}return e}function Q3(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function eS(n,e,t,i){let r=n.getContext(),s=t.defines,o=t.vertexShader,a=t.fragmentShader,l=K3(t),c=Z3(t),d=j3(t),u=J3(t),h=Q3(t),p=H3(t),m=G3(s),x=r.createProgram(),g,f,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(fc).join(`
`),g.length>0&&(g+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(fc).join(`
`),f.length>0&&(f+=`
`)):(g=[H1(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+d:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(fc).join(`
`),f=[H1(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+d:"",t.envMap?"#define "+u:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==kr?"#define TONE_MAPPING":"",t.toneMapping!==kr?dt.tonemapping_pars_fragment:"",t.toneMapping!==kr?O3("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",dt.colorspace_pars_fragment,F3("linearToOutputTexel",t.outputColorSpace),z3(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(fc).join(`
`)),o=Fp(o),o=F1(o,t),o=O1(o,t),a=Fp(a),a=F1(a,t),a=O1(a,t),o=z1(o),a=z1(a),t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,g=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,f=["#define varying in",t.glslVersion===_p?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===_p?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let v=y+g+o,b=y+f+a,w=N1(r,r.VERTEX_SHADER,v),M=N1(r,r.FRAGMENT_SHADER,b);r.attachShader(x,w),r.attachShader(x,M),t.index0AttributeName!==void 0?r.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(x,0,"position"),r.linkProgram(x);function T(A){if(n.debug.checkShaderErrors){let R=r.getProgramInfoLog(x).trim(),I=r.getShaderInfoLog(w).trim(),L=r.getShaderInfoLog(M).trim(),O=!0,B=!0;if(r.getProgramParameter(x,r.LINK_STATUS)===!1)if(O=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,x,w,M);else{let D=U1(r,w,"vertex"),P=U1(r,M,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(x,r.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+R+`
`+D+`
`+P)}else R!==""?console.warn("THREE.WebGLProgram: Program Info Log:",R):(I===""||L==="")&&(B=!1);B&&(A.diagnostics={runnable:O,programLog:R,vertexShader:{log:I,prefix:g},fragmentShader:{log:L,prefix:f}})}r.deleteShader(w),r.deleteShader(M),E=new Ra(r,x),S=V3(r,x)}let E;this.getUniforms=function(){return E===void 0&&T(this),E};let S;this.getAttributes=function(){return S===void 0&&T(this),S};let _=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return _===!1&&(_=r.getProgramParameter(x,D3)),_},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=N3++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=w,this.fragmentShader=M,this}var tS=0,Op=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new zp(e),t.set(e,i)),i}},zp=class{constructor(e){this.id=tS++,this.code=e,this.usedTimes=0}};function nS(n,e,t,i,r,s,o){let a=new Al,l=new Op,c=new Set,d=[],u=r.logarithmicDepthBuffer,h=r.vertexTextures,p=r.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(S){return c.add(S),S===0?"uv":`uv${S}`}function g(S,_,A,R,I){let L=R.fog,O=I.geometry,B=S.isMeshStandardMaterial?R.environment:null,D=(S.isMeshStandardMaterial?t:e).get(S.envMap||B),P=D&&D.mapping===sc?D.image.height:null,G=m[S.type];S.precision!==null&&(p=r.getMaxPrecision(S.precision),p!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",p,"instead."));let V=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,q=V!==void 0?V.length:0,te=0;O.morphAttributes.position!==void 0&&(te=1),O.morphAttributes.normal!==void 0&&(te=2),O.morphAttributes.color!==void 0&&(te=3);let ne,W,z,ee;if(G){let ut=nr[G];ne=ut.vertexShader,W=ut.fragmentShader}else ne=S.vertexShader,W=S.fragmentShader,l.update(S),z=l.getVertexShaderID(S),ee=l.getFragmentShaderID(S);let ie=n.getRenderTarget(),ye=n.state.buffers.depth.getReversed(),Pe=I.isInstancedMesh===!0,we=I.isBatchedMesh===!0,Se=!!S.map,Ce=!!S.matcap,X=!!D,k=!!S.aoMap,de=!!S.lightMap,Y=!!S.bumpMap,K=!!S.normalMap,Z=!!S.displacementMap,oe=!!S.emissiveMap,ae=!!S.metalnessMap,N=!!S.roughnessMap,C=S.anisotropy>0,J=S.clearcoat>0,le=S.dispersion>0,F=S.iridescence>0,$=S.sheen>0,he=S.transmission>0,fe=C&&!!S.anisotropyMap,me=J&&!!S.clearcoatMap,ke=J&&!!S.clearcoatNormalMap,pe=J&&!!S.clearcoatRoughnessMap,Ae=F&&!!S.iridescenceMap,Re=F&&!!S.iridescenceThicknessMap,Te=$&&!!S.sheenColorMap,be=$&&!!S.sheenRoughnessMap,Ke=!!S.specularMap,Ye=!!S.specularColorMap,st=!!S.specularIntensityMap,Q=he&&!!S.transmissionMap,Le=he&&!!S.thicknessMap,ge=!!S.gradientMap,_e=!!S.alphaMap,Ue=S.alphaTest>0,De=!!S.alphaHash,et=!!S.extensions,kt=kr;S.toneMapped&&(ie===null||ie.isXRRenderTarget===!0)&&(kt=n.toneMapping);let Ht={shaderID:G,shaderType:S.type,shaderName:S.name,vertexShader:ne,fragmentShader:W,defines:S.defines,customVertexShaderID:z,customFragmentShaderID:ee,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:p,batching:we,batchingColor:we&&I._colorsTexture!==null,instancing:Pe,instancingColor:Pe&&I.instanceColor!==null,instancingMorph:Pe&&I.morphTexture!==null,supportsVertexTextures:h,outputColorSpace:ie===null?n.outputColorSpace:ie.isXRRenderTarget===!0?ie.texture.colorSpace:yn,alphaToCoverage:!!S.alphaToCoverage,map:Se,matcap:Ce,envMap:X,envMapMode:X&&D.mapping,envMapCubeUVHeight:P,aoMap:k,lightMap:de,bumpMap:Y,normalMap:K,displacementMap:h&&Z,emissiveMap:oe,normalMapObjectSpace:K&&S.normalMapType===n1,normalMapTangentSpace:K&&S.normalMapType===th,metalnessMap:ae,roughnessMap:N,anisotropy:C,anisotropyMap:fe,clearcoat:J,clearcoatMap:me,clearcoatNormalMap:ke,clearcoatRoughnessMap:pe,dispersion:le,iridescence:F,iridescenceMap:Ae,iridescenceThicknessMap:Re,sheen:$,sheenColorMap:Te,sheenRoughnessMap:be,specularMap:Ke,specularColorMap:Ye,specularIntensityMap:st,transmission:he,transmissionMap:Q,thicknessMap:Le,gradientMap:ge,opaque:S.transparent===!1&&S.blending===Vs&&S.alphaToCoverage===!1,alphaMap:_e,alphaTest:Ue,alphaHash:De,combine:S.combine,mapUv:Se&&x(S.map.channel),aoMapUv:k&&x(S.aoMap.channel),lightMapUv:de&&x(S.lightMap.channel),bumpMapUv:Y&&x(S.bumpMap.channel),normalMapUv:K&&x(S.normalMap.channel),displacementMapUv:Z&&x(S.displacementMap.channel),emissiveMapUv:oe&&x(S.emissiveMap.channel),metalnessMapUv:ae&&x(S.metalnessMap.channel),roughnessMapUv:N&&x(S.roughnessMap.channel),anisotropyMapUv:fe&&x(S.anisotropyMap.channel),clearcoatMapUv:me&&x(S.clearcoatMap.channel),clearcoatNormalMapUv:ke&&x(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:pe&&x(S.clearcoatRoughnessMap.channel),iridescenceMapUv:Ae&&x(S.iridescenceMap.channel),iridescenceThicknessMapUv:Re&&x(S.iridescenceThicknessMap.channel),sheenColorMapUv:Te&&x(S.sheenColorMap.channel),sheenRoughnessMapUv:be&&x(S.sheenRoughnessMap.channel),specularMapUv:Ke&&x(S.specularMap.channel),specularColorMapUv:Ye&&x(S.specularColorMap.channel),specularIntensityMapUv:st&&x(S.specularIntensityMap.channel),transmissionMapUv:Q&&x(S.transmissionMap.channel),thicknessMapUv:Le&&x(S.thicknessMap.channel),alphaMapUv:_e&&x(S.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(K||C),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!O.attributes.uv&&(Se||_e),fog:!!L,useFog:S.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:ye,skinning:I.isSkinnedMesh===!0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:q,morphTextureStride:te,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:n.shadowMap.enabled&&A.length>0,shadowMapType:n.shadowMap.type,toneMapping:kt,decodeVideoTexture:Se&&S.map.isVideoTexture===!0&&gt.getTransfer(S.map.colorSpace)===Rt,decodeVideoTextureEmissive:oe&&S.emissiveMap.isVideoTexture===!0&&gt.getTransfer(S.emissiveMap.colorSpace)===Rt,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===Dt,flipSided:S.side===Mn,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:et&&S.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(et&&S.extensions.multiDraw===!0||we)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return Ht.vertexUv1s=c.has(1),Ht.vertexUv2s=c.has(2),Ht.vertexUv3s=c.has(3),c.clear(),Ht}function f(S){let _=[];if(S.shaderID?_.push(S.shaderID):(_.push(S.customVertexShaderID),_.push(S.customFragmentShaderID)),S.defines!==void 0)for(let A in S.defines)_.push(A),_.push(S.defines[A]);return S.isRawShaderMaterial===!1&&(y(_,S),v(_,S),_.push(n.outputColorSpace)),_.push(S.customProgramCacheKey),_.join()}function y(S,_){S.push(_.precision),S.push(_.outputColorSpace),S.push(_.envMapMode),S.push(_.envMapCubeUVHeight),S.push(_.mapUv),S.push(_.alphaMapUv),S.push(_.lightMapUv),S.push(_.aoMapUv),S.push(_.bumpMapUv),S.push(_.normalMapUv),S.push(_.displacementMapUv),S.push(_.emissiveMapUv),S.push(_.metalnessMapUv),S.push(_.roughnessMapUv),S.push(_.anisotropyMapUv),S.push(_.clearcoatMapUv),S.push(_.clearcoatNormalMapUv),S.push(_.clearcoatRoughnessMapUv),S.push(_.iridescenceMapUv),S.push(_.iridescenceThicknessMapUv),S.push(_.sheenColorMapUv),S.push(_.sheenRoughnessMapUv),S.push(_.specularMapUv),S.push(_.specularColorMapUv),S.push(_.specularIntensityMapUv),S.push(_.transmissionMapUv),S.push(_.thicknessMapUv),S.push(_.combine),S.push(_.fogExp2),S.push(_.sizeAttenuation),S.push(_.morphTargetsCount),S.push(_.morphAttributeCount),S.push(_.numDirLights),S.push(_.numPointLights),S.push(_.numSpotLights),S.push(_.numSpotLightMaps),S.push(_.numHemiLights),S.push(_.numRectAreaLights),S.push(_.numDirLightShadows),S.push(_.numPointLightShadows),S.push(_.numSpotLightShadows),S.push(_.numSpotLightShadowsWithMaps),S.push(_.numLightProbes),S.push(_.shadowMapType),S.push(_.toneMapping),S.push(_.numClippingPlanes),S.push(_.numClipIntersection),S.push(_.depthPacking)}function v(S,_){a.disableAll(),_.supportsVertexTextures&&a.enable(0),_.instancing&&a.enable(1),_.instancingColor&&a.enable(2),_.instancingMorph&&a.enable(3),_.matcap&&a.enable(4),_.envMap&&a.enable(5),_.normalMapObjectSpace&&a.enable(6),_.normalMapTangentSpace&&a.enable(7),_.clearcoat&&a.enable(8),_.iridescence&&a.enable(9),_.alphaTest&&a.enable(10),_.vertexColors&&a.enable(11),_.vertexAlphas&&a.enable(12),_.vertexUv1s&&a.enable(13),_.vertexUv2s&&a.enable(14),_.vertexUv3s&&a.enable(15),_.vertexTangents&&a.enable(16),_.anisotropy&&a.enable(17),_.alphaHash&&a.enable(18),_.batching&&a.enable(19),_.dispersion&&a.enable(20),_.batchingColor&&a.enable(21),S.push(a.mask),a.disableAll(),_.fog&&a.enable(0),_.useFog&&a.enable(1),_.flatShading&&a.enable(2),_.logarithmicDepthBuffer&&a.enable(3),_.reverseDepthBuffer&&a.enable(4),_.skinning&&a.enable(5),_.morphTargets&&a.enable(6),_.morphNormals&&a.enable(7),_.morphColors&&a.enable(8),_.premultipliedAlpha&&a.enable(9),_.shadowMapEnabled&&a.enable(10),_.doubleSided&&a.enable(11),_.flipSided&&a.enable(12),_.useDepthPacking&&a.enable(13),_.dithering&&a.enable(14),_.transmission&&a.enable(15),_.sheen&&a.enable(16),_.opaque&&a.enable(17),_.pointsUvs&&a.enable(18),_.decodeVideoTexture&&a.enable(19),_.decodeVideoTextureEmissive&&a.enable(20),_.alphaToCoverage&&a.enable(21),S.push(a.mask)}function b(S){let _=m[S.type],A;if(_){let R=nr[_];A=m1.clone(R.uniforms)}else A=S.uniforms;return A}function w(S,_){let A;for(let R=0,I=d.length;R<I;R++){let L=d[R];if(L.cacheKey===_){A=L,++A.usedTimes;break}}return A===void 0&&(A=new eS(n,_,S,s),d.push(A)),A}function M(S){if(--S.usedTimes===0){let _=d.indexOf(S);d[_]=d[d.length-1],d.pop(),S.destroy()}}function T(S){l.remove(S)}function E(){l.dispose()}return{getParameters:g,getProgramCacheKey:f,getUniforms:b,acquireProgram:w,releaseProgram:M,releaseShaderCache:T,programs:d,dispose:E}}function iS(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function r(o,a,l){n.get(o)[a]=l}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function rS(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function G1(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function V1(){let n=[],e=0,t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function o(u,h,p,m,x,g){let f=n[e];return f===void 0?(f={id:u.id,object:u,geometry:h,material:p,groupOrder:m,renderOrder:u.renderOrder,z:x,group:g},n[e]=f):(f.id=u.id,f.object=u,f.geometry=h,f.material=p,f.groupOrder=m,f.renderOrder=u.renderOrder,f.z=x,f.group=g),e++,f}function a(u,h,p,m,x,g){let f=o(u,h,p,m,x,g);p.transmission>0?i.push(f):p.transparent===!0?r.push(f):t.push(f)}function l(u,h,p,m,x,g){let f=o(u,h,p,m,x,g);p.transmission>0?i.unshift(f):p.transparent===!0?r.unshift(f):t.unshift(f)}function c(u,h){t.length>1&&t.sort(u||rS),i.length>1&&i.sort(h||G1),r.length>1&&r.sort(h||G1)}function d(){for(let u=e,h=n.length;u<h;u++){let p=n[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:a,unshift:l,finish:d,sort:c}}function sS(){let n=new WeakMap;function e(i,r){let s=n.get(i),o;return s===void 0?(o=new V1,n.set(i,[o])):r>=s.length?(o=new V1,s.push(o)):o=s[r],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function oS(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new H,color:new qe};break;case"SpotLight":t={position:new H,direction:new H,color:new qe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new H,color:new qe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new H,skyColor:new qe,groundColor:new qe};break;case"RectAreaLight":t={color:new qe,position:new H,halfWidth:new H,halfHeight:new H};break}return n[e.id]=t,t}}}function aS(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Me};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Me};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Me,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var lS=0;function cS(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function dS(n){let e=new oS,t=aS(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new H);let r=new H,s=new ot,o=new ot;function a(c){let d=0,u=0,h=0;for(let S=0;S<9;S++)i.probe[S].set(0,0,0);let p=0,m=0,x=0,g=0,f=0,y=0,v=0,b=0,w=0,M=0,T=0;c.sort(cS);for(let S=0,_=c.length;S<_;S++){let A=c[S],R=A.color,I=A.intensity,L=A.distance,O=A.shadow&&A.shadow.map?A.shadow.map.texture:null;if(A.isAmbientLight)d+=R.r*I,u+=R.g*I,h+=R.b*I;else if(A.isLightProbe){for(let B=0;B<9;B++)i.probe[B].addScaledVector(A.sh.coefficients[B],I);T++}else if(A.isDirectionalLight){let B=e.get(A);if(B.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){let D=A.shadow,P=t.get(A);P.shadowIntensity=D.intensity,P.shadowBias=D.bias,P.shadowNormalBias=D.normalBias,P.shadowRadius=D.radius,P.shadowMapSize=D.mapSize,i.directionalShadow[p]=P,i.directionalShadowMap[p]=O,i.directionalShadowMatrix[p]=A.shadow.matrix,y++}i.directional[p]=B,p++}else if(A.isSpotLight){let B=e.get(A);B.position.setFromMatrixPosition(A.matrixWorld),B.color.copy(R).multiplyScalar(I),B.distance=L,B.coneCos=Math.cos(A.angle),B.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),B.decay=A.decay,i.spot[x]=B;let D=A.shadow;if(A.map&&(i.spotLightMap[w]=A.map,w++,D.updateMatrices(A),A.castShadow&&M++),i.spotLightMatrix[x]=D.matrix,A.castShadow){let P=t.get(A);P.shadowIntensity=D.intensity,P.shadowBias=D.bias,P.shadowNormalBias=D.normalBias,P.shadowRadius=D.radius,P.shadowMapSize=D.mapSize,i.spotShadow[x]=P,i.spotShadowMap[x]=O,b++}x++}else if(A.isRectAreaLight){let B=e.get(A);B.color.copy(R).multiplyScalar(I),B.halfWidth.set(A.width*.5,0,0),B.halfHeight.set(0,A.height*.5,0),i.rectArea[g]=B,g++}else if(A.isPointLight){let B=e.get(A);if(B.color.copy(A.color).multiplyScalar(A.intensity),B.distance=A.distance,B.decay=A.decay,A.castShadow){let D=A.shadow,P=t.get(A);P.shadowIntensity=D.intensity,P.shadowBias=D.bias,P.shadowNormalBias=D.normalBias,P.shadowRadius=D.radius,P.shadowMapSize=D.mapSize,P.shadowCameraNear=D.camera.near,P.shadowCameraFar=D.camera.far,i.pointShadow[m]=P,i.pointShadowMap[m]=O,i.pointShadowMatrix[m]=A.shadow.matrix,v++}i.point[m]=B,m++}else if(A.isHemisphereLight){let B=e.get(A);B.skyColor.copy(A.color).multiplyScalar(I),B.groundColor.copy(A.groundColor).multiplyScalar(I),i.hemi[f]=B,f++}}g>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Fe.LTC_FLOAT_1,i.rectAreaLTC2=Fe.LTC_FLOAT_2):(i.rectAreaLTC1=Fe.LTC_HALF_1,i.rectAreaLTC2=Fe.LTC_HALF_2)),i.ambient[0]=d,i.ambient[1]=u,i.ambient[2]=h;let E=i.hash;(E.directionalLength!==p||E.pointLength!==m||E.spotLength!==x||E.rectAreaLength!==g||E.hemiLength!==f||E.numDirectionalShadows!==y||E.numPointShadows!==v||E.numSpotShadows!==b||E.numSpotMaps!==w||E.numLightProbes!==T)&&(i.directional.length=p,i.spot.length=x,i.rectArea.length=g,i.point.length=m,i.hemi.length=f,i.directionalShadow.length=y,i.directionalShadowMap.length=y,i.pointShadow.length=v,i.pointShadowMap.length=v,i.spotShadow.length=b,i.spotShadowMap.length=b,i.directionalShadowMatrix.length=y,i.pointShadowMatrix.length=v,i.spotLightMatrix.length=b+w-M,i.spotLightMap.length=w,i.numSpotLightShadowsWithMaps=M,i.numLightProbes=T,E.directionalLength=p,E.pointLength=m,E.spotLength=x,E.rectAreaLength=g,E.hemiLength=f,E.numDirectionalShadows=y,E.numPointShadows=v,E.numSpotShadows=b,E.numSpotMaps=w,E.numLightProbes=T,i.version=lS++)}function l(c,d){let u=0,h=0,p=0,m=0,x=0,g=d.matrixWorldInverse;for(let f=0,y=c.length;f<y;f++){let v=c[f];if(v.isDirectionalLight){let b=i.directional[u];b.direction.setFromMatrixPosition(v.matrixWorld),r.setFromMatrixPosition(v.target.matrixWorld),b.direction.sub(r),b.direction.transformDirection(g),u++}else if(v.isSpotLight){let b=i.spot[p];b.position.setFromMatrixPosition(v.matrixWorld),b.position.applyMatrix4(g),b.direction.setFromMatrixPosition(v.matrixWorld),r.setFromMatrixPosition(v.target.matrixWorld),b.direction.sub(r),b.direction.transformDirection(g),p++}else if(v.isRectAreaLight){let b=i.rectArea[m];b.position.setFromMatrixPosition(v.matrixWorld),b.position.applyMatrix4(g),o.identity(),s.copy(v.matrixWorld),s.premultiply(g),o.extractRotation(s),b.halfWidth.set(v.width*.5,0,0),b.halfHeight.set(0,v.height*.5,0),b.halfWidth.applyMatrix4(o),b.halfHeight.applyMatrix4(o),m++}else if(v.isPointLight){let b=i.point[h];b.position.setFromMatrixPosition(v.matrixWorld),b.position.applyMatrix4(g),h++}else if(v.isHemisphereLight){let b=i.hemi[x];b.direction.setFromMatrixPosition(v.matrixWorld),b.direction.transformDirection(g),x++}}}return{setup:a,setupView:l,state:i}}function W1(n){let e=new dS(n),t=[],i=[];function r(d){c.camera=d,t.length=0,i.length=0}function s(d){t.push(d)}function o(d){i.push(d)}function a(){e.setup(t)}function l(d){e.setupView(t,d)}let c={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:c,setupLights:a,setupLightsView:l,pushLight:s,pushShadow:o}}function uS(n){let e=new WeakMap;function t(r,s=0){let o=e.get(r),a;return o===void 0?(a=new W1(n),e.set(r,[a])):s>=o.length?(a=new W1(n),o.push(a)):a=o[s],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var hS=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,fS=`uniform sampler2D shadow_pass;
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
}`;function pS(n,e,t){let i=new ma,r=new Me,s=new Me,o=new _t,a=new iu({depthPacking:t1}),l=new ru,c={},d=t.maxTextureSize,u={[ki]:Mn,[Mn]:ki,[Dt]:Dt},h=new rn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Me},radius:{value:4}},vertexShader:hS,fragmentShader:fS}),p=h.clone();p.defines.HORIZONTAL_PASS=1;let m=new ct;m.setAttribute("position",new zt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new rt(m,h),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=op;let f=this.type;this.render=function(M,T,E){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||M.length===0)return;let S=n.getRenderTarget(),_=n.getActiveCubeFace(),A=n.getActiveMipmapLevel(),R=n.state;R.setBlending(Rr),R.buffers.color.setClear(1,1,1,1),R.buffers.depth.setTest(!0),R.setScissorTest(!1);let I=f!==er&&this.type===er,L=f===er&&this.type!==er;for(let O=0,B=M.length;O<B;O++){let D=M[O],P=D.shadow;if(P===void 0){console.warn("THREE.WebGLShadowMap:",D,"has no shadow.");continue}if(P.autoUpdate===!1&&P.needsUpdate===!1)continue;r.copy(P.mapSize);let G=P.getFrameExtents();if(r.multiply(G),s.copy(P.mapSize),(r.x>d||r.y>d)&&(r.x>d&&(s.x=Math.floor(d/G.x),r.x=s.x*G.x,P.mapSize.x=s.x),r.y>d&&(s.y=Math.floor(d/G.y),r.y=s.y*G.y,P.mapSize.y=s.y)),P.map===null||I===!0||L===!0){let q=this.type!==er?{minFilter:bn,magFilter:bn}:{};P.map!==null&&P.map.dispose(),P.map=new qn(r.x,r.y,q),P.map.texture.name=D.name+".shadowMap",P.camera.updateProjectionMatrix()}n.setRenderTarget(P.map),n.clear();let V=P.getViewportCount();for(let q=0;q<V;q++){let te=P.getViewport(q);o.set(s.x*te.x,s.y*te.y,s.x*te.z,s.y*te.w),R.viewport(o),P.updateMatrices(D,q),i=P.getFrustum(),b(T,E,P.camera,D,this.type)}P.isPointLightShadow!==!0&&this.type===er&&y(P,E),P.needsUpdate=!1}f=this.type,g.needsUpdate=!1,n.setRenderTarget(S,_,A)};function y(M,T){let E=e.update(x);h.defines.VSM_SAMPLES!==M.blurSamples&&(h.defines.VSM_SAMPLES=M.blurSamples,p.defines.VSM_SAMPLES=M.blurSamples,h.needsUpdate=!0,p.needsUpdate=!0),M.mapPass===null&&(M.mapPass=new qn(r.x,r.y)),h.uniforms.shadow_pass.value=M.map.texture,h.uniforms.resolution.value=M.mapSize,h.uniforms.radius.value=M.radius,n.setRenderTarget(M.mapPass),n.clear(),n.renderBufferDirect(T,null,E,h,x,null),p.uniforms.shadow_pass.value=M.mapPass.texture,p.uniforms.resolution.value=M.mapSize,p.uniforms.radius.value=M.radius,n.setRenderTarget(M.map),n.clear(),n.renderBufferDirect(T,null,E,p,x,null)}function v(M,T,E,S){let _=null,A=E.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(A!==void 0)_=A;else if(_=E.isPointLight===!0?l:a,n.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0){let R=_.uuid,I=T.uuid,L=c[R];L===void 0&&(L={},c[R]=L);let O=L[I];O===void 0&&(O=_.clone(),L[I]=O,T.addEventListener("dispose",w)),_=O}if(_.visible=T.visible,_.wireframe=T.wireframe,S===er?_.side=T.shadowSide!==null?T.shadowSide:T.side:_.side=T.shadowSide!==null?T.shadowSide:u[T.side],_.alphaMap=T.alphaMap,_.alphaTest=T.alphaTest,_.map=T.map,_.clipShadows=T.clipShadows,_.clippingPlanes=T.clippingPlanes,_.clipIntersection=T.clipIntersection,_.displacementMap=T.displacementMap,_.displacementScale=T.displacementScale,_.displacementBias=T.displacementBias,_.wireframeLinewidth=T.wireframeLinewidth,_.linewidth=T.linewidth,E.isPointLight===!0&&_.isMeshDistanceMaterial===!0){let R=n.properties.get(_);R.light=E}return _}function b(M,T,E,S,_){if(M.visible===!1)return;if(M.layers.test(T.layers)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&_===er)&&(!M.frustumCulled||i.intersectsObject(M))){M.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,M.matrixWorld);let I=e.update(M),L=M.material;if(Array.isArray(L)){let O=I.groups;for(let B=0,D=O.length;B<D;B++){let P=O[B],G=L[P.materialIndex];if(G&&G.visible){let V=v(M,G,S,_);M.onBeforeShadow(n,M,T,E,I,V,P),n.renderBufferDirect(E,null,I,V,M,P),M.onAfterShadow(n,M,T,E,I,V,P)}}}else if(L.visible){let O=v(M,L,S,_);M.onBeforeShadow(n,M,T,E,I,O,null),n.renderBufferDirect(E,null,I,O,M,null),M.onAfterShadow(n,M,T,E,I,O,null)}}let R=M.children;for(let I=0,L=R.length;I<L;I++)b(R[I],T,E,S,_)}function w(M){M.target.removeEventListener("dispose",w);for(let E in c){let S=c[E],_=M.target.uuid;_ in S&&(S[_].dispose(),delete S[_])}}}var mS={[hu]:fu,[pu]:xu,[mu]:vu,[Ws]:gu,[fu]:hu,[xu]:pu,[vu]:mu,[gu]:Ws};function gS(n,e){function t(){let Q=!1,Le=new _t,ge=null,_e=new _t(0,0,0,0);return{setMask:function(Ue){ge!==Ue&&!Q&&(n.colorMask(Ue,Ue,Ue,Ue),ge=Ue)},setLocked:function(Ue){Q=Ue},setClear:function(Ue,De,et,kt,Ht){Ht===!0&&(Ue*=kt,De*=kt,et*=kt),Le.set(Ue,De,et,kt),_e.equals(Le)===!1&&(n.clearColor(Ue,De,et,kt),_e.copy(Le))},reset:function(){Q=!1,ge=null,_e.set(-1,0,0,0)}}}function i(){let Q=!1,Le=!1,ge=null,_e=null,Ue=null;return{setReversed:function(De){if(Le!==De){let et=e.get("EXT_clip_control");De?et.clipControlEXT(et.LOWER_LEFT_EXT,et.ZERO_TO_ONE_EXT):et.clipControlEXT(et.LOWER_LEFT_EXT,et.NEGATIVE_ONE_TO_ONE_EXT),Le=De;let kt=Ue;Ue=null,this.setClear(kt)}},getReversed:function(){return Le},setTest:function(De){De?ie(n.DEPTH_TEST):ye(n.DEPTH_TEST)},setMask:function(De){ge!==De&&!Q&&(n.depthMask(De),ge=De)},setFunc:function(De){if(Le&&(De=mS[De]),_e!==De){switch(De){case hu:n.depthFunc(n.NEVER);break;case fu:n.depthFunc(n.ALWAYS);break;case pu:n.depthFunc(n.LESS);break;case Ws:n.depthFunc(n.LEQUAL);break;case mu:n.depthFunc(n.EQUAL);break;case gu:n.depthFunc(n.GEQUAL);break;case xu:n.depthFunc(n.GREATER);break;case vu:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}_e=De}},setLocked:function(De){Q=De},setClear:function(De){Ue!==De&&(Le&&(De=1-De),n.clearDepth(De),Ue=De)},reset:function(){Q=!1,ge=null,_e=null,Ue=null,Le=!1}}}function r(){let Q=!1,Le=null,ge=null,_e=null,Ue=null,De=null,et=null,kt=null,Ht=null;return{setTest:function(ut){Q||(ut?ie(n.STENCIL_TEST):ye(n.STENCIL_TEST))},setMask:function(ut){Le!==ut&&!Q&&(n.stencilMask(ut),Le=ut)},setFunc:function(ut,ve,Ne){(ge!==ut||_e!==ve||Ue!==Ne)&&(n.stencilFunc(ut,ve,Ne),ge=ut,_e=ve,Ue=Ne)},setOp:function(ut,ve,Ne){(De!==ut||et!==ve||kt!==Ne)&&(n.stencilOp(ut,ve,Ne),De=ut,et=ve,kt=Ne)},setLocked:function(ut){Q=ut},setClear:function(ut){Ht!==ut&&(n.clearStencil(ut),Ht=ut)},reset:function(){Q=!1,Le=null,ge=null,_e=null,Ue=null,De=null,et=null,kt=null,Ht=null}}}let s=new t,o=new i,a=new r,l=new WeakMap,c=new WeakMap,d={},u={},h=new WeakMap,p=[],m=null,x=!1,g=null,f=null,y=null,v=null,b=null,w=null,M=null,T=new qe(0,0,0),E=0,S=!1,_=null,A=null,R=null,I=null,L=null,O=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,D=0,P=n.getParameter(n.VERSION);P.indexOf("WebGL")!==-1?(D=parseFloat(/^WebGL (\d)/.exec(P)[1]),B=D>=1):P.indexOf("OpenGL ES")!==-1&&(D=parseFloat(/^OpenGL ES (\d)/.exec(P)[1]),B=D>=2);let G=null,V={},q=n.getParameter(n.SCISSOR_BOX),te=n.getParameter(n.VIEWPORT),ne=new _t().fromArray(q),W=new _t().fromArray(te);function z(Q,Le,ge,_e){let Ue=new Uint8Array(4),De=n.createTexture();n.bindTexture(Q,De),n.texParameteri(Q,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(Q,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let et=0;et<ge;et++)Q===n.TEXTURE_3D||Q===n.TEXTURE_2D_ARRAY?n.texImage3D(Le,0,n.RGBA,1,1,_e,0,n.RGBA,n.UNSIGNED_BYTE,Ue):n.texImage2D(Le+et,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Ue);return De}let ee={};ee[n.TEXTURE_2D]=z(n.TEXTURE_2D,n.TEXTURE_2D,1),ee[n.TEXTURE_CUBE_MAP]=z(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),ee[n.TEXTURE_2D_ARRAY]=z(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),ee[n.TEXTURE_3D]=z(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ie(n.DEPTH_TEST),o.setFunc(Ws),Y(!1),K(sp),ie(n.CULL_FACE),k(Rr);function ie(Q){d[Q]!==!0&&(n.enable(Q),d[Q]=!0)}function ye(Q){d[Q]!==!1&&(n.disable(Q),d[Q]=!1)}function Pe(Q,Le){return u[Q]!==Le?(n.bindFramebuffer(Q,Le),u[Q]=Le,Q===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=Le),Q===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=Le),!0):!1}function we(Q,Le){let ge=p,_e=!1;if(Q){ge=h.get(Le),ge===void 0&&(ge=[],h.set(Le,ge));let Ue=Q.textures;if(ge.length!==Ue.length||ge[0]!==n.COLOR_ATTACHMENT0){for(let De=0,et=Ue.length;De<et;De++)ge[De]=n.COLOR_ATTACHMENT0+De;ge.length=Ue.length,_e=!0}}else ge[0]!==n.BACK&&(ge[0]=n.BACK,_e=!0);_e&&n.drawBuffers(ge)}function Se(Q){return m!==Q?(n.useProgram(Q),m=Q,!0):!1}let Ce={[ls]:n.FUNC_ADD,[Ag]:n.FUNC_SUBTRACT,[Eg]:n.FUNC_REVERSE_SUBTRACT};Ce[Rg]=n.MIN,Ce[Cg]=n.MAX;let X={[kg]:n.ZERO,[Ig]:n.ONE,[Pg]:n.SRC_COLOR,[Gd]:n.SRC_ALPHA,[Fg]:n.SRC_ALPHA_SATURATE,[Bg]:n.DST_COLOR,[Dg]:n.DST_ALPHA,[Lg]:n.ONE_MINUS_SRC_COLOR,[Vd]:n.ONE_MINUS_SRC_ALPHA,[Ug]:n.ONE_MINUS_DST_COLOR,[Ng]:n.ONE_MINUS_DST_ALPHA,[Og]:n.CONSTANT_COLOR,[zg]:n.ONE_MINUS_CONSTANT_COLOR,[Hg]:n.CONSTANT_ALPHA,[Gg]:n.ONE_MINUS_CONSTANT_ALPHA};function k(Q,Le,ge,_e,Ue,De,et,kt,Ht,ut){if(Q===Rr){x===!0&&(ye(n.BLEND),x=!1);return}if(x===!1&&(ie(n.BLEND),x=!0),Q!==Tg){if(Q!==g||ut!==S){if((f!==ls||b!==ls)&&(n.blendEquation(n.FUNC_ADD),f=ls,b=ls),ut)switch(Q){case Vs:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Cr:n.blendFunc(n.ONE,n.ONE);break;case ap:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case lp:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",Q);break}else switch(Q){case Vs:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Cr:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case ap:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case lp:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",Q);break}y=null,v=null,w=null,M=null,T.set(0,0,0),E=0,g=Q,S=ut}return}Ue=Ue||Le,De=De||ge,et=et||_e,(Le!==f||Ue!==b)&&(n.blendEquationSeparate(Ce[Le],Ce[Ue]),f=Le,b=Ue),(ge!==y||_e!==v||De!==w||et!==M)&&(n.blendFuncSeparate(X[ge],X[_e],X[De],X[et]),y=ge,v=_e,w=De,M=et),(kt.equals(T)===!1||Ht!==E)&&(n.blendColor(kt.r,kt.g,kt.b,Ht),T.copy(kt),E=Ht),g=Q,S=!1}function de(Q,Le){Q.side===Dt?ye(n.CULL_FACE):ie(n.CULL_FACE);let ge=Q.side===Mn;Le&&(ge=!ge),Y(ge),Q.blending===Vs&&Q.transparent===!1?k(Rr):k(Q.blending,Q.blendEquation,Q.blendSrc,Q.blendDst,Q.blendEquationAlpha,Q.blendSrcAlpha,Q.blendDstAlpha,Q.blendColor,Q.blendAlpha,Q.premultipliedAlpha),o.setFunc(Q.depthFunc),o.setTest(Q.depthTest),o.setMask(Q.depthWrite),s.setMask(Q.colorWrite);let _e=Q.stencilWrite;a.setTest(_e),_e&&(a.setMask(Q.stencilWriteMask),a.setFunc(Q.stencilFunc,Q.stencilRef,Q.stencilFuncMask),a.setOp(Q.stencilFail,Q.stencilZFail,Q.stencilZPass)),oe(Q.polygonOffset,Q.polygonOffsetFactor,Q.polygonOffsetUnits),Q.alphaToCoverage===!0?ie(n.SAMPLE_ALPHA_TO_COVERAGE):ye(n.SAMPLE_ALPHA_TO_COVERAGE)}function Y(Q){_!==Q&&(Q?n.frontFace(n.CW):n.frontFace(n.CCW),_=Q)}function K(Q){Q!==wg?(ie(n.CULL_FACE),Q!==A&&(Q===sp?n.cullFace(n.BACK):Q===Mg?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):ye(n.CULL_FACE),A=Q}function Z(Q){Q!==R&&(B&&n.lineWidth(Q),R=Q)}function oe(Q,Le,ge){Q?(ie(n.POLYGON_OFFSET_FILL),(I!==Le||L!==ge)&&(n.polygonOffset(Le,ge),I=Le,L=ge)):ye(n.POLYGON_OFFSET_FILL)}function ae(Q){Q?ie(n.SCISSOR_TEST):ye(n.SCISSOR_TEST)}function N(Q){Q===void 0&&(Q=n.TEXTURE0+O-1),G!==Q&&(n.activeTexture(Q),G=Q)}function C(Q,Le,ge){ge===void 0&&(G===null?ge=n.TEXTURE0+O-1:ge=G);let _e=V[ge];_e===void 0&&(_e={type:void 0,texture:void 0},V[ge]=_e),(_e.type!==Q||_e.texture!==Le)&&(G!==ge&&(n.activeTexture(ge),G=ge),n.bindTexture(Q,Le||ee[Q]),_e.type=Q,_e.texture=Le)}function J(){let Q=V[G];Q!==void 0&&Q.type!==void 0&&(n.bindTexture(Q.type,null),Q.type=void 0,Q.texture=void 0)}function le(){try{n.compressedTexImage2D(...arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function F(){try{n.compressedTexImage3D(...arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function $(){try{n.texSubImage2D(...arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function he(){try{n.texSubImage3D(...arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function fe(){try{n.compressedTexSubImage2D(...arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function me(){try{n.compressedTexSubImage3D(...arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function ke(){try{n.texStorage2D(...arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function pe(){try{n.texStorage3D(...arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function Ae(){try{n.texImage2D(...arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function Re(){try{n.texImage3D(...arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function Te(Q){ne.equals(Q)===!1&&(n.scissor(Q.x,Q.y,Q.z,Q.w),ne.copy(Q))}function be(Q){W.equals(Q)===!1&&(n.viewport(Q.x,Q.y,Q.z,Q.w),W.copy(Q))}function Ke(Q,Le){let ge=c.get(Le);ge===void 0&&(ge=new WeakMap,c.set(Le,ge));let _e=ge.get(Q);_e===void 0&&(_e=n.getUniformBlockIndex(Le,Q.name),ge.set(Q,_e))}function Ye(Q,Le){let _e=c.get(Le).get(Q);l.get(Le)!==_e&&(n.uniformBlockBinding(Le,_e,Q.__bindingPointIndex),l.set(Le,_e))}function st(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),d={},G=null,V={},u={},h=new WeakMap,p=[],m=null,x=!1,g=null,f=null,y=null,v=null,b=null,w=null,M=null,T=new qe(0,0,0),E=0,S=!1,_=null,A=null,R=null,I=null,L=null,ne.set(0,0,n.canvas.width,n.canvas.height),W.set(0,0,n.canvas.width,n.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:ie,disable:ye,bindFramebuffer:Pe,drawBuffers:we,useProgram:Se,setBlending:k,setMaterial:de,setFlipSided:Y,setCullFace:K,setLineWidth:Z,setPolygonOffset:oe,setScissorTest:ae,activeTexture:N,bindTexture:C,unbindTexture:J,compressedTexImage2D:le,compressedTexImage3D:F,texImage2D:Ae,texImage3D:Re,updateUBOMapping:Ke,uniformBlockBinding:Ye,texStorage2D:ke,texStorage3D:pe,texSubImage2D:$,texSubImage3D:he,compressedTexSubImage2D:fe,compressedTexSubImage3D:me,scissor:Te,viewport:be,reset:st}}function xS(n,e,t,i,r,s,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Me,d=new WeakMap,u,h=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(N,C){return p?new OffscreenCanvas(N,C):ua("canvas")}function x(N,C,J){let le=1,F=ae(N);if((F.width>J||F.height>J)&&(le=J/Math.max(F.width,F.height)),le<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){let $=Math.floor(le*F.width),he=Math.floor(le*F.height);u===void 0&&(u=m($,he));let fe=C?m($,he):u;return fe.width=$,fe.height=he,fe.getContext("2d").drawImage(N,0,0,$,he),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+F.width+"x"+F.height+") to ("+$+"x"+he+")."),fe}else return"data"in N&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+F.width+"x"+F.height+")."),N;return N}function g(N){return N.generateMipmaps}function f(N){n.generateMipmap(N)}function y(N){return N.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?n.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function v(N,C,J,le,F=!1){if(N!==null){if(n[N]!==void 0)return n[N];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let $=C;if(C===n.RED&&(J===n.FLOAT&&($=n.R32F),J===n.HALF_FLOAT&&($=n.R16F),J===n.UNSIGNED_BYTE&&($=n.R8)),C===n.RED_INTEGER&&(J===n.UNSIGNED_BYTE&&($=n.R8UI),J===n.UNSIGNED_SHORT&&($=n.R16UI),J===n.UNSIGNED_INT&&($=n.R32UI),J===n.BYTE&&($=n.R8I),J===n.SHORT&&($=n.R16I),J===n.INT&&($=n.R32I)),C===n.RG&&(J===n.FLOAT&&($=n.RG32F),J===n.HALF_FLOAT&&($=n.RG16F),J===n.UNSIGNED_BYTE&&($=n.RG8)),C===n.RG_INTEGER&&(J===n.UNSIGNED_BYTE&&($=n.RG8UI),J===n.UNSIGNED_SHORT&&($=n.RG16UI),J===n.UNSIGNED_INT&&($=n.RG32UI),J===n.BYTE&&($=n.RG8I),J===n.SHORT&&($=n.RG16I),J===n.INT&&($=n.RG32I)),C===n.RGB_INTEGER&&(J===n.UNSIGNED_BYTE&&($=n.RGB8UI),J===n.UNSIGNED_SHORT&&($=n.RGB16UI),J===n.UNSIGNED_INT&&($=n.RGB32UI),J===n.BYTE&&($=n.RGB8I),J===n.SHORT&&($=n.RGB16I),J===n.INT&&($=n.RGB32I)),C===n.RGBA_INTEGER&&(J===n.UNSIGNED_BYTE&&($=n.RGBA8UI),J===n.UNSIGNED_SHORT&&($=n.RGBA16UI),J===n.UNSIGNED_INT&&($=n.RGBA32UI),J===n.BYTE&&($=n.RGBA8I),J===n.SHORT&&($=n.RGBA16I),J===n.INT&&($=n.RGBA32I)),C===n.RGB&&J===n.UNSIGNED_INT_5_9_9_9_REV&&($=n.RGB9_E5),C===n.RGBA){let he=F?Ml:gt.getTransfer(le);J===n.FLOAT&&($=n.RGBA32F),J===n.HALF_FLOAT&&($=n.RGBA16F),J===n.UNSIGNED_BYTE&&($=he===Rt?n.SRGB8_ALPHA8:n.RGBA8),J===n.UNSIGNED_SHORT_4_4_4_4&&($=n.RGBA4),J===n.UNSIGNED_SHORT_5_5_5_1&&($=n.RGB5_A1)}return($===n.R16F||$===n.R32F||$===n.RG16F||$===n.RG32F||$===n.RGBA16F||$===n.RGBA32F)&&e.get("EXT_color_buffer_float"),$}function b(N,C){let J;return N?C===null||C===fs||C===Ma?J=n.DEPTH24_STENCIL8:C===xi?J=n.DEPTH32F_STENCIL8:C===wa&&(J=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):C===null||C===fs||C===Ma?J=n.DEPTH_COMPONENT24:C===xi?J=n.DEPTH_COMPONENT32F:C===wa&&(J=n.DEPTH_COMPONENT16),J}function w(N,C){return g(N)===!0||N.isFramebufferTexture&&N.minFilter!==bn&&N.minFilter!==Un?Math.log2(Math.max(C.width,C.height))+1:N.mipmaps!==void 0&&N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?C.mipmaps.length:1}function M(N){let C=N.target;C.removeEventListener("dispose",M),E(C),C.isVideoTexture&&d.delete(C)}function T(N){let C=N.target;C.removeEventListener("dispose",T),_(C)}function E(N){let C=i.get(N);if(C.__webglInit===void 0)return;let J=N.source,le=h.get(J);if(le){let F=le[C.__cacheKey];F.usedTimes--,F.usedTimes===0&&S(N),Object.keys(le).length===0&&h.delete(J)}i.remove(N)}function S(N){let C=i.get(N);n.deleteTexture(C.__webglTexture);let J=N.source,le=h.get(J);delete le[C.__cacheKey],o.memory.textures--}function _(N){let C=i.get(N);if(N.depthTexture&&(N.depthTexture.dispose(),i.remove(N.depthTexture)),N.isWebGLCubeRenderTarget)for(let le=0;le<6;le++){if(Array.isArray(C.__webglFramebuffer[le]))for(let F=0;F<C.__webglFramebuffer[le].length;F++)n.deleteFramebuffer(C.__webglFramebuffer[le][F]);else n.deleteFramebuffer(C.__webglFramebuffer[le]);C.__webglDepthbuffer&&n.deleteRenderbuffer(C.__webglDepthbuffer[le])}else{if(Array.isArray(C.__webglFramebuffer))for(let le=0;le<C.__webglFramebuffer.length;le++)n.deleteFramebuffer(C.__webglFramebuffer[le]);else n.deleteFramebuffer(C.__webglFramebuffer);if(C.__webglDepthbuffer&&n.deleteRenderbuffer(C.__webglDepthbuffer),C.__webglMultisampledFramebuffer&&n.deleteFramebuffer(C.__webglMultisampledFramebuffer),C.__webglColorRenderbuffer)for(let le=0;le<C.__webglColorRenderbuffer.length;le++)C.__webglColorRenderbuffer[le]&&n.deleteRenderbuffer(C.__webglColorRenderbuffer[le]);C.__webglDepthRenderbuffer&&n.deleteRenderbuffer(C.__webglDepthRenderbuffer)}let J=N.textures;for(let le=0,F=J.length;le<F;le++){let $=i.get(J[le]);$.__webglTexture&&(n.deleteTexture($.__webglTexture),o.memory.textures--),i.remove(J[le])}i.remove(N)}let A=0;function R(){A=0}function I(){let N=A;return N>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+N+" texture units while this GPU supports only "+r.maxTextures),A+=1,N}function L(N){let C=[];return C.push(N.wrapS),C.push(N.wrapT),C.push(N.wrapR||0),C.push(N.magFilter),C.push(N.minFilter),C.push(N.anisotropy),C.push(N.internalFormat),C.push(N.format),C.push(N.type),C.push(N.generateMipmaps),C.push(N.premultiplyAlpha),C.push(N.flipY),C.push(N.unpackAlignment),C.push(N.colorSpace),C.join()}function O(N,C){let J=i.get(N);if(N.isVideoTexture&&Z(N),N.isRenderTargetTexture===!1&&N.version>0&&J.__version!==N.version){let le=N.image;if(le===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(le.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{W(J,N,C);return}}t.bindTexture(n.TEXTURE_2D,J.__webglTexture,n.TEXTURE0+C)}function B(N,C){let J=i.get(N);if(N.version>0&&J.__version!==N.version){W(J,N,C);return}t.bindTexture(n.TEXTURE_2D_ARRAY,J.__webglTexture,n.TEXTURE0+C)}function D(N,C){let J=i.get(N);if(N.version>0&&J.__version!==N.version){W(J,N,C);return}t.bindTexture(n.TEXTURE_3D,J.__webglTexture,n.TEXTURE0+C)}function P(N,C){let J=i.get(N);if(N.version>0&&J.__version!==N.version){z(J,N,C);return}t.bindTexture(n.TEXTURE_CUBE_MAP,J.__webglTexture,n.TEXTURE0+C)}let G={[tn]:n.REPEAT,[Xi]:n.CLAMP_TO_EDGE,[ca]:n.MIRRORED_REPEAT},V={[bn]:n.NEAREST,[_u]:n.NEAREST_MIPMAP_NEAREST,[ao]:n.NEAREST_MIPMAP_LINEAR,[Un]:n.LINEAR,[_a]:n.LINEAR_MIPMAP_NEAREST,[Li]:n.LINEAR_MIPMAP_LINEAR},q={[i1]:n.NEVER,[c1]:n.ALWAYS,[r1]:n.LESS,[yp]:n.LEQUAL,[s1]:n.EQUAL,[l1]:n.GEQUAL,[o1]:n.GREATER,[a1]:n.NOTEQUAL};function te(N,C){if(C.type===xi&&e.has("OES_texture_float_linear")===!1&&(C.magFilter===Un||C.magFilter===_a||C.magFilter===ao||C.magFilter===Li||C.minFilter===Un||C.minFilter===_a||C.minFilter===ao||C.minFilter===Li)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(N,n.TEXTURE_WRAP_S,G[C.wrapS]),n.texParameteri(N,n.TEXTURE_WRAP_T,G[C.wrapT]),(N===n.TEXTURE_3D||N===n.TEXTURE_2D_ARRAY)&&n.texParameteri(N,n.TEXTURE_WRAP_R,G[C.wrapR]),n.texParameteri(N,n.TEXTURE_MAG_FILTER,V[C.magFilter]),n.texParameteri(N,n.TEXTURE_MIN_FILTER,V[C.minFilter]),C.compareFunction&&(n.texParameteri(N,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(N,n.TEXTURE_COMPARE_FUNC,q[C.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(C.magFilter===bn||C.minFilter!==ao&&C.minFilter!==Li||C.type===xi&&e.has("OES_texture_float_linear")===!1)return;if(C.anisotropy>1||i.get(C).__currentAnisotropy){let J=e.get("EXT_texture_filter_anisotropic");n.texParameterf(N,J.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(C.anisotropy,r.getMaxAnisotropy())),i.get(C).__currentAnisotropy=C.anisotropy}}}function ne(N,C){let J=!1;N.__webglInit===void 0&&(N.__webglInit=!0,C.addEventListener("dispose",M));let le=C.source,F=h.get(le);F===void 0&&(F={},h.set(le,F));let $=L(C);if($!==N.__cacheKey){F[$]===void 0&&(F[$]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,J=!0),F[$].usedTimes++;let he=F[N.__cacheKey];he!==void 0&&(F[N.__cacheKey].usedTimes--,he.usedTimes===0&&S(C)),N.__cacheKey=$,N.__webglTexture=F[$].texture}return J}function W(N,C,J){let le=n.TEXTURE_2D;(C.isDataArrayTexture||C.isCompressedArrayTexture)&&(le=n.TEXTURE_2D_ARRAY),C.isData3DTexture&&(le=n.TEXTURE_3D);let F=ne(N,C),$=C.source;t.bindTexture(le,N.__webglTexture,n.TEXTURE0+J);let he=i.get($);if($.version!==he.__version||F===!0){t.activeTexture(n.TEXTURE0+J);let fe=gt.getPrimaries(gt.workingColorSpace),me=C.colorSpace===Pr?null:gt.getPrimaries(C.colorSpace),ke=C.colorSpace===Pr||fe===me?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,C.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,C.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ke);let pe=x(C.image,!1,r.maxTextureSize);pe=oe(C,pe);let Ae=s.convert(C.format,C.colorSpace),Re=s.convert(C.type),Te=v(C.internalFormat,Ae,Re,C.colorSpace,C.isVideoTexture);te(le,C);let be,Ke=C.mipmaps,Ye=C.isVideoTexture!==!0,st=he.__version===void 0||F===!0,Q=$.dataReady,Le=w(C,pe);if(C.isDepthTexture)Te=b(C.format===Sa,C.type),st&&(Ye?t.texStorage2D(n.TEXTURE_2D,1,Te,pe.width,pe.height):t.texImage2D(n.TEXTURE_2D,0,Te,pe.width,pe.height,0,Ae,Re,null));else if(C.isDataTexture)if(Ke.length>0){Ye&&st&&t.texStorage2D(n.TEXTURE_2D,Le,Te,Ke[0].width,Ke[0].height);for(let ge=0,_e=Ke.length;ge<_e;ge++)be=Ke[ge],Ye?Q&&t.texSubImage2D(n.TEXTURE_2D,ge,0,0,be.width,be.height,Ae,Re,be.data):t.texImage2D(n.TEXTURE_2D,ge,Te,be.width,be.height,0,Ae,Re,be.data);C.generateMipmaps=!1}else Ye?(st&&t.texStorage2D(n.TEXTURE_2D,Le,Te,pe.width,pe.height),Q&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,pe.width,pe.height,Ae,Re,pe.data)):t.texImage2D(n.TEXTURE_2D,0,Te,pe.width,pe.height,0,Ae,Re,pe.data);else if(C.isCompressedTexture)if(C.isCompressedArrayTexture){Ye&&st&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Le,Te,Ke[0].width,Ke[0].height,pe.depth);for(let ge=0,_e=Ke.length;ge<_e;ge++)if(be=Ke[ge],C.format!==On)if(Ae!==null)if(Ye){if(Q)if(C.layerUpdates.size>0){let Ue=Rp(be.width,be.height,C.format,C.type);for(let De of C.layerUpdates){let et=be.data.subarray(De*Ue/be.data.BYTES_PER_ELEMENT,(De+1)*Ue/be.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ge,0,0,De,be.width,be.height,1,Ae,et)}C.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ge,0,0,0,be.width,be.height,pe.depth,Ae,be.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ge,Te,be.width,be.height,pe.depth,0,be.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ye?Q&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,ge,0,0,0,be.width,be.height,pe.depth,Ae,Re,be.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ge,Te,be.width,be.height,pe.depth,0,Ae,Re,be.data)}else{Ye&&st&&t.texStorage2D(n.TEXTURE_2D,Le,Te,Ke[0].width,Ke[0].height);for(let ge=0,_e=Ke.length;ge<_e;ge++)be=Ke[ge],C.format!==On?Ae!==null?Ye?Q&&t.compressedTexSubImage2D(n.TEXTURE_2D,ge,0,0,be.width,be.height,Ae,be.data):t.compressedTexImage2D(n.TEXTURE_2D,ge,Te,be.width,be.height,0,be.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ye?Q&&t.texSubImage2D(n.TEXTURE_2D,ge,0,0,be.width,be.height,Ae,Re,be.data):t.texImage2D(n.TEXTURE_2D,ge,Te,be.width,be.height,0,Ae,Re,be.data)}else if(C.isDataArrayTexture)if(Ye){if(st&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Le,Te,pe.width,pe.height,pe.depth),Q)if(C.layerUpdates.size>0){let ge=Rp(pe.width,pe.height,C.format,C.type);for(let _e of C.layerUpdates){let Ue=pe.data.subarray(_e*ge/pe.data.BYTES_PER_ELEMENT,(_e+1)*ge/pe.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,_e,pe.width,pe.height,1,Ae,Re,Ue)}C.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,pe.width,pe.height,pe.depth,Ae,Re,pe.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Te,pe.width,pe.height,pe.depth,0,Ae,Re,pe.data);else if(C.isData3DTexture)Ye?(st&&t.texStorage3D(n.TEXTURE_3D,Le,Te,pe.width,pe.height,pe.depth),Q&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,pe.width,pe.height,pe.depth,Ae,Re,pe.data)):t.texImage3D(n.TEXTURE_3D,0,Te,pe.width,pe.height,pe.depth,0,Ae,Re,pe.data);else if(C.isFramebufferTexture){if(st)if(Ye)t.texStorage2D(n.TEXTURE_2D,Le,Te,pe.width,pe.height);else{let ge=pe.width,_e=pe.height;for(let Ue=0;Ue<Le;Ue++)t.texImage2D(n.TEXTURE_2D,Ue,Te,ge,_e,0,Ae,Re,null),ge>>=1,_e>>=1}}else if(Ke.length>0){if(Ye&&st){let ge=ae(Ke[0]);t.texStorage2D(n.TEXTURE_2D,Le,Te,ge.width,ge.height)}for(let ge=0,_e=Ke.length;ge<_e;ge++)be=Ke[ge],Ye?Q&&t.texSubImage2D(n.TEXTURE_2D,ge,0,0,Ae,Re,be):t.texImage2D(n.TEXTURE_2D,ge,Te,Ae,Re,be);C.generateMipmaps=!1}else if(Ye){if(st){let ge=ae(pe);t.texStorage2D(n.TEXTURE_2D,Le,Te,ge.width,ge.height)}Q&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Ae,Re,pe)}else t.texImage2D(n.TEXTURE_2D,0,Te,Ae,Re,pe);g(C)&&f(le),he.__version=$.version,C.onUpdate&&C.onUpdate(C)}N.__version=C.version}function z(N,C,J){if(C.image.length!==6)return;let le=ne(N,C),F=C.source;t.bindTexture(n.TEXTURE_CUBE_MAP,N.__webglTexture,n.TEXTURE0+J);let $=i.get(F);if(F.version!==$.__version||le===!0){t.activeTexture(n.TEXTURE0+J);let he=gt.getPrimaries(gt.workingColorSpace),fe=C.colorSpace===Pr?null:gt.getPrimaries(C.colorSpace),me=C.colorSpace===Pr||he===fe?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,C.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,C.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,me);let ke=C.isCompressedTexture||C.image[0].isCompressedTexture,pe=C.image[0]&&C.image[0].isDataTexture,Ae=[];for(let _e=0;_e<6;_e++)!ke&&!pe?Ae[_e]=x(C.image[_e],!0,r.maxCubemapSize):Ae[_e]=pe?C.image[_e].image:C.image[_e],Ae[_e]=oe(C,Ae[_e]);let Re=Ae[0],Te=s.convert(C.format,C.colorSpace),be=s.convert(C.type),Ke=v(C.internalFormat,Te,be,C.colorSpace),Ye=C.isVideoTexture!==!0,st=$.__version===void 0||le===!0,Q=F.dataReady,Le=w(C,Re);te(n.TEXTURE_CUBE_MAP,C);let ge;if(ke){Ye&&st&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Le,Ke,Re.width,Re.height);for(let _e=0;_e<6;_e++){ge=Ae[_e].mipmaps;for(let Ue=0;Ue<ge.length;Ue++){let De=ge[Ue];C.format!==On?Te!==null?Ye?Q&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Ue,0,0,De.width,De.height,Te,De.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Ue,Ke,De.width,De.height,0,De.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ye?Q&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Ue,0,0,De.width,De.height,Te,be,De.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Ue,Ke,De.width,De.height,0,Te,be,De.data)}}}else{if(ge=C.mipmaps,Ye&&st){ge.length>0&&Le++;let _e=ae(Ae[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Le,Ke,_e.width,_e.height)}for(let _e=0;_e<6;_e++)if(pe){Ye?Q&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,0,0,Ae[_e].width,Ae[_e].height,Te,be,Ae[_e].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,Ke,Ae[_e].width,Ae[_e].height,0,Te,be,Ae[_e].data);for(let Ue=0;Ue<ge.length;Ue++){let et=ge[Ue].image[_e].image;Ye?Q&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Ue+1,0,0,et.width,et.height,Te,be,et.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Ue+1,Ke,et.width,et.height,0,Te,be,et.data)}}else{Ye?Q&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,0,0,Te,be,Ae[_e]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,Ke,Te,be,Ae[_e]);for(let Ue=0;Ue<ge.length;Ue++){let De=ge[Ue];Ye?Q&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Ue+1,0,0,Te,be,De.image[_e]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Ue+1,Ke,Te,be,De.image[_e])}}}g(C)&&f(n.TEXTURE_CUBE_MAP),$.__version=F.version,C.onUpdate&&C.onUpdate(C)}N.__version=C.version}function ee(N,C,J,le,F,$){let he=s.convert(J.format,J.colorSpace),fe=s.convert(J.type),me=v(J.internalFormat,he,fe,J.colorSpace),ke=i.get(C),pe=i.get(J);if(pe.__renderTarget=C,!ke.__hasExternalTextures){let Ae=Math.max(1,C.width>>$),Re=Math.max(1,C.height>>$);F===n.TEXTURE_3D||F===n.TEXTURE_2D_ARRAY?t.texImage3D(F,$,me,Ae,Re,C.depth,0,he,fe,null):t.texImage2D(F,$,me,Ae,Re,0,he,fe,null)}t.bindFramebuffer(n.FRAMEBUFFER,N),K(C)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,le,F,pe.__webglTexture,0,Y(C)):(F===n.TEXTURE_2D||F>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&F<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,le,F,pe.__webglTexture,$),t.bindFramebuffer(n.FRAMEBUFFER,null)}function ie(N,C,J){if(n.bindRenderbuffer(n.RENDERBUFFER,N),C.depthBuffer){let le=C.depthTexture,F=le&&le.isDepthTexture?le.type:null,$=b(C.stencilBuffer,F),he=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,fe=Y(C);K(C)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,fe,$,C.width,C.height):J?n.renderbufferStorageMultisample(n.RENDERBUFFER,fe,$,C.width,C.height):n.renderbufferStorage(n.RENDERBUFFER,$,C.width,C.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,he,n.RENDERBUFFER,N)}else{let le=C.textures;for(let F=0;F<le.length;F++){let $=le[F],he=s.convert($.format,$.colorSpace),fe=s.convert($.type),me=v($.internalFormat,he,fe,$.colorSpace),ke=Y(C);J&&K(C)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,ke,me,C.width,C.height):K(C)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ke,me,C.width,C.height):n.renderbufferStorage(n.RENDERBUFFER,me,C.width,C.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function ye(N,C){if(C&&C.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,N),!(C.depthTexture&&C.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let le=i.get(C.depthTexture);le.__renderTarget=C,(!le.__webglTexture||C.depthTexture.image.width!==C.width||C.depthTexture.image.height!==C.height)&&(C.depthTexture.image.width=C.width,C.depthTexture.image.height=C.height,C.depthTexture.needsUpdate=!0),O(C.depthTexture,0);let F=le.__webglTexture,$=Y(C);if(C.depthTexture.format===da)K(C)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,F,0,$):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,F,0);else if(C.depthTexture.format===Sa)K(C)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,F,0,$):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,F,0);else throw new Error("Unknown depthTexture format")}function Pe(N){let C=i.get(N),J=N.isWebGLCubeRenderTarget===!0;if(C.__boundDepthTexture!==N.depthTexture){let le=N.depthTexture;if(C.__depthDisposeCallback&&C.__depthDisposeCallback(),le){let F=()=>{delete C.__boundDepthTexture,delete C.__depthDisposeCallback,le.removeEventListener("dispose",F)};le.addEventListener("dispose",F),C.__depthDisposeCallback=F}C.__boundDepthTexture=le}if(N.depthTexture&&!C.__autoAllocateDepthBuffer){if(J)throw new Error("target.depthTexture not supported in Cube render targets");ye(C.__webglFramebuffer,N)}else if(J){C.__webglDepthbuffer=[];for(let le=0;le<6;le++)if(t.bindFramebuffer(n.FRAMEBUFFER,C.__webglFramebuffer[le]),C.__webglDepthbuffer[le]===void 0)C.__webglDepthbuffer[le]=n.createRenderbuffer(),ie(C.__webglDepthbuffer[le],N,!1);else{let F=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,$=C.__webglDepthbuffer[le];n.bindRenderbuffer(n.RENDERBUFFER,$),n.framebufferRenderbuffer(n.FRAMEBUFFER,F,n.RENDERBUFFER,$)}}else if(t.bindFramebuffer(n.FRAMEBUFFER,C.__webglFramebuffer),C.__webglDepthbuffer===void 0)C.__webglDepthbuffer=n.createRenderbuffer(),ie(C.__webglDepthbuffer,N,!1);else{let le=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,F=C.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,F),n.framebufferRenderbuffer(n.FRAMEBUFFER,le,n.RENDERBUFFER,F)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function we(N,C,J){let le=i.get(N);C!==void 0&&ee(le.__webglFramebuffer,N,N.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),J!==void 0&&Pe(N)}function Se(N){let C=N.texture,J=i.get(N),le=i.get(C);N.addEventListener("dispose",T);let F=N.textures,$=N.isWebGLCubeRenderTarget===!0,he=F.length>1;if(he||(le.__webglTexture===void 0&&(le.__webglTexture=n.createTexture()),le.__version=C.version,o.memory.textures++),$){J.__webglFramebuffer=[];for(let fe=0;fe<6;fe++)if(C.mipmaps&&C.mipmaps.length>0){J.__webglFramebuffer[fe]=[];for(let me=0;me<C.mipmaps.length;me++)J.__webglFramebuffer[fe][me]=n.createFramebuffer()}else J.__webglFramebuffer[fe]=n.createFramebuffer()}else{if(C.mipmaps&&C.mipmaps.length>0){J.__webglFramebuffer=[];for(let fe=0;fe<C.mipmaps.length;fe++)J.__webglFramebuffer[fe]=n.createFramebuffer()}else J.__webglFramebuffer=n.createFramebuffer();if(he)for(let fe=0,me=F.length;fe<me;fe++){let ke=i.get(F[fe]);ke.__webglTexture===void 0&&(ke.__webglTexture=n.createTexture(),o.memory.textures++)}if(N.samples>0&&K(N)===!1){J.__webglMultisampledFramebuffer=n.createFramebuffer(),J.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,J.__webglMultisampledFramebuffer);for(let fe=0;fe<F.length;fe++){let me=F[fe];J.__webglColorRenderbuffer[fe]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,J.__webglColorRenderbuffer[fe]);let ke=s.convert(me.format,me.colorSpace),pe=s.convert(me.type),Ae=v(me.internalFormat,ke,pe,me.colorSpace,N.isXRRenderTarget===!0),Re=Y(N);n.renderbufferStorageMultisample(n.RENDERBUFFER,Re,Ae,N.width,N.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+fe,n.RENDERBUFFER,J.__webglColorRenderbuffer[fe])}n.bindRenderbuffer(n.RENDERBUFFER,null),N.depthBuffer&&(J.__webglDepthRenderbuffer=n.createRenderbuffer(),ie(J.__webglDepthRenderbuffer,N,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if($){t.bindTexture(n.TEXTURE_CUBE_MAP,le.__webglTexture),te(n.TEXTURE_CUBE_MAP,C);for(let fe=0;fe<6;fe++)if(C.mipmaps&&C.mipmaps.length>0)for(let me=0;me<C.mipmaps.length;me++)ee(J.__webglFramebuffer[fe][me],N,C,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,me);else ee(J.__webglFramebuffer[fe],N,C,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0);g(C)&&f(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(he){for(let fe=0,me=F.length;fe<me;fe++){let ke=F[fe],pe=i.get(ke);t.bindTexture(n.TEXTURE_2D,pe.__webglTexture),te(n.TEXTURE_2D,ke),ee(J.__webglFramebuffer,N,ke,n.COLOR_ATTACHMENT0+fe,n.TEXTURE_2D,0),g(ke)&&f(n.TEXTURE_2D)}t.unbindTexture()}else{let fe=n.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(fe=N.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(fe,le.__webglTexture),te(fe,C),C.mipmaps&&C.mipmaps.length>0)for(let me=0;me<C.mipmaps.length;me++)ee(J.__webglFramebuffer[me],N,C,n.COLOR_ATTACHMENT0,fe,me);else ee(J.__webglFramebuffer,N,C,n.COLOR_ATTACHMENT0,fe,0);g(C)&&f(fe),t.unbindTexture()}N.depthBuffer&&Pe(N)}function Ce(N){let C=N.textures;for(let J=0,le=C.length;J<le;J++){let F=C[J];if(g(F)){let $=y(N),he=i.get(F).__webglTexture;t.bindTexture($,he),f($),t.unbindTexture()}}}let X=[],k=[];function de(N){if(N.samples>0){if(K(N)===!1){let C=N.textures,J=N.width,le=N.height,F=n.COLOR_BUFFER_BIT,$=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,he=i.get(N),fe=C.length>1;if(fe)for(let me=0;me<C.length;me++)t.bindFramebuffer(n.FRAMEBUFFER,he.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+me,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,he.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+me,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,he.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,he.__webglFramebuffer);for(let me=0;me<C.length;me++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(F|=n.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(F|=n.STENCIL_BUFFER_BIT)),fe){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,he.__webglColorRenderbuffer[me]);let ke=i.get(C[me]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,ke,0)}n.blitFramebuffer(0,0,J,le,0,0,J,le,F,n.NEAREST),l===!0&&(X.length=0,k.length=0,X.push(n.COLOR_ATTACHMENT0+me),N.depthBuffer&&N.resolveDepthBuffer===!1&&(X.push($),k.push($),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,k)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,X))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),fe)for(let me=0;me<C.length;me++){t.bindFramebuffer(n.FRAMEBUFFER,he.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+me,n.RENDERBUFFER,he.__webglColorRenderbuffer[me]);let ke=i.get(C[me]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,he.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+me,n.TEXTURE_2D,ke,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,he.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.resolveDepthBuffer===!1&&l){let C=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[C])}}}function Y(N){return Math.min(r.maxSamples,N.samples)}function K(N){let C=i.get(N);return N.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&C.__useRenderToTexture!==!1}function Z(N){let C=o.render.frame;d.get(N)!==C&&(d.set(N,C),N.update())}function oe(N,C){let J=N.colorSpace,le=N.format,F=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||J!==yn&&J!==Pr&&(gt.getTransfer(J)===Rt?(le!==On||F!==tr)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",J)),C}function ae(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(c.width=N.naturalWidth||N.width,c.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(c.width=N.displayWidth,c.height=N.displayHeight):(c.width=N.width,c.height=N.height),c}this.allocateTextureUnit=I,this.resetTextureUnits=R,this.setTexture2D=O,this.setTexture2DArray=B,this.setTexture3D=D,this.setTextureCube=P,this.rebindTextures=we,this.setupRenderTarget=Se,this.updateRenderTargetMipmap=Ce,this.updateMultisampleRenderTarget=de,this.setupDepthRenderbuffer=Pe,this.setupFrameBufferTexture=ee,this.useMultisampledRTT=K}function vS(n,e){function t(i,r=Pr){let s,o=gt.getTransfer(r);if(i===tr)return n.UNSIGNED_BYTE;if(i===Mu)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Su)return n.UNSIGNED_SHORT_5_5_5_1;if(i===hp)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===dp)return n.BYTE;if(i===up)return n.SHORT;if(i===wa)return n.UNSIGNED_SHORT;if(i===wu)return n.INT;if(i===fs)return n.UNSIGNED_INT;if(i===xi)return n.FLOAT;if(i===Ir)return n.HALF_FLOAT;if(i===fp)return n.ALPHA;if(i===pp)return n.RGB;if(i===On)return n.RGBA;if(i===mp)return n.LUMINANCE;if(i===gp)return n.LUMINANCE_ALPHA;if(i===da)return n.DEPTH_COMPONENT;if(i===Sa)return n.DEPTH_STENCIL;if(i===Tu)return n.RED;if(i===Au)return n.RED_INTEGER;if(i===xp)return n.RG;if(i===Eu)return n.RG_INTEGER;if(i===Ru)return n.RGBA_INTEGER;if(i===oc||i===ac||i===lc||i===cc)if(o===Rt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===oc)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ac)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===lc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===cc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===oc)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ac)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===lc)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===cc)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Cu||i===ku||i===Iu||i===Pu)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Cu)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===ku)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Iu)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Pu)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Lu||i===Du||i===Nu)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Lu||i===Du)return o===Rt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===Nu)return o===Rt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Bu||i===Uu||i===Fu||i===Ou||i===zu||i===Hu||i===Gu||i===Vu||i===Wu||i===qu||i===Xu||i===$u||i===Yu||i===Ku)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Bu)return o===Rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Uu)return o===Rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Fu)return o===Rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Ou)return o===Rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===zu)return o===Rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Hu)return o===Rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Gu)return o===Rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Vu)return o===Rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Wu)return o===Rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===qu)return o===Rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Xu)return o===Rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===$u)return o===Rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Yu)return o===Rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Ku)return o===Rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===dc||i===Zu||i===ju)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===dc)return o===Rt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Zu)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===ju)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===vp||i===Ju||i===Qu||i===eh)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===dc)return s.COMPRESSED_RED_RGTC1_EXT;if(i===Ju)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Qu)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===eh)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ma?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var bS=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,yS=`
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

}`,Hp=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,i){if(this.texture===null){let r=new $t,s=e.properties.get(r);s.__webglTexture=t.texture,(t.depthNear!==i.depthNear||t.depthFar!==i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new rn({vertexShader:bS,fragmentShader:yS,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new rt(new un(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Gp=class extends wr{constructor(e,t){super();let i=this,r=null,s=1,o=null,a="local-floor",l=1,c=null,d=null,u=null,h=null,p=null,m=null,x=new Hp,g=t.getContextAttributes(),f=null,y=null,v=[],b=[],w=new Me,M=null,T=new Jt;T.viewport=new _t;let E=new Jt;E.viewport=new _t;let S=[T,E],_=new uu,A=null,R=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(W){let z=v[W];return z===void 0&&(z=new fa,v[W]=z),z.getTargetRaySpace()},this.getControllerGrip=function(W){let z=v[W];return z===void 0&&(z=new fa,v[W]=z),z.getGripSpace()},this.getHand=function(W){let z=v[W];return z===void 0&&(z=new fa,v[W]=z),z.getHandSpace()};function I(W){let z=b.indexOf(W.inputSource);if(z===-1)return;let ee=v[z];ee!==void 0&&(ee.update(W.inputSource,W.frame,c||o),ee.dispatchEvent({type:W.type,data:W.inputSource}))}function L(){r.removeEventListener("select",I),r.removeEventListener("selectstart",I),r.removeEventListener("selectend",I),r.removeEventListener("squeeze",I),r.removeEventListener("squeezestart",I),r.removeEventListener("squeezeend",I),r.removeEventListener("end",L),r.removeEventListener("inputsourceschange",O);for(let W=0;W<v.length;W++){let z=b[W];z!==null&&(b[W]=null,v[W].disconnect(z))}A=null,R=null,x.reset(),e.setRenderTarget(f),p=null,h=null,u=null,r=null,y=null,ne.stop(),i.isPresenting=!1,e.setPixelRatio(M),e.setSize(w.width,w.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(W){s=W,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(W){a=W,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(W){c=W},this.getBaseLayer=function(){return h!==null?h:p},this.getBinding=function(){return u},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(W){if(r=W,r!==null){if(f=e.getRenderTarget(),r.addEventListener("select",I),r.addEventListener("selectstart",I),r.addEventListener("selectend",I),r.addEventListener("squeeze",I),r.addEventListener("squeezestart",I),r.addEventListener("squeezeend",I),r.addEventListener("end",L),r.addEventListener("inputsourceschange",O),g.xrCompatible!==!0&&await t.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(w),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let ee=null,ie=null,ye=null;g.depth&&(ye=g.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ee=g.stencil?Sa:da,ie=g.stencil?Ma:fs);let Pe={colorFormat:t.RGBA8,depthFormat:ye,scaleFactor:s};u=new XRWebGLBinding(r,t),h=u.createProjectionLayer(Pe),r.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),y=new qn(h.textureWidth,h.textureHeight,{format:On,type:tr,depthTexture:new eo(h.textureWidth,h.textureHeight,ie,void 0,void 0,void 0,void 0,void 0,void 0,ee),stencilBuffer:g.stencil,colorSpace:e.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1})}else{let ee={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(r,t,ee),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),y=new qn(p.framebufferWidth,p.framebufferHeight,{format:On,type:tr,colorSpace:e.outputColorSpace,stencilBuffer:g.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await r.requestReferenceSpace(a),ne.setContext(r),ne.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function O(W){for(let z=0;z<W.removed.length;z++){let ee=W.removed[z],ie=b.indexOf(ee);ie>=0&&(b[ie]=null,v[ie].disconnect(ee))}for(let z=0;z<W.added.length;z++){let ee=W.added[z],ie=b.indexOf(ee);if(ie===-1){for(let Pe=0;Pe<v.length;Pe++)if(Pe>=b.length){b.push(ee),ie=Pe;break}else if(b[Pe]===null){b[Pe]=ee,ie=Pe;break}if(ie===-1)break}let ye=v[ie];ye&&ye.connect(ee)}}let B=new H,D=new H;function P(W,z,ee){B.setFromMatrixPosition(z.matrixWorld),D.setFromMatrixPosition(ee.matrixWorld);let ie=B.distanceTo(D),ye=z.projectionMatrix.elements,Pe=ee.projectionMatrix.elements,we=ye[14]/(ye[10]-1),Se=ye[14]/(ye[10]+1),Ce=(ye[9]+1)/ye[5],X=(ye[9]-1)/ye[5],k=(ye[8]-1)/ye[0],de=(Pe[8]+1)/Pe[0],Y=we*k,K=we*de,Z=ie/(-k+de),oe=Z*-k;if(z.matrixWorld.decompose(W.position,W.quaternion,W.scale),W.translateX(oe),W.translateZ(Z),W.matrixWorld.compose(W.position,W.quaternion,W.scale),W.matrixWorldInverse.copy(W.matrixWorld).invert(),ye[10]===-1)W.projectionMatrix.copy(z.projectionMatrix),W.projectionMatrixInverse.copy(z.projectionMatrixInverse);else{let ae=we+Z,N=Se+Z,C=Y-oe,J=K+(ie-oe),le=Ce*Se/N*ae,F=X*Se/N*ae;W.projectionMatrix.makePerspective(C,J,le,F,ae,N),W.projectionMatrixInverse.copy(W.projectionMatrix).invert()}}function G(W,z){z===null?W.matrixWorld.copy(W.matrix):W.matrixWorld.multiplyMatrices(z.matrixWorld,W.matrix),W.matrixWorldInverse.copy(W.matrixWorld).invert()}this.updateCamera=function(W){if(r===null)return;let z=W.near,ee=W.far;x.texture!==null&&(x.depthNear>0&&(z=x.depthNear),x.depthFar>0&&(ee=x.depthFar)),_.near=E.near=T.near=z,_.far=E.far=T.far=ee,(A!==_.near||R!==_.far)&&(r.updateRenderState({depthNear:_.near,depthFar:_.far}),A=_.near,R=_.far),T.layers.mask=W.layers.mask|2,E.layers.mask=W.layers.mask|4,_.layers.mask=T.layers.mask|E.layers.mask;let ie=W.parent,ye=_.cameras;G(_,ie);for(let Pe=0;Pe<ye.length;Pe++)G(ye[Pe],ie);ye.length===2?P(_,T,E):_.projectionMatrix.copy(T.projectionMatrix),V(W,_,ie)};function V(W,z,ee){ee===null?W.matrix.copy(z.matrixWorld):(W.matrix.copy(ee.matrixWorld),W.matrix.invert(),W.matrix.multiply(z.matrixWorld)),W.matrix.decompose(W.position,W.quaternion,W.scale),W.updateMatrixWorld(!0),W.projectionMatrix.copy(z.projectionMatrix),W.projectionMatrixInverse.copy(z.projectionMatrixInverse),W.isPerspectiveCamera&&(W.fov=$s*2*Math.atan(1/W.projectionMatrix.elements[5]),W.zoom=1)}this.getCamera=function(){return _},this.getFoveation=function(){if(!(h===null&&p===null))return l},this.setFoveation=function(W){l=W,h!==null&&(h.fixedFoveation=W),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=W)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(_)};let q=null;function te(W,z){if(d=z.getViewerPose(c||o),m=z,d!==null){let ee=d.views;p!==null&&(e.setRenderTargetFramebuffer(y,p.framebuffer),e.setRenderTarget(y));let ie=!1;ee.length!==_.cameras.length&&(_.cameras.length=0,ie=!0);for(let we=0;we<ee.length;we++){let Se=ee[we],Ce=null;if(p!==null)Ce=p.getViewport(Se);else{let k=u.getViewSubImage(h,Se);Ce=k.viewport,we===0&&(e.setRenderTargetTextures(y,k.colorTexture,k.depthStencilTexture),e.setRenderTarget(y))}let X=S[we];X===void 0&&(X=new Jt,X.layers.enable(we),X.viewport=new _t,S[we]=X),X.matrix.fromArray(Se.transform.matrix),X.matrix.decompose(X.position,X.quaternion,X.scale),X.projectionMatrix.fromArray(Se.projectionMatrix),X.projectionMatrixInverse.copy(X.projectionMatrix).invert(),X.viewport.set(Ce.x,Ce.y,Ce.width,Ce.height),we===0&&(_.matrix.copy(X.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale)),ie===!0&&_.cameras.push(X)}let ye=r.enabledFeatures;if(ye&&ye.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&u){let we=u.getDepthInformation(ee[0]);we&&we.isValid&&we.texture&&x.init(e,we,r.renderState)}}for(let ee=0;ee<v.length;ee++){let ie=b[ee],ye=v[ee];ie!==null&&ye!==void 0&&ye.update(ie,z,c||o)}q&&q(W,z),z.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:z}),m=null}let ne=new q1;ne.setAnimationLoop(te),this.setAnimationLoop=function(W){q=W},this.dispose=function(){}}},uo=new $n,_S=new ot;function wS(n,e){function t(g,f){g.matrixAutoUpdate===!0&&g.updateMatrix(),f.value.copy(g.matrix)}function i(g,f){f.color.getRGB(g.fogColor.value,Sp(n)),f.isFog?(g.fogNear.value=f.near,g.fogFar.value=f.far):f.isFogExp2&&(g.fogDensity.value=f.density)}function r(g,f,y,v,b){f.isMeshBasicMaterial||f.isMeshLambertMaterial?s(g,f):f.isMeshToonMaterial?(s(g,f),u(g,f)):f.isMeshPhongMaterial?(s(g,f),d(g,f)):f.isMeshStandardMaterial?(s(g,f),h(g,f),f.isMeshPhysicalMaterial&&p(g,f,b)):f.isMeshMatcapMaterial?(s(g,f),m(g,f)):f.isMeshDepthMaterial?s(g,f):f.isMeshDistanceMaterial?(s(g,f),x(g,f)):f.isMeshNormalMaterial?s(g,f):f.isLineBasicMaterial?(o(g,f),f.isLineDashedMaterial&&a(g,f)):f.isPointsMaterial?l(g,f,y,v):f.isSpriteMaterial?c(g,f):f.isShadowMaterial?(g.color.value.copy(f.color),g.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function s(g,f){g.opacity.value=f.opacity,f.color&&g.diffuse.value.copy(f.color),f.emissive&&g.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(g.map.value=f.map,t(f.map,g.mapTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,t(f.alphaMap,g.alphaMapTransform)),f.bumpMap&&(g.bumpMap.value=f.bumpMap,t(f.bumpMap,g.bumpMapTransform),g.bumpScale.value=f.bumpScale,f.side===Mn&&(g.bumpScale.value*=-1)),f.normalMap&&(g.normalMap.value=f.normalMap,t(f.normalMap,g.normalMapTransform),g.normalScale.value.copy(f.normalScale),f.side===Mn&&g.normalScale.value.negate()),f.displacementMap&&(g.displacementMap.value=f.displacementMap,t(f.displacementMap,g.displacementMapTransform),g.displacementScale.value=f.displacementScale,g.displacementBias.value=f.displacementBias),f.emissiveMap&&(g.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,g.emissiveMapTransform)),f.specularMap&&(g.specularMap.value=f.specularMap,t(f.specularMap,g.specularMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest);let y=e.get(f),v=y.envMap,b=y.envMapRotation;v&&(g.envMap.value=v,uo.copy(b),uo.x*=-1,uo.y*=-1,uo.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(uo.y*=-1,uo.z*=-1),g.envMapRotation.value.setFromMatrix4(_S.makeRotationFromEuler(uo)),g.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=f.reflectivity,g.ior.value=f.ior,g.refractionRatio.value=f.refractionRatio),f.lightMap&&(g.lightMap.value=f.lightMap,g.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,g.lightMapTransform)),f.aoMap&&(g.aoMap.value=f.aoMap,g.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,g.aoMapTransform))}function o(g,f){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,f.map&&(g.map.value=f.map,t(f.map,g.mapTransform))}function a(g,f){g.dashSize.value=f.dashSize,g.totalSize.value=f.dashSize+f.gapSize,g.scale.value=f.scale}function l(g,f,y,v){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,g.size.value=f.size*y,g.scale.value=v*.5,f.map&&(g.map.value=f.map,t(f.map,g.uvTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,t(f.alphaMap,g.alphaMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest)}function c(g,f){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,g.rotation.value=f.rotation,f.map&&(g.map.value=f.map,t(f.map,g.mapTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,t(f.alphaMap,g.alphaMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest)}function d(g,f){g.specular.value.copy(f.specular),g.shininess.value=Math.max(f.shininess,1e-4)}function u(g,f){f.gradientMap&&(g.gradientMap.value=f.gradientMap)}function h(g,f){g.metalness.value=f.metalness,f.metalnessMap&&(g.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,g.metalnessMapTransform)),g.roughness.value=f.roughness,f.roughnessMap&&(g.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,g.roughnessMapTransform)),f.envMap&&(g.envMapIntensity.value=f.envMapIntensity)}function p(g,f,y){g.ior.value=f.ior,f.sheen>0&&(g.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),g.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(g.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,g.sheenColorMapTransform)),f.sheenRoughnessMap&&(g.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,g.sheenRoughnessMapTransform))),f.clearcoat>0&&(g.clearcoat.value=f.clearcoat,g.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(g.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,g.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(g.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Mn&&g.clearcoatNormalScale.value.negate())),f.dispersion>0&&(g.dispersion.value=f.dispersion),f.iridescence>0&&(g.iridescence.value=f.iridescence,g.iridescenceIOR.value=f.iridescenceIOR,g.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(g.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,g.iridescenceMapTransform)),f.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),f.transmission>0&&(g.transmission.value=f.transmission,g.transmissionSamplerMap.value=y.texture,g.transmissionSamplerSize.value.set(y.width,y.height),f.transmissionMap&&(g.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,g.transmissionMapTransform)),g.thickness.value=f.thickness,f.thicknessMap&&(g.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=f.attenuationDistance,g.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(g.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(g.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=f.specularIntensity,g.specularColor.value.copy(f.specularColor),f.specularColorMap&&(g.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,g.specularColorMapTransform)),f.specularIntensityMap&&(g.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,f){f.matcap&&(g.matcap.value=f.matcap)}function x(g,f){let y=e.get(f).light;g.referencePosition.value.setFromMatrixPosition(y.matrixWorld),g.nearDistance.value=y.shadow.camera.near,g.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function MS(n,e,t,i){let r={},s={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,v){let b=v.program;i.uniformBlockBinding(y,b)}function c(y,v){let b=r[y.id];b===void 0&&(m(y),b=d(y),r[y.id]=b,y.addEventListener("dispose",g));let w=v.program;i.updateUBOMapping(y,w);let M=e.render.frame;s[y.id]!==M&&(h(y),s[y.id]=M)}function d(y){let v=u();y.__bindingPointIndex=v;let b=n.createBuffer(),w=y.__size,M=y.usage;return n.bindBuffer(n.UNIFORM_BUFFER,b),n.bufferData(n.UNIFORM_BUFFER,w,M),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,v,b),b}function u(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(y){let v=r[y.id],b=y.uniforms,w=y.__cache;n.bindBuffer(n.UNIFORM_BUFFER,v);for(let M=0,T=b.length;M<T;M++){let E=Array.isArray(b[M])?b[M]:[b[M]];for(let S=0,_=E.length;S<_;S++){let A=E[S];if(p(A,M,S,w)===!0){let R=A.__offset,I=Array.isArray(A.value)?A.value:[A.value],L=0;for(let O=0;O<I.length;O++){let B=I[O],D=x(B);typeof B=="number"||typeof B=="boolean"?(A.__data[0]=B,n.bufferSubData(n.UNIFORM_BUFFER,R+L,A.__data)):B.isMatrix3?(A.__data[0]=B.elements[0],A.__data[1]=B.elements[1],A.__data[2]=B.elements[2],A.__data[3]=0,A.__data[4]=B.elements[3],A.__data[5]=B.elements[4],A.__data[6]=B.elements[5],A.__data[7]=0,A.__data[8]=B.elements[6],A.__data[9]=B.elements[7],A.__data[10]=B.elements[8],A.__data[11]=0):(B.toArray(A.__data,L),L+=D.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,R,A.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function p(y,v,b,w){let M=y.value,T=v+"_"+b;if(w[T]===void 0)return typeof M=="number"||typeof M=="boolean"?w[T]=M:w[T]=M.clone(),!0;{let E=w[T];if(typeof M=="number"||typeof M=="boolean"){if(E!==M)return w[T]=M,!0}else if(E.equals(M)===!1)return E.copy(M),!0}return!1}function m(y){let v=y.uniforms,b=0,w=16;for(let T=0,E=v.length;T<E;T++){let S=Array.isArray(v[T])?v[T]:[v[T]];for(let _=0,A=S.length;_<A;_++){let R=S[_],I=Array.isArray(R.value)?R.value:[R.value];for(let L=0,O=I.length;L<O;L++){let B=I[L],D=x(B),P=b%w,G=P%D.boundary,V=P+G;b+=G,V!==0&&w-V<D.storage&&(b+=w-V),R.__data=new Float32Array(D.storage/Float32Array.BYTES_PER_ELEMENT),R.__offset=b,b+=D.storage}}}let M=b%w;return M>0&&(b+=w-M),y.__size=b,y.__cache={},this}function x(y){let v={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(v.boundary=4,v.storage=4):y.isVector2?(v.boundary=8,v.storage=8):y.isVector3||y.isColor?(v.boundary=16,v.storage=12):y.isVector4?(v.boundary=16,v.storage=16):y.isMatrix3?(v.boundary=48,v.storage=48):y.isMatrix4?(v.boundary=64,v.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),v}function g(y){let v=y.target;v.removeEventListener("dispose",g);let b=o.indexOf(v.__bindingPointIndex);o.splice(b,1),n.deleteBuffer(r[v.id]),delete r[v.id],delete s[v.id]}function f(){for(let y in r)n.deleteBuffer(r[y]);o=[],r={},s={}}return{bind:l,update:c,dispose:f}}var ka=class{constructor(e={}){let{canvas:t=d1(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:h=!1}=e;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=o;let m=new Uint32Array(4),x=new Int32Array(4),g=null,f=null,y=[],v=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=kr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let b=this,w=!1;this._outputColorSpace=pt;let M=0,T=0,E=null,S=-1,_=null,A=new _t,R=new _t,I=null,L=new qe(0),O=0,B=t.width,D=t.height,P=1,G=null,V=null,q=new _t(0,0,B,D),te=new _t(0,0,B,D),ne=!1,W=new ma,z=!1,ee=!1,ie=new ot,ye=new ot,Pe=new H,we=new _t,Se={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ce=!1;function X(){return E===null?P:1}let k=i;function de(U,re){return t.getContext(U,re)}try{let U={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:d,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"175"}`),t.addEventListener("webglcontextlost",_e,!1),t.addEventListener("webglcontextrestored",Ue,!1),t.addEventListener("webglcontextcreationerror",De,!1),k===null){let re="webgl2";if(k=de(re,U),k===null)throw de(re)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(U){throw console.error("THREE.WebGLRenderer: "+U.message),U}let Y,K,Z,oe,ae,N,C,J,le,F,$,he,fe,me,ke,pe,Ae,Re,Te,be,Ke,Ye,st,Q;function Le(){Y=new HM(k),Y.init(),Ye=new vS(k,Y),K=new DM(k,Y,e,Ye),Z=new gS(k,Y),K.reverseDepthBuffer&&h&&Z.buffers.depth.setReversed(!0),oe=new WM(k),ae=new iS,N=new xS(k,Y,Z,ae,K,Ye,oe),C=new BM(b),J=new zM(b),le=new Z2(k),st=new PM(k,le),F=new GM(k,le,oe,st),$=new XM(k,F,le,oe),Te=new qM(k,K,N),pe=new NM(ae),he=new nS(b,C,J,Y,K,st,pe),fe=new wS(b,ae),me=new sS,ke=new uS(Y),Re=new IM(b,C,J,Z,$,p,l),Ae=new pS(b,$,K),Q=new MS(k,oe,K,Z),be=new LM(k,Y,oe),Ke=new VM(k,Y,oe),oe.programs=he.programs,b.capabilities=K,b.extensions=Y,b.properties=ae,b.renderLists=me,b.shadowMap=Ae,b.state=Z,b.info=oe}Le();let ge=new Gp(b,k);this.xr=ge,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){let U=Y.get("WEBGL_lose_context");U&&U.loseContext()},this.forceContextRestore=function(){let U=Y.get("WEBGL_lose_context");U&&U.restoreContext()},this.getPixelRatio=function(){return P},this.setPixelRatio=function(U){U!==void 0&&(P=U,this.setSize(B,D,!1))},this.getSize=function(U){return U.set(B,D)},this.setSize=function(U,re,ce=!0){if(ge.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}B=U,D=re,t.width=Math.floor(U*P),t.height=Math.floor(re*P),ce===!0&&(t.style.width=U+"px",t.style.height=re+"px"),this.setViewport(0,0,U,re)},this.getDrawingBufferSize=function(U){return U.set(B*P,D*P).floor()},this.setDrawingBufferSize=function(U,re,ce){B=U,D=re,P=ce,t.width=Math.floor(U*ce),t.height=Math.floor(re*ce),this.setViewport(0,0,U,re)},this.getCurrentViewport=function(U){return U.copy(A)},this.getViewport=function(U){return U.copy(q)},this.setViewport=function(U,re,ce,ue){U.isVector4?q.set(U.x,U.y,U.z,U.w):q.set(U,re,ce,ue),Z.viewport(A.copy(q).multiplyScalar(P).round())},this.getScissor=function(U){return U.copy(te)},this.setScissor=function(U,re,ce,ue){U.isVector4?te.set(U.x,U.y,U.z,U.w):te.set(U,re,ce,ue),Z.scissor(R.copy(te).multiplyScalar(P).round())},this.getScissorTest=function(){return ne},this.setScissorTest=function(U){Z.setScissorTest(ne=U)},this.setOpaqueSort=function(U){G=U},this.setTransparentSort=function(U){V=U},this.getClearColor=function(U){return U.copy(Re.getClearColor())},this.setClearColor=function(){Re.setClearColor(...arguments)},this.getClearAlpha=function(){return Re.getClearAlpha()},this.setClearAlpha=function(){Re.setClearAlpha(...arguments)},this.clear=function(U=!0,re=!0,ce=!0){let ue=0;if(U){let se=!1;if(E!==null){let Ee=E.texture.format;se=Ee===Ru||Ee===Eu||Ee===Au}if(se){let Ee=E.texture.type,Be=Ee===tr||Ee===fs||Ee===wa||Ee===Ma||Ee===Mu||Ee===Su,Oe=Re.getClearColor(),ze=Re.getClearAlpha(),it=Oe.r,tt=Oe.g,Ze=Oe.b;Be?(m[0]=it,m[1]=tt,m[2]=Ze,m[3]=ze,k.clearBufferuiv(k.COLOR,0,m)):(x[0]=it,x[1]=tt,x[2]=Ze,x[3]=ze,k.clearBufferiv(k.COLOR,0,x))}else ue|=k.COLOR_BUFFER_BIT}re&&(ue|=k.DEPTH_BUFFER_BIT),ce&&(ue|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),k.clear(ue)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",_e,!1),t.removeEventListener("webglcontextrestored",Ue,!1),t.removeEventListener("webglcontextcreationerror",De,!1),Re.dispose(),me.dispose(),ke.dispose(),ae.dispose(),C.dispose(),J.dispose(),$.dispose(),st.dispose(),Q.dispose(),he.dispose(),ge.dispose(),ge.removeEventListener("sessionstart",Ve),ge.removeEventListener("sessionend",ht),je.stop()};function _e(U){U.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),w=!0}function Ue(){console.log("THREE.WebGLRenderer: Context Restored."),w=!1;let U=oe.autoReset,re=Ae.enabled,ce=Ae.autoUpdate,ue=Ae.needsUpdate,se=Ae.type;Le(),oe.autoReset=U,Ae.enabled=re,Ae.autoUpdate=ce,Ae.needsUpdate=ue,Ae.type=se}function De(U){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",U.statusMessage)}function et(U){let re=U.target;re.removeEventListener("dispose",et),kt(re)}function kt(U){Ht(U),ae.remove(U)}function Ht(U){let re=ae.get(U).programs;re!==void 0&&(re.forEach(function(ce){he.releaseProgram(ce)}),U.isShaderMaterial&&he.releaseShaderCache(U))}this.renderBufferDirect=function(U,re,ce,ue,se,Ee){re===null&&(re=Se);let Be=se.isMesh&&se.matrixWorld.determinant()<0,Oe=Ge(U,re,ce,ue,se);Z.setMaterial(ue,Be);let ze=ce.index,it=1;if(ue.wireframe===!0){if(ze=F.getWireframeAttribute(ce),ze===void 0)return;it=2}let tt=ce.drawRange,Ze=ce.attributes.position,bt=tt.start*it,Tt=(tt.start+tt.count)*it;Ee!==null&&(bt=Math.max(bt,Ee.start*it),Tt=Math.min(Tt,(Ee.start+Ee.count)*it)),ze!==null?(bt=Math.max(bt,0),Tt=Math.min(Tt,ze.count)):Ze!=null&&(bt=Math.max(bt,0),Tt=Math.min(Tt,Ze.count));let Zt=Tt-bt;if(Zt<0||Zt===1/0)return;st.setup(se,ue,Oe,ce,ze);let Gt,yt=be;if(ze!==null&&(Gt=le.get(ze),yt=Ke,yt.setIndex(Gt)),se.isMesh)ue.wireframe===!0?(Z.setLineWidth(ue.wireframeLinewidth*X()),yt.setMode(k.LINES)):yt.setMode(k.TRIANGLES);else if(se.isLine){let Je=ue.linewidth;Je===void 0&&(Je=1),Z.setLineWidth(Je*X()),se.isLineSegments?yt.setMode(k.LINES):se.isLineLoop?yt.setMode(k.LINE_LOOP):yt.setMode(k.LINE_STRIP)}else se.isPoints?yt.setMode(k.POINTS):se.isSprite&&yt.setMode(k.TRIANGLES);if(se.isBatchedMesh)if(se._multiDrawInstances!==null)hc("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),yt.renderMultiDrawInstances(se._multiDrawStarts,se._multiDrawCounts,se._multiDrawCount,se._multiDrawInstances);else if(Y.get("WEBGL_multi_draw"))yt.renderMultiDraw(se._multiDrawStarts,se._multiDrawCounts,se._multiDrawCount);else{let Je=se._multiDrawStarts,vn=se._multiDrawCounts,At=se._multiDrawCount,Ti=ze?le.get(ze).bytesPerElement:1,Go=ae.get(ue).currentProgram.getUniforms();for(let Qn=0;Qn<At;Qn++)Go.setValue(k,"_gl_DrawID",Qn),yt.render(Je[Qn]/Ti,vn[Qn])}else if(se.isInstancedMesh)yt.renderInstances(bt,Zt,se.count);else if(ce.isInstancedBufferGeometry){let Je=ce._maxInstanceCount!==void 0?ce._maxInstanceCount:1/0,vn=Math.min(ce.instanceCount,Je);yt.renderInstances(bt,Zt,vn)}else yt.render(bt,Zt)};function ut(U,re,ce){U.transparent===!0&&U.side===Dt&&U.forceSinglePass===!1?(U.side=Mn,U.needsUpdate=!0,Ie(U,re,ce),U.side=ki,U.needsUpdate=!0,Ie(U,re,ce),U.side=Dt):Ie(U,re,ce)}this.compile=function(U,re,ce=null){ce===null&&(ce=U),f=ke.get(ce),f.init(re),v.push(f),ce.traverseVisible(function(se){se.isLight&&se.layers.test(re.layers)&&(f.pushLight(se),se.castShadow&&f.pushShadow(se))}),U!==ce&&U.traverseVisible(function(se){se.isLight&&se.layers.test(re.layers)&&(f.pushLight(se),se.castShadow&&f.pushShadow(se))}),f.setupLights();let ue=new Set;return U.traverse(function(se){if(!(se.isMesh||se.isPoints||se.isLine||se.isSprite))return;let Ee=se.material;if(Ee)if(Array.isArray(Ee))for(let Be=0;Be<Ee.length;Be++){let Oe=Ee[Be];ut(Oe,ce,se),ue.add(Oe)}else ut(Ee,ce,se),ue.add(Ee)}),f=v.pop(),ue},this.compileAsync=function(U,re,ce=null){let ue=this.compile(U,re,ce);return new Promise(se=>{function Ee(){if(ue.forEach(function(Be){ae.get(Be).currentProgram.isReady()&&ue.delete(Be)}),ue.size===0){se(U);return}setTimeout(Ee,10)}Y.get("KHR_parallel_shader_compile")!==null?Ee():setTimeout(Ee,10)})};let ve=null;function Ne(U){ve&&ve(U)}function Ve(){je.stop()}function ht(){je.start()}let je=new q1;je.setAnimationLoop(Ne),typeof self<"u"&&je.setContext(self),this.setAnimationLoop=function(U){ve=U,ge.setAnimationLoop(U),U===null?je.stop():je.start()},ge.addEventListener("sessionstart",Ve),ge.addEventListener("sessionend",ht),this.render=function(U,re){if(re!==void 0&&re.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;if(U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),re.parent===null&&re.matrixWorldAutoUpdate===!0&&re.updateMatrixWorld(),ge.enabled===!0&&ge.isPresenting===!0&&(ge.cameraAutoUpdate===!0&&ge.updateCamera(re),re=ge.getCamera()),U.isScene===!0&&U.onBeforeRender(b,U,re,E),f=ke.get(U,v.length),f.init(re),v.push(f),ye.multiplyMatrices(re.projectionMatrix,re.matrixWorldInverse),W.setFromProjectionMatrix(ye),ee=this.localClippingEnabled,z=pe.init(this.clippingPlanes,ee),g=me.get(U,y.length),g.init(),y.push(g),ge.enabled===!0&&ge.isPresenting===!0){let Ee=b.xr.getDepthSensingMesh();Ee!==null&&Bt(Ee,re,-1/0,b.sortObjects)}Bt(U,re,0,b.sortObjects),g.finish(),b.sortObjects===!0&&g.sort(G,V),Ce=ge.enabled===!1||ge.isPresenting===!1||ge.hasDepthSensing()===!1,Ce&&Re.addToRenderList(g,U),this.info.render.frame++,z===!0&&pe.beginShadows();let ce=f.state.shadowsArray;Ae.render(ce,U,re),z===!0&&pe.endShadows(),this.info.autoReset===!0&&this.info.reset();let ue=g.opaque,se=g.transmissive;if(f.setupLights(),re.isArrayCamera){let Ee=re.cameras;if(se.length>0)for(let Be=0,Oe=Ee.length;Be<Oe;Be++){let ze=Ee[Be];Xt(ue,se,U,ze)}Ce&&Re.render(U);for(let Be=0,Oe=Ee.length;Be<Oe;Be++){let ze=Ee[Be];Pt(g,U,ze,ze.viewport)}}else se.length>0&&Xt(ue,se,U,re),Ce&&Re.render(U),Pt(g,U,re);E!==null&&T===0&&(N.updateMultisampleRenderTarget(E),N.updateRenderTargetMipmap(E)),U.isScene===!0&&U.onAfterRender(b,U,re),st.resetDefaultState(),S=-1,_=null,v.pop(),v.length>0?(f=v[v.length-1],z===!0&&pe.setGlobalState(b.clippingPlanes,f.state.camera)):f=null,y.pop(),y.length>0?g=y[y.length-1]:g=null};function Bt(U,re,ce,ue){if(U.visible===!1)return;if(U.layers.test(re.layers)){if(U.isGroup)ce=U.renderOrder;else if(U.isLOD)U.autoUpdate===!0&&U.update(re);else if(U.isLight)f.pushLight(U),U.castShadow&&f.pushShadow(U);else if(U.isSprite){if(!U.frustumCulled||W.intersectsSprite(U)){ue&&we.setFromMatrixPosition(U.matrixWorld).applyMatrix4(ye);let Be=$.update(U),Oe=U.material;Oe.visible&&g.push(U,Be,Oe,ce,we.z,null)}}else if((U.isMesh||U.isLine||U.isPoints)&&(!U.frustumCulled||W.intersectsObject(U))){let Be=$.update(U),Oe=U.material;if(ue&&(U.boundingSphere!==void 0?(U.boundingSphere===null&&U.computeBoundingSphere(),we.copy(U.boundingSphere.center)):(Be.boundingSphere===null&&Be.computeBoundingSphere(),we.copy(Be.boundingSphere.center)),we.applyMatrix4(U.matrixWorld).applyMatrix4(ye)),Array.isArray(Oe)){let ze=Be.groups;for(let it=0,tt=ze.length;it<tt;it++){let Ze=ze[it],bt=Oe[Ze.materialIndex];bt&&bt.visible&&g.push(U,Be,bt,ce,we.z,Ze)}}else Oe.visible&&g.push(U,Be,Oe,ce,we.z,null)}}let Ee=U.children;for(let Be=0,Oe=Ee.length;Be<Oe;Be++)Bt(Ee[Be],re,ce,ue)}function Pt(U,re,ce,ue){let se=U.opaque,Ee=U.transmissive,Be=U.transparent;f.setupLightsView(ce),z===!0&&pe.setGlobalState(b.clippingPlanes,ce),ue&&Z.viewport(A.copy(ue)),se.length>0&&j(se,re,ce),Ee.length>0&&j(Ee,re,ce),Be.length>0&&j(Be,re,ce),Z.buffers.depth.setTest(!0),Z.buffers.depth.setMask(!0),Z.buffers.color.setMask(!0),Z.setPolygonOffset(!1)}function Xt(U,re,ce,ue){if((ce.isScene===!0?ce.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[ue.id]===void 0&&(f.state.transmissionRenderTarget[ue.id]=new qn(1,1,{generateMipmaps:!0,type:Y.has("EXT_color_buffer_half_float")||Y.has("EXT_color_buffer_float")?Ir:tr,minFilter:Li,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:gt.workingColorSpace}));let Ee=f.state.transmissionRenderTarget[ue.id],Be=ue.viewport||A;Ee.setSize(Be.z*b.transmissionResolutionScale,Be.w*b.transmissionResolutionScale);let Oe=b.getRenderTarget();b.setRenderTarget(Ee),b.getClearColor(L),O=b.getClearAlpha(),O<1&&b.setClearColor(16777215,.5),b.clear(),Ce&&Re.render(ce);let ze=b.toneMapping;b.toneMapping=kr;let it=ue.viewport;if(ue.viewport!==void 0&&(ue.viewport=void 0),f.setupLightsView(ue),z===!0&&pe.setGlobalState(b.clippingPlanes,ue),j(U,ce,ue),N.updateMultisampleRenderTarget(Ee),N.updateRenderTargetMipmap(Ee),Y.has("WEBGL_multisampled_render_to_texture")===!1){let tt=!1;for(let Ze=0,bt=re.length;Ze<bt;Ze++){let Tt=re[Ze],Zt=Tt.object,Gt=Tt.geometry,yt=Tt.material,Je=Tt.group;if(yt.side===Dt&&Zt.layers.test(ue.layers)){let vn=yt.side;yt.side=Mn,yt.needsUpdate=!0,xe(Zt,ce,ue,Gt,yt,Je),yt.side=vn,yt.needsUpdate=!0,tt=!0}}tt===!0&&(N.updateMultisampleRenderTarget(Ee),N.updateRenderTargetMipmap(Ee))}b.setRenderTarget(Oe),b.setClearColor(L,O),it!==void 0&&(ue.viewport=it),b.toneMapping=ze}function j(U,re,ce){let ue=re.isScene===!0?re.overrideMaterial:null;for(let se=0,Ee=U.length;se<Ee;se++){let Be=U[se],Oe=Be.object,ze=Be.geometry,it=Be.group,tt=Be.material;tt.allowOverride===!0&&ue!==null&&(tt=ue),Oe.layers.test(ce.layers)&&xe(Oe,re,ce,ze,tt,it)}}function xe(U,re,ce,ue,se,Ee){U.onBeforeRender(b,re,ce,ue,se,Ee),U.modelViewMatrix.multiplyMatrices(ce.matrixWorldInverse,U.matrixWorld),U.normalMatrix.getNormalMatrix(U.modelViewMatrix),se.onBeforeRender(b,re,ce,ue,U,Ee),se.transparent===!0&&se.side===Dt&&se.forceSinglePass===!1?(se.side=Mn,se.needsUpdate=!0,b.renderBufferDirect(ce,re,ue,se,U,Ee),se.side=ki,se.needsUpdate=!0,b.renderBufferDirect(ce,re,ue,se,U,Ee),se.side=Dt):b.renderBufferDirect(ce,re,ue,se,U,Ee),U.onAfterRender(b,re,ce,ue,se,Ee)}function Ie(U,re,ce){re.isScene!==!0&&(re=Se);let ue=ae.get(U),se=f.state.lights,Ee=f.state.shadowsArray,Be=se.state.version,Oe=he.getParameters(U,se.state,Ee,re,ce),ze=he.getProgramCacheKey(Oe),it=ue.programs;ue.environment=U.isMeshStandardMaterial?re.environment:null,ue.fog=re.fog,ue.envMap=(U.isMeshStandardMaterial?J:C).get(U.envMap||ue.environment),ue.envMapRotation=ue.environment!==null&&U.envMap===null?re.environmentRotation:U.envMapRotation,it===void 0&&(U.addEventListener("dispose",et),it=new Map,ue.programs=it);let tt=it.get(ze);if(tt!==void 0){if(ue.currentProgram===tt&&ue.lightsStateVersion===Be)return nt(U,Oe),tt}else Oe.uniforms=he.getUniforms(U),U.onBeforeCompile(Oe,b),tt=he.acquireProgram(Oe,ze),it.set(ze,tt),ue.uniforms=Oe.uniforms;let Ze=ue.uniforms;return(!U.isShaderMaterial&&!U.isRawShaderMaterial||U.clipping===!0)&&(Ze.clippingPlanes=pe.uniform),nt(U,Oe),ue.needsLights=xn(U),ue.lightsStateVersion=Be,ue.needsLights&&(Ze.ambientLightColor.value=se.state.ambient,Ze.lightProbe.value=se.state.probe,Ze.directionalLights.value=se.state.directional,Ze.directionalLightShadows.value=se.state.directionalShadow,Ze.spotLights.value=se.state.spot,Ze.spotLightShadows.value=se.state.spotShadow,Ze.rectAreaLights.value=se.state.rectArea,Ze.ltc_1.value=se.state.rectAreaLTC1,Ze.ltc_2.value=se.state.rectAreaLTC2,Ze.pointLights.value=se.state.point,Ze.pointLightShadows.value=se.state.pointShadow,Ze.hemisphereLights.value=se.state.hemi,Ze.directionalShadowMap.value=se.state.directionalShadowMap,Ze.directionalShadowMatrix.value=se.state.directionalShadowMatrix,Ze.spotShadowMap.value=se.state.spotShadowMap,Ze.spotLightMatrix.value=se.state.spotLightMatrix,Ze.spotLightMap.value=se.state.spotLightMap,Ze.pointShadowMap.value=se.state.pointShadowMap,Ze.pointShadowMatrix.value=se.state.pointShadowMatrix),ue.currentProgram=tt,ue.uniformsList=null,tt}function He(U){if(U.uniformsList===null){let re=U.currentProgram.getUniforms();U.uniformsList=Ra.seqWithValue(re.seq,U.uniforms)}return U.uniformsList}function nt(U,re){let ce=ae.get(U);ce.outputColorSpace=re.outputColorSpace,ce.batching=re.batching,ce.batchingColor=re.batchingColor,ce.instancing=re.instancing,ce.instancingColor=re.instancingColor,ce.instancingMorph=re.instancingMorph,ce.skinning=re.skinning,ce.morphTargets=re.morphTargets,ce.morphNormals=re.morphNormals,ce.morphColors=re.morphColors,ce.morphTargetsCount=re.morphTargetsCount,ce.numClippingPlanes=re.numClippingPlanes,ce.numIntersection=re.numClipIntersection,ce.vertexAlphas=re.vertexAlphas,ce.vertexTangents=re.vertexTangents,ce.toneMapping=re.toneMapping}function Ge(U,re,ce,ue,se){re.isScene!==!0&&(re=Se),N.resetTextureUnits();let Ee=re.fog,Be=ue.isMeshStandardMaterial?re.environment:null,Oe=E===null?b.outputColorSpace:E.isXRRenderTarget===!0?E.texture.colorSpace:yn,ze=(ue.isMeshStandardMaterial?J:C).get(ue.envMap||Be),it=ue.vertexColors===!0&&!!ce.attributes.color&&ce.attributes.color.itemSize===4,tt=!!ce.attributes.tangent&&(!!ue.normalMap||ue.anisotropy>0),Ze=!!ce.morphAttributes.position,bt=!!ce.morphAttributes.normal,Tt=!!ce.morphAttributes.color,Zt=kr;ue.toneMapped&&(E===null||E.isXRRenderTarget===!0)&&(Zt=b.toneMapping);let Gt=ce.morphAttributes.position||ce.morphAttributes.normal||ce.morphAttributes.color,yt=Gt!==void 0?Gt.length:0,Je=ae.get(ue),vn=f.state.lights;if(z===!0&&(ee===!0||U!==_)){let Dn=U===_&&ue.id===S;pe.setState(ue,U,Dn)}let At=!1;ue.version===Je.__version?(Je.needsLights&&Je.lightsStateVersion!==vn.state.version||Je.outputColorSpace!==Oe||se.isBatchedMesh&&Je.batching===!1||!se.isBatchedMesh&&Je.batching===!0||se.isBatchedMesh&&Je.batchingColor===!0&&se.colorTexture===null||se.isBatchedMesh&&Je.batchingColor===!1&&se.colorTexture!==null||se.isInstancedMesh&&Je.instancing===!1||!se.isInstancedMesh&&Je.instancing===!0||se.isSkinnedMesh&&Je.skinning===!1||!se.isSkinnedMesh&&Je.skinning===!0||se.isInstancedMesh&&Je.instancingColor===!0&&se.instanceColor===null||se.isInstancedMesh&&Je.instancingColor===!1&&se.instanceColor!==null||se.isInstancedMesh&&Je.instancingMorph===!0&&se.morphTexture===null||se.isInstancedMesh&&Je.instancingMorph===!1&&se.morphTexture!==null||Je.envMap!==ze||ue.fog===!0&&Je.fog!==Ee||Je.numClippingPlanes!==void 0&&(Je.numClippingPlanes!==pe.numPlanes||Je.numIntersection!==pe.numIntersection)||Je.vertexAlphas!==it||Je.vertexTangents!==tt||Je.morphTargets!==Ze||Je.morphNormals!==bt||Je.morphColors!==Tt||Je.toneMapping!==Zt||Je.morphTargetsCount!==yt)&&(At=!0):(At=!0,Je.__version=ue.version);let Ti=Je.currentProgram;At===!0&&(Ti=Ie(ue,re,se));let Go=!1,Qn=!1,rl=!1,Ut=Ti.getUniforms(),hi=Je.uniforms;if(Z.useProgram(Ti.program)&&(Go=!0,Qn=!0,rl=!0),ue.id!==S&&(S=ue.id,Qn=!0),Go||_!==U){Z.buffers.depth.getReversed()?(ie.copy(U.projectionMatrix),h1(ie),f1(ie),Ut.setValue(k,"projectionMatrix",ie)):Ut.setValue(k,"projectionMatrix",U.projectionMatrix),Ut.setValue(k,"viewMatrix",U.matrixWorldInverse);let Wn=Ut.map.cameraPosition;Wn!==void 0&&Wn.setValue(k,Pe.setFromMatrixPosition(U.matrixWorld)),K.logarithmicDepthBuffer&&Ut.setValue(k,"logDepthBufFC",2/(Math.log(U.far+1)/Math.LN2)),(ue.isMeshPhongMaterial||ue.isMeshToonMaterial||ue.isMeshLambertMaterial||ue.isMeshBasicMaterial||ue.isMeshStandardMaterial||ue.isShaderMaterial)&&Ut.setValue(k,"isOrthographic",U.isOrthographicCamera===!0),_!==U&&(_=U,Qn=!0,rl=!0)}if(se.isSkinnedMesh){Ut.setOptional(k,se,"bindMatrix"),Ut.setOptional(k,se,"bindMatrixInverse");let Dn=se.skeleton;Dn&&(Dn.boneTexture===null&&Dn.computeBoneTexture(),Ut.setValue(k,"boneTexture",Dn.boneTexture,N))}se.isBatchedMesh&&(Ut.setOptional(k,se,"batchingTexture"),Ut.setValue(k,"batchingTexture",se._matricesTexture,N),Ut.setOptional(k,se,"batchingIdTexture"),Ut.setValue(k,"batchingIdTexture",se._indirectTexture,N),Ut.setOptional(k,se,"batchingColorTexture"),se._colorsTexture!==null&&Ut.setValue(k,"batchingColorTexture",se._colorsTexture,N));let fi=ce.morphAttributes;if((fi.position!==void 0||fi.normal!==void 0||fi.color!==void 0)&&Te.update(se,ce,Ti),(Qn||Je.receiveShadow!==se.receiveShadow)&&(Je.receiveShadow=se.receiveShadow,Ut.setValue(k,"receiveShadow",se.receiveShadow)),ue.isMeshGouraudMaterial&&ue.envMap!==null&&(hi.envMap.value=ze,hi.flipEnvMap.value=ze.isCubeTexture&&ze.isRenderTargetTexture===!1?-1:1),ue.isMeshStandardMaterial&&ue.envMap===null&&re.environment!==null&&(hi.envMapIntensity.value=re.environmentIntensity),Qn&&(Ut.setValue(k,"toneMappingExposure",b.toneMappingExposure),Je.needsLights&&ft(hi,rl),Ee&&ue.fog===!0&&fe.refreshFogUniforms(hi,Ee),fe.refreshMaterialUniforms(hi,ue,P,D,f.state.transmissionRenderTarget[U.id]),Ra.upload(k,He(Je),hi,N)),ue.isShaderMaterial&&ue.uniformsNeedUpdate===!0&&(Ra.upload(k,He(Je),hi,N),ue.uniformsNeedUpdate=!1),ue.isSpriteMaterial&&Ut.setValue(k,"center",se.center),Ut.setValue(k,"modelViewMatrix",se.modelViewMatrix),Ut.setValue(k,"normalMatrix",se.normalMatrix),Ut.setValue(k,"modelMatrix",se.matrixWorld),ue.isShaderMaterial||ue.isRawShaderMaterial){let Dn=ue.uniformsGroups;for(let Wn=0,pf=Dn.length;Wn<pf;Wn++){let Bs=Dn[Wn];Q.update(Bs,Ti),Q.bind(Bs,Ti)}}return Ti}function ft(U,re){U.ambientLightColor.needsUpdate=re,U.lightProbe.needsUpdate=re,U.directionalLights.needsUpdate=re,U.directionalLightShadows.needsUpdate=re,U.pointLights.needsUpdate=re,U.pointLightShadows.needsUpdate=re,U.spotLights.needsUpdate=re,U.spotLightShadows.needsUpdate=re,U.rectAreaLights.needsUpdate=re,U.hemisphereLights.needsUpdate=re}function xn(U){return U.isMeshLambertMaterial||U.isMeshToonMaterial||U.isMeshPhongMaterial||U.isMeshStandardMaterial||U.isShadowMaterial||U.isShaderMaterial&&U.lights===!0}this.getActiveCubeFace=function(){return M},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return E},this.setRenderTargetTextures=function(U,re,ce){let ue=ae.get(U);ue.__autoAllocateDepthBuffer=U.resolveDepthBuffer===!1,ue.__autoAllocateDepthBuffer===!1&&(ue.__useRenderToTexture=!1),ae.get(U.texture).__webglTexture=re,ae.get(U.depthTexture).__webglTexture=ue.__autoAllocateDepthBuffer?void 0:ce,ue.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(U,re){let ce=ae.get(U);ce.__webglFramebuffer=re,ce.__useDefaultFramebuffer=re===void 0};let en=k.createFramebuffer();this.setRenderTarget=function(U,re=0,ce=0){E=U,M=re,T=ce;let ue=!0,se=null,Ee=!1,Be=!1;if(U){let ze=ae.get(U);if(ze.__useDefaultFramebuffer!==void 0)Z.bindFramebuffer(k.FRAMEBUFFER,null),ue=!1;else if(ze.__webglFramebuffer===void 0)N.setupRenderTarget(U);else if(ze.__hasExternalTextures)N.rebindTextures(U,ae.get(U.texture).__webglTexture,ae.get(U.depthTexture).__webglTexture);else if(U.depthBuffer){let Ze=U.depthTexture;if(ze.__boundDepthTexture!==Ze){if(Ze!==null&&ae.has(Ze)&&(U.width!==Ze.image.width||U.height!==Ze.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");N.setupDepthRenderbuffer(U)}}let it=U.texture;(it.isData3DTexture||it.isDataArrayTexture||it.isCompressedArrayTexture)&&(Be=!0);let tt=ae.get(U).__webglFramebuffer;U.isWebGLCubeRenderTarget?(Array.isArray(tt[re])?se=tt[re][ce]:se=tt[re],Ee=!0):U.samples>0&&N.useMultisampledRTT(U)===!1?se=ae.get(U).__webglMultisampledFramebuffer:Array.isArray(tt)?se=tt[ce]:se=tt,A.copy(U.viewport),R.copy(U.scissor),I=U.scissorTest}else A.copy(q).multiplyScalar(P).floor(),R.copy(te).multiplyScalar(P).floor(),I=ne;if(ce!==0&&(se=en),Z.bindFramebuffer(k.FRAMEBUFFER,se)&&ue&&Z.drawBuffers(U,se),Z.viewport(A),Z.scissor(R),Z.setScissorTest(I),Ee){let ze=ae.get(U.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+re,ze.__webglTexture,ce)}else if(Be){let ze=ae.get(U.texture),it=re;k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,ze.__webglTexture,ce,it)}else if(U!==null&&ce!==0){let ze=ae.get(U.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,ze.__webglTexture,ce)}S=-1},this.readRenderTargetPixels=function(U,re,ce,ue,se,Ee,Be){if(!(U&&U.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Oe=ae.get(U).__webglFramebuffer;if(U.isWebGLCubeRenderTarget&&Be!==void 0&&(Oe=Oe[Be]),Oe){Z.bindFramebuffer(k.FRAMEBUFFER,Oe);try{let ze=U.texture,it=ze.format,tt=ze.type;if(!K.textureFormatReadable(it)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!K.textureTypeReadable(tt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}re>=0&&re<=U.width-ue&&ce>=0&&ce<=U.height-se&&k.readPixels(re,ce,ue,se,Ye.convert(it),Ye.convert(tt),Ee)}finally{let ze=E!==null?ae.get(E).__webglFramebuffer:null;Z.bindFramebuffer(k.FRAMEBUFFER,ze)}}},this.readRenderTargetPixelsAsync=async function(U,re,ce,ue,se,Ee,Be){if(!(U&&U.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Oe=ae.get(U).__webglFramebuffer;if(U.isWebGLCubeRenderTarget&&Be!==void 0&&(Oe=Oe[Be]),Oe)if(re>=0&&re<=U.width-ue&&ce>=0&&ce<=U.height-se){Z.bindFramebuffer(k.FRAMEBUFFER,Oe);let ze=U.texture,it=ze.format,tt=ze.type;if(!K.textureFormatReadable(it))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!K.textureTypeReadable(tt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ze=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,Ze),k.bufferData(k.PIXEL_PACK_BUFFER,Ee.byteLength,k.STREAM_READ),k.readPixels(re,ce,ue,se,Ye.convert(it),Ye.convert(tt),0);let bt=E!==null?ae.get(E).__webglFramebuffer:null;Z.bindFramebuffer(k.FRAMEBUFFER,bt);let Tt=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await u1(k,Tt,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,Ze),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,Ee),k.deleteBuffer(Ze),k.deleteSync(Tt),Ee}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(U,re=null,ce=0){let ue=Math.pow(2,-ce),se=Math.floor(U.image.width*ue),Ee=Math.floor(U.image.height*ue),Be=re!==null?re.x:0,Oe=re!==null?re.y:0;N.setTexture2D(U,0),k.copyTexSubImage2D(k.TEXTURE_2D,ce,0,0,Be,Oe,se,Ee),Z.unbindTexture()};let Kt=k.createFramebuffer(),cn=k.createFramebuffer();this.copyTextureToTexture=function(U,re,ce=null,ue=null,se=0,Ee=null){Ee===null&&(se!==0?(hc("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Ee=se,se=0):Ee=0);let Be,Oe,ze,it,tt,Ze,bt,Tt,Zt,Gt=U.isCompressedTexture?U.mipmaps[Ee]:U.image;if(ce!==null)Be=ce.max.x-ce.min.x,Oe=ce.max.y-ce.min.y,ze=ce.isBox3?ce.max.z-ce.min.z:1,it=ce.min.x,tt=ce.min.y,Ze=ce.isBox3?ce.min.z:0;else{let fi=Math.pow(2,-se);Be=Math.floor(Gt.width*fi),Oe=Math.floor(Gt.height*fi),U.isDataArrayTexture?ze=Gt.depth:U.isData3DTexture?ze=Math.floor(Gt.depth*fi):ze=1,it=0,tt=0,Ze=0}ue!==null?(bt=ue.x,Tt=ue.y,Zt=ue.z):(bt=0,Tt=0,Zt=0);let yt=Ye.convert(re.format),Je=Ye.convert(re.type),vn;re.isData3DTexture?(N.setTexture3D(re,0),vn=k.TEXTURE_3D):re.isDataArrayTexture||re.isCompressedArrayTexture?(N.setTexture2DArray(re,0),vn=k.TEXTURE_2D_ARRAY):(N.setTexture2D(re,0),vn=k.TEXTURE_2D),k.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,re.flipY),k.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,re.premultiplyAlpha),k.pixelStorei(k.UNPACK_ALIGNMENT,re.unpackAlignment);let At=k.getParameter(k.UNPACK_ROW_LENGTH),Ti=k.getParameter(k.UNPACK_IMAGE_HEIGHT),Go=k.getParameter(k.UNPACK_SKIP_PIXELS),Qn=k.getParameter(k.UNPACK_SKIP_ROWS),rl=k.getParameter(k.UNPACK_SKIP_IMAGES);k.pixelStorei(k.UNPACK_ROW_LENGTH,Gt.width),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Gt.height),k.pixelStorei(k.UNPACK_SKIP_PIXELS,it),k.pixelStorei(k.UNPACK_SKIP_ROWS,tt),k.pixelStorei(k.UNPACK_SKIP_IMAGES,Ze);let Ut=U.isDataArrayTexture||U.isData3DTexture,hi=re.isDataArrayTexture||re.isData3DTexture;if(U.isDepthTexture){let fi=ae.get(U),Dn=ae.get(re),Wn=ae.get(fi.__renderTarget),pf=ae.get(Dn.__renderTarget);Z.bindFramebuffer(k.READ_FRAMEBUFFER,Wn.__webglFramebuffer),Z.bindFramebuffer(k.DRAW_FRAMEBUFFER,pf.__webglFramebuffer);for(let Bs=0;Bs<ze;Bs++)Ut&&(k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,ae.get(U).__webglTexture,se,Ze+Bs),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,ae.get(re).__webglTexture,Ee,Zt+Bs)),k.blitFramebuffer(it,tt,Be,Oe,bt,Tt,Be,Oe,k.DEPTH_BUFFER_BIT,k.NEAREST);Z.bindFramebuffer(k.READ_FRAMEBUFFER,null),Z.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(se!==0||U.isRenderTargetTexture||ae.has(U)){let fi=ae.get(U),Dn=ae.get(re);Z.bindFramebuffer(k.READ_FRAMEBUFFER,Kt),Z.bindFramebuffer(k.DRAW_FRAMEBUFFER,cn);for(let Wn=0;Wn<ze;Wn++)Ut?k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,fi.__webglTexture,se,Ze+Wn):k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,fi.__webglTexture,se),hi?k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Dn.__webglTexture,Ee,Zt+Wn):k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Dn.__webglTexture,Ee),se!==0?k.blitFramebuffer(it,tt,Be,Oe,bt,Tt,Be,Oe,k.COLOR_BUFFER_BIT,k.NEAREST):hi?k.copyTexSubImage3D(vn,Ee,bt,Tt,Zt+Wn,it,tt,Be,Oe):k.copyTexSubImage2D(vn,Ee,bt,Tt,it,tt,Be,Oe);Z.bindFramebuffer(k.READ_FRAMEBUFFER,null),Z.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else hi?U.isDataTexture||U.isData3DTexture?k.texSubImage3D(vn,Ee,bt,Tt,Zt,Be,Oe,ze,yt,Je,Gt.data):re.isCompressedArrayTexture?k.compressedTexSubImage3D(vn,Ee,bt,Tt,Zt,Be,Oe,ze,yt,Gt.data):k.texSubImage3D(vn,Ee,bt,Tt,Zt,Be,Oe,ze,yt,Je,Gt):U.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,Ee,bt,Tt,Be,Oe,yt,Je,Gt.data):U.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,Ee,bt,Tt,Gt.width,Gt.height,yt,Gt.data):k.texSubImage2D(k.TEXTURE_2D,Ee,bt,Tt,Be,Oe,yt,Je,Gt);k.pixelStorei(k.UNPACK_ROW_LENGTH,At),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Ti),k.pixelStorei(k.UNPACK_SKIP_PIXELS,Go),k.pixelStorei(k.UNPACK_SKIP_ROWS,Qn),k.pixelStorei(k.UNPACK_SKIP_IMAGES,rl),Ee===0&&re.generateMipmaps&&k.generateMipmap(vn),Z.unbindTexture()},this.copyTextureToTexture3D=function(U,re,ce=null,ue=null,se=0){return hc('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(U,re,ce,ue,se)},this.initRenderTarget=function(U){ae.get(U).__webglFramebuffer===void 0&&N.setupRenderTarget(U)},this.initTexture=function(U){U.isCubeTexture?N.setTextureCube(U,0):U.isData3DTexture?N.setTexture3D(U,0):U.isDataArrayTexture||U.isCompressedArrayTexture?N.setTexture2DArray(U,0):N.setTexture2D(U,0),Z.unbindTexture()},this.resetState=function(){M=0,T=0,E=null,Z.reset(),st.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return $i}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=gt._getDrawingBufferColorSpace(e),t.unpackColorSpace=gt._getUnpackColorSpace()}};var SS=new ri(-1,1,1,-1,0,1),Wp=class extends ct{constructor(){super(),this.setAttribute("position",new We([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new We([0,2,0,0,2,0],2))}},TS=new Wp,ah=class{constructor(e){this._mesh=new rt(TS,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,SS)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var qp="makers-workshop-graphics";function lh(){try{return Ft.getItem(qp)||"auto"}catch{return"auto"}}function Z1(n){let e=new Uint16Array(131072);for(let s=0;s<256*128;s++){let o=s%256/256,a=Math.floor(s/256)/128,l=Math.abs(o-.75)<.126&&a>.42&&a<.68,c=Math.abs(o-.5)<.056&&a>.46&&a<.64,d=l?2.6:c?4.2:.065,u=8*Math.exp(-350*(o-.25)**2-180*(a-.46)**2),h=a<.42?.22:.095,p=[d*.81+u+h,d+u*.24+h*.59,d*1.22+u*.04+h*.33,1];for(let m=0;m<4;m++)e[4*s+m]=El.toHalfFloat(p[m])}let t=new Js(e,256,128,On,Ir);t.mapping=ya,t.needsUpdate=!0;let i=new Ca(n),r=i.fromEquirectangular(t);return i.dispose(),t.dispose(),r}function j1(n,e){let t=new qn(1,1,{type:Ir,depthTexture:new eo(1,1)}),i=new Me,r=new ah(new rn({depthTest:!1,depthWrite:!1,uniforms:{frame:{value:t.texture},depthMap:{value:t.depthTexture},pixel:{value:i},clip:{value:new Me(e.near,e.far)}},vertexShader:`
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
      }`}));function s(o){let{width:a,height:l}=n.domElement;t.setSize(a,l),i.set(1/a,1/l),n.setRenderTarget(t),n.render(o,e),n.setRenderTarget(null),r.render(n)}return Object.assign(s,{dispose(){t.dispose(),r.material.dispose(),r.dispose()}})}var J1="makers-start-display",pc="fullscreen";try{Ft.getItem(J1)==="windowed"&&(pc="windowed")}catch{}async function Q1(){if(!(pc!=="fullscreen"||!document.fullscreenEnabled||document.fullscreenElement)&&navigator.userActivation?.isActive!==!1)try{await document.documentElement.requestFullscreen()}catch{}}var AS=[["Menus"],["Open menu","Menu","P or Menu"],["Categories","LB / RB","Q / E"],["Pages, parts & stock","LT / RT","Z / C"],["Move selection","Left stick or D-pad","Arrows or WASD"],["Keep selected Forge preset","B","Use plan"],["Select / go back","A / B","Enter / Esc"],["Scroll lists","Right stick","Mouse wheel"],["Type / erase","A / X","Letters / Backspace"],["Finish / cancel text","Y / B","Enter / Esc"],["Workshop"],["Walk / look","Left / right stick","WASD / mouse"],["Fine aim / level view","Hold LT / click right stick",""],["Cursor / release mouse","","Alt / Esc"],["Workshop, Commissions, Collection, Menu","LB / RB then A","Click a heading"],["Walk to a station","Y \u2192 Walk to","Click a label"],["Use station / stop","A or RT / B","E / Esc"],["Journal / inventory","Y / X","J / Inventory"],["Labels / collection","D-pad up / down","H / Collection"],["Map","View","Journal \u2192 Regional map"],["Weapon inspection"],["Turn the weapon","Right stick","Drag or use arrows"],["Zoom in Stock","Hold X + LT / RT","Wheel"],["Zoom in full viewer","LT / RT","Wheel"],["Pan close-up","Hold X + left stick","Drag"],["Turn close-up","Right stick","Shift-drag"],["At the forge"],["Trace a mark","A","Trace with pointer"],["Zone / strike","D-pad / RT","1, 2, 3 / Space"],["Rotate at the hearth","Right stick","Drag"],["Heat / quench","A / RT","Enter / Enter"],["Angle / grind","Left stick / hold RT","\u2190 \u2192 / hold Space"],["Lift from wheel","Release RT","Release Space"],["Redo / accept result","X / A","Click Redo / Enter"],["Set work aside","B before heating, at anvil or wheel",""],["Practice knight"],["Sweep / rise / drop","X / Y / RT","Space / R / F"],["Next item / leave","RB / B","Next item / Esc"],["Regional map"],["Choose / travel","D-pad / A","Tab / Enter"],["Pan / zoom","Right stick / LT or RT","Drag / wheel"],["Book / gifts","Y / X","Click book / gifts"]],ES=`<table aria-label="Controls">
  <thead><tr><th>Action</th><th>Xbox</th><th>Keyboard &amp; mouse</th></tr></thead>
  <tbody>${AS.map(([n,e,t])=>e==null?`<tr><th colspan="3">${n}</th></tr>`:`<tr><th scope="row">${n}</th><td>${e||"\u2014"}</td><td>${t||"\u2014"}</td></tr>`).join("")}</tbody>
</table>`,RS=`<h2>Your first shift</h2>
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
<p>Both recordings were trimmed, matched in volume and crossfaded for River Gate.</p>
<h2>Forge recordings</h2>
<p><a href="https://freesound.org/people/ldezem/sounds/386122/" target="_blank" rel="noopener">White-hot steel on a Lokomo anvil</a> by ldezem (CC0)<br>
<a href="https://commons.wikimedia.org/wiki/File:WWS_Blacksmith8217sanvil.ogg" target="_blank" rel="noopener">Blacksmith\u2019s anvil</a> by Work With Sounds / La Fonderie, licensed under <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener">CC BY 4.0</a>.</p>
<p>We trimmed both strikes, mixed them to mono, faded the edges and matched their volume. Pitch varies with each blow.</p>`,CS=`<div class="settingsPage">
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
    ${[CS,ES,RS].map((n,e)=>`<div id="start${Xp[e]}" hidden>${n}</div>`).join("")}
  </div>
</div>`;function tx(n,e,t,i){let r=f=>document.getElementById(f),s=n.querySelectorAll(".categoryBar button"),o=n.querySelector(".startPage");function a(f){s.forEach((y,v)=>{y.classList.toggle("lit",v===f),y.setAttribute("aria-pressed",String(v===f)),r("start"+Xp[v]).hidden=v!==f}),o.scrollTop=0}s.forEach((f,y)=>f.onclick=()=>a(y)),a(0);let l=r("fullscreen"),c=r("screenStatus"),d=r("startDisplay");d.value=pc,d.disabled=!document.fullscreenEnabled,d.onchange=()=>{pc=d.value;try{Ft.setItem(J1,pc)}catch{c.textContent="Display preference applies to this visit only."}};let u=()=>{l.textContent=document.fullscreenElement?"Exit fullscreen":"Enter fullscreen",l.setAttribute("aria-label",l.textContent),l.disabled=!document.fullscreenEnabled,c.textContent=l.disabled?"Fullscreen is unavailable in this browser or embedded view.":""};u(),document.addEventListener("fullscreenchange",u),n.addEventListener("close",()=>document.removeEventListener("fullscreenchange",u),{once:!0}),l.onclick=async()=>{try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch{c.textContent="Browser blocked fullscreen. Click the button or press Enter to try again."}};let h=r("guideSound"),p=r("musicVolume");p.value=Us,p.onchange=()=>L0(p.value);let m=()=>{p.disabled=!i(),h.textContent=i()?"On":"Off",h.setAttribute("aria-pressed",String(i()))};m(),h.onclick=()=>{r("sound").click(),m()};let x=r("lookSpeed");x.value=String(e),x.onchange=()=>t(Number(x.value));let g=r("graphics");g.value=lh(),g.onchange=()=>{try{Ft.setItem(qp,g.value),r("graphicsStatus").textContent=r("titleScreen")?"Applies when you start the game.":"Applies on reload."}catch{r("graphicsStatus").textContent="Storage unavailable."}}}var nx=["Straight","Slender","Broad","Tapered","Flared","Curved","Swept","Recurved","Arched","Crescent"],ix=["Plain","Swept","Downswept","Compact","Wide","Short","Hooked","Long","Upswept","Bow"],Yp=["Chestnut","Russet","Teal","Ochre","Indigo","Flax","Olive","Black","Crimson","Blue"],rx=Yp,sx=["Plain","Rimmed","Twin rim","Engraved","Gilded","Stepped","Ridged","Inlaid","Ornate","Regal"],$p=Array.from({length:10},(n,e)=>e+2+" bands"),ox=Yp,kS=["Compact","Short","Broad","Wide","Great","Twin","Twin short","Twin broad","Twin wide","Twin great"],IS=["Leaf","Broad leaf","Wide leaf","Great leaf","Slim leaf","Winged","Broad wing","Wide wing","Great wing","Slim wing"],PS=Yp,LS=Array.from({length:10},(n,e)=>e+5+" flutes"),DS=[[nx,ix,rx,sx],[kS,$p,ox],[IS,$p,PS],[nx,ix,rx,sx],[LS,$p,ox]];function Di(n,e,t){return DS[n]?.[e]?.[t-1]||""}var jn=["Rough","Common","Fine","Masterwork"],ch=[.65,1,1.4,2],NS=[12,30,70,10,50],dh=(n,e)=>NS[n]+(e-1)*15;var po=(n,e,t)=>Math.round([85,31,65,19,47][n]*(1+(e-1)*.65)*ch[t]),mc=(n,e)=>n<e?0:Math.min(3,1+Math.floor((n-e)/25));function mo(n,e,t=Math.random()){let i=mc(n,e);return{normal:i,q:Math.max(0,Math.min(3,i+(t<.1?-1:t>=.9?1:0))),target:e}}function Lr(n){return jn.map((e,t)=>n.filter(i=>i===t).length+" "+e).filter(e=>!e.startsWith("0 ")).join(" \xB7 ")}function ax(n){return'<div class="assay"><b>'+n+'</b><div><i style="height:'+n/1.8+'%"></i><em style="bottom:'+n/1.8+'%"></em></div><small>Skill</small></div>'}function lx(n){return'<svg class="labour" viewBox="0 0 160 104" fill="#b4996c">'+(/Refining|Salvage|Charcoal/i.test(n)?'<path class="flame" fill="#dc5924" d="M37 75Q19 55 45 25Q39 47 55 49Q76 26 69 2Q113 29 105 52L124 30Q147 66 120 82Z"/><path class="flame" fill="#ffca59" d="M55 86Q42 58 69 45L70 64L89 31Q119 73 95 85Z"/><path d="M19 72H141L123 93H37Z"/><path fill="#473429" d="M27 76H133L129 81H31Z"/>':'<path d="M14 59H145Q132 73 106 74L99 85L119 94H40L59 85L52 73Q20 72 14 59"/><path fill="#ffac47" d="M34 53H115V59H34Z"/><g class="mallet"><path fill="#ac733a" d="M79 33H152V42H79Z"/><path d="M57 22H91V53H57Z"/><path fill="#f9de9c" d="M57 22H91V27H57Z"/></g><path class="flash" stroke="#ffbe47" stroke-width="3" d="M49 42L32 32M44 50L21 47M98 49L122 42"/>')+"</svg>"}function pn(n){return n.lots??=Array.from({length:11},()=>[]),[...n.stock,...n.shift?.goods||[0,0]].forEach((t,i)=>{let r=n.lots[i];for(r.length>t&&r.splice(0,r.length-t);r.length<t;)r.push(1)}),n.lots}function go(n,e,t,i){pn(n)[e].fill(i,-t)}function uh(n,e,t,i){let r=pn(n)[e].slice(0,t);return Math.round(r.reduce((s,o)=>s+ch[o]*i,0))}var Yt=["Hardwood","Charcoal","Iron ore","Crude iron","Wrought iron","Iron","Steel","Fine steel","Thamaskene steel"],Wt=["Sword","Axe","Polearm","Dagger","Mace"],Ni=[["Blade","Guard","Grip","Pommel"],["Head","Shaft","Binding"],["Head","Shaft","Banner"],["Blade","Guard","Grip","Pommel"],["Crown","Shaft","Binding"]],BS=[1,2,3,4,5],ps=n=>(n-1)%5+1;function hh(n){for(;n.parts.length<Ni.length;)n.parts.push(Ni[n.parts.length].map(()=>[1]));return n.serial=Math.max(n.serial??0,...n.items.map(e=>e.id||0)),n.pending??=[],n}var cx=[[10,"Charcoal Burner","Extra charcoal each batch"],[25,"Steel Maker","Direct steel recipe with crude iron returned"],[50,"Journeyman","First mace designs available"],[75,"Curious Smith","Double discovery chance"],[100,"Thamaskene","Refine the highest grade"],[125,"Practical Refiner & Smelter","Half stamina for both tasks"]];function dx(){return{pending:[],day:1,stamina:120,xp:0,end:2,stock:[8,0,5,0,0,0,0,0,0],practice:0,lootDay:0,helper:!1,assistant:!1,energy:100,helperXP:0,parts:Ni.map(n=>n.map(()=>[1])),items:[{type:0,tier:2,name:"River watch relic"},{type:1,tier:2,name:"Abandoned axe"}],equipped:null,serial:0}}var gc=n=>25+n.end*25,Qe=n=>Math.min(gc(n),Math.floor(n.xp/10)),fh=n=>2+Math.floor(Qe(n)/15)-n.end,xo=n=>n.practice>0&&Qe(n)>=5,vo=n=>n.assistant?Math.floor(n.helperXP/10):Qe(n),ph=n=>n.assistant?n.energy:n.stamina,xc=(n,e)=>vo(n)>=125?e/2:e;function ms(n,e,t,i=!1,r=1/0){if(n.assistant&&!i)return n.energy<e?"":(n.energy-=e,n.helperXP+=t,"Mira +"+t+" XP");if(n.stamina<e)return"";let s=Math.max(0,Math.min(Math.min(gc(n),r)*10-n.xp,Math.round(t*.5*(1+n.end*.1))));return n.stamina-=e,n.xp+=s,s?"+"+s+" Smithing XP":Qe(n)>=r?"Mastered \xB7 No XP":"Raise Endurance for more XP"}function vc(n){let e=vo(n);return[[[0,2],[1,e>=10?4:3],0],[[2,1],[3,2],0],[[3,2],[4,2],0],[[4,2],[5,2],0],[[5,2],[6,2],10],[[6,2],[7,2],40],[[7,2],[8,2],100],[[5,1],[6,1],25]]}function ux(n,e){let[[t,i],[r,s],o]=vc(n)[e];if(vo(n)<o||n.stock[t]<i||e&&!n.stock[1])return"";let a=ms(n,xc(n,10),10+e*2,!1,30+o);return a?(n.stock[t]-=i,n.stock[r]+=s,e&&n.stock[1]--,e===7&&n.stock[3]++,a+" \xB7 +"+s+" "+Yt[r]+(e===7?" \xB7 +1 Crude iron":"")):""}function bo(n,e){let[t]=n.items.splice(e,1);return(t===n.equipped||t.id&&t.id===n.equipped)&&(n.equipped=null),t}function hx(n,e){let t=n.items[e];if(!t||!n.stock[1])return"";let i=ms(n,xc(n,16),14+t.tier*4,!1,20+10*t.tier);if(!i)return"";bo(n,e),n.stock[1]--;let r=t.id?t.tier+3:Math.max(4,t.tier+2);n.stock[r]+=2,i+=" \xB7 +2 "+Yt[r];let s=n.parts[t.type];function o(){let a=s.flatMap((h,p)=>BS.map((m,x)=>[p,x+1]).filter(([,m])=>!h.includes(m)));if(!a.length)return"";let l=Math.min(...a.map(h=>h[1])),c=a.filter(h=>h[1]<=Math.max(l,t.tier)),[d,u]=c[Math.floor(Math.random()*c.length)];return s[d].push(u),s[d].sort()," \xB7 Learned "+Di(t.type,d,u)+" "+Wt[t.type]+" "+Ni[t.type][d]}return t.tier>1&&(i+=o()),Math.random()<(vo(n)>=75?.4:.2)&&(i+=o()),i}function Dr(n,e){let t=Math.max(...e.map(ps)),i=dh(n,t),[r,s,o,a=1]=e.map(l=>ps(l)+(l>5?.5:0));return{tier:t,d:i,mat:t+3,stats:[12+n*3+r*5,48+s*3+o-r,36+o*4+a,45+n*19+r*4+s,(1+(r+s+n)*.15).toFixed(2),28+a*3+o*2+s]}}var yo=40;function fx(n,e,t,i,r){if(!Ni[e]||!Number.isInteger(r)||r<1||r>5||n.pending.length)return!1;let{d:s,mat:o}=Dr(e,t);return!!i&&xo(n)&&Qe(n)>=s&&n.stamina>=yo*r&&n.stock[1]>=r&&n.stock[o]>=2*r&&t.length===Ni[e].length&&t.every((a,l)=>Di(e,l,a)&&n.parts[e][l].includes(ps(a)))}function px(n,e,t,i,r){let{tier:s,stats:o}=Dr(n,e),a=jn[i],l=Math.min(1,[.88,.43,.14,.03][i]+(1-r)*.25),c=Math.round(po(n,s,i)*r);return{type:n,tier:s,name:a+" "+Wt[n],quality:a,wear:l,value:c,stats:o,parts:[...e],...t}}function mx(n,e){return n.animate([{opacity:1},{opacity:0}],{duration:matchMedia("(prefers-reduced-motion: reduce)").matches?0:e,easing:"ease-in-out",fill:"forwards"}).finished}function gx(n,e,t){let i=document.createElement("div");i.id="titleScreen",i.innerHTML=`<div class="titleScene">
    <img src="textures/title.webp" fetchpriority="high" alt="By The Sword">
    <div id="titleActions" role="group" aria-label="Main menu">
      <button id="newGame">New Game</button>
      <button id="titleLoad">Load Game</button>
      <button id="titleSettings">Settings</button>
    </div>
  </div>`;let r=document.querySelectorAll("body > header, #shop, main, #atelier");r.forEach(g=>g.inert=!0),document.body.append(i);let s=document.getElementById("titleActions"),o=i.querySelector("img"),a=document.querySelector("dialog"),l=a.querySelector("article"),c=document.getElementById("newGame");c.focus({preventScroll:!0});let d=new AbortController,u={signal:d.signal,capture:!0},h=!1;document.addEventListener("fullscreenchange",()=>{h=!document.fullscreenElement},u),pi();for(let g of["pointerdown","keydown","click"])document.addEventListener(g,pi,u);window.addEventListener("pagehide",g=>{g.persisted||dd()},u);async function p(g){if(!i.inert){i.inert=!0,i.setAttribute("aria-busy","true"),a.open&&a.close(),pi(),h||Q1();try{await mx(s,320),await Promise.all([e(g),o.decode().catch(()=>{})]),await mx(i,550)}catch(f){console.error(f),i.inert=!1,i.removeAttribute("aria-busy"),s.getAnimations().forEach(v=>v.cancel()),s.innerHTML='<p role="alert">Could not open the workshop. Check WebGL 2 and try again.</p><button>Reload</button>';let y=s.querySelector("button");y.onclick=()=>location.reload(),y.focus();return}d.abort(),l.replaceChildren(),i.remove(),r.forEach(f=>f.inert=!1),t()}}function m(g){if(!n||g===n)return p(g);l.className="titlePage",l.innerHTML=`<h2>${g?"Load game":"New game"}</h2>
      <p>This will replace your current autosave. Named saves will be kept.</p>
      <div class="row"><button id="cancelStart" autofocus>Cancel</button>
      <button id="confirmStart">${g?"Load Game":"New Game"}</button></div>`,document.getElementById("cancelStart").onclick=()=>a.close(),document.getElementById("confirmStart").onclick=()=>p(g),a.open||a.showModal(),document.getElementById("cancelStart").focus()}function x(){l.className="titlePage",l.innerHTML="<h2>Load game</h2>";function g(f,y,v){let b=document.createElement("button");b.textContent=f;let w=document.createElement("span");y.shop&&(w.textContent="Day "+y.shop.day+" \xB7 Smithing "+Qe(y.shop)+" \xB7 "+y.silver+" silver"),v&&(w.textContent+=" \xB7 "+new Date(v).toLocaleString()),b.append(w),b.onclick=()=>m(y),l.append(b)}n&&g("Autosave",n);try{let f=JSON.parse(Ft.getItem(sl)||"[]");for(let y of f)y?.data?.shop&&g(y.name,y.data,y.date);l.querySelector("button")||l.insertAdjacentHTML("beforeend","<p>No saved games yet.</p>")}catch{l.insertAdjacentHTML("beforeend","<p>Save library unavailable.</p>")}a.showModal(),l.querySelector("button")?.focus()}c.onclick=()=>m(),document.getElementById("titleLoad").onclick=x,document.getElementById("titleSettings").onclick=()=>document.getElementById("help").click()}function xx(n,e,t="the others"){return e&&n>0?"I\u2019ll tell "+t+" what fine work you do. "+e:e||(n>0?"I\u2019ll tell "+t+" what fine work you do.":"")}var Ct=(n,e=0,t=1)=>Math.min(t,Math.max(e,n)),_o=(n,e,t)=>n+(e-n)*t,bc=n=>Ct(n)**2*(3-2*Ct(n)),mn=(n,e,t)=>bc((n-e)/(t-e)),Bi=Math.PI,ir=Bi/180,{sin:kn,cos:Fr,hypot:wo,round:gs,abs:Ui,min:Or,max:zn,sqrt:zr}=Math,Br=(n,e)=>n.map((t,i)=>t-e[i]),La=(n,e)=>n.map((t,i)=>t+e[i]),Nr=(n,e)=>n.map(t=>t*e),Pa=(n,e)=>n[0]*e[0]+n[1]*e[1]+n[2]*e[2],Ur=n=>Nr(n,1/(wo(...n)||1)),mh=(n,e)=>[n[1]*e[2]-n[2]*e[1],n[2]*e[0]-n[0]*e[2],n[0]*e[1]-n[1]*e[0]],Fi=(n,e,t)=>[1,0,0,n,0,1,0,e,0,0,1,t,0,0,0,1],xs=(n,e=n,t=n)=>[n,0,0,0,0,e,0,0,0,0,t,0,0,0,0,1];function Kp(n,e){let t=kn(n*ir),i=Fr(n*ir),r=(e+1)%3,s=(e+2)%3,o=xs(1);return o[r*5]=o[s*5]=i,o[r*4+s]=-t,o[s*4+r]=t,o}var gh=n=>Kp(n,0),vs=n=>Kp(n,1),Oi=n=>Kp(n,2);function In(n,e){let t=[];for(let i=0;i<16;i+=4)for(let r=0;r<4;r++)t.push(n[i]*e[r]+n[i+1]*e[r+4]+n[i+2]*e[r+8]+n[i+3]*e[r+12]);return t}var Hr=(...n)=>n.reduce(In),Hn=(n,e=0,t=0,i=0)=>[0,4,8].map(r=>n[r]*e+n[r+1]*t+n[r+2]*i+n[r+3]);function yc(n,e){let t=Br(e,n),i=Ur(mh([0,1,0],t)),r=mh(Ur(t),i);return[i[0],r[0],t[0],n[0],i[1],r[1],t[1],n[1],i[2],r[2],t[2],n[2],0,0,0,1]}function Zp(n,e,t,i,r){let s=Br(e,n),o=zn(.003,wo(...s)),a=Ur(s),l=Ur(Br(t,Nr(a,Pa(a,t)))),c=(o*o+i*i-r*r)/(2*o);return La(La(n,Nr(a,c)),Nr(l,zr(zn(4e-4,i*i-c*c))))}function vx(n,e){let t=Ur(Br(n,e)),i=Ur(mh([0,0,1],t)),r=mh(t,i);return[...i,-Pa(i,n),...r,-Pa(r,n),...t,-Pa(t,n),0,0,0,1]}function bx(n,e,t){let i=2*wo(...Br(e,t))/n;return In([i,0,0,0,0,i*16/9,0,0,0,0,-1.002,-.1001,0,0,-1,0],vx(e,t))}function _c(n,e,t,i){let r=Hn(n,e,t,i),s=n[12]*e+n[13]*t+n[14]*i+n[15];return[.5+.5*r[0]/s,.5-.5*r[1]/s,r[2]/s]}var Mo=Ur([-.7,.76,1]),yx=In(xs(.338,.336,-.123),vx(Nr(Mo,5),[0,0,0]));var vh=["Counterattack","Long reach","Break guard","Quick changes"],XE=[["Sir Aldred","Will Fen",0,1,1,1,0,2,73,62,"A six-flanged head on an ash haft, with a leather grip. I need enough weight up front to knock a buckler aside.","Edwin, his squire",1],["Sir Hugh","Sir Beran",0,0,0,0,0,0,39,81,"A blunted blade, a straight guard and a wheel pommel. I want to strike back before Beran can get his shield up.","The marshal",2],["Adam Cooper","Hugh the Red",2,1,2,0,1,1,55,49,"A long blade with a straight guard and a leather grip. If trouble finds me on my walk home, I want to keep it at arm\u2019s length.","A watchman",3],["Wat Miller","Sir Reynold",1,0,1,0,1,3,71,68,"A light sword with a wheel pommel and a short grip. I\u2019ll show him a high cut, then go under his shield.","His brother Ned",4],["Sir Tobin","Sir Martin",0,0,0,0,0,3,76,69,"A blunt tournament blade with a wheel pommel and a straight guard. I need to change direction in the middle of a cut.","The marshal",5],["Simon the Carter","Ralph Ward",2,2,2,1,0,0,51,54,"An ash haft with a small flanged head and a leather grip. I need to swing back quickly after a block.","The innkeeper",6],["Ned Clay","Robert Pike",1,2,1,1,0,2,59,59,"Six iron flanges and a stout ash haft. I need to hit hard enough to put his guard out of the way.","A woodcutter",7],["Sir Oswin","Sir Giles",0,0,0,0,0,1,68,67,"A long, rebated blade with a straight crossguard and a wheel pommel. I want to reach his sword arm from a step away.","The marshal",0]].map(([n,e,t,i,r,s,o,a,l,c,d,u,h])=>({name:n,opp:e,role:t,foe:i,set:r,mace:s,other:o,request:a,skill:l,rival:c,quote:d,witness:u,next:h}));function jp(n,[e,t,i]){let r=i/100+(n?0:.074),s=(e-(n?10:0))/100;return Number((t*(r**2+(n?.17:.092)*s**2)).toFixed(3))}var _x=[[[77,1.1,8],[91,1.25,11],[83,1.44,15],[76,1.04,7]],[[60,1.05,24],[73,1.21,31],[67,1.36,33],[57,.97,22]]].map((n,e)=>n.map(t=>[...t,jp(e,t)])),US=["Blade length","Mass","Balance","Inertia"],FS=["cm","kg","cm","kg\xB7m\xB2"],wx=[0,2,0,3],Mx=[1,.01,1,.001];var Da=(n,e=0)=>Number(n.toFixed(e)),Gr=(n,e)=>n.toFixed(wx[e])+" "+FS[e];var Sx=(n,e)=>e===0?n.mace?"Overall length":"Blade length":US[e];function xh(n,e){let[t,i,r]=e,s=n?i*(.31*((t-10)/100)**2+.36*(r/100)**2+.016):i*(.105*(t/100)**2+.012+.26*(r/100-.075));return[n?[53,76]:[68,94],n?[.88,1.6]:[.94,1.58],n?[18,38]:[6,18],[Da(s*.68,3),Da(s*1.4,3)]]}function Tx(n,e){let t=e.map((i,r)=>Da(Ct(i,...xh(n,e)[r]),wx[r]));return t[3]=Ct(t[3],...xh(n,t)[3]),t}function bh(n,e,t){return{role:n,mace:e,p:t,arm:e?t[0]/100-.11:t[0]/100+.074}}function Na(n,[e,t,i,r],s=100){let o=gs(174+162*zr(r/(n?.116:.086))+47*(t-1.1)+2.8*(i-(n?24:8))+.72*(100-s)),a=t*zr(i/(n?31:12))*(.78+.0022*s),l=e-(n?68:86),c=o<=(n?383:372),d=a>=(n?1.23:1.36),u=l>=0,h=o<=(n?349:339);return{recovery:o,force:a,reach:l,nimble:c,heavy:d,long:u,quick:h}}var wc=n=>n===0||n===4,Vr=(n,e)=>({intent:e,values:[..._x[+(n===4)][e]]});function Ax(n){if(n===1)return{...Vr(0,0),parts:[1,1,1,1]};if(n===2)return{...Vr(0,1),parts:[1,6,6,6]}}var yh=(n,[e,t])=>Math.max(e,Math.min(n,t));function Ba(n,e,t){let i=n===4,r=xh(i,t),[s,,,o]=e;i?s>5&&(r[1][0]=1.02):(s>=6&&(r[0][1]-=3),[3,4,8,9].includes(s)&&(r[1][0]=1.12),s===2&&(r[1][1]=1.31),o>=6&&(r[2][1]-=2));let a=t[2]/100+(i?0:.074);return r[3][0]=Math.max(r[3][0],Math.ceil(1e3*t[1]*a**2)/1e3),r}function Wr(n,e,t){let i=Tx(n===4,t.values),r=Ba(n,e,i);for(let s=0;s<3;s++)i[s]=yh(i[s],r[s]);return i[3]=yh(jp(n===4,i),Ba(n,e,i)[3]),{intent:t.intent,values:i}}function Mc(n,e,t,i){let r=n===4,o=(i.reasons.includes("tip-overworked")?1:-1)*(1-i.score/100)*(r?3:e[0]>=6?7:9);return Math.round(yh(t.values[0]+o,Ba(n,e,t.values)[0]))}function _h(n){return n>=90?"Sound temper":n>=75?"Soft temper":"Weak temper"}function wh(n,e,t,i,{hammer:r,quench:s,grind:o}){let a=n===4,[l,c,d,u]=i.values,h=Mc(n,e,i,r),p=h/l,m=a?0:.074,x=c,g=c*(d/100*p+m),f=u*p**2,y=(a?.06:.05)*(1-.05*(t-4));for(let[w,M]of(o.stockLeft??[]).entries()){let T=m+h/100*(a?[.6,.74,.84]:[.16,.48,.83])[w],E=M*y;x+=E,g+=E*T,f+=E*T**2}let v=[h,Da(x,2),Math.round((g/x-m)*100),Da(f,3)],b=Wr(n,e,{...i,values:v}).values;return b[3]=yh(v[3],Ba(n,e,b)[3]),{values:b,temper:s.score}}function vi(n){let e=t=>Array.isArray(t)&&t.length===4&&[94,1.6,38,1].every((i,r)=>Number.isFinite(t[r])&&t[r]>0&&t[r]<=i);return wc(n?.type)&&e(n.plan?.values)&&e(n.finished?.values)&&Number.isInteger(n.plan.intent)&&n.plan.intent>=0&&n.plan.intent<4&&Number.isFinite(n.finished.temper)&&n.finished.temper>=0&&n.finished.temper<=100}function Ex(n,e){if(!n||e.type!==0||!vi(e))return;let t=Na(!1,e.finished.values);return{parts:n.parts.every((i,r)=>i===e.parts?.[r]),style:n.intent===0?t.nimble:t.long}}function Jp(n,e){let t=Vr(n,e.intent),i=e.values.some((r,s)=>r!==t.values[s]);return vh[e.intent]+(i?" \xB7 Custom":"")}var Rx=n=>[0,1,2,3].map(e=>Sx({mace:n===4},e)),Cx=n=>n.parts.map((e,t)=>Di(0,t,e)).join(" \xB7 ");function kx(n,e,t){return`<button id="designSpecs" aria-haspopup="dialog">
    <span>Design specs</span><b>${Jp(n,e)} \u203A</b>
    <span>${e.values.map(Gr).join("  \xB7  ")}</span></button>`+(t?`<div class="preferred">\u25C6 Requested \xB7 ${Cx(t)}</div>`:"")}function Ix(n,e,t,i,r){let s=Wr(n,e,t),o=n===4,a=document.createElement("dialog");a.id="specSheet",a.setAttribute("aria-labelledby","specTitle"),a.innerHTML=`<small>${o?"Mace":"Sword"} \xB7 Forge</small>
    <h2 id="specTitle">Design specs</h2>
    ${i?`<div class="specNeed"><strong>Requested \xB7 ${vh[i.intent]}</strong>
      <div>${Cx(i)}</div>
      ${i.intent===0?"Return quickly after a block.":"Keep the attacker at a distance."}
      Match the parts and handling for a referral.</div>`:""}
    <div class="specPresets">${vh.map((u,h)=>`<button data-preset="${h}">${u}</button>`).join("")}</div>
    <div class="specHeading"><strong id="draftName"></strong><span>My plan</span>${i?"<span>Target</span>":""}</div>
    ${Rx(n).slice(0,3).map((u,h)=>`<label for="spec${h}"><span>${u}</span><output for="spec${h}"></output>
      ${i?`<span>${Gr(i.values[h],h)}</span>`:""}
      <input id="spec${h}" type="range" step="${Mx[h]}" aria-label="${u}"></label>`).join("")}
    <div class="specHeading"><span>Inertia \xB7 calculated</span><output id="specInertia" for="spec0 spec1 spec2"></output>
      ${i?`<span>${Gr(i.values[3],3)}</span>`:""}</div>
    <div class="specFoot">Balance from the ${o?"hand":"guard"} \xB7 Rotational inertia about the hand</div>
    <div id="specHint" role="status"></div>
    <div class="row"><button id="cancelSpecs">Cancel</button><button id="applySpecs" class="primary">Use plan</button></div>`;let l=Array.from(a.querySelectorAll("input")),c=Array.from(a.querySelectorAll("[data-preset]"));function d(){let u=Ba(n,e,s.values);c.forEach((p,m)=>p.setAttribute("aria-pressed",String(m===s.intent))),a.querySelector("#draftName").textContent=Jp(n,s),l.forEach((p,m)=>{let[x,g]=u[m];p.min=String(x),p.max=String(g),p.value=String(s.values[m]),p.setAttribute("aria-valuetext",Gr(s.values[m],m)),p.parentElement.querySelector("output").textContent=Gr(s.values[m],m)}),a.querySelector("#specInertia").textContent=Gr(s.values[3],3);let h=Na(o,s.values);a.querySelector("#specHint").textContent=[h.nimble?"Quick return after a block.":"Slow to return. Shorten the weapon or bring the balance closer.",h.long?"Long enough to fight at a distance.":"Add length to keep an opponent farther away.",h.heavy?"Weight up front helps move a shield.":"More weight up front helps move a shield.",h.quick?"Light enough to turn mid-cut.":"A lighter tip makes a change of direction easier."][s.intent]}c.forEach((u,h)=>u.onclick=()=>{a.dataset.presetChosen="true",s=Wr(n,e,Vr(n,h)),d()}),l.forEach((u,h)=>u.oninput=()=>{s.values[h]=u.valueAsNumber,s=Wr(n,e,s),d()}),a.querySelector("#cancelSpecs").onclick=()=>a.close(),a.querySelector("#applySpecs").onclick=()=>{a.close(),r(s)},a.onclose=()=>a.remove(),d(),document.body.append(a),a.showModal(),c[t.intent].focus({preventScroll:!0})}function Ua(n){if(!vi(n))return"";let{type:e,plan:t,finished:i}=n,[r,s,,o]=i.values,a=[];return r!==t.values[0]&&a.push(r<t.values[0]?"The draw fell short.":"The tip drew out farther."),s!==t.values[1]?a.push(s>t.values[1]?"Grinding left extra metal.":"Grinding took off extra metal."):r===t.values[0]&&o!==t.values[3]&&a.push("Grinding shifted the weight."),a.push(_h(i.temper)+"."),`<div class="measurements"><strong>${Jp(e,t)}</strong>
    <table><thead><tr><th>Measure</th><th>Planned</th><th>Finished</th></tr></thead>
    <tbody>${Rx(e).map((l,c)=>`<tr><th>${l}</th><td>${Gr(t.values[c],c)}</td><td${i.values[c]!==t.values[c]?' class="changed"':""}>${Gr(i.values[c],c)}</td></tr>`).join("")}</tbody></table>
    <div>${a.join(" ")}</div></div>`}function So(n,e=!1){let t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),r=new Set(Object.keys(n[0].morphAttributes)),s={},o={},a=n[0].morphTargetsRelative,l=new ct,c=0;for(let d=0;d<n.length;++d){let u=n[d],h=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in u.attributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;s[p]===void 0&&(s[p]=[]),s[p].push(u.attributes[p]),h++}if(h!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in u.morphAttributes){if(!r.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+".  .morphAttributes must be consistent throughout all geometries."),null;o[p]===void 0&&(o[p]=[]),o[p].push(u.morphAttributes[p])}if(e){let p;if(t)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,d),c+=p}}if(t){let d=0,u=[];for(let h=0;h<n.length;++h){let p=n[h].index;for(let m=0;m<p.count;++m)u.push(p.getX(m)+d);d+=n[h].attributes.position.count}l.setIndex(u)}for(let d in s){let u=Px(s[d]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+d+" attribute."),null;l.setAttribute(d,u)}for(let d in o){let u=o[d][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[d]=[];for(let h=0;h<u;++h){let p=[];for(let x=0;x<o[d].length;++x)p.push(o[d][x][h]);let m=Px(p);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+d+" morphAttribute."),null;l.morphAttributes[d].push(m)}}return l}function Px(n){let e,t,i,r=-1,s=0;for(let c=0;c<n.length;++c){let d=n[c];if(e===void 0&&(e=d.array.constructor),e!==d.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=d.itemSize),t!==d.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=d.normalized),i!==d.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=d.gpuType),r!==d.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=d.count*t}let o=new e(s),a=new zt(o,t,i),l=0;for(let c=0;c<n.length;++c){let d=n[c];if(d.isInterleavedBufferAttribute){let u=l/t;for(let h=0,p=d.count;h<p;h++)for(let m=0;m<t;m++){let x=d.getComponent(h,m);a.setComponent(h+u,m,x)}}else o.set(d.array,l);l+=d.count*t}return r!==void 0&&(a.gpuType=r),a}function Qp(n,e){if(e===bp)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),n;if(e===Ta||e===uc){let t=n.getIndex();if(t===null){let o=[],a=n.getAttribute("position");if(a!==void 0){for(let l=0;l<a.count;l++)o.push(l);n.setIndex(o),t=n.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),n}let i=t.count-2,r=[];if(e===Ta)for(let o=1;o<=i;o++)r.push(t.getX(0)),r.push(t.getX(o)),r.push(t.getX(o+1));else for(let o=0;o<i;o++)o%2===0?(r.push(t.getX(o)),r.push(t.getX(o+1)),r.push(t.getX(o+2))):(r.push(t.getX(o+2)),r.push(t.getX(o+1)),r.push(t.getX(o)));r.length/3!==i&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let s=n.clone();return s.setIndex(r),s.clearGroups(),s}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),n}var Oa=[[[10,22],[38,32],[50,49],[62,32],[90,22],[64,55],[50,81],[36,55],[10,22]],[[50,9],[60,40],[88,50],[60,60],[50,91],[40,60],[12,50],[40,40],[50,9]],[[19,77],[19,41],[35,55],[50,17],[65,55],[81,41],[81,77],[19,77]],[[12,70],[34,31],[45,50],[58,19],[88,70],[12,70]]],Th={value:0},Ao=["Swallow","North Star","Crown","Peaks","Oak","Lightning","Crescent","Fox","Hourglass","Sun","Sail","Kite","Heart","Fir","Rune","Lotus"];Oa.push(...["50,90 50,61 20,45 12,23 40,34 50,9 60,34 88,23 80,45 50,61 50,90","61,9 17,56 44,56 34,91 83,39 55,39 61,9","68,11 39,14 18,34 16,62 35,84 60,88 82,72 56,73 38,53 44,29 68,11","10,14 43,33 57,33 90,14 79,61 50,89 21,61 10,14","19,15 81,15 19,85 81,85 19,15","50,8 62,27 84,25 74,47 91,65 64,67 50,91 36,67 9,65 26,47 16,25 38,27 50,8","47,11 47,63 13,65 26,83 73,83 88,65 60,63 47,11","50,8 84,39 50,90 16,39 50,8 50,90","50,87 11,45 18,21 37,17 50,32 63,17 82,21 89,45 50,87","50,9 23,45 36,45 13,76 44,76 50,92 56,76 87,76 64,45 77,45 50,9","23,86 23,16 79,50 23,86 79,16 79,86","50,83 18,66 10,32 36,48 50,12 64,48 90,32 82,66 50,83"].map(n=>n.split(" ").map(e=>e.split(",").map(Number))));function OS(){let n=document.createElement("canvas");n.width=n.height=1024;let e=n.getContext("2d"),t=e.createImageData(1024,1024),i=77;function r(){return i=i*16807%2147483647,i/2147483647}for(let o=0;o<t.data.length;o+=4)t.data[o]=t.data[o+1]=t.data[o+2]=80+r()*96,t.data[o+3]=255;e.putImageData(t,0,0);for(let o=0;o<22e3;o++){let a=r()*1024,l=r()*1024;e.strokeStyle=r()>.5?"#0005":"#fff6",e.lineWidth=.3+r()*.9,e.beginPath(),e.moveTo(a,l),e.lineTo(a+r()**4*160,l+(r()-.5)*(o<2e4?3:68)),e.stroke()}let s=new ni(n);return s.wrapS=s.wrapT=tn,s.anisotropy=4,s}var Gx={value:OS()},Vx={value:0};function qr(n,e=0){return new rn({side:Dt,uniforms:{age:Vx,tint:{value:new qe(n)},sun:Th,mode:{value:e},wear:Gx},vertexShader:`varying vec3 n,p;void main(){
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
}`})}var bi=qr(12237238),Fa=qr(16052713),zS=qr(4407364),Ah=qr(2631207,1),zi=qr(12699598),Tc=qr(16119284),HS=qr(5657684),wt=new Mt;function ys(n,e,t=0,i=0,r=0){let s=new rt(n,e);return s.position.set(t,i,r),wt.add(s),s}function Wx(n,e,t,i,r,s){ys(new wn(i,r,9,52),s,n,e,t)}function GS(n,e,t,i,r,s,o){ys(new Yn(1,32,16),o,n,e,t).scale.set(i,r,s)}var em=[[-2.39,1],[-1.55,.97],[3.58,.62],[4.34,.43],[5,0]],Lx=[[-.32,0],[-.254,.056],[-.084,.091],[-.062,.068],[.062,.068],[.084,.091],[.254,.056],[.32,0]];function qx(n){let e=new ct,t=[];for(let i=2;i<n.length;i+=2)t.push(i-2,i,i-1,i-1,i,i+1);return e.setAttribute("position",new We(n.flat(),3)),e.setIndex(t),e.computeVertexNormals(),e}var tm=[Tc,zi,HS].map(n=>ys(new ct,n)),Dx=[0,1,0,2,0,1,0],Nx=0;function Xx(n,e=!1){let t=e?-n:n;if(t===Nx)return;let i=[1,.72,1.16,1.32,.93,1,.87,1.13,1.25,1.07][n-1],r=[0,0,0,0,-.23,.5,1.19,-.54,.89,1.57][n-1],s=[0,-.08,.25,-.4,.73,.06,.4,.02,-.18,.6][n-1],o=r?Array.from({length:97},(l,c)=>{let d=c/96;return[-2.39+7.39*d,1-.34*d-.18*d*d-.48*d**10]}):e?[em[0],[-2.02,1-.03*.37/.84],...em.slice(1)]:em,a=tm.map(()=>[]);for(let l of[-1,1])for(let c=0;c<Dx.length;c++){let d=[],u=[];for(let[p,m]of o){let x=(p+2.39)/7.39,g=r*(n===8?x*x*(4*x-3):x*x),f=m*(i+s*x*x),y=e?fn.lerp(Math.min(.48,f),f,fn.smoothstep(p,-2.39,-2.02)):f;for(let[v,b]of[Lx[c],Lx[c+1]])d.push([p,g+v*y,b*l*m]),u.push((.32-Math.abs(v))*y,0)}let h=qx(d);h.setAttribute("uv",new We(u,2)),a[Dx[c]].push(h)}tm.forEach((l,c)=>{l.geometry.dispose();let d=So(a[c]);l.geometry=r?d:d.toNonIndexed(),r||l.geometry.computeVertexNormals()}),Nx=t}Tc.vertexShader=`varying float margin;
`+Tc.vertexShader.replace("n=normalMatrix","margin=uv.x;n=normalMatrix");Tc.fragmentShader=`varying float margin;
`+Tc.fragmentShader.replace("vec3 N=",`
 float notch=max(0.,1.-abs(fract(p.x*1.51+sign(p.y)*.29)-.5)*13.);
 if(age>0. && margin<age*notch*(.038+.017*sin(12.*p.x)+.008*sin(p.x*620.)))discard;
 vec3 N=`);Xx(1);var Bx=wt.children.length;function im(n,e,t=0,i=0,r=!1){let s=new Mr(n.map(([a,l])=>new Me(l,a)),80),o=ys(s,e,t,0,i);r?o.rotation.x=Math.PI/2:o.rotation.z=-Math.PI/2}im([[-4.55,0],[-4.52,.17],[-4.27,.157],[-3.5,.177],[-2.55,.195]],Ah);var $x=[];for(let n=0;n<=880;n++){let e=n/880,t=-4.4+e*1.87,i=e*Math.PI*28;for(let r=0;r<=10;r++){let s=r/10,o=.156+.038*e+.015*Math.sin(s*Math.PI)+.003*Math.sin(i*3.7);$x.push(t+s*.135,o*Math.cos(i),o*Math.sin(i))}}function Yx(n,e,t){let i=new ct,r=[];for(let s=e;s<n.length/3;s++)s%e&&r.push(s-e-1,s-1,s,s-e-1,s,s-e);i.setAttribute("position",new We(n,3)),i.setIndex(r),i.computeVertexNormals(),ys(i,t)}Yx($x,11,Ah);for(let n of[-4.395,-2.536])im([[-.12,0],[-.12,.213],[-.09,.23],[-.074,.228],[-.068,.211],[.064,.205],[.079,.22],[.09,.22],[.105,.196],[.105,0]],bi,n);var Sc=wt.children.length,Kx=n=>-2.37+.205*n*n,Zx=n=>.096+.134*Math.exp(-n*n*3.1)+.038*Math.pow(n/1.58,12),jx=[];for(let n=-90;n<=90;n++){let e=n*1.58/90,t=Zx(e),i=Math.min(1,(90-Math.abs(n))*.46);for(let r=0;r<=48;r++){let s=r*Math.PI/24,o=a=>Math.sign(a)*Math.pow(Math.abs(a),.52);jx.push(Kx(e)+t*o(Math.cos(s))*i,e,(t*.62+.048)*o(Math.sin(s))*i)}}Yx(jx,49,bi);var Jx=[];for(let n of[-1,1])for(let e of[-1,1])for(let t=0;t<14;t++){let i=(.41+t*.078)*e,r=[[0,-.028],[.041,0],[0,.028],[-.041,0],[0,-.028]].map(([o,a])=>[Kx(i+a)+o,i+a,n*(Zx(i+a)*.62+.048)]),s=new Ki(r.map(o=>new H(...o)));Jx.push(new jl(s,r.length*5,.005,7,!1))}var VS=ys(So(Jx),zS);VS.userData.engraving=!0;var Mh=wt.children.length;im([[-.23,0],[-.225,.21],[-.203,.255],[-.13,.308],[0,.331],[.13,.308],[.203,.255],[.225,.21],[.23,0]],bi,-4.7,0,!0);var Sh=document.createElement("canvas");Sh.width=Sh.height=512;var rm=new ni(Sh);rm.colorSpace=pt;for(let n of[-1,1]){Wx(-4.7,0,.22*n,.219,.013,Fa);let e=ys(new Wl(.209,64),new xt({map:rm}),-4.7,0,.232*n);e.rotation.y=n===1?0:Math.PI,e.rotation.z=.53*n}var bs=wt.children.slice(),To=qr(14854744),nm=qr(7480350,1),Ux=[4796715,7877920,2380881,6768164,2564931,9998715,3423520,1512992,8789518,2245490],Fx=[12237238,12168345,8754327,11769188,14140052,9997175,12284997,5266037,13530691,16766838],WS=[12699598,8557973,10597052,14073751,15127978,10002343,12100488,5658743,13538424,14343405],Ox=bs[Sc].geometry.attributes.position.array.slice(),zx=0,Hx="",Eh=-2.39,Qx=.82/(5-Eh);function Eo(n,e,t="",i=0,r=[1,1,1,1],s=0,o){Vx.value=i;let[a,l,c,d=1]=r,u=s===3,h=!s||u;for(;wt.children.length>bs.length;){let f=wt.children.at(-1);wt.remove(f),f.geometry.dispose()}for(let[f,y]of bs.entries())y.visible=h,y.userData.slot=f<Bx?0:f<Sc?2:f<Mh?1:3;if(Ah.uniforms.tint.value.set(Ux[(h?c:l)-1]),bi.uniforms.tint.value.set(Fx[l-1]),To.uniforms.tint.value.set(Fx[(h?d:c)-1]),nm.uniforms.tint.value.set(Ux[c-1]),h){let f=u?-1.36:0;Xx(a,u);let y=!u&&o?o[0]/82:1,v=!u&&o?fn.clamp(Math.sqrt(o[1]/1.2/y),.84,1.16):1;for(let L of tm)L.scale.set(u?.81:y,u?1.36:v,v),L.position.x=u?.93:Eh*(1-y);let b=[1,.35,-.6,1.2,.75,0,-1,.55,1.43,-.4][l-1],w=bs[Sc],M=w.geometry.attributes.position;if(zx!==l){for(let L=0;L<M.count;L++){let O=Ox[L*3+1];M.setX(L,Ox[L*3]+.205*O*O*(b-1))}M.needsUpdate=!0,w.geometry.computeVertexNormals(),w.geometry.computeBoundingSphere(),w.geometry.computeBoundingBox(),zx=l}for(let L of bs.slice(Sc,Mh))L.visible=L===w||l===1,L.position.x=-f,L.scale.y=(u?.67:1)*[1,.88,1.1,.85,1.12,.78,.91,1.13,.93,1.03][l-1];let T=-4.395+(u?1:0),E=-2.665-f,S=(E-T)/(-2.395+4.395),[_,A,R,I]=bs.slice(Bx,Sc);_.scale.y=S,A.scale.x=S,_.position.x=A.position.x=T+4.395*S,R.position.x=T,I.position.x=E;for(let L of bs.slice(Mh))L.position.x=u?-3.7:-4.7,L.scale.y=.94+d*.06,L.material=L===bs[Mh]?To:L.material;for(let L=1;L<=c%4;L++){let O=(E+T)/2+(L-(c%4+1)/2)*.28;Wx(O,0,0,.2,.018,Fa),wt.children.at(-1).rotation.y=1.57,wt.children.at(-1).userData.slot=2}if(l>1)for(let L of[-1,1])GS(-2.37+.51*b-f,L*w.scale.y*1.56,0,.15,.13,.14,To),wt.children.at(-1).userData.slot=1}else qS(s,a,l,c);zi.uniforms.tint.value.set([WS[a-1],6583689,11971220][n]),zi.uniforms.mode.value=[0,2,3][n];let p=JSON.stringify([e,t,r[3]]);if(Hx===p)return;Hx=p;let m=Sh.getContext("2d");m.drawImage(Gx.value.image,0,0,512,512);let x=m.createLinearGradient(0,0,300,510);x.addColorStop(0,"#09090bed"),x.addColorStop(.47,"#413c36e0"),x.addColorStop(1,"#100f0ef2"),m.fillStyle=x,m.fillRect(0,0,512,512),m.save(),m.beginPath(),m.arc(256,256,235,0,7),m.strokeStyle="#a39680",m.lineWidth=3,m.stroke();for(let f=1;f<r[3];f++)m.beginPath(),m.arc(256,256,235-f*6,0,7),m.stroke();m.translate(256,t?193:256);let g=t?3.24:4.48;m.scale(g,g),m.beginPath(),Oa[e].forEach(([f,y])=>m.lineTo(f-50,y-50)),m.shadowColor="#000",m.shadowOffsetY=5,m.shadowBlur=4,m.lineJoin="round",m.strokeStyle="#e4d6bf",m.lineWidth=4,m.stroke(),m.fillStyle="#eee2cc",m.font="bold 31px Georgia,serif",m.textAlign="center",m.fillText(t,0,61,87),m.restore(),rm.needsUpdate=!0}Ao.push("Delta","Lozenge","Gate");Oa.push([[50,15],[86,79],[14,79],[50,15]],[[50,9],[81,50],[50,91],[19,50],[50,9]],[[18,80],[18,25],[82,25],[82,80],[18,80]]);function qS(n,e,t,i){let r=n===2,s=r?2.24:3.94;function o(p,m,x,g,f,y=0){let v=ys(p,m,x,g,y);return v.userData.slot=f,v}function a(p,m,x,g,f=1){let y=o(new Rn(m,m,x,32),g,p,0,f);return y.rotation.z=1.571,y}function l(p,m,x,g,f=0,y=0){return o(new no(x,1),g,p,m,f,y)}function c(p,m,x,g=0){let f=new hs(p.map(([y,v])=>new Me(y,v)));return o(new Zl(f,{depth:.024,bevelThickness:.008,bevelSize:.008,bevelSegments:3}),m,0,0,x,g-.012)}let d=(r?.117:.17)+.012*(t%4);a((s-4.82)/2,d,s+4.82,Ah),a(-4.79,d+.055,.27,bi);for(let p=0;p<t+1;p++)a(-4.38+p*.29,d+.018,.056,bi);for(let p of[-1.76,s-.18])a(p,d+.065,.21,bi);function u(p,m,x,g=0){let f=Array.from({length:65},(y,v)=>p(v/64));for(let y of[-1,1])for(let v=0;v<x.length;v++){let b=[];for(let[w,M,T,E,S]of f)for(let[_,A]of[m[v],m[v+1]])b.push([w+(T-w)*_,M+(E-M)*_,y*S*A]);o(qx(b),x[v],0,0,0).rotation.x=g}}function h(p,m,x,g,f){let y=1-f;return p*y**3+3*m*y*y*f+3*x*y*f*f+g*f**3}if(r){let p=.35+e%5*.08;for(let x of[-1,1])u(g=>{let f=2.08+2.81*g,y=Math.sin(Math.PI*g**.72);return[f,0,f,x*p*y,.15*(1-g**2)]},[[0,1],[.15,.73],[.8,.36],[1,0]],[bi,zi,Fa]),e>5&&u(g=>{let f=2.08+.69*g;return[f,0,f-.24*(1-g),x*(.94-.71*g**.55),.084*Math.sin(Math.PI*g)]},[[0,0],[.45,1],[.87,.43],[1,0]],[zi,zi,Fa]);a(2.13,d+.086,.19,bi,0);let m=.86+.13*i;c([[1.95,-.1],[1.19,-.1],[1.13,-m],[1.51,-m+.34],[1.94,-m-.06]],nm,2),l(1.56,-.57,.18,To,2,.02)}else{for(let p=0;p<7+i;p++){let m=a(-1.39+p*.165,d+.035,.149,nm,2);m.rotation.z+=.07}for(let p of[-1.52,-1.39+(7+i)*.165])a(p,d+.07,.1,To,2);if(n===1){let p=1.1+.14*((e-1)%5);for(let m of e>5?[1,-1]:[1])u(x=>{let g=Math.abs(2*x-1),f=x<.5?1.54:1.34,y=x<.5?p-.35:p-.09,v=3.61+Math.sign(x-.5)*h(0,.89,.21,f,g),b=.05+(y-.05)*g*g*(3-2*g),w=h(2.07,2.81,4.24,4.95,x),M=h(p-.35,p+.46,p+.48,p-.09,x);return[v,b*m,w,M*m,.135*Math.sin(Math.PI*x)]},[[0,0],[.08,1],[.78,.44],[.81,.47],[1,0]],[zi,zi,bi,Fa]);a(3.61,d+.057,1.12,bi,0);for(let m of[-1,1])l(3.61,0,.128,To,0,m*(d+.037)).scale.z=.53}else{l(3.46,0,.7,zi).scale.x=1.53;for(let p=0;p<e+4;p++)u(m=>{let x=2.38+2.16*m,g=Math.sin(Math.PI*m);return[x,.12,x,.12+(e>5?1.17:.92)*g**.58,.1*g]},[[0,0],[.43,1],[.89,.66],[1,0]],[zi,p%2?zi:bi,Fa],p*Math.PI*2/(e+4));l(4.59,0,.32,To)}}}function ev(n,e,t=n?-8:3){let i=e.values,{recovery:r,nimble:s,heavy:o,quick:a,long:l,reach:c}=Na(!1,i),d=n?(372-r)/3:c*2,u=t+Math.max(-12,Math.min(12,d))>=0,p=(n?s:l)?n?"counter":"reach":o?"break":a?"feint":l?"reach":"counter",m={men:[{...bh(0,!1,i),custom:!0},n?bh(0,!1,[86,1.24,11,.132]):bh(1,!0,[65,1.23,29,.189])],set:n?0:1,recovery:r,win:u,tech:u?p:n?"feint":"break"},x=n?u?"My brother struck back before Beran could raise his shield.":s?"The sword was quick. My brother fell for Beran\u2019s feint.":"My brother was still bringing the blade round when Beran scored.":u?{reach:"My patrolman kept the rebel at the end of his blade.",counter:"My patrolman had to step in close and counter.",break:"My patrolman stepped in and knocked the shield aside.",feint:"My patrolman slipped a low cut under the shield."}[p]:"I saw the rebel break our patrolman\u2019s guard. He fell in the wood.",g=n?u?"Your blade came straight back after the block. I caught Beran before he could raise his shield.":s?"Your blade came back quickly. I fell for Beran\u2019s feint and left my leg open.":"I was still bringing the blade round when Beran scored. I need a quicker return after a block.":void 0,f=[(s?"Quick return":"Slow return")+" \xB7 "+(r/1e3).toFixed(2)+" s",(l?"Kept distance":"Fought close")+" \xB7 "+i[0]+" cm",o?"Enough weight to move a shield":"Light against a shield",a?"Easy to change direction":"Slow to change direction",e.temper>=90?"Edge held":e.temper>=75?"Edge dulled":"Edge nicked"];return{film:m,action:x,fighter:g,observations:f}}function tv(n){return n.trim().split(`
`).map(e=>e.split(" ").filter(Boolean).map((t,i)=>Number(t)/(i===0?1e3:[1,2,6,7,8,11,12,13].includes(i)?100:1)))}var nv=tv(`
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
`),iv=tv(`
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
`),rv=[[[-.867,[[.035,.247,-.538],[.906,1.115,-1.07],[1.294,1.518,-.572],[1.66,1.895,-.221],[2.168,2.31,-.191],[2.554,2.744,.078],[3.472,3.707,-.154]]],[-1.389,[[.353,.53,-1.187],[.741,.94,-1.614],[1.201,1.354,-1.365],[1.524,1.755,-.997],[2.009,2.208,-.882],[2.885,3.212,-.689]]]],[[-.61,[[.48,.698,-.41],[.914,1.089,-.245],[1.332,1.501,-.323],[1.671,1.856,-.263],[2.048,2.246,-.734],[2.487,2.683,-.882]]],[-1.184,[[.311,.473,-1.277],[.774,.981,-.851],[1.211,1.391,-1.013],[1.907,2.088,-1.23],[2.303,2.54,-1.535]]]]];function Rh(n,e){let t=0;for(;t<n.length-2&&e>n[t+1][0];)t++;let i=n[t],r=n[t+1],s=n[zn(0,t-1)],o=n[Or(t+2,n.length-1)],a=r[0]-i[0],l=Ct((e-i[0])/a);return i.slice(1).map((c,d)=>{let u=d+1,h=r[u],p=h-c,m=2*(c-s[u])*a/(i[0]-s[0]||1),x=2*(o[u]-h)*a/(o[0]-r[0]||1),g=p*m<=0?0:m*p/(p+m*.5),f=p*x<=0?0:x*p/(p+x*.5);return c+p*l*l*(3-2*l)+l*(1-l)*((1-l)*g-l*f)})}function XS(n,e,t){let[i,r]=rv[n][e],s=0,o=0;for(let[a,l,c]of r){if(t<=a)break;let d=Ct((t-a)/(l-a));i=_o(i,c,.5-.5*Fr(Bi*d)),s=.086*kn(Bi*d),o=17*kn(Bi*d)}return[i,s,o]}var si=(n,e,t)=>n.map((i,r)=>_o(i,e[r],t)),St=(n,e,t,i,r)=>mn(n,e,t)*(1-mn(n,i,r)),Ac=[.29,.72,1.51,1.9,2.32,2.79,3.37],$S=[[2.79,1.244,.824,14,-11,-3,.292,-.428,1.246,44,-5,.247,.419,.982,51],[2.865,1.309,.773,2,-15,9,.215,-.436,1.24,56,-18,.196,.436,.847,66],[3.056,1.538,.707,-9,-28,7,.173,-.461,1.038,49,-29,.302,.383,.92,56],[3.258,1.527,.79,2,-19,3,.188,-.371,.935,6,-16,.412,.292,.966,31],[3.526,1.492,.859,12,-7,6,.235,-.394,.922,-19,-29,.366,.353,.968,32],[4.04,1.488,.855,11,-9,4,.23,-.372,.953,-16,-18,.364,.35,1.005,29]];function Ch(n,e,t){let i=t.men[n],r=n===(t.win?0:1)?0:1,s=t.tech,o=!!t.set,a=t.men[t.win?0:1],l=t.men[t.win?1:0],c=Rh(r?o||e<=2.79?iv:$S:nv,e),[d,u,h,p,m]=c,x=c.slice(5,10),g=c.slice(10,14),f=r&&o?mn(e,3.03,3.389):0,y=St(e,.04,.26,.34,.64),v=St(e,.455,.68,.772,1.07),b=St(e,1.29,1.485,1.579,1.71),w=St(e,1.696,1.89,1.98,2.23),M=St(e,2.14,2.3,2.394,2.595),T=St(e,2.55,2.78,2.845,3.189),E=0,S=0,_=(a.arm-.56)*(a.mace?1:.79),A=l.arm-.924;if(r){if(d+=A*.67*v,x[0]-=A*.24*v,x[2]-=.25*A*v,(!o||a.role===2)&&(x[2]-=.048*v,x[4]+=St(e,.712,.79,.857,1.026)*31,x[3]-=St(e,.72,.775,.846,.946)*9),E=36*St(e,.29,.368,.4,.58)+17*M,S=-19*St(e,1.9,1.966,2.003,2.22),s==="feint"){let L=St(e,2.019,2.335,2.733,2.925);g=si(g,[.48,.24,1.448,21],L),x=si(x,[.189,-.396,1.342,95,-16],L),h-=L*6,p-=L*31,E=-8*L}else if(s==="counter"||s==="reach"){let L=s==="counter",O=St(e,2.012,2.274,2.78,2.959);g=si(g,[.152,.437,.915,46],O),x=si(x,Rh([[2.01,.184,-.445,1.033,55,-36],[2.173,.207,-.45,1.579,121,-21],[2.23,.342,-.364,1.692,92,-6],[2.32,.684,-.208,1.248,L?11:33,1],[2.37,.683,-.165,1.17,10,13],[2.529,.418,-.483,1.06,-15,-41],[2.8,.31,-.499,1.041,6,-32]],e),O),d-=(.105-.6*A)*M,p+=19*M,h+=5*M}else o||(g=si(g,[.445,.268,1.34,14],M));s!=="break"&&(d+=.055*T);let I=St(e,2.79,2.857,2.902,3.139);S-=I*(s==="break"?33:13),m+=I*6,o||(S*=.6,h+=I*5)}else{d+=y*_*.79,x[2]-=y*(_*.15+(a.mace?0:.065)),x[0]-=y*_*.15,!i.mace&&e<.6&&(x[4]-=10*St(e,.3,.4,.46,.6));let I=o?1:.54;if(S=-24*St(e,.72,.769,.791,.967)*I,(!o||i.role===2)&&(g=si(g,[.427,.093,1.385,-14],St(e,.513,.694,.747,.881))),!o&&s==="feint"&&(h-=v*2),E=29*St(e,.72,.783,.81,.94)-12*w+25*M,s==="feint"){let L=St(e,2.02,2.26,2.837,3.122);x=si(x,Rh([[2.03,.208,-.442,1.233,67,-14],[2.24,.274,-.42,1.644,114,-14],[2.351,.51,-.31,1.469,57,-16],[2.49,.366,-.535,1.007,13,-71],[2.645,.443,-.52,.826,3,-72],[2.737,.589,-.372,.821,-6,-38],[2.79,.7,-.26,.847,o?0:-14,-2],[2.873,.722,.027,.755,-18,44],[2.96,.593,.105,.725,-34,58],[3.13,.482,-.102,.792,-31,13]],e),L),d+=.18*T,u-=.079*T,h+=7*T,p+=8*T}else if(s==="counter"||s==="reach"){let L=s==="counter",O=St(e,2.038,2.265,2.91,3.255);L&&(g=si(g,[.511,.223,1.326,-9],St(e,2.09,2.3,2.358,2.57))),x=si(x,Rh([[2.026,.211,-.413,1.11,74,-23],[2.335,.248,-.408,L?.969:1.1,L?18:33,-27],[2.532,.236,-.464,1.223,L?62:6,-11],[2.702,.396,-.27,1.252,L?35:2,3],[2.79,.721,-.127,1.248,L?9:4,2],[2.845,.765,-.089,1.207,L?-4:1,1],[2.95,.606,-.203,.903,-25,-21],[3.21,.47,-.419,.929,-31,-36]],e),O);let B=_+.037;d+=(B-.036)*T,L||(d+=.17*M,h-=10*M),L&&(d-=.077*M),u+=.015*T,h-=6*T}else d+=_*(.88*M+.77*T),x[0]-=_*.15*(T+M),x[2]-=_*.24*T;if(!o){let L=mn(e,3.25,3.8);x=si(x,[.322,-.341,1.35,54,-7],L),d+=.136*L}}let R=1-mn(e,2.78,3.02);return x[2]=zn(x[2],.048-i.arm*kn(x[3]*ir)*R),{r,d,z:u,lean:h,twist:p,roll:m,tilt:E,hand:x,guard:g,fall:f,flinch:S}}function YS(n,e,t,i,r){let[s,o,a]=XS(n,e,t),l=.173*i;if(n){if(t>2.79)if(r.set){let c=mn(t,e?3.064:3.14,e?3.477:3.585),d=St(t,e?3.06:3.179,e?3.31:3.427,e?3.315:3.434,e?3.574:3.68);s=_o(s,e?-.7:-.633,c),o=.17*d-.009*c,l+=i*.073*c,a=-84*c-14*d}else if(e===1){let c=Ct((t-2.838)/.246);s-=.273*bc(c),o+=.08*kn(Bi*c)}else{let c=Ct((t-3.049)/.228);s-=.298*bc(c),o+=.065*kn(Bi*c)}}else{if(!r.set&&e===0){let c=Ct((t-3.49)/.225);s-=.148*bc(c)}e===1&&(l-=.082*i*St(t,1.722,1.946,2.22,2.57))}return[[s,l,o+.092],a]}function KS(n,e,t,i){let r=e-2.832,s=Ch(n,2.832,i),o=s.hand,a=o[0]-s.d,l=o[1],c=o[2],d=Ct(r/.319),u=mn(r,.3,.665),h=_o(o[3],-3,d)+4*St(r,.32,.36,.365,.439),p=_o(o[4],63,d)+76*u,m=zn(.064-t.arm*kn(ir*h),c-1.88*r-4.91*r*r,.066+.086*St(r,.319,.372,.387,.46));return Hr(Fi(a+.123*d-.108*u,l+.702*d+.303*u,m),Oi(p),vs(90-h),Oi(74*d+93*u))}function sv(n,e,t,i){let r=i.men[e],s=r.role,o=r.p,{d:a,z:l,lean:c,twist:d,roll:u,tilt:h,hand:p,guard:m,fall:x,flinch:g,r:f}=Ch(e,t,i),y=Oi(180*e),v=(V,q,te=0,ne=0)=>n.items.push({part:V,m:In(y,q),info:[e,s,te,ne]}),b=Fi(-a,0,l),w=Hr(b,vs(c),gh(u),Oi(d));v("coat",In(w,xs(s?.92:1,s?.958:1,1))),v(s?"smock":"skirt",Hr(b,vs(c*(.38+.56*x)),gh(u*.47),Oi(d*.48),xs(1.055-.43*x,1.021,s?.835:1)));let M=Hr(Fi(...Hn(w,0,0,.559)),Oi(d*.17),vs(_o((s?4:9)+c*.24+5*mn(t,2.12,2.51)+(!f&&i.set?17*mn(t,2.945,3.512):0)+g,c+4,mn(x,0,.946))),Fi(0,0,.101));v([e?"helmB":"helm","hood","cap"][s],M),n.heads[e]=Hn(In(y,M));for(let V=0;V<2;V++){let q=e?1-2*V:2*V-1,te=Hn(In(b,Oi(e?-18:17)),0,.112*q,0),[ne,W]=YS(f,V,t,q,i),z=Zp(te,ne,[1,q*(.475+x*2.8),1.42*x],.441,.447);v("thigh",yc(te,z),1),v("calf",yc(z,ne),1),v("boot",Hr(Fi(...ne),Oi((V?48:14)*q),vs(W),Fi(0,0,-.093)),1),n.feet.push(...Hn(y,...ne).slice(0,2))}let[T,E,S,_,A]=p,R=Hr(Fi(T-a,E,S),Oi(A),vs(90-_)),I=f&&i.set&&t>2.832?KS(e,t,r,i):R;if(r.mace){v("shaft",In(I,xs(1,1,r.arm/.54)),0,1);let V=Ct(zr(o[1]/1.23)*(1+(o[2]-29)*.009),.83,1.21);v("mace",Hr(I,Fi(0,0,r.arm),xs(V)),0,1)}else r.custom?v("commission",I,0,1):v(i.set?"sword":"rebated",In(I,xs(Ct(zr(o[1]/1.2)*(1+(o[2]-10)*.012),.83,1.19),1,r.arm/.884)),0,1);v("hand",R),n.hands[e]=Hn(In(y,I)),n.tips[e]=Hn(In(y,I),0,0,r.arm);let[L,O,B,D]=m,P=Hr(Fi(L-a,O,B),Oi(D),vs(h),gh(u*.7+x*77));v(s?"buckler":e?"cross":"heater",P);let G=In(P,Fi(-.093,s?0:-.11,.012));v("hand",G),n.shields[e]=Hn(In(y,P),.07,0,0);for(let V of[-1,1]){let q=Hn(w,0,V*.218,.411),te=Hn(V<0?R:G),ne=Zp(q,te,V<0?[-.27,-.85,-1+.95*x]:[-.84,1,-.64+x],.334,.354);if(V>0){let W=[P[0],P[4],P[8]],z=Pa(Br(ne,Hn(P)),W);z>-.103&&(ne=La(ne,Nr(W,-.103-z)))}x&&(ne=si(ne,[-a-.123,V*.382,.103],mn(x,.6,1)),ne[2]=zn(.095,ne[2])),v("upper",yc(q,ne)),v("lower",yc(ne,te))}}function kh(n,e,t=!1){let i=n.win?0:1,r=i?-1:1,s=mn(e,2.275,2.78)*(1-mn(e,2.879,3.58)),o=mn(e,3.044,3.715),a=St(e,1.27,1.86,1.998,2.385),l=St(e,.68,1.166,1.341,1.895),c=o*(n.set?.339:.058),d=(.113*a-.32*l+.447*s+.548*o+.115*St(e,3.12,3.339,3.46,3.817)*+!!n.set)*r,u=.089*St(e,0,.103,.18,.325)+.104*St(e,.407,.548,.61,.725)+.115*St(e,1.18,1.34,1.426,1.517)+.184*St(e,2.426,2.612,2.68,2.806),h=t?4.2:4.37-.17*kn(e*3.75)-.72*a-1.014*s+.086*o+u*1.6,p=0,m=0;t||Ac.forEach((v,b)=>{if(b===4&&(!n.set||n.tech==="feint"||n.tech==="reach")||b===6&&!n.set)return;let w=e-v;if(w<0||w>.204)return;let M=[.028,.042,.023,.034,.037,.079,.026][b],T=w*49;p+=Fr(T)*M*Math.exp(-w*19),m+=kn(T*1.28)*M*r*(b%2?-1:1)*Math.exp(-w*22)});let x=n.tech==="feint"?-.22:.111,g=[d+m,-.015,1.042+u+s*x+.108*a-c+p],f=[g[0]+(-.669+1.5*mn(e,0,1.49)-1.79*mn(e,1.5,2.46)+1.85*mn(e,2.52,3.795))*r,-5.12,1.244+.23*l+.166*a-.126*s+.266*o],y={target:g,eye:f,width:h,proj:bx(h,f,g),items:[],feet:[],set:n.set,tips:[],shields:[],hands:[],heads:[],frame:[h/5.15,Ct(g[0]/5.15-.057*(f[0]-g[0]),h/10.3-.499,.499-h/10.3),Ct((g[2]-1.08)/2.897,h/10.3-.499,.499-h/10.3),h]};return sv(y,0,e,n),sv(y,1,e,n),y}function ZS(n){return new Promise((e,t)=>{let i=new Image;i.onload=()=>e(i),i.onerror=t,i.src=n})}async function jS(n){let e={},t=await fetch(n);if(!t.ok)throw Error("Missing fighters");let i=await new Response(t.body.pipeThrough(new DecompressionStream("deflate"))).arrayBuffer(),r=new DataView(i),s=0;for(;s<i.byteLength;){let l="",c=r.getUint8(s++);for(let m=0;m<c;m++)l+=String.fromCharCode(r.getUint8(s++));let d=r.getUint32(s,!0),u=r.getUint32(s+4,!0);s+=8;let h=new Float32Array(d*12),p=new Uint16Array(u);for(let m=0;m<12;m++)for(let x=m;x<d*12;x+=12)m<3||m===6||m===7?(h[x]=r.getInt16(s,!0)/(m<3?23e3:1e4),s+=2):m<6?h[x]=r.getInt8(s++)/125:h[x]=r.getUint8(s++)/(m<11?255:1);for(let m=0,x=0;m<u;m++)x+=r.getInt16(s,!0),p[m]=x,s+=2;e[l]={v:h,ix:p}}let o=e.sword.v;for(let l=0;l<o.length;l+=12)o[l+11]===6&&o[l+8]<.25&&(o[l+8]=.138,o[l+9]=.36,o[l+10]=.196);let a=o.slice();for(let l=0;l<a.length;l+=12)a[l+2]>.87&&(a[l]=Math.sign(a[l])*zn(Ui(a[l]),.006),a[l+1]*=1.55);return e.rebated={v:a,ix:e.sword.ix},e}var JS=["marl-ford","blackthorn-wood","tanners-lane"];async function ov(n,e,t){let i=[],[r]=await Promise.all([jS(n+"fighters.bin"),...e.map(async s=>{i[s]=await ZS(n+JS[s]+".webp")})]);return t&&(r.commission=t),{meshes:r,art:i}}function av({off:n,stage:e,view:t,art:i,meshes:r}){let s=n.getContext("webgl2",{alpha:!1,antialias:!0,preserveDrawingBuffer:!0,failIfMajorPerformanceCaveat:!1});if(!s)return null;let o=s.getExtension("WEBGL_debug_renderer_info");if(o&&/swiftshader|llvmpipe|software/i.test(s.getParameter(o.UNMASKED_RENDERER_WEBGL)))return null;let a=n.width,l=n.height;function c(w,M){let T=s.createProgram();for(let[S,_]of[[w,s.VERTEX_SHADER],[M,s.FRAGMENT_SHADER]]){let A=s.createShader(_);if(s.shaderSource(A,`#version 300 es
precision highp float;precision highp int;precision highp sampler2DShadow;
`+S),s.compileShader(A),!s.getShaderParameter(A,s.COMPILE_STATUS))throw Error(s.getShaderInfoLog(A));s.attachShader(T,A)}if(s.linkProgram(T),!s.getProgramParameter(T,s.LINK_STATUS))throw Error(s.getProgramInfoLog(T));let E={};for(let S=0;S<s.getProgramParameter(T,s.ACTIVE_UNIFORMS);S++){let _=s.getActiveUniform(T,S).name;E[_.split("[")[0]]=s.getUniformLocation(T,_)}return{a:T,U:E}}let d=c(`layout(location=0) in vec3 vertex;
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
 }`),p=(w,M)=>s.uniformMatrix4fv(w,!1,[M[0],M[4],M[8],M[12],M[1],M[5],M[9],M[13],M[2],M[6],M[10],M[14],M[3],M[7],M[11],M[15]]);for(let w of Object.values(r))w.arr=s.createVertexArray(),s.bindVertexArray(w.arr),s.bindBuffer(s.ARRAY_BUFFER,s.createBuffer()),s.bufferData(s.ARRAY_BUFFER,w.v,s.STATIC_DRAW),s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,s.createBuffer()),s.bufferData(s.ELEMENT_ARRAY_BUFFER,w.ix,s.STATIC_DRAW),[3,3,2,4].forEach((M,T)=>{s.enableVertexAttribArray(T),s.vertexAttribPointer(T,M,s.FLOAT,!1,48,[0,12,24,32][T])});s.bindVertexArray(null);let m=s.TEXTURE_2D;function x(w,M=!1){s.activeTexture(s.TEXTURE0+w);let T=s.createTexture();s.bindTexture(m,T);for(let E of[s.TEXTURE_WRAP_S,s.TEXTURE_WRAP_T])s.texParameteri(m,E,M?s.REPEAT:s.CLAMP_TO_EDGE);for(let E of[s.TEXTURE_MIN_FILTER,s.TEXTURE_MAG_FILTER])s.texParameteri(m,E,s.LINEAR);return T}let g=768,f=x(0);s.texImage2D(m,0,s.DEPTH_COMPONENT24,g,g,0,s.DEPTH_COMPONENT,s.UNSIGNED_INT,null),s.texParameteri(m,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(m,s.TEXTURE_COMPARE_FUNC,s.LEQUAL);let y=s.createFramebuffer();if(s.bindFramebuffer(s.FRAMEBUFFER,y),s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,m,f,0),s.drawBuffers([s.NONE]),s.readBuffer(s.NONE),s.checkFramebufferStatus(s.FRAMEBUFFER)!==s.FRAMEBUFFER_COMPLETE)return null;x(1,!0),s.texImage2D(m,0,s.R8,512,512,0,s.RED,s.UNSIGNED_BYTE,Uint8Array.from({length:512*512},()=>Math.random()*256)),s.generateMipmap(m),s.texParameteri(m,s.TEXTURE_MIN_FILTER,s.LINEAR_MIPMAP_LINEAR),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!0),i.forEach((w,M)=>{w&&(x(2+M),s.texImage2D(m,0,s.RGB,s.RGB,s.UNSIGNED_BYTE,w))});let v=w=>(s.useProgram(w.a),p(w.U.light,yx),w.U),b=v(u);return s.uniform1i(b.sm,0),s.uniform1i(b.grain,1),s.uniform3fv(b.sun,Mo),b=v(h),s.uniform1i(b.sm,0),w=>{if(s.isContextLost())return!1;function M(E){for(let S of w.items){p(E.model,S.m),E.info&&s.uniform4fv(E.info,S.info);let _=r[S.part];s.bindVertexArray(_.arr),s.drawElements(s.TRIANGLES,_.ix.length,s.UNSIGNED_SHORT,0)}}s.enable(s.DEPTH_TEST),s.bindFramebuffer(s.FRAMEBUFFER,y),s.viewport(0,0,g,g),s.clear(s.DEPTH_BUFFER_BIT),M(v(d)),s.bindFramebuffer(s.FRAMEBUFFER,null),s.viewport(0,0,a,l),s.bindVertexArray(null),s.disable(s.DEPTH_TEST);let T=v(h);return s.uniform1i(T.field,2+w.set),s.uniform2fv(T.feet,w.feet),s.uniform3fv(T.eye,w.eye),s.uniform3fv(T.pt,w.target),s.uniform4fv(T.framing,w.frame),s.drawArrays(s.TRIANGLES,0,3),s.enable(s.DEPTH_TEST),s.clear(s.DEPTH_BUFFER_BIT),T=v(u),p(T.proj,w.proj),s.uniform3fv(T.eye,w.eye),M(T),t.drawImage(n,0,0,e.width,e.height),!0}}function QS(n,e){let{v:t,ix:i}=n,r={commission:.005,sword:.007,rebated:.007,mace:.009,shaft:.013,helm:.017,helmB:.017,cap:.016,hood:.016,upper:.02,hand:.019,heater:.011,cross:.011,skirt:.013,coat:.016,smock:.012}[e]||.025,s=new Map,o=new Uint16Array(t.length/12),a=[],l=[];for(let c=0;c<t.length;c+=12){let d=((gs(t[c]/r)*160+gs(t[c+1]/r))*240+gs(t[c+2]/r))*32+t[c+11],u=s.get(d);u||(u=a.length/12,a.push(...t.subarray(c,c+12)),u++,s.set(d,u)),o[c/12]=u-1}for(let c=0;c<i.length;c+=3){let d=o[i[c]],u=o[i[c+1]],h=o[i[c+2]];d!==u&&d!==h&&u!==h&&l.push(d,u,h)}return{v:new Float32Array(a),ix:new Uint16Array(l)}}function sm({stage:n,view:e,art:t,meshes:i}){let r={};for(let[f,y]of Object.entries(i))r[f]=QS(y,f);let s=!1,o=document.createElement("canvas"),a=o.getContext("2d",{willReadFrequently:!0,alpha:!1}),l=0,c=0,d,u,h,p=new Float32Array(Math.max(...Object.values(i).map(f=>f.v.length/12))*6),m=Float32Array.from({length:32768},()=>Math.random()-.5);function x(f,y,v,b){let w=p[f],M=p[f+1],T=p[y]-w,E=p[y+1]-M,S=p[v]-w,_=p[v+1]-M,A=T*_-E*S;if(Ui(A)<.127)return;let R=zn(0,Math.ceil(w+Or(0,T,S))),I=zn(0,Math.ceil(M+Or(0,E,_))),L=Or(l-1,Math.floor(w+zn(0,T,S))),O=Or(c-1,Math.floor(M+zn(0,E,_)));if(L<R||O<I)return;let B=_/A,D=-S/A,P=-E/A,G=T/A,V=p[f+2],q=p[y+2]-V,te=p[v+2]-V,ne=p[f+3],W=p[f+4],z=p[f+5],ee=p[y+3]-ne,ie=p[y+4]-W,ye=p[y+5]-z,Pe=p[v+3]-ne,we=p[v+4]-W,Se=p[v+5]-z;for(let Ce=I;Ce<=O;Ce++){let X=B*(R-w)+D*(Ce-M),k=P*(R-w)+G*(Ce-M),de=Ce*l+R;for(let Y=R;Y<=L;Y++,de++,X+=B,k+=P){if(X<-1e-4||k<-1e-4||X+k>1.0001)continue;let K=V+q*X+te*k;if(K>=d[de])continue;d[de]=K;let Z=m[de&32767],oe=b===4?Z*33+((Y+(Ce>>1))%3===0?20:-12):b===1||b===2?Z*15:Z*9,ae=de*4;h[ae]=ne+X*ee+k*Pe+oe,h[ae+1]=W+X*ie+k*we+oe,h[ae+2]=z+X*ye+k*Se+oe}}}function g(f,y){let{v,ix:b}=s&&r[f.part]||i[f.part],w=f.m,M=In(y.proj,w),[T,E,S,_]=f.info,A=1/(w[0]*w[0]+w[4]*w[4]+w[8]*w[8]),R=1/(w[1]*w[1]+w[5]*w[5]+w[9]*w[9]),I=1/(w[2]*w[2]+w[6]*w[6]+w[10]*w[10]),[L,O,B]=Ur(Br(y.eye,Hn(w)));for(let D=0,P=0;D<v.length;D+=12,P+=6){let G=v[D],V=v[D+1],q=v[D+2],te=M[12]*G+M[13]*V+M[14]*q+M[15];p[P]=l*(.5+.5*(M[0]*G+M[1]*V+M[2]*q+M[3])/te),p[P+1]=c*(.5-.5*(M[4]*G+M[5]*V+M[6]*q+M[7])/te),p[P+2]=te;let ne=v[D+3]*A,W=v[D+4]*R,z=v[D+5]*I,ee=w[0]*ne+w[1]*W+w[2]*z,ie=w[4]*ne+w[5]*W+w[6]*z,ye=w[8]*ne+w[9]*W+w[10]*z,Pe=1/(zr(ee*ee+ie*ie+ye*ye)||1),we=ee*L+ie*O+ye*B;we<0&&(Pe=-Pe),ee*=Pe,ie*=Pe,ye*=Pe,we=Ct(we*Pe);let Se=v[D+8],Ce=v[D+9],X=v[D+10],k=v[D+11];T&&Ce>Se*1.5&&(Se=.639,Ce=.123,X=.069),E&&(k===11&&(k=5),k===4&&(k=5,Se=S?.215:T?.44:.11,Ce=S?.163:T?.102:.345,X=S?.121:T?.052:.19),S&&(k===1||k===2)&&(k=6,Se=.23,Ce=.128,X=.065)),_&&k===3&&T&&(k=1,Se=.68,Ce=.67,X=.61);let de=Ct(-ee*.487+ie*.53+ye*.696),Y=1-we;Y*=Y;let K=Y*Y,Z=.86+.14*Ct((w[11]+w[10]*q)*.86);if(k===1||k===2||k===3||k===10){let oe=2*we*ee-L,ae=2*we*ie-O,N=2*we*ye-B,C=N<0?.12-.26*N:N<.19?.12+N*4.6:1.13-N*.65,J=Ct(oe*Mo[0]+ae*Mo[1]+N*Mo[2]),le=J*J;le*=le,le*=le;let F=(k===10?.66:.23)+C*(k===2?.82:1)+m[D&32767]*.122+le*le*1.96;Se=Se*F+.38*K,Ce=Ce*(F+.024)+.343*K,X=X*(F+.061+N*.078)+.317*K}else{if(k===11&&Ui(G)>.078){let C=Ui(V);(T?C<.028&&q>.135&&q<.405||C<.137&&Ui(q-.295)<.026:C<.14&&Or(Ui(q-.241+.59*C),Ui(q-.342+.59*C))<.024)&&(Se=.91,Ce=.798,X=.572)}let oe=.16*de+.15*K*de,ae=k===4?.86:1,N=(.665+ye*.186+.73*de+.13*Ui(ee)+m[D*5&32767]*.124)*ae;Se=Se*N+oe,Ce=Ce*(N+.039)+oe*.79,X=X*(N+.062)+oe*.5}p[P+3]=Se*259*Z,p[P+4]=Ce*264*Z,p[P+5]=X*264*Z+4}for(let D=0;D<b.length;D+=3)x(b[D]*6,b[D+1]*6,b[D+2]*6,E?5:v[b[D]*12+11])}return(f,y)=>{s=y;let v=s?576:896;l!==v&&(l=o.width=v,c=o.height=l*9/16,d=new Float32Array(l*c)),d.fill(99);let[b,w,M]=f.frame;a.drawImage(t[f.set],l*(.5-(.5+w)/b),c*(.5-(.5-M)/b),l/b,c/b),a.beginPath();let T=(E,S,_,A)=>{let R=Hn(E,S,_,A),I=_c(f.proj,R[0]+.7*R[2],R[1]-.76*R[2],.003);return[I[0]*l,I[1]*c]};for(let E of f.items){let S={thigh:.105,calf:.072,upper:.08,lower:.067,boot:.109,coat:.207,smock:.229,skirt:.193,helm:.137,helmB:.136,hood:.137,cap:.14,heater:.285,buckler:.197,cross:.285,commission:.02,sword:.02,rebated:.02,shaft:.023,mace:.072}[E.part];if(!S)continue;let[_,A]=T(E.m,0,0,0),[R,I]=T(E.m,0,0,E.part==="coat"?.474:S<.106?.9:0),L=S*l/f.width;a.moveTo((_+R)/2,(A+I)/2),a.ellipse((_+R)/2,(A+I)/2,wo(R-_,I-A)*.54+L,L*.81,Math.atan2(I-A,R-_),0,Bi*2)}a.fillStyle="rgba(19,20,26,.34)",a.fill();for(let E of f.items)if(E.part==="coat"&&E.m[11]<.39){let[S,_]=T(E.m,0,0,.255);a.beginPath(),a.ellipse(S,_,l*.118,c*.035,0,0,2*Bi),a.fill()}for(let E=0;E<8;E+=2){let[S,_]=_c(f.proj,f.feet[E],f.feet[E+1],0);a.beginPath(),a.ellipse(S*l,_*c,l*.046,c*.015,0,0,Bi*2),a.fill()}u=a.getImageData(0,0,l,c),h=u.data;for(let E of f.items)g(E,f);return a.putImageData(u,0,0),e.drawImage(o,0,0,n.width,n.height),!0}}function lv(n,e,t,i,r){if(r<0)return;let s=n.width,o=n.height,a=e.createLinearGradient(0,0,0,o);if(a.addColorStop(0,"#ffdd8a13"),a.addColorStop(.55,"#65331000"),a.addColorStop(1,"#19100720"),e.fillStyle=a,e.fillRect(0,0,s,o),i.set===1){let h=e.createRadialGradient(s*.18,-16,0,s*.18,-16,s*.5);h.addColorStop(0,"#ffdf8b2b"),h.addColorStop(1,"#fab35900"),e.fillStyle=h,e.fillRect(0,0,s,o*.92);for(let p=0;p<41;p++){let m=p*277%s+kn(p+r*.85)*9,x=(p*59+r*8+50)%o;e.fillStyle="rgba(255,244,191,"+(.18+.13*Fr(p*12+r*2))+")",e.fillRect(m,x,1.8,1.8)}}let l=t.win?0:1,c=1-l,d=l?-1:1,u=h=>{let p=_c(i.proj,...h);return[p[0]*s,p[1]*o]};if(e.save(),r>.025&&r<3.16)for(let h=0;h<2;h++){let p=Ch(h,r-.021,t),[m,x,g,f,y]=p.hand,v=t.men[h];if(p.r&&r>2.832)continue;let b=h?-1:1,w=Fr(f*ir),M=[b*(m-p.d),b*x,g],T=La(M,Nr([b*Fr(y*ir)*w,b*kn(y*ir)*w,kn(f*ir)],v.arm)),[E,S]=u(i.tips[h]),[_,A]=u(T),[R,I]=u(i.hands[h]),[L,O]=u(M),B=wo(E-_,S-A);if(B<19)continue;let D=Ct((B-19)/58),P=e.createLinearGradient(_,A,E,S);if(P.addColorStop(0,"rgba(170,165,147,0)"),P.addColorStop(.85,v.mace?"#906945":"#cbd3df"),P.addColorStop(1,v.mace?"#5b4335":"#f8f8ff"),e.globalAlpha=.207*D,e.fillStyle=P,e.beginPath(),e.moveTo(R,I),e.lineTo(E,S),e.lineTo(_,A),e.lineTo(L,O),e.fill(),v.mace){let G=e.createLinearGradient(_,A,E,S);G.addColorStop(0,"#90939c00"),G.addColorStop(.7,"#848186aa"),G.addColorStop(1,"#d6d5cb"),e.strokeStyle=G,e.lineWidth=s*.127/i.width,e.globalAlpha=.39*D,e.beginPath(),e.moveTo(_,A),e.lineTo(E,S),e.stroke()}e.globalAlpha=.19*D,e.strokeStyle=P,e.lineWidth=1.4,e.beginPath(),e.moveTo(_,A),e.lineTo(E,S),e.stroke()}for(let[h,p]of Ac.entries()){let m=r-p;if(h===6||m<0||m>.152||h===4&&["feint","reach"].includes(t.tech))continue;let x=kh(t,p),g=[x.shields[c],t.set&&t.men[l].role!==2?x.heads[l]:x.shields[l],[-.177*d,.002,1.385],x.shields[l],t.tech==="break"?x.shields[c]:x.shields[l],t.tech==="break"?x.tips[l]:si(x.hands[l],x.tips[l],.92)][h],[f,y]=u(g),v=[.73,.75,1,.4,.71,1.15][h],b=gs(v*14),w=h===3||h===0&&!t.men[c].role||h===1&&!t.set||h===5&&(t.tech!=="break"||t.men[c].role===2);e.globalCompositeOperation=w?"source-over":"lighter";let M=Ct(1-m/.061);if(M>0&&!w){let T=e.createRadialGradient(f,y,0,f,y,34*v);T.addColorStop(0,"#ffefcf"),T.addColorStop(.25,"#ffb64078"),T.addColorStop(1,"#ff963500"),e.globalAlpha=M*.76,e.fillStyle=T,e.fillRect(f-45,y-45,90,90)}for(let T=0;T<b;T++){let E=m+.009,S=h*9+T*2.4,_=v*(163+T*143%424),A=Fr(S)*_,R=kn(S)*_-.14*_,I=f+A*E,L=y+R*E+342*E*E;e.strokeStyle=w?T%2?"#604021":"#ffe0a6":T%2?"#ffa645":"#fff0c2",e.globalAlpha=Ct(1-m/(.079+T*.005))*(w?.76:.94),e.lineWidth=T%3===2?1:1.8,e.beginPath(),e.moveTo(I,L),e.lineTo(I+A*.017,L+R*.017),e.stroke()}e.globalCompositeOperation="source-over"}for(let[h,p,m]of[[.246,-.54,.4],[.472,1.24,.38],[.944,-1.57,.6],[1.097,.25,.54],[1.504,-.57,.54],[1.895,-.225,.7],[2.11,1.18,.53],[2.739,.07,.66],[3.15,.63,.45],[3.356,1.59,1.52]]){let x=r-h;if(x<0||x>.45||h>3&&!i.set)continue;let[g,f]=u([d*p,-.19,.032]);for(let y=0;y<(m>1?18:6);y++){let v=kn(y*17+h)*m,b=y*47%120*m,w=g+v*(39+190*x),M=f-b*x,T=(.68+m)*(5+x*37);e.globalAlpha=.27*(1-x/.45);let E=e.createRadialGradient(w,M,0,w,M,T);E.addColorStop(0,"#ffeac0"),E.addColorStop(1,"#d0ae7700"),e.fillStyle=E,e.fillRect(w-T,M-T,2*T,2*T);let S=b*2.5*x-420*x*x;S>0&&(e.fillStyle=y%2?"#bfa261":"#3b2d1e",e.globalAlpha=.8*(1-x/.45),e.fillRect(w+v*16,f-S,2+y%3,2))}}e.restore()}var Hi=4.04;function cv(n,{base:e="assets/",sets:t=[0,1,2],weapon:i,onFrame:r=()=>{},onEnd:s=()=>{},sound:o=!0,low:a=!1}={}){let l=document.createElement("canvas"),c=n.getContext("2d",{alpha:!1});l.width=n.width=896,l.height=n.height=504;let d,u,h,p,m=0,x=!1,g,f=!1,y=1,v,b,w,M,T=[],E=ov(e,t,i);for(let G of new Set(t.map(V=>+(V!==0)))){let V=G?"combat.mp3":"tournament.mp3";T[G]=fetch(e+V).then(q=>q.arrayBuffer()).then(async q=>new OfflineAudioContext(1,1024,44100).decodeAudioData(q)).catch(()=>null)}let S=E.then(G=>{if(!f){if(d={...G,off:l,stage:n,view:c},!a)try{u=av(d)}catch(V){console.warn("Using software rendering",V)}u||(h=sm(d))}});function _(G=!1){if(f||!p||!d)return;let V=kh(p,m,G);(!u||!u(V))&&(u=null,h??=sm(d),h(V,x)),lv(n,c,p,V,m),r(m,x)}function A(){b&&(M&&b.stop(),b.disconnect()),b=w=M=null}async function R(){try{v??=new AudioContext({latencyHint:"interactive"});let G=b=v.createBufferSource(),[V]=await Promise.all([T[p.set?1:0],v.resume()]);if(!V||G!==b||!x||m>=Hi)return;let q=v.createGain();w=v.createGain(),w.gain.value=o?1:0,G.connect(q).connect(w).connect(v.destination);let te=v.currentTime;if(G.buffer=V,G.playbackRate.value=y,p.set&&["feint","reach"].includes(p.tech))for(let[ne,W]of[[2.267,1],[2.308,.09],[2.477,.09],[2.563,1]])m>=ne?q.gain.value=W:q.gain.linearRampToValueAtTime(W,te+(ne-m)/y);G.start(te,m),M={now:te,offset:m}}catch{f||(M=null)}}function I(){x=!1,cancelAnimationFrame(g),A()}function L(G,V=0,q=!1){p=G,O(V,q)}function O(G,V=!1){I(),m=Ct(G,0,Hi),_(V)}function B(){if(!p||!d||f||x)return;m>=Hi&&(m=0),x=!0,y=Ct(1+(450-p.recovery)*32e-5,.968,1.047),o&&R();let G=m,V=performance.now();function q(){if(!x||f)return;let te=G+(performance.now()-V)*.001*y;if(M&&v.state==="running"){let ne=M.offset+(v.currentTime-M.now-Math.min(.06,v.outputLatency||.01))*y;ne>=0&&Math.abs(ne-te)<.6&&(te=ne+(u?.006:.016))}for(let ne of Ac)if(m<ne&&te>=ne-.005&&te<ne+.103){te=ne+.005;break}if(m=Ct(te,m,Hi),m>=Hi){I(),_(),s();return}_(),g=requestAnimationFrame(q)}g=requestAnimationFrame(q)}function D(G){o=G,w?w.gain.setTargetAtTime(G?1:0,v.currentTime,.005):G&&x&&(A(),R())}function P(){f=!0,I(),v?.close().catch(()=>{}),a||l.getContext("webgl2")?.getExtension("WEBGL_lose_context")?.loseContext(),u=h=d=null}return{ready:S,select:L,play:B,pause:I,seek:O,setSound:D,dispose:P,get playing(){return x},get time(){return m}}}function eT(n){if(n.type!==0||n.parts?.length!==4||!n.verdict||!["hammer","quench","grind"].every(h=>Number.isFinite(n.results?.[h]?.score)))return;let e=n.patronId==="mara"&&n.title==="Last Crossing";if(!e&&!(n.patronId==="iven"&&n.title==="First Light"))return;let t=vi(n),i=t?ev(e,n.finished):tT(e,n),{film:r,action:s,observations:o}=i,{win:a}=r,l=t?n.plan.intent:0,c=e?0:1,d=t?[c,l===c?1-c:l,4].map(h=>o[h]):o;return{film:r,result:e?a?"Won the final 2\u20131":"Lost the final 1\u20132":a?"The patrolman survived":"The patrolman fell",action:s,notes:d,maraDemo:e&&ur==="last-crossing",fighter:"fighter"in i?i.fighter:void 0,witness:!e&&!a,measured:t,label:e?"Watch final":"Watch fight",title:e?"Marl Ford \xB7 Tournament final":"Blackthorn Wood \xB7 Ambush",fighters:e?["Mara\u2019s brother","Sir Beran"]:["Iven\u2019s patrolman","Will Fen"]}}function tT(n,e){let[,t,i,r,s,o]=Array.isArray(e.stats)&&e.stats.length===6&&e.stats.every(y=>Number.isFinite(+y))?e.stats:Dr(0,e.parts).stats,{hammer:a,quench:l,grind:c}=e.results,d=(a.score+l.score+c.score)/3,u=Math.min(1,.82+(Number(r)-50)*.004),h=Math.round(385+(+s-1.3)*42-(t-50)*4-(i-41)*2+(100-d)*.95),m=(n?-8:3)+(d-72)*.38+(i-41)*.22>=0,x=u>.894?"reach":h<364?"feint":"counter",g={men:[{role:0,mace:!1,custom:!0,arm:u,p:[(u-.074)*100,+s,o]},{role:n?0:1,mace:!n,arm:n?.934:.54,p:n?[86,1.24,11]:[65,1.23,29]}],set:n?0:1,recovery:h,win:m,tech:m?x:n?"feint":"break"},f=m?{reach:"He kept his distance and landed the point as the other man stepped in.",counter:"He turned the blow aside and struck before the guard came back up.",feint:"He drew the guard high and cut beneath it."}[x]:n?"My brother took the bait. He raised his shield and left his leg open.":"The rebel knocked his guard aside. He never got it back up.";return{film:g,action:f,observations:["Shape "+a.score,"Quench "+l.score,"Edge "+c.score]}}function nT(n,e){let t=[],i=[],r=new H,s=new H,o=new at,a=e?Qx:n/8.15;for(let l of wt.children){if(!l.visible||l.userData.engraving)continue;let c=l.geometry,{position:d,normal:u}=c.attributes;if(!d||!u||l.userData.slot===2&&d.count>2e3)continue;l.updateMatrix(),o.getNormalMatrix(l.matrix);let p=l.material.uniforms?.tint?.value?.clone().convertLinearToSRGB(),m=l.userData.slot===2?6:l.userData.slot===0?1:3,x=t.length/12;for(let f=0;f<d.count;f++)r.fromBufferAttribute(d,f).applyMatrix4(l.matrix),s.fromBufferAttribute(u,f).applyNormalMatrix(o),t.push(r.y*a,r.z*a,e?(r.x-Eh)*a+.074:(r.x+3.15)*a,s.y,s.z,s.x,0,0,p?.r??.29,p?.g??.21,p?.b??.13,m);let g=c.getIndex();for(let f=0;f<(g?.count??d.count);f++)i.push(x+(g?g.getX(f):f))}return{v:new Float32Array(t),ix:new Uint16Array(i)}}function om(n,e,t,i,r,s="collection"){let o=eT(e);if(!o)return;let a=document.createElement("button");a.id="watchEncounter",a.textContent=o.label+" \xB7 "+o.title.split(" \xB7 ")[0],n.querySelector("#back").before(a);let l=()=>{let{film:c,title:d,fighters:u,result:h,action:p,notes:m,witness:x}=o;i.className=o.maraDemo?"encounter maraDemo":"encounter",i.innerHTML=`<small>${d}</small>
    <div class="sides"><strong>\u25C6 ${u[0]} \xB7 Your sword</strong><span>${u[1]} \u25C6</span></div>
    <canvas role="img" aria-label="${u[0]} in green against ${u[1]} in red"></canvas>
    <div class="playback"><button id="runFilm" disabled>Loading\u2026</button>
    <input aria-label="Fight timeline" type="range" min="0" max="${Hi*1e3}" step="1" disabled>
    <button id="filmSound" aria-label="Fight sound"></button><button id="showResult">Report</button></div>
    <section class="boutResult" hidden aria-live="polite"><small>${h}</small>
    <p></p><div class="by"></div><div class="standing"></div></section>`;let g=i.querySelector("#runFilm"),f=i.querySelector("#filmSound"),y=i.querySelector("input"),v=i.querySelector(".boutResult"),b=i.querySelector("small"),w=i.querySelector(".boutResult .by"),M=i.querySelector("#showResult"),T=v.querySelector("p"),E=e.promise||e.verdict;if(o.maraDemo&&o.fighter){T.textContent="\u201C"+o.fighter+"\u201D \u2014 "+u[0];let D=document.createElement("p");D.textContent="\u201C"+e.verdict+"\u201D \u2014 "+e.client,T.after(D)}else T.textContent="\u201C"+p+(x?"":" "+E)+"\u201D \u2014 "+(x?"A surviving scout":e.client);w.textContent=m.join("  \xB7  ");let S=[e.standing>0&&"+"+e.standing+" standing in "+e.regionId,e.referral&&"Referral"];v.querySelector(".standing").textContent=S.filter(Boolean).join(" \xB7 ");let _=r(),A=!1;function R(){f.textContent=_?"Sound on":"Muted",f.setAttribute("aria-pressed",String(_))}function I(){v.hidden=!1,g.textContent="Replay",o.maraDemo&&v.scrollIntoView({block:"nearest"})}R();let L=cv(i.querySelector("canvas"),{base:"encounters/assets/",sets:[c.set],weapon:nT(c.men[0].arm,o.measured),sound:_,onFrame(D,P){y.value=String(Math.round(D*1e3));let G=P?"Pause":D>=Hi?"Replay":"Resume";g.textContent!==G&&(g.textContent=G)},onEnd:I});function O(){A||(A=!0,L.dispose(),document.removeEventListener("visibilitychange",B),i.contains(g)&&(i.replaceChildren(),i.className=""),a.isConnected&&!t.open&&a.focus())}function B(){document.hidden&&L.playing&&L.seek(L.time)}document.addEventListener("visibilitychange",B),t.addEventListener("close",O,{once:!0}),t.showModal(),cd(t),L.ready.then(()=>{A||!t.open||!i.contains(g)||(g.disabled=y.disabled=!1,L.select(c,v.hidden?0:Hi),v.hidden&&!document.hidden&&L.play(),document.activeElement?.id==="close"&&g.focus({preventScroll:!0}))}).catch(()=>{A||(b.textContent="The fight could not load. Your delivery is safe.",g.hidden=y.hidden=f.hidden=!0,i.querySelector("canvas").hidden=!0,I())}),M.onclick=()=>{L.seek(Hi),I()},g.onclick=()=>{L.playing?L.seek(L.time):(v.hidden=!0,o.maraDemo&&(t.scrollTop=0),L.play())},y.oninput=()=>{L.seek(+y.value/1e3),v.hidden=L.time<Hi},f.onclick=()=>{_=!_,L.setSound(_),R()}};a.onclick=l,o.maraDemo&&s==="delivery"&&l()}var dv=["a","b","x","y","lb","rb","lt","rt","view","menu",null,"rs","up","down","left","right"],yi=new WeakMap;function uv(n=0,e=0){let t=Math.hypot(n,e);if(t<=.2)return[0,0];let i=(Math.min(1,t)-.2)/(.8*t);return[n*i,e*i]}function iT(){let n=0,e=0;return(t,i,r,s)=>{let o=Math.abs(r),a=Math.abs(s),c=o>a+(Math.abs(n)===1?-.12:n?.12:0)?Math.sign(r):2*Math.sign(s),d=i||(Math.max(o,a)>=(n?.32:.45)?c:0),u=d!==n||t>=e?d:0;return u&&(e=t+(d===n?115:380)),n=d,u}}function hv(n){if(!navigator.getGamepads)return;let e=0,t=0,i="",r=iT(),s=[],o=!1,a=document.hasFocus();function l(){o&&n(null),o=!1,i="",t=0,r(0,0,0,0),s=[]}function c(p){if(e=requestAnimationFrame(c),document.hidden||!a)return;let m;try{m=Array.from(navigator.getGamepads()).find(A=>A?.connected&&A.mapping==="standard")}catch{cancelAnimationFrame(e),l();return}if(!m){i&&l();return}let x=m.index+":"+m.id;i!==x&&l();let[g,f]=uv(m.axes[0],m.axes[1]),[y,v]=uv(m.axes[2],m.axes[3]),b=dv.map((A,R)=>{let I=m.buttons[R];return!A||!I?!1:R===6||R===7?I.value>=(s[R]?.3:.55):I.pressed}),w=Math.max(0,Math.min(.1,(p-t)/1e3));if(t=p,!i){!b.some(Boolean)&&!g&&!f&&!y&&!v&&(i=x);return}let M=dv.find((A,R)=>b[R]&&!s[R])??null,T=s[7]&&!b[7];s=b;let E=Number(b[15])-Number(b[14]),S=Number(b[13])-Number(b[12]),_=r(p,E||S*2,g,f);(M||g||f||y||v||_)&&(o=!0),o&&n({press:M,direction:_,lx:g,ly:f,rx:y,ry:v,dt:w,lift:T,lt:b[6]?m.buttons[6].value:0,rt:b[7]?m.buttons[7].value:0,xHeld:b[2]})}e=requestAnimationFrame(c);let d=new AbortController,u={signal:d.signal,capture:!0};function h(){o&&(o=!1,n(null))}window.addEventListener("keydown",h,u),window.addEventListener("pointerdown",h,u),window.addEventListener("wheel",h,u),window.addEventListener("pointermove",h,u),window.addEventListener("blur",()=>{a=!1,l()},{signal:d.signal}),window.addEventListener("focus",()=>{a=!0},{signal:d.signal}),document.addEventListener("visibilitychange",l,u),window.addEventListener("gamepaddisconnected",l,u),window.addEventListener("pagehide",p=>{l(),p.persisted||(cancelAnimationFrame(e),d.abort())},u)}function fv(n,e){let t=document.createElement("dialog");return t.className="padSheet",t.setAttribute("aria-label",n),t.innerHTML="<small></small>"+e,t.querySelector("small").textContent=n,t.onclose=()=>t.remove(),document.body.append(t),t}function gn(n,e){if(!document.body.classList.contains("usingPad")){confirm(n)&&e();return}let t=fv("Confirm action",'<p></p><div class="row"><button autofocus id="declineAction">Cancel</button><button id="confirmAction">Confirm</button></div>');t.querySelector("p").textContent=n,t.querySelector("#declineAction").onclick=()=>t.close(),t.querySelector("#confirmAction").onclick=()=>{t.open&&(t.close(),e())},t.showModal()}function pv(n){if(document.body.classList.contains("usingPad"))return am(null,n);let e=prompt("Save name")?.trim().slice(0,48);e&&n(e)}function am(n,e){let t=n?.maxLength??48,i="ABCDEFGHIJKLMNOPQRSTUVWXYZ"+(n?"":"0123456789"),r=fv(n?"Initials":"Save name",`
    <output></output>
    <div class="padKeys">${Array.from(i,c=>"<button data-letter>"+c+"</button>").join("")}</div>
    <div class="row">
      ${n?"":'<button id="spaceKey">Space</button>'}
      <button id="eraseKey">Erase</button><button id="cancelKey">Cancel</button>
      <button id="doneKey">Done</button>
    </div>`),s=r.querySelector("#doneKey"),o=n?.value??"";function a(c){o=c.slice(0,t),r.querySelector("output").textContent=o+(o.length<t?"\u258F":""),s.disabled=!n&&!o.trim()}for(let c of r.querySelectorAll("[data-letter]"))c.onclick=()=>a(o+c.textContent);let l=r.querySelector("#spaceKey");l&&(l.onclick=()=>a(o+" ")),r.querySelector("#eraseKey").onclick=()=>a(o.slice(0,-1)),r.querySelector("#cancelKey").onclick=()=>r.close(),s.onclick=()=>{!r.open||s.disabled||(r.close(),e(o.trim()))},a(o),r.showModal()}function lm(n){return!n.matches(":disabled")&&n.checkVisibility({visibilityProperty:!0})}function Gn(n,e="button,select,input"){return Array.from(n.querySelectorAll(e)).filter(lm)}function za(n){let t=n.getRootNode().activeElement;if(t instanceof HTMLElement&&n.contains(t)&&t.matches("button,select,input")&&lm(t))return t}function Gi(n){n&&(n.focus({preventScroll:!0}),n.matches(".town,.post-office")||n.scrollIntoView({block:"nearest",inline:"nearest"}))}var Ec=new WeakMap;function cm(n){let e=n.querySelector(".categoryBar .lit");return e?.id||e?.textContent||""}function Ih(n,e){e.closest(".categoryBar,.slotbar,.toolKinds")||e.matches(".leafTitle,#shut,#leave")||(Ec.has(n)||Ec.set(n,new Map),Ec.get(n).set(cm(n),rT(e)))}function rT(n){if(/^(sell|smelt|delete|slot|decline|scrap|releaseBrief)/.test(n.id))return"";if(n.id)return"#"+CSS.escape(n.id);for(let e of["family","slot","tier","pattern","good","stock","region","stop"])if(n.dataset[e]!=null)return"[data-"+e+'="'+CSS.escape(n.dataset[e])+'"]';return""}function Ro(n){let e=za(n);if(e)return e;let t=Ec.get(n)?.get(cm(n)),i=t?n.querySelector(t):null,r=n instanceof ShadowRoot?"#pauseJourney,#atRest":n.id==="desk"?"#brief0,#next,#resume,#stamp,#forgeStudio,#saveGame,#stockStudio,#raise,#ref0,#loot,#advice button":n.id==="atelier"?"#makeTools,[data-pattern],[data-stock].lit,#newA":n.matches("main")?"#panel .choice,#back,#keepPiece":"#step,[autofocus]",s=Gn(n,r)[0],o=Gn(n,".scrollDesk button:not(.leafTitle),[data-good].lit")[0]??Gn(n,".categoryBar .lit")[0],a=i&&lm(i)?i:s??o??Gn(n)[0];return Gi(a),a}function Rc(n,e,t){let i=e?n.indexOf(e):-1;return n[(i<0?t>0?0:n.length-1:i+t+n.length)%n.length]}function mv(n,e){if(n instanceof HTMLSelectElement){let t=Array.from(n.options).filter(s=>!s.disabled),i=t.indexOf(n.selectedOptions[0]),r=t[(i+e+t.length)%t.length];return r&&(n.selectedIndex=r.index,n.dispatchEvent(new Event("change",{bubbles:!0}))),!0}return n instanceof HTMLInputElement&&n.type==="range"?(n.stepUp(e*(n.closest("#specSheet")?1:5)),n.dispatchEvent(new Event("input",{bubbles:!0})),!0):!1}function gv(n){let e=n.getBoundingClientRect(),t=e.top;for(let i=n.parentElement;i&&i!==document.body;i=i.parentElement)t+=i.scrollTop;if(n.closest("#purchase")){let i=document.getElementById("catalog");t+=i.scrollHeight-i.clientHeight}return{el:n,x:e.left+e.width/2,y:t+e.height/2,w:e.width,h:e.height,group:n.closest(".leaf,#panel,section")}}var xv=0,vv;function sT(n,e,t){let i=gv(e),r=Math.abs(t)===1,s=Math.sign(t);(r||e!==vv)&&(xv=i.x);let o=Gn(n),a,l=1/0;for(let c of o){if(c===e)continue;let d=gv(c),u=(d.x-i.x)*s,h=(d.y-i.y)*s,p=Math.abs(h)<(i.h+d.h)/2-1,m;if(r){if(u<(i.w+d.w)/2-1||!p&&(!i.group||!d.group||i.group===d.group))continue;m=u+Math.abs(h)*2+(p?0:1e3)}else{if(p||h<=0)continue;if(i.group&&d.group&&i.group!==d.group){let x=i.group.getBoundingClientRect(),g=d.group.getBoundingClientRect();if(x.left>=g.right||g.left>=x.right)continue}m=h*3+Math.abs(d.x-xv)}m<l&&(l=m,a=c)}return a&&(vv=r?void 0:a),a}function bv(n,e,t){if(t&&!za(n)){Ro(n);return}let i=Ro(n);if(!i)return;if(t){if(i.matches("[id^=visit],#next")?Ec.get(n)?.delete(cm(n)):Ih(n,i),i instanceof HTMLInputElement&&i.id==="letters")am(i,o=>{i.value=o,i.dispatchEvent(new Event("input",{bubbles:!0}))});else if(i.matches("[id^=sell]:not(#sellTools),#releaseBrief,[id^=decline]:not(#declineAction),[id^=smelt]")){let o=i.id.startsWith("decline")?"Decline this order and lose one trust?":i.id.startsWith("smelt")?"Smelt this piece? It will be consumed.":i.id==="releaseBrief"?"Release this brief?":"Sell this piece? It will leave your stock.";gn(o,()=>i.click())}else mv(i,1)||(i.click(),i.hasAttribute("data-stock")&&Gi(Gn(n,"#commission,#sellA")[0]));return}let r=Math.sign(e);if(Math.abs(e)===1&&mv(i,r))return;let s=n instanceof ShadowRoot?Rc(Gn(n),i,r):sT(n,i,e);s&&(Gi(s),Ih(n,s))}function dm(n,e){let t=n.querySelector(".scrollDesk,#catalog,#journalPage,.startPage,.account")??n;t.scrollHeight>t.clientHeight&&/auto|scroll/.test(getComputedStyle(t).overflowY)?t.scrollTop+=e:window.scrollBy(0,e)}var qt=n=>document.getElementById(n);function Ph(){let n=Array.from(document.querySelectorAll("dialog[open]")).at(-1);if(n?.classList.contains("county")){let t=n.querySelector("div").shadowRoot;return t.querySelector("dialog[open]")??t}if(n)return n;let e=document.getElementById("titleScreen");return e||(qt("shop").hidden?qt("atelier").hidden?document.querySelector("main"):qt("atelier"):qt("shop").classList.contains("reading")?qt("desk"):qt("world"))}function um(n,e,t=!1){if(n instanceof ShadowRoot){Gi(Gn(n,e>0?"#atRest,#pauseJourney":"#openGifts")[0]);return}let i=n.querySelector("#startMenu"),r="",s="";if(n.id==="desk"||n.id==="atelier"||i){if(t&&i)return;r=t?n.id==="desk"?".leafTitle":"[data-slot],[data-good],[data-stock]":".categoryBar button";let l=Gn(n,r);if(l.length<2)return;let c=l.findIndex(u=>u.matches(".lit,[aria-pressed=true]")),d=t?l[c+e]:Rc(l,l[c],e);if(!d)return;if(d.click(),i)Gi(d);else if(t&&n.id==="atelier"){let u=Gn(n,"[data-pattern].lit,[data-stock].lit,#makeTools")[0];Gi(u??Gn(n,"[data-pattern],[data-good].lit")[0])}else Ro(n);return}if(t)return;if(n.id==="journal")r="#townIndex,#logIndex",s="[aria-pressed=true]";else if(n.matches(".couriers"))r="[data-region]",s="[aria-pressed=true]";else return;let o=Gn(n,r),a=Rc(o,o.find(l=>l.matches(s)),e);a?.click(),n.id==="journal"&&Gi(a)}function yv(n,e,t){Math.abs(e)===2&&n instanceof HTMLDialogElement&&n.querySelector("#startSettings[hidden]")?dm(n,e*38):bv(n,e,t)}function oT(){let n={arrowleft:-1,arrowright:1,arrowup:-2,arrowdown:2,a:-1,d:1,w:-2,s:2},e=()=>document.body.classList.remove("usingKeys");window.addEventListener("pointerdown",e,!0),window.addEventListener("pointermove",e,!0),window.addEventListener("wheel",e,!0),document.addEventListener("keydown",i=>{if(i.defaultPrevented||i.ctrlKey||i.altKey||i.metaKey||i.isComposing)return;let r=Ph();if(r instanceof HTMLElement&&r.inert)return;let s=i.composedPath()[0];if(r instanceof ShadowRoot||r.id==="working"||yi.has(r))return;let o=i.key.toLowerCase(),a=r.querySelector("#startMenu");if(o==="p"&&(a||!(r instanceof HTMLDialogElement))&&!(s instanceof HTMLElement&&s.matches("textarea,input,[contenteditable]"))){if(i.preventDefault(),i.repeat)return;document.body.classList.add("usingKeys"),r instanceof HTMLDialogElement?r.close():qt("help").click();return}if(r.id==="world"){["e","j"].includes(i.key.toLowerCase())&&document.body.classList.add("usingKeys");return}if(i.key==="Escape"&&r.matches("main")){i.preventDefault(),qt("bench").click();return}if(s instanceof HTMLElement&&(s.isContentEditable||s.matches("input,textarea,select,#scene"))&&!(a&&(o==="q"||o==="e")))return;let l=n[o],c=o==="q"||o==="e",d=o==="z"||o==="c";if(o==="tab"||o==="enter"||o===" "){document.body.classList.add("usingKeys");let u=za(r);u?Ih(r,u):o!=="tab"&&s===document.body&&(i.preventDefault(),Ro(r));return}!l&&!c&&!d||(document.body.classList.add("usingKeys"),i.preventDefault(),l?yv(r,l,!1):i.repeat||um(r,o==="q"||o==="z"?-1:1,d))},{capture:!0});let t=new MutationObserver(()=>{if(!document.body.classList.contains("usingKeys")||document.activeElement!==document.body&&!qt("world").contains(document.activeElement))return;let i=Ph();i instanceof HTMLElement&&i.matches("#desk,#atelier,main")&&Ro(i)});window.addEventListener("resize",()=>{if(!document.body.matches(".usingKeys,.usingPad"))return;let i=Ph();i instanceof HTMLElement&&i.matches("#desk,#atelier")&&Gi(za(i))});for(let i of[qt("desk"),qt("atelier"),qt("panel")])t.observe(i,{childList:!0,subtree:!0})}function _v(n,e,t){let i=qt("bench").parentElement,r=Array.from(i.querySelectorAll("button")),s;function o(d){if(s!==d){s?.blur(),s=d,i.classList.toggle("choosing",!!d);for(let u of r)u.classList.toggle("active",u===(d??r[0]));d?.focus({preventScroll:!0})}}let a,l=!1,c=!1;oT(),hv(d=>{let u=n(),h=d?Ph():void 0,p=h!==a;if(p&&a&&(c=!1,yi.get(a)?.(null),a===qt("world")&&(o(),u.pad(null)),l=!!(d?.lt||d?.rt)&&d.press!=="rt"&&d.press!=="lt"),a=h,!d||!h){document.body.classList.remove("usingPad");return}p&&(document.body.classList.remove("usingKeys"),document.body.classList.add("usingPad"),h instanceof HTMLDialogElement&&(h.querySelector("#step")?Gi(qt("step")):h.querySelector("#startMenu")&&za(h)?.id==="close"&&Gi(Gn(h,"#fullscreen,#graphics")[0]))),l&&(!d.lt&&!d.rt?l=!1:d={...d,lt:0,rt:0,lift:!1,press:d.press==="rt"||d.press==="lt"?null:d.press});let{press:m,ly:x,dt:g}=d,f=h instanceof HTMLElement?h.id:"";if(f==="working"||h instanceof HTMLElement&&h.inert)return;f==="heat"&&e(d,"heat");let y=yi.get(h);if(y&&(y(d),!(h instanceof ShadowRoot)))return;if(h instanceof HTMLDialogElement){if(m==="b"&&f==="commissionBoard"&&Gn(h,"#allOrders").length)return qt("allOrders").click();if(m==="b"&&h.matches("#specSheet[data-preset-chosen]"))return qt("applySpecs").click();if(m==="b"||m==="menu"&&h.querySelector("#startMenu"))return h.close();if(m==="x"&&h.querySelector("#eraseKey"))return qt("eraseKey").click();if(m==="y"&&h.querySelector("#doneKey"))return qt("doneKey").click()}else if(h instanceof ShadowRoot){if(m==="b")return h.getElementById("leaveMap").click();if(m==="x")return h.getElementById("openGifts").click();if(m==="y")return h.getElementById("journalOpen").click()}else{if(m==="menu")return qt("help").click();if((f==="world"||f==="desk")&&!h.classList.contains("testing")&&m==="view")return u.map();if(f==="world"){if(h.classList.contains("testing"))return o(),u.pad(d,t());if(m==="lb"||m==="rb")o(Rc(r,s??r[0],m==="lb"?-1:1));else if(s&&(m==="a"||m==="b")){let w=s;o(),m==="a"&&w.click();return}else s&&(m||d.lx||x||d.rx||d.ry)&&o();return m==="down"?qt("library").click():u.pad(d,t())}if(m==="b"&&f!=="titleScreen")return qt(f==="desk"?"shut":f==="atelier"?"leave":"bench").click();if(f==="desk"){if(m==="y")return h.querySelector(".deskNav button").click();if(m==="x")return u.inventory()}}let v=f==="atelier"&&h.querySelector("[data-stock].lit");if(v||h instanceof HTMLElement&&h.matches("main")){if(e(d,v?"stock":"viewer"),d.xHeld){c=!!(d.lx||x);return}}else d.ry&&h instanceof HTMLElement&&dm(h,d.ry*g*620);if(m==="lb"||m==="rb")return um(h,m==="lb"?-1:1);if(!(h instanceof ShadowRoot)&&(m==="lt"||m==="rt"))return um(h,m==="lt"?-1:1,!0);!d.lx&&!x&&(c=!1);let b=c?0:d.direction;b||m==="a"?yv(h,b,m==="a"):Ro(h)})}var Xr="river-gate";function Co(n,e){let t=n.items.findIndex(i=>i.id&&i.id===e);return t<0?null:bo(n,t)}function wv(n,e,t){let i=Co(n,e);return i&&t.push(i),i}function _s(n,e){return e===Xr?n.shop.shift.rep:n.regions?.[e]??0}function ko(n,e,t){let i=Math.max(0,_s(n,e)+t);return e===Xr?n.shop.shift.rep=i:(n.regions??={})[e]=i,i}var Ha=n=>(n.day-1)*1440+n.shift.minute;function Mv(n,e,t,i,r,s){if(!Number.isSafeInteger(r)||r<0||r>n.silver||!Number.isFinite(s)||s<=Ha(n.shop)||!t||!i)return null;let o=Co(n.shop,e);if(!o)return null;n.silver-=r;let a={id:"gift-"+e,patronId:t,regionId:i,item:o,fee:r,arrival:s,status:"sent"};return n.shipments??=[],n.shipments.push(a),a}function Lh(n){for(let e of n.shipments??[])e.status==="sent"&&e.arrival<=Ha(n.shop)&&(e.status="arrived")}function Sv(n,e,t,i){let r=n.shipments?.find(s=>s.id===e);return r?.status!=="arrived"?!1:(r.reply=t,r.status="answered",ko(n,r.regionId,i),!0)}function rr(n){return[n.pending,...n.held??[]].filter(e=>e?.length)}function Tv(n,e,t){let i=rr(n),r=i.find(o=>t!=null?o[0].id===t:o[0].commission?.orderId===e);n.pending=r??[];let s=i.filter(o=>o!==r);s.length?n.held=s:delete n.held}function Ga(n,e){if(e){for(let t of[...n.items,...rr(n).flat()])t.commission?.orderId===e&&delete t.commission;n.forgeOrder===e&&(n.forgeOrder=null)}}var Av=`<svg class="labour dawn" viewBox="0 0 280 100" aria-hidden="true">
<defs><linearGradient id="sunrise" x2="0" y2="1"><stop stop-color="#6483a1"/><stop offset=".67" stop-color="#ffc278"/><stop offset="1" stop-color="#ff9347"/></linearGradient><radialGradient id="halo"><stop stop-color="#fffaca"/><stop offset="1" stop-color="#ffcd5e" stop-opacity="0"/></radialGradient></defs>
<rect width="280" height="100" fill="#101d38"/><g fill="#ffefc6">${Array.from({length:33},(n,e)=>`<circle cx="${e*71%279}" cy="${e*e*7%65}" r="${e%3*.4+.4}"/>`).join("")}</g>
<rect class="daylight" width="280" height="100" fill="url(#sunrise)"/>
<path class="moon" fill="#fff5cb" d="M74 12a17 17 0 1 0 14 26A19 19 0 0 1 74 12"/>
<g class="sun"><circle cx="189" cy="33" r="55" fill="url(#halo)"/><circle cx="189" cy="33" r="16" fill="#fffbd8"/></g>
<path fill="#494044" d="M0 56L32 44L66 60L122 40L160 67L202 56L220 65L258 42L280 53V100H0Z"/>
<path fill="#1e1c20" d="M0 64L41 73V59H35L60 42L82 59H77V77L110 82L157 76L181 81L224 67V52L219 55L231 28L243 55L237 52V68L280 50V100H0Z"/>
<path fill="#edb565" d="M53 62h5v7h-5zM63 62h5v7h-5z"/></svg>`;function Ev(n){for(let e of n.orders)e.patronId??=["osric","edwin","matthias","agnes"][e.id],e.regionId??=Xr,e.orderId??="village-"+(n.orderSerial=(n.orderSerial??0)+1)}var Cc=4,aT=15,ai=[{name:"Nails",count:10,ore:1,energy:8,mastery:10,seconds:3,price:3,xp:18},{name:"Horseshoes",count:4,ore:2,energy:11,mastery:25,seconds:4,price:7,xp:22},{name:"Charcoal",count:3,ore:2,energy:10,seconds:2.5,price:0,xp:10},{name:"Gather hardwood",count:2,ore:0,energy:18,seconds:6,price:0,xp:6}],kc=[35,51,96,210],Qt=[["Osric","Village carpenter","The millwright finally laid the sill. Can you keep my lads in nails until the roof goes on?",100,3,2],["Edwin","Stablemaster","Six horses still stand barefoot. The south road is all flint.",24,2,3],["Matthias","Travelling merchant","Three marked daggers for the river fair. My buyers know good work.",3,2,4],["Agnes","Household steward","His lordship wants a ceremonial sword with a Swept guard for the oath taking.",1,4,8]];function ln(n){n.assistant=!1,pn(n);let e=n.shift??={minute:420,rep:0,relations:[0,0,0,0],goods:[0,0],queue:[],orders:[],message:"",tools:!1,debt:0};if(e.queueUnit!=="minutes"){for(let t of e.queue)t.left*=aT;e.queueUnit="minutes"}return!e.visitsStarted&&Qe(n)>=30&&(e.visitsStarted=!0,Vi(n).length||e.orders.push({id:0})),Ev(e),e}var hm=[0,2,5,10];function Dh(n,e){return Qe(n)>=30&&n.shift.rep>=hm[e]&&(e!==3||n.shift.relations[2]>0)}var Vi=n=>n.shift.orders.filter(e=>e.due||Dh(n,e.id));function Nh(n,e){let t=ln(n),i=e.id;return!Dh(n,i)||!t.orders.includes(e)||e.due?!1:(e.due=n.day+Qt[i][4],e.pay=kc[i]+Math.max(0,t.relations[i])*2,!0)}function Ic(n){if(Qe(n)<30)return"First visitors at Smithing 30";let e=hm.findIndex((t,i)=>i>0&&!Dh(n,i));return e<0?"All visitor ranks unlocked":Qt[e][1]+" \xB7 "+hm[e]+" renown"+(e===3&&n.shift.relations[2]<=0?" and merchant trust":"")}var fm=[{name:"Black coffee",gain:8,price:1},{name:"Bread & cheese",gain:15,price:2}];function Rv(n,e){let t=n.shop,i=ln(t),r=fm[e];if(!r||t.stamina>=120||n.silver<r.price||i.meals?.[e]===t.day)return"";let s=Math.min(r.gain,120-t.stamina);return n.silver-=r.price,t.stamina+=s,(i.meals??=[])[e]=t.day,r.name+" \xB7 +"+s+" stamina"}function Bh(n){let e=Qe(n),i=[[5,"Choose your mark"],[10,"First dagger"],[12,"First sword"],[30,"Visiting customers and axes"],[40,"Fine steel"],[50,"First mace"],[70,"First polearm"],[72,"Tier V swords"],[75,"More discoveries"],[122,"Masterwork Tier V swords"],[125,"Lower refining costs"]].find(([r])=>e<r);return e>=25+n.end*25?"Raise Endurance in Perks to keep learning":i?i[1]+" at Smithing "+i[0]:"Next goal \xB7 Earn "+(n.shift.rep+1)+" renown"}function $r(n){let e=Math.floor(ln(n).minute),t=Math.floor(e/60);return[t,e%60].map(i=>String(i).padStart(2,"0")).join(":")+" \xB7 "+(t<6?"Night":t<12?"Morning":t<17?"Afternoon":t<21?"Evening":"Night")}function Cv(n){let e=n.shop,t=ln(e),i=t.minute<420?420-t.minute:1860-t.minute;kv(n,i),t.minute=420,e.energy=100,e.stamina=120}function Pc(n,e,t=!1){return Math.round(e*10*(n.shift?.tools?.9:1)*(1-Math.min(.2,(t?n.helperXP/10:Qe(n))*.002)))/10}function kv(n,e){if(!Number.isFinite(e)||e<=0)return;let t=e,i=n.shop,r=ln(i);for(r.minute+=e;r.minute>=1440;){if(r.minute-=1440,i.day++,i.energy=100,i.helper){r.debt+=Cc;let a=Math.min(r.debt,n.silver);n.silver-=a,r.debt-=a,r.message="Mira received "+a+" silver. Balance due "+r.debt}let s=new Set;r.orders=r.orders.filter(a=>a.due&&a.due<=i.day?(Ga(i,a.orderId),s.add(a.id),r.rep=Math.max(0,r.rep-1),r.relations[a.id]--,r.message=Qt[a.id][0]+" left disappointed. \u22121 renown",!1):!0);let o=[3,2,1,0].find(a=>!s.has(a)&&!r.orders.some(l=>l.id===a)&&Dh(i,a));Qe(i)>=30&&o!=null&&Vi(i).length<3&&r.orders.push({id:o})}for(Ev(r),Lh(n);t>0&&r.queue.length;){let s=r.queue[0],o=Math.min(s.left,t);if(t-=o,s.left-=o,s.left>0)break;if(s.outputs){for(let[c,d]of s.outputs)i.stock[c]+=d;pn(i),i.helperXP+=s.xp,r.message="Mira finished "+s.name,r.queue.shift();continue}let a=ai[s.id];s.id===3?i.stock[0]+=s.output:s.id===2?i.stock[1]+=s.output:r.goods[s.id]+=s.output;let l=mo(Math.floor(i.helperXP/10),[0,5,0,0][s.id]).q;go(i,[9,10,1,0][s.id],s.output,l),i.helperXP+=a.xp,r.queue.shift(),r.message="Mira finished "+jn[l]+" \xB7 "+s.output+" "+a.name+" \xB7 +"+a.xp+" XP"}}function pm(n,e,t){let i=ln(n),r=ai[e],s=e===2?0:2;if(!r||!n.helper||i.debt||!Number.isInteger(t)||t<1||t>10||n.energy<t*r.energy||n.stock[s]<t*r.ore)return!1;n.energy-=t*r.energy,n.stock[s]-=t*r.ore;for(let o=0;o<t;o++)i.queue.push({id:e,left:[45,60,30,30][e],day:n.day,output:e===2&&n.helperXP>=100?4:r.count});return pn(n),!0}function Va(n,e){let t=n.shift.orders.find(i=>i.id===e&&i.due);return n.items.filter(i=>i.id&&(!i.commission||i.commission.orderId===t?.orderId)&&i.quality&&i.quality!=="Rough"&&(e===2?i.type===3:i.type===0&&i.parts?.[1]===2)).sort((i,r)=>+!!r.commission-+!!i.commission||i.value-r.value)}function Uh(n,e){let t=n.shop,i=ln(t),r=e.id,[s,,,o,,a]=Qt[r];if(!i.orders.includes(e)||!(e.due>t.day))return"";let l=[];if(r<2){if(i.goods[r]<o)return"";i.goods[r]-=o}else{let c=Va(t,r).slice(0,o);if(c.length<o)return"";for(let d of c)wv(t,d.id,l)}return Ga(t,e.orderId),n.silver+=e.pay,i.deliveries??=[],i.deliveries.push({...e,items:l,day:t.day}),ko(n,e.regionId,a),i.relations[r]++,i.orders.splice(i.orders.indexOf(e),1),s+" paid "+e.pay+" silver \xB7 +"+a+" renown"}var oi=null;function Fh(n,e,t,i,r,s=!1){if(oi)return;let o=e==="Until morning";oi=n;let a=document.createElement("dialog");a.id="working",a.oncancel=u=>u.preventDefault(),a.innerHTML='<small>RIVER GATE \xB7 AT WORK</small><h2></h2><progress max="1"></progress><p></p>',o&&(a.querySelector("small").textContent="RIVER GATE \xB7 REST"),a.querySelector("h2").textContent=e,a.querySelector("h2").insertAdjacentHTML("afterend",(o?Av:lx(e))+'<div id="temper"></div>'),document.body.append(a),a.showModal();let l=performance.now();a.querySelector("p").textContent=t.toFixed(1)+" seconds remaining",a.querySelector("progress").value=0;let c=-1,d=setInterval(()=>{let u=(performance.now()-l)/1e3;if(!o&&Math.floor(u*1.6)!==c&&(c=Math.floor(u*1.6),i(/Refining|Salvage/i.test(e)?85+Math.random()*45:c%2?460:290)),a.querySelector("progress").value=u/t,a.querySelector("p").textContent=Math.max(0,t-u).toFixed(1)+" seconds remaining",u<t)return;if(clearInterval(d),a.close(),a.remove(),s){r(()=>{oi=null});return}oi=null;let h=[...n.stock],p=n.xp,m=n.serial;if(r(),o){i(530);return}let x=n.stock.map((f,y)=>f===h[y]?"":(f>h[y]?"+":"")+(f-h[y])+" "+Yt[y]).filter(Boolean),g=document.createElement("div");g.className="receipt",g.textContent=[n.serial!==m?n.items[0].name:e,...x,"+"+(n.xp-p)+" XP"].join(" \xB7 "),document.body.append(g),setTimeout(()=>g.remove(),3200),i(730)},80)}function Iv(n,e){return n<420?420-n+e:n>=1320?1860-n+e:e+(n+e>1320?540:0)}function sr(n,e){let t=ln(n.shop).minute;kv(n,Iv(t,e))}function or(n,e,t=!1){let i=n.shift.minute+(t?e:Iv(n.shift.minute,Math.ceil(e))),r=[Math.floor(i/60)%24,Math.floor(i%60)].map(s=>String(s).padStart(2,"0")).join(":");return e+" min \u2192 "+(i>=1440?"D"+(n.day+Math.floor(i/1440))+" ":"")+r}function Pv(n){let e=vc(n).slice(1).map(([[t,i],[r,s],o],a)=>({name:"Refine "+Yt[r],inputs:[[t,i],[1,1]],outputs:a===6?[[r,s],[3,1]]:[[r,s]],energy:10,minutes:30,min:o,xp:12+a*2,item:null}));for(let t of n.items)t.id||e.push({name:"Smelt "+t.name,inputs:[[1,1]],outputs:[[Math.max(4,t.tier+2),2]],energy:16,minutes:45,min:0,xp:14+t.tier*4,item:t});return e}function Lv(n,e){let t=ln(n);if(!n.helper||t.debt||!e||n.helperXP<e.min*10||n.energy<e.energy||e.inputs.some(([i,r])=>n.stock[i]<r)||e.item&&!n.items.includes(e.item))return!1;e.item&&n.items.splice(n.items.indexOf(e.item),1);for(let[i,r]of e.inputs)n.stock[i]-=r;return n.energy-=e.energy,pn(n),t.queue.push({...e,day:n.day,left:e.minutes}),!0}function Dv(n,e){let t=ln(n);if(!Number.isInteger(e)||e<1||e>=t.queue.length)return!1;let[i]=t.queue.splice(e,1),r=ai[i.id];for(let[s,o]of i.inputs??[[i.id===2?0:2,r.ore]])n.stock[s]+=o;return i.item&&n.items.push(i.item),i.day===n.day&&(n.energy=Math.min(100,n.energy+(i.energy??r.energy))),pn(n),!0}var ws=["hammer","quench","grind"];function gm(n){let e=(n-1)*15;return{hammer:95+e,quench:85+e,grind:90+e}}var Oh=[[0,.55],[10,.65],[25,.78],[40,.9],[50,1]];function mm(n){if(n<=0)return Oh[0][1];for(let e=1;e<Oh.length;e++){let[t,i]=Oh[e];if(n===t)return i;if(n<t){let[r,s]=Oh[e-1];return s+(i-s)*(n-r)/(t-r)}}return 1}function lT(n,e){return n===3?{version:1,fraction:mm(e)}:{version:2,fraction:e<88?mm(0)*(.5+e/176):mm(e-88)}}function Wa(n){return n?.version===2?Math.min(1,n.fraction/.55):1}function Nv(n,e,t,i,r,s,o,a){if(!fx(n,e,t,i,r))return!1;let{d:l,tier:c,mat:d}=Dr(e,t),u=gm(c),h=Qe(n),p={difficulty:l,ceiling:mc(h,l),timing:lT(e,h-l)},m=o&&{patronId:o.patronId,orderId:o.orderId,regionId:o.regionId};return n.pending=Array.from({length:r},()=>({id:++n.serial,type:e,parts:[...t],material:d,...wc(e)&&{plan:Wr(e,t,a??Vr(e,o?.request?.intent??(e===4?2:0)))},stamp:{...i},commission:m,stage:"hammer",results:{},challenges:{hammer:{...p,minutes:u.hammer,stamina:16},quench:{...p,minutes:u.quench,stamina:12},grind:{...p,minutes:u.grind,stamina:12}}})),n.stock[1]-=r,n.stock[d]-=2*r,pn(n),s(),!0}function zh(n){return n.pending.reduce((e,t)=>e+ws.slice(ws.indexOf(t.stage)).reduce((i,r)=>i+t.challenges[r].stamina,0),0)}function Hh(n,e,t){return!n.pending.length||n.pending[0].id!==e?!1:(n.pending=[],t(),!0)}function cT(n){let e=ws.map(r=>n.results[r]),t=Math.min(e.every(r=>r.score>=90)?3:2,n.challenges.hammer.ceiling,...e.map(r=>r.gradeCap??3)),i=Math.min(...e.map(r=>r.valueFactor??1));return{...px(n.type,n.parts,n.stamp,t,i),id:n.id,material:n.material,...n.plan&&{plan:n.plan,finished:wh(n.type,n.parts,n.material,n.plan,n.results)},commission:n.commission,results:n.results}}function Lc(n,e,t,i,r,s){let o=n.shop,a=o.pending;if(!a.length||a[0].id!==e||a.some(u=>u.stage!==t||u.results[t]))return!1;let l=a.reduce((u,h)=>u+h.challenges[t].stamina,0);if(o.stamina<l)return!1;let c=a.map(u=>i(u,u.challenges[t],r));for(let u of c){let h=u.gradeCap??3,p=u.valueFactor??1;if(!Array.isArray(u.reasons)||!u.reasons.every(m=>typeof m=="string")||!Number.isFinite(u.score)||u.score<0||u.score>100||!Number.isInteger(h)||h<0||h>3||!Number.isFinite(p)||p<0||p>1||!["continue","scrap"].includes(u.disposition))throw Error("Invalid stage result")}let d=ws[ws.indexOf(t)+1];return o.pending=[],a.forEach((u,h)=>{let p=u.results[t]=c[h],{tier:m,d:x}=Dr(u.type,u.parts);ms(o,u.challenges[t].stamina,d?0:28+m*7,!0,x+50),p.disposition!=="scrap"&&(d?(u.stage=d,o.pending.push(u)):o.items.unshift(cT(u)))}),sr(n,a.reduce((u,h)=>u+h.challenges[t].minutes,0)),s(),!0}var Vn=["Base","Center","Tip"],Ms=5,Vh=12;function bm(n){return n.timing?3200:3600-200*Math.max(0,n.ceiling-1)}var Bv=5;function ym({timing:n}){return Bv*(n?.fraction??1)}var Dc=(n,e)=>Math.min(100,n*100/e),_m=n=>n===1?-1:1,Gh=(n,e,t)=>n+_m(e)*t*.24,xm=5,qa=(n,e=xm)=>Math.abs(n-50)<=e+1e-9;function wm(n,e,t){let i=bm(t),r=ym(t),s=Dc(n.lift,i),o=n.angle,a=0,l=0,c=100,d=0;if(!Number.isFinite(n.lift)||n.lift<0||!Number.isInteger(o/Ms)||o<0||o>100)throw Error("Invalid contact");function u(v){if(!Number.isFinite(v)||v<a||v>n.lift)throw Error("Invalid contact time");let b=Gh(o,e,Dc(a,i))-50,w=Gh(o,e,Dc(v,i))-50;(v>a||n.lift===0)&&(c=Math.min(c,b,w),d=Math.max(d,b,w),l+=(v-a)*(b*b+b*w+w*w)/3),a=v}for(let v of n.turns){if(v.at>=i)throw Error("Turn after sweep");if(u(v.at),o+=v.delta,Math.abs(v.delta)!==Ms||o<0||o>100)throw Error("Invalid turn")}a<i&&n.lift>i&&u(i),u(n.lift);let h=[];c<-xm-1e-9&&h.push("angle-low"),d>xm+1e-9&&h.push("angle-high"),qa(s,r)||h.push(s<50?"early":"late");let p=Math.sqrt(l/(n.lift||1)),m=Math.max(0,1-Math.max(0,p-4)/30),x=Math.abs(s-50)/Wa(t.timing),g=Math.max(0,1-Math.max(0,x-Bv)/40),f=(55*m+45*g)*Math.min(1,s/20),y=Vn[e].toLowerCase();return{score:h.length?Math.min(99,Math.round(f)):100,reasons:(h.length?h:["steady"]).map(v=>y+"-"+v)}}function vm(n,e){let t=n.map((c,d)=>wm(c,d,e)),i=t.map(c=>c.score),r=Math.max(...i)-Math.min(...i),s=t.flatMap(c=>c.reasons);r>=20&&s.push("uneven");let o=i.reduce((c,d)=>c+d)/Vn.length,a=o===100?100:Math.round(.89*(o-r*.15)),l=t.map(({score:c,reasons:d})=>c===100?0:(d.some(h=>h.endsWith("-early"))||!d.some(h=>h.endsWith("-late"))&&d.some(h=>h.endsWith("-low"))?1:-1)*(100-c)/100);return{score:a,reasons:s,stockLeft:l,weakest:i.indexOf(Math.min(...i))}}var Mm=(n,e,t)=>{if(t.passes.length!==Vn.length)throw Error("Expected three passes");let i=vm(t.passes,e),{score:r,reasons:s,stockLeft:o}=i;if(t.rework){if(i.score>=90)throw Error("Edge already excellent");let a=[...t.passes];a[i.weakest]=t.rework;let l=vm(a,e);o=l.stockLeft,r=Math.min(l.score,i.score+Vh);let c=Vn[i.weakest].toLowerCase();s=[...l.reasons,"reworked-"+c,...i.reasons.filter(d=>d.startsWith(c+"-")).map(d=>"first-"+d)],r<l.score&&s.push("limited")}return{score:r,reasons:s,stockLeft:o,disposition:"continue",gradeCap:r>=90?3:r>=75?2:r>=50?1:0,valueFactor:.5+r/200}};function Sm(n,e){let t=n.pending,i=vm(e,t[0].challenges.grind),r=t.reduce((a,l)=>a+l.challenges.grind.stamina,0),s=t.reduce((a,l)=>a+l.challenges.grind.minutes,0),o=Math.ceil(r/2);return{section:i.weakest,stamina:o,minutes:Math.ceil(s/2),eligible:i.score<90&&n.stamina>=r+o}}function Uv(n,e,t,i){let r=n.shop;if(r.pending[0]?.id!==e||r.pending[0].stage!=="grind")return!1;let s=t.rework&&Sm(r,t.passes);return s&&!s.eligible?!1:Lc(n,e,"grind",Mm,t,()=>{s&&(ms(r,s.stamina,0,!0),sr(n,s.minutes)),i()})}var Nc=n=>n*.4;function Fv(n){n.width=1200,n.height=420;let e=n.getContext("2d");e.scale(2,2);let t=matchMedia("(prefers-reduced-motion: reduce)").matches,{sin:i,cos:r,PI:s}=Math,o=282,a=103,l=91,c=43,d=.83,u=-.135,h=.56,p=.2,m=.97,x=a+m*l,g=o-c*d,f=x-c*u,y=17;function v(){return y=Math.imul(y,1664525)+1013904223>>>0,y/4294967296}let b=document.createElement("canvas");b.width=b.height=512;let w=b.getContext("2d"),M=w.createImageData(512,512);for(let q=0;q<M.data.length;q+=4)M.data.fill(v()<.5?255:0,q,q+3),M.data[q+3]=v()*66;w.putImageData(M,0,0);let T=e.createPattern(b,"repeat");function E(q,te,ne,W,...z){let ee=e.createLinearGradient(q,te,ne,W);return z.forEach((ie,ye)=>ee.addColorStop(ye/(z.length-1),ie)),ee}function S(q,...te){e.beginPath();for(let ne=0;ne<te.length;ne+=2)e.lineTo(te[ne],te[ne+1]);e.closePath(),e.fillStyle=q,e.fill()}function _(q,te){e.beginPath(),e.arc(0,0,q,0,2*s),e.fillStyle=te,e.fill()}function A(q,te,ne){let W=e.createRadialGradient(0,0,0,0,0,q);W.addColorStop(0,te),W.addColorStop(.4,ne),W.addColorStop(1,"transparent"),_(q,W)}let R=-Math.atan2(p-u*h/d,m),I=q=>[o+l*h*i(q),x+l*(p*i(q)-m*r(q))],L=Array.from({length:360},()=>[v()*s*2,v(),v()*13+1,v()]);function O(q){let te=d*c,ne=u*c,W=E(o,a-6,o-u*135,a+105,"#fff2c7","#bcaa8d","#a5967d","#706a60","#625849","#3e3a35","#292623");e.beginPath();for(let z=0;z<=40;z++){let[ee,ie]=I(R+s*z/40);e.lineTo(ee+te,ie+ne)}for(let z=40;z>=0;z--){let[ee,ie]=I(R+s*z/40);e.lineTo(ee-te,ie-ne)}e.closePath(),e.fillStyle=W,e.fill(),e.save(),e.clip(),e.save(),e.transform(.5,u/d*.5,0,.5,o,a),e.fillStyle=T,e.fillRect(-250,-100,500,550),e.restore();for(let z of[-.95,-.87,-.74,-.15,.68,.91,.98]){e.beginPath();for(let ee=0;ee<=32;ee++){let[ie,ye]=I(R+s*ee/32);e.lineTo(ie+z*te,ye+z*ne)}e.strokeStyle=z===-.95||z===.98?"#ffefd282":"#2a1d122c",e.lineWidth=1,e.stroke()}for(let[z,ee,ie,ye]of L){let Pe=(z+q)%(2*s)+R;if(Pe>s)continue;let[we,Se]=I(Pe),[Ce,X]=I(Pe+ie/l);e.strokeStyle=ye<.5?"#241f1a40":"#ffebc53b",e.lineWidth=.3+ye*.6,e.beginPath(),e.moveTo(we+(2*ee-1)*te,Se+(2*ee-1)*ne),e.lineTo(Ce+(2*ee-1)*te,X+(2*ee-1)*ne),e.stroke()}e.restore(),e.save(),e.transform(h,p,0,m,g,f),_(l,E(0,-l,0,l,"#f7dfad","#46392d","#77634f")),_(l-2,E(0,-l,0,30,"#9f8f77","#716858","#514c42","#332d27")),e.save(),e.rotate(q),e.scale(.55,.55),_((l-2)/.55,T),e.restore();for(let z of[87,84,78,67,66,50,43,42])e.beginPath(),e.arc(0,0,z,0,2*s),e.strokeStyle=z%2?"#21190e55":"#eedaba35",e.lineWidth=1,e.stroke();_(38,"#251d17"),_(36,E(0,-36,0,36,"#fed090","#69513b","#32271d")),_(33,E(-20,-30,4,35,"#62605a","#131515","#615748")),e.rotate(q);for(let z=0;z<6;z++)e.rotate(s/3),e.translate(0,-26),_(4,"#141516"),_(3,"#aa8a61"),e.translate(0,26);e.restore(),e.save(),e.translate(g,f),e.transform(d,u,0,1,0,0),e.fillStyle=E(0,-19,0,19,"#171717","#a39170","#53483c","#1f1916","#0a0908"),e.fillRect(-150,-19,150,38),e.fillStyle=E(-123,0,-55,0,"#281910","#87502a","#3f2114"),e.fillRect(-123,-25,68,80),e.fillStyle=E(0,-42,0,0,"#f6bd72","#725641","#231917","#614737"),e.fillRect(-126,-42,74,41),e.fillStyle="#d5a574",e.fillRect(-126,-42,74,2);for(let z of[-111,-66])e.save(),e.translate(z,-25),_(7,"#201812"),_(5,E(0,-5,0,4,"#cfb98f","#594b3d","#2f271e")),e.restore();e.restore()}let B=Array.from({length:95},()=>[v()*405,v()*48,v()*52]);function D(q,te,ne){let W=Nc(te)*s/180,z=-[77,226,350][q];e.save(),e.transform(d,u,-h*r(W),-p*r(W)-m*i(W),o,a-(ne?0:20)),e.translate(z,0),S(E(0,10,0,36,"#282728","#968974","#46433e","#b9a990"),-140,14,0,9,0,39,-140,34),S(E(0,0,0,49,"#fff4d0","#666864","#abb8ba","#73808b","#434f58","#b0b9b9","#fef1cb"),0,0,390,0,430,6,475,22,400,43,0,49),e.clip(),S("#1b2d3a91",8,19,380,19,425,24,389,29,8,32),S("#e6f6ff90",8,31,389,28,425,24,389,30,8,33),S(E(0,0,0,10,"#fff6dc","#dbe5e8","#9eadaf","#6f797b"),0,0,390,0,430,6,475,22,388,8,0,10),e.fillStyle="#f8ffff",e.fillRect(0,0,397,1.8),e.fillStyle="#fffbe438";for(let[ee,ie,ye]of B)e.fillRect(ee,ie,ye,.42);e.fillStyle=E(-z-95,0,-z+78,60,"#0000004d","#ffce8028","#fffef065","#1424350a","#0208125e"),e.fillRect(0,0,480,50),e.restore()}let P=Array.from({length:74},()=>[v(),v()*72-36,v()*190+48,v()*105-21]);function G(q){e.save(),e.translate(130,65),e.scale(.76,.76),e.fillStyle="#e2ccb482",e.fillRect(-125,0,143,1),e.beginPath(),e.moveTo(0,0),e.arc(0,0,126,s+18*s/180,s+22*s/180),e.fillStyle="#f9bb4cb0",e.fill(),e.beginPath(),e.arc(0,0,103,s,s+Nc(q)*s/180),e.strokeStyle="#e6bc79",e.lineWidth=2,e.stroke(),e.rotate(Nc(q)*s/180),S(E(0,0,0,-13,"#fffbe5","#7c8f97","#304353","#c3d1d4"),0,0,-87,0,-87,-13,-19,-5),S("#fff9df",0,0,-19,-5,-19,-3),_(3.5,"#fff0bd"),e.restore()}function V(q){e.save(),e.translate(o,a),e.globalCompositeOperation="lighter",A(68,"#ffa028cc","#ec581451");for(let[te,ne,W,z]of P){let ee=(te+q/(180+W))%1,ie=Ce=>[ne*d+W*Ce,ne*u+z*Ce+38*Ce*Ce],[ye,Pe]=ie(ee),[we,Se]=ie(Math.max(0,ee-.09));e.globalAlpha=1-ee*ee,e.lineWidth=te*1.6+.4,e.strokeStyle=ee<.23?"#fff7ad":ee<.55?"#ffb736":"#ff6112",e.beginPath(),e.moveTo(we,Se),e.lineTo(ye,Pe),e.stroke()}e.globalAlpha=1,e.transform(d,u,0,.16,0,0),A(55,"#ffffec","#ffbd38"),e.restore()}return(q,te,ne,W)=>{e.clearRect(0,0,600,210);let z=t?0:W;O(z*.012),D(q,te,ne),ne&&V(z),G(te)}}function Wh(n,e){let t=i=>n.includes(e.toLowerCase()+"-"+i);return[t("angle-low")&&t("angle-high")?"angle unsteady":t("angle-low")?"angle low":t("angle-high")?"angle high":"",t("early")?"ended early":t("late")?"ended late":""].filter(Boolean).join(", ")||"steady"}function zv(n,e=!0){let{score:t,reasons:i}=n,r=t>=90?"Excellent":t>=75?"Good":t>=50?"Fair":"Rough",s=["Edge "+t+"/100",r];e&&s.push(...Vn.map(a=>a+" "+Wh(i,a))),i.includes("uneven")&&s.push("Uneven edge");let o=Vn.find(a=>i.includes("reworked-"+a.toLowerCase()));if(o){let a=i.filter(l=>l.startsWith("first-")).map(l=>l.slice(6));s.push(o+" reworked (was "+Wh(a,o)+")"),i.includes("limited")&&s.push("Gain capped at +"+Vh)}return s.join(" \xB7 ")}function Hv(n){return n&&!n.reasons.includes("automatic")?'<p class="edge-report">'+zv(n)+"</p>":""}function Gv(n){if(!n||n.reasons.includes("automatic"))return"";if(n.score>=90)return" The edge is even from base to tip.";let e=Vn.find(r=>Wh(n.reasons,r)!=="steady");if(!e)return" I can still see where the edge was reworked.";let t=r=>n.reasons.includes(e.toLowerCase()+"-"+r),i=" at the "+e.toLowerCase();return t("early")?" The edge looks rushed"+i+".":t("late")?" You lingered too long"+i+".":" The angle wanders"+i+"."}var dT=(n,e=5)=>qa(n,e)?Math.round(n):n<50?Math.floor(n):Math.ceil(n),Ov=(n,e)=>`
  <div class="readout">${e}<span class="${n}-text"></span></div>
  <div class="gauge"><b class="${n}"></b></div>`;function Vv(n,e,t,i){let r=n.pending[0],s=r.challenges.grind,o=bm(s),a=ym(s),l={passes:[]},c=document.createElement("dialog");c.id="grind",c.setAttribute("aria-labelledby","wheel-title"),c.innerHTML=`
    <small>Grinding wheel \xB7 3 of 3</small>
    <h2 id="wheel-title"></h2>
    <div class="passes">${Vn.map(z=>"<div>"+z+"<span></span></div>").join("")}</div>
    <div class="scene" aria-hidden="true">
      <canvas></canvas>
    </div>
    <div class="play">
      ${Ov("angle","Bevel \xB7 18\u201322\xB0")}${Ov("time","Lift")}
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
    <button class="setAside" data-pad="B">Set aside</button>`;let d=z=>c.querySelector(z);d("h2").textContent=e;let u=[...c.querySelectorAll(".passes div")],h=d(".play"),p=d("[role=status]"),m=d(".angle"),x=d(".time"),g=Fv(c.querySelector("canvas"));x.parentElement.style.setProperty("--inset",50-a+"%");let f=d(".angle-text"),y=d(".time-text"),[v,b,w,M,T]=c.querySelectorAll("button"),E=0,S=0,_=0,A=0,R,I;function L(z){let ee=Dc(z,o),ie=Math.max(0,Math.min(100,Gh(S,E,ee)));m.style.transform="translateX("+ie+"%)",x.style.transform="translateX("+ee+"%)",g(E,ie,R!==void 0,z);let ye=Nc(ie),we=(qa(ie)?Math.round(ye):ie<45?Math.floor(ye):Math.ceil(ye))+"\xB0 \xB7 "+(qa(ie)?"Aligned":ie<45?"Raise \u2192":"\u2190 Lower"),Se=dT(ee,a)+" \xB7 "+(R===void 0?"Ready":qa(ee,a)?"Lift now":ee<50?"Hold":"Late");f.textContent!==we&&(f.textContent=we),y.textContent!==Se&&(y.textContent=Se)}function O(z){E=z,S=[30,70,25][E],h.hidden=!1,M.hidden=T.hidden=!0,u.forEach((ee,ie)=>ee.classList.toggle("current",ie===E)),u[E].querySelector("span").textContent=_m(E)>0?"Drifts \u2192":"\u2190 Drifts",p.textContent=(l.passes.length===Vn.length?"Rework \xB7 ":"")+Vn[E]+" pass \xB7 Adjust even while holding.",b.focus(),L(0)}function B(){L(0),h.hidden=!0,u[E].classList.remove("current");let z=Mm(r,s,l);if(p.textContent=zv(z,!1),r.plan){let{values:ie}=wh(r.type,r.parts,r.material,r.plan,{hammer:r.results.hammer,quench:r.results.quench,grind:z});p.textContent+=" \xB7 "+ie[1].toFixed(2)+" kg \xB7 Balance "+ie[2]+" cm from the "+(r.type===4?"hand":"guard")}if(T.hidden=!1,T.focus(),l.rework||z.score>=90)return;let ee=Sm(n,l.passes);M.hidden=!1,M.disabled=!ee.eligible,M.textContent="Rework "+Vn[ee.section]+" \xB7 +"+ee.minutes+" min \xB7 "+ee.stamina+" stamina",p.textContent+=ee.eligible?". One retry replaces this pass, even if worse. Gain up to "+Vh+" points.":". Too little stamina for rework.",M.onclick=()=>{!M.hidden&&!M.disabled&&!l.rework&&O(ee.section)}}function D(){let z=Math.max(0,performance.now()-_);L(z),A=requestAnimationFrame(D)}function P(z,ee){h.hidden||R!==void 0||document.hidden||(R=z,_=ee,I={angle:S,turns:[],lift:0},c.classList.add("holding"),b.textContent="Grinding",D())}function G(z,ee){if(h.hidden||document.hidden||S+z<0||S+z>100)return;let ie=R===void 0?0:Math.max(0,ee-_);ie>=o||(S+=z,R!==void 0&&I.turns.push({at:ie,delta:z}),L(ie))}function V(){R=void 0,cancelAnimationFrame(A),c.classList.remove("holding"),b.textContent="Contact"}function q(){R!==void 0&&(V(),L(0),p.textContent="Contact interrupted. Hold again to restart this pass.")}function te(z,ee){if(R!==z)return;if(document.hidden)return q();V(),I.lift=Math.max(0,ee-_);let ie=wm(I,E,s);u[E].querySelector("span").textContent=Wh(ie.reasons,Vn[E]),l.passes.length===Vn.length?l.rework=I:l.passes.push(I),l.passes.length<Vn.length?O(l.passes.length):B()}let ne=d(".setAside");ne.onclick=()=>{q(),gn("Set the piece aside? Your next attempt starts at the first grinding pass.",()=>{W(),i()})},yi.set(c,z=>{if(!z){R==="pad"&&q();return}let{press:ee,direction:ie,lift:ye}=z;if(ee==="b")return ne.click();if(h.hidden){ee==="x"&&!M.hidden&&M.click(),ee==="a"&&T.click();return}let Pe=performance.now();if(ye)return te("pad",Pe);Math.abs(ie)===1&&G(ie*Ms,Pe),ee==="rt"&&P("pad",Pe)}),b.onpointerdown=z=>{z.button!==0||R!==void 0||(b.setPointerCapture(z.pointerId),P(z.pointerId,z.timeStamp))},b.oncontextmenu=z=>z.preventDefault(),b.onpointerup=z=>te(z.pointerId,z.timeStamp),b.onlostpointercapture=z=>{R===z.pointerId&&q()};for(let z of[v,w]){let ee=z===v?-Ms:Ms;z.onpointerdown=ie=>{ie.button===0&&G(ee,ie.timeStamp)},z.onclick=ie=>{ie.detail||G(ee,ie.timeStamp)}}c.oncancel=z=>z.preventDefault(),c.onkeydown=z=>{if(z.stopPropagation(),z.repeat&&(z.key===" "||z.key==="Enter"))return z.preventDefault();h.hidden||z.altKey||z.ctrlKey||z.metaKey||["ArrowLeft","ArrowRight"," "].includes(z.key)&&(z.preventDefault(),z.key===" "?P("space",z.timeStamp):G(z.key==="ArrowLeft"?-Ms:Ms,z.timeStamp))},c.onkeyup=z=>{z.key===" "&&R==="space"&&(z.preventDefault(),te("space",z.timeStamp))},window.addEventListener("blur",q),document.addEventListener("visibilitychange",q);function W(){V(),window.removeEventListener("blur",q),document.removeEventListener("visibilitychange",q),c.close(),c.remove()}T.onclick=()=>{!c.open||T.hidden||(W(),t(l))},document.body.append(c),c.showModal(),O(0)}var _i=[{id:Xr,name:"River Gate",kingdom:"Acworth",kind:"Home",patron:"mara",contact:"Lady Mara",type:0,stage:"hammer",taste:"even shaping",fee:1,minutes:60},{id:"woolford",name:"Woolford",kingdom:"Wulfhamstead",kind:"Market",patron:"nell",contact:"Nell the factor",type:3,stage:"grind",taste:"a clean finish",fee:3,minutes:180,refers:"ashwick"},{id:"bellminster",name:"Bellminster",kingdom:"Thornburh",kind:"Guild",patron:"roan",contact:"Guildmaster Roan",type:0,stage:"quench",taste:"a sound quench",fee:5,minutes:300,refers:"highcourt"},{id:"ashwick",name:"Ashwick",kingdom:"Ashwold Keep",kind:"Estate",patron:"enid",contact:"Lady Enid",type:0,stage:"grind",taste:"a clean finish",fee:6,minutes:420,via:"woolford"},{id:"highcourt",name:"Highcourt",kingdom:"Eorlstan",kind:"Royal seat",patron:"steward",contact:"Royal Steward",type:0,stage:"hammer",taste:"even shaping",fee:9,minutes:600,via:"bellminster"}],Yr=n=>_i.find(e=>e.id===n),Kr=n=>n.shipments??[],Bc=(n,e)=>!e.via||n.archive?.some(t=>t.patronId===e.patron)||Kr(n).some(t=>t.introduction===e.id||t.patronId===e.patron);function qh(n){let e=new Set(Kr(n).map(t=>t.item.id));return n.shop.items.filter(t=>Number.isSafeInteger(t.id)&&t.id>0&&!t.commission&&!e.has(t.id))}function Tm(n,e){let t=n.results?.[e.stage]?.score;return n.type!==e.type?{good:!1,reason:"I was looking for a "+Wt[e.type].toLowerCase()+"."}:t!=null&&t<70?{good:!1,reason:"I need "+e.taste+" ("+e.stage+" "+t+"/100)."}:{good:!0,reason:t==null?"Just the design I asked for.":"You gave me "+e.taste+" ("+e.stage+" "+t+"/100)."}}function Am(n,e){return Kr(n).reduce((t,i)=>i.patronId===e.patron?Math.max(t,i.arrival+1440):t,0)}function Wv(n,e,t,i){let r=Yr(t),s=Ha(n.shop);if(!Number.isFinite(n.silver)||!r||!Bc(n,r)||s<Am(n,r)||!qh(n).some(a=>a.id===e))return null;let o=Mv(n,e,r.patron,r.id,r.fee,s+r.minutes);return o&&i(),o}function Uc(n){Lh(n);let e=!1;for(let t of Kr(n)){if(t.status!=="arrived")continue;let i=Yr(t.regionId);if(!i||i.patron!==t.patronId)continue;let{good:r,reason:s}=Tm(t.item,i),o=r&&!Kr(n).some(d=>d.patronId===i.patron&&d.recognition),a=o&&i.refers?Yr(i.refers):void 0,l=o?2:r?1:0,c=(r?"I\u2019ll display it here. ":"Thank you. I\u2019ve passed it to the town stores. ")+s+(a?" I\u2019ve written to "+a.contact+" at "+a.name+".":"");Sv(n,t.id,c,l)&&(t.recognition=l,a&&(t.introduction=a.id,ko(n,a.id,1)),e=!0)}return e}var Xh=14,ar=[{name:"Apprentice",skill:0,marks:[16,17,18]},{name:"Journeyman",skill:3,marks:[3,5,8,10,11]},{name:"Artisan",skill:8,marks:[0,1,6,7,12,14]},{name:"Master",skill:15,marks:[2,4,9,13,15]}],Xv=n=>ar.filter(e=>n>=e.skill).length-1,$v=[{patronId:"osric",client:"Osric",title:"The working knife",finish:0,brief:"A working knife for the mill. I\u2019ll supply the ore for your nail work. Show me an even shape."},{patronId:"mara",client:"Lady Mara",title:"Last Crossing",finish:2,brief:"My brother retires as captain of the river guard after Marl Ford. My gift to him is a straight blade, plain guard, chestnut grip and plain pommel. He needs to strike back the instant he blocks."},{patronId:"iven",client:"Quartermaster Iven",title:"First Light",finish:0,brief:"For my patrol in Blackthorn Wood, fit a straight blade with a short guard, flax grip and stepped pommel. I want to keep a mace at arm\u2019s length."},{patronId:"iven",client:"Quartermaster Iven",title:"Tide Line",finish:1,brief:"This one goes on parade. Pay special attention to the finished edge."},{patronId:"nell",client:"Nell the factor",title:"Market day",finish:2,brief:"I want a knife to set out at my stall. A clean finish will draw the crowd."},{patronId:"roan",client:"Guildmaster Roan",title:"The Winter Hall",finish:0,brief:"A sword for the guild exhibition. Show us consistency across all three stages."},{patronId:"enid",client:"Lady Enid",title:"The Orchard",finish:2,brief:"I want a sword to present at court. The finish must be immaculate."},{patronId:"steward",client:"Royal Steward",title:"Vigil",finish:1,brief:"A ceremonial sword for the hall. I need an even shape from end to end."},{patronId:"edric",client:"King Edric",title:"The King\u2019s Oath",finish:0,brief:"Bring a sword worthy of the oath hall."}];function Yv(n){return Math.max(n.letterSerial??0,n.count+ +!!n.active)}function Kv(n){return n.count===2&&n.archive.some(e=>e.patronId==="mara"&&e.title==="Last Crossing"&&e.referral===!0)}function $h(n,e){return e===2&&Kv(n)?"Recommended by Lady Mara":e===1&&n.count===1&&n.archive.some(t=>t.patronId==="osric"&&t.title==="The working knife"&&t.referral===!0)?"Recommended by Osric":""}function qv(n,e){let t=$v[e],i=_i.find(p=>p.patron===t.patronId),r=e===8?"highcourt":i?.id??Xr,s=e===0||e===4?3:0,o=e===0||e===7?["hammer"]:e===1?["hammer","quench"]:e===3||e===4||e===6?["grind"]:ws,a=[0,0,40,60,55,65,75,75,90][e],l=e>=6?2:1,c=[20,30,42,48,50,65,90,100,180][e],d=e===0?5:e===1?6:0,u=e===8?Yh(n).referral:void 0,h=t.brief;return u&&(h="I remember your work for "+u.client+" on "+u.title+". "+h),e===2&&Kv(n)&&(h="Lady Mara wrote to me about Last Crossing, the sword you made for her brother. "+h),{...t,request:Ax(e),brief:h,index:e,regionId:r,type:s,focus:o,minimum:a,tier:l,fee:c,deposit:d,orderId:"letter-"+Yv(n),days:e===0?5:3,material:e===8?5:4}}function Yh(n){let e=new Set(n.archive.filter(i=>i.excellent).map(i=>i.title)).size,t=n.archive.find(i=>i.referral&&(n.trust?.[i.patronId]??0)>=4&&_s(n,i.regionId)>=6&&i.regionId!==Xr);return{excellent:e,referral:t,ready:n.legacyCourt||!!t&&e>=3&&n.skill>=15}}function Ss(n){return n.active?[n.active,...n.otherBriefs??[]]:[]}function Zv(n){if(n.count<4)return[qv(n,n.count)];let e=[2,3];for(let t of[4,5,6,7]){let i=_i.find(r=>r.patron===$v[t].patronId);Bc(n,i)&&(n.archive.some(r=>r.patronId==="iven"&&r.referral)||_s(n,i.id)>0||n.royal)&&e.push(t)}return(n.royal||Yh(n).ready)&&e.unshift(8),e.map(t=>qv(n,t))}function Xa(n){let e=Ss(n);return[...e,...Zv(n).filter(t=>!e.some(i=>i.index===t.index))]}function Io(n,e){if(e)return Ss(n).find(t=>t.orderId===e)??n.shop.shift?.orders.find(t=>t.due&&t.orderId===e)}function Po(n){let e=n.shop.forgeOrder;return e===void 0?n.active:Io(n,e)}function Lo(n,e,t){if(e?.index!=null&&n.active!==e){let i=Ss(n);if(!i.includes(e))throw Error("Unknown commission");n.otherBriefs=i.filter(r=>r!==e),n.active=e}n.shop.forgeOrder=e?.orderId??null,Tv(n.shop,e?.orderId,t)}function jv(n,e){if(e.index<2||!Ss(n).includes(e)||rr(n.shop).some(r=>r[0].commission?.orderId===e.orderId))return!1;Ga(n.shop,e.orderId);let[t,...i]=Ss(n).filter(r=>r!==e);return n.active=t,n.otherBriefs=i,!0}function Em(n){return n.active??Xa(n)[0]}function Fc(n,e=Em(n).index){if(Ss(n).some(i=>i.index===e))return!1;let t=Zv(n).find(i=>i.index===e);return t?(n.letterSerial=Yv(n)+1,n.otherBriefs=Ss(n),n.active={...t,due:n.shop.day+t.days-1},Lo(n,n.active),n.silver+=t.deposit,e||(n.shop.stock[2]+=6),e<2&&(n.shop.stock[1]++,n.shop.stock[4]+=2),!0):!1}function Jv(n){let e=n.shop;for(let t of Ss(n)){let i=rr(e).find(r=>r[0].commission?.orderId===t.orderId);i?t.attempt=i[0].id:t.attempt&&(t.index<2&&!t.replacement&&!e.items.some(r=>r.id===t.attempt)&&(e.stock[1]++,e.stock[4]+=2,t.replacement=!0),delete t.attempt)}}function Zr(n,e,t=1){let i=ws.map(E=>e.results?.[E]?.score??0),r=Math.min(...i),s=n.focus.map(E=>({key:E,score:e.results?.[E]?.score??0})),o=s.reduce((E,S)=>E.score<=S.score?E:S),a=t>n.due,l=e.commission&&e.commission.orderId!==n.orderId?"This piece belongs to another commission.":!e.id||e.type!==n.type?"Bring a signed "+(n.type?"working knife":"sword")+".":e.tier<n.tier||(e.material??e.tier+3)<n.material?"I need tier "+n.tier+" or better.":o.score<n.minimum?"Try another piece. Your "+o.key+" score was "+o.score+" and I need "+n.minimum+".":n.index===8&&e.quality!=="Masterwork"?"Bring a Masterwork for the oath hall.":"",c=!l,d=c&&!a&&o.score>=75,u=c&&!a&&n.finish===e.f?5:0,h=c?n.fee-n.deposit+u+(e.value||0):0,p=c&&!a&&r>=90&&e.quality==="Masterwork",m=c?d?2:1:0,x=["I\u2019ll send Lady Mara to your forge.","I\u2019ll recommend you to Quartermaster Iven.","I\u2019ll recommend you to Guildmaster Roan and Nell the factor.","I\u2019ll vouch for you before the guild.","I\u2019ll recommend your forge to the estate steward.","I\u2019ll send my recommendation to court.","I\u2019ll recommend you to the king.","I\u2019ll put your name before the king.","I\u2019ll recommend your forge to the royal household."][n.index],g=["the millers","my household","the watch","the other officers","the traders","the guild","my household","the other stewards","my knights"][n.index],f=Ex(n.request,e),y=f&&(f.parts?f.style?"":n.request.intent===0?"It\u2019s slow to come back after a block.":"The blade falls short of the reach I asked for.":"Those aren\u2019t the parts I asked for."),v=d&&!y,b=xx(m,v?x:"",g),w=a?"You kept me waiting. I\u2019ll take it, but the extra silver stays in my purse.":d?{hammer:"The shape is true.",quench:"The steel took the quench well.",grind:"That\u2019s a clean finish."}[o.key]:"I\u2019ll take it. Next time, "+{hammer:"keep the shape more even.",quench:"take more care with the quench.",grind:"give the edge a steadier finish."}[o.key],M=n.index===2||!v?"":" "+b,T=l||(y||w)+M;return{accepted:c,checks:s,late:a,strong:d,excellent:p,bonus:u,paid:h,standing:m,verdict:T,referral:v,praise:b,mismatch:y}}function Qv(n,e,t){let i=n.active;if(!i||!n.shop||!n.signature||!n.shop.items.includes(t))throw Error("No active delivery");let r=Zr(i,{...t,f:n.finish},n.shop.day);if(!r.accepted||!Co(n.shop,t.id))throw Error(r.verdict);let{paid:s,excellent:o,strong:a,verdict:l,standing:c}=r,{orderId:d,patronId:u,regionId:h,title:p,client:m}=i,x=r.late?0:a?2:1,g={...n.trust,[u]:(n.trust?.[u]??0)+x};ko(n,h,c);let y=n.archive.filter(M=>M.title===p).length>=2&&!o?0:e?2:1,v={...structuredClone(t),orderId:d,patronId:u,regionId:h,title:p,client:m,f:n.finish,paid:s,gain:y,trustGain:x,standing:c,verdict:l,excellent:o,referral:r.referral,...i.request&&{request:structuredClone(i.request)},...(i.request||i.index===2)&&{promise:r.praise},day:n.shop.day};Ga(n.shop,d);let[b,...w]=n.otherBriefs??[];return{...n,active:b,otherBriefs:w,trust:g,royal:n.royal||i.index===8,skill:n.skill+y,silver:n.silver+s,count:n.count+1,finish:0,archive:[v,...n.archive]}}function Do(n){if(n===1)return"mara";if(n===2)return"iven"}function Oc(n,e){let t=document.createElement("dialog");t.className="conversation",t.setAttribute("aria-labelledby","speaker"),t.innerHTML=`<div class="likeness"><img alt=""></div>
    <div class="speech">
      <div class="account"><small></small><h2 id="speaker"></h2><blockquote></blockquote>
        <h3></h3><div class="conditions"></div>
      </div>
      <div class="answers"><button class="primary" autofocus></button><button></button></div>
    </div>`;let i=t.querySelector("img");i.onerror=()=>t.classList.add("textOnly"),i.src="textures/portraits/"+n.portrait+".webp",t.querySelector("small").textContent=n.place,t.querySelector("h2").textContent=n.speaker,t.querySelector("blockquote").textContent="\u201C"+n.message+"\u201D",t.querySelector("h3").textContent=n.heading;for(let o of n.terms){let a=document.createElement("p");a.textContent=o,t.querySelector(".conditions").append(a)}let[r,s]=t.querySelectorAll("button");r.textContent=n.action,s.textContent=n.back,r.onclick=()=>{t.open&&t.close("confirm")},s.onclick=()=>t.close(),t.onclose=()=>{t.remove(),e.focus({preventScroll:!0}),t.returnValue==="confirm"?n.confirm():n.dismiss?.()},document.body.append(t),t.showModal()}function Ts(n){return[1,2,3].includes(n?.trialHits)?n.trialHits:0}function $a(n){let e=Ts(n);return e===3?"\u2713 Tested":e?"Testing \xB7 "+e+"/3":"Untested"}var uT={refine:"M17 2c2 8-5 8-3 15-3-2-4-4-4-6-8 9-2 19 6 19s15-8 7-20c1 5-2 6-2 6 2-7-4-14-4-14Z M16 30c-6-2-4-7 0-11 0 4 7 7 0 11Z",smelt:"M3 7h24l-4 5-4 13H9L6 12Zm3 5h17M11 15l2 7m-7 7h16M27 15s-5 6 0 6 0-6 0-6Z",trade:"M16 3v24m-6 1h12M3 10l13-4 13 4M7 9l-5 11h10Zm18 0-5 11h10ZM2 20q5 7 10 0m8 0q5 7 10 0",forge:"M2 14h9v-3h18v6h-5c-6 4-5 7 0 9v2H9v-2c5-2 6-6 2-7-4 0-7-2-9-5ZM12 14h17M17 7l-2-4m6 4 3-5M8 6l3 2",rest:"M19 3A13 13 0 1 0 29 21 12 12 0 0 1 19 3ZM24 6l1.5 4L30 11l-4.5 1L24 16l-1.5-4L19 11l3.5-1Z",poster:"M8 4h17q5 0 4 6h-5m0 13V8q0-4 2-4M8 4Q5 4 5 8v15m-3 0h18q0 5 3 5H6q-4 0-4-5ZM24 23h3q0 5-4 5M10 10h9m-9 4h9m-9 4h5",market:"M3 12l4-8h18l4 8ZM3 12q2 8 7 1 6 7 12 0 5 7 7-1M6 16v12h20V16M4 28h24M12 28v-8h8v8M11 12l2-8m6 0 2 8",food:"M4 12h19v5q0 10-10 10T4 17Zm19 2h4q5 0 1 6l-6 2M3 29h22M10 9c-4-4 3-4 0-7m6 7c-4-4 3-4 0-7",display:"M5 22h22M7 27V13m18 14V13M13 18V7l3-5 3 5v11m-9-2h12M16 18v8m-2 1h4M3 29h26",knight:"M5 5l11-3 11 3v10q0 9-11 15Q5 24 5 15ZM16 6v20M9 10h14m-12 3h10"};function As(n){return'<svg aria-hidden="true" viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="'+uT[n]+'"/></svg>'}function Es(n,e){return'<div class="spread">'+[n,e].map(([t,i],r)=>'<div class="leaf"><button class="leafTitle" aria-pressed="'+!r+'" aria-controls="leaf'+r+'">'+t+'</button><div class="leafBody" id="leaf'+r+'">'+i+"</div></div>").join("")+"</div>"}var Kh=n=>`<svg viewBox="0 0 180 120" aria-hidden="true"><defs><linearGradient id="iron${n}" x2=".8" y2="1"><stop stop-color="#656057"/><stop offset=".34" stop-color="#fbedd0"/><stop offset=".58" stop-color="#89867d"/><stop offset=".8" stop-color="#dfd5bb"/><stop offset="1" stop-color="#575349"/></linearGradient></defs><g fill="url(#iron${n})" stroke="#393229" stroke-width="1.4">${n===0?[0,1,2].map(e=>`<g transform="translate(${48+e*36} 15) rotate(${12-e*13} 4 42)"><path d="M0 9H10L8 76L4 94L1 77Z"/><path d="M-7 4L0 0H12L17 4V12L10 15H-3L-7 12Z"/><path d="M-7 4L-2 8H11L17 4" fill="none"/></g>`).join(""):`<path d="M55 108Q33 72 43 43C58 -4 122 -4 137 43Q147 72 125 108L105 101C144 15 36 15 75 101Z"/><path fill="none" stroke="#655b4c" stroke-width="3" d="M62 96C5 -5 175 -5 118 96"/>${[0,1].map(e=>[0,1,2].map(t=>`<circle fill="#211d18" cx="${90+(e?1:-1)*[32,36,32][t]}" cy="${41+21*t}" r="3.8"/>`).join("")).join("")}`}</g></svg>`;function No(n,e,t){let i=ai[e],r=ln(n),s=t*i.count,o=t*i.energy,a=t*i.ore,l=Number.isInteger(t)&&t>=1&&t<=10&&n.stamina>=o&&n.stock[2]>=a,c=r.orders.find(d=>d.id===e&&d.due);return{j:i,qty:s,energy:o,ore:a,make:l,seconds:t*Pc(n,i.seconds),stock:r.goods[e],sale:r.goods[e]>=s?uh(n,9+e,s,i.price/i.count):0,order:c?Qt[e][0]+" \xB7 "+r.goods[e]+" / "+Qt[e][3]+" \xB7 Due day "+(c.due-1):""}}function eb(n,e,t){let{make:i,j:r,ore:s,energy:o,qty:a}=No(n,e,t);if(!i)return"";let l=Array.from({length:t},()=>mo(Qe(n),e*5).q),c=ms(n,o,t*r.xp,!0,r.mastery);if(!c)return"";n.stock[2]-=s;for(let d of l)n.shift.goods[e]+=r.count,go(n,e+9,r.count,d);return e||(n.practice+=t),c+" \xB7 "+Lr(l)+" \xB7 Added "+a+" "+r.name}function Zh(n,e,t){let i=n.shop,{qty:r,sale:s}=No(i,e,t);return!s||!Number.isInteger(t)||t<1?"":(i.shift.goods[e]-=r,pn(i),n.silver+=s,"Sold "+r+" \xB7 +"+s+" silver")}function tb(n,e,t,i,r){let{j:s,qty:o,energy:a,ore:l,make:c,seconds:d,stock:u,sale:h,order:p}=No(n,e,t),m=i?c?"Finished goods stay in stock for orders.":"Check your ore and stamina.":"Visit the Forge to make tools.";return{drawing:'<div id="drawing" class="toolArt">'+Kh(e)+"</div>",list:`<div class="eyebrow">Tools <span>In stock</span></div><div class="toolKinds">${ai.slice(0,2).map((x,g)=>`<button data-good="${g}" class="${e===g?"lit":""}" >${Kh(g)}${x.name} \xB7 ${n.shift.goods[g]}</button>`).join("")}</div>
 <p>${p||m}</p> <p>${o} ${s.name.toLowerCase()} \xB7 ${l} iron ore \xB7 ${a} stamina<br>Trains to Smithing ${s.mastery} \xB7 Common sale \xB7 ${s.price*t} silver</p>
 <div class="eyebrow">Stock \xB7 ${u}</div><p>${Lr(pn(n)[9+e])||"None yet"}</p>
 <div class="sale"><button id="sellTools" ${h?"":"disabled"}>Sell ${o}${h?" \xB7 "+h+" silver":""}</button></div>`,purchase:`<div role="status">${r||(!i||!c?m:l+" iron ore \xB7 "+a+" stamina \xB7 ~"+s.price*t+" silver")}</div><button id="makeTools" ${i&&c?"":"disabled"}>Make ${o} ${s.name} \xB7 ${or(n,e?60:45)}</button>`,ore:l}}var hT=["Nails","Horseshoes","Marked daggers","Swept guard sword"],Rm=n=>n?.type??(n?.id===2?3:n?.id===3?0:void 0),lr=n=>n.title??hT[n.id],Rs=n=>n.client??Qt[n.id][0];function nb(n,{atForge:e,start:t,test:i,inspect:r,changed:s,meetPatron:o}){let a=n.shop,l=document.createElement("dialog");l.id="commissionBoard",l.setAttribute("aria-labelledby","boardTitle"),document.body.append(l),l.onclose=()=>l.remove();let c=new Map;function d(v,b,w="",M=!1,T=!0){let E=String(c.size);return c.set(E,b),`<button data-task="${E}" ${w?'id="'+w+'"':""} class="${M?"orderPrimary":""}" ${T?"":"disabled"}>${v}</button>`}function u(v){return rr(a).find(b=>b[0].commission?.orderId===v.orderId)}let h=v=>a.items.filter(b=>b.commission?.orderId===v.orderId);function p(v){if(!v.due)return"Available";let b=u(v)?.[0];if(b)return"Resume \xB7 "+b.stage;if(v.id!=null){let M=v.id<2?a.shift.goods[v.id]:Va(a,v.id).length;return M>=Qt[v.id][3]?"Ready to deliver":M+" / "+Qt[v.id][3]+" in stock"}let w=h(v);return w.length?w.some(M=>Zr(v,M,a.day).accepted)?"Ready to deliver":"Review work":v.draft?"Design in progress":"Accepted"}function m(v,b=!1,w){Lo(n,v,w),l.close(),s(),t(v,b)}function x(v){v&&delete v.draft,m(v)}function g(v,b){let w=v.index!=null?Zr(v,b,a.day):null,M=b.value||5,T=w?.accepted?d("Deliver \xB7 Review finish",()=>{a.items.includes(b)&&(Lo(n,v),l.close(),s(),r(b))},"",!0):"",E=i&&b.parts?d((Ts(b)===3?"Practice":"Test")+" at straw knight",()=>{l.close(),i(b.id)}):"",S=d("Sell \xB7 "+M+" silver",()=>gn("Sell #"+b.id+" for "+M+" silver? The commission stays open.",()=>{Co(a,b.id)&&(n.silver+=M,s(),y(v,"Sold #"+b.id+" \xB7 +"+M+" silver"))})),_=d("Scrap & restart",()=>gn("Scrap #"+b.id+" and restart this commission? Materials are spent.",()=>{Co(a,b.id)&&x(v)}));return`<div class="orderPiece"><strong>${b.name} \xB7 #${b.id}</strong> \xB7 ${$a(b)}
      ${w&&!w.accepted?"<p>"+w.verdict+"</p>":""}
      <div class="orderActions">${T+E+S+_}</div></div>`}function f(v){if(Do(v.index)&&!v.due){let R=v.index===1?"meetMara":"meetIven",I=$h(n,v.index);return"<small>"+Rs(v)+"</small><h2>"+lr(v)+"</h2>"+(I?"<p>"+I+"</p>":"")+d("Speak to "+Rs(v),()=>o(v,l.querySelector("#"+R),()=>m(n.active),L=>y(null,L)),R,!0)}let b=v.id!=null,w=b?Qt[v.id][4]:v.days,M=v.due?v.due-Number(b):null,T=b?v.pay??kc[v.id]+Math.max(0,a.shift.relations[v.id])*2:v.fee,E=b?Qt[v.id][3]+" \xD7 "+lr(v)+(v.id>1?" \xB7 Common or better":""):Wt[v.type]+" \xB7 Tier "+v.tier+"+ \xB7 "+v.focus.join(", ")+(v.minimum?" \u2265 "+v.minimum:" preferred")+(v.index===8?" \xB7 Masterwork":""),S=`<small>${Rs(v)} \xB7 ${M?M<a.day?"Late":"Due day "+M:w+" days"}</small>
      <h2>${lr(v)}</h2><p>\u201C${b?Qt[v.id][2]:v.brief}\u201D</p>
      <div class="orderTerms">${E}<br>${T} silver${b?"":" + stock value"+(v.deposit?" \xB7 "+v.deposit+" deposit included":"")}</div>`;if(!v.due)return S+d("Accept & start",()=>{(b?Nh(a,v):Fc(n,v.index))&&m(b?v:n.active)},"startOrder",!0);let _=u(v),A=h(v);if(_){let R=_[0],I=a.stamina>=zh({...a,pending:_});S+=`<p>#${R.id} \xB7 Materials reserved${I?"":" \xB7 Rest before continuing"}</p>`,S+='<div class="orderActions">'+d("Resume "+R.stage,()=>m(v,!0),"resumeOrder",!0,I)+d("Scrap & restart",()=>gn("Discard the unfinished work and restart? Committed materials are spent.",()=>{Lo(n,v),Hh(a,R.id,()=>{})&&x(v)}),"scrapOrder")+"</div>"}else{if(v.draft){let R=v.draft.parts.filter(Boolean).length;S+="<p>Design saved \xB7 "+R+" / "+v.draft.parts.length+" parts selected</p>"}S+=d(v.draft?"Resume design":A.length?"Start another piece":"Start work",()=>m(v),"startOrder",!A.length),v.draft&&(S+=d("Restart design",()=>gn("Clear the selected parts and plan? No materials have been spent on this design.",()=>x(v))))}if(b){let R=v.id,I=R<2?a.shift.goods[R]:Va(a,R).length;S+='<div class="orderActions">'+d("Deliver from stock \xB7 "+I+" / "+Qt[R][3],()=>{let L=Uh(n,v);L&&(s(),y(null,L))},"sendOrder",!0,I>=Qt[R][3]),R<2&&No(a,R,1).sale&&(S+=d("Sell one batch",()=>{let L=Zh(n,R,1);s(),y(v,L)})),S+="</div>"}return S+=A.map(R=>g(v,R)).join(""),S}function y(v=null,b=""){c.clear();let w=[...Xa(n),...Vi(a)],M=Po(n),T=L=>w.filter(O=>!!O.due===L).map(O=>{let B=String(c.size);return c.set(B,()=>y(O)),`<button data-task="${B}" data-brief="${O.index??O.orderId}" aria-expanded="${O.index!=null?O.index===v?.index:O===v}">
        ${As(O===M?"forge":"poster")}<span><b>${lr(O)}</b>
        ${Rs(O)}<br><em>${O===M?"Selected \xB7 ":""}${p(O)}</em></span></button>`}).join(""),E=T(!0),S=T(!1),_=rr(a).filter(L=>!L[0].commission),A=_.map(L=>d("Resume stock #"+L[0].id,()=>m(null,!0,L[0].id))).join("")+(e&&!_.length?d("Make for stock",()=>m(null),"freeDesign"):"");l.innerHTML=`<div class="boardHead"><h2 id="boardTitle">Commissions</h2>
      <span>Day ${a.day} \xB7 ${n.silver} silver</span><button id="closeBoard" aria-label="Close commissions">\xD7</button></div>
      <div class="boardBody"><div class="orderList">${E?"<small>Active</small>"+E:""}
      ${S?"<small>Available</small>"+S:""}${A}</div>
      ${v?'<button id="allOrders">\u2039 All commissions</button>':""}
      <div class="orderDetail">${b?'<div role="status">'+b+"</div>":""}
      ${v?f(v):'<div class="boardIntro">'+As("poster")+"<h2>Choose a commission</h2><p>Review the brief, work in progress and finished pieces.</p></div>"}
      ${v&&!e?'<div class="orderHint">Select your work here, then walk to the Forge to make it.</div>':""}</div></div>`,l.querySelector("#closeBoard").onclick=()=>l.close(),l.querySelectorAll("[data-task]").forEach(L=>L.onclick=c.get(L.dataset.task));let R=l.querySelector("#allOrders");R&&(R.onclick=()=>y()),(l.querySelector(".orderDetail .orderPrimary:enabled")??l.querySelector(v?".orderDetail button:enabled":"[data-brief]"))?.focus({preventScroll:!0}),v&&l.querySelector(".orderDetail").scrollIntoView({block:"nearest"})}y(),l.showModal(),l.querySelector("[data-brief]")?.focus({preventScroll:!0})}var Cs=["Base","Middle","Tip"],Cm=200;function km({difficulty:n,timing:e},t){let i=n-dh(t,1),r=i>=45?2:i>=15?1:0,s=[[2,2,2],[2,3,1],[3,2,3]][r],o=[.15,.11,.08][r];return{targets:s,count:s.reduce((a,l)=>a+l),sweep:[1200,1050,900][r],tolerance:o*(e?.fraction??1),near:2*o*Wa(e)}}function Im(n,e){return 1-Math.abs(1-n/e%2)}function Pm(n,e){let t=e.strikes.slice(0,n.count);if(e.replace!==void 0){if(!Number.isInteger(e.replace)||!t[e.replace]||t.length!==n.count)throw Error("Invalid correction");e.strikes.length>n.count?t[e.replace]=e.strikes[n.count]:t.splice(e.replace,1)}let i=Cs.map(()=>0),r=t.map(({zone:s,elapsed:o})=>{if(!Number.isInteger(s)||!Cs[s]||!Number.isFinite(o)||o<Cm)throw Error("Invalid strike");i[s]++;let a=Math.abs(Im(o,n.sweep)-.5);return a<=n.tolerance+1e-9?1:a<=n.near?.5:0});return{counts:i,timing:r}}var zc=(n,e,t)=>{let i=km(e,n.type),{counts:r,timing:s}=Pm(i,t);if(s.length!==i.count||t.strikes.length!==i.count+ +(t.replace!==void 0))throw Error("Incomplete or excess hammer input");let o=[],a=0;r.forEach((d,u)=>{let h=i.targets[u];d!==h&&o.push(Cs[u].toLowerCase()+(d<h?"-underworked":"-overworked")),a+=Math.min(d,h)});let l=s.reduce((d,u)=>d+u,0)/i.count;l<1&&o.push("off-beat");let c=Math.round(100*(a/i.count)**2*(.4+.6*l));return{score:c,reasons:o.length?o:["even"],disposition:c<10?"scrap":"continue",gradeCap:c>=90?3:c>=75?2:c>=50?1:0,valueFactor:.5+c/200}};function ib(n,e,t,i){let r=n.challenges.hammer,s=km(r,n.type),o={strikes:[]},a=document.createElement("dialog");a.id="anvil",a.setAttribute("aria-labelledby","anvil-title"),a.innerHTML=`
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
    <div class="zones">${Cs.map((B,D)=>`
      <button><b><em class="forgeKeys">${D+1} \xB7 </em>${B}</b><span></span></button>`).join("")}</div>
    <div class="beat"><i></i><strong></strong></div>
    <p role="status"></p>
    <button class="primary" data-pad="RT" autofocus>Strike</button>
    <button class="redo" data-pad="X" hidden></button>
    <button class="accept" data-pad="A" hidden></button>
    <button class="setAside" data-pad="B">Set aside</button>`,a.querySelector("h2").textContent=e;let l=[...a.querySelectorAll(".zones button")],c=a.querySelector("strong"),d=a.querySelector(".beat");d.querySelector("i").style.width=s.tolerance*200+"%";let u=a.querySelector("[role=status]"),h=a.querySelector(".primary"),p=a.querySelector(".redo"),m=a.querySelector(".accept"),x=a.querySelector(".smithHammer"),g=a.querySelector(".impact"),f=["audio/hammer.wav?v=c4fe1e530d97","audio/hammer-molenbeek.wav?v=4bbd86d16dda"].map(B=>{let D=new Audio(B);return D.preload="auto",D.preservesPitch=!1,D}),y=Math.random()<.5?0:1,v=B=>(B+.5)*100/3+"%";function b(B){let D=v(B);if(g.style.left=D,g.animate([{opacity:0},{opacity:1,offset:.27},{opacity:0}],200),matchMedia("(prefers-reduced-motion: reduce)").matches||(x.getAnimations().forEach(P=>P.cancel()),x.animate([{left:D,transform:"rotate(34deg)"},{left:D,transform:"rotate(0deg)",offset:.24},{left:D,transform:"rotate(8deg)",offset:.42},{left:v(w),transform:"rotate(34deg)"}],{duration:240,easing:"linear"})),Nn){let P=f[y];y=1-y;let G=P.error?f[y]:P;G.currentTime=0,G.playbackRate=[.94,1,1.08][B]*(.98+Math.random()*.04),G.play().catch(()=>{})}}let w=0,M=performance.now(),T=0,E;function S(B){w=B,x.style.left=v(B),l.forEach((D,P)=>D.setAttribute("aria-pressed",String(P===w))),h.textContent="Strike \xB7 "+Cs[w]}l.forEach((B,D)=>B.onclick=()=>S(D));function _(){c.style.transform="translateX("+Im(performance.now()-M,s.sweep)*100+"%)",T=requestAnimationFrame(_)}function A(){document.hidden?E=performance.now():E!==void 0&&(M+=performance.now()-E,E=void 0)}function R(B=!1){let{counts:D,timing:P}=Pm(s,o),G=P.length===s.count;if(l.forEach((z,ee)=>{let ie=D[ee],ye=s.targets[ee];z.querySelector("span").textContent=ie+"/"+ye+" \xB7 "+(ie<ye?"Low":ie>ye?"High":"On target"),z.disabled=G}),h.hidden=d.hidden=G,m.hidden=!G,p.hidden=!0,!G){if(B&&D[w]>=s.targets[w]){let ee=[1,2].map(ie=>(w+ie)%Cs.length).find(ie=>D[ie]<s.targets[ie]);ee!==void 0&&S(ee)}let z=P.at(-1);u.textContent=o.replace!==void 0?"One replacement strike remaining.":P.length+" / "+s.count+" strikes"+(z===void 0?"":" \xB7 "+(z===1?"On beat":z?"Near beat":"Off beat"));return}m.focus(),cancelAnimationFrame(T);let V=zc(n,r,o),q=V.disposition==="scrap"?"Scrap":"Max "+jn[Math.min(r.ceiling,V.gradeCap??3)],te=V.reasons.map(z=>z==="off-beat"?"Off beat":z==="even"?"Even and on beat":z[0].toUpperCase()+z.slice(1).replace("-"," "));if(n.plan&&V.disposition!=="scrap"){let z=Mc(n.type,n.parts,n.plan,V);te.push("Drawn to "+z+" cm of "+n.plan.values[0]+" cm planned")}if(u.textContent=[V.score+"/100",q,...te].join(" \xB7 "),m.textContent=V.disposition==="scrap"?"Scrap \xB7 materials lost":"Commit & continue to Quench",o.replace!==void 0)return;let ne=D.some((z,ee)=>z>s.targets[ee]),W=-1;if(o.strikes.forEach(({zone:z},ee)=>{ne&&D[z]<=s.targets[z]||(W<0||P[ee]<P[W])&&(W=ee)}),ne||P[W]<1){let z=o.strikes[W].zone;p.hidden=!1,p.textContent="Redo one "+Cs[z]+" strike",p.onclick=()=>{o.replace=W,S(ne?D.findIndex((ee,ie)=>ee<s.targets[ie]):z),M=performance.now(),R(),_(),h.focus()}}}function I(B=performance.now()){let D=B-M;if(E!==void 0||h.hidden||D<Cm)return;let P=w;o.strikes.push({zone:P,elapsed:D}),M=B,R(!0),b(P)}let L=a.querySelector(".setAside");L.onclick=()=>gn("Set the piece aside? Your next attempt starts at the first hammer strike.",()=>{O(),i()}),yi.set(a,B=>{if(!B)return;let{press:D,direction:P}=B;if(D==="b")return L.click();h.hidden?(D==="x"&&!p.hidden&&p.click(),D==="a"&&(zc(n,r,o).disposition==="scrap"?gn("Scrap this piece and lose the materials?",()=>m.click()):m.click())):D==="rt"?I():P&&S((w+Math.sign(P)+l.length)%l.length)}),h.onclick=B=>I(B.timeStamp),a.oncancel=B=>B.preventDefault(),a.onkeydown=B=>{if(B.stopPropagation(),B.repeat&&[" ","Enter"].includes(B.key))return B.preventDefault();h.hidden||B.altKey||B.ctrlKey||B.metaKey||(B.key===" "?(B.preventDefault(),I(B.timeStamp)):/^[123]$/.test(B.key)&&S(Number(B.key)-1))};function O(){cancelAnimationFrame(T),document.removeEventListener("visibilitychange",A),a.close(),a.remove()}m.onclick=()=>{m.hidden||!a.open||(O(),t(o))},document.addEventListener("visibilitychange",A),document.body.append(a),S(0),R(),a.showModal(),_()}var rb=4400,Dm=3.3,sb=Math.expm1(Dm);function jh(n){let e=Math.min(1,Math.max(0,n/rb));return 100*(Math.expm1(Dm*e)/sb)}function Lm(n){return rb*Math.log1p(n/100*sb)/Dm}function ob({ceiling:n,timing:e}){if(e){let s=Lm(60),o=167*e.fraction/2;return{low:jh(s-o),high:jh(s+o),safeLow:27,safeHigh:93}}let t=Math.max(0,n-1),i=8-2*t,r=25-2*t;return{low:60-i,high:60+i,safeLow:60-i-r,safeHigh:60+i+r}}function ab(n,e){let{low:t,high:i,safeLow:r,safeHigh:s}=ob(e),o=Math.max(t-n,n-i)/Wa(e.timing),a=n>=100?"timeout":n<t?"early":n>i?"late":"ideal",l=o<=0?0:o<=7?1:o<=15?2:n>=r&&n<=s?3:4;return{reason:a,label:["Excellent","Good","Fair","Poor","Critical failure"][l],grade:Math.max(0,e.ceiling-[0,0,1,2,3][l]),factor:[1,.92,.85,.6,0][l],pitch:[784,587,440,262,110][l]}}function lb(n,e,t,i,r,s,o){let{low:a,high:l,safeLow:c,safeHigh:d}=ob(t),u=document.createElement("dialog");u.id="heat",u.onkeydown=R=>{R.repeat&&(R.key==="Enter"||R.key===" ")&&R.preventDefault()},u.oncancel=R=>R.preventDefault(),u.innerHTML=`
    <small>HEAT TREATMENT</small>
    <h2>${e} \xB7 Unfinished</h2>
    <div class="metalView"></div>
    <div class="scale"><span>Low</span><b>Ideal</b><span>High</span></div>
    <div class="track"><em></em><i></i><strong>\u25B2</strong></div>
    <p role="status"><span class="forgeKeys">Drag</span><span class="forgePad" data-pad="RS">Turn</span> to inspect \xB7 Max ${jn[t.ceiling]}<br>Aim for gold. Outside the bronze band, the piece is lost.</p>
    <button class="primary" data-pad="A" autofocus>Heat Treat</button>
    <button class="setAside" data-pad="B">Set aside</button>`;let h=u.querySelector(".metalView"),p=u.querySelector("strong"),m=u.querySelector("button"),x=u.querySelector("p"),g=u.querySelector("h2"),f=n.parentElement;h.append(n),n.style.visibility="visible",u.style.setProperty("--ideal",a+"%"),u.style.setProperty("--span",l-a+"%"),u.style.setProperty("--safe",c+"%"),u.style.setProperty("--safe-span",d-c+"%"),document.body.append(u),u.showModal();let y,v,b,w=!1;function M(){f.prepend(n),u.close(),u.remove()}let T=u.querySelector(".setAside");T.onclick=()=>{y===void 0&&(M(),o())},yi.set(u,R=>{if(R?.press==="b"&&y===void 0)return T.click();R?.press===(y!==void 0&&!w?"rt":"a")&&m.click()});function E(R){p.style.left=R+"%",h.style.setProperty("--heat",String(R/100)),u.classList.toggle("approaching",!w&&R>=c&&R<a)}function S(R){if(w)return;w=!0,cancelAnimationFrame(b),document.removeEventListener("visibilitychange",A),E(R);let I=ab(R,t),L=I.reason==="early",O=Math.abs(Lm(R)-Lm(L?a:l)),B=I.reason==="timeout"?"Time ran out":I.reason==="ideal"?"Right on target":(L?"Early":"Late")+" by "+Math.ceil(O)+" ms";g.textContent=I.label+(I.factor?" \xB7 "+jn[I.grade]:" \xB7 Piece lost"),x.textContent=B+" \xB7 "+r(R),h.classList.add("cooled"),i(I.pitch),setTimeout(()=>i(I.pitch*(I.factor?1.5:.75)),130),m.textContent=I.factor?"Continue to Grind":"Return to Design",m.dataset.pad="A",m.onclick=D=>{D.detail>1||(M(),s())}}function _(){if(w||v!==void 0)return;let R=jh(performance.now()-y);if(R>=100)return S(100);E(R),b=requestAnimationFrame(_)}function A(){document.hidden&&v===void 0?(v=performance.now(),cancelAnimationFrame(b)):!document.hidden&&v!==void 0&&(y+=performance.now()-v,v=void 0,_())}m.onclick=R=>{T.hidden=!0,y=R.timeStamp,g.textContent=e+" \xB7 Heating",x.innerHTML="The arrow speeds up. Watch for the glow.<br>Quench inside the gold band.",m.textContent="Quench",m.dataset.pad="RT",i(196),m.onclick=I=>{v===void 0&&I.detail<2&&S(jh(I.timeStamp-y))},document.addEventListener("visibilitychange",A),A(),_()}}var cb=(n,e,t)=>{let i=ab(t,e);return{score:Math.round(i.factor*100),reasons:[i.reason],disposition:i.factor?"continue":"scrap",gradeCap:i.grade,valueFactor:i.factor}};var vt=n=>document.getElementById(n),Jh=["I","II","III","IV","V"],Hc=n=>Ni[n].map(()=>1),Ya=(n,e=Hc(n))=>({type:n,parts:e,m:16});function db(n){return'<svg viewBox="0 0 60 36" width="47"><g fill="'+["#a8794b","#424140","#8c6350","#6c6053","#948478","#aaa9a4","#b6c2cb","#fce4b6","#d7ccf5"][n]+'">'+(n===0?'<path d="M2 20L36 4l19 4v12L20 34 2 31Z"/><path fill="#0006" d="M20 21L55 8v12L20 34Z"/><path stroke="#ffe2b265" d="M10 21L43 6M16 22L51 8"/>':n<3?'<path d="M4 26L9 13 24 5 34 9 43 7 57 23 49 31 24 33Z"/><path fill="#fff4" d="M9 13L24 5 34 9 21 21Z"/><path fill="#0007" d="M21 21L34 9 38 24 57 23 49 31 24 33Z"/>':'<path d="M4 18L37 5 54 9 58 20 23 33 2 29Z"/><path fill="#0006" d="M4 18L23 22 54 9 58 20 23 33 2 29Z"/><path fill="#fff4" d="M4 18L23 22 23 33 2 29Z"/><path fill="none" stroke="#fff9" d="M4 18L23 22 54 9"/>')+"</g></svg>"}function Gc(n){let e=n+3;return'<span aria-hidden="true" class="supplyIcon" style="background-position:'+e%4*100/3+"% "+Math.floor(e/4)*50+'%"></span>'}function ub(n,e,t,i,r,s,o,a,l){let c=!1,d=vt("atelier"),u=document.querySelector("section"),h=document.querySelector("main");vt("families").className="categoryBar",vt("families").setAttribute("role","group"),vt("families").setAttribute("aria-label","Forge categories");let p=!1,m=0,x=!1,g=0,f=0,y=0,v=0,b="",w=Wt.map((B,D)=>Hc(D).fill(0)),M=new Map;function T(){d.hidden||(window.scrollTo(0,0),u.style.visibility="",d.hidden=!0,h.prepend(u),vt("parts").hidden=!1,vt("bench").classList.add("active"),document.body.classList.remove("designing"))}function E(B=!1,D=-1){p=D>=0,m=p?D:0;let P=Po(n);w=Wt.map((G,V)=>Hc(V).fill(0)),g=Rm(P)??0,f=0,M.clear(),P?.draft&&(w[g]=[...P.draft.parts],f=Math.max(0,w[g].indexOf(0)),P.draft.plan&&M.set(g,P.draft.plan)),x=B,y=v=0,b="",hh(n.shop),document.exitPointerLock?.(),vt("shop").hidden=!0,h.hidden=!0,d.hidden=!1,document.body.classList.add("designing"),window.scrollTo(0,0),vt("bench").classList.remove("active"),vt("display").prepend(u),vt("parts").hidden=!0,a(),A()}function S(){let B=Po(n);return(p?B?.id===m:Rm(B)===g)?B:void 0}function _(){let B=S();B&&!x&&!p&&(B.draft={parts:[...w[g]],plan:M.get(g)},e())}function A(){let B=n,D=B.shop,P=w[g],G=Dr(g,P.map(K=>K||1)),V=Qe(D);y=Math.max(0,Math.min(y,D.items.length-1));let q=D.items[y],te=x?q:{...Ya(g,P),...B.signature},ne=x?Io(n,q?.commission?.orderId):S(),W=ne?"\u25C6 "+lr(ne)+" \xB7 "+Rs(ne):"Workshop stock",z=P.some((K,Z)=>K&&!D.parts[g][Z].includes(ps(K))),ee=mc(V,G.d),ie=Object.values(gm(G.tier)).reduce((K,Z)=>K+Z,0),ye=D.pending.length?"Resume or scrap unfinished work in Commissions":P.includes(0)?"Select "+Ni[g].filter((K,Z)=>!P[Z]).join(", "):vt("shop").dataset.station!=="3"?"Visit Forge to craft":xo(D)?B.signature?V<G.d?"Requires Smithing "+G.d:z?"Learn this tier at Smelt":D.stamina<yo?"Rest to recover stamina":D.stock[1]<1?"Need charcoal":D.stock[G.mat]<2?"Need 2 "+Yt[G.mat]:"":"Choose a mark at the Forge":"Make nails and reach Smithing 5";if(vt("aTop").innerHTML='<div><small>River Gate \xB7 Career</small><b id="forgeSkill">Smithing '+V+"</b><strong>"+B.silver+" silver</strong><span>"+D.stamina+" stamina \xB7 "+$r(D).slice(0,5)+'</span></div><div><button id="blueprint" '+(x||p?"":"hidden")+'>Design</button><button id="leave">Exit \xD7</button></div>',vt("families").innerHTML=Wt.map((K,Z)=>'<button data-family="'+Z+'" class="'+(!p&&!x&&g===Z?"lit":"")+'">'+i(Ya(Z))+"<span>"+K+"</span></button>").join("")+'<button id="toolsFamily" class="'+(p?"lit":"")+'">'+Kh(1)+'<span>Tools</span></button><button id="stock" class="'+(x?"lit":"")+'">'+As("display")+"<span>Stock \xB7 "+D.items.length+"</span></button>",d.querySelectorAll("#families button").forEach(K=>K.setAttribute("aria-pressed",String(K.classList.contains("lit")))),vt("aTop").querySelector("small").textContent=W,p){let K=tb(D,m,1,vt("shop").dataset.station==="3",b);u.style.visibility="hidden",vt("drawing")?.remove(),vt("display").insertAdjacentHTML("beforeend",K.drawing),vt("captionA").innerHTML="<small>Tools \xB7 Batch production</small><h2>"+(m?"Horseshoes":"Nails")+"</h2>",vt("stores").innerHTML=Yt.map((Z,oe)=>'<div title="'+Z+'" class="'+(oe!==2?"":D.stock[oe]<K.ore?"short":"used")+'">'+Gc(oe)+"<b>"+D.stock[oe]+(oe===2?" <em>\u2212"+K.ore+"</em>":"")+"</b><span>"+Z+"</span></div>").join(""),vt("catalog").innerHTML=K.list,Y(),vt("purchase").innerHTML=K.purchase;return}vt("captionA").innerHTML="<small>"+(x?q?"In stock \xB7 Tier "+Jh[q.tier-1]:"Stockroom":"Design \xB7 "+P.filter(Boolean).length+" / "+P.length+" parts")+"</small><h2>"+(x?q?.name||"Empty rack":Wt[g]+(P[0]?" \xB7 "+Di(g,0,P[0]):""))+"</h2>",vt("stores").innerHTML=Yt.map((K,Z)=>{let oe=x?0:Z===1?1:Z===G.mat?2:0;return'<div title="'+K+'" class="'+(oe?D.stock[Z]<oe?"short":"used":"")+'">'+Gc(Z)+"<b>"+D.stock[Z]+(oe?" <em>\u2212"+oe+"</em>":"")+"</b><span>"+K+"</span></div>"}).join("");let Pe=te?.parts||Hc(te?.type||0),we=x?q?.stats:G.stats,Se=vt("catalog"),Ce=Se.scrollTop,X=g===0?ne?.request:void 0,k=!x&&wc(g)?Wr(g,P,M.get(g)??Vr(g,X?.intent??(g===4?2:0))):void 0,de=Ni[g];Se.innerHTML=x?'<div class="eyebrow '+(D.items.length>1?"stockIndex":"")+'">Workshop inventory <span>'+D.items.length+" pieces</span></div>"+(D.items.map((K,Z)=>'<button class="stockRow '+(Z===y?"lit":"")+'" data-stock="'+Z+'">'+i(K)+"<div>"+K.name+"<span>Tier "+Jh[K.tier-1]+(K.id?" \xB7 \u2116 "+K.id+(K.parts?" \xB7 "+$a(K):""):" \xB7 Salvage")+"</span></div><b>"+(K.value||5)+" silver</b></button>").join("")||"<p>Your rack is empty. Forge a piece to put it up for sale.</p>"):(k?kx(g,k,X):"")+'<div class="slotbar">'+de.map((K,Z)=>'<button data-slot="'+Z+'" aria-pressed="'+(f===Z)+'" class="'+(f===Z?"lit":"")+'">'+K+"<span>"+(Di(g,Z,P[Z])||"Choose")+"</span></button>").join("")+'</div><div class="tierbar">'+["All",...Jh].map((K,Z)=>'<button data-tier="'+Z+'" class="'+(v===Z?"lit":"")+'">'+K+"</button>").join("")+'</div><div class="motifs">'+[1,6,2,7,3,8,4,9,5,10].filter(K=>!v||ps(K)===v).map(K=>{let Z=Hc(g);Z[f]=K;let oe=D.parts[g][f].includes(ps(K));return'<button class="'+(P[f]===K?"lit":"")+'" data-pattern="'+K+'" '+(X?.parts[f]===K?"data-requested ":"")+'aria-label="'+Di(g,f,K)+" "+de[f]+(oe?"":" locked")+(X?.parts[f]===K?" requested":"")+'"><i>'+Jh[ps(K)-1]+"</i>"+i(Ya(g,Z),f)+"<span>"+Di(g,f,K)+(oe?"":'<small class="lock">Locked</small>')+"</span></button>"}).join("")+"</div>",Se.innerHTML+=(x&&q?.parts?"<p>"+Pe.map((K,Z)=>Ni[q.type][Z]+" \u2014 "+Di(q.type,Z,K)).join(" \xB7 ")+"</p>":"")+(we?'<div class="eyebrow">'+(x?"Appraisal":"Smithing "+V+" / Difficulty "+G.d)+"<span>"+(x?q.quality:V<G.d?"Locked":"Max \xB7 "+jn[ee]+" \xB7 "+po(g,G.tier,ee)+" silver")+"</span></div>"+(k||vi(q)&&x?"":'<div class="ratings">'+["Damage","Speed","Handling","Length","Weight","Balance"].map((K,Z)=>"<div>"+K+" <b>"+Number((+we[Z]).toFixed(2))+'</b><div><div style="width:'+Math.min(100,100*we[Z]/[65,75,70,150,4,70][Z])+'%"></div></div></div>').join("")+"</div>"):""),x&&q&&Se.insertAdjacentHTML("beforeend",Ua(q)+Hv(q.results?.grind));function Y(){let K=document.createElement("button");K.id="selectCommission",K.setAttribute("aria-haspopup","dialog"),K.innerHTML="<span>Commissions \u203A</span><b></b>",K.querySelector("b").textContent=W,vt("catalog").prepend(K)}Y(),k&&(vt("designSpecs").onclick=()=>{Ix(g,P,k,X,K=>{M.set(g,K),_(),A(),vt("designSpecs").focus({preventScroll:!0})})}),Se.scrollTop=Ce,vt("purchase").innerHTML='<div role="status">'+(b||(x?q?"After sale \xB7 "+(B.silver+(q.value||5))+" silver":"Choose Design to begin":ye||"2 "+Yt[G.mat]+" \xB7 1 charcoal \xB7 "+yo+" stamina \xB7 ~"+po(g,G.tier,ee)+" silver"))+"</div>"+(x?q?'<div class="sale">'+(q.id&&[0,3].includes(q.type)?'<button id="commission">Commission</button>':"")+'<button id="sellA">Sell \xB7 '+(q.value||5)+" silver</button></div>":'<button id="newA">New design</button>':'<button id="makeA" '+(ye?"disabled":"")+">Forge "+Wt[g]+" \xB7 "+or(D,ie)+"</button>"),u.style.visibility=x&&te?"visible":"hidden",vt("drawing")?.remove(),x?t(te||Ya(g)):vt("display").insertAdjacentHTML("beforeend",'<div id="drawing">'+ax(P.some(Boolean)?G.d:0)+(P.some(Boolean)?i({...Ya(g,P),plan:k},-2):'<div class="study">'+As("forge")+"<div>Choose a "+de[f].toLowerCase()+" style</div></div>")+"</div>")}d.addEventListener("click",B=>{let D=B.target.closest("button");if(!D||D.disabled||c||oi||D.closest("section"))return;let P=D.dataset,G=n.shop;if(b="",D.id!=="designSpecs"){if(D.id==="selectCommission"||D.id==="commission"&&Io(n,G.items[y]?.commission?.orderId)?.id!=null){vt("commissions").click();return}if(D.id==="leave"){r();return}if(D.id==="commission"){let V=G.items[y];T(),s(V);return}if(D.id==="toolsFamily"&&(p=!0,x=!1),P.good!=null&&(m=+P.good),D.id==="makeTools"&&!oi&&!D.disabled){let V=No(G,m,1);if(!V.make||vt("shop").dataset.station!=="3")return;Fh(G,V.qty+" "+V.j.name,V.seconds,o,()=>{let q=Qe(G);b=eb(G,m,1),b&&sr(n,m?60:45),e();let te=q<5&&Qe(G)>=5||q<10&&Qe(G)>=10;(m!==0||!te||!b||!l("nails",b))&&A()});return}if(D.id==="sellTools"&&(b=Zh(n,m,1),e(),o(740)),(D.id==="blueprint"||D.id==="newA")&&(x=!1),(["blueprint","newA","stock"].includes(D.id)||P.family!=null)&&(p=!1),D.id==="stock"&&(y=0,x=!0),P.family!=null&&(g=+P.family,v=f=0,x=!1),P.slot!=null&&(f=+P.slot,v=0),P.pattern!=null){w[g][f]=+P.pattern,_();let V=w[g].indexOf(0);V>=0&&(f=V,v=0)}if(P.tier!=null&&(v=+P.tier),P.stock!=null&&(y=+P.stock),D.id==="makeA"){if(vt("shop").dataset.station!=="3")return;let V=S();Nv(G,g,w[g],n.signature,1,()=>{V&&delete V.draft,e()},V,M.get(g))&&L();return}if(D.id==="sellA"&&G.items[y]){let V=bo(G,y);n.silver+=V.value||5,b="Sold "+V.name+" \xB7 +"+(V.value||5)+" silver",y=Math.max(0,Math.min(y,G.items.length-1)),o(800),e()}P.pattern==null&&P.tier==null&&(vt("catalog").scrollTop=0),x&&["makeA","stock"].includes(D.id)&&window.innerWidth<=800&&window.scrollTo(0,0),(P.family!=null||P.stock!=null||["stock","makeA","sellA","blueprint","newA"].includes(D.id))&&a(),A()}}),document.addEventListener("keydown",B=>{B.key!=="Escape"||c||oi||d.hidden||document.querySelector("dialog[open]")||(B.preventDefault(),r())});function R(){return!!n.shop.pending.length&&n.shop.stamina>=zh(n.shop)}function I(){oi||!R()||(E(),L())}function L(){let B=n.shop,D=B.pending[0],{id:P,stage:G}=D;c=!0,g=D.type,w[g]=[...D.parts],D.plan&&M.set(g,D.plan);let V=Io(n,D.commission?.orderId),q=(V?lr(V)+" \xB7 ":"")+Wt[g]+" \xB7 "+$r(B).slice(0,5)+" \xB7 "+D.challenges[G].minutes+" min \xB7 "+D.challenges[G].stamina+" stamina";function te(){c=!1,y=f=v=0,x&&(w.forEach(W=>W.fill(0)),M.clear()),a(),A(),window.scrollTo(0,0)}function ne(){c=!1,r()}if(G==="hammer"){ib(D,q,W=>{if(!Lc(n,P,G,zc,W,e))return te();if(B.pending.length)return L();b="Materials spent",te()},ne);return}if(G==="quench"){a(),lb(u,q,D.challenges.quench,o,z=>(Lc(n,P,G,cb,z,e),b=B.pending.length?"Ready to grind":"Materials spent",B.pending.length&&D.plan?_h(D.results.quench.score)+" \xB7 "+b:b),()=>B.pending.length?L():te(),ne);let W=D.plan&&[Mc(g,D.parts,D.plan,D.results.hammer),D.plan.values[1]];t({...Ya(g,D.parts),...D.stamp,wear:.65,drawn:W});return}Vv(B,q,W=>{let z=B.xp;if(!Uv(n,P,W,e))return te();if(B.pending.length)return L();x=!0,b=q+" \xB7 "+B.items[0].name+" \xB7 +"+(B.xp-z)+" XP",te()},ne)}function O(){Hh(n.shop,n.shop.pending[0]?.id,e)}return{open:E,close:T,image:B=>i(B,-1,!0),resume:I,scrap:O,canResume:R,running:()=>c,refresh(){!d.hidden&&!vt("heat")&&A()}}}async function fT(n,e,t,i,r){let s=i===-2,o=s?t.parts.map(M=>M||1):t.parts;Eo(t.f||0,t.m??16,t.initials,t.wear||0,o,t.type,r),wt.position.set(0,0,0),wt.scale.setScalar(1);let a=i===1&&[0,3].includes(t.type);wt.rotation.set(s?0:.18,0,i<0?-.48:a?1.28:-.28,"ZYX"),wt.updateMatrixWorld(!0);let l=new nn;for(let M of wt.children)i>=0&&M.userData.slot!==i&&(M.visible=!1),M.visible&&l.expandByObject(M),s&&!t.parts[M.userData.slot]&&(M.visible=!1);let c=l.getCenter(new H),d=l.getSize(new H),u=s?1280:224,h=s?720:128,p=Math.max(d.x/u,d.y/h)*.59,m=new ri(-u*p,u*p,h*p,-h*p,.1,120);m.position.set(c.x,c.y,50);let x=new qn(u,h,{samples:2});x.texture.colorSpace=pt;let g=new Uint8Array(u*h*4),f=n.getRenderTarget(),y;try{n.setRenderTarget(x),n.render(e,m),y=n.readRenderTargetPixelsAsync(x,0,0,u,h,g)}finally{n.setRenderTarget(f),x.dispose()}await y;let v=document.createElement("canvas");v.width=u,v.height=h;let b=v.getContext("2d"),w=b.createImageData(u,h);for(let M=0;M<h;M++)w.data.set(g.subarray(M*u*4,(M+1)*u*4),(h-M-1)*u*4);if(s)for(let M=0;M<w.data.length;M+=4)w.data[M]=228,w.data[M+1]=201,w.data[M+2]=148;return b.putImageData(w,0,0),v.toDataURL()}function hb(n,e){let t=new Map,i=new Map,r=new Map,s=0,o=!1;async function a(){let l=[...r].sort(([,c],[,d])=>c.slot-d.slot);for(let[c,d]of l){if(!r.delete(c))continue;let u=d.slot===-1,p=(u?"#shop.reading:not([hidden])":"#atelier:not([hidden])")+' img[data-portrait="'+i.get(c)+'"]';if(!document.querySelector(p)||document.querySelector("#anvil, #heat, #grind")){i.delete(c);continue}u?await d.submit():d.submit()}o=r.size>0,o&&requestAnimationFrame(a)}return(l,c=-1,d=!1)=>{let u=c===-2?l.plan?.values:vi(l)?l.finished.values:void 0,h=JSON.stringify([l.type,l.parts,l.wear,l.m,l.initials,l.f,c,u]),p=t.get(h);if(p)return t.delete(h),t.set(h,p),'<img alt="" src="'+p+'">';let m=!d&&c===-1;if(m&&r.has(h)&&(r.get(h).submit(),r.delete(h)),!i.has(h)){let x=++s;i.set(h,x);let g=()=>fT(n,e,l,c,u).then(f=>{t.size>=260&&t.delete(t.keys().next().value),t.set(h,f);for(let y of document.querySelectorAll('img[data-portrait="'+x+'"]'))y.src=f,delete y.dataset.portrait}).catch(f=>console.warn("Weapon portrait unavailable",f)).finally(()=>i.delete(h));m?g():(r.set(h,{submit:g,slot:c}),o||requestAnimationFrame(a),o=!0)}return'<img alt="" data-portrait="'+i.get(h)+'">'}}var fb=`<svg aria-hidden="true" class="defs" xmlns="http://www.w3.org/2000/svg">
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
`;var pb=`:host {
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
`;var wi={Stanburh:[274,423,124,108,11],Oakhaven:[275,734,112,97,8],Eorlstan:[872,133,136,116,1],"Bastards Haven":[518,164,119,101,3],"Ashwold Keep":[759,310,128,106,2],Thorncastel:[1255,381,122,104,5],Dunstanmere:[1025,362,111,94,10],Thornburh:[719,528,118,101,4],Brackenford:[447,603,129,108,6],Acworth:[988,650,159,132,0],Hrafnaburh:[1233,740,116,100,7],Wulfhamstead:[701,754,124,107,9]},Bm=[["Bastards Haven","Stanburh",88,"C449 182 435 235 414 254 S353 267 357 314 S293 367 274 423"],["Stanburh","Brackenford",84,"C312 459 397 413 415 451 S442 470 464 509 Q483 534 447 603"],["Brackenford","Oakhaven",75,"C436 650 406 685 373 709 S313 693 275 734"],["Oakhaven","Wulfhamstead",128,"C298 795 393 795 421 768 S497 741 527 758 S605 797 641 774 Q679 755 701 754"],["Bastards Haven","Eorlstan",100,"C568 160 570 109 627 115 S686 136 714 118 S786 93 810 114 Q842 136 872 133"],["Eorlstan","Ashwold Keep",88,"C853 206 807 195 814 232 S773 274 759 310"],["Bastards Haven","Ashwold Keep",94,"C570 162 586 227 633 222 S671 270 714 281 Q744 291 759 310"],["Bastards Haven","Brackenford",159,"C541 248 511 272 536 318 S555 382 521 413 S499 471 477 497 S455 546 447 603"],["Ashwold Keep","Thornburh",98,"C774 372 709 372 726 422 S694 470 719 528"],["Ashwold Keep","Dunstanmere",89,"C838 328 846 290 885 309 S917 353 956 348 S994 366 1025 362"],["Dunstanmere","Thorncastel",64,"C1073 382 1091 426 1133 407 S1189 393 1255 381"],["Dunstanmere","Acworth",58,"C1020 432 938 394 931 454 S879 524 907 560 S946 607 988 650"],["Thorncastel","Acworth",114,"C1254 435 1200 439 1195 479 S1119 504 1104 553 S1041 620 988 650"],["Brackenford","Thornburh",73,"C495 586 513 529 565 548 S650 499 719 528"],["Thornburh","Acworth",60,"C752 571 766 551 803 558 S838 620 882 624 S936 659 988 650"],["Thornburh","Wulfhamstead",64,"C718 577 661 602 684 651 S677 707 701 754"],["Brackenford","Wulfhamstead",78,"C470 667 537 641 547 681 S593 688 621 720 S666 742 701 754"],["Wulfhamstead","Acworth",68,"C736 747 793 772 820 727 S896 734 930 681 Q957 663 988 650"],["Acworth","Hrafnaburh",61,"C1055 650 1048 703 1102 697 S1154 755 1233 740"]],Ka="Bastards Haven",ks=Object.keys(wi),Nm=new Map(ks.map(n=>[n,[]]));Bm.forEach(([n,e,t],i)=>{Nm.get(n).push({to:e,miles:t,index:i,reverse:!1}),Nm.get(e).push({to:n,miles:t,index:i,reverse:!0})});function mb(n,e){let t=new Set(ks),i=new Map;for(i.set(n,{miles:0,legs:[]});t.size;){let r,s=1/0;for(let a of t){let l=i.get(a)?.miles??1/0;l<s&&(r=a,s=l)}if(!r)break;let o=i.get(r);if(r===e)return o;t.delete(r);for(let a of Nm.get(r)){let l=o.miles+a.miles;l<(i.get(a.to)?.miles??1/0)&&i.set(a.to,{miles:l,legs:[...o.legs,a]})}}throw new Error("Unreachable kingdom: "+e)}var Um={"Bastards Haven":["#531f38","a b e f h g"],Eorlstan:["#4b92d5","b c r d e"],Stanburh:["#9473ca","g h k l m n"],"Ashwold Keep":["#f8ad21","e d i j k h f"],Dunstanmere:["#aa68bc","d r s t u j i"],Thorncastel:["#26ad76","r A B J C s"],Brackenford:["#20a09c","l k j o p q v m"],Thornburh:["#76b849","j u w x p o"],Acworth:["#e2464d","u t s C D E F x w"],Oakhaven:["#e8803c","n m v q G H"],Wulfhamstead:["#daa128","q p x F I G"],Hrafnaburh:["#6465c9","E D C J K I F"]},gb={a:[0,-20],b:[698,-20],c:[1170,-20],d:[931,209],e:[689,203],f:[636,263],g:[-10,226],h:[538,294],i:[888,280],j:[822,423],k:[572,399],l:[445,434],m:[409,628],n:[-10,613],o:[576,501],p:[605,634],q:[496,703],r:[1125,174],s:[1134,493],t:[1027,458],u:[892,480],v:[441,677],w:[828,554],x:[797,641],A:[1596,160],B:[1596,549],C:[1171,620],D:[1150,643],E:[1101,670],F:[889,721],G:[464,1012],H:[-10,1012],I:[1002,1012],J:[1596,601],K:[1596,1012]};function xb(n){let e="http://www.w3.org/2000/svg",t=new Map;function i(r,s){if(r>s)return i(s,r).slice().reverse();let o=r+s;if(!t.has(o)){let l=function([c,d],[u,h]){if(Math.hypot(u-c,h-d)<10)return[[c,d],[u,h]];a=a*16807%2147483647;let p=(a/2147483647-.5)*.28,m=[(c+u)/2+(h-d)*p,(d+h)/2-(u-c)*p];return[...l([c,d],m).slice(0,-1),...l(m,[u,h])]},a=r.charCodeAt(0)*5569+s.charCodeAt(0)*5791;t.set(o,l(gb[r],gb[s]))}return t.get(o)}for(let[r,[s,o]]of Object.entries(Um)){let a=o.split(" "),l=a.flatMap((d,u)=>i(d,a[(u+1)%a.length]).slice(0,-1)),c=document.createElementNS(e,"path");c.setAttribute("d","M"+l.map(d=>d.map(u=>u.toFixed(1)).join(" ")).join("L")+"Z"),c.setAttribute("fill",s),c.style.setProperty("--ink",s),c.dataset.realm=r,n.append(c)}for(let r of t.values()){let s=document.createElementNS(e,"polyline");s.setAttribute("points",r.map(o=>o.join(",")).join(" ")),n.append(s)}}var vb=(n,e)=>{let t="shade"+n.replaceAll(" ",""),i=e?["#54100c","#a72317","#c63c25","#7b1610","#ffdf88","#761d10"]:["#8a4b22","#e7b773","#ffebbe","#cf8943","#633116","#c48d4c"];return`<svg viewBox="0 0 160 45" preserveAspectRatio="none" aria-hidden="true">
 <defs><linearGradient id="${t}" x1="0" x2="0" y1="0" y2="1">
 <stop stop-color="${i[3]}"/><stop offset=".11" stop-color="${i[2]}"/><stop offset=".29" stop-color="${i[e?1:2]}"/><stop offset=".8" stop-color="${i[1]}"/><stop offset="1" stop-color="${i[3]}"/></linearGradient></defs>
 <g stroke="#492610" stroke-width="1.65" stroke-linejoin="round">
 <path fill="${i[5]}" d="M23 14 2 10 8 25 1 40 24 38 28 21ZM137 14 158 10 152 25 159 40 136 38 132 21Z"/>
 <path fill="${i[0]}" d="m12 37 11 6 4-10m121 4-11 6-4-10"/>
 <path fill="url(#${t})" d="M12 5Q80 1 148 5Q143 21 148 37Q83 34 12 37Q17 21 12 5Z"/>
 </g><path d="M15 7Q80 3 145 7M15 35Q80 32 145 35" fill="none" stroke="${i[4]}" stroke-width="1" opacity=".8"/>
 </svg>`};function bb(n,e){let t,i,r=!1,s;function o(h,p,m=.13,x=1.7){if(!r)return;let g=t.currentTime+p;[1,2,3,4].forEach((f,y)=>{let v=t.createOscillator(),b=t.createGain();v.frequency.value=h*f,v.type="sine",b.gain.setValueAtTime(1e-5,g),b.gain.exponentialRampToValueAtTime(m/[1,3,5,12][y],g+.012),b.gain.exponentialRampToValueAtTime(1e-5,g+x/(y*.7+1)),v.connect(b),b.connect(i),v.start(g),v.stop(g+x+.06)})}function a(){[293.66,440].forEach((h,p)=>o(h,p*.14))}function l(){[392,493.88,587.33,784].forEach((h,p)=>o(h,p*.14))}let c=0,d=[[146.83,293.66,440,392,329.63,293.66,220,246.94],[130.81,261.63,329.63,392,523.25,392,329.63,261.63],[98,196,293.66,392,493.88,392,293.66,246.94],[110,220,329.63,440,392,329.63,293.66,220],[146.83,293.66,440,587.33,659.26,587.33,493.88,440],[130.81,261.63,392,523.25,493.88,392,329.63,261.63],[110,220,329.63,392,440,329.63,261.63,246.94],[146.83,220,293.66,369.99,440,293.66,0,0]];function u(){d[c++%d.length].forEach((h,p)=>{h&&o(h,p*.51,p===0?.125:.075,p===0?3.6:2.1)}),s=setTimeout(u,4080)}return n.onclick=async()=>{t||(t=new AudioContext,i=t.createGain(),i.connect(t.destination)),await t.resume(),n.isConnected&&(r=!r,i.gain.setTargetAtTime(r?.75:0,t.currentTime,.045),r?u():clearTimeout(s),e(n,r?"Mute map music":"Play map music",r?"sound":"muted"),n.setAttribute("aria-pressed",String(r)))},{playDeparture:a,playArrival:l,close(){clearTimeout(s),t?.close()}}}function yb(n,{state:e,save:t,close:i,post:r,openPost:s,visitNell:o}){let a=n.attachShadow({mode:"open"});a.innerHTML="<style>"+pb+"</style>"+fb;let l=j=>a.getElementById(j),c=new AbortController,d=(j,xe)=>window.addEventListener(j,xe,{signal:c.signal}),u="http://www.w3.org/2000/svg",h=1586,p=992,m=(j,xe,Ie)=>Math.min(Ie,Math.max(j,xe)),x=j=>j*j*(3-2*j),g=matchMedia("(prefers-reduced-motion: reduce)"),f=l("world"),y=l("viewport"),v=l("traveler"),b=l("journal"),w=j=>'<svg aria-hidden="true"><use href="#'+j+'"/></svg>',M=(j,xe,Ie)=>{j.setAttribute("aria-label",xe),j.querySelector("use").setAttribute("href","#"+Ie)};a.querySelectorAll(".page-border,.framed").forEach(j=>{j.insertAdjacentHTML("beforeend",'<svg class="ornament" aria-hidden="true"><use href="#corner"/></svg>'.repeat(4))});let T=bb(l("audio"),M);xb(l("realms"));let E={},S=[],_=new Set(["Acworth"]),A="Acworth",R=null,I=null,L=j=>mb(A,j);function O(j,xe){S.push({from:A,stops:xe.legs.map(Ie=>Ie.to),miles:xe.miles});for(let Ie of xe.legs)_.add(Ie.to);A=j}let B=e.travel?.destinations,D=Array.isArray(B)?B.filter(j=>ks.includes(j)):[];for(let j of D)O(j,L(j));let P=_i.find(j=>j.patron==="nell"),G=A===P.kingdom&&e.travel?.pendingVisit===A;l("current").textContent=A,l("restLabel").textContent=A===Ka?"Rebel territory":"Current location",v.setAttribute("aria-label","Your horse and wagon in "+A);function V(){e.travel={destinations:D},G&&(e.travel.pendingVisit=A),R&&(e.travel.underway={target:R.dest,progress:R.elapsed/R.duration,paused:R.paused&&!ut}),t()}let q=!1,te=0,ne=(j,xe,Ie)=>{j.style.left=xe/h*100+"%",j.style.top=Ie/p*100+"%"},W=j=>"--pos:"+wi[j][4]%4/3*100+"% "+Math.floor(wi[j][4]/4)*50+"%",z=(j,xe)=>{let Ie=E[j];Ie.classList.toggle("here",xe),Ie.querySelector(".ribbon").innerHTML=vb(j,xe)+"<b>"+j+"</b>",Ie.setAttribute("aria-label",xe?j===P.kingdom?j+", current location. Visit "+P.contact:j+", current location. Open travel journal":"Travel to "+j)};for(let j of ks){let[xe,Ie,He,nt]=wi[j],Ge=E[j]=document.createElement("button");Ge.className="town",Ge.style.cssText="--tw:"+He+"em;--th:"+nt+"em;"+W(j),ne(Ge,xe,Ie),Ge.innerHTML='<span class="town-inner"><span class="sprite"></span><span class="ribbon"></span></span>',j===Ka&&(Ge.classList.add("rebel"),Ge.title="Bastards Haven \xB7 Rebel territory",Ge.querySelector(".town-inner").insertAdjacentHTML("beforeend",`<svg class="rebel-flag" viewBox="0 0 54 47" aria-hidden="true">
   <path d="M4 45V4" stroke="#422714" stroke-width="3"/>
   <circle cx="4" cy="4" r="3" fill="#f4cc70" stroke="#492913"/>
   <path d="M5 6C20 0 31 16 52 7L41 18L50 25Q38 23 32 29C22 29 16 21 5 26Z" fill="#191617" stroke="#d9ae68" stroke-width="1.3"/>
   <path d="M13 10L29 24M14 23L28 11" stroke="#fbe3a8" stroke-width="3"/>
  </svg>`)),z(j,j===A),l("towns").append(Ge),Ge.addEventListener("pointerenter",ft=>{ft.pointerType==="mouse"&&!C.size&&!q&&Pe(j)}),Ge.addEventListener("pointermove",ft=>{ft.pointerType==="mouse"&&!C.size&&!q&&I!==j&&Pe(j)}),Ge.addEventListener("pointerleave",()=>{I===j&&Pe(null)}),Ge.addEventListener("focus",()=>{(Ge.matches(":focus-visible")||document.body.classList.contains("usingPad"))&&!R&&(ke(j),Pe(j))}),Ge.addEventListener("blur",()=>{I===j&&Pe(null)}),Ge.addEventListener("click",ft=>{R||performance.now()<te||ft.detail>1||(j===A&&j===P.kingdom?et():j===A?Ne(!1):ge(j))})}function ee(j,xe){let Ie;for(let He of["dirt","track"])Ie=document.createElementNS(u,"path"),Ie.setAttribute("d",xe),Ie.setAttribute("class",He),j.append(Ie);return Ie}let ie=Bm.map(([j,xe,,Ie])=>{let[He,nt]=wi[j],Ge="M"+He+" "+nt+Ie,ft=ee(l("roads"),Ge);return{a:j,b:xe,d:Ge,line:ft,length:ft.getTotalLength()}});function ye(j){l("highlight").replaceChildren();for(let xe of j?.legs||[])ee(l("highlight"),ie[xe.index].d)}function Pe(j){if(R)return;I&&E[I].classList.remove("over"),I=j===A?null:j,I&&E[I].classList.add("over");let xe=I?L(I):null;ye(xe),l("instruction").textContent=xe?(I===Ka?"Rebel territory":I)+" \xB7 "+xe.miles+" miles":"Select a town to travel"}let we,Se,Ce,X,k=0,de,Y=1,K=0,Z=0,oe,ae={x:0,y:0},N=!0,C=new Map,J,le,F,$=()=>we>=Se*1.17;function he(j,xe,Ie){Y=m(Ie,1,3.5),K=m(j,we-Ce*Y,0),Z=m(xe,Se-(X+k)*Y,0),f.style.transform="translate3d("+K+"px,"+(Z+k*Y)+"px,0) scale("+Y+")",l("out").disabled=Y<=1.001,l("in").disabled=Y>=3.499}function fe(j,xe,Ie,He=300){cancelAnimationFrame(oe);let nt=performance.now(),Ge=K,ft=Z,xn=Y;j=m(j,we-Ce*Ie,0),xe=m(xe,Se-(X+k)*Ie,0);function en(Kt){let cn=He&&!g.matches?x(m((Kt-nt)/He,0,1)):1;he(Ge+(j-Ge)*cn,ft+(xe-ft)*cn,xn+(Ie-xn)*cn),cn<1&&(oe=requestAnimationFrame(en))}en(nt)}function me(j,xe,Ie=Y,He=300){fe(we/2-j*Ce/h*Ie,Se/2-(k+xe*X/p)*Ie,Ie,He)}function ke(j,xe=Y,Ie=300){let[He,nt]=wi[j];me(He+(j==="Eorlstan"||j==="Bastards Haven"?25:0),nt-50,xe,Ie)}function pe(j){let[xe,Ie,,He]=wi[j],nt=de*h/Ce,Ge=de*p/X;return Ie<(He*.8+118)*Ge||j==="Eorlstan"||j==="Bastards Haven"?{x:xe+123*nt,y:Ie-6*Ge}:j==="Thornburh"||j==="Wulfhamstead"?{x:xe-22*nt,y:Ie-He*.8*Ge}:{x:xe,y:Ie-He*.9*Ge}}function Ae(j,xe){ae={x:j,y:xe},ne(v,j,xe)}function Re(){let j=pe(A);Ae(j.x,j.y)}function Te(j=!1){let xe=we?[(we/2-K)*h/(Ce*Y),(Se/2-Z-k*Y)*p/(X*Y)]:null;we=y.clientWidth,Se=y.clientHeight;let Ie=we/Se,He=Ie<.7;k=Ie<1.2?Math.min(61,Math.max(38,Se*.063)):0;let Ge=He?Math.min(Se*1.5,we*2.98):Math.min(Se*1.26,we*1.53);Ce=Math.max(we,Ge,Math.min(860,we*1.81)),X=Math.max(Se,Ce/2.01,530)-k,f.style.setProperty("--topInset",k+"px"),de=Math.min(X/p*1.09,Ce/h*1.13,(X/p+Ce/h)/2),f.style.width=Ce+"px",f.style.height=X+"px",f.style.fontSize=de+"px",f.style.setProperty("--minLabel",Math.min(17,31*de)+"px"),je(),R?R.paused&&Ue(R.elapsed/R.duration):Re(),j&&A!=="Acworth"?ke(A,1,0):j||!xe||Y===1&&A==="Acworth"&&!R?me($()?h/2:He?873:852,480,1,0):me(...xe,Y,0)}function be(j,xe,Ie,He=220){Pe(null);let nt=m(Ie,1,3.5);fe(j-(j-K)*nt/Y,xe-(xe-Z)*nt/Y,nt,He)}function Ke(){N=!0,R?me(ae.x,ae.y-50):ke(A)}l("in").onclick=()=>be(we/2,Se/2,Y*1.33),l("out").onclick=()=>be(we/2,Se/2,Y/1.33),l("center").onclick=Ke,yi.set(a,j=>{if(!j)return;let{rx:xe,ry:Ie,lt:He,rt:nt,dt:Ge}=j;!xe&&!Ie&&!He&&!nt||(R&&(N=!1),cancelAnimationFrame(oe),(He||nt)&&be(we/2,Se/2,Y*Math.exp((nt-He)*Ge),0),(xe||Ie)&&he(K-xe*560*Ge,Z-Ie*560*Ge,Y))}),y.addEventListener("wheel",j=>{if(j.ctrlKey||j.deltaY){j.preventDefault();let xe=j.deltaY*(j.deltaMode?18:1);be(j.clientX,j.clientY,Y*Math.exp(-xe*.002),0),R&&(N=!1)}},{passive:!1}),y.addEventListener("dblclick",j=>{j.target.closest("button")||be(j.clientX,j.clientY,Y>1.5?1:2)});let Ye=(j,xe)=>Math.hypot(j.x-xe.x,j.y-xe.y);function st(){let[j,xe]=C.values();return{x:(j.x+xe.x)/2,y:(j.y+xe.y)/2,d:Math.max(1,Ye(j,xe))}}y.addEventListener("pointerdown",j=>{j.button===0&&(cancelAnimationFrame(oe),C.set(j.pointerId,{x:j.clientX,y:j.clientY}),C.size===1?(F=!1,J={x:j.clientX,y:j.clientY,tx:K,ty:Z}):C.size===2&&(le={...st(),tx:K,ty:Z,zoom:Y},F=!0))}),d("pointermove",j=>{if(j.pointerType==="mouse"&&(q=!1),!C.has(j.pointerId))return;let xe={x:j.clientX,y:j.clientY};if(C.set(j.pointerId,xe),!(!F&&Ye(xe,J)<5))if(F=!0,N=!1,Pe(null),y.classList.add("dragging"),C.size>=2){let{d:Ie,x:He,y:nt}=st(),Ge=le,ft=m(Ge.zoom*Ie/Ge.d,1,3.5);he(He-(Ge.x-Ge.tx)*ft/Ge.zoom,nt-(Ge.y-Ge.ty)*ft/Ge.zoom,ft)}else he(J.tx+xe.x-J.x,J.ty+xe.y-J.y,Y)});function Q(j){C.delete(j.pointerId)&&(C.size===1&&(J={...[...C.values()][0],tx:K,ty:Z}),C.size===0&&y.classList.remove("dragging"),F&&(te=performance.now()+120))}d("pointerup",Q),d("pointercancel",Q),d("resize",()=>Te()),a.addEventListener("keydown",j=>{if(b.open||j.ctrlKey||j.altKey||j.metaKey)return;let xe={ArrowLeft:[95,0],ArrowUp:[0,95],ArrowRight:[-95,0],ArrowDown:[0,-95]};if(j.key in xe){j.preventDefault(),N=!1;let[Ie,He]=xe[j.key];fe(K+Ie,Z+He,Y,110)}(j.key==="+"||j.key==="=")&&l("in").click(),j.key==="-"&&l("out").click(),(j.key==="0"||j.key==="Home")&&(j.preventDefault(),ke(A,1)),j.key===" "&&R&&!j.target.closest("button")&&(j.preventDefault(),De())});let Le;function ge(j,xe){if(R||j===A)return;let Ie=L(j);clearTimeout(Le),Pe(null),ye(Ie),[...l("highlight").querySelectorAll(".track")].forEach((xn,en)=>{Ie.legs[en].reverse&&(xn.style.animationDirection="reverse")}),l("highlight").classList.add("tracing");let He=g.matches?950:Math.min(14500,2200+Ie.miles*36),nt=Number.isFinite(xe?.progress)?m(xe.progress,0,1):0;R={...Ie,dest:j,duration:He,elapsed:nt*He,paused:!1,last:0},N=!0,q=!0,z(A,!1);for(let xn of Object.values(E))xn.disabled=!0;f.classList.add("moving"),l("atRest").hidden=!0,l("onRoad").hidden=!1,l("target").textContent=j,l("via").textContent="Traveling to",l("announce").textContent="Traveling from "+A+" to "+j+", "+Ie.miles+" miles.",v.setAttribute("aria-label","Traveling to "+j),M(l("pauseJourney"),"Pause","pause");let[Ge,ft]=wi[A];(Ge/h*Ce*Y+K<40||Ge/h*Ce*Y+K>we-40||(k+ft/p*X)*Y+Z<60||(k+ft/p*X)*Y+Z>Se-65)&&ke(A,1,0),y.focus({preventScroll:!0}),xe||T.playDeparture(),Ue(nt),xe?.paused?De(!1):R.frame=requestAnimationFrame(_e),xe||V()}function _e(j){if(!R||R.paused)return;R.last&&(R.elapsed+=Math.min(80,j-R.last)),R.last=j;let xe=Math.min(1,R.elapsed/R.duration);Ue(xe),xe>=1?kt():R.frame=requestAnimationFrame(_e)}function Ue(j){let xe=R,Ie=m(460/xe.duration,.035,.12),He=m((j-Ie)/(1-2*Ie),0,1),nt=He*xe.miles,Ge=nt,ft;for(ft of xe.legs){if(Ge<=ft.miles||ft.to===xe.dest)break;Ge-=ft.miles}let xn=m(Ge/ft.miles,0,1),en=ie[ft.index];v.classList.toggle("west",wi[ft.to][0]<wi[ft.reverse?en.b:en.a][0]);let{x:Kt,y:cn}=en.line.getPointAtLength((ft.reverse?1-xn:xn)*en.length);if(j<Ie||j>1-Ie){let ce=pe(j<Ie?A:xe.dest),ue=x(m(Math.min(j,1-j)/Ie,0,1));Kt=ce.x+(Kt-ce.x)*ue,cn=ce.y+(cn-ce.y)*ue}if(g.matches||Ae(Kt,cn),N&&!g.matches){let ce=Kt*Ce/h*Y+K,ue=(k+cn*X/p)*Y+Z,se=Math.min(140*Y,we*.32),Ee=Math.min(118*de*Y+40,Se*.36),Be=Math.min(170,Se*.32),Oe=ce-m(ce,se,we-se),ze=ue-m(ue,Ee,Se-Be);(Oe||ze)&&(cancelAnimationFrame(oe),he(K-Oe,Z-ze,Y))}l("progress").firstElementChild.style.transform="scaleX("+He+")",l("progress").setAttribute("aria-valuenow",Math.round(He*100));let U=Math.max(0,Math.ceil(xe.miles-nt)),re=U+(U===1?" mile left":" miles left");l("miles").textContent!==re&&(l("miles").textContent=re)}function De(j=!0){if(!R)return;R.paused=!R.paused,v.firstElementChild.style.animationPlayState=R.paused?"paused":"running";let xe=R.paused;M(l("pauseJourney"),xe?"Resume":"Pause",xe?"play":"pause"),l("via").textContent=xe?"Paused en route to":"Traveling to",l("highlight").classList.toggle("tracing",!xe),xe?cancelAnimationFrame(R.frame):(R.last=0,R.frame=requestAnimationFrame(_e)),j&&V()}function et(){o(P,E[A],()=>{G&&(G=!1,V())},()=>Pt(P))}function kt(){if(R){cancelAnimationFrame(R.frame),O(R.dest,R),D.push(A),R=null,G=A===P.kingdom,V(),l("highlight").classList.remove("tracing"),ye(null),z(A,!0),f.classList.remove("moving"),v.firstElementChild.style.animationPlayState="running",Re();for(let j of Object.values(E))j.disabled=!1;l("atRest").hidden=!1,l("onRoad").hidden=!0,l("current").textContent=A,l("restLabel").textContent="Arrived in",l("announce").textContent="You have arrived in "+A,v.setAttribute("aria-label","Your horse and wagon in "+A),Le=setTimeout(()=>l("restLabel").textContent=A===Ka?"Rebel territory":"Current location",3e3),(!$()||Y>1||X+k>Se)&&ke(A,Y,380),T.playArrival(),G&&et()}}l("pauseJourney").onclick=()=>De(),l("skipJourney").onclick=kt;function Ht(j){l("townIndex").setAttribute("aria-pressed",String(!j)),l("logIndex").setAttribute("aria-pressed",String(j)),l("summary").textContent=_.size+" of "+ks.length+" kingdoms visited   \xB7   "+S.reduce((Ie,He)=>Ie+He.miles,0)+" miles traveled";let xe=l("journalPage");if(xe.replaceChildren(),j){S.length||(xe.innerHTML='<div class="empty">Your journey begins in '+A+".<br>Choose a town to take to the road.</div>");for(let Ie of S.slice().reverse()){let He=document.createElement("div");He.className="journal-row log",He.innerHTML=w("pin")+'<span class="name">'+[Ie.from,...Ie.stops].join(" \u2192 ")+"</span><small>"+Ie.miles+" mi</small>",xe.append(He)}}else{let Ie=ks.map(He=>({name:He,miles:L(He).miles})).sort((He,nt)=>He.miles-nt.miles);for(let{name:He,miles:nt}of Ie){let Ge=document.createElement("button");Ge.className="journal-row",Ge.style.borderLeft="4px solid "+Um[He][0],Ge.innerHTML='<span class="sprite" style="'+W(He)+'"></span><span class="name">'+He+(He===Ka?'<small class="rebel-note">Rebel territory</small>':"")+"</span><small>"+(nt?nt+" mi":"You are here")+"</small>"+w(nt?"next":"pin"),R&&(Ge.disabled=!0),Ge.setAttribute("aria-label",nt?"Travel to "+He+", "+nt+" miles":"Find "+He),Ge.onclick=()=>{b.close(),nt?ge(He):Ke()},xe.append(Ge)}}xe.scrollTop=0}let ut=!1;function ve(){Pe(null),ut=R&&!R.paused,ut&&De(!1)}function Ne(j){ve(),Ht(j),b.showModal()}function Ve(){ut&&R?.paused&&De(!1),ut=!1}b.addEventListener("close",Ve),b.addEventListener("click",j=>{if(j.target!==b)return;let xe=b.getBoundingClientRect();(j.clientX<xe.left||j.clientX>xe.right||j.clientY<xe.top||j.clientY>xe.bottom)&&b.close()}),l("journalClose").onclick=()=>b.close(),l("journalOpen").onclick=()=>Ne(!0),l("atRest").onclick=()=>Ne(!1),l("townIndex").onclick=()=>Ht(!1),l("logIndex").onclick=()=>Ht(!0);let ht=_i.map(j=>{let xe=document.createElement("button");return xe.className="post-office",xe.dataset.stop=j.id,xe.innerHTML=w("mail"),xe.title=j.name+" \xB7 "+j.contact+" \xB7 Gifts and letters",xe.setAttribute("aria-label",xe.title),xe.onclick=()=>{performance.now()>=te&&Pt(j)},xe.onfocus=()=>{(xe.matches(":focus-visible")||document.body.classList.contains("usingPad"))&&ke(j.kingdom)},l("towns").append(xe),{stop:j,button:xe}});function je(){for(let{stop:j,button:xe}of ht){let[Ie,He,nt,Ge]=wi[j.kingdom];ne(xe,Ie+nt*.39*de*h/Ce,He-Ge*.56*de*p/X)}}function Bt(){for(let{stop:j,button:xe}of ht){let Ie=Kr(e).some(He=>He.regionId===j.id&&He.status!=="answered");xe.classList.toggle("pending",Ie)}}function Pt(j){ve(),s(j)}r.addEventListener("close",()=>{Bt(),Ve()}),l("openGifts").onclick=()=>Pt(_i.find(j=>j.kingdom===A)??_i[0]),l("leaveMap").onclick=i,Bt(),Te(!0),y.focus({preventScroll:!0});let Xt=e.travel?.underway;return G?et():ks.includes(Xt?.target)&&ge(Xt.target,Xt),d("pagehide",()=>{R&&V()}),()=>{c.abort(),clearTimeout(Le),cancelAnimationFrame(oe),T.close(),R&&(cancelAnimationFrame(R.frame),V())}}var Vc=n=>String(n).replaceAll("&","&amp;").replaceAll("<","&lt;"),Bo=n=>"Day "+(1+Math.floor(n/1440))+" \xB7 "+[Math.floor(n/60)%24,Math.floor(n%60)].map(e=>String(e).padStart(2,"0")).join(":"),Qh=n=>"#"+n.id+" "+Vc(n.name);function gT(n,e){let t=(n.shop.shift.deliveries??[]).filter(r=>r.regionId===e).slice(-3).reverse(),i=n.archive.filter(r=>r.regionId===e).slice(0,3);return t.map(r=>{let s=Qt[r.id];return s?`<p>Day ${r.day} \xB7 ${s[0]} received ${r.items?.length?r.items.map(Qh).join(", "):s[3]+(r.id===0?" nails":" horseshoes")}.
      +${s[5]} standing \xB7 +1 trust (now ${n.shop.shift.relations[r.id]})</p>`:""}).join("")+i.map(r=>`<p>${Vc(r.client||r.patronId)} \xB7
    ${Vc(r.title||r.orderId)} delivered here${r.standing!=null?" \xB7 +"+r.standing+" standing \xB7 +"+r.trustGain+" personal trust":""}</p>`).join("")}function _b(n,e,t,i){return e("Regional map & gifts",()=>xT(n,t,i),!0,"regionalMap")}function xT(n,e,t){let i=document.createElement("dialog");i.className="county",i.setAttribute("aria-label","Regional map and gifts");let r=document.createElement("div"),s=document.createElement("dialog");s.className="couriers",s.setAttribute("aria-label","Gifts and correspondence");let o=document.createElement("link");o.rel="stylesheet",o.href="textures/kingdoms/fonts.css",i.append(o,r,s),document.body.append(i),Uc(n)&&e(),i.showModal(),cd(i);let a=_i[0],l=0,c=yb(r,{state:n,save:e,close:()=>i.close(),post:s,visitNell(u,h,p,m){let x=qh(n).length;Oc({speaker:u.contact,portrait:"nell",place:u.name+" market \xB7 "+u.kingdom,heading:"At the knife stall",message:"See how the light catches this edge? A clean finish sells a knife here. Send me a sample and I\u2019ll show it to my customers.",terms:["Dagger \xB7 "+u.taste+" \xB7 "+u.stage+" 70+ when recorded","Gift by courier \xB7 "+u.fee+" silver \xB7 "+u.minutes/60+" hours",_s(n,u.id)+" local standing \xB7 "+x+(x===1?" piece":" pieces")+" available to send"],action:"Gifts & letters",back:"Back to map",confirm(){p(),m()},dismiss:p},h)},openPost(u){a=u,l=0,d(),s.showModal(),s.scrollTop=0}});i.onclose=()=>{c(),i.remove(),t(),document.getElementById("regionalMap")?.focus({preventScroll:!0})};function d(u=""){Uc(n)&&e();let h=a,p=Ha(n.shop),m=Kr(n).slice().reverse(),x=qh(n),g=x.find(_=>_.id===l),f=Bc(n,h),y=Am(n,h),v=y>p?"Next courier accepted "+Bo(y):n.silver<h.fee?"Insufficient silver for this courier.":"",b=m.filter(_=>_.regionId===h.id),w=b.map(_=>`<p><b>${Qh(_.item)} \u2192 ${Vc(_.patronId===h.patron?h.contact:_.patronId)}</b>
      \xB7 ${_.fee} silver<br>${_.status==="answered"?Bo(_.arrival)+" \xB7 \u201C"+Vc(_.reply)+"\u201D"+(_.recognition!=null?" +"+_.recognition+" standing here.":"")+(_.introduction?" +1 standing in "+Yr(_.introduction)?.name+".":""):"En route \xB7 Due "+Bo(_.arrival)}</p>`).join(""),M=m.filter(_=>_.introduction===h.id).map(_=>`<p>${Bo(_.arrival)} \xB7 +1 standing from ${Yr(_.regionId)?.contact}\u2019s recommendation
      after receiving ${Qh(_.item)}.</p>`).join(""),T=g&&Tm(g,h);s.innerHTML=`<div class="countyHead"><h2>Gifts &amp; letters</h2><button data-back>Back to map</button></div>
      <div role="group" aria-label="Destinations">${_i.map(_=>{let A=m.filter(I=>I.regionId===_.id),R=A.filter(I=>I.status!=="answered").length;return`<button data-region="${_.id}" aria-pressed="${_===h}"><b>${_.name}</b> \xB7 ${_.kingdom}
          <span>${_s(n,_.id)} standing${R?" \xB7 "+R+" en route":A.length?" \xB7 "+A.length+" answered":""}</span></button>`}).join("")}</div>
      <div role="status">${u}</div>
      <h3>${h.name}, ${h.kingdom}</h3><p>${h.kind} \xB7 ${_s(n,h.id)} standing</p>
      ${f?`<p><b>${h.contact}</b> \xB7 Trust ${n.trust?.[h.patron]??0} \xB7 Seeks a ${Wt[h.type].toLowerCase()} with ${h.taste}
        (${h.stage} 70+ when recorded). ${b.some(_=>_.recognition)?"Recognises your mark.":""}</p>
        <p>${Bo(p)} \xB7 ${n.silver} silver in hand \xB7 Courier ${h.fee} silver \xB7 Due ${Bo(p+h.minutes)}</p>
        ${x.length?`<label>Send from stock <select><option value="">Choose a piece</option>
          ${x.map(_=>`<option value="${_.id}" ${_===g?"selected":""}>${Qh(_)} \xB7 ${_.value||5} silver</option>`).join("")}</select></label>
          ${g?`<p>${T.good?"Likely welcome":"Poor fit"} \xB7 \u201C${T.reason}\u201D
            <br>Give up ${g.value||5} silver in sale value${n.shop.equipped===g.id?" and unequip this piece":""}.
            Gifts leave stock permanently. No order is promised.</p>
            <button data-send ${v?"disabled":""}>Confirm gift #${g.id} to ${h.contact} \xB7 Pay ${h.fee} silver</button>`:""}`:"<p>No uncommitted finished pieces in stock.</p>"}
        <p>${v}</p>`:`<p>Seek an introduction from ${Yr(h.via)?.contact} in ${Yr(h.via)?.name}.</p>`}
      <h3>Correspondence & deliveries</h3>
      ${M+w+gT(n,h.id)||"<p>No letters or deliveries here yet.</p>"}`,s.querySelector("[data-back]").onclick=()=>s.close(),s.querySelectorAll("[data-region]").forEach(_=>{_.onclick=()=>{a=Yr(_.dataset.region),d(),s.querySelector("[aria-pressed=true]").focus()}});let E=s.querySelector("select");E&&(E.onchange=()=>{l=Number(E.value),d(),s.querySelector("select")?.focus()});let S=s.querySelector("[data-send]");S&&(S.onclick=()=>{let _=Wv(n,g.id,h.id,e);l=0,d(_?"Dispatched to "+h.contact+" \xB7 Due "+Bo(_.arrival):"Dispatch unavailable. Check stock and funds."),s.querySelector("[aria-pressed=true]").focus()})}}function Is(n){let e=new Set;n.traverse(t=>{let{geometry:i,material:r}=t;if(i&&e.add(i),!!r){for(let s of Array.isArray(r)?r:[r])if(!e.has(s)){e.add(s);for(let o of Object.values(s))o instanceof $t&&e.add(o)}}});for(let t of e)t.dispose();n.clear()}var vT=[...ai.slice(0,2).map(n=>[n.count+" "+n.name,...ch.map(e=>Math.round(e*n.price))]),...[3,1,4,2,0].map(n=>[Wt[n],...jn.map((e,t)=>po(n,1,t))])],Fm="data:image/svg+xml;charset=utf-8,"+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="740" height="920" viewBox="0 0 740 920">
<defs><radialGradient id="p"><stop stop-color="#ffe8b9"/><stop offset="1" stop-color="#c39357"/></radialGradient></defs>
<rect width="740" height="920" fill="url(#p)"/><g fill="none" stroke="#702f19"><rect x="20" y="20" width="700" height="880" stroke-width="6"/><rect x="31" y="31" width="678" height="858"/><path d="M65 165H675M65 235H675M65 740H675"/></g>
<g font-family="Georgia,serif" text-anchor="middle" fill="#462514">
<text x="370" y="94" font-size="54" font-weight="bold">Ye Market Rates</text><text x="370" y="139" font-size="31">Ever in demand at River Gate</text>
${[["Goods","Rough","Common","Fine","Master"],...vT].map((n,e)=>n.map((t,i)=>`<text x="${[54,320,440,551,642][i]}" text-anchor="${i?"middle":"start"}" y="${211+e*71}" font-size="${e?33:27}" fill="${e?"#462514":"#782f18"}">${t}</text>`).join("")).join("")}
<text x="370" y="793" font-size="30">Prices in silver \xB7 Tier I \xB7 Masterwork at right</text>
<text x="370" y="846" font-size="29">Sell batches at Production, pieces from Stock.</text></g></svg>`);function bT(n,e){let t=new hn().load(Fm);t.colorSpace=pt;let i=new rt(new un(1.23,1.53),new xt({map:t,color:15258288}));i.rotation.y=Math.PI/2,i.position.set(...e),n.add(i)}function wb(n,e){e&&bT(n,e);let t=(a,l,c,d,u)=>{let h=new rt(a,new io({color:l}));return h.position.set(c,d,u),n.add(h),h},i=new Pi(16764551,1.9,2.25);i.position.set(-3.83,1.81,.34),n.add(i);let r=11700549;for(let a=0;a<5;a++){let l=.49+a*.57;for(let c of[1.52,2.12])t(new Rn(.024,.024,.21,10),r,4.88,c,l).rotation.z=Math.PI/2}let s=(a,l,c,d,u)=>t(new Rn(a,l,c,24),d,-4.55,u,.23);s(.104,.075,.155,10703920,1.01),s(.093,.093,.01,2691081,1.088),t(new wn(.055,.014,8,20),11360563,-4.55,1.02,.119).rotation.y=Math.PI/2,t(new Rn(.227,.18,.048,32),12884321,-4.55,.96,.78),t(new Yn(.144,16,12),12681272,-4.59,1.022,.75).scale.set(.79,.64,1.24),t(new Rn(.106,.106,.07,3),16766081,-4.435,1.02,.83);let o=Array.from({length:3},(a,l)=>{let c=t(new Yn(.026,8,6),16772559,-4.55,1.13,.23);return c.material.transparent=!0,c.material.depthWrite=!1,c});return a=>o.forEach((l,c)=>{let d=(a*.57+c/3)%1;l.position.y=1.13+d*.28,l.position.z=.23+.04*Math.sin(7*d+c),l.scale.set(.6,1+d,.7),l.material.opacity=.21*(1-d)})}function ef(n,e){return n.filter(t=>t.id&&t.parts&&t.type===3===e).sort((t,i)=>i.value-t.value||i.id-t.id).slice(0,5)}function Mb(n,e,t){let i="",r=new Mt;return n.add(r),s=>{let o=ef(s,!1),a=ef(s,!0),l=JSON.stringify([...o,null,...a].map(u=>u&&[u.type,u.parts,u.m,u.initials,u.wear,u.f]));if(i===l)return;i=l,Is(r);let c=new Map;function d(u,h,p){let{frame:m,size:x}=Om(u,e,t,c);m.scale.setScalar(Math.min((p?.65:1.48)/x.x,(p?.36:.49)/x.y)),p?(m.rotation.set(-Math.PI/2,0,Math.PI/2),m.position.set(2.95+h*.39,.96+x.z*m.scale.x/2,2.9)):(m.rotation.set(0,-Math.PI/2,-Math.PI/2,"YXZ"),m.position.set(4.78,1.84,.49+h*.57)),r.add(m)}o.forEach((u,h)=>d(u,h,!1)),a.forEach((u,h)=>d(u,h,!0))}}function Om(n,e,t,i=new Map){t(n.f||0,n.m??16,n.initials||"",n.wear||0,n.parts,n.type);let r=new Mt,s=new Map,o;for(let d of e.children){if(!d.visible)continue;let u=d.clone(),h=d.geometry.attributes.position.version,p=i.get(d.geometry);if((!p||p.version!==h)&&(p={version:h,geometry:d.geometry.clone()},i.set(d.geometry,p)),u.geometry=p.geometry,s.has(d.material))u.material=s.get(d.material);else{if(u.material=d.material.clone(),u.material.uniforms?.wear&&(u.material.uniforms.wear.value=d.material.uniforms.wear.value),d.material.map?.image instanceof HTMLCanvasElement){if(!o){let m=d.material.map.image,x=document.createElement("canvas");x.width=m.width,x.height=m.height,x.getContext("2d").drawImage(m,0,0),o=new ni(x),o.colorSpace=pt}u.material.map=o}s.set(d.material,u.material)}r.add(u)}let a=new nn().setFromObject(r),l=a.getSize(new H);r.position.copy(a.getCenter(new H)).negate();let c=new Mt;return c.add(r),{frame:c,size:l}}var yT=[[0,"I   Gather thy stores","Seek ore and wood at Trade each dawn."],[1,"II   Tend the coals","Visit Refine. Two woods yield three coals."],[4,"III   Reclaim the old","At Smelt, salvage yieldeth metal and designs."],[2,"IV   Earn thy keep","Make nails. Set thy mark at skill five."],[5,"V   Choose each part","Dagger 10 \xB7 Axe 30 \xB7 Mace 50","Polearm 70 \xB7 Sword 12 \xB7 Each tier adds 15."],[6,"VI   Watch the line","Above, a finer piece. Below, a lesser one.","Each piece taketh the full measure of time."],[7,"VII   Bring thy work to market","Sell thy stock or fulfil an order.","At the cot, save thy day and take thy rest."]],_T='<svg xmlns="http://www.w3.org/2000/svg" width="640" height="930" viewBox="0 0 640 930"><defs><radialGradient id="vellum"><stop stop-color="#fae4ae"/><stop offset="1" stop-color="#bc8e53"/></radialGradient></defs><rect width="640" height="930" fill="url(#vellum)"/><g stroke="#6c361e" fill="none"><rect x="17" y="17" width="606" height="896" stroke-width="5"/><rect x="26" y="26" width="588" height="878"/><path d="M60 117H580M60 125H580"/></g><g font-family="Georgia,serif" fill="#432516"><text x="320" y="85" font-weight="bold" text-anchor="middle" font-size="48">Ye Smith\u2019s Calling</text>'+yT.map(([n,e,t,i],r)=>'<g transform="translate(42 '+(164+r*105)+')">'+db(n).replace("<svg ",'<svg y="-16" height="45" ')+'<text x="70" font-size="31" fill="#702c18" font-weight="bold">'+e+'</text><text x="70" y="32" font-size="24">'+t+'</text><text x="70" y="60" font-size="24">'+(i||"")+"</text></g>").join("")+"</g></svg>",zm="data:image/svg+xml;charset=utf-8,"+encodeURIComponent(_T);function Sb(n,e){let t=new hn().load(zm);t.colorSpace=pt;let i=new rt(new un(1.12,1.63),new xt({map:t,color:14272421}));i.rotation.y=Math.PI/2,i.position.set(...e),n.add(i)}var wT=n=>n.replaceAll("&","&amp;").replaceAll("<","&lt;"),Tb=n=>`<svg width="62" height="70" viewBox="0 0 64 74" style="float:left;margin-right:13px" aria-hidden="true">
<ellipse cx="32" cy="37" rx="30" ry="35" fill="#35261d" stroke="#bd9a5e"/>
<clipPath id="frame${n}"><ellipse cx="32" cy="37" rx="29" ry="34"/></clipPath>
<g clip-path="url(#frame${n})"><path fill="${["#956443","#495f56","#88453a","#514665","#43626a"][n]}" d="M0 76Q3 50 26 48L38 47Q61 51 66 76"/>
<path fill="#b07850" d="M18 20L46 21L43 43L32 54L20 44Z"/><path fill="#dca374" d="M31 24L44 25L41 40L34 46L30 38L34 37Z"/>
<path stroke="#40251a" stroke-width="2" d="M21 31l7 1m7 0l6-2M29 42h7"/>
<path fill="${n===1?"#aaa092":"#56321f"}" d="${n<3?"M18 32L26 41L34 39L43 37L39 55L30 59L20 50Z":"M16 18L22 22L17 54L9 57Z"}"/>
<path fill="${["#66372b","#362b22","#915326","#c9b897","#997143"][n]}" d="M12 28L16 ${12+n*2}L36 7L49 17L53 26L32 23Z"/><path stroke="#c5a26a" fill="none" d="M11 28L32 23L54 26M18 51L32 65L46 51"/></g></svg>`;function Ab(n,e,t,i,r,s){let o=n.shop,a=1,l="";function c(){let p=ln(o);return(o.helper?'<hr><small>Mira \xB7 repeated jobs</small><div class="row">'+[1,2,3,4,5,6,7,8,9,10].map(m=>e((m===a?"\u25C6 ":"")+m,()=>{a=m,i(7)},!0,"qty"+m,"link")).join("")+"</div>":"")+ai.map((m,x)=>{if(x===3)return o.helper?e("Mira \xB7 Gather "+a*2+" hardwood \xB7 "+a*m.energy+" stamina \xB7 "+[45,60,30,30][x]*a+" min \xB7 wage included",()=>{pm(o,x,a)&&t("Mira left for the woodlot")},o.energy>=a*m.energy&&!p.debt,"assign3"):"";if(x===2&&!o.helper)return"";let g=x===2?0:2,f=a*m.ore,y=a*m.energy,v=a*(x===2&&Qe(o)>=10?4:m.count),b=x<2?uh(o,x+9,v,m.price/m.count):0,w=o.stock[g]>=f;return"<hr><b>"+m.name+" \xB7 "+(x===2?o.stock[1]:p.goods[x])+' in stock</b><div class="by">'+Lr(pn(o)[x===2?1:x+9])+"</div><p>"+f+(g?" ore":" hardwood")+" of "+o.stock[g]+" \xB7 "+y+" stamina"+(m.price?" \xB7 Base sale "+a*m.price+" silver":"")+"</p>"+(x<2?e("Walk to Forge \u2192 Tools",s,!0,"walkTools"+x):"")+(o.helper?e("Mira \xB7 "+(x===2&&o.helperXP>=100?a*4:a*m.count)+" units \xB7 "+[45,60,30,30][x]*a+" min + queue \xB7 wage included",()=>{pm(o,x,a)&&t("Reserved supplies \xB7 "+m.name+" assigned")},w&&o.energy>=y&&!p.debt,"assign"+x):"")+(x<2?e("Sell "+v+" \xB7 "+b+" silver",()=>{p.goods[x]-=v,n.silver+=b,t("Stock sold")},p.goods[x]>=v,"goods"+x):"")}).join("")}function d(){let p=ln(o);return o.helper?Es(["Staff",Tb(4)+"<b>Mira \xB7 Charcoal burner</b><p>Smithing "+Math.floor(o.helperXP/10)+" \xB7 "+o.helperXP+" XP \xB7 "+o.energy+" stamina \xB7 "+Cc+' silver/day</p><div class="by">At Smithing 10 Mira produces four charcoal per batch.</div>'+(p.debt?e("Pay arrears \xB7 "+p.debt,()=>{n.silver-=p.debt,p.debt=0,t("Wages settled")},n.silver>=p.debt):"")+'<p id="queue">'+Hm(o)+"</p>"+p.queue.map((m,x)=>x?e("Cancel "+(m.name||ai[m.id].name)+" \xB7 Return supplies",()=>{Dv(o,x)&&t("Unstarted job cancelled")},!0,"cancelJob"+x):"").join("")+Pv(o).map((m,x)=>e("Mira \xB7 "+m.name+" \xB7 "+m.inputs.map(([g,f])=>f+" "+Yt[g]).join(" + ")+" \xB7 "+m.energy+" stamina \xB7 "+m.minutes+" min"+(m.min?" \xB7 Smithing "+m.min:""),()=>{Lv(o,m)&&t("Reserved supplies \xB7 "+m.name)},!p.debt&&o.helperXP>=m.min*10&&o.energy>=m.energy&&m.inputs.every(([g,f])=>o.stock[g]>=f),"job"+x)).join("")+'<div class="by">'+p.message+"</div>"],["Production",c()]):"<p>Hire a charcoal burner at Trade for 30 silver and "+Cc+" silver per day.</p>"+c()}function u(p=null,m=e){let x=ln(o);return!p&&!Vi(o).length?"<p>"+(Qe(o)<30?"Customers begin visiting at Smithing 30.":"Renown "+x.rep+" \xB7 "+Ic(o)+". Check back tomorrow.")+"</p>"+e("Plan production \u2192",()=>i(7)):"<small>RIVER GATE \xB7 RENOWN "+x.rep+"</small><p>"+(p?"":Ic(o)+"<br>")+x.message+"</p>"+(p?[p]:Vi(o)).map(g=>{let f=g.id,[y,v,b,w,M,T]=Qt[f],E=Va(o,f),S=f<2?x.goods[f]:E.length,_=g.pay??kc[f]+Math.max(0,x.relations[f])*2;return"<hr>"+Tb(f)+"<b>"+y+"</b><p>"+v+" \xB7 Trust "+x.relations[f]+'</p><p style="clear:both"><i>\u201C'+b+"\u201D</i></p><b>"+Math.min(w,S)+" / "+w+" "+["nails","horseshoes","marked daggers \xB7 Common or better","Swept guard sword \xB7 Common or better"][f]+"</b><p>"+_+" silver \xB7 +"+T+" renown \xB7 +1 trust<br>"+(g.due?"Deliver by end of day "+(g.due-1):M+" days including today")+" \xB7 Late \u22121 trust & renown</p>"+(f<2?'<p class="by">Forge \u2192 Tools \u2192 '+ai[f].name+" \xB7 Keep the batch in stock.</p>":"")+(g.due?m("Deliver from stock"+(f>=2?" \xB7 "+E.slice(0,w).map(A=>"#"+A.id).join(", "):""),()=>t(Uh(n,g)),S>=w,"deliver"+f):m("Accept order",()=>{Nh(o,g)&&t(y+" expects delivery")},!0,"accept"+f)+m("Decline",()=>{x.orders.splice(x.orders.indexOf(g),1),x.relations[f]--,t("Declined \xB7 \u22121 trust")},!0,"decline"+f,"link"))}).join("")+(p?"":e("Production & staff \u2192",()=>i(7)))}function h(){let p=[];try{p=JSON.parse(Ft.getItem(sl)||"[]")}catch{return"<p>Save library unavailable</p>"}function m(y){try{Ft.setItem(sl,JSON.stringify(p)),t(y)}catch{t("Storage full \xB7 save failed")}}function x(y){try{Ft.setItem(Vo,JSON.stringify(y)),history.replaceState({...history.state,restoreCareer:!0},""),n.loading=!0,location.reload()}catch{t("Load failed \xB7 check browser storage")}}function g(y){return{name:y,date:Date.now(),data:{...structuredClone(n),version:Xh}}}let f=ln(o);return Es(["Recovery","<p>Morning at 07:00 \xB7 Stamina restored."+(o.helper?" Mira works during the hours you skip. Wages "+Cc+" silver.":"")+"</p>"+e("Rest until morning",()=>r("Until morning",3,()=>{Cv(n),t("Day "+o.day+" \xB7 Stamina restored"+(f.message?" \xB7 "+f.message:""),"rest")}),!0,"sleep","primary")],["Save & load",e("Save game",()=>{l="save",i(4)},!0,"saveGame")+e("Load game",()=>{l="load",i(4)},!0,"loadGame")+e("Return to workshop",()=>{l="",document.getElementById("shut").click()})+(l==="save"?e("Name a new save\u2026",()=>pv(y=>{let v=p.findIndex(w=>w.name===y),b=()=>{p[v<0?p.length:v]=g(y),m("Game saved")};v<0?b():gn("Overwrite "+y+"?",b)}),!0,"newSave"):"")+(l?p.map((y,v)=>{let b=y.data.shop;return"<hr><b>"+wT(y.name)+"</b><p>"+new Date(y.date).toLocaleString()+"<br>Day "+b.day+" \xB7 "+$r(b)+"<br>Smithing "+Qe(b)+" \xB7 "+y.data.silver+" silver \xB7 Renown "+b.shift.rep+"<br>"+(b.shift.tools?"Improved":"Rented")+" bench \xB7 "+(b.helper?"Staff employed":"Solo")+"</p>"+e(l==="save"?"Overwrite":"Load",()=>gn((l==="save"?"Overwrite ":"Restore and replace current progress with ")+y.name+"?",()=>{l==="save"?(p[v]=g(y.name),m("Overwritten")):x(y.data)}),!0,"slot"+v)+e("Delete",()=>gn("Delete "+y.name+"?",()=>{p.splice(v,1),m("Deleted")}),!0,"delete"+v,"link")}).join("")||"<p>No named saves yet.</p>":"")])}return{staff:d,orders:u,bed:h}}var Hm=n=>n.shift.queue.length?"Finish \xB7 "+or(n,Math.ceil(n.shift.queue.reduce((e,t)=>e+t.left,0)),!0)+" \xB7 "+n.shift.queue.map((e,t)=>(t?"Next":"Working")+" \xB7 "+(e.name||ai[e.id].name)).join(" / "):"Available for work";function MT(n){let e=n.createBuffer(1,Math.ceil(n.sampleRate*.32),n.sampleRate),t=e.getChannelData(0),i=.075+Math.random()*.035,r=0,s=0,o=0,a=0,l=0,c=m=>1-Math.exp(-Math.PI*2*m/n.sampleRate),d=c(174+Math.random()*68),u=c(126),h=c(470+Math.random()*100);for(let m=0;m<t.length;m++){let x=m/n.sampleRate,g=Math.random()*2-1;r+=(g-r)*d,s+=(r-s)*u,o+=(g-o)*h,a+=(o-a)*h;let f=(1-Math.exp(-x*74))*Math.exp(-x*17),y=Math.exp(-(((x-i)/.054)**2)),v=Math.min(1,x/.01,(t.length-m-1)/(.045*n.sampleRate));t[m]=v*(s*(f*2.5+.48*y)+(a-r)*(.19*y+.34*f)),l=Math.max(l,Math.abs(t[m]))}let p=(.0285+Math.random()*.006)/l;for(let m=0;m<t.length;m++)t[m]*=p;return e}function Eb(n,e,t){let i,r,s,o=0,a=0,l,c,d,u,h=18,p=9,m=[],x,g,f=6;function y(){if(!n()||!window.AudioContext)return;if(i){i.state==="suspended"&&i.resume();return}i=new AudioContext;let M=i.createBuffer(1,i.sampleRate*7,i.sampleRate),T=M.getChannelData(0),E=i.createBuffer(1,M.length,i.sampleRate),S=E.getChannelData(0),_=0,A=0;for(let P=0;P<T.length;P++){let G=Math.random()*2-1;Math.random()<69e-6&&(A=.25+Math.random()*.62),A*=.993,_=_*.975+G*.025,S[P]=_,T[P]=G*(.011+A)}l=i.createStereoPanner(),l.connect(i.destination),c=i.createStereoPanner(),c.connect(i.destination);function R(P,G=l){let V=i.createBufferSource();V.buffer=P,V.loop=!0;let q=i.createGain();return q.gain.value=0,V.connect(q),q.connect(G),V.start(),q}r=R(M),s=R(E);async function I(){try{let P=await fetch("audio/birds.mp3",{signal:t});if(!P.ok)return;let G=await i.decodeAudioData(await P.arrayBuffer());t.aborted||(u=R(G,i.destination))}catch{}}I();let L=i.createBiquadFilter();L.type="lowpass",L.frequency.value=510,L.Q.value=1.4,L.connect(c),d=R(E,L);for(let P=0;P<10;P++)m.push(MT(i));x=i.createGain(),x.gain.value=0,x.connect(c),g=i.createBuffer(1,i.sampleRate,i.sampleRate);let O=g.getChannelData(0),B=0,D=0;for(let P=0;P<O.length;P++){let G=P/i.sampleRate,V=G<.49?G:G-.49,q=(G<.49?107:91)+32*Math.sin(V*10)-48*V+3*Math.sin(94*V);B+=Math.PI*2*q/i.sampleRate,D=.81*D+.19*(Math.random()*2-1);let te=Math.sin(Math.PI*Math.min(1,V/.34))**2,ne=.13*Math.sin(B*2)+.21*Math.sin(B*4)+.08*Math.sin(B*5);O[P]=te*(ne*(.36+.64*Math.max(0,Math.sin(B)))+D*.34)}}function v(M=0,T=0,E=0){if(u){let S=n()&&!document.hidden?E:0;u.gain.setTargetAtTime(S,i.currentTime,S?.35:.04)}i&&(!M||!n()||document.hidden)&&d.gain.setTargetAtTime(0,i.currentTime,.08),i&&s.gain.setTargetAtTime(n()&&!document.hidden?T:0,i.currentTime,.11),i&&(!M||!n()||document.hidden)&&x.gain.setTargetAtTime(0,i.currentTime,.04),i&&r.gain.setTargetAtTime(n()&&!document.hidden?M:0,i.currentTime,.065)}document.addEventListener("visibilitychange",()=>v(),{signal:t}),t.addEventListener("abort",()=>{i?.close()},{once:!0});function b(M,T,E,S){if(!i)return;let[_,A]=e.hearth,[R,I]=e.street,L=Math.hypot(_-T,A-E);if(v(.045+.38/(1+L),.064*Math.max(0,Math.min(1,(3.4-L)/1.8))**2,.042+.078*Math.max(0,Math.min(1,(L-3)/7))),!n()||document.hidden)return;let O=i.currentTime;function B(G,V,q){G.pan.setTargetAtTime(.81*(V*Math.cos(S)-q*Math.sin(S))/Math.max(1,Math.hypot(V,q)),O,.12)}if(B(l,_-T,A-E),B(c,R-T,I-E),d.gain.setTargetAtTime((.016+.008*Math.sin(O*.48)+.005*Math.sin(O*.79))/(1+.13*Math.hypot(R-T,I-E)),O,.32),O>h){for(let[G,V,q]of[[246,.18,3],[493,.14,2.3],[589,.073,1.6],[1011,.045,.7]]){let te=i.createOscillator(),ne=i.createGain();te.frequency.value=G,ne.gain.setValueAtTime(0,O),ne.gain.linearRampToValueAtTime(V,O+.022),ne.gain.exponentialRampToValueAtTime(1e-4,O+q),te.connect(ne),ne.connect(x),te.start(O),te.stop(O+q)}h=O+62+Math.random()*48}if(O>p){let G=i.createOscillator(),V=i.createGain();G.type="triangle",G.frequency.setValueAtTime(172,O),G.frequency.exponentialRampToValueAtTime(99+Math.random()*28,O+.41),V.gain.setValueAtTime(0,O),V.gain.linearRampToValueAtTime(.045,O+.11),V.gain.linearRampToValueAtTime(0,O+.49),G.connect(V),V.connect(r),G.start(),G.stop(O+.51),p=O+15+Math.random()*27}if(x.gain.setTargetAtTime(Math.max(.004,Math.min(.051,(L-4)*.006)),i.currentTime,.16),i.currentTime>=f&&L>7.5){let G=i.createBufferSource();G.buffer=g,G.playbackRate.value=.79+Math.random()*.29,G.connect(x),G.start(),f=i.currentTime+23+Math.random()*26}if(!M||O<o)return;let D=i.createBufferSource(),P=i.createStereoPanner();P.pan.value=a%2?.11:-.11,D.buffer=m[a++%m.length],D.playbackRate.value=.94+.1*Math.random(),D.connect(P).connect(i.destination),D.start(),o=O+.2}function w(M,T,E=!1){if(y(),!i||!n())return;let S=i.createBuffer(1,Math.ceil(i.sampleRate*.35),i.sampleRate),_=S.getChannelData(0),A=0;for(let I=0;I<_.length;I++){let L=I/i.sampleRate;A+=.23*(Math.random()*2-1-A);let O=Math.sin((104-T*11)*6.28*L+3*(1-Math.exp(-80*L)));_[I]=M?(O*.22+A*.45)*Math.exp(-21*L):A*.18*Math.sin(L*9)**2}let R=i.createBufferSource();if(R.buffer=S,R.playbackRate.value=1.1-T*.1,R.connect(i.destination),R.start(),E)for(let[I,L]of[392,493.88,587.33].entries()){let O=i.createOscillator(),B=i.createGain(),D=i.currentTime+.09+I*.08;O.frequency.value=L,B.gain.setValueAtTime(0,D),B.gain.linearRampToValueAtTime(.042,D+.012),B.gain.exponentialRampToValueAtTime(1e-4,D+.7),O.connect(B).connect(i.destination),O.start(D),O.stop(D+.71)}}return{start:y,volume:v,update:b,trial:w}}var Jn=[{id:"refine",name:"Refine",panel:0,visit:"visit0"},{id:"smelt",name:"Smelt",panel:1,visit:"visit1"},{id:"trade",name:"Trade",panel:2,visit:"visit2"},{id:"forge",name:"Forge",panel:3,visit:"visit3"},{id:"rest",name:"Rest",panel:4,visit:"visit4"},{id:"poster",name:"Guild poster",panel:9,visit:"visitPoster"},{id:"market",name:"Market rates",panel:10,visit:"visitMarket"},{id:"food",name:"Coffee & food",panel:11,visit:"visitFood"},{id:"display",name:"Display",panel:12,visit:"visitDisplay"},{id:"knight",name:"Straw knight",panel:null,visit:"visitKnight"}];var Wc={speed:1.9,frame:.42},qc=(n,e)=>Math.hypot(e.x-n.x,e.z-n.z),Za=(n,e,t)=>({x:n.x+(e.x-n.x)*t,z:n.z+(e.z-n.z)*t}),Rb=(n,e,[t,i,r,s])=>n>t&&n<i&&e>r&&e<s;function Cb({x:n,z:e},t,i,[r,s,o,a]){if(!t&&(n<=r||n>=s)||!i&&(e<=o||e>=a))return;let l=Math.max(t?((t>0?r:s)-n)/t:-1/0,i?((i>0?o:a)-e)/i:-1/0),c=Math.min(t?((t>0?s:r)-n)/t:1/0,i?((i>0?a:o)-e)/i:1/0);if(l<c&&l<1&&c>0)return{enter:l,exit:c}}function Ib({floor:n,obstacles:e,equipment:t}){let i=[...e];for(let c of Object.values(t))c?.obstacle&&i.push(c.obstacle);let r=i.map(([c,d,u,h])=>[c-.22,d+.22,u-.22,h+.22]);function s(c,d){return n.some(u=>Rb(c,d,u))&&!r.some(u=>Rb(c,d,u))}function o({x:c,z:d}){let u=0;for(let[m,x,g,f]of n)u=Math.max(u,Math.min(c-m,x-c,d-g,f-d));for(let[m,x,g,f]of r)u=Math.min(u,Math.max(m-c,c-x,g-d,d-f));let h=.018,p=u-Wc.speed*Wc.frame-h;return h*Math.max(0,Math.min(1,p/.25))}function a(c,d){let u=d.x-c.x,h=d.z-c.z,p=Math.min(c.x,d.x),m=Math.max(c.x,d.x),x=Math.min(c.z,d.z),g=Math.max(c.z,d.z);for(let y of r)if(!(m<=y[0]||p>=y[1]||g<=y[2]||x>=y[3])&&Cb(c,u,h,y))return!1;for(let y of n)if(p>y[0]&&m<y[1]&&x>y[2]&&g<y[3])return!0;let f=0;for(;;){let y=f;for(let v of n){let b=Cb(c,u,h,v);if(b&&b.enter<f&&b.exit>f&&(f=b.exit),f>1)return!0}if(f===y)return!1}}function l(c,d,u,h){if(!s(c,d)||!s(u,h))return[];let p={x:c,z:d},m={x:u,z:h};if(a(p,m))return[m];let x=.16,g=Math.max(...n.map(b=>b[1]))-Math.min(...n.map(b=>b[0])),f=Math.ceil(g/x)+1,y=[{x:c,z:d,id:0,prev:null}],v=new Set([0]);for(let b=0;b<y.length;b++){let w=y[b];if(qc(w,m)<.5&&a(w,m)){let M=[m];for(let T=w;T.prev;T=T.prev)M.push({x:T.x,z:T.z});return M.push(p),ST(M.reverse(),a)}for(let M=-1;M<=1;M++)for(let T=-1;T<=1;T++){let E=w.id+M+T*f;if(v.has(E))continue;let S={x:w.x+x*M,z:w.z+x*T,id:E,prev:w};a(w,S)&&(v.add(E),y.push(S))}}return[]}return{free:s,clear:a,swayRadius:o,route:l}}function ST(n,e){let t=[n[0]];for(let r=0;r<n.length-1;){let s=n.length-1;for(;s>r+1&&!e(n[r],n[s]);)s--;t.push(n[s]),r=s}let i=[];for(let r=1;r<t.length-1;r++){let s=t[r-1],o=t[r],a=t[r+1],l=qc(s,o),c=qc(o,a),d=Math.min(.75,l*.45,c*.45),u=[o];for(;d>=.04;d/=2){let h=Za(o,s,d/l),p=Za(o,a,d/c),m=[h];for(let x of[.25,.5,.75])m.push(Za(Za(h,o,x),Za(o,p,x),x));if(m.push(p),m.every((x,g)=>!g||e(m[g-1],x))){u=m;break}}i.push(...u)}return i.push(t[t.length-1]),i}function kb(n,e,t,i){let r=n,s=0,o=0;for(let a of e){let l=qc(r,a),c=t-s,d=c<l?Za(r,a,c/l):a;if(o&&i&&!i(n,d)||(r=d,s+=Math.min(c,l),c<l))break;o++}return{position:r,travelled:s,passed:o}}function Pb(n,e,t){let i=e.slice(),r={x:n.x,z:n.z},s=0,o=i.reduce((a,l,c)=>a+qc(c?i[c-1]:r,l),0);return a=>{s=Math.min(Wc.speed,s+a*6,.55+o*2.6);let{position:l,travelled:c,passed:d}=kb(r,i,s*a,t);r=l,d&&i.splice(0,d),o=i.length?Math.max(0,o-c):0;let u=kb(r,i,1.35).position;return{position:r,travelled:c,ahead:u,remaining:o,arrived:!i.length}}}function Lb(n,e,t,i,r,s,o,a,l,c,d){let{spawn:u,equipment:h}=n,{swayRadius:p,clear:m,route:x}=Ib(n),g=Jn.map(ve=>h[ve.id]),f=new AbortController,{signal:y}=f,v=new ResizeObserver(me);e.innerHTML='<canvas id="walkCanvas" tabindex="0" aria-label="First-person workshop"></canvas><div class="edges"></div><div id="aim"></div><div id="stick"><div></div></div><div id="places"></div><button id="use"></button>';let b=ve=>document.getElementById(ve),w=b("walkCanvas"),M=b("use"),T=b("stick"),E=new Map,S=new ResizeObserver(ve=>{for(let Ne of ve)Ne.borderBoxSize[0]?.inlineSize&&E.set(Ne.target,Ne.borderBoxSize[0].inlineSize);oe=!0}),_=Jn.map(({name:ve},Ne)=>{if(!g[Ne])return null;let Ve=document.createElement("button");return Ve.className="pin",Ve.id="walk"+Ne,Ve.textContent=ve,Ve.onclick=()=>Ye(Ne),b("places").append(Ve),S.observe(Ve),Ve}),A,R,I,L,O,B,D=document.querySelector("#scene").getContext("webgl2"),P=D?.getExtension("WEBGL_debug_renderer_info"),G=lh(),V=!1,q,te=P&&/swiftshader|llvmpipe|software/i.test(D.getParameter(P.UNMASKED_RENDERER_WEBGL)),ne=G==="low"||G==="auto"&&te,W=new H(...u.position),z=new H,ee=0,ie=u.yaw,ye=u.pitch,Pe=0,we=0,Se=.5,Ce=0,X=-1,k,de=0,Y=0,K=null,Z=!1,oe=!0,ae=!1,N=0,C=0,J=!1,le=new Set,F=(ve,Ne,Ve)=>Math.min(Ve,Math.max(Ne,ve)),$=Eb(o,n.sounds,y);function he(ve){ve?.target instanceof Element&&ve.target.closest("#sound,#guideSound")||(pi(),Z&&i()&&$.start())}document.addEventListener("pointerdown",he,{signal:y}),document.addEventListener("keydown",he,{signal:y}),b("sound").addEventListener("click",()=>{Z&&$.start(),$.volume()},{signal:y});let fe=new Me;function me(){if(!I)return;let ve=w.clientWidth,Ne=w.clientHeight;if(!ve||!Ne)return;let ht=Math.min(devicePixelRatio,1.55,Math.sqrt((ne?te?24e4:61e4:V?33e5:165e4)/(ve*Ne)));I.getSize(fe),!(fe.x===ve&&fe.y===Ne&&I.getPixelRatio()===ht&&R.aspect===ve/Ne)&&(R.aspect=ve/Ne,R.fov=F(89-17*ve/Ne,56,82),R.updateProjectionMatrix(),I.setDrawingBufferSize(ve,Ne,ht),oe=!0)}function ke(){A=new Ks,R=new Jt(64,1,.038,78),I=new ka({canvas:w,antialias:!ne,powerPreference:"high-performance"});let ve=I.extensions.has("EXT_color_buffer_float");V=!!(ve&&!ne&&(G==="high"||G==="auto"&&!matchMedia("(pointer: coarse)").matches)),ve&&!ne&&(L=Z1(I),A.environment=L.texture,A.environmentIntensity=.22),q=V?j1(I,R):Ne=>I.render(Ne,R),O=n.mount({scene:A,camera:R,root:e,software:ne,equipment:h,signal:y,sword:a,style:l,player:c,sound:$.trial,save:d}),B=O.trial,v.observe(w),me()}async function pe(){let ve=nh,Ne=new Promise(ht=>{let je=ve.onLoad;ve.onLoad=()=>{ve.onLoad=je,je?.(),ht()},ve.itemStart(n.id),ve.itemEnd(n.id)}),Ve=["binding","metalwork","stores"].map(ht=>{let je=new Image;return je.src="textures/guild/"+ht+".webp",je.decode().catch(()=>{})});await Promise.all([Ne,document.fonts.ready,...Ve]),me(),R.position.copy(W),De(performance.now()),await new Promise(requestAnimationFrame)}function Ae(){k=void 0,oe=!0}function Re(){Ae(),N=C=0,be=0,e.classList.remove("steering"),le.clear(),K=null,de=Y=0,T.firstElementChild.style.transform=""}let Te=!1,be=0;function Ke(){!Te&&!r()&&!B?.active&&!k&&!document.pointerLockElement&&w.requestPointerLock?.()?.catch?.(()=>{})}function Ye(ve,Ne){let Ve=g[ve];if(!Z||!Ve)return;s(),Re();let[ht,je]=Ve.stand,Bt=x(W.x,W.z,ht,je);Bt.length&&(k={station:ve,itemId:Ne,advance:Pb(W,Bt,m)})}function st(ve,Ne){if(Re(),document.pointerLockElement===w&&document.exitPointerLock(),ve===-1)return t(-1);let Ve=g[ve];if(Ve){if(Jn[ve].id==="knight"){if(!B||!c())return;W.set(Ve.stand[0],u.position[1],Ve.stand[1]),ie=0,ye=-.18,oe=!0,B.enter(Ne);return}t(Jn[ve].panel)}}function Q(ve,Ne){!Z||!i()||r()||B?.active||(Ae(),ie-=ve*.0036,ye=F(ye-Ne*.0036,-1.24,1.27),oe=!0)}function Le(){X!==-1&&st(X)}M.onclick=Le;function ge(){X=-1;let ve=1/0,Ne=w.clientWidth,Ve=w.clientHeight;for(let je=0;je<g.length;je++){let Bt=g[je],Pt=_[je];if(!Bt||!Pt)continue;if(Jn[je].id==="knight"&&!c()){Pt.hidden=!0;continue}let[Xt,j,xe]=Bt.at,Ie=Math.hypot(Xt-W.x,xe-W.z);z.set(Xt,j,xe).project(R);let He=ut(je),nt=Math.abs(z.x)+Ie*.13;if(He&&z.z<1&&Math.abs(z.x)<1.18&&nt<ve&&(X=je,ve=nt),Pt.hidden=W.z>(Bt.maxZ??1/0)||W.z<(Bt.minZ??-1/0)||z.z>1||z.z<0||Math.abs(z.x)>.94||z.y>.84||z.y<-.88||!!k,!Pt.hidden){let Ge=(E.get(Pt)??84)/2+6;Pt.style.left=F((z.x+1)*Ne/2,Ge,Ne-Ge)+"px",Pt.style.top=F((1-z.y)*Ve/2,70,Ve-96)+"px"}}X>=0&&(_[X].hidden=!0);let ht=_.filter(je=>!!je&&!je.hidden);for(let je=0;je<ht.length;je++)for(let Bt=0;Bt<je;Bt++){let Pt=ht[je],Xt=ht[Bt],j=((E.get(Pt)??100)+(E.get(Xt)??100))/2+6;Math.abs(parseFloat(Pt.style.left)-parseFloat(Xt.style.left))<j&&Math.abs(parseFloat(Pt.style.top)-parseFloat(Xt.style.top))<43&&(Pt.style.top=parseFloat(Xt.style.top)+46+"px")}if(M.hidden=!k&&X<0,!M.hidden){let je=k?"Walking to "+Jn[k.station].name+"\u2026":(J?"A  \xB7  ":"E  \xB7  ")+Jn[X].name;M.textContent!==je&&(M.textContent=je)}M.disabled!==!!k&&(M.disabled=!!k)}function _e(ve,Ne=1){if(!ve){J&&(N=C=0,J=!1,oe=!0);return}if(!Z||!i()||r())return;let{press:Ve,lx:ht,ly:je,rx:Bt,ry:Pt,dt:Xt,lt:j}=ve;if(J||(J=!0,be=0,oe=!0,he()),N=ht,C=je,B?.active){Ve==="b"&&(Re(),B.leave(),oe=!0),(Ve==="x"||Ve==="y"||Ve==="rt")&&B.swing(Ve==="x"?0:Ve==="y"?1:2),(Ve==="rb"||Ve==="lb")&&e.querySelector("#cycle:not([hidden])")?.click();return}if(ht||je||Bt||Pt){Ae();let xe=Xt*Ne*(j?.35:1);(Bt||Pt)&&Q(Bt*xe*580,Pt*xe*420)}Ve==="rs"&&(ye=u.pitch,oe=!0),Ve==="up"&&e.classList.toggle("quiet"),Ve==="b"&&(Re(),oe=!0),Ve==="y"&&st(-1),Ve==="x"&&(et(),t(5)),!k&&(Ve==="a"||Ve==="rt")&&Le()}function Ue(ve){if(!Z)return;if(we=requestAnimationFrame(Ue),!i()){ae||(Re(),$.volume(),ae=!0),Pe=ve;return}ae&&(ae=!1,oe=!0,Pe=ve);let Ne=Math.max(0,Math.min(k?Wc.frame:.12,(ve-Pe)/1e3));Pe=ve;let Ve=ft=>Number(le.has(ft)),ht=Ve("d")-Ve("a")+de+N,je=Ve("s")-Ve("w")+Y+C,Bt=W.x,Pt=W.z,Xt=!1,j=!1,xe=0;if(ne&&!be&&!B?.active&&!oe&&!k&&!le.size&&!de&&!Y&&!N&&!C&&ve-ee<(r()?1500:160))return;if(ee=ve,B?.active&&h.knight){ht+=Ve("arrowright")-Ve("arrowleft"),je+=Ve("arrowdown")-Ve("arrowup");let ft=Ne*1.35/Math.max(1,Math.hypot(ht,je)),[xn,,en]=h.knight.at,Kt=F(Math.hypot(W.x-xn,W.z-en)+je*ft,1.41,3.25);ie=F(ie+ht*ft/Kt,-.78,.78),W.x=xn+Kt*Math.sin(ie),W.z=en+Kt*Math.cos(ie),ye=-Math.atan2(.29,Kt),Xt=!!(ht||je)}else if(!r()){let ft=Ve("arrowright")-Ve("arrowleft"),xn=Ve("arrowdown")-Ve("arrowup");if((ft||xn||be)&&Q((ft+be)*Ne*500,xn*Ne*400),k){let{at:[en,,Kt],tilt:cn=-.26}=g[k.station],{position:U,travelled:re,ahead:ce,remaining:ue,arrived:se}=k.advance(Ne);W.x=U.x,W.z=U.z,xe=re;let Ee=F(1-ue/1.8,0,1),Be=Math.atan2(W.x-en,W.z-Kt),Oe=se?Be:Math.atan2(W.x-ce.x,W.z-ce.z),ze=Ze=>Math.atan2(Math.sin(Ze),Math.cos(Ze)),it=Oe+ze(Be-Oe)*Ee,tt=1-Math.exp(-Ne*6);ie+=ze(it-ie)*tt,ye+=(-.12+(cn+.12)*Ee-ye)*tt,Xt=!0,j=se}else if(ht||je){let en=Ne*2.35/Math.max(1,Math.hypot(ht,je)),Kt=W.x+(ht*Math.cos(ie)+je*Math.sin(ie))*en,cn=W.z+(je*Math.cos(ie)-ht*Math.sin(ie))*en;m(W,{x:Kt,z:cn})?(W.x=Kt,W.z=cn):m(W,{x:Kt,z:W.z})?W.x=Kt:m(W,{x:W.x,z:cn})&&(W.z=cn),Xt=!0}}let Ie=xe||Math.hypot(W.x-Bt,W.z-Pt),He=Math.floor(Se);Se+=Ie/.84;let nt=Math.floor(Se)>He;Ce+=((Ie>0?1:0)-Ce)*(1-Math.exp(-Ne*12));let Ge=p(W)*Math.sin(Se*Math.PI)*Ce;R.position.copy(W),R.position.x+=Ge*Math.cos(ie),R.position.z-=Ge*Math.sin(ie),R.position.y-=.024*Math.cos(Se*2*Math.PI)*Ce,De(ve,Xt,j,nt)}function De(ve,Ne=!1,Ve=!1,ht=!1){R.rotation.set(ye,ie,0,"YXZ"),R.updateMatrixWorld(),(Ne||oe)&&(ge(),oe=!1),Ve&&k&&st(k.station,k.itemId),$.update(ht,W.x,W.z,ie),O.update(ve),q(A)}document.addEventListener("keydown",ve=>{if(ve.key==="Alt"&&Z&&i()&&!r()&&!B?.active){if(ve.preventDefault(),ve.repeat)return;Te=!Te,be=0,e.classList.toggle("steering",!Te),Te?document.pointerLockElement===w&&document.exitPointerLock():Ke();return}if(ve.defaultPrevented||document.getElementById("working")||!Z||!i()||ve.altKey||ve.ctrlKey||ve.metaKey)return;let Ne=ve.key.toLowerCase(),Ve=["w","a","s","d","arrowleft","arrowright","arrowup","arrowdown"].includes(Ne);if(B?.active){Ne==="escape"&&(Re(),B.leave(),oe=!0),Ve&&(ve.preventDefault(),le.add(Ne));let ht=[" ","r","f"].indexOf(Ne);ht>=0&&(ve.preventDefault(),ve.repeat||B.swing(ht));return}if(Ne==="h"&&!ve.repeat&&!r()){e.classList.toggle("quiet");return}if(Ne==="j"&&!r()&&!ve.repeat){st(-1);return}if(Ne==="escape"){Re(),s();return}r()||["INPUT","SELECT"].includes(ve.target.tagName)||(Ne==="e"&&!ve.repeat&&!k&&X>=0&&Le(),Ve&&(ve.preventDefault(),le.add(Ne),Ae()))},{signal:y}),window.addEventListener("keyup",ve=>le.delete(ve.key.toLowerCase()),{signal:y}),window.addEventListener("blur",Re,{signal:y}),w.oncontextmenu=ve=>{B?.active&&ve.preventDefault()},w.onpointerdown=ve=>{if(B?.active){B.swing(ve.button===2?1:ve.button===1?2:0);return}if(r()){s();return}ve.pointerType==="mouse"&&Ke(),w.focus(),w.setPointerCapture(ve.pointerId),K={id:ve.pointerId,x:ve.clientX,y:ve.clientY}},e.onpointermove=ve=>{if(document.pointerLockElement!==w){if(ve.pointerType==="mouse"){let Ne=!Te&&!ve.altKey&&!k&&Z&&i()&&!r()&&!B?.active;e.classList.toggle("steering",Ne),be=Ne?ve.clientX<=4?-1:ve.clientX>=innerWidth-5?1:0:0,Ne&&Q(ve.movementX,ve.movementY);return}K?.id===ve.pointerId&&(Q(ve.clientX-K.x,ve.clientY-K.y),K.x=ve.clientX,K.y=ve.clientY)}},e.onpointerleave=()=>{be=0,e.classList.remove("steering")},w.onlostpointercapture=()=>K=null,w.ondblclick=Ke,document.addEventListener("pointerlockchange",()=>{be=0,document.pointerLockElement===w&&(Te||r()||!i()||!Z)&&document.exitPointerLock()},{signal:y}),document.addEventListener("mousemove",ve=>{!Te&&document.pointerLockElement===w&&!k&&!ve.altKey&&Q(ve.movementX,ve.movementY)},{signal:y}),T.onpointerdown=ve=>{T.setPointerCapture(ve.pointerId),Ae(),T.onpointermove(ve)},T.onpointermove=ve=>{if(!T.hasPointerCapture(ve.pointerId))return;let Ne=T.getBoundingClientRect(),Ve=ve.clientX-Ne.left-Ne.width/2,ht=ve.clientY-Ne.top-Ne.height/2,je=Math.max(28,Math.hypot(Ve,ht));de=Ve/je,Y=ht/je,T.firstElementChild.style.transform="translate("+de*27+"px,"+Y*27+"px)"},T.onlostpointercapture=()=>{de=Y=0,T.firstElementChild.style.transform=""};function et(){B?.leave(),document.pointerLockElement===w&&document.exitPointerLock(),Re(),oe=!0}function kt(ve){y.aborted||(et(),$.volume(),cancelAnimationFrame(we),Z=ve,ae=!1,ve&&(I||ke(),me(),Pe=performance.now(),we=requestAnimationFrame(Ue)))}function Ht(){y.aborted||(kt(!1),f.abort(),dd(),v.disconnect(),S.disconnect(),O?.dispose(),q?.dispose?.(),L?.dispose(),I?.dispose(),e.onpointermove=e.onpointerleave=null,e.replaceChildren())}function ut(ve){let Ne=g[ve];return!!Ne&&Math.hypot(Ne.at[0]-W.x,Ne.at[2]-W.z)<2.18}return{go:Ye,pad:_e,nearby:ut,exhibit(ve){O?.exhibit(ve)},set:kt,pause:et,dispose:Ht,ready:pe,listen:he}}var ja={5:"Inventory",6:"Perks",7:"Production",8:"Village orders"};for(let n of Jn)n.panel!==null&&(ja[n.panel]=n.id==="display"?"Finest stock":n.name);function Db(n,e,t,i,r,s,o,a,l,c,d){let u=F=>document.getElementById(F),h=u("desk"),p=u("shop"),m=document.querySelector("main"),x=-1,g=-1,f="",y=!1,v="",b=()=>!p.inert&&!p.hidden&&!document.querySelector("dialog[open]:not(#working)"),w=Lb(n,u("world"),I,b,()=>y,E,c,wt,Eo,()=>t,i),M=F=>!!n.equipment[Jn[F].id];function T(F){M(F)?w.go(F):I(-1,Jn[F].name+" is unavailable in this workshop.")}function E(){g=x=-1,y=!1,p.classList.remove("reading"),w.pause()}u("log").onclick=()=>y?E():I();let S=new MutationObserver(()=>{p.hidden&&w.set(!1)});S.observe(p,{attributes:!0,attributeFilter:["hidden"]});let _=new Map;function A(F,$,he=!0,fe="",me="action"){let ke="act"+_.size;return _.set(ke,$),`<button data-act="${ke}" ${fe?'id="'+fe+'"':""} class="${me}" ${he?"":"disabled"}>${F}</button>`}let R=(F,$,he="")=>A(F,$,!0,he,"link");function I(F=-1,$=""){u("orderCue")?.remove(),w.pause(),y=!0,p.classList.add("reading"),Jn.some(he=>he.panel===F)&&(g=F),x=F,f=$,N(),h.scrollTop=0}function L(F,$){return!F||v!==F?!1:(d.close(),C(!0,$),!0)}function O(F,$=""){F&&(i(),r(330+Qe(t)*2),L($,F)||(f=F,N(),h.scrollTop=0))}function B(){return'<div class="bag">'+Yt.map((F,$)=>`<div>${Gc($)}<div><b>${t.stock[$]}</b> ${F}<div class="by">${Lr(pn(t)[$])}</div></div></div>`).join("")+"</div>"}function D(){return t.pending?.length?[3,"Resume your unfinished work. Materials are already paid."]:e.active&&t.items.some(F=>Zr(a(),F,t.day).accepted)?[5,"Choose Inspect beside the finished piece to deliver."]:t.stamina<10?[4,"Sleep at the cot to recover stamina and refresh daily salvage.","rest"]:!t.stock[1]&&t.stock[0]<2&&t.lootDay===t.day?[4,"Rest to refresh daily salvage.","rest"]:t.stock[1]?!t.stock[4]&&t.items.some(F=>!F.id)?t.stamina<16?[4,"Rest before smelting.","rest"]:[1,"Smelt a spare relic for metal and a design.","smelt"]:Qe(t)<10&&!t.stock[2]?t.lootDay===t.day?[4,"Rest to refresh daily salvage.","rest"]:[2,"Collect ore with your daily salvage.","loot"]:!t.practice||Qe(t)<5&&t.stock[2]?[3,"Choose Forge \u2192 Tools and make nails. Reach Smithing 5 to choose your mark. You can sell nails later in Production.","nails"]:xo(t)&&!e.signature?[3,"Choose your mark, then trace the points or use the step button.","mark"]:fh(t)>0&&Qe(t)>=gc(t)?[6,"Raise Endurance to keep gaining Smithing XP."]:e.active?.type===0&&Qe(t)<12?t.stock[2]<2?t.lootDay===t.day?[4,"Rest to refresh daily salvage.","rest"]:[2,"Collect daily salvage for horseshoe ore.","loot"]:t.stamina<11?[4,"Rest for horseshoe work.","rest"]:[3,"Make horseshoes in Tools to reach Smithing 12."]:Qe(t)<10||t.stock[4]<2?xo(t)&&Qe(t)<10&&t.stock[2]?[3,"Make nails at Tools to reach Smithing 10 for your first dagger.","nails"]:t.stock[3]>=2?[0,"Refine two crude iron into wrought iron.","ref2"]:t.stock[2]?[0,"Refine one iron ore into crude iron.","ref1"]:t.lootDay===t.day?[4,"Rest to refresh daily salvage.","rest"]:[2,"Collect daily salvage for ore and spare metal.","loot"]:t.stamina<yo?[4,"Rest before starting a piece.","rest"]:[3,a().type===3?"Choose Dagger for the working knife. Choose a style for each part.":"Choose four sword parts. After hammering, quench in the gold band and finish grinding."]:t.stock[0]>=2?[0,"Turn two hardwood into charcoal at Refine.","ref0"]:[2,"Collect daily salvage for more hardwood.","loot"]}function P(){let[F,$]=D(),he=a(),fe=!e.active&&!t.pending?.length&&Do(he.index),me=e.archive[0],ke=me?.results?.hammer,pe="Loosen those last two fingers. Feel the hammer come back up? I\u2019ve had that anvil doing half my work for forty years.";if(t.pending?.length){let Re=t.pending[0].stage;Re==="quench"&&(pe="I lost my first sword watching my master to see if he was watching me. He was. Neither of us was watching the colour of the steel."),Re==="grind"&&(pe="Watch my wrist when the point comes round. See? I\u2019m already lifting.")}else e.active?.index===0&&e.active.deposit?pe="You got money out of Osric before you started? Here, sit on my stool. I\u2019ll stand and learn.":fe==="mara"?pe="Lady Mara\u2019s here. Wipe your hands before you take that letter. I\u2019ve already put one thumbprint on it.":fe==="iven"?pe=me?.title==="Last Crossing"&&ke?.reasons?.includes("even")?"Straight from end to end. Well, that\u2019s a nuisance. I had a lovely long lecture ready.":"Let Iven finish. Last time I guessed what the watch wanted, I spent a week shortening spear shafts.":e.active?.index===1&&e.active.replacement?pe="You\u2019ve seen my first sword. It\u2019s holding the shutter open. Come on, there\u2019s another blank.":!e.count&&!e.active&&!t.practice&&(pe="Osric wants a knife? Get a deposit. Last time he paid me in flour. I was shaking it out of my apron till Easter.");let Ae="Speak to "+he.client;Oc({speaker:"Master Blacksmith",portrait:"master",place:"River Gate \xB7 Smithy",message:pe,heading:fe?he.title:"Next step",terms:[fe?Ae+" to hear the request.":$],action:fe?Ae:(F>=5?"Open ":"Walk to ")+ja[F],back:"Back to journal",confirm(){fe?u("brief"+he.index)?.click():F>=5?I(F):T(F)}},u("askMaster"))}function G(){let[F,$,he]=D();v=e.count===0&&(!e.signature||Qe(t)<10)?he??"":"";let me=F>=5?()=>I(F):()=>T(F),ke=x<0?te():"",pe=t.pending?.[0];if(x<0&&!pe&&!e.active&&Do(a().index))return ke;let Ae=pe?A("Resume "+pe.stage+" \xB7 "+t.pending.length+" \xD7 "+Wt[pe.type],()=>d.resume(),M(3)&&d.canResume(),"resume","primary")+A("Scrap unfinished work \xB7 materials spent",()=>gn("Discard unfinished work? All committed materials will be lost.",()=>{d.scrap(),O("Work scrapped")}),!0,"scrap")+(d.canResume()?"":A("Rest to recover stamina",()=>T(4))):"";if(x>=0&&x!==F)return"";let Re=F===3?"":A((F>=5?"Open ":"Walk to ")+ja[F]+" \u2192",me,F>=5||M(F),"next"),Te="<p>"+$+(F===3&&x<0&&!pe?" Walk to the Forge to begin.":"")+"</p>"+(pe?Ae:x===F?"":Re);if(x>=0)return Te;let be="<small>Next step</small>"+Te;return f||pe||!e.count&&t.xp>0?be+"<hr>"+ke:ke+"<hr>"+be}function V(F){let $=(F.type?"Working knife (Dagger) \xB7 Smithing 10":"Sword \xB7 Smithing "+(12+(F.tier-1)*15))+" \xB7 Tier "+F.tier+"+ \xB7 "+Yt[Math.max(F.material,F.tier+3)]+" or better \xB7 "+F.focus.join(", ")+(F.minimum?" \u2265 "+F.minimum:" preferred")+(F.index===8?" \xB7 Masterwork":""),he=F.due?"Due day "+F.due:F.days+" days including today",fe=F.fee+" silver"+(F.deposit?" including "+F.deposit+" deposit":"")+" plus stock value \xB7 +5 for "+["Moonsteel","Midnight","River mist"][F.finish]+" on time";return{terms:$,due:he,pay:fe}}function q(F,$,he,fe){let me=t.day,{terms:ke,due:pe,pay:Ae}=V(F),Re=[ke,pe+" \xB7 Due day "+(me+F.days-1),Ae];F.index===1&&Re.push("Metal and charcoal supplied"),Oc({speaker:F.client,portrait:Do(F.index),place:"River Gate \xB7 Commission",heading:F.title,message:F.brief,terms:Re,action:"Accept brief",back:"Review later",confirm(){let Te=Xa(e).find(Ke=>Ke.index===F.index);me===t.day&&Te&&!Te.due&&Te.orderId===F.orderId&&Te.brief===F.brief&&Fc(e,F.index)?he():fe("The offer has changed. Review the current terms.")}},$),r(580)}function te(){let F=Yh(e),$=e.count>=4&&!e.royal?"<p>Court \xB7 "+F.excellent+"/3 distinct Masterwork briefs \xB7 "+e.skill+"/15 guild points \xB7 "+(F.referral?"Regional referral earned":"Earn a recommendation with 4 personal trust and 6 standing in that region.")+"</p>":"",he=e.archive[0];return(e.count>2&&he?.verdict?"<p>"+he.client+" \xB7 "+he.verdict+"</p>":"")+$+Xa(e).map(me=>{let ke=!!me.due,pe='<small class="briefTitle">'+me.client+" \xB7 "+me.title+"</small>";if(Do(me.index)&&!ke){let Ye=$h(e,me.index),st=()=>q(me,u("brief"+me.index),()=>{O("Accepted \xB7 "+me.title),h.querySelector(".leafTitle")?.focus()},Q=>I(-1,Q));return(Ye?'<p class="request">'+Ye+"</p>":"")+pe+A("Speak to "+me.client,st,!0,"brief"+me.index)}let{terms:Ae,due:Re,pay:Te}=V(me),be=()=>{Fc(e,me.index)&&O("Accepted \xB7 "+me.title)},Ke=ke?(me.replacement?"<p>Replacement supplies issued.</p>":"")+(t.day>me.due?"<p>Late delivery accepted without premium or trust.</p>":"")+(me.index>=2&&!rr(t).some(Ye=>Ye[0].commission?.orderId===me.orderId)?A("Release brief",()=>{jv(e,me)&&O("Brief released. Your stock is unchanged.")},!0,me===e.active?"releaseBrief":"releaseBrief"+me.index,"link"):""):A("Accept \xB7 "+me.client,be,!0,"brief"+me.index);return pe+'<p class="request">\u201C'+me.brief+'\u201D</p><div class="by">'+Ae+"<br>"+Re+" \xB7 "+Te+"<br>Personal trust "+(e.trust?.[me.patronId]??0)+(me.index<2?" \xB7 Metal and charcoal supplied":"")+"</div>"+Ke}).join("<hr>")}function ne(){return'<div class="waypoints">'+Jn.map(({id:$,name:he,visit:fe},me)=>M(me)?A(As($)+($==="knight"?"Yard \xB7 ":"")+he,()=>T(me),!0,fe):"").join("")+"</div>"+_b(e,A,i,N)+'<div class="milestone">'+Bh(t)+"<br>Renown "+t.shift.rep+" \xB7 "+(Qe(t)<30?"Visitors at Smithing 30":Ic(t))+"</div>"}function W(){return'<div class="by">Smithing '+Qe(t)+" \xB7 "+t.stamina+" stamina</div>"}let z=(F,$,he)=>Fh(t,F,$,r,he),ee=Ab(e,A,O,I,z,()=>T(3));function ie(){if(!b()||oi||t.pending?.length||Qe(t)<30||document.hidden)return;let F=t.shift,$=Vi(t).find(ke=>!ke.due&&!ke.seen);if(!$||F.visitDay===t.day)return;w.pause();let he=document.createElement("dialog");he.id="visitor";let fe={},me=(ke,pe,Ae,Re)=>(fe[Re]=pe,'<button id="'+Re+'" class="'+(Re.startsWith("accept")?"primary":"sub")+'">'+ke+"</button>");he.innerHTML="<small>A VISITOR AT THE SMITHY</small><br>"+ee.orders($,me)+'<button id="later" class="sub">Review later in the journal</button>',document.body.append(he),he.onclose=()=>he.remove(),he.onclick=ke=>{let pe=ke.target.id;(pe==="later"||fe[pe])&&(he.close(),he.remove(),fe[pe]&&(I(8),fe[pe]()))},he.showModal(),$.seen=!0,F.visitDay=t.day,i(),r(580)}function ye(){return"<p>One serving of each per day. Stamina stops at 120.</p>"+fm.map((F,$)=>{let he=t.shift.meals?.[$]===t.day;return A(F.name+" \xB7 "+F.price+' silver<div class="by">'+(he?"Back tomorrow":"+"+F.gain+" stamina")+"</div>",()=>O(Rv(e,$)),!he&&t.stamina<120&&e.silver>=F.price,"meal"+$)}).join("")+A("Return to work",E)}function Pe(){return[!1,!0].map(F=>"<small>"+(F?"Dagger table":"Wall rack")+"</small>"+(ef(t.items,F).map($=>'<p class="stockLine">'+d.image($)+$.name+" \xB7 #"+$.id+" \xB7 "+$.value+" silver</p>").join("")||"<p>Space for five pieces.</p>")).join("<hr>")+A("Inspect stock",()=>d.open(!0))}function we(){u("log").textContent="Day "+t.day+" \xB7 "+$r(t)+" \xB7 Journal",u("world").style.filter="brightness("+(t.shift.minute<360||t.shift.minute>=1260?.57:t.shift.minute>=1020?.8:1)+")",u("deskTime")&&(u("deskTime").textContent="D"+t.day+" \xB7 "+$r(t).slice(0,5)),u("queue")&&(u("queue").textContent=Hm(t))}let Se=setInterval(()=>{e.loading||ie(),we()},500);function Ce(){return W()+vc(t).map(([[F,$],[he,fe],me],ke)=>{let pe=xc(t,10),Ae=Pc(t,ke?ke<4?3.5:5:2.5),Re=vo(t)>=me&&t.stock[F]>=$&&(!ke||t.stock[1]>=1)&&ph(t)>=pe;return A($+" "+Yt[F]+" \u2192 "+fe+" "+Yt[he]+(ke===7?" + 1 crude iron":"")+'<div class="by">'+(vo(t)<me?"Requires Smithing "+me:(ke?"1 charcoal \xB7 ":"")+pe+" stamina \xB7 "+or(t,30))+"</div>",()=>z("Refining "+Yt[he],Ae,()=>{let Te=mo(Qe(t),me).q,be=ux(t,ke);be&&(go(t,he,fe,Te),sr(e,30),O(Lr([Te])+" \xB7 "+be,"ref"+ke))}),Re,"ref"+ke)}).join("")}function X(){return W()+"<p>One piece per firing.</p>"+(t.items.map((F,$)=>{let he=xc(t,16);return A(F.name+(F.id?" #"+F.id:"")+" \xB7 1 charcoal \xB7 "+he+" stamina \xB7 "+or(t,45),()=>z("Salvage \xB7 "+F.name,Pc(t,3+F.tier*.55),()=>{let fe=hx(t,$);fe&&(go(t,F.id?3+F.tier:Math.max(4,F.tier+2),2,mo(Qe(t),F.tier*5).q),sr(e,45),O(fe,"smelt"))}),t.stock[1]>=1&&ph(t)>=he,"smelt"+$)}).join("")||"<p>No salvage. Visit Trade.</p>")}function k(F){let $=e.silver-F;return $<0?-$+" silver short":$+" silver left"}function de(){return(t.shift.tools?"":A("Improve bench \xB7 45 silver \xB7 10% faster routine work",()=>{e.silver-=45,t.shift.tools=!0,O("Bench improved")},e.silver>=45))+A("Sell from stock \u2192",()=>d.open(!0),!0,"tradeStudio")+A("Collect salvage \xB7 Free daily",()=>{let F=(t.day-1)%Wt.length,$=Math.min(5,2+Math.floor(Qe(t)/20));t.items.push({type:F,tier:$,name:"Salvaged "+Wt[F]}),t.stock[0]+=4,t.stock[2]+=2,t.lootDay=t.day,O("+4 hardwood \xB7 +2 ore \xB7 "+Wt[F],"loot")},t.lootDay!==t.day,"loot")+[0,2,1].map(F=>{let $=[3,5,4][F];return A("Buy 4 "+Yt[F]+" \xB7 "+$+' silver<div class="by">'+t.stock[F]+" in stock \xB7 "+or(t,15)+" \xB7 "+k($)+"</div>",()=>{e.silver-=$,sr(e,15),t.stock[F]+=4,O("Bought 4 "+Yt[F]+" \xB7 \u2212"+$+" silver")},e.silver>=$,"buy"+F)}).join("")+(t.helper?"<p>Mira \xB7 "+t.energy+" stamina</p>":A('Hire a charcoal burner \xB7 30 silver<div class="by">'+k(30)+"</div>",()=>{e.silver-=30,t.helper=!0,O("Mira hired \xB7 Open Production to assign work")},e.silver>=30,"hire"))}function Y(){if(oi||d.running()||document.querySelector("dialog[open]"))return;let F=g===3||w.nearby(3);w.pause(),nb(e,{atForge:F,meetPatron:q,changed(){i(),m.hidden?(N(),d.refresh()):C()},inspect:s,test:M(9)?$=>{d.close(),C(),w.go(9,$)}:null,start($,he){if(F){g=x=3,N(),he?d.resume():d.open(!1,$?.id<2?$.id:-1);return}d.close(),C(),E();let fe=document.createElement("div");fe.id="orderCue",fe.setAttribute("role","status"),fe.textContent=($?lr($):"Workshop stock")+" \xB7 Walk to the Forge to "+(he?"resume":"begin"),u("orderCue")?.remove(),p.append(fe),setTimeout(()=>fe.remove(),6500)}})}u("commissions").onclick=Y;function K(){let F=Po(e),$=A("Open forge \u2192",()=>d.open(!1,F?.id<2?F.id:-1),!0,"forgeStudio","primary")+A("Commissions"+(F?" \xB7 "+lr(F)+" \xB7 "+Rs(F):" \xB7 Select work"),Y,!0,"forgeOrders"),he=A("Tools \xB7 Nails & horseshoes",()=>d.open(!1,0),!0,"openTools")+A("Production & staff",()=>I(7));return xo(t)?(e.signature?"":A("Choose your mark",o,!0,"stamp","primary"))+$+he:$+he+"<p>Make nails and reach Smithing 5 to sign your mark. First dagger at 10.</p>"}function Z(){return ee.bed()}function oe(){return Es(["Stock",A(t.shift.goods[0]+" nails \xB7 "+t.shift.goods[1]+" horseshoes \u2192",()=>I(7))+A("Browse stock in 3D \u2192",()=>d.open(!0),!0,"stockStudio","primary")+(t.items.map((F,$)=>'<p class="stockLine">'+d.image(F)+F.name+" \xB7 Tier "+F.tier+(F.id&&F.parts?" \xB7 #"+F.id+' <b class="testStatus">'+$a(F)+"</b>":"")+(F.id===t.equipped?" \xB7 Equipped":"")+'</p><div class="row">'+(F.id&&F.parts&&M(9)?R(Ts(F)===3?"Practice":Ts(F)?"Continue test":"Test",()=>w.go(9,F.id),"testPiece"+F.id):"")+(F.id&&[0,3].includes(F.type)?R("Inspect",()=>s(F),"inspect"+$):"")+(F.id?R(F.id===t.equipped?"Unequip":"Equip",()=>{t.equipped=t.equipped===F.id?null:F.id,O("Loadout updated")}):"")+R("Sell \xB7 "+(F.value||5),()=>{bo(t,$),e.silver+=F.value||5,O("Sold "+F.name)},"sell"+$)+R("Smelt \u2192",()=>T(1))+"</div><hr>").join("")||"<p>No weapons in stock.</p>")],["Supplies",B()])}function ae(){return Es(["Endurance","<p>"+Bh(t)+"</p><p>Endurance "+t.end+" \xB7 +"+t.end*10+"% XP<br>Learning limit "+gc(t)+" \xB7 "+t.xp+" XP</p>"+A("Raise Endurance \xB7 "+fh(t)+" points",()=>{t.end++,O("Learning limit raised")},fh(t)>0,"raise")+'<div class="by">Earn a point every 15 levels. Nails train to 10, horseshoes to 25. Forged designs train 50 levels past their requirement.</div>'],["Unlocks",cx.map(([F,$,he])=>"<p>"+(Qe(t)>=F?"\u2713 ":"")+F+" \xB7 "+$+'</p><div class="by">'+he+"</div>").join("")+(t.helper?"<p>Mira \xB7 Smithing "+Math.floor(t.helperXP/10)+" \xB7 "+t.energy+" stamina</p>":"")])}function N(){_.clear(),ln(t),we(),p.hidden||w.exhibit(t.items),p.dataset.station=String(x),u("meters").innerHTML=R("Smithing "+Qe(t)+" \u203A",()=>I(6),"skills")+'<span class="energy">Stamina <span class="bar"><div style="width:'+100*t.stamina/120+'%"></div></span>'+t.stamina+'</span><span class="coins">'+e.silver+" silver</span>"+R("Inventory ("+t.items.length+")",()=>I(5),"bag");let F='<div id="funds"><b id="balance">'+e.silver+' silver</b><span class="energy">'+t.stamina+' stamina</span><strong>Guild Ledger</strong><span class="deskSkill">Smithing '+Qe(t)+" \xB7 "+t.xp+' XP</span><span id="deskTime">D'+t.day+" \xB7 "+$r(t).slice(0,5)+"</span>"+A("\xD7 Close",E,!0,"shut","link")+"</div>",$=new Map([[-1,"Overview"],[5,"Inventory"],[6,"Perks"],[8,Vi(t).length?"Orders \xB7 "+Vi(t).length:"Orders"],[7,"Staff"]]);g>=0&&$.set(g,ja[g]);let he='<div class="deskNav"><div class="categoryBar" role="group" aria-label="Journal categories">'+Array.from($,([Te,be])=>A(be,()=>I(Te),!0,Te===8?"orders":Te===7?"staff":"",Te===x?"lit":"")).join("")+"</div>"+(e.signature?R("Mark",o,"editMark"):"")+"</div>",fe="<h1>"+ja[x]+"</h1>",me='<div id="advice">'+G()+(x<0?R("Ask the master",P,"askMaster"):"")+"</div>",ke=x<0?Es(["Commission",me],["Walk to",ne()]):me+(x<=3&&(x===3?t.stamina:ph(t))<yo?A("Low stamina \xB7 Walk to rest",()=>T(4)):"")+[Ce,X,de,K,Z,oe,ae,ee.staff,ee.orders,()=>'<img style="width:100%" src="'+zm+'" alt="Ye Smith\u2019s Calling \xB7 A guide to the trade">',()=>'<img style="width:100%" src="'+Fm+'" alt="Market rates by quality in silver">',ye,Pe][x](),pe=x<0?ke:x<=3?Es([ja[x],ke],["Supplies",B()]):fe+ke,Ae='<div class="resources">'+Yt.map((Te,be)=>'<span title="'+Te+" \xB7 "+Lr(pn(t)[be])+'">'+Gc(be)+t.stock[be]+"</span>").join("")+"</div>";u("purse")?.remove(),p.insertAdjacentHTML("beforeend",'<div id="purse"><div class="milestone">'+(Qe(t)<30?"Visitors at Smithing 30 \xB7 "+Qe(t)+" / 30":Bh(t))+"</div>"+Ae+"</div>");let Re='<div class="bindings" aria-hidden="true"><i></i><i></i><i></i><i></i></div>';h.innerHTML=Re+F+Ae+he+'<div class="scrollDesk">'+(l()?"":"<p>Session only \xB7 Storage unavailable</p>")+(f?'<div role="status" id="notice">'+f+"</div>":"")+pe+"</div>",h.querySelectorAll(".categoryBar button").forEach(Te=>Te.setAttribute("aria-pressed",String(Te.classList.contains("lit")))),document.querySelectorAll("#shop [data-act]").forEach(Te=>Te.onclick=_.get(Te.dataset.act))}h.addEventListener("focusin",F=>{let $=F.target.closest(".leaf");$&&h.querySelectorAll(".leafTitle").forEach(he=>he.setAttribute("aria-pressed",String($.contains(he))))}),h.addEventListener("click",F=>{let $=F.target.closest(".leafTitle");if(!$)return;let fe=$.nextElementSibling.querySelector("button:enabled")??$;$.scrollIntoView({block:"start"}),fe.focus({preventScroll:!0}),fe.scrollIntoView({block:"nearest"})});function C(F=!1,$=""){let he=p.hidden,fe=x;if(p.hidden=!1,m.hidden=!0,f="",E(),w.set(!0),F)return I(-1,$);he&&fe>=0?I(fe):N()}function J(){clearInterval(Se),S.disconnect(),u("log").onclick=null,p.querySelectorAll("button[data-act]").forEach(F=>F.onclick=null),_.clear(),w.dispose()}function le(){!b()||oi||((!y||x!==-1)&&I(),u("regionalMap").click())}return Object.assign(C,{follow:L,dispose:J,map:le,pad:w.pad,ready:w.ready,listen:w.listen,inventory:()=>I(5)})}var tf=class extends Qi{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Ym(t)}),this.register(function(t){return new Km(t)}),this.register(function(t){return new r0(t)}),this.register(function(t){return new s0(t)}),this.register(function(t){return new o0(t)}),this.register(function(t){return new jm(t)}),this.register(function(t){return new Jm(t)}),this.register(function(t){return new Qm(t)}),this.register(function(t){return new e0(t)}),this.register(function(t){return new $m(t)}),this.register(function(t){return new t0(t)}),this.register(function(t){return new Zm(t)}),this.register(function(t){return new i0(t)}),this.register(function(t){return new n0(t)}),this.register(function(t){return new qm(t)}),this.register(function(t){return new a0(t)}),this.register(function(t){return new l0(t)})}load(e,t,i,r){let s=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let c=Er.extractUrlBase(e);o=Er.resolveURL(c,this.path)}else o=Er.extractUrlBase(e);this.manager.itemStart(e);let a=function(c){r?r(c):console.error(c),s.manager.itemError(e),s.manager.itemEnd(e)},l=new ba(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{s.parse(c,o,function(d){t(d),s.manager.itemEnd(e)},a)}catch(d){a(d)}},i,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,i,r){let s,o={},a={},l=new TextDecoder;if(typeof e=="string")s=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===Ob){try{o[mt.KHR_BINARY_GLTF]=new c0(e)}catch(u){r&&r(u);return}s=JSON.parse(o[mt.KHR_BINARY_GLTF].content)}else s=JSON.parse(l.decode(e));else s=e;if(s.asset===void 0||s.asset.version[0]<2){r&&r(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new g0(s,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let d=0;d<this.pluginCallbacks.length;d++){let u=this.pluginCallbacks[d](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[u.name]=u,o[u.name]=!0}if(s.extensionsUsed)for(let d=0;d<s.extensionsUsed.length;++d){let u=s.extensionsUsed[d],h=s.extensionsRequired||[];switch(u){case mt.KHR_MATERIALS_UNLIT:o[u]=new Xm;break;case mt.KHR_DRACO_MESH_COMPRESSION:o[u]=new d0(s,this.dracoLoader);break;case mt.KHR_TEXTURE_TRANSFORM:o[u]=new u0;break;case mt.KHR_MESH_QUANTIZATION:o[u]=new h0;break;default:h.indexOf(u)>=0&&a[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(i,r)}parseAsync(e,t){let i=this;return new Promise(function(r,s){i.parse(e,t,r,s)})}};function TT(){let n={};return{get:function(e){return n[e]},add:function(e,t){n[e]=t},remove:function(e){delete n[e]},removeAll:function(){n={}}}}var mt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},qm=class{constructor(e){this.parser=e,this.name=mt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let i=0,r=t.length;i<r;i++){let s=t[i];s.extensions&&s.extensions[this.name]&&s.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,s.extensions[this.name].light)}}_loadLight(e){let t=this.parser,i="light:"+e,r=t.cache.get(i);if(r)return r;let s=t.json,l=((s.extensions&&s.extensions[this.name]||{}).lights||[])[e],c,d=new qe(16777215);l.color!==void 0&&d.setRGB(l.color[0],l.color[1],l.color[2],yn);let u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new ic(d),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new Pi(d),c.distance=u;break;case"spot":c=new nc(d),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),jr(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),r=Promise.resolve(c),t.cache.add(i,r),r}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,i=this.parser,s=i.json.nodes[e],a=(s.extensions&&s.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return i._getNodeRef(t.cache,a,l)})}},Xm=class{constructor(){this.name=mt.KHR_MATERIALS_UNLIT}getMaterialType(){return xt}extendParams(e,t,i){let r=[];e.color=new qe(1,1,1),e.opacity=1;let s=t.pbrMetallicRoughness;if(s){if(Array.isArray(s.baseColorFactor)){let o=s.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],yn),e.opacity=o[3]}s.baseColorTexture!==void 0&&r.push(i.assignTexture(e,"map",s.baseColorTexture,pt))}return Promise.all(r)}},$m=class{constructor(e){this.parser=e,this.name=mt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let r=this.parser.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=r.extensions[this.name].emissiveStrength;return s!==void 0&&(t.emissiveIntensity=s),Promise.resolve()}},Ym=class{constructor(e){this.parser=e,this.name=mt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Kn}extendMaterialParams(e,t){let i=this.parser,r=i.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],o=r.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&s.push(i.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&s.push(i.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(s.push(i.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Me(a,a)}return Promise.all(s)}},Km=class{constructor(e){this.parser=e,this.name=mt.KHR_MATERIALS_DISPERSION}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Kn}extendMaterialParams(e,t){let r=this.parser.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=r.extensions[this.name];return t.dispersion=s.dispersion!==void 0?s.dispersion:0,Promise.resolve()}},Zm=class{constructor(e){this.parser=e,this.name=mt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Kn}extendMaterialParams(e,t){let i=this.parser,r=i.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],o=r.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&s.push(i.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&s.push(i.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(s)}},jm=class{constructor(e){this.parser=e,this.name=mt.KHR_MATERIALS_SHEEN}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Kn}extendMaterialParams(e,t){let i=this.parser,r=i.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[];t.sheenColor=new qe(0,0,0),t.sheenRoughness=0,t.sheen=1;let o=r.extensions[this.name];if(o.sheenColorFactor!==void 0){let a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],yn)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&s.push(i.assignTexture(t,"sheenColorMap",o.sheenColorTexture,pt)),o.sheenRoughnessTexture!==void 0&&s.push(i.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(s)}},Jm=class{constructor(e){this.parser=e,this.name=mt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Kn}extendMaterialParams(e,t){let i=this.parser,r=i.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],o=r.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&s.push(i.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(s)}},Qm=class{constructor(e){this.parser=e,this.name=mt.KHR_MATERIALS_VOLUME}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Kn}extendMaterialParams(e,t){let i=this.parser,r=i.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],o=r.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&s.push(i.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;let a=o.attenuationColor||[1,1,1];return t.attenuationColor=new qe().setRGB(a[0],a[1],a[2],yn),Promise.all(s)}},e0=class{constructor(e){this.parser=e,this.name=mt.KHR_MATERIALS_IOR}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Kn}extendMaterialParams(e,t){let r=this.parser.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=r.extensions[this.name];return t.ior=s.ior!==void 0?s.ior:1.5,Promise.resolve()}},t0=class{constructor(e){this.parser=e,this.name=mt.KHR_MATERIALS_SPECULAR}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Kn}extendMaterialParams(e,t){let i=this.parser,r=i.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],o=r.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&s.push(i.assignTexture(t,"specularIntensityMap",o.specularTexture));let a=o.specularColorFactor||[1,1,1];return t.specularColor=new qe().setRGB(a[0],a[1],a[2],yn),o.specularColorTexture!==void 0&&s.push(i.assignTexture(t,"specularColorMap",o.specularColorTexture,pt)),Promise.all(s)}},n0=class{constructor(e){this.parser=e,this.name=mt.EXT_MATERIALS_BUMP}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Kn}extendMaterialParams(e,t){let i=this.parser,r=i.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],o=r.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&s.push(i.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(s)}},i0=class{constructor(e){this.parser=e,this.name=mt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Kn}extendMaterialParams(e,t){let i=this.parser,r=i.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],o=r.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&s.push(i.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(s)}},r0=class{constructor(e){this.parser=e,this.name=mt.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,i=t.json,r=i.textures[e];if(!r.extensions||!r.extensions[this.name])return null;let s=r.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(i.extensionsRequired&&i.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,s.source,o)}},s0=class{constructor(e){this.parser=e,this.name=mt.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){let t=this.name,i=this.parser,r=i.json,s=r.textures[e];if(!s.extensions||!s.extensions[t])return null;let o=s.extensions[t],a=r.images[o.source],l=i.textureLoader;if(a.uri){let c=i.options.manager.getHandler(a.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return i.loadTextureImage(e,o.source,l);if(r.extensionsRequired&&r.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return i.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},o0=class{constructor(e){this.parser=e,this.name=mt.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){let t=this.name,i=this.parser,r=i.json,s=r.textures[e];if(!s.extensions||!s.extensions[t])return null;let o=s.extensions[t],a=r.images[o.source],l=i.textureLoader;if(a.uri){let c=i.options.manager.getHandler(a.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return i.loadTextureImage(e,o.source,l);if(r.extensionsRequired&&r.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return i.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},a0=class{constructor(e){this.name=mt.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,i=t.bufferViews[e];if(i.extensions&&i.extensions[this.name]){let r=i.extensions[this.name],s=this.parser.getDependency("buffer",r.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return s.then(function(a){let l=r.byteOffset||0,c=r.byteLength||0,d=r.count,u=r.byteStride,h=new Uint8Array(a,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(d,u,h,r.mode,r.filter).then(function(p){return p.buffer}):o.ready.then(function(){let p=new ArrayBuffer(d*u);return o.decodeGltfBuffer(new Uint8Array(p),d,u,h,r.mode,r.filter),p})})}else return null}},l0=class{constructor(e){this.name=mt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,i=t.nodes[e];if(!i.extensions||!i.extensions[this.name]||i.mesh===void 0)return null;let r=t.meshes[i.mesh];for(let c of r.primitives)if(c.mode!==Mi.TRIANGLES&&c.mode!==Mi.TRIANGLE_STRIP&&c.mode!==Mi.TRIANGLE_FAN&&c.mode!==void 0)return null;let o=i.extensions[this.name].attributes,a=[],l={};for(let c in o)a.push(this.parser.getDependency("accessor",o[c]).then(d=>(l[c]=d,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(c=>{let d=c.pop(),u=d.isGroup?d.children:[d],h=c[0].count,p=[];for(let m of u){let x=new ot,g=new H,f=new Fn,y=new H(1,1,1),v=new Nl(m.geometry,m.material,h);for(let b=0;b<h;b++)l.TRANSLATION&&g.fromBufferAttribute(l.TRANSLATION,b),l.ROTATION&&f.fromBufferAttribute(l.ROTATION,b),l.SCALE&&y.fromBufferAttribute(l.SCALE,b),v.setMatrixAt(b,x.compose(g,f,y));for(let b in l)if(b==="_COLOR_0"){let w=l[b];v.instanceColor=new us(w.array,w.itemSize,w.normalized)}else b!=="TRANSLATION"&&b!=="ROTATION"&&b!=="SCALE"&&m.geometry.setAttribute(b,l[b]);Lt.prototype.copy.call(v,m),this.parser.assignFinalMaterial(v),p.push(v)}return d.isGroup?(d.clear(),d.add(...p),d):p[0]}))}},Ob="glTF",Xc=12,Nb={JSON:1313821514,BIN:5130562},c0=class{constructor(e){this.name=mt.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Xc),i=new TextDecoder;if(this.header={magic:i.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Ob)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let r=this.header.length-Xc,s=new DataView(e,Xc),o=0;for(;o<r;){let a=s.getUint32(o,!0);o+=4;let l=s.getUint32(o,!0);if(o+=4,l===Nb.JSON){let c=new Uint8Array(e,Xc+o,a);this.content=i.decode(c)}else if(l===Nb.BIN){let c=Xc+o;this.body=e.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},d0=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=mt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let i=this.json,r=this.dracoLoader,s=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},l={},c={};for(let d in o){let u=p0[d]||d.toLowerCase();a[u]=o[d]}for(let d in e.attributes){let u=p0[d]||d.toLowerCase();if(o[d]!==void 0){let h=i.accessors[e.attributes[d]],p=Ja[h.componentType];c[u]=p.name,l[u]=h.normalized===!0}}return t.getDependency("bufferView",s).then(function(d){return new Promise(function(u,h){r.decodeDracoFile(d,function(p){for(let m in p.attributes){let x=p.attributes[m],g=l[m];g!==void 0&&(x.normalized=g)}u(p)},a,c,yn,h)})})}},u0=class{constructor(){this.name=mt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},h0=class{constructor(){this.name=mt.KHR_MESH_QUANTIZATION}},nf=class extends Sr{constructor(e,t,i,r){super(e,t,i,r)}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,s=e*r*3+r;for(let o=0;o!==r;o++)t[o]=i[s+o];return t}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,d=r-t,u=(i-t)/d,h=u*u,p=h*u,m=e*c,x=m-c,g=-2*p+3*h,f=p-h,y=1-g,v=f-h+u;for(let b=0;b!==a;b++){let w=o[x+b+a],M=o[x+b+l]*d,T=o[m+b+a],E=o[m+b]*d;s[b]=y*w+v*M+g*T+f*E}return s}},AT=new Fn,f0=class extends nf{interpolate_(e,t,i,r){let s=super.interpolate_(e,t,i,r);return AT.fromArray(s).normalize().toArray(s),s}},Mi={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Ja={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Bb={9728:bn,9729:Un,9984:_u,9985:_a,9986:ao,9987:Li},Ub={33071:Xi,33648:ca,10497:tn},Gm={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},p0={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Ps={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},ET={CUBICSPLINE:void 0,LINEAR:Xs,STEP:qs},Vm={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function RT(n){return n.DefaultMaterial===void 0&&(n.DefaultMaterial=new Vt({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:ki})),n.DefaultMaterial}function Uo(n,e,t){for(let i in t.extensions)n[i]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[i]=t.extensions[i])}function jr(n,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(n.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function CT(n,e,t){let i=!1,r=!1,s=!1;for(let c=0,d=e.length;c<d;c++){let u=e[c];if(u.POSITION!==void 0&&(i=!0),u.NORMAL!==void 0&&(r=!0),u.COLOR_0!==void 0&&(s=!0),i&&r&&s)break}if(!i&&!r&&!s)return Promise.resolve(n);let o=[],a=[],l=[];for(let c=0,d=e.length;c<d;c++){let u=e[c];if(i){let h=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):n.attributes.position;o.push(h)}if(r){let h=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):n.attributes.normal;a.push(h)}if(s){let h=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):n.attributes.color;l.push(h)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){let d=c[0],u=c[1],h=c[2];return i&&(n.morphAttributes.position=d),r&&(n.morphAttributes.normal=u),s&&(n.morphAttributes.color=h),n.morphTargetsRelative=!0,n})}function kT(n,e){if(n.updateMorphTargets(),e.weights!==void 0)for(let t=0,i=e.weights.length;t<i;t++)n.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(n.morphTargetInfluences.length===t.length){n.morphTargetDictionary={};for(let i=0,r=t.length;i<r;i++)n.morphTargetDictionary[t[i]]=i}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function IT(n){let e,t=n.extensions&&n.extensions[mt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Wm(t.attributes):e=n.indices+":"+Wm(n.attributes)+":"+n.mode,n.targets!==void 0)for(let i=0,r=n.targets.length;i<r;i++)e+=":"+Wm(n.targets[i]);return e}function Wm(n){let e="",t=Object.keys(n).sort();for(let i=0,r=t.length;i<r;i++)e+=t[i]+":"+n[t[i]]+";";return e}function m0(n){switch(n){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function PT(n){return n.search(/\.jpe?g($|\?)/i)>0||n.search(/^data\:image\/jpeg/)===0?"image/jpeg":n.search(/\.webp($|\?)/i)>0||n.search(/^data\:image\/webp/)===0?"image/webp":n.search(/\.ktx2($|\?)/i)>0||n.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var LT=new ot,g0=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new TT,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let i=!1,r=-1,s=!1,o=-1;if(typeof navigator<"u"){let a=navigator.userAgent;i=/^((?!chrome|android).)*safari/i.test(a)===!0;let l=a.match(/Version\/(\d+)/);r=i&&l?parseInt(l[1],10):-1,s=a.indexOf("Firefox")>-1,o=s?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||i&&r<17||s&&o<98?this.textureLoader=new hn(this.options.manager):this.textureLoader=new rc(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new ba(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let i=this,r=this.json,s=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([i.getDependencies("scene"),i.getDependencies("animation"),i.getDependencies("camera")])}).then(function(o){let a={scene:o[0][r.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:r.asset,parser:i,userData:{}};return Uo(s,a,r),jr(a,r),Promise.all(i._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(let l of a.scenes)l.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],i=this.json.meshes||[];for(let r=0,s=t.length;r<s;r++){let o=t[r].joints;for(let a=0,l=o.length;a<l;a++)e[o[a]].isBone=!0}for(let r=0,s=e.length;r<s;r++){let o=e[r];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(i[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,i){if(e.refs[t]<=1)return i;let r=i.clone(),s=(o,a)=>{let l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(let[c,d]of o.children.entries())s(d,a.children[c])};return s(i,r),r.name+="_instance_"+e.uses[t]++,r}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let i=0;i<t.length;i++){let r=e(t[i]);if(r)return r}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let i=[];for(let r=0;r<t.length;r++){let s=e(t[r]);s&&i.push(s)}return i}getDependency(e,t){let i=e+":"+t,r=this.cache.get(i);if(!r){switch(e){case"scene":r=this.loadScene(t);break;case"node":r=this._invokeOne(function(s){return s.loadNode&&s.loadNode(t)});break;case"mesh":r=this._invokeOne(function(s){return s.loadMesh&&s.loadMesh(t)});break;case"accessor":r=this.loadAccessor(t);break;case"bufferView":r=this._invokeOne(function(s){return s.loadBufferView&&s.loadBufferView(t)});break;case"buffer":r=this.loadBuffer(t);break;case"material":r=this._invokeOne(function(s){return s.loadMaterial&&s.loadMaterial(t)});break;case"texture":r=this._invokeOne(function(s){return s.loadTexture&&s.loadTexture(t)});break;case"skin":r=this.loadSkin(t);break;case"animation":r=this._invokeOne(function(s){return s.loadAnimation&&s.loadAnimation(t)});break;case"camera":r=this.loadCamera(t);break;default:if(r=this._invokeOne(function(s){return s!=this&&s.getDependency&&s.getDependency(e,t)}),!r)throw new Error("Unknown type: "+e);break}this.cache.add(i,r)}return r}getDependencies(e){let t=this.cache.get(e);if(!t){let i=this,r=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(r.map(function(s,o){return i.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],i=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[mt.KHR_BINARY_GLTF].body);let r=this.options;return new Promise(function(s,o){i.load(Er.resolveURL(t.uri,r.path),s,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(i){let r=t.byteLength||0,s=t.byteOffset||0;return i.slice(s,s+r)})}loadAccessor(e){let t=this,i=this.json,r=this.json.accessors[e];if(r.bufferView===void 0&&r.sparse===void 0){let o=Gm[r.type],a=Ja[r.componentType],l=r.normalized===!0,c=new a(r.count*o);return Promise.resolve(new zt(c,o,l))}let s=[];return r.bufferView!==void 0?s.push(this.getDependency("bufferView",r.bufferView)):s.push(null),r.sparse!==void 0&&(s.push(this.getDependency("bufferView",r.sparse.indices.bufferView)),s.push(this.getDependency("bufferView",r.sparse.values.bufferView))),Promise.all(s).then(function(o){let a=o[0],l=Gm[r.type],c=Ja[r.componentType],d=c.BYTES_PER_ELEMENT,u=d*l,h=r.byteOffset||0,p=r.bufferView!==void 0?i.bufferViews[r.bufferView].byteStride:void 0,m=r.normalized===!0,x,g;if(p&&p!==u){let f=Math.floor(h/p),y="InterleavedBuffer:"+r.bufferView+":"+r.componentType+":"+f+":"+r.count,v=t.cache.get(y);v||(x=new c(a,f*p,r.count*p/d),v=new Zs(x,p/d),t.cache.add(y,v)),g=new cs(v,l,h%p/d,m)}else a===null?x=new c(r.count*l):x=new c(a,h,r.count*l),g=new zt(x,l,m);if(r.sparse!==void 0){let f=Gm.SCALAR,y=Ja[r.sparse.indices.componentType],v=r.sparse.indices.byteOffset||0,b=r.sparse.values.byteOffset||0,w=new y(o[1],v,r.sparse.count*f),M=new c(o[2],b,r.sparse.count*l);a!==null&&(g=new zt(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let T=0,E=w.length;T<E;T++){let S=w[T];if(g.setX(S,M[T*l]),l>=2&&g.setY(S,M[T*l+1]),l>=3&&g.setZ(S,M[T*l+2]),l>=4&&g.setW(S,M[T*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=m}return g})}loadTexture(e){let t=this.json,i=this.options,s=t.textures[e].source,o=t.images[s],a=this.textureLoader;if(o.uri){let l=i.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(e,s,a)}loadTextureImage(e,t,i){let r=this,s=this.json,o=s.textures[e],a=s.images[t],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,i).then(function(d){d.flipY=!1,d.name=o.name||a.name||"",d.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(d.name=a.uri);let h=(s.samplers||{})[o.sampler]||{};return d.magFilter=Bb[h.magFilter]||Un,d.minFilter=Bb[h.minFilter]||Li,d.wrapS=Ub[h.wrapS]||tn,d.wrapT=Ub[h.wrapT]||tn,d.generateMipmaps=!d.isCompressedTexture&&d.minFilter!==bn&&d.minFilter!==Un,r.associations.set(d,{textures:e}),d}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let i=this,r=this.json,s=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());let o=r.images[e],a=self.URL||self.webkitURL,l=o.uri||"",c=!1;if(o.bufferView!==void 0)l=i.getDependency("bufferView",o.bufferView).then(function(u){c=!0;let h=new Blob([u],{type:o.mimeType});return l=a.createObjectURL(h),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let d=Promise.resolve(l).then(function(u){return new Promise(function(h,p){let m=h;t.isImageBitmapLoader===!0&&(m=function(x){let g=new $t(x);g.needsUpdate=!0,h(g)}),t.load(Er.resolveURL(u,s.path),m,void 0,p)})}).then(function(u){return c===!0&&a.revokeObjectURL(l),jr(u,o),u.userData.mimeType=o.mimeType||PT(o.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),u});return this.sourceCache[e]=d,d}assignTexture(e,t,i,r){let s=this;return this.getDependency("texture",i.index).then(function(o){if(!o)return null;if(i.texCoord!==void 0&&i.texCoord>0&&(o=o.clone(),o.channel=i.texCoord),s.extensions[mt.KHR_TEXTURE_TRANSFORM]){let a=i.extensions!==void 0?i.extensions[mt.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let l=s.associations.get(o);o=s.extensions[mt.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),s.associations.set(o,l)}}return r!==void 0&&(o.colorSpace=r),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,i=e.material,r=t.attributes.tangent===void 0,s=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+i.uuid,l=this.cache.get(a);l||(l=new Ii,En.prototype.copy.call(l,i),l.color.copy(i.color),l.map=i.map,l.sizeAttenuation=!1,this.cache.add(a,l)),i=l}else if(e.isLine){let a="LineBasicMaterial:"+i.uuid,l=this.cache.get(a);l||(l=new ga,En.prototype.copy.call(l,i),l.color.copy(i.color),l.map=i.map,this.cache.add(a,l)),i=l}if(r||s||o){let a="ClonedMaterial:"+i.uuid+":";r&&(a+="derivative-tangents:"),s&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=i.clone(),s&&(l.vertexColors=!0),o&&(l.flatShading=!0),r&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(i))),i=l}e.material=i}getMaterialType(){return Vt}loadMaterial(e){let t=this,i=this.json,r=this.extensions,s=i.materials[e],o,a={},l=s.extensions||{},c=[];if(l[mt.KHR_MATERIALS_UNLIT]){let u=r[mt.KHR_MATERIALS_UNLIT];o=u.getMaterialType(),c.push(u.extendParams(a,s,t))}else{let u=s.pbrMetallicRoughness||{};if(a.color=new qe(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){let h=u.baseColorFactor;a.color.setRGB(h[0],h[1],h[2],yn),a.opacity=h[3]}u.baseColorTexture!==void 0&&c.push(t.assignTexture(a,"map",u.baseColorTexture,pt)),a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),c.push(t.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture))),o=this._invokeOne(function(h){return h.getMaterialType&&h.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(h){return h.extendMaterialParams&&h.extendMaterialParams(e,a)})))}s.doubleSided===!0&&(a.side=Dt);let d=s.alphaMode||Vm.OPAQUE;if(d===Vm.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,d===Vm.MASK&&(a.alphaTest=s.alphaCutoff!==void 0?s.alphaCutoff:.5)),s.normalTexture!==void 0&&o!==xt&&(c.push(t.assignTexture(a,"normalMap",s.normalTexture)),a.normalScale=new Me(1,1),s.normalTexture.scale!==void 0)){let u=s.normalTexture.scale;a.normalScale.set(u,u)}if(s.occlusionTexture!==void 0&&o!==xt&&(c.push(t.assignTexture(a,"aoMap",s.occlusionTexture)),s.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=s.occlusionTexture.strength)),s.emissiveFactor!==void 0&&o!==xt){let u=s.emissiveFactor;a.emissive=new qe().setRGB(u[0],u[1],u[2],yn)}return s.emissiveTexture!==void 0&&o!==xt&&c.push(t.assignTexture(a,"emissiveMap",s.emissiveTexture,pt)),Promise.all(c).then(function(){let u=new o(a);return s.name&&(u.name=s.name),jr(u,s),t.associations.set(u,{materials:e}),s.extensions&&Uo(r,u,s),u})}createUniqueName(e){let t=It.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,i=this.extensions,r=this.primitiveCache;function s(a){return i[mt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(l){return Fb(l,a,t)})}let o=[];for(let a=0,l=e.length;a<l;a++){let c=e[a],d=IT(c),u=r[d];if(u)o.push(u.promise);else{let h;c.extensions&&c.extensions[mt.KHR_DRACO_MESH_COMPRESSION]?h=s(c):h=Fb(new ct,c,t),r[d]={primitive:c,promise:h},o.push(h)}}return Promise.all(o)}loadMesh(e){let t=this,i=this.json,r=this.extensions,s=i.meshes[e],o=s.primitives,a=[];for(let l=0,c=o.length;l<c;l++){let d=o[l].material===void 0?RT(this.cache):this.getDependency("material",o[l].material);a.push(d)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(l){let c=l.slice(0,l.length-1),d=l[l.length-1],u=[];for(let p=0,m=d.length;p<m;p++){let x=d[p],g=o[p],f,y=c[p];if(g.mode===Mi.TRIANGLES||g.mode===Mi.TRIANGLE_STRIP||g.mode===Mi.TRIANGLE_FAN||g.mode===void 0)f=s.isSkinnedMesh===!0?new Ll(x,y):new rt(x,y),f.isSkinnedMesh===!0&&f.normalizeSkinWeights(),g.mode===Mi.TRIANGLE_STRIP?f.geometry=Qp(f.geometry,uc):g.mode===Mi.TRIANGLE_FAN&&(f.geometry=Qp(f.geometry,Ta));else if(g.mode===Mi.LINES)f=new Bl(x,y);else if(g.mode===Mi.LINE_STRIP)f=new Qs(x,y);else if(g.mode===Mi.LINE_LOOP)f=new Ul(x,y);else if(g.mode===Mi.POINTS)f=new Yi(x,y);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(f.geometry.morphAttributes).length>0&&kT(f,s),f.name=t.createUniqueName(s.name||"mesh_"+e),jr(f,s),g.extensions&&Uo(r,f,g),t.assignFinalMaterial(f),u.push(f)}for(let p=0,m=u.length;p<m;p++)t.associations.set(u[p],{meshes:e,primitives:p});if(u.length===1)return s.extensions&&Uo(r,u[0],s),u[0];let h=new Mt;s.extensions&&Uo(r,h,s),t.associations.set(h,{meshes:e});for(let p=0,m=u.length;p<m;p++)h.add(u[p]);return h})}loadCamera(e){let t,i=this.json.cameras[e],r=i[i.type];if(!r){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return i.type==="perspective"?t=new Jt(fn.radToDeg(r.yfov),r.aspectRatio||1,r.znear||1,r.zfar||2e6):i.type==="orthographic"&&(t=new ri(-r.xmag,r.xmag,r.ymag,-r.ymag,r.znear,r.zfar)),i.name&&(t.name=this.createUniqueName(i.name)),jr(t,i),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],i=[];for(let r=0,s=t.joints.length;r<s;r++)i.push(this._loadNodeShallow(t.joints[r]));return t.inverseBindMatrices!==void 0?i.push(this.getDependency("accessor",t.inverseBindMatrices)):i.push(null),Promise.all(i).then(function(r){let s=r.pop(),o=r,a=[],l=[];for(let c=0,d=o.length;c<d;c++){let u=o[c];if(u){a.push(u);let h=new ot;s!==null&&h.fromArray(s.array,c*16),l.push(h)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new Dl(a,l)})}loadAnimation(e){let t=this.json,i=this,r=t.animations[e],s=r.name?r.name:"animation_"+e,o=[],a=[],l=[],c=[],d=[];for(let u=0,h=r.channels.length;u<h;u++){let p=r.channels[u],m=r.samplers[p.sampler],x=p.target,g=x.node,f=r.parameters!==void 0?r.parameters[m.input]:m.input,y=r.parameters!==void 0?r.parameters[m.output]:m.output;x.node!==void 0&&(o.push(this.getDependency("node",g)),a.push(this.getDependency("accessor",f)),l.push(this.getDependency("accessor",y)),c.push(m),d.push(x))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(d)]).then(function(u){let h=u[0],p=u[1],m=u[2],x=u[3],g=u[4],f=[];for(let y=0,v=h.length;y<v;y++){let b=h[y],w=p[y],M=m[y],T=x[y],E=g[y];if(b===void 0)continue;b.updateMatrix&&b.updateMatrix();let S=i._createAnimationTracks(b,w,M,T,E);if(S)for(let _=0;_<S.length;_++)f.push(S[_])}return new Ql(s,void 0,f)})}createNodeMesh(e){let t=this.json,i=this,r=t.nodes[e];return r.mesh===void 0?null:i.getDependency("mesh",r.mesh).then(function(s){let o=i._getNodeRef(i.meshCache,r.mesh,s);return r.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,c=r.weights.length;l<c;l++)a.morphTargetInfluences[l]=r.weights[l]}),o})}loadNode(e){let t=this.json,i=this,r=t.nodes[e],s=i._loadNodeShallow(e),o=[],a=r.children||[];for(let c=0,d=a.length;c<d;c++)o.push(i.getDependency("node",a[c]));let l=r.skin===void 0?Promise.resolve(null):i.getDependency("skin",r.skin);return Promise.all([s,Promise.all(o),l]).then(function(c){let d=c[0],u=c[1],h=c[2];h!==null&&d.traverse(function(p){p.isSkinnedMesh&&p.bind(h,LT)});for(let p=0,m=u.length;p<m;p++)d.add(u[p]);return d})}_loadNodeShallow(e){let t=this.json,i=this.extensions,r=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let s=t.nodes[e],o=s.name?r.createUniqueName(s.name):"",a=[],l=r._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&a.push(l),s.camera!==void 0&&a.push(r.getDependency("camera",s.camera).then(function(c){return r._getNodeRef(r.cameraCache,s.camera,c)})),r._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){a.push(c)}),this.nodeCache[e]=Promise.all(a).then(function(c){let d;if(s.isBone===!0?d=new pa:c.length>1?d=new Mt:c.length===1?d=c[0]:d=new Lt,d!==c[0])for(let u=0,h=c.length;u<h;u++)d.add(c[u]);if(s.name&&(d.userData.name=s.name,d.name=o),jr(d,s),s.extensions&&Uo(i,d,s),s.matrix!==void 0){let u=new ot;u.fromArray(s.matrix),d.applyMatrix4(u)}else s.translation!==void 0&&d.position.fromArray(s.translation),s.rotation!==void 0&&d.quaternion.fromArray(s.rotation),s.scale!==void 0&&d.scale.fromArray(s.scale);return r.associations.has(d)||r.associations.set(d,{}),r.associations.get(d).nodes=e,d}),this.nodeCache[e]}loadScene(e){let t=this.extensions,i=this.json.scenes[e],r=this,s=new Mt;i.name&&(s.name=r.createUniqueName(i.name)),jr(s,i),i.extensions&&Uo(t,s,i);let o=i.nodes||[],a=[];for(let l=0,c=o.length;l<c;l++)a.push(r.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let d=0,u=l.length;d<u;d++)s.add(l[d]);let c=d=>{let u=new Map;for(let[h,p]of r.associations)(h instanceof En||h instanceof $t)&&u.set(h,p);return d.traverse(h=>{let p=r.associations.get(h);p!=null&&u.set(h,p)}),u};return r.associations=c(s),s})}_createAnimationTracks(e,t,i,r,s){let o=[],a=e.name?e.name:e.uuid,l=[];Ps[s.path]===Ps.weights?e.traverse(function(h){h.morphTargetInfluences&&l.push(h.name?h.name:h.uuid)}):l.push(a);let c;switch(Ps[s.path]){case Ps.weights:c=Zi;break;case Ps.rotation:c=ji;break;case Ps.translation:case Ps.scale:c=Ji;break;default:i.itemSize===1?c=Zi:c=Ji;break}let d=r.interpolation!==void 0?ET[r.interpolation]:Xs,u=this._getArrayFromAccessor(i);for(let h=0,p=l.length;h<p;h++){let m=new c(l[h]+"."+Ps[s.path],t.array,u,d);r.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(m),o.push(m)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let i=m0(t.constructor),r=new Float32Array(t.length);for(let s=0,o=t.length;s<o;s++)r[s]=t[s]*i;t=r}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(i){let r=this instanceof ji?f0:nf;return new r(this.times,this.values,this.getValueSize()/3,i)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function DT(n,e,t){let i=e.attributes,r=new nn;if(i.POSITION!==void 0){let a=t.json.accessors[i.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(r.set(new H(l[0],l[1],l[2]),new H(c[0],c[1],c[2])),a.normalized){let d=m0(Ja[a.componentType]);r.min.multiplyScalar(d),r.max.multiplyScalar(d)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let s=e.targets;if(s!==void 0){let a=new H,l=new H;for(let c=0,d=s.length;c<d;c++){let u=s[c];if(u.POSITION!==void 0){let h=t.json.accessors[u.POSITION],p=h.min,m=h.max;if(p!==void 0&&m!==void 0){if(l.setX(Math.max(Math.abs(p[0]),Math.abs(m[0]))),l.setY(Math.max(Math.abs(p[1]),Math.abs(m[1]))),l.setZ(Math.max(Math.abs(p[2]),Math.abs(m[2]))),h.normalized){let x=m0(Ja[h.componentType]);l.multiplyScalar(x)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}r.expandByVector(a)}n.boundingBox=r;let o=new Xn;r.getCenter(o.center),o.radius=r.min.distanceTo(r.max)/2,n.boundingSphere=o}function Fb(n,e,t){let i=e.attributes,r=[];function s(o,a){return t.getDependency("accessor",o).then(function(l){n.setAttribute(a,l)})}for(let o in i){let a=p0[o]||o.toLowerCase();a in n.attributes||r.push(s(i[o],a))}if(e.indices!==void 0&&!n.index){let o=t.getDependency("accessor",e.indices).then(function(a){n.setIndex(a)});r.push(o)}return gt.workingColorSpace!==yn&&"COLOR_0"in i&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${gt.workingColorSpace}" not supported.`),jr(n,e),DT(n,e,t),Promise.all(r).then(function(){return e.targets!==void 0?CT(n,e.targets,t):n})}function zb(n,e,t,i){let r=new hn;function s(d){let u=r.load("textures/"+d+".jpg");return u.wrapS=u.wrapT=tn,u.anisotropy=4,u}t.normalMap=s("wood_normal"),t.normalScale.setScalar(.68),t.roughnessMap=s("wood_rough"),t.bumpMap=null;let o=s("rock_ao");o.channel=0;let a=new Vt({vertexColors:!0,map:s("rock_diff"),normalMap:s("rock_nor_gl"),roughnessMap:s("rock_rough"),aoMap:o,aoMapIntensity:.86});a.map.colorSpace=pt;let l=new Vt({vertexColors:!0,roughness:.44}),c=new Vt({vertexColors:!0,roughness:1,bumpMap:a.map,bumpScale:.002});new tf().load("textures/workshop.glb",({scene:d})=>{if(i.aborted)return Is(d);d.traverse(u=>{u instanceof rt&&(u.material=u.name==="Gritstone"?a:u.name==="Clay"?l:c)}),n.add(d),e.visible=!1},void 0,()=>{i.aborted||console.warn("Workshop masonry unavailable, retaining iron hood")})}function Hb({box:n,cyl:e,piece:t,timber:i,metal:r,iron:s,beam:o,oak:a,brick:l,rand:c,software:d,lit:u,halo:h}){let p=Math.PI;for(let g of[-1,1]){for(let f of[-4.24,4.26])for(let y of[g*1.74,g*5]){let v=Math.abs(y)>3?-g:g;n(y+v*.54,2.85,f,.168,1.42,.156,i,o,.014,0,-v*.79),n(y,3.34,f,.154,.149,.39,i,a,.012);for(let b of[2.48,3.26])e(y,b,f,.027,.027,.29,i,a,p/2,0,9)}for(let f of[2])n(g*4.94,1.69,f,.185,3.39,.17,i,o,.012),n(g*4.51,2.82,f,.16,1.36,.14,i,o,.012,0,g*.78);for(let f=0;f<8;f++)n(g*(1.99+f*.178),1.21,4.47,.173,2.34,.081,i,f%3?o:a,.008);for(let f of[.42,1.98]){n(g*2.56,f,4.53,1.48,.104,.052,r,s,.009),e(g*1.82,f,4.52,.048,.048,.25);for(let y=0;y<6;y++)e(g*(1.99+.223*y),f,4.57,.023,.023,.036,r,8615015,p/2,0,8)}if(n(g*2.61,1.18,4.54,.124,1.86,.058,i,o,.009,0,-g*.72),g<0)for(let f of[1.08,2.96])n(3.36,f,-4.29,3.31,.155,.28,i,o,.013),n(5,f,-2.14,.28,.155,4.12,i,o,.013);n(3.33+g*.87,2.01,-4.29,.093,1.87,.14,i,o,.008),n(5,2.01,-2.12+g*.96,.13,1.87,.105,i,o,.009)}for(let g=0;g<17;g++){let f=1.92+g*.18;n(f,2.69,-4.26,.023,.48,.029,r,s,0,0,g%2?.39:-.39)}n(3.35,2.46,-4.29,3.28,.067,.13,i,o);for(let g of[1.52,2.12]){n(4.78,g,1.64,.42,.118,2.91,i,a,.012);for(let f of[.44,2.78])n(4.81,g-.18,f,.067,.41,.088,i,o,.007,0,-.81)}let m=new un(1.74,1.38,36,26),x=m.attributes.position;for(let g=0;g<x.count;g++){let f=x.getX(g),y=x.getY(g),v=Math.max(0,Math.abs(f)-.56);x.setXYZ(g,Math.sign(f)*(Math.min(.56,Math.abs(f))+.09*Math.sin(v*5))+.009*Math.cos(27*y),.74-v*.84+.015*Math.sin(21*f+2*Math.sin(y*5))+.007*Math.sin(39*y+5*f),-y+.022*Math.sin(9*f))}if(m.computeVertexNormals(),t(m,l,3625042,4.29,0,1.56),!d){for(let g of[-1,1]){let f=g*1.52,y=-2.04;for(let v=0;v<12;v++)t(new wn(.041,.009,5,12).scale(.78,1.55,1),r,s,f,3.17-v*.102,y,0,v%2?1.48:.14);t(new wn(.081,.014,7,18,4.85),r,s,f,1.905,y,0,.33,1.57)}for(let g of[-1,1]){for(let f=0;f<4;f++)n(4.11,.09+f*.119,2.9+g*.29,.92,.11,.04,i,o,.006),n(4.11+g*.44,.09+f*.119,2.9,.05,.11,.56,i,a,.006);for(let f of[-1,1]){n(4.11+g*.39,.27,2.9+f*.323,.076,.53,.038,i,a,.006);for(let y of[.09,.45])e(4.11+g*.39,y,2.9+f*.345,.014,.014,.014,r,s,p/2,0,7)}}for(let g=0;g<18;g++)t(new wn(.221+g*.003,.013,5,28),i,g%2?a:o,3.59,.027+g*.023,-3.45,p/2);for(let g=0;g<16;g++){let f=g*p/8;n(3.59+.25*Math.sin(f),.22,-3.45+.25*Math.cos(f),.016,.44,.019,i,a,0,f,0,.13)}for(let g of[3.92,4.05,4.17]){let f=.11+c()*.14;e(g,.94+f/2,-3.4,.033,.041,f,l,16505244),e(g,.965+f,-3.4,.001,.014,.057,u,16767107),h(g,.965+f,-3.4,.24,16758360,.46)}}}function Gb(n,e){let t={value:0};for(let[o,a]of[[2.18,.68],[3.26,1.37],[4.5,.72]]){let l=new rt(new un(1,1),new rn({side:Dt,transparent:!0,depthWrite:!1,blending:Cr,uniforms:{origin:{value:o},width:{value:a},time:t},vertexShader:`uniform float origin,width; varying vec2 v; varying float fade;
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
       }`}));l.frustumCulled=!1,n.add(l)}let i=new ct,r=new We(new Float32Array(72),3);i.setAttribute("position",r);let s=new Yi(i,new Ii({size:.59,map:e,transparent:!0,opacity:.12,color:11773082,depthWrite:!1}));return s.frustumCulled=!1,n.add(s),o=>{t.value=o;for(let a=0;a<24;a++){let l=(o*.39+a*.618)%1;r.setXYZ(a,(1-l*.64)*.75*Math.sin(a*5)+.1*Math.sin(o+l*7),1.02+l*1.34,-3.08-.31*l)}r.needsUpdate=!0}}function Vb({shadow:n,piece:e,software:t,box:i,cyl:r,timber:s,beam:o,oak:a,metal:l,iron:c,brick:d,brass:u,lump:h,rand:p}){let m=Math.PI;function x(f,y){n(f,y,3.6,1.95);for(let v of[-1,1]){for(let b of[-1,1])i(f+.96*v,.43,y+b*.31,.125,.86,.125,s,o,.01),n(f+.96*v,y+b*.31,.51,.51);i(f,.73,y+v*.32,2.16,.17,.09,s,o),i(f+.96*v,.28,y,.1,.12,.81)}for(let v of[-1,1]){i(f+.731*v,.52,y,.082,.76,.094,s,o,.009,0,v*.72);for(let b=-2;b<=2;b++)r(f+.96*v,.932,y+b*.193,.013,.014,.005,l,c,0,0,8)}i(f,.22,y,2.11,.1,.11);for(let v=-2;v<=2;v++)i(f,.87,y+v*.193,2.32,.125,.19,s,a,.009);for(let v of[-1,1])r(f+.96*v,.74,y+.38,.025,.025,.04,l,c,m/2)}function g(f,y,v=1){if(n(f,y,1.46*v,1.46*v),!t){for(let b=0;b<20;b++){let w=new hs;w.moveTo(.36,0),w.bezierCurveTo(.45,.28,.45,.64,.36,.92),w.lineTo(.336,.92),w.bezierCurveTo(.426,.64,.426,.28,.336,0),w.closePath();let M=w.getPoints(5).map(E=>E.multiplyScalar(v)),T=new Mr(M,2,b*m/10,m/10-.006);e(T,s,[10777161,12158553,9856061,9066292,11631700][b%5],f,0,y)}for(let[b,w]of[[.09,.386],[.36,.428],[.57,.428],[.83,.386]]){r(f,b*v,y,(w+.011)*v,(w+.011)*v,.048*v,l,c,0,0,40);for(let M=0;M<10;M++)e(new no(.014*v),l,8681063,f+v*(w+.01)*Math.cos(.628*M),b*v,y+v*(w+.01)*Math.sin(.628*M))}for(let b=-3;b<=3;b++)i(f+b*.095*v,.91*v,y,.093*v,.029*v,2*v*Math.sqrt(.335**2-(b*.095)**2),s,o,.004);return}r(f,.23*v,y,.434*v,.369*v,.46*v,s,o,0,0,14),r(f,.69*v,y,.37*v,.434*v,.46*v,s,a,0,0,14);for(let b of[.09,.36,.57,.84]){let w=(b>.2&&b<.7?.438:.398)*v;r(f,b*v,y,w,w,.062*v,l,c,0,0,14)}r(f,.923*v,y,.357*v,.357*v,.02,s,o)}x(-3.25,-3.65),x(3.25,-3.65),g(-4.45,-2.74),g(-4.34,-1.78,.84),x(3.73,2.9),i(3.73,.942,2.9,2.21,.014,.85,d,6104348);for(let f of[2.5,3.3])i(3.73,.952,f,2.2,.006,.014,l,u);for(let f of[1.52,2.12])i(4.99,f,1.63,.1,.125,2.95,s,o);i(-4.57,.87,.54,.78,.125,1.24,s,a);for(let f of[-4.83,-4.31])for(let y of[.04,1.05])i(f,.42,y,.09,.85,.09,s,o);i(-4.57,.65,.54,.75,.15,1.13,s,o);for(let f=0;f<4;f++)for(let y=0;y<5-f;y++){let v=-4.1+y*.19+f*.09,b=-3.53+p()*.15;r(v,1.02+f*.16,b,.097,.094,.67,s,o,m/2,0,9),r(v,1.02+f*.16,b+.338,.082,.082,.01,s,13345139,m/2,0,9)}for(let f of[-1,1])i(-2.76+f*.38,1.06,-3.61,.049,.26,.74),i(-2.76,1.06,-3.61+f*.36,.8,.26,.045);for(let f=0;f<35;f++)h(-3.03+p()*.54,1.19+p()*.1,-3.87+p()*.51,.104,.113,.098,d,p()<.5?3289907:6841185);for(let f=0;f<3;f++)i(-3.05,1.92+f*.33,-4.17,2.12,.137,.081,s,o);for(let f=0;f<7;f++){let y=-3.96+f*.282,v=1.95+p()*.25;r(y,v,-4.03,.022,.025,.7,s,a),i(y,v+.31,-4.03,.216,.131,.12,l,c,.015),r(y,2.25,-4.07,.015,.015,.19,l,u,m/2)}}function cr(n){return()=>(n=n*16807%2147483647,n/2147483647)}function Fo(n,e,t){let i=document.createElement("canvas");i.width=n,i.height=e,t(i.getContext("2d"));let r=new ni(i);return r.wrapS=r.wrapT=tn,r.anisotropy=4,r}function Wb(){let n=cr(321),e=Float32Array.from({length:65536},()=>n()-.5);function t(u,h,p){u*=p,h*=p;let m=Math.floor(u),x=Math.floor(h),g=m&p-1,f=m+1&p-1,y=(x&p-1)*256,v=(x+1&p-1)*256;return u-=m,h-=x,u=u*u*(3-2*u),h=h*h*(3-2*h),(e[g+y]*(1-u)+e[f+y]*u)*(1-h)+(e[g+v]*(1-u)+e[f+v]*u)*h}let i=Fo(512,512,u=>{let h=u.createImageData(512,512);for(let p=0;p<512*512;p++){let m=p%512/512,x=(p>>9)/512,g=t(m,x,4)*.4+t(m,x,8)*.3+t(m,x,16)*.19,f=t(m,x,32)*.2+t(m,x,64)*.16+t(m,x,128)*.22,y=.68+g+f+t(m,x,256)*.27+(n()-.5)*.27,v=p*4;h.data[v]=h.data[v+1]=h.data[v+2]=y*255,h.data[v+3]=255}u.putImageData(h,0,0);for(let p=0;p<3300;p++){u.strokeStyle=n()<.5?"#140d0744":"#fff5dc27",u.lineWidth=n()*1.4;let m=n()*512,x=n()*512;u.beginPath(),u.moveTo(m,x),u.lineTo(m+4*n(),x+(n()-.5)*3),u.stroke()}}),r=new Vt({roughness:.84,vertexColors:!0}),s=new Vt({map:i,bumpMap:i,bumpScale:.004,roughness:.92,vertexColors:!0}),o=new Vt({bumpMap:i,bumpScale:.0015,roughnessMap:i,roughness:.69,metalness:.74,vertexColors:!0}),a=new io({vertexColors:!0}),l=new xt({vertexColors:!0}),c=Fo(128,128,u=>{let h=u.createRadialGradient(64,64,0,64,64,64);h.addColorStop(0,"#000f"),h.addColorStop(.46,"#000b"),h.addColorStop(1,"#0000"),u.fillStyle=h,u.fillRect(0,0,128,128)}),d=Fo(128,128,u=>{let h=u.createRadialGradient(64,64,0,64,64,64);for(let[p,m]of[[0,1],[.12,.65],[.36,.21],[.66,.06],[1,0]])h.addColorStop(p,"rgba(255,255,255,"+m+")");u.fillStyle=h,u.fillRect(0,0,128,128)});return{timber:r,brick:s,metal:o,flat:a,lit:l,shade:c,glow:d}}function qb(n,e,t,i){let r={value:0},s=new rn({transparent:!0,depthWrite:!1,blending:Cr,side:Dt,uniforms:{time:r},vertexShader:"varying vec2 q;void main(){q=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 q;uniform float time;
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
 `});for(let o=0;o<3;o++){let a=new rt(new un(1.65-o*.22,1.1-o*.23),s);a.position.set(e+.07*o,t+.55-o*.115,i+o*.19),a.rotation.y=(o-1)*.37,n.add(a)}return r}var $c=[{form:"porch",x:-9.8,z:26,yaw:2.05,half:4.05,rise:.24},{form:"croft",x:23,z:4,yaw:-1.87,half:3.82,rise:.14},{form:"hall",x:-23,z:-.8,yaw:1.7,half:3.38,rise:.08},{form:"hall",x:9,z:-23,yaw:-.92,half:3.92,rise:.24},{form:"croft",x:18,z:-28,yaw:-.15,half:3.27,rise:0},{form:"croft",x:-28,z:15,yaw:1.22,half:3.55,rise:.04}];function Xb(n,e){let t=Math.hypot(n,e);return fn.smoothstep(t,13,32)*(1.15+.44*Math.sin(.31*n+.16*e)+.35*Math.cos(.33*e-.11*n))}function Yc(n,e){let t=Xb(n,e);for(let i of $c){let r=(n-i.x)**2+(e-i.z)**2;r<49&&(t=fn.lerp(Xb(i.x,i.z),t,fn.smoothstep(r,16,49)))}return t}var x0=[[15,19,11.9,10,1],[19,22,8,-6,0],[24,26,12,9,0],[10,25,7.2,-6.2,1],[26,15,9.6,8,1],[30,19,6,4.6,0],[-16,-17,13,-11,1],[-22,-21,11,7,0],[-18,-25,8,7,1],[-12,-19,8,6,0],[-22,-10,8.1,7.7,1],[-14.5,16.2,10.8,-9.2,1],[-18,18.7,8,6,0],[-16.5,29,11,-8.2,0],[-22,31,11.7,11,1],[-5,34,6.3,4.8,1],[7.2,35,4.9,-3.8,0],[12.6,8.7,10.3,8,0],[26,-1,8,-7.2,1],[32,-3,12,8,0],[16,-13,10.9,9.1,1],[18,-11,7,-5,0],[32,-20,9,8,1],[2.6,-29,9.7,8.2,1],[-3.5,-16,7.7,5,0],[-13.7,4.5,9,7,0],[-29,4,10,9,1],[-35,10,7,-5,0]];function $b(n,e){let t=cr(608);for(let{x:r,z:s,half:o,yaw:a}of $c)e(r-1.25,s-.65,o*2+1.7,6.1,.48,5,-a),e(r,s,o*2+.54,4.85,.78,3,-a);let i=n.createRadialGradient(0,0,0,0,0,1);i.addColorStop(0,"rgba(0,0,0,.32)"),i.addColorStop(1,"rgba(0,0,0,0)"),n.fillStyle=i;for(let[r,s,o,a]of x0){e(r,s,1.35,.97,.66,5),e(r-o*.24,s-o*.13,o*.56,.32,.42,3,.5),e(r-o*.56,s-o*.28,Math.abs(a)*.8,Math.abs(a)*.48,.33,17,.45);for(let l=0;l<46;l++){let c=Math.sqrt(t())*a*.45,d=t()*Math.PI*2;n.save(),n.translate(r-o*.67+c*Math.cos(d),s-o*.19+c*.7*Math.sin(d)),n.scale(.7+t(),.4+t()),n.fillRect(-1,-1,2,2),n.restore()}}}function NT(n){let e=new hn().load("textures/vale.png");e.colorSpace=pt;let t=new xt({map:e,side:Mn,fog:!1});t.onBeforeCompile=r=>{r.fragmentShader=r.fragmentShader.replace("#include <map_fragment>",`
      vec2 p = vec2((1.-vMapUv.x)*.89, .39 + (vMapUv.y-.5)*3.95);
      vec3 field = texture2D(map,p).rgb;
      vec3 end = texture2D(map,p+vec2(.89,0.)).rgb;
      field = mix(end,field,smoothstep(0.,.11,p.x));
      vec3 blue = mix(vec3(.61,.72,.83),vec3(.23,.39,.62),smoothstep(.56,.9,vMapUv.y));
      field = field*vec3(1.13,1.17,1.23) + vec3(.035,.044,.052);
      field = mix(vec3(.244,.209,.13),field,smoothstep(.368,.434,p.y));
      diffuseColor.rgb = mix(field,blue,smoothstep(.58,1.,p.y));
    `)};let i=new Yn(56,48,32,.78*Math.PI,Math.PI);for(let r of[0,Math.PI]){let s=new rt(i,t);s.rotation.y=r,s.position.set(0,1.59,4),s.renderOrder=12,n.add(s)}}function Yb(n,e){NT(n);let t=cr(716),i=[],r=[],s=[],o=[];function a(g,f,y,v,b,w,M,T,E,S,_,A){let R=v<2,I=new qe(w).multiplyScalar(A),L=Math.cos(b),O=-Math.sin(b),B=i.length/3,D=R?3:1;for(let P=0;P<=D;P++){let G=P/D,V=y*(G-(_-M)/(E-M)),q=g+V*L,te=f+V*O,ne=R&&(P===0||P===D),W=Yc(q,te)-(R?v*.18:.23);for(let z of ne?[.18]:[0,1]){let ee=z?1:R?.89:.42;i.push(q,W+z*v,te),r.push(I.r*ee,I.g*ee,I.b*ee,ne?0:R&&!z?.17:1),s.push((M+G*(E-M))/1536,1-(S+z*(T-S))/1024)}}R?o.push(B,B+1,B+2,B+1,B+3,B+4,B+1,B+4,B+2,B+3,B+5,B+4):o.push(B,B+2,B+3,B,B+3,B+1)}for(let[g,f,y,v,b]of x0){let w=Math.atan2(-g,5-f),M=t()>.5?16773086:15201260;b?a(g,f,v,y,w,M,740,0,1535,834,1075,1.25):a(g,f,v,y,w,M,0,0,729,834,365,.94)}let l=o.length;function c(g,f,y,v,b){let w=t()*1060;y*=1-.9*fn.smoothstep(e(g,f),.02,.51),a(g,f,y*(2.5+t()),y,v,12636066,w,848,w+440,1015,w+220,b)}function d(g,f,y,v,b){for(let w=0;w<v;w++){let M=t()*Math.PI*2,T=t()*y;c(g+Math.cos(M)*T,f+Math.sin(M)*T,b*(.46+t()*.64),Math.atan2(-g,5-f)+Math.sin(M)*.9,.78+t()*.6)}}for(let[g,f]of x0)d(g,f,2.4,17,.74);for(let{x:g,z:f,half:y,yaw:v}of $c)for(let b of[-1,1])for(let w=0;w<46;w++){let M=w<16,T=M?b*(y+.16+t()*.55):(t()*2-1)*(y+.5),E=M?t()*5-2.5:b*(2.25+t()*.72);!M&&b===1&&Math.abs(T)<1.15||c(g+T*Math.cos(v)+E*Math.sin(v),f-T*Math.sin(v)+E*Math.cos(v),.38+t()*.64,v+(M?Math.PI/2:0)+t()-.5,.4+t()*.46)}for(let g=0;g<230;g++){let f=t()*Math.PI*2,y=30+t()*9;d(Math.cos(f)*y,Math.sin(f)*y,3.3,6,.78+t()*.72)}for(let g=0;g<115;g++){let f=t()*44-22,y=t()*41-19;Math.abs(f)<11&&y<13&&y>-10||d(f,y,2.5,10,.47+t()*.33)}for(let[g,f]of[[16,30],[11,33],[20,29],[-14,28],[-22,21],[9,20]])d(g,f,5.6,28,1.08);for(let[g,f]of[[5,14],[6,18],[10,14],[-4,15],[-7,18],[-10,14],[2,12],[-1,12],[9,7],[-10,8],[13,3],[-13,10]])d(g,f,2.7,20,.56);let u=new ct;u.setAttribute("position",new We(i,3)),u.setAttribute("color",new We(r,4)),u.setAttribute("uv",new We(s,2)),u.setIndex(o);let h=new hn().load("textures/meadow.webp");h.colorSpace=pt;let p=new xt({map:h,vertexColors:!0,side:Dt,alphaTest:.37}),m=new xt({map:h,vertexColors:!0,side:Dt,transparent:!0,opacity:.91,forceSinglePass:!0,depthWrite:!1});u.addGroup(0,l,0),u.addGroup(l,o.length-l,1);let x=new rt(u,[p,m]);x.renderOrder=9,n.add(x)}var BT=[[[0,2],[0,4.3],[-.28,7],[.76,11.56],[1.97,15.4],[.92,18.8],[-2.4,23.3],[-2.7,26],[.9,30],[3,34]],[[1.97,15.4],[4.7,16.9],[9,16.1],[15,12.8],[17.3,8],[16.6,3.9],[12.7,-1.9],[10,-5.4],[10.9,-11],[11.5,-14.9],[8.1,-16.4],[4.8,-19.5],[-2,-22.5],[-6.8,-30],[-8,-34]],[[.92,18.8],[-3.5,20.5],[-9,19.4],[-12,16],[-17.4,11.8],[-18.5,5.7],[-17.2,-.7],[-13,-5.7],[-8,-10],[-5,-14],[-6,-20]]],UT=[[[-2.4,23.3],[-4.8,23.7],[-7.1,24.6]],[[16.6,3.9],[18.8,3.6],[20.9,3.4]],[[-17.2,-.7],[-19,.1],[-20.9,-1]],[[4.8,-19.5],[6,-20.1],[7.3,-21.7]],[[-6,-20],[-4.6,-21.8],[-2,-22.5]],[[10,-5.4],[7.4,-5.85],[3,-5.83]],[[11.5,-14.9],[16.5,-21.6],[17.7,-25.6]],[[-17.4,11.8],[-22,12.9],[-25.3,16]]];function FT(n){return new Ki(n.map(([e,t])=>new H(e,0,t)))}function Kb(n,e){let t=FT(n),i=new Path2D,r=new Path2D,s=t.getSpacedPoints(Math.ceil(t.getLength()*5));for(let o of e?[0,-.76,.76]:[0]){let a=o?r:i;s.forEach(({x:l,z:c},d)=>{let u=s[Math.max(0,d-1)],h=s[Math.min(d+1,s.length-1)],p=h.x-u.x,m=h.z-u.z,x=o*(1+.037*Math.sin(d*.31))/Math.hypot(p,m);d===0?a.moveTo(l+x*m,c-x*p):a.lineTo(l+x*m,c-x*p)})}return{centre:i,tracks:r}}function Zb(n){n.save(),n.globalCompositeOperation="multiply",n.fillStyle="#f00",n.fillRect(-32,-32,64,64),n.globalCompositeOperation="lighter",n.lineJoin=n.lineCap="round";function e(t,i,r){n.strokeStyle=r;for(let s of i)n.lineWidth=s,n.stroke(t)}for(let t of BT){let{centre:i,tracks:r}=Kb(t,!0);e(i,[3.84,3.35,2.92,2.46],"#002000"),e(r,[1.56,1.07,.71,.42],"#001f00"),e(r,[.73,.51,.37,.28,.21,.14,.08],"#000024")}for(let t of UT)e(Kb(t,!1).centre,[1.71,1.33,1.07,.77,.54],"#002b00");n.restore()}function jb(n){let{width:e,height:t}=n,{data:i}=n.getContext("2d").getImageData(0,0,e,t);return(r,s)=>{let o=Math.floor((.5+r/64)*e),a=Math.floor((.5+s/64)*t);return o<0||o>=e||a<0||a>=t?0:i[(a*e+o)*4+2]/255}}function Jb(){let n=cr(381);return Fo(384,384,e=>{e.fillStyle="#423930",e.fillRect(0,0,384,384);for(let t=0;t<12;t++)for(let i=0;i<16;i++){let r=i*24+t%2*12,s=.64+n()*.48,o=Math.floor(n()*3);for(let a of[r,r-384]){if(a+24<0)continue;let l=t*32,c=e.createLinearGradient(0,l,0,l+32);c.addColorStop(0,"#5b5144"),c.addColorStop(.16,"#998f7f"),c.addColorStop(.93,"#d3caba"),c.addColorStop(1,"#fdf0d5"),e.fillStyle=c,e.globalAlpha=Math.min(1,s),e.fillRect(a,l,22,32-o),e.globalAlpha=1;for(let d=0;d<9;d++)e.fillStyle=d%3?"#45352c30":"#fff7dd2c",e.fillRect(a+Math.floor(n()*21),l+n()*6,1+n(),12+n()*14)}}})}function Qb(n,e,t){let{x:i,z:r,yaw:s,half:o,rise:a,form:l}=n,c=l==="hall",d=l==="croft",u=Yc(i,r),h=9006934,p=6507322,m=2.15,x=(d?2.23:2.36)+a,g=x+(c?3.32:d?2.15:2.82),f=(g-x+.23)/(m+.42),y=0,v=1,b=2,w=3,M=4,T=5;function E(D,P=new H(i,u,r)){let G=Math.sin(D),V=Math.cos(D);return(q,te,ne)=>new H(P.x+V*q+G*ne,P.y+te,P.z-G*q+V*ne)}function S(D,P,G,V,q,te,ne,W,z=1){e(ne,W,D(P,V,te),D(G,V,te),D(G,q,te),D(P,q,te),(G-P)*.57,(q-V)*.53,z)}function _(D,P,G,V,q,te){let ne=2*Math.ceil(P/.22),W=z=>q-te*Math.abs(z)-.025;for(let z=0;z<ne;z++){let ee=P*(2*z/ne-1),ie=P*(2*(z+1)/ne-1);e(y,12426099,D(ee,V,G),D(ie,V,G),D(ie,W(ie),G),D(ee,W(ee),G),.14,1,.56)}t(D(-P,V,G),D(P,V,G),.105,p,4)}function A(D,P,G,V,q){for(let te of[-1,1]){let ne=D(-P*te,V,G*te),W=D(P*te,V,G*te),z=D(P*te,q,0),ee=D(-P*te,q,0);if(c){let ie=new H(0,.24,0),ye=ne.clone().add(ie),Pe=W.clone().add(ie),we=z.clone().add(ie),Se=ee.clone().add(ie);e(b,11771255,ye,Pe,we,Se,P*.76,1.23,1.16),e(y,3548694,ee,z,W,ne,P,1.23),e(b,9532230,ne,W,Pe,ye,P*.9,.13),e(b,9202489,W,z,we,Pe,1.6,.1),e(b,9202489,ee,ne,ye,Se,1.6,.1),te===1&&t(we,Se,.19,9795657,6);for(let Ce=-4;Ce<=4;Ce++)t(D(P*Ce/4.3,q+.48,-te*.15),D(P*Ce/4.3,q-.41,te*.58),.055,p,4)}else e(T,d?8881272:12039337,ne,W,z,ee,P*.65,ne.distanceTo(ee)*.28,1.25);t(ne,W,.107,p,4),t(W,z,.098,h,5),t(ee,ne,.098,h,5)}t(D(-P-.06,q,0),D(P+.06,q,0),.13,9798772,6)}function R(D,P,G){S(D,P-.58,P+.58,.62,2.03,G+.055,y,p),S(D,P-.46,P+.46,.78,1.91,G+.09,M,4477019,.55);for(let V=-1;V<=1;V++)t(D(P+V*.24,.77,G+.12),D(P+V*.24,1.93,G+.12),.025,h,4);for(let V of[.72,1.32,1.96])t(D(P-.57,V,G+.13),D(P+.57,V,G+.13),V===1.32?.044:.068,h,4)}let I=E(s);for(let D=0;D<4;D++){let P=E(s+D*Math.PI/2),G=D%2===1,V=G?m:o,q=G?o:m;if(S(P,-V,V,-.74,.39,q,w,7892063),S(P,-V,V,.39,G?x:g-f*m-.027,q,c||d?v:w,c?14860943:d?16313040:11434077,.44),c)for(let te of[-1,1])t(P(te*V,.47,q+.07),P(te*(V-.81),x-.16,q+.07),.074,p,4);for(let te of[.36,x-.07])t(P(-V,te,q+.035),P(V,te,q+.035),.105,h,4);for(let te of G?[-V,V]:[-V,-V*.39,V*.39,V])t(P(te,-.09,q+.035),P(te,x+.04,q+.035),.119,h,4);if(G){if(_(P,m,q,x,g,f),d||R(P,0,q),c){t(P(0,x,q+.04),P(0,g,q+.04),.11,p,4);continue}let te=P(0,g-1.16,q+.045),ne=W=>P(.31*Math.cos(W*Math.PI/6),g-1.16+.31*Math.sin(W*Math.PI/6),q+.045);for(let W=0;W<12;W++){let z=ne(W),ee=ne(W+1);e(M,3156259,te,z,ee,ee),t(z,ee,.032,p,4)}}else{for(let te of d?[1]:[-1,1])R(P,te*V*.66,q);if(d)for(let te of[-1,1]){let ne=V*.66+te*.8;S(P,ne-.19,ne+.19,.69,1.98,q+.09,y,7043424)}}}A(I,o+.35,m+.42,x-.23,g);let L=.92,O=m+(l==="porch"?.87:.04);if(l==="porch"){_(I,L,O,2.15,3.34,(3.34-2.12)/1.06);for(let D of[-1,1]){let P=E(s+D*Math.PI/2,I(0,0,m+.435));S(P,-.435,.435,-.22,2.25,L,y,h,.62),t(I(D*L,-.2,O),I(D*L,2.18,O),.1,h,5)}A(E(s+Math.PI/2,I(0,0,m+.05)),1.24,1.06,2.12,3.34),S(I,-L,L,-.18,2.15,O,y,9864302)}else{for(let D of[-1,1])t(I(D*.69,-.08,O+.02),I(D*.69,2.17,O+.02),.092,h,4);if(t(I(-.83,2.08,O+.04),I(.83,2.08,O+.04),.12,p,4),d){e(T,8945779,I(-1,2.08,O+.78),I(1,2.08,O+.78),I(1,2.48,m),I(-1,2.48,m),.7,.28);for(let D of[-1,1])t(I(D*.74,1.55,O),I(D*.74,2.08,O+.65),.07,p,4)}}S(I,-.62,.62,0,2.08,O+.032,M,3746079);for(let D=0;D<6;D++)S(I,-.54+D*.18,-.37+D*.18,0,1.99,O+.064,y,10652529,.72);for(let D of[.38,1.59])t(I(-.54,D,O+.09),I(.52,D,O+.09),.047,p,4);if(d)return;let B=I(o*(c?.64:-.53),g+(c?.8:.56),-.26);for(let D=0;D<4;D++){let P=E(s+D*Math.PI/2,B);S(P,-.245,.245,-1.7,0,.245,w,8741194,.69),S(P,-.31,.31,-.09,.09,.31,w,5654588)}return B}function ey(n,e,t,i){let r=cr(117),s=Math.PI*2,o=Math.PI,a=Fo(1024,1024,_=>{_.fillStyle="#fff",_.fillRect(0,0,1024,1024);let A=16;_.translate(512,512),_.scale(A,A);function R(I,L,O,B,D,P,G=0){_.save(),_.translate(I,L),_.rotate(G);let V=4*P/A;_.beginPath(),_.rect(-O/2-V,-B/2-V,O+2*V,B+2*V),_.clip(),_.filter="blur("+P+"px)",_.fillStyle="rgba(0,0,0,"+D+")",_.fillRect(-O/2,-B/2,O,B),_.restore()}R(0,1,10.7,10,.42,5),R(-1.32,2.83,10.7,8.6,.38,2);for(let I of[-4.8,-1.68,1.68,4.8])R(I-.51,5.52,.22,3.35,.52,1,.38);for(let I of[-1,1])R(I*3.13-.22,4.74,3.6,.93,.61,2),R(I*7.58,7.86,.63,7,.72,3),R(I*4.92,0,.68,9,.62,4);R(4.04,7.58,2.34,2.62,.65,4,-.38),R(4.38,7.1,2.2,1.22,.83,4,-.36),R(0,11.8,16,.81,.76,3),$b(_,R);for(let I=0;I<550;I++){let L=r()*26-13,O=r()*27-13;Math.abs(L)<5||Math.abs(L)<7&&O>6||(_.fillStyle="rgba(0,0,0,.12)",_.beginPath(),_.ellipse(L,O,r()*.88,r()*.4,0,0,s),_.fill())}Zb(_)}),l=jb(a.image);Yb(n,l);let c=Jb();i&&(a.anisotropy=c.anisotropy=1);let d=[e("rough_woodDiffuse"),e("plastered_wall_03Diffuse"),e("reed_roof_04Diffuse"),e("old_stone_wallDiffuse"),null,c],u=()=>({p:[],uv:[],c:[],indices:[]}),h=d.map(u),p=[],m=H,x=new m(.56,.79,.24).normalize(),g=new m,f=0;function y(_,A,R){return new m(_*Math.cos(f)+R*Math.sin(f)+g.x,A,-_*Math.sin(f)+R*Math.cos(f)+g.z)}function v(_,A,R,I,L,O,B=1,D=1,P=1){let G=h[_],V=new m().crossVectors(I.clone().sub(R),O.clone().sub(R)).normalize(),q=.24+.92*Math.max(0,V.dot(x))+.1*V.y,te=new qe(A).multiplyScalar(q*(_===2?1:.81+r()*.32)),ne=r()*.8,W=[R,I,L,O],z=G.p.length/3;G.indices.push(z,z+1,z+2),L!==O&&G.indices.push(z,z+2,z+3);for(let ee=0;ee<(L===O?3:4);ee++){let ie=W[ee],ye=(ee>1?P:1)*(.6+.4*Math.min(1,Math.max(0,ie.y*3)));G.p.push(ie.x,ie.y,ie.z),G.uv.push(ne+(ee===1||ee===2?B:0),ee>1?D:0),G.c.push(te.r*ye,te.g*ye,te.b*ye)}}function b(_,A,R,I,L=5,O=!1){let B=A.clone().sub(_).normalize(),D=new m().crossVectors(B,Math.abs(B.y)>.92?new m(0,0,1):new m(0,1,0)).normalize(),P=new m().crossVectors(B,D),G=ne=>D.clone().multiplyScalar(R*Math.cos(s*ne/L)).addScaledVector(P,R*Math.sin(s*ne/L));for(let ne=0;ne<L;ne++){let W=G(ne),z=G(ne+1);v(0,I,_.clone().add(W),_.clone().add(z),A.clone().add(z),A.clone().add(W),R*2.5,_.distanceTo(A)*.86)}if(!O)return;let V=h[0],q=new qe(I).multiplyScalar(.92),te=V.p.length/3;for(let ne=0;ne<L;ne++){let W=G(ne);V.p.push(A.x+W.x,A.y+W.y,A.z+W.z),V.uv.push(.5+W.dot(D),.5+W.dot(P)),V.c.push(q.r,q.g,q.b)}for(let ne=1;ne<L-1;ne++)V.indices.push(te,te+ne,te+ne+1)}function w(_,A,R,I,L=1){let O=h[0];h[0]=u(),g.set(_,0,A),f=I;let B=Math.round(R/.51),D=R/B;for(let P=0;P<=B;P++){let G=P===0||P===B,V=L+.065+r()*.17,q=y(P*D,-.08,0),te=y(P*D+r()*.13-.065,V,r()*.04);b(q,te,G?.085:.043,9860183,5,!0),b(te,te.clone().add(new m(.008,.05,0)),G?.066:.031,12231556,5,!0)}for(let P=0;P<Math.floor(L/.065);P++){let G;for(let V=0;V<=B*2;V++){let q=y(V*D/2,.044+P*.065+.021*Math.sin(V*.7+P*.26)+r()*.012,.069*Math.cos(V*o/2+P*o)+r()*.015);G&&b(G,q,.026+r()*.012,[11242086,9728341,7691850,10389102][P%4],4),G=q}}p.push(h[0]),h[0]=O}w(-5,4.29,3.52,0,1.13),w(1.48,4.29,3.52,0,1.13),w(-7.6,4.31,2.6,0),w(5,4.31,2.6,0),w(7.6,4.3,7.26,-o/2,.86),w(-7.6,4.3,7.26,-o/2,.86),w(-7.6,11.56,6.86,0,.89),w(2.26,11.56,5.34,0,.89),g.set(.76,0,11.56),f=0;for(let _ of[-1,1]){let A=1.48*_;b(y(A,-.06,0),y(A,1.18,0),.116,7689017,6),b(y(A,1.16,0),y(A,1.23,0),.127,5458242,6,!0),b(y(0,.15,.04),y(A,.88,.04),.057,9794124,4);for(let R of[.19,.54,.87])b(y(-.02*_,R,0),y(A,R,0),.087,10058069,4),b(y(A*.82,R,-.048),y(A,R,-.048),.064,4867130,4)}b(y(0,.08,0),y(0,.99,0),.073,8805696,5,!0),w(5.08,-4.22,4.27,-o/2,.86),w(-1,-7.2,9,0,.83);let M=$c.map(_=>Qb(_,v,b)).filter(_=>_!==void 0);g.set(0,0,0),f=0;for(let _=0;_<42;_++){let A=-5.46+_*.26,R=3.86+.037*Math.cos(_*.81);v(2,10453843,y(A,R,5.22),y(A+.27,R,5.22),y(A+.27,4.31,5.11),y(A,4.31,5.11),.147,.34);for(let I=0;I<13;I++){let L=A+r()*.26,O=y(L,R-.043-r()*.185,5.244);v(4,8874045,O,O,y(L+.026,R+.05,5.23),y(L,R+.05,5.23))}}g.set(4.46,0,7.07),f=-.36;for(let _ of[-1,1]){let A=_*.91,R=y(A,.62,0);for(let I=0;I<24;I++){let L=(O,B)=>y(A,.62+B*Math.cos(O*s/24),B*Math.sin(O*s/24));b(L(I,.574),L(I+1,.574),.058,9069115),b(L(I,.624),L(I+1,.624),.017,3683638),I%2===0&&b(R,L(I,.57),.034,11371090)}b(y(A-.19,.62,0),y(A+.19,.62,0),.12,8872003,8),b(y(A*.66,.68,-1.01),y(A*.66,.147,2.19),.057,7360822);for(let I=0;I<5;I++){let L=.64+.133*I,O=_*(.538+I*.048);v(0,9596753,y(O,L,-.92),y(O,L,1.05),y(O+_*.04,L+.113,1.05),y(O+_*.04,L+.113,-.92),.88,.09),I<4&&v(0,9596494,y(-.565,L,_*.928),y(.565,L,_*.928),y(.62,L+.116,_*.928),y(-.62,L+.116,_*.928),.8,.08)}for(let I of[-.79,.79])b(y(.5*_,.53,I),y(.778*_,1.4,I),.046,7624254)}v(0,7951667,y(-.57,.61,-1),y(-.57,.61,1),y(.57,.61,1),y(.57,.61,-1)),b(y(-.94,.62,0),y(.94,.62,0),.082,5388072);for(let _=0;_<5900;_++){let A=r()*28-14,R=r()*26-13;if(!(Math.abs(A)>8.8||R<-8||R>12.8||Math.abs(A)<5.28&&R<4.21&&R>-4.83)&&(Math.abs(R-4.48)<.63&&Math.abs(A)>1.58||Math.abs(Math.abs(A)-7.6)<.57||Math.abs(R-11.56)<.81||Math.abs(A)>8||R<-6.8||R>11.2||R>5&&Math.abs(A)>3.4&&r()<.24)){if(l(A+.08,R+.08)>.13)continue;let I=.06+r()**2*.32;for(let L=0;L<8;L++){let O=new m(A+r()*.16,-.01,R+r()*.17),B=O.clone().add(new m(.016+r()*.017,0,.014)),D=O.clone().add(new m(r()*.38-.14,I*(.54+r()*.78),r()*.27-.11));v(4,[7694389,7629108,10454337,6314029][L%4],O,B,D,D,1,1,2.05)}}}let T=e("brown_mud_02Diffuse");function E(_,A){let R=new ct;R.setAttribute("position",new We(_.p,3)),R.setAttribute("color",new We(_.c,3)),A.map&&R.setAttribute("uv",new We(_.uv,2)),R.setIndex(_.indices),n.add(new rt(R,A))}h.forEach((_,A)=>{let R=new xt({vertexColors:!0,map:d[A],side:Dt});if(d[A]&&(R.customProgramCacheKey=()=>"weather"+A,R.onBeforeCompile=I=>{I.uniforms.grit={value:T},I.vertexShader=`varying vec3 wPos;
`+I.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
wPos=position;`),I.fragmentShader=`uniform sampler2D grit;varying vec3 wPos;
`+I.fragmentShader.replace("#include <color_fragment>",`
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
 `)}),A===0)for(let I of p)E(I,R);E(_,R)});let S=M.flatMap((_,A)=>Array.from({length:6},(R,I)=>{let L=new js(new ds({map:t,transparent:!0,depthWrite:!1,color:12695461}));return n.add(L),{p:_,k:A,i:I,o:L}}));return{shade:a,grit:T,update(_){for(let{p:A,k:R,i:I,o:L}of S){let O=(I/6+_*.095+R*.13)%1;L.position.set(A.x-O*O*1.75+Math.sin(I+_)*.09,A.y+O*3.1,A.z+.11*Math.cos(I*_)),L.scale.setScalar(.86+3.61*O),L.material.opacity=.65*(1-O)}}}}function ty({scene:n,software:e,timber:t,glow:i,rand:r,box:s,flat:o,lump:a,brick:l}){let c=Math.PI,d=new hn,u=new Map;function h(T,E=!1){let S=T+(E?"-srgb":""),_=u.get(S);if(_)return _;let A=d.load("textures/"+T+".jpg");return E&&(A.colorSpace=pt),A.wrapS=A.wrapT=tn,A.anisotropy=e?1:6,u.set(S,A),A}t.map=h("rough_woodDiffuse"),t.bumpMap=t.map,t.bumpScale=.003;let p=new Vt({roughness:.94,map:h("old_stone_wallDiffuse"),vertexColors:!0});p.bumpMap=p.map,p.bumpScale=.009;let m=ey(n,h,i,e),x=h("brown_mud_02Diffuse",!0),g=h("sparse_grassDiffuse",!0),f=h("dirt_floorDiffuse",!0),y=h("dirt_floornor_gl");f.repeat.set(13,13),y.repeat.copy(f.repeat);let v=OT(r),b=new xt({vertexColors:!0,map:f});b.addEventListener("dispose",()=>{for(let T of[x,g,y,m.shade,m.grit])T.dispose()});let w={value:1};b.onBeforeCompile=T=>{T.uniforms.hearthLight=w,T.uniforms.grain={value:y},T.uniforms.sod={value:g},T.uniforms.mud={value:x},T.uniforms.ao={value:m.shade},T.fragmentShader=`uniform float hearthLight; uniform sampler2D grain,mud,sod,ao;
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
 `)};let M=new rt(v,b);M.renderOrder=4,n.add(M);for(let T=0;T<780;T++){let E=r()*10-5,S=r()*8.7-4.35;if(!(Math.abs(E)<2.8&&Math.abs(S)<2.8&&r()<.88))if(r()<.48)s(E,.006,S,.005+r()*.008,.004,.06+r()*.18,o,r()<.5?11635530:8480311,0,r()*c);else{let _=.009+r()**3*.055;a(E,.003,S,_,_*.45,_*.71,l,r()<.65?6837056:3156261)}}return{yard:m,rubble:p,hearthLight:w}}function OT(n){let e=new un(64,64,144,144);e.rotateX(-Math.PI/2);let t=e.attributes.position,i=[],r=s=>s+Math.sign(s)*(Math.max(0,Math.abs(s)-16)/16)**2*18;for(let s=0;s<t.count;s++){let o=r(t.getX(s)),a=r(t.getZ(s));t.setX(s,o),t.setZ(s,a),e.attributes.uv.setXY(s,.5+o/64,.5-a/64);let l=Math.max(Math.min((o-1.75)*2,(-a-3.6)*1.1),Math.min((o-4)*1.2,(-a+.42)*2)),c=fn.smoothstep(Math.max(l,a-3.9,Math.abs(o)-5,-a-4),-1.25,1.25),d=Math.exp(-.83*o*o-.52*(a+2.48)**2),u=.64+.16*Math.sin(3*o+a)*Math.cos(2*a)+n()*.16-d*.42,h=Math.exp(-.44*o*o-.46*(a+2.74)**2);i.push(u*(.169+c*.59)+h*.74,u*(.146+c*.66)+h*.22,u*(.133+c*.71)+h*.06),t.setY(s,Yc(o,a)-.006+n()*.009+c*.004*Math.sin(4*a+o))}return e.computeVertexNormals(),e.setAttribute("color",new We(i,3)),e}var Kc=new H;function Si(n,e,t,i,r,s){let o=2*Math.PI*r/4,a=Math.max(s-2*r,0),l=Math.PI/4;Kc.copy(e),Kc[i]=0,Kc.normalize();let c=.5*o/(o+a),d=1-Kc.angleTo(n)/l;return Math.sign(Kc[t])===1?d*c:a/(o+a)+c+c*(1-d)}var rf=class extends _n{constructor(e=1,t=1,i=1,r=2,s=.1){if(r=r*2+1,s=Math.min(e/2,t/2,i/2,s),super(1,1,1,r,r,r),r===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let a=new H,l=new H,c=new H(e,t,i).divideScalar(2).subScalar(s),d=this.attributes.position.array,u=this.attributes.normal.array,h=this.attributes.uv.array,p=d.length/6,m=new H,x=.5/r;for(let g=0,f=0;g<d.length;g+=3,f+=2)switch(a.fromArray(d,g),l.copy(a),l.x-=Math.sign(l.x)*x,l.y-=Math.sign(l.y)*x,l.z-=Math.sign(l.z)*x,l.normalize(),d[g+0]=c.x*Math.sign(a.x)+l.x*s,d[g+1]=c.y*Math.sign(a.y)+l.y*s,d[g+2]=c.z*Math.sign(a.z)+l.z*s,u[g+0]=l.x,u[g+1]=l.y,u[g+2]=l.z,Math.floor(g/p)){case 0:m.set(1,0,0),h[f+0]=Si(m,l,"z","y",s,i),h[f+1]=1-Si(m,l,"y","z",s,t);break;case 1:m.set(-1,0,0),h[f+0]=1-Si(m,l,"z","y",s,i),h[f+1]=1-Si(m,l,"y","z",s,t);break;case 2:m.set(0,1,0),h[f+0]=1-Si(m,l,"x","z",s,e),h[f+1]=Si(m,l,"z","x",s,i);break;case 3:m.set(0,-1,0),h[f+0]=1-Si(m,l,"x","z",s,e),h[f+1]=1-Si(m,l,"z","x",s,i);break;case 4:m.set(0,0,1),h[f+0]=1-Si(m,l,"x","y",s,e),h[f+1]=1-Si(m,l,"y","x",s,t);break;case 5:m.set(0,0,-1),h[f+0]=Si(m,l,"x","y",s,e),h[f+1]=1-Si(m,l,"y","x",s,t);break}}};function ny({scene:n,fallback:e,hoodIron:t,software:i,piece:r,metal:s,iron:o,cyl:a,lit:l,box:c,halo:d,light:u,batches:h,streetStone:p,streetWood:m}){let x=Math.PI,g=H;function f(b,w,M){for(let T=w+.23;T<3.42;T+=.114)r(new wn(.047,.009,5,10).scale(.73,1.6,1),s,o,b,T,M,0,T%.228<.114?0:x/2);a(b,w,M,.106,.106,.298,l,16763498);for(let T=0;T<6;T++)c(b+.112*Math.sin(T*x/3),w,M+.112*Math.cos(T*x/3),.018,.341,.018,s);a(b,w+.205,M,.052,.175,.131),a(b,w-.167,M,.142,.119,.058),d(b,w,M,.99,16755277,.53),u(b,w,M,16753232,1.64,4)}f(-2.33,2.34,-2.96),f(-1.87,2.54,3.26),n.add(new ec(12179455,14194018,.46)),u(3.59,2.2,-4.75,12902911,10.8,7),u(5.46,2.51,-1.18,12902911,9.8,7),u(0,2.24,5.43,16772559,17,7),u(-1.4,2.7,.7,16758132,1.32,4.8);let y=n.children.filter(b=>b.isPointLight),v={value:0};for(let[b,w]of h){let M=So(w);if(b===p||b===m){let{position:S,normal:_,color:A}=M.attributes;for(let R=0;R<S.count;R++){let I=.46+.35*Math.min(1,S.getY(R)*.52)+.16*_.getZ(R)+.19*_.getY(R);A.setXYZ(R,I*A.getX(R),I*A.getY(R),I*A.getZ(R))}}w.forEach(S=>S.dispose());let T=b;if(i&&!b.isMeshBasicMaterial){let{position:S,normal:_,color:A}=M.attributes,R=new g,I=new g,L=new g;for(let O=0;O<S.count;O++){R.fromBufferAttribute(S,O),I.fromBufferAttribute(_,O);let B=.078+.004*I.y,D=.073+.035*I.y,P=.079+.057*I.y;for(let G of y){L.subVectors(G.position,R);let V=L.length();if(V>=G.distance)continue;let q=Math.max(0,I.dot(L)/V),te=G.intensity*q*(1-(V/G.distance)**4)**2/(x*Math.max(.05,V**1.65));B+=G.color.r*te,D+=G.color.g*te,P+=G.color.b*te}A.setXYZ(O,B*A.getX(O),D*A.getY(O),P*A.getZ(O))}b.map&&(b.map.anisotropy=1),T=new xt({map:b.map,vertexColors:!0}),T.onBeforeCompile=O=>{O.uniforms.pulse=v,O.vertexShader=`uniform float pulse;
`+O.vertexShader.replace("#include <color_vertex>",`
          #include <color_vertex>
          vec3 hearth = position - vec3(0.,1.26,-2.78);
          vColor.rgb *= 1. + pulse * exp(-.32*dot(hearth,hearth));`)}}T.isMeshBasicMaterial&&(M.deleteAttribute("normal"),T.map||M.deleteAttribute("uv")),(b===t?e:n).add(new rt(M,T))}return v}function Wi(n,e,t,i=0,r=0,s=0){let o=new rt(e,t);return o.position.set(i,r,s),n.add(o),o}var Oo=n=>new Vt({color:n,roughness:.85}),zT=new Yn(1,16,12);function zo(n,e,t,i,r,s,o,a){let l=Wi(n,zT,e,t,i,r);return l.scale.set(s,o,a),l}function Zc(n,e,t,i,r,s=i){return Wi(n,new Rn(i,s,r,32),e,0,t)}function b0(n){let e=new Map;for(let t of n.children){t.updateMatrix(),e.has(t.material)||e.set(t.material,[]);let i=t.geometry.clone().applyMatrix4(t.matrix);e.get(t.material).push(i)}n.clear();for(let[t,i]of e)Wi(n,So(i),t)}function iy(n){let e=new Mt;n.add(e);let t=Oo(11832161),i=Oo(5647131),r=Oo(16307343),s=Oo(3152917);t.map=new hn().load("textures/oak.png"),t.map.colorSpace=pt;let o=document.createElement("canvas");o.width=o.height=256;let a=o.getContext("2d");a.fillStyle="#cfcbc3",a.fillRect(0,0,256,256);for(let x=0;x<256;x++)a.fillStyle=x%4?"#ffffff30":"#29160555",a.fillRect(x,0,1,256),a.fillRect(0,x,256,1);for(let x=0;x<9e3;x++)a.fillStyle=x%2?"#27150840":"#ffffff55",a.fillRect(Math.random()*256,Math.random()*256,1,4);let l=new ni(o);l.wrapS=l.wrapT=tn,l.repeat.set(4,2);let c=x=>new Vt({color:x,map:l,bumpMap:l,bumpScale:.002}),d=c(15185525),u=c(11615017),h=Oo(13535546);for(let x of[-1,1])Wi(n,new _n(1,.12,.14),t,0,.06).rotation.y=x*.8;Wi(e,new _n(.15,1.68,.16),t,0,.84),Wi(e,new _n(1.55,.12,.12),t,0,1.36);function p(x,g,f,y){let v=new Mr(g.map(([w,M])=>new Me(w,M)),64),b=v.attributes.position;for(let w=0;w<b.count;w++){let M=Math.atan2(b.getX(w),b.getZ(w)),T=b.getY(w),E=1+.019*Math.sin(M*15+T*6)+.012*Math.cos(M*23-T*11);b.setXYZ(w,b.getX(w)*E,T+.006*Math.sin(M*7),b.getZ(w)*E*y)}v.computeVertexNormals(),Wi(e,v,x,0,f)}p(d,[[0,0],[.23,.02],[.26,.19],[.278,.4],[.31,.63],[.27,.72],[0,.78]],.75,.76),p(u,[[.29,0],[.32,.13],[.35,.26],[.38,.38],[.3,.46],[.16,.49]],1.02,.77),p(d,[[0,0],[.14,.035],[.185,.14],[.18,.32],[.13,.39],[.06,.41],[0,.42]],1.52,.91);for(let x of[1.49,1.52,1.55])Zc(e,u,x,.204-(x-1.49),.039);for(let x of[.83,.88,1.04])Zc(e,i,x,x>1?.31:.27,.048).scale.z=.81;for(let x of[-1,1]){for(let[g,f,y,v]of[[.485,.132,.34,d],[.37,.159,.15,u],[.44,.162,.025,h],[.604,.14,.059,i],[.645,.143,.014,r]]){let b=Zc(e,v,1.36,f,y);b.position.x=x*g,b.rotation.z=Math.PI/2}for(let g of[-1,1]){zo(e,s,x*.07,1.765,.154,.012,.04,.011).rotation.z=g*.76;for(let f=0;f<8;f++)zo(e,r,x*(.182+f*.01),1.13+f*.038,.208+f*.0018,.004,.018,.006).rotation.z=g*.9}}for(let x=-4;x<=4;x++)zo(e,s,x*.019,1.664+x*x*.0016,.17-x*x*.0013,.004,.013,.006).rotation.z=.35;for(let[x,g,f]of[[.219,.274,i],[.184,.287,d],[.082,.3,u]])Wi(e,new _n(x,x,.022),f,0,1.278,g).rotation.z=Math.PI/4;for(let x=0;x<4;x++)for(let g=-4;g<=4;g++){let f=(x+.5)*Math.PI/2;zo(e,r,.099*Math.cos(f)-g*.021*Math.sin(f),1.278+.099*Math.sin(f)+g*.021*Math.cos(f),.288,.003,.007,.003).rotation.z=f}let m=[h,r,Oo(9984032)];for(let x=0;x<360;x++){let g=x*2.4,f=x%2?1:-1,y=.065+Math.random()*.13,v=new Rn(.001,.004,y,4);x<180?Wi(e,v,m[x%3],.21*Math.sin(g),.79-y*.34,.15*Math.cos(g)).rotation.z=.4*Math.sin(g):Wi(e,v,m[x%3],f*(.64+y*.36),1.36+.109*Math.sin(g),.102*Math.cos(g)).rotation.z=-f*(1.64+.32*Math.sin(g))}return b0(e),e}var ry=24;function v0(n,e,t,i=[]){let r=new Ki(t.map(([g,f,y])=>new H(g,f,y)),!1,"catmullrom",.43),s=[],o=[],a=[],l=[],c=ry,d=(t.length-1)*6,u=new H(1,0,0),h=new H,p=new H,m=g=>Math.sign(g)*Math.abs(g)**.76;for(let g=0;g<=d;g++){let f=g/d,y=r.getPoint(f),v=r.getTangent(Math.min(f,1-12/d));p.crossVectors(v,u).normalize(),h.crossVectors(p,v).normalize();let b=Math.min(Math.floor(g/6),t.length-2),w=T=>fn.lerp(t[b][T],t[b+1][T],g/6-b),M=0;for(let T of i)M+=Math.exp(-(((f-T)*d/1.15)**2));for(let T=0;T<c;T++){let E=T*2*Math.PI/c,S=m(Math.cos(E)),_=m(Math.sin(E)),A=y.clone().addScaledVector(h,S*w(3)*(1-.06*M)).addScaledVector(p,_*w(4)*(1-.11*M));s.push(A.x/1e3,A.y/1e3,A.z/1e3);let R=(1-.49*Math.abs(S)**6)*(1-.42*M)*(.65+.35*Math.min(1,f*5));if(l.push(R,R,R),a.push(T/c,f*1.8),g<d){let I=g*c+T,L=g*c+(T+1)%c;o.push(I,L,I+c,L,L+c,I+c)}}}let x=new ct;return x.setAttribute("position",new We(s,3)),x.setAttribute("uv",new We(a,2)),x.setAttribute("color",new We(l,3)),x.setIndex(o),x.computeVertexNormals(),Wi(n,x,e)}function HT(){let n=document.createElement("canvas");n.width=n.height=256;let e=n.getContext("2d"),t=e.createImageData(256,256),i=913;for(let s=0;s<t.data.length;s+=4){i=Math.imul(i,1664525)+1013904223>>>0;let o=135+(i>>>25)*.9;t.data.set([o,o,o,255],s)}e.putImageData(t,0,0);let r=new ni(n);return r.wrapS=r.wrapT=tn,r.anisotropy=4,r}function sy(n){let e=HT(),t=(g,f=!1)=>new Vt({color:g,vertexColors:f,map:e,bumpMap:e,bumpScale:55e-5,roughness:.69}),i=t(7750957,!0),r=t(5779743,!0),s=t(9458227),o=t(3480597),a=t(4728604),l=new Vt({color:13014866,metalness:.6,roughness:.42}),c=Oo(13738858);v0(n,r,[[-31,-85,44,1,1],[-24,-72,36,40,34],[-15,-58,28,48,37],[-5,-45,18,55,39],[0,-33,10,59,36],[0,-25,3,55,24],[0,-21,0,1,1]],[.34,.41]);let d=[];for(let g=0;g<4;g++){let f=new Mt;n.add(f),d.push(f),f.position.set([.043,.013,-.016,-.043][g],-.029,.026);let y=[15.2,15.6,14.6,12.8][g],v=[1,1.04,.985,.9][g];f.scale.set(1,v,v);let b=v0(f,i,[[0,-22,-9,1,1],[0,-12,2,y,19],[0,4,10,y,18],[0,22,12,y,16],[0,42,10,y,16],[0,56,3,y,15],[0,63,-12,y*.97,14],[0,65,-29,y*.94,14],[0,59,-47,y*.93,13],[0,45,-58,y*.89,13],[0,32,-61,y*.78,11],[0,25,-61,y*.52,7],[0,22,-61,y*.3,4],[0,21,-61,0,0]],[.27,.32,.51,.555,.72]),w=new Mt;f.add(w);let M=b.geometry.attributes.position,T=E=>new H().fromBufferAttribute(M,E*ry+20);for(let E=12;E<47;E+=3){let S=T(E),_=T(E+1).sub(T(E-1));zo(w,c,S.x,S.y,S.z,75e-5,_.length()*.44,75e-5).quaternion.setFromUnitVectors(new H(0,1,0),_.normalize())}b0(w)}let u=new Mt;n.add(u),u.position.set(.025,-.04,-.016),v0(u,i,[[-16,-8,12,0,0],[1,0,2,27,25],[17,14,-9,24,22],[25,34,-16,20,20],[25,54,-24,19,18],[17,72,-31,18,17],[5,82,-31,17,16],[-6,85,-28,16,15],[-14,86,-23,13,13],[-18,86,-20,9,9],[-20,86,-18.5,5,5],[-21,86,-17.75,0,0]],[.27,.38,.43]);let h=new Mt;n.parent.add(h),Zc(h,a,-.67,.045,1.32,.113);for(let[g,f,y,v]of[[-.083,.063,.112,s],[-.03,.065,.012,o],[-.137,.069,.014,o],[-.047,.064,.003,o],[-.118,.064,.003,o],[-.08,.065,.042,a],[-.082,.066,.026,s],[-.181,.063,.066,a],[-.214,.067,.01,o],[-.239,.065,.04,s],[-.26,.067,.008,o]])Zc(h,v,g,f,y);for(let g=0;g<48;g++){let f=g*Math.PI/24;for(let y of[-.041,-.125])zo(h,c,.063*Math.sin(f),y,.063*Math.cos(f),.0027,85e-5,.0011).rotation.y=f;if(g%6===0)for(let[y,v,b]of[[.066,.0075,o],[.067,.0056,l]])zo(h,b,y*Math.sin(f),-.082,y*Math.cos(f),v,v,.0026).rotation.y=f}b0(h);let p=new H(0,-1,0),m=new H,x=new H(-.022,-.053,.031);return g=>{h.position.copy(x).applyQuaternion(n.quaternion).add(n.position),m.set(.47,-.52,-.17).sub(h.position),h.quaternion.setFromUnitVectors(p,m.normalize()),d.forEach((f,y)=>f.rotation.x=(1-g)*(.055+y*.025)),u.rotation.x=.09*(1-g)}}var y0=[{name:"Sweep",duration:670,side:1,lift:0,impact:.39,ready:[.46,-.04,-.64,.8,.35,.48],touch:[.92,2.05,.04],finish:[-.29,-.1,-.69,1.4,2.8,.18]},{name:"Rise",duration:790,side:-1,lift:-1,impact:.43,ready:[-.16,-.35,-.7,-.65,2.35,-.45],touch:[-.55,1.31,.43],finish:[.28,.19,-.64,-.44,.86,1.18]},{name:"Drop",duration:930,side:0,lift:1,impact:.52,ready:[.12,.26,-.57,.08,.48,1.79],touch:[.13,1.53,-.39],finish:[-.045,-.32,-.68,.25,1.85,-1.04]}];function oy(n,e,t,i,r,s,o,a,l){let c=new Mt,d=new Mt,u=new Mt,h=new Mt;c.position.set(l[0],0,l[2]),n.add(c,e),e.add(d),d.add(u),u.add(h);let p=new Pi(16770508,2.3,2.7);p.position.set(-.4,1.87,1.34),c.add(p);let m=iy(c),x=sy(u);d.visible=!1;let g=new Mt;c.add(g);let f=new _n(.005,.047,.006),y=new Yn(.007,5,4),v=new xt({color:16768928}),b=new xt({color:13273149});for(let k=0;k<42;k++)g.add(new rt(k%3?f:y,k%2?v:b));g.visible=!1;let w=document.createElement("div");w.id="trial",w.hidden=!0,w.innerHTML=`<div><small>Item testing</small><strong></strong>
 <span class="assessment"><label for="testingProgress">Testing progress</label><b></b>
 <progress id="testingProgress" max="3"></progress></span>
 <output aria-live="polite"></output><span class="range"></span></div>
 <footer><button id="cycle">Next item</button><button class="primary" id="swing">Sweep</button><button id="rise">Rise</button><button id="drop">Drop</button><button id="leaveTrial">Leave</button></footer>`,t.append(w);let M=k=>w.querySelector("#"+k),T=w.querySelector("output"),E=w.querySelector("progress"),S=w.querySelector(".range"),_=()=>"Assessment complete \xB7 "+L[O].quality+" \xB7 Practice freely",A=!1,R=null,I=["swing","rise","drop"].map(M),L=[],O=0,B=0,D=0,P=null,G=!1,V=y0[0],q=0;function te(){Is(h),R=null,A=!1,m.position.y=0,m.scale.y=1,m.rotation.set(0,0,0),g.visible=d.visible=!1,P=null,I.forEach(k=>k.classList.remove("acting")),w.ariaBusy="false",G=!1}function ne(){E.value=B,w.querySelector(".assessment").classList.toggle("complete",B===3),w.querySelector("label").textContent=B===3?"\u2713 Tested":"Testing progress",w.querySelector("b").textContent=Math.round(B/3*100)+"%"}function W(){te();let k=L[O];if(B=Ts(k),S.textContent="",ne(),M("cycle").hidden=L.length<2,I.forEach(Z=>Z.hidden=!k),w.querySelector(".assessment").hidden=!k,w.querySelector("strong").textContent=k?k.name+" \xB7 Tier "+k.tier+" \xB7 #"+k.id:"The straw knight",T.textContent=k?B===3?_():B?"Assessment in progress\u2026":"Choose an action or tap the scene.":"Forge a piece and bring it here to test.",!k)return;let{frame:de,size:Y}=Om(k,i,r),K=[.83,.71,1,.53,.72][k.type]??.78;de.scale.setScalar(K/Y.x),de.position.x=K*[.35,.29,.19,.27,.29][k.type],D=de.position.x+K*.47,h.add(de),q=performance.now(),d.visible=!0}function z(){te(),w.hidden=!0,t.classList.remove("testing"),L=[]}function ee(k=0){if(L.length){if(P!==null){A&&(R=k);return}R=null,V=y0[k],P=performance.now(),I.forEach((de,Y)=>de.classList.toggle("acting",Y===k)),w.ariaBusy="true",G=!1,B<3&&(T.textContent=V.name+"\u2026"),o(!1,k)}}M("leaveTrial").onclick=z,I.forEach((k,de)=>k.onclick=()=>ee(de)),M("cycle").onclick=()=>{L.length&&(O=(O+1)%L.length,W())};let ie=k=>fn.smoothstep(k,0,1),ye=new H,Pe=new H,we=new H,Se=new Fn,Ce=new Fn,X=new $n;return{get active(){return!w.hidden},leave:z,swing:ee,enter(k){let de=s();de&&(L=de.items.filter(Y=>Y.id&&Y.parts),O=Math.max(0,L.findIndex(Y=>Y.id===(k??de.equipped))),w.hidden=!1,t.classList.add("testing"),W())},update(k){if(w.hidden||!L.length)return;let{duration:de,side:Y,lift:K,name:Z,impact:oe,ready:ae,touch:N,finish:C}=V,J=Math.hypot(e.position.x-l[0],e.position.z-l[2]),le=J<=1.74+D*.32,F=(le?"In range":"Move closer")+" \xB7 "+J.toFixed(1)+" m";S.textContent!==F&&(S.textContent=F),S.classList.toggle("far",!le);let $=P===null?0:Math.min(1,Math.max(0,(k-P)/de));if(!A&&$>=oe)if(A=!0,P=k-oe*de,$=oe,G=le,G){let be=B===2;B<3&&(L[O].trialHits=++B,a(),ne()),T.textContent=B===3?_():Z+" strike \xB7 Assessment in progress\u2026",o(!0,y0.indexOf(V),be)}else T.textContent=B===3?_():"Out of range \xB7 Move closer";let he=k*.0023,fe=ie((k-q)/360),me=Math.min(.31,.31*e.aspect);u.position.set(me+.006*Math.sin(he),-.162+.009*Math.cos(he),-.72),u.rotation.set(.04,.32+.02*Math.cos(he),1.54+.025*Math.sin(he),"YXZ");let ke=ie($/(oe-.18)),pe=ie(($-oe+.18)/.18),Ae=ie(($-oe-.045)/.205),Re=ie(($-oe-.25)/(.75-oe)),Te=ke*(1-Re);if(Te>0){let be=Math.min(1,e.aspect+.18);ye.set(ae[0]*be,ae[1],ae[2]),Ce.setFromEuler(X.set(ae[3],ae[4],ae[5],"YXZ")),Se.setFromEuler(X.set(N[0],N[1],N[2],"YXZ")),we.set(l[0],1.28,l[2]+.31),e.worldToLocal(we),we.z=Math.max(we.z,-(1.43+D*.32)),Pe.set(-D,0,0).applyQuaternion(Se),ye.lerp(we.add(Pe),pe),Ce.slerp(Se,pe),we.set(C[0]*be,C[1],C[2]),ye.lerp(we,Ae),Ce.slerp(Se.setFromEuler(X.set(C[3],C[4],C[5],"YXZ")),Ae),u.position.lerp(ye,Te),u.quaternion.slerp(Ce,Te)}if(u.position.y-=.32*(1-fe)*(1-Te),x(.3+.65*Te+.05*Math.sin(he)),G){let be=Math.min(1,($-oe)/(1-oe)),Ke=Math.sin(be*10)*(1-be)**2;m.rotation.set(-(.1+.06*K)*Ke,-Y*.26*Ke,Y*.085*Ke),m.position.y=-K*.12*Ke,m.scale.y=1-Math.max(K,0)*.045*Ke,u.position.z+=.08*Ke,g.visible=be<1,g.children.forEach((Ye,st)=>{Ye.position.set(be*(.55*Math.sin(st*7)-Y*.47),1.28+be*(.98+Math.cos(st*7)-K*.68)-1.64*be*be,.32+be*(st%7)*.093),Ye.rotation.set(be*11,st,st+be*9),Ye.scale.setScalar(1-be)})}$>=1&&(P=null,I.forEach(be=>be.classList.remove("acting")),w.ariaBusy="false",G=A=!1,R!==null&&ee(R))}}}var ay=n=>{let{scene:e,camera:t,root:i,software:r,equipment:s,signal:o,sword:a,style:l,player:c,sound:d,save:u}=n,h=GT(e,r,s,o);s.poster&&Sb(e,s.poster.at);let p=wb(e,s.market?.at),m=s.display&&Mb(e,a,l),x=s.knight&&oy(e,t,i,a,l,c,d,u,s.knight.at);return{trial:x,exhibit(g){m?.(g)},update(g){h(g*.001),p(g*.001),x?.update(g)},dispose(){Is(e)}}};function GT(n,e,t,i){let r=cr(587),s=Math.PI,{timber:o,brick:a,metal:l,flat:c,lit:d,shade:u,glow:h}=Wb(),p=14394748,m=10253138,x=8880505,g=4736840,f=10778957,y=new Map;function v(X,k,de,Y,K,Z,oe=0,ae=0,N=0){let{position:C,normal:J,uv:le}=X.attributes;X.index||X.setIndex(Array.from({length:C.count},(Re,Te)=>Te));let F=new qe(de),$=new Float32Array(C.count*3),he=r(),fe=r(),me=k===o,ke=X.parameters,pe=me&&ke?.depth>Math.max(ke.width,ke.height),Ae=me&&ke?.height>ke?.width;for(let Re=0;Re<C.count;Re++){let Te=C.getX(Re),be=C.getY(Re),Ke=C.getZ(Re),Ye=Math.abs(J.getY(Re))>.65,st=Math.abs(J.getX(Re))>.65,Q=st?Ke:Te,Le=Ye?Ke:be;le.setXY(Re,he+(me?(pe?st?be:Te:Ae?Q:Le)*.69:Q*.41),fe+(me?(pe?Ke:Ae?Le:Q)*.37:Le*.41)),F.toArray($,Re*3)}X.setAttribute("color",new zt($,3)),N&&X.rotateZ(N),oe&&X.rotateX(oe),ae&&X.rotateY(ae),X.translate(Y,K,Z),y.has(k)||y.set(k,[]),y.get(k).push(X)}function b(X,k,de,Y,K,Z,oe=o,ae=p,N=0,C=0,J=0,le=0){v(N&&!(e&&oe===a&&N<=.025)?new rf(Y,K,Z,1,N):new _n(Y,K,Z),oe,ae,X,k,de,le,C,J)}function w(X,k,de,Y,K,Z,oe=l,ae=g,N=0,C=0,J=16){v(new Rn(Y,K,Z,J),oe,ae,X,k,de,N,0,C)}function M(X,k,de,Y,K,Z,oe=a,ae=x){v(new Xl(1,0).scale(Y,K,Z),oe,ae,X,k,de,0,r()*6,r()*.4)}function T(X,k,de,Y,K,Z,oe=0){let ae=new rt(new un(K,Z),new xt({map:X,side:Dt,transparent:!0,forceSinglePass:!0,depthWrite:!1}));return ae.position.set(k,de,Y),ae.rotation.y=oe,n.add(ae),ae}function E(X,k,de,Y,K=.012,Z=.91){let oe=T(u,X,K,k,de,Y);oe.rotation.x=-s/2,oe.material.opacity=Z}function S(X,k,de,Y,K,Z){let oe=new js(new ds({map:h,color:K,opacity:Z,depthWrite:!1,blending:Cr}));return oe.position.set(X,k,de),oe.scale.setScalar(Y),n.add(oe),oe}function _(X,k,de,Y,K,Z){let oe=new Pi(Y,K,Z,1.65);return oe.position.set(X,k,de),n.add(oe),oe}let{yard:A,rubble:R,hearthLight:I}=ty({scene:n,software:e,timber:o,glow:h,rand:r,box:b,flat:c,lump:M,brick:a}),L=[9985332,10053956,8606775,7557431,10713430],O=()=>L[Math.floor(r()*L.length)];for(let X of[-1,1]){for(let k=0;k<36;k++){let de=(k-17.5)*.29;if(X===1||de>1.66)continue;let Y=3.55+r()*.11;b(de,Y/2-.04,X*(4.46+r()*.034),.289,Y,.089,o,O(),0,0,(r()-.5)*.002)}for(let k=0;k<31;k++){let de=(k-15)*.29;X===1&&de<.04||b(X*(5.14+r()*.036),1.76,de,.29,3.65,.088,o,O(),0,s/2)}for(let k of[-5,-1.74,1.74,5])b(k,1.79,X*4.29,.222,3.65,.24,o,m,.009),E(k,X*4.29,1.05,1.17),X>0&&E(k-.24,3.46,.76,3.4,.013,.48),b(k,.145,X*4.29,.285,.31,.295,a,x,.025);for(let k of[-4.25,-.07,4.25])b(X*5,1.8,k,.235,3.65,.24,o,m,.014),b(X*4.52,2.92,k,.147,1.67,.169,o,m,.008,0,X*.79);b(0,3.38,X*4.25,10.4,.26,.25,o,m),b(X*5,3.38,0,.25,.26,9,o,m),b(-1.67,.24,-4.32,6.56,.14,.12,o,m),X<0&&E(0,X*4.34,17,2.45),E(4.8*X,0,2,12)}for(let X=-12;X<=12;X++)b(X*.46,3.74,0,.455,.1,10.32,o,O(),0,0,0,-.044);for(let X of[-4.25,-2,0,2,4.25])b(0,3.375+.044*X,X,10.4,.216,.22,o,m,.01);for(let X=-5;X<=5;X++)b(X,3.58,0,.13,.167,10.18,o,m,0,0,0,-.044);b(0,.37,-3.63,2.35,.76,1.51,R,6771781),b(0,1.44,-4.075,2.35,1.59,.42,R,2300952),b(0,.745,-3.53,2.68,.138,1.67,a,4800053,.024);for(let X of[-1.066,1.066])b(X,1.375,-3.635,.208,1.192,1.275,R,7690051),b(X,1.475,-3.03,.074,1.38,.074,l,g);let B=new Mt,D=l.clone();n.add(B),e||zb(n,B,o,i),Hb({box:b,cyl:w,piece:v,timber:o,metal:l,iron:g,beam:m,oak:p,brick:a,rand:r,software:e,lit:d,halo:S});let P=new Rn(.39,1,1.08,4,1,!1,s/4);P.scale(1.92,1,1.21),v(P,D,3550504,0,2.63,-3.62),b(0,2.073,-3.62,2.77,.149,1.763,D,g,.019),b(0,3.418,-3.62,1.06,.77,.685,D,2695972);for(let X=-1.27;X<1.34;X+=.19)w(X,2.072,-2.73,.018,.018,.034,D,8880506,s/2,0,8);for(let X=0;X<110;X++){let k=r()*1.86-.93,de=-2.88-r()*.47;M(k,.82+r()*.07,de,.1,.069,.081,r()<.32?d:a,r()<.5?14958344:4726806)}for(let X=0;X<90;X++){let k=r()*1.65-.825,de=-3.42+r()*.48;M(k,.865+r()*.035,de,.057,.024,.044,d,r()<.28?16759367:13184004)}if(!e)for(let X=0;X<150;X++){let k=(r()-.5)*2.83,de=-2.69+r()**2*1.38,Y=Math.abs(k)<1.47&&de<-1.84?.037:.005,K=.009+r()**4*.044;M(k,Y,de,K,.45*K,.74*K,a,r()<.28?11183258:2762274)}let G=e?null:Gb(n,h),V=qb(n,0,.81,-3.26),q=_(0,1.26,-2.78,16742438,8,6),te=S(0,1.18,-2.7,3.6,16737557,.58);if(E(0,-3.04,5,2.4),Vb({piece:v,software:e,shadow:E,box:b,cyl:w,timber:o,beam:m,oak:p,metal:l,iron:g,brick:a,brass:f,lump:M,rand:r}),t.forge){let[X,,k]=t.forge.at,de=X+.02;E(de,k,2.2,1.8),E(de-.36,k-.24,1.86,1.23,.013,.62),w(de,.325,k,.38,.444,.65,o,m,0,0,13);for(let Y of[.095,.58])w(de,Y,k,Y<.4?.46:.404,Y<.4?.46:.404,.054);b(de,.69,k,.68,.126,.361,l,g,.024),b(de,.812,k,.378,.23,.29,l,g,.03),b(de,.953,k,.832,.179,.338,l,5855321,.028),b(de,1.055,k,.876,.065,.342,l,11183521,.012),w(de-.62,.975,k,.017,.145,.473,l,7367783,0,s/2),b(de+.45,.93,k,.25,.134,.282,l,g,.02),b(de+.12,1.105,k+.12,.066,.056,.58,o,p,.012,-.53),b(de+.22,1.158,k-.057,.32,.138,.136,l,6380629,.016,-.53)}for(let X=0;X<5;X++)for(let k=0;k<5-X;k++)w(-4.5+k*.38+X*.19,.19+X*.33,3.51,.19,.19,1+r()*.21,o,p,s/2,0,10);b(0,2.86,4.49,1.16,.57,.088,o,9657912,.012);for(let X of[-.442,.442]){b(X,3.21,4.459,.045,.36,.048,l,g);for(let k of[2.67,3.05])w(X,k,4.55,.024,.022,.04,l,9799028,s/2)}z(0,2.875,4.553,.19,0),E(4.21,1.12,2.52,3.6),b(4.29,.392,1.12,1.32,.19,2.31,o,m,.027);for(let X of[-1,1])for(let k of[-1,1])b(4.29+X*.598,.34,1.12+k*1.08,.126,.681,.126,o,p,.019);b(4.29,.552,1.12,1.21,.231,2.17,a,14796193,.087),b(4.29,.696,.421,.94,.222,.491,a,15126954,.1,.062),b(4.29,.652,1.52,1.237,.125,1.374,a,6702388,.04);let ne=new xt({map:o.map,vertexColors:!0}),W=new xt({map:R.map,vertexColors:!0});n.background=new qe(11381148),n.fog=new Pl(9602163,.017);for(let[X,k,de]of[[6.8,-7.73,.46],[7.72,-7.86,.38],[9.35,-.87,.49],[9.11,.04,.4],[1.48,-8.45,.46]]){E(X,k,1.83,1.68,.023,.7),w(X,.55*de,k,de,.83*de,1.1*de,ne,p),w(X,1.65*de,k,.83*de,de,1.1*de,ne,m);for(let Y of[.24,1,1.95])w(X,Y*de,k,(Y===1?1.01:.89)*de,(Y===1?1.01:.89)*de,.06,d,4470834)}for(let X=0;X<5;X++){let k=2.37+X%3*.75,de=X<3?.332:.98;b(k,de,-8.43,.721,.635,.619,ne,p);for(let Y of[-1,1])b(k,de+.269*Y,-8.1,.732,.073,.054,ne,m);b(k,de,-8.086,.818,.067,.041,ne,m,0,0,.658)}v(new wn(.682,.05,7,44),ne,m,3.42,.69,-7.93,.18);for(let X=0;X<7;X++)b(3.42,.69,-7.93,.034,1.39,.036,ne,m,0,0,X*s/7,.18);w(3.42,.69,-7.93,.104,.104,.25,ne,p,s/2),E(3.13,-8.47,4.3,2.26,.023,.8);for(let X=0;X<350;X++){let k=1.69+r()*8.04,de=-4.7-r()*3.92,Y=.023+r()**3*.086;M(k,.002,de,Y,Y*.49,Y*.695,W,r()<.6?8546373:7693658)}for(let X=0;X<5;X++)v(new wn(.162+X*.011,.011,6,22).scale(.79,1.82,1),o,15711864,-2.024,2.47,-3.993+X*.018,0,.21,X*.046);function z(X,k,de,Y,K){let Z=new wn(Y,.024,6,26,s*1.52);Z.scale(1,1.19,.48),Z.rotateZ(s*.746+K),v(Z,l,9801866,X,k,de),w(X,k+Y*1.01,de-.03,.017,.017,.132,l,g,s/2);for(let oe=0;oe<7;oe++){let ae=K+s*(.84+.22*oe);w(X+Y*Math.cos(ae),k+1.19*Y*Math.sin(ae),de+.014,.009,.009,.004,c,1380622,s/2,0,6)}}b(-3.01,2.73,-4.177,2.55,.203,.119,o,p);for(let X=0;X<6;X++)z(-4.02+X*.388,2.62,-4.044,.121+r()*.03,r()*.37-.18);for(let X of[-1.74,1.74])for(let k=0;k<2;k++)z(X,1.59+k*.39,-4.109,.127,r()*.27-.145);b(-1.54,.079,-.586,.66,.128,.512,o,p);for(let X of[-1,1])b(-1.54+X*.312,.18,-.586,.04,.19,.51,o,m),b(-1.54,.18,-.586+X*.24,.635,.19,.042,o,m);for(let X=0;X<47;X++){let k=-1.74+r()*.4,de=-.73+r()*.31,Y=.153+X*.0019;w(k,Y,de,.01,.001,.137,l,8617073,0,s/2,6),w(k-.065,Y,de,.02,.02,.011,l,11182743,0,s/2,6)}E(-1.54,-.61,1.03,.93);for(let X=0;X<1;X++)b(3.98,.982+X*.092,-3.78,.396,.088,.48,a,[7613985,2572346,m,8274468][X],.016,X*.113);for(let X of[-1,1]){b(3.17+X*.161,.954,-3.42,.31,.046,.432,c,15390384,.008,0,X*.062);for(let k=0;k<10;k++)b(3.17+X*.161,.988,-3.57+k*.033,.172+r()*.059,.003,.006,c,m)}w(2.61,1.279,-3.65,.022,.028,.68,l,f),w(2.61,.97,-3.65,.114,.165,.075,l,f),b(2.61,1.57,-3.65,.674,.027,.034,l,f);for(let X of[-1,1]){let k=2.61+X*.27;w(k,1.21,-3.65,.144,.083,.056,l,f);for(let de of[-1,1])b(k+.053*de,1.4,-3.65,.008,.361,.008,l,f,0,0,de*.32)}let ee=ny({fallback:B,hoodIron:D,scene:n,software:e,piece:v,metal:l,iron:g,cyl:w,lit:d,box:b,halo:S,light:_,batches:y,streetStone:W,streetWood:ne}),ie=new ct,ye=[],Pe=[];for(let X=0;X<300;X++)ye.push(r()*8-4,r()*3.5,r()*7-3.5),Pe.push(.85,.65,.31);ie.setAttribute("position",new We(ye,3)),ie.setAttribute("color",new We(Pe,3));let we=new Yi(ie,new Ii({size:.023,map:h,vertexColors:!0,transparent:!0,opacity:.62,depthWrite:!1}));n.add(we);let Se=new ct,Ce=new We(new Float32Array(135),3);return Se.setAttribute("position",Ce),n.add(new Yi(Se,new Ii({size:.016,color:16756039}))),X=>{G?.(X),A.update(X),V.value=X;let k=document.querySelector("#working:not(:has(.dawn))")?1:0;we.position.y=.13*Math.sin(X*.47);for(let de=0;de<45;de++){let Y=(X*(.5+.24*Math.cos(de))+de*.3351)%1;Ce.setXYZ(de,Math.cos(de*74)*.79+.065*Math.sin(X*3+de),.86+Y*(1+k*.6),-2.78-.14*Math.sin(de))}Ce.needsUpdate=!0,q.intensity=10.8+k*(4+3*Math.sin(X*10))+.64*Math.sin(12*X)+.42*Math.sin(18.4*X),q.intensity+=.88*Math.sin(6.3*X+Math.sin(4.9*X)),ee.value=q.intensity/8-1,I.value=q.intensity/9,te.material.opacity=.56+.055*Math.sin(12*X)}}var ly={id:"river-gate",spawn:{position:[-1.48,1.59,10.43],yaw:-.202,pitch:-.058},floor:[[-4.56,4.56,-3.78,3.95],[-1.2,1.2,3.9,4.85],[-7.26,7.26,4.63,11.22]],obstacles:[[3.08,5.8,5.78,8.17],[2.96,4.93,8.1,9.32],[-5.2,-3.82,-3.45,-1.18],[-1.86,-1.21,-.85,-.33],[-5,-2.48,3.07,4.5]],equipment:{refine:{at:[-3.23,1.45,-3.52],stand:[-3.22,-2.13],obstacle:[-5.2,-1.88,-4.5,-3.09]},smelt:{at:[0,1.85,-3.1],stand:[0,-1.62],obstacle:[-1.58,1.58,-4.5,-2.7]},trade:{at:[3.28,1.55,-3.62],stand:[3.28,-2.18],obstacle:[1.9,4.6,-4.5,-3.1],maxZ:5},forge:{at:[-1.74,1.32,.46],stand:[-1.72,1.85],obstacle:[-2.64,-1.12,.02,.9],maxZ:5},rest:{at:[4.33,1.04,1.2],stand:[2.68,1.19],obstacle:[3.53,5.2,-.15,2.42],maxZ:5},poster:{at:[-5.03,1.77,1.85],stand:[-3.42,1.85],tilt:.1,maxZ:5},market:{at:[-5.02,1.95,-1.98],stand:[-3.16,-1.88],tilt:.1,maxZ:5},food:{at:[-4.55,1.12,.53],stand:[-3.23,.55],obstacle:[-5,-4.16,-.09,1.17],tilt:-.4,maxZ:5},display:{at:[3.77,1.13,2.86],stand:[1.02,2.12],obstacle:[2.54,5,2.41,3.4],tilt:-.04,maxZ:5},knight:{at:[-3.7,1.45,6.5],stand:[-3.7,8.12],obstacle:[-4.33,-3.07,6,7],minZ:4.6}},sounds:{hearth:[0,-3.2],street:[5,-2]},mount:ay};var $e=n=>document.getElementById(n);document.addEventListener("keydown",n=>{if(!n.repeat||!["Enter"," ","Escape"].includes(n.key))return;let e=n.composedPath()[0];e instanceof HTMLElement&&(e.isContentEditable||e.matches("input, textarea, select"))||(n.preventDefault(),n.stopPropagation())},{capture:!0});var Ln=$e("scene"),di=$e("panel"),Ho=document.querySelector("dialog"),td=document.querySelector("article"),T0=new Ks,af=new ri(-6,6,4,-4,.1,1e4);af.position.z=5e3;T0.add(wt);var Jc,ui=1,id=.095,rd=0,li,Pn,sf,Ls,A0=0,Ds=0,es=0,hy=0,fy=new H,py=new H,jc=new H,el=new Map,w0=!1;function ts(){w0||(w0=!0,queueMicrotask(VT))}function VT(){w0=!1;let n=Math.round(ui*100)+"%";$e("zoom").textContent!==n&&($e("zoom").textContent=n),!(!li||!Pn||Ln.checkVisibility?.({visibilityProperty:!0})===!1)&&(wt.rotation.set(id,rd,sf,"ZYX"),wt.scale.setScalar(Ls*ui),jc.set(A0,0,0),$e("heat")&&jc.add(fy),jc.applyQuaternion(wt.quaternion).multiplyScalar(-Ls*ui),wt.position.set(jc.x+Ds,jc.y+es+Pn*.015,0),Jc.render(T0,af))}var WT=({rx:n,ry:e,lx:t,ly:i,rt:r,lt:s,xHeld:o,dt:a},l)=>{let c=l==="heat";!c&&(l==="viewer"||o)&&(s||r)&&il(Math.exp((r-s)*a*1.4));let[d,u]=!c&&o&&ui>1?[t,i]:[0,0];!n&&!e&&!d&&!u||(c&&o&&ui>1?(Ds+=n*a*360,es-=e*a*360):(id+=e*a*2.4,rd+=n*a*2.4),ui>1&&(Ds+=d*a*360,es-=u*a*360),ts())};function uf(n,e){ui=e,A0=n,Ds=es=rd=0,id=.095,ts()}function dr(){Th.value=0,$e("light").value=0,uf(0,1)}function E0(){if(!Ln.clientWidth||!Ln.clientHeight)return;let n=li!==Ln.clientWidth||Pn!==Ln.clientHeight;li=Ln.clientWidth,Pn=Ln.clientHeight;let e=!$e("atelier").hidden&&!$e("heat"),t=e&&[1,2,4].includes(hy),i=e?Math.max(0,Pn-(t?185:155))*(t?.43:.72):Pn*.59,r=t?Math.min(li*.78,Math.max(Pn-110,80)*2.35):li*.83;if(sf=-Math.atan2(i,r),Ls=Math.hypot(i,r)/10,$e("heat")){let{x:s,y:o}=py,a=Math.cos(sf),l=Math.abs(Math.sin(sf));Ls=.85*Math.min(li/(s*a+o*l),Pn/(s*l+o*a))}n&&Jc.setSize(li,Pn,!1),Object.assign(af,{left:-li/2,right:li/2,top:Pn/2,bottom:-Pn/2}),af.updateProjectionMatrix(),ts()}new ResizeObserver(E0).observe(Ln);function il(n,e=li/2,t=Pn*.485){let i=Math.max(1,Math.min(10,ui*n));Ds=(Ds-e+li/2)*i/ui+e-li/2,es=(es+t-Pn*.485)*i/ui-t+Pn*.485,ui=i,i===1&&(A0=Ds=es=0),ts()}$e("minus").onclick=()=>il(.8);$e("plus").onclick=()=>il(1.25);$e("reset").onclick=dr;$e("blade").onclick=()=>uf(1.1,2.55);$e("hilt").onclick=()=>{let n=Math.min(2.4,(Pn-165)/Ls/3.38,li/Ls/4.35);uf(-3.21,n),es=.39*Ls*n,ts()};$e("seal").onclick=()=>uf(-4.7,Math.min(7,Pn/Ls*.88));$e("light").oninput=n=>{Th.value=n.target.value*.016,ts()};Ln.onwheel=n=>{n.preventDefault(),il(Math.exp(-n.deltaY*.0016),n.offsetX,n.offsetY)};Ln.ondblclick=n=>ui>1?dr():il(3,n.offsetX,n.offsetY);Ln.onpointerdown=n=>{Ln.setPointerCapture(n.pointerId),el.set(n.pointerId,n)};Ln.onlostpointercapture=n=>el.delete(n.pointerId);Ln.onpointermove=n=>{let e=el.get(n.pointerId);if(!e)return;el.set(n.pointerId,n);let t=n.clientX-e.clientX,i=n.clientY-e.clientY;if(el.size===2){let r=[...el.values()].find(o=>o!==n),s=o=>Math.max(1,Math.hypot(o.clientX-r.clientX,o.clientY-r.clientY));return il(s(n)/s(e),(r.offsetX+n.offsetX)/2,(r.offsetY+n.offsetY)/2)}else ui>1&&!n.shiftKey?(Ds+=t,es-=i):(id+=i*.014,rd+=t*.008);ts()};Ln.onkeydown=n=>{n.key.startsWith("Arrow")&&(n.preventDefault(),rd+=n.key==="ArrowRight"?.15:n.key==="ArrowLeft"?-.15:0,id+=n.key==="ArrowUp"?.15:n.key==="ArrowDown"?-.15:0,ts())};var Qa;function Ns(n=470){if(!Nn||$e("shop").inert||!window.AudioContext)return;Qa??=new AudioContext;let e=Qa.createOscillator(),t=Qa.createGain();e.frequency.value=n,e.connect(t),t.connect(Qa.destination),t.gain.value=.05,t.gain.exponentialRampToValueAtTime(1e-4,Qa.currentTime+.7),e.start(),e.stop(Qa.currentTime+.71)}function my(){$e("sound").setAttribute("aria-pressed",String(Nn)),$e("sound").innerHTML='<svg width="18" height="18" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.6" fill="none"><path d="M3 9H7L12 4V20L7 15H3Z '+(Nn?"M15 8Q19 12 15 16M18 4Q26 12 18 20":"M16 9L22 15M22 9L16 15")+'"/></svg>'}my();$e("sound").onclick=()=>{P0(),my(),Ns()};var Qc=["Moonsteel","Midnight","River mist"],qT=["#697580,#f6fcff,#919fa8","#223241,#9aafcd,#364962","#817463,#efe8d5,#80796c"];function hf(n){return'<svg width="41" height="41" viewBox="0 0 100 100"><path fill="none" stroke="currentColor" stroke-width="4" d="M'+Oa[n].join(" L")+'"/></svg>'}function gy(){return{signature:null,skill:0,silver:0,count:0,archive:[],finish:0,royal:!1}}var Xe,nd=!0;function XT(){try{let n=Ft.getItem(Vo);if(n){let t=JSON.parse(n);return!t.version&&!Ft.getItem("makers-before-09")&&Ft.setItem("makers-before-09",n),t}let e=JSON.parse(Ft.getItem("makers-v1")||"[]").map(({m:t,f:i,initials:r})=>({m:t,f:i,initials:r||""}));if(e.length)return{...gy(),archive:e}}catch{nd=!1}}var of=null;function R0(){let n=performance.now();of!=null&&(Xe.playMs=(Xe.playMs??0)+n-of),of=document.hidden?null:n}function tl(){R0(),Xe.shop?.shift&&(Uc(Xe),Jv(Xe),Xe.shop.pending.some(n=>n.type===0)&&(Xe.firstSwordMs??=Xe.playMs)),xy()}function xy(){Xe.version=Xh;try{Ft.setItem(Vo,JSON.stringify(Xe)),nd=!0}catch{nd=!1}}var Jr=()=>Xv(Xe.skill),C0=()=>Em(Xe),M0=n=>Ao[n.m]+(n.initials?" \xB7 "+n.initials:"");function nl(n){Eo(n.f,n.m,n.initials,n.wear??(Nt?.wear||0),n.parts||Nt?.parts,n.type??Nt?.type??0,vi(n)?n.finished.values:void 0),ts()}function ff(n,e=""){td.className=e,td.innerHTML=n,Ho.showModal()}$e("close").onclick=()=>Ho.close();$e("bench").onclick=()=>ed();$e("bench").insertAdjacentHTML("afterend",'<button id="commissions" aria-haspopup="dialog">Commissions</button>');$e("hint").textContent="RS \xB7 Rotate";$e("bench").parentElement.append($e("help"));$e("help").textContent="Menu";$e("help").removeAttribute("aria-label");$e("help").title="Menu (P)";$e("help").onclick=()=>{document.pointerLockElement&&document.exitPointerLock(),ff(ex),tx(Ho,S0,n=>S0=n,()=>Nn)};function lf(){let n=Jr(),e=ar[n+1];return`<button id="career"><span>${ar[n].name} \u203A</span><span>${Xe.silver} silver</span></button>
 <div class="track"><div style="width:${e?100*(Xe.skill-ar[n].skill)/(e.skill-ar[n].skill):100}%"></div></div>
 <div class="by stats">${Xe.skill} guild points \xB7 ${e?e.skill-Xe.skill+" to "+e.name:"All marks unlocked"}</div>
 ${nd?"":"<p>Storage unavailable. Progress lasts for this session only.</p>"}`}function vy(){ff("<small>GUILD REGISTER</small><h2>Mark progression</h2><p>"+Xe.skill+" guild points \xB7 "+Xe.count+" delivered \xB7 "+Xe.silver+" silver</p>"+ar.map((n,e)=>`
 <div class="tier ${e>Jr()?"locked":""}"><div class="label">${n.name}<span>${n.skill} guild points \xB7 ${e?e+" letter"+(e>1?"s":""):"No letters"}</span></div>
 <div class="row">${n.marks.map(t=>hf(t)).join("")}</div></div>`).join("")+"<p>New briefs earn one point or two with the trial. Repeated work needs excellence after two deliveries. Read court requirements in the journal.</p>")}function cf(){$e("career").onclick=vy}function sd(){if(!Nt)return ed();if(!Xe.signature)return k0();let n=C0(),e=Zr(n,{...Nt,f:Xe.finish},ci.day);if(!Xe.active||!e.accepted){di.innerHTML=lf()+"<h1>"+Nt.name+"</h1>"+Ua(Nt)+"<p>"+(Xe.active?e.verdict:"Accept a brief in the journal first.")+'</p><button class="primary" id="keepPiece">Keep in stock</button>',$e("keepPiece").onclick=ed,cf(),nl(Nt);return}di.innerHTML=lf()+`<small>${Nt.quality.toUpperCase()} \xB7 COMMISSION &nbsp; ${String(Xe.count+1).padStart(2,"0")}</small><h1>${n.title}</h1>
 <p>\u201C${n.brief}\u201D</p><div class="by">\u2014 ${n.client}</div>
 ${Ua(Nt)}
 ${e.mismatch?'<div class="by">'+e.mismatch+" No referral.</div>":""}
 <div class="label">Finish<span>${Qc[Xe.finish]}</span></div><div class="row">${qT.map((t,i)=>`<button title="${Qc[i]}" aria-pressed="${i===Xe.finish}" class="metal choice ${i===Xe.finish?"selected":""}" style="background:linear-gradient(130deg,${t})"></button>`).join("")}</div>
 <div class="by">${e.checks.map(t=>t.key+" "+t.score).join(" \xB7 ")} \xB7 ${e.late?"Late \xB7 no premium":"+5 silver for "+Qc[n.finish]}</div>
 <button id="edit">${hf(Nt.m)}<span>${M0(Nt)}</span><span>Keep in stock \u203A</span></button>
 <button class="primary" id="deliver">Deliver \xB7 ${e.paid} silver</button>
 <button id="guildTrial" class="sub">Guild trial \xB7 +1 bonus guild point</button>`,cf(),di.querySelectorAll(".metal").forEach((t,i)=>t.onclick=()=>{Xe.finish=i,Nt.f=i,tl(),Ns(),sd(),di.querySelectorAll(".metal")[i].focus()}),$e("edit").onclick=ed,$e("deliver").onclick=()=>by(!1),$e("guildTrial").onclick=YT,nl({...Nt,f:Xe.finish})}function k0(){Nt=null,I0(),dr();let n={...Xe.signature||{m:16,initials:""}},e=Jr(),t=ar.slice(0,e+1).flatMap(r=>r.marks);di.innerHTML=lf()+`<small>SMITH\u2019S SIGNATURE</small><h1>${Xe.signature?"Change your mark":"Choose your mark"}</h1>
 <p>${Xe.signature?"Your new mark will appear on future pieces. Your collection keeps its original seals.":"Every piece you deliver will carry this mark. You can change it as your skill grows."}</p>
 <div class="label">Symbol<span id="symbol"></span></div>
 <div class="marks ${e===0?"starter":""}">${t.map(r=>`<button title="${Ao[r]}" class="choice">${hf(r)}</button>`).join("")}</div>
 ${e?`<label class="label">Initials \xB7 up to ${e}<input id="letters" maxlength="${e}" placeholder="${"ABC".slice(0,e)}" autocomplete="off"></label>`:'<div class="by bonus">Lettering unlocks at Journeyman \xB7 3 guild points</div>'}
 <button class="primary" id="sign">${Xe.signature?"Update":"Set"} maker\u2019s mark</button>
 <button class="sub" id="cancel">${Xe.signature?"Keep current mark":"View skill unlocks"}</button>`,cf();function i(){$e("symbol").textContent=Ao[n.m],di.querySelectorAll(".choice").forEach((r,s)=>{r.classList.toggle("selected",t[s]===n.m),r.setAttribute("aria-pressed",String(t[s]===n.m))}),nl({...n,f:0,wear:Math.max(0,1-Qe(ci)/28)})}di.querySelectorAll(".choice").forEach((r,s)=>r.onclick=()=>{n.m=t[s],Ns(),i(),$e("seal").click()}),e&&($e("letters").value=n.initials,$e("letters").oninput=r=>{n.initials=r.target.value.toUpperCase().replace(/[^A-Z]/g,"").slice(0,e),r.target.value=n.initials,i(),$e("seal").click()}),$e("sign").onclick=()=>$T(n),$e("cancel").onclick=Xe.signature?()=>{dr(),sd()}:vy,i()}$e("library").onclick=()=>{let n=Xe.archive;ff("<small>WORKSHOP ARCHIVE</small><h2>Collection</h2>"+(n.length?n.map((e,t)=>`<button class="entry">${hf(e.m)}<div>${e.title||"Prototype"} \xB7 #${n.length-t}<div class="by">${Qc[e.f]} \xB7 ${M0(e)}</div></div></button>`).join(""):"<p>Deliver your first commission to display it here.</p>"),"archive"),td.querySelectorAll(".entry").forEach((e,t)=>e.onclick=()=>{Ho.close(),Nt=null,I0(),dr();let i=n[t];nl(i),di.innerHTML=`<small>COLLECTION \xB7 #${n.length-t}</small><h1>${i.title||"Prototype"}</h1><p>${i.client||"From your original workshop"}</p><div class="by">${i.quality||""}</div>${Ua(i)}
 <div class="divider"></div><p>${Qc[i.f]} \xB7 ${M0(i)}</p>${i.paid?`<p>${i.paid} silver \xB7 +${i.gain} guild points${i.standing==null?"":`<br>+${i.trustGain} trust \xB7 +${i.standing} standing in ${i.regionId}${i.referral?" \xB7 Referral":""}`}</p>`:""}
 <button class="primary" id="back">Return to workshop</button>`,om(di,i,Ho,td,()=>Nn),$e("back").onclick=$e("bench").onclick})};function by(n){let e=Jr(),t=C0();if(!Xe.active||!Nt||!ci.items.includes(Nt)||!Zr(Xe.active,Nt,ci.day).accepted)return;let i=Qv(Xe,n,Nt);Object.assign(Xe,i),R0(),Nt.type===0&&(Xe.firstSwordDeliveryMs??=Xe.playMs),Nt=null,tl(),Ns(780);let r=i.archive[0];dr(),nl(r);let s=t.index===2?"":Gv(r.results?.grind);di.innerHTML=lf()+`<small>COMMISSION DELIVERED</small><h1>${t.title}</h1><p>\u201C${r.verdict}${s}\u201D</p><div class="by">\u2014 ${t.client}</div>
 <div class="divider"></div><p>+${r.paid} silver &nbsp; \xB7 &nbsp; +${r.gain} guild points<br>+${r.trustGain} trust \xB7 +${r.standing} standing in ${r.regionId}${r.referral?" \xB7 Referral":""}</p>
 ${e<Jr()?`<button class="promotion" id="upgrade">Promoted to ${ar[Jr()].name}<br><span>${ar[Jr()].marks.length} new symbols \xB7 ${Jr()} initial${Jr()>1?"s":""} \u203A</span></button>`:""}
 <button class="primary" id="back">Return to workshop \u2192</button>`,cf(),$e("upgrade")&&($e("upgrade").onclick=k0),$e("back").onclick=sd,om(di,r,Ho,td,()=>Nn,"delivery")}function $T(n){let e=Oa[n.m],t=0;ff("<small>YOUR SIGNATURE</small><h2>"+Ao[n.m]+'</h2><p>Trace the gold points in order, returning to the start. Drag or tap each point.</p><svg id="trace" viewBox="0 0 100 100"></svg><button class="primary" id="step"></button>');let i=$e("trace");function r(){i.innerHTML='<circle cx="50" cy="50" r="48" stroke="#977443" fill="#101617"/><path stroke="#73634a" stroke-dasharray="2 2" fill="none" d="M'+e.join(" L")+'"/>'+(t?'<path stroke="#fbd489" stroke-width="2" fill="none" d="M'+e.slice(0,t).join(" L")+'"/>':"")+e.slice(0,-1).map(([a,l])=>'<circle cx="'+a+'" cy="'+l+'" r="1.5" fill="#b9a681"/>').join("")+'<circle cx="'+e[t][0]+'" cy="'+e[t][1]+'" r="5" fill="#f4c77d"/><text x="'+e[t][0]+'" y="'+(e[t][1]+2)+'" text-anchor="middle" fill="#101010" font-size="7">'+(t+1)+"</text>",$e("step").textContent="Trace point "+(t+1)+" of "+e.length}function s(){if(Ns(350+t*45),++t<e.length)return r();Xe.signature={...n},tl(),Ho.close(),dr(),Qr.follow("mark","Your mark is ready")||sd()}$e("step").onclick=s,i.onpointerdown=a=>{i.setPointerCapture(a.pointerId),o(a)},i.onpointermove=a=>{a.buttons&&o(a)};function o(a){if(t>=e.length)return;let l=i.getBoundingClientRect(),[c,d]=e[t];Math.hypot((a.clientX-l.left)*100/l.width-c,(a.clientY-l.top)*100/l.height-d)<8&&s()}r()}function YT(){let n={...Nt,f:Xe.finish};dr();let e=[n,{...n,m:(n.m+1)%Ao.length},{...n,f:(n.f+1)%3}];for(let r=2;r;r--){let s=Math.floor(Math.random()*(r+1));[e[r],e[s]]=[e[s],e[r]]}di.innerHTML='<small>GUILD TRIAL</small><h1>Find your work</h1><p>Compare all three pieces. Look closely at the finish and your seal.</p><div class="row">'+["I","II","III"].map(r=>'<button class="choice">'+r+"</button>").join("")+'</div><p id="note" role="status"></p><button class="primary" id="pick">Identify & deliver</button><button class="sub" id="leave">Return to workshop</button>';let t=di.querySelectorAll(".choice"),i;t.forEach((r,s)=>r.onclick=()=>{i=s,t.forEach(o=>o.classList.toggle("selected",o===r)),nl(e[s]),$e("note").textContent=""}),$e("leave").onclick=$e("bench").onclick,t[0].click(),$e("pick").onclick=()=>{if(e[i]!==n){Ns(170),$e("note").textContent="Look again. The "+(e[i].m===n.m?"finish":"mark")+" is different.";return}by(!0)}}var ci,df,Qr,Nt=null;function I0(){df.close(),$e("shop").hidden=!0,document.querySelector("main").hidden=!1,E0()}function cy(n){let e=Io(Xe,n.commission?.orderId);e?.index!=null&&e!==Xe.active&&(Lo(Xe,e),tl()),Nt=n,Xe.finish=n.f||0,I0(),dr(),sd()}function ed(){df.close(),Nt=null,Qr(!!ci.pending.length)}function dy(n=gy()){Xe=n,ci=Xe.shop??=dx(),Jc=new ka({canvas:Ln,alpha:!0,antialias:!0}),Jc.setPixelRatio(Math.min(devicePixelRatio,2)),hh(ci);for(let e of[Xe.active,...Xe.otherBriefs??[],...Xe.archive])e?.patronId==="mara"&&e.client==="Captain Mara"&&(e.client="Lady Mara");if((Xe.version??0)<14){Xe.count>=8&&Xe.skill>=15&&(ci.shift?.rep??0)>=20&&(Xe.legacyCourt=!0);for(let e of[...ci.pending,...ci.items])e.commission?.orderId?.startsWith("letter-")&&delete e.commission}df=ub(Xe,tl,e=>{if(hy=e.type,Eo(e.f||0,e.m??16,e.initials,e.wear||0,e.parts,e.type,vi(e)?e.finished.values:e.drawn),$e("heat")){wt.position.set(0,0,0),wt.rotation.set(0,0,0),wt.scale.setScalar(1),wt.updateMatrixWorld(!0);let t=new nn;for(let i of wt.children)i.userData.slot!==0&&(i.visible=!1),i.visible&&t.expandByObject(i,!0);t.getCenter(fy),t.getSize(py)}E0()},hb(Jc,T0),ed,cy,Ns,dr,(e,t)=>Qr.follow(e,t)),Qr=Db(ly,Xe,ci,tl,Ns,cy,k0,C0,()=>nd,()=>Nn,df),window.addEventListener("pagehide",e=>{e.persisted||Qr.dispose()}),document.body.classList.add("inGame"),Qr(!!ur||!!ci.pending?.length||!Xe.count&&Qe(ci)<30)}function uy(){of=document.hidden?null:performance.now(),document.addEventListener("visibilitychange",R0)}var S0=1,_0=XT(),yy=history.state?.restoreCareer;if(yy){let{restoreCareer:n,...e}=history.state;history.replaceState(e,"")}ur||yy||new URLSearchParams(location.search).get("career")==="1"?(dy(_0),uy()):gx(_0,async n=>{dy(n),await Qr.ready(),(!n||n!==_0)&&xy()},()=>{uy(),Qr.listen()});_v(()=>Qr,WT,()=>S0);})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
