(()=>{var td=typeof document<"u"&&document.getElementById("commissionDemo"),dr=td&&td.dataset.name,Oo="makers-career-v2",tl="makers-slots-09",Bt={getItem(n){if(!dr||!td)return localStorage.getItem(n);let e=sessionStorage.getItem(dr+"/"+n);return e!==null?e:n===Oo?td.textContent:n==="makers-workshop-graphics"?"low":null},setItem(n,e){dr?sessionStorage.setItem(dr+"/"+n,e):localStorage.setItem(n,e)}};var id={off:0,faint:.066,soft:.144,full:.282},Cn=!0,Ns="soft";try{Cn=Bt.getItem("makers-sound")!=="off";let n=Bt.getItem("makers-music");n&&Object.hasOwn(id,n)&&(Ns=n)}catch{}var yn,nd,nl;function uf(){return Cn&&id[Ns]>0&&!document.hidden&&!nd}function hy(){let n=new Audio;return n.loop=!0,n.onpause=()=>{!n.paused||n.error||!uf()||nl!==void 0||(nl=setTimeout(()=>{nl=void 0,yn===n&&n.paused&&uf()&&di()},250))},document.addEventListener("visibilitychange",di),n.src="audio/river-gate.mp3?v=027c0d2cb354",n}function di(){if(!uf()){yn?.pause();return}yn??=hy(),yn.volume!==id[Ns]&&(yn.volume=id[Ns]),yn.paused&&!yn.error&&yn.play().catch(()=>{})}function rd(n){nd=n,yn?.pause(),n.addEventListener("close",()=>{nd===n&&(nd=void 0,yn&&di())},{once:!0})}function C0(){Cn=!Cn,di();try{Bt.setItem("makers-sound",Cn?"on":"off")}catch{}}function k0(n){Ns=n,di();try{Bt.setItem("makers-music",n)}catch{}}function sd(){yn&&(document.removeEventListener("visibilitychange",di),clearTimeout(nl),nl=void 0,yn.onpause=null,yn.pause(),yn.removeAttribute("src"),yn.load(),yn=void 0)}var bg=0,tp=1,yg=2;var np=1,_g=2,Qi=3,Ri=0,vn=1,Pt=2,Er=0,Hs=1,Rr=2,ip=3,rp=4,wg=5,ls=100,Mg=101,Sg=102,Tg=103,Ag=104,Eg=200,Rg=201,Cg=202,kg=203,Ud=204,Fd=205,Ig=206,Pg=207,Lg=208,Dg=209,Ng=210,Bg=211,Ug=212,Fg=213,Og=214,au=0,lu=1,cu=2,Gs=3,du=4,uu=5,hu=6,fu=7,pu=0,zg=1,Hg=2,Cr=0,Gg=1,Vg=2,Wg=3,qg=4,Xg=5,$g=6,Yg=7,Hf="attached",Kg="detached",sp=300,io=301,ro=302,ga=303,mu=304,tc=306,jt=1e3,qi=1001,sa=1002,pn=1003,gu=1004;var so=1005;var In=1006,xa=1007;var Ii=1008;var er=1009,op=1010,ap=1011,va=1012,xu=1013,fs=1014,fi=1015,kr=1016,vu=1017,bu=1018,ba=1020,lp=35902,cp=1021,dp=1022,Ln=1023,up=1024,hp=1025,oa=1026,ya=1027,yu=1028,_u=1029,fp=1030,wu=1031;var Mu=1033,nc=33776,ic=33777,rc=33778,sc=33779,Su=35840,Tu=35841,Au=35842,Eu=35843,Ru=36196,Cu=37492,ku=37496,Iu=37808,Pu=37809,Lu=37810,Du=37811,Nu=37812,Bu=37813,Uu=37814,Fu=37815,Ou=37816,zu=37817,Hu=37818,Gu=37819,Vu=37820,Wu=37821,oc=36492,qu=36494,Xu=36495,pp=36283,$u=36284,Yu=36285,Ku=36286;var Vs=2300,Ws=2301,Bd=2302,Gf=2400,Vf=2401,Wf=2402,Zg=2500;var mp=0,ac=1,_a=2,jg=3200,Jg=3201;var Zu=0,Qg=1,Ir="",ft="srgb",mn="srgb-linear",bl="linear",Rt="srgb";var zs=7680;var qf=519,e1=512,t1=513,n1=514,gp=515,i1=516,r1=517,s1=518,o1=519,Od=35044;var xp="300 es",Xi=2e3,yl=2001;var _r=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let r=i[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}},_n=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],I0=1234567,ml=Math.PI/180,qs=180/Math.PI;function hi(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(_n[n&255]+_n[n>>8&255]+_n[n>>16&255]+_n[n>>24&255]+"-"+_n[e&255]+_n[e>>8&255]+"-"+_n[e>>16&15|64]+_n[e>>24&255]+"-"+_n[t&63|128]+_n[t>>8&255]+"-"+_n[t>>16&255]+_n[t>>24&255]+_n[i&255]+_n[i>>8&255]+_n[i>>16&255]+_n[i>>24&255]).toLowerCase()}function ct(n,e,t){return Math.max(e,Math.min(t,n))}function vp(n,e){return(n%e+e)%e}function fy(n,e,t,i,r){return i+(n-e)*(r-i)/(t-e)}function py(n,e,t){return n!==e?(t-n)/(e-n):0}function gl(n,e,t){return(1-t)*n+t*e}function my(n,e,t,i){return gl(n,e,1-Math.exp(-t*i))}function gy(n,e=1){return e-Math.abs(vp(n,e*2)-e)}function xy(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function vy(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function by(n,e){return n+Math.floor(Math.random()*(e-n+1))}function yy(n,e){return n+Math.random()*(e-n)}function _y(n){return n*(.5-Math.random())}function wy(n){n!==void 0&&(I0=n);let e=I0+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function My(n){return n*ml}function Sy(n){return n*qs}function Ty(n){return(n&n-1)===0&&n!==0}function Ay(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Ey(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Ry(n,e,t,i,r){let s=Math.cos,o=Math.sin,a=s(t/2),l=o(t/2),c=s((e+i)/2),d=o((e+i)/2),u=s((e-i)/2),h=o((e-i)/2),f=s((i-e)/2),g=o((i-e)/2);switch(r){case"XYX":n.set(a*d,l*u,l*h,a*c);break;case"YZY":n.set(l*h,a*d,l*u,a*c);break;case"ZXZ":n.set(l*u,l*h,a*d,a*c);break;case"XZX":n.set(a*d,l*g,l*f,a*c);break;case"YXY":n.set(l*f,a*d,l*g,a*c);break;case"ZYZ":n.set(l*g,l*f,a*d,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function Ei(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Et(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var ln={DEG2RAD:ml,RAD2DEG:qs,generateUUID:hi,clamp:ct,euclideanModulo:vp,mapLinear:fy,inverseLerp:py,lerp:gl,damp:my,pingpong:gy,smoothstep:xy,smootherstep:vy,randInt:by,randFloat:yy,randFloatSpread:_y,seededRandom:wy,degToRad:My,radToDeg:Sy,isPowerOfTwo:Ty,ceilPowerOfTwo:Ay,floorPowerOfTwo:Ey,setQuaternionFromProperEuler:Ry,normalize:Et,denormalize:Ei},ye=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ct(this.x,e.x,t.x),this.y=ct(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ct(this.x,e,t),this.y=ct(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ct(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(ct(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*i-o*r+e.x,this.y=s*r+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ot=class n{constructor(e,t,i,r,s,o,a,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,l,c)}set(e,t,i,r,s,o,a,l,c){let d=this.elements;return d[0]=e,d[1]=r,d[2]=a,d[3]=t,d[4]=s,d[5]=l,d[6]=i,d[7]=o,d[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],d=i[4],u=i[7],h=i[2],f=i[5],g=i[8],x=r[0],m=r[3],p=r[6],v=r[1],y=r[4],b=r[7],w=r[2],A=r[5],M=r[8];return s[0]=o*x+a*v+l*w,s[3]=o*m+a*y+l*A,s[6]=o*p+a*b+l*M,s[1]=c*x+d*v+u*w,s[4]=c*m+d*y+u*A,s[7]=c*p+d*b+u*M,s[2]=h*x+f*v+g*w,s[5]=h*m+f*y+g*A,s[8]=h*p+f*b+g*M,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],d=e[8];return t*o*d-t*a*c-i*s*d+i*a*l+r*s*c-r*o*l}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],d=e[8],u=d*o-a*c,h=a*l-d*s,f=c*s-o*l,g=t*u+i*h+r*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return e[0]=u*x,e[1]=(r*c-d*i)*x,e[2]=(a*i-r*o)*x,e[3]=h*x,e[4]=(d*t-r*l)*x,e[5]=(r*s-a*t)*x,e[6]=f*x,e[7]=(i*l-c*t)*x,e[8]=(o*t-i*s)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,o,a){let l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-r*c,r*l,-r*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(hf.makeScale(e,t)),this}rotate(e){return this.premultiply(hf.makeRotation(-e)),this}translate(e,t){return this.premultiply(hf.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},hf=new ot;function bp(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function aa(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function a1(){let n=aa("canvas");return n.style.display="block",n}var P0={};function lc(n){n in P0||(P0[n]=!0,console.warn(n))}function l1(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}function c1(n){let e=n.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function d1(n){let e=n.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var L0=new ot().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),D0=new ot().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Cy(){let n={enabled:!0,workingColorSpace:mn,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===Rt&&(r.r=yr(r.r),r.g=yr(r.g),r.b=yr(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Rt&&(r.r=ia(r.r),r.g=ia(r.g),r.b=ia(r.b))),r},fromWorkingColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},toWorkingColorSpace:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Ir?bl:this.spaces[r].transfer},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[mn]:{primaries:e,whitePoint:i,transfer:bl,toXYZ:L0,fromXYZ:D0,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:ft},outputColorSpaceConfig:{drawingBufferColorSpace:ft}},[ft]:{primaries:e,whitePoint:i,transfer:Rt,toXYZ:L0,fromXYZ:D0,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:ft}}}),n}var mt=Cy();function yr(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function ia(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var zo,zd=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{zo===void 0&&(zo=aa("canvas")),zo.width=e.width,zo.height=e.height;let r=zo.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=zo}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=aa("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=yr(s[o]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(yr(t[i]/255)*255):t[i]=yr(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},ky=0,la=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:ky++}),this.uuid=hi(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(ff(r[o].image)):s.push(ff(r[o]))}else s=ff(r);i.url=s}return t||(e.images[this.uuid]=i),i}};function ff(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?zd.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Iy=0,Vt=class n extends _r{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=qi,r=qi,s=In,o=Ii,a=Ln,l=er,c=n.DEFAULT_ANISOTROPY,d=Ir){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Iy++}),this.uuid=hi(),this.name="",this.source=new la(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ye(0,0),this.repeat=new ye(1,1),this.center=new ye(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ot,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==sp)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case jt:e.x=e.x-Math.floor(e.x);break;case qi:e.x=e.x<0?0:1;break;case sa:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case jt:e.y=e.y-Math.floor(e.y);break;case qi:e.y=e.y<0?0:1;break;case sa:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Vt.DEFAULT_IMAGE=null;Vt.DEFAULT_MAPPING=sp;Vt.DEFAULT_ANISOTROPY=1;var yt=class n{constructor(e=0,t=0,i=0,r=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*i+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s,l=e.elements,c=l[0],d=l[4],u=l[8],h=l[1],f=l[5],g=l[9],x=l[2],m=l[6],p=l[10];if(Math.abs(d-h)<.01&&Math.abs(u-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(d+h)<.1&&Math.abs(u+x)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let y=(c+1)/2,b=(f+1)/2,w=(p+1)/2,A=(d+h)/4,M=(u+x)/4,E=(g+m)/4;return y>b&&y>w?y<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(y),r=A/i,s=M/i):b>w?b<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(b),i=A/r,s=E/r):w<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(w),i=M/s,r=E/s),this.set(i,r,s,t),this}let v=Math.sqrt((m-g)*(m-g)+(u-x)*(u-x)+(h-d)*(h-d));return Math.abs(v)<.001&&(v=1),this.x=(m-g)/v,this.y=(u-x)/v,this.z=(h-d)/v,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ct(this.x,e.x,t.x),this.y=ct(this.y,e.y,t.y),this.z=ct(this.z,e.z,t.z),this.w=ct(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ct(this.x,e,t),this.y=ct(this.y,e,t),this.z=ct(this.z,e,t),this.w=ct(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ct(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Hd=class extends _r{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new yt(0,0,e,t),this.scissorTest=!1,this.viewport=new yt(0,0,e,t);let r={width:e,height:t,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:In,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let s=new Vt(r,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);s.flipY=!1,s.generateMipmaps=i.generateMipmaps,s.internalFormat=i.internalFormat,this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new la(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},zn=class extends Hd{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},_l=class extends Vt{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=pn,this.minFilter=pn,this.wrapR=qi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Gd=class extends Vt{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=pn,this.minFilter=pn,this.wrapR=qi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Pn=class{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,o,a){let l=i[r+0],c=i[r+1],d=i[r+2],u=i[r+3],h=s[o+0],f=s[o+1],g=s[o+2],x=s[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=d,e[t+3]=u;return}if(a===1){e[t+0]=h,e[t+1]=f,e[t+2]=g,e[t+3]=x;return}if(u!==x||l!==h||c!==f||d!==g){let m=1-a,p=l*h+c*f+d*g+u*x,v=p>=0?1:-1,y=1-p*p;if(y>Number.EPSILON){let w=Math.sqrt(y),A=Math.atan2(w,p*v);m=Math.sin(m*A)/w,a=Math.sin(a*A)/w}let b=a*v;if(l=l*m+h*b,c=c*m+f*b,d=d*m+g*b,u=u*m+x*b,m===1-a){let w=1/Math.sqrt(l*l+c*c+d*d+u*u);l*=w,c*=w,d*=w,u*=w}}e[t]=l,e[t+1]=c,e[t+2]=d,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,r,s,o){let a=i[r],l=i[r+1],c=i[r+2],d=i[r+3],u=s[o],h=s[o+1],f=s[o+2],g=s[o+3];return e[t]=a*g+d*u+l*f-c*h,e[t+1]=l*g+d*h+c*u-a*f,e[t+2]=c*g+d*f+a*h-l*u,e[t+3]=d*g-a*u-l*h-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),d=a(r/2),u=a(s/2),h=l(i/2),f=l(r/2),g=l(s/2);switch(o){case"XYZ":this._x=h*d*u+c*f*g,this._y=c*f*u-h*d*g,this._z=c*d*g+h*f*u,this._w=c*d*u-h*f*g;break;case"YXZ":this._x=h*d*u+c*f*g,this._y=c*f*u-h*d*g,this._z=c*d*g-h*f*u,this._w=c*d*u+h*f*g;break;case"ZXY":this._x=h*d*u-c*f*g,this._y=c*f*u+h*d*g,this._z=c*d*g+h*f*u,this._w=c*d*u-h*f*g;break;case"ZYX":this._x=h*d*u-c*f*g,this._y=c*f*u+h*d*g,this._z=c*d*g-h*f*u,this._w=c*d*u+h*f*g;break;case"YZX":this._x=h*d*u+c*f*g,this._y=c*f*u+h*d*g,this._z=c*d*g-h*f*u,this._w=c*d*u-h*f*g;break;case"XZY":this._x=h*d*u-c*f*g,this._y=c*f*u-h*d*g,this._z=c*d*g+h*f*u,this._w=c*d*u+h*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],r=t[4],s=t[8],o=t[1],a=t[5],l=t[9],c=t[2],d=t[6],u=t[10],h=i+a+u;if(h>0){let f=.5/Math.sqrt(h+1);this._w=.25/f,this._x=(d-l)*f,this._y=(s-c)*f,this._z=(o-r)*f}else if(i>a&&i>u){let f=2*Math.sqrt(1+i-a-u);this._w=(d-l)/f,this._x=.25*f,this._y=(r+o)/f,this._z=(s+c)/f}else if(a>u){let f=2*Math.sqrt(1+a-i-u);this._w=(s-c)/f,this._x=(r+o)/f,this._y=.25*f,this._z=(l+d)/f}else{let f=2*Math.sqrt(1+u-i-a);this._w=(o-r)/f,this._x=(s+c)/f,this._y=(l+d)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ct(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,r=e._y,s=e._z,o=e._w,a=t._x,l=t._y,c=t._z,d=t._w;return this._x=i*d+o*a+r*c-s*l,this._y=r*d+o*l+s*a-i*c,this._z=s*d+o*c+i*l-r*a,this._w=o*d-i*a-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,r=this._y,s=this._z,o=this._w,a=o*e._w+i*e._x+r*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=r,this._z=s,this;let l=1-a*a;if(l<=Number.EPSILON){let f=1-t;return this._w=f*o+t*this._w,this._x=f*i+t*this._x,this._y=f*r+t*this._y,this._z=f*s+t*this._z,this.normalize(),this}let c=Math.sqrt(l),d=Math.atan2(c,a),u=Math.sin((1-t)*d)/c,h=Math.sin(t*d)/c;return this._w=o*u+this._w*h,this._x=i*u+this._x*h,this._y=r*u+this._y*h,this._z=s*u+this._z*h,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},z=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(N0.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(N0.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,r=this.z,s=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*r-a*i),d=2*(a*t-s*r),u=2*(s*i-o*t);return this.x=t+l*c+o*u-a*d,this.y=i+l*d+a*c-s*u,this.z=r+l*u+s*d-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ct(this.x,e.x,t.x),this.y=ct(this.y,e.y,t.y),this.z=ct(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ct(this.x,e,t),this.y=ct(this.y,e,t),this.z=ct(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ct(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,r=e.y,s=e.z,o=t.x,a=t.y,l=t.z;return this.x=r*l-s*a,this.y=s*o-i*l,this.z=i*a-r*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return pf.copy(this).projectOnVector(e),this.sub(pf)}reflect(e){return this.sub(pf.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(ct(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},pf=new z,N0=new Pn,Jt=class{constructor(e=new z(1/0,1/0,1/0),t=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Si.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Si.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Si.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Si):Si.fromBufferAttribute(s,o),Si.applyMatrix4(e.matrixWorld),this.expandByPoint(Si);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),od.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),od.copy(i.boundingBox)),od.applyMatrix4(e.matrixWorld),this.union(od)}let r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Si),Si.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(il),ad.subVectors(this.max,il),Ho.subVectors(e.a,il),Go.subVectors(e.b,il),Vo.subVectors(e.c,il),ns.subVectors(Go,Ho),is.subVectors(Vo,Go),Bs.subVectors(Ho,Vo);let t=[0,-ns.z,ns.y,0,-is.z,is.y,0,-Bs.z,Bs.y,ns.z,0,-ns.x,is.z,0,-is.x,Bs.z,0,-Bs.x,-ns.y,ns.x,0,-is.y,is.x,0,-Bs.y,Bs.x,0];return!mf(t,Ho,Go,Vo,ad)||(t=[1,0,0,0,1,0,0,0,1],!mf(t,Ho,Go,Vo,ad))?!1:(ld.crossVectors(ns,is),t=[ld.x,ld.y,ld.z],mf(t,Ho,Go,Vo,ad))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Si).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Si).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ur[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ur[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ur[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ur[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ur[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ur[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ur[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ur[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ur),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},ur=[new z,new z,new z,new z,new z,new z,new z,new z],Si=new z,od=new Jt,Ho=new z,Go=new z,Vo=new z,ns=new z,is=new z,Bs=new z,il=new z,ad=new z,ld=new z,Us=new z;function mf(n,e,t,i,r){for(let s=0,o=n.length-3;s<=o;s+=3){Us.fromArray(n,s);let a=r.x*Math.abs(Us.x)+r.y*Math.abs(Us.y)+r.z*Math.abs(Us.z),l=e.dot(Us),c=t.dot(Us),d=i.dot(Us);if(Math.max(-Math.max(l,c,d),Math.min(l,c,d))>a)return!1}return!0}var Py=new Jt,rl=new z,gf=new z,Hn=class{constructor(e=new z,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Py.setFromPoints(e).getCenter(i);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;rl.subVectors(e,this.center);let t=rl.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(rl,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(gf.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(rl.copy(e.center).add(gf)),this.expandByPoint(rl.copy(e.center).sub(gf))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},hr=new z,xf=new z,cd=new z,rs=new z,vf=new z,dd=new z,bf=new z,Xs=class{constructor(e=new z,t=new z(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,hr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=hr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(hr.copy(this.origin).addScaledVector(this.direction,t),hr.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){xf.copy(e).add(t).multiplyScalar(.5),cd.copy(t).sub(e).normalize(),rs.copy(this.origin).sub(xf);let s=e.distanceTo(t)*.5,o=-this.direction.dot(cd),a=rs.dot(this.direction),l=-rs.dot(cd),c=rs.lengthSq(),d=Math.abs(1-o*o),u,h,f,g;if(d>0)if(u=o*l-a,h=o*a-l,g=s*d,u>=0)if(h>=-g)if(h<=g){let x=1/d;u*=x,h*=x,f=u*(u+o*h+2*a)+h*(o*u+h+2*l)+c}else h=s,u=Math.max(0,-(o*h+a)),f=-u*u+h*(h+2*l)+c;else h=-s,u=Math.max(0,-(o*h+a)),f=-u*u+h*(h+2*l)+c;else h<=-g?(u=Math.max(0,-(-o*s+a)),h=u>0?-s:Math.min(Math.max(-s,-l),s),f=-u*u+h*(h+2*l)+c):h<=g?(u=0,h=Math.min(Math.max(-s,-l),s),f=h*(h+2*l)+c):(u=Math.max(0,-(o*s+a)),h=u>0?s:Math.min(Math.max(-s,-l),s),f=-u*u+h*(h+2*l)+c);else h=o>0?-s:s,u=Math.max(0,-(o*h+a)),f=-u*u+h*(h+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(xf).addScaledVector(cd,h),f}intersectSphere(e,t){hr.subVectors(e.center,this.origin);let i=hr.dot(this.direction),r=hr.dot(hr)-i*i,s=e.radius*e.radius;if(r>s)return null;let o=Math.sqrt(s-r),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,o,a,l,c=1/this.direction.x,d=1/this.direction.y,u=1/this.direction.z,h=this.origin;return c>=0?(i=(e.min.x-h.x)*c,r=(e.max.x-h.x)*c):(i=(e.max.x-h.x)*c,r=(e.min.x-h.x)*c),d>=0?(s=(e.min.y-h.y)*d,o=(e.max.y-h.y)*d):(s=(e.max.y-h.y)*d,o=(e.min.y-h.y)*d),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),u>=0?(a=(e.min.z-h.z)*u,l=(e.max.z-h.z)*u):(a=(e.max.z-h.z)*u,l=(e.min.z-h.z)*u),i>l||a>r)||((a>i||i!==i)&&(i=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,hr)!==null}intersectTriangle(e,t,i,r,s){vf.subVectors(t,e),dd.subVectors(i,e),bf.crossVectors(vf,dd);let o=this.direction.dot(bf),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;rs.subVectors(this.origin,e);let l=a*this.direction.dot(dd.crossVectors(rs,dd));if(l<0)return null;let c=a*this.direction.dot(vf.cross(rs));if(c<0||l+c>o)return null;let d=-a*rs.dot(bf);return d<0?null:this.at(d/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},st=class n{constructor(e,t,i,r,s,o,a,l,c,d,u,h,f,g,x,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,l,c,d,u,h,f,g,x,m)}set(e,t,i,r,s,o,a,l,c,d,u,h,f,g,x,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=r,p[1]=s,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=d,p[10]=u,p[14]=h,p[3]=f,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,r=1/Wo.setFromMatrixColumn(e,0).length(),s=1/Wo.setFromMatrixColumn(e,1).length(),o=1/Wo.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,r=e.y,s=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(r),c=Math.sin(r),d=Math.cos(s),u=Math.sin(s);if(e.order==="XYZ"){let h=o*d,f=o*u,g=a*d,x=a*u;t[0]=l*d,t[4]=-l*u,t[8]=c,t[1]=f+g*c,t[5]=h-x*c,t[9]=-a*l,t[2]=x-h*c,t[6]=g+f*c,t[10]=o*l}else if(e.order==="YXZ"){let h=l*d,f=l*u,g=c*d,x=c*u;t[0]=h+x*a,t[4]=g*a-f,t[8]=o*c,t[1]=o*u,t[5]=o*d,t[9]=-a,t[2]=f*a-g,t[6]=x+h*a,t[10]=o*l}else if(e.order==="ZXY"){let h=l*d,f=l*u,g=c*d,x=c*u;t[0]=h-x*a,t[4]=-o*u,t[8]=g+f*a,t[1]=f+g*a,t[5]=o*d,t[9]=x-h*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let h=o*d,f=o*u,g=a*d,x=a*u;t[0]=l*d,t[4]=g*c-f,t[8]=h*c+x,t[1]=l*u,t[5]=x*c+h,t[9]=f*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let h=o*l,f=o*c,g=a*l,x=a*c;t[0]=l*d,t[4]=x-h*u,t[8]=g*u+f,t[1]=u,t[5]=o*d,t[9]=-a*d,t[2]=-c*d,t[6]=f*u+g,t[10]=h-x*u}else if(e.order==="XZY"){let h=o*l,f=o*c,g=a*l,x=a*c;t[0]=l*d,t[4]=-u,t[8]=c*d,t[1]=h*u+x,t[5]=o*d,t[9]=f*u-g,t[2]=g*u-f,t[6]=a*d,t[10]=x*u+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Ly,e,Dy)}lookAt(e,t,i){let r=this.elements;return Zn.subVectors(e,t),Zn.lengthSq()===0&&(Zn.z=1),Zn.normalize(),ss.crossVectors(i,Zn),ss.lengthSq()===0&&(Math.abs(i.z)===1?Zn.x+=1e-4:Zn.z+=1e-4,Zn.normalize(),ss.crossVectors(i,Zn)),ss.normalize(),ud.crossVectors(Zn,ss),r[0]=ss.x,r[4]=ud.x,r[8]=Zn.x,r[1]=ss.y,r[5]=ud.y,r[9]=Zn.y,r[2]=ss.z,r[6]=ud.z,r[10]=Zn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],d=i[1],u=i[5],h=i[9],f=i[13],g=i[2],x=i[6],m=i[10],p=i[14],v=i[3],y=i[7],b=i[11],w=i[15],A=r[0],M=r[4],E=r[8],T=r[12],_=r[1],R=r[5],I=r[9],k=r[13],N=r[2],U=r[6],H=r[10],B=r[14],P=r[3],F=r[7],X=r[11],q=r[15];return s[0]=o*A+a*_+l*N+c*P,s[4]=o*M+a*R+l*U+c*F,s[8]=o*E+a*I+l*H+c*X,s[12]=o*T+a*k+l*B+c*q,s[1]=d*A+u*_+h*N+f*P,s[5]=d*M+u*R+h*U+f*F,s[9]=d*E+u*I+h*H+f*X,s[13]=d*T+u*k+h*B+f*q,s[2]=g*A+x*_+m*N+p*P,s[6]=g*M+x*R+m*U+p*F,s[10]=g*E+x*I+m*H+p*X,s[14]=g*T+x*k+m*B+p*q,s[3]=v*A+y*_+b*N+w*P,s[7]=v*M+y*R+b*U+w*F,s[11]=v*E+y*I+b*H+w*X,s[15]=v*T+y*k+b*B+w*q,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],o=e[1],a=e[5],l=e[9],c=e[13],d=e[2],u=e[6],h=e[10],f=e[14],g=e[3],x=e[7],m=e[11],p=e[15];return g*(+s*l*u-r*c*u-s*a*h+i*c*h+r*a*f-i*l*f)+x*(+t*l*f-t*c*h+s*o*h-r*o*f+r*c*d-s*l*d)+m*(+t*c*u-t*a*f-s*o*u+i*o*f+s*a*d-i*c*d)+p*(-r*a*d-t*l*u+t*a*h+r*o*u-i*o*h+i*l*d)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],d=e[8],u=e[9],h=e[10],f=e[11],g=e[12],x=e[13],m=e[14],p=e[15],v=u*m*c-x*h*c+x*l*f-a*m*f-u*l*p+a*h*p,y=g*h*c-d*m*c-g*l*f+o*m*f+d*l*p-o*h*p,b=d*x*c-g*u*c+g*a*f-o*x*f-d*a*p+o*u*p,w=g*u*l-d*x*l-g*a*h+o*x*h+d*a*m-o*u*m,A=t*v+i*y+r*b+s*w;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let M=1/A;return e[0]=v*M,e[1]=(x*h*s-u*m*s-x*r*f+i*m*f+u*r*p-i*h*p)*M,e[2]=(a*m*s-x*l*s+x*r*c-i*m*c-a*r*p+i*l*p)*M,e[3]=(u*l*s-a*h*s-u*r*c+i*h*c+a*r*f-i*l*f)*M,e[4]=y*M,e[5]=(d*m*s-g*h*s+g*r*f-t*m*f-d*r*p+t*h*p)*M,e[6]=(g*l*s-o*m*s-g*r*c+t*m*c+o*r*p-t*l*p)*M,e[7]=(o*h*s-d*l*s+d*r*c-t*h*c-o*r*f+t*l*f)*M,e[8]=b*M,e[9]=(g*u*s-d*x*s-g*i*f+t*x*f+d*i*p-t*u*p)*M,e[10]=(o*x*s-g*a*s+g*i*c-t*x*c-o*i*p+t*a*p)*M,e[11]=(d*a*s-o*u*s-d*i*c+t*u*c+o*i*f-t*a*f)*M,e[12]=w*M,e[13]=(d*x*r-g*u*r+g*i*h-t*x*h-d*i*m+t*u*m)*M,e[14]=(g*a*r-o*x*r-g*i*l+t*x*l+o*i*m-t*a*m)*M,e[15]=(o*u*r-d*a*r+d*i*l-t*u*l-o*i*h+t*a*h)*M,this}scale(e){let t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),r=Math.sin(t),s=1-i,o=e.x,a=e.y,l=e.z,c=s*o,d=s*a;return this.set(c*o+i,c*a-r*l,c*l+r*a,0,c*a+r*l,d*a+i,d*l-r*o,0,c*l-r*a,d*l+r*o,s*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,o){return this.set(1,i,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){let r=this.elements,s=t._x,o=t._y,a=t._z,l=t._w,c=s+s,d=o+o,u=a+a,h=s*c,f=s*d,g=s*u,x=o*d,m=o*u,p=a*u,v=l*c,y=l*d,b=l*u,w=i.x,A=i.y,M=i.z;return r[0]=(1-(x+p))*w,r[1]=(f+b)*w,r[2]=(g-y)*w,r[3]=0,r[4]=(f-b)*A,r[5]=(1-(h+p))*A,r[6]=(m+v)*A,r[7]=0,r[8]=(g+y)*M,r[9]=(m-v)*M,r[10]=(1-(h+x))*M,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){let r=this.elements,s=Wo.set(r[0],r[1],r[2]).length(),o=Wo.set(r[4],r[5],r[6]).length(),a=Wo.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],Ti.copy(this);let c=1/s,d=1/o,u=1/a;return Ti.elements[0]*=c,Ti.elements[1]*=c,Ti.elements[2]*=c,Ti.elements[4]*=d,Ti.elements[5]*=d,Ti.elements[6]*=d,Ti.elements[8]*=u,Ti.elements[9]*=u,Ti.elements[10]*=u,t.setFromRotationMatrix(Ti),i.x=s,i.y=o,i.z=a,this}makePerspective(e,t,i,r,s,o,a=Xi){let l=this.elements,c=2*s/(t-e),d=2*s/(i-r),u=(t+e)/(t-e),h=(i+r)/(i-r),f,g;if(a===Xi)f=-(o+s)/(o-s),g=-2*o*s/(o-s);else if(a===yl)f=-o/(o-s),g=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=d,l[9]=h,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,r,s,o,a=Xi){let l=this.elements,c=1/(t-e),d=1/(i-r),u=1/(o-s),h=(t+e)*c,f=(i+r)*d,g,x;if(a===Xi)g=(o+s)*u,x=-2*u;else if(a===yl)g=s*u,x=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-h,l[1]=0,l[5]=2*d,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=x,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},Wo=new z,Ti=new st,Ly=new z(0,0,0),Dy=new z(1,1,1),ss=new z,ud=new z,Zn=new z,B0=new st,U0=new Pn,Gn=class n{constructor(e=0,t=0,i=0,r=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let r=e.elements,s=r[0],o=r[4],a=r[8],l=r[1],c=r[5],d=r[9],u=r[2],h=r[6],f=r[10];switch(t){case"XYZ":this._y=Math.asin(ct(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-d,f),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ct(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(ct(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-ct(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(h,f),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(ct(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-d,c),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-ct(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-d,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return B0.makeRotationFromQuaternion(e),this.setFromRotationMatrix(B0,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return U0.setFromEuler(this),this.setFromQuaternion(U0,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Gn.DEFAULT_ORDER="XYZ";var wl=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Ny=0,F0=new z,qo=new Pn,fr=new st,hd=new z,sl=new z,By=new z,Uy=new Pn,O0=new z(1,0,0),z0=new z(0,1,0),H0=new z(0,0,1),G0={type:"added"},Fy={type:"removed"},Xo={type:"childadded",child:null},yf={type:"childremoved",child:null},It=class n extends _r{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ny++}),this.uuid=hi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new z,t=new Gn,i=new Pn,r=new z(1,1,1);function s(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new st},normalMatrix:{value:new ot}}),this.matrix=new st,this.matrixWorld=new st,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new wl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return qo.setFromAxisAngle(e,t),this.quaternion.multiply(qo),this}rotateOnWorldAxis(e,t){return qo.setFromAxisAngle(e,t),this.quaternion.premultiply(qo),this}rotateX(e){return this.rotateOnAxis(O0,e)}rotateY(e){return this.rotateOnAxis(z0,e)}rotateZ(e){return this.rotateOnAxis(H0,e)}translateOnAxis(e,t){return F0.copy(e).applyQuaternion(this.quaternion),this.position.add(F0.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(O0,e)}translateY(e){return this.translateOnAxis(z0,e)}translateZ(e){return this.translateOnAxis(H0,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(fr.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?hd.copy(e):hd.set(e,t,i);let r=this.parent;this.updateWorldMatrix(!0,!1),sl.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?fr.lookAt(sl,hd,this.up):fr.lookAt(hd,sl,this.up),this.quaternion.setFromRotationMatrix(fr),r&&(fr.extractRotation(r.matrixWorld),qo.setFromRotationMatrix(fr),this.quaternion.premultiply(qo.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(G0),Xo.child=e,this.dispatchEvent(Xo),Xo.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Fy),yf.child=e,this.dispatchEvent(yf),yf.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),fr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),fr.multiply(e.parent.matrixWorld)),e.applyMatrix4(fr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(G0),Xo.child=e,this.dispatchEvent(Xo),Xo.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(sl,e,By),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(sl,Uy,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()}));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,d=l.length;c<d;c++){let u=l[c];s(e.shapes,u)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(e.materials,this.material[l]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];r.animations.push(s(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),d=o(e.images),u=o(e.shapes),h=o(e.skeletons),f=o(e.animations),g=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),d.length>0&&(i.images=d),u.length>0&&(i.shapes=u),h.length>0&&(i.skeletons=h),f.length>0&&(i.animations=f),g.length>0&&(i.nodes=g)}return i.object=r,i;function o(a){let l=[];for(let c in a){let d=a[c];delete d.metadata,l.push(d)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let r=e.children[i];this.add(r.clone())}return this}};It.DEFAULT_UP=new z(0,1,0);It.DEFAULT_MATRIX_AUTO_UPDATE=!0;It.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ai=new z,pr=new z,_f=new z,mr=new z,$o=new z,Yo=new z,V0=new z,wf=new z,Mf=new z,Sf=new z,Tf=new yt,Af=new yt,Ef=new yt,xr=class n{constructor(e=new z,t=new z,i=new z){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),Ai.subVectors(e,t),r.cross(Ai);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){Ai.subVectors(r,t),pr.subVectors(i,t),_f.subVectors(e,t);let o=Ai.dot(Ai),a=Ai.dot(pr),l=Ai.dot(_f),c=pr.dot(pr),d=pr.dot(_f),u=o*c-a*a;if(u===0)return s.set(0,0,0),null;let h=1/u,f=(c*l-a*d)*h,g=(o*d-a*l)*h;return s.set(1-f-g,g,f)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,mr)===null?!1:mr.x>=0&&mr.y>=0&&mr.x+mr.y<=1}static getInterpolation(e,t,i,r,s,o,a,l){return this.getBarycoord(e,t,i,r,mr)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,mr.x),l.addScaledVector(o,mr.y),l.addScaledVector(a,mr.z),l)}static getInterpolatedAttribute(e,t,i,r,s,o){return Tf.setScalar(0),Af.setScalar(0),Ef.setScalar(0),Tf.fromBufferAttribute(e,t),Af.fromBufferAttribute(e,i),Ef.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(Tf,s.x),o.addScaledVector(Af,s.y),o.addScaledVector(Ef,s.z),o}static isFrontFacing(e,t,i,r){return Ai.subVectors(i,t),pr.subVectors(e,t),Ai.cross(pr).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ai.subVectors(this.c,this.b),pr.subVectors(this.a,this.b),Ai.cross(pr).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return n.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,r=this.b,s=this.c,o,a;$o.subVectors(r,i),Yo.subVectors(s,i),wf.subVectors(e,i);let l=$o.dot(wf),c=Yo.dot(wf);if(l<=0&&c<=0)return t.copy(i);Mf.subVectors(e,r);let d=$o.dot(Mf),u=Yo.dot(Mf);if(d>=0&&u<=d)return t.copy(r);let h=l*u-d*c;if(h<=0&&l>=0&&d<=0)return o=l/(l-d),t.copy(i).addScaledVector($o,o);Sf.subVectors(e,s);let f=$o.dot(Sf),g=Yo.dot(Sf);if(g>=0&&f<=g)return t.copy(s);let x=f*c-l*g;if(x<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(i).addScaledVector(Yo,a);let m=d*g-f*u;if(m<=0&&u-d>=0&&f-g>=0)return V0.subVectors(s,r),a=(u-d)/(u-d+(f-g)),t.copy(r).addScaledVector(V0,a);let p=1/(m+x+h);return o=x*p,a=h*p,t.copy(i).addScaledVector($o,o).addScaledVector(Yo,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},u1={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},os={h:0,s:0,l:0},fd={h:0,s:0,l:0};function Rf(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var qe=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ft){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,mt.toWorkingColorSpace(this,t),this}setRGB(e,t,i,r=mt.workingColorSpace){return this.r=e,this.g=t,this.b=i,mt.toWorkingColorSpace(this,r),this}setHSL(e,t,i,r=mt.workingColorSpace){if(e=vp(e,1),t=ct(t,0,1),i=ct(i,0,1),t===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+t):i+t-i*t,o=2*i-s;this.r=Rf(o,s,e+1/3),this.g=Rf(o,s,e),this.b=Rf(o,s,e-1/3)}return mt.toWorkingColorSpace(this,r),this}setStyle(e,t=ft){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ft){let i=u1[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=yr(e.r),this.g=yr(e.g),this.b=yr(e.b),this}copyLinearToSRGB(e){return this.r=ia(e.r),this.g=ia(e.g),this.b=ia(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ft){return mt.fromWorkingColorSpace(wn.copy(this),e),Math.round(ct(wn.r*255,0,255))*65536+Math.round(ct(wn.g*255,0,255))*256+Math.round(ct(wn.b*255,0,255))}getHexString(e=ft){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=mt.workingColorSpace){mt.fromWorkingColorSpace(wn.copy(this),t);let i=wn.r,r=wn.g,s=wn.b,o=Math.max(i,r,s),a=Math.min(i,r,s),l,c,d=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=d<=.5?u/(o+a):u/(2-o-a),o){case i:l=(r-s)/u+(r<s?6:0);break;case r:l=(s-i)/u+2;break;case s:l=(i-r)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=d,e}getRGB(e,t=mt.workingColorSpace){return mt.fromWorkingColorSpace(wn.copy(this),t),e.r=wn.r,e.g=wn.g,e.b=wn.b,e}getStyle(e=ft){mt.fromWorkingColorSpace(wn.copy(this),e);let t=wn.r,i=wn.g,r=wn.b;return e!==ft?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(os),this.setHSL(os.h+e,os.s+t,os.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(os),e.getHSL(fd);let i=gl(os.h,fd.h,t),r=gl(os.s,fd.s,t),s=gl(os.l,fd.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},wn=new qe;qe.NAMES=u1;var Oy=0,Mn=class extends _r{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Oy++}),this.uuid=hi(),this.name="",this.type="Material",this.blending=Hs,this.side=Ri,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ud,this.blendDst=Fd,this.blendEquation=ls,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new qe(0,0,0),this.blendAlpha=0,this.depthFunc=Gs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=qf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=zs,this.stencilZFail=zs,this.stencilZPass=zs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Hs&&(i.blending=this.blending),this.side!==Ri&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Ud&&(i.blendSrc=this.blendSrc),this.blendDst!==Fd&&(i.blendDst=this.blendDst),this.blendEquation!==ls&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Gs&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==qf&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==zs&&(i.stencilFail=this.stencilFail),this.stencilZFail!==zs&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==zs&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){let o=[];for(let a in s){let l=s[a];delete l.metadata,o.push(l)}return o}if(t){let s=r(e.textures),o=r(e.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},gt=class extends Mn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new qe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gn,this.combine=pu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},vr=zy();function zy(){let n=new ArrayBuffer(4),e=new Float32Array(n),t=new Uint32Array(n),i=new Uint32Array(512),r=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(i[l]=0,i[l|256]=32768,r[l]=24,r[l|256]=24):c<-14?(i[l]=1024>>-c-14,i[l|256]=1024>>-c-14|32768,r[l]=-c-1,r[l|256]=-c-1):c<=15?(i[l]=c+15<<10,i[l|256]=c+15<<10|32768,r[l]=13,r[l|256]=13):c<128?(i[l]=31744,i[l|256]=64512,r[l]=24,r[l|256]=24):(i[l]=31744,i[l|256]=64512,r[l]=13,r[l|256]=13)}let s=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,d=0;for(;(c&8388608)===0;)c<<=1,d-=8388608;c&=-8388609,d+=947912704,s[l]=c|d}for(let l=1024;l<2048;++l)s[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)o[l]=l<<23;o[31]=1199570944,o[32]=2147483648;for(let l=33;l<63;++l)o[l]=2147483648+(l-32<<23);o[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(a[l]=1024);return{floatView:e,uint32View:t,baseTable:i,shiftTable:r,mantissaTable:s,exponentTable:o,offsetTable:a}}function Hy(n){Math.abs(n)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),n=ct(n,-65504,65504),vr.floatView[0]=n;let e=vr.uint32View[0],t=e>>23&511;return vr.baseTable[t]+((e&8388607)>>vr.shiftTable[t])}function Gy(n){let e=n>>10;return vr.uint32View[0]=vr.mantissaTable[vr.offsetTable[e]+(n&1023)]+vr.exponentTable[e],vr.floatView[0]}var Ml=class{static toHalfFloat(e){return Hy(e)}static fromHalfFloat(e){return Gy(e)}},$t=new z,pd=new ye,Vy=0,Gt=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Vy++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Od,this.updateRanges=[],this.gpuType=fi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)pd.fromBufferAttribute(this,t),pd.applyMatrix3(e),this.setXY(t,pd.x,pd.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)$t.fromBufferAttribute(this,t),$t.applyMatrix3(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)$t.fromBufferAttribute(this,t),$t.applyMatrix4(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)$t.fromBufferAttribute(this,t),$t.applyNormalMatrix(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)$t.fromBufferAttribute(this,t),$t.transformDirection(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Ei(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Et(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Ei(t,this.array)),t}setX(e,t){return this.normalized&&(t=Et(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Ei(t,this.array)),t}setY(e,t){return this.normalized&&(t=Et(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Ei(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Et(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Ei(t,this.array)),t}setW(e,t){return this.normalized&&(t=Et(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=Et(t,this.array),i=Et(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=Et(t,this.array),i=Et(i,this.array),r=Et(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=Et(t,this.array),i=Et(i,this.array),r=Et(r,this.array),s=Et(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Od&&(e.usage=this.usage),e}};var Sl=class extends Gt{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Tl=class extends Gt{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var We=class extends Gt{constructor(e,t,i){super(new Float32Array(e),t,i)}},Wy=0,ui=new st,Cf=new It,Ko=new z,jn=new Jt,ol=new Jt,sn=new z,dt=class n extends _r{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Wy++}),this.uuid=hi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(bp(e)?Tl:Sl)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new ot().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return ui.makeRotationFromQuaternion(e),this.applyMatrix4(ui),this}rotateX(e){return ui.makeRotationX(e),this.applyMatrix4(ui),this}rotateY(e){return ui.makeRotationY(e),this.applyMatrix4(ui),this}rotateZ(e){return ui.makeRotationZ(e),this.applyMatrix4(ui),this}translate(e,t,i){return ui.makeTranslation(e,t,i),this.applyMatrix4(ui),this}scale(e,t,i){return ui.makeScale(e,t,i),this.applyMatrix4(ui),this}lookAt(e){return Cf.lookAt(e),Cf.updateMatrix(),this.applyMatrix4(Cf.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ko).negate(),this.translate(Ko.x,Ko.y,Ko.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let r=0,s=e.length;r<s;r++){let o=e[r];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new We(i,3))}else{let i=Math.min(e.length,t.count);for(let r=0;r<i;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Jt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){let s=t[i];jn.setFromBufferAttribute(s),this.morphTargetsRelative?(sn.addVectors(this.boundingBox.min,jn.min),this.boundingBox.expandByPoint(sn),sn.addVectors(this.boundingBox.max,jn.max),this.boundingBox.expandByPoint(sn)):(this.boundingBox.expandByPoint(jn.min),this.boundingBox.expandByPoint(jn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Hn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(e){let i=this.boundingSphere.center;if(jn.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){let a=t[s];ol.setFromBufferAttribute(a),this.morphTargetsRelative?(sn.addVectors(jn.min,ol.min),jn.expandByPoint(sn),sn.addVectors(jn.max,ol.max),jn.expandByPoint(sn)):(jn.expandByPoint(ol.min),jn.expandByPoint(ol.max))}jn.getCenter(i);let r=0;for(let s=0,o=e.count;s<o;s++)sn.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(sn));if(t)for(let s=0,o=t.length;s<o;s++){let a=t[s],l=this.morphTargetsRelative;for(let c=0,d=a.count;c<d;c++)sn.fromBufferAttribute(a,c),l&&(Ko.fromBufferAttribute(e,c),sn.add(Ko)),r=Math.max(r,i.distanceToSquared(sn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Gt(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let E=0;E<i.count;E++)a[E]=new z,l[E]=new z;let c=new z,d=new z,u=new z,h=new ye,f=new ye,g=new ye,x=new z,m=new z;function p(E,T,_){c.fromBufferAttribute(i,E),d.fromBufferAttribute(i,T),u.fromBufferAttribute(i,_),h.fromBufferAttribute(s,E),f.fromBufferAttribute(s,T),g.fromBufferAttribute(s,_),d.sub(c),u.sub(c),f.sub(h),g.sub(h);let R=1/(f.x*g.y-g.x*f.y);isFinite(R)&&(x.copy(d).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(R),m.copy(u).multiplyScalar(f.x).addScaledVector(d,-g.x).multiplyScalar(R),a[E].add(x),a[T].add(x),a[_].add(x),l[E].add(m),l[T].add(m),l[_].add(m))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let E=0,T=v.length;E<T;++E){let _=v[E],R=_.start,I=_.count;for(let k=R,N=R+I;k<N;k+=3)p(e.getX(k+0),e.getX(k+1),e.getX(k+2))}let y=new z,b=new z,w=new z,A=new z;function M(E){w.fromBufferAttribute(r,E),A.copy(w);let T=a[E];y.copy(T),y.sub(w.multiplyScalar(w.dot(T))).normalize(),b.crossVectors(A,T);let R=b.dot(l[E])<0?-1:1;o.setXYZW(E,y.x,y.y,y.z,R)}for(let E=0,T=v.length;E<T;++E){let _=v[E],R=_.start,I=_.count;for(let k=R,N=R+I;k<N;k+=3)M(e.getX(k+0)),M(e.getX(k+1)),M(e.getX(k+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Gt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let h=0,f=i.count;h<f;h++)i.setXYZ(h,0,0,0);let r=new z,s=new z,o=new z,a=new z,l=new z,c=new z,d=new z,u=new z;if(e)for(let h=0,f=e.count;h<f;h+=3){let g=e.getX(h+0),x=e.getX(h+1),m=e.getX(h+2);r.fromBufferAttribute(t,g),s.fromBufferAttribute(t,x),o.fromBufferAttribute(t,m),d.subVectors(o,s),u.subVectors(r,s),d.cross(u),a.fromBufferAttribute(i,g),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,m),a.add(d),l.add(d),c.add(d),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let h=0,f=t.count;h<f;h+=3)r.fromBufferAttribute(t,h+0),s.fromBufferAttribute(t,h+1),o.fromBufferAttribute(t,h+2),d.subVectors(o,s),u.subVectors(r,s),d.cross(u),i.setXYZ(h+0,d.x,d.y,d.z),i.setXYZ(h+1,d.x,d.y,d.z),i.setXYZ(h+2,d.x,d.y,d.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)sn.fromBufferAttribute(e,t),sn.normalize(),e.setXYZ(t,sn.x,sn.y,sn.z)}toNonIndexed(){function e(a,l){let c=a.array,d=a.itemSize,u=a.normalized,h=new c.constructor(l.length*d),f=0,g=0;for(let x=0,m=l.length;x<m;x++){a.isInterleavedBufferAttribute?f=l[x]*a.data.stride+a.offset:f=l[x]*d;for(let p=0;p<d;p++)h[g++]=c[f++]}return new Gt(h,d,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,r=this.attributes;for(let a in r){let l=r[a],c=e(l,i);t.setAttribute(a,c)}let s=this.morphAttributes;for(let a in s){let l=[],c=s[a];for(let d=0,u=c.length;d<u;d++){let h=c[d],f=e(h,i);l.push(f)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let r={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],d=[];for(let u=0,h=c.length;u<h;u++){let f=c[u];d.push(f.toJSON(e.data))}d.length>0&&(r[l]=d,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let r=e.attributes;for(let c in r){let d=r[c];this.setAttribute(c,d.clone(t))}let s=e.morphAttributes;for(let c in s){let d=[],u=s[c];for(let h=0,f=u.length;h<f;h++)d.push(u[h].clone(t));this.morphAttributes[c]=d}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,d=o.length;c<d;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},W0=new st,Fs=new Xs,md=new Hn,q0=new z,gd=new z,xd=new z,vd=new z,kf=new z,bd=new z,X0=new z,yd=new z,it=class extends It{constructor(e=new dt,t=new gt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){let i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(r,e);let a=this.morphTargetInfluences;if(s&&a){bd.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let d=a[l],u=s[l];d!==0&&(kf.fromBufferAttribute(u,e),o?bd.addScaledVector(kf,d):bd.addScaledVector(kf.sub(t),d))}t.add(bd)}return t}raycast(e,t){let i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),md.copy(i.boundingSphere),md.applyMatrix4(s),Fs.copy(e.ray).recast(e.near),!(md.containsPoint(Fs.origin)===!1&&(Fs.intersectSphere(md,q0)===null||Fs.origin.distanceToSquared(q0)>(e.far-e.near)**2))&&(W0.copy(s).invert(),Fs.copy(e.ray).applyMatrix4(W0),!(i.boundingBox!==null&&Fs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Fs)))}_computeIntersections(e,t,i){let r,s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,d=s.attributes.uv1,u=s.attributes.normal,h=s.groups,f=s.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=h.length;g<x;g++){let m=h[g],p=o[m.materialIndex],v=Math.max(m.start,f.start),y=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let b=v,w=y;b<w;b+=3){let A=a.getX(b),M=a.getX(b+1),E=a.getX(b+2);r=_d(this,p,e,i,c,d,u,A,M,E),r&&(r.faceIndex=Math.floor(b/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let g=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let m=g,p=x;m<p;m+=3){let v=a.getX(m),y=a.getX(m+1),b=a.getX(m+2);r=_d(this,o,e,i,c,d,u,v,y,b),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,x=h.length;g<x;g++){let m=h[g],p=o[m.materialIndex],v=Math.max(m.start,f.start),y=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let b=v,w=y;b<w;b+=3){let A=b,M=b+1,E=b+2;r=_d(this,p,e,i,c,d,u,A,M,E),r&&(r.faceIndex=Math.floor(b/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let g=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let m=g,p=x;m<p;m+=3){let v=m,y=m+1,b=m+2;r=_d(this,o,e,i,c,d,u,v,y,b),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}}};function qy(n,e,t,i,r,s,o,a){let l;if(e.side===vn?l=i.intersectTriangle(o,s,r,!0,a):l=i.intersectTriangle(r,s,o,e.side===Ri,a),l===null)return null;yd.copy(a),yd.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(yd);return c<t.near||c>t.far?null:{distance:c,point:yd.clone(),object:n}}function _d(n,e,t,i,r,s,o,a,l,c){n.getVertexPosition(a,gd),n.getVertexPosition(l,xd),n.getVertexPosition(c,vd);let d=qy(n,e,t,i,gd,xd,vd,X0);if(d){let u=new z;xr.getBarycoord(X0,gd,xd,vd,u),r&&(d.uv=xr.getInterpolatedAttribute(r,a,l,c,u,new ye)),s&&(d.uv1=xr.getInterpolatedAttribute(s,a,l,c,u,new ye)),o&&(d.normal=xr.getInterpolatedAttribute(o,a,l,c,u,new z),d.normal.dot(i.direction)>0&&d.normal.multiplyScalar(-1));let h={a,b:l,c,normal:new z,materialIndex:0};xr.getNormal(gd,xd,vd,h.normal),d.face=h,d.barycoord=u}return d}var gn=class n extends dt{constructor(e=1,t=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};let a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let l=[],c=[],d=[],u=[],h=0,f=0;g("z","y","x",-1,-1,i,t,e,o,s,0),g("z","y","x",1,-1,i,t,-e,o,s,1),g("x","z","y",1,1,e,i,t,r,o,2),g("x","z","y",1,-1,e,i,-t,r,o,3),g("x","y","z",1,-1,e,t,i,r,s,4),g("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new We(c,3)),this.setAttribute("normal",new We(d,3)),this.setAttribute("uv",new We(u,2));function g(x,m,p,v,y,b,w,A,M,E,T){let _=b/M,R=w/E,I=b/2,k=w/2,N=A/2,U=M+1,H=E+1,B=0,P=0,F=new z;for(let X=0;X<H;X++){let q=X*R-k;for(let J=0;J<U;J++){let ie=J*_-I;F[x]=ie*v,F[m]=q*y,F[p]=N,c.push(F.x,F.y,F.z),F[x]=0,F[m]=0,F[p]=A>0?1:-1,d.push(F.x,F.y,F.z),u.push(J/M),u.push(1-X/E),B+=1}}for(let X=0;X<E;X++)for(let q=0;q<M;q++){let J=h+q+U*X,ie=h+q+U*(X+1),W=h+(q+1)+U*(X+1),G=h+(q+1)+U*X;l.push(J,ie,G),l.push(ie,W,G),P+=6}a.addGroup(f,P,T),f+=P,h+=B}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function oo(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let r=n[t][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone():Array.isArray(r)?e[t][i]=r.slice():e[t][i]=r}}return e}function Tn(n){let e={};for(let t=0;t<n.length;t++){let i=oo(n[t]);for(let r in i)e[r]=i[r]}return e}function Xy(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function yp(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:mt.workingColorSpace}var h1={clone:oo,merge:Tn},$y=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Yy=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Qt=class extends Mn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=$y,this.fragmentShader=Yy,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=oo(e.uniforms),this.uniformsGroups=Xy(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},Al=class extends It{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new st,this.projectionMatrix=new st,this.projectionMatrixInverse=new st,this.coordinateSystem=Xi}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},as=new z,$0=new ye,Y0=new ye,Yt=class extends Al{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=qs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ml*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return qs*2*Math.atan(Math.tan(ml*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){as.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(as.x,as.y).multiplyScalar(-e/as.z),as.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(as.x,as.y).multiplyScalar(-e/as.z)}getViewSize(e,t){return this.getViewBounds(e,$0,Y0),t.subVectors(Y0,$0)}setViewOffset(e,t,i,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ml*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*r/l,t-=o.offsetY*i/c,r*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Zo=-90,jo=1,Vd=class extends It{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Yt(Zo,jo,e,t);r.layers=this.layers,this.add(r);let s=new Yt(Zo,jo,e,t);s.layers=this.layers,this.add(s);let o=new Yt(Zo,jo,e,t);o.layers=this.layers,this.add(o);let a=new Yt(Zo,jo,e,t);a.layers=this.layers,this.add(a);let l=new Yt(Zo,jo,e,t);l.layers=this.layers,this.add(l);let c=new Yt(Zo,jo,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,r,s,o,a,l]=t;for(let c of t)this.remove(c);if(e===Xi)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===yl)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,l,c,d]=this.children,u=e.getRenderTarget(),h=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(t,s),e.setRenderTarget(i,1,r),e.render(t,o),e.setRenderTarget(i,2,r),e.render(t,a),e.setRenderTarget(i,3,r),e.render(t,l),e.setRenderTarget(i,4,r),e.render(t,c),i.texture.generateMipmaps=x,e.setRenderTarget(i,5,r),e.render(t,d),e.setRenderTarget(u,h,f),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},El=class extends Vt{constructor(e=[],t=io,i,r,s,o,a,l,c,d){super(e,t,i,r,s,o,a,l,c,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Wd=class extends zn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new El(r,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:In}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new gn(5,5,5),s=new Qt({name:"CubemapFromEquirect",uniforms:oo(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:vn,blending:Er});s.uniforms.tEquirect.value=t;let o=new it(r,s),a=t.minFilter;return t.minFilter===Ii&&(t.minFilter=In),new Vd(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){let s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,r);e.setRenderTarget(s)}},_t=class extends It{constructor(){super(),this.isGroup=!0,this.type="Group"}},Ky={type:"move"},ca=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new _t,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new _t,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new _t,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,i),p=this._getHandJoint(c,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let d=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],h=d.position.distanceTo(u.position),f=.02,g=.005;c.inputState.pinching&&h>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&h<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Ky)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new _t;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Rl=class n{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new qe(e),this.density=t}clone(){return new n(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var $s=class extends It{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Gn,this.environmentIntensity=1,this.environmentRotation=new Gn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Ys=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Od,this.updateRanges=[],this.version=0,this.uuid=hi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=t.array[i+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=hi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=hi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},kn=new z,cs=class n{constructor(e,t,i,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)kn.fromBufferAttribute(this,t),kn.applyMatrix4(e),this.setXYZ(t,kn.x,kn.y,kn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)kn.fromBufferAttribute(this,t),kn.applyNormalMatrix(e),this.setXYZ(t,kn.x,kn.y,kn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)kn.fromBufferAttribute(this,t),kn.transformDirection(e),this.setXYZ(t,kn.x,kn.y,kn.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=Ei(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Et(i,this.array)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=Et(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Et(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Et(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Et(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Ei(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Ei(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Ei(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Ei(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=Et(t,this.array),i=Et(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Et(t,this.array),i=Et(i,this.array),r=Et(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=Et(t,this.array),i=Et(i,this.array),r=Et(r,this.array),s=Et(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return new Gt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},ds=class extends Mn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new qe(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Jo,al=new z,Qo=new z,ea=new z,ta=new ye,ll=new ye,f1=new st,wd=new z,cl=new z,Md=new z,K0=new ye,If=new ye,Z0=new ye,Ks=class extends It{constructor(e=new ds){if(super(),this.isSprite=!0,this.type="Sprite",Jo===void 0){Jo=new dt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Ys(t,5);Jo.setIndex([0,1,2,0,2,3]),Jo.setAttribute("position",new cs(i,3,0,!1)),Jo.setAttribute("uv",new cs(i,2,3,!1))}this.geometry=Jo,this.material=e,this.center=new ye(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Qo.setFromMatrixScale(this.matrixWorld),f1.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),ea.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Qo.multiplyScalar(-ea.z);let i=this.material.rotation,r,s;i!==0&&(s=Math.cos(i),r=Math.sin(i));let o=this.center;Sd(wd.set(-.5,-.5,0),ea,o,Qo,r,s),Sd(cl.set(.5,-.5,0),ea,o,Qo,r,s),Sd(Md.set(.5,.5,0),ea,o,Qo,r,s),K0.set(0,0),If.set(1,0),Z0.set(1,1);let a=e.ray.intersectTriangle(wd,cl,Md,!1,al);if(a===null&&(Sd(cl.set(-.5,.5,0),ea,o,Qo,r,s),If.set(0,1),a=e.ray.intersectTriangle(wd,Md,cl,!1,al),a===null))return;let l=e.ray.origin.distanceTo(al);l<e.near||l>e.far||t.push({distance:l,point:al.clone(),uv:xr.getInterpolation(al,wd,cl,Md,K0,If,Z0,new ye),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function Sd(n,e,t,i,r,s){ta.subVectors(n,t).addScalar(.5).multiply(i),r!==void 0?(ll.x=s*ta.x-r*ta.y,ll.y=r*ta.x+s*ta.y):ll.copy(ta),n.copy(e),n.x+=ll.x,n.y+=ll.y,n.applyMatrix4(f1)}var j0=new z,J0=new yt,Q0=new yt,Zy=new z,eg=new st,Td=new z,Pf=new Hn,tg=new st,Lf=new Xs,Cl=class extends it{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Hf,this.bindMatrix=new st,this.bindMatrixInverse=new st,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Jt),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,Td),this.boundingBox.expandByPoint(Td)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Hn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,Td),this.boundingSphere.expandByPoint(Td)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let i=this.material,r=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Pf.copy(this.boundingSphere),Pf.applyMatrix4(r),e.ray.intersectsSphere(Pf)!==!1&&(tg.copy(r).invert(),Lf.copy(e.ray).applyMatrix4(tg),!(this.boundingBox!==null&&Lf.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Lf)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new yt,t=this.geometry.attributes.skinWeight;for(let i=0,r=t.count;i<r;i++){e.fromBufferAttribute(t,i);let s=1/e.manhattanLength();s!==1/0?e.multiplyScalar(s):e.set(1,0,0,0),t.setXYZW(i,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Hf?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Kg?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let i=this.skeleton,r=this.geometry;J0.fromBufferAttribute(r.attributes.skinIndex,e),Q0.fromBufferAttribute(r.attributes.skinWeight,e),j0.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let s=0;s<4;s++){let o=Q0.getComponent(s);if(o!==0){let a=J0.getComponent(s);eg.multiplyMatrices(i.bones[a].matrixWorld,i.boneInverses[a]),t.addScaledVector(Zy.copy(j0).applyMatrix4(eg),o)}}return t.applyMatrix4(this.bindMatrixInverse)}},da=class extends It{constructor(){super(),this.isBone=!0,this.type="Bone"}},Zs=class extends Vt{constructor(e=null,t=1,i=1,r,s,o,a,l,c=pn,d=pn,u,h){super(null,o,a,l,c,d,r,s,u,h),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},ng=new st,jy=new st,kl=class n{constructor(e=[],t=[]){this.uuid=hi(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,r=this.bones.length;i<r;i++)this.boneInverses.push(new st)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let i=new st;this.bones[e]&&i.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&i.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let e=this.bones,t=this.boneInverses,i=this.boneMatrices,r=this.boneTexture;for(let s=0,o=e.length;s<o;s++){let a=e[s]?e[s].matrixWorld:jy;ng.multiplyMatrices(a,t[s]),ng.toArray(i,s*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new n(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let i=new Zs(t,e,e,Ln,fi);return i.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=i,this}getBoneByName(e){for(let t=0,i=this.bones.length;t<i;t++){let r=this.bones[t];if(r.name===e)return r}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let i=0,r=e.bones.length;i<r;i++){let s=e.bones[i],o=t[s];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",s),o=new da),this.bones.push(o),this.boneInverses.push(new st().fromArray(e.boneInverses[i]))}return this.init(),this}toJSON(){let e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,i=this.boneInverses;for(let r=0,s=t.length;r<s;r++){let o=t[r];e.bones.push(o.uuid);let a=i[r];e.boneInverses.push(a.toArray())}return e}},us=class extends Gt{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},na=new st,ig=new st,Ad=[],rg=new Jt,Jy=new st,dl=new it,ul=new Hn,Il=class extends it{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new us(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,Jy)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Jt),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,na),rg.copy(e.boundingBox).applyMatrix4(na),this.boundingBox.union(rg)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Hn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,na),ul.copy(e.boundingSphere).applyMatrix4(na),this.boundingSphere.union(ul)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=i.length+1,o=e*s+1;for(let a=0;a<i.length;a++)i[a]=r[o+a]}raycast(e,t){let i=this.matrixWorld,r=this.count;if(dl.geometry=this.geometry,dl.material=this.material,dl.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ul.copy(this.boundingSphere),ul.applyMatrix4(i),e.ray.intersectsSphere(ul)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,na),ig.multiplyMatrices(i,na),dl.matrixWorld=ig,dl.raycast(e,Ad);for(let o=0,a=Ad.length;o<a;o++){let l=Ad[o];l.instanceId=s,l.object=this,t.push(l)}Ad.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new us(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let i=t.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new Zs(new Float32Array(r*this.count),r,this.count,yu,fi));let s=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=r*e;s[l]=a,s.set(i,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Df=new z,Qy=new z,e2=new ot,Wi=class{constructor(e=new z(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let r=Df.subVectors(i,t).cross(Qy.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(Df),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(i,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||e2.getNormalMatrix(e),r=this.coplanarPoint(Df).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Os=new Hn,Ed=new z,ua=class{constructor(e=new Wi,t=new Wi,i=new Wi,r=new Wi,s=new Wi,o=new Wi){this.planes=[e,t,i,r,s,o]}set(e,t,i,r,s,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Xi){let i=this.planes,r=e.elements,s=r[0],o=r[1],a=r[2],l=r[3],c=r[4],d=r[5],u=r[6],h=r[7],f=r[8],g=r[9],x=r[10],m=r[11],p=r[12],v=r[13],y=r[14],b=r[15];if(i[0].setComponents(l-s,h-c,m-f,b-p).normalize(),i[1].setComponents(l+s,h+c,m+f,b+p).normalize(),i[2].setComponents(l+o,h+d,m+g,b+v).normalize(),i[3].setComponents(l-o,h-d,m-g,b-v).normalize(),i[4].setComponents(l-a,h-u,m-x,b-y).normalize(),t===Xi)i[5].setComponents(l+a,h+u,m+x,b+y).normalize();else if(t===yl)i[5].setComponents(a,u,x,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Os.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Os.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Os)}intersectsSprite(e){return Os.center.set(0,0,0),Os.radius=.7071067811865476,Os.applyMatrix4(e.matrixWorld),this.intersectsSphere(Os)}intersectsSphere(e){let t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let r=t[i];if(Ed.x=r.normal.x>0?e.max.x:e.min.x,Ed.y=r.normal.y>0?e.max.y:e.min.y,Ed.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Ed)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var ha=class extends Mn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new qe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},qd=new z,Xd=new z,sg=new st,hl=new Xs,Rd=new Hn,Nf=new z,og=new z,js=class extends It{constructor(e=new dt,t=new ha){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let r=1,s=t.count;r<s;r++)qd.fromBufferAttribute(t,r-1),Xd.fromBufferAttribute(t,r),i[r]=i[r-1],i[r]+=qd.distanceTo(Xd);e.setAttribute("lineDistance",new We(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let i=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Rd.copy(i.boundingSphere),Rd.applyMatrix4(r),Rd.radius+=s,e.ray.intersectsSphere(Rd)===!1)return;sg.copy(r).invert(),hl.copy(e.ray).applyMatrix4(sg);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,d=i.index,h=i.attributes.position;if(d!==null){let f=Math.max(0,o.start),g=Math.min(d.count,o.start+o.count);for(let x=f,m=g-1;x<m;x+=c){let p=d.getX(x),v=d.getX(x+1),y=Cd(this,e,hl,l,p,v,x);y&&t.push(y)}if(this.isLineLoop){let x=d.getX(g-1),m=d.getX(f),p=Cd(this,e,hl,l,x,m,g-1);p&&t.push(p)}}else{let f=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let x=f,m=g-1;x<m;x+=c){let p=Cd(this,e,hl,l,x,x+1,x);p&&t.push(p)}if(this.isLineLoop){let x=Cd(this,e,hl,l,g-1,f,g-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function Cd(n,e,t,i,r,s,o){let a=n.geometry.attributes.position;if(qd.fromBufferAttribute(a,r),Xd.fromBufferAttribute(a,s),t.distanceSqToSegment(qd,Xd,Nf,og)>i)return;Nf.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(Nf);if(!(c<e.near||c>e.far))return{distance:c,point:og.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}var ag=new z,lg=new z,Pl=class extends js{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let r=0,s=t.count;r<s;r+=2)ag.fromBufferAttribute(t,r),lg.fromBufferAttribute(t,r+1),i[r]=r===0?0:i[r-1],i[r+1]=i[r]+ag.distanceTo(lg);e.setAttribute("lineDistance",new We(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Ll=class extends js{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Ci=class extends Mn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new qe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},cg=new st,Xf=new Xs,kd=new Hn,Id=new z,$i=class extends It{constructor(e=new dt,t=new Ci){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let i=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),kd.copy(i.boundingSphere),kd.applyMatrix4(r),kd.radius+=s,e.ray.intersectsSphere(kd)===!1)return;cg.copy(r).invert(),Xf.copy(e.ray).applyMatrix4(cg);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,u=i.attributes.position;if(c!==null){let h=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let g=h,x=f;g<x;g++){let m=c.getX(g);Id.fromBufferAttribute(u,m),dg(Id,m,l,r,e,t,this)}}else{let h=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let g=h,x=f;g<x;g++)Id.fromBufferAttribute(u,g),dg(Id,g,l,r,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function dg(n,e,t,i,r,s,o){let a=Xf.distanceSqToPoint(n);if(a<t){let l=new z;Xf.closestPointToPoint(n,l),l.applyMatrix4(i);let c=r.ray.origin.distanceTo(l);if(c<r.near||c>r.far)return;s.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var Jn=class extends Vt{constructor(e,t,i,r,s,o,a,l,c){super(e,t,i,r,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Js=class extends Vt{constructor(e,t,i=fs,r,s,o,a=pn,l=pn,c,d=oa){if(d!==oa&&d!==ya)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");super(null,r,s,o,a,l,d,i,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new la(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Qn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,r=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),s+=i.distanceTo(r),t.push(s),r=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),r=0,s=i.length,o;t?o=t:o=e*i[s-1];let a=0,l=s-1,c;for(;a<=l;)if(r=Math.floor(a+(l-a)/2),c=i[r]-o,c<0)a=r+1;else if(c>0)l=r-1;else{l=r;break}if(r=l,i[r]===o)return r/(s-1);let d=i[r],h=i[r+1]-d,f=(o-d)/h;return(r+f)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);let o=this.getPoint(r),a=this.getPoint(s),l=t||(o.isVector2?new ye:new z);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new z,r=[],s=[],o=[],a=new z,l=new st;for(let f=0;f<=e;f++){let g=f/e;r[f]=this.getTangentAt(g,new z)}s[0]=new z,o[0]=new z;let c=Number.MAX_VALUE,d=Math.abs(r[0].x),u=Math.abs(r[0].y),h=Math.abs(r[0].z);d<=c&&(c=d,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),h<=c&&i.set(0,0,1),a.crossVectors(r[0],i).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let f=1;f<=e;f++){if(s[f]=s[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(r[f-1],r[f]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(ct(r[f-1].dot(r[f]),-1,1));s[f].applyMatrix4(l.makeRotationAxis(a,g))}o[f].crossVectors(r[f],s[f])}if(t===!0){let f=Math.acos(ct(s[0].dot(s[e]),-1,1));f/=e,r[0].dot(a.crossVectors(s[0],s[e]))>0&&(f=-f);for(let g=1;g<=e;g++)s[g].applyMatrix4(l.makeRotationAxis(r[g],f*g)),o[g].crossVectors(r[g],s[g])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},fa=class extends Qn{constructor(e=0,t=0,i=1,r=1,s=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new ye){let i=t,r=Math.PI*2,s=this.aEndAngle-this.aStartAngle,o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);let a=this.aStartAngle+e*s,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let d=Math.cos(this.aRotation),u=Math.sin(this.aRotation),h=l-this.aX,f=c-this.aY;l=h*d-f*u+this.aX,c=h*u+f*d+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},$d=class extends fa{constructor(e,t,i,r,s,o){super(e,t,i,i,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}};function _p(){let n=0,e=0,t=0,i=0;function r(s,o,a,l){n=s,e=a,t=-3*s+3*o-2*a-l,i=2*s-2*o+a+l}return{initCatmullRom:function(s,o,a,l,c){r(o,a,c*(a-s),c*(l-o))},initNonuniformCatmullRom:function(s,o,a,l,c,d,u){let h=(o-s)/c-(a-s)/(c+d)+(a-o)/d,f=(a-o)/d-(l-o)/(d+u)+(l-a)/u;h*=d,f*=d,r(o,a,h,f)},calc:function(s){let o=s*s,a=o*s;return n+e*s+t*o+i*a}}}var Pd=new z,Bf=new _p,Uf=new _p,Ff=new _p,Yi=class extends Qn{constructor(e=[],t=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=r}getPoint(e,t=new z){let i=t,r=this.points,s=r.length,o=(s-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let c,d;this.closed||a>0?c=r[(a-1)%s]:(Pd.subVectors(r[0],r[1]).add(r[0]),c=Pd);let u=r[a%s],h=r[(a+1)%s];if(this.closed||a+2<s?d=r[(a+2)%s]:(Pd.subVectors(r[s-1],r[s-2]).add(r[s-1]),d=Pd),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(u),f),x=Math.pow(u.distanceToSquared(h),f),m=Math.pow(h.distanceToSquared(d),f);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),Bf.initNonuniformCatmullRom(c.x,u.x,h.x,d.x,g,x,m),Uf.initNonuniformCatmullRom(c.y,u.y,h.y,d.y,g,x,m),Ff.initNonuniformCatmullRom(c.z,u.z,h.z,d.z,g,x,m)}else this.curveType==="catmullrom"&&(Bf.initCatmullRom(c.x,u.x,h.x,d.x,this.tension),Uf.initCatmullRom(c.y,u.y,h.y,d.y,this.tension),Ff.initCatmullRom(c.z,u.z,h.z,d.z,this.tension));return i.set(Bf.calc(l),Uf.calc(l),Ff.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new z().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function ug(n,e,t,i,r){let s=(i-e)*.5,o=(r-t)*.5,a=n*n,l=n*a;return(2*t-2*i+s+o)*l+(-3*t+3*i-2*s-o)*a+s*n+t}function t2(n,e){let t=1-n;return t*t*e}function n2(n,e){return 2*(1-n)*n*e}function i2(n,e){return n*n*e}function xl(n,e,t,i){return t2(n,e)+n2(n,t)+i2(n,i)}function r2(n,e){let t=1-n;return t*t*t*e}function s2(n,e){let t=1-n;return 3*t*t*n*e}function o2(n,e){return 3*(1-n)*n*n*e}function a2(n,e){return n*n*n*e}function vl(n,e,t,i,r){return r2(n,e)+s2(n,t)+o2(n,i)+a2(n,r)}var Dl=class extends Qn{constructor(e=new ye,t=new ye,i=new ye,r=new ye){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new ye){let i=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(vl(e,r.x,s.x,o.x,a.x),vl(e,r.y,s.y,o.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Yd=class extends Qn{constructor(e=new z,t=new z,i=new z,r=new z){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new z){let i=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(vl(e,r.x,s.x,o.x,a.x),vl(e,r.y,s.y,o.y,a.y),vl(e,r.z,s.z,o.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Nl=class extends Qn{constructor(e=new ye,t=new ye){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ye){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ye){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Kd=class extends Qn{constructor(e=new z,t=new z){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new z){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new z){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Bl=class extends Qn{constructor(e=new ye,t=new ye,i=new ye){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new ye){let i=t,r=this.v0,s=this.v1,o=this.v2;return i.set(xl(e,r.x,s.x,o.x),xl(e,r.y,s.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ul=class extends Qn{constructor(e=new z,t=new z,i=new z){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new z){let i=t,r=this.v0,s=this.v1,o=this.v2;return i.set(xl(e,r.x,s.x,o.x),xl(e,r.y,s.y,o.y),xl(e,r.z,s.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Fl=class extends Qn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ye){let i=t,r=this.points,s=(r.length-1)*e,o=Math.floor(s),a=s-o,l=r[o===0?o:o-1],c=r[o],d=r[o>r.length-2?r.length-1:o+1],u=r[o>r.length-3?r.length-1:o+2];return i.set(ug(a,l.x,c.x,d.x,u.x),ug(a,l.y,c.y,d.y,u.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new ye().fromArray(r))}return this}},Zd=Object.freeze({__proto__:null,ArcCurve:$d,CatmullRomCurve3:Yi,CubicBezierCurve:Dl,CubicBezierCurve3:Yd,EllipseCurve:fa,LineCurve:Nl,LineCurve3:Kd,QuadraticBezierCurve:Bl,QuadraticBezierCurve3:Ul,SplineCurve:Fl}),jd=class extends Qn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Zd[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),r=this.getCurveLengths(),s=0;for(;s<r.length;){if(r[s]>=i){let o=r[s]-i,a=this.curves[s],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,r=this.curves.length;i<r;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let r=0,s=this.curves;r<s.length;r++){let o=s[r],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let d=l[c];i&&i.equals(d)||(t.push(d),i=d)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let r=e.curves[t];this.curves.push(new Zd[r.type]().fromJSON(r))}return this}},Ol=class extends jd{constructor(e){super(),this.type="Path",this.currentPoint=new ye,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new Nl(this.currentPoint.clone(),new ye(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,r){let s=new Bl(this.currentPoint.clone(),new ye(e,t),new ye(i,r));return this.curves.push(s),this.currentPoint.set(i,r),this}bezierCurveTo(e,t,i,r,s,o){let a=new Dl(this.currentPoint.clone(),new ye(e,t),new ye(i,r),new ye(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new Fl(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,r,s,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,i,r,s,o),this}absarc(e,t,i,r,s,o){return this.absellipse(e,t,i,i,r,s,o),this}ellipse(e,t,i,r,s,o,a,l){let c=this.currentPoint.x,d=this.currentPoint.y;return this.absellipse(e+c,t+d,i,r,s,o,a,l),this}absellipse(e,t,i,r,s,o,a,l){let c=new fa(e,t,i,r,s,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let d=c.getPoint(1);return this.currentPoint.copy(d),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},wr=class n extends dt{constructor(e=[new ye(0,-.5),new ye(.5,0),new ye(0,.5)],t=12,i=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:r},t=Math.floor(t),r=ct(r,0,Math.PI*2);let s=[],o=[],a=[],l=[],c=[],d=1/t,u=new z,h=new ye,f=new z,g=new z,x=new z,m=0,p=0;for(let v=0;v<=e.length-1;v++)switch(v){case 0:m=e[v+1].x-e[v].x,p=e[v+1].y-e[v].y,f.x=p*1,f.y=-m,f.z=p*0,x.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case e.length-1:l.push(x.x,x.y,x.z);break;default:m=e[v+1].x-e[v].x,p=e[v+1].y-e[v].y,f.x=p*1,f.y=-m,f.z=p*0,g.copy(f),f.x+=x.x,f.y+=x.y,f.z+=x.z,f.normalize(),l.push(f.x,f.y,f.z),x.copy(g)}for(let v=0;v<=t;v++){let y=i+v*d*r,b=Math.sin(y),w=Math.cos(y);for(let A=0;A<=e.length-1;A++){u.x=e[A].x*b,u.y=e[A].y,u.z=e[A].x*w,o.push(u.x,u.y,u.z),h.x=v/t,h.y=A/(e.length-1),a.push(h.x,h.y);let M=l[3*A+0]*b,E=l[3*A+1],T=l[3*A+0]*w;c.push(M,E,T)}}for(let v=0;v<t;v++)for(let y=0;y<e.length-1;y++){let b=y+v*e.length,w=b,A=b+e.length,M=b+e.length+1,E=b+1;s.push(w,A,E),s.push(M,E,A)}this.setIndex(s),this.setAttribute("position",new We(o,3)),this.setAttribute("uv",new We(a,2)),this.setAttribute("normal",new We(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}};var zl=class n extends dt{constructor(e=1,t=32,i=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:r},t=Math.max(3,t);let s=[],o=[],a=[],l=[],c=new z,d=new ye;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,h=3;u<=t;u++,h+=3){let f=i+u/t*r;c.x=e*Math.cos(f),c.y=e*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),d.x=(o[h]/e+1)/2,d.y=(o[h+1]/e+1)/2,l.push(d.x,d.y)}for(let u=1;u<=t;u++)s.push(u,u+1,0);this.setIndex(s),this.setAttribute("position",new We(o,3)),this.setAttribute("normal",new We(a,3)),this.setAttribute("uv",new We(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Sn=class n extends dt{constructor(e=1,t=1,i=1,r=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};let c=this;r=Math.floor(r),s=Math.floor(s);let d=[],u=[],h=[],f=[],g=0,x=[],m=i/2,p=0;v(),o===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(d),this.setAttribute("position",new We(u,3)),this.setAttribute("normal",new We(h,3)),this.setAttribute("uv",new We(f,2));function v(){let b=new z,w=new z,A=0,M=(t-e)/i;for(let E=0;E<=s;E++){let T=[],_=E/s,R=_*(t-e)+e;for(let I=0;I<=r;I++){let k=I/r,N=k*l+a,U=Math.sin(N),H=Math.cos(N);w.x=R*U,w.y=-_*i+m,w.z=R*H,u.push(w.x,w.y,w.z),b.set(U,M,H).normalize(),h.push(b.x,b.y,b.z),f.push(k,1-_),T.push(g++)}x.push(T)}for(let E=0;E<r;E++)for(let T=0;T<s;T++){let _=x[T][E],R=x[T+1][E],I=x[T+1][E+1],k=x[T][E+1];(e>0||T!==0)&&(d.push(_,R,k),A+=3),(t>0||T!==s-1)&&(d.push(R,I,k),A+=3)}c.addGroup(p,A,0),p+=A}function y(b){let w=g,A=new ye,M=new z,E=0,T=b===!0?e:t,_=b===!0?1:-1;for(let I=1;I<=r;I++)u.push(0,m*_,0),h.push(0,_,0),f.push(.5,.5),g++;let R=g;for(let I=0;I<=r;I++){let N=I/r*l+a,U=Math.cos(N),H=Math.sin(N);M.x=T*H,M.y=m*_,M.z=T*U,u.push(M.x,M.y,M.z),h.push(0,_,0),A.x=U*.5+.5,A.y=H*.5*_+.5,f.push(A.x,A.y),g++}for(let I=0;I<r;I++){let k=w+I,N=R+I;b===!0?d.push(N,N+1,k):d.push(N+1,N,k),E+=3}c.addGroup(p,E,b===!0?1:2),p+=E}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Hl=class n extends dt{constructor(e=[],t=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:r};let s=[],o=[];a(r),c(i),d(),this.setAttribute("position",new We(s,3)),this.setAttribute("normal",new We(s.slice(),3)),this.setAttribute("uv",new We(o,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function a(v){let y=new z,b=new z,w=new z;for(let A=0;A<t.length;A+=3)f(t[A+0],y),f(t[A+1],b),f(t[A+2],w),l(y,b,w,v)}function l(v,y,b,w){let A=w+1,M=[];for(let E=0;E<=A;E++){M[E]=[];let T=v.clone().lerp(b,E/A),_=y.clone().lerp(b,E/A),R=A-E;for(let I=0;I<=R;I++)I===0&&E===A?M[E][I]=T:M[E][I]=T.clone().lerp(_,I/R)}for(let E=0;E<A;E++)for(let T=0;T<2*(A-E)-1;T++){let _=Math.floor(T/2);T%2===0?(h(M[E][_+1]),h(M[E+1][_]),h(M[E][_])):(h(M[E][_+1]),h(M[E+1][_+1]),h(M[E+1][_]))}}function c(v){let y=new z;for(let b=0;b<s.length;b+=3)y.x=s[b+0],y.y=s[b+1],y.z=s[b+2],y.normalize().multiplyScalar(v),s[b+0]=y.x,s[b+1]=y.y,s[b+2]=y.z}function d(){let v=new z;for(let y=0;y<s.length;y+=3){v.x=s[y+0],v.y=s[y+1],v.z=s[y+2];let b=m(v)/2/Math.PI+.5,w=p(v)/Math.PI+.5;o.push(b,1-w)}g(),u()}function u(){for(let v=0;v<o.length;v+=6){let y=o[v+0],b=o[v+2],w=o[v+4],A=Math.max(y,b,w),M=Math.min(y,b,w);A>.9&&M<.1&&(y<.2&&(o[v+0]+=1),b<.2&&(o[v+2]+=1),w<.2&&(o[v+4]+=1))}}function h(v){s.push(v.x,v.y,v.z)}function f(v,y){let b=v*3;y.x=e[b+0],y.y=e[b+1],y.z=e[b+2]}function g(){let v=new z,y=new z,b=new z,w=new z,A=new ye,M=new ye,E=new ye;for(let T=0,_=0;T<s.length;T+=9,_+=6){v.set(s[T+0],s[T+1],s[T+2]),y.set(s[T+3],s[T+4],s[T+5]),b.set(s[T+6],s[T+7],s[T+8]),A.set(o[_+0],o[_+1]),M.set(o[_+2],o[_+3]),E.set(o[_+4],o[_+5]),w.copy(v).add(y).add(b).divideScalar(3);let R=m(w);x(A,_+0,v,R),x(M,_+2,y,R),x(E,_+4,b,R)}}function x(v,y,b,w){w<0&&v.x===1&&(o[y]=v.x-1),b.x===0&&b.z===0&&(o[y]=w/2/Math.PI+.5)}function m(v){return Math.atan2(v.z,-v.x)}function p(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.details)}},Gl=class n extends Hl{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,r=1/i,s=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-i,0,-r,i,0,r,-i,0,r,i,-r,-i,0,-r,i,0,r,-i,0,r,i,0,-i,0,-r,i,0,-r,-i,0,r,i,0,r],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(s,o,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}};var hs=class extends Ol{constructor(e){super(e),this.uuid=hi(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,r=this.holes.length;i<r;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let r=e.holes[t];this.holes.push(new Ol().fromJSON(r))}return this}};function l2(n,e,t=2){let i=e&&e.length,r=i?e[0]*t:n.length,s=p1(n,0,r,t,!0),o=[];if(!s||s.next===s.prev)return o;let a,l,c;if(i&&(s=f2(n,e,s,t)),n.length>80*t){a=1/0,l=1/0;let d=-1/0,u=-1/0;for(let h=t;h<r;h+=t){let f=n[h],g=n[h+1];f<a&&(a=f),g<l&&(l=g),f>d&&(d=f),g>u&&(u=g)}c=Math.max(d-a,u-l),c=c!==0?32767/c:0}return Vl(s,o,t,a,l,c,0),o}function p1(n,e,t,i,r){let s;if(r===S2(n,e,t,i)>0)for(let o=e;o<t;o+=i)s=hg(o/i|0,n[o],n[o+1],s);else for(let o=t-i;o>=e;o-=i)s=hg(o/i|0,n[o],n[o+1],s);return s&&pa(s,s.next)&&(ql(s),s=s.next),s}function Qs(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(pa(t,t.next)||Ut(t.prev,t,t.next)===0)){if(ql(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function Vl(n,e,t,i,r,s,o){if(!n)return;!o&&s&&v2(n,i,r,s);let a=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(s?d2(n,i,r,s):c2(n)){e.push(l.i,n.i,c.i),ql(n),n=c.next,a=c.next;continue}if(n=c,n===a){o?o===1?(n=u2(Qs(n),e),Vl(n,e,t,i,r,s,2)):o===2&&h2(n,e,t,i,r,s):Vl(Qs(n),e,t,i,r,s,1);break}}}function c2(n){let e=n.prev,t=n,i=n.next;if(Ut(e,t,i)>=0)return!1;let r=e.x,s=t.x,o=i.x,a=e.y,l=t.y,c=i.y,d=Math.min(r,s,o),u=Math.min(a,l,c),h=Math.max(r,s,o),f=Math.max(a,l,c),g=i.next;for(;g!==e;){if(g.x>=d&&g.x<=h&&g.y>=u&&g.y<=f&&pl(r,a,s,l,o,c,g.x,g.y)&&Ut(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function d2(n,e,t,i){let r=n.prev,s=n,o=n.next;if(Ut(r,s,o)>=0)return!1;let a=r.x,l=s.x,c=o.x,d=r.y,u=s.y,h=o.y,f=Math.min(a,l,c),g=Math.min(d,u,h),x=Math.max(a,l,c),m=Math.max(d,u,h),p=$f(f,g,e,t,i),v=$f(x,m,e,t,i),y=n.prevZ,b=n.nextZ;for(;y&&y.z>=p&&b&&b.z<=v;){if(y.x>=f&&y.x<=x&&y.y>=g&&y.y<=m&&y!==r&&y!==o&&pl(a,d,l,u,c,h,y.x,y.y)&&Ut(y.prev,y,y.next)>=0||(y=y.prevZ,b.x>=f&&b.x<=x&&b.y>=g&&b.y<=m&&b!==r&&b!==o&&pl(a,d,l,u,c,h,b.x,b.y)&&Ut(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;y&&y.z>=p;){if(y.x>=f&&y.x<=x&&y.y>=g&&y.y<=m&&y!==r&&y!==o&&pl(a,d,l,u,c,h,y.x,y.y)&&Ut(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;b&&b.z<=v;){if(b.x>=f&&b.x<=x&&b.y>=g&&b.y<=m&&b!==r&&b!==o&&pl(a,d,l,u,c,h,b.x,b.y)&&Ut(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function u2(n,e){let t=n;do{let i=t.prev,r=t.next.next;!pa(i,r)&&g1(i,t,t.next,r)&&Wl(i,r)&&Wl(r,i)&&(e.push(i.i,t.i,r.i),ql(t),ql(t.next),t=n=r),t=t.next}while(t!==n);return Qs(t)}function h2(n,e,t,i,r,s){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&_2(o,a)){let l=x1(o,a);o=Qs(o,o.next),l=Qs(l,l.next),Vl(o,e,t,i,r,s,0),Vl(l,e,t,i,r,s,0);return}a=a.next}o=o.next}while(o!==n)}function f2(n,e,t,i){let r=[];for(let s=0,o=e.length;s<o;s++){let a=e[s]*i,l=s<o-1?e[s+1]*i:n.length,c=p1(n,a,l,i,!1);c===c.next&&(c.steiner=!0),r.push(y2(c))}r.sort(p2);for(let s=0;s<r.length;s++)t=m2(r[s],t);return t}function p2(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),r=(e.next.y-e.y)/(e.next.x-e.x);t=i-r}return t}function m2(n,e){let t=g2(n,e);if(!t)return e;let i=x1(t,n);return Qs(i,i.next),Qs(t,t.next)}function g2(n,e){let t=e,i=n.x,r=n.y,s=-1/0,o;if(pa(n,t))return t;do{if(pa(n,t.next))return t.next;if(r<=t.y&&r>=t.next.y&&t.next.y!==t.y){let u=t.x+(r-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=i&&u>s&&(s=u,o=t.x<t.next.x?t:t.next,u===i))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,l=o.x,c=o.y,d=1/0;t=o;do{if(i>=t.x&&t.x>=l&&i!==t.x&&m1(r<c?i:s,r,l,c,r<c?s:i,r,t.x,t.y)){let u=Math.abs(r-t.y)/(i-t.x);Wl(t,n)&&(u<d||u===d&&(t.x>o.x||t.x===o.x&&x2(o,t)))&&(o=t,d=u)}t=t.next}while(t!==a);return o}function x2(n,e){return Ut(n.prev,n,e.prev)<0&&Ut(e.next,n,n.next)<0}function v2(n,e,t,i){let r=n;do r.z===0&&(r.z=$f(r.x,r.y,e,t,i)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==n);r.prevZ.nextZ=null,r.prevZ=null,b2(r)}function b2(n){let e,t=1;do{let i=n,r;n=null;let s=null;for(e=0;i;){e++;let o=i,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||i.z<=o.z)?(r=i,i=i.nextZ,a--):(r=o,o=o.nextZ,l--),s?s.nextZ=r:n=r,r.prevZ=s,s=r;i=o}s.nextZ=null,t*=2}while(e>1);return n}function $f(n,e,t,i,r){return n=(n-t)*r|0,e=(e-i)*r|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function y2(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function m1(n,e,t,i,r,s,o,a){return(r-o)*(e-a)>=(n-o)*(s-a)&&(n-o)*(i-a)>=(t-o)*(e-a)&&(t-o)*(s-a)>=(r-o)*(i-a)}function pl(n,e,t,i,r,s,o,a){return!(n===o&&e===a)&&m1(n,e,t,i,r,s,o,a)}function _2(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!w2(n,e)&&(Wl(n,e)&&Wl(e,n)&&M2(n,e)&&(Ut(n.prev,n,e.prev)||Ut(n,e.prev,e))||pa(n,e)&&Ut(n.prev,n,n.next)>0&&Ut(e.prev,e,e.next)>0)}function Ut(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function pa(n,e){return n.x===e.x&&n.y===e.y}function g1(n,e,t,i){let r=Dd(Ut(n,e,t)),s=Dd(Ut(n,e,i)),o=Dd(Ut(t,i,n)),a=Dd(Ut(t,i,e));return!!(r!==s&&o!==a||r===0&&Ld(n,t,e)||s===0&&Ld(n,i,e)||o===0&&Ld(t,n,i)||a===0&&Ld(t,e,i))}function Ld(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function Dd(n){return n>0?1:n<0?-1:0}function w2(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&g1(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function Wl(n,e){return Ut(n.prev,n,n.next)<0?Ut(n,e,n.next)>=0&&Ut(n,n.prev,e)>=0:Ut(n,e,n.prev)<0||Ut(n,n.next,e)<0}function M2(n,e){let t=n,i=!1,r=(n.x+e.x)/2,s=(n.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&r<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function x1(n,e){let t=Yf(n.i,n.x,n.y),i=Yf(e.i,e.x,e.y),r=n.next,s=e.prev;return n.next=e,e.prev=n,t.next=r,r.prev=t,i.next=t,t.prev=i,s.next=i,i.prev=s,i}function hg(n,e,t,i){let r=Yf(n,e,t);return i?(r.next=i.next,r.prev=i,i.next.prev=r,i.next=r):(r.prev=r,r.next=r),r}function ql(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Yf(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function S2(n,e,t,i){let r=0;for(let s=e,o=t-i;s<t;s+=i)r+=(n[o]-n[s])*(n[s+1]+n[o+1]),o=s;return r}var Kf=class{static triangulate(e,t,i=2){return l2(e,t,i)}},ra=class n{static area(e){let t=e.length,i=0;for(let r=t-1,s=0;s<t;r=s++)i+=e[r].x*e[s].y-e[s].x*e[r].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],r=[],s=[];fg(e),pg(i,e);let o=e.length;t.forEach(fg);for(let l=0;l<t.length;l++)r.push(o),o+=t[l].length,pg(i,t[l]);let a=Kf.triangulate(i,r);for(let l=0;l<a.length;l+=3)s.push(a.slice(l,l+3));return s}};function fg(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function pg(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var Xl=class n extends dt{constructor(e=new hs([new ye(.5,.5),new ye(-.5,.5),new ye(-.5,-.5),new ye(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,r=[],s=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new We(r,3)),this.setAttribute("uv",new We(s,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,d=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,h=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:f-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,v=t.UVGenerator!==void 0?t.UVGenerator:T2,y,b=!1,w,A,M,E;p&&(y=p.getSpacedPoints(d),b=!0,h=!1,w=p.computeFrenetFrames(d,!1),A=new z,M=new z,E=new z),h||(m=0,f=0,g=0,x=0);let T=a.extractPoints(c),_=T.shape,R=T.holes;if(!ra.isClockWise(_)){_=_.reverse();for(let Q=0,le=R.length;Q<le;Q++){let $=R[Q];ra.isClockWise($)&&(R[Q]=$.reverse())}}function k(Q){let $=10000000000000001e-36,Z=Q[0];for(let re=1;re<=Q.length;re++){let L=re%Q.length,S=Q[L],O=S.x-Z.x,K=S.y-Z.y,j=O*O+K*K,ae=Math.max(Math.abs(S.x),Math.abs(S.y),Math.abs(Z.x),Math.abs(Z.y)),xe=$*ae*ae;if(j<=xe){Q.splice(L,1),re--;continue}Z=S}}k(_),R.forEach(k);let N=R.length,U=_;for(let Q=0;Q<N;Q++){let le=R[Q];_=_.concat(le)}function H(Q,le,$){return le||console.error("THREE.ExtrudeGeometry: vec does not exist"),Q.clone().addScaledVector(le,$)}let B=_.length;function P(Q,le,$){let Z,re,L,S=Q.x-le.x,O=Q.y-le.y,K=$.x-Q.x,j=$.y-Q.y,ae=S*S+O*O,xe=S*j-O*K;if(Math.abs(xe)>Number.EPSILON){let be=Math.sqrt(ae),ke=Math.sqrt(K*K+j*j),Ve=le.x-O/be,fe=le.y+S/be,we=$.x-j/ke,Fe=$.y+K/ke,He=((we-Ve)*j-(Fe-fe)*K)/(S*j-O*K);Z=Ve+S*He-Q.x,re=fe+O*He-Q.y;let Se=Z*Z+re*re;if(Se<=2)return new ye(Z,re);L=Math.sqrt(Se/2)}else{let be=!1;S>Number.EPSILON?K>Number.EPSILON&&(be=!0):S<-Number.EPSILON?K<-Number.EPSILON&&(be=!0):Math.sign(O)===Math.sign(j)&&(be=!0),be?(Z=-O,re=S,L=Math.sqrt(ae)):(Z=S,re=O,L=Math.sqrt(ae/2))}return new ye(Z/L,re/L)}let F=[];for(let Q=0,le=U.length,$=le-1,Z=Q+1;Q<le;Q++,$++,Z++)$===le&&($=0),Z===le&&(Z=0),F[Q]=P(U[Q],U[$],U[Z]);let X=[],q,J=F.concat();for(let Q=0,le=N;Q<le;Q++){let $=R[Q];q=[];for(let Z=0,re=$.length,L=re-1,S=Z+1;Z<re;Z++,L++,S++)L===re&&(L=0),S===re&&(S=0),q[Z]=P($[Z],$[L],$[S]);X.push(q),J=J.concat(q)}let ie=[],W=[];for(let Q=0;Q<m;Q++){let le=Q/m,$=f*Math.cos(le*Math.PI/2),Z=g*Math.sin(le*Math.PI/2)+x;for(let re=0,L=U.length;re<L;re++){let S=H(U[re],F[re],Z);Ce(S.x,S.y,-$),le==0&&ie.push(S)}for(let re=0,L=N;re<L;re++){let S=R[re];q=X[re];let O=[];for(let K=0,j=S.length;K<j;K++){let ae=H(S[K],q[K],Z);Ce(ae.x,ae.y,-$),le==0&&O.push(ae)}le==0&&W.push(O)}}let G=ra.triangulateShape(ie,W),ne=G.length,ee=g+x;for(let Q=0;Q<B;Q++){let le=h?H(_[Q],J[Q],ee):_[Q];b?(M.copy(w.normals[0]).multiplyScalar(le.x),A.copy(w.binormals[0]).multiplyScalar(le.y),E.copy(y[0]).add(M).add(A),Ce(E.x,E.y,E.z)):Ce(le.x,le.y,0)}for(let Q=1;Q<=d;Q++)for(let le=0;le<B;le++){let $=h?H(_[le],J[le],ee):_[le];b?(M.copy(w.normals[Q]).multiplyScalar($.x),A.copy(w.binormals[Q]).multiplyScalar($.y),E.copy(y[Q]).add(M).add(A),Ce(E.x,E.y,E.z)):Ce($.x,$.y,u/d*Q)}for(let Q=m-1;Q>=0;Q--){let le=Q/m,$=f*Math.cos(le*Math.PI/2),Z=g*Math.sin(le*Math.PI/2)+x;for(let re=0,L=U.length;re<L;re++){let S=H(U[re],F[re],Z);Ce(S.x,S.y,u+$)}for(let re=0,L=R.length;re<L;re++){let S=R[re];q=X[re];for(let O=0,K=S.length;O<K;O++){let j=H(S[O],q[O],Z);b?Ce(j.x,j.y+y[d-1].y,y[d-1].x+$):Ce(j.x,j.y,u+$)}}}ge(),Re();function ge(){let Q=r.length/3;if(h){let le=0,$=B*le;for(let Z=0;Z<ne;Z++){let re=G[Z];Ae(re[2]+$,re[1]+$,re[0]+$)}le=d+m*2,$=B*le;for(let Z=0;Z<ne;Z++){let re=G[Z];Ae(re[0]+$,re[1]+$,re[2]+$)}}else{for(let le=0;le<ne;le++){let $=G[le];Ae($[2],$[1],$[0])}for(let le=0;le<ne;le++){let $=G[le];Ae($[0]+B*d,$[1]+B*d,$[2]+B*d)}}i.addGroup(Q,r.length/3-Q,0)}function Re(){let Q=r.length/3,le=0;_e(U,le),le+=U.length;for(let $=0,Z=R.length;$<Z;$++){let re=R[$];_e(re,le),le+=re.length}i.addGroup(Q,r.length/3-Q,1)}function _e(Q,le){let $=Q.length;for(;--$>=0;){let Z=$,re=$-1;re<0&&(re=Q.length-1);for(let L=0,S=d+m*2;L<S;L++){let O=B*L,K=B*(L+1),j=le+Z+O,ae=le+re+O,xe=le+re+K,be=le+Z+K;V(j,ae,xe,be)}}}function Ce(Q,le,$){l.push(Q),l.push(le),l.push($)}function Ae(Q,le,$){C(Q),C(le),C($);let Z=r.length/3,re=v.generateTopUV(i,r,Z-3,Z-2,Z-1);ce(re[0]),ce(re[1]),ce(re[2])}function V(Q,le,$,Z){C(Q),C(le),C(Z),C(le),C($),C(Z);let re=r.length/3,L=v.generateSideWallUV(i,r,re-6,re-3,re-2,re-1);ce(L[0]),ce(L[1]),ce(L[3]),ce(L[1]),ce(L[2]),ce(L[3])}function C(Q){r.push(l[Q*3+0]),r.push(l[Q*3+1]),r.push(l[Q*3+2])}function ce(Q){s.push(Q.x),s.push(Q.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return A2(t,i,e)}static fromJSON(e,t){let i=[];for(let s=0,o=e.shapes.length;s<o;s++){let a=t[e.shapes[s]];i.push(a)}let r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new Zd[r.type]().fromJSON(r)),new n(i,e.options)}},T2={generateTopUV:function(n,e,t,i,r){let s=e[t*3],o=e[t*3+1],a=e[i*3],l=e[i*3+1],c=e[r*3],d=e[r*3+1];return[new ye(s,o),new ye(a,l),new ye(c,d)]},generateSideWallUV:function(n,e,t,i,r,s){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[i*3],d=e[i*3+1],u=e[i*3+2],h=e[r*3],f=e[r*3+1],g=e[r*3+2],x=e[s*3],m=e[s*3+1],p=e[s*3+2];return Math.abs(a-d)<Math.abs(o-c)?[new ye(o,1-l),new ye(c,1-u),new ye(h,1-g),new ye(x,1-p)]:[new ye(a,1-l),new ye(d,1-u),new ye(f,1-g),new ye(m,1-p)]}};function A2(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,r=n.length;i<r;i++){let s=n[i];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var eo=class n extends Hl{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,r=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}};var on=class n extends dt{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};let s=e/2,o=t/2,a=Math.floor(i),l=Math.floor(r),c=a+1,d=l+1,u=e/a,h=t/l,f=[],g=[],x=[],m=[];for(let p=0;p<d;p++){let v=p*h-o;for(let y=0;y<c;y++){let b=y*u-s;g.push(b,-v,0),x.push(0,0,1),m.push(y/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let v=0;v<a;v++){let y=v+c*p,b=v+c*(p+1),w=v+1+c*(p+1),A=v+1+c*p;f.push(y,b,A),f.push(b,w,A)}this.setIndex(f),this.setAttribute("position",new We(g,3)),this.setAttribute("normal",new We(x,3)),this.setAttribute("uv",new We(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};var Vn=class n extends dt{constructor(e=1,t=32,i=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,d=[],u=new z,h=new z,f=[],g=[],x=[],m=[];for(let p=0;p<=i;p++){let v=[],y=p/i,b=0;p===0&&o===0?b=.5/t:p===i&&l===Math.PI&&(b=-.5/t);for(let w=0;w<=t;w++){let A=w/t;u.x=-e*Math.cos(r+A*s)*Math.sin(o+y*a),u.y=e*Math.cos(o+y*a),u.z=e*Math.sin(r+A*s)*Math.sin(o+y*a),g.push(u.x,u.y,u.z),h.copy(u).normalize(),x.push(h.x,h.y,h.z),m.push(A+b,1-y),v.push(c++)}d.push(v)}for(let p=0;p<i;p++)for(let v=0;v<t;v++){let y=d[p][v+1],b=d[p][v],w=d[p+1][v],A=d[p+1][v+1];(p!==0||o>0)&&f.push(y,b,A),(p!==i-1||l<Math.PI)&&f.push(b,w,A)}this.setIndex(f),this.setAttribute("position",new We(g,3)),this.setAttribute("normal",new We(x,3)),this.setAttribute("uv",new We(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var xn=class n extends dt{constructor(e=1,t=.4,i=12,r=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:r,arc:s},i=Math.floor(i),r=Math.floor(r);let o=[],a=[],l=[],c=[],d=new z,u=new z,h=new z;for(let f=0;f<=i;f++)for(let g=0;g<=r;g++){let x=g/r*s,m=f/i*Math.PI*2;u.x=(e+t*Math.cos(m))*Math.cos(x),u.y=(e+t*Math.cos(m))*Math.sin(x),u.z=t*Math.sin(m),a.push(u.x,u.y,u.z),d.x=e*Math.cos(x),d.y=e*Math.sin(x),h.subVectors(u,d).normalize(),l.push(h.x,h.y,h.z),c.push(g/r),c.push(f/i)}for(let f=1;f<=i;f++)for(let g=1;g<=r;g++){let x=(r+1)*f+g-1,m=(r+1)*(f-1)+g-1,p=(r+1)*(f-1)+g,v=(r+1)*f+g;o.push(x,m,v),o.push(m,p,v)}this.setIndex(o),this.setAttribute("position",new We(a,3)),this.setAttribute("normal",new We(l,3)),this.setAttribute("uv",new We(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var $l=class n extends dt{constructor(e=new Ul(new z(-1,-1,0),new z(-1,1,0),new z(1,1,0)),t=64,i=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:r,closed:s};let o=e.computeFrenetFrames(t,s);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new z,l=new z,c=new ye,d=new z,u=[],h=[],f=[],g=[];x(),this.setIndex(g),this.setAttribute("position",new We(u,3)),this.setAttribute("normal",new We(h,3)),this.setAttribute("uv",new We(f,2));function x(){for(let y=0;y<t;y++)m(y);m(s===!1?t:0),v(),p()}function m(y){d=e.getPointAt(y/t,d);let b=o.normals[y],w=o.binormals[y];for(let A=0;A<=r;A++){let M=A/r*Math.PI*2,E=Math.sin(M),T=-Math.cos(M);l.x=T*b.x+E*w.x,l.y=T*b.y+E*w.y,l.z=T*b.z+E*w.z,l.normalize(),h.push(l.x,l.y,l.z),a.x=d.x+i*l.x,a.y=d.y+i*l.y,a.z=d.z+i*l.z,u.push(a.x,a.y,a.z)}}function p(){for(let y=1;y<=t;y++)for(let b=1;b<=r;b++){let w=(r+1)*(y-1)+(b-1),A=(r+1)*y+(b-1),M=(r+1)*y+b,E=(r+1)*(y-1)+b;g.push(w,A,E),g.push(A,M,E)}}function v(){for(let y=0;y<=t;y++)for(let b=0;b<=r;b++)c.x=y/t,c.y=b/r,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new n(new Zd[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var Ot=class extends Mn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new qe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new qe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Zu,this.normalScale=new ye(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Wn=class extends Ot{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ye(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ct(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new qe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new qe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new qe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var to=class extends Mn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new qe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new qe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Zu,this.normalScale=new ye(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gn,this.combine=pu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Jd=class extends Mn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=jg,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Qd=class extends Mn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Nd(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function E2(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function R2(n){function e(r,s){return n[r]-n[s]}let t=n.length,i=new Array(t);for(let r=0;r!==t;++r)i[r]=r;return i.sort(e),i}function mg(n,e,t){let i=n.length,r=new n.constructor(i);for(let s=0,o=0;o!==i;++s){let a=t[s]*e;for(let l=0;l!==e;++l)r[o++]=n[a+l]}return r}function v1(n,e,t,i){let r=1,s=n[0];for(;s!==void 0&&s[i]===void 0;)s=n[r++];if(s===void 0)return;let o=s[i];if(o!==void 0)if(Array.isArray(o))do o=s[i],o!==void 0&&(e.push(s.time),t.push(...o)),s=n[r++];while(s!==void 0);else if(o.toArray!==void 0)do o=s[i],o!==void 0&&(e.push(s.time),o.toArray(t,t.length)),s=n[r++];while(s!==void 0);else do o=s[i],o!==void 0&&(e.push(s.time),t.push(o)),s=n[r++];while(s!==void 0)}var Mr=class{constructor(e,t,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,r=t[i],s=t[i-1];n:{e:{let o;t:{i:if(!(e<r)){for(let a=i+2;;){if(r===void 0){if(e<s)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(s=r,r=t[++i],e<r)break e}o=t.length;break t}if(!(e>=s)){let a=t[1];e<a&&(i=2,s=a);for(let l=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(r=s,s=t[--i-1],e>=s)break e}o=i,i=0;break t}break n}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(r=t[i],s=t[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,r)}return this.interpolate_(i,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,s=e*r;for(let o=0;o!==r;++o)t[o]=i[s+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},eu=class extends Mr{constructor(e,t,i,r){super(e,t,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Gf,endingEnd:Gf}}intervalChanged_(e,t,i){let r=this.parameterPositions,s=e-2,o=e+1,a=r[s],l=r[o];if(a===void 0)switch(this.getSettings_().endingStart){case Vf:s=e,a=2*t-i;break;case Wf:s=r.length-2,a=t+r[s]-r[s+1];break;default:s=e,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Vf:o=e,l=2*i-t;break;case Wf:o=1,l=i+r[1]-r[0];break;default:o=e-1,l=t}let c=(i-t)*.5,d=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-i),this._offsetPrev=s*d,this._offsetNext=o*d}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,d=this._offsetPrev,u=this._offsetNext,h=this._weightPrev,f=this._weightNext,g=(i-t)/(r-t),x=g*g,m=x*g,p=-h*m+2*h*x-h*g,v=(1+h)*m+(-1.5-2*h)*x+(-.5+h)*g+1,y=(-1-f)*m+(1.5+f)*x+.5*g,b=f*m-f*x;for(let w=0;w!==a;++w)s[w]=p*o[d+w]+v*o[c+w]+y*o[l+w]+b*o[u+w];return s}},tu=class extends Mr{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,d=(i-t)/(r-t),u=1-d;for(let h=0;h!==a;++h)s[h]=o[c+h]*u+o[l+h]*d;return s}},nu=class extends Mr{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},qn=class{constructor(e,t,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Nd(t,this.TimeBufferType),this.values=Nd(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Nd(e.times,Array),values:Nd(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new nu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new tu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new eu(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Vs:t=this.InterpolantFactoryMethodDiscrete;break;case Ws:t=this.InterpolantFactoryMethodLinear;break;case Bd:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Vs;case this.InterpolantFactoryMethodLinear:return Ws;case this.InterpolantFactoryMethodSmooth:return Bd}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]*=e}return this}trim(e,t){let i=this.times,r=i.length,s=0,o=r-1;for(;s!==r&&i[s]<e;)++s;for(;o!==-1&&i[o]>t;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=i.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,s=i.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==s;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(r!==void 0&&E2(r))for(let a=0,l=r.length;a!==l;++a){let c=r[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===Bd,s=e.length-1,o=1;for(let a=1;a<s;++a){let l=!1,c=e[a],d=e[a+1];if(c!==d&&(a!==1||c!==e[0]))if(r)l=!0;else{let u=a*i,h=u-i,f=u+i;for(let g=0;g!==i;++g){let x=t[u+g];if(x!==t[h+g]||x!==t[f+g]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let u=a*i,h=o*i;for(let f=0;f!==i;++f)t[h+f]=t[u+f]}++o}}if(s>0){e[o]=e[s];for(let a=s*i,l=o*i,c=0;c!==i;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,r=new i(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};qn.prototype.ValueTypeName="";qn.prototype.TimeBufferType=Float32Array;qn.prototype.ValueBufferType=Float32Array;qn.prototype.DefaultInterpolation=Ws;var Sr=class extends qn{constructor(e,t,i){super(e,t,i)}};Sr.prototype.ValueTypeName="bool";Sr.prototype.ValueBufferType=Array;Sr.prototype.DefaultInterpolation=Vs;Sr.prototype.InterpolantFactoryMethodLinear=void 0;Sr.prototype.InterpolantFactoryMethodSmooth=void 0;var Yl=class extends qn{constructor(e,t,i,r){super(e,t,i,r)}};Yl.prototype.ValueTypeName="color";var Ki=class extends qn{constructor(e,t,i,r){super(e,t,i,r)}};Ki.prototype.ValueTypeName="number";var iu=class extends Mr{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-t)/(r-t),c=e*a;for(let d=c+a;c!==d;c+=4)Pn.slerpFlat(s,0,o,c-a,o,c,l);return s}},Zi=class extends qn{constructor(e,t,i,r){super(e,t,i,r)}InterpolantFactoryMethodLinear(e){return new iu(this.times,this.values,this.getValueSize(),e)}};Zi.prototype.ValueTypeName="quaternion";Zi.prototype.InterpolantFactoryMethodSmooth=void 0;var Tr=class extends qn{constructor(e,t,i){super(e,t,i)}};Tr.prototype.ValueTypeName="string";Tr.prototype.ValueBufferType=Array;Tr.prototype.DefaultInterpolation=Vs;Tr.prototype.InterpolantFactoryMethodLinear=void 0;Tr.prototype.InterpolantFactoryMethodSmooth=void 0;var ji=class extends qn{constructor(e,t,i,r){super(e,t,i,r)}};ji.prototype.ValueTypeName="vector";var Kl=class{constructor(e="",t=-1,i=[],r=Zg){this.name=e,this.tracks=i,this.duration=t,this.blendMode=r,this.uuid=hi(),this.duration<0&&this.resetDuration()}static parse(e){let t=[],i=e.tracks,r=1/(e.fps||1);for(let o=0,a=i.length;o!==a;++o)t.push(k2(i[o]).scale(r));let s=new this(e.name,e.duration,t,e.blendMode);return s.uuid=e.uuid,s}static toJSON(e){let t=[],i=e.tracks,r={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let s=0,o=i.length;s!==o;++s)t.push(qn.toJSON(i[s]));return r}static CreateFromMorphTargetSequence(e,t,i,r){let s=t.length,o=[];for(let a=0;a<s;a++){let l=[],c=[];l.push((a+s-1)%s,a,(a+1)%s),c.push(0,1,0);let d=R2(l);l=mg(l,1,d),c=mg(c,1,d),!r&&l[0]===0&&(l.push(s),c.push(c[0])),o.push(new Ki(".morphTargetInfluences["+t[a].name+"]",l,c).scale(1/i))}return new this(e,-1,o)}static findByName(e,t){let i=e;if(!Array.isArray(e)){let r=e;i=r.geometry&&r.geometry.animations||r.animations}for(let r=0;r<i.length;r++)if(i[r].name===t)return i[r];return null}static CreateClipsFromMorphTargetSequences(e,t,i){let r={},s=/^([\w-]*?)([\d]+)$/;for(let a=0,l=e.length;a<l;a++){let c=e[a],d=c.name.match(s);if(d&&d.length>1){let u=d[1],h=r[u];h||(r[u]=h=[]),h.push(c)}}let o=[];for(let a in r)o.push(this.CreateFromMorphTargetSequence(a,r[a],t,i));return o}static parseAnimation(e,t){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let i=function(u,h,f,g,x){if(f.length!==0){let m=[],p=[];v1(f,m,p,g),m.length!==0&&x.push(new u(h,m,p))}},r=[],s=e.name||"default",o=e.fps||30,a=e.blendMode,l=e.length||-1,c=e.hierarchy||[];for(let u=0;u<c.length;u++){let h=c[u].keys;if(!(!h||h.length===0))if(h[0].morphTargets){let f={},g;for(g=0;g<h.length;g++)if(h[g].morphTargets)for(let x=0;x<h[g].morphTargets.length;x++)f[h[g].morphTargets[x]]=-1;for(let x in f){let m=[],p=[];for(let v=0;v!==h[g].morphTargets.length;++v){let y=h[g];m.push(y.time),p.push(y.morphTarget===x?1:0)}r.push(new Ki(".morphTargetInfluence["+x+"]",m,p))}l=f.length*o}else{let f=".bones["+t[u].name+"]";i(ji,f+".position",h,"pos",r),i(Zi,f+".quaternion",h,"rot",r),i(ji,f+".scale",h,"scl",r)}}return r.length===0?null:new this(s,l,r,a)}resetDuration(){let e=this.tracks,t=0;for(let i=0,r=e.length;i!==r;++i){let s=this.tracks[i];t=Math.max(t,s.times[s.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};function C2(n){switch(n.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Ki;case"vector":case"vector2":case"vector3":case"vector4":return ji;case"color":return Yl;case"quaternion":return Zi;case"bool":case"boolean":return Sr;case"string":return Tr}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+n)}function k2(n){if(n.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=C2(n.type);if(n.times===void 0){let t=[],i=[];v1(n.keys,t,i,"value"),n.times=t,n.values=i}return e.parse!==void 0?e.parse(n):new e(n.name,n.times,n.values,n.interpolation)}var br={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(this.files[n]=e)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}},ru=class{constructor(e,t,i){let r=this,s=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.itemStart=function(d){a++,s===!1&&r.onStart!==void 0&&r.onStart(d,o,a),s=!0},this.itemEnd=function(d){o++,r.onProgress!==void 0&&r.onProgress(d,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(d){r.onError!==void 0&&r.onError(d)},this.resolveURL=function(d){return l?l(d):d},this.setURLModifier=function(d){return l=d,this},this.addHandler=function(d,u){return c.push(d,u),this},this.removeHandler=function(d){let u=c.indexOf(d);return u!==-1&&c.splice(u,2),this},this.getHandler=function(d){for(let u=0,h=c.length;u<h;u+=2){let f=c[u],g=c[u+1];if(f.global&&(f.lastIndex=0),f.test(d))return g}return null}}},ju=new ru,Ji=class{constructor(e){this.manager=e!==void 0?e:ju,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(r,s){i.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Ji.DEFAULT_MATERIAL_NAME="__DEFAULT";var gr={},Zf=class extends Error{constructor(e,t){super(e),this.response=t}},ma=class extends Ji{constructor(e){super(e),this.mimeType="",this.responseType=""}load(e,t,i,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=br.get(e);if(s!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(s),this.manager.itemEnd(e)},0),s;if(gr[e]!==void 0){gr[e].push({onLoad:t,onProgress:i,onError:r});return}gr[e]=[],gr[e].push({onLoad:t,onProgress:i,onError:r});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let d=gr[e],u=c.body.getReader(),h=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),f=h?parseInt(h):0,g=f!==0,x=0,m=new ReadableStream({start(p){v();function v(){u.read().then(({done:y,value:b})=>{if(y)p.close();else{x+=b.byteLength;let w=new ProgressEvent("progress",{lengthComputable:g,loaded:x,total:f});for(let A=0,M=d.length;A<M;A++){let E=d[A];E.onProgress&&E.onProgress(w)}p.enqueue(b),v()}},y=>{p.error(y)})}}});return new Response(m)}else throw new Zf(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(d=>new DOMParser().parseFromString(d,a));case"json":return c.json();default:if(a==="")return c.text();{let u=/charset="?([^;"\s]*)"?/i.exec(a),h=u&&u[1]?u[1].toLowerCase():void 0,f=new TextDecoder(h);return c.arrayBuffer().then(g=>f.decode(g))}}}).then(c=>{br.add(e,c);let d=gr[e];delete gr[e];for(let u=0,h=d.length;u<h;u++){let f=d[u];f.onLoad&&f.onLoad(c)}}).catch(c=>{let d=gr[e];if(d===void 0)throw this.manager.itemError(e),c;delete gr[e];for(let u=0,h=d.length;u<h;u++){let f=d[u];f.onError&&f.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}};var su=class extends Ji{constructor(e){super(e)}load(e,t,i,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,o=br.get(e);if(o!==void 0)return s.manager.itemStart(e),setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0),o;let a=aa("img");function l(){d(),br.add(e,this),t&&t(this),s.manager.itemEnd(e)}function c(u){d(),r&&r(u),s.manager.itemError(e),s.manager.itemEnd(e)}function d(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),s.manager.itemStart(e),a.src=e,a}};var an=class extends Ji{constructor(e){super(e)}load(e,t,i,r){let s=new Vt,o=new su(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){s.image=a,s.needsUpdate=!0,t!==void 0&&t(s)},i,r),s}},no=class extends It{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new qe(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Zl=class extends no{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(It.DEFAULT_UP),this.updateMatrix(),this.groundColor=new qe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Of=new st,gg=new z,xg=new z,jl=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ye(512,512),this.map=null,this.mapPass=null,this.matrix=new st,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ua,this._frameExtents=new ye(1,1),this._viewportCount=1,this._viewports=[new yt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;gg.setFromMatrixPosition(e.matrixWorld),t.position.copy(gg),xg.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(xg),t.updateMatrixWorld(),Of.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Of),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Of)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},jf=class extends jl{constructor(){super(new Yt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){let t=this.camera,i=qs*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height,s=e.distance||t.far;(i!==t.fov||r!==t.aspect||s!==t.far)&&(t.fov=i,t.aspect=r,t.far=s,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},Jl=class extends no{constructor(e,t,i=0,r=Math.PI/3,s=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(It.DEFAULT_UP),this.updateMatrix(),this.target=new It,this.distance=i,this.angle=r,this.penumbra=s,this.decay=o,this.map=null,this.shadow=new jf}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},vg=new st,fl=new z,zf=new z,Jf=class extends jl{constructor(){super(new Yt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ye(4,2),this._viewportCount=6,this._viewports=[new yt(2,1,1,1),new yt(0,1,1,1),new yt(3,1,1,1),new yt(1,1,1,1),new yt(3,0,1,1),new yt(1,0,1,1)],this._cubeDirections=[new z(1,0,0),new z(-1,0,0),new z(0,0,1),new z(0,0,-1),new z(0,1,0),new z(0,-1,0)],this._cubeUps=[new z(0,1,0),new z(0,1,0),new z(0,1,0),new z(0,1,0),new z(0,0,1),new z(0,0,-1)]}updateMatrices(e,t=0){let i=this.camera,r=this.matrix,s=e.distance||i.far;s!==i.far&&(i.far=s,i.updateProjectionMatrix()),fl.setFromMatrixPosition(e.matrixWorld),i.position.copy(fl),zf.copy(i.position),zf.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(zf),i.updateMatrixWorld(),r.makeTranslation(-fl.x,-fl.y,-fl.z),vg.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(vg)}},ki=class extends no{constructor(e,t,i=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new Jf}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},ei=class extends Al{constructor(e=-1,t=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=i-e,o=i+e,a=r+t,l=r-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=d*this.view.offsetY,l=a-d*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Qf=class extends jl{constructor(){super(new ei(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ql=class extends no{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(It.DEFAULT_UP),this.updateMatrix(),this.target=new It,this.shadow=new Qf}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Ar=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var ec=class extends Ji{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,i,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,o=br.get(e);if(o!==void 0){if(s.manager.itemStart(e),o.then){o.then(c=>{t&&t(c),s.manager.itemEnd(e)}).catch(c=>{r&&r(c)});return}return setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader;let l=fetch(e,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(s.options,{colorSpaceConversion:"none"}))}).then(function(c){return br.add(e,c),t&&t(c),s.manager.itemEnd(e),c}).catch(function(c){r&&r(c),br.remove(e),s.manager.itemError(e),s.manager.itemEnd(e)});br.add(e,l),s.manager.itemStart(e)}};var ou=class extends Yt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e,this.index=0}};var wp="\\[\\]\\.:\\/",I2=new RegExp("["+wp+"]","g"),Mp="[^"+wp+"]",P2="[^"+wp.replace("\\.","")+"]",L2=/((?:WC+[\/:])*)/.source.replace("WC",Mp),D2=/(WCOD+)?/.source.replace("WCOD",P2),N2=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Mp),B2=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Mp),U2=new RegExp("^"+L2+D2+N2+B2+"$"),F2=["material","materials","bones","map"],ep=class{constructor(e,t,i){let r=i||kt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=i.length;r!==s;++r)i[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},kt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(I2,"")}static parseTrackName(e){let t=U2.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=i.nodeName.substring(r+1);F2.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===t||a.uuid===t)return a;let l=i(a.children);if(l)return l}return null},r=i(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)e[t++]=i[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let d=0;d<e.length;d++)if(e[d].name===c){c=d;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[r];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};kt.Composite=ep;kt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};kt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};kt.prototype.GetterByBindingType=[kt.prototype._getValue_direct,kt.prototype._getValue_array,kt.prototype._getValue_arrayElement,kt.prototype._getValue_toArray];kt.prototype.SetterByBindingTypeAndVersioning=[[kt.prototype._setValue_direct,kt.prototype._setValue_direct_setNeedsUpdate,kt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[kt.prototype._setValue_array,kt.prototype._setValue_array_setNeedsUpdate,kt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[kt.prototype._setValue_arrayElement,kt.prototype._setValue_arrayElement_setNeedsUpdate,kt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[kt.prototype._setValue_fromArray,kt.prototype._setValue_fromArray_setNeedsUpdate,kt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var HT=new Float32Array(1);function Sp(n,e,t,i){let r=O2(i);switch(t){case cp:return n*e;case up:return n*e;case hp:return n*e*2;case yu:return n*e/r.components*r.byteLength;case _u:return n*e/r.components*r.byteLength;case fp:return n*e*2/r.components*r.byteLength;case wu:return n*e*2/r.components*r.byteLength;case dp:return n*e*3/r.components*r.byteLength;case Ln:return n*e*4/r.components*r.byteLength;case Mu:return n*e*4/r.components*r.byteLength;case nc:case ic:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case rc:case sc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Tu:case Eu:return Math.max(n,16)*Math.max(e,8)/4;case Su:case Au:return Math.max(n,8)*Math.max(e,8)/2;case Ru:case Cu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case ku:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Iu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Pu:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Lu:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Du:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Nu:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Bu:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Uu:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Fu:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Ou:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case zu:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Hu:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Gu:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Vu:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Wu:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case oc:case qu:case Xu:return Math.ceil(n/4)*Math.ceil(e/4)*16;case pp:case $u:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Yu:case Ku:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function O2(n){switch(n){case er:case op:return{byteLength:1,components:1};case va:case ap:case kr:return{byteLength:2,components:1};case vu:case bu:return{byteLength:2,components:4};case fs:case xu:case fi:return{byteLength:4,components:1};case lp:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"175"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="175");function G1(){let n=null,e=!1,t=null,i=null;function r(s,o){t(s,o),i=n.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function H2(n){let e=new WeakMap;function t(a,l){let c=a.array,d=a.usage,u=c.byteLength,h=n.createBuffer();n.bindBuffer(l,h),n.bufferData(l,c,d),a.onUploadCallback();let f;if(c instanceof Float32Array)f=n.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=n.SHORT;else if(c instanceof Uint32Array)f=n.UNSIGNED_INT;else if(c instanceof Int32Array)f=n.INT;else if(c instanceof Int8Array)f=n.BYTE;else if(c instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:h,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,l,c){let d=l.array,u=l.updateRanges;if(n.bindBuffer(c,a),u.length===0)n.bufferSubData(c,0,d);else{u.sort((f,g)=>f.start-g.start);let h=0;for(let f=1;f<u.length;f++){let g=u[h],x=u[f];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++h,u[h]=x)}u.length=h+1;for(let f=0,g=u.length;f<g;f++){let x=u[f];n.bufferSubData(c,x.start*d.BYTES_PER_ELEMENT,d,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(n.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let d=e.get(a);(!d||d.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:r,remove:s,update:o}}var G2=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,V2=`#ifdef USE_ALPHAHASH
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
#endif`,W2=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,q2=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,X2=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,$2=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Y2=`#ifdef USE_AOMAP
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
#endif`,K2=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Z2=`#ifdef USE_BATCHING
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
#endif`,j2=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,J2=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Q2=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,e_=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,t_=`#ifdef USE_IRIDESCENCE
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
#endif`,n_=`#ifdef USE_BUMPMAP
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
#endif`,i_=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,r_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,s_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,o_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,a_=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,l_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,c_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,d_=`#if defined( USE_COLOR_ALPHA )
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
#endif`,u_=`#define PI 3.141592653589793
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
} // validated`,h_=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,f_=`vec3 transformedNormal = objectNormal;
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
#endif`,p_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,m_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,g_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,x_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,v_="gl_FragColor = linearToOutputTexel( gl_FragColor );",b_=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,y_=`#ifdef USE_ENVMAP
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
#endif`,__=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,w_=`#ifdef USE_ENVMAP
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
#endif`,M_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,S_=`#ifdef USE_ENVMAP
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
#endif`,T_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,A_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,E_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,R_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,C_=`#ifdef USE_GRADIENTMAP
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
}`,k_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,I_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,P_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,L_=`uniform bool receiveShadow;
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
#endif`,D_=`#ifdef USE_ENVMAP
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
#endif`,N_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,B_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,U_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,F_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,O_=`PhysicalMaterial material;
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
#endif`,z_=`struct PhysicalMaterial {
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
}`,H_=`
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
#endif`,G_=`#if defined( RE_IndirectDiffuse )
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
#endif`,V_=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,W_=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,q_=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,X_=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,$_=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Y_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,K_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Z_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,j_=`#if defined( USE_POINTS_UV )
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
#endif`,J_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Q_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ew=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,tw=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,nw=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,iw=`#ifdef USE_MORPHTARGETS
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
#endif`,rw=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,sw=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,ow=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,aw=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,lw=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,cw=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,dw=`#ifdef USE_NORMALMAP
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
#endif`,uw=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,hw=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,fw=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,pw=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,mw=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,gw=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,xw=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,vw=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,bw=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,yw=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,_w=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ww=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Mw=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Sw=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Tw=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Aw=`float getShadowMask() {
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
}`,Ew=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Rw=`#ifdef USE_SKINNING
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
#endif`,Cw=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,kw=`#ifdef USE_SKINNING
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
#endif`,Iw=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Pw=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Lw=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Dw=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Nw=`#ifdef USE_TRANSMISSION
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
#endif`,Bw=`#ifdef USE_TRANSMISSION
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
#endif`,Uw=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Fw=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ow=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,zw=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Hw=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Gw=`uniform sampler2D t2D;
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
}`,Vw=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ww=`#ifdef ENVMAP_TYPE_CUBE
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
}`,qw=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Xw=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$w=`#include <common>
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
}`,Yw=`#if DEPTH_PACKING == 3200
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
}`,Kw=`#define DISTANCE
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
}`,Zw=`#define DISTANCE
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
}`,jw=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Jw=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Qw=`uniform float scale;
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
}`,eM=`uniform vec3 diffuse;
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
}`,tM=`#include <common>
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
}`,nM=`uniform vec3 diffuse;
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
}`,iM=`#define LAMBERT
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
}`,rM=`#define LAMBERT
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
}`,sM=`#define MATCAP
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
}`,oM=`#define MATCAP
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
}`,aM=`#define NORMAL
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
}`,lM=`#define NORMAL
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
}`,cM=`#define PHONG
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
}`,dM=`#define PHONG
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
}`,uM=`#define STANDARD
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
}`,hM=`#define STANDARD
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
}`,fM=`#define TOON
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
}`,pM=`#define TOON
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
}`,mM=`uniform float size;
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
}`,gM=`uniform vec3 diffuse;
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
}`,xM=`#include <common>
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
}`,vM=`uniform vec3 color;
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
}`,bM=`uniform float rotation;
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
}`,yM=`uniform vec3 diffuse;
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
}`,ut={alphahash_fragment:G2,alphahash_pars_fragment:V2,alphamap_fragment:W2,alphamap_pars_fragment:q2,alphatest_fragment:X2,alphatest_pars_fragment:$2,aomap_fragment:Y2,aomap_pars_fragment:K2,batching_pars_vertex:Z2,batching_vertex:j2,begin_vertex:J2,beginnormal_vertex:Q2,bsdfs:e_,iridescence_fragment:t_,bumpmap_pars_fragment:n_,clipping_planes_fragment:i_,clipping_planes_pars_fragment:r_,clipping_planes_pars_vertex:s_,clipping_planes_vertex:o_,color_fragment:a_,color_pars_fragment:l_,color_pars_vertex:c_,color_vertex:d_,common:u_,cube_uv_reflection_fragment:h_,defaultnormal_vertex:f_,displacementmap_pars_vertex:p_,displacementmap_vertex:m_,emissivemap_fragment:g_,emissivemap_pars_fragment:x_,colorspace_fragment:v_,colorspace_pars_fragment:b_,envmap_fragment:y_,envmap_common_pars_fragment:__,envmap_pars_fragment:w_,envmap_pars_vertex:M_,envmap_physical_pars_fragment:D_,envmap_vertex:S_,fog_vertex:T_,fog_pars_vertex:A_,fog_fragment:E_,fog_pars_fragment:R_,gradientmap_pars_fragment:C_,lightmap_pars_fragment:k_,lights_lambert_fragment:I_,lights_lambert_pars_fragment:P_,lights_pars_begin:L_,lights_toon_fragment:N_,lights_toon_pars_fragment:B_,lights_phong_fragment:U_,lights_phong_pars_fragment:F_,lights_physical_fragment:O_,lights_physical_pars_fragment:z_,lights_fragment_begin:H_,lights_fragment_maps:G_,lights_fragment_end:V_,logdepthbuf_fragment:W_,logdepthbuf_pars_fragment:q_,logdepthbuf_pars_vertex:X_,logdepthbuf_vertex:$_,map_fragment:Y_,map_pars_fragment:K_,map_particle_fragment:Z_,map_particle_pars_fragment:j_,metalnessmap_fragment:J_,metalnessmap_pars_fragment:Q_,morphinstance_vertex:ew,morphcolor_vertex:tw,morphnormal_vertex:nw,morphtarget_pars_vertex:iw,morphtarget_vertex:rw,normal_fragment_begin:sw,normal_fragment_maps:ow,normal_pars_fragment:aw,normal_pars_vertex:lw,normal_vertex:cw,normalmap_pars_fragment:dw,clearcoat_normal_fragment_begin:uw,clearcoat_normal_fragment_maps:hw,clearcoat_pars_fragment:fw,iridescence_pars_fragment:pw,opaque_fragment:mw,packing:gw,premultiplied_alpha_fragment:xw,project_vertex:vw,dithering_fragment:bw,dithering_pars_fragment:yw,roughnessmap_fragment:_w,roughnessmap_pars_fragment:ww,shadowmap_pars_fragment:Mw,shadowmap_pars_vertex:Sw,shadowmap_vertex:Tw,shadowmask_pars_fragment:Aw,skinbase_vertex:Ew,skinning_pars_vertex:Rw,skinning_vertex:Cw,skinnormal_vertex:kw,specularmap_fragment:Iw,specularmap_pars_fragment:Pw,tonemapping_fragment:Lw,tonemapping_pars_fragment:Dw,transmission_fragment:Nw,transmission_pars_fragment:Bw,uv_pars_fragment:Uw,uv_pars_vertex:Fw,uv_vertex:Ow,worldpos_vertex:zw,background_vert:Hw,background_frag:Gw,backgroundCube_vert:Vw,backgroundCube_frag:Ww,cube_vert:qw,cube_frag:Xw,depth_vert:$w,depth_frag:Yw,distanceRGBA_vert:Kw,distanceRGBA_frag:Zw,equirect_vert:jw,equirect_frag:Jw,linedashed_vert:Qw,linedashed_frag:eM,meshbasic_vert:tM,meshbasic_frag:nM,meshlambert_vert:iM,meshlambert_frag:rM,meshmatcap_vert:sM,meshmatcap_frag:oM,meshnormal_vert:aM,meshnormal_frag:lM,meshphong_vert:cM,meshphong_frag:dM,meshphysical_vert:uM,meshphysical_frag:hM,meshtoon_vert:fM,meshtoon_frag:pM,points_vert:mM,points_frag:gM,shadow_vert:xM,shadow_frag:vM,sprite_vert:bM,sprite_frag:yM},Ne={common:{diffuse:{value:new qe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ot},alphaMap:{value:null},alphaMapTransform:{value:new ot},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ot}},envmap:{envMap:{value:null},envMapRotation:{value:new ot},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ot}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ot}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ot},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ot},normalScale:{value:new ye(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ot},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ot}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ot}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ot}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new qe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new qe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ot},alphaTest:{value:0},uvTransform:{value:new ot}},sprite:{diffuse:{value:new qe(16777215)},opacity:{value:1},center:{value:new ye(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ot},alphaMap:{value:null},alphaMapTransform:{value:new ot},alphaTest:{value:0}}},tr={basic:{uniforms:Tn([Ne.common,Ne.specularmap,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.fog]),vertexShader:ut.meshbasic_vert,fragmentShader:ut.meshbasic_frag},lambert:{uniforms:Tn([Ne.common,Ne.specularmap,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.fog,Ne.lights,{emissive:{value:new qe(0)}}]),vertexShader:ut.meshlambert_vert,fragmentShader:ut.meshlambert_frag},phong:{uniforms:Tn([Ne.common,Ne.specularmap,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.fog,Ne.lights,{emissive:{value:new qe(0)},specular:{value:new qe(1118481)},shininess:{value:30}}]),vertexShader:ut.meshphong_vert,fragmentShader:ut.meshphong_frag},standard:{uniforms:Tn([Ne.common,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.roughnessmap,Ne.metalnessmap,Ne.fog,Ne.lights,{emissive:{value:new qe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ut.meshphysical_vert,fragmentShader:ut.meshphysical_frag},toon:{uniforms:Tn([Ne.common,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.gradientmap,Ne.fog,Ne.lights,{emissive:{value:new qe(0)}}]),vertexShader:ut.meshtoon_vert,fragmentShader:ut.meshtoon_frag},matcap:{uniforms:Tn([Ne.common,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.fog,{matcap:{value:null}}]),vertexShader:ut.meshmatcap_vert,fragmentShader:ut.meshmatcap_frag},points:{uniforms:Tn([Ne.points,Ne.fog]),vertexShader:ut.points_vert,fragmentShader:ut.points_frag},dashed:{uniforms:Tn([Ne.common,Ne.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ut.linedashed_vert,fragmentShader:ut.linedashed_frag},depth:{uniforms:Tn([Ne.common,Ne.displacementmap]),vertexShader:ut.depth_vert,fragmentShader:ut.depth_frag},normal:{uniforms:Tn([Ne.common,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,{opacity:{value:1}}]),vertexShader:ut.meshnormal_vert,fragmentShader:ut.meshnormal_frag},sprite:{uniforms:Tn([Ne.sprite,Ne.fog]),vertexShader:ut.sprite_vert,fragmentShader:ut.sprite_frag},background:{uniforms:{uvTransform:{value:new ot},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ut.background_vert,fragmentShader:ut.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ot}},vertexShader:ut.backgroundCube_vert,fragmentShader:ut.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ut.cube_vert,fragmentShader:ut.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ut.equirect_vert,fragmentShader:ut.equirect_frag},distanceRGBA:{uniforms:Tn([Ne.common,Ne.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ut.distanceRGBA_vert,fragmentShader:ut.distanceRGBA_frag},shadow:{uniforms:Tn([Ne.lights,Ne.fog,{color:{value:new qe(0)},opacity:{value:1}}]),vertexShader:ut.shadow_vert,fragmentShader:ut.shadow_frag}};tr.physical={uniforms:Tn([tr.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ot},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ot},clearcoatNormalScale:{value:new ye(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ot},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ot},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ot},sheen:{value:0},sheenColor:{value:new qe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ot},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ot},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ot},transmissionSamplerSize:{value:new ye},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ot},attenuationDistance:{value:0},attenuationColor:{value:new qe(0)},specularColor:{value:new qe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ot},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ot},anisotropyVector:{value:new ye},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ot}}]),vertexShader:ut.meshphysical_vert,fragmentShader:ut.meshphysical_frag};var Ju={r:0,b:0,g:0},ao=new Gn,_M=new st;function wM(n,e,t,i,r,s,o){let a=new qe(0),l=s===!0?0:1,c,d,u=null,h=0,f=null;function g(y){let b=y.isScene===!0?y.background:null;return b&&b.isTexture&&(b=(y.backgroundBlurriness>0?t:e).get(b)),b}function x(y){let b=!1,w=g(y);w===null?p(a,l):w&&w.isColor&&(p(w,1),b=!0);let A=n.xr.getEnvironmentBlendMode();A==="additive"?i.buffers.color.setClear(0,0,0,1,o):A==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||b)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(y,b){let w=g(b);w&&(w.isCubeTexture||w.mapping===tc)?(d===void 0&&(d=new it(new gn(1,1,1),new Qt({name:"BackgroundCubeMaterial",uniforms:oo(tr.backgroundCube.uniforms),vertexShader:tr.backgroundCube.vertexShader,fragmentShader:tr.backgroundCube.fragmentShader,side:vn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),d.geometry.deleteAttribute("normal"),d.geometry.deleteAttribute("uv"),d.onBeforeRender=function(A,M,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(d.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(d)),ao.copy(b.backgroundRotation),ao.x*=-1,ao.y*=-1,ao.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(ao.y*=-1,ao.z*=-1),d.material.uniforms.envMap.value=w,d.material.uniforms.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,d.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,d.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,d.material.uniforms.backgroundRotation.value.setFromMatrix4(_M.makeRotationFromEuler(ao)),d.material.toneMapped=mt.getTransfer(w.colorSpace)!==Rt,(u!==w||h!==w.version||f!==n.toneMapping)&&(d.material.needsUpdate=!0,u=w,h=w.version,f=n.toneMapping),d.layers.enableAll(),y.unshift(d,d.geometry,d.material,0,0,null)):w&&w.isTexture&&(c===void 0&&(c=new it(new on(2,2),new Qt({name:"BackgroundMaterial",uniforms:oo(tr.background.uniforms),vertexShader:tr.background.vertexShader,fragmentShader:tr.background.fragmentShader,side:Ri,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=w,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.toneMapped=mt.getTransfer(w.colorSpace)!==Rt,w.matrixAutoUpdate===!0&&w.updateMatrix(),c.material.uniforms.uvTransform.value.copy(w.matrix),(u!==w||h!==w.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,u=w,h=w.version,f=n.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function p(y,b){y.getRGB(Ju,yp(n)),i.buffers.color.setClear(Ju.r,Ju.g,Ju.b,b,o)}function v(){d!==void 0&&(d.geometry.dispose(),d.material.dispose(),d=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,b=1){a.set(y),l=b,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,p(a,l)},render:x,addToRenderList:m,dispose:v}}function MM(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=h(null),s=r,o=!1;function a(_,R,I,k,N){let U=!1,H=u(k,I,R);s!==H&&(s=H,c(s.object)),U=f(_,k,I,N),U&&g(_,k,I,N),N!==null&&e.update(N,n.ELEMENT_ARRAY_BUFFER),(U||o)&&(o=!1,b(_,R,I,k),N!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(N).buffer))}function l(){return n.createVertexArray()}function c(_){return n.bindVertexArray(_)}function d(_){return n.deleteVertexArray(_)}function u(_,R,I){let k=I.wireframe===!0,N=i[_.id];N===void 0&&(N={},i[_.id]=N);let U=N[R.id];U===void 0&&(U={},N[R.id]=U);let H=U[k];return H===void 0&&(H=h(l()),U[k]=H),H}function h(_){let R=[],I=[],k=[];for(let N=0;N<t;N++)R[N]=0,I[N]=0,k[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:I,attributeDivisors:k,object:_,attributes:{},index:null}}function f(_,R,I,k){let N=s.attributes,U=R.attributes,H=0,B=I.getAttributes();for(let P in B)if(B[P].location>=0){let X=N[P],q=U[P];if(q===void 0&&(P==="instanceMatrix"&&_.instanceMatrix&&(q=_.instanceMatrix),P==="instanceColor"&&_.instanceColor&&(q=_.instanceColor)),X===void 0||X.attribute!==q||q&&X.data!==q.data)return!0;H++}return s.attributesNum!==H||s.index!==k}function g(_,R,I,k){let N={},U=R.attributes,H=0,B=I.getAttributes();for(let P in B)if(B[P].location>=0){let X=U[P];X===void 0&&(P==="instanceMatrix"&&_.instanceMatrix&&(X=_.instanceMatrix),P==="instanceColor"&&_.instanceColor&&(X=_.instanceColor));let q={};q.attribute=X,X&&X.data&&(q.data=X.data),N[P]=q,H++}s.attributes=N,s.attributesNum=H,s.index=k}function x(){let _=s.newAttributes;for(let R=0,I=_.length;R<I;R++)_[R]=0}function m(_){p(_,0)}function p(_,R){let I=s.newAttributes,k=s.enabledAttributes,N=s.attributeDivisors;I[_]=1,k[_]===0&&(n.enableVertexAttribArray(_),k[_]=1),N[_]!==R&&(n.vertexAttribDivisor(_,R),N[_]=R)}function v(){let _=s.newAttributes,R=s.enabledAttributes;for(let I=0,k=R.length;I<k;I++)R[I]!==_[I]&&(n.disableVertexAttribArray(I),R[I]=0)}function y(_,R,I,k,N,U,H){H===!0?n.vertexAttribIPointer(_,R,I,N,U):n.vertexAttribPointer(_,R,I,k,N,U)}function b(_,R,I,k){x();let N=k.attributes,U=I.getAttributes(),H=R.defaultAttributeValues;for(let B in U){let P=U[B];if(P.location>=0){let F=N[B];if(F===void 0&&(B==="instanceMatrix"&&_.instanceMatrix&&(F=_.instanceMatrix),B==="instanceColor"&&_.instanceColor&&(F=_.instanceColor)),F!==void 0){let X=F.normalized,q=F.itemSize,J=e.get(F);if(J===void 0)continue;let ie=J.buffer,W=J.type,G=J.bytesPerElement,ne=W===n.INT||W===n.UNSIGNED_INT||F.gpuType===xu;if(F.isInterleavedBufferAttribute){let ee=F.data,ge=ee.stride,Re=F.offset;if(ee.isInstancedInterleavedBuffer){for(let _e=0;_e<P.locationSize;_e++)p(P.location+_e,ee.meshPerAttribute);_.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=ee.meshPerAttribute*ee.count)}else for(let _e=0;_e<P.locationSize;_e++)m(P.location+_e);n.bindBuffer(n.ARRAY_BUFFER,ie);for(let _e=0;_e<P.locationSize;_e++)y(P.location+_e,q/P.locationSize,W,X,ge*G,(Re+q/P.locationSize*_e)*G,ne)}else{if(F.isInstancedBufferAttribute){for(let ee=0;ee<P.locationSize;ee++)p(P.location+ee,F.meshPerAttribute);_.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=F.meshPerAttribute*F.count)}else for(let ee=0;ee<P.locationSize;ee++)m(P.location+ee);n.bindBuffer(n.ARRAY_BUFFER,ie);for(let ee=0;ee<P.locationSize;ee++)y(P.location+ee,q/P.locationSize,W,X,q*G,q/P.locationSize*ee*G,ne)}}else if(H!==void 0){let X=H[B];if(X!==void 0)switch(X.length){case 2:n.vertexAttrib2fv(P.location,X);break;case 3:n.vertexAttrib3fv(P.location,X);break;case 4:n.vertexAttrib4fv(P.location,X);break;default:n.vertexAttrib1fv(P.location,X)}}}}v()}function w(){E();for(let _ in i){let R=i[_];for(let I in R){let k=R[I];for(let N in k)d(k[N].object),delete k[N];delete R[I]}delete i[_]}}function A(_){if(i[_.id]===void 0)return;let R=i[_.id];for(let I in R){let k=R[I];for(let N in k)d(k[N].object),delete k[N];delete R[I]}delete i[_.id]}function M(_){for(let R in i){let I=i[R];if(I[_.id]===void 0)continue;let k=I[_.id];for(let N in k)d(k[N].object),delete k[N];delete I[_.id]}}function E(){T(),o=!0,s!==r&&(s=r,c(s.object))}function T(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:E,resetDefaultState:T,dispose:w,releaseStatesOfGeometry:A,releaseStatesOfProgram:M,initAttributes:x,enableAttribute:m,disableUnusedAttributes:v}}function SM(n,e,t){let i;function r(c){i=c}function s(c,d){n.drawArrays(i,c,d),t.update(d,i,1)}function o(c,d,u){u!==0&&(n.drawArraysInstanced(i,c,d,u),t.update(d,i,u))}function a(c,d,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,d,0,u);let f=0;for(let g=0;g<u;g++)f+=d[g];t.update(f,i,1)}function l(c,d,u,h){if(u===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<c.length;g++)o(c[g],d[g],h[g]);else{f.multiDrawArraysInstancedWEBGL(i,c,0,d,0,h,0,u);let g=0;for(let x=0;x<u;x++)g+=d[x]*h[x];t.update(g,i,1)}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function TM(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let M=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(M.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(M){return!(M!==Ln&&i.convert(M)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(M){let E=M===kr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(M!==er&&i.convert(M)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&M!==fi&&!E)}function l(M){if(M==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";M="mediump"}return M==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",d=l(c);d!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",d,"instead."),c=d);let u=t.logarithmicDepthBuffer===!0,h=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),v=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),y=n.getParameter(n.MAX_VARYING_VECTORS),b=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),w=g>0,A=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:h,maxTextures:f,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:b,vertexTextures:w,maxSamples:A}}function AM(n){let e=this,t=null,i=0,r=!1,s=!1,o=new Wi,a=new ot,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,h){let f=u.length!==0||h||i!==0||r;return r=h,i=u.length,f},this.beginShadows=function(){s=!0,d(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,h){t=d(u,h,0)},this.setState=function(u,h,f){let g=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,p=n.get(u);if(!r||g===null||g.length===0||s&&!m)s?d(null):c();else{let v=s?0:i,y=v*4,b=p.clippingState||null;l.value=b,b=d(g,h,y,f);for(let w=0;w!==y;++w)b[w]=t[w];p.clippingState=b,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function d(u,h,f,g){let x=u!==null?u.length:0,m=null;if(x!==0){if(m=l.value,g!==!0||m===null){let p=f+x*4,v=h.matrixWorldInverse;a.getNormalMatrix(v),(m===null||m.length<p)&&(m=new Float32Array(p));for(let y=0,b=f;y!==x;++y,b+=4)o.copy(u[y]).applyMatrix4(v,a),o.normal.toArray(m,b),m[b+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}function EM(n){let e=new WeakMap;function t(o,a){return a===ga?o.mapping=io:a===mu&&(o.mapping=ro),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===ga||a===mu)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Wd(l.height);return c.fromEquirectangularTexture(n,o),e.set(o,c),o.addEventListener("dispose",r),t(c.texture,o.mapping)}else return null}}return o}function r(o){let a=o.target;a.removeEventListener("dispose",r);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function s(){e=new WeakMap}return{get:i,dispose:s}}var Ma=4,b1=[.125,.215,.35,.446,.526,.582],uo=20,Tp=new ei,y1=new qe,Ap=null,Ep=0,Rp=0,Cp=!1,co=(1+Math.sqrt(5))/2,wa=1/co,_1=[new z(-co,wa,0),new z(co,wa,0),new z(-wa,0,co),new z(wa,0,co),new z(0,co,-wa),new z(0,co,wa),new z(-1,1,-1),new z(1,1,-1),new z(-1,1,1),new z(1,1,1)],RM=new z,Ta=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,r=100,s={}){let{size:o=256,position:a=RM}=s;Ap=this._renderer.getRenderTarget(),Ep=this._renderer.getActiveCubeFace(),Rp=this._renderer.getActiveMipmapLevel(),Cp=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,i,r,l,a),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=S1(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=M1(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Ap,Ep,Rp),this._renderer.xr.enabled=Cp,e.scissorTest=!1,Qu(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===io||e.mapping===ro?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Ap=this._renderer.getRenderTarget(),Ep=this._renderer.getActiveCubeFace(),Rp=this._renderer.getActiveMipmapLevel(),Cp=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:In,minFilter:In,generateMipmaps:!1,type:kr,format:Ln,colorSpace:mn,depthBuffer:!1},r=w1(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=w1(e,t,i);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=CM(s)),this._blurMaterial=kM(s,e,t)}return r}_compileMaterial(e){let t=new it(this._lodPlanes[0],e);this._renderer.compile(t,Tp)}_sceneToCubeUV(e,t,i,r,s){let l=new Yt(90,1,t,i),c=[1,-1,1,1,1,1],d=[1,1,1,-1,-1,-1],u=this._renderer,h=u.autoClear,f=u.toneMapping;u.getClearColor(y1),u.toneMapping=Cr,u.autoClear=!1;let g=new gt({name:"PMREM.Background",side:vn,depthWrite:!1,depthTest:!1}),x=new it(new gn,g),m=!1,p=e.background;p?p.isColor&&(g.color.copy(p),e.background=null,m=!0):(g.color.copy(y1),m=!0);for(let v=0;v<6;v++){let y=v%3;y===0?(l.up.set(0,c[v],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x+d[v],s.y,s.z)):y===1?(l.up.set(0,0,c[v]),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y+d[v],s.z)):(l.up.set(0,c[v],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y,s.z+d[v]));let b=this._cubeSize;Qu(r,y*b,v>2?b:0,b,b),u.setRenderTarget(r),m&&u.render(x,l),u.render(e,l)}x.geometry.dispose(),x.material.dispose(),u.toneMapping=f,u.autoClear=h,e.background=p}_textureToCubeUV(e,t){let i=this._renderer,r=e.mapping===io||e.mapping===ro;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=S1()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=M1());let s=r?this._cubemapMaterial:this._equirectMaterial,o=new it(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=e;let l=this._cubeSize;Qu(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(o,Tp)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let s=1;s<r;s++){let o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=_1[(r-s-1)%_1.length];this._blur(e,s-1,s,o,a)}t.autoClear=i}_blur(e,t,i,r,s){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,r,"latitudinal",s),this._halfBlur(o,e,i,i,r,"longitudinal",s)}_halfBlur(e,t,i,r,s,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let d=3,u=new it(this._lodPlanes[r],c),h=c.uniforms,f=this._sizeLods[i]-1,g=isFinite(s)?Math.PI/(2*f):2*Math.PI/(2*uo-1),x=s/g,m=isFinite(s)?1+Math.floor(d*x):uo;m>uo&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${uo}`);let p=[],v=0;for(let M=0;M<uo;++M){let E=M/x,T=Math.exp(-E*E/2);p.push(T),M===0?v+=T:M<m&&(v+=2*T)}for(let M=0;M<p.length;M++)p[M]=p[M]/v;h.envMap.value=e.texture,h.samples.value=m,h.weights.value=p,h.latitudinal.value=o==="latitudinal",a&&(h.poleAxis.value=a);let{_lodMax:y}=this;h.dTheta.value=g,h.mipInt.value=y-i;let b=this._sizeLods[r],w=3*b*(r>y-Ma?r-y+Ma:0),A=4*(this._cubeSize-b);Qu(t,w,A,3*b,2*b),l.setRenderTarget(t),l.render(u,Tp)}};function CM(n){let e=[],t=[],i=[],r=n,s=n-Ma+1+b1.length;for(let o=0;o<s;o++){let a=Math.pow(2,r);t.push(a);let l=1/a;o>n-Ma?l=b1[o-n+Ma-1]:o===0&&(l=0),i.push(l);let c=1/(a-2),d=-c,u=1+c,h=[d,d,u,d,u,u,d,d,u,u,d,u],f=6,g=6,x=3,m=2,p=1,v=new Float32Array(x*g*f),y=new Float32Array(m*g*f),b=new Float32Array(p*g*f);for(let A=0;A<f;A++){let M=A%3*2/3-1,E=A>2?0:-1,T=[M,E,0,M+2/3,E,0,M+2/3,E+1,0,M,E,0,M+2/3,E+1,0,M,E+1,0];v.set(T,x*g*A),y.set(h,m*g*A);let _=[A,A,A,A,A,A];b.set(_,p*g*A)}let w=new dt;w.setAttribute("position",new Gt(v,x)),w.setAttribute("uv",new Gt(y,m)),w.setAttribute("faceIndex",new Gt(b,p)),e.push(w),r>Ma&&r--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function w1(n,e,t){let i=new zn(n,e,t);return i.texture.mapping=tc,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Qu(n,e,t,i,r){n.viewport.set(e,t,i,r),n.scissor.set(e,t,i,r)}function kM(n,e,t){let i=new Float32Array(uo),r=new z(0,1,0);return new Qt({name:"SphericalGaussianBlur",defines:{n:uo,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Op(),fragmentShader:`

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
		`,blending:Er,depthTest:!1,depthWrite:!1})}function M1(){return new Qt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Op(),fragmentShader:`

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
		`,blending:Er,depthTest:!1,depthWrite:!1})}function S1(){return new Qt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Op(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Er,depthTest:!1,depthWrite:!1})}function Op(){return`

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
	`}function IM(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){let l=a.mapping,c=l===ga||l===mu,d=l===io||l===ro;if(c||d){let u=e.get(a),h=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==h)return t===null&&(t=new Ta(n)),u=c?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{let f=a.image;return c&&f&&f.height>0||d&&f&&r(f)?(t===null&&(t=new Ta(n)),u=c?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",s),u.texture):null}}}return a}function r(a){let l=0,c=6;for(let d=0;d<c;d++)a[d]!==void 0&&l++;return l===c}function s(a){let l=a.target;l.removeEventListener("dispose",s);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function PM(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let r;switch(i){case"WEBGL_depth_texture":r=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=n.getExtension(i)}return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let r=t(i);return r===null&&lc("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function LM(n,e,t,i){let r={},s=new WeakMap;function o(u){let h=u.target;h.index!==null&&e.remove(h.index);for(let g in h.attributes)e.remove(h.attributes[g]);h.removeEventListener("dispose",o),delete r[h.id];let f=s.get(h);f&&(e.remove(f),s.delete(h)),i.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,t.memory.geometries--}function a(u,h){return r[h.id]===!0||(h.addEventListener("dispose",o),r[h.id]=!0,t.memory.geometries++),h}function l(u){let h=u.attributes;for(let f in h)e.update(h[f],n.ARRAY_BUFFER)}function c(u){let h=[],f=u.index,g=u.attributes.position,x=0;if(f!==null){let v=f.array;x=f.version;for(let y=0,b=v.length;y<b;y+=3){let w=v[y+0],A=v[y+1],M=v[y+2];h.push(w,A,A,M,M,w)}}else if(g!==void 0){let v=g.array;x=g.version;for(let y=0,b=v.length/3-1;y<b;y+=3){let w=y+0,A=y+1,M=y+2;h.push(w,A,A,M,M,w)}}else return;let m=new(bp(h)?Tl:Sl)(h,1);m.version=x;let p=s.get(u);p&&e.remove(p),s.set(u,m)}function d(u){let h=s.get(u);if(h){let f=u.index;f!==null&&h.version<f.version&&c(u)}else c(u);return s.get(u)}return{get:a,update:l,getWireframeAttribute:d}}function DM(n,e,t){let i;function r(h){i=h}let s,o;function a(h){s=h.type,o=h.bytesPerElement}function l(h,f){n.drawElements(i,f,s,h*o),t.update(f,i,1)}function c(h,f,g){g!==0&&(n.drawElementsInstanced(i,f,s,h*o,g),t.update(f,i,g))}function d(h,f,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,s,h,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];t.update(m,i,1)}function u(h,f,g,x){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<h.length;p++)c(h[p]/o,f[p],x[p]);else{m.multiDrawElementsInstancedWEBGL(i,f,0,s,h,0,x,0,g);let p=0;for(let v=0;v<g;v++)p+=f[v]*x[v];t.update(p,i,1)}}this.setMode=r,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=d,this.renderMultiDrawInstances=u}function NM(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(s/3);break;case n.LINES:t.lines+=a*(s/2);break;case n.LINE_STRIP:t.lines+=a*(s-1);break;case n.LINE_LOOP:t.lines+=a*s;break;case n.POINTS:t.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function BM(n,e,t){let i=new WeakMap,r=new yt;function s(o,a,l){let c=o.morphTargetInfluences,d=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=d!==void 0?d.length:0,h=i.get(a);if(h===void 0||h.count!==u){let T=function(){M.dispose(),i.delete(a),a.removeEventListener("dispose",T)};h!==void 0&&h.texture.dispose();let f=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],y=0;f===!0&&(y=1),g===!0&&(y=2),x===!0&&(y=3);let b=a.attributes.position.count*y,w=1;b>e.maxTextureSize&&(w=Math.ceil(b/e.maxTextureSize),b=e.maxTextureSize);let A=new Float32Array(b*w*4*u),M=new _l(A,b,w,u);M.type=fi,M.needsUpdate=!0;let E=y*4;for(let _=0;_<u;_++){let R=m[_],I=p[_],k=v[_],N=b*w*4*_;for(let U=0;U<R.count;U++){let H=U*E;f===!0&&(r.fromBufferAttribute(R,U),A[N+H+0]=r.x,A[N+H+1]=r.y,A[N+H+2]=r.z,A[N+H+3]=0),g===!0&&(r.fromBufferAttribute(I,U),A[N+H+4]=r.x,A[N+H+5]=r.y,A[N+H+6]=r.z,A[N+H+7]=0),x===!0&&(r.fromBufferAttribute(k,U),A[N+H+8]=r.x,A[N+H+9]=r.y,A[N+H+10]=r.z,A[N+H+11]=k.itemSize===4?r.w:1)}}h={count:u,texture:M,size:new ye(b,w)},i.set(a,h),a.addEventListener("dispose",T)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let g=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",h.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",h.size)}return{update:s}}function UM(n,e,t,i){let r=new WeakMap;function s(l){let c=i.render.frame,d=l.geometry,u=e.get(l,d);if(r.get(u)!==c&&(e.update(u),r.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),r.get(l)!==c&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){let h=l.skeleton;r.get(h)!==c&&(h.update(),r.set(h,c))}return u}function o(){r=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:s,dispose:o}}var V1=new Vt,T1=new Js(1,1),W1=new _l,q1=new Gd,X1=new El,A1=[],E1=[],R1=new Float32Array(16),C1=new Float32Array(9),k1=new Float32Array(4);function Ea(n,e,t){let i=n[0];if(i<=0||i>0)return n;let r=e*t,s=A1[r];if(s===void 0&&(s=new Float32Array(r),A1[r]=s),e!==0){i.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(s,a)}return s}function en(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function tn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function th(n,e){let t=E1[e];t===void 0&&(t=new Int32Array(e),E1[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function FM(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function OM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(en(t,e))return;n.uniform2fv(this.addr,e),tn(t,e)}}function zM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(en(t,e))return;n.uniform3fv(this.addr,e),tn(t,e)}}function HM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(en(t,e))return;n.uniform4fv(this.addr,e),tn(t,e)}}function GM(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(en(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),tn(t,e)}else{if(en(t,i))return;k1.set(i),n.uniformMatrix2fv(this.addr,!1,k1),tn(t,i)}}function VM(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(en(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),tn(t,e)}else{if(en(t,i))return;C1.set(i),n.uniformMatrix3fv(this.addr,!1,C1),tn(t,i)}}function WM(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(en(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),tn(t,e)}else{if(en(t,i))return;R1.set(i),n.uniformMatrix4fv(this.addr,!1,R1),tn(t,i)}}function qM(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function XM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(en(t,e))return;n.uniform2iv(this.addr,e),tn(t,e)}}function $M(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(en(t,e))return;n.uniform3iv(this.addr,e),tn(t,e)}}function YM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(en(t,e))return;n.uniform4iv(this.addr,e),tn(t,e)}}function KM(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function ZM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(en(t,e))return;n.uniform2uiv(this.addr,e),tn(t,e)}}function jM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(en(t,e))return;n.uniform3uiv(this.addr,e),tn(t,e)}}function JM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(en(t,e))return;n.uniform4uiv(this.addr,e),tn(t,e)}}function QM(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?(T1.compareFunction=gp,s=T1):s=V1,t.setTexture2D(e||s,r)}function e3(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||q1,r)}function t3(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTextureCube(e||X1,r)}function n3(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||W1,r)}function i3(n){switch(n){case 5126:return FM;case 35664:return OM;case 35665:return zM;case 35666:return HM;case 35674:return GM;case 35675:return VM;case 35676:return WM;case 5124:case 35670:return qM;case 35667:case 35671:return XM;case 35668:case 35672:return $M;case 35669:case 35673:return YM;case 5125:return KM;case 36294:return ZM;case 36295:return jM;case 36296:return JM;case 35678:case 36198:case 36298:case 36306:case 35682:return QM;case 35679:case 36299:case 36307:return e3;case 35680:case 36300:case 36308:case 36293:return t3;case 36289:case 36303:case 36311:case 36292:return n3}}function r3(n,e){n.uniform1fv(this.addr,e)}function s3(n,e){let t=Ea(e,this.size,2);n.uniform2fv(this.addr,t)}function o3(n,e){let t=Ea(e,this.size,3);n.uniform3fv(this.addr,t)}function a3(n,e){let t=Ea(e,this.size,4);n.uniform4fv(this.addr,t)}function l3(n,e){let t=Ea(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function c3(n,e){let t=Ea(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function d3(n,e){let t=Ea(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function u3(n,e){n.uniform1iv(this.addr,e)}function h3(n,e){n.uniform2iv(this.addr,e)}function f3(n,e){n.uniform3iv(this.addr,e)}function p3(n,e){n.uniform4iv(this.addr,e)}function m3(n,e){n.uniform1uiv(this.addr,e)}function g3(n,e){n.uniform2uiv(this.addr,e)}function x3(n,e){n.uniform3uiv(this.addr,e)}function v3(n,e){n.uniform4uiv(this.addr,e)}function b3(n,e,t){let i=this.cache,r=e.length,s=th(t,r);en(i,s)||(n.uniform1iv(this.addr,s),tn(i,s));for(let o=0;o!==r;++o)t.setTexture2D(e[o]||V1,s[o])}function y3(n,e,t){let i=this.cache,r=e.length,s=th(t,r);en(i,s)||(n.uniform1iv(this.addr,s),tn(i,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||q1,s[o])}function _3(n,e,t){let i=this.cache,r=e.length,s=th(t,r);en(i,s)||(n.uniform1iv(this.addr,s),tn(i,s));for(let o=0;o!==r;++o)t.setTextureCube(e[o]||X1,s[o])}function w3(n,e,t){let i=this.cache,r=e.length,s=th(t,r);en(i,s)||(n.uniform1iv(this.addr,s),tn(i,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||W1,s[o])}function M3(n){switch(n){case 5126:return r3;case 35664:return s3;case 35665:return o3;case 35666:return a3;case 35674:return l3;case 35675:return c3;case 35676:return d3;case 5124:case 35670:return u3;case 35667:case 35671:return h3;case 35668:case 35672:return f3;case 35669:case 35673:return p3;case 5125:return m3;case 36294:return g3;case 36295:return x3;case 36296:return v3;case 35678:case 36198:case 36298:case 36306:case 35682:return b3;case 35679:case 36299:case 36307:return y3;case 35680:case 36300:case 36308:case 36293:return _3;case 36289:case 36303:case 36311:case 36292:return w3}}var Ip=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=i3(t.type)}},Pp=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=M3(t.type)}},Lp=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let r=this.seq;for(let s=0,o=r.length;s!==o;++s){let a=r[s];a.setValue(e,t[a.id],i)}}},kp=/(\w+)(\])?(\[|\.)?/g;function I1(n,e){n.seq.push(e),n.map[e.id]=e}function S3(n,e,t){let i=n.name,r=i.length;for(kp.lastIndex=0;;){let s=kp.exec(i),o=kp.lastIndex,a=s[1],l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===r){I1(t,c===void 0?new Ip(a,n,e):new Pp(a,n,e));break}else{let u=t.map[a];u===void 0&&(u=new Lp(a),I1(t,u)),t=u}}}var Sa=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){let s=e.getActiveUniform(t,r),o=e.getUniformLocation(t,s.name);S3(s,o,this)}}setValue(e,t,i,r){let s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){let r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,o=t.length;s!==o;++s){let a=t[s],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,r)}}static seqWithValue(e,t){let i=[];for(let r=0,s=e.length;r!==s;++r){let o=e[r];o.id in t&&i.push(o)}return i}};function P1(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var T3=37297,A3=0;function E3(n,e){let t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}var L1=new ot;function R3(n){mt._getMatrix(L1,mt.workingColorSpace,n);let e=`mat3( ${L1.elements.map(t=>t.toFixed(4))} )`;switch(mt.getTransfer(n)){case bl:return[e,"LinearTransferOETF"];case Rt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function D1(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=n.getShaderInfoLog(e).trim();if(i&&r==="")return"";let s=/ERROR: 0:(\d+)/.exec(r);if(s){let o=parseInt(s[1]);return t.toUpperCase()+`

`+r+`

`+E3(n.getShaderSource(e),o)}else return r}function C3(n,e){let t=R3(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function k3(n,e){let t;switch(e){case Gg:t="Linear";break;case Vg:t="Reinhard";break;case Wg:t="Cineon";break;case qg:t="ACESFilmic";break;case $g:t="AgX";break;case Yg:t="Neutral";break;case Xg:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var eh=new z;function I3(){mt.getLuminanceCoefficients(eh);let n=eh.x.toFixed(4),e=eh.y.toFixed(4),t=eh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function P3(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(cc).join(`
`)}function L3(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function D3(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){let s=n.getActiveAttrib(e,r),o=s.name,a=1;s.type===n.FLOAT_MAT2&&(a=2),s.type===n.FLOAT_MAT3&&(a=3),s.type===n.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function cc(n){return n!==""}function N1(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function B1(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var N3=/^[ \t]*#include +<([\w\d./]+)>/gm;function Dp(n){return n.replace(N3,U3)}var B3=new Map;function U3(n,e){let t=ut[e];if(t===void 0){let i=B3.get(e);if(i!==void 0)t=ut[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Dp(t)}var F3=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function U1(n){return n.replace(F3,O3)}function O3(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function F1(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function z3(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===np?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===_g?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Qi&&(e="SHADOWMAP_TYPE_VSM"),e}function H3(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case io:case ro:e="ENVMAP_TYPE_CUBE";break;case tc:e="ENVMAP_TYPE_CUBE_UV";break}return e}function G3(n){let e="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===ro&&(e="ENVMAP_MODE_REFRACTION"),e}function V3(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case pu:e="ENVMAP_BLENDING_MULTIPLY";break;case zg:e="ENVMAP_BLENDING_MIX";break;case Hg:e="ENVMAP_BLENDING_ADD";break}return e}function W3(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function q3(n,e,t,i){let r=n.getContext(),s=t.defines,o=t.vertexShader,a=t.fragmentShader,l=z3(t),c=H3(t),d=G3(t),u=V3(t),h=W3(t),f=P3(t),g=L3(s),x=r.createProgram(),m,p,v=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(cc).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(cc).join(`
`),p.length>0&&(p+=`
`)):(m=[F1(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+d:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(cc).join(`
`),p=[F1(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+d:"",t.envMap?"#define "+u:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Cr?"#define TONE_MAPPING":"",t.toneMapping!==Cr?ut.tonemapping_pars_fragment:"",t.toneMapping!==Cr?k3("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ut.colorspace_pars_fragment,C3("linearToOutputTexel",t.outputColorSpace),I3(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(cc).join(`
`)),o=Dp(o),o=N1(o,t),o=B1(o,t),a=Dp(a),a=N1(a,t),a=B1(a,t),o=U1(o),a=U1(a),t.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===xp?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===xp?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let y=v+m+o,b=v+p+a,w=P1(r,r.VERTEX_SHADER,y),A=P1(r,r.FRAGMENT_SHADER,b);r.attachShader(x,w),r.attachShader(x,A),t.index0AttributeName!==void 0?r.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(x,0,"position"),r.linkProgram(x);function M(R){if(n.debug.checkShaderErrors){let I=r.getProgramInfoLog(x).trim(),k=r.getShaderInfoLog(w).trim(),N=r.getShaderInfoLog(A).trim(),U=!0,H=!0;if(r.getProgramParameter(x,r.LINK_STATUS)===!1)if(U=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,x,w,A);else{let B=D1(r,w,"vertex"),P=D1(r,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(x,r.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+I+`
`+B+`
`+P)}else I!==""?console.warn("THREE.WebGLProgram: Program Info Log:",I):(k===""||N==="")&&(H=!1);H&&(R.diagnostics={runnable:U,programLog:I,vertexShader:{log:k,prefix:m},fragmentShader:{log:N,prefix:p}})}r.deleteShader(w),r.deleteShader(A),E=new Sa(r,x),T=D3(r,x)}let E;this.getUniforms=function(){return E===void 0&&M(this),E};let T;this.getAttributes=function(){return T===void 0&&M(this),T};let _=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return _===!1&&(_=r.getProgramParameter(x,T3)),_},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=A3++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=w,this.fragmentShader=A,this}var X3=0,Np=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Bp(e),t.set(e,i)),i}},Bp=class{constructor(e){this.id=X3++,this.code=e,this.usedTimes=0}};function $3(n,e,t,i,r,s,o){let a=new wl,l=new Np,c=new Set,d=[],u=r.logarithmicDepthBuffer,h=r.vertexTextures,f=r.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(T){return c.add(T),T===0?"uv":`uv${T}`}function m(T,_,R,I,k){let N=I.fog,U=k.geometry,H=T.isMeshStandardMaterial?I.environment:null,B=(T.isMeshStandardMaterial?t:e).get(T.envMap||H),P=B&&B.mapping===tc?B.image.height:null,F=g[T.type];T.precision!==null&&(f=r.getMaxPrecision(T.precision),f!==T.precision&&console.warn("THREE.WebGLProgram.getParameters:",T.precision,"not supported, using",f,"instead."));let X=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,q=X!==void 0?X.length:0,J=0;U.morphAttributes.position!==void 0&&(J=1),U.morphAttributes.normal!==void 0&&(J=2),U.morphAttributes.color!==void 0&&(J=3);let ie,W,G,ne;if(F){let Me=tr[F];ie=Me.vertexShader,W=Me.fragmentShader}else ie=T.vertexShader,W=T.fragmentShader,l.update(T),G=l.getVertexShaderID(T),ne=l.getFragmentShaderID(T);let ee=n.getRenderTarget(),ge=n.state.buffers.depth.getReversed(),Re=k.isInstancedMesh===!0,_e=k.isBatchedMesh===!0,Ce=!!T.map,Ae=!!T.matcap,V=!!B,C=!!T.aoMap,ce=!!T.lightMap,Q=!!T.bumpMap,le=!!T.normalMap,$=!!T.displacementMap,Z=!!T.emissiveMap,re=!!T.metalnessMap,L=!!T.roughnessMap,S=T.anisotropy>0,O=T.clearcoat>0,K=T.dispersion>0,j=T.iridescence>0,ae=T.sheen>0,xe=T.transmission>0,be=S&&!!T.anisotropyMap,ke=O&&!!T.clearcoatMap,Ve=O&&!!T.clearcoatNormalMap,fe=O&&!!T.clearcoatRoughnessMap,we=j&&!!T.iridescenceMap,Fe=j&&!!T.iridescenceThicknessMap,He=ae&&!!T.sheenColorMap,Se=ae&&!!T.sheenRoughnessMap,Ke=!!T.specularMap,Xe=!!T.specularColorMap,at=!!T.specularIntensityMap,te=xe&&!!T.transmissionMap,Ie=xe&&!!T.thicknessMap,he=!!T.gradientMap,ve=!!T.alphaMap,Le=T.alphaTest>0,Pe=!!T.alphaHash,tt=!!T.extensions,At=Cr;T.toneMapped&&(ee===null||ee.isXRRenderTarget===!0)&&(At=n.toneMapping);let me={shaderID:F,shaderType:T.type,shaderName:T.name,vertexShader:ie,fragmentShader:W,defines:T.defines,customVertexShaderID:G,customFragmentShaderID:ne,isRawShaderMaterial:T.isRawShaderMaterial===!0,glslVersion:T.glslVersion,precision:f,batching:_e,batchingColor:_e&&k._colorsTexture!==null,instancing:Re,instancingColor:Re&&k.instanceColor!==null,instancingMorph:Re&&k.morphTexture!==null,supportsVertexTextures:h,outputColorSpace:ee===null?n.outputColorSpace:ee.isXRRenderTarget===!0?ee.texture.colorSpace:mn,alphaToCoverage:!!T.alphaToCoverage,map:Ce,matcap:Ae,envMap:V,envMapMode:V&&B.mapping,envMapCubeUVHeight:P,aoMap:C,lightMap:ce,bumpMap:Q,normalMap:le,displacementMap:h&&$,emissiveMap:Z,normalMapObjectSpace:le&&T.normalMapType===Qg,normalMapTangentSpace:le&&T.normalMapType===Zu,metalnessMap:re,roughnessMap:L,anisotropy:S,anisotropyMap:be,clearcoat:O,clearcoatMap:ke,clearcoatNormalMap:Ve,clearcoatRoughnessMap:fe,dispersion:K,iridescence:j,iridescenceMap:we,iridescenceThicknessMap:Fe,sheen:ae,sheenColorMap:He,sheenRoughnessMap:Se,specularMap:Ke,specularColorMap:Xe,specularIntensityMap:at,transmission:xe,transmissionMap:te,thicknessMap:Ie,gradientMap:he,opaque:T.transparent===!1&&T.blending===Hs&&T.alphaToCoverage===!1,alphaMap:ve,alphaTest:Le,alphaHash:Pe,combine:T.combine,mapUv:Ce&&x(T.map.channel),aoMapUv:C&&x(T.aoMap.channel),lightMapUv:ce&&x(T.lightMap.channel),bumpMapUv:Q&&x(T.bumpMap.channel),normalMapUv:le&&x(T.normalMap.channel),displacementMapUv:$&&x(T.displacementMap.channel),emissiveMapUv:Z&&x(T.emissiveMap.channel),metalnessMapUv:re&&x(T.metalnessMap.channel),roughnessMapUv:L&&x(T.roughnessMap.channel),anisotropyMapUv:be&&x(T.anisotropyMap.channel),clearcoatMapUv:ke&&x(T.clearcoatMap.channel),clearcoatNormalMapUv:Ve&&x(T.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:fe&&x(T.clearcoatRoughnessMap.channel),iridescenceMapUv:we&&x(T.iridescenceMap.channel),iridescenceThicknessMapUv:Fe&&x(T.iridescenceThicknessMap.channel),sheenColorMapUv:He&&x(T.sheenColorMap.channel),sheenRoughnessMapUv:Se&&x(T.sheenRoughnessMap.channel),specularMapUv:Ke&&x(T.specularMap.channel),specularColorMapUv:Xe&&x(T.specularColorMap.channel),specularIntensityMapUv:at&&x(T.specularIntensityMap.channel),transmissionMapUv:te&&x(T.transmissionMap.channel),thicknessMapUv:Ie&&x(T.thicknessMap.channel),alphaMapUv:ve&&x(T.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(le||S),vertexColors:T.vertexColors,vertexAlphas:T.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!U.attributes.uv&&(Ce||ve),fog:!!N,useFog:T.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:T.flatShading===!0,sizeAttenuation:T.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:ge,skinning:k.isSkinnedMesh===!0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:q,morphTextureStride:J,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:T.dithering,shadowMapEnabled:n.shadowMap.enabled&&R.length>0,shadowMapType:n.shadowMap.type,toneMapping:At,decodeVideoTexture:Ce&&T.map.isVideoTexture===!0&&mt.getTransfer(T.map.colorSpace)===Rt,decodeVideoTextureEmissive:Z&&T.emissiveMap.isVideoTexture===!0&&mt.getTransfer(T.emissiveMap.colorSpace)===Rt,premultipliedAlpha:T.premultipliedAlpha,doubleSided:T.side===Pt,flipSided:T.side===vn,useDepthPacking:T.depthPacking>=0,depthPacking:T.depthPacking||0,index0AttributeName:T.index0AttributeName,extensionClipCullDistance:tt&&T.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(tt&&T.extensions.multiDraw===!0||_e)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:T.customProgramCacheKey()};return me.vertexUv1s=c.has(1),me.vertexUv2s=c.has(2),me.vertexUv3s=c.has(3),c.clear(),me}function p(T){let _=[];if(T.shaderID?_.push(T.shaderID):(_.push(T.customVertexShaderID),_.push(T.customFragmentShaderID)),T.defines!==void 0)for(let R in T.defines)_.push(R),_.push(T.defines[R]);return T.isRawShaderMaterial===!1&&(v(_,T),y(_,T),_.push(n.outputColorSpace)),_.push(T.customProgramCacheKey),_.join()}function v(T,_){T.push(_.precision),T.push(_.outputColorSpace),T.push(_.envMapMode),T.push(_.envMapCubeUVHeight),T.push(_.mapUv),T.push(_.alphaMapUv),T.push(_.lightMapUv),T.push(_.aoMapUv),T.push(_.bumpMapUv),T.push(_.normalMapUv),T.push(_.displacementMapUv),T.push(_.emissiveMapUv),T.push(_.metalnessMapUv),T.push(_.roughnessMapUv),T.push(_.anisotropyMapUv),T.push(_.clearcoatMapUv),T.push(_.clearcoatNormalMapUv),T.push(_.clearcoatRoughnessMapUv),T.push(_.iridescenceMapUv),T.push(_.iridescenceThicknessMapUv),T.push(_.sheenColorMapUv),T.push(_.sheenRoughnessMapUv),T.push(_.specularMapUv),T.push(_.specularColorMapUv),T.push(_.specularIntensityMapUv),T.push(_.transmissionMapUv),T.push(_.thicknessMapUv),T.push(_.combine),T.push(_.fogExp2),T.push(_.sizeAttenuation),T.push(_.morphTargetsCount),T.push(_.morphAttributeCount),T.push(_.numDirLights),T.push(_.numPointLights),T.push(_.numSpotLights),T.push(_.numSpotLightMaps),T.push(_.numHemiLights),T.push(_.numRectAreaLights),T.push(_.numDirLightShadows),T.push(_.numPointLightShadows),T.push(_.numSpotLightShadows),T.push(_.numSpotLightShadowsWithMaps),T.push(_.numLightProbes),T.push(_.shadowMapType),T.push(_.toneMapping),T.push(_.numClippingPlanes),T.push(_.numClipIntersection),T.push(_.depthPacking)}function y(T,_){a.disableAll(),_.supportsVertexTextures&&a.enable(0),_.instancing&&a.enable(1),_.instancingColor&&a.enable(2),_.instancingMorph&&a.enable(3),_.matcap&&a.enable(4),_.envMap&&a.enable(5),_.normalMapObjectSpace&&a.enable(6),_.normalMapTangentSpace&&a.enable(7),_.clearcoat&&a.enable(8),_.iridescence&&a.enable(9),_.alphaTest&&a.enable(10),_.vertexColors&&a.enable(11),_.vertexAlphas&&a.enable(12),_.vertexUv1s&&a.enable(13),_.vertexUv2s&&a.enable(14),_.vertexUv3s&&a.enable(15),_.vertexTangents&&a.enable(16),_.anisotropy&&a.enable(17),_.alphaHash&&a.enable(18),_.batching&&a.enable(19),_.dispersion&&a.enable(20),_.batchingColor&&a.enable(21),T.push(a.mask),a.disableAll(),_.fog&&a.enable(0),_.useFog&&a.enable(1),_.flatShading&&a.enable(2),_.logarithmicDepthBuffer&&a.enable(3),_.reverseDepthBuffer&&a.enable(4),_.skinning&&a.enable(5),_.morphTargets&&a.enable(6),_.morphNormals&&a.enable(7),_.morphColors&&a.enable(8),_.premultipliedAlpha&&a.enable(9),_.shadowMapEnabled&&a.enable(10),_.doubleSided&&a.enable(11),_.flipSided&&a.enable(12),_.useDepthPacking&&a.enable(13),_.dithering&&a.enable(14),_.transmission&&a.enable(15),_.sheen&&a.enable(16),_.opaque&&a.enable(17),_.pointsUvs&&a.enable(18),_.decodeVideoTexture&&a.enable(19),_.decodeVideoTextureEmissive&&a.enable(20),_.alphaToCoverage&&a.enable(21),T.push(a.mask)}function b(T){let _=g[T.type],R;if(_){let I=tr[_];R=h1.clone(I.uniforms)}else R=T.uniforms;return R}function w(T,_){let R;for(let I=0,k=d.length;I<k;I++){let N=d[I];if(N.cacheKey===_){R=N,++R.usedTimes;break}}return R===void 0&&(R=new q3(n,_,T,s),d.push(R)),R}function A(T){if(--T.usedTimes===0){let _=d.indexOf(T);d[_]=d[d.length-1],d.pop(),T.destroy()}}function M(T){l.remove(T)}function E(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:b,acquireProgram:w,releaseProgram:A,releaseShaderCache:M,programs:d,dispose:E}}function Y3(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function r(o,a,l){n.get(o)[a]=l}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function K3(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function O1(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function z1(){let n=[],e=0,t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function o(u,h,f,g,x,m){let p=n[e];return p===void 0?(p={id:u.id,object:u,geometry:h,material:f,groupOrder:g,renderOrder:u.renderOrder,z:x,group:m},n[e]=p):(p.id=u.id,p.object=u,p.geometry=h,p.material=f,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=x,p.group=m),e++,p}function a(u,h,f,g,x,m){let p=o(u,h,f,g,x,m);f.transmission>0?i.push(p):f.transparent===!0?r.push(p):t.push(p)}function l(u,h,f,g,x,m){let p=o(u,h,f,g,x,m);f.transmission>0?i.unshift(p):f.transparent===!0?r.unshift(p):t.unshift(p)}function c(u,h){t.length>1&&t.sort(u||K3),i.length>1&&i.sort(h||O1),r.length>1&&r.sort(h||O1)}function d(){for(let u=e,h=n.length;u<h;u++){let f=n[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:a,unshift:l,finish:d,sort:c}}function Z3(){let n=new WeakMap;function e(i,r){let s=n.get(i),o;return s===void 0?(o=new z1,n.set(i,[o])):r>=s.length?(o=new z1,s.push(o)):o=s[r],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function j3(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new z,color:new qe};break;case"SpotLight":t={position:new z,direction:new z,color:new qe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new z,color:new qe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new z,skyColor:new qe,groundColor:new qe};break;case"RectAreaLight":t={color:new qe,position:new z,halfWidth:new z,halfHeight:new z};break}return n[e.id]=t,t}}}function J3(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ye};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ye};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ye,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var Q3=0;function eS(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function tS(n){let e=new j3,t=J3(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new z);let r=new z,s=new st,o=new st;function a(c){let d=0,u=0,h=0;for(let T=0;T<9;T++)i.probe[T].set(0,0,0);let f=0,g=0,x=0,m=0,p=0,v=0,y=0,b=0,w=0,A=0,M=0;c.sort(eS);for(let T=0,_=c.length;T<_;T++){let R=c[T],I=R.color,k=R.intensity,N=R.distance,U=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)d+=I.r*k,u+=I.g*k,h+=I.b*k;else if(R.isLightProbe){for(let H=0;H<9;H++)i.probe[H].addScaledVector(R.sh.coefficients[H],k);M++}else if(R.isDirectionalLight){let H=e.get(R);if(H.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let B=R.shadow,P=t.get(R);P.shadowIntensity=B.intensity,P.shadowBias=B.bias,P.shadowNormalBias=B.normalBias,P.shadowRadius=B.radius,P.shadowMapSize=B.mapSize,i.directionalShadow[f]=P,i.directionalShadowMap[f]=U,i.directionalShadowMatrix[f]=R.shadow.matrix,v++}i.directional[f]=H,f++}else if(R.isSpotLight){let H=e.get(R);H.position.setFromMatrixPosition(R.matrixWorld),H.color.copy(I).multiplyScalar(k),H.distance=N,H.coneCos=Math.cos(R.angle),H.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),H.decay=R.decay,i.spot[x]=H;let B=R.shadow;if(R.map&&(i.spotLightMap[w]=R.map,w++,B.updateMatrices(R),R.castShadow&&A++),i.spotLightMatrix[x]=B.matrix,R.castShadow){let P=t.get(R);P.shadowIntensity=B.intensity,P.shadowBias=B.bias,P.shadowNormalBias=B.normalBias,P.shadowRadius=B.radius,P.shadowMapSize=B.mapSize,i.spotShadow[x]=P,i.spotShadowMap[x]=U,b++}x++}else if(R.isRectAreaLight){let H=e.get(R);H.color.copy(I).multiplyScalar(k),H.halfWidth.set(R.width*.5,0,0),H.halfHeight.set(0,R.height*.5,0),i.rectArea[m]=H,m++}else if(R.isPointLight){let H=e.get(R);if(H.color.copy(R.color).multiplyScalar(R.intensity),H.distance=R.distance,H.decay=R.decay,R.castShadow){let B=R.shadow,P=t.get(R);P.shadowIntensity=B.intensity,P.shadowBias=B.bias,P.shadowNormalBias=B.normalBias,P.shadowRadius=B.radius,P.shadowMapSize=B.mapSize,P.shadowCameraNear=B.camera.near,P.shadowCameraFar=B.camera.far,i.pointShadow[g]=P,i.pointShadowMap[g]=U,i.pointShadowMatrix[g]=R.shadow.matrix,y++}i.point[g]=H,g++}else if(R.isHemisphereLight){let H=e.get(R);H.skyColor.copy(R.color).multiplyScalar(k),H.groundColor.copy(R.groundColor).multiplyScalar(k),i.hemi[p]=H,p++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ne.LTC_FLOAT_1,i.rectAreaLTC2=Ne.LTC_FLOAT_2):(i.rectAreaLTC1=Ne.LTC_HALF_1,i.rectAreaLTC2=Ne.LTC_HALF_2)),i.ambient[0]=d,i.ambient[1]=u,i.ambient[2]=h;let E=i.hash;(E.directionalLength!==f||E.pointLength!==g||E.spotLength!==x||E.rectAreaLength!==m||E.hemiLength!==p||E.numDirectionalShadows!==v||E.numPointShadows!==y||E.numSpotShadows!==b||E.numSpotMaps!==w||E.numLightProbes!==M)&&(i.directional.length=f,i.spot.length=x,i.rectArea.length=m,i.point.length=g,i.hemi.length=p,i.directionalShadow.length=v,i.directionalShadowMap.length=v,i.pointShadow.length=y,i.pointShadowMap.length=y,i.spotShadow.length=b,i.spotShadowMap.length=b,i.directionalShadowMatrix.length=v,i.pointShadowMatrix.length=y,i.spotLightMatrix.length=b+w-A,i.spotLightMap.length=w,i.numSpotLightShadowsWithMaps=A,i.numLightProbes=M,E.directionalLength=f,E.pointLength=g,E.spotLength=x,E.rectAreaLength=m,E.hemiLength=p,E.numDirectionalShadows=v,E.numPointShadows=y,E.numSpotShadows=b,E.numSpotMaps=w,E.numLightProbes=M,i.version=Q3++)}function l(c,d){let u=0,h=0,f=0,g=0,x=0,m=d.matrixWorldInverse;for(let p=0,v=c.length;p<v;p++){let y=c[p];if(y.isDirectionalLight){let b=i.directional[u];b.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),b.direction.sub(r),b.direction.transformDirection(m),u++}else if(y.isSpotLight){let b=i.spot[f];b.position.setFromMatrixPosition(y.matrixWorld),b.position.applyMatrix4(m),b.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),b.direction.sub(r),b.direction.transformDirection(m),f++}else if(y.isRectAreaLight){let b=i.rectArea[g];b.position.setFromMatrixPosition(y.matrixWorld),b.position.applyMatrix4(m),o.identity(),s.copy(y.matrixWorld),s.premultiply(m),o.extractRotation(s),b.halfWidth.set(y.width*.5,0,0),b.halfHeight.set(0,y.height*.5,0),b.halfWidth.applyMatrix4(o),b.halfHeight.applyMatrix4(o),g++}else if(y.isPointLight){let b=i.point[h];b.position.setFromMatrixPosition(y.matrixWorld),b.position.applyMatrix4(m),h++}else if(y.isHemisphereLight){let b=i.hemi[x];b.direction.setFromMatrixPosition(y.matrixWorld),b.direction.transformDirection(m),x++}}}return{setup:a,setupView:l,state:i}}function H1(n){let e=new tS(n),t=[],i=[];function r(d){c.camera=d,t.length=0,i.length=0}function s(d){t.push(d)}function o(d){i.push(d)}function a(){e.setup(t)}function l(d){e.setupView(t,d)}let c={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:c,setupLights:a,setupLightsView:l,pushLight:s,pushShadow:o}}function nS(n){let e=new WeakMap;function t(r,s=0){let o=e.get(r),a;return o===void 0?(a=new H1(n),e.set(r,[a])):s>=o.length?(a=new H1(n),o.push(a)):a=o[s],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var iS=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,rS=`uniform sampler2D shadow_pass;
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
}`;function sS(n,e,t){let i=new ua,r=new ye,s=new ye,o=new yt,a=new Jd({depthPacking:Jg}),l=new Qd,c={},d=t.maxTextureSize,u={[Ri]:vn,[vn]:Ri,[Pt]:Pt},h=new Qt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ye},radius:{value:4}},vertexShader:iS,fragmentShader:rS}),f=h.clone();f.defines.HORIZONTAL_PASS=1;let g=new dt;g.setAttribute("position",new Gt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new it(g,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=np;let p=this.type;this.render=function(A,M,E){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||A.length===0)return;let T=n.getRenderTarget(),_=n.getActiveCubeFace(),R=n.getActiveMipmapLevel(),I=n.state;I.setBlending(Er),I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);let k=p!==Qi&&this.type===Qi,N=p===Qi&&this.type!==Qi;for(let U=0,H=A.length;U<H;U++){let B=A[U],P=B.shadow;if(P===void 0){console.warn("THREE.WebGLShadowMap:",B,"has no shadow.");continue}if(P.autoUpdate===!1&&P.needsUpdate===!1)continue;r.copy(P.mapSize);let F=P.getFrameExtents();if(r.multiply(F),s.copy(P.mapSize),(r.x>d||r.y>d)&&(r.x>d&&(s.x=Math.floor(d/F.x),r.x=s.x*F.x,P.mapSize.x=s.x),r.y>d&&(s.y=Math.floor(d/F.y),r.y=s.y*F.y,P.mapSize.y=s.y)),P.map===null||k===!0||N===!0){let q=this.type!==Qi?{minFilter:pn,magFilter:pn}:{};P.map!==null&&P.map.dispose(),P.map=new zn(r.x,r.y,q),P.map.texture.name=B.name+".shadowMap",P.camera.updateProjectionMatrix()}n.setRenderTarget(P.map),n.clear();let X=P.getViewportCount();for(let q=0;q<X;q++){let J=P.getViewport(q);o.set(s.x*J.x,s.y*J.y,s.x*J.z,s.y*J.w),I.viewport(o),P.updateMatrices(B,q),i=P.getFrustum(),b(M,E,P.camera,B,this.type)}P.isPointLightShadow!==!0&&this.type===Qi&&v(P,E),P.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(T,_,R)};function v(A,M){let E=e.update(x);h.defines.VSM_SAMPLES!==A.blurSamples&&(h.defines.VSM_SAMPLES=A.blurSamples,f.defines.VSM_SAMPLES=A.blurSamples,h.needsUpdate=!0,f.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new zn(r.x,r.y)),h.uniforms.shadow_pass.value=A.map.texture,h.uniforms.resolution.value=A.mapSize,h.uniforms.radius.value=A.radius,n.setRenderTarget(A.mapPass),n.clear(),n.renderBufferDirect(M,null,E,h,x,null),f.uniforms.shadow_pass.value=A.mapPass.texture,f.uniforms.resolution.value=A.mapSize,f.uniforms.radius.value=A.radius,n.setRenderTarget(A.map),n.clear(),n.renderBufferDirect(M,null,E,f,x,null)}function y(A,M,E,T){let _=null,R=E.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(R!==void 0)_=R;else if(_=E.isPointLight===!0?l:a,n.localClippingEnabled&&M.clipShadows===!0&&Array.isArray(M.clippingPlanes)&&M.clippingPlanes.length!==0||M.displacementMap&&M.displacementScale!==0||M.alphaMap&&M.alphaTest>0||M.map&&M.alphaTest>0){let I=_.uuid,k=M.uuid,N=c[I];N===void 0&&(N={},c[I]=N);let U=N[k];U===void 0&&(U=_.clone(),N[k]=U,M.addEventListener("dispose",w)),_=U}if(_.visible=M.visible,_.wireframe=M.wireframe,T===Qi?_.side=M.shadowSide!==null?M.shadowSide:M.side:_.side=M.shadowSide!==null?M.shadowSide:u[M.side],_.alphaMap=M.alphaMap,_.alphaTest=M.alphaTest,_.map=M.map,_.clipShadows=M.clipShadows,_.clippingPlanes=M.clippingPlanes,_.clipIntersection=M.clipIntersection,_.displacementMap=M.displacementMap,_.displacementScale=M.displacementScale,_.displacementBias=M.displacementBias,_.wireframeLinewidth=M.wireframeLinewidth,_.linewidth=M.linewidth,E.isPointLight===!0&&_.isMeshDistanceMaterial===!0){let I=n.properties.get(_);I.light=E}return _}function b(A,M,E,T,_){if(A.visible===!1)return;if(A.layers.test(M.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&_===Qi)&&(!A.frustumCulled||i.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,A.matrixWorld);let k=e.update(A),N=A.material;if(Array.isArray(N)){let U=k.groups;for(let H=0,B=U.length;H<B;H++){let P=U[H],F=N[P.materialIndex];if(F&&F.visible){let X=y(A,F,T,_);A.onBeforeShadow(n,A,M,E,k,X,P),n.renderBufferDirect(E,null,k,X,A,P),A.onAfterShadow(n,A,M,E,k,X,P)}}}else if(N.visible){let U=y(A,N,T,_);A.onBeforeShadow(n,A,M,E,k,U,null),n.renderBufferDirect(E,null,k,U,A,null),A.onAfterShadow(n,A,M,E,k,U,null)}}let I=A.children;for(let k=0,N=I.length;k<N;k++)b(I[k],M,E,T,_)}function w(A){A.target.removeEventListener("dispose",w);for(let E in c){let T=c[E],_=A.target.uuid;_ in T&&(T[_].dispose(),delete T[_])}}}var oS={[au]:lu,[cu]:hu,[du]:fu,[Gs]:uu,[lu]:au,[hu]:cu,[fu]:du,[uu]:Gs};function aS(n,e){function t(){let te=!1,Ie=new yt,he=null,ve=new yt(0,0,0,0);return{setMask:function(Le){he!==Le&&!te&&(n.colorMask(Le,Le,Le,Le),he=Le)},setLocked:function(Le){te=Le},setClear:function(Le,Pe,tt,At,me){me===!0&&(Le*=At,Pe*=At,tt*=At),Ie.set(Le,Pe,tt,At),ve.equals(Ie)===!1&&(n.clearColor(Le,Pe,tt,At),ve.copy(Ie))},reset:function(){te=!1,he=null,ve.set(-1,0,0,0)}}}function i(){let te=!1,Ie=!1,he=null,ve=null,Le=null;return{setReversed:function(Pe){if(Ie!==Pe){let tt=e.get("EXT_clip_control");Pe?tt.clipControlEXT(tt.LOWER_LEFT_EXT,tt.ZERO_TO_ONE_EXT):tt.clipControlEXT(tt.LOWER_LEFT_EXT,tt.NEGATIVE_ONE_TO_ONE_EXT),Ie=Pe;let At=Le;Le=null,this.setClear(At)}},getReversed:function(){return Ie},setTest:function(Pe){Pe?ee(n.DEPTH_TEST):ge(n.DEPTH_TEST)},setMask:function(Pe){he!==Pe&&!te&&(n.depthMask(Pe),he=Pe)},setFunc:function(Pe){if(Ie&&(Pe=oS[Pe]),ve!==Pe){switch(Pe){case au:n.depthFunc(n.NEVER);break;case lu:n.depthFunc(n.ALWAYS);break;case cu:n.depthFunc(n.LESS);break;case Gs:n.depthFunc(n.LEQUAL);break;case du:n.depthFunc(n.EQUAL);break;case uu:n.depthFunc(n.GEQUAL);break;case hu:n.depthFunc(n.GREATER);break;case fu:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ve=Pe}},setLocked:function(Pe){te=Pe},setClear:function(Pe){Le!==Pe&&(Ie&&(Pe=1-Pe),n.clearDepth(Pe),Le=Pe)},reset:function(){te=!1,he=null,ve=null,Le=null,Ie=!1}}}function r(){let te=!1,Ie=null,he=null,ve=null,Le=null,Pe=null,tt=null,At=null,me=null;return{setTest:function(Me){te||(Me?ee(n.STENCIL_TEST):ge(n.STENCIL_TEST))},setMask:function(Me){Ie!==Me&&!te&&(n.stencilMask(Me),Ie=Me)},setFunc:function(Me,Be,lt){(he!==Me||ve!==Be||Le!==lt)&&(n.stencilFunc(Me,Be,lt),he=Me,ve=Be,Le=lt)},setOp:function(Me,Be,lt){(Pe!==Me||tt!==Be||At!==lt)&&(n.stencilOp(Me,Be,lt),Pe=Me,tt=Be,At=lt)},setLocked:function(Me){te=Me},setClear:function(Me){me!==Me&&(n.clearStencil(Me),me=Me)},reset:function(){te=!1,Ie=null,he=null,ve=null,Le=null,Pe=null,tt=null,At=null,me=null}}}let s=new t,o=new i,a=new r,l=new WeakMap,c=new WeakMap,d={},u={},h=new WeakMap,f=[],g=null,x=!1,m=null,p=null,v=null,y=null,b=null,w=null,A=null,M=new qe(0,0,0),E=0,T=!1,_=null,R=null,I=null,k=null,N=null,U=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,B=0,P=n.getParameter(n.VERSION);P.indexOf("WebGL")!==-1?(B=parseFloat(/^WebGL (\d)/.exec(P)[1]),H=B>=1):P.indexOf("OpenGL ES")!==-1&&(B=parseFloat(/^OpenGL ES (\d)/.exec(P)[1]),H=B>=2);let F=null,X={},q=n.getParameter(n.SCISSOR_BOX),J=n.getParameter(n.VIEWPORT),ie=new yt().fromArray(q),W=new yt().fromArray(J);function G(te,Ie,he,ve){let Le=new Uint8Array(4),Pe=n.createTexture();n.bindTexture(te,Pe),n.texParameteri(te,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(te,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let tt=0;tt<he;tt++)te===n.TEXTURE_3D||te===n.TEXTURE_2D_ARRAY?n.texImage3D(Ie,0,n.RGBA,1,1,ve,0,n.RGBA,n.UNSIGNED_BYTE,Le):n.texImage2D(Ie+tt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Le);return Pe}let ne={};ne[n.TEXTURE_2D]=G(n.TEXTURE_2D,n.TEXTURE_2D,1),ne[n.TEXTURE_CUBE_MAP]=G(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),ne[n.TEXTURE_2D_ARRAY]=G(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),ne[n.TEXTURE_3D]=G(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ee(n.DEPTH_TEST),o.setFunc(Gs),Q(!1),le(tp),ee(n.CULL_FACE),C(Er);function ee(te){d[te]!==!0&&(n.enable(te),d[te]=!0)}function ge(te){d[te]!==!1&&(n.disable(te),d[te]=!1)}function Re(te,Ie){return u[te]!==Ie?(n.bindFramebuffer(te,Ie),u[te]=Ie,te===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=Ie),te===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=Ie),!0):!1}function _e(te,Ie){let he=f,ve=!1;if(te){he=h.get(Ie),he===void 0&&(he=[],h.set(Ie,he));let Le=te.textures;if(he.length!==Le.length||he[0]!==n.COLOR_ATTACHMENT0){for(let Pe=0,tt=Le.length;Pe<tt;Pe++)he[Pe]=n.COLOR_ATTACHMENT0+Pe;he.length=Le.length,ve=!0}}else he[0]!==n.BACK&&(he[0]=n.BACK,ve=!0);ve&&n.drawBuffers(he)}function Ce(te){return g!==te?(n.useProgram(te),g=te,!0):!1}let Ae={[ls]:n.FUNC_ADD,[Mg]:n.FUNC_SUBTRACT,[Sg]:n.FUNC_REVERSE_SUBTRACT};Ae[Tg]=n.MIN,Ae[Ag]=n.MAX;let V={[Eg]:n.ZERO,[Rg]:n.ONE,[Cg]:n.SRC_COLOR,[Ud]:n.SRC_ALPHA,[Ng]:n.SRC_ALPHA_SATURATE,[Lg]:n.DST_COLOR,[Ig]:n.DST_ALPHA,[kg]:n.ONE_MINUS_SRC_COLOR,[Fd]:n.ONE_MINUS_SRC_ALPHA,[Dg]:n.ONE_MINUS_DST_COLOR,[Pg]:n.ONE_MINUS_DST_ALPHA,[Bg]:n.CONSTANT_COLOR,[Ug]:n.ONE_MINUS_CONSTANT_COLOR,[Fg]:n.CONSTANT_ALPHA,[Og]:n.ONE_MINUS_CONSTANT_ALPHA};function C(te,Ie,he,ve,Le,Pe,tt,At,me,Me){if(te===Er){x===!0&&(ge(n.BLEND),x=!1);return}if(x===!1&&(ee(n.BLEND),x=!0),te!==wg){if(te!==m||Me!==T){if((p!==ls||b!==ls)&&(n.blendEquation(n.FUNC_ADD),p=ls,b=ls),Me)switch(te){case Hs:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Rr:n.blendFunc(n.ONE,n.ONE);break;case ip:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case rp:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",te);break}else switch(te){case Hs:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Rr:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case ip:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case rp:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",te);break}v=null,y=null,w=null,A=null,M.set(0,0,0),E=0,m=te,T=Me}return}Le=Le||Ie,Pe=Pe||he,tt=tt||ve,(Ie!==p||Le!==b)&&(n.blendEquationSeparate(Ae[Ie],Ae[Le]),p=Ie,b=Le),(he!==v||ve!==y||Pe!==w||tt!==A)&&(n.blendFuncSeparate(V[he],V[ve],V[Pe],V[tt]),v=he,y=ve,w=Pe,A=tt),(At.equals(M)===!1||me!==E)&&(n.blendColor(At.r,At.g,At.b,me),M.copy(At),E=me),m=te,T=!1}function ce(te,Ie){te.side===Pt?ge(n.CULL_FACE):ee(n.CULL_FACE);let he=te.side===vn;Ie&&(he=!he),Q(he),te.blending===Hs&&te.transparent===!1?C(Er):C(te.blending,te.blendEquation,te.blendSrc,te.blendDst,te.blendEquationAlpha,te.blendSrcAlpha,te.blendDstAlpha,te.blendColor,te.blendAlpha,te.premultipliedAlpha),o.setFunc(te.depthFunc),o.setTest(te.depthTest),o.setMask(te.depthWrite),s.setMask(te.colorWrite);let ve=te.stencilWrite;a.setTest(ve),ve&&(a.setMask(te.stencilWriteMask),a.setFunc(te.stencilFunc,te.stencilRef,te.stencilFuncMask),a.setOp(te.stencilFail,te.stencilZFail,te.stencilZPass)),Z(te.polygonOffset,te.polygonOffsetFactor,te.polygonOffsetUnits),te.alphaToCoverage===!0?ee(n.SAMPLE_ALPHA_TO_COVERAGE):ge(n.SAMPLE_ALPHA_TO_COVERAGE)}function Q(te){_!==te&&(te?n.frontFace(n.CW):n.frontFace(n.CCW),_=te)}function le(te){te!==bg?(ee(n.CULL_FACE),te!==R&&(te===tp?n.cullFace(n.BACK):te===yg?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):ge(n.CULL_FACE),R=te}function $(te){te!==I&&(H&&n.lineWidth(te),I=te)}function Z(te,Ie,he){te?(ee(n.POLYGON_OFFSET_FILL),(k!==Ie||N!==he)&&(n.polygonOffset(Ie,he),k=Ie,N=he)):ge(n.POLYGON_OFFSET_FILL)}function re(te){te?ee(n.SCISSOR_TEST):ge(n.SCISSOR_TEST)}function L(te){te===void 0&&(te=n.TEXTURE0+U-1),F!==te&&(n.activeTexture(te),F=te)}function S(te,Ie,he){he===void 0&&(F===null?he=n.TEXTURE0+U-1:he=F);let ve=X[he];ve===void 0&&(ve={type:void 0,texture:void 0},X[he]=ve),(ve.type!==te||ve.texture!==Ie)&&(F!==he&&(n.activeTexture(he),F=he),n.bindTexture(te,Ie||ne[te]),ve.type=te,ve.texture=Ie)}function O(){let te=X[F];te!==void 0&&te.type!==void 0&&(n.bindTexture(te.type,null),te.type=void 0,te.texture=void 0)}function K(){try{n.compressedTexImage2D(...arguments)}catch(te){console.error("THREE.WebGLState:",te)}}function j(){try{n.compressedTexImage3D(...arguments)}catch(te){console.error("THREE.WebGLState:",te)}}function ae(){try{n.texSubImage2D(...arguments)}catch(te){console.error("THREE.WebGLState:",te)}}function xe(){try{n.texSubImage3D(...arguments)}catch(te){console.error("THREE.WebGLState:",te)}}function be(){try{n.compressedTexSubImage2D(...arguments)}catch(te){console.error("THREE.WebGLState:",te)}}function ke(){try{n.compressedTexSubImage3D(...arguments)}catch(te){console.error("THREE.WebGLState:",te)}}function Ve(){try{n.texStorage2D(...arguments)}catch(te){console.error("THREE.WebGLState:",te)}}function fe(){try{n.texStorage3D(...arguments)}catch(te){console.error("THREE.WebGLState:",te)}}function we(){try{n.texImage2D(...arguments)}catch(te){console.error("THREE.WebGLState:",te)}}function Fe(){try{n.texImage3D(...arguments)}catch(te){console.error("THREE.WebGLState:",te)}}function He(te){ie.equals(te)===!1&&(n.scissor(te.x,te.y,te.z,te.w),ie.copy(te))}function Se(te){W.equals(te)===!1&&(n.viewport(te.x,te.y,te.z,te.w),W.copy(te))}function Ke(te,Ie){let he=c.get(Ie);he===void 0&&(he=new WeakMap,c.set(Ie,he));let ve=he.get(te);ve===void 0&&(ve=n.getUniformBlockIndex(Ie,te.name),he.set(te,ve))}function Xe(te,Ie){let ve=c.get(Ie).get(te);l.get(Ie)!==ve&&(n.uniformBlockBinding(Ie,ve,te.__bindingPointIndex),l.set(Ie,ve))}function at(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),d={},F=null,X={},u={},h=new WeakMap,f=[],g=null,x=!1,m=null,p=null,v=null,y=null,b=null,w=null,A=null,M=new qe(0,0,0),E=0,T=!1,_=null,R=null,I=null,k=null,N=null,ie.set(0,0,n.canvas.width,n.canvas.height),W.set(0,0,n.canvas.width,n.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:ee,disable:ge,bindFramebuffer:Re,drawBuffers:_e,useProgram:Ce,setBlending:C,setMaterial:ce,setFlipSided:Q,setCullFace:le,setLineWidth:$,setPolygonOffset:Z,setScissorTest:re,activeTexture:L,bindTexture:S,unbindTexture:O,compressedTexImage2D:K,compressedTexImage3D:j,texImage2D:we,texImage3D:Fe,updateUBOMapping:Ke,uniformBlockBinding:Xe,texStorage2D:Ve,texStorage3D:fe,texSubImage2D:ae,texSubImage3D:xe,compressedTexSubImage2D:be,compressedTexSubImage3D:ke,scissor:He,viewport:Se,reset:at}}function lS(n,e,t,i,r,s,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ye,d=new WeakMap,u,h=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(L,S){return f?new OffscreenCanvas(L,S):aa("canvas")}function x(L,S,O){let K=1,j=re(L);if((j.width>O||j.height>O)&&(K=O/Math.max(j.width,j.height)),K<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let ae=Math.floor(K*j.width),xe=Math.floor(K*j.height);u===void 0&&(u=g(ae,xe));let be=S?g(ae,xe):u;return be.width=ae,be.height=xe,be.getContext("2d").drawImage(L,0,0,ae,xe),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+ae+"x"+xe+")."),be}else return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),L;return L}function m(L){return L.generateMipmaps}function p(L){n.generateMipmap(L)}function v(L){return L.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?n.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function y(L,S,O,K,j=!1){if(L!==null){if(n[L]!==void 0)return n[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let ae=S;if(S===n.RED&&(O===n.FLOAT&&(ae=n.R32F),O===n.HALF_FLOAT&&(ae=n.R16F),O===n.UNSIGNED_BYTE&&(ae=n.R8)),S===n.RED_INTEGER&&(O===n.UNSIGNED_BYTE&&(ae=n.R8UI),O===n.UNSIGNED_SHORT&&(ae=n.R16UI),O===n.UNSIGNED_INT&&(ae=n.R32UI),O===n.BYTE&&(ae=n.R8I),O===n.SHORT&&(ae=n.R16I),O===n.INT&&(ae=n.R32I)),S===n.RG&&(O===n.FLOAT&&(ae=n.RG32F),O===n.HALF_FLOAT&&(ae=n.RG16F),O===n.UNSIGNED_BYTE&&(ae=n.RG8)),S===n.RG_INTEGER&&(O===n.UNSIGNED_BYTE&&(ae=n.RG8UI),O===n.UNSIGNED_SHORT&&(ae=n.RG16UI),O===n.UNSIGNED_INT&&(ae=n.RG32UI),O===n.BYTE&&(ae=n.RG8I),O===n.SHORT&&(ae=n.RG16I),O===n.INT&&(ae=n.RG32I)),S===n.RGB_INTEGER&&(O===n.UNSIGNED_BYTE&&(ae=n.RGB8UI),O===n.UNSIGNED_SHORT&&(ae=n.RGB16UI),O===n.UNSIGNED_INT&&(ae=n.RGB32UI),O===n.BYTE&&(ae=n.RGB8I),O===n.SHORT&&(ae=n.RGB16I),O===n.INT&&(ae=n.RGB32I)),S===n.RGBA_INTEGER&&(O===n.UNSIGNED_BYTE&&(ae=n.RGBA8UI),O===n.UNSIGNED_SHORT&&(ae=n.RGBA16UI),O===n.UNSIGNED_INT&&(ae=n.RGBA32UI),O===n.BYTE&&(ae=n.RGBA8I),O===n.SHORT&&(ae=n.RGBA16I),O===n.INT&&(ae=n.RGBA32I)),S===n.RGB&&O===n.UNSIGNED_INT_5_9_9_9_REV&&(ae=n.RGB9_E5),S===n.RGBA){let xe=j?bl:mt.getTransfer(K);O===n.FLOAT&&(ae=n.RGBA32F),O===n.HALF_FLOAT&&(ae=n.RGBA16F),O===n.UNSIGNED_BYTE&&(ae=xe===Rt?n.SRGB8_ALPHA8:n.RGBA8),O===n.UNSIGNED_SHORT_4_4_4_4&&(ae=n.RGBA4),O===n.UNSIGNED_SHORT_5_5_5_1&&(ae=n.RGB5_A1)}return(ae===n.R16F||ae===n.R32F||ae===n.RG16F||ae===n.RG32F||ae===n.RGBA16F||ae===n.RGBA32F)&&e.get("EXT_color_buffer_float"),ae}function b(L,S){let O;return L?S===null||S===fs||S===ba?O=n.DEPTH24_STENCIL8:S===fi?O=n.DEPTH32F_STENCIL8:S===va&&(O=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===fs||S===ba?O=n.DEPTH_COMPONENT24:S===fi?O=n.DEPTH_COMPONENT32F:S===va&&(O=n.DEPTH_COMPONENT16),O}function w(L,S){return m(L)===!0||L.isFramebufferTexture&&L.minFilter!==pn&&L.minFilter!==In?Math.log2(Math.max(S.width,S.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?S.mipmaps.length:1}function A(L){let S=L.target;S.removeEventListener("dispose",A),E(S),S.isVideoTexture&&d.delete(S)}function M(L){let S=L.target;S.removeEventListener("dispose",M),_(S)}function E(L){let S=i.get(L);if(S.__webglInit===void 0)return;let O=L.source,K=h.get(O);if(K){let j=K[S.__cacheKey];j.usedTimes--,j.usedTimes===0&&T(L),Object.keys(K).length===0&&h.delete(O)}i.remove(L)}function T(L){let S=i.get(L);n.deleteTexture(S.__webglTexture);let O=L.source,K=h.get(O);delete K[S.__cacheKey],o.memory.textures--}function _(L){let S=i.get(L);if(L.depthTexture&&(L.depthTexture.dispose(),i.remove(L.depthTexture)),L.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(S.__webglFramebuffer[K]))for(let j=0;j<S.__webglFramebuffer[K].length;j++)n.deleteFramebuffer(S.__webglFramebuffer[K][j]);else n.deleteFramebuffer(S.__webglFramebuffer[K]);S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer[K])}else{if(Array.isArray(S.__webglFramebuffer))for(let K=0;K<S.__webglFramebuffer.length;K++)n.deleteFramebuffer(S.__webglFramebuffer[K]);else n.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&n.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let K=0;K<S.__webglColorRenderbuffer.length;K++)S.__webglColorRenderbuffer[K]&&n.deleteRenderbuffer(S.__webglColorRenderbuffer[K]);S.__webglDepthRenderbuffer&&n.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let O=L.textures;for(let K=0,j=O.length;K<j;K++){let ae=i.get(O[K]);ae.__webglTexture&&(n.deleteTexture(ae.__webglTexture),o.memory.textures--),i.remove(O[K])}i.remove(L)}let R=0;function I(){R=0}function k(){let L=R;return L>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+r.maxTextures),R+=1,L}function N(L){let S=[];return S.push(L.wrapS),S.push(L.wrapT),S.push(L.wrapR||0),S.push(L.magFilter),S.push(L.minFilter),S.push(L.anisotropy),S.push(L.internalFormat),S.push(L.format),S.push(L.type),S.push(L.generateMipmaps),S.push(L.premultiplyAlpha),S.push(L.flipY),S.push(L.unpackAlignment),S.push(L.colorSpace),S.join()}function U(L,S){let O=i.get(L);if(L.isVideoTexture&&$(L),L.isRenderTargetTexture===!1&&L.version>0&&O.__version!==L.version){let K=L.image;if(K===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(K.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{W(O,L,S);return}}t.bindTexture(n.TEXTURE_2D,O.__webglTexture,n.TEXTURE0+S)}function H(L,S){let O=i.get(L);if(L.version>0&&O.__version!==L.version){W(O,L,S);return}t.bindTexture(n.TEXTURE_2D_ARRAY,O.__webglTexture,n.TEXTURE0+S)}function B(L,S){let O=i.get(L);if(L.version>0&&O.__version!==L.version){W(O,L,S);return}t.bindTexture(n.TEXTURE_3D,O.__webglTexture,n.TEXTURE0+S)}function P(L,S){let O=i.get(L);if(L.version>0&&O.__version!==L.version){G(O,L,S);return}t.bindTexture(n.TEXTURE_CUBE_MAP,O.__webglTexture,n.TEXTURE0+S)}let F={[jt]:n.REPEAT,[qi]:n.CLAMP_TO_EDGE,[sa]:n.MIRRORED_REPEAT},X={[pn]:n.NEAREST,[gu]:n.NEAREST_MIPMAP_NEAREST,[so]:n.NEAREST_MIPMAP_LINEAR,[In]:n.LINEAR,[xa]:n.LINEAR_MIPMAP_NEAREST,[Ii]:n.LINEAR_MIPMAP_LINEAR},q={[e1]:n.NEVER,[o1]:n.ALWAYS,[t1]:n.LESS,[gp]:n.LEQUAL,[n1]:n.EQUAL,[s1]:n.GEQUAL,[i1]:n.GREATER,[r1]:n.NOTEQUAL};function J(L,S){if(S.type===fi&&e.has("OES_texture_float_linear")===!1&&(S.magFilter===In||S.magFilter===xa||S.magFilter===so||S.magFilter===Ii||S.minFilter===In||S.minFilter===xa||S.minFilter===so||S.minFilter===Ii)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(L,n.TEXTURE_WRAP_S,F[S.wrapS]),n.texParameteri(L,n.TEXTURE_WRAP_T,F[S.wrapT]),(L===n.TEXTURE_3D||L===n.TEXTURE_2D_ARRAY)&&n.texParameteri(L,n.TEXTURE_WRAP_R,F[S.wrapR]),n.texParameteri(L,n.TEXTURE_MAG_FILTER,X[S.magFilter]),n.texParameteri(L,n.TEXTURE_MIN_FILTER,X[S.minFilter]),S.compareFunction&&(n.texParameteri(L,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(L,n.TEXTURE_COMPARE_FUNC,q[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===pn||S.minFilter!==so&&S.minFilter!==Ii||S.type===fi&&e.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||i.get(S).__currentAnisotropy){let O=e.get("EXT_texture_filter_anisotropic");n.texParameterf(L,O.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,r.getMaxAnisotropy())),i.get(S).__currentAnisotropy=S.anisotropy}}}function ie(L,S){let O=!1;L.__webglInit===void 0&&(L.__webglInit=!0,S.addEventListener("dispose",A));let K=S.source,j=h.get(K);j===void 0&&(j={},h.set(K,j));let ae=N(S);if(ae!==L.__cacheKey){j[ae]===void 0&&(j[ae]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,O=!0),j[ae].usedTimes++;let xe=j[L.__cacheKey];xe!==void 0&&(j[L.__cacheKey].usedTimes--,xe.usedTimes===0&&T(S)),L.__cacheKey=ae,L.__webglTexture=j[ae].texture}return O}function W(L,S,O){let K=n.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(K=n.TEXTURE_2D_ARRAY),S.isData3DTexture&&(K=n.TEXTURE_3D);let j=ie(L,S),ae=S.source;t.bindTexture(K,L.__webglTexture,n.TEXTURE0+O);let xe=i.get(ae);if(ae.version!==xe.__version||j===!0){t.activeTexture(n.TEXTURE0+O);let be=mt.getPrimaries(mt.workingColorSpace),ke=S.colorSpace===Ir?null:mt.getPrimaries(S.colorSpace),Ve=S.colorSpace===Ir||be===ke?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ve);let fe=x(S.image,!1,r.maxTextureSize);fe=Z(S,fe);let we=s.convert(S.format,S.colorSpace),Fe=s.convert(S.type),He=y(S.internalFormat,we,Fe,S.colorSpace,S.isVideoTexture);J(K,S);let Se,Ke=S.mipmaps,Xe=S.isVideoTexture!==!0,at=xe.__version===void 0||j===!0,te=ae.dataReady,Ie=w(S,fe);if(S.isDepthTexture)He=b(S.format===ya,S.type),at&&(Xe?t.texStorage2D(n.TEXTURE_2D,1,He,fe.width,fe.height):t.texImage2D(n.TEXTURE_2D,0,He,fe.width,fe.height,0,we,Fe,null));else if(S.isDataTexture)if(Ke.length>0){Xe&&at&&t.texStorage2D(n.TEXTURE_2D,Ie,He,Ke[0].width,Ke[0].height);for(let he=0,ve=Ke.length;he<ve;he++)Se=Ke[he],Xe?te&&t.texSubImage2D(n.TEXTURE_2D,he,0,0,Se.width,Se.height,we,Fe,Se.data):t.texImage2D(n.TEXTURE_2D,he,He,Se.width,Se.height,0,we,Fe,Se.data);S.generateMipmaps=!1}else Xe?(at&&t.texStorage2D(n.TEXTURE_2D,Ie,He,fe.width,fe.height),te&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,fe.width,fe.height,we,Fe,fe.data)):t.texImage2D(n.TEXTURE_2D,0,He,fe.width,fe.height,0,we,Fe,fe.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){Xe&&at&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ie,He,Ke[0].width,Ke[0].height,fe.depth);for(let he=0,ve=Ke.length;he<ve;he++)if(Se=Ke[he],S.format!==Ln)if(we!==null)if(Xe){if(te)if(S.layerUpdates.size>0){let Le=Sp(Se.width,Se.height,S.format,S.type);for(let Pe of S.layerUpdates){let tt=Se.data.subarray(Pe*Le/Se.data.BYTES_PER_ELEMENT,(Pe+1)*Le/Se.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,he,0,0,Pe,Se.width,Se.height,1,we,tt)}S.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,he,0,0,0,Se.width,Se.height,fe.depth,we,Se.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,he,He,Se.width,Se.height,fe.depth,0,Se.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Xe?te&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,he,0,0,0,Se.width,Se.height,fe.depth,we,Fe,Se.data):t.texImage3D(n.TEXTURE_2D_ARRAY,he,He,Se.width,Se.height,fe.depth,0,we,Fe,Se.data)}else{Xe&&at&&t.texStorage2D(n.TEXTURE_2D,Ie,He,Ke[0].width,Ke[0].height);for(let he=0,ve=Ke.length;he<ve;he++)Se=Ke[he],S.format!==Ln?we!==null?Xe?te&&t.compressedTexSubImage2D(n.TEXTURE_2D,he,0,0,Se.width,Se.height,we,Se.data):t.compressedTexImage2D(n.TEXTURE_2D,he,He,Se.width,Se.height,0,Se.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Xe?te&&t.texSubImage2D(n.TEXTURE_2D,he,0,0,Se.width,Se.height,we,Fe,Se.data):t.texImage2D(n.TEXTURE_2D,he,He,Se.width,Se.height,0,we,Fe,Se.data)}else if(S.isDataArrayTexture)if(Xe){if(at&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ie,He,fe.width,fe.height,fe.depth),te)if(S.layerUpdates.size>0){let he=Sp(fe.width,fe.height,S.format,S.type);for(let ve of S.layerUpdates){let Le=fe.data.subarray(ve*he/fe.data.BYTES_PER_ELEMENT,(ve+1)*he/fe.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ve,fe.width,fe.height,1,we,Fe,Le)}S.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,fe.width,fe.height,fe.depth,we,Fe,fe.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,He,fe.width,fe.height,fe.depth,0,we,Fe,fe.data);else if(S.isData3DTexture)Xe?(at&&t.texStorage3D(n.TEXTURE_3D,Ie,He,fe.width,fe.height,fe.depth),te&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,fe.width,fe.height,fe.depth,we,Fe,fe.data)):t.texImage3D(n.TEXTURE_3D,0,He,fe.width,fe.height,fe.depth,0,we,Fe,fe.data);else if(S.isFramebufferTexture){if(at)if(Xe)t.texStorage2D(n.TEXTURE_2D,Ie,He,fe.width,fe.height);else{let he=fe.width,ve=fe.height;for(let Le=0;Le<Ie;Le++)t.texImage2D(n.TEXTURE_2D,Le,He,he,ve,0,we,Fe,null),he>>=1,ve>>=1}}else if(Ke.length>0){if(Xe&&at){let he=re(Ke[0]);t.texStorage2D(n.TEXTURE_2D,Ie,He,he.width,he.height)}for(let he=0,ve=Ke.length;he<ve;he++)Se=Ke[he],Xe?te&&t.texSubImage2D(n.TEXTURE_2D,he,0,0,we,Fe,Se):t.texImage2D(n.TEXTURE_2D,he,He,we,Fe,Se);S.generateMipmaps=!1}else if(Xe){if(at){let he=re(fe);t.texStorage2D(n.TEXTURE_2D,Ie,He,he.width,he.height)}te&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,we,Fe,fe)}else t.texImage2D(n.TEXTURE_2D,0,He,we,Fe,fe);m(S)&&p(K),xe.__version=ae.version,S.onUpdate&&S.onUpdate(S)}L.__version=S.version}function G(L,S,O){if(S.image.length!==6)return;let K=ie(L,S),j=S.source;t.bindTexture(n.TEXTURE_CUBE_MAP,L.__webglTexture,n.TEXTURE0+O);let ae=i.get(j);if(j.version!==ae.__version||K===!0){t.activeTexture(n.TEXTURE0+O);let xe=mt.getPrimaries(mt.workingColorSpace),be=S.colorSpace===Ir?null:mt.getPrimaries(S.colorSpace),ke=S.colorSpace===Ir||xe===be?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ke);let Ve=S.isCompressedTexture||S.image[0].isCompressedTexture,fe=S.image[0]&&S.image[0].isDataTexture,we=[];for(let ve=0;ve<6;ve++)!Ve&&!fe?we[ve]=x(S.image[ve],!0,r.maxCubemapSize):we[ve]=fe?S.image[ve].image:S.image[ve],we[ve]=Z(S,we[ve]);let Fe=we[0],He=s.convert(S.format,S.colorSpace),Se=s.convert(S.type),Ke=y(S.internalFormat,He,Se,S.colorSpace),Xe=S.isVideoTexture!==!0,at=ae.__version===void 0||K===!0,te=j.dataReady,Ie=w(S,Fe);J(n.TEXTURE_CUBE_MAP,S);let he;if(Ve){Xe&&at&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Ie,Ke,Fe.width,Fe.height);for(let ve=0;ve<6;ve++){he=we[ve].mipmaps;for(let Le=0;Le<he.length;Le++){let Pe=he[Le];S.format!==Ln?He!==null?Xe?te&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Le,0,0,Pe.width,Pe.height,He,Pe.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Le,Ke,Pe.width,Pe.height,0,Pe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Xe?te&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Le,0,0,Pe.width,Pe.height,He,Se,Pe.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Le,Ke,Pe.width,Pe.height,0,He,Se,Pe.data)}}}else{if(he=S.mipmaps,Xe&&at){he.length>0&&Ie++;let ve=re(we[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Ie,Ke,ve.width,ve.height)}for(let ve=0;ve<6;ve++)if(fe){Xe?te&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,0,0,we[ve].width,we[ve].height,He,Se,we[ve].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,Ke,we[ve].width,we[ve].height,0,He,Se,we[ve].data);for(let Le=0;Le<he.length;Le++){let tt=he[Le].image[ve].image;Xe?te&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Le+1,0,0,tt.width,tt.height,He,Se,tt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Le+1,Ke,tt.width,tt.height,0,He,Se,tt.data)}}else{Xe?te&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,0,0,He,Se,we[ve]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,Ke,He,Se,we[ve]);for(let Le=0;Le<he.length;Le++){let Pe=he[Le];Xe?te&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Le+1,0,0,He,Se,Pe.image[ve]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Le+1,Ke,He,Se,Pe.image[ve])}}}m(S)&&p(n.TEXTURE_CUBE_MAP),ae.__version=j.version,S.onUpdate&&S.onUpdate(S)}L.__version=S.version}function ne(L,S,O,K,j,ae){let xe=s.convert(O.format,O.colorSpace),be=s.convert(O.type),ke=y(O.internalFormat,xe,be,O.colorSpace),Ve=i.get(S),fe=i.get(O);if(fe.__renderTarget=S,!Ve.__hasExternalTextures){let we=Math.max(1,S.width>>ae),Fe=Math.max(1,S.height>>ae);j===n.TEXTURE_3D||j===n.TEXTURE_2D_ARRAY?t.texImage3D(j,ae,ke,we,Fe,S.depth,0,xe,be,null):t.texImage2D(j,ae,ke,we,Fe,0,xe,be,null)}t.bindFramebuffer(n.FRAMEBUFFER,L),le(S)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,K,j,fe.__webglTexture,0,Q(S)):(j===n.TEXTURE_2D||j>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,K,j,fe.__webglTexture,ae),t.bindFramebuffer(n.FRAMEBUFFER,null)}function ee(L,S,O){if(n.bindRenderbuffer(n.RENDERBUFFER,L),S.depthBuffer){let K=S.depthTexture,j=K&&K.isDepthTexture?K.type:null,ae=b(S.stencilBuffer,j),xe=S.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,be=Q(S);le(S)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,be,ae,S.width,S.height):O?n.renderbufferStorageMultisample(n.RENDERBUFFER,be,ae,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,ae,S.width,S.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,xe,n.RENDERBUFFER,L)}else{let K=S.textures;for(let j=0;j<K.length;j++){let ae=K[j],xe=s.convert(ae.format,ae.colorSpace),be=s.convert(ae.type),ke=y(ae.internalFormat,xe,be,ae.colorSpace),Ve=Q(S);O&&le(S)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ve,ke,S.width,S.height):le(S)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ve,ke,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,ke,S.width,S.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function ge(L,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,L),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let K=i.get(S.depthTexture);K.__renderTarget=S,(!K.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),U(S.depthTexture,0);let j=K.__webglTexture,ae=Q(S);if(S.depthTexture.format===oa)le(S)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,j,0,ae):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,j,0);else if(S.depthTexture.format===ya)le(S)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,j,0,ae):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,j,0);else throw new Error("Unknown depthTexture format")}function Re(L){let S=i.get(L),O=L.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==L.depthTexture){let K=L.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),K){let j=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,K.removeEventListener("dispose",j)};K.addEventListener("dispose",j),S.__depthDisposeCallback=j}S.__boundDepthTexture=K}if(L.depthTexture&&!S.__autoAllocateDepthBuffer){if(O)throw new Error("target.depthTexture not supported in Cube render targets");ge(S.__webglFramebuffer,L)}else if(O){S.__webglDepthbuffer=[];for(let K=0;K<6;K++)if(t.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer[K]),S.__webglDepthbuffer[K]===void 0)S.__webglDepthbuffer[K]=n.createRenderbuffer(),ee(S.__webglDepthbuffer[K],L,!1);else{let j=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ae=S.__webglDepthbuffer[K];n.bindRenderbuffer(n.RENDERBUFFER,ae),n.framebufferRenderbuffer(n.FRAMEBUFFER,j,n.RENDERBUFFER,ae)}}else if(t.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=n.createRenderbuffer(),ee(S.__webglDepthbuffer,L,!1);else{let K=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,j=S.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,j),n.framebufferRenderbuffer(n.FRAMEBUFFER,K,n.RENDERBUFFER,j)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function _e(L,S,O){let K=i.get(L);S!==void 0&&ne(K.__webglFramebuffer,L,L.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),O!==void 0&&Re(L)}function Ce(L){let S=L.texture,O=i.get(L),K=i.get(S);L.addEventListener("dispose",M);let j=L.textures,ae=L.isWebGLCubeRenderTarget===!0,xe=j.length>1;if(xe||(K.__webglTexture===void 0&&(K.__webglTexture=n.createTexture()),K.__version=S.version,o.memory.textures++),ae){O.__webglFramebuffer=[];for(let be=0;be<6;be++)if(S.mipmaps&&S.mipmaps.length>0){O.__webglFramebuffer[be]=[];for(let ke=0;ke<S.mipmaps.length;ke++)O.__webglFramebuffer[be][ke]=n.createFramebuffer()}else O.__webglFramebuffer[be]=n.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){O.__webglFramebuffer=[];for(let be=0;be<S.mipmaps.length;be++)O.__webglFramebuffer[be]=n.createFramebuffer()}else O.__webglFramebuffer=n.createFramebuffer();if(xe)for(let be=0,ke=j.length;be<ke;be++){let Ve=i.get(j[be]);Ve.__webglTexture===void 0&&(Ve.__webglTexture=n.createTexture(),o.memory.textures++)}if(L.samples>0&&le(L)===!1){O.__webglMultisampledFramebuffer=n.createFramebuffer(),O.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let be=0;be<j.length;be++){let ke=j[be];O.__webglColorRenderbuffer[be]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,O.__webglColorRenderbuffer[be]);let Ve=s.convert(ke.format,ke.colorSpace),fe=s.convert(ke.type),we=y(ke.internalFormat,Ve,fe,ke.colorSpace,L.isXRRenderTarget===!0),Fe=Q(L);n.renderbufferStorageMultisample(n.RENDERBUFFER,Fe,we,L.width,L.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+be,n.RENDERBUFFER,O.__webglColorRenderbuffer[be])}n.bindRenderbuffer(n.RENDERBUFFER,null),L.depthBuffer&&(O.__webglDepthRenderbuffer=n.createRenderbuffer(),ee(O.__webglDepthRenderbuffer,L,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ae){t.bindTexture(n.TEXTURE_CUBE_MAP,K.__webglTexture),J(n.TEXTURE_CUBE_MAP,S);for(let be=0;be<6;be++)if(S.mipmaps&&S.mipmaps.length>0)for(let ke=0;ke<S.mipmaps.length;ke++)ne(O.__webglFramebuffer[be][ke],L,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+be,ke);else ne(O.__webglFramebuffer[be],L,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+be,0);m(S)&&p(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(xe){for(let be=0,ke=j.length;be<ke;be++){let Ve=j[be],fe=i.get(Ve);t.bindTexture(n.TEXTURE_2D,fe.__webglTexture),J(n.TEXTURE_2D,Ve),ne(O.__webglFramebuffer,L,Ve,n.COLOR_ATTACHMENT0+be,n.TEXTURE_2D,0),m(Ve)&&p(n.TEXTURE_2D)}t.unbindTexture()}else{let be=n.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(be=L.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(be,K.__webglTexture),J(be,S),S.mipmaps&&S.mipmaps.length>0)for(let ke=0;ke<S.mipmaps.length;ke++)ne(O.__webglFramebuffer[ke],L,S,n.COLOR_ATTACHMENT0,be,ke);else ne(O.__webglFramebuffer,L,S,n.COLOR_ATTACHMENT0,be,0);m(S)&&p(be),t.unbindTexture()}L.depthBuffer&&Re(L)}function Ae(L){let S=L.textures;for(let O=0,K=S.length;O<K;O++){let j=S[O];if(m(j)){let ae=v(L),xe=i.get(j).__webglTexture;t.bindTexture(ae,xe),p(ae),t.unbindTexture()}}}let V=[],C=[];function ce(L){if(L.samples>0){if(le(L)===!1){let S=L.textures,O=L.width,K=L.height,j=n.COLOR_BUFFER_BIT,ae=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,xe=i.get(L),be=S.length>1;if(be)for(let ke=0;ke<S.length;ke++)t.bindFramebuffer(n.FRAMEBUFFER,xe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ke,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,xe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ke,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,xe.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,xe.__webglFramebuffer);for(let ke=0;ke<S.length;ke++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(j|=n.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(j|=n.STENCIL_BUFFER_BIT)),be){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,xe.__webglColorRenderbuffer[ke]);let Ve=i.get(S[ke]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Ve,0)}n.blitFramebuffer(0,0,O,K,0,0,O,K,j,n.NEAREST),l===!0&&(V.length=0,C.length=0,V.push(n.COLOR_ATTACHMENT0+ke),L.depthBuffer&&L.resolveDepthBuffer===!1&&(V.push(ae),C.push(ae),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,C)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,V))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),be)for(let ke=0;ke<S.length;ke++){t.bindFramebuffer(n.FRAMEBUFFER,xe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ke,n.RENDERBUFFER,xe.__webglColorRenderbuffer[ke]);let Ve=i.get(S[ke]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,xe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ke,n.TEXTURE_2D,Ve,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,xe.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.resolveDepthBuffer===!1&&l){let S=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[S])}}}function Q(L){return Math.min(r.maxSamples,L.samples)}function le(L){let S=i.get(L);return L.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function $(L){let S=o.render.frame;d.get(L)!==S&&(d.set(L,S),L.update())}function Z(L,S){let O=L.colorSpace,K=L.format,j=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||O!==mn&&O!==Ir&&(mt.getTransfer(O)===Rt?(K!==Ln||j!==er)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",O)),S}function re(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(c.width=L.naturalWidth||L.width,c.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(c.width=L.displayWidth,c.height=L.displayHeight):(c.width=L.width,c.height=L.height),c}this.allocateTextureUnit=k,this.resetTextureUnits=I,this.setTexture2D=U,this.setTexture2DArray=H,this.setTexture3D=B,this.setTextureCube=P,this.rebindTextures=_e,this.setupRenderTarget=Ce,this.updateRenderTargetMipmap=Ae,this.updateMultisampleRenderTarget=ce,this.setupDepthRenderbuffer=Re,this.setupFrameBufferTexture=ne,this.useMultisampledRTT=le}function cS(n,e){function t(i,r=Ir){let s,o=mt.getTransfer(r);if(i===er)return n.UNSIGNED_BYTE;if(i===vu)return n.UNSIGNED_SHORT_4_4_4_4;if(i===bu)return n.UNSIGNED_SHORT_5_5_5_1;if(i===lp)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===op)return n.BYTE;if(i===ap)return n.SHORT;if(i===va)return n.UNSIGNED_SHORT;if(i===xu)return n.INT;if(i===fs)return n.UNSIGNED_INT;if(i===fi)return n.FLOAT;if(i===kr)return n.HALF_FLOAT;if(i===cp)return n.ALPHA;if(i===dp)return n.RGB;if(i===Ln)return n.RGBA;if(i===up)return n.LUMINANCE;if(i===hp)return n.LUMINANCE_ALPHA;if(i===oa)return n.DEPTH_COMPONENT;if(i===ya)return n.DEPTH_STENCIL;if(i===yu)return n.RED;if(i===_u)return n.RED_INTEGER;if(i===fp)return n.RG;if(i===wu)return n.RG_INTEGER;if(i===Mu)return n.RGBA_INTEGER;if(i===nc||i===ic||i===rc||i===sc)if(o===Rt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===nc)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ic)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===rc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===sc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===nc)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ic)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===rc)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===sc)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Su||i===Tu||i===Au||i===Eu)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Su)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Tu)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Au)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Eu)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Ru||i===Cu||i===ku)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Ru||i===Cu)return o===Rt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===ku)return o===Rt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Iu||i===Pu||i===Lu||i===Du||i===Nu||i===Bu||i===Uu||i===Fu||i===Ou||i===zu||i===Hu||i===Gu||i===Vu||i===Wu)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Iu)return o===Rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Pu)return o===Rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Lu)return o===Rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Du)return o===Rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Nu)return o===Rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Bu)return o===Rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Uu)return o===Rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Fu)return o===Rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Ou)return o===Rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===zu)return o===Rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Hu)return o===Rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Gu)return o===Rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Vu)return o===Rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Wu)return o===Rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===oc||i===qu||i===Xu)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===oc)return o===Rt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===qu)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Xu)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===pp||i===$u||i===Yu||i===Ku)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===oc)return s.COMPRESSED_RED_RGTC1_EXT;if(i===$u)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Yu)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Ku)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===ba?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var dS=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,uS=`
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

}`,Up=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,i){if(this.texture===null){let r=new Vt,s=e.properties.get(r);s.__webglTexture=t.texture,(t.depthNear!==i.depthNear||t.depthFar!==i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Qt({vertexShader:dS,fragmentShader:uS,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new it(new on(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Fp=class extends _r{constructor(e,t){super();let i=this,r=null,s=1,o=null,a="local-floor",l=1,c=null,d=null,u=null,h=null,f=null,g=null,x=new Up,m=t.getContextAttributes(),p=null,v=null,y=[],b=[],w=new ye,A=null,M=new Yt;M.viewport=new yt;let E=new Yt;E.viewport=new yt;let T=[M,E],_=new ou,R=null,I=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(W){let G=y[W];return G===void 0&&(G=new ca,y[W]=G),G.getTargetRaySpace()},this.getControllerGrip=function(W){let G=y[W];return G===void 0&&(G=new ca,y[W]=G),G.getGripSpace()},this.getHand=function(W){let G=y[W];return G===void 0&&(G=new ca,y[W]=G),G.getHandSpace()};function k(W){let G=b.indexOf(W.inputSource);if(G===-1)return;let ne=y[G];ne!==void 0&&(ne.update(W.inputSource,W.frame,c||o),ne.dispatchEvent({type:W.type,data:W.inputSource}))}function N(){r.removeEventListener("select",k),r.removeEventListener("selectstart",k),r.removeEventListener("selectend",k),r.removeEventListener("squeeze",k),r.removeEventListener("squeezestart",k),r.removeEventListener("squeezeend",k),r.removeEventListener("end",N),r.removeEventListener("inputsourceschange",U);for(let W=0;W<y.length;W++){let G=b[W];G!==null&&(b[W]=null,y[W].disconnect(G))}R=null,I=null,x.reset(),e.setRenderTarget(p),f=null,h=null,u=null,r=null,v=null,ie.stop(),i.isPresenting=!1,e.setPixelRatio(A),e.setSize(w.width,w.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(W){s=W,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(W){a=W,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(W){c=W},this.getBaseLayer=function(){return h!==null?h:f},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(W){if(r=W,r!==null){if(p=e.getRenderTarget(),r.addEventListener("select",k),r.addEventListener("selectstart",k),r.addEventListener("selectend",k),r.addEventListener("squeeze",k),r.addEventListener("squeezestart",k),r.addEventListener("squeezeend",k),r.addEventListener("end",N),r.addEventListener("inputsourceschange",U),m.xrCompatible!==!0&&await t.makeXRCompatible(),A=e.getPixelRatio(),e.getSize(w),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let ne=null,ee=null,ge=null;m.depth&&(ge=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ne=m.stencil?ya:oa,ee=m.stencil?ba:fs);let Re={colorFormat:t.RGBA8,depthFormat:ge,scaleFactor:s};u=new XRWebGLBinding(r,t),h=u.createProjectionLayer(Re),r.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),v=new zn(h.textureWidth,h.textureHeight,{format:Ln,type:er,depthTexture:new Js(h.textureWidth,h.textureHeight,ee,void 0,void 0,void 0,void 0,void 0,void 0,ne),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1})}else{let ne={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(r,t,ne),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),v=new zn(f.framebufferWidth,f.framebufferHeight,{format:Ln,type:er,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await r.requestReferenceSpace(a),ie.setContext(r),ie.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function U(W){for(let G=0;G<W.removed.length;G++){let ne=W.removed[G],ee=b.indexOf(ne);ee>=0&&(b[ee]=null,y[ee].disconnect(ne))}for(let G=0;G<W.added.length;G++){let ne=W.added[G],ee=b.indexOf(ne);if(ee===-1){for(let Re=0;Re<y.length;Re++)if(Re>=b.length){b.push(ne),ee=Re;break}else if(b[Re]===null){b[Re]=ne,ee=Re;break}if(ee===-1)break}let ge=y[ee];ge&&ge.connect(ne)}}let H=new z,B=new z;function P(W,G,ne){H.setFromMatrixPosition(G.matrixWorld),B.setFromMatrixPosition(ne.matrixWorld);let ee=H.distanceTo(B),ge=G.projectionMatrix.elements,Re=ne.projectionMatrix.elements,_e=ge[14]/(ge[10]-1),Ce=ge[14]/(ge[10]+1),Ae=(ge[9]+1)/ge[5],V=(ge[9]-1)/ge[5],C=(ge[8]-1)/ge[0],ce=(Re[8]+1)/Re[0],Q=_e*C,le=_e*ce,$=ee/(-C+ce),Z=$*-C;if(G.matrixWorld.decompose(W.position,W.quaternion,W.scale),W.translateX(Z),W.translateZ($),W.matrixWorld.compose(W.position,W.quaternion,W.scale),W.matrixWorldInverse.copy(W.matrixWorld).invert(),ge[10]===-1)W.projectionMatrix.copy(G.projectionMatrix),W.projectionMatrixInverse.copy(G.projectionMatrixInverse);else{let re=_e+$,L=Ce+$,S=Q-Z,O=le+(ee-Z),K=Ae*Ce/L*re,j=V*Ce/L*re;W.projectionMatrix.makePerspective(S,O,K,j,re,L),W.projectionMatrixInverse.copy(W.projectionMatrix).invert()}}function F(W,G){G===null?W.matrixWorld.copy(W.matrix):W.matrixWorld.multiplyMatrices(G.matrixWorld,W.matrix),W.matrixWorldInverse.copy(W.matrixWorld).invert()}this.updateCamera=function(W){if(r===null)return;let G=W.near,ne=W.far;x.texture!==null&&(x.depthNear>0&&(G=x.depthNear),x.depthFar>0&&(ne=x.depthFar)),_.near=E.near=M.near=G,_.far=E.far=M.far=ne,(R!==_.near||I!==_.far)&&(r.updateRenderState({depthNear:_.near,depthFar:_.far}),R=_.near,I=_.far),M.layers.mask=W.layers.mask|2,E.layers.mask=W.layers.mask|4,_.layers.mask=M.layers.mask|E.layers.mask;let ee=W.parent,ge=_.cameras;F(_,ee);for(let Re=0;Re<ge.length;Re++)F(ge[Re],ee);ge.length===2?P(_,M,E):_.projectionMatrix.copy(M.projectionMatrix),X(W,_,ee)};function X(W,G,ne){ne===null?W.matrix.copy(G.matrixWorld):(W.matrix.copy(ne.matrixWorld),W.matrix.invert(),W.matrix.multiply(G.matrixWorld)),W.matrix.decompose(W.position,W.quaternion,W.scale),W.updateMatrixWorld(!0),W.projectionMatrix.copy(G.projectionMatrix),W.projectionMatrixInverse.copy(G.projectionMatrixInverse),W.isPerspectiveCamera&&(W.fov=qs*2*Math.atan(1/W.projectionMatrix.elements[5]),W.zoom=1)}this.getCamera=function(){return _},this.getFoveation=function(){if(!(h===null&&f===null))return l},this.setFoveation=function(W){l=W,h!==null&&(h.fixedFoveation=W),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=W)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(_)};let q=null;function J(W,G){if(d=G.getViewerPose(c||o),g=G,d!==null){let ne=d.views;f!==null&&(e.setRenderTargetFramebuffer(v,f.framebuffer),e.setRenderTarget(v));let ee=!1;ne.length!==_.cameras.length&&(_.cameras.length=0,ee=!0);for(let _e=0;_e<ne.length;_e++){let Ce=ne[_e],Ae=null;if(f!==null)Ae=f.getViewport(Ce);else{let C=u.getViewSubImage(h,Ce);Ae=C.viewport,_e===0&&(e.setRenderTargetTextures(v,C.colorTexture,C.depthStencilTexture),e.setRenderTarget(v))}let V=T[_e];V===void 0&&(V=new Yt,V.layers.enable(_e),V.viewport=new yt,T[_e]=V),V.matrix.fromArray(Ce.transform.matrix),V.matrix.decompose(V.position,V.quaternion,V.scale),V.projectionMatrix.fromArray(Ce.projectionMatrix),V.projectionMatrixInverse.copy(V.projectionMatrix).invert(),V.viewport.set(Ae.x,Ae.y,Ae.width,Ae.height),_e===0&&(_.matrix.copy(V.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale)),ee===!0&&_.cameras.push(V)}let ge=r.enabledFeatures;if(ge&&ge.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&u){let _e=u.getDepthInformation(ne[0]);_e&&_e.isValid&&_e.texture&&x.init(e,_e,r.renderState)}}for(let ne=0;ne<y.length;ne++){let ee=b[ne],ge=y[ne];ee!==null&&ge!==void 0&&ge.update(ee,G,c||o)}q&&q(W,G),G.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:G}),g=null}let ie=new G1;ie.setAnimationLoop(J),this.setAnimationLoop=function(W){q=W},this.dispose=function(){}}},lo=new Gn,hS=new st;function fS(n,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,yp(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function r(m,p,v,y,b){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(m,p):p.isMeshToonMaterial?(s(m,p),u(m,p)):p.isMeshPhongMaterial?(s(m,p),d(m,p)):p.isMeshStandardMaterial?(s(m,p),h(m,p),p.isMeshPhysicalMaterial&&f(m,p,b)):p.isMeshMatcapMaterial?(s(m,p),g(m,p)):p.isMeshDepthMaterial?s(m,p):p.isMeshDistanceMaterial?(s(m,p),x(m,p)):p.isMeshNormalMaterial?s(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,v,y):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===vn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===vn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let v=e.get(p),y=v.envMap,b=v.envMapRotation;y&&(m.envMap.value=y,lo.copy(b),lo.x*=-1,lo.y*=-1,lo.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(lo.y*=-1,lo.z*=-1),m.envMapRotation.value.setFromMatrix4(hS.makeRotationFromEuler(lo)),m.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,v,y){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*v,m.scale.value=y*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function d(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function h(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,v){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===vn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){let v=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function pS(n,e,t,i){let r={},s={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(v,y){let b=y.program;i.uniformBlockBinding(v,b)}function c(v,y){let b=r[v.id];b===void 0&&(g(v),b=d(v),r[v.id]=b,v.addEventListener("dispose",m));let w=y.program;i.updateUBOMapping(v,w);let A=e.render.frame;s[v.id]!==A&&(h(v),s[v.id]=A)}function d(v){let y=u();v.__bindingPointIndex=y;let b=n.createBuffer(),w=v.__size,A=v.usage;return n.bindBuffer(n.UNIFORM_BUFFER,b),n.bufferData(n.UNIFORM_BUFFER,w,A),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,y,b),b}function u(){for(let v=0;v<a;v++)if(o.indexOf(v)===-1)return o.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(v){let y=r[v.id],b=v.uniforms,w=v.__cache;n.bindBuffer(n.UNIFORM_BUFFER,y);for(let A=0,M=b.length;A<M;A++){let E=Array.isArray(b[A])?b[A]:[b[A]];for(let T=0,_=E.length;T<_;T++){let R=E[T];if(f(R,A,T,w)===!0){let I=R.__offset,k=Array.isArray(R.value)?R.value:[R.value],N=0;for(let U=0;U<k.length;U++){let H=k[U],B=x(H);typeof H=="number"||typeof H=="boolean"?(R.__data[0]=H,n.bufferSubData(n.UNIFORM_BUFFER,I+N,R.__data)):H.isMatrix3?(R.__data[0]=H.elements[0],R.__data[1]=H.elements[1],R.__data[2]=H.elements[2],R.__data[3]=0,R.__data[4]=H.elements[3],R.__data[5]=H.elements[4],R.__data[6]=H.elements[5],R.__data[7]=0,R.__data[8]=H.elements[6],R.__data[9]=H.elements[7],R.__data[10]=H.elements[8],R.__data[11]=0):(H.toArray(R.__data,N),N+=B.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,I,R.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(v,y,b,w){let A=v.value,M=y+"_"+b;if(w[M]===void 0)return typeof A=="number"||typeof A=="boolean"?w[M]=A:w[M]=A.clone(),!0;{let E=w[M];if(typeof A=="number"||typeof A=="boolean"){if(E!==A)return w[M]=A,!0}else if(E.equals(A)===!1)return E.copy(A),!0}return!1}function g(v){let y=v.uniforms,b=0,w=16;for(let M=0,E=y.length;M<E;M++){let T=Array.isArray(y[M])?y[M]:[y[M]];for(let _=0,R=T.length;_<R;_++){let I=T[_],k=Array.isArray(I.value)?I.value:[I.value];for(let N=0,U=k.length;N<U;N++){let H=k[N],B=x(H),P=b%w,F=P%B.boundary,X=P+F;b+=F,X!==0&&w-X<B.storage&&(b+=w-X),I.__data=new Float32Array(B.storage/Float32Array.BYTES_PER_ELEMENT),I.__offset=b,b+=B.storage}}}let A=b%w;return A>0&&(b+=w-A),v.__size=b,v.__cache={},this}function x(v){let y={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(y.boundary=4,y.storage=4):v.isVector2?(y.boundary=8,y.storage=8):v.isVector3||v.isColor?(y.boundary=16,y.storage=12):v.isVector4?(y.boundary=16,y.storage=16):v.isMatrix3?(y.boundary=48,y.storage=48):v.isMatrix4?(y.boundary=64,y.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),y}function m(v){let y=v.target;y.removeEventListener("dispose",m);let b=o.indexOf(y.__bindingPointIndex);o.splice(b,1),n.deleteBuffer(r[y.id]),delete r[y.id],delete s[y.id]}function p(){for(let v in r)n.deleteBuffer(r[v]);o=[],r={},s={}}return{bind:l,update:c,dispose:p}}var Aa=class{constructor(e={}){let{canvas:t=a1(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:h=!1}=e;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=o;let g=new Uint32Array(4),x=new Int32Array(4),m=null,p=null,v=[],y=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Cr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let b=this,w=!1;this._outputColorSpace=ft;let A=0,M=0,E=null,T=-1,_=null,R=new yt,I=new yt,k=null,N=new qe(0),U=0,H=t.width,B=t.height,P=1,F=null,X=null,q=new yt(0,0,H,B),J=new yt(0,0,H,B),ie=!1,W=new ua,G=!1,ne=!1,ee=new st,ge=new st,Re=new z,_e=new yt,Ce={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ae=!1;function V(){return E===null?P:1}let C=i;function ce(D,se){return t.getContext(D,se)}try{let D={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:d,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"175"}`),t.addEventListener("webglcontextlost",ve,!1),t.addEventListener("webglcontextrestored",Le,!1),t.addEventListener("webglcontextcreationerror",Pe,!1),C===null){let se="webgl2";if(C=ce(se,D),C===null)throw ce(se)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(D){throw console.error("THREE.WebGLRenderer: "+D.message),D}let Q,le,$,Z,re,L,S,O,K,j,ae,xe,be,ke,Ve,fe,we,Fe,He,Se,Ke,Xe,at,te;function Ie(){Q=new PM(C),Q.init(),Xe=new cS(C,Q),le=new TM(C,Q,e,Xe),$=new aS(C,Q),le.reverseDepthBuffer&&h&&$.buffers.depth.setReversed(!0),Z=new NM(C),re=new Y3,L=new lS(C,Q,$,re,le,Xe,Z),S=new EM(b),O=new IM(b),K=new H2(C),at=new MM(C,K),j=new LM(C,K,Z,at),ae=new UM(C,j,K,Z),He=new BM(C,le,L),fe=new AM(re),xe=new $3(b,S,O,Q,le,at,fe),be=new fS(b,re),ke=new Z3,Ve=new nS(Q),Fe=new wM(b,S,O,$,ae,f,l),we=new sS(b,ae,le),te=new pS(C,Z,le,$),Se=new SM(C,Q,Z),Ke=new DM(C,Q,Z),Z.programs=xe.programs,b.capabilities=le,b.extensions=Q,b.properties=re,b.renderLists=ke,b.shadowMap=we,b.state=$,b.info=Z}Ie();let he=new Fp(b,C);this.xr=he,this.getContext=function(){return C},this.getContextAttributes=function(){return C.getContextAttributes()},this.forceContextLoss=function(){let D=Q.get("WEBGL_lose_context");D&&D.loseContext()},this.forceContextRestore=function(){let D=Q.get("WEBGL_lose_context");D&&D.restoreContext()},this.getPixelRatio=function(){return P},this.setPixelRatio=function(D){D!==void 0&&(P=D,this.setSize(H,B,!1))},this.getSize=function(D){return D.set(H,B)},this.setSize=function(D,se,de=!0){if(he.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}H=D,B=se,t.width=Math.floor(D*P),t.height=Math.floor(se*P),de===!0&&(t.style.width=D+"px",t.style.height=se+"px"),this.setViewport(0,0,D,se)},this.getDrawingBufferSize=function(D){return D.set(H*P,B*P).floor()},this.setDrawingBufferSize=function(D,se,de){H=D,B=se,P=de,t.width=Math.floor(D*de),t.height=Math.floor(se*de),this.setViewport(0,0,D,se)},this.getCurrentViewport=function(D){return D.copy(R)},this.getViewport=function(D){return D.copy(q)},this.setViewport=function(D,se,de,ue){D.isVector4?q.set(D.x,D.y,D.z,D.w):q.set(D,se,de,ue),$.viewport(R.copy(q).multiplyScalar(P).round())},this.getScissor=function(D){return D.copy(J)},this.setScissor=function(D,se,de,ue){D.isVector4?J.set(D.x,D.y,D.z,D.w):J.set(D,se,de,ue),$.scissor(I.copy(J).multiplyScalar(P).round())},this.getScissorTest=function(){return ie},this.setScissorTest=function(D){$.setScissorTest(ie=D)},this.setOpaqueSort=function(D){F=D},this.setTransparentSort=function(D){X=D},this.getClearColor=function(D){return D.copy(Fe.getClearColor())},this.setClearColor=function(){Fe.setClearColor(...arguments)},this.getClearAlpha=function(){return Fe.getClearAlpha()},this.setClearAlpha=function(){Fe.setClearAlpha(...arguments)},this.clear=function(D=!0,se=!0,de=!0){let ue=0;if(D){let oe=!1;if(E!==null){let Te=E.texture.format;oe=Te===Mu||Te===wu||Te===_u}if(oe){let Te=E.texture.type,De=Te===er||Te===fs||Te===va||Te===ba||Te===vu||Te===bu,Oe=Fe.getClearColor(),ze=Fe.getClearAlpha(),et=Oe.r,nt=Oe.g,Ze=Oe.b;De?(g[0]=et,g[1]=nt,g[2]=Ze,g[3]=ze,C.clearBufferuiv(C.COLOR,0,g)):(x[0]=et,x[1]=nt,x[2]=Ze,x[3]=ze,C.clearBufferiv(C.COLOR,0,x))}else ue|=C.COLOR_BUFFER_BIT}se&&(ue|=C.DEPTH_BUFFER_BIT),de&&(ue|=C.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),C.clear(ue)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ve,!1),t.removeEventListener("webglcontextrestored",Le,!1),t.removeEventListener("webglcontextcreationerror",Pe,!1),Fe.dispose(),ke.dispose(),Ve.dispose(),re.dispose(),S.dispose(),O.dispose(),ae.dispose(),at.dispose(),te.dispose(),xe.dispose(),he.dispose(),he.removeEventListener("sessionstart",rt),he.removeEventListener("sessionend",Dt),Y.stop()};function ve(D){D.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),w=!0}function Le(){console.log("THREE.WebGLRenderer: Context Restored."),w=!1;let D=Z.autoReset,se=we.enabled,de=we.autoUpdate,ue=we.needsUpdate,oe=we.type;Ie(),Z.autoReset=D,we.enabled=se,we.autoUpdate=de,we.needsUpdate=ue,we.type=oe}function Pe(D){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",D.statusMessage)}function tt(D){let se=D.target;se.removeEventListener("dispose",tt),At(se)}function At(D){me(D),re.remove(D)}function me(D){let se=re.get(D).programs;se!==void 0&&(se.forEach(function(de){xe.releaseProgram(de)}),D.isShaderMaterial&&xe.releaseShaderCache(D))}this.renderBufferDirect=function(D,se,de,ue,oe,Te){se===null&&(se=Ce);let De=oe.isMesh&&oe.matrixWorld.determinant()<0,Oe=Fn(D,se,de,ue,oe);$.setMaterial(ue,De);let ze=de.index,et=1;if(ue.wireframe===!0){if(ze=j.getWireframeAttribute(de),ze===void 0)return;et=2}let nt=de.drawRange,Ze=de.attributes.position,vt=nt.start*et,St=(nt.start+nt.count)*et;Te!==null&&(vt=Math.max(vt,Te.start*et),St=Math.min(St,(Te.start+Te.count)*et)),ze!==null?(vt=Math.max(vt,0),St=Math.min(St,ze.count)):Ze!=null&&(vt=Math.max(vt,0),St=Math.min(St,Ze.count));let Xt=St-vt;if(Xt<0||Xt===1/0)return;at.setup(oe,ue,Oe,de,ze);let Ft,bt=Se;if(ze!==null&&(Ft=K.get(ze),bt=Ke,bt.setIndex(Ft)),oe.isMesh)ue.wireframe===!0?($.setLineWidth(ue.wireframeLinewidth*V()),bt.setMode(C.LINES)):bt.setMode(C.TRIANGLES);else if(oe.isLine){let je=ue.linewidth;je===void 0&&(je=1),$.setLineWidth(je*V()),oe.isLineSegments?bt.setMode(C.LINES):oe.isLineLoop?bt.setMode(C.LINE_LOOP):bt.setMode(C.LINE_STRIP)}else oe.isPoints?bt.setMode(C.POINTS):oe.isSprite&&bt.setMode(C.TRIANGLES);if(oe.isBatchedMesh)if(oe._multiDrawInstances!==null)lc("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),bt.renderMultiDrawInstances(oe._multiDrawStarts,oe._multiDrawCounts,oe._multiDrawCount,oe._multiDrawInstances);else if(Q.get("WEBGL_multi_draw"))bt.renderMultiDraw(oe._multiDrawStarts,oe._multiDrawCounts,oe._multiDrawCount);else{let je=oe._multiDrawStarts,fn=oe._multiDrawCounts,Tt=oe._multiDrawCount,Mi=ze?K.get(ze).bytesPerElement:1,Fo=re.get(ue).currentProgram.getUniforms();for(let Kn=0;Kn<Tt;Kn++)Fo.setValue(C,"_gl_DrawID",Kn),bt.render(je[Kn]/Mi,fn[Kn])}else if(oe.isInstancedMesh)bt.renderInstances(vt,Xt,oe.count);else if(de.isInstancedBufferGeometry){let je=de._maxInstanceCount!==void 0?de._maxInstanceCount:1/0,fn=Math.min(de.instanceCount,je);bt.renderInstances(vt,Xt,fn)}else bt.render(vt,Xt)};function Me(D,se,de){D.transparent===!0&&D.side===Pt&&D.forceSinglePass===!1?(D.side=vn,D.needsUpdate=!0,ht(D,se,de),D.side=Ri,D.needsUpdate=!0,ht(D,se,de),D.side=Pt):ht(D,se,de)}this.compile=function(D,se,de=null){de===null&&(de=D),p=Ve.get(de),p.init(se),y.push(p),de.traverseVisible(function(oe){oe.isLight&&oe.layers.test(se.layers)&&(p.pushLight(oe),oe.castShadow&&p.pushShadow(oe))}),D!==de&&D.traverseVisible(function(oe){oe.isLight&&oe.layers.test(se.layers)&&(p.pushLight(oe),oe.castShadow&&p.pushShadow(oe))}),p.setupLights();let ue=new Set;return D.traverse(function(oe){if(!(oe.isMesh||oe.isPoints||oe.isLine||oe.isSprite))return;let Te=oe.material;if(Te)if(Array.isArray(Te))for(let De=0;De<Te.length;De++){let Oe=Te[De];Me(Oe,de,oe),ue.add(Oe)}else Me(Te,de,oe),ue.add(Te)}),p=y.pop(),ue},this.compileAsync=function(D,se,de=null){let ue=this.compile(D,se,de);return new Promise(oe=>{function Te(){if(ue.forEach(function(De){re.get(De).currentProgram.isReady()&&ue.delete(De)}),ue.size===0){oe(D);return}setTimeout(Te,10)}Q.get("KHR_parallel_shader_compile")!==null?Te():setTimeout(Te,10)})};let Be=null;function lt(D){Be&&Be(D)}function rt(){Y.stop()}function Dt(){Y.start()}let Y=new G1;Y.setAnimationLoop(lt),typeof self<"u"&&Y.setContext(self),this.setAnimationLoop=function(D){Be=D,he.setAnimationLoop(D),D===null?Y.stop():Y.start()},he.addEventListener("sessionstart",rt),he.addEventListener("sessionend",Dt),this.render=function(D,se){if(se!==void 0&&se.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;if(D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),se.parent===null&&se.matrixWorldAutoUpdate===!0&&se.updateMatrixWorld(),he.enabled===!0&&he.isPresenting===!0&&(he.cameraAutoUpdate===!0&&he.updateCamera(se),se=he.getCamera()),D.isScene===!0&&D.onBeforeRender(b,D,se,E),p=Ve.get(D,y.length),p.init(se),y.push(p),ge.multiplyMatrices(se.projectionMatrix,se.matrixWorldInverse),W.setFromProjectionMatrix(ge),ne=this.localClippingEnabled,G=fe.init(this.clippingPlanes,ne),m=ke.get(D,v.length),m.init(),v.push(m),he.enabled===!0&&he.isPresenting===!0){let Te=b.xr.getDepthSensingMesh();Te!==null&&pe(Te,se,-1/0,b.sortObjects)}pe(D,se,0,b.sortObjects),m.finish(),b.sortObjects===!0&&m.sort(F,X),Ae=he.enabled===!1||he.isPresenting===!1||he.hasDepthSensing()===!1,Ae&&Fe.addToRenderList(m,D),this.info.render.frame++,G===!0&&fe.beginShadows();let de=p.state.shadowsArray;we.render(de,D,se),G===!0&&fe.endShadows(),this.info.autoReset===!0&&this.info.reset();let ue=m.opaque,oe=m.transmissive;if(p.setupLights(),se.isArrayCamera){let Te=se.cameras;if(oe.length>0)for(let De=0,Oe=Te.length;De<Oe;De++){let ze=Te[De];Ue(ue,oe,D,ze)}Ae&&Fe.render(D);for(let De=0,Oe=Te.length;De<Oe;De++){let ze=Te[De];Ee(m,D,ze,ze.viewport)}}else oe.length>0&&Ue(ue,oe,D,se),Ae&&Fe.render(D),Ee(m,D,se);E!==null&&M===0&&(L.updateMultisampleRenderTarget(E),L.updateRenderTargetMipmap(E)),D.isScene===!0&&D.onAfterRender(b,D,se),at.resetDefaultState(),T=-1,_=null,y.pop(),y.length>0?(p=y[y.length-1],G===!0&&fe.setGlobalState(b.clippingPlanes,p.state.camera)):p=null,v.pop(),v.length>0?m=v[v.length-1]:m=null};function pe(D,se,de,ue){if(D.visible===!1)return;if(D.layers.test(se.layers)){if(D.isGroup)de=D.renderOrder;else if(D.isLOD)D.autoUpdate===!0&&D.update(se);else if(D.isLight)p.pushLight(D),D.castShadow&&p.pushShadow(D);else if(D.isSprite){if(!D.frustumCulled||W.intersectsSprite(D)){ue&&_e.setFromMatrixPosition(D.matrixWorld).applyMatrix4(ge);let De=ae.update(D),Oe=D.material;Oe.visible&&m.push(D,De,Oe,de,_e.z,null)}}else if((D.isMesh||D.isLine||D.isPoints)&&(!D.frustumCulled||W.intersectsObject(D))){let De=ae.update(D),Oe=D.material;if(ue&&(D.boundingSphere!==void 0?(D.boundingSphere===null&&D.computeBoundingSphere(),_e.copy(D.boundingSphere.center)):(De.boundingSphere===null&&De.computeBoundingSphere(),_e.copy(De.boundingSphere.center)),_e.applyMatrix4(D.matrixWorld).applyMatrix4(ge)),Array.isArray(Oe)){let ze=De.groups;for(let et=0,nt=ze.length;et<nt;et++){let Ze=ze[et],vt=Oe[Ze.materialIndex];vt&&vt.visible&&m.push(D,De,vt,de,_e.z,Ze)}}else Oe.visible&&m.push(D,De,Oe,de,_e.z,null)}}let Te=D.children;for(let De=0,Oe=Te.length;De<Oe;De++)pe(Te[De],se,de,ue)}function Ee(D,se,de,ue){let oe=D.opaque,Te=D.transmissive,De=D.transparent;p.setupLightsView(de),G===!0&&fe.setGlobalState(b.clippingPlanes,de),ue&&$.viewport(R.copy(ue)),oe.length>0&&Qe(oe,se,de),Te.length>0&&Qe(Te,se,de),De.length>0&&Qe(De,se,de),$.buffers.depth.setTest(!0),$.buffers.depth.setMask(!0),$.buffers.color.setMask(!0),$.setPolygonOffset(!1)}function Ue(D,se,de,ue){if((de.isScene===!0?de.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[ue.id]===void 0&&(p.state.transmissionRenderTarget[ue.id]=new zn(1,1,{generateMipmaps:!0,type:Q.has("EXT_color_buffer_half_float")||Q.has("EXT_color_buffer_float")?kr:er,minFilter:Ii,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:mt.workingColorSpace}));let Te=p.state.transmissionRenderTarget[ue.id],De=ue.viewport||R;Te.setSize(De.z*b.transmissionResolutionScale,De.w*b.transmissionResolutionScale);let Oe=b.getRenderTarget();b.setRenderTarget(Te),b.getClearColor(N),U=b.getClearAlpha(),U<1&&b.setClearColor(16777215,.5),b.clear(),Ae&&Fe.render(de);let ze=b.toneMapping;b.toneMapping=Cr;let et=ue.viewport;if(ue.viewport!==void 0&&(ue.viewport=void 0),p.setupLightsView(ue),G===!0&&fe.setGlobalState(b.clippingPlanes,ue),Qe(D,de,ue),L.updateMultisampleRenderTarget(Te),L.updateRenderTargetMipmap(Te),Q.has("WEBGL_multisampled_render_to_texture")===!1){let nt=!1;for(let Ze=0,vt=se.length;Ze<vt;Ze++){let St=se[Ze],Xt=St.object,Ft=St.geometry,bt=St.material,je=St.group;if(bt.side===Pt&&Xt.layers.test(ue.layers)){let fn=bt.side;bt.side=vn,bt.needsUpdate=!0,Ge(Xt,de,ue,Ft,bt,je),bt.side=fn,bt.needsUpdate=!0,nt=!0}}nt===!0&&(L.updateMultisampleRenderTarget(Te),L.updateRenderTargetMipmap(Te))}b.setRenderTarget(Oe),b.setClearColor(N,U),et!==void 0&&(ue.viewport=et),b.toneMapping=ze}function Qe(D,se,de){let ue=se.isScene===!0?se.overrideMaterial:null;for(let oe=0,Te=D.length;oe<Te;oe++){let De=D[oe],Oe=De.object,ze=De.geometry,et=De.group,nt=De.material;nt.allowOverride===!0&&ue!==null&&(nt=ue),Oe.layers.test(de.layers)&&Ge(Oe,se,de,ze,nt,et)}}function Ge(D,se,de,ue,oe,Te){D.onBeforeRender(b,se,de,ue,oe,Te),D.modelViewMatrix.multiplyMatrices(de.matrixWorldInverse,D.matrixWorld),D.normalMatrix.getNormalMatrix(D.modelViewMatrix),oe.onBeforeRender(b,se,de,ue,D,Te),oe.transparent===!0&&oe.side===Pt&&oe.forceSinglePass===!1?(oe.side=vn,oe.needsUpdate=!0,b.renderBufferDirect(de,se,ue,oe,D,Te),oe.side=Ri,oe.needsUpdate=!0,b.renderBufferDirect(de,se,ue,oe,D,Te),oe.side=Pt):b.renderBufferDirect(de,se,ue,oe,D,Te),D.onAfterRender(b,se,de,ue,oe,Te)}function ht(D,se,de){se.isScene!==!0&&(se=Ce);let ue=re.get(D),oe=p.state.lights,Te=p.state.shadowsArray,De=oe.state.version,Oe=xe.getParameters(D,oe.state,Te,se,de),ze=xe.getProgramCacheKey(Oe),et=ue.programs;ue.environment=D.isMeshStandardMaterial?se.environment:null,ue.fog=se.fog,ue.envMap=(D.isMeshStandardMaterial?O:S).get(D.envMap||ue.environment),ue.envMapRotation=ue.environment!==null&&D.envMap===null?se.environmentRotation:D.envMapRotation,et===void 0&&(D.addEventListener("dispose",tt),et=new Map,ue.programs=et);let nt=et.get(ze);if(nt!==void 0){if(ue.currentProgram===nt&&ue.lightsStateVersion===De)return qt(D,Oe),nt}else Oe.uniforms=xe.getUniforms(D),D.onBeforeCompile(Oe,b),nt=xe.acquireProgram(Oe,ze),et.set(ze,nt),ue.uniforms=Oe.uniforms;let Ze=ue.uniforms;return(!D.isShaderMaterial&&!D.isRawShaderMaterial||D.clipping===!0)&&(Ze.clippingPlanes=fe.uniform),qt(D,Oe),ue.needsLights=bn(D),ue.lightsStateVersion=De,ue.needsLights&&(Ze.ambientLightColor.value=oe.state.ambient,Ze.lightProbe.value=oe.state.probe,Ze.directionalLights.value=oe.state.directional,Ze.directionalLightShadows.value=oe.state.directionalShadow,Ze.spotLights.value=oe.state.spot,Ze.spotLightShadows.value=oe.state.spotShadow,Ze.rectAreaLights.value=oe.state.rectArea,Ze.ltc_1.value=oe.state.rectAreaLTC1,Ze.ltc_2.value=oe.state.rectAreaLTC2,Ze.pointLights.value=oe.state.point,Ze.pointLightShadows.value=oe.state.pointShadow,Ze.hemisphereLights.value=oe.state.hemi,Ze.directionalShadowMap.value=oe.state.directionalShadowMap,Ze.directionalShadowMatrix.value=oe.state.directionalShadowMatrix,Ze.spotShadowMap.value=oe.state.spotShadowMap,Ze.spotLightMatrix.value=oe.state.spotLightMatrix,Ze.spotLightMap.value=oe.state.spotLightMap,Ze.pointShadowMap.value=oe.state.pointShadowMap,Ze.pointShadowMatrix.value=oe.state.pointShadowMatrix),ue.currentProgram=nt,ue.uniformsList=null,nt}function rn(D){if(D.uniformsList===null){let se=D.currentProgram.getUniforms();D.uniformsList=Sa.seqWithValue(se.seq,D.uniforms)}return D.uniformsList}function qt(D,se){let de=re.get(D);de.outputColorSpace=se.outputColorSpace,de.batching=se.batching,de.batchingColor=se.batchingColor,de.instancing=se.instancing,de.instancingColor=se.instancingColor,de.instancingMorph=se.instancingMorph,de.skinning=se.skinning,de.morphTargets=se.morphTargets,de.morphNormals=se.morphNormals,de.morphColors=se.morphColors,de.morphTargetsCount=se.morphTargetsCount,de.numClippingPlanes=se.numClippingPlanes,de.numIntersection=se.numClipIntersection,de.vertexAlphas=se.vertexAlphas,de.vertexTangents=se.vertexTangents,de.toneMapping=se.toneMapping}function Fn(D,se,de,ue,oe){se.isScene!==!0&&(se=Ce),L.resetTextureUnits();let Te=se.fog,De=ue.isMeshStandardMaterial?se.environment:null,Oe=E===null?b.outputColorSpace:E.isXRRenderTarget===!0?E.texture.colorSpace:mn,ze=(ue.isMeshStandardMaterial?O:S).get(ue.envMap||De),et=ue.vertexColors===!0&&!!de.attributes.color&&de.attributes.color.itemSize===4,nt=!!de.attributes.tangent&&(!!ue.normalMap||ue.anisotropy>0),Ze=!!de.morphAttributes.position,vt=!!de.morphAttributes.normal,St=!!de.morphAttributes.color,Xt=Cr;ue.toneMapped&&(E===null||E.isXRRenderTarget===!0)&&(Xt=b.toneMapping);let Ft=de.morphAttributes.position||de.morphAttributes.normal||de.morphAttributes.color,bt=Ft!==void 0?Ft.length:0,je=re.get(ue),fn=p.state.lights;if(G===!0&&(ne===!0||D!==_)){let Rn=D===_&&ue.id===T;fe.setState(ue,D,Rn)}let Tt=!1;ue.version===je.__version?(je.needsLights&&je.lightsStateVersion!==fn.state.version||je.outputColorSpace!==Oe||oe.isBatchedMesh&&je.batching===!1||!oe.isBatchedMesh&&je.batching===!0||oe.isBatchedMesh&&je.batchingColor===!0&&oe.colorTexture===null||oe.isBatchedMesh&&je.batchingColor===!1&&oe.colorTexture!==null||oe.isInstancedMesh&&je.instancing===!1||!oe.isInstancedMesh&&je.instancing===!0||oe.isSkinnedMesh&&je.skinning===!1||!oe.isSkinnedMesh&&je.skinning===!0||oe.isInstancedMesh&&je.instancingColor===!0&&oe.instanceColor===null||oe.isInstancedMesh&&je.instancingColor===!1&&oe.instanceColor!==null||oe.isInstancedMesh&&je.instancingMorph===!0&&oe.morphTexture===null||oe.isInstancedMesh&&je.instancingMorph===!1&&oe.morphTexture!==null||je.envMap!==ze||ue.fog===!0&&je.fog!==Te||je.numClippingPlanes!==void 0&&(je.numClippingPlanes!==fe.numPlanes||je.numIntersection!==fe.numIntersection)||je.vertexAlphas!==et||je.vertexTangents!==nt||je.morphTargets!==Ze||je.morphNormals!==vt||je.morphColors!==St||je.toneMapping!==Xt||je.morphTargetsCount!==bt)&&(Tt=!0):(Tt=!0,je.__version=ue.version);let Mi=je.currentProgram;Tt===!0&&(Mi=ht(ue,se,oe));let Fo=!1,Kn=!1,el=!1,Nt=Mi.getUniforms(),li=je.uniforms;if($.useProgram(Mi.program)&&(Fo=!0,Kn=!0,el=!0),ue.id!==T&&(T=ue.id,Kn=!0),Fo||_!==D){$.buffers.depth.getReversed()?(ee.copy(D.projectionMatrix),c1(ee),d1(ee),Nt.setValue(C,"projectionMatrix",ee)):Nt.setValue(C,"projectionMatrix",D.projectionMatrix),Nt.setValue(C,"viewMatrix",D.matrixWorldInverse);let On=Nt.map.cameraPosition;On!==void 0&&On.setValue(C,Re.setFromMatrixPosition(D.matrixWorld)),le.logarithmicDepthBuffer&&Nt.setValue(C,"logDepthBufFC",2/(Math.log(D.far+1)/Math.LN2)),(ue.isMeshPhongMaterial||ue.isMeshToonMaterial||ue.isMeshLambertMaterial||ue.isMeshBasicMaterial||ue.isMeshStandardMaterial||ue.isShaderMaterial)&&Nt.setValue(C,"isOrthographic",D.isOrthographicCamera===!0),_!==D&&(_=D,Kn=!0,el=!0)}if(oe.isSkinnedMesh){Nt.setOptional(C,oe,"bindMatrix"),Nt.setOptional(C,oe,"bindMatrixInverse");let Rn=oe.skeleton;Rn&&(Rn.boneTexture===null&&Rn.computeBoneTexture(),Nt.setValue(C,"boneTexture",Rn.boneTexture,L))}oe.isBatchedMesh&&(Nt.setOptional(C,oe,"batchingTexture"),Nt.setValue(C,"batchingTexture",oe._matricesTexture,L),Nt.setOptional(C,oe,"batchingIdTexture"),Nt.setValue(C,"batchingIdTexture",oe._indirectTexture,L),Nt.setOptional(C,oe,"batchingColorTexture"),oe._colorsTexture!==null&&Nt.setValue(C,"batchingColorTexture",oe._colorsTexture,L));let ci=de.morphAttributes;if((ci.position!==void 0||ci.normal!==void 0||ci.color!==void 0)&&He.update(oe,de,Mi),(Kn||je.receiveShadow!==oe.receiveShadow)&&(je.receiveShadow=oe.receiveShadow,Nt.setValue(C,"receiveShadow",oe.receiveShadow)),ue.isMeshGouraudMaterial&&ue.envMap!==null&&(li.envMap.value=ze,li.flipEnvMap.value=ze.isCubeTexture&&ze.isRenderTargetTexture===!1?-1:1),ue.isMeshStandardMaterial&&ue.envMap===null&&se.environment!==null&&(li.envMapIntensity.value=se.environmentIntensity),Kn&&(Nt.setValue(C,"toneMappingExposure",b.toneMappingExposure),je.needsLights&&Zt(li,el),Te&&ue.fog===!0&&be.refreshFogUniforms(li,Te),be.refreshMaterialUniforms(li,ue,P,B,p.state.transmissionRenderTarget[D.id]),Sa.upload(C,rn(je),li,L)),ue.isShaderMaterial&&ue.uniformsNeedUpdate===!0&&(Sa.upload(C,rn(je),li,L),ue.uniformsNeedUpdate=!1),ue.isSpriteMaterial&&Nt.setValue(C,"center",oe.center),Nt.setValue(C,"modelViewMatrix",oe.modelViewMatrix),Nt.setValue(C,"normalMatrix",oe.normalMatrix),Nt.setValue(C,"modelMatrix",oe.matrixWorld),ue.isShaderMaterial||ue.isRawShaderMaterial){let Rn=ue.uniformsGroups;for(let On=0,df=Rn.length;On<df;On++){let Ds=Rn[On];te.update(Ds,Mi),te.bind(Ds,Mi)}}return Mi}function Zt(D,se){D.ambientLightColor.needsUpdate=se,D.lightProbe.needsUpdate=se,D.directionalLights.needsUpdate=se,D.directionalLightShadows.needsUpdate=se,D.pointLights.needsUpdate=se,D.pointLightShadows.needsUpdate=se,D.spotLights.needsUpdate=se,D.spotLightShadows.needsUpdate=se,D.rectAreaLights.needsUpdate=se,D.hemisphereLights.needsUpdate=se}function bn(D){return D.isMeshLambertMaterial||D.isMeshToonMaterial||D.isMeshPhongMaterial||D.isMeshStandardMaterial||D.isShadowMaterial||D.isShaderMaterial&&D.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return M},this.getRenderTarget=function(){return E},this.setRenderTargetTextures=function(D,se,de){let ue=re.get(D);ue.__autoAllocateDepthBuffer=D.resolveDepthBuffer===!1,ue.__autoAllocateDepthBuffer===!1&&(ue.__useRenderToTexture=!1),re.get(D.texture).__webglTexture=se,re.get(D.depthTexture).__webglTexture=ue.__autoAllocateDepthBuffer?void 0:de,ue.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(D,se){let de=re.get(D);de.__webglFramebuffer=se,de.__useDefaultFramebuffer=se===void 0};let wi=C.createFramebuffer();this.setRenderTarget=function(D,se=0,de=0){E=D,A=se,M=de;let ue=!0,oe=null,Te=!1,De=!1;if(D){let ze=re.get(D);if(ze.__useDefaultFramebuffer!==void 0)$.bindFramebuffer(C.FRAMEBUFFER,null),ue=!1;else if(ze.__webglFramebuffer===void 0)L.setupRenderTarget(D);else if(ze.__hasExternalTextures)L.rebindTextures(D,re.get(D.texture).__webglTexture,re.get(D.depthTexture).__webglTexture);else if(D.depthBuffer){let Ze=D.depthTexture;if(ze.__boundDepthTexture!==Ze){if(Ze!==null&&re.has(Ze)&&(D.width!==Ze.image.width||D.height!==Ze.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");L.setupDepthRenderbuffer(D)}}let et=D.texture;(et.isData3DTexture||et.isDataArrayTexture||et.isCompressedArrayTexture)&&(De=!0);let nt=re.get(D).__webglFramebuffer;D.isWebGLCubeRenderTarget?(Array.isArray(nt[se])?oe=nt[se][de]:oe=nt[se],Te=!0):D.samples>0&&L.useMultisampledRTT(D)===!1?oe=re.get(D).__webglMultisampledFramebuffer:Array.isArray(nt)?oe=nt[de]:oe=nt,R.copy(D.viewport),I.copy(D.scissor),k=D.scissorTest}else R.copy(q).multiplyScalar(P).floor(),I.copy(J).multiplyScalar(P).floor(),k=ie;if(de!==0&&(oe=wi),$.bindFramebuffer(C.FRAMEBUFFER,oe)&&ue&&$.drawBuffers(D,oe),$.viewport(R),$.scissor(I),$.setScissorTest(k),Te){let ze=re.get(D.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_CUBE_MAP_POSITIVE_X+se,ze.__webglTexture,de)}else if(De){let ze=re.get(D.texture),et=se;C.framebufferTextureLayer(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,ze.__webglTexture,de,et)}else if(D!==null&&de!==0){let ze=re.get(D.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,ze.__webglTexture,de)}T=-1},this.readRenderTargetPixels=function(D,se,de,ue,oe,Te,De){if(!(D&&D.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Oe=re.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&De!==void 0&&(Oe=Oe[De]),Oe){$.bindFramebuffer(C.FRAMEBUFFER,Oe);try{let ze=D.texture,et=ze.format,nt=ze.type;if(!le.textureFormatReadable(et)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!le.textureTypeReadable(nt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}se>=0&&se<=D.width-ue&&de>=0&&de<=D.height-oe&&C.readPixels(se,de,ue,oe,Xe.convert(et),Xe.convert(nt),Te)}finally{let ze=E!==null?re.get(E).__webglFramebuffer:null;$.bindFramebuffer(C.FRAMEBUFFER,ze)}}},this.readRenderTargetPixelsAsync=async function(D,se,de,ue,oe,Te,De){if(!(D&&D.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Oe=re.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&De!==void 0&&(Oe=Oe[De]),Oe)if(se>=0&&se<=D.width-ue&&de>=0&&de<=D.height-oe){$.bindFramebuffer(C.FRAMEBUFFER,Oe);let ze=D.texture,et=ze.format,nt=ze.type;if(!le.textureFormatReadable(et))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!le.textureTypeReadable(nt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ze=C.createBuffer();C.bindBuffer(C.PIXEL_PACK_BUFFER,Ze),C.bufferData(C.PIXEL_PACK_BUFFER,Te.byteLength,C.STREAM_READ),C.readPixels(se,de,ue,oe,Xe.convert(et),Xe.convert(nt),0);let vt=E!==null?re.get(E).__webglFramebuffer:null;$.bindFramebuffer(C.FRAMEBUFFER,vt);let St=C.fenceSync(C.SYNC_GPU_COMMANDS_COMPLETE,0);return C.flush(),await l1(C,St,4),C.bindBuffer(C.PIXEL_PACK_BUFFER,Ze),C.getBufferSubData(C.PIXEL_PACK_BUFFER,0,Te),C.deleteBuffer(Ze),C.deleteSync(St),Te}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(D,se=null,de=0){let ue=Math.pow(2,-de),oe=Math.floor(D.image.width*ue),Te=Math.floor(D.image.height*ue),De=se!==null?se.x:0,Oe=se!==null?se.y:0;L.setTexture2D(D,0),C.copyTexSubImage2D(C.TEXTURE_2D,de,0,0,De,Oe,oe,Te),$.unbindTexture()};let ai=C.createFramebuffer(),cr=C.createFramebuffer();this.copyTextureToTexture=function(D,se,de=null,ue=null,oe=0,Te=null){Te===null&&(oe!==0?(lc("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Te=oe,oe=0):Te=0);let De,Oe,ze,et,nt,Ze,vt,St,Xt,Ft=D.isCompressedTexture?D.mipmaps[Te]:D.image;if(de!==null)De=de.max.x-de.min.x,Oe=de.max.y-de.min.y,ze=de.isBox3?de.max.z-de.min.z:1,et=de.min.x,nt=de.min.y,Ze=de.isBox3?de.min.z:0;else{let ci=Math.pow(2,-oe);De=Math.floor(Ft.width*ci),Oe=Math.floor(Ft.height*ci),D.isDataArrayTexture?ze=Ft.depth:D.isData3DTexture?ze=Math.floor(Ft.depth*ci):ze=1,et=0,nt=0,Ze=0}ue!==null?(vt=ue.x,St=ue.y,Xt=ue.z):(vt=0,St=0,Xt=0);let bt=Xe.convert(se.format),je=Xe.convert(se.type),fn;se.isData3DTexture?(L.setTexture3D(se,0),fn=C.TEXTURE_3D):se.isDataArrayTexture||se.isCompressedArrayTexture?(L.setTexture2DArray(se,0),fn=C.TEXTURE_2D_ARRAY):(L.setTexture2D(se,0),fn=C.TEXTURE_2D),C.pixelStorei(C.UNPACK_FLIP_Y_WEBGL,se.flipY),C.pixelStorei(C.UNPACK_PREMULTIPLY_ALPHA_WEBGL,se.premultiplyAlpha),C.pixelStorei(C.UNPACK_ALIGNMENT,se.unpackAlignment);let Tt=C.getParameter(C.UNPACK_ROW_LENGTH),Mi=C.getParameter(C.UNPACK_IMAGE_HEIGHT),Fo=C.getParameter(C.UNPACK_SKIP_PIXELS),Kn=C.getParameter(C.UNPACK_SKIP_ROWS),el=C.getParameter(C.UNPACK_SKIP_IMAGES);C.pixelStorei(C.UNPACK_ROW_LENGTH,Ft.width),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,Ft.height),C.pixelStorei(C.UNPACK_SKIP_PIXELS,et),C.pixelStorei(C.UNPACK_SKIP_ROWS,nt),C.pixelStorei(C.UNPACK_SKIP_IMAGES,Ze);let Nt=D.isDataArrayTexture||D.isData3DTexture,li=se.isDataArrayTexture||se.isData3DTexture;if(D.isDepthTexture){let ci=re.get(D),Rn=re.get(se),On=re.get(ci.__renderTarget),df=re.get(Rn.__renderTarget);$.bindFramebuffer(C.READ_FRAMEBUFFER,On.__webglFramebuffer),$.bindFramebuffer(C.DRAW_FRAMEBUFFER,df.__webglFramebuffer);for(let Ds=0;Ds<ze;Ds++)Nt&&(C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,re.get(D).__webglTexture,oe,Ze+Ds),C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,re.get(se).__webglTexture,Te,Xt+Ds)),C.blitFramebuffer(et,nt,De,Oe,vt,St,De,Oe,C.DEPTH_BUFFER_BIT,C.NEAREST);$.bindFramebuffer(C.READ_FRAMEBUFFER,null),$.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else if(oe!==0||D.isRenderTargetTexture||re.has(D)){let ci=re.get(D),Rn=re.get(se);$.bindFramebuffer(C.READ_FRAMEBUFFER,ai),$.bindFramebuffer(C.DRAW_FRAMEBUFFER,cr);for(let On=0;On<ze;On++)Nt?C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,ci.__webglTexture,oe,Ze+On):C.framebufferTexture2D(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,ci.__webglTexture,oe),li?C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,Rn.__webglTexture,Te,Xt+On):C.framebufferTexture2D(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,Rn.__webglTexture,Te),oe!==0?C.blitFramebuffer(et,nt,De,Oe,vt,St,De,Oe,C.COLOR_BUFFER_BIT,C.NEAREST):li?C.copyTexSubImage3D(fn,Te,vt,St,Xt+On,et,nt,De,Oe):C.copyTexSubImage2D(fn,Te,vt,St,et,nt,De,Oe);$.bindFramebuffer(C.READ_FRAMEBUFFER,null),$.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else li?D.isDataTexture||D.isData3DTexture?C.texSubImage3D(fn,Te,vt,St,Xt,De,Oe,ze,bt,je,Ft.data):se.isCompressedArrayTexture?C.compressedTexSubImage3D(fn,Te,vt,St,Xt,De,Oe,ze,bt,Ft.data):C.texSubImage3D(fn,Te,vt,St,Xt,De,Oe,ze,bt,je,Ft):D.isDataTexture?C.texSubImage2D(C.TEXTURE_2D,Te,vt,St,De,Oe,bt,je,Ft.data):D.isCompressedTexture?C.compressedTexSubImage2D(C.TEXTURE_2D,Te,vt,St,Ft.width,Ft.height,bt,Ft.data):C.texSubImage2D(C.TEXTURE_2D,Te,vt,St,De,Oe,bt,je,Ft);C.pixelStorei(C.UNPACK_ROW_LENGTH,Tt),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,Mi),C.pixelStorei(C.UNPACK_SKIP_PIXELS,Fo),C.pixelStorei(C.UNPACK_SKIP_ROWS,Kn),C.pixelStorei(C.UNPACK_SKIP_IMAGES,el),Te===0&&se.generateMipmaps&&C.generateMipmap(fn),$.unbindTexture()},this.copyTextureToTexture3D=function(D,se,de=null,ue=null,oe=0){return lc('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(D,se,de,ue,oe)},this.initRenderTarget=function(D){re.get(D).__webglFramebuffer===void 0&&L.setupRenderTarget(D)},this.initTexture=function(D){D.isCubeTexture?L.setTextureCube(D,0):D.isData3DTexture?L.setTexture3D(D,0):D.isDataArrayTexture||D.isCompressedArrayTexture?L.setTexture2DArray(D,0):L.setTexture2D(D,0),$.unbindTexture()},this.resetState=function(){A=0,M=0,E=null,$.reset(),at.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Xi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=mt._getDrawingBufferColorSpace(e),t.unpackColorSpace=mt._getUnpackColorSpace()}};var mS=new ei(-1,1,1,-1,0,1),zp=class extends dt{constructor(){super(),this.setAttribute("position",new We([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new We([0,2,0,0,2,0],2))}},gS=new zp,nh=class{constructor(e){this._mesh=new it(gS,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,mS)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var Hp="makers-workshop-graphics";function ih(){try{return Bt.getItem(Hp)||"auto"}catch{return"auto"}}function $1(n){let e=new Uint16Array(131072);for(let s=0;s<256*128;s++){let o=s%256/256,a=Math.floor(s/256)/128,l=Math.abs(o-.75)<.126&&a>.42&&a<.68,c=Math.abs(o-.5)<.056&&a>.46&&a<.64,d=l?2.6:c?4.2:.065,u=8*Math.exp(-350*(o-.25)**2-180*(a-.46)**2),h=a<.42?.22:.095,f=[d*.81+u+h,d+u*.24+h*.59,d*1.22+u*.04+h*.33,1];for(let g=0;g<4;g++)e[4*s+g]=Ml.toHalfFloat(f[g])}let t=new Zs(e,256,128,Ln,kr);t.mapping=ga,t.needsUpdate=!0;let i=new Ta(n),r=i.fromEquirectangular(t);return i.dispose(),t.dispose(),r}function Y1(n,e){let t=new zn(1,1,{type:kr,depthTexture:new Js(1,1)}),i=new ye,r=new nh(new Qt({depthTest:!1,depthWrite:!1,uniforms:{frame:{value:t.texture},depthMap:{value:t.depthTexture},pixel:{value:i},clip:{value:new ye(e.near,e.far)}},vertexShader:`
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
      }`}));function s(o){let{width:a,height:l}=n.domElement;t.setSize(a,l),i.set(1/a,1/l),n.setRenderTarget(t),n.render(o,e),n.setRenderTarget(null),r.render(n)}return Object.assign(s,{dispose(){t.dispose(),r.material.dispose(),r.dispose()}})}var K1="makers-start-display",dc="fullscreen";try{Bt.getItem(K1)==="windowed"&&(dc="windowed")}catch{}async function Z1(){if(!(dc!=="fullscreen"||!document.fullscreenEnabled||document.fullscreenElement)&&navigator.userActivation?.isActive!==!1)try{await document.documentElement.requestFullscreen()}catch{}}var xS=[["Menus"],["Open menu","Menu","P or Menu"],["Categories","LB / RB","Q / E"],["Pages, parts & stock","LT / RT","Z / C"],["Move selection","Left stick or D-pad","Arrows or WASD"],["Keep selected Forge preset","B","Use plan"],["Select / go back","A / B","Enter / Esc"],["Scroll lists","Right stick","Mouse wheel"],["Type / erase","A / X","Letters / Backspace"],["Finish / cancel text","Y / B","Enter / Esc"],["Workshop"],["Walk / look","Left / right stick","WASD / mouse"],["Fine aim / level view","Hold LT / click right stick",""],["Cursor / release mouse","","Alt / Esc"],["Workshop, Commissions, Collection, Menu","LB / RB then A","Click a heading"],["Walk to a station","Y \u2192 Walk to","Click a label"],["Use station / stop","A or RT / B","E / Esc"],["Journal / inventory","Y / X","J / Inventory"],["Labels / collection","D-pad up / down","H / Collection"],["Map","View","Journal \u2192 Regional map"],["Weapon inspection"],["Turn the weapon","Right stick","Drag or use arrows"],["Zoom in Stock","Hold X + LT / RT","Wheel"],["Zoom in full viewer","LT / RT","Wheel"],["Pan close-up","Hold X + left stick","Drag"],["Turn close-up","Right stick","Shift-drag"],["At the forge"],["Trace a mark","A","Trace with pointer"],["Zone / strike","D-pad / RT","1, 2, 3 / Space"],["Rotate at the hearth","Right stick","Drag"],["Heat / quench","A / RT","Enter / Enter"],["Angle / grind","Left stick / hold RT","\u2190 \u2192 / hold Space"],["Lift from wheel","Release RT","Release Space"],["Redo / accept result","X / A","Click Redo / Enter"],["Set work aside","B before heating, at anvil or wheel",""],["Practice knight"],["Sweep / rise / drop","X / Y / RT","Space / R / F"],["Next item / leave","RB / B","Next item / Esc"],["Regional map"],["Choose / travel","D-pad / A","Tab / Enter"],["Pan / zoom","Right stick / LT or RT","Drag / wheel"],["Book / gifts","Y / X","Click book / gifts"]],vS=`<table aria-label="Controls">
  <thead><tr><th>Action</th><th>Xbox</th><th>Keyboard &amp; mouse</th></tr></thead>
  <tbody>${xS.map(([n,e,t])=>e==null?`<tr><th colspan="3">${n}</th></tr>`:`<tr><th scope="row">${n}</th><td>${e||"\u2014"}</td><td>${t||"\u2014"}</td></tr>`).join("")}</tbody>
</table>`,bS=`<h2>Your first shift</h2>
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
<p>Both recordings were trimmed, matched in volume and crossfaded for River Gate.</p>`,yS=`<div class="settingsPage">
  <h2>Workshop settings</h2>
  <label>Current display <button id="fullscreen"></button></label>
  <div id="screenStatus" role="status"></div>
  <label>Start game in <select id="startDisplay"><option value="fullscreen">Fullscreen</option><option value="windowed">Windowed</option></select></label>
  <label>Workshop graphics <select id="graphics"><option value="auto">Automatic</option><option value="low">Performance</option><option value="medium">Balanced</option><option value="high">High</option></select></label>
  <div id="graphicsStatus" role="status"></div>
  <label>Controller look speed <select id="lookSpeed"><option value="0.6">Slow</option><option value="1">Normal</option><option value="1.5">Fast</option></select></label>
  <label>Workshop sound <button id="guideSound"></button></label>
  <label>Music volume <select id="musicVolume"><option value="off">Off</option><option value="faint">Faint</option><option value="soft">Soft</option><option value="full">Full</option></select></label>
</div>`,Gp=["Settings","Controls","Guide"],j1=`<div id="startMenu">
  <div class="bindings" aria-hidden="true"><i></i><i></i><i></i><i></i></div>
  <h1>By The Sword</h1>
  <div class="categoryBar" role="group" aria-label="Menu categories">
    ${Gp.map(n=>`<button aria-controls="start${n}">${n}</button>`).join("")}
  </div>
  <div class="startPage">
    ${[yS,vS,bS].map((n,e)=>`<div id="start${Gp[e]}" hidden>${n}</div>`).join("")}
  </div>
</div>`;function J1(n,e,t,i){let r=p=>document.getElementById(p),s=n.querySelectorAll(".categoryBar button"),o=n.querySelector(".startPage");function a(p){s.forEach((v,y)=>{v.classList.toggle("lit",y===p),v.setAttribute("aria-pressed",String(y===p)),r("start"+Gp[y]).hidden=y!==p}),o.scrollTop=0}s.forEach((p,v)=>p.onclick=()=>a(v)),a(0);let l=r("fullscreen"),c=r("screenStatus"),d=r("startDisplay");d.value=dc,d.disabled=!document.fullscreenEnabled,d.onchange=()=>{dc=d.value;try{Bt.setItem(K1,dc)}catch{c.textContent="Display preference applies to this visit only."}};let u=()=>{l.textContent=document.fullscreenElement?"Exit fullscreen":"Enter fullscreen",l.setAttribute("aria-label",l.textContent),l.disabled=!document.fullscreenEnabled,c.textContent=l.disabled?"Fullscreen is unavailable in this browser or embedded view.":""};u(),document.addEventListener("fullscreenchange",u),n.addEventListener("close",()=>document.removeEventListener("fullscreenchange",u),{once:!0}),l.onclick=async()=>{try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch{c.textContent="Browser blocked fullscreen. Click the button or press Enter to try again."}};let h=r("guideSound"),f=r("musicVolume");f.value=Ns,f.onchange=()=>k0(f.value);let g=()=>{f.disabled=!i(),h.textContent=i()?"On":"Off",h.setAttribute("aria-pressed",String(i()))};g(),h.onclick=()=>{r("sound").click(),g()};let x=r("lookSpeed");x.value=String(e),x.onchange=()=>t(Number(x.value));let m=r("graphics");m.value=ih(),m.onchange=()=>{try{Bt.setItem(Hp,m.value),r("graphicsStatus").textContent=r("titleScreen")?"Applies when you start the game.":"Applies on reload."}catch{r("graphicsStatus").textContent="Storage unavailable."}}}var Q1=["Straight","Slender","Broad","Tapered","Flared","Curved","Swept","Recurved","Arched","Crescent"],ex=["Plain","Swept","Downswept","Compact","Wide","Short","Hooked","Long","Upswept","Bow"],Wp=["Chestnut","Russet","Teal","Ochre","Indigo","Flax","Olive","Black","Crimson","Blue"],tx=Wp,nx=["Plain","Rimmed","Twin rim","Engraved","Gilded","Stepped","Ridged","Inlaid","Ornate","Regal"],Vp=Array.from({length:10},(n,e)=>e+2+" bands"),ix=Wp,_S=["Compact","Short","Broad","Wide","Great","Twin","Twin short","Twin broad","Twin wide","Twin great"],wS=["Leaf","Broad leaf","Wide leaf","Great leaf","Slim leaf","Winged","Broad wing","Wide wing","Great wing","Slim wing"],MS=Wp,SS=Array.from({length:10},(n,e)=>e+5+" flutes"),TS=[[Q1,ex,tx,nx],[_S,Vp,ix],[wS,Vp,MS],[Q1,ex,tx,nx],[SS,Vp,ix]];function Pi(n,e,t){return TS[n]?.[e]?.[t-1]||""}var Xn=["Rough","Common","Fine","Masterwork"],rh=[.65,1,1.4,2],AS=[12,30,70,10,50],sh=(n,e)=>AS[n]+(e-1)*15;var ho=(n,e,t)=>Math.round([85,31,65,19,47][n]*(1+(e-1)*.65)*rh[t]),uc=(n,e)=>n<e?0:Math.min(3,1+Math.floor((n-e)/25));function fo(n,e,t=Math.random()){let i=uc(n,e);return{normal:i,q:Math.max(0,Math.min(3,i+(t<.1?-1:t>=.9?1:0))),target:e}}function Pr(n){return Xn.map((e,t)=>n.filter(i=>i===t).length+" "+e).filter(e=>!e.startsWith("0 ")).join(" \xB7 ")}function rx(n){return'<div class="assay"><b>'+n+'</b><div><i style="height:'+n/1.8+'%"></i><em style="bottom:'+n/1.8+'%"></em></div><small>Skill</small></div>'}function sx(n){return'<svg class="labour" viewBox="0 0 160 104" fill="#b4996c">'+(/Refining|Salvage|Charcoal/i.test(n)?'<path class="flame" fill="#dc5924" d="M37 75Q19 55 45 25Q39 47 55 49Q76 26 69 2Q113 29 105 52L124 30Q147 66 120 82Z"/><path class="flame" fill="#ffca59" d="M55 86Q42 58 69 45L70 64L89 31Q119 73 95 85Z"/><path d="M19 72H141L123 93H37Z"/><path fill="#473429" d="M27 76H133L129 81H31Z"/>':'<path d="M14 59H145Q132 73 106 74L99 85L119 94H40L59 85L52 73Q20 72 14 59"/><path fill="#ffac47" d="M34 53H115V59H34Z"/><g class="mallet"><path fill="#ac733a" d="M79 33H152V42H79Z"/><path d="M57 22H91V53H57Z"/><path fill="#f9de9c" d="M57 22H91V27H57Z"/></g><path class="flash" stroke="#ffbe47" stroke-width="3" d="M49 42L32 32M44 50L21 47M98 49L122 42"/>')+"</svg>"}function dn(n){return n.lots??=Array.from({length:11},()=>[]),[...n.stock,...n.shift?.goods||[0,0]].forEach((t,i)=>{let r=n.lots[i];for(r.length>t&&r.splice(0,r.length-t);r.length<t;)r.push(1)}),n.lots}function po(n,e,t,i){dn(n)[e].fill(i,-t)}function oh(n,e,t,i){let r=dn(n)[e].slice(0,t);return Math.round(r.reduce((s,o)=>s+rh[o]*i,0))}var Wt=["Hardwood","Charcoal","Iron ore","Crude iron","Wrought iron","Iron","Steel","Fine steel","Thamaskene steel"],zt=["Sword","Axe","Polearm","Dagger","Mace"],Li=[["Blade","Guard","Grip","Pommel"],["Head","Shaft","Binding"],["Head","Shaft","Banner"],["Blade","Guard","Grip","Pommel"],["Crown","Shaft","Binding"]],ES=[1,2,3,4,5],ps=n=>(n-1)%5+1;function ah(n){for(;n.parts.length<Li.length;)n.parts.push(Li[n.parts.length].map(()=>[1]));return n.serial=Math.max(n.serial??0,...n.items.map(e=>e.id||0)),n.pending??=[],n}var ox=[[10,"Charcoal Burner","Extra charcoal each batch"],[25,"Steel Maker","Direct steel recipe with crude iron returned"],[50,"Journeyman","First mace designs available"],[75,"Curious Smith","Double discovery chance"],[100,"Thamaskene","Refine the highest grade"],[125,"Practical Refiner & Smelter","Half stamina for both tasks"]];function ax(){return{pending:[],day:1,stamina:120,xp:0,end:2,stock:[8,0,5,0,0,0,0,0,0],practice:0,lootDay:0,helper:!1,assistant:!1,energy:100,helperXP:0,parts:Li.map(n=>n.map(()=>[1])),items:[{type:0,tier:2,name:"River watch relic"},{type:1,tier:2,name:"Abandoned axe"}],equipped:null,serial:0}}var hc=n=>25+n.end*25,Je=n=>Math.min(hc(n),Math.floor(n.xp/10)),lh=n=>2+Math.floor(Je(n)/15)-n.end,mo=n=>n.practice>0&&Je(n)>=5,go=n=>n.assistant?Math.floor(n.helperXP/10):Je(n),ch=n=>n.assistant?n.energy:n.stamina,fc=(n,e)=>go(n)>=125?e/2:e;function ms(n,e,t,i=!1,r=1/0){if(n.assistant&&!i)return n.energy<e?"":(n.energy-=e,n.helperXP+=t,"Mira +"+t+" XP");if(n.stamina<e)return"";let s=Math.max(0,Math.min(Math.min(hc(n),r)*10-n.xp,Math.round(t*.5*(1+n.end*.1))));return n.stamina-=e,n.xp+=s,s?"+"+s+" Smithing XP":Je(n)>=r?"Mastered \xB7 No XP":"Raise Endurance for more XP"}function pc(n){let e=go(n);return[[[0,2],[1,e>=10?4:3],0],[[2,1],[3,2],0],[[3,2],[4,2],0],[[4,2],[5,2],0],[[5,2],[6,2],10],[[6,2],[7,2],40],[[7,2],[8,2],100],[[5,1],[6,1],25]]}function lx(n,e){let[[t,i],[r,s],o]=pc(n)[e];if(go(n)<o||n.stock[t]<i||e&&!n.stock[1])return"";let a=ms(n,fc(n,10),10+e*2,!1,30+o);return a?(n.stock[t]-=i,n.stock[r]+=s,e&&n.stock[1]--,e===7&&n.stock[3]++,a+" \xB7 +"+s+" "+Wt[r]+(e===7?" \xB7 +1 Crude iron":"")):""}function xo(n,e){let[t]=n.items.splice(e,1);return(t===n.equipped||t.id&&t.id===n.equipped)&&(n.equipped=null),t}function cx(n,e){let t=n.items[e];if(!t||!n.stock[1])return"";let i=ms(n,fc(n,16),14+t.tier*4,!1,20+10*t.tier);if(!i)return"";xo(n,e),n.stock[1]--;let r=t.id?t.tier+3:Math.max(4,t.tier+2);n.stock[r]+=2,i+=" \xB7 +2 "+Wt[r];let s=n.parts[t.type];function o(){let a=s.flatMap((h,f)=>ES.map((g,x)=>[f,x+1]).filter(([,g])=>!h.includes(g)));if(!a.length)return"";let l=Math.min(...a.map(h=>h[1])),c=a.filter(h=>h[1]<=Math.max(l,t.tier)),[d,u]=c[Math.floor(Math.random()*c.length)];return s[d].push(u),s[d].sort()," \xB7 Learned "+Pi(t.type,d,u)+" "+zt[t.type]+" "+Li[t.type][d]}return t.tier>1&&(i+=o()),Math.random()<(go(n)>=75?.4:.2)&&(i+=o()),i}function Lr(n,e){let t=Math.max(...e.map(ps)),i=sh(n,t),[r,s,o,a=1]=e.map(l=>ps(l)+(l>5?.5:0));return{tier:t,d:i,mat:t+3,stats:[12+n*3+r*5,48+s*3+o-r,36+o*4+a,45+n*19+r*4+s,(1+(r+s+n)*.15).toFixed(2),28+a*3+o*2+s]}}var vo=40;function dx(n,e,t,i,r){if(!Li[e]||!Number.isInteger(r)||r<1||r>5||n.pending.length)return!1;let{d:s,mat:o}=Lr(e,t);return!!i&&mo(n)&&Je(n)>=s&&n.stamina>=vo*r&&n.stock[1]>=r&&n.stock[o]>=2*r&&t.length===Li[e].length&&t.every((a,l)=>Pi(e,l,a)&&n.parts[e][l].includes(ps(a)))}function ux(n,e,t,i,r){let{tier:s,stats:o}=Lr(n,e),a=Xn[i],l=Math.min(1,[.88,.43,.14,.03][i]+(1-r)*.25),c=Math.round(ho(n,s,i)*r);return{type:n,tier:s,name:a+" "+zt[n],quality:a,wear:l,value:c,stats:o,parts:[...e],...t}}function hx(n,e){return n.animate([{opacity:1},{opacity:0}],{duration:matchMedia("(prefers-reduced-motion: reduce)").matches?0:e,easing:"ease-in-out",fill:"forwards"}).finished}function fx(n,e,t){let i=document.createElement("div");i.id="titleScreen",i.innerHTML=`<div class="titleScene">
    <img src="textures/title.webp" fetchpriority="high" alt="By The Sword">
    <div id="titleActions" role="group" aria-label="Main menu">
      <button id="newGame">New Game</button>
      <button id="titleLoad">Load Game</button>
      <button id="titleSettings">Settings</button>
    </div>
  </div>`;let r=document.querySelectorAll("body > header, #shop, main, #atelier");r.forEach(m=>m.inert=!0),document.body.append(i);let s=document.getElementById("titleActions"),o=i.querySelector("img"),a=document.querySelector("dialog"),l=a.querySelector("article"),c=document.getElementById("newGame");c.focus({preventScroll:!0});let d=new AbortController,u={signal:d.signal,capture:!0},h=!1;document.addEventListener("fullscreenchange",()=>{h=!document.fullscreenElement},u),di();for(let m of["pointerdown","keydown","click"])document.addEventListener(m,di,u);window.addEventListener("pagehide",m=>{m.persisted||sd()},u);async function f(m){if(!i.inert){i.inert=!0,i.setAttribute("aria-busy","true"),a.open&&a.close(),di(),h||Z1();try{await hx(s,320),await Promise.all([e(m),o.decode().catch(()=>{})]),await hx(i,550)}catch(p){console.error(p),i.inert=!1,i.removeAttribute("aria-busy"),s.getAnimations().forEach(y=>y.cancel()),s.innerHTML='<p role="alert">Could not open the workshop. Check WebGL 2 and try again.</p><button>Reload</button>';let v=s.querySelector("button");v.onclick=()=>location.reload(),v.focus();return}d.abort(),l.replaceChildren(),i.remove(),r.forEach(p=>p.inert=!1),t()}}function g(m){if(!n||m===n)return f(m);l.className="titlePage",l.innerHTML=`<h2>${m?"Load game":"New game"}</h2>
      <p>This will replace your current autosave. Named saves will be kept.</p>
      <div class="row"><button id="cancelStart" autofocus>Cancel</button>
      <button id="confirmStart">${m?"Load Game":"New Game"}</button></div>`,document.getElementById("cancelStart").onclick=()=>a.close(),document.getElementById("confirmStart").onclick=()=>f(m),a.open||a.showModal(),document.getElementById("cancelStart").focus()}function x(){l.className="titlePage",l.innerHTML="<h2>Load game</h2>";function m(p,v,y){let b=document.createElement("button");b.textContent=p;let w=document.createElement("span");v.shop&&(w.textContent="Day "+v.shop.day+" \xB7 Smithing "+Je(v.shop)+" \xB7 "+v.silver+" silver"),y&&(w.textContent+=" \xB7 "+new Date(y).toLocaleString()),b.append(w),b.onclick=()=>g(v),l.append(b)}n&&m("Autosave",n);try{let p=JSON.parse(Bt.getItem(tl)||"[]");for(let v of p)v?.data?.shop&&m(v.name,v.data,v.date);l.querySelector("button")||l.insertAdjacentHTML("beforeend","<p>No saved games yet.</p>")}catch{l.insertAdjacentHTML("beforeend","<p>Save library unavailable.</p>")}a.showModal(),l.querySelector("button")?.focus()}c.onclick=()=>g(),document.getElementById("titleLoad").onclick=x,document.getElementById("titleSettings").onclick=()=>document.getElementById("help").click()}function px(n,e,t="the others"){return e&&n>0?"I\u2019ll tell "+t+" what fine work you do. "+e:e||(n>0?"I\u2019ll tell "+t+" what fine work you do.":"")}var Ct=(n,e=0,t=1)=>Math.min(t,Math.max(e,n)),bo=(n,e,t)=>n+(e-n)*t,mc=n=>Ct(n)**2*(3-2*Ct(n)),un=(n,e,t)=>mc((n-e)/(t-e)),Di=Math.PI,nr=Di/180,{sin:An,cos:Ur,hypot:yo,round:gs,abs:Ni,min:Fr,max:Dn,sqrt:Or}=Math,Nr=(n,e)=>n.map((t,i)=>t-e[i]),Ca=(n,e)=>n.map((t,i)=>t+e[i]),Dr=(n,e)=>n.map(t=>t*e),Ra=(n,e)=>n[0]*e[0]+n[1]*e[1]+n[2]*e[2],Br=n=>Dr(n,1/(yo(...n)||1)),dh=(n,e)=>[n[1]*e[2]-n[2]*e[1],n[2]*e[0]-n[0]*e[2],n[0]*e[1]-n[1]*e[0]],Bi=(n,e,t)=>[1,0,0,n,0,1,0,e,0,0,1,t,0,0,0,1],xs=(n,e=n,t=n)=>[n,0,0,0,0,e,0,0,0,0,t,0,0,0,0,1];function qp(n,e){let t=An(n*nr),i=Ur(n*nr),r=(e+1)%3,s=(e+2)%3,o=xs(1);return o[r*5]=o[s*5]=i,o[r*4+s]=-t,o[s*4+r]=t,o}var uh=n=>qp(n,0),vs=n=>qp(n,1),Ui=n=>qp(n,2);function En(n,e){let t=[];for(let i=0;i<16;i+=4)for(let r=0;r<4;r++)t.push(n[i]*e[r]+n[i+1]*e[r+4]+n[i+2]*e[r+8]+n[i+3]*e[r+12]);return t}var zr=(...n)=>n.reduce(En),Nn=(n,e=0,t=0,i=0)=>[0,4,8].map(r=>n[r]*e+n[r+1]*t+n[r+2]*i+n[r+3]);function gc(n,e){let t=Nr(e,n),i=Br(dh([0,1,0],t)),r=dh(Br(t),i);return[i[0],r[0],t[0],n[0],i[1],r[1],t[1],n[1],i[2],r[2],t[2],n[2],0,0,0,1]}function Xp(n,e,t,i,r){let s=Nr(e,n),o=Dn(.003,yo(...s)),a=Br(s),l=Br(Nr(t,Dr(a,Ra(a,t)))),c=(o*o+i*i-r*r)/(2*o);return Ca(Ca(n,Dr(a,c)),Dr(l,Or(Dn(4e-4,i*i-c*c))))}function mx(n,e){let t=Br(Nr(n,e)),i=Br(dh([0,0,1],t)),r=dh(t,i);return[...i,-Ra(i,n),...r,-Ra(r,n),...t,-Ra(t,n),0,0,0,1]}function gx(n,e,t){let i=2*yo(...Nr(e,t))/n;return En([i,0,0,0,0,i*16/9,0,0,0,0,-1.002,-.1001,0,0,-1,0],mx(e,t))}function xc(n,e,t,i){let r=Nn(n,e,t,i),s=n[12]*e+n[13]*t+n[14]*i+n[15];return[.5+.5*r[0]/s,.5-.5*r[1]/s,r[2]/s]}var _o=Br([-.7,.76,1]),xx=En(xs(.338,.336,-.123),mx(Dr(_o,5),[0,0,0]));var fh=["Counterattack","Long reach","Break guard","Quick changes"],NE=[["Sir Aldred","Will Fen",0,1,1,1,0,2,73,62,"A six-flanged head on an ash haft, with a leather grip. I need enough weight up front to knock a buckler aside.","Edwin, his squire",1],["Sir Hugh","Sir Beran",0,0,0,0,0,0,39,81,"A blunted blade, a straight guard and a wheel pommel. I want to strike back before Beran can get his shield up.","The marshal",2],["Adam Cooper","Hugh the Red",2,1,2,0,1,1,55,49,"A long blade with a straight guard and a leather grip. If trouble finds me on my walk home, I want to keep it at arm\u2019s length.","A watchman",3],["Wat Miller","Sir Reynold",1,0,1,0,1,3,71,68,"A light sword with a wheel pommel and a short grip. I\u2019ll show him a high cut, then go under his shield.","His brother Ned",4],["Sir Tobin","Sir Martin",0,0,0,0,0,3,76,69,"A blunt tournament blade with a wheel pommel and a straight guard. I need to change direction in the middle of a cut.","The marshal",5],["Simon the Carter","Ralph Ward",2,2,2,1,0,0,51,54,"An ash haft with a small flanged head and a leather grip. I need to swing back quickly after a block.","The innkeeper",6],["Ned Clay","Robert Pike",1,2,1,1,0,2,59,59,"Six iron flanges and a stout ash haft. I need to hit hard enough to put his guard out of the way.","A woodcutter",7],["Sir Oswin","Sir Giles",0,0,0,0,0,1,68,67,"A long, rebated blade with a straight crossguard and a wheel pommel. I want to reach his sword arm from a step away.","The marshal",0]].map(([n,e,t,i,r,s,o,a,l,c,d,u,h])=>({name:n,opp:e,role:t,foe:i,set:r,mace:s,other:o,request:a,skill:l,rival:c,quote:d,witness:u,next:h}));function $p(n,[e,t,i]){let r=i/100+(n?0:.074),s=(e-(n?10:0))/100;return Number((t*(r**2+(n?.17:.092)*s**2)).toFixed(3))}var vx=[[[77,1.1,8],[91,1.25,11],[83,1.44,15],[76,1.04,7]],[[60,1.05,24],[73,1.21,31],[67,1.36,33],[57,.97,22]]].map((n,e)=>n.map(t=>[...t,$p(e,t)])),RS=["Blade length","Mass","Balance","Inertia"],CS=["cm","kg","cm","kg\xB7m\xB2"],bx=[0,2,0,3],yx=[1,.01,1,.001];var ka=(n,e=0)=>Number(n.toFixed(e)),Hr=(n,e)=>n.toFixed(bx[e])+" "+CS[e];var _x=(n,e)=>e===0?n.mace?"Overall length":"Blade length":RS[e];function hh(n,e){let[t,i,r]=e,s=n?i*(.31*((t-10)/100)**2+.36*(r/100)**2+.016):i*(.105*(t/100)**2+.012+.26*(r/100-.075));return[n?[53,76]:[68,94],n?[.88,1.6]:[.94,1.58],n?[18,38]:[6,18],[ka(s*.68,3),ka(s*1.4,3)]]}function wx(n,e){let t=e.map((i,r)=>ka(Ct(i,...hh(n,e)[r]),bx[r]));return t[3]=Ct(t[3],...hh(n,t)[3]),t}function ph(n,e,t){return{role:n,mace:e,p:t,arm:e?t[0]/100-.11:t[0]/100+.074}}function Ia(n,[e,t,i,r],s=100){let o=gs(174+162*Or(r/(n?.116:.086))+47*(t-1.1)+2.8*(i-(n?24:8))+.72*(100-s)),a=t*Or(i/(n?31:12))*(.78+.0022*s),l=e-(n?68:86),c=o<=(n?383:372),d=a>=(n?1.23:1.36),u=l>=0,h=o<=(n?349:339);return{recovery:o,force:a,reach:l,nimble:c,heavy:d,long:u,quick:h}}var vc=n=>n===0||n===4,Gr=(n,e)=>({intent:e,values:[...vx[+(n===4)][e]]});function Mx(n){if(n===1)return{...Gr(0,0),parts:[1,1,1,1]};if(n===2)return{...Gr(0,1),parts:[1,6,6,6]}}var mh=(n,[e,t])=>Math.max(e,Math.min(n,t));function Pa(n,e,t){let i=n===4,r=hh(i,t),[s,,,o]=e;i?s>5&&(r[1][0]=1.02):(s>=6&&(r[0][1]-=3),[3,4,8,9].includes(s)&&(r[1][0]=1.12),s===2&&(r[1][1]=1.31),o>=6&&(r[2][1]-=2));let a=t[2]/100+(i?0:.074);return r[3][0]=Math.max(r[3][0],Math.ceil(1e3*t[1]*a**2)/1e3),r}function Vr(n,e,t){let i=wx(n===4,t.values),r=Pa(n,e,i);for(let s=0;s<3;s++)i[s]=mh(i[s],r[s]);return i[3]=mh($p(n===4,i),Pa(n,e,i)[3]),{intent:t.intent,values:i}}function bc(n,e,t,i){let r=n===4,o=(i.reasons.includes("tip-overworked")?1:-1)*(1-i.score/100)*(r?3:e[0]>=6?7:9);return Math.round(mh(t.values[0]+o,Pa(n,e,t.values)[0]))}function gh(n){return n>=90?"Sound temper":n>=75?"Soft temper":"Weak temper"}function xh(n,e,t,i,{hammer:r,quench:s,grind:o}){let a=n===4,[l,c,d,u]=i.values,h=bc(n,e,i,r),f=h/l,g=a?0:.074,x=c,m=c*(d/100*f+g),p=u*f**2,v=(a?.06:.05)*(1-.05*(t-4));for(let[w,A]of(o.stockLeft??[]).entries()){let M=g+h/100*(a?[.6,.74,.84]:[.16,.48,.83])[w],E=A*v;x+=E,m+=E*M,p+=E*M**2}let y=[h,ka(x,2),Math.round((m/x-g)*100),ka(p,3)],b=Vr(n,e,{...i,values:y}).values;return b[3]=mh(y[3],Pa(n,e,b)[3]),{values:b,temper:s.score}}function pi(n){let e=t=>Array.isArray(t)&&t.length===4&&[94,1.6,38,1].every((i,r)=>Number.isFinite(t[r])&&t[r]>0&&t[r]<=i);return vc(n?.type)&&e(n.plan?.values)&&e(n.finished?.values)&&Number.isInteger(n.plan.intent)&&n.plan.intent>=0&&n.plan.intent<4&&Number.isFinite(n.finished.temper)&&n.finished.temper>=0&&n.finished.temper<=100}function Sx(n,e){if(!n||e.type!==0||!pi(e))return;let t=Ia(!1,e.finished.values);return{parts:n.parts.every((i,r)=>i===e.parts?.[r]),style:n.intent===0?t.nimble:t.long}}function Yp(n,e){let t=Gr(n,e.intent),i=e.values.some((r,s)=>r!==t.values[s]);return fh[e.intent]+(i?" \xB7 Custom":"")}var Tx=n=>[0,1,2,3].map(e=>_x({mace:n===4},e)),Ax=n=>n.parts.map((e,t)=>Pi(0,t,e)).join(" \xB7 ");function Ex(n,e,t){return`<button id="designSpecs" aria-haspopup="dialog">
    <span>Design specs</span><b>${Yp(n,e)} \u203A</b>
    <span>${e.values.map(Hr).join("  \xB7  ")}</span></button>`+(t?`<div class="preferred">\u25C6 Requested \xB7 ${Ax(t)}</div>`:"")}function Rx(n,e,t,i,r){let s=Vr(n,e,t),o=n===4,a=document.createElement("dialog");a.id="specSheet",a.setAttribute("aria-labelledby","specTitle"),a.innerHTML=`<small>${o?"Mace":"Sword"} \xB7 Forge</small>
    <h2 id="specTitle">Design specs</h2>
    ${i?`<div class="specNeed"><strong>Requested \xB7 ${fh[i.intent]}</strong>
      <div>${Ax(i)}</div>
      ${i.intent===0?"Return quickly after a block.":"Keep the attacker at a distance."}
      Match the parts and handling for a referral.</div>`:""}
    <div class="specPresets">${fh.map((u,h)=>`<button data-preset="${h}">${u}</button>`).join("")}</div>
    <div class="specHeading"><strong id="draftName"></strong><span>My plan</span>${i?"<span>Target</span>":""}</div>
    ${Tx(n).slice(0,3).map((u,h)=>`<label for="spec${h}"><span>${u}</span><output for="spec${h}"></output>
      ${i?`<span>${Hr(i.values[h],h)}</span>`:""}
      <input id="spec${h}" type="range" step="${yx[h]}" aria-label="${u}"></label>`).join("")}
    <div class="specHeading"><span>Inertia \xB7 calculated</span><output id="specInertia" for="spec0 spec1 spec2"></output>
      ${i?`<span>${Hr(i.values[3],3)}</span>`:""}</div>
    <div class="specFoot">Balance from the ${o?"hand":"guard"} \xB7 Rotational inertia about the hand</div>
    <div id="specHint" role="status"></div>
    <div class="row"><button id="cancelSpecs">Cancel</button><button id="applySpecs" class="primary">Use plan</button></div>`;let l=Array.from(a.querySelectorAll("input")),c=Array.from(a.querySelectorAll("[data-preset]"));function d(){let u=Pa(n,e,s.values);c.forEach((f,g)=>f.setAttribute("aria-pressed",String(g===s.intent))),a.querySelector("#draftName").textContent=Yp(n,s),l.forEach((f,g)=>{let[x,m]=u[g];f.min=String(x),f.max=String(m),f.value=String(s.values[g]),f.setAttribute("aria-valuetext",Hr(s.values[g],g)),f.parentElement.querySelector("output").textContent=Hr(s.values[g],g)}),a.querySelector("#specInertia").textContent=Hr(s.values[3],3);let h=Ia(o,s.values);a.querySelector("#specHint").textContent=[h.nimble?"Quick return after a block.":"Slow to return. Shorten the weapon or bring the balance closer.",h.long?"Long enough to fight at a distance.":"Add length to keep an opponent farther away.",h.heavy?"Weight up front helps move a shield.":"More weight up front helps move a shield.",h.quick?"Light enough to turn mid-cut.":"A lighter tip makes a change of direction easier."][s.intent]}c.forEach((u,h)=>u.onclick=()=>{a.dataset.presetChosen="true",s=Vr(n,e,Gr(n,h)),d()}),l.forEach((u,h)=>u.oninput=()=>{s.values[h]=u.valueAsNumber,s=Vr(n,e,s),d()}),a.querySelector("#cancelSpecs").onclick=()=>a.close(),a.querySelector("#applySpecs").onclick=()=>{a.close(),r(s)},a.onclose=()=>a.remove(),d(),document.body.append(a),a.showModal(),c[t.intent].focus({preventScroll:!0})}function La(n){if(!pi(n))return"";let{type:e,plan:t,finished:i}=n,[r,s,,o]=i.values,a=[];return r!==t.values[0]&&a.push(r<t.values[0]?"The draw fell short.":"The tip drew out farther."),s!==t.values[1]?a.push(s>t.values[1]?"Grinding left extra metal.":"Grinding took off extra metal."):r===t.values[0]&&o!==t.values[3]&&a.push("Grinding shifted the weight."),a.push(gh(i.temper)+"."),`<div class="measurements"><strong>${Yp(e,t)}</strong>
    <table><thead><tr><th>Measure</th><th>Planned</th><th>Finished</th></tr></thead>
    <tbody>${Tx(e).map((l,c)=>`<tr><th>${l}</th><td>${Hr(t.values[c],c)}</td><td${i.values[c]!==t.values[c]?' class="changed"':""}>${Hr(i.values[c],c)}</td></tr>`).join("")}</tbody></table>
    <div>${a.join(" ")}</div></div>`}var Na=[[[10,22],[38,32],[50,49],[62,32],[90,22],[64,55],[50,81],[36,55],[10,22]],[[50,9],[60,40],[88,50],[60,60],[50,91],[40,60],[12,50],[40,40],[50,9]],[[19,77],[19,41],[35,55],[50,17],[65,55],[81,41],[81,77],[19,77]],[[12,70],[34,31],[45,50],[58,19],[88,70],[12,70]]],yh={value:0},Mo=["Swallow","North Star","Crown","Peaks","Oak","Lightning","Crescent","Fox","Hourglass","Sun","Sail","Kite","Heart","Fir","Rune","Lotus"];Na.push(...["50,90 50,61 20,45 12,23 40,34 50,9 60,34 88,23 80,45 50,61 50,90","61,9 17,56 44,56 34,91 83,39 55,39 61,9","68,11 39,14 18,34 16,62 35,84 60,88 82,72 56,73 38,53 44,29 68,11","10,14 43,33 57,33 90,14 79,61 50,89 21,61 10,14","19,15 81,15 19,85 81,85 19,15","50,8 62,27 84,25 74,47 91,65 64,67 50,91 36,67 9,65 26,47 16,25 38,27 50,8","47,11 47,63 13,65 26,83 73,83 88,65 60,63 47,11","50,8 84,39 50,90 16,39 50,8 50,90","50,87 11,45 18,21 37,17 50,32 63,17 82,21 89,45 50,87","50,9 23,45 36,45 13,76 44,76 50,92 56,76 87,76 64,45 77,45 50,9","23,86 23,16 79,50 23,86 79,16 79,86","50,83 18,66 10,32 36,48 50,12 64,48 90,32 82,66 50,83"].map(n=>n.split(" ").map(e=>e.split(",").map(Number))));function kS(){let n=document.createElement("canvas");n.width=n.height=1024;let e=n.getContext("2d"),t=e.createImageData(1024,1024),i=77;function r(){return i=i*16807%2147483647,i/2147483647}for(let o=0;o<t.data.length;o+=4){let a=80+r()*96;t.data.set([a,a,a,255],o)}e.putImageData(t,0,0);for(let o=0;o<22e3;o++){let a=r()*1024,l=r()*1024;e.strokeStyle=r()>.5?"#0005":"#fff6",e.lineWidth=.3+r()*.9,e.beginPath(),e.moveTo(a,l),e.lineTo(a+r()**4*160,l+(r()-.5)*(o<2e4?3:68)),e.stroke()}let s=new Jn(n);return s.wrapS=s.wrapT=jt,s.anisotropy=4,s}var Nx={value:kS()},Bx={value:0};function Wr(n,e=0){return new Qt({side:Pt,uniforms:{age:Bx,tint:{value:new qe(n)},sun:yh,mode:{value:e},wear:Nx},vertexShader:`varying vec3 n,p;void main(){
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
}`})}var mi=Wr(12237238),Da=Wr(16052713),IS=Wr(4407364),_h=Wr(2631207,1),gi=Wr(12699598),ys=Wr(16119284),PS=Wr(5657684),wt=new _t;function _s(n,e,t=0,i=0,r=0){let s=new it(n,e);return s.position.set(t,i,r),wt.add(s),s}function LS(n,e,t){_s(new $l(new Yi(n.map(i=>new z(...i))),n.length*5,e,7,!1),t)}function Ux(n,e,t,i,r,s){_s(new xn(i,r,9,52),s,n,e,t)}function DS(n,e,t,i,r,s,o){_s(new Vn(1,32,16),o,n,e,t).scale.set(i,r,s)}var Kp=[[-2.39,1],[-1.55,.97],[3.58,.62],[4.34,.43],[5,0]],Cx=[[-.32,0],[-.254,.056],[-.084,.091],[-.062,.068],[.062,.068],[.084,.091],[.254,.056],[.32,0]];function Zp(n){let e=new dt,t=[];for(let i=2;i<n.length;i+=2)t.push(i-2,i,i-1,i-1,i,i+1);return e.setAttribute("position",new We(n.flat(),3)),e.setIndex(t),e.computeVertexNormals(),e}var Jp=[];for(let n of[-1,1])for(let e=0;e<7;e++)Jp.push(_s(new dt,[ys,gi,ys,PS,ys,gi,ys][e]));var kx=0;function Fx(n,e=!1){let t=e?-n:n;if(t===kx)return;let i=[1,.72,1.16,1.32,.93,1,.87,1.13,1.25,1.07][n-1],r=[0,0,0,0,-.23,.5,1.19,-.54,.89,1.57][n-1],s=[0,-.08,.25,-.4,.73,.06,.4,.02,-.18,.6][n-1],o=r?Array.from({length:97},(a,l)=>{let c=l/96;return[-2.39+7.39*c,1-.34*c-.18*c*c-.48*c**10]}):e?[Kp[0],[-2.02,1-.03*.37/.84],...Kp.slice(1)]:Kp;Jp.forEach((a,l)=>{let c=l%7,d=l<7?-1:1,u=[],h=[];for(let[f,g]of o){let x=(f+2.39)/7.39,m=r*(n===8?x*x*(4*x-3):x*x),p=g*(i+s*x*x),v=e?ln.lerp(Math.min(.48,p),p,ln.smoothstep(f,-2.39,-2.02)):p;for(let[y,b]of[Cx[c],Cx[c+1]])u.push([f,m+y*v,b*d*g]),h.push((.32-Math.abs(y))*v,0)}if(a.geometry.dispose(),r)a.geometry=Zp(u);else{let f=Zp(u);f.setAttribute("uv",new We(h,2)),a.geometry=f.toNonIndexed(),a.geometry.computeVertexNormals(),f.dispose()}r&&a.geometry.setAttribute("uv",new We(h,2))}),kx=t}ys.vertexShader=`varying float margin;
`+ys.vertexShader.replace("n=normalMatrix","margin=uv.x;n=normalMatrix");ys.fragmentShader=`varying float margin;
`+ys.fragmentShader.replace("vec3 N=",`
 float notch=max(0.,1.-abs(fract(p.x*1.51+sign(p.y)*.29)-.5)*13.);
 if(age>0. && margin<age*notch*(.038+.017*sin(12.*p.x)+.008*sin(p.x*620.)))discard;
 vec3 N=`);Fx(1);var Ix=wt.children.length;function Qp(n,e,t=0,i=0,r=!1){let s=new wr(n.map(([a,l])=>new ye(l,a)),80),o=_s(s,e,t,0,i);r?o.rotation.x=Math.PI/2:o.rotation.z=-Math.PI/2}Qp([[-4.55,0],[-4.52,.17],[-4.27,.157],[-3.5,.177],[-2.55,.195]],_h);var Ox=[];for(let n=0;n<=880;n++){let e=n/880,t=-4.4+e*1.87,i=e*Math.PI*28;for(let r=0;r<=10;r++){let s=r/10,o=.156+.038*e+.015*Math.sin(s*Math.PI)+.003*Math.sin(i*3.7);Ox.push(t+s*.135,o*Math.cos(i),o*Math.sin(i))}}function zx(n,e,t){let i=new dt,r=[];for(let s=e;s<n.length/3;s++)s%e&&r.push(s-e-1,s-1,s,s-e-1,s,s-e);i.setAttribute("position",new We(n,3)),i.setIndex(r),i.computeVertexNormals(),_s(i,t)}zx(Ox,11,_h);for(let n of[-4.395,-2.536])Qp([[-.12,0],[-.12,.213],[-.09,.23],[-.074,.228],[-.068,.211],[.064,.205],[.079,.22],[.09,.22],[.105,.196],[.105,0]],mi,n);var _c=wt.children.length,Hx=n=>-2.37+.205*n*n,Gx=n=>.096+.134*Math.exp(-n*n*3.1)+.038*Math.pow(n/1.58,12),Vx=[];for(let n=-90;n<=90;n++){let e=n*1.58/90,t=Gx(e),i=Math.min(1,(90-Math.abs(n))*.46);for(let r=0;r<=48;r++){let s=r*Math.PI/24,o=a=>Math.sign(a)*Math.pow(Math.abs(a),.52);Vx.push(Hx(e)+t*o(Math.cos(s))*i,e,(t*.62+.048)*o(Math.sin(s))*i)}}zx(Vx,49,mi);for(let n of[-1,1])for(let e of[-1,1])for(let t=0;t<14;t++){let i=(.41+t*.078)*e,r=[[0,-.028],[.041,0],[0,.028],[-.041,0],[0,-.028]].map(([s,o])=>[Hx(i+o)+s,i+o,n*(Gx(i+o)*.62+.048)]);LS(r,.005,IS)}var vh=wt.children.length;Qp([[-.23,0],[-.225,.21],[-.203,.255],[-.13,.308],[0,.331],[.13,.308],[.203,.255],[.225,.21],[.23,0]],mi,-4.7,0,!0);var bh=document.createElement("canvas");bh.width=bh.height=512;var em=new Jn(bh);em.colorSpace=ft;for(let n of[-1,1]){Ux(-4.7,0,.22*n,.219,.013,Da);let e=_s(new zl(.209,64),new gt({map:em}),-4.7,0,.232*n);e.rotation.y=n===1?0:Math.PI,e.rotation.z=.53*n}var bs=wt.children.slice(),wo=Wr(14854744),jp=Wr(7480350,1),Px=[4796715,7877920,2380881,6768164,2564931,9998715,3423520,1512992,8789518,2245490],Lx=[12237238,12168345,8754327,11769188,14140052,9997175,12284997,5266037,13530691,16766838],NS=[12699598,8557973,10597052,14073751,15127978,10002343,12100488,5658743,13538424,14343405],Dx=bs[_c].geometry.attributes.position.array.slice(),wh=-2.39,Wx=.82/(5-wh);function Ba(n,e,t="",i=0,r=[1,1,1,1],s=0,o){Bx.value=i;let[a,l,c,d=1]=r,u=s===3,h=!s||u;for(;wt.children.length>bs.length;){let m=wt.children.at(-1);wt.remove(m),m.geometry.dispose()}for(let[m,p]of bs.entries())p.visible=h,p.userData.slot=m<Ix?0:m<_c?2:m<vh?1:3;if(_h.uniforms.tint.value.set(Px[(h?c:l)-1]),mi.uniforms.tint.value.set(Lx[l-1]),wo.uniforms.tint.value.set(Lx[(h?d:c)-1]),jp.uniforms.tint.value.set(Px[c-1]),h){let m=u?-1.36:0;Fx(a,u);let p=!u&&o?o[0]/82:1,v=!u&&o?ln.clamp(Math.sqrt(o[1]/1.2/p),.84,1.16):1;for(let k of Jp)k.scale.set(u?.81:p,u?1.36:v,v),k.position.x=u?.93:wh*(1-p);let y=[1,.35,-.6,1.2,.75,0,-1,.55,1.43,-.4][l-1],b=bs[_c],w=b.geometry.attributes.position;for(let k=0;k<w.count;k++){let N=Dx[k*3+1];w.setX(k,Dx[k*3]+.205*N*N*(y-1))}w.needsUpdate=!0,b.geometry.computeVertexNormals(),b.geometry.computeBoundingSphere();for(let k of bs.slice(_c,vh))k.visible=k===b||l===1,k.position.x=-m,k.scale.y=(u?.67:1)*[1,.88,1.1,.85,1.12,.78,.91,1.13,.93,1.03][l-1];let A=-4.395+(u?1:0),M=-2.665-m,E=(M-A)/(-2.395+4.395),[T,_,R,I]=bs.slice(Ix,_c);T.scale.y=E,_.scale.x=E,T.position.x=_.position.x=A+4.395*E,R.position.x=A,I.position.x=M;for(let k of bs.slice(vh))k.position.x=u?-3.7:-4.7,k.scale.y=.94+d*.06,k.material=k===bs[vh]?wo:k.material;for(let k=1;k<=c%4;k++){let N=(M+A)/2+(k-(c%4+1)/2)*.28;Ux(N,0,0,.2,.018,Da),wt.children.at(-1).rotation.y=1.57,wt.children.at(-1).userData.slot=2}if(l>1)for(let k of[-1,1])DS(-2.37+.51*y-m,k*b.scale.y*1.56,0,.15,.13,.14,wo),wt.children.at(-1).userData.slot=1}else BS(s,a,l,c);gi.uniforms.tint.value.set([NS[a-1],6583689,11971220][n]),gi.uniforms.mode.value=[0,2,3][n];let f=bh.getContext("2d");f.drawImage(Nx.value.image,0,0,512,512);let g=f.createLinearGradient(0,0,300,510);g.addColorStop(0,"#09090bed"),g.addColorStop(.47,"#413c36e0"),g.addColorStop(1,"#100f0ef2"),f.fillStyle=g,f.fillRect(0,0,512,512),f.save(),f.beginPath(),f.arc(256,256,235,0,7),f.strokeStyle="#a39680",f.lineWidth=3,f.stroke();for(let m=1;m<r[3];m++)f.beginPath(),f.arc(256,256,235-m*6,0,7),f.stroke();f.translate(256,t?193:256);let x=t?3.24:4.48;f.scale(x,x),f.beginPath(),Na[e].forEach(([m,p])=>f.lineTo(m-50,p-50)),f.shadowColor="#000",f.shadowOffsetY=5,f.shadowBlur=4,f.lineJoin="round",f.strokeStyle="#e4d6bf",f.lineWidth=4,f.stroke(),f.fillStyle="#eee2cc",f.font="bold 31px Georgia,serif",f.textAlign="center",f.fillText(t,0,61,87),f.restore(),em.needsUpdate=!0}Mo.push("Delta","Lozenge","Gate");Na.push([[50,15],[86,79],[14,79],[50,15]],[[50,9],[81,50],[50,91],[19,50],[50,9]],[[18,80],[18,25],[82,25],[82,80],[18,80]]);function BS(n,e,t,i){let r=n===2,s=r?2.24:3.94;function o(f,g,x,m,p,v=0){let y=_s(f,g,x,m,v);return y.userData.slot=p,y}function a(f,g,x,m,p=1){let v=o(new Sn(g,g,x,32),m,f,0,p);return v.rotation.z=1.571,v}function l(f,g,x,m,p=0,v=0){return o(new eo(x,1),m,f,g,p,v)}function c(f,g,x,m=0){let p=new hs(f.map(([v,y])=>new ye(v,y)));return o(new Xl(p,{depth:.024,bevelThickness:.008,bevelSize:.008,bevelSegments:3}),g,0,0,x,m-.012)}let d=(r?.117:.17)+.012*(t%4);a((s-4.82)/2,d,s+4.82,_h),a(-4.79,d+.055,.27,mi);for(let f=0;f<t+1;f++)a(-4.38+f*.29,d+.018,.056,mi);for(let f of[-1.76,s-.18])a(f,d+.065,.21,mi);function u(f,g,x,m=0){let p=Array.from({length:65},(v,y)=>f(y/64));for(let v of[-1,1])for(let y=0;y<x.length;y++){let b=[];for(let[w,A,M,E,T]of p)for(let[_,R]of[g[y],g[y+1]])b.push([w+(M-w)*_,A+(E-A)*_,v*T*R]);o(Zp(b),x[y],0,0,0).rotation.x=m}}function h(f,g,x,m,p){let v=1-p;return f*v**3+3*g*v*v*p+3*x*v*p*p+m*p**3}if(r){let f=.35+e%5*.08;for(let x of[-1,1])u(m=>{let p=2.08+2.81*m,v=Math.sin(Math.PI*m**.72);return[p,0,p,x*f*v,.15*(1-m**2)]},[[0,1],[.15,.73],[.8,.36],[1,0]],[mi,gi,Da]),e>5&&u(m=>{let p=2.08+.69*m;return[p,0,p-.24*(1-m),x*(.94-.71*m**.55),.084*Math.sin(Math.PI*m)]},[[0,0],[.45,1],[.87,.43],[1,0]],[gi,gi,Da]);a(2.13,d+.086,.19,mi,0);let g=.86+.13*i;c([[1.95,-.1],[1.19,-.1],[1.13,-g],[1.51,-g+.34],[1.94,-g-.06]],jp,2),l(1.56,-.57,.18,wo,2,.02)}else{for(let f=0;f<7+i;f++){let g=a(-1.39+f*.165,d+.035,.149,jp,2);g.rotation.z+=.07}for(let f of[-1.52,-1.39+(7+i)*.165])a(f,d+.07,.1,wo,2);if(n===1){let f=1.1+.14*((e-1)%5);for(let g of e>5?[1,-1]:[1])u(x=>{let m=Math.abs(2*x-1),p=x<.5?1.54:1.34,v=x<.5?f-.35:f-.09,y=3.61+Math.sign(x-.5)*h(0,.89,.21,p,m),b=.05+(v-.05)*m*m*(3-2*m),w=h(2.07,2.81,4.24,4.95,x),A=h(f-.35,f+.46,f+.48,f-.09,x);return[y,b*g,w,A*g,.135*Math.sin(Math.PI*x)]},[[0,0],[.08,1],[.78,.44],[.81,.47],[1,0]],[gi,gi,mi,Da]);a(3.61,d+.057,1.12,mi,0);for(let g of[-1,1])l(3.61,0,.128,wo,0,g*(d+.037)).scale.z=.53}else{l(3.46,0,.7,gi).scale.x=1.53;for(let f=0;f<e+4;f++)u(g=>{let x=2.38+2.16*g,m=Math.sin(Math.PI*g);return[x,.12,x,.12+(e>5?1.17:.92)*m**.58,.1*m]},[[0,0],[.43,1],[.89,.66],[1,0]],[gi,f%2?gi:mi,Da],f*Math.PI*2/(e+4));l(4.59,0,.32,wo)}}}var yc=new Map;function qx(n,e,t,i=-1){let r=i===-2,s=r?t.plan?.values:pi(t)?t.finished.values:void 0,o=JSON.stringify([t.type,t.parts,t.wear,t.m,t.initials,t.f,i,s]);if(yc.has(o))return yc.get(o);Ba(t.f||0,t.m??16,t.initials,t.wear||0,r?t.parts.map(b=>b||1):t.parts,t.type,s),wt.position.set(0,0,0),wt.scale.setScalar(1),wt.rotation.set(r?0:.18,0,i<0?-.48:i===1&&[0,3].includes(t.type)?1.28:-.28,"ZYX"),wt.updateMatrixWorld(!0);let a=new Jt;for(let b of wt.children)i>=0&&b.userData.slot!==i&&(b.visible=!1),b.visible&&a.expandByObject(b),r&&!t.parts[b.userData.slot]&&(b.visible=!1);let l=a.getCenter(new z),c=a.getSize(new z),d=r?1280:224,u=r?720:128,h=Math.max(c.x/d,c.y/u)*.59,f=new ei(-d*h,d*h,u*h,-u*h,.1,120);f.position.set(l.x,l.y,50);let g=new zn(d,u,{samples:2});g.texture.colorSpace=ft;let x=new Uint8Array(d*u*4);n.setRenderTarget(g),n.render(e,f),n.readRenderTargetPixels(g,0,0,d,u,x),n.setRenderTarget(null),g.dispose();let m=document.createElement("canvas");m.width=d,m.height=u;let p=m.getContext("2d"),v=p.createImageData(d,u);for(let b=0;b<u;b++)v.data.set(x.subarray(b*d*4,(b+1)*d*4),(u-b-1)*d*4);if(r)for(let b=0;b<v.data.length;b+=4)v.data[b]=228,v.data[b+1]=201,v.data[b+2]=148;p.putImageData(v,0,0);let y=m.toDataURL();return yc.size>260&&yc.clear(),yc.set(o,y),y}function Xx(n,e,t=n?-8:3){let i=e.values,{recovery:r,nimble:s,heavy:o,quick:a,long:l,reach:c}=Ia(!1,i),d=n?(372-r)/3:c*2,u=t+Math.max(-12,Math.min(12,d))>=0,f=(n?s:l)?n?"counter":"reach":o?"break":a?"feint":l?"reach":"counter",g={men:[{...ph(0,!1,i),custom:!0},n?ph(0,!1,[86,1.24,11,.132]):ph(1,!0,[65,1.23,29,.189])],set:n?0:1,recovery:r,win:u,tech:u?f:n?"feint":"break"},x=n?u?"My brother struck back before Beran could raise his shield.":s?"The sword was quick. My brother fell for Beran\u2019s feint.":"My brother was still bringing the blade round when Beran scored.":u?{reach:"My patrolman kept the rebel at the end of his blade.",counter:"My patrolman had to step in close and counter.",break:"My patrolman stepped in and knocked the shield aside.",feint:"My patrolman slipped a low cut under the shield."}[f]:"I saw the rebel break our patrolman\u2019s guard. He fell in the wood.",m=n?u?"Your blade came straight back after the block. I caught Beran before he could raise his shield.":s?"Your blade came back quickly. I fell for Beran\u2019s feint and left my leg open.":"I was still bringing the blade round when Beran scored. I need a quicker return after a block.":void 0,p=[(s?"Quick return":"Slow return")+" \xB7 "+(r/1e3).toFixed(2)+" s",(l?"Kept distance":"Fought close")+" \xB7 "+i[0]+" cm",o?"Enough weight to move a shield":"Light against a shield",a?"Easy to change direction":"Slow to change direction",e.temper>=90?"Edge held":e.temper>=75?"Edge dulled":"Edge nicked"];return{film:g,action:x,fighter:m,observations:p}}function $x(n){return n.trim().split(`
`).map(e=>e.split(" ").filter(Boolean).map((t,i)=>Number(t)/(i===0?1e3:[1,2,6,7,8,11,12,13].includes(i)?100:1)))}var Yx=$x(`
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
`),Kx=$x(`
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
`),Zx=[[[-.867,[[.035,.247,-.538],[.906,1.115,-1.07],[1.294,1.518,-.572],[1.66,1.895,-.221],[2.168,2.31,-.191],[2.554,2.744,.078],[3.472,3.707,-.154]]],[-1.389,[[.353,.53,-1.187],[.741,.94,-1.614],[1.201,1.354,-1.365],[1.524,1.755,-.997],[2.009,2.208,-.882],[2.885,3.212,-.689]]]],[[-.61,[[.48,.698,-.41],[.914,1.089,-.245],[1.332,1.501,-.323],[1.671,1.856,-.263],[2.048,2.246,-.734],[2.487,2.683,-.882]]],[-1.184,[[.311,.473,-1.277],[.774,.981,-.851],[1.211,1.391,-1.013],[1.907,2.088,-1.23],[2.303,2.54,-1.535]]]]];function Mh(n,e){let t=0;for(;t<n.length-2&&e>n[t+1][0];)t++;let i=n[t],r=n[t+1],s=n[Dn(0,t-1)],o=n[Fr(t+2,n.length-1)],a=r[0]-i[0],l=Ct((e-i[0])/a);return i.slice(1).map((c,d)=>{let u=d+1,h=r[u],f=h-c,g=2*(c-s[u])*a/(i[0]-s[0]||1),x=2*(o[u]-h)*a/(o[0]-r[0]||1),m=f*g<=0?0:g*f/(f+g*.5),p=f*x<=0?0:x*f/(f+x*.5);return c+f*l*l*(3-2*l)+l*(1-l)*((1-l)*m-l*p)})}function US(n,e,t){let[i,r]=Zx[n][e],s=0,o=0;for(let[a,l,c]of r){if(t<=a)break;let d=Ct((t-a)/(l-a));i=bo(i,c,.5-.5*Ur(Di*d)),s=.086*An(Di*d),o=17*An(Di*d)}return[i,s,o]}var ti=(n,e,t)=>n.map((i,r)=>bo(i,e[r],t)),Mt=(n,e,t,i,r)=>un(n,e,t)*(1-un(n,i,r)),wc=[.29,.72,1.51,1.9,2.32,2.79,3.37],FS=[[2.79,1.244,.824,14,-11,-3,.292,-.428,1.246,44,-5,.247,.419,.982,51],[2.865,1.309,.773,2,-15,9,.215,-.436,1.24,56,-18,.196,.436,.847,66],[3.056,1.538,.707,-9,-28,7,.173,-.461,1.038,49,-29,.302,.383,.92,56],[3.258,1.527,.79,2,-19,3,.188,-.371,.935,6,-16,.412,.292,.966,31],[3.526,1.492,.859,12,-7,6,.235,-.394,.922,-19,-29,.366,.353,.968,32],[4.04,1.488,.855,11,-9,4,.23,-.372,.953,-16,-18,.364,.35,1.005,29]];function Sh(n,e,t){let i=t.men[n],r=n===(t.win?0:1)?0:1,s=t.tech,o=!!t.set,a=t.men[t.win?0:1],l=t.men[t.win?1:0],c=Mh(r?o||e<=2.79?Kx:FS:Yx,e),[d,u,h,f,g]=c,x=c.slice(5,10),m=c.slice(10,14),p=r&&o?un(e,3.03,3.389):0,v=Mt(e,.04,.26,.34,.64),y=Mt(e,.455,.68,.772,1.07),b=Mt(e,1.29,1.485,1.579,1.71),w=Mt(e,1.696,1.89,1.98,2.23),A=Mt(e,2.14,2.3,2.394,2.595),M=Mt(e,2.55,2.78,2.845,3.189),E=0,T=0,_=(a.arm-.56)*(a.mace?1:.79),R=l.arm-.924;if(r){if(d+=R*.67*y,x[0]-=R*.24*y,x[2]-=.25*R*y,(!o||a.role===2)&&(x[2]-=.048*y,x[4]+=Mt(e,.712,.79,.857,1.026)*31,x[3]-=Mt(e,.72,.775,.846,.946)*9),E=36*Mt(e,.29,.368,.4,.58)+17*A,T=-19*Mt(e,1.9,1.966,2.003,2.22),s==="feint"){let N=Mt(e,2.019,2.335,2.733,2.925);m=ti(m,[.48,.24,1.448,21],N),x=ti(x,[.189,-.396,1.342,95,-16],N),h-=N*6,f-=N*31,E=-8*N}else if(s==="counter"||s==="reach"){let N=s==="counter",U=Mt(e,2.012,2.274,2.78,2.959);m=ti(m,[.152,.437,.915,46],U),x=ti(x,Mh([[2.01,.184,-.445,1.033,55,-36],[2.173,.207,-.45,1.579,121,-21],[2.23,.342,-.364,1.692,92,-6],[2.32,.684,-.208,1.248,N?11:33,1],[2.37,.683,-.165,1.17,10,13],[2.529,.418,-.483,1.06,-15,-41],[2.8,.31,-.499,1.041,6,-32]],e),U),d-=(.105-.6*R)*A,f+=19*A,h+=5*A}else o||(m=ti(m,[.445,.268,1.34,14],A));s!=="break"&&(d+=.055*M);let k=Mt(e,2.79,2.857,2.902,3.139);T-=k*(s==="break"?33:13),g+=k*6,o||(T*=.6,h+=k*5)}else{d+=v*_*.79,x[2]-=v*(_*.15+(a.mace?0:.065)),x[0]-=v*_*.15,!i.mace&&e<.6&&(x[4]-=10*Mt(e,.3,.4,.46,.6));let k=o?1:.54;if(T=-24*Mt(e,.72,.769,.791,.967)*k,(!o||i.role===2)&&(m=ti(m,[.427,.093,1.385,-14],Mt(e,.513,.694,.747,.881))),!o&&s==="feint"&&(h-=y*2),E=29*Mt(e,.72,.783,.81,.94)-12*w+25*A,s==="feint"){let N=Mt(e,2.02,2.26,2.837,3.122);x=ti(x,Mh([[2.03,.208,-.442,1.233,67,-14],[2.24,.274,-.42,1.644,114,-14],[2.351,.51,-.31,1.469,57,-16],[2.49,.366,-.535,1.007,13,-71],[2.645,.443,-.52,.826,3,-72],[2.737,.589,-.372,.821,-6,-38],[2.79,.7,-.26,.847,o?0:-14,-2],[2.873,.722,.027,.755,-18,44],[2.96,.593,.105,.725,-34,58],[3.13,.482,-.102,.792,-31,13]],e),N),d+=.18*M,u-=.079*M,h+=7*M,f+=8*M}else if(s==="counter"||s==="reach"){let N=s==="counter",U=Mt(e,2.038,2.265,2.91,3.255);N&&(m=ti(m,[.511,.223,1.326,-9],Mt(e,2.09,2.3,2.358,2.57))),x=ti(x,Mh([[2.026,.211,-.413,1.11,74,-23],[2.335,.248,-.408,N?.969:1.1,N?18:33,-27],[2.532,.236,-.464,1.223,N?62:6,-11],[2.702,.396,-.27,1.252,N?35:2,3],[2.79,.721,-.127,1.248,N?9:4,2],[2.845,.765,-.089,1.207,N?-4:1,1],[2.95,.606,-.203,.903,-25,-21],[3.21,.47,-.419,.929,-31,-36]],e),U);let H=_+.037;d+=(H-.036)*M,N||(d+=.17*A,h-=10*A),N&&(d-=.077*A),u+=.015*M,h-=6*M}else d+=_*(.88*A+.77*M),x[0]-=_*.15*(M+A),x[2]-=_*.24*M;if(!o){let N=un(e,3.25,3.8);x=ti(x,[.322,-.341,1.35,54,-7],N),d+=.136*N}}let I=1-un(e,2.78,3.02);return x[2]=Dn(x[2],.048-i.arm*An(x[3]*nr)*I),{r,d,z:u,lean:h,twist:f,roll:g,tilt:E,hand:x,guard:m,fall:p,flinch:T}}function OS(n,e,t,i,r){let[s,o,a]=US(n,e,t),l=.173*i;if(n){if(t>2.79)if(r.set){let c=un(t,e?3.064:3.14,e?3.477:3.585),d=Mt(t,e?3.06:3.179,e?3.31:3.427,e?3.315:3.434,e?3.574:3.68);s=bo(s,e?-.7:-.633,c),o=.17*d-.009*c,l+=i*.073*c,a=-84*c-14*d}else if(e===1){let c=Ct((t-2.838)/.246);s-=.273*mc(c),o+=.08*An(Di*c)}else{let c=Ct((t-3.049)/.228);s-=.298*mc(c),o+=.065*An(Di*c)}}else{if(!r.set&&e===0){let c=Ct((t-3.49)/.225);s-=.148*mc(c)}e===1&&(l-=.082*i*Mt(t,1.722,1.946,2.22,2.57))}return[[s,l,o+.092],a]}function zS(n,e,t,i){let r=e-2.832,s=Sh(n,2.832,i),o=s.hand,a=o[0]-s.d,l=o[1],c=o[2],d=Ct(r/.319),u=un(r,.3,.665),h=bo(o[3],-3,d)+4*Mt(r,.32,.36,.365,.439),f=bo(o[4],63,d)+76*u,g=Dn(.064-t.arm*An(nr*h),c-1.88*r-4.91*r*r,.066+.086*Mt(r,.319,.372,.387,.46));return zr(Bi(a+.123*d-.108*u,l+.702*d+.303*u,g),Ui(f),vs(90-h),Ui(74*d+93*u))}function jx(n,e,t,i){let r=i.men[e],s=r.role,o=r.p,{d:a,z:l,lean:c,twist:d,roll:u,tilt:h,hand:f,guard:g,fall:x,flinch:m,r:p}=Sh(e,t,i),v=Ui(180*e),y=(X,q,J=0,ie=0)=>n.items.push({part:X,m:En(v,q),info:[e,s,J,ie]}),b=Bi(-a,0,l),w=zr(b,vs(c),uh(u),Ui(d));y("coat",En(w,xs(s?.92:1,s?.958:1,1))),y(s?"smock":"skirt",zr(b,vs(c*(.38+.56*x)),uh(u*.47),Ui(d*.48),xs(1.055-.43*x,1.021,s?.835:1)));let A=zr(Bi(...Nn(w,0,0,.559)),Ui(d*.17),vs(bo((s?4:9)+c*.24+5*un(t,2.12,2.51)+(!p&&i.set?17*un(t,2.945,3.512):0)+m,c+4,un(x,0,.946))),Bi(0,0,.101));y([e?"helmB":"helm","hood","cap"][s],A),n.heads[e]=Nn(En(v,A));for(let X=0;X<2;X++){let q=e?1-2*X:2*X-1,J=Nn(En(b,Ui(e?-18:17)),0,.112*q,0),[ie,W]=OS(p,X,t,q,i),G=Xp(J,ie,[1,q*(.475+x*2.8),1.42*x],.441,.447);y("thigh",gc(J,G),1),y("calf",gc(G,ie),1),y("boot",zr(Bi(...ie),Ui((X?48:14)*q),vs(W),Bi(0,0,-.093)),1),n.feet.push(...Nn(v,...ie).slice(0,2))}let[M,E,T,_,R]=f,I=zr(Bi(M-a,E,T),Ui(R),vs(90-_)),k=p&&i.set&&t>2.832?zS(e,t,r,i):I;if(r.mace){y("shaft",En(k,xs(1,1,r.arm/.54)),0,1);let X=Ct(Or(o[1]/1.23)*(1+(o[2]-29)*.009),.83,1.21);y("mace",zr(k,Bi(0,0,r.arm),xs(X)),0,1)}else r.custom?y("commission",k,0,1):y(i.set?"sword":"rebated",En(k,xs(Ct(Or(o[1]/1.2)*(1+(o[2]-10)*.012),.83,1.19),1,r.arm/.884)),0,1);y("hand",I),n.hands[e]=Nn(En(v,k)),n.tips[e]=Nn(En(v,k),0,0,r.arm);let[N,U,H,B]=g,P=zr(Bi(N-a,U,H),Ui(B),vs(h),uh(u*.7+x*77));y(s?"buckler":e?"cross":"heater",P);let F=En(P,Bi(-.093,s?0:-.11,.012));y("hand",F),n.shields[e]=Nn(En(v,P),.07,0,0);for(let X of[-1,1]){let q=Nn(w,0,X*.218,.411),J=Nn(X<0?I:F),ie=Xp(q,J,X<0?[-.27,-.85,-1+.95*x]:[-.84,1,-.64+x],.334,.354);if(X>0){let W=[P[0],P[4],P[8]],G=Ra(Nr(ie,Nn(P)),W);G>-.103&&(ie=Ca(ie,Dr(W,-.103-G)))}x&&(ie=ti(ie,[-a-.123,X*.382,.103],un(x,.6,1)),ie[2]=Dn(.095,ie[2])),y("upper",gc(q,ie)),y("lower",gc(ie,J))}}function Th(n,e,t=!1){let i=n.win?0:1,r=i?-1:1,s=un(e,2.275,2.78)*(1-un(e,2.879,3.58)),o=un(e,3.044,3.715),a=Mt(e,1.27,1.86,1.998,2.385),l=Mt(e,.68,1.166,1.341,1.895),c=o*(n.set?.339:.058),d=(.113*a-.32*l+.447*s+.548*o+.115*Mt(e,3.12,3.339,3.46,3.817)*+!!n.set)*r,u=.089*Mt(e,0,.103,.18,.325)+.104*Mt(e,.407,.548,.61,.725)+.115*Mt(e,1.18,1.34,1.426,1.517)+.184*Mt(e,2.426,2.612,2.68,2.806),h=t?4.2:4.37-.17*An(e*3.75)-.72*a-1.014*s+.086*o+u*1.6,f=0,g=0;t||wc.forEach((y,b)=>{if(b===4&&(!n.set||n.tech==="feint"||n.tech==="reach")||b===6&&!n.set)return;let w=e-y;if(w<0||w>.204)return;let A=[.028,.042,.023,.034,.037,.079,.026][b],M=w*49;f+=Ur(M)*A*Math.exp(-w*19),g+=An(M*1.28)*A*r*(b%2?-1:1)*Math.exp(-w*22)});let x=n.tech==="feint"?-.22:.111,m=[d+g,-.015,1.042+u+s*x+.108*a-c+f],p=[m[0]+(-.669+1.5*un(e,0,1.49)-1.79*un(e,1.5,2.46)+1.85*un(e,2.52,3.795))*r,-5.12,1.244+.23*l+.166*a-.126*s+.266*o],v={target:m,eye:p,width:h,proj:gx(h,p,m),items:[],feet:[],set:n.set,tips:[],shields:[],hands:[],heads:[],frame:[h/5.15,Ct(m[0]/5.15-.057*(p[0]-m[0]),h/10.3-.499,.499-h/10.3),Ct((m[2]-1.08)/2.897,h/10.3-.499,.499-h/10.3),h]};return jx(v,0,e,n),jx(v,1,e,n),v}function HS(n){return new Promise((e,t)=>{let i=new Image;i.onload=()=>e(i),i.onerror=t,i.src=n})}async function GS(n){let e={},t=await fetch(n);if(!t.ok)throw Error("Missing fighters");let i=await new Response(t.body.pipeThrough(new DecompressionStream("deflate"))).arrayBuffer(),r=new DataView(i),s=0;for(;s<i.byteLength;){let l="",c=r.getUint8(s++);for(let g=0;g<c;g++)l+=String.fromCharCode(r.getUint8(s++));let d=r.getUint32(s,!0),u=r.getUint32(s+4,!0);s+=8;let h=new Float32Array(d*12),f=new Uint16Array(u);for(let g=0;g<12;g++)for(let x=g;x<d*12;x+=12)g<3||g===6||g===7?(h[x]=r.getInt16(s,!0)/(g<3?23e3:1e4),s+=2):g<6?h[x]=r.getInt8(s++)/125:h[x]=r.getUint8(s++)/(g<11?255:1);for(let g=0,x=0;g<u;g++)x+=r.getInt16(s,!0),f[g]=x,s+=2;e[l]={v:h,ix:f}}let o=e.sword.v;for(let l=0;l<o.length;l+=12)o[l+11]===6&&o[l+8]<.25&&(o[l+8]=.138,o[l+9]=.36,o[l+10]=.196);let a=o.slice();for(let l=0;l<a.length;l+=12)a[l+2]>.87&&(a[l]=Math.sign(a[l])*Dn(Ni(a[l]),.006),a[l+1]*=1.55);return e.rebated={v:a,ix:e.sword.ix},e}var VS=["marl-ford","blackthorn-wood","tanners-lane"];async function Jx(n,e,t){let i=[],[r]=await Promise.all([GS(n+"fighters.bin"),...e.map(async s=>{i[s]=await HS(n+VS[s]+".webp")})]);return t&&(r.commission=t),{meshes:r,art:i}}function Qx({off:n,stage:e,view:t,art:i,meshes:r}){let s=n.getContext("webgl2",{alpha:!1,antialias:!0,preserveDrawingBuffer:!0,failIfMajorPerformanceCaveat:!1});if(!s)return null;let o=s.getExtension("WEBGL_debug_renderer_info");if(o&&/swiftshader|llvmpipe|software/i.test(s.getParameter(o.UNMASKED_RENDERER_WEBGL)))return null;let a=n.width,l=n.height;function c(w,A){let M=s.createProgram();for(let[T,_]of[[w,s.VERTEX_SHADER],[A,s.FRAGMENT_SHADER]]){let R=s.createShader(_);if(s.shaderSource(R,`#version 300 es
precision highp float;precision highp int;precision highp sampler2DShadow;
`+T),s.compileShader(R),!s.getShaderParameter(R,s.COMPILE_STATUS))throw Error(s.getShaderInfoLog(R));s.attachShader(M,R)}if(s.linkProgram(M),!s.getProgramParameter(M,s.LINK_STATUS))throw Error(s.getProgramInfoLog(M));let E={};for(let T=0;T<s.getProgramParameter(M,s.ACTIVE_UNIFORMS);T++){let _=s.getActiveUniform(M,T).name;E[_.split("[")[0]]=s.getUniformLocation(M,_)}return{a:M,U:E}}let d=c(`layout(location=0) in vec3 vertex;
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
 }`),f=(w,A)=>s.uniformMatrix4fv(w,!1,[A[0],A[4],A[8],A[12],A[1],A[5],A[9],A[13],A[2],A[6],A[10],A[14],A[3],A[7],A[11],A[15]]);for(let w of Object.values(r))w.arr=s.createVertexArray(),s.bindVertexArray(w.arr),s.bindBuffer(s.ARRAY_BUFFER,s.createBuffer()),s.bufferData(s.ARRAY_BUFFER,w.v,s.STATIC_DRAW),s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,s.createBuffer()),s.bufferData(s.ELEMENT_ARRAY_BUFFER,w.ix,s.STATIC_DRAW),[3,3,2,4].forEach((A,M)=>{s.enableVertexAttribArray(M),s.vertexAttribPointer(M,A,s.FLOAT,!1,48,[0,12,24,32][M])});s.bindVertexArray(null);let g=s.TEXTURE_2D;function x(w,A=!1){s.activeTexture(s.TEXTURE0+w);let M=s.createTexture();s.bindTexture(g,M);for(let E of[s.TEXTURE_WRAP_S,s.TEXTURE_WRAP_T])s.texParameteri(g,E,A?s.REPEAT:s.CLAMP_TO_EDGE);for(let E of[s.TEXTURE_MIN_FILTER,s.TEXTURE_MAG_FILTER])s.texParameteri(g,E,s.LINEAR);return M}let m=768,p=x(0);s.texImage2D(g,0,s.DEPTH_COMPONENT24,m,m,0,s.DEPTH_COMPONENT,s.UNSIGNED_INT,null),s.texParameteri(g,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(g,s.TEXTURE_COMPARE_FUNC,s.LEQUAL);let v=s.createFramebuffer();if(s.bindFramebuffer(s.FRAMEBUFFER,v),s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,g,p,0),s.drawBuffers([s.NONE]),s.readBuffer(s.NONE),s.checkFramebufferStatus(s.FRAMEBUFFER)!==s.FRAMEBUFFER_COMPLETE)return null;x(1,!0),s.texImage2D(g,0,s.R8,512,512,0,s.RED,s.UNSIGNED_BYTE,Uint8Array.from({length:512*512},()=>Math.random()*256)),s.generateMipmap(g),s.texParameteri(g,s.TEXTURE_MIN_FILTER,s.LINEAR_MIPMAP_LINEAR),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!0),i.forEach((w,A)=>{w&&(x(2+A),s.texImage2D(g,0,s.RGB,s.RGB,s.UNSIGNED_BYTE,w))});let y=w=>(s.useProgram(w.a),f(w.U.light,xx),w.U),b=y(u);return s.uniform1i(b.sm,0),s.uniform1i(b.grain,1),s.uniform3fv(b.sun,_o),b=y(h),s.uniform1i(b.sm,0),w=>{if(s.isContextLost())return!1;function A(E){for(let T of w.items){f(E.model,T.m),E.info&&s.uniform4fv(E.info,T.info);let _=r[T.part];s.bindVertexArray(_.arr),s.drawElements(s.TRIANGLES,_.ix.length,s.UNSIGNED_SHORT,0)}}s.enable(s.DEPTH_TEST),s.bindFramebuffer(s.FRAMEBUFFER,v),s.viewport(0,0,m,m),s.clear(s.DEPTH_BUFFER_BIT),A(y(d)),s.bindFramebuffer(s.FRAMEBUFFER,null),s.viewport(0,0,a,l),s.bindVertexArray(null),s.disable(s.DEPTH_TEST);let M=y(h);return s.uniform1i(M.field,2+w.set),s.uniform2fv(M.feet,w.feet),s.uniform3fv(M.eye,w.eye),s.uniform3fv(M.pt,w.target),s.uniform4fv(M.framing,w.frame),s.drawArrays(s.TRIANGLES,0,3),s.enable(s.DEPTH_TEST),s.clear(s.DEPTH_BUFFER_BIT),M=y(u),f(M.proj,w.proj),s.uniform3fv(M.eye,w.eye),A(M),t.drawImage(n,0,0,e.width,e.height),!0}}function WS(n,e){let{v:t,ix:i}=n,r={commission:.005,sword:.007,rebated:.007,mace:.009,shaft:.013,helm:.017,helmB:.017,cap:.016,hood:.016,upper:.02,hand:.019,heater:.011,cross:.011,skirt:.013,coat:.016,smock:.012}[e]||.025,s=new Map,o=new Uint16Array(t.length/12),a=[],l=[];for(let c=0;c<t.length;c+=12){let d=((gs(t[c]/r)*160+gs(t[c+1]/r))*240+gs(t[c+2]/r))*32+t[c+11],u=s.get(d);u||(u=a.length/12,a.push(...t.subarray(c,c+12)),u++,s.set(d,u)),o[c/12]=u-1}for(let c=0;c<i.length;c+=3){let d=o[i[c]],u=o[i[c+1]],h=o[i[c+2]];d!==u&&d!==h&&u!==h&&l.push(d,u,h)}return{v:new Float32Array(a),ix:new Uint16Array(l)}}function tm({stage:n,view:e,art:t,meshes:i}){let r={};for(let[p,v]of Object.entries(i))r[p]=WS(v,p);let s=!1,o=document.createElement("canvas"),a=o.getContext("2d",{willReadFrequently:!0,alpha:!1}),l=0,c=0,d,u,h,f=new Float32Array(Math.max(...Object.values(i).map(p=>p.v.length/12))*6),g=Float32Array.from({length:32768},()=>Math.random()-.5);function x(p,v,y,b){let w=f[p],A=f[p+1],M=f[v]-w,E=f[v+1]-A,T=f[y]-w,_=f[y+1]-A,R=M*_-E*T;if(Ni(R)<.127)return;let I=Dn(0,Math.ceil(w+Fr(0,M,T))),k=Dn(0,Math.ceil(A+Fr(0,E,_))),N=Fr(l-1,Math.floor(w+Dn(0,M,T))),U=Fr(c-1,Math.floor(A+Dn(0,E,_)));if(N<I||U<k)return;let H=_/R,B=-T/R,P=-E/R,F=M/R,X=f[p+2],q=f[v+2]-X,J=f[y+2]-X,ie=f[p+3],W=f[p+4],G=f[p+5],ne=f[v+3]-ie,ee=f[v+4]-W,ge=f[v+5]-G,Re=f[y+3]-ie,_e=f[y+4]-W,Ce=f[y+5]-G;for(let Ae=k;Ae<=U;Ae++){let V=H*(I-w)+B*(Ae-A),C=P*(I-w)+F*(Ae-A),ce=Ae*l+I;for(let Q=I;Q<=N;Q++,ce++,V+=H,C+=P){if(V<-1e-4||C<-1e-4||V+C>1.0001)continue;let le=X+q*V+J*C;if(le>=d[ce])continue;d[ce]=le;let $=g[ce&32767],Z=b===4?$*33+((Q+(Ae>>1))%3===0?20:-12):b===1||b===2?$*15:$*9,re=ce*4;h[re]=ie+V*ne+C*Re+Z,h[re+1]=W+V*ee+C*_e+Z,h[re+2]=G+V*ge+C*Ce+Z}}}function m(p,v){let{v:y,ix:b}=s&&r[p.part]||i[p.part],w=p.m,A=En(v.proj,w),[M,E,T,_]=p.info,R=1/(w[0]*w[0]+w[4]*w[4]+w[8]*w[8]),I=1/(w[1]*w[1]+w[5]*w[5]+w[9]*w[9]),k=1/(w[2]*w[2]+w[6]*w[6]+w[10]*w[10]),[N,U,H]=Br(Nr(v.eye,Nn(w)));for(let B=0,P=0;B<y.length;B+=12,P+=6){let F=y[B],X=y[B+1],q=y[B+2],J=A[12]*F+A[13]*X+A[14]*q+A[15];f[P]=l*(.5+.5*(A[0]*F+A[1]*X+A[2]*q+A[3])/J),f[P+1]=c*(.5-.5*(A[4]*F+A[5]*X+A[6]*q+A[7])/J),f[P+2]=J;let ie=y[B+3]*R,W=y[B+4]*I,G=y[B+5]*k,ne=w[0]*ie+w[1]*W+w[2]*G,ee=w[4]*ie+w[5]*W+w[6]*G,ge=w[8]*ie+w[9]*W+w[10]*G,Re=1/(Or(ne*ne+ee*ee+ge*ge)||1),_e=ne*N+ee*U+ge*H;_e<0&&(Re=-Re),ne*=Re,ee*=Re,ge*=Re,_e=Ct(_e*Re);let Ce=y[B+8],Ae=y[B+9],V=y[B+10],C=y[B+11];M&&Ae>Ce*1.5&&(Ce=.639,Ae=.123,V=.069),E&&(C===11&&(C=5),C===4&&(C=5,Ce=T?.215:M?.44:.11,Ae=T?.163:M?.102:.345,V=T?.121:M?.052:.19),T&&(C===1||C===2)&&(C=6,Ce=.23,Ae=.128,V=.065)),_&&C===3&&M&&(C=1,Ce=.68,Ae=.67,V=.61);let ce=Ct(-ne*.487+ee*.53+ge*.696),Q=1-_e;Q*=Q;let le=Q*Q,$=.86+.14*Ct((w[11]+w[10]*q)*.86);if(C===1||C===2||C===3||C===10){let Z=2*_e*ne-N,re=2*_e*ee-U,L=2*_e*ge-H,S=L<0?.12-.26*L:L<.19?.12+L*4.6:1.13-L*.65,O=Ct(Z*_o[0]+re*_o[1]+L*_o[2]),K=O*O;K*=K,K*=K;let j=(C===10?.66:.23)+S*(C===2?.82:1)+g[B&32767]*.122+K*K*1.96;Ce=Ce*j+.38*le,Ae=Ae*(j+.024)+.343*le,V=V*(j+.061+L*.078)+.317*le}else{if(C===11&&Ni(F)>.078){let S=Ni(X);(M?S<.028&&q>.135&&q<.405||S<.137&&Ni(q-.295)<.026:S<.14&&Fr(Ni(q-.241+.59*S),Ni(q-.342+.59*S))<.024)&&(Ce=.91,Ae=.798,V=.572)}let Z=.16*ce+.15*le*ce,re=C===4?.86:1,L=(.665+ge*.186+.73*ce+.13*Ni(ne)+g[B*5&32767]*.124)*re;Ce=Ce*L+Z,Ae=Ae*(L+.039)+Z*.79,V=V*(L+.062)+Z*.5}f[P+3]=Ce*259*$,f[P+4]=Ae*264*$,f[P+5]=V*264*$+4}for(let B=0;B<b.length;B+=3)x(b[B]*6,b[B+1]*6,b[B+2]*6,E?5:y[b[B]*12+11])}return(p,v)=>{s=v;let y=s?576:896;l!==y&&(l=o.width=y,c=o.height=l*9/16,d=new Float32Array(l*c)),d.fill(99);let[b,w,A]=p.frame;a.drawImage(t[p.set],l*(.5-(.5+w)/b),c*(.5-(.5-A)/b),l/b,c/b),a.beginPath();let M=(E,T,_,R)=>{let I=Nn(E,T,_,R),k=xc(p.proj,I[0]+.7*I[2],I[1]-.76*I[2],.003);return[k[0]*l,k[1]*c]};for(let E of p.items){let T={thigh:.105,calf:.072,upper:.08,lower:.067,boot:.109,coat:.207,smock:.229,skirt:.193,helm:.137,helmB:.136,hood:.137,cap:.14,heater:.285,buckler:.197,cross:.285,commission:.02,sword:.02,rebated:.02,shaft:.023,mace:.072}[E.part];if(!T)continue;let[_,R]=M(E.m,0,0,0),[I,k]=M(E.m,0,0,E.part==="coat"?.474:T<.106?.9:0),N=T*l/p.width;a.moveTo((_+I)/2,(R+k)/2),a.ellipse((_+I)/2,(R+k)/2,yo(I-_,k-R)*.54+N,N*.81,Math.atan2(k-R,I-_),0,Di*2)}a.fillStyle="rgba(19,20,26,.34)",a.fill();for(let E of p.items)if(E.part==="coat"&&E.m[11]<.39){let[T,_]=M(E.m,0,0,.255);a.beginPath(),a.ellipse(T,_,l*.118,c*.035,0,0,2*Di),a.fill()}for(let E=0;E<8;E+=2){let[T,_]=xc(p.proj,p.feet[E],p.feet[E+1],0);a.beginPath(),a.ellipse(T*l,_*c,l*.046,c*.015,0,0,Di*2),a.fill()}u=a.getImageData(0,0,l,c),h=u.data;for(let E of p.items)m(E,p);return a.putImageData(u,0,0),e.drawImage(o,0,0,n.width,n.height),!0}}function ev(n,e,t,i,r){if(r<0)return;let s=n.width,o=n.height,a=e.createLinearGradient(0,0,0,o);if(a.addColorStop(0,"#ffdd8a13"),a.addColorStop(.55,"#65331000"),a.addColorStop(1,"#19100720"),e.fillStyle=a,e.fillRect(0,0,s,o),i.set===1){let h=e.createRadialGradient(s*.18,-16,0,s*.18,-16,s*.5);h.addColorStop(0,"#ffdf8b2b"),h.addColorStop(1,"#fab35900"),e.fillStyle=h,e.fillRect(0,0,s,o*.92);for(let f=0;f<41;f++){let g=f*277%s+An(f+r*.85)*9,x=(f*59+r*8+50)%o;e.fillStyle="rgba(255,244,191,"+(.18+.13*Ur(f*12+r*2))+")",e.fillRect(g,x,1.8,1.8)}}let l=t.win?0:1,c=1-l,d=l?-1:1,u=h=>{let f=xc(i.proj,...h);return[f[0]*s,f[1]*o]};if(e.save(),r>.025&&r<3.16)for(let h=0;h<2;h++){let f=Sh(h,r-.021,t),[g,x,m,p,v]=f.hand,y=t.men[h];if(f.r&&r>2.832)continue;let b=h?-1:1,w=Ur(p*nr),A=[b*(g-f.d),b*x,m],M=Ca(A,Dr([b*Ur(v*nr)*w,b*An(v*nr)*w,An(p*nr)],y.arm)),[E,T]=u(i.tips[h]),[_,R]=u(M),[I,k]=u(i.hands[h]),[N,U]=u(A),H=yo(E-_,T-R);if(H<19)continue;let B=Ct((H-19)/58),P=e.createLinearGradient(_,R,E,T);if(P.addColorStop(0,"rgba(170,165,147,0)"),P.addColorStop(.85,y.mace?"#906945":"#cbd3df"),P.addColorStop(1,y.mace?"#5b4335":"#f8f8ff"),e.globalAlpha=.207*B,e.fillStyle=P,e.beginPath(),e.moveTo(I,k),e.lineTo(E,T),e.lineTo(_,R),e.lineTo(N,U),e.fill(),y.mace){let F=e.createLinearGradient(_,R,E,T);F.addColorStop(0,"#90939c00"),F.addColorStop(.7,"#848186aa"),F.addColorStop(1,"#d6d5cb"),e.strokeStyle=F,e.lineWidth=s*.127/i.width,e.globalAlpha=.39*B,e.beginPath(),e.moveTo(_,R),e.lineTo(E,T),e.stroke()}e.globalAlpha=.19*B,e.strokeStyle=P,e.lineWidth=1.4,e.beginPath(),e.moveTo(_,R),e.lineTo(E,T),e.stroke()}for(let[h,f]of wc.entries()){let g=r-f;if(h===6||g<0||g>.152||h===4&&["feint","reach"].includes(t.tech))continue;let x=Th(t,f),m=[x.shields[c],t.set&&t.men[l].role!==2?x.heads[l]:x.shields[l],[-.177*d,.002,1.385],x.shields[l],t.tech==="break"?x.shields[c]:x.shields[l],t.tech==="break"?x.tips[l]:ti(x.hands[l],x.tips[l],.92)][h],[p,v]=u(m),y=[.73,.75,1,.4,.71,1.15][h],b=gs(y*14),w=h===3||h===0&&!t.men[c].role||h===1&&!t.set||h===5&&(t.tech!=="break"||t.men[c].role===2);e.globalCompositeOperation=w?"source-over":"lighter";let A=Ct(1-g/.061);if(A>0&&!w){let M=e.createRadialGradient(p,v,0,p,v,34*y);M.addColorStop(0,"#ffefcf"),M.addColorStop(.25,"#ffb64078"),M.addColorStop(1,"#ff963500"),e.globalAlpha=A*.76,e.fillStyle=M,e.fillRect(p-45,v-45,90,90)}for(let M=0;M<b;M++){let E=g+.009,T=h*9+M*2.4,_=y*(163+M*143%424),R=Ur(T)*_,I=An(T)*_-.14*_,k=p+R*E,N=v+I*E+342*E*E;e.strokeStyle=w?M%2?"#604021":"#ffe0a6":M%2?"#ffa645":"#fff0c2",e.globalAlpha=Ct(1-g/(.079+M*.005))*(w?.76:.94),e.lineWidth=M%3===2?1:1.8,e.beginPath(),e.moveTo(k,N),e.lineTo(k+R*.017,N+I*.017),e.stroke()}e.globalCompositeOperation="source-over"}for(let[h,f,g]of[[.246,-.54,.4],[.472,1.24,.38],[.944,-1.57,.6],[1.097,.25,.54],[1.504,-.57,.54],[1.895,-.225,.7],[2.11,1.18,.53],[2.739,.07,.66],[3.15,.63,.45],[3.356,1.59,1.52]]){let x=r-h;if(x<0||x>.45||h>3&&!i.set)continue;let[m,p]=u([d*f,-.19,.032]);for(let v=0;v<(g>1?18:6);v++){let y=An(v*17+h)*g,b=v*47%120*g,w=m+y*(39+190*x),A=p-b*x,M=(.68+g)*(5+x*37);e.globalAlpha=.27*(1-x/.45);let E=e.createRadialGradient(w,A,0,w,A,M);E.addColorStop(0,"#ffeac0"),E.addColorStop(1,"#d0ae7700"),e.fillStyle=E,e.fillRect(w-M,A-M,2*M,2*M);let T=b*2.5*x-420*x*x;T>0&&(e.fillStyle=v%2?"#bfa261":"#3b2d1e",e.globalAlpha=.8*(1-x/.45),e.fillRect(w+y*16,p-T,2+v%3,2))}}e.restore()}var Fi=4.04;function tv(n,{base:e="assets/",sets:t=[0,1,2],weapon:i,onFrame:r=()=>{},onEnd:s=()=>{},sound:o=!0,low:a=!1}={}){let l=document.createElement("canvas"),c=n.getContext("2d",{alpha:!1});l.width=n.width=896,l.height=n.height=504;let d,u,h,f,g=0,x=!1,m,p=!1,v=1,y,b,w,A,M=[],E=Jx(e,t,i);for(let F of new Set(t.map(X=>+(X!==0)))){let X=F?"combat.mp3":"tournament.mp3";M[F]=fetch(e+X).then(q=>q.arrayBuffer()).then(async q=>new OfflineAudioContext(1,1024,44100).decodeAudioData(q)).catch(()=>null)}let T=E.then(F=>{if(!p){if(d={...F,off:l,stage:n,view:c},!a)try{u=Qx(d)}catch(X){console.warn("Using software rendering",X)}u||(h=tm(d))}});function _(F=!1){if(p||!f||!d)return;let X=Th(f,g,F);(!u||!u(X))&&(u=null,h??=tm(d),h(X,x)),ev(n,c,f,X,g),r(g,x)}function R(){b&&(A&&b.stop(),b.disconnect()),b=w=A=null}async function I(){try{y??=new AudioContext({latencyHint:"interactive"});let F=b=y.createBufferSource(),[X]=await Promise.all([M[f.set?1:0],y.resume()]);if(!X||F!==b||!x||g>=Fi)return;let q=y.createGain();w=y.createGain(),w.gain.value=o?1:0,F.connect(q).connect(w).connect(y.destination);let J=y.currentTime;if(F.buffer=X,F.playbackRate.value=v,f.set&&["feint","reach"].includes(f.tech))for(let[ie,W]of[[2.267,1],[2.308,.09],[2.477,.09],[2.563,1]])g>=ie?q.gain.value=W:q.gain.linearRampToValueAtTime(W,J+(ie-g)/v);F.start(J,g),A={now:J,offset:g}}catch{p||(A=null)}}function k(){x=!1,cancelAnimationFrame(m),R()}function N(F,X=0,q=!1){f=F,U(X,q)}function U(F,X=!1){k(),g=Ct(F,0,Fi),_(X)}function H(){if(!f||!d||p||x)return;g>=Fi&&(g=0),x=!0,v=Ct(1+(450-f.recovery)*32e-5,.968,1.047),o&&I();let F=g,X=performance.now();function q(){if(!x||p)return;let J=F+(performance.now()-X)*.001*v;if(A&&y.state==="running"){let ie=A.offset+(y.currentTime-A.now-Math.min(.06,y.outputLatency||.01))*v;ie>=0&&Math.abs(ie-J)<.6&&(J=ie+(u?.006:.016))}for(let ie of wc)if(g<ie&&J>=ie-.005&&J<ie+.103){J=ie+.005;break}if(g=Ct(J,g,Fi),g>=Fi){k(),_(),s();return}_(),m=requestAnimationFrame(q)}m=requestAnimationFrame(q)}function B(F){o=F,w?w.gain.setTargetAtTime(F?1:0,y.currentTime,.005):F&&x&&(R(),I())}function P(){p=!0,k(),y?.close().catch(()=>{}),a||l.getContext("webgl2")?.getExtension("WEBGL_lose_context")?.loseContext(),u=h=d=null}return{ready:T,select:N,play:H,pause:k,seek:U,setSound:B,dispose:P,get playing(){return x},get time(){return g}}}function qS(n){if(n.type!==0||n.parts?.length!==4||!n.verdict||!["hammer","quench","grind"].every(h=>Number.isFinite(n.results?.[h]?.score)))return;let e=n.patronId==="mara"&&n.title==="Last Crossing";if(!e&&!(n.patronId==="iven"&&n.title==="First Light"))return;let t=pi(n),i=t?Xx(e,n.finished):XS(e,n),{film:r,action:s,observations:o}=i,{win:a}=r,l=t?n.plan.intent:0,c=e?0:1,d=t?[c,l===c?1-c:l,4].map(h=>o[h]):o;return{film:r,result:e?a?"Won the final 2\u20131":"Lost the final 1\u20132":a?"The patrolman survived":"The patrolman fell",action:s,notes:d,maraDemo:e&&dr==="last-crossing",fighter:"fighter"in i?i.fighter:void 0,witness:!e&&!a,measured:t,label:e?"Watch final":"Watch fight",title:e?"Marl Ford \xB7 Tournament final":"Blackthorn Wood \xB7 Ambush",fighters:e?["Mara\u2019s brother","Sir Beran"]:["Iven\u2019s patrolman","Will Fen"]}}function XS(n,e){let[,t,i,r,s,o]=Array.isArray(e.stats)&&e.stats.length===6&&e.stats.every(v=>Number.isFinite(+v))?e.stats:Lr(0,e.parts).stats,{hammer:a,quench:l,grind:c}=e.results,d=(a.score+l.score+c.score)/3,u=Math.min(1,.82+(Number(r)-50)*.004),h=Math.round(385+(+s-1.3)*42-(t-50)*4-(i-41)*2+(100-d)*.95),g=(n?-8:3)+(d-72)*.38+(i-41)*.22>=0,x=u>.894?"reach":h<364?"feint":"counter",m={men:[{role:0,mace:!1,custom:!0,arm:u,p:[(u-.074)*100,+s,o]},{role:n?0:1,mace:!n,arm:n?.934:.54,p:n?[86,1.24,11]:[65,1.23,29]}],set:n?0:1,recovery:h,win:g,tech:g?x:n?"feint":"break"},p=g?{reach:"He kept his distance and landed the point as the other man stepped in.",counter:"He turned the blow aside and struck before the guard came back up.",feint:"He drew the guard high and cut beneath it."}[x]:n?"My brother took the bait. He raised his shield and left his leg open.":"The rebel knocked his guard aside. He never got it back up.";return{film:m,action:p,observations:["Shape "+a.score,"Quench "+l.score,"Edge "+c.score]}}function $S(n,e){let t=[],i=[],r=new z,s=new z,o=new ot,a=e?Wx:n/8.15;for(let l of wt.children){if(!l.visible||l.geometry.type==="TubeGeometry")continue;let c=l.geometry,{position:d,normal:u}=c.attributes;if(!d||!u||l.userData.slot===2&&d.count>2e3)continue;l.updateMatrix(),o.getNormalMatrix(l.matrix);let f=l.material.uniforms?.tint?.value?.clone().convertLinearToSRGB(),g=l.userData.slot===2?6:l.userData.slot===0?1:3,x=t.length/12;for(let p=0;p<d.count;p++)r.fromBufferAttribute(d,p).applyMatrix4(l.matrix),s.fromBufferAttribute(u,p).applyNormalMatrix(o),t.push(r.y*a,r.z*a,e?(r.x-wh)*a+.074:(r.x+3.15)*a,s.y,s.z,s.x,0,0,f?.r??.29,f?.g??.21,f?.b??.13,g);let m=c.getIndex();for(let p=0;p<(m?.count??d.count);p++)i.push(x+(m?m.getX(p):p))}return{v:new Float32Array(t),ix:new Uint16Array(i)}}function nm(n,e,t,i,r,s="collection"){let o=qS(e);if(!o)return;let a=document.createElement("button");a.id="watchEncounter",a.textContent=o.label+" \xB7 "+o.title.split(" \xB7 ")[0],n.querySelector("#back").before(a);let l=()=>{let{film:c,title:d,fighters:u,result:h,action:f,notes:g,witness:x}=o;i.className=o.maraDemo?"encounter maraDemo":"encounter",i.innerHTML=`<small>${d}</small>
    <div class="sides"><strong>\u25C6 ${u[0]} \xB7 Your sword</strong><span>${u[1]} \u25C6</span></div>
    <canvas role="img" aria-label="${u[0]} in green against ${u[1]} in red"></canvas>
    <div class="playback"><button id="runFilm" disabled>Loading\u2026</button>
    <input aria-label="Fight timeline" type="range" min="0" max="${Fi*1e3}" step="1" disabled>
    <button id="filmSound" aria-label="Fight sound"></button><button id="showResult">Report</button></div>
    <section class="boutResult" hidden aria-live="polite"><small>${h}</small>
    <p></p><div class="by"></div><div class="standing"></div></section>`;let m=i.querySelector("#runFilm"),p=i.querySelector("#filmSound"),v=i.querySelector("input"),y=i.querySelector(".boutResult"),b=i.querySelector("small"),w=i.querySelector(".boutResult .by"),A=i.querySelector("#showResult"),M=y.querySelector("p"),E=e.promise||e.verdict;if(o.maraDemo&&o.fighter){M.textContent="\u201C"+o.fighter+"\u201D \u2014 "+u[0];let B=document.createElement("p");B.textContent="\u201C"+e.verdict+"\u201D \u2014 "+e.client,M.after(B)}else M.textContent="\u201C"+f+(x?"":" "+E)+"\u201D \u2014 "+(x?"A surviving scout":e.client);w.textContent=g.join("  \xB7  ");let T=[e.standing>0&&"+"+e.standing+" standing in "+e.regionId,e.referral&&"Referral",x&&e.client+" \xB7 \u201C"+E+"\u201D"];y.querySelector(".standing").textContent=T.filter(Boolean).join(" \xB7 ");let _=r(),R=!1;function I(){p.textContent=_?"Sound on":"Muted",p.setAttribute("aria-pressed",String(_))}function k(){y.hidden=!1,m.textContent="Replay",o.maraDemo&&y.scrollIntoView({block:"nearest"})}I();let N=tv(i.querySelector("canvas"),{base:"encounters/assets/",sets:[c.set],weapon:$S(c.men[0].arm,o.measured),sound:_,onFrame(B,P){v.value=String(Math.round(B*1e3));let F=P?"Pause":B>=Fi?"Replay":"Resume";m.textContent!==F&&(m.textContent=F)},onEnd:k});function U(){R||(R=!0,N.dispose(),document.removeEventListener("visibilitychange",H),i.contains(m)&&(i.replaceChildren(),i.className=""),a.isConnected&&!t.open&&a.focus())}function H(){document.hidden&&N.playing&&N.seek(N.time)}document.addEventListener("visibilitychange",H),t.addEventListener("close",U,{once:!0}),t.showModal(),rd(t),N.ready.then(()=>{R||!t.open||!i.contains(m)||(m.disabled=v.disabled=!1,N.select(c,y.hidden?0:Fi),y.hidden&&!document.hidden&&N.play(),document.activeElement?.id==="close"&&m.focus({preventScroll:!0}))}).catch(()=>{R||(b.textContent="The fight could not load. Your delivery is safe.",m.hidden=v.hidden=p.hidden=!0,i.querySelector("canvas").hidden=!0,k())}),A.onclick=()=>{N.seek(Fi),k()},m.onclick=()=>{N.playing?N.seek(N.time):(y.hidden=!0,o.maraDemo&&(t.scrollTop=0),N.play())},v.oninput=()=>{N.seek(+v.value/1e3),y.hidden=N.time<Fi},p.onclick=()=>{_=!_,N.setSound(_),I()}};a.onclick=l,o.maraDemo&&s==="delivery"&&l()}var nv=["a","b","x","y","lb","rb","lt","rt","view","menu",null,"rs","up","down","left","right"],xi=new WeakMap;function iv(n=0,e=0){let t=Math.hypot(n,e);if(t<=.2)return[0,0];let i=(Math.min(1,t)-.2)/(.8*t);return[n*i,e*i]}function YS(){let n=0,e=0;return(t,i,r,s)=>{let o=Math.abs(r),a=Math.abs(s),c=o>a+(Math.abs(n)===1?-.12:n?.12:0)?Math.sign(r):2*Math.sign(s),d=i||(Math.max(o,a)>=(n?.32:.45)?c:0),u=d!==n||t>=e?d:0;return u&&(e=t+(d===n?115:380)),n=d,u}}function rv(n){if(!navigator.getGamepads)return;let e=0,t=0,i="",r=YS(),s=[],o=!1,a=document.hasFocus();function l(){o&&n(null),o=!1,i="",t=0,r(0,0,0,0),s=[]}function c(f){if(e=requestAnimationFrame(c),document.hidden||!a)return;let g;try{g=Array.from(navigator.getGamepads()).find(R=>R?.connected&&R.mapping==="standard")}catch{cancelAnimationFrame(e),l();return}if(!g){i&&l();return}let x=g.index+":"+g.id;i!==x&&l();let[m,p]=iv(g.axes[0],g.axes[1]),[v,y]=iv(g.axes[2],g.axes[3]),b=nv.map((R,I)=>{let k=g.buttons[I];return!R||!k?!1:I===6||I===7?k.value>=(s[I]?.3:.55):k.pressed}),w=Math.max(0,Math.min(.1,(f-t)/1e3));if(t=f,!i){!b.some(Boolean)&&!m&&!p&&!v&&!y&&(i=x);return}let A=nv.find((R,I)=>b[I]&&!s[I])??null,M=s[7]&&!b[7];s=b;let E=Number(b[15])-Number(b[14]),T=Number(b[13])-Number(b[12]),_=r(f,E||T*2,m,p);(A||m||p||v||y||_)&&(o=!0),o&&n({press:A,direction:_,lx:m,ly:p,rx:v,ry:y,dt:w,lift:M,lt:b[6]?g.buttons[6].value:0,rt:b[7]?g.buttons[7].value:0,xHeld:b[2]})}e=requestAnimationFrame(c);let d=new AbortController,u={signal:d.signal,capture:!0};function h(){o&&(o=!1,n(null))}window.addEventListener("keydown",h,u),window.addEventListener("pointerdown",h,u),window.addEventListener("wheel",h,u),window.addEventListener("pointermove",h,u),window.addEventListener("blur",()=>{a=!1,l()},{signal:d.signal}),window.addEventListener("focus",()=>{a=!0},{signal:d.signal}),document.addEventListener("visibilitychange",l,u),window.addEventListener("gamepaddisconnected",l,u),window.addEventListener("pagehide",f=>{l(),f.persisted||(cancelAnimationFrame(e),d.abort())},u)}function sv(n,e){let t=document.createElement("dialog");return t.className="padSheet",t.setAttribute("aria-label",n),t.innerHTML="<small></small>"+e,t.querySelector("small").textContent=n,t.onclose=()=>t.remove(),document.body.append(t),t}function hn(n,e){if(!document.body.classList.contains("usingPad")){confirm(n)&&e();return}let t=sv("Confirm action",'<p></p><div class="row"><button autofocus id="declineAction">Cancel</button><button id="confirmAction">Confirm</button></div>');t.querySelector("p").textContent=n,t.querySelector("#declineAction").onclick=()=>t.close(),t.querySelector("#confirmAction").onclick=()=>{t.open&&(t.close(),e())},t.showModal()}function ov(n){if(document.body.classList.contains("usingPad"))return im(null,n);let e=prompt("Save name")?.trim().slice(0,48);e&&n(e)}function im(n,e){let t=n?.maxLength??48,i="ABCDEFGHIJKLMNOPQRSTUVWXYZ"+(n?"":"0123456789"),r=sv(n?"Initials":"Save name",`
    <output></output>
    <div class="padKeys">${Array.from(i,c=>"<button data-letter>"+c+"</button>").join("")}</div>
    <div class="row">
      ${n?"":'<button id="spaceKey">Space</button>'}
      <button id="eraseKey">Erase</button><button id="cancelKey">Cancel</button>
      <button id="doneKey">Done</button>
    </div>`),s=r.querySelector("#doneKey"),o=n?.value??"";function a(c){o=c.slice(0,t),r.querySelector("output").textContent=o+(o.length<t?"\u258F":""),s.disabled=!n&&!o.trim()}for(let c of r.querySelectorAll("[data-letter]"))c.onclick=()=>a(o+c.textContent);let l=r.querySelector("#spaceKey");l&&(l.onclick=()=>a(o+" ")),r.querySelector("#eraseKey").onclick=()=>a(o.slice(0,-1)),r.querySelector("#cancelKey").onclick=()=>r.close(),s.onclick=()=>{!r.open||s.disabled||(r.close(),e(o.trim()))},a(o),r.showModal()}function rm(n){return!n.matches(":disabled")&&n.checkVisibility({visibilityProperty:!0})}function Bn(n,e="button,select,input"){return Array.from(n.querySelectorAll(e)).filter(rm)}function Ua(n){let t=n.getRootNode().activeElement;if(t instanceof HTMLElement&&n.contains(t)&&t.matches("button,select,input")&&rm(t))return t}function Oi(n){n&&(n.focus({preventScroll:!0}),n.matches(".town,.post-office")||n.scrollIntoView({block:"nearest",inline:"nearest"}))}var Mc=new WeakMap;function sm(n){let e=n.querySelector(".categoryBar .lit");return e?.id||e?.textContent||""}function Ah(n,e){e.closest(".categoryBar,.slotbar,.toolKinds")||e.matches(".leafTitle,#shut,#leave")||(Mc.has(n)||Mc.set(n,new Map),Mc.get(n).set(sm(n),KS(e)))}function KS(n){if(/^(sell|smelt|delete|slot|decline|scrap|releaseBrief)/.test(n.id))return"";if(n.id)return"#"+CSS.escape(n.id);for(let e of["family","slot","tier","pattern","good","stock","region","stop"])if(n.dataset[e]!=null)return"[data-"+e+'="'+CSS.escape(n.dataset[e])+'"]';return""}function So(n){let e=Ua(n);if(e)return e;let t=Mc.get(n)?.get(sm(n)),i=t?n.querySelector(t):null,r=n instanceof ShadowRoot?"#pauseJourney,#atRest":n.id==="desk"?"#brief0,#next,#resume,#stamp,#forgeStudio,#saveGame,#stockStudio,#raise,#ref0,#loot,#advice button":n.id==="atelier"?"#makeTools,[data-pattern],[data-stock].lit,#newA":n.matches("main")?"#panel .choice,#back,#keepPiece":"#step,[autofocus]",s=Bn(n,r)[0],o=Bn(n,".scrollDesk button:not(.leafTitle),[data-good].lit")[0]??Bn(n,".categoryBar .lit")[0],a=i&&rm(i)?i:s??o??Bn(n)[0];return Oi(a),a}function Sc(n,e,t){let i=e?n.indexOf(e):-1;return n[(i<0?t>0?0:n.length-1:i+t+n.length)%n.length]}function av(n,e){if(n instanceof HTMLSelectElement){let t=Array.from(n.options).filter(s=>!s.disabled),i=t.indexOf(n.selectedOptions[0]),r=t[(i+e+t.length)%t.length];return r&&(n.selectedIndex=r.index,n.dispatchEvent(new Event("change",{bubbles:!0}))),!0}return n instanceof HTMLInputElement&&n.type==="range"?(n.stepUp(e*(n.closest("#specSheet")?1:5)),n.dispatchEvent(new Event("input",{bubbles:!0})),!0):!1}function lv(n){let e=n.getBoundingClientRect(),t=e.top;for(let i=n.parentElement;i&&i!==document.body;i=i.parentElement)t+=i.scrollTop;if(n.closest("#purchase")){let i=document.getElementById("catalog");t+=i.scrollHeight-i.clientHeight}return{el:n,x:e.left+e.width/2,y:t+e.height/2,w:e.width,h:e.height,group:n.closest(".leaf,#panel,section")}}var cv=0,dv;function ZS(n,e,t){let i=lv(e),r=Math.abs(t)===1,s=Math.sign(t);(r||e!==dv)&&(cv=i.x);let o=Bn(n),a,l=1/0;for(let c of o){if(c===e)continue;let d=lv(c),u=(d.x-i.x)*s,h=(d.y-i.y)*s,f=Math.abs(h)<(i.h+d.h)/2-1,g;if(r){if(u<(i.w+d.w)/2-1||!f&&(!i.group||!d.group||i.group===d.group))continue;g=u+Math.abs(h)*2+(f?0:1e3)}else{if(f||h<=0)continue;if(i.group&&d.group&&i.group!==d.group){let x=i.group.getBoundingClientRect(),m=d.group.getBoundingClientRect();if(x.left>=m.right||m.left>=x.right)continue}g=h*3+Math.abs(d.x-cv)}g<l&&(l=g,a=c)}return a&&(dv=r?void 0:a),a}function uv(n,e,t){if(t&&!Ua(n)){So(n);return}let i=So(n);if(!i)return;if(t){if(i.matches("[id^=visit],#next")?Mc.get(n)?.delete(sm(n)):Ah(n,i),i instanceof HTMLInputElement&&i.id==="letters")im(i,o=>{i.value=o,i.dispatchEvent(new Event("input",{bubbles:!0}))});else if(i.matches("[id^=sell]:not(#sellTools),#releaseBrief,[id^=decline]:not(#declineAction),[id^=smelt]")){let o=i.id.startsWith("decline")?"Decline this order and lose one trust?":i.id.startsWith("smelt")?"Smelt this piece? It will be consumed.":i.id==="releaseBrief"?"Release this brief?":"Sell this piece? It will leave your stock.";hn(o,()=>i.click())}else av(i,1)||(i.click(),i.hasAttribute("data-stock")&&Oi(Bn(n,"#commission,#sellA")[0]));return}let r=Math.sign(e);if(Math.abs(e)===1&&av(i,r))return;let s=n instanceof ShadowRoot?Sc(Bn(n),i,r):ZS(n,i,e);s&&(Oi(s),Ah(n,s))}function om(n,e){let t=n.querySelector(".scrollDesk,#catalog,#journalPage,.startPage")??n;t.scrollHeight>t.clientHeight&&/auto|scroll/.test(getComputedStyle(t).overflowY)?t.scrollTop+=e:window.scrollBy(0,e)}var Ht=n=>document.getElementById(n);function Eh(){let n=Array.from(document.querySelectorAll("dialog[open]")).at(-1);if(n?.classList.contains("county")){let t=n.querySelector("div").shadowRoot;return t.querySelector("dialog[open]")??t}if(n)return n;let e=document.getElementById("titleScreen");return e||(Ht("shop").hidden?Ht("atelier").hidden?document.querySelector("main"):Ht("atelier"):Ht("shop").classList.contains("reading")?Ht("desk"):Ht("world"))}function am(n,e,t=!1){if(n instanceof ShadowRoot){Oi(Bn(n,e>0?"#atRest,#pauseJourney":"#openGifts")[0]);return}let i=n.querySelector("#startMenu"),r="",s="";if(n.id==="desk"||n.id==="atelier"||i){if(t&&i)return;r=t?n.id==="desk"?".leafTitle":"[data-slot],[data-good],[data-stock]":".categoryBar button";let l=Bn(n,r);if(l.length<2)return;let c=l.findIndex(u=>u.matches(".lit,[aria-pressed=true]")),d=t?l[c+e]:Sc(l,l[c],e);if(!d)return;if(d.click(),i)Oi(d);else if(t&&n.id==="atelier"){let u=Bn(n,"[data-pattern].lit,[data-stock].lit,#makeTools")[0];Oi(u??Bn(n,"[data-pattern],[data-good].lit")[0])}else So(n);return}if(t)return;if(n.id==="journal")r="#townIndex,#logIndex",s="[aria-pressed=true]";else if(n.matches(".couriers"))r="[data-region]",s="[aria-pressed=true]";else return;let o=Bn(n,r),a=Sc(o,o.find(l=>l.matches(s)),e);a?.click(),n.id==="journal"&&Oi(a)}function hv(n,e,t){Math.abs(e)===2&&n instanceof HTMLDialogElement&&n.querySelector("#startSettings[hidden]")?om(n,e*38):uv(n,e,t)}function jS(){let n={arrowleft:-1,arrowright:1,arrowup:-2,arrowdown:2,a:-1,d:1,w:-2,s:2},e=()=>document.body.classList.remove("usingKeys");window.addEventListener("pointerdown",e,!0),window.addEventListener("pointermove",e,!0),window.addEventListener("wheel",e,!0),document.addEventListener("keydown",i=>{if(i.defaultPrevented||i.ctrlKey||i.altKey||i.metaKey||i.isComposing)return;let r=Eh();if(r instanceof HTMLElement&&r.inert)return;let s=i.composedPath()[0];if(r instanceof ShadowRoot||r.id==="working"||xi.has(r))return;let o=i.key.toLowerCase(),a=r.querySelector("#startMenu");if(o==="p"&&(a||!(r instanceof HTMLDialogElement))&&!(s instanceof HTMLElement&&s.matches("textarea,input,[contenteditable]"))){if(i.preventDefault(),i.repeat)return;document.body.classList.add("usingKeys"),r instanceof HTMLDialogElement?r.close():Ht("help").click();return}if(r.id==="world"){["e","j"].includes(i.key.toLowerCase())&&document.body.classList.add("usingKeys");return}if(i.key==="Escape"&&r.matches("main")){i.preventDefault(),Ht("bench").click();return}if(s instanceof HTMLElement&&(s.isContentEditable||s.matches("input,textarea,select,#scene"))&&!(a&&(o==="q"||o==="e")))return;let l=n[o],c=o==="q"||o==="e",d=o==="z"||o==="c";if(o==="tab"||o==="enter"||o===" "){document.body.classList.add("usingKeys");let u=Ua(r);u?Ah(r,u):o!=="tab"&&s===document.body&&(i.preventDefault(),So(r));return}!l&&!c&&!d||(document.body.classList.add("usingKeys"),i.preventDefault(),l?hv(r,l,!1):i.repeat||am(r,o==="q"||o==="z"?-1:1,d))},{capture:!0});let t=new MutationObserver(()=>{if(!document.body.classList.contains("usingKeys")||document.activeElement!==document.body&&!Ht("world").contains(document.activeElement))return;let i=Eh();i instanceof HTMLElement&&i.matches("#desk,#atelier,main")&&So(i)});window.addEventListener("resize",()=>{if(!document.body.matches(".usingKeys,.usingPad"))return;let i=Eh();i instanceof HTMLElement&&i.matches("#desk,#atelier")&&Oi(Ua(i))});for(let i of[Ht("desk"),Ht("atelier"),Ht("panel")])t.observe(i,{childList:!0,subtree:!0})}function fv(n,e,t){let i=Ht("bench").parentElement,r=Array.from(i.querySelectorAll("button")),s;function o(d){if(s!==d){s?.blur(),s=d,i.classList.toggle("choosing",!!d);for(let u of r)u.classList.toggle("active",u===(d??r[0]));d?.focus({preventScroll:!0})}}let a,l=!1,c=!1;jS(),rv(d=>{let u=n(),h=d?Eh():void 0,f=h!==a;if(f&&a&&(c=!1,xi.get(a)?.(null),a===Ht("world")&&(o(),u.pad(null)),l=!!(d?.lt||d?.rt)&&d.press!=="rt"&&d.press!=="lt"),a=h,!d||!h){document.body.classList.remove("usingPad");return}f&&(document.body.classList.remove("usingKeys"),document.body.classList.add("usingPad"),h instanceof HTMLDialogElement&&(h.querySelector("#step")?Oi(Ht("step")):h.querySelector("#startMenu")&&Ua(h)?.id==="close"&&Oi(Bn(h,"#fullscreen,#graphics")[0]))),l&&(!d.lt&&!d.rt?l=!1:d={...d,lt:0,rt:0,lift:!1,press:d.press==="rt"||d.press==="lt"?null:d.press});let{press:g,ly:x,dt:m}=d,p=h instanceof HTMLElement?h.id:"";if(p==="working"||h instanceof HTMLElement&&h.inert)return;p==="heat"&&e(d,"heat");let v=xi.get(h);if(v&&(v(d),!(h instanceof ShadowRoot)))return;if(h instanceof HTMLDialogElement){if(g==="b"&&p==="commissionBoard"&&Bn(h,"#allOrders").length)return Ht("allOrders").click();if(g==="b"&&h.matches("#specSheet[data-preset-chosen]"))return Ht("applySpecs").click();if(g==="b"||g==="menu"&&h.querySelector("#startMenu"))return h.close();if(g==="x"&&h.querySelector("#eraseKey"))return Ht("eraseKey").click();if(g==="y"&&h.querySelector("#doneKey"))return Ht("doneKey").click()}else if(h instanceof ShadowRoot){if(g==="b")return h.getElementById("leaveMap").click();if(g==="x")return h.getElementById("openGifts").click();if(g==="y")return h.getElementById("journalOpen").click()}else{if(g==="menu")return Ht("help").click();if((p==="world"||p==="desk")&&!h.classList.contains("testing")&&g==="view")return u.map();if(p==="world"){if(h.classList.contains("testing"))return o(),u.pad(d,t());if(g==="lb"||g==="rb")o(Sc(r,s??r[0],g==="lb"?-1:1));else if(s&&(g==="a"||g==="b")){let w=s;o(),g==="a"&&w.click();return}else s&&(g||d.lx||x||d.rx||d.ry)&&o();return g==="down"?Ht("library").click():u.pad(d,t())}if(g==="b"&&p!=="titleScreen")return Ht(p==="desk"?"shut":p==="atelier"?"leave":"bench").click();if(p==="desk"){if(g==="y")return h.querySelector(".deskNav button").click();if(g==="x")return u.inventory()}}let y=p==="atelier"&&h.querySelector("[data-stock].lit");if(y||h instanceof HTMLElement&&h.matches("main")){if(e(d,y?"stock":"viewer"),d.xHeld){c=!!(d.lx||x);return}}else d.ry&&h instanceof HTMLElement&&om(h,d.ry*m*620);if(g==="lb"||g==="rb")return am(h,g==="lb"?-1:1);if(!(h instanceof ShadowRoot)&&(g==="lt"||g==="rt"))return am(h,g==="lt"?-1:1,!0);!d.lx&&!x&&(c=!1);let b=c?0:d.direction;b||g==="a"?hv(h,b,g==="a"):So(h)})}var qr="river-gate";function To(n,e){let t=n.items.findIndex(i=>i.id&&i.id===e);return t<0?null:xo(n,t)}function pv(n,e,t){let i=To(n,e);return i&&t.push(i),i}function Ao(n,e){return e===qr?n.shop.shift.rep:n.regions?.[e]??0}function Eo(n,e,t){let i=Math.max(0,Ao(n,e)+t);return e===qr?n.shop.shift.rep=i:(n.regions??={})[e]=i,i}var Fa=n=>(n.day-1)*1440+n.shift.minute;function mv(n,e,t,i,r,s){if(!Number.isSafeInteger(r)||r<0||r>n.silver||!Number.isFinite(s)||s<=Fa(n.shop)||!t||!i)return null;let o=To(n.shop,e);if(!o)return null;n.silver-=r;let a={id:"gift-"+e,patronId:t,regionId:i,item:o,fee:r,arrival:s,status:"sent"};return n.shipments??=[],n.shipments.push(a),a}function Rh(n){for(let e of n.shipments??[])e.status==="sent"&&e.arrival<=Fa(n.shop)&&(e.status="arrived")}function gv(n,e,t,i){let r=n.shipments?.find(s=>s.id===e);return r?.status!=="arrived"?!1:(r.reply=t,r.status="answered",Eo(n,r.regionId,i),!0)}function ir(n){return[n.pending,...n.held??[]].filter(e=>e?.length)}function xv(n,e,t){let i=ir(n),r=i.find(o=>t!=null?o[0].id===t:o[0].commission?.orderId===e);n.pending=r??[];let s=i.filter(o=>o!==r);s.length?n.held=s:delete n.held}function Oa(n,e){if(e){for(let t of[...n.items,...ir(n).flat()])t.commission?.orderId===e&&delete t.commission;n.forgeOrder===e&&(n.forgeOrder=null)}}var vv=`<svg class="labour dawn" viewBox="0 0 280 100" aria-hidden="true">
<defs><linearGradient id="sunrise" x2="0" y2="1"><stop stop-color="#6483a1"/><stop offset=".67" stop-color="#ffc278"/><stop offset="1" stop-color="#ff9347"/></linearGradient><radialGradient id="halo"><stop stop-color="#fffaca"/><stop offset="1" stop-color="#ffcd5e" stop-opacity="0"/></radialGradient></defs>
<rect width="280" height="100" fill="#101d38"/><g fill="#ffefc6">${Array.from({length:33},(n,e)=>`<circle cx="${e*71%279}" cy="${e*e*7%65}" r="${e%3*.4+.4}"/>`).join("")}</g>
<rect class="daylight" width="280" height="100" fill="url(#sunrise)"/>
<path class="moon" fill="#fff5cb" d="M74 12a17 17 0 1 0 14 26A19 19 0 0 1 74 12"/>
<g class="sun"><circle cx="189" cy="33" r="55" fill="url(#halo)"/><circle cx="189" cy="33" r="16" fill="#fffbd8"/></g>
<path fill="#494044" d="M0 56L32 44L66 60L122 40L160 67L202 56L220 65L258 42L280 53V100H0Z"/>
<path fill="#1e1c20" d="M0 64L41 73V59H35L60 42L82 59H77V77L110 82L157 76L181 81L224 67V52L219 55L231 28L243 55L237 52V68L280 50V100H0Z"/>
<path fill="#edb565" d="M53 62h5v7h-5zM63 62h5v7h-5z"/></svg>`;function bv(n){for(let e of n.orders)e.patronId??=["osric","edwin","matthias","agnes"][e.id],e.regionId??=qr,e.orderId??="village-"+(n.orderSerial=(n.orderSerial??0)+1)}var Tc=4,JS=15,ii=[{name:"Nails",count:10,ore:1,energy:8,mastery:10,seconds:3,price:3,xp:18},{name:"Horseshoes",count:4,ore:2,energy:11,mastery:25,seconds:4,price:7,xp:22},{name:"Charcoal",count:3,ore:2,energy:10,seconds:2.5,price:0,xp:10},{name:"Gather hardwood",count:2,ore:0,energy:18,seconds:6,price:0,xp:6}],Ac=[35,51,96,210],Kt=[["Osric","Village carpenter","The millwright finally laid the sill. Can you keep my lads in nails until the roof goes on?",100,3,2],["Edwin","Stablemaster","Six horses still stand barefoot. The south road is all flint.",24,2,3],["Matthias","Travelling merchant","Three marked daggers for the river fair. My buyers know good work.",3,2,4],["Agnes","Household steward","His lordship wants a ceremonial sword with a Swept guard for the oath taking.",1,4,8]];function nn(n){n.assistant=!1,dn(n);let e=n.shift??={minute:420,rep:0,relations:[0,0,0,0],goods:[0,0],queue:[],orders:[],message:"",tools:!1,debt:0};if(e.queueUnit!=="minutes"){for(let t of e.queue)t.left*=JS;e.queueUnit="minutes"}return!e.visitsStarted&&Je(n)>=30&&(e.visitsStarted=!0,zi(n).length||e.orders.push({id:0})),bv(e),e}var lm=[0,2,5,10];function Ch(n,e){return Je(n)>=30&&n.shift.rep>=lm[e]&&(e!==3||n.shift.relations[2]>0)}var zi=n=>n.shift.orders.filter(e=>e.due||Ch(n,e.id));function kh(n,e){let t=nn(n),i=e.id;return!Ch(n,i)||!t.orders.includes(e)||e.due?!1:(e.due=n.day+Kt[i][4],e.pay=Ac[i]+Math.max(0,t.relations[i])*2,!0)}function Ec(n){if(Je(n)<30)return"First visitors at Smithing 30";let e=lm.findIndex((t,i)=>i>0&&!Ch(n,i));return e<0?"All visitor ranks unlocked":Kt[e][1]+" \xB7 "+lm[e]+" renown"+(e===3&&n.shift.relations[2]<=0?" and merchant trust":"")}var cm=[{name:"Black coffee",gain:8,price:1},{name:"Bread & cheese",gain:15,price:2}];function yv(n,e){let t=n.shop,i=nn(t),r=cm[e];if(!r||t.stamina>=120||n.silver<r.price||i.meals?.[e]===t.day)return"";let s=Math.min(r.gain,120-t.stamina);return n.silver-=r.price,t.stamina+=s,(i.meals??=[])[e]=t.day,r.name+" \xB7 +"+s+" stamina"}function Ih(n){let e=Je(n),i=[[5,"Choose your mark"],[10,"First dagger"],[12,"First sword"],[30,"Visiting customers and axes"],[40,"Fine steel"],[50,"First mace"],[70,"First polearm"],[72,"Tier V swords"],[75,"More discoveries"],[122,"Masterwork Tier V swords"],[125,"Lower refining costs"]].find(([r])=>e<r);return e>=25+n.end*25?"Raise Endurance in Perks to keep learning":i?i[1]+" at Smithing "+i[0]:"Next goal \xB7 Earn "+(n.shift.rep+1)+" renown"}function Xr(n){let e=Math.floor(nn(n).minute),t=Math.floor(e/60);return[t,e%60].map(i=>String(i).padStart(2,"0")).join(":")+" \xB7 "+(t<6?"Night":t<12?"Morning":t<17?"Afternoon":t<21?"Evening":"Night")}function _v(n){let e=n.shop,t=nn(e),i=t.minute<420?420-t.minute:1860-t.minute;wv(n,i),t.minute=420,e.energy=100,e.stamina=120}function Rc(n,e,t=!1){return Math.round(e*10*(n.shift?.tools?.9:1)*(1-Math.min(.2,(t?n.helperXP/10:Je(n))*.002)))/10}function wv(n,e){if(!Number.isFinite(e)||e<=0)return;let t=e,i=n.shop,r=nn(i);for(r.minute+=e;r.minute>=1440;){if(r.minute-=1440,i.day++,i.energy=100,i.helper){r.debt+=Tc;let a=Math.min(r.debt,n.silver);n.silver-=a,r.debt-=a,r.message="Mira received "+a+" silver. Balance due "+r.debt}let s=new Set;r.orders=r.orders.filter(a=>a.due&&a.due<=i.day?(Oa(i,a.orderId),s.add(a.id),r.rep=Math.max(0,r.rep-1),r.relations[a.id]--,r.message=Kt[a.id][0]+" left disappointed. \u22121 renown",!1):!0);let o=[3,2,1,0].find(a=>!s.has(a)&&!r.orders.some(l=>l.id===a)&&Ch(i,a));Je(i)>=30&&o!=null&&zi(i).length<3&&r.orders.push({id:o})}for(bv(r),Rh(n);t>0&&r.queue.length;){let s=r.queue[0],o=Math.min(s.left,t);if(t-=o,s.left-=o,s.left>0)break;if(s.outputs){for(let[c,d]of s.outputs)i.stock[c]+=d;dn(i),i.helperXP+=s.xp,r.message="Mira finished "+s.name,r.queue.shift();continue}let a=ii[s.id];s.id===3?i.stock[0]+=s.output:s.id===2?i.stock[1]+=s.output:r.goods[s.id]+=s.output;let l=fo(Math.floor(i.helperXP/10),[0,5,0,0][s.id]).q;po(i,[9,10,1,0][s.id],s.output,l),i.helperXP+=a.xp,r.queue.shift(),r.message="Mira finished "+Xn[l]+" \xB7 "+s.output+" "+a.name+" \xB7 +"+a.xp+" XP"}}function dm(n,e,t){let i=nn(n),r=ii[e],s=e===2?0:2;if(!r||!n.helper||i.debt||!Number.isInteger(t)||t<1||t>10||n.energy<t*r.energy||n.stock[s]<t*r.ore)return!1;n.energy-=t*r.energy,n.stock[s]-=t*r.ore;for(let o=0;o<t;o++)i.queue.push({id:e,left:[45,60,30,30][e],day:n.day,output:e===2&&n.helperXP>=100?4:r.count});return dn(n),!0}function za(n,e){let t=n.shift.orders.find(i=>i.id===e&&i.due);return n.items.filter(i=>i.id&&(!i.commission||i.commission.orderId===t?.orderId)&&i.quality&&i.quality!=="Rough"&&(e===2?i.type===3:i.type===0&&i.parts?.[1]===2)).sort((i,r)=>+!!r.commission-+!!i.commission||i.value-r.value)}function Ph(n,e){let t=n.shop,i=nn(t),r=e.id,[s,,,o,,a]=Kt[r];if(!i.orders.includes(e)||!(e.due>t.day))return"";let l=[];if(r<2){if(i.goods[r]<o)return"";i.goods[r]-=o}else{let c=za(t,r).slice(0,o);if(c.length<o)return"";for(let d of c)pv(t,d.id,l)}return Oa(t,e.orderId),n.silver+=e.pay,i.deliveries??=[],i.deliveries.push({...e,items:l,day:t.day}),Eo(n,e.regionId,a),i.relations[r]++,i.orders.splice(i.orders.indexOf(e),1),s+" paid "+e.pay+" silver \xB7 +"+a+" renown"}var ni=null;function Lh(n,e,t,i,r,s=!1){if(ni)return;let o=e==="Until morning";ni=n;let a=document.createElement("dialog");a.id="working",a.oncancel=u=>u.preventDefault(),a.innerHTML='<small>RIVER GATE \xB7 AT WORK</small><h2></h2><progress max="1"></progress><p></p>',o&&(a.querySelector("small").textContent="RIVER GATE \xB7 REST"),a.querySelector("h2").textContent=e,a.querySelector("h2").insertAdjacentHTML("afterend",(o?vv:sx(e))+'<div id="temper"></div>'),document.body.append(a),a.showModal();let l=performance.now();a.querySelector("p").textContent=t.toFixed(1)+" seconds remaining",a.querySelector("progress").value=0;let c=-1,d=setInterval(()=>{let u=(performance.now()-l)/1e3;if(!o&&Math.floor(u*1.6)!==c&&(c=Math.floor(u*1.6),i(/Refining|Salvage/i.test(e)?85+Math.random()*45:c%2?460:290)),a.querySelector("progress").value=u/t,a.querySelector("p").textContent=Math.max(0,t-u).toFixed(1)+" seconds remaining",u<t)return;if(clearInterval(d),a.close(),a.remove(),s){r(()=>{ni=null});return}ni=null;let h=[...n.stock],f=n.xp,g=n.serial;if(r(),o){i(530);return}let x=n.stock.map((p,v)=>p===h[v]?"":(p>h[v]?"+":"")+(p-h[v])+" "+Wt[v]).filter(Boolean),m=document.createElement("div");m.className="receipt",m.textContent=[n.serial!==g?n.items[0].name:e,...x,"+"+(n.xp-f)+" XP"].join(" \xB7 "),document.body.append(m),setTimeout(()=>m.remove(),3200),i(730)},80)}function Mv(n,e){return n<420?420-n+e:n>=1320?1860-n+e:e+(n+e>1320?540:0)}function rr(n,e){let t=nn(n.shop).minute;wv(n,Mv(t,e))}function sr(n,e,t=!1){let i=n.shift.minute+(t?e:Mv(n.shift.minute,Math.ceil(e))),r=[Math.floor(i/60)%24,Math.floor(i%60)].map(s=>String(s).padStart(2,"0")).join(":");return e+" min \u2192 "+(i>=1440?"D"+(n.day+Math.floor(i/1440))+" ":"")+r}function Sv(n){let e=pc(n).slice(1).map(([[t,i],[r,s],o],a)=>({name:"Refine "+Wt[r],inputs:[[t,i],[1,1]],outputs:a===6?[[r,s],[3,1]]:[[r,s]],energy:10,minutes:30,min:o,xp:12+a*2,item:null}));for(let t of n.items)t.id||e.push({name:"Smelt "+t.name,inputs:[[1,1]],outputs:[[Math.max(4,t.tier+2),2]],energy:16,minutes:45,min:0,xp:14+t.tier*4,item:t});return e}function Tv(n,e){let t=nn(n);if(!n.helper||t.debt||!e||n.helperXP<e.min*10||n.energy<e.energy||e.inputs.some(([i,r])=>n.stock[i]<r)||e.item&&!n.items.includes(e.item))return!1;e.item&&n.items.splice(n.items.indexOf(e.item),1);for(let[i,r]of e.inputs)n.stock[i]-=r;return n.energy-=e.energy,dn(n),t.queue.push({...e,day:n.day,left:e.minutes}),!0}function Av(n,e){let t=nn(n);if(!Number.isInteger(e)||e<1||e>=t.queue.length)return!1;let[i]=t.queue.splice(e,1),r=ii[i.id];for(let[s,o]of i.inputs??[[i.id===2?0:2,r.ore]])n.stock[s]+=o;return i.item&&n.items.push(i.item),i.day===n.day&&(n.energy=Math.min(100,n.energy+(i.energy??r.energy))),dn(n),!0}var ws=["hammer","quench","grind"];function hm(n){let e=(n-1)*15;return{hammer:95+e,quench:85+e,grind:90+e}}var Dh=[[0,.55],[10,.65],[25,.78],[40,.9],[50,1]];function um(n){if(n<=0)return Dh[0][1];for(let e=1;e<Dh.length;e++){let[t,i]=Dh[e];if(n===t)return i;if(n<t){let[r,s]=Dh[e-1];return s+(i-s)*(n-r)/(t-r)}}return 1}function QS(n,e){return n===3?{version:1,fraction:um(e)}:{version:2,fraction:e<88?um(0)*(.5+e/176):um(e-88)}}function Ha(n){return n?.version===2?Math.min(1,n.fraction/.55):1}function Ev(n,e,t,i,r,s,o,a){if(!dx(n,e,t,i,r))return!1;let{d:l,tier:c,mat:d}=Lr(e,t),u=hm(c),h=Je(n),f={difficulty:l,ceiling:uc(h,l),timing:QS(e,h-l)},g=o&&{patronId:o.patronId,orderId:o.orderId,regionId:o.regionId};return n.pending=Array.from({length:r},()=>({id:++n.serial,type:e,parts:[...t],material:d,...vc(e)&&{plan:Vr(e,t,a??Gr(e,o?.request?.intent??(e===4?2:0)))},stamp:{...i},commission:g,stage:"hammer",results:{},challenges:{hammer:{...f,minutes:u.hammer,stamina:16},quench:{...f,minutes:u.quench,stamina:12},grind:{...f,minutes:u.grind,stamina:12}}})),n.stock[1]-=r,n.stock[d]-=2*r,dn(n),s(),!0}function Nh(n){return n.pending.reduce((e,t)=>e+ws.slice(ws.indexOf(t.stage)).reduce((i,r)=>i+t.challenges[r].stamina,0),0)}function Bh(n,e,t){return!n.pending.length||n.pending[0].id!==e?!1:(n.pending=[],t(),!0)}function eT(n){let e=ws.map(r=>n.results[r]),t=Math.min(e.every(r=>r.score>=90)?3:2,n.challenges.hammer.ceiling,...e.map(r=>r.gradeCap??3)),i=Math.min(...e.map(r=>r.valueFactor??1));return{...ux(n.type,n.parts,n.stamp,t,i),id:n.id,material:n.material,...n.plan&&{plan:n.plan,finished:xh(n.type,n.parts,n.material,n.plan,n.results)},commission:n.commission,results:n.results}}function Cc(n,e,t,i,r,s){let o=n.shop,a=o.pending;if(!a.length||a[0].id!==e||a.some(u=>u.stage!==t||u.results[t]))return!1;let l=a.reduce((u,h)=>u+h.challenges[t].stamina,0);if(o.stamina<l)return!1;let c=a.map(u=>i(u,u.challenges[t],r));for(let u of c){let h=u.gradeCap??3,f=u.valueFactor??1;if(!Array.isArray(u.reasons)||!u.reasons.every(g=>typeof g=="string")||!Number.isFinite(u.score)||u.score<0||u.score>100||!Number.isInteger(h)||h<0||h>3||!Number.isFinite(f)||f<0||f>1||!["continue","scrap"].includes(u.disposition))throw Error("Invalid stage result")}let d=ws[ws.indexOf(t)+1];return o.pending=[],a.forEach((u,h)=>{let f=u.results[t]=c[h],{tier:g,d:x}=Lr(u.type,u.parts);ms(o,u.challenges[t].stamina,d?0:28+g*7,!0,x+50),f.disposition!=="scrap"&&(d?(u.stage=d,o.pending.push(u)):o.items.unshift(eT(u)))}),rr(n,a.reduce((u,h)=>u+h.challenges[t].minutes,0)),s(),!0}var Un=["Base","Center","Tip"],Ms=5,Fh=12;function mm(n){return n.timing?3200:3600-200*Math.max(0,n.ceiling-1)}var Rv=5;function gm({timing:n}){return Rv*(n?.fraction??1)}var kc=(n,e)=>Math.min(100,n*100/e),xm=n=>n===1?-1:1,Uh=(n,e,t)=>n+xm(e)*t*.24,fm=5,Ga=(n,e=fm)=>Math.abs(n-50)<=e+1e-9;function vm(n,e,t){let i=mm(t),r=gm(t),s=kc(n.lift,i),o=n.angle,a=0,l=0,c=100,d=0;if(!Number.isFinite(n.lift)||n.lift<0||!Number.isInteger(o/Ms)||o<0||o>100)throw Error("Invalid contact");function u(y){if(!Number.isFinite(y)||y<a||y>n.lift)throw Error("Invalid contact time");let b=Uh(o,e,kc(a,i))-50,w=Uh(o,e,kc(y,i))-50;(y>a||n.lift===0)&&(c=Math.min(c,b,w),d=Math.max(d,b,w),l+=(y-a)*(b*b+b*w+w*w)/3),a=y}for(let y of n.turns){if(y.at>=i)throw Error("Turn after sweep");if(u(y.at),o+=y.delta,Math.abs(y.delta)!==Ms||o<0||o>100)throw Error("Invalid turn")}a<i&&n.lift>i&&u(i),u(n.lift);let h=[];c<-fm-1e-9&&h.push("angle-low"),d>fm+1e-9&&h.push("angle-high"),Ga(s,r)||h.push(s<50?"early":"late");let f=Math.sqrt(l/(n.lift||1)),g=Math.max(0,1-Math.max(0,f-4)/30),x=Math.abs(s-50)/Ha(t.timing),m=Math.max(0,1-Math.max(0,x-Rv)/40),p=(55*g+45*m)*Math.min(1,s/20),v=Un[e].toLowerCase();return{score:h.length?Math.min(99,Math.round(p)):100,reasons:(h.length?h:["steady"]).map(y=>v+"-"+y)}}function pm(n,e){let t=n.map((c,d)=>vm(c,d,e)),i=t.map(c=>c.score),r=Math.max(...i)-Math.min(...i),s=t.flatMap(c=>c.reasons);r>=20&&s.push("uneven");let o=i.reduce((c,d)=>c+d)/Un.length,a=o===100?100:Math.round(.89*(o-r*.15)),l=t.map(({score:c,reasons:d})=>c===100?0:(d.some(h=>h.endsWith("-early"))||!d.some(h=>h.endsWith("-late"))&&d.some(h=>h.endsWith("-low"))?1:-1)*(100-c)/100);return{score:a,reasons:s,stockLeft:l,weakest:i.indexOf(Math.min(...i))}}var bm=(n,e,t)=>{if(t.passes.length!==Un.length)throw Error("Expected three passes");let i=pm(t.passes,e),{score:r,reasons:s,stockLeft:o}=i;if(t.rework){if(i.score>=90)throw Error("Edge already excellent");let a=[...t.passes];a[i.weakest]=t.rework;let l=pm(a,e);o=l.stockLeft,r=Math.min(l.score,i.score+Fh);let c=Un[i.weakest].toLowerCase();s=[...l.reasons,"reworked-"+c,...i.reasons.filter(d=>d.startsWith(c+"-")).map(d=>"first-"+d)],r<l.score&&s.push("limited")}return{score:r,reasons:s,stockLeft:o,disposition:"continue",gradeCap:r>=90?3:r>=75?2:r>=50?1:0,valueFactor:.5+r/200}};function ym(n,e){let t=n.pending,i=pm(e,t[0].challenges.grind),r=t.reduce((a,l)=>a+l.challenges.grind.stamina,0),s=t.reduce((a,l)=>a+l.challenges.grind.minutes,0),o=Math.ceil(r/2);return{section:i.weakest,stamina:o,minutes:Math.ceil(s/2),eligible:i.score<90&&n.stamina>=r+o}}function Cv(n,e,t,i){let r=n.shop;if(r.pending[0]?.id!==e||r.pending[0].stage!=="grind")return!1;let s=t.rework&&ym(r,t.passes);return s&&!s.eligible?!1:Cc(n,e,"grind",bm,t,()=>{s&&(ms(r,s.stamina,0,!0),rr(n,s.minutes)),i()})}var Ic=n=>n*.4;function kv(n){n.width=1200,n.height=420;let e=n.getContext("2d");e.scale(2,2);let t=matchMedia("(prefers-reduced-motion: reduce)").matches,{sin:i,cos:r,PI:s}=Math,o=282,a=103,l=91,c=43,d=.83,u=-.135,h=.56,f=.2,g=.97,x=a+g*l,m=o-c*d,p=x-c*u,v=17;function y(){return v=Math.imul(v,1664525)+1013904223>>>0,v/4294967296}let b=document.createElement("canvas");b.width=b.height=512;let w=b.getContext("2d"),A=w.createImageData(512,512);for(let q=0;q<A.data.length;q+=4)A.data.fill(y()<.5?255:0,q,q+3),A.data[q+3]=y()*66;w.putImageData(A,0,0);let M=e.createPattern(b,"repeat");function E(q,J,ie,W,...G){let ne=e.createLinearGradient(q,J,ie,W);return G.forEach((ee,ge)=>ne.addColorStop(ge/(G.length-1),ee)),ne}function T(q,...J){e.beginPath();for(let ie=0;ie<J.length;ie+=2)e.lineTo(J[ie],J[ie+1]);e.closePath(),e.fillStyle=q,e.fill()}function _(q,J){e.beginPath(),e.arc(0,0,q,0,2*s),e.fillStyle=J,e.fill()}function R(q,J,ie){let W=e.createRadialGradient(0,0,0,0,0,q);W.addColorStop(0,J),W.addColorStop(.4,ie),W.addColorStop(1,"transparent"),_(q,W)}let I=-Math.atan2(f-u*h/d,g),k=q=>[o+l*h*i(q),x+l*(f*i(q)-g*r(q))],N=Array.from({length:360},()=>[y()*s*2,y(),y()*13+1,y()]);function U(q){let J=d*c,ie=u*c,W=E(o,a-6,o-u*135,a+105,"#fff2c7","#bcaa8d","#a5967d","#706a60","#625849","#3e3a35","#292623");e.beginPath();for(let G=0;G<=40;G++){let[ne,ee]=k(I+s*G/40);e.lineTo(ne+J,ee+ie)}for(let G=40;G>=0;G--){let[ne,ee]=k(I+s*G/40);e.lineTo(ne-J,ee-ie)}e.closePath(),e.fillStyle=W,e.fill(),e.save(),e.clip(),e.save(),e.transform(.5,u/d*.5,0,.5,o,a),e.fillStyle=M,e.fillRect(-250,-100,500,550),e.restore();for(let G of[-.95,-.87,-.74,-.15,.68,.91,.98]){e.beginPath();for(let ne=0;ne<=32;ne++){let[ee,ge]=k(I+s*ne/32);e.lineTo(ee+G*J,ge+G*ie)}e.strokeStyle=G===-.95||G===.98?"#ffefd282":"#2a1d122c",e.lineWidth=1,e.stroke()}for(let[G,ne,ee,ge]of N){let Re=(G+q)%(2*s)+I;if(Re>s)continue;let[_e,Ce]=k(Re),[Ae,V]=k(Re+ee/l);e.strokeStyle=ge<.5?"#241f1a40":"#ffebc53b",e.lineWidth=.3+ge*.6,e.beginPath(),e.moveTo(_e+(2*ne-1)*J,Ce+(2*ne-1)*ie),e.lineTo(Ae+(2*ne-1)*J,V+(2*ne-1)*ie),e.stroke()}e.restore(),e.save(),e.transform(h,f,0,g,m,p),_(l,E(0,-l,0,l,"#f7dfad","#46392d","#77634f")),_(l-2,E(0,-l,0,30,"#9f8f77","#716858","#514c42","#332d27")),e.save(),e.rotate(q),e.scale(.55,.55),_((l-2)/.55,M),e.restore();for(let G of[87,84,78,67,66,50,43,42])e.beginPath(),e.arc(0,0,G,0,2*s),e.strokeStyle=G%2?"#21190e55":"#eedaba35",e.lineWidth=1,e.stroke();_(38,"#251d17"),_(36,E(0,-36,0,36,"#fed090","#69513b","#32271d")),_(33,E(-20,-30,4,35,"#62605a","#131515","#615748")),e.rotate(q);for(let G=0;G<6;G++)e.rotate(s/3),e.translate(0,-26),_(4,"#141516"),_(3,"#aa8a61"),e.translate(0,26);e.restore(),e.save(),e.translate(m,p),e.transform(d,u,0,1,0,0),e.fillStyle=E(0,-19,0,19,"#171717","#a39170","#53483c","#1f1916","#0a0908"),e.fillRect(-150,-19,150,38),e.fillStyle=E(-123,0,-55,0,"#281910","#87502a","#3f2114"),e.fillRect(-123,-25,68,80),e.fillStyle=E(0,-42,0,0,"#f6bd72","#725641","#231917","#614737"),e.fillRect(-126,-42,74,41),e.fillStyle="#d5a574",e.fillRect(-126,-42,74,2);for(let G of[-111,-66])e.save(),e.translate(G,-25),_(7,"#201812"),_(5,E(0,-5,0,4,"#cfb98f","#594b3d","#2f271e")),e.restore();e.restore()}let H=Array.from({length:95},()=>[y()*405,y()*48,y()*52]);function B(q,J,ie){let W=Ic(J)*s/180,G=-[77,226,350][q];e.save(),e.transform(d,u,-h*r(W),-f*r(W)-g*i(W),o,a-(ie?0:20)),e.translate(G,0),T(E(0,10,0,36,"#282728","#968974","#46433e","#b9a990"),-140,14,0,9,0,39,-140,34),T(E(0,0,0,49,"#fff4d0","#666864","#abb8ba","#73808b","#434f58","#b0b9b9","#fef1cb"),0,0,390,0,430,6,475,22,400,43,0,49),e.clip(),T("#1b2d3a91",8,19,380,19,425,24,389,29,8,32),T("#e6f6ff90",8,31,389,28,425,24,389,30,8,33),T(E(0,0,0,10,"#fff6dc","#dbe5e8","#9eadaf","#6f797b"),0,0,390,0,430,6,475,22,388,8,0,10),e.fillStyle="#f8ffff",e.fillRect(0,0,397,1.8),e.fillStyle="#fffbe438";for(let[ne,ee,ge]of H)e.fillRect(ne,ee,ge,.42);e.fillStyle=E(-G-95,0,-G+78,60,"#0000004d","#ffce8028","#fffef065","#1424350a","#0208125e"),e.fillRect(0,0,480,50),e.restore()}let P=Array.from({length:74},()=>[y(),y()*72-36,y()*190+48,y()*105-21]);function F(q){e.save(),e.translate(130,65),e.scale(.76,.76),e.fillStyle="#e2ccb482",e.fillRect(-125,0,143,1),e.beginPath(),e.moveTo(0,0),e.arc(0,0,126,s+18*s/180,s+22*s/180),e.fillStyle="#f9bb4cb0",e.fill(),e.beginPath(),e.arc(0,0,103,s,s+Ic(q)*s/180),e.strokeStyle="#e6bc79",e.lineWidth=2,e.stroke(),e.rotate(Ic(q)*s/180),T(E(0,0,0,-13,"#fffbe5","#7c8f97","#304353","#c3d1d4"),0,0,-87,0,-87,-13,-19,-5),T("#fff9df",0,0,-19,-5,-19,-3),_(3.5,"#fff0bd"),e.restore()}function X(q){e.save(),e.translate(o,a),e.globalCompositeOperation="lighter",R(68,"#ffa028cc","#ec581451");for(let[J,ie,W,G]of P){let ne=(J+q/(180+W))%1,ee=Ae=>[ie*d+W*Ae,ie*u+G*Ae+38*Ae*Ae],[ge,Re]=ee(ne),[_e,Ce]=ee(Math.max(0,ne-.09));e.globalAlpha=1-ne*ne,e.lineWidth=J*1.6+.4,e.strokeStyle=ne<.23?"#fff7ad":ne<.55?"#ffb736":"#ff6112",e.beginPath(),e.moveTo(_e,Ce),e.lineTo(ge,Re),e.stroke()}e.globalAlpha=1,e.transform(d,u,0,.16,0,0),R(55,"#ffffec","#ffbd38"),e.restore()}return(q,J,ie,W)=>{e.clearRect(0,0,600,210);let G=t?0:W;U(G*.012),B(q,J,ie),ie&&X(G),F(J)}}function Oh(n,e){let t=i=>n.includes(e.toLowerCase()+"-"+i);return[t("angle-low")&&t("angle-high")?"angle unsteady":t("angle-low")?"angle low":t("angle-high")?"angle high":"",t("early")?"ended early":t("late")?"ended late":""].filter(Boolean).join(", ")||"steady"}function Pv(n,e=!0){let{score:t,reasons:i}=n,r=t>=90?"Excellent":t>=75?"Good":t>=50?"Fair":"Rough",s=["Edge "+t+"/100",r];e&&s.push(...Un.map(a=>a+" "+Oh(i,a))),i.includes("uneven")&&s.push("Uneven edge");let o=Un.find(a=>i.includes("reworked-"+a.toLowerCase()));if(o){let a=i.filter(l=>l.startsWith("first-")).map(l=>l.slice(6));s.push(o+" reworked (was "+Oh(a,o)+")"),i.includes("limited")&&s.push("Gain capped at +"+Fh)}return s.join(" \xB7 ")}function Lv(n){return n&&!n.reasons.includes("automatic")?'<p class="edge-report">'+Pv(n)+"</p>":""}function Dv(n){if(!n||n.reasons.includes("automatic"))return"";if(n.score>=90)return" The edge is even from base to tip.";let e=Un.find(r=>Oh(n.reasons,r)!=="steady");if(!e)return" I can still see where the edge was reworked.";let t=r=>n.reasons.includes(e.toLowerCase()+"-"+r),i=" at the "+e.toLowerCase();return t("early")?" The edge looks rushed"+i+".":t("late")?" You lingered too long"+i+".":" The angle wanders"+i+"."}var tT=(n,e=5)=>Ga(n,e)?Math.round(n):n<50?Math.floor(n):Math.ceil(n),Iv=(n,e)=>`
  <div class="readout">${e}<span class="${n}-text"></span></div>
  <div class="gauge"><b class="${n}"></b></div>`;function Nv(n,e,t,i){let r=n.pending[0],s=r.challenges.grind,o=mm(s),a=gm(s),l={passes:[]},c=document.createElement("dialog");c.id="grind",c.setAttribute("aria-labelledby","wheel-title"),c.innerHTML=`
    <small>Grinding wheel \xB7 3 of 3</small>
    <h2 id="wheel-title"></h2>
    <div class="passes">${Un.map(G=>"<div>"+G+"<span></span></div>").join("")}</div>
    <div class="scene" aria-hidden="true">
      <canvas></canvas>
    </div>
    <div class="play">
      ${Iv("angle","Bevel \xB7 18\u201322\xB0")}${Iv("time","Lift")}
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
    <button class="setAside" data-pad="B">Set aside</button>`;let d=G=>c.querySelector(G);d("h2").textContent=e;let u=[...c.querySelectorAll(".passes div")],h=d(".play"),f=d("[role=status]"),g=d(".angle"),x=d(".time"),m=kv(c.querySelector("canvas"));x.parentElement.style.setProperty("--inset",50-a+"%");let p=d(".angle-text"),v=d(".time-text"),[y,b,w,A,M]=c.querySelectorAll("button"),E=0,T=0,_=0,R=0,I,k;function N(G){let ne=kc(G,o),ee=Math.max(0,Math.min(100,Uh(T,E,ne)));g.style.left=ee+"%",x.style.left=ne+"%",m(E,ee,I!==void 0,G);let ge=Ic(ee),Re=Ga(ee)?Math.round(ge):ee<45?Math.floor(ge):Math.ceil(ge);p.textContent=Re+"\xB0 \xB7 "+(Ga(ee)?"Aligned":ee<45?"Raise \u2192":"\u2190 Lower"),v.textContent=tT(ne,a)+" \xB7 "+(I===void 0?"Ready":Ga(ne,a)?"Lift now":ne<50?"Hold":"Late")}function U(G){E=G,T=[30,70,25][E],h.hidden=!1,A.hidden=M.hidden=!0,u.forEach((ne,ee)=>ne.classList.toggle("current",ee===E)),u[E].querySelector("span").textContent=xm(E)>0?"Drifts \u2192":"\u2190 Drifts",f.textContent=(l.passes.length===Un.length?"Rework \xB7 ":"")+Un[E]+" pass \xB7 Adjust even while holding.",b.focus(),N(0)}function H(){N(0),h.hidden=!0,u[E].classList.remove("current");let G=bm(r,s,l);if(f.textContent=Pv(G,!1),r.plan){let{values:ee}=xh(r.type,r.parts,r.material,r.plan,{hammer:r.results.hammer,quench:r.results.quench,grind:G});f.textContent+=" \xB7 "+ee[1].toFixed(2)+" kg \xB7 Balance "+ee[2]+" cm from the "+(r.type===4?"hand":"guard")}if(M.hidden=!1,M.focus(),l.rework||G.score>=90)return;let ne=ym(n,l.passes);A.hidden=!1,A.disabled=!ne.eligible,A.textContent="Rework "+Un[ne.section]+" \xB7 +"+ne.minutes+" min \xB7 "+ne.stamina+" stamina",f.textContent+=ne.eligible?". One retry replaces this pass, even if worse. Gain up to "+Fh+" points.":". Too little stamina for rework.",A.onclick=()=>{!A.hidden&&!A.disabled&&!l.rework&&U(ne.section)}}function B(){let G=Math.max(0,performance.now()-_);N(G),R=requestAnimationFrame(B)}function P(G,ne){h.hidden||I!==void 0||document.hidden||(I=G,_=ne,k={angle:T,turns:[],lift:0},c.classList.add("holding"),b.textContent="Grinding",B())}function F(G,ne){if(h.hidden||document.hidden||T+G<0||T+G>100)return;let ee=I===void 0?0:Math.max(0,ne-_);ee>=o||(T+=G,I!==void 0&&k.turns.push({at:ee,delta:G}),N(ee))}function X(){I=void 0,cancelAnimationFrame(R),c.classList.remove("holding"),b.textContent="Contact"}function q(){I!==void 0&&(X(),N(0),f.textContent="Contact interrupted. Hold again to restart this pass.")}function J(G,ne){if(I!==G)return;if(document.hidden)return q();X(),k.lift=Math.max(0,ne-_);let ee=vm(k,E,s);u[E].querySelector("span").textContent=Oh(ee.reasons,Un[E]),l.passes.length===Un.length?l.rework=k:l.passes.push(k),l.passes.length<Un.length?U(l.passes.length):H()}let ie=d(".setAside");ie.onclick=()=>{q(),hn("Set the piece aside? Your next attempt starts at the first grinding pass.",()=>{W(),i()})},xi.set(c,G=>{if(!G){I==="pad"&&q();return}let{press:ne,direction:ee,lift:ge}=G;if(ne==="b")return ie.click();if(h.hidden){ne==="x"&&!A.hidden&&A.click(),ne==="a"&&M.click();return}let Re=performance.now();if(ge)return J("pad",Re);Math.abs(ee)===1&&F(ee*Ms,Re),ne==="rt"&&P("pad",Re)}),b.onpointerdown=G=>{G.button!==0||I!==void 0||(b.setPointerCapture(G.pointerId),P(G.pointerId,G.timeStamp))},b.oncontextmenu=G=>G.preventDefault(),b.onpointerup=G=>J(G.pointerId,G.timeStamp),b.onlostpointercapture=G=>{I===G.pointerId&&q()};for(let G of[y,w]){let ne=G===y?-Ms:Ms;G.onpointerdown=ee=>{ee.button===0&&F(ne,ee.timeStamp)},G.onclick=ee=>{ee.detail||F(ne,ee.timeStamp)}}c.oncancel=G=>G.preventDefault(),c.onkeydown=G=>{if(G.stopPropagation(),G.repeat&&(G.key===" "||G.key==="Enter"))return G.preventDefault();h.hidden||G.altKey||G.ctrlKey||G.metaKey||["ArrowLeft","ArrowRight"," "].includes(G.key)&&(G.preventDefault(),G.key===" "?P("space",G.timeStamp):F(G.key==="ArrowLeft"?-Ms:Ms,G.timeStamp))},c.onkeyup=G=>{G.key===" "&&I==="space"&&(G.preventDefault(),J("space",G.timeStamp))},window.addEventListener("blur",q),document.addEventListener("visibilitychange",q);function W(){X(),window.removeEventListener("blur",q),document.removeEventListener("visibilitychange",q),c.close(),c.remove()}M.onclick=()=>{!c.open||M.hidden||(W(),t(l))},document.body.append(c),c.showModal(),U(0)}var Hi=[{id:qr,name:"River Gate",kingdom:"Acworth",kind:"Home",patron:"mara",contact:"Captain Mara",type:0,stage:"hammer",taste:"even shaping",fee:1,minutes:60},{id:"woolford",name:"Woolford",kingdom:"Wulfhamstead",kind:"Market",patron:"nell",contact:"Nell the factor",type:3,stage:"grind",taste:"a clean finish",fee:3,minutes:180,refers:"ashwick"},{id:"bellminster",name:"Bellminster",kingdom:"Thornburh",kind:"Guild",patron:"roan",contact:"Guildmaster Roan",type:0,stage:"quench",taste:"a sound quench",fee:5,minutes:300,refers:"highcourt"},{id:"ashwick",name:"Ashwick",kingdom:"Ashwold Keep",kind:"Estate",patron:"enid",contact:"Lady Enid",type:0,stage:"grind",taste:"a clean finish",fee:6,minutes:420,via:"woolford"},{id:"highcourt",name:"Highcourt",kingdom:"Eorlstan",kind:"Royal seat",patron:"steward",contact:"Royal Steward",type:0,stage:"hammer",taste:"even shaping",fee:9,minutes:600,via:"bellminster"}],$r=n=>Hi.find(e=>e.id===n),Yr=n=>n.shipments??[],Pc=(n,e)=>!e.via||n.archive?.some(t=>t.patronId===e.patron)||Yr(n).some(t=>t.introduction===e.id||t.patronId===e.patron);function _m(n){let e=new Set(Yr(n).map(t=>t.item.id));return n.shop.items.filter(t=>Number.isSafeInteger(t.id)&&t.id>0&&!t.commission&&!e.has(t.id))}function wm(n,e){let t=n.results?.[e.stage]?.score;return n.type!==e.type?{good:!1,reason:"I was looking for a "+zt[e.type].toLowerCase()+"."}:t!=null&&t<70?{good:!1,reason:"I need "+e.taste+" ("+e.stage+" "+t+"/100)."}:{good:!0,reason:t==null?"Just the design I asked for.":"You gave me "+e.taste+" ("+e.stage+" "+t+"/100)."}}function Mm(n,e){return Yr(n).reduce((t,i)=>i.patronId===e.patron?Math.max(t,i.arrival+1440):t,0)}function Bv(n,e,t,i){let r=$r(t),s=Fa(n.shop);if(!Number.isFinite(n.silver)||!r||!Pc(n,r)||s<Mm(n,r)||!_m(n).some(a=>a.id===e))return null;let o=mv(n,e,r.patron,r.id,r.fee,s+r.minutes);return o&&i(),o}function Lc(n){Rh(n);let e=!1;for(let t of Yr(n)){if(t.status!=="arrived")continue;let i=$r(t.regionId);if(!i||i.patron!==t.patronId)continue;let{good:r,reason:s}=wm(t.item,i),o=r&&!Yr(n).some(d=>d.patronId===i.patron&&d.recognition),a=o&&i.refers?$r(i.refers):void 0,l=o?2:r?1:0,c=(r?"I\u2019ll display it here. ":"Thank you. I\u2019ve passed it to the town stores. ")+s+(a?" I\u2019ve written to "+a.contact+" at "+a.name+".":"");gv(n,t.id,c,l)&&(t.recognition=l,a&&(t.introduction=a.id,Eo(n,a.id,1)),e=!0)}return e}var zh=14,or=[{name:"Apprentice",skill:0,marks:[16,17,18]},{name:"Journeyman",skill:3,marks:[3,5,8,10,11]},{name:"Artisan",skill:8,marks:[0,1,6,7,12,14]},{name:"Master",skill:15,marks:[2,4,9,13,15]}],Fv=n=>or.filter(e=>n>=e.skill).length-1,Ov=[{patronId:"osric",client:"Osric",title:"The working knife",finish:0,brief:"A working knife for the mill. I\u2019ll supply the ore for your nail work. Show me an even shape."},{patronId:"mara",client:"Captain Mara",title:"Last Crossing",finish:2,brief:"My brother fights at Marl Ford. Give him a straight blade, plain guard, chestnut grip and plain pommel. He needs to strike back the instant he blocks."},{patronId:"iven",client:"Quartermaster Iven",title:"First Light",finish:0,brief:"For my patrol in Blackthorn Wood, fit a straight blade with a short guard, flax grip and stepped pommel. I want to keep a mace at arm\u2019s length."},{patronId:"iven",client:"Quartermaster Iven",title:"Tide Line",finish:1,brief:"This one goes on parade. Pay special attention to the finished edge."},{patronId:"nell",client:"Nell the factor",title:"Market day",finish:2,brief:"I want a knife to set out at my stall. A clean finish will draw the crowd."},{patronId:"roan",client:"Guildmaster Roan",title:"The Winter Hall",finish:0,brief:"A sword for the guild exhibition. Show us consistency across all three stages."},{patronId:"enid",client:"Lady Enid",title:"The Orchard",finish:2,brief:"I want a sword to present at court. The finish must be immaculate."},{patronId:"steward",client:"Royal Steward",title:"Vigil",finish:1,brief:"A ceremonial sword for the hall. I need an even shape from end to end."},{patronId:"edric",client:"King Edric",title:"The King\u2019s Oath",finish:0,brief:"Bring a sword worthy of the oath hall."}];function zv(n){return Math.max(n.letterSerial??0,n.count+ +!!n.active)}function Uv(n,e){let t=Ov[e],i=Hi.find(f=>f.patron===t.patronId),r=e===8?"highcourt":i?.id??qr,s=e===0||e===4?3:0,o=e===0||e===7?["hammer"]:e===1?["hammer","quench"]:e===3||e===4||e===6?["grind"]:ws,a=[0,0,40,60,55,65,75,75,90][e],l=e>=6?2:1,c=[20,30,42,48,50,65,90,100,180][e],d=e===0?5:e===1?6:0,u=e===8?Hh(n).referral:void 0,h=e===8&&u?"I remember your work for "+u.client+" on "+u.title+". "+t.brief:t.brief;return{...t,request:Mx(e),brief:h,index:e,regionId:r,type:s,focus:o,minimum:a,tier:l,fee:c,deposit:d,orderId:"letter-"+zv(n),days:e===0?5:3,material:e===8?5:4}}function Hh(n){let e=new Set(n.archive.filter(i=>i.excellent).map(i=>i.title)).size,t=n.archive.find(i=>i.referral&&(n.trust?.[i.patronId]??0)>=4&&Ao(n,i.regionId)>=6&&i.regionId!==qr);return{excellent:e,referral:t,ready:n.legacyCourt||!!t&&e>=3&&n.skill>=15}}function Ss(n){return n.active?[n.active,...n.otherBriefs??[]]:[]}function Hv(n){if(n.count<4)return[Uv(n,n.count)];let e=[2,3];for(let t of[4,5,6,7]){let i=Hi.find(r=>r.patron===Ov[t].patronId);Pc(n,i)&&(n.archive.some(r=>r.patronId==="iven"&&r.referral)||Ao(n,i.id)>0||n.royal)&&e.push(t)}return(n.royal||Hh(n).ready)&&e.unshift(8),e.map(t=>Uv(n,t))}function Dc(n){let e=Ss(n);return[...e,...Hv(n).filter(t=>!e.some(i=>i.index===t.index))]}function Ro(n,e){if(e)return Ss(n).find(t=>t.orderId===e)??n.shop.shift?.orders.find(t=>t.due&&t.orderId===e)}function Co(n){let e=n.shop.forgeOrder;return e===void 0?n.active:Ro(n,e)}function ko(n,e,t){if(e?.index!=null&&n.active!==e){let i=Ss(n);if(!i.includes(e))throw Error("Unknown commission");n.otherBriefs=i.filter(r=>r!==e),n.active=e}n.shop.forgeOrder=e?.orderId??null,xv(n.shop,e?.orderId,t)}function Gv(n,e){if(e.index<2||!Ss(n).includes(e)||ir(n.shop).some(r=>r[0].commission?.orderId===e.orderId))return!1;Oa(n.shop,e.orderId);let[t,...i]=Ss(n).filter(r=>r!==e);return n.active=t,n.otherBriefs=i,!0}function Sm(n){return n.active??Dc(n)[0]}function Gh(n,e=Sm(n).index){if(Ss(n).some(i=>i.index===e))return!1;let t=Hv(n).find(i=>i.index===e);return t?(n.letterSerial=zv(n)+1,n.otherBriefs=Ss(n),n.active={...t,due:n.shop.day+t.days-1},ko(n,n.active),n.silver+=t.deposit,e||(n.shop.stock[2]+=6),e<2&&(n.shop.stock[1]++,n.shop.stock[4]+=2),!0):!1}function Vv(n){let e=n.shop;for(let t of Ss(n)){let i=ir(e).find(r=>r[0].commission?.orderId===t.orderId);i?t.attempt=i[0].id:t.attempt&&(t.index<2&&!t.replacement&&!e.items.some(r=>r.id===t.attempt)&&(e.stock[1]++,e.stock[4]+=2,t.replacement=!0),delete t.attempt)}}function Kr(n,e,t=1){let i=ws.map(M=>e.results?.[M]?.score??0),r=Math.min(...i),s=n.focus.map(M=>({key:M,score:e.results?.[M]?.score??0})),o=s.reduce((M,E)=>M.score<=E.score?M:E),a=t>n.due,l=e.commission&&e.commission.orderId!==n.orderId?"This piece belongs to another commission.":!e.id||e.type!==n.type?"Bring a signed "+(n.type?"working knife":"sword")+".":e.tier<n.tier||(e.material??e.tier+3)<n.material?"I need tier "+n.tier+" or better.":o.score<n.minimum?"Try another piece. Your "+o.key+" score was "+o.score+" and I need "+n.minimum+".":n.index===8&&e.quality!=="Masterwork"?"Bring a Masterwork for the oath hall.":"",c=!l,d=c&&!a&&o.score>=75,u=c&&!a&&n.finish===e.f?5:0,h=c?n.fee-n.deposit+u+(e.value||0):0,f=c&&!a&&r>=90&&e.quality==="Masterwork",g=c?d?2:1:0,x=["I\u2019ll send Captain Mara to your forge.","I\u2019ll recommend you to Quartermaster Iven.","I\u2019ll recommend you to Guildmaster Roan and Nell the factor.","I\u2019ll vouch for you before the guild.","I\u2019ll recommend your forge to the estate steward.","I\u2019ll send my recommendation to court.","I\u2019ll recommend you to the king.","I\u2019ll put your name before the king.","I\u2019ll recommend your forge to the royal household."][n.index],m=["the millers","my company","the watch","the other officers","the traders","the guild","my household","the other stewards","my knights"][n.index],p=Sx(n.request,e),v=p&&(p.parts?p.style?"":n.request.intent===0?"It\u2019s slow to come back after a block.":"The blade falls short of the reach I asked for.":"Those aren\u2019t the parts I asked for."),y=d&&!v,b=px(g,y?x:"",m),w=a?"You kept me waiting. I\u2019ll take it, but the extra silver stays in my purse.":d?{hammer:"The shape is true.",quench:"The steel took the quench well.",grind:"That\u2019s a clean finish."}[o.key]:"I\u2019ll take it. Next time, "+{hammer:"keep the shape more even.",quench:"take more care with the quench.",grind:"give the edge a steadier finish."}[o.key],A=l||(v||w)+" "+b;return{accepted:c,checks:s,late:a,strong:d,excellent:f,bonus:u,paid:h,standing:g,verdict:A,referral:y,praise:b,mismatch:v}}function Wv(n,e,t){let i=n.active;if(!i||!n.shop||!n.signature||!n.shop.items.includes(t))throw Error("No active delivery");let r=Kr(i,{...t,f:n.finish},n.shop.day);if(!r.accepted||!To(n.shop,t.id))throw Error(r.verdict);let{paid:s,excellent:o,strong:a,verdict:l,standing:c}=r,{orderId:d,patronId:u,regionId:h,title:f,client:g}=i,x=r.late?0:a?2:1,m={...n.trust,[u]:(n.trust?.[u]??0)+x};Eo(n,h,c);let v=n.archive.filter(A=>A.title===f).length>=2&&!o?0:e?2:1,y={...structuredClone(t),orderId:d,patronId:u,regionId:h,title:f,client:g,f:n.finish,paid:s,gain:v,trustGain:x,standing:c,verdict:l,excellent:o,referral:r.referral,...i.request&&{request:structuredClone(i.request),promise:r.praise},day:n.shop.day};Oa(n.shop,d);let[b,...w]=n.otherBriefs??[];return{...n,active:b,otherBriefs:w,trust:m,royal:n.royal||i.index===8,skill:n.skill+v,silver:n.silver+s,count:n.count+1,finish:0,archive:[y,...n.archive]}}function Ts(n){return[1,2,3].includes(n?.trialHits)?n.trialHits:0}function Va(n){let e=Ts(n);return e===3?"\u2713 Tested":e?"Testing \xB7 "+e+"/3":"Untested"}var nT={refine:"M17 2c2 8-5 8-3 15-3-2-4-4-4-6-8 9-2 19 6 19s15-8 7-20c1 5-2 6-2 6 2-7-4-14-4-14Z M16 30c-6-2-4-7 0-11 0 4 7 7 0 11Z",smelt:"M3 7h24l-4 5-4 13H9L6 12Zm3 5h17M11 15l2 7m-7 7h16M27 15s-5 6 0 6 0-6 0-6Z",trade:"M16 3v24m-6 1h12M3 10l13-4 13 4M7 9l-5 11h10Zm18 0-5 11h10ZM2 20q5 7 10 0m8 0q5 7 10 0",forge:"M2 14h9v-3h18v6h-5c-6 4-5 7 0 9v2H9v-2c5-2 6-6 2-7-4 0-7-2-9-5ZM12 14h17M17 7l-2-4m6 4 3-5M8 6l3 2",rest:"M19 3A13 13 0 1 0 29 21 12 12 0 0 1 19 3ZM24 6l1.5 4L30 11l-4.5 1L24 16l-1.5-4L19 11l3.5-1Z",poster:"M8 4h17q5 0 4 6h-5m0 13V8q0-4 2-4M8 4Q5 4 5 8v15m-3 0h18q0 5 3 5H6q-4 0-4-5ZM24 23h3q0 5-4 5M10 10h9m-9 4h9m-9 4h5",market:"M3 12l4-8h18l4 8ZM3 12q2 8 7 1 6 7 12 0 5 7 7-1M6 16v12h20V16M4 28h24M12 28v-8h8v8M11 12l2-8m6 0 2 8",food:"M4 12h19v5q0 10-10 10T4 17Zm19 2h4q5 0 1 6l-6 2M3 29h22M10 9c-4-4 3-4 0-7m6 7c-4-4 3-4 0-7",display:"M5 22h22M7 27V13m18 14V13M13 18V7l3-5 3 5v11m-9-2h12M16 18v8m-2 1h4M3 29h26",knight:"M5 5l11-3 11 3v10q0 9-11 15Q5 24 5 15ZM16 6v20M9 10h14m-12 3h10"};function As(n){return'<svg aria-hidden="true" viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="'+nT[n]+'"/></svg>'}function Es(n,e){return'<div class="spread">'+[n,e].map(([t,i],r)=>'<div class="leaf"><button class="leafTitle" aria-pressed="'+!r+'" aria-controls="leaf'+r+'">'+t+'</button><div class="leafBody" id="leaf'+r+'">'+i+"</div></div>").join("")+"</div>"}var Vh=n=>`<svg viewBox="0 0 180 120" aria-hidden="true"><defs><linearGradient id="iron${n}" x2=".8" y2="1"><stop stop-color="#656057"/><stop offset=".34" stop-color="#fbedd0"/><stop offset=".58" stop-color="#89867d"/><stop offset=".8" stop-color="#dfd5bb"/><stop offset="1" stop-color="#575349"/></linearGradient></defs><g fill="url(#iron${n})" stroke="#393229" stroke-width="1.4">${n===0?[0,1,2].map(e=>`<g transform="translate(${48+e*36} 15) rotate(${12-e*13} 4 42)"><path d="M0 9H10L8 76L4 94L1 77Z"/><path d="M-7 4L0 0H12L17 4V12L10 15H-3L-7 12Z"/><path d="M-7 4L-2 8H11L17 4" fill="none"/></g>`).join(""):`<path d="M55 108Q33 72 43 43C58 -4 122 -4 137 43Q147 72 125 108L105 101C144 15 36 15 75 101Z"/><path fill="none" stroke="#655b4c" stroke-width="3" d="M62 96C5 -5 175 -5 118 96"/>${[0,1].map(e=>[0,1,2].map(t=>`<circle fill="#211d18" cx="${90+(e?1:-1)*[32,36,32][t]}" cy="${41+21*t}" r="3.8"/>`).join("")).join("")}`}</g></svg>`;function Io(n,e,t){let i=ii[e],r=nn(n),s=t*i.count,o=t*i.energy,a=t*i.ore,l=Number.isInteger(t)&&t>=1&&t<=10&&n.stamina>=o&&n.stock[2]>=a,c=r.orders.find(d=>d.id===e&&d.due);return{j:i,qty:s,energy:o,ore:a,make:l,seconds:t*Rc(n,i.seconds),stock:r.goods[e],sale:r.goods[e]>=s?oh(n,9+e,s,i.price/i.count):0,order:c?Kt[e][0]+" \xB7 "+r.goods[e]+" / "+Kt[e][3]+" \xB7 Due day "+(c.due-1):""}}function qv(n,e,t){let{make:i,j:r,ore:s,energy:o,qty:a}=Io(n,e,t);if(!i)return"";let l=Array.from({length:t},()=>fo(Je(n),e*5).q),c=ms(n,o,t*r.xp,!0,r.mastery);if(!c)return"";n.stock[2]-=s;for(let d of l)n.shift.goods[e]+=r.count,po(n,e+9,r.count,d);return e||(n.practice+=t),c+" \xB7 "+Pr(l)+" \xB7 Added "+a+" "+r.name}function Wh(n,e,t){let i=n.shop,{qty:r,sale:s}=Io(i,e,t);return!s||!Number.isInteger(t)||t<1?"":(i.shift.goods[e]-=r,dn(i),n.silver+=s,"Sold "+r+" \xB7 +"+s+" silver")}function Xv(n,e,t,i,r){let{j:s,qty:o,energy:a,ore:l,make:c,seconds:d,stock:u,sale:h,order:f}=Io(n,e,t),g=i?c?"Finished goods stay in stock for orders.":"Check your ore and stamina.":"Visit the Forge to make tools.";return{drawing:'<div id="drawing" class="toolArt">'+Vh(e)+"</div>",list:`<div class="eyebrow">Tools <span>In stock</span></div><div class="toolKinds">${ii.slice(0,2).map((x,m)=>`<button data-good="${m}" class="${e===m?"lit":""}" >${Vh(m)}${x.name} \xB7 ${n.shift.goods[m]}</button>`).join("")}</div>
 <p>${f||g}</p> <p>${o} ${s.name.toLowerCase()} \xB7 ${l} iron ore \xB7 ${a} stamina<br>Trains to Smithing ${s.mastery} \xB7 Common sale \xB7 ${s.price*t} silver</p>
 <div class="eyebrow">Stock \xB7 ${u}</div><p>${Pr(dn(n)[9+e])||"None yet"}</p>
 <div class="sale"><button id="sellTools" ${h?"":"disabled"}>Sell ${o}${h?" \xB7 "+h+" silver":""}</button></div>`,purchase:`<div role="status">${r||(!i||!c?g:l+" iron ore \xB7 "+a+" stamina \xB7 ~"+s.price*t+" silver")}</div><button id="makeTools" ${i&&c?"":"disabled"}>Make ${o} ${s.name} \xB7 ${sr(n,e?60:45)}</button>`,ore:l}}var iT=["Nails","Horseshoes","Marked daggers","Swept guard sword"],Tm=n=>n?.type??(n?.id===2?3:n?.id===3?0:void 0),Zr=n=>n.title??iT[n.id],Wa=n=>n.client??Kt[n.id][0];function $v(n,{atForge:e,start:t,test:i,inspect:r,changed:s}){let o=n.shop,a=document.createElement("dialog");a.id="commissionBoard",a.setAttribute("aria-labelledby","boardTitle"),document.body.append(a),a.onclose=()=>a.remove();let l=new Map;function c(v,y,b="",w=!1,A=!0){let M=String(l.size);return l.set(M,y),`<button data-task="${M}" ${b?'id="'+b+'"':""} class="${w?"orderPrimary":""}" ${A?"":"disabled"}>${v}</button>`}function d(v){return ir(o).find(y=>y[0].commission?.orderId===v.orderId)}let u=v=>o.items.filter(y=>y.commission?.orderId===v.orderId);function h(v){if(!v.due)return"Available";let y=d(v)?.[0];if(y)return"Resume \xB7 "+y.stage;if(v.id!=null){let w=v.id<2?o.shift.goods[v.id]:za(o,v.id).length;return w>=Kt[v.id][3]?"Ready to deliver":w+" / "+Kt[v.id][3]+" in stock"}let b=u(v);return b.length?b.some(w=>Kr(v,w,o.day).accepted)?"Ready to deliver":"Review work":v.draft?"Design in progress":"Accepted"}function f(v,y=!1,b){ko(n,v,b),a.close(),s(),t(v,y)}function g(v){v&&delete v.draft,f(v)}function x(v,y){let b=v.index!=null?Kr(v,y,o.day):null,w=y.value||5,A=b?.accepted?c("Deliver \xB7 Review finish",()=>{o.items.includes(y)&&(ko(n,v),a.close(),s(),r(y))},"",!0):"",M=i&&y.parts?c((Ts(y)===3?"Practice":"Test")+" at straw knight",()=>{a.close(),i(y.id)}):"",E=c("Sell \xB7 "+w+" silver",()=>hn("Sell #"+y.id+" for "+w+" silver? The commission stays open.",()=>{To(o,y.id)&&(n.silver+=w,s(),p(v,"Sold #"+y.id+" \xB7 +"+w+" silver"))})),T=c("Scrap & restart",()=>hn("Scrap #"+y.id+" and restart this commission? Materials are spent.",()=>{To(o,y.id)&&g(v)}));return`<div class="orderPiece"><strong>${y.name} \xB7 #${y.id}</strong> \xB7 ${Va(y)}
      ${b&&!b.accepted?"<p>"+b.verdict+"</p>":""}
      <div class="orderActions">${A+M+E+T}</div></div>`}function m(v){let y=v.id!=null,b=y?Kt[v.id][4]:v.days,w=v.due?v.due-Number(y):null,A=y?v.pay??Ac[v.id]+Math.max(0,o.shift.relations[v.id])*2:v.fee,M=y?Kt[v.id][3]+" \xD7 "+Zr(v)+(v.id>1?" \xB7 Common or better":""):zt[v.type]+" \xB7 Tier "+v.tier+"+ \xB7 "+v.focus.join(", ")+(v.minimum?" \u2265 "+v.minimum:" preferred")+(v.index===8?" \xB7 Masterwork":""),E=`<small>${Wa(v)} \xB7 ${w?w<o.day?"Late":"Due day "+w:b+" days"}</small>
      <h2>${Zr(v)}</h2><p>\u201C${y?Kt[v.id][2]:v.brief}\u201D</p>
      <div class="orderTerms">${M}<br>${A} silver${y?"":" + stock value"+(v.deposit?" \xB7 "+v.deposit+" deposit included":"")}</div>`;if(!v.due)return E+c("Accept & start",()=>{(y?kh(o,v):Gh(n,v.index))&&f(y?v:n.active)},"startOrder",!0);let T=d(v),_=u(v);if(T){let R=T[0],I=o.stamina>=Nh({...o,pending:T});E+=`<p>#${R.id} \xB7 Materials reserved${I?"":" \xB7 Rest before continuing"}</p>`,E+='<div class="orderActions">'+c("Resume "+R.stage,()=>f(v,!0),"resumeOrder",!0,I)+c("Scrap & restart",()=>hn("Discard the unfinished work and restart? Committed materials are spent.",()=>{ko(n,v),Bh(o,R.id,()=>{})&&g(v)}),"scrapOrder")+"</div>"}else{if(v.draft){let R=v.draft.parts.filter(Boolean).length;E+="<p>Design saved \xB7 "+R+" / "+v.draft.parts.length+" parts selected</p>"}E+=c(v.draft?"Resume design":_.length?"Start another piece":"Start work",()=>f(v),"startOrder",!_.length),v.draft&&(E+=c("Restart design",()=>hn("Clear the selected parts and plan? No materials have been spent on this design.",()=>g(v))))}if(y){let R=v.id,I=R<2?o.shift.goods[R]:za(o,R).length;E+='<div class="orderActions">'+c("Deliver from stock \xB7 "+I+" / "+Kt[R][3],()=>{let k=Ph(n,v);k&&(s(),p(null,k))},"sendOrder",!0,I>=Kt[R][3]),R<2&&Io(o,R,1).sale&&(E+=c("Sell one batch",()=>{let k=Wh(n,R,1);s(),p(v,k)})),E+="</div>"}return E+=_.map(R=>x(v,R)).join(""),E}function p(v=null,y=""){l.clear();let b=[...Dc(n),...zi(o)],w=Co(n),A=k=>b.filter(N=>!!N.due===k).map(N=>{let U=String(l.size);return l.set(U,()=>p(N)),`<button data-task="${U}" data-brief="${N.index??N.orderId}" aria-expanded="${N.index!=null?N.index===v?.index:N===v}">
        ${As(N===w?"forge":"poster")}<span><b>${Zr(N)}</b>
        ${Wa(N)}<br><em>${N===w?"Selected \xB7 ":""}${h(N)}</em></span></button>`}).join(""),M=A(!0),E=A(!1),T=ir(o).filter(k=>!k[0].commission),_=T.map(k=>c("Resume stock #"+k[0].id,()=>f(null,!0,k[0].id))).join("")+(e&&!T.length?c("Make for stock",()=>f(null),"freeDesign"):"");a.innerHTML=`<div class="boardHead"><h2 id="boardTitle">Commissions</h2>
      <span>Day ${o.day} \xB7 ${n.silver} silver</span><button id="closeBoard" aria-label="Close commissions">\xD7</button></div>
      <div class="boardBody"><div class="orderList">${M?"<small>Active</small>"+M:""}
      ${E?"<small>Available</small>"+E:""}${_}</div>
      ${v?'<button id="allOrders">\u2039 All commissions</button>':""}
      <div class="orderDetail">${y?'<div role="status">'+y+"</div>":""}
      ${v?m(v):'<div class="boardIntro">'+As("poster")+"<h2>Choose a commission</h2><p>Review the brief, work in progress and finished pieces.</p></div>"}
      ${v&&!e?'<div class="orderHint">Select your work here, then walk to the Forge to make it.</div>':""}</div></div>`,a.querySelector("#closeBoard").onclick=()=>a.close(),a.querySelectorAll("[data-task]").forEach(k=>k.onclick=l.get(k.dataset.task));let R=a.querySelector("#allOrders");R&&(R.onclick=()=>p()),(a.querySelector(".orderDetail .orderPrimary:enabled")??a.querySelector(v?".orderDetail button:enabled":"[data-brief]"))?.focus({preventScroll:!0}),v&&a.querySelector(".orderDetail").scrollIntoView({block:"nearest"})}p(),a.showModal(),a.querySelector("[data-brief]")?.focus({preventScroll:!0})}var Rs=["Base","Middle","Tip"],Am=200;function Em({difficulty:n,timing:e},t){let i=n-sh(t,1),r=i>=45?2:i>=15?1:0,s=[[2,2,2],[2,3,1],[3,2,3]][r],o=[.15,.11,.08][r];return{targets:s,count:s.reduce((a,l)=>a+l),sweep:[1200,1050,900][r],tolerance:o*(e?.fraction??1),near:2*o*Ha(e)}}function Rm(n,e){return 1-Math.abs(1-n/e%2)}function Cm(n,e){let t=e.strikes.slice(0,n.count);if(e.replace!==void 0){if(!Number.isInteger(e.replace)||!t[e.replace]||t.length!==n.count)throw Error("Invalid correction");e.strikes.length>n.count?t[e.replace]=e.strikes[n.count]:t.splice(e.replace,1)}let i=Rs.map(()=>0),r=t.map(({zone:s,elapsed:o})=>{if(!Number.isInteger(s)||!Rs[s]||!Number.isFinite(o)||o<Am)throw Error("Invalid strike");i[s]++;let a=Math.abs(Rm(o,n.sweep)-.5);return a<=n.tolerance+1e-9?1:a<=n.near?.5:0});return{counts:i,timing:r}}var Nc=(n,e,t)=>{let i=Em(e,n.type),{counts:r,timing:s}=Cm(i,t);if(s.length!==i.count||t.strikes.length!==i.count+ +(t.replace!==void 0))throw Error("Incomplete or excess hammer input");let o=[],a=0;r.forEach((d,u)=>{let h=i.targets[u];d!==h&&o.push(Rs[u].toLowerCase()+(d<h?"-underworked":"-overworked")),a+=Math.min(d,h)});let l=s.reduce((d,u)=>d+u,0)/i.count;l<1&&o.push("off-beat");let c=Math.round(100*(a/i.count)**2*(.4+.6*l));return{score:c,reasons:o.length?o:["even"],disposition:c<10?"scrap":"continue",gradeCap:c>=90?3:c>=75?2:c>=50?1:0,valueFactor:.5+c/200}};function Yv(n,e,t,i){let r=n.challenges.hammer,s=Em(r,n.type),o={strikes:[]},a=document.createElement("dialog");a.id="anvil",a.setAttribute("aria-labelledby","anvil-title"),a.innerHTML=`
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
    <div class="zones">${Rs.map((U,H)=>`
      <button><b><em class="forgeKeys">${H+1} \xB7 </em>${U}</b><span></span></button>`).join("")}</div>
    <div class="beat"><i></i><strong></strong></div>
    <p role="status"></p>
    <button class="primary" data-pad="RT" autofocus>Strike</button>
    <button class="redo" data-pad="X" hidden></button>
    <button class="accept" data-pad="A" hidden></button>
    <button class="setAside" data-pad="B">Set aside</button>`,a.querySelector("h2").textContent=e;let l=[...a.querySelectorAll(".zones button")],c=a.querySelector("strong"),d=a.querySelector(".beat");d.querySelector("i").style.width=s.tolerance*200+"%";let u=a.querySelector("[role=status]"),h=a.querySelector(".primary"),f=a.querySelector(".redo"),g=a.querySelector(".accept"),x=a.querySelector(".smithHammer"),m=a.querySelector(".impact"),p=new Audio("audio/hammer.wav");p.preload="auto",p.volume=.42,p.preservesPitch=!1;let v=U=>(U+.5)*100/3+"%";function y(U){let H=v(U);m.style.left=H,m.animate([{opacity:0},{opacity:1,offset:.27},{opacity:0}],200),matchMedia("(prefers-reduced-motion: reduce)").matches||(x.getAnimations().forEach(B=>B.cancel()),x.animate([{left:H,transform:"rotate(34deg)"},{left:H,transform:"rotate(0deg)",offset:.24},{left:H,transform:"rotate(8deg)",offset:.42},{left:v(b),transform:"rotate(34deg)"}],{duration:240,easing:"linear"})),Cn&&(p.currentTime=0,p.playbackRate=[.94,1,1.08][U],p.play().catch(()=>{}))}let b=0,w=performance.now(),A=0,M;function E(U){b=U,x.style.left=v(U),l.forEach((H,B)=>H.setAttribute("aria-pressed",String(B===b))),h.textContent="Strike \xB7 "+Rs[b]}l.forEach((U,H)=>U.onclick=()=>E(H));function T(){c.style.left=Rm(performance.now()-w,s.sweep)*100+"%",A=requestAnimationFrame(T)}function _(){document.hidden?M=performance.now():M!==void 0&&(w+=performance.now()-M,M=void 0)}function R(U=!1){let{counts:H,timing:B}=Cm(s,o),P=B.length===s.count;if(l.forEach((W,G)=>{let ne=H[G],ee=s.targets[G];W.querySelector("span").textContent=ne+"/"+ee+" \xB7 "+(ne<ee?"Low":ne>ee?"High":"On target"),W.disabled=P}),h.hidden=d.hidden=P,g.hidden=!P,f.hidden=!0,!P){if(U&&H[b]>=s.targets[b]){let G=[1,2].map(ne=>(b+ne)%Rs.length).find(ne=>H[ne]<s.targets[ne]);G!==void 0&&E(G)}let W=B.at(-1);u.textContent=o.replace!==void 0?"One replacement strike remaining.":B.length+" / "+s.count+" strikes"+(W===void 0?"":" \xB7 "+(W===1?"On beat":W?"Near beat":"Off beat"));return}g.focus(),cancelAnimationFrame(A);let F=Nc(n,r,o),X=F.disposition==="scrap"?"Scrap":"Max "+Xn[Math.min(r.ceiling,F.gradeCap??3)],q=F.reasons.map(W=>W==="off-beat"?"Off beat":W==="even"?"Even and on beat":W[0].toUpperCase()+W.slice(1).replace("-"," "));if(n.plan&&F.disposition!=="scrap"){let W=bc(n.type,n.parts,n.plan,F);q.push("Drawn to "+W+" cm of "+n.plan.values[0]+" cm planned")}if(u.textContent=[F.score+"/100",X,...q].join(" \xB7 "),g.textContent=F.disposition==="scrap"?"Scrap \xB7 materials lost":"Commit & continue to Quench",o.replace!==void 0)return;let J=H.some((W,G)=>W>s.targets[G]),ie=-1;if(o.strikes.forEach(({zone:W},G)=>{J&&H[W]<=s.targets[W]||(ie<0||B[G]<B[ie])&&(ie=G)}),J||B[ie]<1){let W=o.strikes[ie].zone;f.hidden=!1,f.textContent="Redo one "+Rs[W]+" strike",f.onclick=()=>{o.replace=ie,E(J?H.findIndex((G,ne)=>G<s.targets[ne]):W),w=performance.now(),R(),T(),h.focus()}}}function I(){let U=performance.now(),H=U-w;if(M!==void 0||h.hidden||H<Am)return;let B=b;o.strikes.push({zone:B,elapsed:H}),w=U,R(!0),y(B)}let k=a.querySelector(".setAside");k.onclick=()=>hn("Set the piece aside? Your next attempt starts at the first hammer strike.",()=>{N(),i()}),xi.set(a,U=>{if(!U)return;let{press:H,direction:B}=U;if(H==="b")return k.click();h.hidden?(H==="x"&&!f.hidden&&f.click(),H==="a"&&(Nc(n,r,o).disposition==="scrap"?hn("Scrap this piece and lose the materials?",()=>g.click()):g.click())):H==="rt"?I():B&&E((b+Math.sign(B)+l.length)%l.length)}),h.onclick=I,a.oncancel=U=>U.preventDefault(),a.onkeydown=U=>{if(U.stopPropagation(),U.repeat&&[" ","Enter"].includes(U.key))return U.preventDefault();h.hidden||U.altKey||U.ctrlKey||U.metaKey||(U.key===" "?(U.preventDefault(),I()):/^[123]$/.test(U.key)&&E(Number(U.key)-1))};function N(){cancelAnimationFrame(A),document.removeEventListener("visibilitychange",_),a.close(),a.remove()}g.onclick=()=>{g.hidden||!a.open||(N(),t(o))},document.addEventListener("visibilitychange",_),document.body.append(a),E(0),R(),a.showModal(),T()}var Kv=4400,Im=3.3,Zv=Math.expm1(Im);function qh(n){let e=Math.min(1,Math.max(0,n/Kv));return 100*(Math.expm1(Im*e)/Zv)}function km(n){return Kv*Math.log1p(n/100*Zv)/Im}function jv({ceiling:n,timing:e}){if(e){let s=km(60),o=167*e.fraction/2;return{low:qh(s-o),high:qh(s+o),safeLow:27,safeHigh:93}}let t=Math.max(0,n-1),i=8-2*t,r=25-2*t;return{low:60-i,high:60+i,safeLow:60-i-r,safeHigh:60+i+r}}function Jv(n,e){let{low:t,high:i,safeLow:r,safeHigh:s}=jv(e),o=Math.max(t-n,n-i)/Ha(e.timing),a=n>=100?"timeout":n<t?"early":n>i?"late":"ideal",l=o<=0?0:o<=7?1:o<=15?2:n>=r&&n<=s?3:4;return{reason:a,label:["Excellent","Good","Fair","Poor","Critical failure"][l],grade:Math.max(0,e.ceiling-[0,0,1,2,3][l]),factor:[1,.92,.85,.6,0][l],pitch:[784,587,440,262,110][l]}}function Qv(n,e,t,i,r,s,o){let{low:a,high:l,safeLow:c,safeHigh:d}=jv(t),u=document.createElement("dialog");u.id="heat",u.onkeydown=I=>{I.repeat&&(I.key==="Enter"||I.key===" ")&&I.preventDefault()},u.oncancel=I=>I.preventDefault(),u.innerHTML=`
    <small>HEAT TREATMENT</small>
    <h2>${e} \xB7 Unfinished</h2>
    <div class="metalView"></div>
    <div class="scale"><span>Low</span><b>Ideal</b><span>High</span></div>
    <div class="track"><em></em><i></i><strong>\u25B2</strong></div>
    <p role="status"><span class="forgeKeys">Drag</span><span class="forgePad" data-pad="RS">Turn</span> to inspect \xB7 Max ${Xn[t.ceiling]}<br>Aim for gold. Outside the bronze band, the piece is lost.</p>
    <button class="primary" data-pad="A" autofocus>Heat Treat</button>
    <button class="setAside" data-pad="B">Set aside</button>`;let h=u.querySelector(".metalView"),f=u.querySelector("strong"),g=u.querySelector("button"),x=u.querySelector("p"),m=u.querySelector("h2"),p=n.parentElement;h.append(n),n.style.visibility="visible",u.style.setProperty("--ideal",a+"%"),u.style.setProperty("--span",l-a+"%"),u.style.setProperty("--safe",c+"%"),u.style.setProperty("--safe-span",d-c+"%"),document.body.append(u),u.showModal();let v,y,b,w=!1;function A(){p.prepend(n),u.close(),u.remove()}let M=u.querySelector(".setAside");M.onclick=()=>{v===void 0&&(A(),o())},xi.set(u,I=>{if(I?.press==="b"&&v===void 0)return M.click();I?.press===(v!==void 0&&!w?"rt":"a")&&g.click()});function E(I){f.style.left=I+"%",h.style.setProperty("--heat",String(I/100)),u.classList.toggle("approaching",!w&&I>=c&&I<a)}function T(I){if(w)return;w=!0,cancelAnimationFrame(b),document.removeEventListener("visibilitychange",R),E(I);let k=Jv(I,t),N=k.reason==="early",U=Math.abs(km(I)-km(N?a:l)),H=k.reason==="timeout"?"Time ran out":k.reason==="ideal"?"Right on target":(N?"Early":"Late")+" by "+Math.ceil(U)+" ms";m.textContent=k.label+(k.factor?" \xB7 "+Xn[k.grade]:" \xB7 Piece lost"),x.textContent=H+" \xB7 "+r(I),h.classList.add("cooled"),i(k.pitch),setTimeout(()=>i(k.pitch*(k.factor?1.5:.75)),130),g.textContent=k.factor?"Continue to Grind":"Return to Design",g.dataset.pad="A",g.onclick=B=>{B.detail>1||(A(),s())}}function _(){if(w||y!==void 0)return;let I=qh(performance.now()-v);if(I>=100)return T(100);E(I),b=requestAnimationFrame(_)}function R(){document.hidden&&y===void 0?(y=performance.now(),cancelAnimationFrame(b)):!document.hidden&&y!==void 0&&(v+=performance.now()-y,y=void 0,_())}g.onclick=I=>{M.hidden=!0,v=I.timeStamp,m.textContent=e+" \xB7 Heating",x.innerHTML="The arrow speeds up. Watch for the glow.<br>Quench inside the gold band.",g.textContent="Quench",g.dataset.pad="RT",i(196),g.onclick=k=>{y===void 0&&k.detail<2&&T(qh(k.timeStamp-v))},document.addEventListener("visibilitychange",R),R(),_()}}var eb=(n,e,t)=>{let i=Jv(t,e);return{score:Math.round(i.factor*100),reasons:[i.reason],disposition:i.factor?"continue":"scrap",gradeCap:i.grade,valueFactor:i.factor}};var xt=n=>document.getElementById(n),Xh=["I","II","III","IV","V"],Bc=n=>Li[n].map(()=>1),qa=(n,e=Bc(n))=>({type:n,parts:e,m:16});function tb(n){return'<svg viewBox="0 0 60 36" width="47"><g fill="'+["#a8794b","#424140","#8c6350","#6c6053","#948478","#aaa9a4","#b6c2cb","#fce4b6","#d7ccf5"][n]+'">'+(n===0?'<path d="M2 20L36 4l19 4v12L20 34 2 31Z"/><path fill="#0006" d="M20 21L55 8v12L20 34Z"/><path stroke="#ffe2b265" d="M10 21L43 6M16 22L51 8"/>':n<3?'<path d="M4 26L9 13 24 5 34 9 43 7 57 23 49 31 24 33Z"/><path fill="#fff4" d="M9 13L24 5 34 9 21 21Z"/><path fill="#0007" d="M21 21L34 9 38 24 57 23 49 31 24 33Z"/>':'<path d="M4 18L37 5 54 9 58 20 23 33 2 29Z"/><path fill="#0006" d="M4 18L23 22 54 9 58 20 23 33 2 29Z"/><path fill="#fff4" d="M4 18L23 22 23 33 2 29Z"/><path fill="none" stroke="#fff9" d="M4 18L23 22 54 9"/>')+"</g></svg>"}function Uc(n){let e=n+3;return'<span aria-hidden="true" class="supplyIcon" style="background-position:'+e%4*100/3+"% "+Math.floor(e/4)*50+'%"></span>'}function nb(n,e,t,i,r,s,o,a,l){let c=!1,d=xt("atelier"),u=document.querySelector("section"),h=document.querySelector("main");xt("families").className="categoryBar",xt("families").setAttribute("role","group"),xt("families").setAttribute("aria-label","Forge categories");let f=!1,g=0,x=!1,m=0,p=0,v=0,y=0,b="",w=zt.map((B,P)=>Bc(P).fill(0)),A=new Map;function M(){d.hidden||(window.scrollTo(0,0),u.style.visibility="",d.hidden=!0,h.prepend(u),xt("parts").hidden=!1,xt("bench").classList.add("active"),document.body.classList.remove("designing"))}let E=(B,P=-1)=>'<img alt="" src="'+i(B,P)+'">';function T(B=!1,P=-1){f=P>=0,g=f?P:0;let F=Co(n);w=zt.map((X,q)=>Bc(q).fill(0)),m=Tm(F)??0,p=0,A.clear(),F?.draft&&(w[m]=[...F.draft.parts],p=Math.max(0,w[m].indexOf(0)),F.draft.plan&&A.set(m,F.draft.plan)),x=B,v=y=0,b="",ah(n.shop),document.exitPointerLock?.(),xt("shop").hidden=!0,h.hidden=!0,d.hidden=!1,document.body.classList.add("designing"),window.scrollTo(0,0),xt("bench").classList.remove("active"),xt("display").prepend(u),xt("parts").hidden=!0,a(),I()}function _(){let B=Co(n);return(f?B?.id===g:Tm(B)===m)?B:void 0}function R(){let B=_();B&&!x&&!f&&(B.draft={parts:[...w[m]],plan:A.get(m)},e())}function I(){let B=n,P=B.shop,F=w[m],X=Lr(m,F.map($=>$||1)),q=Je(P);v=Math.max(0,Math.min(v,P.items.length-1));let J=P.items[v],ie=x?J:{...qa(m,F),...B.signature},W=x?Ro(n,J?.commission?.orderId):_(),G=W?"\u25C6 "+Zr(W)+" \xB7 "+Wa(W):"Workshop stock",ne=F.some(($,Z)=>$&&!P.parts[m][Z].includes(ps($))),ee=uc(q,X.d),ge=Object.values(hm(X.tier)).reduce(($,Z)=>$+Z,0),Re=P.pending.length?"Resume or scrap unfinished work in Commissions":F.includes(0)?"Select "+Li[m].filter(($,Z)=>!F[Z]).join(", "):xt("shop").dataset.station!=="3"?"Visit Forge to craft":mo(P)?B.signature?q<X.d?"Requires Smithing "+X.d:ne?"Learn this tier at Smelt":P.stamina<vo?"Rest to recover stamina":P.stock[1]<1?"Need charcoal":P.stock[X.mat]<2?"Need 2 "+Wt[X.mat]:"":"Choose a mark at the Forge":"Make nails and reach Smithing 5";if(xt("aTop").innerHTML='<div><small>River Gate \xB7 Career</small><b id="forgeSkill">Smithing '+q+"</b><strong>"+B.silver+" silver</strong><span>"+P.stamina+" stamina \xB7 "+Xr(P).slice(0,5)+'</span></div><div><button id="blueprint" '+(x||f?"":"hidden")+'>Design</button><button id="leave">Exit \xD7</button></div>',xt("families").innerHTML=zt.map(($,Z)=>'<button data-family="'+Z+'" class="'+(!f&&!x&&m===Z?"lit":"")+'">'+E(qa(Z))+"<span>"+$+"</span></button>").join("")+'<button id="toolsFamily" class="'+(f?"lit":"")+'">'+Vh(1)+'<span>Tools</span></button><button id="stock" class="'+(x?"lit":"")+'">'+As("display")+"<span>Stock \xB7 "+P.items.length+"</span></button>",d.querySelectorAll("#families button").forEach($=>$.setAttribute("aria-pressed",String($.classList.contains("lit")))),xt("aTop").querySelector("small").textContent=G,f){let $=Xv(P,g,1,xt("shop").dataset.station==="3",b);u.style.visibility="hidden",xt("drawing")?.remove(),xt("display").insertAdjacentHTML("beforeend",$.drawing),xt("captionA").innerHTML="<small>Tools \xB7 Batch production</small><h2>"+(g?"Horseshoes":"Nails")+"</h2>",xt("stores").innerHTML=Wt.map((Z,re)=>'<div title="'+Z+'" class="'+(re!==2?"":P.stock[re]<$.ore?"short":"used")+'">'+Uc(re)+"<b>"+P.stock[re]+(re===2?" <em>\u2212"+$.ore+"</em>":"")+"</b><span>"+Z+"</span></div>").join(""),xt("catalog").innerHTML=$.list,le(),xt("purchase").innerHTML=$.purchase;return}xt("captionA").innerHTML="<small>"+(x?J?"In stock \xB7 Tier "+Xh[J.tier-1]:"Stockroom":"Design \xB7 "+F.filter(Boolean).length+" / "+F.length+" parts")+"</small><h2>"+(x?J?.name||"Empty rack":zt[m]+(F[0]?" \xB7 "+Pi(m,0,F[0]):""))+"</h2>",xt("stores").innerHTML=Wt.map(($,Z)=>{let re=x?0:Z===1?1:Z===X.mat?2:0;return'<div title="'+$+'" class="'+(re?P.stock[Z]<re?"short":"used":"")+'">'+Uc(Z)+"<b>"+P.stock[Z]+(re?" <em>\u2212"+re+"</em>":"")+"</b><span>"+$+"</span></div>"}).join("");let _e=ie?.parts||Bc(ie?.type||0),Ce=x?J?.stats:X.stats,Ae=xt("catalog"),V=Ae.scrollTop,C=m===0?W?.request:void 0,ce=!x&&vc(m)?Vr(m,F,A.get(m)??Gr(m,C?.intent??(m===4?2:0))):void 0,Q=Li[m];Ae.innerHTML=x?'<div class="eyebrow '+(P.items.length>1?"stockIndex":"")+'">Workshop inventory <span>'+P.items.length+" pieces</span></div>"+(P.items.map(($,Z)=>'<button class="stockRow '+(Z===v?"lit":"")+'" data-stock="'+Z+'">'+E($)+"<div>"+$.name+"<span>Tier "+Xh[$.tier-1]+($.id?" \xB7 \u2116 "+$.id+($.parts?" \xB7 "+Va($):""):" \xB7 Salvage")+"</span></div><b>"+($.value||5)+" silver</b></button>").join("")||"<p>Your rack is empty. Forge a piece to put it up for sale.</p>"):(ce?Ex(m,ce,C):"")+'<div class="slotbar">'+Q.map(($,Z)=>'<button data-slot="'+Z+'" aria-pressed="'+(p===Z)+'" class="'+(p===Z?"lit":"")+'">'+$+"<span>"+(Pi(m,Z,F[Z])||"Choose")+"</span></button>").join("")+'</div><div class="tierbar">'+["All",...Xh].map(($,Z)=>'<button data-tier="'+Z+'" class="'+(y===Z?"lit":"")+'">'+$+"</button>").join("")+'</div><div class="motifs">'+[1,6,2,7,3,8,4,9,5,10].filter($=>!y||ps($)===y).map($=>{let Z=Bc(m);Z[p]=$;let re=P.parts[m][p].includes(ps($));return'<button class="'+(F[p]===$?"lit":"")+'" data-pattern="'+$+'" '+(C?.parts[p]===$?"data-requested ":"")+'aria-label="'+Pi(m,p,$)+" "+Q[p]+(re?"":" locked")+(C?.parts[p]===$?" requested":"")+'"><i>'+Xh[ps($)-1]+"</i>"+E(qa(m,Z),p)+"<span>"+Pi(m,p,$)+(re?"":'<small class="lock">Locked</small>')+"</span></button>"}).join("")+"</div>",Ae.innerHTML+=(x&&J?.parts?"<p>"+_e.map(($,Z)=>Li[J.type][Z]+" \u2014 "+Pi(J.type,Z,$)).join(" \xB7 ")+"</p>":"")+(Ce?'<div class="eyebrow">'+(x?"Appraisal":"Smithing "+q+" / Difficulty "+X.d)+"<span>"+(x?J.quality:q<X.d?"Locked":"Max \xB7 "+Xn[ee]+" \xB7 "+ho(m,X.tier,ee)+" silver")+"</span></div>"+(ce||pi(J)&&x?"":'<div class="ratings">'+["Damage","Speed","Handling","Length","Weight","Balance"].map(($,Z)=>"<div>"+$+" <b>"+Number((+Ce[Z]).toFixed(2))+'</b><div><div style="width:'+Math.min(100,100*Ce[Z]/[65,75,70,150,4,70][Z])+'%"></div></div></div>').join("")+"</div>"):""),x&&J&&Ae.insertAdjacentHTML("beforeend",La(J)+Lv(J.results?.grind));function le(){let $=document.createElement("button");$.id="selectCommission",$.setAttribute("aria-haspopup","dialog"),$.innerHTML="<span>Commissions \u203A</span><b></b>",$.querySelector("b").textContent=G,xt("catalog").prepend($)}le(),ce&&(xt("designSpecs").onclick=()=>{Rx(m,F,ce,C,$=>{A.set(m,$),R(),I(),xt("designSpecs").focus({preventScroll:!0})})}),Ae.scrollTop=V,xt("purchase").innerHTML='<div role="status">'+(b||(x?J?"After sale \xB7 "+(B.silver+(J.value||5))+" silver":"Choose Design to begin":Re||"2 "+Wt[X.mat]+" \xB7 1 charcoal \xB7 "+vo+" stamina \xB7 ~"+ho(m,X.tier,ee)+" silver"))+"</div>"+(x?J?'<div class="sale">'+(J.id&&[0,3].includes(J.type)?'<button id="commission">Commission</button>':"")+'<button id="sellA">Sell \xB7 '+(J.value||5)+" silver</button></div>":'<button id="newA">New design</button>':'<button id="makeA" '+(Re?"disabled":"")+">Forge "+zt[m]+" \xB7 "+sr(P,ge)+"</button>"),u.style.visibility=x&&ie?"visible":"hidden",xt("drawing")?.remove(),x?t(ie||qa(m)):xt("display").insertAdjacentHTML("beforeend",'<div id="drawing">'+rx(F.some(Boolean)?X.d:0)+(F.some(Boolean)?E({...qa(m,F),plan:ce},-2):'<div class="study">'+As("forge")+"<div>Choose a "+Q[p].toLowerCase()+" style</div></div>")+"</div>")}d.addEventListener("click",B=>{let P=B.target.closest("button");if(!P||P.disabled||c||ni||P.closest("section"))return;let F=P.dataset,X=n.shop;if(b="",P.id!=="designSpecs"){if(P.id==="selectCommission"||P.id==="commission"&&Ro(n,X.items[v]?.commission?.orderId)?.id!=null){xt("commissions").click();return}if(P.id==="leave"){r();return}if(P.id==="commission"){let q=X.items[v];M(),s(q);return}if(P.id==="toolsFamily"&&(f=!0,x=!1),F.good!=null&&(g=+F.good),P.id==="makeTools"&&!ni&&!P.disabled){let q=Io(X,g,1);if(!q.make||xt("shop").dataset.station!=="3")return;Lh(X,q.qty+" "+q.j.name,q.seconds,o,()=>{let J=Je(X);b=qv(X,g,1),b&&rr(n,g?60:45),e();let ie=J<5&&Je(X)>=5||J<10&&Je(X)>=10;(g!==0||!ie||!b||!l("nails",b))&&I()});return}if(P.id==="sellTools"&&(b=Wh(n,g,1),e(),o(740)),(P.id==="blueprint"||P.id==="newA")&&(x=!1),(["blueprint","newA","stock"].includes(P.id)||F.family!=null)&&(f=!1),P.id==="stock"&&(v=0,x=!0),F.family!=null&&(m=+F.family,y=p=0,x=!1),F.slot!=null&&(p=+F.slot,y=0),F.pattern!=null){w[m][p]=+F.pattern,R();let q=w[m].indexOf(0);q>=0&&(p=q,y=0)}if(F.tier!=null&&(y=+F.tier),F.stock!=null&&(v=+F.stock),P.id==="makeA"){if(xt("shop").dataset.station!=="3")return;let q=_();Ev(X,m,w[m],n.signature,1,()=>{q&&delete q.draft,e()},q,A.get(m))&&U();return}if(P.id==="sellA"&&X.items[v]){let q=xo(X,v);n.silver+=q.value||5,b="Sold "+q.name+" \xB7 +"+(q.value||5)+" silver",v=Math.max(0,Math.min(v,X.items.length-1)),o(800),e()}F.pattern==null&&F.tier==null&&(xt("catalog").scrollTop=0),x&&["makeA","stock"].includes(P.id)&&window.innerWidth<=800&&window.scrollTo(0,0),(F.family!=null||F.stock!=null||["stock","makeA","sellA","blueprint","newA"].includes(P.id))&&a(),I()}}),document.addEventListener("keydown",B=>{B.key!=="Escape"||c||ni||d.hidden||document.querySelector("dialog[open]")||(B.preventDefault(),r())});function k(){return!!n.shop.pending.length&&n.shop.stamina>=Nh(n.shop)}function N(){ni||!k()||(T(),U())}function U(){let B=n.shop,P=B.pending[0],{id:F,stage:X}=P;c=!0,m=P.type,w[m]=[...P.parts],P.plan&&A.set(m,P.plan);let q=Ro(n,P.commission?.orderId),J=(q?Zr(q)+" \xB7 ":"")+zt[m]+" \xB7 "+Xr(B).slice(0,5)+" \xB7 "+P.challenges[X].minutes+" min \xB7 "+P.challenges[X].stamina+" stamina";function ie(){c=!1,v=p=y=0,x&&(w.forEach(G=>G.fill(0)),A.clear()),a(),I(),window.scrollTo(0,0)}function W(){c=!1,r()}if(X==="hammer"){Yv(P,J,G=>{if(!Cc(n,F,X,Nc,G,e))return ie();if(B.pending.length)return U();b="Materials spent",ie()},W);return}if(X==="quench"){a(),Qv(u,J,P.challenges.quench,o,ne=>(Cc(n,F,X,eb,ne,e),b=B.pending.length?"Ready to grind":"Materials spent",B.pending.length&&P.plan?gh(P.results.quench.score)+" \xB7 "+b:b),()=>B.pending.length?U():ie(),W);let G=P.plan&&[bc(m,P.parts,P.plan,P.results.hammer),P.plan.values[1]];t({...qa(m,P.parts),...P.stamp,wear:.65,drawn:G});return}Nv(B,J,G=>{let ne=B.xp;if(!Cv(n,F,G,e))return ie();if(B.pending.length)return U();x=!0,b=J+" \xB7 "+B.items[0].name+" \xB7 +"+(B.xp-ne)+" XP",ie()},W)}function H(){Bh(n.shop,n.shop.pending[0]?.id,e)}return{open:T,close:M,image:E,resume:N,scrap:H,canResume:k,running:()=>c,refresh(){!d.hidden&&!xt("heat")&&I()}}}var ib=`<svg aria-hidden="true" class="defs" xmlns="http://www.w3.org/2000/svg">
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
`;var rb=`:host {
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
`;var vi={Stanburh:[274,423,124,108,11],Oakhaven:[275,734,112,97,8],Eorlstan:[872,133,136,116,1],"Bastards Haven":[518,164,119,101,3],"Ashwold Keep":[759,310,128,106,2],Thorncastel:[1255,381,122,104,5],Dunstanmere:[1025,362,111,94,10],Thornburh:[719,528,118,101,4],Brackenford:[447,603,129,108,6],Acworth:[988,650,159,132,0],Hrafnaburh:[1233,740,116,100,7],Wulfhamstead:[701,754,124,107,9]},Lm=[["Bastards Haven","Stanburh",88,"C449 182 435 235 414 254 S353 267 357 314 S293 367 274 423"],["Stanburh","Brackenford",84,"C312 459 397 413 415 451 S442 470 464 509 Q483 534 447 603"],["Brackenford","Oakhaven",75,"C436 650 406 685 373 709 S313 693 275 734"],["Oakhaven","Wulfhamstead",128,"C298 795 393 795 421 768 S497 741 527 758 S605 797 641 774 Q679 755 701 754"],["Bastards Haven","Eorlstan",100,"C568 160 570 109 627 115 S686 136 714 118 S786 93 810 114 Q842 136 872 133"],["Eorlstan","Ashwold Keep",88,"C853 206 807 195 814 232 S773 274 759 310"],["Bastards Haven","Ashwold Keep",94,"C570 162 586 227 633 222 S671 270 714 281 Q744 291 759 310"],["Bastards Haven","Brackenford",159,"C541 248 511 272 536 318 S555 382 521 413 S499 471 477 497 S455 546 447 603"],["Ashwold Keep","Thornburh",98,"C774 372 709 372 726 422 S694 470 719 528"],["Ashwold Keep","Dunstanmere",89,"C838 328 846 290 885 309 S917 353 956 348 S994 366 1025 362"],["Dunstanmere","Thorncastel",64,"C1073 382 1091 426 1133 407 S1189 393 1255 381"],["Dunstanmere","Acworth",58,"C1020 432 938 394 931 454 S879 524 907 560 S946 607 988 650"],["Thorncastel","Acworth",114,"C1254 435 1200 439 1195 479 S1119 504 1104 553 S1041 620 988 650"],["Brackenford","Thornburh",73,"C495 586 513 529 565 548 S650 499 719 528"],["Thornburh","Acworth",60,"C752 571 766 551 803 558 S838 620 882 624 S936 659 988 650"],["Thornburh","Wulfhamstead",64,"C718 577 661 602 684 651 S677 707 701 754"],["Brackenford","Wulfhamstead",78,"C470 667 537 641 547 681 S593 688 621 720 S666 742 701 754"],["Wulfhamstead","Acworth",68,"C736 747 793 772 820 727 S896 734 930 681 Q957 663 988 650"],["Acworth","Hrafnaburh",61,"C1055 650 1048 703 1102 697 S1154 755 1233 740"]],Xa="Bastards Haven",Cs=Object.keys(vi),Pm=new Map(Cs.map(n=>[n,[]]));Lm.forEach(([n,e,t],i)=>{Pm.get(n).push({to:e,miles:t,index:i,reverse:!1}),Pm.get(e).push({to:n,miles:t,index:i,reverse:!0})});function sb(n,e){let t=new Set(Cs),i=new Map;for(i.set(n,{miles:0,legs:[]});t.size;){let r,s=1/0;for(let a of t){let l=i.get(a)?.miles??1/0;l<s&&(r=a,s=l)}if(!r)break;let o=i.get(r);if(r===e)return o;t.delete(r);for(let a of Pm.get(r)){let l=o.miles+a.miles;l<(i.get(a.to)?.miles??1/0)&&i.set(a.to,{miles:l,legs:[...o.legs,a]})}}throw new Error("Unreachable kingdom: "+e)}var Dm={"Bastards Haven":["#531f38","a b e f h g"],Eorlstan:["#4b92d5","b c r d e"],Stanburh:["#9473ca","g h k l m n"],"Ashwold Keep":["#f8ad21","e d i j k h f"],Dunstanmere:["#aa68bc","d r s t u j i"],Thorncastel:["#26ad76","r A B J C s"],Brackenford:["#20a09c","l k j o p q v m"],Thornburh:["#76b849","j u w x p o"],Acworth:["#e2464d","u t s C D E F x w"],Oakhaven:["#e8803c","n m v q G H"],Wulfhamstead:["#daa128","q p x F I G"],Hrafnaburh:["#6465c9","E D C J K I F"]},ob={a:[0,-20],b:[698,-20],c:[1170,-20],d:[931,209],e:[689,203],f:[636,263],g:[-10,226],h:[538,294],i:[888,280],j:[822,423],k:[572,399],l:[445,434],m:[409,628],n:[-10,613],o:[576,501],p:[605,634],q:[496,703],r:[1125,174],s:[1134,493],t:[1027,458],u:[892,480],v:[441,677],w:[828,554],x:[797,641],A:[1596,160],B:[1596,549],C:[1171,620],D:[1150,643],E:[1101,670],F:[889,721],G:[464,1012],H:[-10,1012],I:[1002,1012],J:[1596,601],K:[1596,1012]};function ab(n){let e="http://www.w3.org/2000/svg",t=new Map;function i(r,s){if(r>s)return i(s,r).slice().reverse();let o=r+s;if(!t.has(o)){let l=function([c,d],[u,h]){if(Math.hypot(u-c,h-d)<10)return[[c,d],[u,h]];a=a*16807%2147483647;let f=(a/2147483647-.5)*.28,g=[(c+u)/2+(h-d)*f,(d+h)/2-(u-c)*f];return[...l([c,d],g).slice(0,-1),...l(g,[u,h])]},a=r.charCodeAt(0)*5569+s.charCodeAt(0)*5791;t.set(o,l(ob[r],ob[s]))}return t.get(o)}for(let[r,[s,o]]of Object.entries(Dm)){let a=o.split(" "),l=a.flatMap((d,u)=>i(d,a[(u+1)%a.length]).slice(0,-1)),c=document.createElementNS(e,"path");c.setAttribute("d","M"+l.map(d=>d.map(u=>u.toFixed(1)).join(" ")).join("L")+"Z"),c.setAttribute("fill",s),c.style.setProperty("--ink",s),c.dataset.realm=r,n.append(c)}for(let r of t.values()){let s=document.createElementNS(e,"polyline");s.setAttribute("points",r.map(o=>o.join(",")).join(" ")),n.append(s)}}var lb=(n,e)=>{let t="shade"+n.replaceAll(" ",""),i=e?["#54100c","#a72317","#c63c25","#7b1610","#ffdf88","#761d10"]:["#8a4b22","#e7b773","#ffebbe","#cf8943","#633116","#c48d4c"];return`<svg viewBox="0 0 160 45" preserveAspectRatio="none" aria-hidden="true">
 <defs><linearGradient id="${t}" x1="0" x2="0" y1="0" y2="1">
 <stop stop-color="${i[3]}"/><stop offset=".11" stop-color="${i[2]}"/><stop offset=".29" stop-color="${i[e?1:2]}"/><stop offset=".8" stop-color="${i[1]}"/><stop offset="1" stop-color="${i[3]}"/></linearGradient></defs>
 <g stroke="#492610" stroke-width="1.65" stroke-linejoin="round">
 <path fill="${i[5]}" d="M23 14 2 10 8 25 1 40 24 38 28 21ZM137 14 158 10 152 25 159 40 136 38 132 21Z"/>
 <path fill="${i[0]}" d="m12 37 11 6 4-10m121 4-11 6-4-10"/>
 <path fill="url(#${t})" d="M12 5Q80 1 148 5Q143 21 148 37Q83 34 12 37Q17 21 12 5Z"/>
 </g><path d="M15 7Q80 3 145 7M15 35Q80 32 145 35" fill="none" stroke="${i[4]}" stroke-width="1" opacity=".8"/>
 </svg>`};function cb(n,e){let t,i,r=!1,s;function o(h,f,g=.13,x=1.7){if(!r)return;let m=t.currentTime+f;[1,2,3,4].forEach((p,v)=>{let y=t.createOscillator(),b=t.createGain();y.frequency.value=h*p,y.type="sine",b.gain.setValueAtTime(1e-5,m),b.gain.exponentialRampToValueAtTime(g/[1,3,5,12][v],m+.012),b.gain.exponentialRampToValueAtTime(1e-5,m+x/(v*.7+1)),y.connect(b),b.connect(i),y.start(m),y.stop(m+x+.06)})}function a(){[293.66,440].forEach((h,f)=>o(h,f*.14))}function l(){[392,493.88,587.33,784].forEach((h,f)=>o(h,f*.14))}let c=0,d=[[146.83,293.66,440,392,329.63,293.66,220,246.94],[130.81,261.63,329.63,392,523.25,392,329.63,261.63],[98,196,293.66,392,493.88,392,293.66,246.94],[110,220,329.63,440,392,329.63,293.66,220],[146.83,293.66,440,587.33,659.26,587.33,493.88,440],[130.81,261.63,392,523.25,493.88,392,329.63,261.63],[110,220,329.63,392,440,329.63,261.63,246.94],[146.83,220,293.66,369.99,440,293.66,0,0]];function u(){d[c++%d.length].forEach((h,f)=>{h&&o(h,f*.51,f===0?.125:.075,f===0?3.6:2.1)}),s=setTimeout(u,4080)}return n.onclick=async()=>{t||(t=new AudioContext,i=t.createGain(),i.connect(t.destination)),await t.resume(),n.isConnected&&(r=!r,i.gain.setTargetAtTime(r?.75:0,t.currentTime,.045),r?u():clearTimeout(s),e(n,r?"Mute map music":"Play map music",r?"sound":"muted"),n.setAttribute("aria-pressed",String(r)))},{playDeparture:a,playArrival:l,close(){clearTimeout(s),t?.close()}}}function db(n,{state:e,save:t,close:i,post:r,openPost:s}){let o=n.attachShadow({mode:"open"});o.innerHTML="<style>"+rb+"</style>"+ib;let a=Y=>o.getElementById(Y),l=new AbortController,c=(Y,pe)=>window.addEventListener(Y,pe,{signal:l.signal}),d="http://www.w3.org/2000/svg",u=1586,h=992,f=(Y,pe,Ee)=>Math.min(Ee,Math.max(Y,pe)),g=Y=>Y*Y*(3-2*Y),x=matchMedia("(prefers-reduced-motion: reduce)"),m=a("world"),p=a("viewport"),v=a("traveler"),y=a("journal"),b=Y=>'<svg aria-hidden="true"><use href="#'+Y+'"/></svg>',w=(Y,pe,Ee)=>{Y.setAttribute("aria-label",pe),Y.querySelector("use").setAttribute("href","#"+Ee)};o.querySelectorAll(".page-border,.framed").forEach(Y=>{Y.insertAdjacentHTML("beforeend",'<svg class="ornament" aria-hidden="true"><use href="#corner"/></svg>'.repeat(4))});let A=cb(a("audio"),w);ab(a("realms"));let M={},E=[],T=new Set(["Acworth"]),_="Acworth",R=null,I=null,k=Y=>sb(_,Y);function N(Y,pe){E.push({from:_,stops:pe.legs.map(Ee=>Ee.to),miles:pe.miles});for(let Ee of pe.legs)T.add(Ee.to);_=Y}let U=e.travel?.destinations,H=Array.isArray(U)?U.filter(Y=>Cs.includes(Y)):[];for(let Y of H)N(Y,k(Y));a("current").textContent=_,a("restLabel").textContent=_===Xa?"Rebel territory":"Current location",v.setAttribute("aria-label","Your horse and wagon in "+_);function B(){e.travel={destinations:H},R&&(e.travel.underway={target:R.dest,progress:R.elapsed/R.duration,paused:R.paused&&!Pe}),t()}let P=!1,F=0,X=(Y,pe,Ee)=>{Y.style.left=pe/u*100+"%",Y.style.top=Ee/h*100+"%"},q=Y=>"--pos:"+vi[Y][4]%4/3*100+"% "+Math.floor(vi[Y][4]/4)*50+"%",J=(Y,pe)=>{let Ee=M[Y];Ee.classList.toggle("here",pe),Ee.querySelector(".ribbon").innerHTML=lb(Y,pe)+"<b>"+Y+"</b>",Ee.setAttribute("aria-label",pe?Y+", current location. Open travel journal":"Travel to "+Y)};for(let Y of Cs){let[pe,Ee,Ue,Qe]=vi[Y],Ge=M[Y]=document.createElement("button");Ge.className="town",Ge.style.cssText="--tw:"+Ue+"em;--th:"+Qe+"em;"+q(Y),X(Ge,pe,Ee),Ge.innerHTML='<span class="town-inner"><span class="sprite"></span><span class="ribbon"></span></span>',Y===Xa&&(Ge.classList.add("rebel"),Ge.title="Bastards Haven \xB7 Rebel territory",Ge.querySelector(".town-inner").insertAdjacentHTML("beforeend",`<svg class="rebel-flag" viewBox="0 0 54 47" aria-hidden="true">
   <path d="M4 45V4" stroke="#422714" stroke-width="3"/>
   <circle cx="4" cy="4" r="3" fill="#f4cc70" stroke="#492913"/>
   <path d="M5 6C20 0 31 16 52 7L41 18L50 25Q38 23 32 29C22 29 16 21 5 26Z" fill="#191617" stroke="#d9ae68" stroke-width="1.3"/>
   <path d="M13 10L29 24M14 23L28 11" stroke="#fbe3a8" stroke-width="3"/>
  </svg>`)),J(Y,Y===_),a("towns").append(Ge),Ge.addEventListener("pointerenter",ht=>{ht.pointerType==="mouse"&&!Z.size&&!P&&ne(Y)}),Ge.addEventListener("pointermove",ht=>{ht.pointerType==="mouse"&&!Z.size&&!P&&I!==Y&&ne(Y)}),Ge.addEventListener("pointerleave",()=>{I===Y&&ne(null)}),Ge.addEventListener("focus",()=>{(Ge.matches(":focus-visible")||document.body.classList.contains("usingPad"))&&!R&&(xe(Y),ne(Y))}),Ge.addEventListener("blur",()=>{I===Y&&ne(null)}),Ge.addEventListener("click",ht=>{R||performance.now()<F||ht.detail>1||(Y===_?At(!1):at(Y))})}function ie(Y,pe){let Ee;for(let Ue of["dirt","track"])Ee=document.createElementNS(d,"path"),Ee.setAttribute("d",pe),Ee.setAttribute("class",Ue),Y.append(Ee);return Ee}let W=Lm.map(([Y,pe,,Ee])=>{let[Ue,Qe]=vi[Y],Ge="M"+Ue+" "+Qe+Ee,ht=ie(a("roads"),Ge);return{a:Y,b:pe,d:Ge,line:ht,length:ht.getTotalLength()}});function G(Y){a("highlight").replaceChildren();for(let pe of Y?.legs||[])ie(a("highlight"),W[pe.index].d)}function ne(Y){if(R)return;I&&M[I].classList.remove("over"),I=Y===_?null:Y,I&&M[I].classList.add("over");let pe=I?k(I):null;G(pe),a("instruction").textContent=pe?(I===Xa?"Rebel territory":I)+" \xB7 "+pe.miles+" miles":"Select a town to travel"}let ee,ge,Re,_e,Ce=0,Ae,V=1,C=0,ce=0,Q,le={x:0,y:0},$=!0,Z=new Map,re,L,S,O=()=>ee>=ge*1.17;function K(Y,pe,Ee){V=f(Ee,1,3.5),C=f(Y,ee-Re*V,0),ce=f(pe,ge-(_e+Ce)*V,0),m.style.transform="translate3d("+C+"px,"+(ce+Ce*V)+"px,0) scale("+V+")",a("out").disabled=V<=1.001,a("in").disabled=V>=3.499}function j(Y,pe,Ee,Ue=300){cancelAnimationFrame(Q);let Qe=performance.now(),Ge=C,ht=ce,rn=V;Y=f(Y,ee-Re*Ee,0),pe=f(pe,ge-(_e+Ce)*Ee,0);function qt(Fn){let Zt=Ue&&!x.matches?g(f((Fn-Qe)/Ue,0,1)):1;K(Ge+(Y-Ge)*Zt,ht+(pe-ht)*Zt,rn+(Ee-rn)*Zt),Zt<1&&(Q=requestAnimationFrame(qt))}qt(Qe)}function ae(Y,pe,Ee=V,Ue=300){j(ee/2-Y*Re/u*Ee,ge/2-(Ce+pe*_e/h)*Ee,Ee,Ue)}function xe(Y,pe=V,Ee=300){let[Ue,Qe]=vi[Y];ae(Ue+(Y==="Eorlstan"||Y==="Bastards Haven"?25:0),Qe-50,pe,Ee)}function be(Y){let[pe,Ee,,Ue]=vi[Y],Qe=Ae*u/Re,Ge=Ae*h/_e;return Ee<(Ue*.8+118)*Ge||Y==="Eorlstan"||Y==="Bastards Haven"?{x:pe+123*Qe,y:Ee-6*Ge}:Y==="Thornburh"||Y==="Wulfhamstead"?{x:pe-22*Qe,y:Ee-Ue*.8*Ge}:{x:pe,y:Ee-Ue*.9*Ge}}function ke(Y,pe){le={x:Y,y:pe},X(v,Y,pe)}function Ve(){let Y=be(_);ke(Y.x,Y.y)}function fe(Y=!1){let pe=ee?[(ee/2-C)*u/(Re*V),(ge/2-ce-Ce*V)*h/(_e*V)]:null;ee=p.clientWidth,ge=p.clientHeight;let Ee=ee/ge,Ue=Ee<.7;Ce=Ee<1.2?Math.min(61,Math.max(38,ge*.063)):0;let Ge=Ue?Math.min(ge*1.5,ee*2.98):Math.min(ge*1.26,ee*1.53);Re=Math.max(ee,Ge,Math.min(860,ee*1.81)),_e=Math.max(ge,Re/2.01,530)-Ce,m.style.setProperty("--topInset",Ce+"px"),Ae=Math.min(_e/h*1.09,Re/u*1.13,(_e/h+Re/u)/2),m.style.width=Re+"px",m.style.height=_e+"px",m.style.fontSize=Ae+"px",m.style.setProperty("--minLabel",Math.min(17,31*Ae)+"px"),Be(),R?R.paused&&Ie(R.elapsed/R.duration):Ve(),Y&&_!=="Acworth"?xe(_,1,0):Y||!pe||V===1&&_==="Acworth"&&!R?ae(O()?u/2:Ue?873:852,480,1,0):ae(...pe,V,0)}function we(Y,pe,Ee,Ue=220){ne(null);let Qe=f(Ee,1,3.5);j(Y-(Y-C)*Qe/V,pe-(pe-ce)*Qe/V,Qe,Ue)}function Fe(){$=!0,R?ae(le.x,le.y-50):xe(_)}a("in").onclick=()=>we(ee/2,ge/2,V*1.33),a("out").onclick=()=>we(ee/2,ge/2,V/1.33),a("center").onclick=Fe,xi.set(o,Y=>{if(!Y)return;let{rx:pe,ry:Ee,lt:Ue,rt:Qe,dt:Ge}=Y;!pe&&!Ee&&!Ue&&!Qe||(R&&($=!1),cancelAnimationFrame(Q),(Ue||Qe)&&we(ee/2,ge/2,V*Math.exp((Qe-Ue)*Ge),0),(pe||Ee)&&K(C-pe*560*Ge,ce-Ee*560*Ge,V))}),p.addEventListener("wheel",Y=>{if(Y.ctrlKey||Y.deltaY){Y.preventDefault();let pe=Y.deltaY*(Y.deltaMode?18:1);we(Y.clientX,Y.clientY,V*Math.exp(-pe*.002),0),R&&($=!1)}},{passive:!1}),p.addEventListener("dblclick",Y=>{Y.target.closest("button")||we(Y.clientX,Y.clientY,V>1.5?1:2)});let He=(Y,pe)=>Math.hypot(Y.x-pe.x,Y.y-pe.y);function Se(){let[Y,pe]=Z.values();return{x:(Y.x+pe.x)/2,y:(Y.y+pe.y)/2,d:Math.max(1,He(Y,pe))}}p.addEventListener("pointerdown",Y=>{Y.button===0&&(cancelAnimationFrame(Q),Z.set(Y.pointerId,{x:Y.clientX,y:Y.clientY}),Z.size===1?(S=!1,re={x:Y.clientX,y:Y.clientY,tx:C,ty:ce}):Z.size===2&&(L={...Se(),tx:C,ty:ce,zoom:V},S=!0))}),c("pointermove",Y=>{if(Y.pointerType==="mouse"&&(P=!1),!Z.has(Y.pointerId))return;let pe={x:Y.clientX,y:Y.clientY};if(Z.set(Y.pointerId,pe),!(!S&&He(pe,re)<5))if(S=!0,$=!1,ne(null),p.classList.add("dragging"),Z.size>=2){let{d:Ee,x:Ue,y:Qe}=Se(),Ge=L,ht=f(Ge.zoom*Ee/Ge.d,1,3.5);K(Ue-(Ge.x-Ge.tx)*ht/Ge.zoom,Qe-(Ge.y-Ge.ty)*ht/Ge.zoom,ht)}else K(re.tx+pe.x-re.x,re.ty+pe.y-re.y,V)});function Ke(Y){Z.delete(Y.pointerId)&&(Z.size===1&&(re={...[...Z.values()][0],tx:C,ty:ce}),Z.size===0&&p.classList.remove("dragging"),S&&(F=performance.now()+120))}c("pointerup",Ke),c("pointercancel",Ke),c("resize",()=>fe()),o.addEventListener("keydown",Y=>{if(y.open||Y.ctrlKey||Y.altKey||Y.metaKey)return;let pe={ArrowLeft:[95,0],ArrowUp:[0,95],ArrowRight:[-95,0],ArrowDown:[0,-95]};if(Y.key in pe){Y.preventDefault(),$=!1;let[Ee,Ue]=pe[Y.key];j(C+Ee,ce+Ue,V,110)}(Y.key==="+"||Y.key==="=")&&a("in").click(),Y.key==="-"&&a("out").click(),(Y.key==="0"||Y.key==="Home")&&(Y.preventDefault(),xe(_,1)),Y.key===" "&&R&&!Y.target.closest("button")&&(Y.preventDefault(),he())});let Xe;function at(Y,pe){if(R||Y===_)return;let Ee=k(Y);clearTimeout(Xe),ne(null),G(Ee),[...a("highlight").querySelectorAll(".track")].forEach((rn,qt)=>{Ee.legs[qt].reverse&&(rn.style.animationDirection="reverse")}),a("highlight").classList.add("tracing");let Ue=x.matches?950:Math.min(14500,2200+Ee.miles*36),Qe=Number.isFinite(pe?.progress)?f(pe.progress,0,1):0;R={...Ee,dest:Y,duration:Ue,elapsed:Qe*Ue,paused:!1,last:0},$=!0,P=!0,J(_,!1);for(let rn of Object.values(M))rn.disabled=!0;m.classList.add("moving"),a("atRest").hidden=!0,a("onRoad").hidden=!1,a("target").textContent=Y,a("via").textContent="Traveling to",a("announce").textContent="Traveling from "+_+" to "+Y+", "+Ee.miles+" miles.",v.setAttribute("aria-label","Traveling to "+Y),w(a("pauseJourney"),"Pause","pause");let[Ge,ht]=vi[_];(Ge/u*Re*V+C<40||Ge/u*Re*V+C>ee-40||(Ce+ht/h*_e)*V+ce<60||(Ce+ht/h*_e)*V+ce>ge-65)&&xe(_,1,0),p.focus({preventScroll:!0}),pe||A.playDeparture(),Ie(Qe),pe?.paused?he():R.frame=requestAnimationFrame(te)}function te(Y){if(!R||R.paused)return;R.last&&(R.elapsed+=Math.min(80,Y-R.last)),R.last=Y;let pe=Math.min(1,R.elapsed/R.duration);Ie(pe),pe>=1?ve():R.frame=requestAnimationFrame(te)}function Ie(Y){let pe=R,Ee=f(460/pe.duration,.035,.12),Ue=f((Y-Ee)/(1-2*Ee),0,1),Qe=Ue*pe.miles,Ge=Qe,ht;for(ht of pe.legs){if(Ge<=ht.miles||ht.to===pe.dest)break;Ge-=ht.miles}let rn=f(Ge/ht.miles,0,1),qt=W[ht.index];v.classList.toggle("west",vi[ht.to][0]<vi[ht.reverse?qt.b:qt.a][0]);let{x:Fn,y:Zt}=qt.line.getPointAtLength((ht.reverse?1-rn:rn)*qt.length);if(Y<Ee||Y>1-Ee){let ai=be(Y<Ee?_:pe.dest),cr=g(f(Math.min(Y,1-Y)/Ee,0,1));Fn=ai.x+(Fn-ai.x)*cr,Zt=ai.y+(Zt-ai.y)*cr}if(ke(Fn,Zt),$){let ai=Fn*Re/u*V+C,cr=(Ce+Zt*_e/h)*V+ce,D=Math.min(140*V,ee*.32),se=Math.min(118*Ae*V+40,ge*.36),de=Math.min(170,ge*.32),ue=ai-f(ai,D,ee-D),oe=cr-f(cr,se,ge-de);(ue||oe)&&(cancelAnimationFrame(Q),K(C-ue,ce-oe,V))}a("progress").firstElementChild.style.transform="scaleX("+Ue+")",a("progress").setAttribute("aria-valuenow",Math.round(Ue*100));let bn=Math.max(0,Math.ceil(pe.miles-Qe)),wi=bn+(bn===1?" mile left":" miles left");a("miles").textContent!==wi&&(a("miles").textContent=wi)}function he(){if(!R)return;R.paused=!R.paused,v.firstElementChild.style.animationPlayState=R.paused?"paused":"running";let Y=R.paused;w(a("pauseJourney"),Y?"Resume":"Pause",Y?"play":"pause"),a("via").textContent=Y?"Paused en route to":"Traveling to",a("highlight").classList.toggle("tracing",!Y),Y?cancelAnimationFrame(R.frame):(R.last=0,R.frame=requestAnimationFrame(te))}function ve(){if(R){cancelAnimationFrame(R.frame),N(R.dest,R),H.push(_),R=null,B(),a("highlight").classList.remove("tracing"),G(null),J(_,!0),m.classList.remove("moving"),v.firstElementChild.style.animationPlayState="running",Ve();for(let Y of Object.values(M))Y.disabled=!1;a("atRest").hidden=!1,a("onRoad").hidden=!0,a("current").textContent=_,a("restLabel").textContent="Arrived in",a("announce").textContent="You have arrived in "+_,v.setAttribute("aria-label","Your horse and wagon in "+_),Xe=setTimeout(()=>a("restLabel").textContent=_===Xa?"Rebel territory":"Current location",3e3),(!O()||V>1||_e+Ce>ge)&&xe(_,V,380),A.playArrival()}}a("pauseJourney").onclick=he,a("skipJourney").onclick=ve;function Le(Y){a("townIndex").setAttribute("aria-pressed",String(!Y)),a("logIndex").setAttribute("aria-pressed",String(Y)),a("summary").textContent=T.size+" of "+Cs.length+" kingdoms visited   \xB7   "+E.reduce((Ee,Ue)=>Ee+Ue.miles,0)+" miles traveled";let pe=a("journalPage");if(pe.replaceChildren(),Y){E.length||(pe.innerHTML='<div class="empty">Your journey begins in '+_+".<br>Choose a town to take to the road.</div>");for(let Ee of E.slice().reverse()){let Ue=document.createElement("div");Ue.className="journal-row log",Ue.innerHTML=b("pin")+'<span class="name">'+[Ee.from,...Ee.stops].join(" \u2192 ")+"</span><small>"+Ee.miles+" mi</small>",pe.append(Ue)}}else{let Ee=Cs.map(Ue=>({name:Ue,miles:k(Ue).miles})).sort((Ue,Qe)=>Ue.miles-Qe.miles);for(let{name:Ue,miles:Qe}of Ee){let Ge=document.createElement("button");Ge.className="journal-row",Ge.style.borderLeft="4px solid "+Dm[Ue][0],Ge.innerHTML='<span class="sprite" style="'+q(Ue)+'"></span><span class="name">'+Ue+(Ue===Xa?'<small class="rebel-note">Rebel territory</small>':"")+"</span><small>"+(Qe?Qe+" mi":"You are here")+"</small>"+b(Qe?"next":"pin"),R&&(Ge.disabled=!0),Ge.setAttribute("aria-label",Qe?"Travel to "+Ue+", "+Qe+" miles":"Find "+Ue),Ge.onclick=()=>{y.close(),Qe?at(Ue):Fe()},pe.append(Ge)}}pe.scrollTop=0}let Pe=!1;function tt(){ne(null),Pe=R&&!R.paused,Pe&&he()}function At(Y){tt(),Le(Y),y.showModal()}function me(){Pe&&R?.paused&&he(),Pe=!1}y.addEventListener("close",me),y.addEventListener("click",Y=>{if(Y.target!==y)return;let pe=y.getBoundingClientRect();(Y.clientX<pe.left||Y.clientX>pe.right||Y.clientY<pe.top||Y.clientY>pe.bottom)&&y.close()}),a("journalClose").onclick=()=>y.close(),a("journalOpen").onclick=()=>At(!0),a("atRest").onclick=()=>At(!1),a("townIndex").onclick=()=>Le(!1),a("logIndex").onclick=()=>Le(!0);let Me=Hi.map(Y=>{let pe=document.createElement("button");return pe.className="post-office",pe.dataset.stop=Y.id,pe.innerHTML=b("mail"),pe.title=Y.name+" \xB7 "+Y.contact+" \xB7 Gifts and letters",pe.setAttribute("aria-label",pe.title),pe.onclick=()=>{performance.now()>=F&&rt(Y)},pe.onfocus=()=>{(pe.matches(":focus-visible")||document.body.classList.contains("usingPad"))&&xe(Y.kingdom)},a("towns").append(pe),{stop:Y,button:pe}});function Be(){for(let{stop:Y,button:pe}of Me){let[Ee,Ue,Qe,Ge]=vi[Y.kingdom];X(pe,Ee+Qe*.39*Ae*u/Re,Ue-Ge*.56*Ae*h/_e)}}function lt(){for(let{stop:Y,button:pe}of Me){let Ee=Yr(e).some(Ue=>Ue.regionId===Y.id&&Ue.status!=="answered");pe.classList.toggle("pending",Ee)}}function rt(Y){tt(),s(Y)}r.addEventListener("close",()=>{lt(),me()}),a("openGifts").onclick=()=>rt(Hi.find(Y=>Y.kingdom===_)??Hi[0]),a("leaveMap").onclick=i,lt(),fe(!0),p.focus({preventScroll:!0});let Dt=e.travel?.underway;return Cs.includes(Dt?.target)&&at(Dt.target,Dt),c("pagehide",()=>{R&&B()}),()=>{l.abort(),clearTimeout(Xe),cancelAnimationFrame(Q),A.close(),R&&(cancelAnimationFrame(R.frame),B())}}var Fc=n=>String(n).replaceAll("&","&amp;").replaceAll("<","&lt;"),Po=n=>"Day "+(1+Math.floor(n/1440))+" \xB7 "+[Math.floor(n/60)%24,Math.floor(n%60)].map(e=>String(e).padStart(2,"0")).join(":"),$h=n=>"#"+n.id+" "+Fc(n.name);function oT(n,e){let t=(n.shop.shift.deliveries??[]).filter(r=>r.regionId===e).slice(-3).reverse(),i=n.archive.filter(r=>r.regionId===e).slice(0,3);return t.map(r=>{let s=Kt[r.id];return s?`<p>Day ${r.day} \xB7 ${s[0]} received ${r.items?.length?r.items.map($h).join(", "):s[3]+(r.id===0?" nails":" horseshoes")}.
      +${s[5]} standing \xB7 +1 trust (now ${n.shop.shift.relations[r.id]})</p>`:""}).join("")+i.map(r=>`<p>${Fc(r.client||r.patronId)} \xB7
    ${Fc(r.title||r.orderId)} delivered here${r.standing!=null?" \xB7 +"+r.standing+" standing \xB7 +"+r.trustGain+" personal trust":""}</p>`).join("")}function ub(n,e,t,i){return e("Regional map & gifts",()=>aT(n,t,i),!0,"regionalMap")}function aT(n,e,t){let i=document.createElement("dialog");i.className="county",i.setAttribute("aria-label","Regional map and gifts");let r=document.createElement("div"),s=document.createElement("dialog");s.className="couriers",s.setAttribute("aria-label","Gifts and correspondence");let o=document.createElement("link");o.rel="stylesheet",o.href="textures/kingdoms/fonts.css",i.append(o,r,s),document.body.append(i),Lc(n)&&e(),i.showModal(),rd(i);let a=Hi[0],l=0,c=db(r,{state:n,save:e,close:()=>i.close(),post:s,openPost(u){a=u,l=0,d(),s.showModal(),s.scrollTop=0}});i.onclose=()=>{c(),i.remove(),t(),document.getElementById("regionalMap")?.focus({preventScroll:!0})};function d(u=""){Lc(n)&&e();let h=a,f=Fa(n.shop),g=Yr(n).slice().reverse(),x=_m(n),m=x.find(_=>_.id===l),p=Pc(n,h),v=Mm(n,h),y=v>f?"Next courier accepted "+Po(v):n.silver<h.fee?"Insufficient silver for this courier.":"",b=g.filter(_=>_.regionId===h.id),w=b.map(_=>`<p><b>${$h(_.item)} \u2192 ${Fc(_.patronId===h.patron?h.contact:_.patronId)}</b>
      \xB7 ${_.fee} silver<br>${_.status==="answered"?Po(_.arrival)+" \xB7 \u201C"+Fc(_.reply)+"\u201D"+(_.recognition!=null?" +"+_.recognition+" standing here.":"")+(_.introduction?" +1 standing in "+$r(_.introduction)?.name+".":""):"En route \xB7 Due "+Po(_.arrival)}</p>`).join(""),A=g.filter(_=>_.introduction===h.id).map(_=>`<p>${Po(_.arrival)} \xB7 +1 standing from ${$r(_.regionId)?.contact}\u2019s recommendation
      after receiving ${$h(_.item)}.</p>`).join(""),M=m&&wm(m,h);s.innerHTML=`<div class="countyHead"><h2>Gifts &amp; letters</h2><button data-back>Back to map</button></div>
      <div role="group" aria-label="Destinations">${Hi.map(_=>{let R=g.filter(k=>k.regionId===_.id),I=R.filter(k=>k.status!=="answered").length;return`<button data-region="${_.id}" aria-pressed="${_===h}"><b>${_.name}</b> \xB7 ${_.kingdom}
          <span>${Ao(n,_.id)} standing${I?" \xB7 "+I+" en route":R.length?" \xB7 "+R.length+" answered":""}</span></button>`}).join("")}</div>
      <div role="status">${u}</div>
      <h3>${h.name}, ${h.kingdom}</h3><p>${h.kind} \xB7 ${Ao(n,h.id)} standing</p>
      ${p?`<p><b>${h.contact}</b> \xB7 Trust ${n.trust?.[h.patron]??0} \xB7 Seeks a ${zt[h.type].toLowerCase()} with ${h.taste}
        (${h.stage} 70+ when recorded). ${b.some(_=>_.recognition)?"Recognises your mark.":""}</p>
        <p>${Po(f)} \xB7 ${n.silver} silver in hand \xB7 Courier ${h.fee} silver \xB7 Due ${Po(f+h.minutes)}</p>
        ${x.length?`<label>Send from stock <select><option value="">Choose a piece</option>
          ${x.map(_=>`<option value="${_.id}" ${_===m?"selected":""}>${$h(_)} \xB7 ${_.value||5} silver</option>`).join("")}</select></label>
          ${m?`<p>${M.good?"Likely welcome":"Poor fit"} \xB7 \u201C${M.reason}\u201D
            <br>Give up ${m.value||5} silver in sale value${n.shop.equipped===m.id?" and unequip this piece":""}.
            Gifts leave stock permanently. No order is promised.</p>
            <button data-send ${y?"disabled":""}>Confirm gift #${m.id} to ${h.contact} \xB7 Pay ${h.fee} silver</button>`:""}`:"<p>No uncommitted finished pieces in stock.</p>"}
        <p>${y}</p>`:`<p>Seek an introduction from ${$r(h.via)?.contact} in ${$r(h.via)?.name}.</p>`}
      <h3>Correspondence & deliveries</h3>
      ${A+w+oT(n,h.id)||"<p>No letters or deliveries here yet.</p>"}`,s.querySelector("[data-back]").onclick=()=>s.close(),s.querySelectorAll("[data-region]").forEach(_=>{_.onclick=()=>{a=$r(_.dataset.region),d(),s.querySelector("[aria-pressed=true]").focus()}});let E=s.querySelector("select");E&&(E.onchange=()=>{l=Number(E.value),d(),s.querySelector("select")?.focus()});let T=s.querySelector("[data-send]");T&&(T.onclick=()=>{let _=Bv(n,m.id,h.id,e);l=0,d(_?"Dispatched to "+h.contact+" \xB7 Due "+Po(_.arrival):"Dispatch unavailable. Check stock and funds."),s.querySelector("[aria-pressed=true]").focus()})}}var lT=[...ii.slice(0,2).map(n=>[n.count+" "+n.name,...rh.map(e=>Math.round(e*n.price))]),...[3,1,4,2,0].map(n=>[zt[n],...Xn.map((e,t)=>ho(n,1,t))])],Nm="data:image/svg+xml;charset=utf-8,"+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="740" height="920" viewBox="0 0 740 920">
<defs><radialGradient id="p"><stop stop-color="#ffe8b9"/><stop offset="1" stop-color="#c39357"/></radialGradient></defs>
<rect width="740" height="920" fill="url(#p)"/><g fill="none" stroke="#702f19"><rect x="20" y="20" width="700" height="880" stroke-width="6"/><rect x="31" y="31" width="678" height="858"/><path d="M65 165H675M65 235H675M65 740H675"/></g>
<g font-family="Georgia,serif" text-anchor="middle" fill="#462514">
<text x="370" y="94" font-size="54" font-weight="bold">Ye Market Rates</text><text x="370" y="139" font-size="31">Ever in demand at River Gate</text>
${[["Goods","Rough","Common","Fine","Master"],...lT].map((n,e)=>n.map((t,i)=>`<text x="${[54,320,440,551,642][i]}" text-anchor="${i?"middle":"start"}" y="${211+e*71}" font-size="${e?33:27}" fill="${e?"#462514":"#782f18"}">${t}</text>`).join("")).join("")}
<text x="370" y="793" font-size="30">Prices in silver \xB7 Tier I \xB7 Masterwork at right</text>
<text x="370" y="846" font-size="29">Sell batches at Production, pieces from Stock.</text></g></svg>`);function cT(n,e){let t=new an().load(Nm);t.colorSpace=ft;let i=new it(new on(1.23,1.53),new gt({map:t,color:15258288}));i.rotation.y=Math.PI/2,i.position.set(...e),n.add(i)}function hb(n,e){e&&cT(n,e);let t=(a,l,c,d,u)=>{let h=new it(a,new to({color:l}));return h.position.set(c,d,u),n.add(h),h},i=new ki(16764551,1.9,2.25);i.position.set(-3.83,1.81,.34),n.add(i);let r=11700549;for(let a=0;a<5;a++){let l=.49+a*.57;for(let c of[1.52,2.12])t(new Sn(.024,.024,.21,10),r,4.88,c,l).rotation.z=Math.PI/2}let s=(a,l,c,d,u)=>t(new Sn(a,l,c,24),d,-4.55,u,.23);s(.104,.075,.155,10703920,1.01),s(.093,.093,.01,2691081,1.088),t(new xn(.055,.014,8,20),11360563,-4.55,1.02,.119).rotation.y=Math.PI/2,t(new Sn(.227,.18,.048,32),12884321,-4.55,.96,.78),t(new Vn(.144,16,12),12681272,-4.59,1.022,.75).scale.set(.79,.64,1.24),t(new Sn(.106,.106,.07,3),16766081,-4.435,1.02,.83);let o=Array.from({length:3},(a,l)=>{let c=t(new Vn(.026,8,6),16772559,-4.55,1.13,.23);return c.material.transparent=!0,c.material.depthWrite=!1,c});return a=>o.forEach((l,c)=>{let d=(a*.57+c/3)%1;l.position.y=1.13+d*.28,l.position.z=.23+.04*Math.sin(7*d+c),l.scale.set(.6,1+d,.7),l.material.opacity=.21*(1-d)})}function Yh(n,e){return n.filter(t=>t.id&&t.parts&&t.type===3===e).sort((t,i)=>i.value-t.value||i.id-t.id).slice(0,5)}function fb(n,e,t){let i="",r=new _t;return n.add(r),s=>{let o=Yh(s,!1),a=Yh(s,!0),l=JSON.stringify([o,a]);if(i===l)return;i=l,r.traverse(d=>{d.isMesh&&(d.geometry.dispose(),d.material.map&&d.material.map.dispose(),d.material.dispose())}),r.clear();function c(d,u,h){let{frame:f,size:g}=Bm(d,e,t);f.scale.setScalar(Math.min((h?.65:1.48)/g.x,(h?.36:.49)/g.y)),h?(f.rotation.set(-Math.PI/2,0,Math.PI/2),f.position.set(2.95+u*.39,.96+g.z*f.scale.x/2,2.9)):(f.rotation.set(0,-Math.PI/2,-Math.PI/2,"YXZ"),f.position.set(4.78,1.84,.49+u*.57)),r.add(f)}o.forEach((d,u)=>c(d,u,!1)),a.forEach((d,u)=>c(d,u,!0))}}function Bm(n,e,t){t(n.f||0,n.m??16,n.initials||"",n.wear||0,n.parts,n.type);let i=new _t,r=new Map;for(let l of e.children){if(!l.visible)continue;let c=l.clone();if(c.geometry=l.geometry.clone(),r.has(l.material))c.material=r.get(l.material);else{if(c.material=l.material.clone(),c.material.uniforms?.wear&&(c.material.uniforms.wear.value=l.material.uniforms.wear.value),l.material.map?.image instanceof HTMLCanvasElement){let d=l.material.map.image,u=document.createElement("canvas");u.width=d.width,u.height=d.height,u.getContext("2d").drawImage(d,0,0),c.material.map=new Jn(u),c.material.map.colorSpace=ft}r.set(l.material,c.material)}i.add(c)}let s=new Jt().setFromObject(i),o=s.getSize(new z);i.position.copy(s.getCenter(new z)).negate();let a=new _t;return a.add(i),{frame:a,size:o}}var dT=[[0,"I   Gather thy stores","Seek ore and wood at Trade each dawn."],[1,"II   Tend the coals","Visit Refine. Two woods yield three coals."],[4,"III   Reclaim the old","At Smelt, salvage yieldeth metal and designs."],[2,"IV   Earn thy keep","Make nails. Set thy mark at skill five."],[5,"V   Choose each part","Dagger 10 \xB7 Axe 30 \xB7 Mace 50","Polearm 70 \xB7 Sword 12 \xB7 Each tier adds 15."],[6,"VI   Watch the line","Above, a finer piece. Below, a lesser one.","Each piece taketh the full measure of time."],[7,"VII   Bring thy work to market","Sell thy stock or fulfil an order.","At the cot, save thy day and take thy rest."]],uT='<svg xmlns="http://www.w3.org/2000/svg" width="640" height="930" viewBox="0 0 640 930"><defs><radialGradient id="vellum"><stop stop-color="#fae4ae"/><stop offset="1" stop-color="#bc8e53"/></radialGradient></defs><rect width="640" height="930" fill="url(#vellum)"/><g stroke="#6c361e" fill="none"><rect x="17" y="17" width="606" height="896" stroke-width="5"/><rect x="26" y="26" width="588" height="878"/><path d="M60 117H580M60 125H580"/></g><g font-family="Georgia,serif" fill="#432516"><text x="320" y="85" font-weight="bold" text-anchor="middle" font-size="48">Ye Smith\u2019s Calling</text>'+dT.map(([n,e,t,i],r)=>'<g transform="translate(42 '+(164+r*105)+')">'+tb(n).replace("<svg ",'<svg y="-16" height="45" ')+'<text x="70" font-size="31" fill="#702c18" font-weight="bold">'+e+'</text><text x="70" y="32" font-size="24">'+t+'</text><text x="70" y="60" font-size="24">'+(i||"")+"</text></g>").join("")+"</g></svg>",Um="data:image/svg+xml;charset=utf-8,"+encodeURIComponent(uT);function pb(n,e){let t=new an().load(Um);t.colorSpace=ft;let i=new it(new on(1.12,1.63),new gt({map:t,color:14272421}));i.rotation.y=Math.PI/2,i.position.set(...e),n.add(i)}var hT=n=>n.replaceAll("&","&amp;").replaceAll("<","&lt;"),mb=n=>`<svg width="62" height="70" viewBox="0 0 64 74" style="float:left;margin-right:13px" aria-hidden="true">
<ellipse cx="32" cy="37" rx="30" ry="35" fill="#35261d" stroke="#bd9a5e"/>
<clipPath id="frame${n}"><ellipse cx="32" cy="37" rx="29" ry="34"/></clipPath>
<g clip-path="url(#frame${n})"><path fill="${["#956443","#495f56","#88453a","#514665","#43626a"][n]}" d="M0 76Q3 50 26 48L38 47Q61 51 66 76"/>
<path fill="#b07850" d="M18 20L46 21L43 43L32 54L20 44Z"/><path fill="#dca374" d="M31 24L44 25L41 40L34 46L30 38L34 37Z"/>
<path stroke="#40251a" stroke-width="2" d="M21 31l7 1m7 0l6-2M29 42h7"/>
<path fill="${n===1?"#aaa092":"#56321f"}" d="${n<3?"M18 32L26 41L34 39L43 37L39 55L30 59L20 50Z":"M16 18L22 22L17 54L9 57Z"}"/>
<path fill="${["#66372b","#362b22","#915326","#c9b897","#997143"][n]}" d="M12 28L16 ${12+n*2}L36 7L49 17L53 26L32 23Z"/><path stroke="#c5a26a" fill="none" d="M11 28L32 23L54 26M18 51L32 65L46 51"/></g></svg>`;function gb(n,e,t,i,r,s){let o=n.shop,a=1,l="";function c(){let f=nn(o);return(o.helper?'<hr><small>Mira \xB7 repeated jobs</small><div class="row">'+[1,2,3,4,5,6,7,8,9,10].map(g=>e((g===a?"\u25C6 ":"")+g,()=>{a=g,i(7)},!0,"qty"+g,"link")).join("")+"</div>":"")+ii.map((g,x)=>{if(x===3)return o.helper?e("Mira \xB7 Gather "+a*2+" hardwood \xB7 "+a*g.energy+" stamina \xB7 "+[45,60,30,30][x]*a+" min \xB7 wage included",()=>{dm(o,x,a)&&t("Mira left for the woodlot")},o.energy>=a*g.energy&&!f.debt,"assign3"):"";if(x===2&&!o.helper)return"";let m=x===2?0:2,p=a*g.ore,v=a*g.energy,y=a*(x===2&&Je(o)>=10?4:g.count),b=x<2?oh(o,x+9,y,g.price/g.count):0,w=o.stock[m]>=p;return"<hr><b>"+g.name+" \xB7 "+(x===2?o.stock[1]:f.goods[x])+' in stock</b><div class="by">'+Pr(dn(o)[x===2?1:x+9])+"</div><p>"+p+(m?" ore":" hardwood")+" of "+o.stock[m]+" \xB7 "+v+" stamina"+(g.price?" \xB7 Base sale "+a*g.price+" silver":"")+"</p>"+(x<2?e("Walk to Forge \u2192 Tools",s,!0,"walkTools"+x):"")+(o.helper?e("Mira \xB7 "+(x===2&&o.helperXP>=100?a*4:a*g.count)+" units \xB7 "+[45,60,30,30][x]*a+" min + queue \xB7 wage included",()=>{dm(o,x,a)&&t("Reserved supplies \xB7 "+g.name+" assigned")},w&&o.energy>=v&&!f.debt,"assign"+x):"")+(x<2?e("Sell "+y+" \xB7 "+b+" silver",()=>{f.goods[x]-=y,n.silver+=b,t("Stock sold")},f.goods[x]>=y,"goods"+x):"")}).join("")}function d(){let f=nn(o);return o.helper?Es(["Staff",mb(4)+"<b>Mira \xB7 Charcoal burner</b><p>Smithing "+Math.floor(o.helperXP/10)+" \xB7 "+o.helperXP+" XP \xB7 "+o.energy+" stamina \xB7 "+Tc+' silver/day</p><div class="by">At Smithing 10 Mira produces four charcoal per batch.</div>'+(f.debt?e("Pay arrears \xB7 "+f.debt,()=>{n.silver-=f.debt,f.debt=0,t("Wages settled")},n.silver>=f.debt):"")+'<p id="queue">'+Fm(o)+"</p>"+f.queue.map((g,x)=>x?e("Cancel "+(g.name||ii[g.id].name)+" \xB7 Return supplies",()=>{Av(o,x)&&t("Unstarted job cancelled")},!0,"cancelJob"+x):"").join("")+Sv(o).map((g,x)=>e("Mira \xB7 "+g.name+" \xB7 "+g.inputs.map(([m,p])=>p+" "+Wt[m]).join(" + ")+" \xB7 "+g.energy+" stamina \xB7 "+g.minutes+" min"+(g.min?" \xB7 Smithing "+g.min:""),()=>{Tv(o,g)&&t("Reserved supplies \xB7 "+g.name)},!f.debt&&o.helperXP>=g.min*10&&o.energy>=g.energy&&g.inputs.every(([m,p])=>o.stock[m]>=p),"job"+x)).join("")+'<div class="by">'+f.message+"</div>"],["Production",c()]):"<p>Hire a charcoal burner at Trade for 30 silver and "+Tc+" silver per day.</p>"+c()}function u(f=null,g=e){let x=nn(o);return!f&&!zi(o).length?"<p>"+(Je(o)<30?"Customers begin visiting at Smithing 30.":"Renown "+x.rep+" \xB7 "+Ec(o)+". Check back tomorrow.")+"</p>"+e("Plan production \u2192",()=>i(7)):"<small>RIVER GATE \xB7 RENOWN "+x.rep+"</small><p>"+(f?"":Ec(o)+"<br>")+x.message+"</p>"+(f?[f]:zi(o)).map(m=>{let p=m.id,[v,y,b,w,A,M]=Kt[p],E=za(o,p),T=p<2?x.goods[p]:E.length,_=m.pay??Ac[p]+Math.max(0,x.relations[p])*2;return"<hr>"+mb(p)+"<b>"+v+"</b><p>"+y+" \xB7 Trust "+x.relations[p]+'</p><p style="clear:both"><i>\u201C'+b+"\u201D</i></p><b>"+Math.min(w,T)+" / "+w+" "+["nails","horseshoes","marked daggers \xB7 Common or better","Swept guard sword \xB7 Common or better"][p]+"</b><p>"+_+" silver \xB7 +"+M+" renown \xB7 +1 trust<br>"+(m.due?"Deliver by end of day "+(m.due-1):A+" days including today")+" \xB7 Late \u22121 trust & renown</p>"+(p<2?'<p class="by">Forge \u2192 Tools \u2192 '+ii[p].name+" \xB7 Keep the batch in stock.</p>":"")+(m.due?g("Deliver from stock"+(p>=2?" \xB7 "+E.slice(0,w).map(R=>"#"+R.id).join(", "):""),()=>t(Ph(n,m)),T>=w,"deliver"+p):g("Accept order",()=>{kh(o,m)&&t(v+" expects delivery")},!0,"accept"+p)+g("Decline",()=>{x.orders.splice(x.orders.indexOf(m),1),x.relations[p]--,t("Declined \xB7 \u22121 trust")},!0,"decline"+p,"link"))}).join("")+(f?"":e("Production & staff \u2192",()=>i(7)))}function h(){let f=[];try{f=JSON.parse(Bt.getItem(tl)||"[]")}catch{return"<p>Save library unavailable</p>"}function g(v){try{Bt.setItem(tl,JSON.stringify(f)),t(v)}catch{t("Storage full \xB7 save failed")}}function x(v){try{Bt.setItem(Oo,JSON.stringify(v)),history.replaceState({...history.state,restoreCareer:!0},""),n.loading=!0,location.reload()}catch{t("Load failed \xB7 check browser storage")}}function m(v){return{name:v,date:Date.now(),data:{...structuredClone(n),version:zh}}}let p=nn(o);return Es(["Recovery","<p>Morning at 07:00 \xB7 Stamina restored."+(o.helper?" Mira works during the hours you skip. Wages "+Tc+" silver.":"")+"</p>"+e("Rest until morning",()=>r("Until morning",3,()=>{_v(n),t("Day "+o.day+" \xB7 Stamina restored"+(p.message?" \xB7 "+p.message:""),"rest")}),!0,"sleep","primary")],["Save & load",e("Save game",()=>{l="save",i(4)},!0,"saveGame")+e("Load game",()=>{l="load",i(4)},!0,"loadGame")+e("Return to workshop",()=>{l="",document.getElementById("shut").click()})+(l==="save"?e("Name a new save\u2026",()=>ov(v=>{let y=f.findIndex(w=>w.name===v),b=()=>{f[y<0?f.length:y]=m(v),g("Game saved")};y<0?b():hn("Overwrite "+v+"?",b)}),!0,"newSave"):"")+(l?f.map((v,y)=>{let b=v.data.shop;return"<hr><b>"+hT(v.name)+"</b><p>"+new Date(v.date).toLocaleString()+"<br>Day "+b.day+" \xB7 "+Xr(b)+"<br>Smithing "+Je(b)+" \xB7 "+v.data.silver+" silver \xB7 Renown "+b.shift.rep+"<br>"+(b.shift.tools?"Improved":"Rented")+" bench \xB7 "+(b.helper?"Staff employed":"Solo")+"</p>"+e(l==="save"?"Overwrite":"Load",()=>hn((l==="save"?"Overwrite ":"Restore and replace current progress with ")+v.name+"?",()=>{l==="save"?(f[y]=m(v.name),g("Overwritten")):x(v.data)}),!0,"slot"+y)+e("Delete",()=>hn("Delete "+v.name+"?",()=>{f.splice(y,1),g("Deleted")}),!0,"delete"+y,"link")}).join("")||"<p>No named saves yet.</p>":"")])}return{staff:d,orders:u,bed:h}}var Fm=n=>n.shift.queue.length?"Finish \xB7 "+sr(n,Math.ceil(n.shift.queue.reduce((e,t)=>e+t.left,0)),!0)+" \xB7 "+n.shift.queue.map((e,t)=>(t?"Next":"Working")+" \xB7 "+(e.name||ii[e.id].name)).join(" / "):"Available for work";function fT(n){let e=n.createBuffer(1,Math.ceil(n.sampleRate*.32),n.sampleRate),t=e.getChannelData(0),i=.075+Math.random()*.035,r=0,s=0,o=0,a=0,l=0,c=g=>1-Math.exp(-Math.PI*2*g/n.sampleRate),d=c(174+Math.random()*68),u=c(126),h=c(470+Math.random()*100);for(let g=0;g<t.length;g++){let x=g/n.sampleRate,m=Math.random()*2-1;r+=(m-r)*d,s+=(r-s)*u,o+=(m-o)*h,a+=(o-a)*h;let p=(1-Math.exp(-x*74))*Math.exp(-x*17),v=Math.exp(-(((x-i)/.054)**2)),y=Math.min(1,x/.01,(t.length-g-1)/(.045*n.sampleRate));t[g]=y*(s*(p*2.5+.48*v)+(a-r)*(.19*v+.34*p)),l=Math.max(l,Math.abs(t[g]))}let f=(.057+Math.random()*.012)/l;for(let g=0;g<t.length;g++)t[g]*=f;return e}function xb(n,e,t){let i,r,s,o=0,a=0,l,c,d,u,h=18,f=9,g=[],x,m,p=6;function v(){if(!n()||!window.AudioContext)return;if(i){i.state==="suspended"&&i.resume();return}i=new AudioContext;let A=i.createBuffer(1,i.sampleRate*7,i.sampleRate),M=A.getChannelData(0),E=i.createBuffer(1,A.length,i.sampleRate),T=E.getChannelData(0),_=0,R=0;for(let P=0;P<M.length;P++){let F=Math.random()*2-1;Math.random()<69e-6&&(R=.25+Math.random()*.62),R*=.993,_=_*.975+F*.025,T[P]=_,M[P]=F*(.011+R)}l=i.createStereoPanner(),l.connect(i.destination),c=i.createStereoPanner(),c.connect(i.destination);function I(P,F=l){let X=i.createBufferSource();X.buffer=P,X.loop=!0;let q=i.createGain();return q.gain.value=0,X.connect(q),q.connect(F),X.start(),q}r=I(A),s=I(E);async function k(){try{let P=await fetch("audio/birds.mp3",{signal:t});if(!P.ok)return;let F=await i.decodeAudioData(await P.arrayBuffer());t.aborted||(u=I(F,i.destination))}catch{}}k();let N=i.createBiquadFilter();N.type="lowpass",N.frequency.value=510,N.Q.value=1.4,N.connect(c),d=I(E,N);for(let P=0;P<10;P++)g.push(fT(i));x=i.createGain(),x.gain.value=0,x.connect(c),m=i.createBuffer(1,i.sampleRate,i.sampleRate);let U=m.getChannelData(0),H=0,B=0;for(let P=0;P<U.length;P++){let F=P/i.sampleRate,X=F<.49?F:F-.49,q=(F<.49?107:91)+32*Math.sin(X*10)-48*X+3*Math.sin(94*X);H+=Math.PI*2*q/i.sampleRate,B=.81*B+.19*(Math.random()*2-1);let J=Math.sin(Math.PI*Math.min(1,X/.34))**2,ie=.13*Math.sin(H*2)+.21*Math.sin(H*4)+.08*Math.sin(H*5);U[P]=J*(ie*(.36+.64*Math.max(0,Math.sin(H)))+B*.34)}}function y(A=0,M=0,E=0){if(u){let T=n()&&!document.hidden?E:0;u.gain.setTargetAtTime(T,i.currentTime,T?.35:.04)}i&&(!A||!n()||document.hidden)&&d.gain.setTargetAtTime(0,i.currentTime,.08),i&&s.gain.setTargetAtTime(n()&&!document.hidden?M:0,i.currentTime,.11),i&&(!A||!n()||document.hidden)&&x.gain.setTargetAtTime(0,i.currentTime,.04),i&&r.gain.setTargetAtTime(n()&&!document.hidden?A:0,i.currentTime,.065)}document.addEventListener("visibilitychange",()=>y(),{signal:t}),t.addEventListener("abort",()=>{i?.close()},{once:!0});function b(A,M,E,T){if(!i)return;let[_,R]=e.hearth,[I,k]=e.street,N=Math.hypot(_-M,R-E);if(y(.045+.38/(1+N),.064*Math.max(0,Math.min(1,(3.4-N)/1.8))**2,.042+.078*Math.max(0,Math.min(1,(N-3)/7))),!n()||document.hidden)return;let U=i.currentTime;function H(F,X,q){F.pan.setTargetAtTime(.81*(X*Math.cos(T)-q*Math.sin(T))/Math.max(1,Math.hypot(X,q)),U,.12)}if(H(l,_-M,R-E),H(c,I-M,k-E),d.gain.setTargetAtTime((.016+.008*Math.sin(U*.48)+.005*Math.sin(U*.79))/(1+.13*Math.hypot(I-M,k-E)),U,.32),U>h){for(let[F,X,q]of[[246,.18,3],[493,.14,2.3],[589,.073,1.6],[1011,.045,.7]]){let J=i.createOscillator(),ie=i.createGain();J.frequency.value=F,ie.gain.setValueAtTime(0,U),ie.gain.linearRampToValueAtTime(X,U+.022),ie.gain.exponentialRampToValueAtTime(1e-4,U+q),J.connect(ie),ie.connect(x),J.start(U),J.stop(U+q)}h=U+62+Math.random()*48}if(U>f){let F=i.createOscillator(),X=i.createGain();F.type="triangle",F.frequency.setValueAtTime(172,U),F.frequency.exponentialRampToValueAtTime(99+Math.random()*28,U+.41),X.gain.setValueAtTime(0,U),X.gain.linearRampToValueAtTime(.045,U+.11),X.gain.linearRampToValueAtTime(0,U+.49),F.connect(X),X.connect(r),F.start(),F.stop(U+.51),f=U+15+Math.random()*27}if(x.gain.setTargetAtTime(Math.max(.004,Math.min(.051,(N-4)*.006)),i.currentTime,.16),i.currentTime>=p&&N>7.5){let F=i.createBufferSource();F.buffer=m,F.playbackRate.value=.79+Math.random()*.29,F.connect(x),F.start(),p=i.currentTime+23+Math.random()*26}if(!A||U<o)return;let B=i.createBufferSource(),P=i.createStereoPanner();P.pan.value=a%2?.11:-.11,B.buffer=g[a++%g.length],B.playbackRate.value=.94+.1*Math.random(),B.connect(P).connect(i.destination),B.start(),o=U+.2}function w(A,M,E=!1){if(v(),!i||!n())return;let T=i.createBuffer(1,Math.ceil(i.sampleRate*.35),i.sampleRate),_=T.getChannelData(0),R=0;for(let k=0;k<_.length;k++){let N=k/i.sampleRate;R+=.23*(Math.random()*2-1-R);let U=Math.sin((104-M*11)*6.28*N+3*(1-Math.exp(-80*N)));_[k]=A?(U*.22+R*.45)*Math.exp(-21*N):R*.18*Math.sin(N*9)**2}let I=i.createBufferSource();if(I.buffer=T,I.playbackRate.value=1.1-M*.1,I.connect(i.destination),I.start(),E)for(let[k,N]of[392,493.88,587.33].entries()){let U=i.createOscillator(),H=i.createGain(),B=i.currentTime+.09+k*.08;U.frequency.value=N,H.gain.setValueAtTime(0,B),H.gain.linearRampToValueAtTime(.042,B+.012),H.gain.exponentialRampToValueAtTime(1e-4,B+.7),U.connect(H).connect(i.destination),U.start(B),U.stop(B+.71)}}return{start:v,volume:y,update:b,trial:w}}var $n=[{id:"refine",name:"Refine",panel:0,visit:"visit0"},{id:"smelt",name:"Smelt",panel:1,visit:"visit1"},{id:"trade",name:"Trade",panel:2,visit:"visit2"},{id:"forge",name:"Forge",panel:3,visit:"visit3"},{id:"rest",name:"Rest",panel:4,visit:"visit4"},{id:"poster",name:"Guild poster",panel:9,visit:"visitPoster"},{id:"market",name:"Market rates",panel:10,visit:"visitMarket"},{id:"food",name:"Coffee & food",panel:11,visit:"visitFood"},{id:"display",name:"Display",panel:12,visit:"visitDisplay"},{id:"knight",name:"Straw knight",panel:null,visit:"visitKnight"}];var Oc={speed:1.9,frame:.42},zc=(n,e)=>Math.hypot(e.x-n.x,e.z-n.z),$a=(n,e,t)=>({x:n.x+(e.x-n.x)*t,z:n.z+(e.z-n.z)*t}),vb=(n,e,[t,i,r,s])=>n>t&&n<i&&e>r&&e<s;function bb({x:n,z:e},t,i,[r,s,o,a]){if(!t&&(n<=r||n>=s)||!i&&(e<=o||e>=a))return;let l=Math.max(t?((t>0?r:s)-n)/t:-1/0,i?((i>0?o:a)-e)/i:-1/0),c=Math.min(t?((t>0?s:r)-n)/t:1/0,i?((i>0?a:o)-e)/i:1/0);if(l<c&&l<1&&c>0)return{enter:l,exit:c}}function _b({floor:n,obstacles:e,equipment:t}){let i=[...e];for(let c of Object.values(t))c?.obstacle&&i.push(c.obstacle);let r=i.map(([c,d,u,h])=>[c-.22,d+.22,u-.22,h+.22]);function s(c,d){return n.some(u=>vb(c,d,u))&&!r.some(u=>vb(c,d,u))}function o({x:c,z:d}){let u=0;for(let[g,x,m,p]of n)u=Math.max(u,Math.min(c-g,x-c,d-m,p-d));for(let[g,x,m,p]of r)u=Math.min(u,Math.max(g-c,c-x,m-d,d-p));let h=.018,f=u-Oc.speed*Oc.frame-h;return h*Math.max(0,Math.min(1,f/.25))}function a(c,d){let u=d.x-c.x,h=d.z-c.z,f=Math.min(c.x,d.x),g=Math.max(c.x,d.x),x=Math.min(c.z,d.z),m=Math.max(c.z,d.z);for(let v of r)if(!(g<=v[0]||f>=v[1]||m<=v[2]||x>=v[3])&&bb(c,u,h,v))return!1;for(let v of n)if(f>v[0]&&g<v[1]&&x>v[2]&&m<v[3])return!0;let p=0;for(;;){let v=p;for(let y of n){let b=bb(c,u,h,y);if(b&&b.enter<p&&b.exit>p&&(p=b.exit),p>1)return!0}if(p===v)return!1}}function l(c,d,u,h){if(!s(c,d)||!s(u,h))return[];let f={x:c,z:d},g={x:u,z:h};if(a(f,g))return[g];let x=.16,m=Math.max(...n.map(b=>b[1]))-Math.min(...n.map(b=>b[0])),p=Math.ceil(m/x)+1,v=[{x:c,z:d,id:0,prev:null}],y=new Set([0]);for(let b=0;b<v.length;b++){let w=v[b];if(zc(w,g)<.5&&a(w,g)){let A=[g];for(let M=w;M.prev;M=M.prev)A.push({x:M.x,z:M.z});return A.push(f),pT(A.reverse(),a)}for(let A=-1;A<=1;A++)for(let M=-1;M<=1;M++){let E=w.id+A+M*p;if(y.has(E))continue;let T={x:w.x+x*A,z:w.z+x*M,id:E,prev:w};a(w,T)&&(y.add(E),v.push(T))}}return[]}return{free:s,clear:a,swayRadius:o,route:l}}function pT(n,e){let t=[n[0]];for(let r=0;r<n.length-1;){let s=n.length-1;for(;s>r+1&&!e(n[r],n[s]);)s--;t.push(n[s]),r=s}let i=[];for(let r=1;r<t.length-1;r++){let s=t[r-1],o=t[r],a=t[r+1],l=zc(s,o),c=zc(o,a),d=Math.min(.75,l*.45,c*.45),u=[o];for(;d>=.04;d/=2){let h=$a(o,s,d/l),f=$a(o,a,d/c),g=[h];for(let x of[.25,.5,.75])g.push($a($a(h,o,x),$a(o,f,x),x));if(g.push(f),g.every((x,m)=>!m||e(g[m-1],x))){u=g;break}}i.push(...u)}return i.push(t[t.length-1]),i}function yb(n,e,t,i){let r=n,s=0,o=0;for(let a of e){let l=zc(r,a),c=t-s,d=c<l?$a(r,a,c/l):a;if(o&&i&&!i(n,d)||(r=d,s+=Math.min(c,l),c<l))break;o++}return{position:r,travelled:s,passed:o}}function wb(n,e,t){let i=e.slice(),r={x:n.x,z:n.z},s=0,o=i.reduce((a,l,c)=>a+zc(c?i[c-1]:r,l),0);return a=>{s=Math.min(Oc.speed,s+a*6,.55+o*2.6);let{position:l,travelled:c,passed:d}=yb(r,i,s*a,t);r=l,d&&i.splice(0,d),o=i.length?Math.max(0,o-c):0;let u=yb(r,i,1.35).position;return{position:r,travelled:c,ahead:u,remaining:o,arrived:!i.length}}}function Mb(n,e,t,i,r,s,o,a,l,c,d){let{spawn:u,equipment:h}=n,{swayRadius:f,clear:g,route:x}=_b(n),m=$n.map(me=>h[me.id]),p=new AbortController,{signal:v}=p,y=new ResizeObserver(xe);e.innerHTML='<canvas id="walkCanvas" tabindex="0" aria-label="First-person workshop"></canvas><div class="edges"></div><div id="aim"></div><div id="stick"><div></div></div><div id="places"></div><button id="use"></button>';let b=me=>document.getElementById(me),w=b("walkCanvas"),A=b("use"),M=b("stick"),E=new Map,T=new ResizeObserver(me=>{for(let Me of me)Me.borderBoxSize[0]?.inlineSize&&E.set(Me.target,Me.borderBoxSize[0].inlineSize);Z=!0}),_=$n.map(({name:me},Me)=>{if(!m[Me])return null;let Be=document.createElement("button");return Be.className="pin",Be.id="walk"+Me,Be.textContent=me,Be.onclick=()=>Se(Me),b("places").append(Be),T.observe(Be),Be}),R,I,k,N,U,H,B=document.querySelector("#scene").getContext("webgl2"),P=B?.getExtension("WEBGL_debug_renderer_info"),F=ih(),X=!1,q,J=P&&/swiftshader|llvmpipe|software/i.test(B.getParameter(P.UNMASKED_RENDERER_WEBGL)),ie=F==="low"||F==="auto"&&J,W=new z(...u.position),G=new z,ne=0,ee=u.yaw,ge=u.pitch,Re=0,_e=0,Ce=.5,Ae=0,V=-1,C,ce=0,Q=0,le=null,$=!1,Z=!0,re=0,L=0,S=!1,O=new Set,K=(me,Me,Be)=>Math.min(Be,Math.max(Me,me)),j=xb(o,n.sounds,v);function ae(me){me?.target instanceof Element&&me.target.closest("#sound,#guideSound")||(di(),$&&i()&&j.start())}document.addEventListener("pointerdown",ae,{signal:v}),document.addEventListener("keydown",ae,{signal:v}),b("sound").addEventListener("click",()=>{$&&j.start(),j.volume()},{signal:v});function xe(){if(!k||!w.clientWidth)return;let me=w.clientWidth,Me=w.clientHeight;I.aspect=me/Me,I.fov=K(89-17*me/Me,56,82),I.updateProjectionMatrix(),k.setPixelRatio(Math.min(devicePixelRatio,1.55,Math.sqrt((ie?J?24e4:61e4:X?33e5:165e4)/(me*Me)))),k.setSize(me,Me,!1),Z=!0}function be(){R=new $s,I=new Yt(64,1,.038,78),k=new Aa({canvas:w,antialias:!ie,powerPreference:"high-performance"});let me=k.extensions.has("EXT_color_buffer_float");X=!!(me&&!ie&&(F==="high"||F==="auto"&&!matchMedia("(pointer: coarse)").matches)),me&&!ie&&(N=$1(k),R.environment=N.texture,R.environmentIntensity=.22),q=X?Y1(k,I):Me=>k.render(Me,I),U=n.mount({scene:R,camera:I,root:e,software:ie,equipment:h,signal:v,sword:a,style:l,player:c,sound:j.trial,save:d}),H=U.trial,y.observe(w),xe()}async function ke(){let me=ju,Me=new Promise(lt=>{let rt=me.onLoad;me.onLoad=()=>{me.onLoad=rt,rt?.(),lt()},me.itemStart(n.id),me.itemEnd(n.id)}),Be=["binding","metalwork","stores"].map(lt=>{let rt=new Image;return rt.src="textures/guild/"+lt+".webp",rt.decode().catch(()=>{})});await Promise.all([Me,document.fonts.ready,...Be]),xe(),I.position.copy(W),ve(performance.now()),await new Promise(requestAnimationFrame)}function Ve(){C=void 0,Z=!0}function fe(){Ve(),re=L=0,Fe=0,e.classList.remove("steering"),O.clear(),le=null,ce=Q=0,M.firstElementChild.style.transform=""}let we=!1,Fe=0;function He(){!we&&!r()&&!H?.active&&!C&&!document.pointerLockElement&&w.requestPointerLock?.()?.catch?.(()=>{})}function Se(me,Me){let Be=m[me];if(!$||!Be)return;s(),fe();let[lt,rt]=Be.stand,Dt=x(W.x,W.z,lt,rt);Dt.length&&(C={station:me,itemId:Me,advance:wb(W,Dt,g)})}function Ke(me,Me){if(fe(),document.pointerLockElement===w&&document.exitPointerLock(),me===-1)return t(-1);let Be=m[me];if(Be){if($n[me].id==="knight"){if(!H||!c())return;W.set(Be.stand[0],u.position[1],Be.stand[1]),ee=0,ge=-.18,Z=!0,H.enter(Me);return}t($n[me].panel)}}function Xe(me,Me){!$||!i()||r()||H?.active||(Ve(),ee-=me*.0036,ge=K(ge-Me*.0036,-1.24,1.27),Z=!0)}function at(){V!==-1&&Ke(V)}A.onclick=at;function te(){V=-1;let me=1/0,Me=w.clientWidth,Be=w.clientHeight;for(let rt=0;rt<m.length;rt++){let Dt=m[rt],Y=_[rt];if(!Dt||!Y)continue;if($n[rt].id==="knight"&&!c()){Y.hidden=!0;continue}let[pe,Ee,Ue]=Dt.at,Qe=Math.hypot(pe-W.x,Ue-W.z);G.set(pe,Ee,Ue).project(I);let Ge=At(rt),ht=Math.abs(G.x)+Qe*.13;if(Ge&&G.z<1&&Math.abs(G.x)<1.18&&ht<me&&(V=rt,me=ht),Y.hidden=W.z>(Dt.maxZ??1/0)||W.z<(Dt.minZ??-1/0)||G.z>1||G.z<0||Math.abs(G.x)>.94||G.y>.84||G.y<-.88||!!C,!Y.hidden){let rn=(E.get(Y)??84)/2+6;Y.style.left=K((G.x+1)*Me/2,rn,Me-rn)+"px",Y.style.top=K((1-G.y)*Be/2,70,Be-96)+"px"}}V>=0&&(_[V].hidden=!0);let lt=_.filter(rt=>!!rt&&!rt.hidden);for(let rt=0;rt<lt.length;rt++)for(let Dt=0;Dt<rt;Dt++){let Y=lt[rt],pe=lt[Dt],Ee=((E.get(Y)??100)+(E.get(pe)??100))/2+6;Math.abs(parseFloat(Y.style.left)-parseFloat(pe.style.left))<Ee&&Math.abs(parseFloat(Y.style.top)-parseFloat(pe.style.top))<43&&(Y.style.top=parseFloat(pe.style.top)+46+"px")}A.hidden=!C&&V<0,A.hidden||(A.textContent=C?"Walking to "+$n[C.station].name+"\u2026":(S?"A  \xB7  ":"E  \xB7  ")+$n[V].name),A.disabled=!!C}function Ie(me,Me=1){if(!me){S&&(re=L=0,S=!1,Z=!0);return}if(!$||!i()||r())return;let{press:Be,lx:lt,ly:rt,rx:Dt,ry:Y,dt:pe,lt:Ee}=me;if(S||(S=!0,Fe=0,Z=!0,ae()),re=lt,L=rt,H?.active){Be==="b"&&(fe(),H.leave(),Z=!0),(Be==="x"||Be==="y"||Be==="rt")&&H.swing(Be==="x"?0:Be==="y"?1:2),(Be==="rb"||Be==="lb")&&e.querySelector("#cycle:not([hidden])")?.click();return}if(lt||rt||Dt||Y){Ve();let Ue=pe*Me*(Ee?.35:1);(Dt||Y)&&Xe(Dt*Ue*580,Y*Ue*420)}Be==="rs"&&(ge=u.pitch,Z=!0),Be==="up"&&e.classList.toggle("quiet"),Be==="b"&&(fe(),Z=!0),Be==="y"&&Ke(-1),Be==="x"&&(Le(),t(5)),!C&&(Be==="a"||Be==="rt")&&at()}function he(me){if(!$)return;if(_e=requestAnimationFrame(he),!i()){fe(),j.volume(),Z=!0,Re=me;return}let Me=Math.max(0,Math.min(C?Oc.frame:.12,(me-Re)/1e3));Re=me;let Be=qt=>Number(O.has(qt)),lt=Be("d")-Be("a")+ce+re,rt=Be("s")-Be("w")+Q+L,Dt=W.x,Y=W.z,pe=!1,Ee=!1,Ue=0;if(ie&&!Fe&&!H?.active&&!Z&&!C&&!O.size&&!ce&&!Q&&!re&&!L&&me-ne<(r()?1500:160))return;if(ne=me,H?.active&&h.knight){lt+=Be("arrowright")-Be("arrowleft"),rt+=Be("arrowdown")-Be("arrowup");let qt=Me*1.35/Math.max(1,Math.hypot(lt,rt)),[Fn,,Zt]=h.knight.at,bn=K(Math.hypot(W.x-Fn,W.z-Zt)+rt*qt,1.41,3.25);ee=K(ee+lt*qt/bn,-.78,.78),W.x=Fn+bn*Math.sin(ee),W.z=Zt+bn*Math.cos(ee),ge=-Math.atan2(.29,bn),pe=!!(lt||rt)}else if(!r()){let qt=Be("arrowright")-Be("arrowleft"),Fn=Be("arrowdown")-Be("arrowup");if((qt||Fn||Fe)&&Xe((qt+Fe)*Me*500,Fn*Me*400),C){let{at:[Zt,,bn],tilt:wi=-.26}=m[C.station],{position:ai,travelled:cr,ahead:D,remaining:se,arrived:de}=C.advance(Me);W.x=ai.x,W.z=ai.z,Ue=cr;let ue=K(1-se/1.8,0,1),oe=Math.atan2(W.x-Zt,W.z-bn),Te=de?oe:Math.atan2(W.x-D.x,W.z-D.z),De=et=>Math.atan2(Math.sin(et),Math.cos(et)),Oe=Te+De(oe-Te)*ue,ze=1-Math.exp(-Me*6);ee+=De(Oe-ee)*ze,ge+=(-.12+(wi+.12)*ue-ge)*ze,pe=!0,Ee=de}else if(lt||rt){let Zt=Me*2.35/Math.max(1,Math.hypot(lt,rt)),bn=W.x+(lt*Math.cos(ee)+rt*Math.sin(ee))*Zt,wi=W.z+(rt*Math.cos(ee)-lt*Math.sin(ee))*Zt;g(W,{x:bn,z:wi})?(W.x=bn,W.z=wi):g(W,{x:bn,z:W.z})?W.x=bn:g(W,{x:W.x,z:wi})&&(W.z=wi),pe=!0}}let Qe=Ue||Math.hypot(W.x-Dt,W.z-Y),Ge=Math.floor(Ce);Ce+=Qe/.84;let ht=Math.floor(Ce)>Ge;Ae+=((Qe>0?1:0)-Ae)*(1-Math.exp(-Me*12));let rn=f(W)*Math.sin(Ce*Math.PI)*Ae;I.position.copy(W),I.position.x+=rn*Math.cos(ee),I.position.z-=rn*Math.sin(ee),I.position.y-=.024*Math.cos(Ce*2*Math.PI)*Ae,ve(me,pe,Ee,ht)}function ve(me,Me=!1,Be=!1,lt=!1){I.rotation.set(ge,ee,0,"YXZ"),I.updateMatrixWorld(),(Me||Z)&&(te(),Z=!1),Be&&C&&Ke(C.station,C.itemId),j.update(lt,W.x,W.z,ee),U.update(me),q(R)}document.addEventListener("keydown",me=>{if(me.key==="Alt"&&$&&i()&&!r()&&!H?.active){if(me.preventDefault(),me.repeat)return;we=!we,Fe=0,e.classList.toggle("steering",!we),we?document.pointerLockElement===w&&document.exitPointerLock():He();return}if(me.defaultPrevented||document.getElementById("working")||!$||!i()||me.altKey||me.ctrlKey||me.metaKey)return;let Me=me.key.toLowerCase(),Be=["w","a","s","d","arrowleft","arrowright","arrowup","arrowdown"].includes(Me);if(H?.active){Me==="escape"&&(fe(),H.leave(),Z=!0),Be&&(me.preventDefault(),O.add(Me));let lt=[" ","r","f"].indexOf(Me);lt>=0&&(me.preventDefault(),me.repeat||H.swing(lt));return}if(Me==="h"&&!me.repeat&&!r()){e.classList.toggle("quiet");return}if(Me==="j"&&!r()&&!me.repeat){Ke(-1);return}if(Me==="escape"){fe(),s();return}r()||["INPUT","SELECT"].includes(me.target.tagName)||(Me==="e"&&!me.repeat&&!C&&V>=0&&at(),Be&&(me.preventDefault(),O.add(Me),Ve()))},{signal:v}),window.addEventListener("keyup",me=>O.delete(me.key.toLowerCase()),{signal:v}),window.addEventListener("blur",fe,{signal:v}),w.oncontextmenu=me=>{H?.active&&me.preventDefault()},w.onpointerdown=me=>{if(H?.active){H.swing(me.button===2?1:me.button===1?2:0);return}if(r()){s();return}me.pointerType==="mouse"&&He(),w.focus(),w.setPointerCapture(me.pointerId),le={id:me.pointerId,x:me.clientX,y:me.clientY}},e.onpointermove=me=>{if(document.pointerLockElement!==w){if(me.pointerType==="mouse"){let Me=!we&&!me.altKey&&!C&&$&&i()&&!r()&&!H?.active;e.classList.toggle("steering",Me),Fe=Me?me.clientX<=4?-1:me.clientX>=innerWidth-5?1:0:0,Me&&Xe(me.movementX,me.movementY);return}le?.id===me.pointerId&&(Xe(me.clientX-le.x,me.clientY-le.y),le.x=me.clientX,le.y=me.clientY)}},e.onpointerleave=()=>{Fe=0,e.classList.remove("steering")},w.onlostpointercapture=()=>le=null,w.ondblclick=He,document.addEventListener("pointerlockchange",()=>{Fe=0,document.pointerLockElement===w&&(we||r()||!i()||!$)&&document.exitPointerLock()},{signal:v}),document.addEventListener("mousemove",me=>{!we&&document.pointerLockElement===w&&!C&&!me.altKey&&Xe(me.movementX,me.movementY)},{signal:v}),M.onpointerdown=me=>{M.setPointerCapture(me.pointerId),Ve(),M.onpointermove(me)},M.onpointermove=me=>{if(!M.hasPointerCapture(me.pointerId))return;let Me=M.getBoundingClientRect(),Be=me.clientX-Me.left-Me.width/2,lt=me.clientY-Me.top-Me.height/2,rt=Math.max(28,Math.hypot(Be,lt));ce=Be/rt,Q=lt/rt,M.firstElementChild.style.transform="translate("+ce*27+"px,"+Q*27+"px)"},M.onlostpointercapture=()=>{ce=Q=0,M.firstElementChild.style.transform=""};function Le(){H?.leave(),document.pointerLockElement===w&&document.exitPointerLock(),fe(),Z=!0}function Pe(me){v.aborted||(Le(),j.volume(),cancelAnimationFrame(_e),$=me,me&&(k||be(),xe(),Re=performance.now(),_e=requestAnimationFrame(he)))}function tt(){v.aborted||(Pe(!1),p.abort(),sd(),y.disconnect(),T.disconnect(),U?.dispose(),q?.dispose?.(),N?.dispose(),k?.dispose(),e.onpointermove=e.onpointerleave=null,e.replaceChildren())}function At(me){let Me=m[me];return!!Me&&Math.hypot(Me.at[0]-W.x,Me.at[2]-W.z)<2.18}return{go:Se,pad:Ie,nearby:At,exhibit(me){U?.exhibit(me)},set:Pe,pause:Le,dispose:tt,ready:ke,listen:ae}}var Hc={5:"Inventory",6:"Perks",7:"Production",8:"Village orders"};for(let n of $n)n.panel!==null&&(Hc[n.panel]=n.id==="display"?"Finest stock":n.name);function Sb(n,e,t,i,r,s,o,a,l,c,d){let u=S=>document.getElementById(S),h=u("desk"),f=u("shop"),g=document.querySelector("main"),x=-1,m=-1,p="",v=!1,y="",b=()=>!f.inert&&!f.hidden&&!document.querySelector("dialog[open]:not(#working)"),w=Mb(n,u("world"),k,b,()=>v,E,c,wt,Ba,()=>t,i),A=S=>!!n.equipment[$n[S].id];function M(S){A(S)?w.go(S):k(-1,$n[S].name+" is unavailable in this workshop.")}function E(){m=x=-1,v=!1,f.classList.remove("reading"),w.pause()}u("log").onclick=()=>v?E():k();let T=new MutationObserver(()=>{f.hidden&&w.set(!1)});T.observe(f,{attributes:!0,attributeFilter:["hidden"]});let _=new Map;function R(S,O,K=!0,j="",ae="action"){let xe="act"+_.size;return _.set(xe,O),`<button data-act="${xe}" ${j?'id="'+j+'"':""} class="${ae}" ${K?"":"disabled"}>${S}</button>`}let I=(S,O,K="")=>R(S,O,!0,K,"link");function k(S=-1,O=""){u("orderCue")?.remove(),w.pause(),v=!0,f.classList.add("reading"),$n.some(K=>K.panel===S)&&(m=S),x=S,p=O,$(),h.scrollTop=0}function N(S,O){return!S||y!==S?!1:(d.close(),Z(!0,O),!0)}function U(S,O=""){S&&(i(),r(330+Je(t)*2),N(O,S)||(p=S,$(),h.scrollTop=0))}function H(){return'<div class="bag">'+Wt.map((S,O)=>`<div>${Uc(O)}<div><b>${t.stock[O]}</b> ${S}<div class="by">${Pr(dn(t)[O])}</div></div></div>`).join("")+"</div>"}function B(){return t.pending?.length?[3,"Resume your unfinished work. Materials are already paid."]:e.active&&t.items.some(S=>Kr(a(),S,t.day).accepted)?[5,"Choose Inspect beside the finished piece to deliver."]:t.stamina<10?[4,"Sleep at the cot to recover stamina and refresh daily salvage.","rest"]:!t.stock[1]&&t.stock[0]<2&&t.lootDay===t.day?[4,"Rest to refresh daily salvage.","rest"]:t.stock[1]?!t.stock[4]&&t.items.some(S=>!S.id)?t.stamina<16?[4,"Rest before smelting.","rest"]:[1,"Smelt a spare relic for metal and a design.","smelt"]:Je(t)<10&&!t.stock[2]?t.lootDay===t.day?[4,"Rest to refresh daily salvage.","rest"]:[2,"Collect ore with your daily salvage.","loot"]:!t.practice||Je(t)<5&&t.stock[2]?[3,"Choose Forge \u2192 Tools and make nails. Reach Smithing 5 to choose your mark. You can sell nails later in Production.","nails"]:mo(t)&&!e.signature?[3,"Choose your mark, then trace the points or use the step button.","mark"]:lh(t)>0&&Je(t)>=hc(t)?[6,"Raise Endurance to keep gaining Smithing XP."]:e.active?.type===0&&Je(t)<12?t.stock[2]<2?t.lootDay===t.day?[4,"Rest to refresh daily salvage.","rest"]:[2,"Collect daily salvage for horseshoe ore.","loot"]:t.stamina<11?[4,"Rest for horseshoe work.","rest"]:[3,"Make horseshoes in Tools to reach Smithing 12."]:Je(t)<10||t.stock[4]<2?mo(t)&&Je(t)<10&&t.stock[2]?[3,"Make nails at Tools to reach Smithing 10 for your first dagger.","nails"]:t.stock[3]>=2?[0,"Refine two crude iron into wrought iron.","ref2"]:t.stock[2]?[0,"Refine one iron ore into crude iron.","ref1"]:t.lootDay===t.day?[4,"Rest to refresh daily salvage.","rest"]:[2,"Collect daily salvage for ore and spare metal.","loot"]:t.stamina<vo?[4,"Rest before starting a piece.","rest"]:[3,a().type===3?"Choose Dagger for the working knife. Choose a style for each part.":"Choose four sword parts. After hammering, quench in the gold band and finish grinding."]:t.stock[0]>=2?[0,"Turn two hardwood into charcoal at Refine.","ref0"]:[2,"Collect daily salvage for more hardwood.","loot"]}function P(){let[S,O,K]=B();y=e.count===0&&(!e.signature||Je(t)<10)?K??"":"";let ae=S>=5?()=>k(S):()=>M(S),xe=x<0?F():"",be=t.pending?.[0],ke=be?R("Resume "+be.stage+" \xB7 "+t.pending.length+" \xD7 "+zt[be.type],()=>d.resume(),A(3)&&d.canResume(),"resume","primary")+R("Scrap unfinished work \xB7 materials spent",()=>hn("Discard unfinished work? All committed materials will be lost.",()=>{d.scrap(),U("Work scrapped")}),!0,"scrap")+(d.canResume()?"":R("Rest to recover stamina",()=>M(4))):"";if(x>=0&&x!==S)return"";let Ve=S===3?"":R((S>=5?"Open ":"Walk to ")+Hc[S]+" \u2192",ae,S>=5||A(S),"next"),fe="<p>"+O+(S===3&&x<0&&!be?" Walk to the Forge to begin.":"")+"</p>"+(be?ke:x===S?"":Ve);if(x>=0)return fe;let we="<small>Next step</small>"+fe;return p||be||!e.count&&t.xp>0?we+"<hr>"+xe:xe+"<hr>"+we}function F(){let S=Hh(e),O=e.count>=4&&!e.royal?"<p>Court \xB7 "+S.excellent+"/3 distinct Masterwork briefs \xB7 "+e.skill+"/15 guild points \xB7 "+(S.referral?"Regional referral earned":"Earn a recommendation with 4 personal trust and 6 standing in that region.")+"</p>":"",K=e.archive[0];return(K?.verdict?"<p>"+K.client+" \xB7 "+K.verdict+"</p>":"")+O+Dc(e).map(j=>{let ae=!!j.due,xe=(j.type?"Working knife (Dagger) \xB7 Smithing 10":"Sword \xB7 Smithing "+(12+(j.tier-1)*15))+" \xB7 Tier "+j.tier+"+ \xB7 "+Wt[Math.max(j.material,j.tier+3)]+" or better \xB7 "+j.focus.join(", ")+(j.minimum?" \u2265 "+j.minimum:" preferred")+(j.index===8?" \xB7 Masterwork":""),be=ae?"Due day "+j.due:j.days+" days including today",ke=j.fee+" silver including "+j.deposit+" deposit, plus stock value \xB7 +5 for "+["Moonsteel","Midnight","River mist"][j.finish]+" on time",Ve=ae?(j.replacement?"<p>Replacement supplies issued.</p>":"")+(t.day>j.due?"<p>Late delivery accepted without premium or trust.</p>":"")+(j.index>=2&&!ir(t).some(fe=>fe[0].commission?.orderId===j.orderId)?R("Release brief",()=>{Gv(e,j)&&U("Brief released. Your stock is unchanged.")},!0,j===e.active?"releaseBrief":"releaseBrief"+j.index,"link"):""):R("Accept \xB7 "+j.client,()=>{Gh(e,j.index)&&U("Accepted \xB7 "+j.title)},!0,"brief"+j.index);return'<small class="briefTitle">'+j.client+" \xB7 "+j.title+'</small><p class="request">\u201C'+j.brief+'\u201D</p><div class="by">'+xe+"<br>"+be+" \xB7 "+ke+"<br>Personal trust "+(e.trust?.[j.patronId]??0)+(j.index<2?" \xB7 Metal and charcoal supplied":"")+"</div>"+Ve}).join("<hr>")}function X(){return'<div class="waypoints">'+$n.map(({id:O,name:K,visit:j},ae)=>A(ae)?R(As(O)+(O==="knight"?"Yard \xB7 ":"")+K,()=>M(ae),!0,j):"").join("")+"</div>"+ub(e,R,i,$)+'<div class="milestone">'+Ih(t)+"<br>Renown "+t.shift.rep+" \xB7 "+(Je(t)<30?"Visitors at Smithing 30":Ec(t))+"</div>"}function q(){return'<div class="by">Smithing '+Je(t)+" \xB7 "+t.stamina+" stamina</div>"}let J=(S,O,K)=>Lh(t,S,O,r,K),ie=gb(e,R,U,k,J,()=>M(3));function W(){if(!b()||ni||t.pending?.length||Je(t)<30||document.hidden)return;let S=t.shift,O=zi(t).find(xe=>!xe.due&&!xe.seen);if(!O||S.visitDay===t.day)return;w.pause();let K=document.createElement("dialog");K.id="visitor";let j={},ae=(xe,be,ke,Ve)=>(j[Ve]=be,'<button id="'+Ve+'" class="'+(Ve.startsWith("accept")?"primary":"sub")+'">'+xe+"</button>");K.innerHTML="<small>A VISITOR AT THE SMITHY</small><br>"+ie.orders(O,ae)+'<button id="later" class="sub">Review later in the journal</button>',document.body.append(K),K.onclose=()=>K.remove(),K.onclick=xe=>{let be=xe.target.id;(be==="later"||j[be])&&(K.close(),K.remove(),j[be]&&(k(8),j[be]()))},K.showModal(),O.seen=!0,S.visitDay=t.day,i(),r(580)}function G(){return"<p>One serving of each per day. Stamina stops at 120.</p>"+cm.map((S,O)=>{let K=t.shift.meals?.[O]===t.day;return R(S.name+" \xB7 "+S.price+' silver<div class="by">'+(K?"Back tomorrow":"+"+S.gain+" stamina")+"</div>",()=>U(yv(e,O)),!K&&t.stamina<120&&e.silver>=S.price,"meal"+O)}).join("")+R("Return to work",E)}function ne(){return[!1,!0].map(S=>"<small>"+(S?"Dagger table":"Wall rack")+"</small>"+(Yh(t.items,S).map(O=>'<p class="stockLine">'+d.image(O)+O.name+" \xB7 #"+O.id+" \xB7 "+O.value+" silver</p>").join("")||"<p>Space for five pieces.</p>")).join("<hr>")+R("Inspect stock",()=>d.open(!0))}function ee(){u("log").textContent="Day "+t.day+" \xB7 "+Xr(t)+" \xB7 Journal",u("world").style.filter="brightness("+(t.shift.minute<360||t.shift.minute>=1260?.57:t.shift.minute>=1020?.8:1)+")",u("deskTime")&&(u("deskTime").textContent="D"+t.day+" \xB7 "+Xr(t).slice(0,5)),u("queue")&&(u("queue").textContent=Fm(t))}let ge=setInterval(()=>{e.loading||W(),ee()},500);function Re(){return q()+pc(t).map(([[S,O],[K,j],ae],xe)=>{let be=fc(t,10),ke=Rc(t,xe?xe<4?3.5:5:2.5),Ve=go(t)>=ae&&t.stock[S]>=O&&(!xe||t.stock[1]>=1)&&ch(t)>=be;return R(O+" "+Wt[S]+" \u2192 "+j+" "+Wt[K]+(xe===7?" + 1 crude iron":"")+'<div class="by">'+(go(t)<ae?"Requires Smithing "+ae:(xe?"1 charcoal \xB7 ":"")+be+" stamina \xB7 "+sr(t,30))+"</div>",()=>J("Refining "+Wt[K],ke,()=>{let fe=fo(Je(t),ae).q,we=lx(t,xe);we&&(po(t,K,j,fe),rr(e,30),U(Pr([fe])+" \xB7 "+we,"ref"+xe))}),Ve,"ref"+xe)}).join("")}function _e(){return q()+"<p>One piece per firing.</p>"+(t.items.map((S,O)=>{let K=fc(t,16);return R(S.name+(S.id?" #"+S.id:"")+" \xB7 1 charcoal \xB7 "+K+" stamina \xB7 "+sr(t,45),()=>J("Salvage \xB7 "+S.name,Rc(t,3+S.tier*.55),()=>{let j=cx(t,O);j&&(po(t,S.id?3+S.tier:Math.max(4,S.tier+2),2,fo(Je(t),S.tier*5).q),rr(e,45),U(j,"smelt"))}),t.stock[1]>=1&&ch(t)>=K,"smelt"+O)}).join("")||"<p>No salvage. Visit Trade.</p>")}function Ce(S){let O=e.silver-S;return O<0?-O+" silver short":O+" silver left"}function Ae(){return(t.shift.tools?"":R("Improve bench \xB7 45 silver \xB7 10% faster routine work",()=>{e.silver-=45,t.shift.tools=!0,U("Bench improved")},e.silver>=45))+R("Sell from stock \u2192",()=>d.open(!0),!0,"tradeStudio")+R("Collect salvage \xB7 Free daily",()=>{let S=(t.day-1)%zt.length,O=Math.min(5,2+Math.floor(Je(t)/20));t.items.push({type:S,tier:O,name:"Salvaged "+zt[S]}),t.stock[0]+=4,t.stock[2]+=2,t.lootDay=t.day,U("+4 hardwood \xB7 +2 ore \xB7 "+zt[S],"loot")},t.lootDay!==t.day,"loot")+[0,2,1].map(S=>{let O=[3,5,4][S];return R("Buy 4 "+Wt[S]+" \xB7 "+O+' silver<div class="by">'+t.stock[S]+" in stock \xB7 "+sr(t,15)+" \xB7 "+Ce(O)+"</div>",()=>{e.silver-=O,rr(e,15),t.stock[S]+=4,U("Bought 4 "+Wt[S]+" \xB7 \u2212"+O+" silver")},e.silver>=O,"buy"+S)}).join("")+(t.helper?"<p>Mira \xB7 "+t.energy+" stamina</p>":R('Hire a charcoal burner \xB7 30 silver<div class="by">'+Ce(30)+"</div>",()=>{e.silver-=30,t.helper=!0,U("Mira hired \xB7 Open Production to assign work")},e.silver>=30,"hire"))}function V(){if(ni||d.running()||document.querySelector("dialog[open]"))return;let S=m===3||w.nearby(3);w.pause(),$v(e,{atForge:S,changed(){i(),g.hidden?($(),d.refresh()):Z()},inspect:s,test:A(9)?O=>{d.close(),Z(),w.go(9,O)}:null,start(O,K){if(S){m=x=3,$(),K?d.resume():d.open(!1,O?.id<2?O.id:-1);return}d.close(),Z(),E();let j=document.createElement("div");j.id="orderCue",j.setAttribute("role","status"),j.textContent=(O?Zr(O):"Workshop stock")+" \xB7 Walk to the Forge to "+(K?"resume":"begin"),u("orderCue")?.remove(),f.append(j),setTimeout(()=>j.remove(),6500)}})}u("commissions").onclick=V;function C(){let S=Co(e),O=R("Open forge \u2192",()=>d.open(!1,S?.id<2?S.id:-1),!0,"forgeStudio","primary")+R("Commissions"+(S?" \xB7 "+Zr(S)+" \xB7 "+Wa(S):" \xB7 Select work"),V,!0,"forgeOrders"),K=R("Tools \xB7 Nails & horseshoes",()=>d.open(!1,0),!0,"openTools")+R("Production & staff",()=>k(7));return mo(t)?(e.signature?"":R("Choose your mark",o,!0,"stamp","primary"))+O+K:O+K+"<p>Make nails and reach Smithing 5 to sign your mark. First dagger at 10.</p>"}function ce(){return ie.bed()}function Q(){return Es(["Stock",R(t.shift.goods[0]+" nails \xB7 "+t.shift.goods[1]+" horseshoes \u2192",()=>k(7))+R("Browse stock in 3D \u2192",()=>d.open(!0),!0,"stockStudio","primary")+(t.items.map((S,O)=>'<p class="stockLine">'+d.image(S)+S.name+" \xB7 Tier "+S.tier+(S.id&&S.parts?" \xB7 #"+S.id+' <b class="testStatus">'+Va(S)+"</b>":"")+(S.id===t.equipped?" \xB7 Equipped":"")+'</p><div class="row">'+(S.id&&S.parts&&A(9)?I(Ts(S)===3?"Practice":Ts(S)?"Continue test":"Test",()=>w.go(9,S.id),"testPiece"+S.id):"")+(S.id&&[0,3].includes(S.type)?I("Inspect",()=>s(S),"inspect"+O):"")+(S.id?I(S.id===t.equipped?"Unequip":"Equip",()=>{t.equipped=t.equipped===S.id?null:S.id,U("Loadout updated")}):"")+I("Sell \xB7 "+(S.value||5),()=>{xo(t,O),e.silver+=S.value||5,U("Sold "+S.name)},"sell"+O)+I("Smelt \u2192",()=>M(1))+"</div><hr>").join("")||"<p>No weapons in stock.</p>")],["Supplies",H()])}function le(){return Es(["Endurance","<p>"+Ih(t)+"</p><p>Endurance "+t.end+" \xB7 +"+t.end*10+"% XP<br>Learning limit "+hc(t)+" \xB7 "+t.xp+" XP</p>"+R("Raise Endurance \xB7 "+lh(t)+" points",()=>{t.end++,U("Learning limit raised")},lh(t)>0,"raise")+'<div class="by">Earn a point every 15 levels. Nails train to 10, horseshoes to 25. Forged designs train 50 levels past their requirement.</div>'],["Unlocks",ox.map(([S,O,K])=>"<p>"+(Je(t)>=S?"\u2713 ":"")+S+" \xB7 "+O+'</p><div class="by">'+K+"</div>").join("")+(t.helper?"<p>Mira \xB7 Smithing "+Math.floor(t.helperXP/10)+" \xB7 "+t.energy+" stamina</p>":"")])}function $(){_.clear(),nn(t),ee(),f.hidden||w.exhibit(t.items),f.dataset.station=String(x),u("meters").innerHTML=I("Smithing "+Je(t)+" \u203A",()=>k(6),"skills")+'<span class="energy">Stamina <span class="bar"><div style="width:'+100*t.stamina/120+'%"></div></span>'+t.stamina+'</span><span class="coins">'+e.silver+" silver</span>"+I("Inventory ("+t.items.length+")",()=>k(5),"bag");let S='<div id="funds"><b id="balance">'+e.silver+' silver</b><span class="energy">'+t.stamina+' stamina</span><strong>Guild Ledger</strong><span class="deskSkill">Smithing '+Je(t)+" \xB7 "+t.xp+' XP</span><span id="deskTime">D'+t.day+" \xB7 "+Xr(t).slice(0,5)+"</span>"+R("\xD7 Close",E,!0,"shut","link")+"</div>",O=new Map([[-1,"Overview"],[5,"Inventory"],[6,"Perks"],[8,zi(t).length?"Orders \xB7 "+zi(t).length:"Orders"],[7,"Staff"]]);m>=0&&O.set(m,Hc[m]);let K='<div class="deskNav"><div class="categoryBar" role="group" aria-label="Journal categories">'+Array.from(O,([fe,we])=>R(we,()=>k(fe),!0,fe===8?"orders":fe===7?"staff":"",fe===x?"lit":"")).join("")+"</div>"+(e.signature?I("Mark",o,"editMark"):"")+"</div>",j="<h1>"+Hc[x]+"</h1>",ae='<div id="advice">'+P()+"</div>",xe=x<0?Es(["Commission",ae],["Walk to",X()]):ae+(x<=3&&(x===3?t.stamina:ch(t))<vo?R("Low stamina \xB7 Walk to rest",()=>M(4)):"")+[Re,_e,Ae,C,ce,Q,le,ie.staff,ie.orders,()=>'<img style="width:100%" src="'+Um+'" alt="Ye Smith\u2019s Calling \xB7 A guide to the trade">',()=>'<img style="width:100%" src="'+Nm+'" alt="Market rates by quality in silver">',G,ne][x](),be=x<0?xe:x<=3?Es([Hc[x],xe],["Supplies",H()]):j+xe,ke='<div class="resources">'+Wt.map((fe,we)=>'<span title="'+fe+" \xB7 "+Pr(dn(t)[we])+'">'+Uc(we)+t.stock[we]+"</span>").join("")+"</div>";u("purse")?.remove(),f.insertAdjacentHTML("beforeend",'<div id="purse"><div class="milestone">'+(Je(t)<30?"Visitors at Smithing 30 \xB7 "+Je(t)+" / 30":Ih(t))+"</div>"+ke+"</div>");let Ve='<div class="bindings" aria-hidden="true"><i></i><i></i><i></i><i></i></div>';h.innerHTML=Ve+S+ke+K+'<div class="scrollDesk">'+(l()?"":"<p>Session only \xB7 Storage unavailable</p>")+(p?'<div role="status" id="notice">'+p+"</div>":"")+be+"</div>",h.querySelectorAll(".categoryBar button").forEach(fe=>fe.setAttribute("aria-pressed",String(fe.classList.contains("lit")))),document.querySelectorAll("#shop [data-act]").forEach(fe=>fe.onclick=_.get(fe.dataset.act))}h.addEventListener("focusin",S=>{let O=S.target.closest(".leaf");O&&h.querySelectorAll(".leafTitle").forEach(K=>K.setAttribute("aria-pressed",String(O.contains(K))))}),h.addEventListener("click",S=>{let O=S.target.closest(".leafTitle");if(!O)return;let j=O.nextElementSibling.querySelector("button:enabled")??O;O.scrollIntoView({block:"start"}),j.focus({preventScroll:!0}),j.scrollIntoView({block:"nearest"})});function Z(S=!1,O=""){let K=f.hidden,j=x;if(f.hidden=!1,g.hidden=!0,p="",E(),w.set(!0),S)return k(-1,O);K&&j>=0?k(j):$()}function re(){clearInterval(ge),T.disconnect(),u("log").onclick=null,f.querySelectorAll("button[data-act]").forEach(S=>S.onclick=null),_.clear(),w.dispose()}function L(){!b()||ni||((!v||x!==-1)&&k(),u("regionalMap").click())}return Object.assign(Z,{follow:N,dispose:re,map:L,pad:w.pad,ready:w.ready,listen:w.listen,inventory:()=>k(5)})}function Kh(n){let e=new Set;n.traverse(t=>{let{geometry:i,material:r}=t;if(i&&e.add(i),!!r){for(let s of Array.isArray(r)?r:[r])if(!e.has(s)){e.add(s);for(let o of Object.values(s))o instanceof Vt&&e.add(o)}}});for(let t of e)t.dispose();n.clear()}function Zh(n,e=!1){let t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),r=new Set(Object.keys(n[0].morphAttributes)),s={},o={},a=n[0].morphTargetsRelative,l=new dt,c=0;for(let d=0;d<n.length;++d){let u=n[d],h=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in u.attributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;s[f]===void 0&&(s[f]=[]),s[f].push(u.attributes[f]),h++}if(h!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in u.morphAttributes){if(!r.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(u.morphAttributes[f])}if(e){let f;if(t)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,f,d),c+=f}}if(t){let d=0,u=[];for(let h=0;h<n.length;++h){let f=n[h].index;for(let g=0;g<f.count;++g)u.push(f.getX(g)+d);d+=n[h].attributes.position.count}l.setIndex(u)}for(let d in s){let u=Tb(s[d]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+d+" attribute."),null;l.setAttribute(d,u)}for(let d in o){let u=o[d][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[d]=[];for(let h=0;h<u;++h){let f=[];for(let x=0;x<o[d].length;++x)f.push(o[d][x][h]);let g=Tb(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+d+" morphAttribute."),null;l.morphAttributes[d].push(g)}}return l}function Tb(n){let e,t,i,r=-1,s=0;for(let c=0;c<n.length;++c){let d=n[c];if(e===void 0&&(e=d.array.constructor),e!==d.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=d.itemSize),t!==d.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=d.normalized),i!==d.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=d.gpuType),r!==d.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=d.count*t}let o=new e(s),a=new Gt(o,t,i),l=0;for(let c=0;c<n.length;++c){let d=n[c];if(d.isInterleavedBufferAttribute){let u=l/t;for(let h=0,f=d.count;h<f;h++)for(let g=0;g<t;g++){let x=d.getComponent(h,g);a.setComponent(h+u,g,x)}}else o.set(d.array,l);l+=d.count*t}return r!==void 0&&(a.gpuType=r),a}function Om(n,e){if(e===mp)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),n;if(e===_a||e===ac){let t=n.getIndex();if(t===null){let o=[],a=n.getAttribute("position");if(a!==void 0){for(let l=0;l<a.count;l++)o.push(l);n.setIndex(o),t=n.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),n}let i=t.count-2,r=[];if(e===_a)for(let o=1;o<=i;o++)r.push(t.getX(0)),r.push(t.getX(o)),r.push(t.getX(o+1));else for(let o=0;o<i;o++)o%2===0?(r.push(t.getX(o)),r.push(t.getX(o+1)),r.push(t.getX(o+2))):(r.push(t.getX(o+2)),r.push(t.getX(o+1)),r.push(t.getX(o)));r.length/3!==i&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let s=n.clone();return s.setIndex(r),s.clearGroups(),s}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),n}var jh=class extends Ji{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Xm(t)}),this.register(function(t){return new $m(t)}),this.register(function(t){return new n0(t)}),this.register(function(t){return new i0(t)}),this.register(function(t){return new r0(t)}),this.register(function(t){return new Km(t)}),this.register(function(t){return new Zm(t)}),this.register(function(t){return new jm(t)}),this.register(function(t){return new Jm(t)}),this.register(function(t){return new qm(t)}),this.register(function(t){return new Qm(t)}),this.register(function(t){return new Ym(t)}),this.register(function(t){return new t0(t)}),this.register(function(t){return new e0(t)}),this.register(function(t){return new Vm(t)}),this.register(function(t){return new s0(t)}),this.register(function(t){return new o0(t)})}load(e,t,i,r){let s=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let c=Ar.extractUrlBase(e);o=Ar.resolveURL(c,this.path)}else o=Ar.extractUrlBase(e);this.manager.itemStart(e);let a=function(c){r?r(c):console.error(c),s.manager.itemError(e),s.manager.itemEnd(e)},l=new ma(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{s.parse(c,o,function(d){t(d),s.manager.itemEnd(e)},a)}catch(d){a(d)}},i,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,i,r){let s,o={},a={},l=new TextDecoder;if(typeof e=="string")s=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===kb){try{o[pt.KHR_BINARY_GLTF]=new a0(e)}catch(u){r&&r(u);return}s=JSON.parse(o[pt.KHR_BINARY_GLTF].content)}else s=JSON.parse(l.decode(e));else s=e;if(s.asset===void 0||s.asset.version[0]<2){r&&r(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new p0(s,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let d=0;d<this.pluginCallbacks.length;d++){let u=this.pluginCallbacks[d](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[u.name]=u,o[u.name]=!0}if(s.extensionsUsed)for(let d=0;d<s.extensionsUsed.length;++d){let u=s.extensionsUsed[d],h=s.extensionsRequired||[];switch(u){case pt.KHR_MATERIALS_UNLIT:o[u]=new Wm;break;case pt.KHR_DRACO_MESH_COMPRESSION:o[u]=new l0(s,this.dracoLoader);break;case pt.KHR_TEXTURE_TRANSFORM:o[u]=new c0;break;case pt.KHR_MESH_QUANTIZATION:o[u]=new d0;break;default:h.indexOf(u)>=0&&a[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(i,r)}parseAsync(e,t){let i=this;return new Promise(function(r,s){i.parse(e,t,r,s)})}};function mT(){let n={};return{get:function(e){return n[e]},add:function(e,t){n[e]=t},remove:function(e){delete n[e]},removeAll:function(){n={}}}}var pt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Vm=class{constructor(e){this.parser=e,this.name=pt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let i=0,r=t.length;i<r;i++){let s=t[i];s.extensions&&s.extensions[this.name]&&s.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,s.extensions[this.name].light)}}_loadLight(e){let t=this.parser,i="light:"+e,r=t.cache.get(i);if(r)return r;let s=t.json,l=((s.extensions&&s.extensions[this.name]||{}).lights||[])[e],c,d=new qe(16777215);l.color!==void 0&&d.setRGB(l.color[0],l.color[1],l.color[2],mn);let u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new Ql(d),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new ki(d),c.distance=u;break;case"spot":c=new Jl(d),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),jr(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),r=Promise.resolve(c),t.cache.add(i,r),r}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,i=this.parser,s=i.json.nodes[e],a=(s.extensions&&s.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return i._getNodeRef(t.cache,a,l)})}},Wm=class{constructor(){this.name=pt.KHR_MATERIALS_UNLIT}getMaterialType(){return gt}extendParams(e,t,i){let r=[];e.color=new qe(1,1,1),e.opacity=1;let s=t.pbrMetallicRoughness;if(s){if(Array.isArray(s.baseColorFactor)){let o=s.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],mn),e.opacity=o[3]}s.baseColorTexture!==void 0&&r.push(i.assignTexture(e,"map",s.baseColorTexture,ft))}return Promise.all(r)}},qm=class{constructor(e){this.parser=e,this.name=pt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let r=this.parser.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=r.extensions[this.name].emissiveStrength;return s!==void 0&&(t.emissiveIntensity=s),Promise.resolve()}},Xm=class{constructor(e){this.parser=e,this.name=pt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Wn}extendMaterialParams(e,t){let i=this.parser,r=i.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],o=r.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&s.push(i.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&s.push(i.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(s.push(i.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new ye(a,a)}return Promise.all(s)}},$m=class{constructor(e){this.parser=e,this.name=pt.KHR_MATERIALS_DISPERSION}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Wn}extendMaterialParams(e,t){let r=this.parser.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=r.extensions[this.name];return t.dispersion=s.dispersion!==void 0?s.dispersion:0,Promise.resolve()}},Ym=class{constructor(e){this.parser=e,this.name=pt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Wn}extendMaterialParams(e,t){let i=this.parser,r=i.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],o=r.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&s.push(i.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&s.push(i.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(s)}},Km=class{constructor(e){this.parser=e,this.name=pt.KHR_MATERIALS_SHEEN}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Wn}extendMaterialParams(e,t){let i=this.parser,r=i.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[];t.sheenColor=new qe(0,0,0),t.sheenRoughness=0,t.sheen=1;let o=r.extensions[this.name];if(o.sheenColorFactor!==void 0){let a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],mn)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&s.push(i.assignTexture(t,"sheenColorMap",o.sheenColorTexture,ft)),o.sheenRoughnessTexture!==void 0&&s.push(i.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(s)}},Zm=class{constructor(e){this.parser=e,this.name=pt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Wn}extendMaterialParams(e,t){let i=this.parser,r=i.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],o=r.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&s.push(i.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(s)}},jm=class{constructor(e){this.parser=e,this.name=pt.KHR_MATERIALS_VOLUME}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Wn}extendMaterialParams(e,t){let i=this.parser,r=i.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],o=r.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&s.push(i.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;let a=o.attenuationColor||[1,1,1];return t.attenuationColor=new qe().setRGB(a[0],a[1],a[2],mn),Promise.all(s)}},Jm=class{constructor(e){this.parser=e,this.name=pt.KHR_MATERIALS_IOR}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Wn}extendMaterialParams(e,t){let r=this.parser.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=r.extensions[this.name];return t.ior=s.ior!==void 0?s.ior:1.5,Promise.resolve()}},Qm=class{constructor(e){this.parser=e,this.name=pt.KHR_MATERIALS_SPECULAR}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Wn}extendMaterialParams(e,t){let i=this.parser,r=i.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],o=r.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&s.push(i.assignTexture(t,"specularIntensityMap",o.specularTexture));let a=o.specularColorFactor||[1,1,1];return t.specularColor=new qe().setRGB(a[0],a[1],a[2],mn),o.specularColorTexture!==void 0&&s.push(i.assignTexture(t,"specularColorMap",o.specularColorTexture,ft)),Promise.all(s)}},e0=class{constructor(e){this.parser=e,this.name=pt.EXT_MATERIALS_BUMP}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Wn}extendMaterialParams(e,t){let i=this.parser,r=i.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],o=r.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&s.push(i.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(s)}},t0=class{constructor(e){this.parser=e,this.name=pt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Wn}extendMaterialParams(e,t){let i=this.parser,r=i.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],o=r.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&s.push(i.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(s)}},n0=class{constructor(e){this.parser=e,this.name=pt.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,i=t.json,r=i.textures[e];if(!r.extensions||!r.extensions[this.name])return null;let s=r.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(i.extensionsRequired&&i.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,s.source,o)}},i0=class{constructor(e){this.parser=e,this.name=pt.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){let t=this.name,i=this.parser,r=i.json,s=r.textures[e];if(!s.extensions||!s.extensions[t])return null;let o=s.extensions[t],a=r.images[o.source],l=i.textureLoader;if(a.uri){let c=i.options.manager.getHandler(a.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return i.loadTextureImage(e,o.source,l);if(r.extensionsRequired&&r.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return i.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},r0=class{constructor(e){this.parser=e,this.name=pt.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){let t=this.name,i=this.parser,r=i.json,s=r.textures[e];if(!s.extensions||!s.extensions[t])return null;let o=s.extensions[t],a=r.images[o.source],l=i.textureLoader;if(a.uri){let c=i.options.manager.getHandler(a.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return i.loadTextureImage(e,o.source,l);if(r.extensionsRequired&&r.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return i.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},s0=class{constructor(e){this.name=pt.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,i=t.bufferViews[e];if(i.extensions&&i.extensions[this.name]){let r=i.extensions[this.name],s=this.parser.getDependency("buffer",r.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return s.then(function(a){let l=r.byteOffset||0,c=r.byteLength||0,d=r.count,u=r.byteStride,h=new Uint8Array(a,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(d,u,h,r.mode,r.filter).then(function(f){return f.buffer}):o.ready.then(function(){let f=new ArrayBuffer(d*u);return o.decodeGltfBuffer(new Uint8Array(f),d,u,h,r.mode,r.filter),f})})}else return null}},o0=class{constructor(e){this.name=pt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,i=t.nodes[e];if(!i.extensions||!i.extensions[this.name]||i.mesh===void 0)return null;let r=t.meshes[i.mesh];for(let c of r.primitives)if(c.mode!==bi.TRIANGLES&&c.mode!==bi.TRIANGLE_STRIP&&c.mode!==bi.TRIANGLE_FAN&&c.mode!==void 0)return null;let o=i.extensions[this.name].attributes,a=[],l={};for(let c in o)a.push(this.parser.getDependency("accessor",o[c]).then(d=>(l[c]=d,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(c=>{let d=c.pop(),u=d.isGroup?d.children:[d],h=c[0].count,f=[];for(let g of u){let x=new st,m=new z,p=new Pn,v=new z(1,1,1),y=new Il(g.geometry,g.material,h);for(let b=0;b<h;b++)l.TRANSLATION&&m.fromBufferAttribute(l.TRANSLATION,b),l.ROTATION&&p.fromBufferAttribute(l.ROTATION,b),l.SCALE&&v.fromBufferAttribute(l.SCALE,b),y.setMatrixAt(b,x.compose(m,p,v));for(let b in l)if(b==="_COLOR_0"){let w=l[b];y.instanceColor=new us(w.array,w.itemSize,w.normalized)}else b!=="TRANSLATION"&&b!=="ROTATION"&&b!=="SCALE"&&g.geometry.setAttribute(b,l[b]);It.prototype.copy.call(y,g),this.parser.assignFinalMaterial(y),f.push(y)}return d.isGroup?(d.clear(),d.add(...f),d):f[0]}))}},kb="glTF",Gc=12,Ab={JSON:1313821514,BIN:5130562},a0=class{constructor(e){this.name=pt.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Gc),i=new TextDecoder;if(this.header={magic:i.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==kb)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let r=this.header.length-Gc,s=new DataView(e,Gc),o=0;for(;o<r;){let a=s.getUint32(o,!0);o+=4;let l=s.getUint32(o,!0);if(o+=4,l===Ab.JSON){let c=new Uint8Array(e,Gc+o,a);this.content=i.decode(c)}else if(l===Ab.BIN){let c=Gc+o;this.body=e.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},l0=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=pt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let i=this.json,r=this.dracoLoader,s=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},l={},c={};for(let d in o){let u=h0[d]||d.toLowerCase();a[u]=o[d]}for(let d in e.attributes){let u=h0[d]||d.toLowerCase();if(o[d]!==void 0){let h=i.accessors[e.attributes[d]],f=Ya[h.componentType];c[u]=f.name,l[u]=h.normalized===!0}}return t.getDependency("bufferView",s).then(function(d){return new Promise(function(u,h){r.decodeDracoFile(d,function(f){for(let g in f.attributes){let x=f.attributes[g],m=l[g];m!==void 0&&(x.normalized=m)}u(f)},a,c,mn,h)})})}},c0=class{constructor(){this.name=pt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},d0=class{constructor(){this.name=pt.KHR_MESH_QUANTIZATION}},Jh=class extends Mr{constructor(e,t,i,r){super(e,t,i,r)}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,s=e*r*3+r;for(let o=0;o!==r;o++)t[o]=i[s+o];return t}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,d=r-t,u=(i-t)/d,h=u*u,f=h*u,g=e*c,x=g-c,m=-2*f+3*h,p=f-h,v=1-m,y=p-h+u;for(let b=0;b!==a;b++){let w=o[x+b+a],A=o[x+b+l]*d,M=o[g+b+a],E=o[g+b]*d;s[b]=v*w+y*A+m*M+p*E}return s}},gT=new Pn,u0=class extends Jh{interpolate_(e,t,i,r){let s=super.interpolate_(e,t,i,r);return gT.fromArray(s).normalize().toArray(s),s}},bi={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Ya={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Eb={9728:pn,9729:In,9984:gu,9985:xa,9986:so,9987:Ii},Rb={33071:qi,33648:sa,10497:jt},zm={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},h0={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},ks={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},xT={CUBICSPLINE:void 0,LINEAR:Ws,STEP:Vs},Hm={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function vT(n){return n.DefaultMaterial===void 0&&(n.DefaultMaterial=new Ot({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Ri})),n.DefaultMaterial}function Lo(n,e,t){for(let i in t.extensions)n[i]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[i]=t.extensions[i])}function jr(n,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(n.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function bT(n,e,t){let i=!1,r=!1,s=!1;for(let c=0,d=e.length;c<d;c++){let u=e[c];if(u.POSITION!==void 0&&(i=!0),u.NORMAL!==void 0&&(r=!0),u.COLOR_0!==void 0&&(s=!0),i&&r&&s)break}if(!i&&!r&&!s)return Promise.resolve(n);let o=[],a=[],l=[];for(let c=0,d=e.length;c<d;c++){let u=e[c];if(i){let h=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):n.attributes.position;o.push(h)}if(r){let h=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):n.attributes.normal;a.push(h)}if(s){let h=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):n.attributes.color;l.push(h)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){let d=c[0],u=c[1],h=c[2];return i&&(n.morphAttributes.position=d),r&&(n.morphAttributes.normal=u),s&&(n.morphAttributes.color=h),n.morphTargetsRelative=!0,n})}function yT(n,e){if(n.updateMorphTargets(),e.weights!==void 0)for(let t=0,i=e.weights.length;t<i;t++)n.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(n.morphTargetInfluences.length===t.length){n.morphTargetDictionary={};for(let i=0,r=t.length;i<r;i++)n.morphTargetDictionary[t[i]]=i}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function _T(n){let e,t=n.extensions&&n.extensions[pt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Gm(t.attributes):e=n.indices+":"+Gm(n.attributes)+":"+n.mode,n.targets!==void 0)for(let i=0,r=n.targets.length;i<r;i++)e+=":"+Gm(n.targets[i]);return e}function Gm(n){let e="",t=Object.keys(n).sort();for(let i=0,r=t.length;i<r;i++)e+=t[i]+":"+n[t[i]]+";";return e}function f0(n){switch(n){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function wT(n){return n.search(/\.jpe?g($|\?)/i)>0||n.search(/^data\:image\/jpeg/)===0?"image/jpeg":n.search(/\.webp($|\?)/i)>0||n.search(/^data\:image\/webp/)===0?"image/webp":n.search(/\.ktx2($|\?)/i)>0||n.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var MT=new st,p0=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new mT,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let i=!1,r=-1,s=!1,o=-1;if(typeof navigator<"u"){let a=navigator.userAgent;i=/^((?!chrome|android).)*safari/i.test(a)===!0;let l=a.match(/Version\/(\d+)/);r=i&&l?parseInt(l[1],10):-1,s=a.indexOf("Firefox")>-1,o=s?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||i&&r<17||s&&o<98?this.textureLoader=new an(this.options.manager):this.textureLoader=new ec(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new ma(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let i=this,r=this.json,s=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([i.getDependencies("scene"),i.getDependencies("animation"),i.getDependencies("camera")])}).then(function(o){let a={scene:o[0][r.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:r.asset,parser:i,userData:{}};return Lo(s,a,r),jr(a,r),Promise.all(i._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(let l of a.scenes)l.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],i=this.json.meshes||[];for(let r=0,s=t.length;r<s;r++){let o=t[r].joints;for(let a=0,l=o.length;a<l;a++)e[o[a]].isBone=!0}for(let r=0,s=e.length;r<s;r++){let o=e[r];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(i[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,i){if(e.refs[t]<=1)return i;let r=i.clone(),s=(o,a)=>{let l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(let[c,d]of o.children.entries())s(d,a.children[c])};return s(i,r),r.name+="_instance_"+e.uses[t]++,r}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let i=0;i<t.length;i++){let r=e(t[i]);if(r)return r}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let i=[];for(let r=0;r<t.length;r++){let s=e(t[r]);s&&i.push(s)}return i}getDependency(e,t){let i=e+":"+t,r=this.cache.get(i);if(!r){switch(e){case"scene":r=this.loadScene(t);break;case"node":r=this._invokeOne(function(s){return s.loadNode&&s.loadNode(t)});break;case"mesh":r=this._invokeOne(function(s){return s.loadMesh&&s.loadMesh(t)});break;case"accessor":r=this.loadAccessor(t);break;case"bufferView":r=this._invokeOne(function(s){return s.loadBufferView&&s.loadBufferView(t)});break;case"buffer":r=this.loadBuffer(t);break;case"material":r=this._invokeOne(function(s){return s.loadMaterial&&s.loadMaterial(t)});break;case"texture":r=this._invokeOne(function(s){return s.loadTexture&&s.loadTexture(t)});break;case"skin":r=this.loadSkin(t);break;case"animation":r=this._invokeOne(function(s){return s.loadAnimation&&s.loadAnimation(t)});break;case"camera":r=this.loadCamera(t);break;default:if(r=this._invokeOne(function(s){return s!=this&&s.getDependency&&s.getDependency(e,t)}),!r)throw new Error("Unknown type: "+e);break}this.cache.add(i,r)}return r}getDependencies(e){let t=this.cache.get(e);if(!t){let i=this,r=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(r.map(function(s,o){return i.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],i=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[pt.KHR_BINARY_GLTF].body);let r=this.options;return new Promise(function(s,o){i.load(Ar.resolveURL(t.uri,r.path),s,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(i){let r=t.byteLength||0,s=t.byteOffset||0;return i.slice(s,s+r)})}loadAccessor(e){let t=this,i=this.json,r=this.json.accessors[e];if(r.bufferView===void 0&&r.sparse===void 0){let o=zm[r.type],a=Ya[r.componentType],l=r.normalized===!0,c=new a(r.count*o);return Promise.resolve(new Gt(c,o,l))}let s=[];return r.bufferView!==void 0?s.push(this.getDependency("bufferView",r.bufferView)):s.push(null),r.sparse!==void 0&&(s.push(this.getDependency("bufferView",r.sparse.indices.bufferView)),s.push(this.getDependency("bufferView",r.sparse.values.bufferView))),Promise.all(s).then(function(o){let a=o[0],l=zm[r.type],c=Ya[r.componentType],d=c.BYTES_PER_ELEMENT,u=d*l,h=r.byteOffset||0,f=r.bufferView!==void 0?i.bufferViews[r.bufferView].byteStride:void 0,g=r.normalized===!0,x,m;if(f&&f!==u){let p=Math.floor(h/f),v="InterleavedBuffer:"+r.bufferView+":"+r.componentType+":"+p+":"+r.count,y=t.cache.get(v);y||(x=new c(a,p*f,r.count*f/d),y=new Ys(x,f/d),t.cache.add(v,y)),m=new cs(y,l,h%f/d,g)}else a===null?x=new c(r.count*l):x=new c(a,h,r.count*l),m=new Gt(x,l,g);if(r.sparse!==void 0){let p=zm.SCALAR,v=Ya[r.sparse.indices.componentType],y=r.sparse.indices.byteOffset||0,b=r.sparse.values.byteOffset||0,w=new v(o[1],y,r.sparse.count*p),A=new c(o[2],b,r.sparse.count*l);a!==null&&(m=new Gt(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let M=0,E=w.length;M<E;M++){let T=w[M];if(m.setX(T,A[M*l]),l>=2&&m.setY(T,A[M*l+1]),l>=3&&m.setZ(T,A[M*l+2]),l>=4&&m.setW(T,A[M*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=g}return m})}loadTexture(e){let t=this.json,i=this.options,s=t.textures[e].source,o=t.images[s],a=this.textureLoader;if(o.uri){let l=i.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(e,s,a)}loadTextureImage(e,t,i){let r=this,s=this.json,o=s.textures[e],a=s.images[t],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,i).then(function(d){d.flipY=!1,d.name=o.name||a.name||"",d.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(d.name=a.uri);let h=(s.samplers||{})[o.sampler]||{};return d.magFilter=Eb[h.magFilter]||In,d.minFilter=Eb[h.minFilter]||Ii,d.wrapS=Rb[h.wrapS]||jt,d.wrapT=Rb[h.wrapT]||jt,d.generateMipmaps=!d.isCompressedTexture&&d.minFilter!==pn&&d.minFilter!==In,r.associations.set(d,{textures:e}),d}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let i=this,r=this.json,s=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());let o=r.images[e],a=self.URL||self.webkitURL,l=o.uri||"",c=!1;if(o.bufferView!==void 0)l=i.getDependency("bufferView",o.bufferView).then(function(u){c=!0;let h=new Blob([u],{type:o.mimeType});return l=a.createObjectURL(h),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let d=Promise.resolve(l).then(function(u){return new Promise(function(h,f){let g=h;t.isImageBitmapLoader===!0&&(g=function(x){let m=new Vt(x);m.needsUpdate=!0,h(m)}),t.load(Ar.resolveURL(u,s.path),g,void 0,f)})}).then(function(u){return c===!0&&a.revokeObjectURL(l),jr(u,o),u.userData.mimeType=o.mimeType||wT(o.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),u});return this.sourceCache[e]=d,d}assignTexture(e,t,i,r){let s=this;return this.getDependency("texture",i.index).then(function(o){if(!o)return null;if(i.texCoord!==void 0&&i.texCoord>0&&(o=o.clone(),o.channel=i.texCoord),s.extensions[pt.KHR_TEXTURE_TRANSFORM]){let a=i.extensions!==void 0?i.extensions[pt.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let l=s.associations.get(o);o=s.extensions[pt.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),s.associations.set(o,l)}}return r!==void 0&&(o.colorSpace=r),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,i=e.material,r=t.attributes.tangent===void 0,s=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+i.uuid,l=this.cache.get(a);l||(l=new Ci,Mn.prototype.copy.call(l,i),l.color.copy(i.color),l.map=i.map,l.sizeAttenuation=!1,this.cache.add(a,l)),i=l}else if(e.isLine){let a="LineBasicMaterial:"+i.uuid,l=this.cache.get(a);l||(l=new ha,Mn.prototype.copy.call(l,i),l.color.copy(i.color),l.map=i.map,this.cache.add(a,l)),i=l}if(r||s||o){let a="ClonedMaterial:"+i.uuid+":";r&&(a+="derivative-tangents:"),s&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=i.clone(),s&&(l.vertexColors=!0),o&&(l.flatShading=!0),r&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(i))),i=l}e.material=i}getMaterialType(){return Ot}loadMaterial(e){let t=this,i=this.json,r=this.extensions,s=i.materials[e],o,a={},l=s.extensions||{},c=[];if(l[pt.KHR_MATERIALS_UNLIT]){let u=r[pt.KHR_MATERIALS_UNLIT];o=u.getMaterialType(),c.push(u.extendParams(a,s,t))}else{let u=s.pbrMetallicRoughness||{};if(a.color=new qe(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){let h=u.baseColorFactor;a.color.setRGB(h[0],h[1],h[2],mn),a.opacity=h[3]}u.baseColorTexture!==void 0&&c.push(t.assignTexture(a,"map",u.baseColorTexture,ft)),a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),c.push(t.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture))),o=this._invokeOne(function(h){return h.getMaterialType&&h.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(h){return h.extendMaterialParams&&h.extendMaterialParams(e,a)})))}s.doubleSided===!0&&(a.side=Pt);let d=s.alphaMode||Hm.OPAQUE;if(d===Hm.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,d===Hm.MASK&&(a.alphaTest=s.alphaCutoff!==void 0?s.alphaCutoff:.5)),s.normalTexture!==void 0&&o!==gt&&(c.push(t.assignTexture(a,"normalMap",s.normalTexture)),a.normalScale=new ye(1,1),s.normalTexture.scale!==void 0)){let u=s.normalTexture.scale;a.normalScale.set(u,u)}if(s.occlusionTexture!==void 0&&o!==gt&&(c.push(t.assignTexture(a,"aoMap",s.occlusionTexture)),s.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=s.occlusionTexture.strength)),s.emissiveFactor!==void 0&&o!==gt){let u=s.emissiveFactor;a.emissive=new qe().setRGB(u[0],u[1],u[2],mn)}return s.emissiveTexture!==void 0&&o!==gt&&c.push(t.assignTexture(a,"emissiveMap",s.emissiveTexture,ft)),Promise.all(c).then(function(){let u=new o(a);return s.name&&(u.name=s.name),jr(u,s),t.associations.set(u,{materials:e}),s.extensions&&Lo(r,u,s),u})}createUniqueName(e){let t=kt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,i=this.extensions,r=this.primitiveCache;function s(a){return i[pt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(l){return Cb(l,a,t)})}let o=[];for(let a=0,l=e.length;a<l;a++){let c=e[a],d=_T(c),u=r[d];if(u)o.push(u.promise);else{let h;c.extensions&&c.extensions[pt.KHR_DRACO_MESH_COMPRESSION]?h=s(c):h=Cb(new dt,c,t),r[d]={primitive:c,promise:h},o.push(h)}}return Promise.all(o)}loadMesh(e){let t=this,i=this.json,r=this.extensions,s=i.meshes[e],o=s.primitives,a=[];for(let l=0,c=o.length;l<c;l++){let d=o[l].material===void 0?vT(this.cache):this.getDependency("material",o[l].material);a.push(d)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(l){let c=l.slice(0,l.length-1),d=l[l.length-1],u=[];for(let f=0,g=d.length;f<g;f++){let x=d[f],m=o[f],p,v=c[f];if(m.mode===bi.TRIANGLES||m.mode===bi.TRIANGLE_STRIP||m.mode===bi.TRIANGLE_FAN||m.mode===void 0)p=s.isSkinnedMesh===!0?new Cl(x,v):new it(x,v),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),m.mode===bi.TRIANGLE_STRIP?p.geometry=Om(p.geometry,ac):m.mode===bi.TRIANGLE_FAN&&(p.geometry=Om(p.geometry,_a));else if(m.mode===bi.LINES)p=new Pl(x,v);else if(m.mode===bi.LINE_STRIP)p=new js(x,v);else if(m.mode===bi.LINE_LOOP)p=new Ll(x,v);else if(m.mode===bi.POINTS)p=new $i(x,v);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(p.geometry.morphAttributes).length>0&&yT(p,s),p.name=t.createUniqueName(s.name||"mesh_"+e),jr(p,s),m.extensions&&Lo(r,p,m),t.assignFinalMaterial(p),u.push(p)}for(let f=0,g=u.length;f<g;f++)t.associations.set(u[f],{meshes:e,primitives:f});if(u.length===1)return s.extensions&&Lo(r,u[0],s),u[0];let h=new _t;s.extensions&&Lo(r,h,s),t.associations.set(h,{meshes:e});for(let f=0,g=u.length;f<g;f++)h.add(u[f]);return h})}loadCamera(e){let t,i=this.json.cameras[e],r=i[i.type];if(!r){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return i.type==="perspective"?t=new Yt(ln.radToDeg(r.yfov),r.aspectRatio||1,r.znear||1,r.zfar||2e6):i.type==="orthographic"&&(t=new ei(-r.xmag,r.xmag,r.ymag,-r.ymag,r.znear,r.zfar)),i.name&&(t.name=this.createUniqueName(i.name)),jr(t,i),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],i=[];for(let r=0,s=t.joints.length;r<s;r++)i.push(this._loadNodeShallow(t.joints[r]));return t.inverseBindMatrices!==void 0?i.push(this.getDependency("accessor",t.inverseBindMatrices)):i.push(null),Promise.all(i).then(function(r){let s=r.pop(),o=r,a=[],l=[];for(let c=0,d=o.length;c<d;c++){let u=o[c];if(u){a.push(u);let h=new st;s!==null&&h.fromArray(s.array,c*16),l.push(h)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new kl(a,l)})}loadAnimation(e){let t=this.json,i=this,r=t.animations[e],s=r.name?r.name:"animation_"+e,o=[],a=[],l=[],c=[],d=[];for(let u=0,h=r.channels.length;u<h;u++){let f=r.channels[u],g=r.samplers[f.sampler],x=f.target,m=x.node,p=r.parameters!==void 0?r.parameters[g.input]:g.input,v=r.parameters!==void 0?r.parameters[g.output]:g.output;x.node!==void 0&&(o.push(this.getDependency("node",m)),a.push(this.getDependency("accessor",p)),l.push(this.getDependency("accessor",v)),c.push(g),d.push(x))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(d)]).then(function(u){let h=u[0],f=u[1],g=u[2],x=u[3],m=u[4],p=[];for(let v=0,y=h.length;v<y;v++){let b=h[v],w=f[v],A=g[v],M=x[v],E=m[v];if(b===void 0)continue;b.updateMatrix&&b.updateMatrix();let T=i._createAnimationTracks(b,w,A,M,E);if(T)for(let _=0;_<T.length;_++)p.push(T[_])}return new Kl(s,void 0,p)})}createNodeMesh(e){let t=this.json,i=this,r=t.nodes[e];return r.mesh===void 0?null:i.getDependency("mesh",r.mesh).then(function(s){let o=i._getNodeRef(i.meshCache,r.mesh,s);return r.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,c=r.weights.length;l<c;l++)a.morphTargetInfluences[l]=r.weights[l]}),o})}loadNode(e){let t=this.json,i=this,r=t.nodes[e],s=i._loadNodeShallow(e),o=[],a=r.children||[];for(let c=0,d=a.length;c<d;c++)o.push(i.getDependency("node",a[c]));let l=r.skin===void 0?Promise.resolve(null):i.getDependency("skin",r.skin);return Promise.all([s,Promise.all(o),l]).then(function(c){let d=c[0],u=c[1],h=c[2];h!==null&&d.traverse(function(f){f.isSkinnedMesh&&f.bind(h,MT)});for(let f=0,g=u.length;f<g;f++)d.add(u[f]);return d})}_loadNodeShallow(e){let t=this.json,i=this.extensions,r=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let s=t.nodes[e],o=s.name?r.createUniqueName(s.name):"",a=[],l=r._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&a.push(l),s.camera!==void 0&&a.push(r.getDependency("camera",s.camera).then(function(c){return r._getNodeRef(r.cameraCache,s.camera,c)})),r._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){a.push(c)}),this.nodeCache[e]=Promise.all(a).then(function(c){let d;if(s.isBone===!0?d=new da:c.length>1?d=new _t:c.length===1?d=c[0]:d=new It,d!==c[0])for(let u=0,h=c.length;u<h;u++)d.add(c[u]);if(s.name&&(d.userData.name=s.name,d.name=o),jr(d,s),s.extensions&&Lo(i,d,s),s.matrix!==void 0){let u=new st;u.fromArray(s.matrix),d.applyMatrix4(u)}else s.translation!==void 0&&d.position.fromArray(s.translation),s.rotation!==void 0&&d.quaternion.fromArray(s.rotation),s.scale!==void 0&&d.scale.fromArray(s.scale);return r.associations.has(d)||r.associations.set(d,{}),r.associations.get(d).nodes=e,d}),this.nodeCache[e]}loadScene(e){let t=this.extensions,i=this.json.scenes[e],r=this,s=new _t;i.name&&(s.name=r.createUniqueName(i.name)),jr(s,i),i.extensions&&Lo(t,s,i);let o=i.nodes||[],a=[];for(let l=0,c=o.length;l<c;l++)a.push(r.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let d=0,u=l.length;d<u;d++)s.add(l[d]);let c=d=>{let u=new Map;for(let[h,f]of r.associations)(h instanceof Mn||h instanceof Vt)&&u.set(h,f);return d.traverse(h=>{let f=r.associations.get(h);f!=null&&u.set(h,f)}),u};return r.associations=c(s),s})}_createAnimationTracks(e,t,i,r,s){let o=[],a=e.name?e.name:e.uuid,l=[];ks[s.path]===ks.weights?e.traverse(function(h){h.morphTargetInfluences&&l.push(h.name?h.name:h.uuid)}):l.push(a);let c;switch(ks[s.path]){case ks.weights:c=Ki;break;case ks.rotation:c=Zi;break;case ks.translation:case ks.scale:c=ji;break;default:i.itemSize===1?c=Ki:c=ji;break}let d=r.interpolation!==void 0?xT[r.interpolation]:Ws,u=this._getArrayFromAccessor(i);for(let h=0,f=l.length;h<f;h++){let g=new c(l[h]+"."+ks[s.path],t.array,u,d);r.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),o.push(g)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let i=f0(t.constructor),r=new Float32Array(t.length);for(let s=0,o=t.length;s<o;s++)r[s]=t[s]*i;t=r}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(i){let r=this instanceof Zi?u0:Jh;return new r(this.times,this.values,this.getValueSize()/3,i)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function ST(n,e,t){let i=e.attributes,r=new Jt;if(i.POSITION!==void 0){let a=t.json.accessors[i.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(r.set(new z(l[0],l[1],l[2]),new z(c[0],c[1],c[2])),a.normalized){let d=f0(Ya[a.componentType]);r.min.multiplyScalar(d),r.max.multiplyScalar(d)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let s=e.targets;if(s!==void 0){let a=new z,l=new z;for(let c=0,d=s.length;c<d;c++){let u=s[c];if(u.POSITION!==void 0){let h=t.json.accessors[u.POSITION],f=h.min,g=h.max;if(f!==void 0&&g!==void 0){if(l.setX(Math.max(Math.abs(f[0]),Math.abs(g[0]))),l.setY(Math.max(Math.abs(f[1]),Math.abs(g[1]))),l.setZ(Math.max(Math.abs(f[2]),Math.abs(g[2]))),h.normalized){let x=f0(Ya[h.componentType]);l.multiplyScalar(x)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}r.expandByVector(a)}n.boundingBox=r;let o=new Hn;r.getCenter(o.center),o.radius=r.min.distanceTo(r.max)/2,n.boundingSphere=o}function Cb(n,e,t){let i=e.attributes,r=[];function s(o,a){return t.getDependency("accessor",o).then(function(l){n.setAttribute(a,l)})}for(let o in i){let a=h0[o]||o.toLowerCase();a in n.attributes||r.push(s(i[o],a))}if(e.indices!==void 0&&!n.index){let o=t.getDependency("accessor",e.indices).then(function(a){n.setIndex(a)});r.push(o)}return mt.workingColorSpace!==mn&&"COLOR_0"in i&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${mt.workingColorSpace}" not supported.`),jr(n,e),ST(n,e,t),Promise.all(r).then(function(){return e.targets!==void 0?bT(n,e.targets,t):n})}function Ib(n,e,t,i){let r=new an;function s(d){let u=r.load("textures/"+d+".jpg");return u.wrapS=u.wrapT=jt,u.anisotropy=4,u}t.normalMap=s("wood_normal"),t.normalScale.setScalar(.68),t.roughnessMap=s("wood_rough"),t.bumpMap=null;let o=s("rock_ao");o.channel=0;let a=new Ot({vertexColors:!0,map:s("rock_diff"),normalMap:s("rock_nor_gl"),roughnessMap:s("rock_rough"),aoMap:o,aoMapIntensity:.86});a.map.colorSpace=ft;let l=new Ot({vertexColors:!0,roughness:.44}),c=new Ot({vertexColors:!0,roughness:1,bumpMap:a.map,bumpScale:.002});new jh().load("textures/workshop.glb",({scene:d})=>{if(i.aborted)return Kh(d);d.traverse(u=>{u instanceof it&&(u.material=u.name==="Gritstone"?a:u.name==="Clay"?l:c)}),n.add(d),e.visible=!1},void 0,()=>{i.aborted||console.warn("Workshop masonry unavailable, retaining iron hood")})}function Pb({box:n,cyl:e,piece:t,timber:i,metal:r,iron:s,beam:o,oak:a,brick:l,rand:c,software:d,lit:u,halo:h}){let f=Math.PI;for(let m of[-1,1]){for(let p of[-4.24,4.26])for(let v of[m*1.74,m*5]){let y=Math.abs(v)>3?-m:m;n(v+y*.54,2.85,p,.168,1.42,.156,i,o,.014,0,-y*.79),n(v,3.34,p,.154,.149,.39,i,a,.012);for(let b of[2.48,3.26])e(v,b,p,.027,.027,.29,i,a,f/2,0,9)}for(let p of[2])n(m*4.94,1.69,p,.185,3.39,.17,i,o,.012),n(m*4.51,2.82,p,.16,1.36,.14,i,o,.012,0,m*.78);for(let p=0;p<8;p++)n(m*(1.99+p*.178),1.21,4.47,.173,2.34,.081,i,p%3?o:a,.008);for(let p of[.42,1.98]){n(m*2.56,p,4.53,1.48,.104,.052,r,s,.009),e(m*1.82,p,4.52,.048,.048,.25);for(let v=0;v<6;v++)e(m*(1.99+.223*v),p,4.57,.023,.023,.036,r,8615015,f/2,0,8)}if(n(m*2.61,1.18,4.54,.124,1.86,.058,i,o,.009,0,-m*.72),m<0)for(let p of[1.08,2.96])n(3.36,p,-4.29,3.31,.155,.28,i,o,.013),n(5,p,-2.14,.28,.155,4.12,i,o,.013);n(3.33+m*.87,2.01,-4.29,.093,1.87,.14,i,o,.008),n(5,2.01,-2.12+m*.96,.13,1.87,.105,i,o,.009)}for(let m=0;m<17;m++){let p=1.92+m*.18;n(p,2.69,-4.26,.023,.48,.029,r,s,0,0,m%2?.39:-.39)}n(3.35,2.46,-4.29,3.28,.067,.13,i,o);for(let m of[1.52,2.12]){n(4.78,m,1.64,.42,.118,2.91,i,a,.012);for(let p of[.44,2.78])n(4.81,m-.18,p,.067,.41,.088,i,o,.007,0,-.81)}let g=new on(1.74,1.38,36,26),x=g.attributes.position;for(let m=0;m<x.count;m++){let p=x.getX(m),v=x.getY(m),y=Math.max(0,Math.abs(p)-.56);x.setXYZ(m,Math.sign(p)*(Math.min(.56,Math.abs(p))+.09*Math.sin(y*5))+.009*Math.cos(27*v),.74-y*.84+.015*Math.sin(21*p+2*Math.sin(v*5))+.007*Math.sin(39*v+5*p),-v+.022*Math.sin(9*p))}if(g.computeVertexNormals(),t(g,l,3625042,4.29,0,1.56),!d){for(let m of[-1,1]){let p=m*1.52,v=-2.04;for(let y=0;y<12;y++)t(new xn(.041,.009,5,12).scale(.78,1.55,1),r,s,p,3.17-y*.102,v,0,y%2?1.48:.14);t(new xn(.081,.014,7,18,4.85),r,s,p,1.905,v,0,.33,1.57)}for(let m of[-1,1]){for(let p=0;p<4;p++)n(4.11,.09+p*.119,2.9+m*.29,.92,.11,.04,i,o,.006),n(4.11+m*.44,.09+p*.119,2.9,.05,.11,.56,i,a,.006);for(let p of[-1,1]){n(4.11+m*.39,.27,2.9+p*.323,.076,.53,.038,i,a,.006);for(let v of[.09,.45])e(4.11+m*.39,v,2.9+p*.345,.014,.014,.014,r,s,f/2,0,7)}}for(let m=0;m<18;m++)t(new xn(.221+m*.003,.013,5,28),i,m%2?a:o,3.59,.027+m*.023,-3.45,f/2);for(let m=0;m<16;m++){let p=m*f/8;n(3.59+.25*Math.sin(p),.22,-3.45+.25*Math.cos(p),.016,.44,.019,i,a,0,p,0,.13)}for(let m of[3.92,4.05,4.17]){let p=.11+c()*.14;e(m,.94+p/2,-3.4,.033,.041,p,l,16505244),e(m,.965+p,-3.4,.001,.014,.057,u,16767107),h(m,.965+p,-3.4,.24,16758360,.46)}}}function Lb(n,e){let t={value:0};for(let[o,a]of[[2.18,.68],[3.26,1.37],[4.5,.72]]){let l=new it(new on(1,1),new Qt({side:Pt,transparent:!0,depthWrite:!1,blending:Rr,uniforms:{origin:{value:o},width:{value:a},time:t},vertexShader:`uniform float origin,width; varying vec2 v; varying float fade;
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
       }`}));l.frustumCulled=!1,n.add(l)}let i=new dt,r=new We(new Float32Array(72),3);i.setAttribute("position",r);let s=new $i(i,new Ci({size:.59,map:e,transparent:!0,opacity:.12,color:11773082,depthWrite:!1}));return s.frustumCulled=!1,n.add(s),o=>{t.value=o;for(let a=0;a<24;a++){let l=(o*.39+a*.618)%1;r.setXYZ(a,(1-l*.64)*.75*Math.sin(a*5)+.1*Math.sin(o+l*7),1.02+l*1.34,-3.08-.31*l)}r.needsUpdate=!0}}function Db({shadow:n,piece:e,software:t,box:i,cyl:r,timber:s,beam:o,oak:a,metal:l,iron:c,brick:d,brass:u,lump:h,rand:f}){let g=Math.PI;function x(p,v){n(p,v,3.6,1.95);for(let y of[-1,1]){for(let b of[-1,1])i(p+.96*y,.43,v+b*.31,.125,.86,.125,s,o,.01),n(p+.96*y,v+b*.31,.51,.51);i(p,.73,v+y*.32,2.16,.17,.09,s,o),i(p+.96*y,.28,v,.1,.12,.81)}for(let y of[-1,1]){i(p+.731*y,.52,v,.082,.76,.094,s,o,.009,0,y*.72);for(let b=-2;b<=2;b++)r(p+.96*y,.932,v+b*.193,.013,.014,.005,l,c,0,0,8)}i(p,.22,v,2.11,.1,.11);for(let y=-2;y<=2;y++)i(p,.87,v+y*.193,2.32,.125,.19,s,a,.009);for(let y of[-1,1])r(p+.96*y,.74,v+.38,.025,.025,.04,l,c,g/2)}function m(p,v,y=1){if(n(p,v,1.46*y,1.46*y),!t){for(let b=0;b<20;b++){let w=new hs;w.moveTo(.36,0),w.bezierCurveTo(.45,.28,.45,.64,.36,.92),w.lineTo(.336,.92),w.bezierCurveTo(.426,.64,.426,.28,.336,0),w.closePath();let A=w.getPoints(5).map(E=>E.multiplyScalar(y)),M=new wr(A,2,b*g/10,g/10-.006);e(M,s,[10777161,12158553,9856061,9066292,11631700][b%5],p,0,v)}for(let[b,w]of[[.09,.386],[.36,.428],[.57,.428],[.83,.386]]){r(p,b*y,v,(w+.011)*y,(w+.011)*y,.048*y,l,c,0,0,40);for(let A=0;A<10;A++)e(new eo(.014*y),l,8681063,p+y*(w+.01)*Math.cos(.628*A),b*y,v+y*(w+.01)*Math.sin(.628*A))}for(let b=-3;b<=3;b++)i(p+b*.095*y,.91*y,v,.093*y,.029*y,2*y*Math.sqrt(.335**2-(b*.095)**2),s,o,.004);return}r(p,.23*y,v,.434*y,.369*y,.46*y,s,o,0,0,14),r(p,.69*y,v,.37*y,.434*y,.46*y,s,a,0,0,14);for(let b of[.09,.36,.57,.84]){let w=(b>.2&&b<.7?.438:.398)*y;r(p,b*y,v,w,w,.062*y,l,c,0,0,14)}r(p,.923*y,v,.357*y,.357*y,.02,s,o)}x(-3.25,-3.65),x(3.25,-3.65),m(-4.45,-2.74),m(-4.34,-1.78,.84),x(3.73,2.9),i(3.73,.942,2.9,2.21,.014,.85,d,6104348);for(let p of[2.5,3.3])i(3.73,.952,p,2.2,.006,.014,l,u);for(let p of[1.52,2.12])i(4.99,p,1.63,.1,.125,2.95,s,o);i(-4.57,.87,.54,.78,.125,1.24,s,a);for(let p of[-4.83,-4.31])for(let v of[.04,1.05])i(p,.42,v,.09,.85,.09,s,o);i(-4.57,.65,.54,.75,.15,1.13,s,o);for(let p=0;p<4;p++)for(let v=0;v<5-p;v++){let y=-4.1+v*.19+p*.09,b=-3.53+f()*.15;r(y,1.02+p*.16,b,.097,.094,.67,s,o,g/2,0,9),r(y,1.02+p*.16,b+.338,.082,.082,.01,s,13345139,g/2,0,9)}for(let p of[-1,1])i(-2.76+p*.38,1.06,-3.61,.049,.26,.74),i(-2.76,1.06,-3.61+p*.36,.8,.26,.045);for(let p=0;p<35;p++)h(-3.03+f()*.54,1.19+f()*.1,-3.87+f()*.51,.104,.113,.098,d,f()<.5?3289907:6841185);for(let p=0;p<3;p++)i(-3.05,1.92+p*.33,-4.17,2.12,.137,.081,s,o);for(let p=0;p<7;p++){let v=-3.96+p*.282,y=1.95+f()*.25;r(v,y,-4.03,.022,.025,.7,s,a),i(v,y+.31,-4.03,.216,.131,.12,l,c,.015),r(v,2.25,-4.07,.015,.015,.19,l,u,g/2)}}function ar(n){return()=>(n=n*16807%2147483647,n/2147483647)}function Do(n,e,t){let i=document.createElement("canvas");i.width=n,i.height=e,t(i.getContext("2d"));let r=new Jn(i);return r.wrapS=r.wrapT=jt,r.anisotropy=4,r}function Nb(){let n=ar(321),e=Float32Array.from({length:65536},()=>n()-.5);function t(u,h,f){u*=f,h*=f;let g=Math.floor(u),x=Math.floor(h),m=g&f-1,p=g+1&f-1,v=(x&f-1)*256,y=(x+1&f-1)*256;return u-=g,h-=x,u=u*u*(3-2*u),h=h*h*(3-2*h),(e[m+v]*(1-u)+e[p+v]*u)*(1-h)+(e[m+y]*(1-u)+e[p+y]*u)*h}let i=Do(512,512,u=>{let h=u.createImageData(512,512);for(let f=0;f<512*512;f++){let g=f%512/512,x=(f>>9)/512,m=t(g,x,4)*.4+t(g,x,8)*.3+t(g,x,16)*.19,p=t(g,x,32)*.2+t(g,x,64)*.16+t(g,x,128)*.22,y=(.68+m+p+t(g,x,256)*.27+(n()-.5)*.27)*255;h.data.set([y,y,y,255],f*4)}u.putImageData(h,0,0);for(let f=0;f<3300;f++){u.strokeStyle=n()<.5?"#140d0744":"#fff5dc27",u.lineWidth=n()*1.4;let g=n()*512,x=n()*512;u.beginPath(),u.moveTo(g,x),u.lineTo(g+4*n(),x+(n()-.5)*3),u.stroke()}}),r=new Ot({roughness:.84,vertexColors:!0}),s=new Ot({map:i,bumpMap:i,bumpScale:.004,roughness:.92,vertexColors:!0}),o=new Ot({bumpMap:i,bumpScale:.0015,roughnessMap:i,roughness:.69,metalness:.74,vertexColors:!0}),a=new to({vertexColors:!0}),l=new gt({vertexColors:!0}),c=Do(128,128,u=>{let h=u.createRadialGradient(64,64,0,64,64,64);h.addColorStop(0,"#000f"),h.addColorStop(.46,"#000b"),h.addColorStop(1,"#0000"),u.fillStyle=h,u.fillRect(0,0,128,128)}),d=Do(128,128,u=>{let h=u.createRadialGradient(64,64,0,64,64,64);for(let[f,g]of[[0,1],[.12,.65],[.36,.21],[.66,.06],[1,0]])h.addColorStop(f,"rgba(255,255,255,"+g+")");u.fillStyle=h,u.fillRect(0,0,128,128)});return{timber:r,brick:s,metal:o,flat:a,lit:l,shade:c,glow:d}}function Bb(n,e,t,i){let r={value:0},s=new Qt({transparent:!0,depthWrite:!1,blending:Rr,side:Pt,uniforms:{time:r},vertexShader:"varying vec2 q;void main(){q=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 q;uniform float time;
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
 `});for(let o=0;o<3;o++){let a=new it(new on(1.65-o*.22,1.1-o*.23),s);a.position.set(e+.07*o,t+.55-o*.115,i+o*.19),a.rotation.y=(o-1)*.37,n.add(a)}return r}var Vc=[{form:"porch",x:-9.8,z:26,yaw:2.05,half:4.05,rise:.24},{form:"croft",x:23,z:4,yaw:-1.87,half:3.82,rise:.14},{form:"hall",x:-23,z:-.8,yaw:1.7,half:3.38,rise:.08},{form:"hall",x:9,z:-23,yaw:-.92,half:3.92,rise:.24},{form:"croft",x:18,z:-28,yaw:-.15,half:3.27,rise:0},{form:"croft",x:-28,z:15,yaw:1.22,half:3.55,rise:.04}];function Ub(n,e){let t=Math.hypot(n,e);return ln.smoothstep(t,13,32)*(1.15+.44*Math.sin(.31*n+.16*e)+.35*Math.cos(.33*e-.11*n))}function Wc(n,e){let t=Ub(n,e);for(let i of Vc){let r=(n-i.x)**2+(e-i.z)**2;r<49&&(t=ln.lerp(Ub(i.x,i.z),t,ln.smoothstep(r,16,49)))}return t}var m0=[[15,19,11.9,10,1],[19,22,8,-6,0],[24,26,12,9,0],[10,25,7.2,-6.2,1],[26,15,9.6,8,1],[30,19,6,4.6,0],[-16,-17,13,-11,1],[-22,-21,11,7,0],[-18,-25,8,7,1],[-12,-19,8,6,0],[-22,-10,8.1,7.7,1],[-14.5,16.2,10.8,-9.2,1],[-18,18.7,8,6,0],[-16.5,29,11,-8.2,0],[-22,31,11.7,11,1],[-5,34,6.3,4.8,1],[7.2,35,4.9,-3.8,0],[12.6,8.7,10.3,8,0],[26,-1,8,-7.2,1],[32,-3,12,8,0],[16,-13,10.9,9.1,1],[18,-11,7,-5,0],[32,-20,9,8,1],[2.6,-29,9.7,8.2,1],[-3.5,-16,7.7,5,0],[-13.7,4.5,9,7,0],[-29,4,10,9,1],[-35,10,7,-5,0]];function Fb(n,e){let t=ar(608);for(let{x:r,z:s,half:o,yaw:a}of Vc)e(r-1.25,s-.65,o*2+1.7,6.1,.48,5,-a),e(r,s,o*2+.54,4.85,.78,3,-a);let i=n.createRadialGradient(0,0,0,0,0,1);i.addColorStop(0,"rgba(0,0,0,.32)"),i.addColorStop(1,"rgba(0,0,0,0)"),n.fillStyle=i;for(let[r,s,o,a]of m0){e(r,s,1.35,.97,.66,5),e(r-o*.24,s-o*.13,o*.56,.32,.42,3,.5),e(r-o*.56,s-o*.28,Math.abs(a)*.8,Math.abs(a)*.48,.33,17,.45);for(let l=0;l<46;l++){let c=Math.sqrt(t())*a*.45,d=t()*Math.PI*2;n.save(),n.translate(r-o*.67+c*Math.cos(d),s-o*.19+c*.7*Math.sin(d)),n.scale(.7+t(),.4+t()),n.fillRect(-1,-1,2,2),n.restore()}}}function TT(n){let e=new an().load("textures/vale.png");e.colorSpace=ft;let t=new gt({map:e,side:vn,fog:!1});t.onBeforeCompile=r=>{r.fragmentShader=r.fragmentShader.replace("#include <map_fragment>",`
      vec2 p = vec2((1.-vMapUv.x)*.89, .39 + (vMapUv.y-.5)*3.95);
      vec3 field = texture2D(map,p).rgb;
      vec3 end = texture2D(map,p+vec2(.89,0.)).rgb;
      field = mix(end,field,smoothstep(0.,.11,p.x));
      vec3 blue = mix(vec3(.61,.72,.83),vec3(.23,.39,.62),smoothstep(.56,.9,vMapUv.y));
      field = field*vec3(1.13,1.17,1.23) + vec3(.035,.044,.052);
      field = mix(vec3(.244,.209,.13),field,smoothstep(.368,.434,p.y));
      diffuseColor.rgb = mix(field,blue,smoothstep(.58,1.,p.y));
    `)};let i=new Vn(56,48,32,.78*Math.PI,Math.PI);for(let r of[0,Math.PI]){let s=new it(i,t);s.rotation.y=r,s.position.set(0,1.59,4),s.renderOrder=12,n.add(s)}}function Ob(n,e){TT(n);let t=ar(716),i=[],r=[],s=[],o=[];function a(m,p,v,y,b,w,A,M,E,T,_,R){let I=y<2,k=new qe(w).multiplyScalar(R),N=Math.cos(b),U=-Math.sin(b),H=i.length/3,B=I?3:1;for(let P=0;P<=B;P++){let F=P/B,X=v*(F-(_-A)/(E-A)),q=m+X*N,J=p+X*U,ie=I&&(P===0||P===B),W=Wc(q,J)-(I?y*.18:.23);for(let G of ie?[.18]:[0,1]){let ne=G?1:I?.89:.42;i.push(q,W+G*y,J),r.push(k.r*ne,k.g*ne,k.b*ne,ie?0:I&&!G?.17:1),s.push((A+F*(E-A))/1536,1-(T+G*(M-T))/1024)}}I?o.push(H,H+1,H+2,H+1,H+3,H+4,H+1,H+4,H+2,H+3,H+5,H+4):o.push(H,H+2,H+3,H,H+3,H+1)}for(let[m,p,v,y,b]of m0){let w=Math.atan2(-m,5-p),A=t()>.5?16773086:15201260;b?a(m,p,y,v,w,A,740,0,1535,834,1075,1.25):a(m,p,y,v,w,A,0,0,729,834,365,.94)}let l=o.length;function c(m,p,v,y,b){let w=t()*1060;v*=1-.9*ln.smoothstep(e(m,p),.02,.51),a(m,p,v*(2.5+t()),v,y,12636066,w,848,w+440,1015,w+220,b)}function d(m,p,v,y,b){for(let w=0;w<y;w++){let A=t()*Math.PI*2,M=t()*v;c(m+Math.cos(A)*M,p+Math.sin(A)*M,b*(.46+t()*.64),Math.atan2(-m,5-p)+Math.sin(A)*.9,.78+t()*.6)}}for(let[m,p]of m0)d(m,p,2.4,17,.74);for(let{x:m,z:p,half:v,yaw:y}of Vc)for(let b of[-1,1])for(let w=0;w<46;w++){let A=w<16,M=A?b*(v+.16+t()*.55):(t()*2-1)*(v+.5),E=A?t()*5-2.5:b*(2.25+t()*.72);!A&&b===1&&Math.abs(M)<1.15||c(m+M*Math.cos(y)+E*Math.sin(y),p-M*Math.sin(y)+E*Math.cos(y),.38+t()*.64,y+(A?Math.PI/2:0)+t()-.5,.4+t()*.46)}for(let m=0;m<230;m++){let p=t()*Math.PI*2,v=30+t()*9;d(Math.cos(p)*v,Math.sin(p)*v,3.3,6,.78+t()*.72)}for(let m=0;m<115;m++){let p=t()*44-22,v=t()*41-19;Math.abs(p)<11&&v<13&&v>-10||d(p,v,2.5,10,.47+t()*.33)}for(let[m,p]of[[16,30],[11,33],[20,29],[-14,28],[-22,21],[9,20]])d(m,p,5.6,28,1.08);for(let[m,p]of[[5,14],[6,18],[10,14],[-4,15],[-7,18],[-10,14],[2,12],[-1,12],[9,7],[-10,8],[13,3],[-13,10]])d(m,p,2.7,20,.56);let u=new dt;u.setAttribute("position",new We(i,3)),u.setAttribute("color",new We(r,4)),u.setAttribute("uv",new We(s,2)),u.setIndex(o);let h=new an().load("textures/meadow.webp");h.colorSpace=ft;let f=new gt({map:h,vertexColors:!0,side:Pt,alphaTest:.37}),g=new gt({map:h,vertexColors:!0,side:Pt,transparent:!0,opacity:.91,forceSinglePass:!0,depthWrite:!1});u.addGroup(0,l,0),u.addGroup(l,o.length-l,1);let x=new it(u,[f,g]);x.renderOrder=9,n.add(x)}var AT=[[[0,2],[0,4.3],[-.28,7],[.76,11.56],[1.97,15.4],[.92,18.8],[-2.4,23.3],[-2.7,26],[.9,30],[3,34]],[[1.97,15.4],[4.7,16.9],[9,16.1],[15,12.8],[17.3,8],[16.6,3.9],[12.7,-1.9],[10,-5.4],[10.9,-11],[11.5,-14.9],[8.1,-16.4],[4.8,-19.5],[-2,-22.5],[-6.8,-30],[-8,-34]],[[.92,18.8],[-3.5,20.5],[-9,19.4],[-12,16],[-17.4,11.8],[-18.5,5.7],[-17.2,-.7],[-13,-5.7],[-8,-10],[-5,-14],[-6,-20]]],ET=[[[-2.4,23.3],[-4.8,23.7],[-7.1,24.6]],[[16.6,3.9],[18.8,3.6],[20.9,3.4]],[[-17.2,-.7],[-19,.1],[-20.9,-1]],[[4.8,-19.5],[6,-20.1],[7.3,-21.7]],[[-6,-20],[-4.6,-21.8],[-2,-22.5]],[[10,-5.4],[7.4,-5.85],[3,-5.83]],[[11.5,-14.9],[16.5,-21.6],[17.7,-25.6]],[[-17.4,11.8],[-22,12.9],[-25.3,16]]];function RT(n){return new Yi(n.map(([e,t])=>new z(e,0,t)))}function zb(n,e){let t=RT(n),i=new Path2D,r=new Path2D,s=t.getSpacedPoints(Math.ceil(t.getLength()*5));for(let o of e?[0,-.76,.76]:[0]){let a=o?r:i;s.forEach(({x:l,z:c},d)=>{let u=s[Math.max(0,d-1)],h=s[Math.min(d+1,s.length-1)],f=h.x-u.x,g=h.z-u.z,x=o*(1+.037*Math.sin(d*.31))/Math.hypot(f,g);d===0?a.moveTo(l+x*g,c-x*f):a.lineTo(l+x*g,c-x*f)})}return{centre:i,tracks:r}}function Hb(n){n.save(),n.globalCompositeOperation="multiply",n.fillStyle="#f00",n.fillRect(-32,-32,64,64),n.globalCompositeOperation="lighter",n.lineJoin=n.lineCap="round";function e(t,i,r){n.strokeStyle=r;for(let s of i)n.lineWidth=s,n.stroke(t)}for(let t of AT){let{centre:i,tracks:r}=zb(t,!0);e(i,[3.84,3.35,2.92,2.46],"#002000"),e(r,[1.56,1.07,.71,.42],"#001f00"),e(r,[.73,.51,.37,.28,.21,.14,.08],"#000024")}for(let t of ET)e(zb(t,!1).centre,[1.71,1.33,1.07,.77,.54],"#002b00");n.restore()}function Gb(n){let{width:e,height:t}=n,{data:i}=n.getContext("2d").getImageData(0,0,e,t);return(r,s)=>{let o=Math.floor((.5+r/64)*e),a=Math.floor((.5+s/64)*t);return o<0||o>=e||a<0||a>=t?0:i[(a*e+o)*4+2]/255}}function Vb(){let n=ar(381);return Do(384,384,e=>{e.fillStyle="#423930",e.fillRect(0,0,384,384);for(let t=0;t<12;t++)for(let i=0;i<16;i++){let r=i*24+t%2*12,s=.64+n()*.48,o=Math.floor(n()*3);for(let a of[r,r-384]){if(a+24<0)continue;let l=t*32,c=e.createLinearGradient(0,l,0,l+32);c.addColorStop(0,"#5b5144"),c.addColorStop(.16,"#998f7f"),c.addColorStop(.93,"#d3caba"),c.addColorStop(1,"#fdf0d5"),e.fillStyle=c,e.globalAlpha=Math.min(1,s),e.fillRect(a,l,22,32-o),e.globalAlpha=1;for(let d=0;d<9;d++)e.fillStyle=d%3?"#45352c30":"#fff7dd2c",e.fillRect(a+Math.floor(n()*21),l+n()*6,1+n(),12+n()*14)}}})}function Wb(n,e,t){let{x:i,z:r,yaw:s,half:o,rise:a,form:l}=n,c=l==="hall",d=l==="croft",u=Wc(i,r),h=9006934,f=6507322,g=2.15,x=(d?2.23:2.36)+a,m=x+(c?3.32:d?2.15:2.82),p=(m-x+.23)/(g+.42),v=0,y=1,b=2,w=3,A=4,M=5;function E(B,P=new z(i,u,r)){let F=Math.sin(B),X=Math.cos(B);return(q,J,ie)=>new z(P.x+X*q+F*ie,P.y+J,P.z-F*q+X*ie)}function T(B,P,F,X,q,J,ie,W,G=1){e(ie,W,B(P,X,J),B(F,X,J),B(F,q,J),B(P,q,J),(F-P)*.57,(q-X)*.53,G)}function _(B,P,F,X,q,J){let ie=2*Math.ceil(P/.22),W=G=>q-J*Math.abs(G)-.025;for(let G=0;G<ie;G++){let ne=P*(2*G/ie-1),ee=P*(2*(G+1)/ie-1);e(v,12426099,B(ne,X,F),B(ee,X,F),B(ee,W(ee),F),B(ne,W(ne),F),.14,1,.56)}t(B(-P,X,F),B(P,X,F),.105,f,4)}function R(B,P,F,X,q){for(let J of[-1,1]){let ie=B(-P*J,X,F*J),W=B(P*J,X,F*J),G=B(P*J,q,0),ne=B(-P*J,q,0);if(c){let ee=new z(0,.24,0),ge=ie.clone().add(ee),Re=W.clone().add(ee),_e=G.clone().add(ee),Ce=ne.clone().add(ee);e(b,11771255,ge,Re,_e,Ce,P*.76,1.23,1.16),e(v,3548694,ne,G,W,ie,P,1.23),e(b,9532230,ie,W,Re,ge,P*.9,.13),e(b,9202489,W,G,_e,Re,1.6,.1),e(b,9202489,ne,ie,ge,Ce,1.6,.1),J===1&&t(_e,Ce,.19,9795657,6);for(let Ae=-4;Ae<=4;Ae++)t(B(P*Ae/4.3,q+.48,-J*.15),B(P*Ae/4.3,q-.41,J*.58),.055,f,4)}else e(M,d?8881272:12039337,ie,W,G,ne,P*.65,ie.distanceTo(ne)*.28,1.25);t(ie,W,.107,f,4),t(W,G,.098,h,5),t(ne,ie,.098,h,5)}t(B(-P-.06,q,0),B(P+.06,q,0),.13,9798772,6)}function I(B,P,F){T(B,P-.58,P+.58,.62,2.03,F+.055,v,f),T(B,P-.46,P+.46,.78,1.91,F+.09,A,4477019,.55);for(let X=-1;X<=1;X++)t(B(P+X*.24,.77,F+.12),B(P+X*.24,1.93,F+.12),.025,h,4);for(let X of[.72,1.32,1.96])t(B(P-.57,X,F+.13),B(P+.57,X,F+.13),X===1.32?.044:.068,h,4)}let k=E(s);for(let B=0;B<4;B++){let P=E(s+B*Math.PI/2),F=B%2===1,X=F?g:o,q=F?o:g;if(T(P,-X,X,-.74,.39,q,w,7892063),T(P,-X,X,.39,F?x:m-p*g-.027,q,c||d?y:w,c?14860943:d?16313040:11434077,.44),c)for(let J of[-1,1])t(P(J*X,.47,q+.07),P(J*(X-.81),x-.16,q+.07),.074,f,4);for(let J of[.36,x-.07])t(P(-X,J,q+.035),P(X,J,q+.035),.105,h,4);for(let J of F?[-X,X]:[-X,-X*.39,X*.39,X])t(P(J,-.09,q+.035),P(J,x+.04,q+.035),.119,h,4);if(F){if(_(P,g,q,x,m,p),d||I(P,0,q),c){t(P(0,x,q+.04),P(0,m,q+.04),.11,f,4);continue}let J=P(0,m-1.16,q+.045),ie=W=>P(.31*Math.cos(W*Math.PI/6),m-1.16+.31*Math.sin(W*Math.PI/6),q+.045);for(let W=0;W<12;W++){let G=ie(W),ne=ie(W+1);e(A,3156259,J,G,ne,ne),t(G,ne,.032,f,4)}}else{for(let J of d?[1]:[-1,1])I(P,J*X*.66,q);if(d)for(let J of[-1,1]){let ie=X*.66+J*.8;T(P,ie-.19,ie+.19,.69,1.98,q+.09,v,7043424)}}}R(k,o+.35,g+.42,x-.23,m);let N=.92,U=g+(l==="porch"?.87:.04);if(l==="porch"){_(k,N,U,2.15,3.34,(3.34-2.12)/1.06);for(let B of[-1,1]){let P=E(s+B*Math.PI/2,k(0,0,g+.435));T(P,-.435,.435,-.22,2.25,N,v,h,.62),t(k(B*N,-.2,U),k(B*N,2.18,U),.1,h,5)}R(E(s+Math.PI/2,k(0,0,g+.05)),1.24,1.06,2.12,3.34),T(k,-N,N,-.18,2.15,U,v,9864302)}else{for(let B of[-1,1])t(k(B*.69,-.08,U+.02),k(B*.69,2.17,U+.02),.092,h,4);if(t(k(-.83,2.08,U+.04),k(.83,2.08,U+.04),.12,f,4),d){e(M,8945779,k(-1,2.08,U+.78),k(1,2.08,U+.78),k(1,2.48,g),k(-1,2.48,g),.7,.28);for(let B of[-1,1])t(k(B*.74,1.55,U),k(B*.74,2.08,U+.65),.07,f,4)}}T(k,-.62,.62,0,2.08,U+.032,A,3746079);for(let B=0;B<6;B++)T(k,-.54+B*.18,-.37+B*.18,0,1.99,U+.064,v,10652529,.72);for(let B of[.38,1.59])t(k(-.54,B,U+.09),k(.52,B,U+.09),.047,f,4);if(d)return;let H=k(o*(c?.64:-.53),m+(c?.8:.56),-.26);for(let B=0;B<4;B++){let P=E(s+B*Math.PI/2,H);T(P,-.245,.245,-1.7,0,.245,w,8741194,.69),T(P,-.31,.31,-.09,.09,.31,w,5654588)}return H}function qb(n,e,t,i){let r=ar(117),s=Math.PI*2,o=Math.PI,a=Do(1024,1024,M=>{M.fillStyle="#fff",M.fillRect(0,0,1024,1024),M.translate(512,512),M.scale(16,16);function E(T,_,R,I,k,N,U=0){M.save(),M.translate(T,_),M.rotate(U),M.filter="blur("+N+"px)",M.fillStyle="rgba(0,0,0,"+k+")",M.fillRect(-R/2,-I/2,R,I),M.restore()}E(0,1,10.7,10,.42,5),E(-1.32,2.83,10.7,8.6,.38,2);for(let T of[-4.8,-1.68,1.68,4.8])E(T-.51,5.52,.22,3.35,.52,1,.38);for(let T of[-1,1])E(T*3.13-.22,4.74,3.6,.93,.61,2),E(T*7.58,7.86,.63,7,.72,3),E(T*4.92,0,.68,9,.62,4);E(4.04,7.58,2.34,2.62,.65,4,-.38),E(4.38,7.1,2.2,1.22,.83,4,-.36),E(0,11.8,16,.81,.76,3),Fb(M,E);for(let T=0;T<550;T++){let _=r()*26-13,R=r()*27-13;Math.abs(_)<5||Math.abs(_)<7&&R>6||(M.fillStyle="rgba(0,0,0,.12)",M.beginPath(),M.ellipse(_,R,r()*.88,r()*.4,0,0,s),M.fill())}Hb(M)}),l=Gb(a.image);Ob(n,l);let c=Vb();i&&(a.anisotropy=c.anisotropy=1);let d=[e("rough_woodDiffuse"),e("plastered_wall_03Diffuse"),e("reed_roof_04Diffuse"),e("old_stone_wallDiffuse"),null,c],u=d.map(()=>({p:[],uv:[],c:[]})),h=z,f=new h(.56,.79,.24).normalize(),g=new h,x=0;function m(M,E,T){return new h(M*Math.cos(x)+T*Math.sin(x)+g.x,E,-M*Math.sin(x)+T*Math.cos(x)+g.z)}function p(M,E,T,_,R,I,k=1,N=1,U=1){let H=u[M],B=new h().crossVectors(_.clone().sub(T),I.clone().sub(T)).normalize(),P=.24+.92*Math.max(0,B.dot(f))+.1*B.y,F=new qe(E).multiplyScalar(P*(M===2?1:.81+r()*.32)),X=r()*.8;for(let q of R===I?[0,1,2]:[0,1,2,0,2,3]){let J=[T,_,R,I][q],ie=(q>1?U:1)*(.6+.4*Math.min(1,Math.max(0,J.y*3)));H.p.push(J.x,J.y,J.z),H.uv.push(X+(q===1||q===2?k:0),q>1?N:0),H.c.push(F.r*ie,F.g*ie,F.b*ie)}}function v(M,E,T,_,R=5,I=!1){let k=E.clone().sub(M).normalize(),N=new h().crossVectors(k,Math.abs(k.y)>.92?new h(0,0,1):new h(0,1,0)).normalize(),U=new h().crossVectors(k,N),H=F=>N.clone().multiplyScalar(T*Math.cos(s*F/R)).addScaledVector(U,T*Math.sin(s*F/R));for(let F=0;F<R;F++){let X=H(F),q=H(F+1);p(0,_,M.clone().add(X),M.clone().add(q),E.clone().add(q),E.clone().add(X),T*2.5,M.distanceTo(E)*.86)}if(!I)return;let B=u[0],P=new qe(_).multiplyScalar(.92);for(let F=1;F<R-1;F++)for(let X of[0,F,F+1]){let q=H(X);B.p.push(E.x+q.x,E.y+q.y,E.z+q.z),B.uv.push(.5+q.dot(N),.5+q.dot(U)),B.c.push(P.r,P.g,P.b)}}function y(M,E,T,_,R=1){g.set(M,0,E),x=_;let I=Math.round(T/.51),k=T/I;for(let N=0;N<=I;N++){let U=N===0||N===I,H=R+.065+r()*.17,B=m(N*k,-.08,0),P=m(N*k+r()*.13-.065,H,r()*.04);v(B,P,U?.085:.043,9860183,5,!0),v(P,P.clone().add(new h(.008,.05,0)),U?.066:.031,12231556,5,!0)}for(let N=0;N<Math.floor(R/.065);N++){let U;for(let H=0;H<=I*2;H++){let B=m(H*k/2,.044+N*.065+.021*Math.sin(H*.7+N*.26)+r()*.012,.069*Math.cos(H*o/2+N*o)+r()*.015);U&&v(U,B,.026+r()*.012,[11242086,9728341,7691850,10389102][N%4],4),U=B}}}y(-5,4.29,3.52,0,1.13),y(1.48,4.29,3.52,0,1.13),y(-7.6,4.31,2.6,0),y(5,4.31,2.6,0),y(7.6,4.3,7.26,-o/2,.86),y(-7.6,4.3,7.26,-o/2,.86),y(-7.6,11.56,6.86,0,.89),y(2.26,11.56,5.34,0,.89),g.set(.76,0,11.56),x=0;for(let M of[-1,1]){let E=1.48*M;v(m(E,-.06,0),m(E,1.18,0),.116,7689017,6),v(m(E,1.16,0),m(E,1.23,0),.127,5458242,6,!0),v(m(0,.15,.04),m(E,.88,.04),.057,9794124,4);for(let T of[.19,.54,.87])v(m(-.02*M,T,0),m(E,T,0),.087,10058069,4),v(m(E*.82,T,-.048),m(E,T,-.048),.064,4867130,4)}v(m(0,.08,0),m(0,.99,0),.073,8805696,5,!0),y(5.08,-4.22,4.27,-o/2,.86),y(-1,-7.2,9,0,.83);let b=Vc.map(M=>Wb(M,p,v)).filter(M=>M!==void 0);g.set(0,0,0),x=0;for(let M=0;M<42;M++){let E=-5.46+M*.26,T=3.86+.037*Math.cos(M*.81);p(2,10453843,m(E,T,5.22),m(E+.27,T,5.22),m(E+.27,4.31,5.11),m(E,4.31,5.11),.147,.34);for(let _=0;_<13;_++){let R=E+r()*.26,I=m(R,T-.043-r()*.185,5.244);p(4,8874045,I,I,m(R+.026,T+.05,5.23),m(R,T+.05,5.23))}}g.set(4.46,0,7.07),x=-.36;for(let M of[-1,1]){let E=M*.91,T=m(E,.62,0);for(let _=0;_<24;_++){let R=(I,k)=>m(E,.62+k*Math.cos(I*s/24),k*Math.sin(I*s/24));v(R(_,.574),R(_+1,.574),.058,9069115),v(R(_,.624),R(_+1,.624),.017,3683638),_%2===0&&v(T,R(_,.57),.034,11371090)}v(m(E-.19,.62,0),m(E+.19,.62,0),.12,8872003,8),v(m(E*.66,.68,-1.01),m(E*.66,.147,2.19),.057,7360822);for(let _=0;_<5;_++){let R=.64+.133*_,I=M*(.538+_*.048);p(0,9596753,m(I,R,-.92),m(I,R,1.05),m(I+M*.04,R+.113,1.05),m(I+M*.04,R+.113,-.92),.88,.09),_<4&&p(0,9596494,m(-.565,R,M*.928),m(.565,R,M*.928),m(.62,R+.116,M*.928),m(-.62,R+.116,M*.928),.8,.08)}for(let _ of[-.79,.79])v(m(.5*M,.53,_),m(.778*M,1.4,_),.046,7624254)}p(0,7951667,m(-.57,.61,-1),m(-.57,.61,1),m(.57,.61,1),m(.57,.61,-1)),v(m(-.94,.62,0),m(.94,.62,0),.082,5388072);for(let M=0;M<5900;M++){let E=r()*28-14,T=r()*26-13;if(!(Math.abs(E)>8.8||T<-8||T>12.8||Math.abs(E)<5.28&&T<4.21&&T>-4.83)&&(Math.abs(T-4.48)<.63&&Math.abs(E)>1.58||Math.abs(Math.abs(E)-7.6)<.57||Math.abs(T-11.56)<.81||Math.abs(E)>8||T<-6.8||T>11.2||T>5&&Math.abs(E)>3.4&&r()<.24)){if(l(E+.08,T+.08)>.13)continue;let _=.06+r()**2*.32;for(let R=0;R<8;R++){let I=new h(E+r()*.16,-.01,T+r()*.17),k=I.clone().add(new h(.016+r()*.017,0,.014)),N=I.clone().add(new h(r()*.38-.14,_*(.54+r()*.78),r()*.27-.11));p(4,[7694389,7629108,10454337,6314029][R%4],I,k,N,N,1,1,2.05)}}}let w=e("brown_mud_02Diffuse");u.forEach((M,E)=>{let T=new dt;for(let[R,I,k]of[["position",M.p,3],["color",M.c,3],["uv",M.uv,2]])T.setAttribute(R,new We(I,k));let _=new gt({vertexColors:!0,map:d[E],side:Pt});d[E]&&(_.customProgramCacheKey=()=>"weather"+E,_.onBeforeCompile=R=>{R.uniforms.grit={value:w},R.vertexShader=`varying vec3 wPos;
`+R.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
wPos=position;`),R.fragmentShader=`uniform sampler2D grit;varying vec3 wPos;
`+R.fragmentShader.replace("#include <color_fragment>",`
 #include <color_fragment>
 vec2 p=vec2(wPos.x+.73*wPos.z,wPos.y+.12*wPos.z);
 float stain=texture2D(grit,p*.31).r;
 float speck=texture2D(grit,p*1.47).r;
 float foot=smoothstep(0.,.8,wPos.y+stain*.68);
 diffuseColor.rgb*=clamp(.54+1.35*stain+.75*speck,.53,1.66)*mix(.38,1.,foot);
 ${E===5?"diffuseColor.rgb*=gl_FrontFacing ? clamp(.39+stain*1.8+speck,.58,1.4) : .16;":""}
 ${E===3?"diffuseColor.rgb*=clamp(.24+2.6*stain+1.65*speck,.52,1.74);":""}
 ${E===2?"diffuseColor.rgb*=clamp(.04+1.74*stain+1.49*speck,.4,1.42);":""}
 ${E===1?"diffuseColor.rgb*=.67+.44*smoothstep(.02,.83,sin(wPos.y*1.64+stain*1.13));":""}
 `)}),n.add(new it(T,_))});let A=b.flatMap((M,E)=>Array.from({length:6},(T,_)=>{let R=new Ks(new ds({map:t,transparent:!0,depthWrite:!1,color:12695461}));return n.add(R),{p:M,k:E,i:_,o:R}}));return{shade:a,update(M){for(let{p:E,k:T,i:_,o:R}of A){let I=(_/6+M*.095+T*.13)%1;R.position.set(E.x-I*I*1.75+Math.sin(_+M)*.09,E.y+I*3.1,E.z+.11*Math.cos(_*M)),R.scale.setScalar(.86+3.61*I),R.material.opacity=.65*(1-I)}}}}function Xb({scene:n,software:e,timber:t,glow:i,rand:r,box:s,flat:o,lump:a,brick:l}){let c=Math.PI,d=new an;function u(A){let M=d.load("textures/"+A+".jpg");return M.wrapS=M.wrapT=jt,M.anisotropy=e?1:6,M}t.map=u("rough_woodDiffuse"),t.bumpMap=t.map,t.bumpScale=.003;let h=new Ot({roughness:.94,map:u("old_stone_wallDiffuse"),vertexColors:!0});h.bumpMap=h.map,h.bumpScale=.009;let f=qb(n,u,i,e),g=u("brown_mud_02Diffuse"),x=u("sparse_grassDiffuse");g.colorSpace=x.colorSpace=ft;let m=u("dirt_floorDiffuse"),p=u("dirt_floornor_gl");m.colorSpace=ft,m.repeat.set(13,13),p.repeat.copy(m.repeat);let v=CT(r),y=new gt({vertexColors:!0,map:m}),b={value:1};y.onBeforeCompile=A=>{A.uniforms.hearthLight=b,A.uniforms.grain={value:p},A.uniforms.sod={value:x},A.uniforms.mud={value:g},A.uniforms.ao={value:f.shade},A.fragmentShader=`uniform float hearthLight; uniform sampler2D grain,mud,sod,ao;
`+A.fragmentShader.replace("#include <map_fragment>",`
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
 `)};let w=new it(v,y);w.renderOrder=4,n.add(w);for(let A=0;A<780;A++){let M=r()*10-5,E=r()*8.7-4.35;if(!(Math.abs(M)<2.8&&Math.abs(E)<2.8&&r()<.88))if(r()<.48)s(M,.006,E,.005+r()*.008,.004,.06+r()*.18,o,r()<.5?11635530:8480311,0,r()*c);else{let T=.009+r()**3*.055;a(M,.003,E,T,T*.45,T*.71,l,r()<.65?6837056:3156261)}}return{yard:f,rubble:h,hearthLight:b}}function CT(n){let e=new on(64,64,144,144);e.rotateX(-Math.PI/2);let t=e.attributes.position,i=[],r=s=>s+Math.sign(s)*(Math.max(0,Math.abs(s)-16)/16)**2*18;for(let s=0;s<t.count;s++){let o=r(t.getX(s)),a=r(t.getZ(s));t.setX(s,o),t.setZ(s,a),e.attributes.uv.setXY(s,.5+o/64,.5-a/64);let l=Math.max(Math.min((o-1.75)*2,(-a-3.6)*1.1),Math.min((o-4)*1.2,(-a+.42)*2)),c=ln.smoothstep(Math.max(l,a-3.9,Math.abs(o)-5,-a-4),-1.25,1.25),d=Math.exp(-.83*o*o-.52*(a+2.48)**2),u=.64+.16*Math.sin(3*o+a)*Math.cos(2*a)+n()*.16-d*.42,h=Math.exp(-.44*o*o-.46*(a+2.74)**2);i.push(u*(.169+c*.59)+h*.74,u*(.146+c*.66)+h*.22,u*(.133+c*.71)+h*.06),t.setY(s,Wc(o,a)-.006+n()*.009+c*.004*Math.sin(4*a+o))}return e.computeVertexNormals(),e.setAttribute("color",new We(i,3)),e}var qc=new z;function yi(n,e,t,i,r,s){let o=2*Math.PI*r/4,a=Math.max(s-2*r,0),l=Math.PI/4;qc.copy(e),qc[i]=0,qc.normalize();let c=.5*o/(o+a),d=1-qc.angleTo(n)/l;return Math.sign(qc[t])===1?d*c:a/(o+a)+c+c*(1-d)}var Qh=class extends gn{constructor(e=1,t=1,i=1,r=2,s=.1){if(r=r*2+1,s=Math.min(e/2,t/2,i/2,s),super(1,1,1,r,r,r),r===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let a=new z,l=new z,c=new z(e,t,i).divideScalar(2).subScalar(s),d=this.attributes.position.array,u=this.attributes.normal.array,h=this.attributes.uv.array,f=d.length/6,g=new z,x=.5/r;for(let m=0,p=0;m<d.length;m+=3,p+=2)switch(a.fromArray(d,m),l.copy(a),l.x-=Math.sign(l.x)*x,l.y-=Math.sign(l.y)*x,l.z-=Math.sign(l.z)*x,l.normalize(),d[m+0]=c.x*Math.sign(a.x)+l.x*s,d[m+1]=c.y*Math.sign(a.y)+l.y*s,d[m+2]=c.z*Math.sign(a.z)+l.z*s,u[m+0]=l.x,u[m+1]=l.y,u[m+2]=l.z,Math.floor(m/f)){case 0:g.set(1,0,0),h[p+0]=yi(g,l,"z","y",s,i),h[p+1]=1-yi(g,l,"y","z",s,t);break;case 1:g.set(-1,0,0),h[p+0]=1-yi(g,l,"z","y",s,i),h[p+1]=1-yi(g,l,"y","z",s,t);break;case 2:g.set(0,1,0),h[p+0]=1-yi(g,l,"x","z",s,e),h[p+1]=yi(g,l,"z","x",s,i);break;case 3:g.set(0,-1,0),h[p+0]=1-yi(g,l,"x","z",s,e),h[p+1]=1-yi(g,l,"z","x",s,i);break;case 4:g.set(0,0,1),h[p+0]=1-yi(g,l,"x","y",s,e),h[p+1]=1-yi(g,l,"y","x",s,t);break;case 5:g.set(0,0,-1),h[p+0]=yi(g,l,"x","y",s,e),h[p+1]=1-yi(g,l,"y","x",s,t);break}}};function $b({scene:n,fallback:e,hoodIron:t,software:i,piece:r,metal:s,iron:o,cyl:a,lit:l,box:c,halo:d,light:u,batches:h,streetStone:f,streetWood:g}){let x=Math.PI,m=z;function p(b,w,A){for(let M=w+.23;M<3.42;M+=.114)r(new xn(.047,.009,5,10).scale(.73,1.6,1),s,o,b,M,A,0,M%.228<.114?0:x/2);a(b,w,A,.106,.106,.298,l,16763498);for(let M=0;M<6;M++)c(b+.112*Math.sin(M*x/3),w,A+.112*Math.cos(M*x/3),.018,.341,.018,s);a(b,w+.205,A,.052,.175,.131),a(b,w-.167,A,.142,.119,.058),d(b,w,A,.99,16755277,.53),u(b,w,A,16753232,1.64,4)}p(-2.33,2.34,-2.96),p(-1.87,2.54,3.26),n.add(new Zl(12179455,14194018,.46)),u(3.59,2.2,-4.75,12902911,10.8,7),u(5.46,2.51,-1.18,12902911,9.8,7),u(0,2.24,5.43,16772559,17,7),u(-1.4,2.7,.7,16758132,1.32,4.8);let v=n.children.filter(b=>b.isPointLight),y={value:0};for(let[b,w]of h){let A=Zh(w);if(b===f||b===g){let{position:T,normal:_,color:R}=A.attributes;for(let I=0;I<T.count;I++){let k=.46+.35*Math.min(1,T.getY(I)*.52)+.16*_.getZ(I)+.19*_.getY(I);R.setXYZ(I,k*R.getX(I),k*R.getY(I),k*R.getZ(I))}}w.forEach(T=>T.dispose());let M=b;if(i&&!b.isMeshBasicMaterial){let{position:T,normal:_,color:R}=A.attributes,I=new m,k=new m,N=new m;for(let U=0;U<T.count;U++){I.fromBufferAttribute(T,U),k.fromBufferAttribute(_,U);let H=.078+.004*k.y,B=.073+.035*k.y,P=.079+.057*k.y;for(let F of v){N.subVectors(F.position,I);let X=N.length();if(X>=F.distance)continue;let q=Math.max(0,k.dot(N)/X),J=F.intensity*q*(1-(X/F.distance)**4)**2/(x*Math.max(.05,X**1.65));H+=F.color.r*J,B+=F.color.g*J,P+=F.color.b*J}R.setXYZ(U,H*R.getX(U),B*R.getY(U),P*R.getZ(U))}b.map&&(b.map.anisotropy=1),M=new gt({map:b.map,vertexColors:!0})}i&&!b.isMeshBasicMaterial&&(M.onBeforeCompile=T=>{T.uniforms.pulse=y,T.vertexShader=`uniform float pulse;
`+T.vertexShader.replace("#include <color_vertex>",`
          #include <color_vertex>
          vec3 hearth = position - vec3(0.,1.26,-2.78);
          vColor.rgb *= 1. + pulse * exp(-.32*dot(hearth,hearth));`)}),(b===t?e:n).add(new it(A,M))}return y}function Gi(n,e,t,i=0,r=0,s=0){let o=new it(e,t);return o.position.set(i,r,s),n.add(o),o}var No=n=>new Ot({color:n,roughness:.85}),kT=new Vn(1,16,12);function Bo(n,e,t,i,r,s,o,a){let l=Gi(n,kT,e,t,i,r);return l.scale.set(s,o,a),l}function Xc(n,e,t,i,r,s=i){return Gi(n,new Sn(i,s,r,32),e,0,t)}function x0(n){let e=new Map;for(let t of n.children){t.updateMatrix(),e.has(t.material)||e.set(t.material,[]);let i=t.geometry.clone().applyMatrix4(t.matrix);e.get(t.material).push(i.index?i.toNonIndexed():i)}n.clear();for(let[t,i]of e)Gi(n,Zh(i),t)}function Yb(n){let e=new _t;n.add(e);let t=No(11832161),i=No(5647131),r=No(16307343),s=No(3152917);t.map=new an().load("textures/oak.png"),t.map.colorSpace=ft;let o=document.createElement("canvas");o.width=o.height=256;let a=o.getContext("2d");a.fillStyle="#cfcbc3",a.fillRect(0,0,256,256);for(let x=0;x<256;x++)a.fillStyle=x%4?"#ffffff30":"#29160555",a.fillRect(x,0,1,256),a.fillRect(0,x,256,1);for(let x=0;x<9e3;x++)a.fillStyle=x%2?"#27150840":"#ffffff55",a.fillRect(Math.random()*256,Math.random()*256,1,4);let l=new Jn(o);l.wrapS=l.wrapT=jt,l.repeat.set(4,2);let c=x=>new Ot({color:x,map:l,bumpMap:l,bumpScale:.002}),d=c(15185525),u=c(11615017),h=No(13535546);for(let x of[-1,1])Gi(n,new gn(1,.12,.14),t,0,.06).rotation.y=x*.8;Gi(e,new gn(.15,1.68,.16),t,0,.84),Gi(e,new gn(1.55,.12,.12),t,0,1.36);function f(x,m,p,v){let y=new wr(m.map(([w,A])=>new ye(w,A)),64),b=y.attributes.position;for(let w=0;w<b.count;w++){let A=Math.atan2(b.getX(w),b.getZ(w)),M=b.getY(w),E=1+.019*Math.sin(A*15+M*6)+.012*Math.cos(A*23-M*11);b.setXYZ(w,b.getX(w)*E,M+.006*Math.sin(A*7),b.getZ(w)*E*v)}y.computeVertexNormals(),Gi(e,y,x,0,p)}f(d,[[0,0],[.23,.02],[.26,.19],[.278,.4],[.31,.63],[.27,.72],[0,.78]],.75,.76),f(u,[[.29,0],[.32,.13],[.35,.26],[.38,.38],[.3,.46],[.16,.49]],1.02,.77),f(d,[[0,0],[.14,.035],[.185,.14],[.18,.32],[.13,.39],[.06,.41],[0,.42]],1.52,.91);for(let x of[1.49,1.52,1.55])Xc(e,u,x,.204-(x-1.49),.039);for(let x of[.83,.88,1.04])Xc(e,i,x,x>1?.31:.27,.048).scale.z=.81;for(let x of[-1,1]){for(let[m,p,v,y]of[[.485,.132,.34,d],[.37,.159,.15,u],[.44,.162,.025,h],[.604,.14,.059,i],[.645,.143,.014,r]]){let b=Xc(e,y,1.36,p,v);b.position.x=x*m,b.rotation.z=Math.PI/2}for(let m of[-1,1]){Bo(e,s,x*.07,1.765,.154,.012,.04,.011).rotation.z=m*.76;for(let p=0;p<8;p++)Bo(e,r,x*(.182+p*.01),1.13+p*.038,.208+p*.0018,.004,.018,.006).rotation.z=m*.9}}for(let x=-4;x<=4;x++)Bo(e,s,x*.019,1.664+x*x*.0016,.17-x*x*.0013,.004,.013,.006).rotation.z=.35;for(let[x,m,p]of[[.219,.274,i],[.184,.287,d],[.082,.3,u]])Gi(e,new gn(x,x,.022),p,0,1.278,m).rotation.z=Math.PI/4;for(let x=0;x<4;x++)for(let m=-4;m<=4;m++){let p=(x+.5)*Math.PI/2;Bo(e,r,.099*Math.cos(p)-m*.021*Math.sin(p),1.278+.099*Math.sin(p)+m*.021*Math.cos(p),.288,.003,.007,.003).rotation.z=p}let g=[h,r,No(9984032)];for(let x=0;x<360;x++){let m=x*2.4,p=x%2?1:-1,v=.065+Math.random()*.13,y=new Sn(.001,.004,v,4);x<180?Gi(e,y,g[x%3],.21*Math.sin(m),.79-v*.34,.15*Math.cos(m)).rotation.z=.4*Math.sin(m):Gi(e,y,g[x%3],p*(.64+v*.36),1.36+.109*Math.sin(m),.102*Math.cos(m)).rotation.z=-p*(1.64+.32*Math.sin(m))}return x0(e),e}var Kb=24;function g0(n,e,t,i=[]){let r=new Yi(t.map(([m,p,v])=>new z(m,p,v)),!1,"catmullrom",.43),s=[],o=[],a=[],l=[],c=Kb,d=(t.length-1)*6,u=new z(1,0,0),h=new z,f=new z,g=m=>Math.sign(m)*Math.abs(m)**.76;for(let m=0;m<=d;m++){let p=m/d,v=r.getPoint(p),y=r.getTangent(Math.min(p,1-12/d));f.crossVectors(y,u).normalize(),h.crossVectors(f,y).normalize();let b=Math.min(Math.floor(m/6),t.length-2),w=M=>ln.lerp(t[b][M],t[b+1][M],m/6-b),A=0;for(let M of i)A+=Math.exp(-(((p-M)*d/1.15)**2));for(let M=0;M<c;M++){let E=M*2*Math.PI/c,T=g(Math.cos(E)),_=g(Math.sin(E)),R=v.clone().addScaledVector(h,T*w(3)*(1-.06*A)).addScaledVector(f,_*w(4)*(1-.11*A));s.push(R.x/1e3,R.y/1e3,R.z/1e3);let I=(1-.49*Math.abs(T)**6)*(1-.42*A)*(.65+.35*Math.min(1,p*5));if(l.push(I,I,I),a.push(M/c,p*1.8),m<d){let k=m*c+M,N=m*c+(M+1)%c;o.push(k,N,k+c,N,N+c,k+c)}}}let x=new dt;return x.setAttribute("position",new We(s,3)),x.setAttribute("uv",new We(a,2)),x.setAttribute("color",new We(l,3)),x.setIndex(o),x.computeVertexNormals(),Gi(n,x,e)}function IT(){let n=document.createElement("canvas");n.width=n.height=256;let e=n.getContext("2d"),t=e.createImageData(256,256),i=913;for(let s=0;s<t.data.length;s+=4){i=Math.imul(i,1664525)+1013904223>>>0;let o=135+(i>>>25)*.9;t.data.set([o,o,o,255],s)}e.putImageData(t,0,0);let r=new Jn(n);return r.wrapS=r.wrapT=jt,r.anisotropy=4,r}function Zb(n){let e=IT(),t=(m,p=!1)=>new Ot({color:m,vertexColors:p,map:e,bumpMap:e,bumpScale:55e-5,roughness:.69}),i=t(7750957,!0),r=t(5779743,!0),s=t(9458227),o=t(3480597),a=t(4728604),l=new Ot({color:13014866,metalness:.6,roughness:.42}),c=No(13738858);g0(n,r,[[-31,-85,44,1,1],[-24,-72,36,40,34],[-15,-58,28,48,37],[-5,-45,18,55,39],[0,-33,10,59,36],[0,-25,3,55,24],[0,-21,0,1,1]],[.34,.41]);let d=[];for(let m=0;m<4;m++){let p=new _t;n.add(p),d.push(p),p.position.set([.043,.013,-.016,-.043][m],-.029,.026);let v=[15.2,15.6,14.6,12.8][m],y=[1,1.04,.985,.9][m];p.scale.set(1,y,y);let b=g0(p,i,[[0,-22,-9,1,1],[0,-12,2,v,19],[0,4,10,v,18],[0,22,12,v,16],[0,42,10,v,16],[0,56,3,v,15],[0,63,-12,v*.97,14],[0,65,-29,v*.94,14],[0,59,-47,v*.93,13],[0,45,-58,v*.89,13],[0,32,-61,v*.78,11],[0,25,-61,v*.52,7],[0,22,-61,v*.3,4],[0,21,-61,0,0]],[.27,.32,.51,.555,.72]),w=new _t;p.add(w);let A=b.geometry.attributes.position,M=E=>new z().fromBufferAttribute(A,E*Kb+20);for(let E=12;E<47;E+=3){let T=M(E),_=M(E+1).sub(M(E-1));Bo(w,c,T.x,T.y,T.z,75e-5,_.length()*.44,75e-5).quaternion.setFromUnitVectors(new z(0,1,0),_.normalize())}x0(w)}let u=new _t;n.add(u),u.position.set(.025,-.04,-.016),g0(u,i,[[-16,-8,12,0,0],[1,0,2,27,25],[17,14,-9,24,22],[25,34,-16,20,20],[25,54,-24,19,18],[17,72,-31,18,17],[5,82,-31,17,16],[-6,85,-28,16,15],[-14,86,-23,13,13],[-18,86,-20,9,9],[-20,86,-18.5,5,5],[-21,86,-17.75,0,0]],[.27,.38,.43]);let h=new _t;n.parent.add(h),Xc(h,a,-.67,.045,1.32,.113);for(let[m,p,v,y]of[[-.083,.063,.112,s],[-.03,.065,.012,o],[-.137,.069,.014,o],[-.047,.064,.003,o],[-.118,.064,.003,o],[-.08,.065,.042,a],[-.082,.066,.026,s],[-.181,.063,.066,a],[-.214,.067,.01,o],[-.239,.065,.04,s],[-.26,.067,.008,o]])Xc(h,y,m,p,v);for(let m=0;m<48;m++){let p=m*Math.PI/24;for(let v of[-.041,-.125])Bo(h,c,.063*Math.sin(p),v,.063*Math.cos(p),.0027,85e-5,.0011).rotation.y=p;if(m%6===0)for(let[v,y,b]of[[.066,.0075,o],[.067,.0056,l]])Bo(h,b,v*Math.sin(p),-.082,v*Math.cos(p),y,y,.0026).rotation.y=p}x0(h);let f=new z(0,-1,0),g=new z,x=new z(-.022,-.053,.031);return m=>{h.position.copy(x).applyQuaternion(n.quaternion).add(n.position),g.set(.47,-.52,-.17).sub(h.position),h.quaternion.setFromUnitVectors(f,g.normalize()),d.forEach((p,v)=>p.rotation.x=(1-m)*(.055+v*.025)),u.rotation.x=.09*(1-m)}}var v0=[{name:"Sweep",duration:670,side:1,lift:0,impact:.39,ready:[.46,-.04,-.64,.8,.35,.48],touch:[.92,2.05,.04],finish:[-.29,-.1,-.69,1.4,2.8,.18]},{name:"Rise",duration:790,side:-1,lift:-1,impact:.43,ready:[-.16,-.35,-.7,-.65,2.35,-.45],touch:[-.55,1.31,.43],finish:[.28,.19,-.64,-.44,.86,1.18]},{name:"Drop",duration:930,side:0,lift:1,impact:.52,ready:[.12,.26,-.57,.08,.48,1.79],touch:[.13,1.53,-.39],finish:[-.045,-.32,-.68,.25,1.85,-1.04]}];function jb(n,e,t,i,r,s,o,a,l){let c=new _t,d=new _t,u=new _t,h=new _t;c.position.set(l[0],0,l[2]),n.add(c,e),e.add(d),d.add(u),u.add(h);let f=new ki(16770508,2.3,2.7);f.position.set(-.4,1.87,1.34),c.add(f);let g=Yb(c),x=Zb(u);d.visible=!1;let m=new _t;c.add(m);let p=new gn(.005,.047,.006),v=new Vn(.007,5,4),y=new gt({color:16768928}),b=new gt({color:13273149});for(let C=0;C<42;C++)m.add(new it(C%3?p:v,C%2?y:b));m.visible=!1;let w=document.createElement("div");w.id="trial",w.hidden=!0,w.innerHTML=`<div><small>Item testing</small><strong></strong>
 <span class="assessment"><label for="testingProgress">Testing progress</label><b></b>
 <progress id="testingProgress" max="3"></progress></span>
 <output aria-live="polite"></output><span class="range"></span></div>
 <footer><button id="cycle">Next item</button><button class="primary" id="swing">Sweep</button><button id="rise">Rise</button><button id="drop">Drop</button><button id="leaveTrial">Leave</button></footer>`,t.append(w);let A=C=>w.querySelector("#"+C),M=w.querySelector("output"),E=w.querySelector("progress"),T=w.querySelector(".range"),_=()=>"Assessment complete \xB7 "+N[U].quality+" \xB7 Practice freely",R=!1,I=null,k=["swing","rise","drop"].map(A),N=[],U=0,H=0,B=0,P=null,F=!1,X=v0[0],q=0;function J(){h.traverse(C=>{C.isMesh&&(C.geometry.dispose(),C.material.map?.image instanceof HTMLCanvasElement&&C.material.map.dispose(),C.material.dispose())}),h.clear(),I=null,R=!1,g.position.y=0,g.scale.y=1,g.rotation.set(0,0,0),m.visible=d.visible=!1,P=null,k.forEach(C=>C.classList.remove("acting")),w.ariaBusy="false",F=!1}function ie(){E.value=H,w.querySelector(".assessment").classList.toggle("complete",H===3),w.querySelector("label").textContent=H===3?"\u2713 Tested":"Testing progress",w.querySelector("b").textContent=Math.round(H/3*100)+"%"}function W(){J();let C=N[U];if(H=Ts(C),T.textContent="",ie(),A("cycle").hidden=N.length<2,k.forEach($=>$.hidden=!C),w.querySelector(".assessment").hidden=!C,w.querySelector("strong").textContent=C?C.name+" \xB7 Tier "+C.tier+" \xB7 #"+C.id:"The straw knight",M.textContent=C?H===3?_():H?"Assessment in progress\u2026":"Choose an action or tap the scene.":"Forge a piece and bring it here to test.",!C)return;let{frame:ce,size:Q}=Bm(C,i,r),le=[.83,.71,1,.53,.72][C.type]??.78;ce.scale.setScalar(le/Q.x),ce.position.x=le*[.35,.29,.19,.27,.29][C.type],B=ce.position.x+le*.47,h.add(ce),q=performance.now(),d.visible=!0}function G(){J(),w.hidden=!0,t.classList.remove("testing"),N=[]}function ne(C=0){if(N.length){if(P!==null){R&&(I=C);return}I=null,X=v0[C],P=performance.now(),k.forEach((ce,Q)=>ce.classList.toggle("acting",Q===C)),w.ariaBusy="true",F=!1,H<3&&(M.textContent=X.name+"\u2026"),o(!1,C)}}A("leaveTrial").onclick=G,k.forEach((C,ce)=>C.onclick=()=>ne(ce)),A("cycle").onclick=()=>{N.length&&(U=(U+1)%N.length,W())};let ee=C=>ln.smoothstep(C,0,1),ge=new z,Re=new z,_e=new z,Ce=new Pn,Ae=new Pn,V=new Gn;return{get active(){return!w.hidden},leave:G,swing:ne,enter(C){let ce=s();ce&&(N=ce.items.filter(Q=>Q.id&&Q.parts),U=Math.max(0,N.findIndex(Q=>Q.id===(C??ce.equipped))),w.hidden=!1,t.classList.add("testing"),W())},update(C){if(w.hidden||!N.length)return;let{duration:ce,side:Q,lift:le,name:$,impact:Z,ready:re,touch:L,finish:S}=X,O=Math.hypot(e.position.x-l[0],e.position.z-l[2]),K=O<=1.74+B*.32,j=(K?"In range":"Move closer")+" \xB7 "+O.toFixed(1)+" m";T.textContent!==j&&(T.textContent=j),T.classList.toggle("far",!K);let ae=P===null?0:Math.min(1,Math.max(0,(C-P)/ce));if(!R&&ae>=Z)if(R=!0,P=C-Z*ce,ae=Z,F=K,F){let Se=H===2;H<3&&(N[U].trialHits=++H,a(),ie()),M.textContent=H===3?_():$+" strike \xB7 Assessment in progress\u2026",o(!0,v0.indexOf(X),Se)}else M.textContent=H===3?_():"Out of range \xB7 Move closer";let xe=C*.0023,be=ee((C-q)/360),ke=Math.min(.31,.31*e.aspect);u.position.set(ke+.006*Math.sin(xe),-.162+.009*Math.cos(xe),-.72),u.rotation.set(.04,.32+.02*Math.cos(xe),1.54+.025*Math.sin(xe),"YXZ");let Ve=ee(ae/(Z-.18)),fe=ee((ae-Z+.18)/.18),we=ee((ae-Z-.045)/.205),Fe=ee((ae-Z-.25)/(.75-Z)),He=Ve*(1-Fe);if(He>0){let Se=Math.min(1,e.aspect+.18);ge.set(re[0]*Se,re[1],re[2]),Ae.setFromEuler(V.set(re[3],re[4],re[5],"YXZ")),Ce.setFromEuler(V.set(L[0],L[1],L[2],"YXZ")),_e.set(l[0],1.28,l[2]+.31),e.worldToLocal(_e),_e.z=Math.max(_e.z,-(1.43+B*.32)),Re.set(-B,0,0).applyQuaternion(Ce),ge.lerp(_e.add(Re),fe),Ae.slerp(Ce,fe),_e.set(S[0]*Se,S[1],S[2]),ge.lerp(_e,we),Ae.slerp(Ce.setFromEuler(V.set(S[3],S[4],S[5],"YXZ")),we),u.position.lerp(ge,He),u.quaternion.slerp(Ae,He)}if(u.position.y-=.32*(1-be)*(1-He),x(.3+.65*He+.05*Math.sin(xe)),F){let Se=Math.min(1,(ae-Z)/(1-Z)),Ke=Math.sin(Se*10)*(1-Se)**2;g.rotation.set(-(.1+.06*le)*Ke,-Q*.26*Ke,Q*.085*Ke),g.position.y=-le*.12*Ke,g.scale.y=1-Math.max(le,0)*.045*Ke,u.position.z+=.08*Ke,m.visible=Se<1,m.children.forEach((Xe,at)=>{Xe.position.set(Se*(.55*Math.sin(at*7)-Q*.47),1.28+Se*(.98+Math.cos(at*7)-le*.68)-1.64*Se*Se,.32+Se*(at%7)*.093),Xe.rotation.set(Se*11,at,at+Se*9),Xe.scale.setScalar(1-Se)})}ae>=1&&(P=null,k.forEach(Se=>Se.classList.remove("acting")),w.ariaBusy="false",F=R=!1,I!==null&&ne(I))}}}var Jb=n=>{let{scene:e,camera:t,root:i,software:r,equipment:s,signal:o,sword:a,style:l,player:c,sound:d,save:u}=n,h=PT(e,r,s,o);s.poster&&pb(e,s.poster.at);let f=hb(e,s.market?.at),g=s.display&&fb(e,a,l),x=s.knight&&jb(e,t,i,a,l,c,d,u,s.knight.at);return{trial:x,exhibit(m){g?.(m)},update(m){h(m*.001),f(m*.001),x?.update(m)},dispose(){Kh(e)}}};function PT(n,e,t,i){let r=ar(587),s=Math.PI,{timber:o,brick:a,metal:l,flat:c,lit:d,shade:u,glow:h}=Nb(),f=14394748,g=10253138,x=8880505,m=4736840,p=10778957,v=new Map;function y(V,C,ce,Q,le,$,Z=0,re=0,L=0){let S=V.index?V.toNonIndexed():V,{position:O,normal:K,uv:j}=S.attributes,ae=new qe(ce),xe=[],be=r(),ke=r(),Ve=C===o;for(let fe=0;fe<O.count;fe++){let we=O.getX(fe),Fe=O.getY(fe),He=O.getZ(fe),Se=Math.abs(K.getY(fe))>.65,Ke=Math.abs(K.getX(fe))>.65,Xe=V.parameters,at=Ve&&Xe?.depth>Math.max(Xe.width,Xe.height),te=Ve&&Xe?.height>Xe?.width,Ie=Ke?He:we,he=Se?He:Fe;j.setXY(fe,be+(Ve?(at?Ke?Fe:we:te?Ie:he)*.69:Ie*.41),ke+(Ve?(at?He:te?he:Ie)*.37:he*.41)),xe.push(ae.r,ae.g,ae.b)}S.setAttribute("color",new We(xe,3)),S.rotateZ(L),S.rotateX(Z),S.rotateY(re),S.translate(Q,le,$),v.has(C)||v.set(C,[]),v.get(C).push(S)}function b(V,C,ce,Q,le,$,Z=o,re=f,L=0,S=0,O=0,K=0){y(L&&!(e&&Z===a&&L<=.025)?new Qh(Q,le,$,1,L):new gn(Q,le,$),Z,re,V,C,ce,K,S,O)}function w(V,C,ce,Q,le,$,Z=l,re=m,L=0,S=0,O=16){y(new Sn(Q,le,$,O),Z,re,V,C,ce,L,0,S)}function A(V,C,ce,Q,le,$,Z=a,re=x){y(new Gl(1,0).scale(Q,le,$),Z,re,V,C,ce,0,r()*6,r()*.4)}function M(V,C,ce,Q,le,$,Z=0){let re=new it(new on(le,$),new gt({map:V,side:Pt,transparent:!0,depthWrite:!1}));return re.position.set(C,ce,Q),re.rotation.y=Z,n.add(re),re}function E(V,C,ce,Q,le=.012,$=.91){let Z=M(u,V,le,C,ce,Q);Z.rotation.x=-s/2,Z.material.opacity=$}function T(V,C,ce,Q,le,$){let Z=new Ks(new ds({map:h,color:le,opacity:$,depthWrite:!1,blending:Rr}));return Z.position.set(V,C,ce),Z.scale.setScalar(Q),n.add(Z),Z}function _(V,C,ce,Q,le,$){let Z=new ki(Q,le,$,1.65);return Z.position.set(V,C,ce),n.add(Z),Z}let{yard:R,rubble:I,hearthLight:k}=Xb({scene:n,software:e,timber:o,glow:h,rand:r,box:b,flat:c,lump:A,brick:a}),N=[9985332,10053956,8606775,7557431,10713430],U=()=>N[Math.floor(r()*N.length)];for(let V of[-1,1]){for(let C=0;C<36;C++){let ce=(C-17.5)*.29;if(V===1||ce>1.66)continue;let Q=3.55+r()*.11;b(ce,Q/2-.04,V*(4.46+r()*.034),.289,Q,.089,o,U(),0,0,(r()-.5)*.002)}for(let C=0;C<31;C++){let ce=(C-15)*.29;V===1&&ce<.04||b(V*(5.14+r()*.036),1.76,ce,.29,3.65,.088,o,U(),0,s/2)}for(let C of[-5,-1.74,1.74,5])b(C,1.79,V*4.29,.222,3.65,.24,o,g,.009),E(C,V*4.29,1.05,1.17),V>0&&E(C-.24,3.46,.76,3.4,.013,.48),b(C,.145,V*4.29,.285,.31,.295,a,x,.025);for(let C of[-4.25,-.07,4.25])b(V*5,1.8,C,.235,3.65,.24,o,g,.014),b(V*4.52,2.92,C,.147,1.67,.169,o,g,.008,0,V*.79);b(0,3.38,V*4.25,10.4,.26,.25,o,g),b(V*5,3.38,0,.25,.26,9,o,g),b(-1.67,.24,-4.32,6.56,.14,.12,o,g),V<0&&E(0,V*4.34,17,2.45),E(4.8*V,0,2,12)}for(let V=-12;V<=12;V++)b(V*.46,3.74,0,.455,.1,10.32,o,U(),0,0,0,-.044);for(let V of[-4.25,-2,0,2,4.25])b(0,3.375+.044*V,V,10.4,.216,.22,o,g,.01);for(let V=-5;V<=5;V++)b(V,3.58,0,.13,.167,10.18,o,g,0,0,0,-.044);b(0,.37,-3.63,2.35,.76,1.51,I,6771781),b(0,1.44,-4.075,2.35,1.59,.42,I,2300952),b(0,.745,-3.53,2.68,.138,1.67,a,4800053,.024);for(let V of[-1.066,1.066])b(V,1.375,-3.635,.208,1.192,1.275,I,7690051),b(V,1.475,-3.03,.074,1.38,.074,l,m);let H=new _t,B=l.clone();n.add(H),e||Ib(n,H,o,i),Pb({box:b,cyl:w,piece:y,timber:o,metal:l,iron:m,beam:g,oak:f,brick:a,rand:r,software:e,lit:d,halo:T});let P=new Sn(.39,1,1.08,4,1,!1,s/4);P.scale(1.92,1,1.21),y(P,B,3550504,0,2.63,-3.62),b(0,2.073,-3.62,2.77,.149,1.763,B,m,.019),b(0,3.418,-3.62,1.06,.77,.685,B,2695972);for(let V=-1.27;V<1.34;V+=.19)w(V,2.072,-2.73,.018,.018,.034,B,8880506,s/2,0,8);for(let V=0;V<110;V++){let C=r()*1.86-.93,ce=-2.88-r()*.47;A(C,.82+r()*.07,ce,.1,.069,.081,r()<.32?d:a,r()<.5?14958344:4726806)}for(let V=0;V<90;V++){let C=r()*1.65-.825,ce=-3.42+r()*.48;A(C,.865+r()*.035,ce,.057,.024,.044,d,r()<.28?16759367:13184004)}if(!e)for(let V=0;V<150;V++){let C=(r()-.5)*2.83,ce=-2.69+r()**2*1.38,Q=Math.abs(C)<1.47&&ce<-1.84?.037:.005,le=.009+r()**4*.044;A(C,Q,ce,le,.45*le,.74*le,a,r()<.28?11183258:2762274)}let F=e?null:Lb(n,h),X=Bb(n,0,.81,-3.26),q=_(0,1.26,-2.78,16742438,8,6),J=T(0,1.18,-2.7,3.6,16737557,.58);if(E(0,-3.04,5,2.4),Db({piece:y,software:e,shadow:E,box:b,cyl:w,timber:o,beam:g,oak:f,metal:l,iron:m,brick:a,brass:p,lump:A,rand:r}),t.forge){let[V,,C]=t.forge.at,ce=V+.02;E(ce,C,2.2,1.8),E(ce-.36,C-.24,1.86,1.23,.013,.62),w(ce,.325,C,.38,.444,.65,o,g,0,0,13);for(let Q of[.095,.58])w(ce,Q,C,Q<.4?.46:.404,Q<.4?.46:.404,.054);b(ce,.69,C,.68,.126,.361,l,m,.024),b(ce,.812,C,.378,.23,.29,l,m,.03),b(ce,.953,C,.832,.179,.338,l,5855321,.028),b(ce,1.055,C,.876,.065,.342,l,11183521,.012),w(ce-.62,.975,C,.017,.145,.473,l,7367783,0,s/2),b(ce+.45,.93,C,.25,.134,.282,l,m,.02),b(ce+.12,1.105,C+.12,.066,.056,.58,o,f,.012,-.53),b(ce+.22,1.158,C-.057,.32,.138,.136,l,6380629,.016,-.53)}for(let V=0;V<5;V++)for(let C=0;C<5-V;C++)w(-4.5+C*.38+V*.19,.19+V*.33,3.51,.19,.19,1+r()*.21,o,f,s/2,0,10);b(0,2.86,4.49,1.16,.57,.088,o,9657912,.012);for(let V of[-.442,.442]){b(V,3.21,4.459,.045,.36,.048,l,m);for(let C of[2.67,3.05])w(V,C,4.55,.024,.022,.04,l,9799028,s/2)}G(0,2.875,4.553,.19,0),E(4.21,1.12,2.52,3.6),b(4.29,.392,1.12,1.32,.19,2.31,o,g,.027);for(let V of[-1,1])for(let C of[-1,1])b(4.29+V*.598,.34,1.12+C*1.08,.126,.681,.126,o,f,.019);b(4.29,.552,1.12,1.21,.231,2.17,a,14796193,.087),b(4.29,.696,.421,.94,.222,.491,a,15126954,.1,.062),b(4.29,.652,1.52,1.237,.125,1.374,a,6702388,.04);let ie=new gt({map:o.map,vertexColors:!0}),W=new gt({map:I.map,vertexColors:!0});n.background=new qe(11381148),n.fog=new Rl(9602163,.017);for(let[V,C,ce]of[[6.8,-7.73,.46],[7.72,-7.86,.38],[9.35,-.87,.49],[9.11,.04,.4],[1.48,-8.45,.46]]){E(V,C,1.83,1.68,.023,.7),w(V,.55*ce,C,ce,.83*ce,1.1*ce,ie,f),w(V,1.65*ce,C,.83*ce,ce,1.1*ce,ie,g);for(let Q of[.24,1,1.95])w(V,Q*ce,C,(Q===1?1.01:.89)*ce,(Q===1?1.01:.89)*ce,.06,d,4470834)}for(let V=0;V<5;V++){let C=2.37+V%3*.75,ce=V<3?.332:.98;b(C,ce,-8.43,.721,.635,.619,ie,f);for(let Q of[-1,1])b(C,ce+.269*Q,-8.1,.732,.073,.054,ie,g);b(C,ce,-8.086,.818,.067,.041,ie,g,0,0,.658)}y(new xn(.682,.05,7,44),ie,g,3.42,.69,-7.93,.18);for(let V=0;V<7;V++)b(3.42,.69,-7.93,.034,1.39,.036,ie,g,0,0,V*s/7,.18);w(3.42,.69,-7.93,.104,.104,.25,ie,f,s/2),E(3.13,-8.47,4.3,2.26,.023,.8);for(let V=0;V<350;V++){let C=1.69+r()*8.04,ce=-4.7-r()*3.92,Q=.023+r()**3*.086;A(C,.002,ce,Q,Q*.49,Q*.695,W,r()<.6?8546373:7693658)}for(let V=0;V<5;V++)y(new xn(.162+V*.011,.011,6,22).scale(.79,1.82,1),o,15711864,-2.024,2.47,-3.993+V*.018,0,.21,V*.046);function G(V,C,ce,Q,le){let $=new xn(Q,.024,6,26,s*1.52);$.scale(1,1.19,.48),$.rotateZ(s*.746+le),y($,l,9801866,V,C,ce),w(V,C+Q*1.01,ce-.03,.017,.017,.132,l,m,s/2);for(let Z=0;Z<7;Z++){let re=le+s*(.84+.22*Z);w(V+Q*Math.cos(re),C+1.19*Q*Math.sin(re),ce+.014,.009,.009,.004,c,1380622,s/2,0,6)}}b(-3.01,2.73,-4.177,2.55,.203,.119,o,f);for(let V=0;V<6;V++)G(-4.02+V*.388,2.62,-4.044,.121+r()*.03,r()*.37-.18);for(let V of[-1.74,1.74])for(let C=0;C<2;C++)G(V,1.59+C*.39,-4.109,.127,r()*.27-.145);b(-1.54,.079,-.586,.66,.128,.512,o,f);for(let V of[-1,1])b(-1.54+V*.312,.18,-.586,.04,.19,.51,o,g),b(-1.54,.18,-.586+V*.24,.635,.19,.042,o,g);for(let V=0;V<47;V++){let C=-1.74+r()*.4,ce=-.73+r()*.31,Q=.153+V*.0019;w(C,Q,ce,.01,.001,.137,l,8617073,0,s/2,6),w(C-.065,Q,ce,.02,.02,.011,l,11182743,0,s/2,6)}E(-1.54,-.61,1.03,.93);for(let V=0;V<1;V++)b(3.98,.982+V*.092,-3.78,.396,.088,.48,a,[7613985,2572346,g,8274468][V],.016,V*.113);for(let V of[-1,1]){b(3.17+V*.161,.954,-3.42,.31,.046,.432,c,15390384,.008,0,V*.062);for(let C=0;C<10;C++)b(3.17+V*.161,.988,-3.57+C*.033,.172+r()*.059,.003,.006,c,g)}w(2.61,1.279,-3.65,.022,.028,.68,l,p),w(2.61,.97,-3.65,.114,.165,.075,l,p),b(2.61,1.57,-3.65,.674,.027,.034,l,p);for(let V of[-1,1]){let C=2.61+V*.27;w(C,1.21,-3.65,.144,.083,.056,l,p);for(let ce of[-1,1])b(C+.053*ce,1.4,-3.65,.008,.361,.008,l,p,0,0,ce*.32)}let ne=$b({fallback:H,hoodIron:B,scene:n,software:e,piece:y,metal:l,iron:m,cyl:w,lit:d,box:b,halo:T,light:_,batches:v,streetStone:W,streetWood:ie}),ee=new dt,ge=[],Re=[];for(let V=0;V<300;V++)ge.push(r()*8-4,r()*3.5,r()*7-3.5),Re.push(.85,.65,.31);ee.setAttribute("position",new We(ge,3)),ee.setAttribute("color",new We(Re,3));let _e=new $i(ee,new Ci({size:.023,map:h,vertexColors:!0,transparent:!0,opacity:.62,depthWrite:!1}));n.add(_e);let Ce=new dt,Ae=new We(new Float32Array(135),3);return Ce.setAttribute("position",Ae),n.add(new $i(Ce,new Ci({size:.016,color:16756039}))),V=>{F?.(V),R.update(V),X.value=V;let C=document.querySelector("#working:not(:has(.dawn))")?1:0;_e.position.y=.13*Math.sin(V*.47);for(let ce=0;ce<45;ce++){let Q=(V*(.5+.24*Math.cos(ce))+ce*.3351)%1;Ae.setXYZ(ce,Math.cos(ce*74)*.79+.065*Math.sin(V*3+ce),.86+Q*(1+C*.6),-2.78-.14*Math.sin(ce))}Ae.needsUpdate=!0,q.intensity=10.8+C*(4+3*Math.sin(V*10))+.64*Math.sin(12*V)+.42*Math.sin(18.4*V),q.intensity+=.88*Math.sin(6.3*V+Math.sin(4.9*V)),ne.value=q.intensity/8-1,k.value=q.intensity/9,J.material.opacity=.56+.055*Math.sin(12*V)}}var Qb={id:"river-gate",spawn:{position:[-1.48,1.59,10.43],yaw:-.202,pitch:-.058},floor:[[-4.56,4.56,-3.78,3.95],[-1.2,1.2,3.9,4.85],[-7.26,7.26,4.63,11.22]],obstacles:[[3.08,5.8,5.78,8.17],[2.96,4.93,8.1,9.32],[-5.2,-3.82,-3.45,-1.18],[-1.86,-1.21,-.85,-.33],[-5,-2.48,3.07,4.5]],equipment:{refine:{at:[-3.23,1.45,-3.52],stand:[-3.22,-2.13],obstacle:[-5.2,-1.88,-4.5,-3.09]},smelt:{at:[0,1.85,-3.1],stand:[0,-1.62],obstacle:[-1.58,1.58,-4.5,-2.7]},trade:{at:[3.28,1.55,-3.62],stand:[3.28,-2.18],obstacle:[1.9,4.6,-4.5,-3.1],maxZ:5},forge:{at:[-1.74,1.32,.46],stand:[-1.72,1.85],obstacle:[-2.64,-1.12,.02,.9],maxZ:5},rest:{at:[4.33,1.04,1.2],stand:[2.68,1.19],obstacle:[3.53,5.2,-.15,2.42],maxZ:5},poster:{at:[-5.03,1.77,1.85],stand:[-3.42,1.85],tilt:.1,maxZ:5},market:{at:[-5.02,1.95,-1.98],stand:[-3.16,-1.88],tilt:.1,maxZ:5},food:{at:[-4.55,1.12,.53],stand:[-3.23,.55],obstacle:[-5,-4.16,-.09,1.17],tilt:-.4,maxZ:5},display:{at:[3.77,1.13,2.86],stand:[1.02,2.12],obstacle:[2.54,5,2.41,3.4],tilt:-.04,maxZ:5},knight:{at:[-3.7,1.45,6.5],stand:[-3.7,8.12],obstacle:[-4.33,-3.07,6,7],minZ:4.6}},sounds:{hearth:[0,-3.2],street:[5,-2]},mount:Jb};var Ye=n=>document.getElementById(n);document.addEventListener("keydown",n=>{if(!n.repeat||!["Enter"," ","Escape"].includes(n.key))return;let e=n.composedPath()[0];e instanceof HTMLElement&&(e.isContentEditable||e.matches("input, textarea, select"))||(n.preventDefault(),n.stopPropagation())},{capture:!0});var _i=Ye("scene"),si=Ye("panel"),Uo=document.querySelector("dialog"),Zc=document.querySelector("article"),w0=new $s,nf=new ei(-6,6,4,-4,.1,1e4);nf.position.z=5e3;w0.add(wt);var $c,oi=1,Jc=.095,Qc=0,Vi,Yn,ef,Is,M0=0,Ps=0,es=0,iy=0,ry=new z,sy=new z,Za=new Map;function ts(){wt.rotation.set(Jc,Qc,ef,"ZYX"),wt.scale.setScalar(Is*oi);let n=new z(M0,0,0);Ye("heat")&&n.add(ry),n.applyQuaternion(wt.quaternion).multiplyScalar(-Is*oi),wt.position.set(n.x+Ps,n.y+es+Yn*.015,0),$c.render(w0,nf),Ye("zoom").textContent=Math.round(oi*100)+"%"}var LT=({rx:n,ry:e,lx:t,ly:i,rt:r,lt:s,xHeld:o,dt:a},l)=>{let c=l==="heat";!c&&(l==="viewer"||o)&&(s||r)&&Qa(Math.exp((r-s)*a*1.4));let[d,u]=!c&&o&&oi>1?[t,i]:[0,0];!n&&!e&&!d&&!u||(c&&o&&oi>1?(Ps+=n*a*360,es-=e*a*360):(Jc+=e*a*2.4,Qc+=n*a*2.4),oi>1&&(Ps+=d*a*360,es-=u*a*360),ts())};function af(n,e){oi=e,M0=n,Ps=es=Qc=0,Jc=.095,ts()}function lr(){yh.value=0,Ye("light").value=0,af(0,1)}function S0(){if(!_i.clientWidth)return;Vi=_i.clientWidth,Yn=_i.clientHeight;let n=!Ye("atelier").hidden&&!Ye("heat"),e=n&&[1,2,4].includes(iy),t=n?Math.max(0,Yn-(e?185:155))*(e?.43:.72):Yn*.59,i=e?Math.min(Vi*.78,Math.max(Yn-110,80)*2.35):Vi*.83;if(ef=-Math.atan2(t,i),Is=Math.hypot(t,i)/10,Ye("heat")){let{x:r,y:s}=sy,o=Math.cos(ef),a=Math.abs(Math.sin(ef));Is=.85*Math.min(Vi/(r*o+s*a),Yn/(r*a+s*o))}$c.setSize(Vi,Yn,!1),Object.assign(nf,{left:-Vi/2,right:Vi/2,top:Yn/2,bottom:-Yn/2}),nf.updateProjectionMatrix(),ts()}new ResizeObserver(S0).observe(_i);function Qa(n,e=Vi/2,t=Yn*.485){let i=Math.max(1,Math.min(10,oi*n));Ps=(Ps-e+Vi/2)*i/oi+e-Vi/2,es=(es+t-Yn*.485)*i/oi-t+Yn*.485,oi=i,i===1&&(M0=Ps=es=0),ts()}Ye("minus").onclick=()=>Qa(.8);Ye("plus").onclick=()=>Qa(1.25);Ye("reset").onclick=lr;Ye("blade").onclick=()=>af(1.1,2.55);Ye("hilt").onclick=()=>{let n=Math.min(2.4,(Yn-165)/Is/3.38,Vi/Is/4.35);af(-3.21,n),es=.39*Is*n,ts()};Ye("seal").onclick=()=>af(-4.7,Math.min(7,Yn/Is*.88));Ye("light").oninput=n=>{yh.value=n.target.value*.016,ts()};_i.onwheel=n=>{n.preventDefault(),Qa(Math.exp(-n.deltaY*.0016),n.offsetX,n.offsetY)};_i.ondblclick=n=>oi>1?lr():Qa(3,n.offsetX,n.offsetY);_i.onpointerdown=n=>{_i.setPointerCapture(n.pointerId),Za.set(n.pointerId,n)};_i.onlostpointercapture=n=>Za.delete(n.pointerId);_i.onpointermove=n=>{let e=Za.get(n.pointerId);if(!e)return;Za.set(n.pointerId,n);let t=n.clientX-e.clientX,i=n.clientY-e.clientY;if(Za.size===2){let r=[...Za.values()].find(o=>o!==n),s=o=>Math.max(1,Math.hypot(o.clientX-r.clientX,o.clientY-r.clientY));Qa(s(n)/s(e),(r.offsetX+n.offsetX)/2,(r.offsetY+n.offsetY)/2)}else oi>1&&!n.shiftKey?(Ps+=t,es-=i):(Jc+=i*.014,Qc+=t*.008);ts()};_i.onkeydown=n=>{n.key.startsWith("Arrow")&&(n.preventDefault(),Qc+=n.key==="ArrowRight"?.15:n.key==="ArrowLeft"?-.15:0,Jc+=n.key==="ArrowUp"?.15:n.key==="ArrowDown"?-.15:0,ts())};var Ka;function Ls(n=470){if(!Cn||Ye("shop").inert||!window.AudioContext)return;Ka??=new AudioContext;let e=Ka.createOscillator(),t=Ka.createGain();e.frequency.value=n,e.connect(t),t.connect(Ka.destination),t.gain.value=.05,t.gain.exponentialRampToValueAtTime(1e-4,Ka.currentTime+.7),e.start(),e.stop(Ka.currentTime+.71)}function oy(){Ye("sound").setAttribute("aria-pressed",String(Cn)),Ye("sound").innerHTML='<svg width="18" height="18" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.6" fill="none"><path d="M3 9H7L12 4V20L7 15H3Z '+(Cn?"M15 8Q19 12 15 16M18 4Q26 12 18 20":"M16 9L22 15M22 9L16 15")+'"/></svg>'}oy();Ye("sound").onclick=()=>{C0(),oy(),Ls()};var Yc=["Moonsteel","Midnight","River mist"],DT=["#697580,#f6fcff,#919fa8","#223241,#9aafcd,#364962","#817463,#efe8d5,#80796c"];function lf(n){return'<svg width="41" height="41" viewBox="0 0 100 100"><path fill="none" stroke="currentColor" stroke-width="4" d="M'+Na[n].join(" L")+'"/></svg>'}function ay(){return{signature:null,skill:0,silver:0,count:0,archive:[],finish:0,royal:!1}}var $e,jc=!0;function NT(){try{let n=Bt.getItem(Oo);if(n){let t=JSON.parse(n);return!t.version&&!Bt.getItem("makers-before-09")&&Bt.setItem("makers-before-09",n),t}let e=JSON.parse(Bt.getItem("makers-v1")||"[]").map(({m:t,f:i,initials:r})=>({m:t,f:i,initials:r||""}));if(e.length)return{...ay(),archive:e}}catch{jc=!1}}var tf=null;function T0(){let n=performance.now();tf!=null&&($e.playMs=($e.playMs??0)+n-tf),tf=document.hidden?null:n}function ja(){T0(),$e.shop?.shift&&(Lc($e),Vv($e),$e.shop.pending.some(n=>n.type===0)&&($e.firstSwordMs??=$e.playMs)),ly()}function ly(){$e.version=zh;try{Bt.setItem(Oo,JSON.stringify($e)),jc=!0}catch{jc=!1}}var Jr=()=>Fv($e.skill),A0=()=>Sm($e),y0=n=>Mo[n.m]+(n.initials?" \xB7 "+n.initials:"");function Ja(n){Ba(n.f,n.m,n.initials,n.wear??(Lt?.wear||0),n.parts||Lt?.parts,n.type??Lt?.type??0,pi(n)?n.finished.values:void 0),ts()}function cf(n,e=""){Zc.className=e,Zc.innerHTML=n,Uo.showModal()}Ye("close").onclick=()=>Uo.close();Ye("bench").onclick=()=>Kc();Ye("bench").insertAdjacentHTML("afterend",'<button id="commissions" aria-haspopup="dialog">Commissions</button>');Ye("hint").textContent="RS \xB7 Rotate";Ye("bench").parentElement.append(Ye("help"));Ye("help").textContent="Menu";Ye("help").removeAttribute("aria-label");Ye("help").title="Menu (P)";Ye("help").onclick=()=>{document.pointerLockElement&&document.exitPointerLock(),cf(j1),J1(Uo,_0,n=>_0=n,()=>Cn)};function rf(){let n=Jr(),e=or[n+1];return`<button id="career"><span>${or[n].name} \u203A</span><span>${$e.silver} silver</span></button>
 <div class="track"><div style="width:${e?100*($e.skill-or[n].skill)/(e.skill-or[n].skill):100}%"></div></div>
 <div class="by stats">${$e.skill} guild points \xB7 ${e?e.skill-$e.skill+" to "+e.name:"All marks unlocked"}</div>
 ${jc?"":"<p>Storage unavailable. Progress lasts for this session only.</p>"}`}function cy(){cf("<small>GUILD REGISTER</small><h2>Mark progression</h2><p>"+$e.skill+" guild points \xB7 "+$e.count+" delivered \xB7 "+$e.silver+" silver</p>"+or.map((n,e)=>`
 <div class="tier ${e>Jr()?"locked":""}"><div class="label">${n.name}<span>${n.skill} guild points \xB7 ${e?e+" letter"+(e>1?"s":""):"No letters"}</span></div>
 <div class="row">${n.marks.map(t=>lf(t)).join("")}</div></div>`).join("")+"<p>New briefs earn one point or two with the trial. Repeated work needs excellence after two deliveries. Read court requirements in the journal.</p>")}function sf(){Ye("career").onclick=cy}function ed(){if(!Lt)return Kc();if(!$e.signature)return E0();let n=A0(),e=Kr(n,{...Lt,f:$e.finish},ri.day);if(!$e.active||!e.accepted){si.innerHTML=rf()+"<h1>"+Lt.name+"</h1>"+La(Lt)+"<p>"+($e.active?e.verdict:"Accept a brief in the journal first.")+'</p><button class="primary" id="keepPiece">Keep in stock</button>',Ye("keepPiece").onclick=Kc,sf(),Ja(Lt);return}si.innerHTML=rf()+`<small>${Lt.quality.toUpperCase()} \xB7 COMMISSION &nbsp; ${String($e.count+1).padStart(2,"0")}</small><h1>${n.title}</h1>
 <p>\u201C${n.brief}\u201D</p><div class="by">\u2014 ${n.client}</div>
 ${La(Lt)}
 ${e.mismatch?'<div class="by">'+e.mismatch+" No referral.</div>":""}
 <div class="label">Finish<span>${Yc[$e.finish]}</span></div><div class="row">${DT.map((t,i)=>`<button title="${Yc[i]}" aria-pressed="${i===$e.finish}" class="metal choice ${i===$e.finish?"selected":""}" style="background:linear-gradient(130deg,${t})"></button>`).join("")}</div>
 <div class="by">${e.checks.map(t=>t.key+" "+t.score).join(" \xB7 ")} \xB7 ${e.late?"Late \xB7 no premium":"+5 silver for "+Yc[n.finish]}</div>
 <button id="edit">${lf(Lt.m)}<span>${y0(Lt)}</span><span>Keep in stock \u203A</span></button>
 <button class="primary" id="deliver">Deliver \xB7 ${e.paid} silver</button>
 <button id="guildTrial" class="sub">Guild trial \xB7 +1 bonus guild point</button>`,sf(),si.querySelectorAll(".metal").forEach((t,i)=>t.onclick=()=>{$e.finish=i,Lt.f=i,ja(),Ls(),ed(),si.querySelectorAll(".metal")[i].focus()}),Ye("edit").onclick=Kc,Ye("deliver").onclick=()=>dy(!1),Ye("guildTrial").onclick=UT,Ja({...Lt,f:$e.finish})}function E0(){Lt=null,R0(),lr();let n={...$e.signature||{m:16,initials:""}},e=Jr(),t=or.slice(0,e+1).flatMap(r=>r.marks);si.innerHTML=rf()+`<small>SMITH\u2019S SIGNATURE</small><h1>${$e.signature?"Change your mark":"Choose your mark"}</h1>
 <p>${$e.signature?"Your new mark will appear on future pieces. Your collection keeps its original seals.":"Every piece you deliver will carry this mark. You can change it as your skill grows."}</p>
 <div class="label">Symbol<span id="symbol"></span></div>
 <div class="marks ${e===0?"starter":""}">${t.map(r=>`<button title="${Mo[r]}" class="choice">${lf(r)}</button>`).join("")}</div>
 ${e?`<label class="label">Initials \xB7 up to ${e}<input id="letters" maxlength="${e}" placeholder="${"ABC".slice(0,e)}" autocomplete="off"></label>`:'<div class="by bonus">Lettering unlocks at Journeyman \xB7 3 guild points</div>'}
 <button class="primary" id="sign">${$e.signature?"Update":"Set"} maker\u2019s mark</button>
 <button class="sub" id="cancel">${$e.signature?"Keep current mark":"View skill unlocks"}</button>`,sf();function i(){Ye("symbol").textContent=Mo[n.m],si.querySelectorAll(".choice").forEach((r,s)=>{r.classList.toggle("selected",t[s]===n.m),r.setAttribute("aria-pressed",String(t[s]===n.m))}),Ja({...n,f:0,wear:Math.max(0,1-Je(ri)/28)})}si.querySelectorAll(".choice").forEach((r,s)=>r.onclick=()=>{n.m=t[s],Ls(),i(),Ye("seal").click()}),e&&(Ye("letters").value=n.initials,Ye("letters").oninput=r=>{n.initials=r.target.value.toUpperCase().replace(/[^A-Z]/g,"").slice(0,e),r.target.value=n.initials,i(),Ye("seal").click()}),Ye("sign").onclick=()=>BT(n),Ye("cancel").onclick=$e.signature?()=>{lr(),ed()}:cy,i()}Ye("library").onclick=()=>{let n=$e.archive;cf("<small>WORKSHOP ARCHIVE</small><h2>Collection</h2>"+(n.length?n.map((e,t)=>`<button class="entry">${lf(e.m)}<div>${e.title||"Prototype"} \xB7 #${n.length-t}<div class="by">${Yc[e.f]} \xB7 ${y0(e)}</div></div></button>`).join(""):"<p>Deliver your first commission to display it here.</p>"),"archive"),Zc.querySelectorAll(".entry").forEach((e,t)=>e.onclick=()=>{Uo.close(),Lt=null,R0(),lr();let i=n[t];Ja(i),si.innerHTML=`<small>COLLECTION \xB7 #${n.length-t}</small><h1>${i.title||"Prototype"}</h1><p>${i.client||"From your original workshop"}</p><div class="by">${i.quality||""}</div>${La(i)}
 <div class="divider"></div><p>${Yc[i.f]} \xB7 ${y0(i)}</p>${i.paid?`<p>${i.paid} silver \xB7 +${i.gain} guild points${i.standing==null?"":`<br>+${i.trustGain} trust \xB7 +${i.standing} standing in ${i.regionId}${i.referral?" \xB7 Referral":""}`}</p>`:""}
 <button class="primary" id="back">Return to workshop</button>`,nm(si,i,Uo,Zc,()=>Cn),Ye("back").onclick=Ye("bench").onclick})};function dy(n){let e=Jr(),t=A0();if(!$e.active||!Lt||!ri.items.includes(Lt)||!Kr($e.active,Lt,ri.day).accepted)return;let i=Wv($e,n,Lt);Object.assign($e,i),T0(),Lt.type===0&&($e.firstSwordDeliveryMs??=$e.playMs),Lt=null,ja(),Ls(780);let r=i.archive[0];lr(),Ja(r),si.innerHTML=rf()+`<small>COMMISSION DELIVERED</small><h1>${t.title}</h1><p>\u201C${r.verdict}${Dv(r.results?.grind)}\u201D</p><div class="by">\u2014 ${t.client}</div>
 <div class="divider"></div><p>+${r.paid} silver &nbsp; \xB7 &nbsp; +${r.gain} guild points<br>+${r.trustGain} trust \xB7 +${r.standing} standing in ${r.regionId}${r.referral?" \xB7 Referral":""}</p>
 ${e<Jr()?`<button class="promotion" id="upgrade">Promoted to ${or[Jr()].name}<br><span>${or[Jr()].marks.length} new symbols \xB7 ${Jr()} initial${Jr()>1?"s":""} \u203A</span></button>`:""}
 <button class="primary" id="back">Return to workshop \u2192</button>`,sf(),Ye("upgrade")&&(Ye("upgrade").onclick=E0),Ye("back").onclick=ed,nm(si,r,Uo,Zc,()=>Cn,"delivery")}function BT(n){let e=Na[n.m],t=0;cf("<small>YOUR SIGNATURE</small><h2>"+Mo[n.m]+'</h2><p>Trace the gold points in order, returning to the start. Drag or tap each point.</p><svg id="trace" viewBox="0 0 100 100"></svg><button class="primary" id="step"></button>');let i=Ye("trace");function r(){i.innerHTML='<circle cx="50" cy="50" r="48" stroke="#977443" fill="#101617"/><path stroke="#73634a" stroke-dasharray="2 2" fill="none" d="M'+e.join(" L")+'"/>'+(t?'<path stroke="#fbd489" stroke-width="2" fill="none" d="M'+e.slice(0,t).join(" L")+'"/>':"")+e.slice(0,-1).map(([a,l])=>'<circle cx="'+a+'" cy="'+l+'" r="1.5" fill="#b9a681"/>').join("")+'<circle cx="'+e[t][0]+'" cy="'+e[t][1]+'" r="5" fill="#f4c77d"/><text x="'+e[t][0]+'" y="'+(e[t][1]+2)+'" text-anchor="middle" fill="#101010" font-size="7">'+(t+1)+"</text>",Ye("step").textContent="Trace point "+(t+1)+" of "+e.length}function s(){if(Ls(350+t*45),++t<e.length)return r();$e.signature={...n},ja(),Uo.close(),lr(),Qr.follow("mark","Your mark is ready")||ed()}Ye("step").onclick=s,i.onpointerdown=a=>{i.setPointerCapture(a.pointerId),o(a)},i.onpointermove=a=>{a.buttons&&o(a)};function o(a){if(t>=e.length)return;let l=i.getBoundingClientRect(),[c,d]=e[t];Math.hypot((a.clientX-l.left)*100/l.width-c,(a.clientY-l.top)*100/l.height-d)<8&&s()}r()}function UT(){let n={...Lt,f:$e.finish};lr();let e=[n,{...n,m:(n.m+1)%Mo.length},{...n,f:(n.f+1)%3}];for(let r=2;r;r--){let s=Math.floor(Math.random()*(r+1));[e[r],e[s]]=[e[s],e[r]]}si.innerHTML='<small>GUILD TRIAL</small><h1>Find your work</h1><p>Compare all three pieces. Look closely at the finish and your seal.</p><div class="row">'+["I","II","III"].map(r=>'<button class="choice">'+r+"</button>").join("")+'</div><p id="note" role="status"></p><button class="primary" id="pick">Identify & deliver</button><button class="sub" id="leave">Return to workshop</button>';let t=si.querySelectorAll(".choice"),i;t.forEach((r,s)=>r.onclick=()=>{i=s,t.forEach(o=>o.classList.toggle("selected",o===r)),Ja(e[s]),Ye("note").textContent=""}),Ye("leave").onclick=Ye("bench").onclick,t[0].click(),Ye("pick").onclick=()=>{if(e[i]!==n){Ls(170),Ye("note").textContent="Look again. The "+(e[i].m===n.m?"finish":"mark")+" is different.";return}dy(!0)}}var ri,of,Qr,Lt=null;function R0(){of.close(),Ye("shop").hidden=!0,document.querySelector("main").hidden=!1,S0()}function ey(n){let e=Ro($e,n.commission?.orderId);e?.index!=null&&e!==$e.active&&(ko($e,e),ja()),Lt=n,$e.finish=n.f||0,R0(),lr(),ed()}function Kc(){of.close(),Lt=null,Qr(!!ri.pending.length)}function ty(n=ay()){if($e=n,ri=$e.shop??=ax(),$c=new Aa({canvas:_i,alpha:!0,antialias:!0}),$c.setPixelRatio(Math.min(devicePixelRatio,2)),ah(ri),($e.version??0)<14){$e.count>=8&&$e.skill>=15&&(ri.shift?.rep??0)>=20&&($e.legacyCourt=!0);for(let e of[...ri.pending,...ri.items])e.commission?.orderId?.startsWith("letter-")&&delete e.commission}of=nb($e,ja,e=>{if(iy=e.type,Ba(e.f||0,e.m??16,e.initials,e.wear||0,e.parts,e.type,pi(e)?e.finished.values:e.drawn),Ye("heat")){wt.position.set(0,0,0),wt.rotation.set(0,0,0),wt.scale.setScalar(1),wt.updateMatrixWorld(!0);let t=new Jt;for(let i of wt.children)i.userData.slot!==0&&(i.visible=!1),i.visible&&t.expandByObject(i,!0);t.getCenter(ry),t.getSize(sy)}S0()},(e,t)=>qx($c,w0,e,t),Kc,ey,Ls,lr,(e,t)=>Qr.follow(e,t)),Qr=Sb(Qb,$e,ri,ja,Ls,ey,E0,A0,()=>jc,()=>Cn,of),window.addEventListener("pagehide",e=>{e.persisted||Qr.dispose()}),document.body.classList.add("inGame"),Qr(!!dr||!!ri.pending?.length||!$e.count&&Je(ri)<30)}function ny(){tf=document.hidden?null:performance.now(),document.addEventListener("visibilitychange",T0)}var _0=1,b0=NT(),uy=history.state?.restoreCareer;if(uy){let{restoreCareer:n,...e}=history.state;history.replaceState(e,"")}dr||uy||new URLSearchParams(location.search).get("career")==="1"?(ty(b0),ny()):fx(b0,async n=>{ty(n),await Qr.ready(),(!n||n!==b0)&&ly()},()=>{ny(),Qr.listen()});fv(()=>Qr,LT,()=>_0);})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
