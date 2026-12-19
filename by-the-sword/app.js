(()=>{var Qc=typeof document<"u"&&document.getElementById("commissionDemo"),dr=Qc&&Qc.dataset.name,zo="makers-career-v2",tl="makers-slots-09",Bt={getItem(n){if(!dr||!Qc)return localStorage.getItem(n);let e=sessionStorage.getItem(dr+"/"+n);return e!==null?e:n===zo?Qc.textContent:n==="makers-workshop-graphics"?"low":null},setItem(n,e){dr?sessionStorage.setItem(dr+"/"+n,e):localStorage.setItem(n,e)}};var td={off:0,faint:.066,soft:.144,full:.282},Yn=!0,Ls="soft";try{Yn=Bt.getItem("makers-sound")!=="off";let n=Bt.getItem("makers-music");n&&Object.hasOwn(td,n)&&(Ls=n)}catch{}var bn,ed,nl;function af(){return Yn&&td[Ls]>0&&!document.hidden&&!ed}function rb(){let n=new Audio;return n.loop=!0,n.onpause=()=>{!n.paused||n.error||!af()||nl!==void 0||(nl=setTimeout(()=>{nl=void 0,bn===n&&n.paused&&af()&&di()},250))},document.addEventListener("visibilitychange",di),n.src="audio/river-gate.mp3",n}function di(){if(!af()){bn?.pause();return}bn??=rb(),bn.volume!==td[Ls]&&(bn.volume=td[Ls]),bn.paused&&!bn.error&&bn.play().catch(()=>{})}function nd(n){ed=n,bn?.pause(),n.addEventListener("close",()=>{ed===n&&(ed=void 0,bn&&di())},{once:!0})}function _0(){Yn=!Yn,di();try{Bt.setItem("makers-sound",Yn?"on":"off")}catch{}}function w0(n){Ls=n,di();try{Bt.setItem("makers-music",n)}catch{}}function id(){bn&&(document.removeEventListener("visibilitychange",di),clearTimeout(nl),nl=void 0,bn.onpause=null,bn.pause(),bn.removeAttribute("src"),bn.load(),bn=void 0)}var ug=0,jf=1,hg=2;var Jf=1,fg=2,Ji=3,Ri=0,vn=1,Pt=2,Er=0,Os=1,Rr=2,Qf=3,ep=4,pg=5,ls=100,mg=101,gg=102,xg=103,vg=104,yg=200,bg=201,_g=202,wg=203,Nd=204,Bd=205,Mg=206,Sg=207,Tg=208,Ag=209,Eg=210,Rg=211,Cg=212,kg=213,Ig=214,su=0,ou=1,au=2,zs=3,lu=4,cu=5,du=6,uu=7,hu=0,Pg=1,Lg=2,Cr=0,Dg=1,Ng=2,Bg=3,Ug=4,Fg=5,Og=6,zg=7,Uf="attached",Hg="detached",tp=300,to=301,no=302,xa=303,fu=304,tc=306,jt=1e3,Wi=1001,oa=1002,fn=1003,pu=1004;var io=1005;var kn=1006,va=1007;var Ii=1008;var Qi=1009,np=1010,ip=1011,ya=1012,mu=1013,fs=1014,fi=1015,kr=1016,gu=1017,xu=1018,ba=1020,rp=35902,sp=1021,op=1022,Pn=1023,ap=1024,lp=1025,aa=1026,_a=1027,vu=1028,yu=1029,cp=1030,bu=1031;var _u=1033,nc=33776,ic=33777,rc=33778,sc=33779,wu=35840,Mu=35841,Su=35842,Tu=35843,Au=36196,Eu=37492,Ru=37496,Cu=37808,ku=37809,Iu=37810,Pu=37811,Lu=37812,Du=37813,Nu=37814,Bu=37815,Uu=37816,Fu=37817,Ou=37818,zu=37819,Hu=37820,Gu=37821,oc=36492,Vu=36494,Wu=36495,dp=36283,qu=36284,Xu=36285,$u=36286;var Hs=2300,Gs=2301,Dd=2302,Ff=2400,Of=2401,zf=2402,Gg=2500;var up=0,ac=1,wa=2,Vg=3200,Wg=3201;var Yu=0,qg=1,Ir="",ft="srgb",pn="srgb-linear",yl="linear",Et="srgb";var Fs=7680;var Hf=519,Xg=512,$g=513,Yg=514,hp=515,Kg=516,Zg=517,jg=518,Jg=519,Ud=35044;var fp="300 es",qi=2e3,bl=2001;var _r=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let r=i[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}},_n=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],M0=1234567,ml=Math.PI/180,Vs=180/Math.PI;function hi(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(_n[n&255]+_n[n>>8&255]+_n[n>>16&255]+_n[n>>24&255]+"-"+_n[e&255]+_n[e>>8&255]+"-"+_n[e>>16&15|64]+_n[e>>24&255]+"-"+_n[t&63|128]+_n[t>>8&255]+"-"+_n[t>>16&255]+_n[t>>24&255]+_n[i&255]+_n[i>>8&255]+_n[i>>16&255]+_n[i>>24&255]).toLowerCase()}function ct(n,e,t){return Math.max(e,Math.min(t,n))}function pp(n,e){return(n%e+e)%e}function sb(n,e,t,i,r){return i+(n-e)*(r-i)/(t-e)}function ob(n,e,t){return n!==e?(t-n)/(e-n):0}function gl(n,e,t){return(1-t)*n+t*e}function ab(n,e,t,i){return gl(n,e,1-Math.exp(-t*i))}function lb(n,e=1){return e-Math.abs(pp(n,e*2)-e)}function cb(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function db(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function ub(n,e){return n+Math.floor(Math.random()*(e-n+1))}function hb(n,e){return n+Math.random()*(e-n)}function fb(n){return n*(.5-Math.random())}function pb(n){n!==void 0&&(M0=n);let e=M0+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function mb(n){return n*ml}function gb(n){return n*Vs}function xb(n){return(n&n-1)===0&&n!==0}function vb(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function yb(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function bb(n,e,t,i,r){let s=Math.cos,o=Math.sin,a=s(t/2),l=o(t/2),c=s((e+i)/2),d=o((e+i)/2),u=s((e-i)/2),h=o((e-i)/2),f=s((i-e)/2),g=o((i-e)/2);switch(r){case"XYX":n.set(a*d,l*u,l*h,a*c);break;case"YZY":n.set(l*h,a*d,l*u,a*c);break;case"ZXZ":n.set(l*u,l*h,a*d,a*c);break;case"XZX":n.set(a*d,l*g,l*f,a*c);break;case"YXY":n.set(l*f,a*d,l*g,a*c);break;case"ZYZ":n.set(l*g,l*f,a*d,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function Ei(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function At(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var an={DEG2RAD:ml,RAD2DEG:Vs,generateUUID:hi,clamp:ct,euclideanModulo:pp,mapLinear:sb,inverseLerp:ob,lerp:gl,damp:ab,pingpong:lb,smoothstep:cb,smootherstep:db,randInt:ub,randFloat:hb,randFloatSpread:fb,seededRandom:pb,degToRad:mb,radToDeg:gb,isPowerOfTwo:xb,ceilPowerOfTwo:vb,floorPowerOfTwo:yb,setQuaternionFromProperEuler:bb,normalize:At,denormalize:Ei},be=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ct(this.x,e.x,t.x),this.y=ct(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ct(this.x,e,t),this.y=ct(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ct(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(ct(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*i-o*r+e.x,this.y=s*r+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ot=class n{constructor(e,t,i,r,s,o,a,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,l,c)}set(e,t,i,r,s,o,a,l,c){let d=this.elements;return d[0]=e,d[1]=r,d[2]=a,d[3]=t,d[4]=s,d[5]=l,d[6]=i,d[7]=o,d[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],d=i[4],u=i[7],h=i[2],f=i[5],g=i[8],x=r[0],p=r[3],m=r[6],v=r[1],b=r[4],y=r[7],w=r[2],E=r[5],M=r[8];return s[0]=o*x+a*v+l*w,s[3]=o*p+a*b+l*E,s[6]=o*m+a*y+l*M,s[1]=c*x+d*v+u*w,s[4]=c*p+d*b+u*E,s[7]=c*m+d*y+u*M,s[2]=h*x+f*v+g*w,s[5]=h*p+f*b+g*E,s[8]=h*m+f*y+g*M,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],d=e[8];return t*o*d-t*a*c-i*s*d+i*a*l+r*s*c-r*o*l}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],d=e[8],u=d*o-a*c,h=a*l-d*s,f=c*s-o*l,g=t*u+i*h+r*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return e[0]=u*x,e[1]=(r*c-d*i)*x,e[2]=(a*i-r*o)*x,e[3]=h*x,e[4]=(d*t-r*l)*x,e[5]=(r*s-a*t)*x,e[6]=f*x,e[7]=(i*l-c*t)*x,e[8]=(o*t-i*s)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,o,a){let l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-r*c,r*l,-r*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(lf.makeScale(e,t)),this}rotate(e){return this.premultiply(lf.makeRotation(-e)),this}translate(e,t){return this.premultiply(lf.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},lf=new ot;function mp(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function la(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Qg(){let n=la("canvas");return n.style.display="block",n}var S0={};function lc(n){n in S0||(S0[n]=!0,console.warn(n))}function e1(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}function t1(n){let e=n.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function n1(n){let e=n.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var T0=new ot().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),A0=new ot().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function _b(){let n={enabled:!0,workingColorSpace:pn,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===Et&&(r.r=br(r.r),r.g=br(r.g),r.b=br(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Et&&(r.r=ra(r.r),r.g=ra(r.g),r.b=ra(r.b))),r},fromWorkingColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},toWorkingColorSpace:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Ir?yl:this.spaces[r].transfer},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[pn]:{primaries:e,whitePoint:i,transfer:yl,toXYZ:T0,fromXYZ:A0,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:ft},outputColorSpaceConfig:{drawingBufferColorSpace:ft}},[ft]:{primaries:e,whitePoint:i,transfer:Et,toXYZ:T0,fromXYZ:A0,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:ft}}}),n}var mt=_b();function br(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function ra(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Ho,Fd=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Ho===void 0&&(Ho=la("canvas")),Ho.width=e.width,Ho.height=e.height;let r=Ho.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=Ho}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=la("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=br(s[o]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(br(t[i]/255)*255):t[i]=br(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},wb=0,ca=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:wb++}),this.uuid=hi(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(cf(r[o].image)):s.push(cf(r[o]))}else s=cf(r);i.url=s}return t||(e.images[this.uuid]=i),i}};function cf(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Fd.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Mb=0,Vt=class n extends _r{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Wi,r=Wi,s=kn,o=Ii,a=Pn,l=Qi,c=n.DEFAULT_ANISOTROPY,d=Ir){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Mb++}),this.uuid=hi(),this.name="",this.source=new ca(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new be(0,0),this.repeat=new be(1,1),this.center=new be(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ot,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==tp)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case jt:e.x=e.x-Math.floor(e.x);break;case Wi:e.x=e.x<0?0:1;break;case oa:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case jt:e.y=e.y-Math.floor(e.y);break;case Wi:e.y=e.y<0?0:1;break;case oa:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Vt.DEFAULT_IMAGE=null;Vt.DEFAULT_MAPPING=tp;Vt.DEFAULT_ANISOTROPY=1;var bt=class n{constructor(e=0,t=0,i=0,r=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*i+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s,l=e.elements,c=l[0],d=l[4],u=l[8],h=l[1],f=l[5],g=l[9],x=l[2],p=l[6],m=l[10];if(Math.abs(d-h)<.01&&Math.abs(u-x)<.01&&Math.abs(g-p)<.01){if(Math.abs(d+h)<.1&&Math.abs(u+x)<.1&&Math.abs(g+p)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let b=(c+1)/2,y=(f+1)/2,w=(m+1)/2,E=(d+h)/4,M=(u+x)/4,R=(g+p)/4;return b>y&&b>w?b<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(b),r=E/i,s=M/i):y>w?y<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(y),i=E/r,s=R/r):w<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(w),i=M/s,r=R/s),this.set(i,r,s,t),this}let v=Math.sqrt((p-g)*(p-g)+(u-x)*(u-x)+(h-d)*(h-d));return Math.abs(v)<.001&&(v=1),this.x=(p-g)/v,this.y=(u-x)/v,this.z=(h-d)/v,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ct(this.x,e.x,t.x),this.y=ct(this.y,e.y,t.y),this.z=ct(this.z,e.z,t.z),this.w=ct(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ct(this.x,e,t),this.y=ct(this.y,e,t),this.z=ct(this.z,e,t),this.w=ct(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ct(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Od=class extends _r{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new bt(0,0,e,t),this.scissorTest=!1,this.viewport=new bt(0,0,e,t);let r={width:e,height:t,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:kn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let s=new Vt(r,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);s.flipY=!1,s.generateMipmaps=i.generateMipmaps,s.internalFormat=i.internalFormat,this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new ca(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},On=class extends Od{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},_l=class extends Vt{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=fn,this.minFilter=fn,this.wrapR=Wi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var zd=class extends Vt{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=fn,this.minFilter=fn,this.wrapR=Wi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var In=class{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,o,a){let l=i[r+0],c=i[r+1],d=i[r+2],u=i[r+3],h=s[o+0],f=s[o+1],g=s[o+2],x=s[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=d,e[t+3]=u;return}if(a===1){e[t+0]=h,e[t+1]=f,e[t+2]=g,e[t+3]=x;return}if(u!==x||l!==h||c!==f||d!==g){let p=1-a,m=l*h+c*f+d*g+u*x,v=m>=0?1:-1,b=1-m*m;if(b>Number.EPSILON){let w=Math.sqrt(b),E=Math.atan2(w,m*v);p=Math.sin(p*E)/w,a=Math.sin(a*E)/w}let y=a*v;if(l=l*p+h*y,c=c*p+f*y,d=d*p+g*y,u=u*p+x*y,p===1-a){let w=1/Math.sqrt(l*l+c*c+d*d+u*u);l*=w,c*=w,d*=w,u*=w}}e[t]=l,e[t+1]=c,e[t+2]=d,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,r,s,o){let a=i[r],l=i[r+1],c=i[r+2],d=i[r+3],u=s[o],h=s[o+1],f=s[o+2],g=s[o+3];return e[t]=a*g+d*u+l*f-c*h,e[t+1]=l*g+d*h+c*u-a*f,e[t+2]=c*g+d*f+a*h-l*u,e[t+3]=d*g-a*u-l*h-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),d=a(r/2),u=a(s/2),h=l(i/2),f=l(r/2),g=l(s/2);switch(o){case"XYZ":this._x=h*d*u+c*f*g,this._y=c*f*u-h*d*g,this._z=c*d*g+h*f*u,this._w=c*d*u-h*f*g;break;case"YXZ":this._x=h*d*u+c*f*g,this._y=c*f*u-h*d*g,this._z=c*d*g-h*f*u,this._w=c*d*u+h*f*g;break;case"ZXY":this._x=h*d*u-c*f*g,this._y=c*f*u+h*d*g,this._z=c*d*g+h*f*u,this._w=c*d*u-h*f*g;break;case"ZYX":this._x=h*d*u-c*f*g,this._y=c*f*u+h*d*g,this._z=c*d*g-h*f*u,this._w=c*d*u+h*f*g;break;case"YZX":this._x=h*d*u+c*f*g,this._y=c*f*u+h*d*g,this._z=c*d*g-h*f*u,this._w=c*d*u-h*f*g;break;case"XZY":this._x=h*d*u-c*f*g,this._y=c*f*u-h*d*g,this._z=c*d*g+h*f*u,this._w=c*d*u+h*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],r=t[4],s=t[8],o=t[1],a=t[5],l=t[9],c=t[2],d=t[6],u=t[10],h=i+a+u;if(h>0){let f=.5/Math.sqrt(h+1);this._w=.25/f,this._x=(d-l)*f,this._y=(s-c)*f,this._z=(o-r)*f}else if(i>a&&i>u){let f=2*Math.sqrt(1+i-a-u);this._w=(d-l)/f,this._x=.25*f,this._y=(r+o)/f,this._z=(s+c)/f}else if(a>u){let f=2*Math.sqrt(1+a-i-u);this._w=(s-c)/f,this._x=(r+o)/f,this._y=.25*f,this._z=(l+d)/f}else{let f=2*Math.sqrt(1+u-i-a);this._w=(o-r)/f,this._x=(s+c)/f,this._y=(l+d)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ct(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,r=e._y,s=e._z,o=e._w,a=t._x,l=t._y,c=t._z,d=t._w;return this._x=i*d+o*a+r*c-s*l,this._y=r*d+o*l+s*a-i*c,this._z=s*d+o*c+i*l-r*a,this._w=o*d-i*a-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,r=this._y,s=this._z,o=this._w,a=o*e._w+i*e._x+r*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=r,this._z=s,this;let l=1-a*a;if(l<=Number.EPSILON){let f=1-t;return this._w=f*o+t*this._w,this._x=f*i+t*this._x,this._y=f*r+t*this._y,this._z=f*s+t*this._z,this.normalize(),this}let c=Math.sqrt(l),d=Math.atan2(c,a),u=Math.sin((1-t)*d)/c,h=Math.sin(t*d)/c;return this._w=o*u+this._w*h,this._x=i*u+this._x*h,this._y=r*u+this._y*h,this._z=s*u+this._z*h,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},z=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(E0.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(E0.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,r=this.z,s=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*r-a*i),d=2*(a*t-s*r),u=2*(s*i-o*t);return this.x=t+l*c+o*u-a*d,this.y=i+l*d+a*c-s*u,this.z=r+l*u+s*d-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ct(this.x,e.x,t.x),this.y=ct(this.y,e.y,t.y),this.z=ct(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ct(this.x,e,t),this.y=ct(this.y,e,t),this.z=ct(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ct(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,r=e.y,s=e.z,o=t.x,a=t.y,l=t.z;return this.x=r*l-s*a,this.y=s*o-i*l,this.z=i*a-r*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return df.copy(this).projectOnVector(e),this.sub(df)}reflect(e){return this.sub(df.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(ct(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},df=new z,E0=new In,mn=class{constructor(e=new z(1/0,1/0,1/0),t=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Si.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Si.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Si.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Si):Si.fromBufferAttribute(s,o),Si.applyMatrix4(e.matrixWorld),this.expandByPoint(Si);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),rd.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),rd.copy(i.boundingBox)),rd.applyMatrix4(e.matrixWorld),this.union(rd)}let r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Si),Si.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(il),sd.subVectors(this.max,il),Go.subVectors(e.a,il),Vo.subVectors(e.b,il),Wo.subVectors(e.c,il),ns.subVectors(Vo,Go),is.subVectors(Wo,Vo),Ds.subVectors(Go,Wo);let t=[0,-ns.z,ns.y,0,-is.z,is.y,0,-Ds.z,Ds.y,ns.z,0,-ns.x,is.z,0,-is.x,Ds.z,0,-Ds.x,-ns.y,ns.x,0,-is.y,is.x,0,-Ds.y,Ds.x,0];return!uf(t,Go,Vo,Wo,sd)||(t=[1,0,0,0,1,0,0,0,1],!uf(t,Go,Vo,Wo,sd))?!1:(od.crossVectors(ns,is),t=[od.x,od.y,od.z],uf(t,Go,Vo,Wo,sd))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Si).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Si).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ur[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ur[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ur[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ur[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ur[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ur[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ur[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ur[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ur),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},ur=[new z,new z,new z,new z,new z,new z,new z,new z],Si=new z,rd=new mn,Go=new z,Vo=new z,Wo=new z,ns=new z,is=new z,Ds=new z,il=new z,sd=new z,od=new z,Ns=new z;function uf(n,e,t,i,r){for(let s=0,o=n.length-3;s<=o;s+=3){Ns.fromArray(n,s);let a=r.x*Math.abs(Ns.x)+r.y*Math.abs(Ns.y)+r.z*Math.abs(Ns.z),l=e.dot(Ns),c=t.dot(Ns),d=i.dot(Ns);if(Math.max(-Math.max(l,c,d),Math.min(l,c,d))>a)return!1}return!0}var Sb=new mn,rl=new z,hf=new z,zn=class{constructor(e=new z,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Sb.setFromPoints(e).getCenter(i);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;rl.subVectors(e,this.center);let t=rl.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(rl,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(hf.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(rl.copy(e.center).add(hf)),this.expandByPoint(rl.copy(e.center).sub(hf))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},hr=new z,ff=new z,ad=new z,rs=new z,pf=new z,ld=new z,mf=new z,Ws=class{constructor(e=new z,t=new z(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,hr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=hr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(hr.copy(this.origin).addScaledVector(this.direction,t),hr.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){ff.copy(e).add(t).multiplyScalar(.5),ad.copy(t).sub(e).normalize(),rs.copy(this.origin).sub(ff);let s=e.distanceTo(t)*.5,o=-this.direction.dot(ad),a=rs.dot(this.direction),l=-rs.dot(ad),c=rs.lengthSq(),d=Math.abs(1-o*o),u,h,f,g;if(d>0)if(u=o*l-a,h=o*a-l,g=s*d,u>=0)if(h>=-g)if(h<=g){let x=1/d;u*=x,h*=x,f=u*(u+o*h+2*a)+h*(o*u+h+2*l)+c}else h=s,u=Math.max(0,-(o*h+a)),f=-u*u+h*(h+2*l)+c;else h=-s,u=Math.max(0,-(o*h+a)),f=-u*u+h*(h+2*l)+c;else h<=-g?(u=Math.max(0,-(-o*s+a)),h=u>0?-s:Math.min(Math.max(-s,-l),s),f=-u*u+h*(h+2*l)+c):h<=g?(u=0,h=Math.min(Math.max(-s,-l),s),f=h*(h+2*l)+c):(u=Math.max(0,-(o*s+a)),h=u>0?s:Math.min(Math.max(-s,-l),s),f=-u*u+h*(h+2*l)+c);else h=o>0?-s:s,u=Math.max(0,-(o*h+a)),f=-u*u+h*(h+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(ff).addScaledVector(ad,h),f}intersectSphere(e,t){hr.subVectors(e.center,this.origin);let i=hr.dot(this.direction),r=hr.dot(hr)-i*i,s=e.radius*e.radius;if(r>s)return null;let o=Math.sqrt(s-r),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,o,a,l,c=1/this.direction.x,d=1/this.direction.y,u=1/this.direction.z,h=this.origin;return c>=0?(i=(e.min.x-h.x)*c,r=(e.max.x-h.x)*c):(i=(e.max.x-h.x)*c,r=(e.min.x-h.x)*c),d>=0?(s=(e.min.y-h.y)*d,o=(e.max.y-h.y)*d):(s=(e.max.y-h.y)*d,o=(e.min.y-h.y)*d),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),u>=0?(a=(e.min.z-h.z)*u,l=(e.max.z-h.z)*u):(a=(e.max.z-h.z)*u,l=(e.min.z-h.z)*u),i>l||a>r)||((a>i||i!==i)&&(i=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,hr)!==null}intersectTriangle(e,t,i,r,s){pf.subVectors(t,e),ld.subVectors(i,e),mf.crossVectors(pf,ld);let o=this.direction.dot(mf),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;rs.subVectors(this.origin,e);let l=a*this.direction.dot(ld.crossVectors(rs,ld));if(l<0)return null;let c=a*this.direction.dot(pf.cross(rs));if(c<0||l+c>o)return null;let d=-a*rs.dot(mf);return d<0?null:this.at(d/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},st=class n{constructor(e,t,i,r,s,o,a,l,c,d,u,h,f,g,x,p){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,l,c,d,u,h,f,g,x,p)}set(e,t,i,r,s,o,a,l,c,d,u,h,f,g,x,p){let m=this.elements;return m[0]=e,m[4]=t,m[8]=i,m[12]=r,m[1]=s,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=d,m[10]=u,m[14]=h,m[3]=f,m[7]=g,m[11]=x,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,r=1/qo.setFromMatrixColumn(e,0).length(),s=1/qo.setFromMatrixColumn(e,1).length(),o=1/qo.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,r=e.y,s=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(r),c=Math.sin(r),d=Math.cos(s),u=Math.sin(s);if(e.order==="XYZ"){let h=o*d,f=o*u,g=a*d,x=a*u;t[0]=l*d,t[4]=-l*u,t[8]=c,t[1]=f+g*c,t[5]=h-x*c,t[9]=-a*l,t[2]=x-h*c,t[6]=g+f*c,t[10]=o*l}else if(e.order==="YXZ"){let h=l*d,f=l*u,g=c*d,x=c*u;t[0]=h+x*a,t[4]=g*a-f,t[8]=o*c,t[1]=o*u,t[5]=o*d,t[9]=-a,t[2]=f*a-g,t[6]=x+h*a,t[10]=o*l}else if(e.order==="ZXY"){let h=l*d,f=l*u,g=c*d,x=c*u;t[0]=h-x*a,t[4]=-o*u,t[8]=g+f*a,t[1]=f+g*a,t[5]=o*d,t[9]=x-h*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let h=o*d,f=o*u,g=a*d,x=a*u;t[0]=l*d,t[4]=g*c-f,t[8]=h*c+x,t[1]=l*u,t[5]=x*c+h,t[9]=f*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let h=o*l,f=o*c,g=a*l,x=a*c;t[0]=l*d,t[4]=x-h*u,t[8]=g*u+f,t[1]=u,t[5]=o*d,t[9]=-a*d,t[2]=-c*d,t[6]=f*u+g,t[10]=h-x*u}else if(e.order==="XZY"){let h=o*l,f=o*c,g=a*l,x=a*c;t[0]=l*d,t[4]=-u,t[8]=c*d,t[1]=h*u+x,t[5]=o*d,t[9]=f*u-g,t[2]=g*u-f,t[6]=a*d,t[10]=x*u+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Tb,e,Ab)}lookAt(e,t,i){let r=this.elements;return Kn.subVectors(e,t),Kn.lengthSq()===0&&(Kn.z=1),Kn.normalize(),ss.crossVectors(i,Kn),ss.lengthSq()===0&&(Math.abs(i.z)===1?Kn.x+=1e-4:Kn.z+=1e-4,Kn.normalize(),ss.crossVectors(i,Kn)),ss.normalize(),cd.crossVectors(Kn,ss),r[0]=ss.x,r[4]=cd.x,r[8]=Kn.x,r[1]=ss.y,r[5]=cd.y,r[9]=Kn.y,r[2]=ss.z,r[6]=cd.z,r[10]=Kn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],d=i[1],u=i[5],h=i[9],f=i[13],g=i[2],x=i[6],p=i[10],m=i[14],v=i[3],b=i[7],y=i[11],w=i[15],E=r[0],M=r[4],R=r[8],A=r[12],_=r[1],T=r[5],P=r[9],I=r[13],N=r[2],W=r[6],G=r[10],B=r[14],k=r[3],U=r[7],H=r[11],$=r[15];return s[0]=o*E+a*_+l*N+c*k,s[4]=o*M+a*T+l*W+c*U,s[8]=o*R+a*P+l*G+c*H,s[12]=o*A+a*I+l*B+c*$,s[1]=d*E+u*_+h*N+f*k,s[5]=d*M+u*T+h*W+f*U,s[9]=d*R+u*P+h*G+f*H,s[13]=d*A+u*I+h*B+f*$,s[2]=g*E+x*_+p*N+m*k,s[6]=g*M+x*T+p*W+m*U,s[10]=g*R+x*P+p*G+m*H,s[14]=g*A+x*I+p*B+m*$,s[3]=v*E+b*_+y*N+w*k,s[7]=v*M+b*T+y*W+w*U,s[11]=v*R+b*P+y*G+w*H,s[15]=v*A+b*I+y*B+w*$,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],o=e[1],a=e[5],l=e[9],c=e[13],d=e[2],u=e[6],h=e[10],f=e[14],g=e[3],x=e[7],p=e[11],m=e[15];return g*(+s*l*u-r*c*u-s*a*h+i*c*h+r*a*f-i*l*f)+x*(+t*l*f-t*c*h+s*o*h-r*o*f+r*c*d-s*l*d)+p*(+t*c*u-t*a*f-s*o*u+i*o*f+s*a*d-i*c*d)+m*(-r*a*d-t*l*u+t*a*h+r*o*u-i*o*h+i*l*d)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],d=e[8],u=e[9],h=e[10],f=e[11],g=e[12],x=e[13],p=e[14],m=e[15],v=u*p*c-x*h*c+x*l*f-a*p*f-u*l*m+a*h*m,b=g*h*c-d*p*c-g*l*f+o*p*f+d*l*m-o*h*m,y=d*x*c-g*u*c+g*a*f-o*x*f-d*a*m+o*u*m,w=g*u*l-d*x*l-g*a*h+o*x*h+d*a*p-o*u*p,E=t*v+i*b+r*y+s*w;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let M=1/E;return e[0]=v*M,e[1]=(x*h*s-u*p*s-x*r*f+i*p*f+u*r*m-i*h*m)*M,e[2]=(a*p*s-x*l*s+x*r*c-i*p*c-a*r*m+i*l*m)*M,e[3]=(u*l*s-a*h*s-u*r*c+i*h*c+a*r*f-i*l*f)*M,e[4]=b*M,e[5]=(d*p*s-g*h*s+g*r*f-t*p*f-d*r*m+t*h*m)*M,e[6]=(g*l*s-o*p*s-g*r*c+t*p*c+o*r*m-t*l*m)*M,e[7]=(o*h*s-d*l*s+d*r*c-t*h*c-o*r*f+t*l*f)*M,e[8]=y*M,e[9]=(g*u*s-d*x*s-g*i*f+t*x*f+d*i*m-t*u*m)*M,e[10]=(o*x*s-g*a*s+g*i*c-t*x*c-o*i*m+t*a*m)*M,e[11]=(d*a*s-o*u*s-d*i*c+t*u*c+o*i*f-t*a*f)*M,e[12]=w*M,e[13]=(d*x*r-g*u*r+g*i*h-t*x*h-d*i*p+t*u*p)*M,e[14]=(g*a*r-o*x*r-g*i*l+t*x*l+o*i*p-t*a*p)*M,e[15]=(o*u*r-d*a*r+d*i*l-t*u*l-o*i*h+t*a*h)*M,this}scale(e){let t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),r=Math.sin(t),s=1-i,o=e.x,a=e.y,l=e.z,c=s*o,d=s*a;return this.set(c*o+i,c*a-r*l,c*l+r*a,0,c*a+r*l,d*a+i,d*l-r*o,0,c*l-r*a,d*l+r*o,s*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,o){return this.set(1,i,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){let r=this.elements,s=t._x,o=t._y,a=t._z,l=t._w,c=s+s,d=o+o,u=a+a,h=s*c,f=s*d,g=s*u,x=o*d,p=o*u,m=a*u,v=l*c,b=l*d,y=l*u,w=i.x,E=i.y,M=i.z;return r[0]=(1-(x+m))*w,r[1]=(f+y)*w,r[2]=(g-b)*w,r[3]=0,r[4]=(f-y)*E,r[5]=(1-(h+m))*E,r[6]=(p+v)*E,r[7]=0,r[8]=(g+b)*M,r[9]=(p-v)*M,r[10]=(1-(h+x))*M,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){let r=this.elements,s=qo.set(r[0],r[1],r[2]).length(),o=qo.set(r[4],r[5],r[6]).length(),a=qo.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],Ti.copy(this);let c=1/s,d=1/o,u=1/a;return Ti.elements[0]*=c,Ti.elements[1]*=c,Ti.elements[2]*=c,Ti.elements[4]*=d,Ti.elements[5]*=d,Ti.elements[6]*=d,Ti.elements[8]*=u,Ti.elements[9]*=u,Ti.elements[10]*=u,t.setFromRotationMatrix(Ti),i.x=s,i.y=o,i.z=a,this}makePerspective(e,t,i,r,s,o,a=qi){let l=this.elements,c=2*s/(t-e),d=2*s/(i-r),u=(t+e)/(t-e),h=(i+r)/(i-r),f,g;if(a===qi)f=-(o+s)/(o-s),g=-2*o*s/(o-s);else if(a===bl)f=-o/(o-s),g=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=d,l[9]=h,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,r,s,o,a=qi){let l=this.elements,c=1/(t-e),d=1/(i-r),u=1/(o-s),h=(t+e)*c,f=(i+r)*d,g,x;if(a===qi)g=(o+s)*u,x=-2*u;else if(a===bl)g=s*u,x=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-h,l[1]=0,l[5]=2*d,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=x,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},qo=new z,Ti=new st,Tb=new z(0,0,0),Ab=new z(1,1,1),ss=new z,cd=new z,Kn=new z,R0=new st,C0=new In,Hn=class n{constructor(e=0,t=0,i=0,r=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let r=e.elements,s=r[0],o=r[4],a=r[8],l=r[1],c=r[5],d=r[9],u=r[2],h=r[6],f=r[10];switch(t){case"XYZ":this._y=Math.asin(ct(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-d,f),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ct(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(ct(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-ct(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(h,f),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(ct(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-d,c),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-ct(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-d,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return R0.makeRotationFromQuaternion(e),this.setFromRotationMatrix(R0,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return C0.setFromEuler(this),this.setFromQuaternion(C0,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Hn.DEFAULT_ORDER="XYZ";var wl=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Eb=0,k0=new z,Xo=new In,fr=new st,dd=new z,sl=new z,Rb=new z,Cb=new In,I0=new z(1,0,0),P0=new z(0,1,0),L0=new z(0,0,1),D0={type:"added"},kb={type:"removed"},$o={type:"childadded",child:null},gf={type:"childremoved",child:null},It=class n extends _r{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Eb++}),this.uuid=hi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new z,t=new Hn,i=new In,r=new z(1,1,1);function s(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new st},normalMatrix:{value:new ot}}),this.matrix=new st,this.matrixWorld=new st,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new wl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Xo.setFromAxisAngle(e,t),this.quaternion.multiply(Xo),this}rotateOnWorldAxis(e,t){return Xo.setFromAxisAngle(e,t),this.quaternion.premultiply(Xo),this}rotateX(e){return this.rotateOnAxis(I0,e)}rotateY(e){return this.rotateOnAxis(P0,e)}rotateZ(e){return this.rotateOnAxis(L0,e)}translateOnAxis(e,t){return k0.copy(e).applyQuaternion(this.quaternion),this.position.add(k0.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(I0,e)}translateY(e){return this.translateOnAxis(P0,e)}translateZ(e){return this.translateOnAxis(L0,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(fr.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?dd.copy(e):dd.set(e,t,i);let r=this.parent;this.updateWorldMatrix(!0,!1),sl.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?fr.lookAt(sl,dd,this.up):fr.lookAt(dd,sl,this.up),this.quaternion.setFromRotationMatrix(fr),r&&(fr.extractRotation(r.matrixWorld),Xo.setFromRotationMatrix(fr),this.quaternion.premultiply(Xo.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(D0),$o.child=e,this.dispatchEvent($o),$o.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(kb),gf.child=e,this.dispatchEvent(gf),gf.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),fr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),fr.multiply(e.parent.matrixWorld)),e.applyMatrix4(fr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(D0),$o.child=e,this.dispatchEvent($o),$o.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(sl,e,Rb),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(sl,Cb,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()}));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,d=l.length;c<d;c++){let u=l[c];s(e.shapes,u)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(e.materials,this.material[l]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];r.animations.push(s(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),d=o(e.images),u=o(e.shapes),h=o(e.skeletons),f=o(e.animations),g=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),d.length>0&&(i.images=d),u.length>0&&(i.shapes=u),h.length>0&&(i.skeletons=h),f.length>0&&(i.animations=f),g.length>0&&(i.nodes=g)}return i.object=r,i;function o(a){let l=[];for(let c in a){let d=a[c];delete d.metadata,l.push(d)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let r=e.children[i];this.add(r.clone())}return this}};It.DEFAULT_UP=new z(0,1,0);It.DEFAULT_MATRIX_AUTO_UPDATE=!0;It.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ai=new z,pr=new z,xf=new z,mr=new z,Yo=new z,Ko=new z,N0=new z,vf=new z,yf=new z,bf=new z,_f=new bt,wf=new bt,Mf=new bt,xr=class n{constructor(e=new z,t=new z,i=new z){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),Ai.subVectors(e,t),r.cross(Ai);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){Ai.subVectors(r,t),pr.subVectors(i,t),xf.subVectors(e,t);let o=Ai.dot(Ai),a=Ai.dot(pr),l=Ai.dot(xf),c=pr.dot(pr),d=pr.dot(xf),u=o*c-a*a;if(u===0)return s.set(0,0,0),null;let h=1/u,f=(c*l-a*d)*h,g=(o*d-a*l)*h;return s.set(1-f-g,g,f)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,mr)===null?!1:mr.x>=0&&mr.y>=0&&mr.x+mr.y<=1}static getInterpolation(e,t,i,r,s,o,a,l){return this.getBarycoord(e,t,i,r,mr)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,mr.x),l.addScaledVector(o,mr.y),l.addScaledVector(a,mr.z),l)}static getInterpolatedAttribute(e,t,i,r,s,o){return _f.setScalar(0),wf.setScalar(0),Mf.setScalar(0),_f.fromBufferAttribute(e,t),wf.fromBufferAttribute(e,i),Mf.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(_f,s.x),o.addScaledVector(wf,s.y),o.addScaledVector(Mf,s.z),o}static isFrontFacing(e,t,i,r){return Ai.subVectors(i,t),pr.subVectors(e,t),Ai.cross(pr).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ai.subVectors(this.c,this.b),pr.subVectors(this.a,this.b),Ai.cross(pr).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return n.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,r=this.b,s=this.c,o,a;Yo.subVectors(r,i),Ko.subVectors(s,i),vf.subVectors(e,i);let l=Yo.dot(vf),c=Ko.dot(vf);if(l<=0&&c<=0)return t.copy(i);yf.subVectors(e,r);let d=Yo.dot(yf),u=Ko.dot(yf);if(d>=0&&u<=d)return t.copy(r);let h=l*u-d*c;if(h<=0&&l>=0&&d<=0)return o=l/(l-d),t.copy(i).addScaledVector(Yo,o);bf.subVectors(e,s);let f=Yo.dot(bf),g=Ko.dot(bf);if(g>=0&&f<=g)return t.copy(s);let x=f*c-l*g;if(x<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(i).addScaledVector(Ko,a);let p=d*g-f*u;if(p<=0&&u-d>=0&&f-g>=0)return N0.subVectors(s,r),a=(u-d)/(u-d+(f-g)),t.copy(r).addScaledVector(N0,a);let m=1/(p+x+h);return o=x*m,a=h*m,t.copy(i).addScaledVector(Yo,o).addScaledVector(Ko,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},i1={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},os={h:0,s:0,l:0},ud={h:0,s:0,l:0};function Sf(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var qe=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ft){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,mt.toWorkingColorSpace(this,t),this}setRGB(e,t,i,r=mt.workingColorSpace){return this.r=e,this.g=t,this.b=i,mt.toWorkingColorSpace(this,r),this}setHSL(e,t,i,r=mt.workingColorSpace){if(e=pp(e,1),t=ct(t,0,1),i=ct(i,0,1),t===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+t):i+t-i*t,o=2*i-s;this.r=Sf(o,s,e+1/3),this.g=Sf(o,s,e),this.b=Sf(o,s,e-1/3)}return mt.toWorkingColorSpace(this,r),this}setStyle(e,t=ft){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ft){let i=i1[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=br(e.r),this.g=br(e.g),this.b=br(e.b),this}copyLinearToSRGB(e){return this.r=ra(e.r),this.g=ra(e.g),this.b=ra(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ft){return mt.fromWorkingColorSpace(wn.copy(this),e),Math.round(ct(wn.r*255,0,255))*65536+Math.round(ct(wn.g*255,0,255))*256+Math.round(ct(wn.b*255,0,255))}getHexString(e=ft){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=mt.workingColorSpace){mt.fromWorkingColorSpace(wn.copy(this),t);let i=wn.r,r=wn.g,s=wn.b,o=Math.max(i,r,s),a=Math.min(i,r,s),l,c,d=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=d<=.5?u/(o+a):u/(2-o-a),o){case i:l=(r-s)/u+(r<s?6:0);break;case r:l=(s-i)/u+2;break;case s:l=(i-r)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=d,e}getRGB(e,t=mt.workingColorSpace){return mt.fromWorkingColorSpace(wn.copy(this),t),e.r=wn.r,e.g=wn.g,e.b=wn.b,e}getStyle(e=ft){mt.fromWorkingColorSpace(wn.copy(this),e);let t=wn.r,i=wn.g,r=wn.b;return e!==ft?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(os),this.setHSL(os.h+e,os.s+t,os.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(os),e.getHSL(ud);let i=gl(os.h,ud.h,t),r=gl(os.s,ud.s,t),s=gl(os.l,ud.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},wn=new qe;qe.NAMES=i1;var Ib=0,Mn=class extends _r{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ib++}),this.uuid=hi(),this.name="",this.type="Material",this.blending=Os,this.side=Ri,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Nd,this.blendDst=Bd,this.blendEquation=ls,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new qe(0,0,0),this.blendAlpha=0,this.depthFunc=zs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Hf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Fs,this.stencilZFail=Fs,this.stencilZPass=Fs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Os&&(i.blending=this.blending),this.side!==Ri&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Nd&&(i.blendSrc=this.blendSrc),this.blendDst!==Bd&&(i.blendDst=this.blendDst),this.blendEquation!==ls&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==zs&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Hf&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Fs&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Fs&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Fs&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){let o=[];for(let a in s){let l=s[a];delete l.metadata,o.push(l)}return o}if(t){let s=r(e.textures),o=r(e.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},gt=class extends Mn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new qe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Hn,this.combine=hu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},vr=Pb();function Pb(){let n=new ArrayBuffer(4),e=new Float32Array(n),t=new Uint32Array(n),i=new Uint32Array(512),r=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(i[l]=0,i[l|256]=32768,r[l]=24,r[l|256]=24):c<-14?(i[l]=1024>>-c-14,i[l|256]=1024>>-c-14|32768,r[l]=-c-1,r[l|256]=-c-1):c<=15?(i[l]=c+15<<10,i[l|256]=c+15<<10|32768,r[l]=13,r[l|256]=13):c<128?(i[l]=31744,i[l|256]=64512,r[l]=24,r[l|256]=24):(i[l]=31744,i[l|256]=64512,r[l]=13,r[l|256]=13)}let s=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,d=0;for(;(c&8388608)===0;)c<<=1,d-=8388608;c&=-8388609,d+=947912704,s[l]=c|d}for(let l=1024;l<2048;++l)s[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)o[l]=l<<23;o[31]=1199570944,o[32]=2147483648;for(let l=33;l<63;++l)o[l]=2147483648+(l-32<<23);o[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(a[l]=1024);return{floatView:e,uint32View:t,baseTable:i,shiftTable:r,mantissaTable:s,exponentTable:o,offsetTable:a}}function Lb(n){Math.abs(n)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),n=ct(n,-65504,65504),vr.floatView[0]=n;let e=vr.uint32View[0],t=e>>23&511;return vr.baseTable[t]+((e&8388607)>>vr.shiftTable[t])}function Db(n){let e=n>>10;return vr.uint32View[0]=vr.mantissaTable[vr.offsetTable[e]+(n&1023)]+vr.exponentTable[e],vr.floatView[0]}var Ml=class{static toHalfFloat(e){return Lb(e)}static fromHalfFloat(e){return Db(e)}},$t=new z,hd=new be,Nb=0,Gt=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Nb++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Ud,this.updateRanges=[],this.gpuType=fi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)hd.fromBufferAttribute(this,t),hd.applyMatrix3(e),this.setXY(t,hd.x,hd.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)$t.fromBufferAttribute(this,t),$t.applyMatrix3(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)$t.fromBufferAttribute(this,t),$t.applyMatrix4(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)$t.fromBufferAttribute(this,t),$t.applyNormalMatrix(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)$t.fromBufferAttribute(this,t),$t.transformDirection(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Ei(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=At(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Ei(t,this.array)),t}setX(e,t){return this.normalized&&(t=At(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Ei(t,this.array)),t}setY(e,t){return this.normalized&&(t=At(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Ei(t,this.array)),t}setZ(e,t){return this.normalized&&(t=At(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Ei(t,this.array)),t}setW(e,t){return this.normalized&&(t=At(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=At(t,this.array),i=At(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=At(t,this.array),i=At(i,this.array),r=At(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=At(t,this.array),i=At(i,this.array),r=At(r,this.array),s=At(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Ud&&(e.usage=this.usage),e}};var Sl=class extends Gt{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Tl=class extends Gt{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var We=class extends Gt{constructor(e,t,i){super(new Float32Array(e),t,i)}},Bb=0,ui=new st,Tf=new It,Zo=new z,Zn=new mn,ol=new mn,rn=new z,dt=class n extends _r{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Bb++}),this.uuid=hi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(mp(e)?Tl:Sl)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new ot().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return ui.makeRotationFromQuaternion(e),this.applyMatrix4(ui),this}rotateX(e){return ui.makeRotationX(e),this.applyMatrix4(ui),this}rotateY(e){return ui.makeRotationY(e),this.applyMatrix4(ui),this}rotateZ(e){return ui.makeRotationZ(e),this.applyMatrix4(ui),this}translate(e,t,i){return ui.makeTranslation(e,t,i),this.applyMatrix4(ui),this}scale(e,t,i){return ui.makeScale(e,t,i),this.applyMatrix4(ui),this}lookAt(e){return Tf.lookAt(e),Tf.updateMatrix(),this.applyMatrix4(Tf.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Zo).negate(),this.translate(Zo.x,Zo.y,Zo.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let r=0,s=e.length;r<s;r++){let o=e[r];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new We(i,3))}else{let i=Math.min(e.length,t.count);for(let r=0;r<i;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new mn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){let s=t[i];Zn.setFromBufferAttribute(s),this.morphTargetsRelative?(rn.addVectors(this.boundingBox.min,Zn.min),this.boundingBox.expandByPoint(rn),rn.addVectors(this.boundingBox.max,Zn.max),this.boundingBox.expandByPoint(rn)):(this.boundingBox.expandByPoint(Zn.min),this.boundingBox.expandByPoint(Zn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new zn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(e){let i=this.boundingSphere.center;if(Zn.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){let a=t[s];ol.setFromBufferAttribute(a),this.morphTargetsRelative?(rn.addVectors(Zn.min,ol.min),Zn.expandByPoint(rn),rn.addVectors(Zn.max,ol.max),Zn.expandByPoint(rn)):(Zn.expandByPoint(ol.min),Zn.expandByPoint(ol.max))}Zn.getCenter(i);let r=0;for(let s=0,o=e.count;s<o;s++)rn.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(rn));if(t)for(let s=0,o=t.length;s<o;s++){let a=t[s],l=this.morphTargetsRelative;for(let c=0,d=a.count;c<d;c++)rn.fromBufferAttribute(a,c),l&&(Zo.fromBufferAttribute(e,c),rn.add(Zo)),r=Math.max(r,i.distanceToSquared(rn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Gt(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let R=0;R<i.count;R++)a[R]=new z,l[R]=new z;let c=new z,d=new z,u=new z,h=new be,f=new be,g=new be,x=new z,p=new z;function m(R,A,_){c.fromBufferAttribute(i,R),d.fromBufferAttribute(i,A),u.fromBufferAttribute(i,_),h.fromBufferAttribute(s,R),f.fromBufferAttribute(s,A),g.fromBufferAttribute(s,_),d.sub(c),u.sub(c),f.sub(h),g.sub(h);let T=1/(f.x*g.y-g.x*f.y);isFinite(T)&&(x.copy(d).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(T),p.copy(u).multiplyScalar(f.x).addScaledVector(d,-g.x).multiplyScalar(T),a[R].add(x),a[A].add(x),a[_].add(x),l[R].add(p),l[A].add(p),l[_].add(p))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let R=0,A=v.length;R<A;++R){let _=v[R],T=_.start,P=_.count;for(let I=T,N=T+P;I<N;I+=3)m(e.getX(I+0),e.getX(I+1),e.getX(I+2))}let b=new z,y=new z,w=new z,E=new z;function M(R){w.fromBufferAttribute(r,R),E.copy(w);let A=a[R];b.copy(A),b.sub(w.multiplyScalar(w.dot(A))).normalize(),y.crossVectors(E,A);let T=y.dot(l[R])<0?-1:1;o.setXYZW(R,b.x,b.y,b.z,T)}for(let R=0,A=v.length;R<A;++R){let _=v[R],T=_.start,P=_.count;for(let I=T,N=T+P;I<N;I+=3)M(e.getX(I+0)),M(e.getX(I+1)),M(e.getX(I+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Gt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let h=0,f=i.count;h<f;h++)i.setXYZ(h,0,0,0);let r=new z,s=new z,o=new z,a=new z,l=new z,c=new z,d=new z,u=new z;if(e)for(let h=0,f=e.count;h<f;h+=3){let g=e.getX(h+0),x=e.getX(h+1),p=e.getX(h+2);r.fromBufferAttribute(t,g),s.fromBufferAttribute(t,x),o.fromBufferAttribute(t,p),d.subVectors(o,s),u.subVectors(r,s),d.cross(u),a.fromBufferAttribute(i,g),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,p),a.add(d),l.add(d),c.add(d),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(p,c.x,c.y,c.z)}else for(let h=0,f=t.count;h<f;h+=3)r.fromBufferAttribute(t,h+0),s.fromBufferAttribute(t,h+1),o.fromBufferAttribute(t,h+2),d.subVectors(o,s),u.subVectors(r,s),d.cross(u),i.setXYZ(h+0,d.x,d.y,d.z),i.setXYZ(h+1,d.x,d.y,d.z),i.setXYZ(h+2,d.x,d.y,d.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)rn.fromBufferAttribute(e,t),rn.normalize(),e.setXYZ(t,rn.x,rn.y,rn.z)}toNonIndexed(){function e(a,l){let c=a.array,d=a.itemSize,u=a.normalized,h=new c.constructor(l.length*d),f=0,g=0;for(let x=0,p=l.length;x<p;x++){a.isInterleavedBufferAttribute?f=l[x]*a.data.stride+a.offset:f=l[x]*d;for(let m=0;m<d;m++)h[g++]=c[f++]}return new Gt(h,d,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,r=this.attributes;for(let a in r){let l=r[a],c=e(l,i);t.setAttribute(a,c)}let s=this.morphAttributes;for(let a in s){let l=[],c=s[a];for(let d=0,u=c.length;d<u;d++){let h=c[d],f=e(h,i);l.push(f)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let r={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],d=[];for(let u=0,h=c.length;u<h;u++){let f=c[u];d.push(f.toJSON(e.data))}d.length>0&&(r[l]=d,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let r=e.attributes;for(let c in r){let d=r[c];this.setAttribute(c,d.clone(t))}let s=e.morphAttributes;for(let c in s){let d=[],u=s[c];for(let h=0,f=u.length;h<f;h++)d.push(u[h].clone(t));this.morphAttributes[c]=d}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,d=o.length;c<d;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},B0=new st,Bs=new Ws,fd=new zn,U0=new z,pd=new z,md=new z,gd=new z,Af=new z,xd=new z,F0=new z,vd=new z,it=class extends It{constructor(e=new dt,t=new gt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){let i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(r,e);let a=this.morphTargetInfluences;if(s&&a){xd.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let d=a[l],u=s[l];d!==0&&(Af.fromBufferAttribute(u,e),o?xd.addScaledVector(Af,d):xd.addScaledVector(Af.sub(t),d))}t.add(xd)}return t}raycast(e,t){let i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),fd.copy(i.boundingSphere),fd.applyMatrix4(s),Bs.copy(e.ray).recast(e.near),!(fd.containsPoint(Bs.origin)===!1&&(Bs.intersectSphere(fd,U0)===null||Bs.origin.distanceToSquared(U0)>(e.far-e.near)**2))&&(B0.copy(s).invert(),Bs.copy(e.ray).applyMatrix4(B0),!(i.boundingBox!==null&&Bs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Bs)))}_computeIntersections(e,t,i){let r,s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,d=s.attributes.uv1,u=s.attributes.normal,h=s.groups,f=s.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=h.length;g<x;g++){let p=h[g],m=o[p.materialIndex],v=Math.max(p.start,f.start),b=Math.min(a.count,Math.min(p.start+p.count,f.start+f.count));for(let y=v,w=b;y<w;y+=3){let E=a.getX(y),M=a.getX(y+1),R=a.getX(y+2);r=yd(this,m,e,i,c,d,u,E,M,R),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=p.materialIndex,t.push(r))}}else{let g=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let p=g,m=x;p<m;p+=3){let v=a.getX(p),b=a.getX(p+1),y=a.getX(p+2);r=yd(this,o,e,i,c,d,u,v,b,y),r&&(r.faceIndex=Math.floor(p/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,x=h.length;g<x;g++){let p=h[g],m=o[p.materialIndex],v=Math.max(p.start,f.start),b=Math.min(l.count,Math.min(p.start+p.count,f.start+f.count));for(let y=v,w=b;y<w;y+=3){let E=y,M=y+1,R=y+2;r=yd(this,m,e,i,c,d,u,E,M,R),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=p.materialIndex,t.push(r))}}else{let g=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let p=g,m=x;p<m;p+=3){let v=p,b=p+1,y=p+2;r=yd(this,o,e,i,c,d,u,v,b,y),r&&(r.faceIndex=Math.floor(p/3),t.push(r))}}}};function Ub(n,e,t,i,r,s,o,a){let l;if(e.side===vn?l=i.intersectTriangle(o,s,r,!0,a):l=i.intersectTriangle(r,s,o,e.side===Ri,a),l===null)return null;vd.copy(a),vd.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(vd);return c<t.near||c>t.far?null:{distance:c,point:vd.clone(),object:n}}function yd(n,e,t,i,r,s,o,a,l,c){n.getVertexPosition(a,pd),n.getVertexPosition(l,md),n.getVertexPosition(c,gd);let d=Ub(n,e,t,i,pd,md,gd,F0);if(d){let u=new z;xr.getBarycoord(F0,pd,md,gd,u),r&&(d.uv=xr.getInterpolatedAttribute(r,a,l,c,u,new be)),s&&(d.uv1=xr.getInterpolatedAttribute(s,a,l,c,u,new be)),o&&(d.normal=xr.getInterpolatedAttribute(o,a,l,c,u,new z),d.normal.dot(i.direction)>0&&d.normal.multiplyScalar(-1));let h={a,b:l,c,normal:new z,materialIndex:0};xr.getNormal(pd,md,gd,h.normal),d.face=h,d.barycoord=u}return d}var gn=class n extends dt{constructor(e=1,t=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};let a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let l=[],c=[],d=[],u=[],h=0,f=0;g("z","y","x",-1,-1,i,t,e,o,s,0),g("z","y","x",1,-1,i,t,-e,o,s,1),g("x","z","y",1,1,e,i,t,r,o,2),g("x","z","y",1,-1,e,i,-t,r,o,3),g("x","y","z",1,-1,e,t,i,r,s,4),g("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new We(c,3)),this.setAttribute("normal",new We(d,3)),this.setAttribute("uv",new We(u,2));function g(x,p,m,v,b,y,w,E,M,R,A){let _=y/M,T=w/R,P=y/2,I=w/2,N=E/2,W=M+1,G=R+1,B=0,k=0,U=new z;for(let H=0;H<G;H++){let $=H*T-I;for(let ie=0;ie<W;ie++){let ae=ie*_-P;U[x]=ae*v,U[p]=$*b,U[m]=N,c.push(U.x,U.y,U.z),U[x]=0,U[p]=0,U[m]=E>0?1:-1,d.push(U.x,U.y,U.z),u.push(ie/M),u.push(1-H/R),B+=1}}for(let H=0;H<R;H++)for(let $=0;$<M;$++){let ie=h+$+W*H,ae=h+$+W*(H+1),O=h+($+1)+W*(H+1),Q=h+($+1)+W*H;l.push(ie,ae,Q),l.push(ae,O,Q),k+=6}a.addGroup(f,k,A),f+=k,h+=B}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function ro(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let r=n[t][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone():Array.isArray(r)?e[t][i]=r.slice():e[t][i]=r}}return e}function Tn(n){let e={};for(let t=0;t<n.length;t++){let i=ro(n[t]);for(let r in i)e[r]=i[r]}return e}function Fb(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function gp(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:mt.workingColorSpace}var r1={clone:ro,merge:Tn},Ob=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,zb=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Jt=class extends Mn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ob,this.fragmentShader=zb,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ro(e.uniforms),this.uniformsGroups=Fb(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},Al=class extends It{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new st,this.projectionMatrix=new st,this.projectionMatrixInverse=new st,this.coordinateSystem=qi}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},as=new z,O0=new be,z0=new be,Yt=class extends Al{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Vs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ml*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Vs*2*Math.atan(Math.tan(ml*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){as.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(as.x,as.y).multiplyScalar(-e/as.z),as.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(as.x,as.y).multiplyScalar(-e/as.z)}getViewSize(e,t){return this.getViewBounds(e,O0,z0),t.subVectors(z0,O0)}setViewOffset(e,t,i,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ml*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*r/l,t-=o.offsetY*i/c,r*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},jo=-90,Jo=1,Hd=class extends It{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Yt(jo,Jo,e,t);r.layers=this.layers,this.add(r);let s=new Yt(jo,Jo,e,t);s.layers=this.layers,this.add(s);let o=new Yt(jo,Jo,e,t);o.layers=this.layers,this.add(o);let a=new Yt(jo,Jo,e,t);a.layers=this.layers,this.add(a);let l=new Yt(jo,Jo,e,t);l.layers=this.layers,this.add(l);let c=new Yt(jo,Jo,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,r,s,o,a,l]=t;for(let c of t)this.remove(c);if(e===qi)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===bl)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,l,c,d]=this.children,u=e.getRenderTarget(),h=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(t,s),e.setRenderTarget(i,1,r),e.render(t,o),e.setRenderTarget(i,2,r),e.render(t,a),e.setRenderTarget(i,3,r),e.render(t,l),e.setRenderTarget(i,4,r),e.render(t,c),i.texture.generateMipmaps=x,e.setRenderTarget(i,5,r),e.render(t,d),e.setRenderTarget(u,h,f),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},El=class extends Vt{constructor(e=[],t=to,i,r,s,o,a,l,c,d){super(e,t,i,r,s,o,a,l,c,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Gd=class extends On{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new El(r,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:kn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new gn(5,5,5),s=new Jt({name:"CubemapFromEquirect",uniforms:ro(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:vn,blending:Er});s.uniforms.tEquirect.value=t;let o=new it(r,s),a=t.minFilter;return t.minFilter===Ii&&(t.minFilter=kn),new Hd(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){let s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,r);e.setRenderTarget(s)}},_t=class extends It{constructor(){super(),this.isGroup=!0,this.type="Group"}},Hb={type:"move"},da=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new _t,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new _t,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new _t,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let x of e.hand.values()){let p=t.getJointPose(x,i),m=this._getHandJoint(c,x);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let d=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],h=d.position.distanceTo(u.position),f=.02,g=.005;c.inputState.pinching&&h>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&h<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Hb)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new _t;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Rl=class n{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new qe(e),this.density=t}clone(){return new n(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var qs=class extends It{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Hn,this.environmentIntensity=1,this.environmentRotation=new Hn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Xs=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Ud,this.updateRanges=[],this.version=0,this.uuid=hi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=t.array[i+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=hi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=hi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Cn=new z,cs=class n{constructor(e,t,i,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)Cn.fromBufferAttribute(this,t),Cn.applyMatrix4(e),this.setXYZ(t,Cn.x,Cn.y,Cn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Cn.fromBufferAttribute(this,t),Cn.applyNormalMatrix(e),this.setXYZ(t,Cn.x,Cn.y,Cn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Cn.fromBufferAttribute(this,t),Cn.transformDirection(e),this.setXYZ(t,Cn.x,Cn.y,Cn.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=Ei(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=At(i,this.array)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=At(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=At(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=At(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=At(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Ei(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Ei(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Ei(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Ei(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=At(t,this.array),i=At(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=At(t,this.array),i=At(i,this.array),r=At(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=At(t,this.array),i=At(i,this.array),r=At(r,this.array),s=At(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return new Gt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},ds=class extends Mn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new qe(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Qo,al=new z,ea=new z,ta=new z,na=new be,ll=new be,s1=new st,bd=new z,cl=new z,_d=new z,H0=new be,Ef=new be,G0=new be,$s=class extends It{constructor(e=new ds){if(super(),this.isSprite=!0,this.type="Sprite",Qo===void 0){Qo=new dt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Xs(t,5);Qo.setIndex([0,1,2,0,2,3]),Qo.setAttribute("position",new cs(i,3,0,!1)),Qo.setAttribute("uv",new cs(i,2,3,!1))}this.geometry=Qo,this.material=e,this.center=new be(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ea.setFromMatrixScale(this.matrixWorld),s1.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),ta.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ea.multiplyScalar(-ta.z);let i=this.material.rotation,r,s;i!==0&&(s=Math.cos(i),r=Math.sin(i));let o=this.center;wd(bd.set(-.5,-.5,0),ta,o,ea,r,s),wd(cl.set(.5,-.5,0),ta,o,ea,r,s),wd(_d.set(.5,.5,0),ta,o,ea,r,s),H0.set(0,0),Ef.set(1,0),G0.set(1,1);let a=e.ray.intersectTriangle(bd,cl,_d,!1,al);if(a===null&&(wd(cl.set(-.5,.5,0),ta,o,ea,r,s),Ef.set(0,1),a=e.ray.intersectTriangle(bd,_d,cl,!1,al),a===null))return;let l=e.ray.origin.distanceTo(al);l<e.near||l>e.far||t.push({distance:l,point:al.clone(),uv:xr.getInterpolation(al,bd,cl,_d,H0,Ef,G0,new be),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function wd(n,e,t,i,r,s){na.subVectors(n,t).addScalar(.5).multiply(i),r!==void 0?(ll.x=s*na.x-r*na.y,ll.y=r*na.x+s*na.y):ll.copy(na),n.copy(e),n.x+=ll.x,n.y+=ll.y,n.applyMatrix4(s1)}var V0=new z,W0=new bt,q0=new bt,Gb=new z,X0=new st,Md=new z,Rf=new zn,$0=new st,Cf=new Ws,Cl=class extends it{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Uf,this.bindMatrix=new st,this.bindMatrixInverse=new st,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new mn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,Md),this.boundingBox.expandByPoint(Md)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new zn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,Md),this.boundingSphere.expandByPoint(Md)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let i=this.material,r=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Rf.copy(this.boundingSphere),Rf.applyMatrix4(r),e.ray.intersectsSphere(Rf)!==!1&&($0.copy(r).invert(),Cf.copy(e.ray).applyMatrix4($0),!(this.boundingBox!==null&&Cf.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Cf)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new bt,t=this.geometry.attributes.skinWeight;for(let i=0,r=t.count;i<r;i++){e.fromBufferAttribute(t,i);let s=1/e.manhattanLength();s!==1/0?e.multiplyScalar(s):e.set(1,0,0,0),t.setXYZW(i,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Uf?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Hg?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let i=this.skeleton,r=this.geometry;W0.fromBufferAttribute(r.attributes.skinIndex,e),q0.fromBufferAttribute(r.attributes.skinWeight,e),V0.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let s=0;s<4;s++){let o=q0.getComponent(s);if(o!==0){let a=W0.getComponent(s);X0.multiplyMatrices(i.bones[a].matrixWorld,i.boneInverses[a]),t.addScaledVector(Gb.copy(V0).applyMatrix4(X0),o)}}return t.applyMatrix4(this.bindMatrixInverse)}},ua=class extends It{constructor(){super(),this.isBone=!0,this.type="Bone"}},Ys=class extends Vt{constructor(e=null,t=1,i=1,r,s,o,a,l,c=fn,d=fn,u,h){super(null,o,a,l,c,d,r,s,u,h),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Y0=new st,Vb=new st,kl=class n{constructor(e=[],t=[]){this.uuid=hi(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,r=this.bones.length;i<r;i++)this.boneInverses.push(new st)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let i=new st;this.bones[e]&&i.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&i.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let e=this.bones,t=this.boneInverses,i=this.boneMatrices,r=this.boneTexture;for(let s=0,o=e.length;s<o;s++){let a=e[s]?e[s].matrixWorld:Vb;Y0.multiplyMatrices(a,t[s]),Y0.toArray(i,s*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new n(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let i=new Ys(t,e,e,Pn,fi);return i.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=i,this}getBoneByName(e){for(let t=0,i=this.bones.length;t<i;t++){let r=this.bones[t];if(r.name===e)return r}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let i=0,r=e.bones.length;i<r;i++){let s=e.bones[i],o=t[s];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",s),o=new ua),this.bones.push(o),this.boneInverses.push(new st().fromArray(e.boneInverses[i]))}return this.init(),this}toJSON(){let e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,i=this.boneInverses;for(let r=0,s=t.length;r<s;r++){let o=t[r];e.bones.push(o.uuid);let a=i[r];e.boneInverses.push(a.toArray())}return e}},us=class extends Gt{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ia=new st,K0=new st,Sd=[],Z0=new mn,Wb=new st,dl=new it,ul=new zn,Il=class extends it{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new us(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,Wb)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new mn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,ia),Z0.copy(e.boundingBox).applyMatrix4(ia),this.boundingBox.union(Z0)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new zn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,ia),ul.copy(e.boundingSphere).applyMatrix4(ia),this.boundingSphere.union(ul)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=i.length+1,o=e*s+1;for(let a=0;a<i.length;a++)i[a]=r[o+a]}raycast(e,t){let i=this.matrixWorld,r=this.count;if(dl.geometry=this.geometry,dl.material=this.material,dl.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ul.copy(this.boundingSphere),ul.applyMatrix4(i),e.ray.intersectsSphere(ul)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,ia),K0.multiplyMatrices(i,ia),dl.matrixWorld=K0,dl.raycast(e,Sd);for(let o=0,a=Sd.length;o<a;o++){let l=Sd[o];l.instanceId=s,l.object=this,t.push(l)}Sd.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new us(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let i=t.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new Ys(new Float32Array(r*this.count),r,this.count,vu,fi));let s=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=r*e;s[l]=a,s.set(i,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},kf=new z,qb=new z,Xb=new ot,Vi=class{constructor(e=new z(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let r=kf.subVectors(i,t).cross(qb.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(kf),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(i,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Xb.getNormalMatrix(e),r=this.coplanarPoint(kf).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Us=new zn,Td=new z,ha=class{constructor(e=new Vi,t=new Vi,i=new Vi,r=new Vi,s=new Vi,o=new Vi){this.planes=[e,t,i,r,s,o]}set(e,t,i,r,s,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=qi){let i=this.planes,r=e.elements,s=r[0],o=r[1],a=r[2],l=r[3],c=r[4],d=r[5],u=r[6],h=r[7],f=r[8],g=r[9],x=r[10],p=r[11],m=r[12],v=r[13],b=r[14],y=r[15];if(i[0].setComponents(l-s,h-c,p-f,y-m).normalize(),i[1].setComponents(l+s,h+c,p+f,y+m).normalize(),i[2].setComponents(l+o,h+d,p+g,y+v).normalize(),i[3].setComponents(l-o,h-d,p-g,y-v).normalize(),i[4].setComponents(l-a,h-u,p-x,y-b).normalize(),t===qi)i[5].setComponents(l+a,h+u,p+x,y+b).normalize();else if(t===bl)i[5].setComponents(a,u,x,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Us.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Us.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Us)}intersectsSprite(e){return Us.center.set(0,0,0),Us.radius=.7071067811865476,Us.applyMatrix4(e.matrixWorld),this.intersectsSphere(Us)}intersectsSphere(e){let t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let r=t[i];if(Td.x=r.normal.x>0?e.max.x:e.min.x,Td.y=r.normal.y>0?e.max.y:e.min.y,Td.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Td)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var fa=class extends Mn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new qe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Vd=new z,Wd=new z,j0=new st,hl=new Ws,Ad=new zn,If=new z,J0=new z,Ks=class extends It{constructor(e=new dt,t=new fa){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let r=1,s=t.count;r<s;r++)Vd.fromBufferAttribute(t,r-1),Wd.fromBufferAttribute(t,r),i[r]=i[r-1],i[r]+=Vd.distanceTo(Wd);e.setAttribute("lineDistance",new We(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let i=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Ad.copy(i.boundingSphere),Ad.applyMatrix4(r),Ad.radius+=s,e.ray.intersectsSphere(Ad)===!1)return;j0.copy(r).invert(),hl.copy(e.ray).applyMatrix4(j0);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,d=i.index,h=i.attributes.position;if(d!==null){let f=Math.max(0,o.start),g=Math.min(d.count,o.start+o.count);for(let x=f,p=g-1;x<p;x+=c){let m=d.getX(x),v=d.getX(x+1),b=Ed(this,e,hl,l,m,v,x);b&&t.push(b)}if(this.isLineLoop){let x=d.getX(g-1),p=d.getX(f),m=Ed(this,e,hl,l,x,p,g-1);m&&t.push(m)}}else{let f=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let x=f,p=g-1;x<p;x+=c){let m=Ed(this,e,hl,l,x,x+1,x);m&&t.push(m)}if(this.isLineLoop){let x=Ed(this,e,hl,l,g-1,f,g-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function Ed(n,e,t,i,r,s,o){let a=n.geometry.attributes.position;if(Vd.fromBufferAttribute(a,r),Wd.fromBufferAttribute(a,s),t.distanceSqToSegment(Vd,Wd,If,J0)>i)return;If.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(If);if(!(c<e.near||c>e.far))return{distance:c,point:J0.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}var Q0=new z,eg=new z,Pl=class extends Ks{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let r=0,s=t.count;r<s;r+=2)Q0.fromBufferAttribute(t,r),eg.fromBufferAttribute(t,r+1),i[r]=r===0?0:i[r-1],i[r+1]=i[r]+Q0.distanceTo(eg);e.setAttribute("lineDistance",new We(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Ll=class extends Ks{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Ci=class extends Mn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new qe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},tg=new st,Gf=new Ws,Rd=new zn,Cd=new z,Xi=class extends It{constructor(e=new dt,t=new Ci){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let i=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Rd.copy(i.boundingSphere),Rd.applyMatrix4(r),Rd.radius+=s,e.ray.intersectsSphere(Rd)===!1)return;tg.copy(r).invert(),Gf.copy(e.ray).applyMatrix4(tg);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,u=i.attributes.position;if(c!==null){let h=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let g=h,x=f;g<x;g++){let p=c.getX(g);Cd.fromBufferAttribute(u,p),ng(Cd,p,l,r,e,t,this)}}else{let h=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let g=h,x=f;g<x;g++)Cd.fromBufferAttribute(u,g),ng(Cd,g,l,r,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function ng(n,e,t,i,r,s,o){let a=Gf.distanceSqToPoint(n);if(a<t){let l=new z;Gf.closestPointToPoint(n,l),l.applyMatrix4(i);let c=r.ray.origin.distanceTo(l);if(c<r.near||c>r.far)return;s.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var jn=class extends Vt{constructor(e,t,i,r,s,o,a,l,c){super(e,t,i,r,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Zs=class extends Vt{constructor(e,t,i=fs,r,s,o,a=fn,l=fn,c,d=aa){if(d!==aa&&d!==_a)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");super(null,r,s,o,a,l,d,i,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ca(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Jn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,r=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),s+=i.distanceTo(r),t.push(s),r=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),r=0,s=i.length,o;t?o=t:o=e*i[s-1];let a=0,l=s-1,c;for(;a<=l;)if(r=Math.floor(a+(l-a)/2),c=i[r]-o,c<0)a=r+1;else if(c>0)l=r-1;else{l=r;break}if(r=l,i[r]===o)return r/(s-1);let d=i[r],h=i[r+1]-d,f=(o-d)/h;return(r+f)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);let o=this.getPoint(r),a=this.getPoint(s),l=t||(o.isVector2?new be:new z);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new z,r=[],s=[],o=[],a=new z,l=new st;for(let f=0;f<=e;f++){let g=f/e;r[f]=this.getTangentAt(g,new z)}s[0]=new z,o[0]=new z;let c=Number.MAX_VALUE,d=Math.abs(r[0].x),u=Math.abs(r[0].y),h=Math.abs(r[0].z);d<=c&&(c=d,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),h<=c&&i.set(0,0,1),a.crossVectors(r[0],i).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let f=1;f<=e;f++){if(s[f]=s[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(r[f-1],r[f]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(ct(r[f-1].dot(r[f]),-1,1));s[f].applyMatrix4(l.makeRotationAxis(a,g))}o[f].crossVectors(r[f],s[f])}if(t===!0){let f=Math.acos(ct(s[0].dot(s[e]),-1,1));f/=e,r[0].dot(a.crossVectors(s[0],s[e]))>0&&(f=-f);for(let g=1;g<=e;g++)s[g].applyMatrix4(l.makeRotationAxis(r[g],f*g)),o[g].crossVectors(r[g],s[g])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},pa=class extends Jn{constructor(e=0,t=0,i=1,r=1,s=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new be){let i=t,r=Math.PI*2,s=this.aEndAngle-this.aStartAngle,o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);let a=this.aStartAngle+e*s,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let d=Math.cos(this.aRotation),u=Math.sin(this.aRotation),h=l-this.aX,f=c-this.aY;l=h*d-f*u+this.aX,c=h*u+f*d+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},qd=class extends pa{constructor(e,t,i,r,s,o){super(e,t,i,i,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}};function xp(){let n=0,e=0,t=0,i=0;function r(s,o,a,l){n=s,e=a,t=-3*s+3*o-2*a-l,i=2*s-2*o+a+l}return{initCatmullRom:function(s,o,a,l,c){r(o,a,c*(a-s),c*(l-o))},initNonuniformCatmullRom:function(s,o,a,l,c,d,u){let h=(o-s)/c-(a-s)/(c+d)+(a-o)/d,f=(a-o)/d-(l-o)/(d+u)+(l-a)/u;h*=d,f*=d,r(o,a,h,f)},calc:function(s){let o=s*s,a=o*s;return n+e*s+t*o+i*a}}}var kd=new z,Pf=new xp,Lf=new xp,Df=new xp,$i=class extends Jn{constructor(e=[],t=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=r}getPoint(e,t=new z){let i=t,r=this.points,s=r.length,o=(s-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let c,d;this.closed||a>0?c=r[(a-1)%s]:(kd.subVectors(r[0],r[1]).add(r[0]),c=kd);let u=r[a%s],h=r[(a+1)%s];if(this.closed||a+2<s?d=r[(a+2)%s]:(kd.subVectors(r[s-1],r[s-2]).add(r[s-1]),d=kd),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(u),f),x=Math.pow(u.distanceToSquared(h),f),p=Math.pow(h.distanceToSquared(d),f);x<1e-4&&(x=1),g<1e-4&&(g=x),p<1e-4&&(p=x),Pf.initNonuniformCatmullRom(c.x,u.x,h.x,d.x,g,x,p),Lf.initNonuniformCatmullRom(c.y,u.y,h.y,d.y,g,x,p),Df.initNonuniformCatmullRom(c.z,u.z,h.z,d.z,g,x,p)}else this.curveType==="catmullrom"&&(Pf.initCatmullRom(c.x,u.x,h.x,d.x,this.tension),Lf.initCatmullRom(c.y,u.y,h.y,d.y,this.tension),Df.initCatmullRom(c.z,u.z,h.z,d.z,this.tension));return i.set(Pf.calc(l),Lf.calc(l),Df.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new z().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function ig(n,e,t,i,r){let s=(i-e)*.5,o=(r-t)*.5,a=n*n,l=n*a;return(2*t-2*i+s+o)*l+(-3*t+3*i-2*s-o)*a+s*n+t}function $b(n,e){let t=1-n;return t*t*e}function Yb(n,e){return 2*(1-n)*n*e}function Kb(n,e){return n*n*e}function xl(n,e,t,i){return $b(n,e)+Yb(n,t)+Kb(n,i)}function Zb(n,e){let t=1-n;return t*t*t*e}function jb(n,e){let t=1-n;return 3*t*t*n*e}function Jb(n,e){return 3*(1-n)*n*n*e}function Qb(n,e){return n*n*n*e}function vl(n,e,t,i,r){return Zb(n,e)+jb(n,t)+Jb(n,i)+Qb(n,r)}var Dl=class extends Jn{constructor(e=new be,t=new be,i=new be,r=new be){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new be){let i=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(vl(e,r.x,s.x,o.x,a.x),vl(e,r.y,s.y,o.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Xd=class extends Jn{constructor(e=new z,t=new z,i=new z,r=new z){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new z){let i=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(vl(e,r.x,s.x,o.x,a.x),vl(e,r.y,s.y,o.y,a.y),vl(e,r.z,s.z,o.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Nl=class extends Jn{constructor(e=new be,t=new be){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new be){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new be){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},$d=class extends Jn{constructor(e=new z,t=new z){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new z){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new z){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Bl=class extends Jn{constructor(e=new be,t=new be,i=new be){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new be){let i=t,r=this.v0,s=this.v1,o=this.v2;return i.set(xl(e,r.x,s.x,o.x),xl(e,r.y,s.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ul=class extends Jn{constructor(e=new z,t=new z,i=new z){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new z){let i=t,r=this.v0,s=this.v1,o=this.v2;return i.set(xl(e,r.x,s.x,o.x),xl(e,r.y,s.y,o.y),xl(e,r.z,s.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Fl=class extends Jn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new be){let i=t,r=this.points,s=(r.length-1)*e,o=Math.floor(s),a=s-o,l=r[o===0?o:o-1],c=r[o],d=r[o>r.length-2?r.length-1:o+1],u=r[o>r.length-3?r.length-1:o+2];return i.set(ig(a,l.x,c.x,d.x,u.x),ig(a,l.y,c.y,d.y,u.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new be().fromArray(r))}return this}},Yd=Object.freeze({__proto__:null,ArcCurve:qd,CatmullRomCurve3:$i,CubicBezierCurve:Dl,CubicBezierCurve3:Xd,EllipseCurve:pa,LineCurve:Nl,LineCurve3:$d,QuadraticBezierCurve:Bl,QuadraticBezierCurve3:Ul,SplineCurve:Fl}),Kd=class extends Jn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Yd[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),r=this.getCurveLengths(),s=0;for(;s<r.length;){if(r[s]>=i){let o=r[s]-i,a=this.curves[s],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,r=this.curves.length;i<r;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let r=0,s=this.curves;r<s.length;r++){let o=s[r],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let d=l[c];i&&i.equals(d)||(t.push(d),i=d)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let r=e.curves[t];this.curves.push(new Yd[r.type]().fromJSON(r))}return this}},Ol=class extends Kd{constructor(e){super(),this.type="Path",this.currentPoint=new be,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new Nl(this.currentPoint.clone(),new be(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,r){let s=new Bl(this.currentPoint.clone(),new be(e,t),new be(i,r));return this.curves.push(s),this.currentPoint.set(i,r),this}bezierCurveTo(e,t,i,r,s,o){let a=new Dl(this.currentPoint.clone(),new be(e,t),new be(i,r),new be(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new Fl(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,r,s,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,i,r,s,o),this}absarc(e,t,i,r,s,o){return this.absellipse(e,t,i,i,r,s,o),this}ellipse(e,t,i,r,s,o,a,l){let c=this.currentPoint.x,d=this.currentPoint.y;return this.absellipse(e+c,t+d,i,r,s,o,a,l),this}absellipse(e,t,i,r,s,o,a,l){let c=new pa(e,t,i,r,s,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let d=c.getPoint(1);return this.currentPoint.copy(d),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},wr=class n extends dt{constructor(e=[new be(0,-.5),new be(.5,0),new be(0,.5)],t=12,i=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:r},t=Math.floor(t),r=ct(r,0,Math.PI*2);let s=[],o=[],a=[],l=[],c=[],d=1/t,u=new z,h=new be,f=new z,g=new z,x=new z,p=0,m=0;for(let v=0;v<=e.length-1;v++)switch(v){case 0:p=e[v+1].x-e[v].x,m=e[v+1].y-e[v].y,f.x=m*1,f.y=-p,f.z=m*0,x.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case e.length-1:l.push(x.x,x.y,x.z);break;default:p=e[v+1].x-e[v].x,m=e[v+1].y-e[v].y,f.x=m*1,f.y=-p,f.z=m*0,g.copy(f),f.x+=x.x,f.y+=x.y,f.z+=x.z,f.normalize(),l.push(f.x,f.y,f.z),x.copy(g)}for(let v=0;v<=t;v++){let b=i+v*d*r,y=Math.sin(b),w=Math.cos(b);for(let E=0;E<=e.length-1;E++){u.x=e[E].x*y,u.y=e[E].y,u.z=e[E].x*w,o.push(u.x,u.y,u.z),h.x=v/t,h.y=E/(e.length-1),a.push(h.x,h.y);let M=l[3*E+0]*y,R=l[3*E+1],A=l[3*E+0]*w;c.push(M,R,A)}}for(let v=0;v<t;v++)for(let b=0;b<e.length-1;b++){let y=b+v*e.length,w=y,E=y+e.length,M=y+e.length+1,R=y+1;s.push(w,E,R),s.push(M,R,E)}this.setIndex(s),this.setAttribute("position",new We(o,3)),this.setAttribute("uv",new We(a,2)),this.setAttribute("normal",new We(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}};var zl=class n extends dt{constructor(e=1,t=32,i=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:r},t=Math.max(3,t);let s=[],o=[],a=[],l=[],c=new z,d=new be;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,h=3;u<=t;u++,h+=3){let f=i+u/t*r;c.x=e*Math.cos(f),c.y=e*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),d.x=(o[h]/e+1)/2,d.y=(o[h+1]/e+1)/2,l.push(d.x,d.y)}for(let u=1;u<=t;u++)s.push(u,u+1,0);this.setIndex(s),this.setAttribute("position",new We(o,3)),this.setAttribute("normal",new We(a,3)),this.setAttribute("uv",new We(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Sn=class n extends dt{constructor(e=1,t=1,i=1,r=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};let c=this;r=Math.floor(r),s=Math.floor(s);let d=[],u=[],h=[],f=[],g=0,x=[],p=i/2,m=0;v(),o===!1&&(e>0&&b(!0),t>0&&b(!1)),this.setIndex(d),this.setAttribute("position",new We(u,3)),this.setAttribute("normal",new We(h,3)),this.setAttribute("uv",new We(f,2));function v(){let y=new z,w=new z,E=0,M=(t-e)/i;for(let R=0;R<=s;R++){let A=[],_=R/s,T=_*(t-e)+e;for(let P=0;P<=r;P++){let I=P/r,N=I*l+a,W=Math.sin(N),G=Math.cos(N);w.x=T*W,w.y=-_*i+p,w.z=T*G,u.push(w.x,w.y,w.z),y.set(W,M,G).normalize(),h.push(y.x,y.y,y.z),f.push(I,1-_),A.push(g++)}x.push(A)}for(let R=0;R<r;R++)for(let A=0;A<s;A++){let _=x[A][R],T=x[A+1][R],P=x[A+1][R+1],I=x[A][R+1];(e>0||A!==0)&&(d.push(_,T,I),E+=3),(t>0||A!==s-1)&&(d.push(T,P,I),E+=3)}c.addGroup(m,E,0),m+=E}function b(y){let w=g,E=new be,M=new z,R=0,A=y===!0?e:t,_=y===!0?1:-1;for(let P=1;P<=r;P++)u.push(0,p*_,0),h.push(0,_,0),f.push(.5,.5),g++;let T=g;for(let P=0;P<=r;P++){let N=P/r*l+a,W=Math.cos(N),G=Math.sin(N);M.x=A*G,M.y=p*_,M.z=A*W,u.push(M.x,M.y,M.z),h.push(0,_,0),E.x=W*.5+.5,E.y=G*.5*_+.5,f.push(E.x,E.y),g++}for(let P=0;P<r;P++){let I=w+P,N=T+P;y===!0?d.push(N,N+1,I):d.push(N+1,N,I),R+=3}c.addGroup(m,R,y===!0?1:2),m+=R}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Hl=class n extends dt{constructor(e=[],t=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:r};let s=[],o=[];a(r),c(i),d(),this.setAttribute("position",new We(s,3)),this.setAttribute("normal",new We(s.slice(),3)),this.setAttribute("uv",new We(o,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function a(v){let b=new z,y=new z,w=new z;for(let E=0;E<t.length;E+=3)f(t[E+0],b),f(t[E+1],y),f(t[E+2],w),l(b,y,w,v)}function l(v,b,y,w){let E=w+1,M=[];for(let R=0;R<=E;R++){M[R]=[];let A=v.clone().lerp(y,R/E),_=b.clone().lerp(y,R/E),T=E-R;for(let P=0;P<=T;P++)P===0&&R===E?M[R][P]=A:M[R][P]=A.clone().lerp(_,P/T)}for(let R=0;R<E;R++)for(let A=0;A<2*(E-R)-1;A++){let _=Math.floor(A/2);A%2===0?(h(M[R][_+1]),h(M[R+1][_]),h(M[R][_])):(h(M[R][_+1]),h(M[R+1][_+1]),h(M[R+1][_]))}}function c(v){let b=new z;for(let y=0;y<s.length;y+=3)b.x=s[y+0],b.y=s[y+1],b.z=s[y+2],b.normalize().multiplyScalar(v),s[y+0]=b.x,s[y+1]=b.y,s[y+2]=b.z}function d(){let v=new z;for(let b=0;b<s.length;b+=3){v.x=s[b+0],v.y=s[b+1],v.z=s[b+2];let y=p(v)/2/Math.PI+.5,w=m(v)/Math.PI+.5;o.push(y,1-w)}g(),u()}function u(){for(let v=0;v<o.length;v+=6){let b=o[v+0],y=o[v+2],w=o[v+4],E=Math.max(b,y,w),M=Math.min(b,y,w);E>.9&&M<.1&&(b<.2&&(o[v+0]+=1),y<.2&&(o[v+2]+=1),w<.2&&(o[v+4]+=1))}}function h(v){s.push(v.x,v.y,v.z)}function f(v,b){let y=v*3;b.x=e[y+0],b.y=e[y+1],b.z=e[y+2]}function g(){let v=new z,b=new z,y=new z,w=new z,E=new be,M=new be,R=new be;for(let A=0,_=0;A<s.length;A+=9,_+=6){v.set(s[A+0],s[A+1],s[A+2]),b.set(s[A+3],s[A+4],s[A+5]),y.set(s[A+6],s[A+7],s[A+8]),E.set(o[_+0],o[_+1]),M.set(o[_+2],o[_+3]),R.set(o[_+4],o[_+5]),w.copy(v).add(b).add(y).divideScalar(3);let T=p(w);x(E,_+0,v,T),x(M,_+2,b,T),x(R,_+4,y,T)}}function x(v,b,y,w){w<0&&v.x===1&&(o[b]=v.x-1),y.x===0&&y.z===0&&(o[b]=w/2/Math.PI+.5)}function p(v){return Math.atan2(v.z,-v.x)}function m(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.details)}},Gl=class n extends Hl{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,r=1/i,s=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-i,0,-r,i,0,r,-i,0,r,i,-r,-i,0,-r,i,0,r,-i,0,r,i,0,-i,0,-r,i,0,-r,-i,0,r,i,0,r],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(s,o,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}};var hs=class extends Ol{constructor(e){super(e),this.uuid=hi(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,r=this.holes.length;i<r;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let r=e.holes[t];this.holes.push(new Ol().fromJSON(r))}return this}};function e2(n,e,t=2){let i=e&&e.length,r=i?e[0]*t:n.length,s=o1(n,0,r,t,!0),o=[];if(!s||s.next===s.prev)return o;let a,l,c;if(i&&(s=s2(n,e,s,t)),n.length>80*t){a=1/0,l=1/0;let d=-1/0,u=-1/0;for(let h=t;h<r;h+=t){let f=n[h],g=n[h+1];f<a&&(a=f),g<l&&(l=g),f>d&&(d=f),g>u&&(u=g)}c=Math.max(d-a,u-l),c=c!==0?32767/c:0}return Vl(s,o,t,a,l,c,0),o}function o1(n,e,t,i,r){let s;if(r===g2(n,e,t,i)>0)for(let o=e;o<t;o+=i)s=rg(o/i|0,n[o],n[o+1],s);else for(let o=t-i;o>=e;o-=i)s=rg(o/i|0,n[o],n[o+1],s);return s&&ma(s,s.next)&&(ql(s),s=s.next),s}function js(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(ma(t,t.next)||Ut(t.prev,t,t.next)===0)){if(ql(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function Vl(n,e,t,i,r,s,o){if(!n)return;!o&&s&&d2(n,i,r,s);let a=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(s?n2(n,i,r,s):t2(n)){e.push(l.i,n.i,c.i),ql(n),n=c.next,a=c.next;continue}if(n=c,n===a){o?o===1?(n=i2(js(n),e),Vl(n,e,t,i,r,s,2)):o===2&&r2(n,e,t,i,r,s):Vl(js(n),e,t,i,r,s,1);break}}}function t2(n){let e=n.prev,t=n,i=n.next;if(Ut(e,t,i)>=0)return!1;let r=e.x,s=t.x,o=i.x,a=e.y,l=t.y,c=i.y,d=Math.min(r,s,o),u=Math.min(a,l,c),h=Math.max(r,s,o),f=Math.max(a,l,c),g=i.next;for(;g!==e;){if(g.x>=d&&g.x<=h&&g.y>=u&&g.y<=f&&pl(r,a,s,l,o,c,g.x,g.y)&&Ut(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function n2(n,e,t,i){let r=n.prev,s=n,o=n.next;if(Ut(r,s,o)>=0)return!1;let a=r.x,l=s.x,c=o.x,d=r.y,u=s.y,h=o.y,f=Math.min(a,l,c),g=Math.min(d,u,h),x=Math.max(a,l,c),p=Math.max(d,u,h),m=Vf(f,g,e,t,i),v=Vf(x,p,e,t,i),b=n.prevZ,y=n.nextZ;for(;b&&b.z>=m&&y&&y.z<=v;){if(b.x>=f&&b.x<=x&&b.y>=g&&b.y<=p&&b!==r&&b!==o&&pl(a,d,l,u,c,h,b.x,b.y)&&Ut(b.prev,b,b.next)>=0||(b=b.prevZ,y.x>=f&&y.x<=x&&y.y>=g&&y.y<=p&&y!==r&&y!==o&&pl(a,d,l,u,c,h,y.x,y.y)&&Ut(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;b&&b.z>=m;){if(b.x>=f&&b.x<=x&&b.y>=g&&b.y<=p&&b!==r&&b!==o&&pl(a,d,l,u,c,h,b.x,b.y)&&Ut(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;y&&y.z<=v;){if(y.x>=f&&y.x<=x&&y.y>=g&&y.y<=p&&y!==r&&y!==o&&pl(a,d,l,u,c,h,y.x,y.y)&&Ut(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function i2(n,e){let t=n;do{let i=t.prev,r=t.next.next;!ma(i,r)&&l1(i,t,t.next,r)&&Wl(i,r)&&Wl(r,i)&&(e.push(i.i,t.i,r.i),ql(t),ql(t.next),t=n=r),t=t.next}while(t!==n);return js(t)}function r2(n,e,t,i,r,s){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&f2(o,a)){let l=c1(o,a);o=js(o,o.next),l=js(l,l.next),Vl(o,e,t,i,r,s,0),Vl(l,e,t,i,r,s,0);return}a=a.next}o=o.next}while(o!==n)}function s2(n,e,t,i){let r=[];for(let s=0,o=e.length;s<o;s++){let a=e[s]*i,l=s<o-1?e[s+1]*i:n.length,c=o1(n,a,l,i,!1);c===c.next&&(c.steiner=!0),r.push(h2(c))}r.sort(o2);for(let s=0;s<r.length;s++)t=a2(r[s],t);return t}function o2(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),r=(e.next.y-e.y)/(e.next.x-e.x);t=i-r}return t}function a2(n,e){let t=l2(n,e);if(!t)return e;let i=c1(t,n);return js(i,i.next),js(t,t.next)}function l2(n,e){let t=e,i=n.x,r=n.y,s=-1/0,o;if(ma(n,t))return t;do{if(ma(n,t.next))return t.next;if(r<=t.y&&r>=t.next.y&&t.next.y!==t.y){let u=t.x+(r-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=i&&u>s&&(s=u,o=t.x<t.next.x?t:t.next,u===i))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,l=o.x,c=o.y,d=1/0;t=o;do{if(i>=t.x&&t.x>=l&&i!==t.x&&a1(r<c?i:s,r,l,c,r<c?s:i,r,t.x,t.y)){let u=Math.abs(r-t.y)/(i-t.x);Wl(t,n)&&(u<d||u===d&&(t.x>o.x||t.x===o.x&&c2(o,t)))&&(o=t,d=u)}t=t.next}while(t!==a);return o}function c2(n,e){return Ut(n.prev,n,e.prev)<0&&Ut(e.next,n,n.next)<0}function d2(n,e,t,i){let r=n;do r.z===0&&(r.z=Vf(r.x,r.y,e,t,i)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==n);r.prevZ.nextZ=null,r.prevZ=null,u2(r)}function u2(n){let e,t=1;do{let i=n,r;n=null;let s=null;for(e=0;i;){e++;let o=i,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||i.z<=o.z)?(r=i,i=i.nextZ,a--):(r=o,o=o.nextZ,l--),s?s.nextZ=r:n=r,r.prevZ=s,s=r;i=o}s.nextZ=null,t*=2}while(e>1);return n}function Vf(n,e,t,i,r){return n=(n-t)*r|0,e=(e-i)*r|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function h2(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function a1(n,e,t,i,r,s,o,a){return(r-o)*(e-a)>=(n-o)*(s-a)&&(n-o)*(i-a)>=(t-o)*(e-a)&&(t-o)*(s-a)>=(r-o)*(i-a)}function pl(n,e,t,i,r,s,o,a){return!(n===o&&e===a)&&a1(n,e,t,i,r,s,o,a)}function f2(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!p2(n,e)&&(Wl(n,e)&&Wl(e,n)&&m2(n,e)&&(Ut(n.prev,n,e.prev)||Ut(n,e.prev,e))||ma(n,e)&&Ut(n.prev,n,n.next)>0&&Ut(e.prev,e,e.next)>0)}function Ut(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function ma(n,e){return n.x===e.x&&n.y===e.y}function l1(n,e,t,i){let r=Pd(Ut(n,e,t)),s=Pd(Ut(n,e,i)),o=Pd(Ut(t,i,n)),a=Pd(Ut(t,i,e));return!!(r!==s&&o!==a||r===0&&Id(n,t,e)||s===0&&Id(n,i,e)||o===0&&Id(t,n,i)||a===0&&Id(t,e,i))}function Id(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function Pd(n){return n>0?1:n<0?-1:0}function p2(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&l1(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function Wl(n,e){return Ut(n.prev,n,n.next)<0?Ut(n,e,n.next)>=0&&Ut(n,n.prev,e)>=0:Ut(n,e,n.prev)<0||Ut(n,n.next,e)<0}function m2(n,e){let t=n,i=!1,r=(n.x+e.x)/2,s=(n.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&r<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function c1(n,e){let t=Wf(n.i,n.x,n.y),i=Wf(e.i,e.x,e.y),r=n.next,s=e.prev;return n.next=e,e.prev=n,t.next=r,r.prev=t,i.next=t,t.prev=i,s.next=i,i.prev=s,i}function rg(n,e,t,i){let r=Wf(n,e,t);return i?(r.next=i.next,r.prev=i,i.next.prev=r,i.next=r):(r.prev=r,r.next=r),r}function ql(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Wf(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function g2(n,e,t,i){let r=0;for(let s=e,o=t-i;s<t;s+=i)r+=(n[o]-n[s])*(n[s+1]+n[o+1]),o=s;return r}var qf=class{static triangulate(e,t,i=2){return e2(e,t,i)}},sa=class n{static area(e){let t=e.length,i=0;for(let r=t-1,s=0;s<t;r=s++)i+=e[r].x*e[s].y-e[s].x*e[r].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],r=[],s=[];sg(e),og(i,e);let o=e.length;t.forEach(sg);for(let l=0;l<t.length;l++)r.push(o),o+=t[l].length,og(i,t[l]);let a=qf.triangulate(i,r);for(let l=0;l<a.length;l+=3)s.push(a.slice(l,l+3));return s}};function sg(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function og(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var Xl=class n extends dt{constructor(e=new hs([new be(.5,.5),new be(-.5,.5),new be(-.5,-.5),new be(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,r=[],s=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new We(r,3)),this.setAttribute("uv",new We(s,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,d=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,h=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:f-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,p=t.bevelSegments!==void 0?t.bevelSegments:3,m=t.extrudePath,v=t.UVGenerator!==void 0?t.UVGenerator:x2,b,y=!1,w,E,M,R;m&&(b=m.getSpacedPoints(d),y=!0,h=!1,w=m.computeFrenetFrames(d,!1),E=new z,M=new z,R=new z),h||(p=0,f=0,g=0,x=0);let A=a.extractPoints(c),_=A.shape,T=A.holes;if(!sa.isClockWise(_)){_=_.reverse();for(let j=0,se=T.length;j<se;j++){let q=T[j];sa.isClockWise(q)&&(T[j]=q.reverse())}}function I(j){let q=10000000000000001e-36,K=j[0];for(let ee=1;ee<=j.length;ee++){let L=ee%j.length,S=j[L],F=S.x-K.x,Y=S.y-K.y,Z=F*F+Y*Y,re=Math.max(Math.abs(S.x),Math.abs(S.y),Math.abs(K.x),Math.abs(K.y)),ge=q*re*re;if(Z<=ge){j.splice(L,1),ee--;continue}K=S}}I(_),T.forEach(I);let N=T.length,W=_;for(let j=0;j<N;j++){let se=T[j];_=_.concat(se)}function G(j,se,q){return se||console.error("THREE.ExtrudeGeometry: vec does not exist"),j.clone().addScaledVector(se,q)}let B=_.length;function k(j,se,q){let K,ee,L,S=j.x-se.x,F=j.y-se.y,Y=q.x-j.x,Z=q.y-j.y,re=S*S+F*F,ge=S*Z-F*Y;if(Math.abs(ge)>Number.EPSILON){let ve=Math.sqrt(re),Ee=Math.sqrt(Y*Y+Z*Z),Ve=se.x-F/ve,fe=se.y+S/ve,_e=q.x-Z/Ee,Fe=q.y+Y/Ee,He=((_e-Ve)*Z-(Fe-fe)*Y)/(S*Z-F*Y);K=Ve+S*He-j.x,ee=fe+F*He-j.y;let Se=K*K+ee*ee;if(Se<=2)return new be(K,ee);L=Math.sqrt(Se/2)}else{let ve=!1;S>Number.EPSILON?Y>Number.EPSILON&&(ve=!0):S<-Number.EPSILON?Y<-Number.EPSILON&&(ve=!0):Math.sign(F)===Math.sign(Z)&&(ve=!0),ve?(K=-F,ee=S,L=Math.sqrt(re)):(K=S,ee=F,L=Math.sqrt(re/2))}return new be(K/L,ee/L)}let U=[];for(let j=0,se=W.length,q=se-1,K=j+1;j<se;j++,q++,K++)q===se&&(q=0),K===se&&(K=0),U[j]=k(W[j],W[q],W[K]);let H=[],$,ie=U.concat();for(let j=0,se=N;j<se;j++){let q=T[j];$=[];for(let K=0,ee=q.length,L=ee-1,S=K+1;K<ee;K++,L++,S++)L===ee&&(L=0),S===ee&&(S=0),$[K]=k(q[K],q[L],q[S]);H.push($),ie=ie.concat($)}let ae=[],O=[];for(let j=0;j<p;j++){let se=j/p,q=f*Math.cos(se*Math.PI/2),K=g*Math.sin(se*Math.PI/2)+x;for(let ee=0,L=W.length;ee<L;ee++){let S=G(W[ee],U[ee],K);Re(S.x,S.y,-q),se==0&&ae.push(S)}for(let ee=0,L=N;ee<L;ee++){let S=T[ee];$=H[ee];let F=[];for(let Y=0,Z=S.length;Y<Z;Y++){let re=G(S[Y],$[Y],K);Re(re.x,re.y,-q),se==0&&F.push(re)}se==0&&O.push(F)}}let Q=sa.triangulateShape(ae,O),de=Q.length,le=g+x;for(let j=0;j<B;j++){let se=h?G(_[j],ie[j],le):_[j];y?(M.copy(w.normals[0]).multiplyScalar(se.x),E.copy(w.binormals[0]).multiplyScalar(se.y),R.copy(b[0]).add(M).add(E),Re(R.x,R.y,R.z)):Re(se.x,se.y,0)}for(let j=1;j<=d;j++)for(let se=0;se<B;se++){let q=h?G(_[se],ie[se],le):_[se];y?(M.copy(w.normals[j]).multiplyScalar(q.x),E.copy(w.binormals[j]).multiplyScalar(q.y),R.copy(b[j]).add(M).add(E),Re(R.x,R.y,R.z)):Re(q.x,q.y,u/d*j)}for(let j=p-1;j>=0;j--){let se=j/p,q=f*Math.cos(se*Math.PI/2),K=g*Math.sin(se*Math.PI/2)+x;for(let ee=0,L=W.length;ee<L;ee++){let S=G(W[ee],U[ee],K);Re(S.x,S.y,u+q)}for(let ee=0,L=T.length;ee<L;ee++){let S=T[ee];$=H[ee];for(let F=0,Y=S.length;F<Y;F++){let Z=G(S[F],$[F],K);y?Re(Z.x,Z.y+b[d-1].y,b[d-1].x+q):Re(Z.x,Z.y,u+q)}}}ye(),Pe();function ye(){let j=r.length/3;if(h){let se=0,q=B*se;for(let K=0;K<de;K++){let ee=Q[K];Ce(ee[2]+q,ee[1]+q,ee[0]+q)}se=d+p*2,q=B*se;for(let K=0;K<de;K++){let ee=Q[K];Ce(ee[0]+q,ee[1]+q,ee[2]+q)}}else{for(let se=0;se<de;se++){let q=Q[se];Ce(q[2],q[1],q[0])}for(let se=0;se<de;se++){let q=Q[se];Ce(q[0]+B*d,q[1]+B*d,q[2]+B*d)}}i.addGroup(j,r.length/3-j,0)}function Pe(){let j=r.length/3,se=0;we(W,se),se+=W.length;for(let q=0,K=T.length;q<K;q++){let ee=T[q];we(ee,se),se+=ee.length}i.addGroup(j,r.length/3-j,1)}function we(j,se){let q=j.length;for(;--q>=0;){let K=q,ee=q-1;ee<0&&(ee=j.length-1);for(let L=0,S=d+p*2;L<S;L++){let F=B*L,Y=B*(L+1),Z=se+K+F,re=se+ee+F,ge=se+ee+Y,ve=se+K+Y;V(Z,re,ge,ve)}}}function Re(j,se,q){l.push(j),l.push(se),l.push(q)}function Ce(j,se,q){C(j),C(se),C(q);let K=r.length/3,ee=v.generateTopUV(i,r,K-3,K-2,K-1);oe(ee[0]),oe(ee[1]),oe(ee[2])}function V(j,se,q,K){C(j),C(se),C(K),C(se),C(q),C(K);let ee=r.length/3,L=v.generateSideWallUV(i,r,ee-6,ee-3,ee-2,ee-1);oe(L[0]),oe(L[1]),oe(L[3]),oe(L[1]),oe(L[2]),oe(L[3])}function C(j){r.push(l[j*3+0]),r.push(l[j*3+1]),r.push(l[j*3+2])}function oe(j){s.push(j.x),s.push(j.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return v2(t,i,e)}static fromJSON(e,t){let i=[];for(let s=0,o=e.shapes.length;s<o;s++){let a=t[e.shapes[s]];i.push(a)}let r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new Yd[r.type]().fromJSON(r)),new n(i,e.options)}},x2={generateTopUV:function(n,e,t,i,r){let s=e[t*3],o=e[t*3+1],a=e[i*3],l=e[i*3+1],c=e[r*3],d=e[r*3+1];return[new be(s,o),new be(a,l),new be(c,d)]},generateSideWallUV:function(n,e,t,i,r,s){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[i*3],d=e[i*3+1],u=e[i*3+2],h=e[r*3],f=e[r*3+1],g=e[r*3+2],x=e[s*3],p=e[s*3+1],m=e[s*3+2];return Math.abs(a-d)<Math.abs(o-c)?[new be(o,1-l),new be(c,1-u),new be(h,1-g),new be(x,1-m)]:[new be(a,1-l),new be(d,1-u),new be(f,1-g),new be(p,1-m)]}};function v2(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,r=n.length;i<r;i++){let s=n[i];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Js=class n extends Hl{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,r=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}};var sn=class n extends dt{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};let s=e/2,o=t/2,a=Math.floor(i),l=Math.floor(r),c=a+1,d=l+1,u=e/a,h=t/l,f=[],g=[],x=[],p=[];for(let m=0;m<d;m++){let v=m*h-o;for(let b=0;b<c;b++){let y=b*u-s;g.push(y,-v,0),x.push(0,0,1),p.push(b/a),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let v=0;v<a;v++){let b=v+c*m,y=v+c*(m+1),w=v+1+c*(m+1),E=v+1+c*m;f.push(b,y,E),f.push(y,w,E)}this.setIndex(f),this.setAttribute("position",new We(g,3)),this.setAttribute("normal",new We(x,3)),this.setAttribute("uv",new We(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};var Gn=class n extends dt{constructor(e=1,t=32,i=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,d=[],u=new z,h=new z,f=[],g=[],x=[],p=[];for(let m=0;m<=i;m++){let v=[],b=m/i,y=0;m===0&&o===0?y=.5/t:m===i&&l===Math.PI&&(y=-.5/t);for(let w=0;w<=t;w++){let E=w/t;u.x=-e*Math.cos(r+E*s)*Math.sin(o+b*a),u.y=e*Math.cos(o+b*a),u.z=e*Math.sin(r+E*s)*Math.sin(o+b*a),g.push(u.x,u.y,u.z),h.copy(u).normalize(),x.push(h.x,h.y,h.z),p.push(E+y,1-b),v.push(c++)}d.push(v)}for(let m=0;m<i;m++)for(let v=0;v<t;v++){let b=d[m][v+1],y=d[m][v],w=d[m+1][v],E=d[m+1][v+1];(m!==0||o>0)&&f.push(b,y,E),(m!==i-1||l<Math.PI)&&f.push(y,w,E)}this.setIndex(f),this.setAttribute("position",new We(g,3)),this.setAttribute("normal",new We(x,3)),this.setAttribute("uv",new We(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var xn=class n extends dt{constructor(e=1,t=.4,i=12,r=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:r,arc:s},i=Math.floor(i),r=Math.floor(r);let o=[],a=[],l=[],c=[],d=new z,u=new z,h=new z;for(let f=0;f<=i;f++)for(let g=0;g<=r;g++){let x=g/r*s,p=f/i*Math.PI*2;u.x=(e+t*Math.cos(p))*Math.cos(x),u.y=(e+t*Math.cos(p))*Math.sin(x),u.z=t*Math.sin(p),a.push(u.x,u.y,u.z),d.x=e*Math.cos(x),d.y=e*Math.sin(x),h.subVectors(u,d).normalize(),l.push(h.x,h.y,h.z),c.push(g/r),c.push(f/i)}for(let f=1;f<=i;f++)for(let g=1;g<=r;g++){let x=(r+1)*f+g-1,p=(r+1)*(f-1)+g-1,m=(r+1)*(f-1)+g,v=(r+1)*f+g;o.push(x,p,v),o.push(p,m,v)}this.setIndex(o),this.setAttribute("position",new We(a,3)),this.setAttribute("normal",new We(l,3)),this.setAttribute("uv",new We(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var $l=class n extends dt{constructor(e=new Ul(new z(-1,-1,0),new z(-1,1,0),new z(1,1,0)),t=64,i=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:r,closed:s};let o=e.computeFrenetFrames(t,s);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new z,l=new z,c=new be,d=new z,u=[],h=[],f=[],g=[];x(),this.setIndex(g),this.setAttribute("position",new We(u,3)),this.setAttribute("normal",new We(h,3)),this.setAttribute("uv",new We(f,2));function x(){for(let b=0;b<t;b++)p(b);p(s===!1?t:0),v(),m()}function p(b){d=e.getPointAt(b/t,d);let y=o.normals[b],w=o.binormals[b];for(let E=0;E<=r;E++){let M=E/r*Math.PI*2,R=Math.sin(M),A=-Math.cos(M);l.x=A*y.x+R*w.x,l.y=A*y.y+R*w.y,l.z=A*y.z+R*w.z,l.normalize(),h.push(l.x,l.y,l.z),a.x=d.x+i*l.x,a.y=d.y+i*l.y,a.z=d.z+i*l.z,u.push(a.x,a.y,a.z)}}function m(){for(let b=1;b<=t;b++)for(let y=1;y<=r;y++){let w=(r+1)*(b-1)+(y-1),E=(r+1)*b+(y-1),M=(r+1)*b+y,R=(r+1)*(b-1)+y;g.push(w,E,R),g.push(E,M,R)}}function v(){for(let b=0;b<=t;b++)for(let y=0;y<=r;y++)c.x=b/t,c.y=y/r,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new n(new Yd[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var Ot=class extends Mn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new qe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new qe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Yu,this.normalScale=new be(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Hn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Vn=class extends Ot{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new be(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ct(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new qe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new qe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new qe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Qs=class extends Mn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new qe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new qe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Yu,this.normalScale=new be(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Hn,this.combine=hu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Zd=class extends Mn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Vg,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},jd=class extends Mn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ld(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function y2(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function b2(n){function e(r,s){return n[r]-n[s]}let t=n.length,i=new Array(t);for(let r=0;r!==t;++r)i[r]=r;return i.sort(e),i}function ag(n,e,t){let i=n.length,r=new n.constructor(i);for(let s=0,o=0;o!==i;++s){let a=t[s]*e;for(let l=0;l!==e;++l)r[o++]=n[a+l]}return r}function d1(n,e,t,i){let r=1,s=n[0];for(;s!==void 0&&s[i]===void 0;)s=n[r++];if(s===void 0)return;let o=s[i];if(o!==void 0)if(Array.isArray(o))do o=s[i],o!==void 0&&(e.push(s.time),t.push(...o)),s=n[r++];while(s!==void 0);else if(o.toArray!==void 0)do o=s[i],o!==void 0&&(e.push(s.time),o.toArray(t,t.length)),s=n[r++];while(s!==void 0);else do o=s[i],o!==void 0&&(e.push(s.time),t.push(o)),s=n[r++];while(s!==void 0)}var Mr=class{constructor(e,t,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,r=t[i],s=t[i-1];n:{e:{let o;t:{i:if(!(e<r)){for(let a=i+2;;){if(r===void 0){if(e<s)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(s=r,r=t[++i],e<r)break e}o=t.length;break t}if(!(e>=s)){let a=t[1];e<a&&(i=2,s=a);for(let l=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(r=s,s=t[--i-1],e>=s)break e}o=i,i=0;break t}break n}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(r=t[i],s=t[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,r)}return this.interpolate_(i,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,s=e*r;for(let o=0;o!==r;++o)t[o]=i[s+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Jd=class extends Mr{constructor(e,t,i,r){super(e,t,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ff,endingEnd:Ff}}intervalChanged_(e,t,i){let r=this.parameterPositions,s=e-2,o=e+1,a=r[s],l=r[o];if(a===void 0)switch(this.getSettings_().endingStart){case Of:s=e,a=2*t-i;break;case zf:s=r.length-2,a=t+r[s]-r[s+1];break;default:s=e,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Of:o=e,l=2*i-t;break;case zf:o=1,l=i+r[1]-r[0];break;default:o=e-1,l=t}let c=(i-t)*.5,d=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-i),this._offsetPrev=s*d,this._offsetNext=o*d}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,d=this._offsetPrev,u=this._offsetNext,h=this._weightPrev,f=this._weightNext,g=(i-t)/(r-t),x=g*g,p=x*g,m=-h*p+2*h*x-h*g,v=(1+h)*p+(-1.5-2*h)*x+(-.5+h)*g+1,b=(-1-f)*p+(1.5+f)*x+.5*g,y=f*p-f*x;for(let w=0;w!==a;++w)s[w]=m*o[d+w]+v*o[c+w]+b*o[l+w]+y*o[u+w];return s}},Qd=class extends Mr{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,d=(i-t)/(r-t),u=1-d;for(let h=0;h!==a;++h)s[h]=o[c+h]*u+o[l+h]*d;return s}},eu=class extends Mr{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Wn=class{constructor(e,t,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ld(t,this.TimeBufferType),this.values=Ld(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Ld(e.times,Array),values:Ld(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new eu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Qd(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Jd(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Hs:t=this.InterpolantFactoryMethodDiscrete;break;case Gs:t=this.InterpolantFactoryMethodLinear;break;case Dd:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Hs;case this.InterpolantFactoryMethodLinear:return Gs;case this.InterpolantFactoryMethodSmooth:return Dd}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]*=e}return this}trim(e,t){let i=this.times,r=i.length,s=0,o=r-1;for(;s!==r&&i[s]<e;)++s;for(;o!==-1&&i[o]>t;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=i.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,s=i.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==s;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(r!==void 0&&y2(r))for(let a=0,l=r.length;a!==l;++a){let c=r[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===Dd,s=e.length-1,o=1;for(let a=1;a<s;++a){let l=!1,c=e[a],d=e[a+1];if(c!==d&&(a!==1||c!==e[0]))if(r)l=!0;else{let u=a*i,h=u-i,f=u+i;for(let g=0;g!==i;++g){let x=t[u+g];if(x!==t[h+g]||x!==t[f+g]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let u=a*i,h=o*i;for(let f=0;f!==i;++f)t[h+f]=t[u+f]}++o}}if(s>0){e[o]=e[s];for(let a=s*i,l=o*i,c=0;c!==i;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,r=new i(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};Wn.prototype.ValueTypeName="";Wn.prototype.TimeBufferType=Float32Array;Wn.prototype.ValueBufferType=Float32Array;Wn.prototype.DefaultInterpolation=Gs;var Sr=class extends Wn{constructor(e,t,i){super(e,t,i)}};Sr.prototype.ValueTypeName="bool";Sr.prototype.ValueBufferType=Array;Sr.prototype.DefaultInterpolation=Hs;Sr.prototype.InterpolantFactoryMethodLinear=void 0;Sr.prototype.InterpolantFactoryMethodSmooth=void 0;var Yl=class extends Wn{constructor(e,t,i,r){super(e,t,i,r)}};Yl.prototype.ValueTypeName="color";var Yi=class extends Wn{constructor(e,t,i,r){super(e,t,i,r)}};Yi.prototype.ValueTypeName="number";var tu=class extends Mr{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-t)/(r-t),c=e*a;for(let d=c+a;c!==d;c+=4)In.slerpFlat(s,0,o,c-a,o,c,l);return s}},Ki=class extends Wn{constructor(e,t,i,r){super(e,t,i,r)}InterpolantFactoryMethodLinear(e){return new tu(this.times,this.values,this.getValueSize(),e)}};Ki.prototype.ValueTypeName="quaternion";Ki.prototype.InterpolantFactoryMethodSmooth=void 0;var Tr=class extends Wn{constructor(e,t,i){super(e,t,i)}};Tr.prototype.ValueTypeName="string";Tr.prototype.ValueBufferType=Array;Tr.prototype.DefaultInterpolation=Hs;Tr.prototype.InterpolantFactoryMethodLinear=void 0;Tr.prototype.InterpolantFactoryMethodSmooth=void 0;var Zi=class extends Wn{constructor(e,t,i,r){super(e,t,i,r)}};Zi.prototype.ValueTypeName="vector";var Kl=class{constructor(e="",t=-1,i=[],r=Gg){this.name=e,this.tracks=i,this.duration=t,this.blendMode=r,this.uuid=hi(),this.duration<0&&this.resetDuration()}static parse(e){let t=[],i=e.tracks,r=1/(e.fps||1);for(let o=0,a=i.length;o!==a;++o)t.push(w2(i[o]).scale(r));let s=new this(e.name,e.duration,t,e.blendMode);return s.uuid=e.uuid,s}static toJSON(e){let t=[],i=e.tracks,r={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let s=0,o=i.length;s!==o;++s)t.push(Wn.toJSON(i[s]));return r}static CreateFromMorphTargetSequence(e,t,i,r){let s=t.length,o=[];for(let a=0;a<s;a++){let l=[],c=[];l.push((a+s-1)%s,a,(a+1)%s),c.push(0,1,0);let d=b2(l);l=ag(l,1,d),c=ag(c,1,d),!r&&l[0]===0&&(l.push(s),c.push(c[0])),o.push(new Yi(".morphTargetInfluences["+t[a].name+"]",l,c).scale(1/i))}return new this(e,-1,o)}static findByName(e,t){let i=e;if(!Array.isArray(e)){let r=e;i=r.geometry&&r.geometry.animations||r.animations}for(let r=0;r<i.length;r++)if(i[r].name===t)return i[r];return null}static CreateClipsFromMorphTargetSequences(e,t,i){let r={},s=/^([\w-]*?)([\d]+)$/;for(let a=0,l=e.length;a<l;a++){let c=e[a],d=c.name.match(s);if(d&&d.length>1){let u=d[1],h=r[u];h||(r[u]=h=[]),h.push(c)}}let o=[];for(let a in r)o.push(this.CreateFromMorphTargetSequence(a,r[a],t,i));return o}static parseAnimation(e,t){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let i=function(u,h,f,g,x){if(f.length!==0){let p=[],m=[];d1(f,p,m,g),p.length!==0&&x.push(new u(h,p,m))}},r=[],s=e.name||"default",o=e.fps||30,a=e.blendMode,l=e.length||-1,c=e.hierarchy||[];for(let u=0;u<c.length;u++){let h=c[u].keys;if(!(!h||h.length===0))if(h[0].morphTargets){let f={},g;for(g=0;g<h.length;g++)if(h[g].morphTargets)for(let x=0;x<h[g].morphTargets.length;x++)f[h[g].morphTargets[x]]=-1;for(let x in f){let p=[],m=[];for(let v=0;v!==h[g].morphTargets.length;++v){let b=h[g];p.push(b.time),m.push(b.morphTarget===x?1:0)}r.push(new Yi(".morphTargetInfluence["+x+"]",p,m))}l=f.length*o}else{let f=".bones["+t[u].name+"]";i(Zi,f+".position",h,"pos",r),i(Ki,f+".quaternion",h,"rot",r),i(Zi,f+".scale",h,"scl",r)}}return r.length===0?null:new this(s,l,r,a)}resetDuration(){let e=this.tracks,t=0;for(let i=0,r=e.length;i!==r;++i){let s=this.tracks[i];t=Math.max(t,s.times[s.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};function _2(n){switch(n.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Yi;case"vector":case"vector2":case"vector3":case"vector4":return Zi;case"color":return Yl;case"quaternion":return Ki;case"bool":case"boolean":return Sr;case"string":return Tr}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+n)}function w2(n){if(n.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=_2(n.type);if(n.times===void 0){let t=[],i=[];d1(n.keys,t,i,"value"),n.times=t,n.values=i}return e.parse!==void 0?e.parse(n):new e(n.name,n.times,n.values,n.interpolation)}var yr={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(this.files[n]=e)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}},nu=class{constructor(e,t,i){let r=this,s=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.itemStart=function(d){a++,s===!1&&r.onStart!==void 0&&r.onStart(d,o,a),s=!0},this.itemEnd=function(d){o++,r.onProgress!==void 0&&r.onProgress(d,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(d){r.onError!==void 0&&r.onError(d)},this.resolveURL=function(d){return l?l(d):d},this.setURLModifier=function(d){return l=d,this},this.addHandler=function(d,u){return c.push(d,u),this},this.removeHandler=function(d){let u=c.indexOf(d);return u!==-1&&c.splice(u,2),this},this.getHandler=function(d){for(let u=0,h=c.length;u<h;u+=2){let f=c[u],g=c[u+1];if(f.global&&(f.lastIndex=0),f.test(d))return g}return null}}},Ku=new nu,ji=class{constructor(e){this.manager=e!==void 0?e:Ku,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(r,s){i.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};ji.DEFAULT_MATERIAL_NAME="__DEFAULT";var gr={},Xf=class extends Error{constructor(e,t){super(e),this.response=t}},ga=class extends ji{constructor(e){super(e),this.mimeType="",this.responseType=""}load(e,t,i,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=yr.get(e);if(s!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(s),this.manager.itemEnd(e)},0),s;if(gr[e]!==void 0){gr[e].push({onLoad:t,onProgress:i,onError:r});return}gr[e]=[],gr[e].push({onLoad:t,onProgress:i,onError:r});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let d=gr[e],u=c.body.getReader(),h=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),f=h?parseInt(h):0,g=f!==0,x=0,p=new ReadableStream({start(m){v();function v(){u.read().then(({done:b,value:y})=>{if(b)m.close();else{x+=y.byteLength;let w=new ProgressEvent("progress",{lengthComputable:g,loaded:x,total:f});for(let E=0,M=d.length;E<M;E++){let R=d[E];R.onProgress&&R.onProgress(w)}m.enqueue(y),v()}},b=>{m.error(b)})}}});return new Response(p)}else throw new Xf(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(d=>new DOMParser().parseFromString(d,a));case"json":return c.json();default:if(a==="")return c.text();{let u=/charset="?([^;"\s]*)"?/i.exec(a),h=u&&u[1]?u[1].toLowerCase():void 0,f=new TextDecoder(h);return c.arrayBuffer().then(g=>f.decode(g))}}}).then(c=>{yr.add(e,c);let d=gr[e];delete gr[e];for(let u=0,h=d.length;u<h;u++){let f=d[u];f.onLoad&&f.onLoad(c)}}).catch(c=>{let d=gr[e];if(d===void 0)throw this.manager.itemError(e),c;delete gr[e];for(let u=0,h=d.length;u<h;u++){let f=d[u];f.onError&&f.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}};var iu=class extends ji{constructor(e){super(e)}load(e,t,i,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,o=yr.get(e);if(o!==void 0)return s.manager.itemStart(e),setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0),o;let a=la("img");function l(){d(),yr.add(e,this),t&&t(this),s.manager.itemEnd(e)}function c(u){d(),r&&r(u),s.manager.itemError(e),s.manager.itemEnd(e)}function d(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),s.manager.itemStart(e),a.src=e,a}};var on=class extends ji{constructor(e){super(e)}load(e,t,i,r){let s=new Vt,o=new iu(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){s.image=a,s.needsUpdate=!0,t!==void 0&&t(s)},i,r),s}},eo=class extends It{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new qe(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Zl=class extends eo{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(It.DEFAULT_UP),this.updateMatrix(),this.groundColor=new qe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Nf=new st,lg=new z,cg=new z,jl=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new be(512,512),this.map=null,this.mapPass=null,this.matrix=new st,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ha,this._frameExtents=new be(1,1),this._viewportCount=1,this._viewports=[new bt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;lg.setFromMatrixPosition(e.matrixWorld),t.position.copy(lg),cg.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(cg),t.updateMatrixWorld(),Nf.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Nf),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Nf)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},$f=class extends jl{constructor(){super(new Yt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){let t=this.camera,i=Vs*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height,s=e.distance||t.far;(i!==t.fov||r!==t.aspect||s!==t.far)&&(t.fov=i,t.aspect=r,t.far=s,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},Jl=class extends eo{constructor(e,t,i=0,r=Math.PI/3,s=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(It.DEFAULT_UP),this.updateMatrix(),this.target=new It,this.distance=i,this.angle=r,this.penumbra=s,this.decay=o,this.map=null,this.shadow=new $f}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},dg=new st,fl=new z,Bf=new z,Yf=class extends jl{constructor(){super(new Yt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new be(4,2),this._viewportCount=6,this._viewports=[new bt(2,1,1,1),new bt(0,1,1,1),new bt(3,1,1,1),new bt(1,1,1,1),new bt(3,0,1,1),new bt(1,0,1,1)],this._cubeDirections=[new z(1,0,0),new z(-1,0,0),new z(0,0,1),new z(0,0,-1),new z(0,1,0),new z(0,-1,0)],this._cubeUps=[new z(0,1,0),new z(0,1,0),new z(0,1,0),new z(0,1,0),new z(0,0,1),new z(0,0,-1)]}updateMatrices(e,t=0){let i=this.camera,r=this.matrix,s=e.distance||i.far;s!==i.far&&(i.far=s,i.updateProjectionMatrix()),fl.setFromMatrixPosition(e.matrixWorld),i.position.copy(fl),Bf.copy(i.position),Bf.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(Bf),i.updateMatrixWorld(),r.makeTranslation(-fl.x,-fl.y,-fl.z),dg.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(dg)}},ki=class extends eo{constructor(e,t,i=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new Yf}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Qn=class extends Al{constructor(e=-1,t=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=i-e,o=i+e,a=r+t,l=r-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=d*this.view.offsetY,l=a-d*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Kf=class extends jl{constructor(){super(new Qn(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ql=class extends eo{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(It.DEFAULT_UP),this.updateMatrix(),this.target=new It,this.shadow=new Kf}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Ar=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var ec=class extends ji{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,i,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,o=yr.get(e);if(o!==void 0){if(s.manager.itemStart(e),o.then){o.then(c=>{t&&t(c),s.manager.itemEnd(e)}).catch(c=>{r&&r(c)});return}return setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader;let l=fetch(e,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(s.options,{colorSpaceConversion:"none"}))}).then(function(c){return yr.add(e,c),t&&t(c),s.manager.itemEnd(e),c}).catch(function(c){r&&r(c),yr.remove(e),s.manager.itemError(e),s.manager.itemEnd(e)});yr.add(e,l),s.manager.itemStart(e)}};var ru=class extends Yt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e,this.index=0}};var vp="\\[\\]\\.:\\/",M2=new RegExp("["+vp+"]","g"),yp="[^"+vp+"]",S2="[^"+vp.replace("\\.","")+"]",T2=/((?:WC+[\/:])*)/.source.replace("WC",yp),A2=/(WCOD+)?/.source.replace("WCOD",S2),E2=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",yp),R2=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",yp),C2=new RegExp("^"+T2+A2+E2+R2+"$"),k2=["material","materials","bones","map"],Zf=class{constructor(e,t,i){let r=i||Ct.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=i.length;r!==s;++r)i[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Ct=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(M2,"")}static parseTrackName(e){let t=C2.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=i.nodeName.substring(r+1);k2.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===t||a.uuid===t)return a;let l=i(a.children);if(l)return l}return null},r=i(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)e[t++]=i[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let d=0;d<e.length;d++)if(e[d].name===c){c=d;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[r];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ct.Composite=Zf;Ct.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ct.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ct.prototype.GetterByBindingType=[Ct.prototype._getValue_direct,Ct.prototype._getValue_array,Ct.prototype._getValue_arrayElement,Ct.prototype._getValue_toArray];Ct.prototype.SetterByBindingTypeAndVersioning=[[Ct.prototype._setValue_direct,Ct.prototype._setValue_direct_setNeedsUpdate,Ct.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ct.prototype._setValue_array,Ct.prototype._setValue_array_setNeedsUpdate,Ct.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ct.prototype._setValue_arrayElement,Ct.prototype._setValue_arrayElement_setNeedsUpdate,Ct.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ct.prototype._setValue_fromArray,Ct.prototype._setValue_fromArray_setNeedsUpdate,Ct.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var IT=new Float32Array(1);function bp(n,e,t,i){let r=I2(i);switch(t){case sp:return n*e;case ap:return n*e;case lp:return n*e*2;case vu:return n*e/r.components*r.byteLength;case yu:return n*e/r.components*r.byteLength;case cp:return n*e*2/r.components*r.byteLength;case bu:return n*e*2/r.components*r.byteLength;case op:return n*e*3/r.components*r.byteLength;case Pn:return n*e*4/r.components*r.byteLength;case _u:return n*e*4/r.components*r.byteLength;case nc:case ic:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case rc:case sc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Mu:case Tu:return Math.max(n,16)*Math.max(e,8)/4;case wu:case Su:return Math.max(n,8)*Math.max(e,8)/2;case Au:case Eu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Ru:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Cu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case ku:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Iu:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Pu:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Lu:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Du:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Nu:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Bu:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Uu:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Fu:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Ou:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case zu:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Hu:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Gu:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case oc:case Vu:case Wu:return Math.ceil(n/4)*Math.ceil(e/4)*16;case dp:case qu:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Xu:case $u:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function I2(n){switch(n){case Qi:case np:return{byteLength:1,components:1};case ya:case ip:case kr:return{byteLength:2,components:1};case gu:case xu:return{byteLength:2,components:4};case fs:case mu:case fi:return{byteLength:4,components:1};case rp:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"175"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="175");function D1(){let n=null,e=!1,t=null,i=null;function r(s,o){t(s,o),i=n.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function L2(n){let e=new WeakMap;function t(a,l){let c=a.array,d=a.usage,u=c.byteLength,h=n.createBuffer();n.bindBuffer(l,h),n.bufferData(l,c,d),a.onUploadCallback();let f;if(c instanceof Float32Array)f=n.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=n.SHORT;else if(c instanceof Uint32Array)f=n.UNSIGNED_INT;else if(c instanceof Int32Array)f=n.INT;else if(c instanceof Int8Array)f=n.BYTE;else if(c instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:h,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,l,c){let d=l.array,u=l.updateRanges;if(n.bindBuffer(c,a),u.length===0)n.bufferSubData(c,0,d);else{u.sort((f,g)=>f.start-g.start);let h=0;for(let f=1;f<u.length;f++){let g=u[h],x=u[f];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++h,u[h]=x)}u.length=h+1;for(let f=0,g=u.length;f<g;f++){let x=u[f];n.bufferSubData(c,x.start*d.BYTES_PER_ELEMENT,d,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(n.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let d=e.get(a);(!d||d.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:r,remove:s,update:o}}var D2=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,N2=`#ifdef USE_ALPHAHASH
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
#endif`,B2=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,U2=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,F2=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,O2=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,z2=`#ifdef USE_AOMAP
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
#endif`,H2=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,G2=`#ifdef USE_BATCHING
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
#endif`,V2=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,W2=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,q2=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,X2=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,$2=`#ifdef USE_IRIDESCENCE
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
#endif`,Y2=`#ifdef USE_BUMPMAP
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
#endif`,K2=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Z2=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,j2=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,J2=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Q2=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,e_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,t_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,n_=`#if defined( USE_COLOR_ALPHA )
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
#endif`,i_=`#define PI 3.141592653589793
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
} // validated`,r_=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,s_=`vec3 transformedNormal = objectNormal;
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
#endif`,o_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,a_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,l_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,c_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,d_="gl_FragColor = linearToOutputTexel( gl_FragColor );",u_=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,h_=`#ifdef USE_ENVMAP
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
#endif`,f_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,p_=`#ifdef USE_ENVMAP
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
#endif`,m_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,g_=`#ifdef USE_ENVMAP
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
#endif`,x_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,v_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,y_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,b_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,__=`#ifdef USE_GRADIENTMAP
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
}`,w_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,M_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,S_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,T_=`uniform bool receiveShadow;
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
#endif`,A_=`#ifdef USE_ENVMAP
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
#endif`,E_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,R_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,C_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,k_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,I_=`PhysicalMaterial material;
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
#endif`,P_=`struct PhysicalMaterial {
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
}`,L_=`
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
#endif`,D_=`#if defined( RE_IndirectDiffuse )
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
#endif`,N_=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,B_=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,U_=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,F_=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,O_=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,z_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,H_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,G_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,V_=`#if defined( USE_POINTS_UV )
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
#endif`,W_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,q_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,X_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,$_=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Y_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,K_=`#ifdef USE_MORPHTARGETS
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
#endif`,Z_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,j_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,J_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Q_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ew=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,tw=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,nw=`#ifdef USE_NORMALMAP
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
#endif`,iw=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,rw=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,sw=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ow=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,aw=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,lw=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,cw=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,dw=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,uw=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,hw=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,fw=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,pw=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,mw=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,gw=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,xw=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,vw=`float getShadowMask() {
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
}`,yw=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,bw=`#ifdef USE_SKINNING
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
#endif`,_w=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ww=`#ifdef USE_SKINNING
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
#endif`,Mw=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Sw=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Tw=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Aw=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ew=`#ifdef USE_TRANSMISSION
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
#endif`,Rw=`#ifdef USE_TRANSMISSION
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
#endif`,Cw=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,kw=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Iw=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Pw=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Lw=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Dw=`uniform sampler2D t2D;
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
}`,Nw=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Bw=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Uw=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Fw=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ow=`#include <common>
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
}`,zw=`#if DEPTH_PACKING == 3200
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
}`,Hw=`#define DISTANCE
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
}`,Gw=`#define DISTANCE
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
}`,Vw=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ww=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,qw=`uniform float scale;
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
}`,Xw=`uniform vec3 diffuse;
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
}`,$w=`#include <common>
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
}`,Yw=`uniform vec3 diffuse;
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
}`,Kw=`#define LAMBERT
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
}`,Zw=`#define LAMBERT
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
}`,jw=`#define MATCAP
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
}`,Jw=`#define MATCAP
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
}`,Qw=`#define NORMAL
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
}`,eM=`#define NORMAL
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
}`,tM=`#define PHONG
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
}`,nM=`#define PHONG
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
}`,iM=`#define STANDARD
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
}`,rM=`#define STANDARD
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
}`,sM=`#define TOON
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
}`,oM=`#define TOON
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
}`,aM=`uniform float size;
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
}`,lM=`uniform vec3 diffuse;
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
}`,cM=`#include <common>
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
}`,dM=`uniform vec3 color;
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
}`,uM=`uniform float rotation;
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
}`,hM=`uniform vec3 diffuse;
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
}`,ut={alphahash_fragment:D2,alphahash_pars_fragment:N2,alphamap_fragment:B2,alphamap_pars_fragment:U2,alphatest_fragment:F2,alphatest_pars_fragment:O2,aomap_fragment:z2,aomap_pars_fragment:H2,batching_pars_vertex:G2,batching_vertex:V2,begin_vertex:W2,beginnormal_vertex:q2,bsdfs:X2,iridescence_fragment:$2,bumpmap_pars_fragment:Y2,clipping_planes_fragment:K2,clipping_planes_pars_fragment:Z2,clipping_planes_pars_vertex:j2,clipping_planes_vertex:J2,color_fragment:Q2,color_pars_fragment:e_,color_pars_vertex:t_,color_vertex:n_,common:i_,cube_uv_reflection_fragment:r_,defaultnormal_vertex:s_,displacementmap_pars_vertex:o_,displacementmap_vertex:a_,emissivemap_fragment:l_,emissivemap_pars_fragment:c_,colorspace_fragment:d_,colorspace_pars_fragment:u_,envmap_fragment:h_,envmap_common_pars_fragment:f_,envmap_pars_fragment:p_,envmap_pars_vertex:m_,envmap_physical_pars_fragment:A_,envmap_vertex:g_,fog_vertex:x_,fog_pars_vertex:v_,fog_fragment:y_,fog_pars_fragment:b_,gradientmap_pars_fragment:__,lightmap_pars_fragment:w_,lights_lambert_fragment:M_,lights_lambert_pars_fragment:S_,lights_pars_begin:T_,lights_toon_fragment:E_,lights_toon_pars_fragment:R_,lights_phong_fragment:C_,lights_phong_pars_fragment:k_,lights_physical_fragment:I_,lights_physical_pars_fragment:P_,lights_fragment_begin:L_,lights_fragment_maps:D_,lights_fragment_end:N_,logdepthbuf_fragment:B_,logdepthbuf_pars_fragment:U_,logdepthbuf_pars_vertex:F_,logdepthbuf_vertex:O_,map_fragment:z_,map_pars_fragment:H_,map_particle_fragment:G_,map_particle_pars_fragment:V_,metalnessmap_fragment:W_,metalnessmap_pars_fragment:q_,morphinstance_vertex:X_,morphcolor_vertex:$_,morphnormal_vertex:Y_,morphtarget_pars_vertex:K_,morphtarget_vertex:Z_,normal_fragment_begin:j_,normal_fragment_maps:J_,normal_pars_fragment:Q_,normal_pars_vertex:ew,normal_vertex:tw,normalmap_pars_fragment:nw,clearcoat_normal_fragment_begin:iw,clearcoat_normal_fragment_maps:rw,clearcoat_pars_fragment:sw,iridescence_pars_fragment:ow,opaque_fragment:aw,packing:lw,premultiplied_alpha_fragment:cw,project_vertex:dw,dithering_fragment:uw,dithering_pars_fragment:hw,roughnessmap_fragment:fw,roughnessmap_pars_fragment:pw,shadowmap_pars_fragment:mw,shadowmap_pars_vertex:gw,shadowmap_vertex:xw,shadowmask_pars_fragment:vw,skinbase_vertex:yw,skinning_pars_vertex:bw,skinning_vertex:_w,skinnormal_vertex:ww,specularmap_fragment:Mw,specularmap_pars_fragment:Sw,tonemapping_fragment:Tw,tonemapping_pars_fragment:Aw,transmission_fragment:Ew,transmission_pars_fragment:Rw,uv_pars_fragment:Cw,uv_pars_vertex:kw,uv_vertex:Iw,worldpos_vertex:Pw,background_vert:Lw,background_frag:Dw,backgroundCube_vert:Nw,backgroundCube_frag:Bw,cube_vert:Uw,cube_frag:Fw,depth_vert:Ow,depth_frag:zw,distanceRGBA_vert:Hw,distanceRGBA_frag:Gw,equirect_vert:Vw,equirect_frag:Ww,linedashed_vert:qw,linedashed_frag:Xw,meshbasic_vert:$w,meshbasic_frag:Yw,meshlambert_vert:Kw,meshlambert_frag:Zw,meshmatcap_vert:jw,meshmatcap_frag:Jw,meshnormal_vert:Qw,meshnormal_frag:eM,meshphong_vert:tM,meshphong_frag:nM,meshphysical_vert:iM,meshphysical_frag:rM,meshtoon_vert:sM,meshtoon_frag:oM,points_vert:aM,points_frag:lM,shadow_vert:cM,shadow_frag:dM,sprite_vert:uM,sprite_frag:hM},Ne={common:{diffuse:{value:new qe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ot},alphaMap:{value:null},alphaMapTransform:{value:new ot},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ot}},envmap:{envMap:{value:null},envMapRotation:{value:new ot},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ot}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ot}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ot},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ot},normalScale:{value:new be(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ot},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ot}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ot}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ot}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new qe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new qe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ot},alphaTest:{value:0},uvTransform:{value:new ot}},sprite:{diffuse:{value:new qe(16777215)},opacity:{value:1},center:{value:new be(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ot},alphaMap:{value:null},alphaMapTransform:{value:new ot},alphaTest:{value:0}}},er={basic:{uniforms:Tn([Ne.common,Ne.specularmap,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.fog]),vertexShader:ut.meshbasic_vert,fragmentShader:ut.meshbasic_frag},lambert:{uniforms:Tn([Ne.common,Ne.specularmap,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.fog,Ne.lights,{emissive:{value:new qe(0)}}]),vertexShader:ut.meshlambert_vert,fragmentShader:ut.meshlambert_frag},phong:{uniforms:Tn([Ne.common,Ne.specularmap,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.fog,Ne.lights,{emissive:{value:new qe(0)},specular:{value:new qe(1118481)},shininess:{value:30}}]),vertexShader:ut.meshphong_vert,fragmentShader:ut.meshphong_frag},standard:{uniforms:Tn([Ne.common,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.roughnessmap,Ne.metalnessmap,Ne.fog,Ne.lights,{emissive:{value:new qe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ut.meshphysical_vert,fragmentShader:ut.meshphysical_frag},toon:{uniforms:Tn([Ne.common,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.gradientmap,Ne.fog,Ne.lights,{emissive:{value:new qe(0)}}]),vertexShader:ut.meshtoon_vert,fragmentShader:ut.meshtoon_frag},matcap:{uniforms:Tn([Ne.common,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.fog,{matcap:{value:null}}]),vertexShader:ut.meshmatcap_vert,fragmentShader:ut.meshmatcap_frag},points:{uniforms:Tn([Ne.points,Ne.fog]),vertexShader:ut.points_vert,fragmentShader:ut.points_frag},dashed:{uniforms:Tn([Ne.common,Ne.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ut.linedashed_vert,fragmentShader:ut.linedashed_frag},depth:{uniforms:Tn([Ne.common,Ne.displacementmap]),vertexShader:ut.depth_vert,fragmentShader:ut.depth_frag},normal:{uniforms:Tn([Ne.common,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,{opacity:{value:1}}]),vertexShader:ut.meshnormal_vert,fragmentShader:ut.meshnormal_frag},sprite:{uniforms:Tn([Ne.sprite,Ne.fog]),vertexShader:ut.sprite_vert,fragmentShader:ut.sprite_frag},background:{uniforms:{uvTransform:{value:new ot},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ut.background_vert,fragmentShader:ut.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ot}},vertexShader:ut.backgroundCube_vert,fragmentShader:ut.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ut.cube_vert,fragmentShader:ut.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ut.equirect_vert,fragmentShader:ut.equirect_frag},distanceRGBA:{uniforms:Tn([Ne.common,Ne.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ut.distanceRGBA_vert,fragmentShader:ut.distanceRGBA_frag},shadow:{uniforms:Tn([Ne.lights,Ne.fog,{color:{value:new qe(0)},opacity:{value:1}}]),vertexShader:ut.shadow_vert,fragmentShader:ut.shadow_frag}};er.physical={uniforms:Tn([er.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ot},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ot},clearcoatNormalScale:{value:new be(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ot},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ot},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ot},sheen:{value:0},sheenColor:{value:new qe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ot},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ot},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ot},transmissionSamplerSize:{value:new be},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ot},attenuationDistance:{value:0},attenuationColor:{value:new qe(0)},specularColor:{value:new qe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ot},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ot},anisotropyVector:{value:new be},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ot}}]),vertexShader:ut.meshphysical_vert,fragmentShader:ut.meshphysical_frag};var Zu={r:0,b:0,g:0},so=new Hn,fM=new st;function pM(n,e,t,i,r,s,o){let a=new qe(0),l=s===!0?0:1,c,d,u=null,h=0,f=null;function g(b){let y=b.isScene===!0?b.background:null;return y&&y.isTexture&&(y=(b.backgroundBlurriness>0?t:e).get(y)),y}function x(b){let y=!1,w=g(b);w===null?m(a,l):w&&w.isColor&&(m(w,1),y=!0);let E=n.xr.getEnvironmentBlendMode();E==="additive"?i.buffers.color.setClear(0,0,0,1,o):E==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||y)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function p(b,y){let w=g(y);w&&(w.isCubeTexture||w.mapping===tc)?(d===void 0&&(d=new it(new gn(1,1,1),new Jt({name:"BackgroundCubeMaterial",uniforms:ro(er.backgroundCube.uniforms),vertexShader:er.backgroundCube.vertexShader,fragmentShader:er.backgroundCube.fragmentShader,side:vn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),d.geometry.deleteAttribute("normal"),d.geometry.deleteAttribute("uv"),d.onBeforeRender=function(E,M,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(d.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(d)),so.copy(y.backgroundRotation),so.x*=-1,so.y*=-1,so.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(so.y*=-1,so.z*=-1),d.material.uniforms.envMap.value=w,d.material.uniforms.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,d.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,d.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,d.material.uniforms.backgroundRotation.value.setFromMatrix4(fM.makeRotationFromEuler(so)),d.material.toneMapped=mt.getTransfer(w.colorSpace)!==Et,(u!==w||h!==w.version||f!==n.toneMapping)&&(d.material.needsUpdate=!0,u=w,h=w.version,f=n.toneMapping),d.layers.enableAll(),b.unshift(d,d.geometry,d.material,0,0,null)):w&&w.isTexture&&(c===void 0&&(c=new it(new sn(2,2),new Jt({name:"BackgroundMaterial",uniforms:ro(er.background.uniforms),vertexShader:er.background.vertexShader,fragmentShader:er.background.fragmentShader,side:Ri,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=w,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=mt.getTransfer(w.colorSpace)!==Et,w.matrixAutoUpdate===!0&&w.updateMatrix(),c.material.uniforms.uvTransform.value.copy(w.matrix),(u!==w||h!==w.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,u=w,h=w.version,f=n.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null))}function m(b,y){b.getRGB(Zu,gp(n)),i.buffers.color.setClear(Zu.r,Zu.g,Zu.b,y,o)}function v(){d!==void 0&&(d.geometry.dispose(),d.material.dispose(),d=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(b,y=1){a.set(b),l=y,m(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(b){l=b,m(a,l)},render:x,addToRenderList:p,dispose:v}}function mM(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=h(null),s=r,o=!1;function a(_,T,P,I,N){let W=!1,G=u(I,P,T);s!==G&&(s=G,c(s.object)),W=f(_,I,P,N),W&&g(_,I,P,N),N!==null&&e.update(N,n.ELEMENT_ARRAY_BUFFER),(W||o)&&(o=!1,y(_,T,P,I),N!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(N).buffer))}function l(){return n.createVertexArray()}function c(_){return n.bindVertexArray(_)}function d(_){return n.deleteVertexArray(_)}function u(_,T,P){let I=P.wireframe===!0,N=i[_.id];N===void 0&&(N={},i[_.id]=N);let W=N[T.id];W===void 0&&(W={},N[T.id]=W);let G=W[I];return G===void 0&&(G=h(l()),W[I]=G),G}function h(_){let T=[],P=[],I=[];for(let N=0;N<t;N++)T[N]=0,P[N]=0,I[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:T,enabledAttributes:P,attributeDivisors:I,object:_,attributes:{},index:null}}function f(_,T,P,I){let N=s.attributes,W=T.attributes,G=0,B=P.getAttributes();for(let k in B)if(B[k].location>=0){let H=N[k],$=W[k];if($===void 0&&(k==="instanceMatrix"&&_.instanceMatrix&&($=_.instanceMatrix),k==="instanceColor"&&_.instanceColor&&($=_.instanceColor)),H===void 0||H.attribute!==$||$&&H.data!==$.data)return!0;G++}return s.attributesNum!==G||s.index!==I}function g(_,T,P,I){let N={},W=T.attributes,G=0,B=P.getAttributes();for(let k in B)if(B[k].location>=0){let H=W[k];H===void 0&&(k==="instanceMatrix"&&_.instanceMatrix&&(H=_.instanceMatrix),k==="instanceColor"&&_.instanceColor&&(H=_.instanceColor));let $={};$.attribute=H,H&&H.data&&($.data=H.data),N[k]=$,G++}s.attributes=N,s.attributesNum=G,s.index=I}function x(){let _=s.newAttributes;for(let T=0,P=_.length;T<P;T++)_[T]=0}function p(_){m(_,0)}function m(_,T){let P=s.newAttributes,I=s.enabledAttributes,N=s.attributeDivisors;P[_]=1,I[_]===0&&(n.enableVertexAttribArray(_),I[_]=1),N[_]!==T&&(n.vertexAttribDivisor(_,T),N[_]=T)}function v(){let _=s.newAttributes,T=s.enabledAttributes;for(let P=0,I=T.length;P<I;P++)T[P]!==_[P]&&(n.disableVertexAttribArray(P),T[P]=0)}function b(_,T,P,I,N,W,G){G===!0?n.vertexAttribIPointer(_,T,P,N,W):n.vertexAttribPointer(_,T,P,I,N,W)}function y(_,T,P,I){x();let N=I.attributes,W=P.getAttributes(),G=T.defaultAttributeValues;for(let B in W){let k=W[B];if(k.location>=0){let U=N[B];if(U===void 0&&(B==="instanceMatrix"&&_.instanceMatrix&&(U=_.instanceMatrix),B==="instanceColor"&&_.instanceColor&&(U=_.instanceColor)),U!==void 0){let H=U.normalized,$=U.itemSize,ie=e.get(U);if(ie===void 0)continue;let ae=ie.buffer,O=ie.type,Q=ie.bytesPerElement,de=O===n.INT||O===n.UNSIGNED_INT||U.gpuType===mu;if(U.isInterleavedBufferAttribute){let le=U.data,ye=le.stride,Pe=U.offset;if(le.isInstancedInterleavedBuffer){for(let we=0;we<k.locationSize;we++)m(k.location+we,le.meshPerAttribute);_.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=le.meshPerAttribute*le.count)}else for(let we=0;we<k.locationSize;we++)p(k.location+we);n.bindBuffer(n.ARRAY_BUFFER,ae);for(let we=0;we<k.locationSize;we++)b(k.location+we,$/k.locationSize,O,H,ye*Q,(Pe+$/k.locationSize*we)*Q,de)}else{if(U.isInstancedBufferAttribute){for(let le=0;le<k.locationSize;le++)m(k.location+le,U.meshPerAttribute);_.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=U.meshPerAttribute*U.count)}else for(let le=0;le<k.locationSize;le++)p(k.location+le);n.bindBuffer(n.ARRAY_BUFFER,ae);for(let le=0;le<k.locationSize;le++)b(k.location+le,$/k.locationSize,O,H,$*Q,$/k.locationSize*le*Q,de)}}else if(G!==void 0){let H=G[B];if(H!==void 0)switch(H.length){case 2:n.vertexAttrib2fv(k.location,H);break;case 3:n.vertexAttrib3fv(k.location,H);break;case 4:n.vertexAttrib4fv(k.location,H);break;default:n.vertexAttrib1fv(k.location,H)}}}}v()}function w(){R();for(let _ in i){let T=i[_];for(let P in T){let I=T[P];for(let N in I)d(I[N].object),delete I[N];delete T[P]}delete i[_]}}function E(_){if(i[_.id]===void 0)return;let T=i[_.id];for(let P in T){let I=T[P];for(let N in I)d(I[N].object),delete I[N];delete T[P]}delete i[_.id]}function M(_){for(let T in i){let P=i[T];if(P[_.id]===void 0)continue;let I=P[_.id];for(let N in I)d(I[N].object),delete I[N];delete P[_.id]}}function R(){A(),o=!0,s!==r&&(s=r,c(s.object))}function A(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:R,resetDefaultState:A,dispose:w,releaseStatesOfGeometry:E,releaseStatesOfProgram:M,initAttributes:x,enableAttribute:p,disableUnusedAttributes:v}}function gM(n,e,t){let i;function r(c){i=c}function s(c,d){n.drawArrays(i,c,d),t.update(d,i,1)}function o(c,d,u){u!==0&&(n.drawArraysInstanced(i,c,d,u),t.update(d,i,u))}function a(c,d,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,d,0,u);let f=0;for(let g=0;g<u;g++)f+=d[g];t.update(f,i,1)}function l(c,d,u,h){if(u===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<c.length;g++)o(c[g],d[g],h[g]);else{f.multiDrawArraysInstancedWEBGL(i,c,0,d,0,h,0,u);let g=0;for(let x=0;x<u;x++)g+=d[x]*h[x];t.update(g,i,1)}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function xM(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let M=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(M.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(M){return!(M!==Pn&&i.convert(M)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(M){let R=M===kr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(M!==Qi&&i.convert(M)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&M!==fi&&!R)}function l(M){if(M==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";M="mediump"}return M==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",d=l(c);d!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",d,"instead."),c=d);let u=t.logarithmicDepthBuffer===!0,h=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),p=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),v=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),b=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),w=g>0,E=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:h,maxTextures:f,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:v,maxVaryings:b,maxFragmentUniforms:y,vertexTextures:w,maxSamples:E}}function vM(n){let e=this,t=null,i=0,r=!1,s=!1,o=new Vi,a=new ot,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,h){let f=u.length!==0||h||i!==0||r;return r=h,i=u.length,f},this.beginShadows=function(){s=!0,d(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,h){t=d(u,h,0)},this.setState=function(u,h,f){let g=u.clippingPlanes,x=u.clipIntersection,p=u.clipShadows,m=n.get(u);if(!r||g===null||g.length===0||s&&!p)s?d(null):c();else{let v=s?0:i,b=v*4,y=m.clippingState||null;l.value=y,y=d(g,h,b,f);for(let w=0;w!==b;++w)y[w]=t[w];m.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function d(u,h,f,g){let x=u!==null?u.length:0,p=null;if(x!==0){if(p=l.value,g!==!0||p===null){let m=f+x*4,v=h.matrixWorldInverse;a.getNormalMatrix(v),(p===null||p.length<m)&&(p=new Float32Array(m));for(let b=0,y=f;b!==x;++b,y+=4)o.copy(u[b]).applyMatrix4(v,a),o.normal.toArray(p,y),p[y+3]=o.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,p}}function yM(n){let e=new WeakMap;function t(o,a){return a===xa?o.mapping=to:a===fu&&(o.mapping=no),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===xa||a===fu)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Gd(l.height);return c.fromEquirectangularTexture(n,o),e.set(o,c),o.addEventListener("dispose",r),t(c.texture,o.mapping)}else return null}}return o}function r(o){let a=o.target;a.removeEventListener("dispose",r);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function s(){e=new WeakMap}return{get:i,dispose:s}}var Sa=4,u1=[.125,.215,.35,.446,.526,.582],lo=20,_p=new Qn,h1=new qe,wp=null,Mp=0,Sp=0,Tp=!1,ao=(1+Math.sqrt(5))/2,Ma=1/ao,f1=[new z(-ao,Ma,0),new z(ao,Ma,0),new z(-Ma,0,ao),new z(Ma,0,ao),new z(0,ao,-Ma),new z(0,ao,Ma),new z(-1,1,-1),new z(1,1,-1),new z(-1,1,1),new z(1,1,1)],bM=new z,Aa=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,r=100,s={}){let{size:o=256,position:a=bM}=s;wp=this._renderer.getRenderTarget(),Mp=this._renderer.getActiveCubeFace(),Sp=this._renderer.getActiveMipmapLevel(),Tp=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,i,r,l,a),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=g1(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=m1(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(wp,Mp,Sp),this._renderer.xr.enabled=Tp,e.scissorTest=!1,ju(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===to||e.mapping===no?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),wp=this._renderer.getRenderTarget(),Mp=this._renderer.getActiveCubeFace(),Sp=this._renderer.getActiveMipmapLevel(),Tp=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:kn,minFilter:kn,generateMipmaps:!1,type:kr,format:Pn,colorSpace:pn,depthBuffer:!1},r=p1(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=p1(e,t,i);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=_M(s)),this._blurMaterial=wM(s,e,t)}return r}_compileMaterial(e){let t=new it(this._lodPlanes[0],e);this._renderer.compile(t,_p)}_sceneToCubeUV(e,t,i,r,s){let l=new Yt(90,1,t,i),c=[1,-1,1,1,1,1],d=[1,1,1,-1,-1,-1],u=this._renderer,h=u.autoClear,f=u.toneMapping;u.getClearColor(h1),u.toneMapping=Cr,u.autoClear=!1;let g=new gt({name:"PMREM.Background",side:vn,depthWrite:!1,depthTest:!1}),x=new it(new gn,g),p=!1,m=e.background;m?m.isColor&&(g.color.copy(m),e.background=null,p=!0):(g.color.copy(h1),p=!0);for(let v=0;v<6;v++){let b=v%3;b===0?(l.up.set(0,c[v],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x+d[v],s.y,s.z)):b===1?(l.up.set(0,0,c[v]),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y+d[v],s.z)):(l.up.set(0,c[v],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y,s.z+d[v]));let y=this._cubeSize;ju(r,b*y,v>2?y:0,y,y),u.setRenderTarget(r),p&&u.render(x,l),u.render(e,l)}x.geometry.dispose(),x.material.dispose(),u.toneMapping=f,u.autoClear=h,e.background=m}_textureToCubeUV(e,t){let i=this._renderer,r=e.mapping===to||e.mapping===no;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=g1()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=m1());let s=r?this._cubemapMaterial:this._equirectMaterial,o=new it(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=e;let l=this._cubeSize;ju(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(o,_p)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let s=1;s<r;s++){let o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=f1[(r-s-1)%f1.length];this._blur(e,s-1,s,o,a)}t.autoClear=i}_blur(e,t,i,r,s){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,r,"latitudinal",s),this._halfBlur(o,e,i,i,r,"longitudinal",s)}_halfBlur(e,t,i,r,s,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let d=3,u=new it(this._lodPlanes[r],c),h=c.uniforms,f=this._sizeLods[i]-1,g=isFinite(s)?Math.PI/(2*f):2*Math.PI/(2*lo-1),x=s/g,p=isFinite(s)?1+Math.floor(d*x):lo;p>lo&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${lo}`);let m=[],v=0;for(let M=0;M<lo;++M){let R=M/x,A=Math.exp(-R*R/2);m.push(A),M===0?v+=A:M<p&&(v+=2*A)}for(let M=0;M<m.length;M++)m[M]=m[M]/v;h.envMap.value=e.texture,h.samples.value=p,h.weights.value=m,h.latitudinal.value=o==="latitudinal",a&&(h.poleAxis.value=a);let{_lodMax:b}=this;h.dTheta.value=g,h.mipInt.value=b-i;let y=this._sizeLods[r],w=3*y*(r>b-Sa?r-b+Sa:0),E=4*(this._cubeSize-y);ju(t,w,E,3*y,2*y),l.setRenderTarget(t),l.render(u,_p)}};function _M(n){let e=[],t=[],i=[],r=n,s=n-Sa+1+u1.length;for(let o=0;o<s;o++){let a=Math.pow(2,r);t.push(a);let l=1/a;o>n-Sa?l=u1[o-n+Sa-1]:o===0&&(l=0),i.push(l);let c=1/(a-2),d=-c,u=1+c,h=[d,d,u,d,u,u,d,d,u,u,d,u],f=6,g=6,x=3,p=2,m=1,v=new Float32Array(x*g*f),b=new Float32Array(p*g*f),y=new Float32Array(m*g*f);for(let E=0;E<f;E++){let M=E%3*2/3-1,R=E>2?0:-1,A=[M,R,0,M+2/3,R,0,M+2/3,R+1,0,M,R,0,M+2/3,R+1,0,M,R+1,0];v.set(A,x*g*E),b.set(h,p*g*E);let _=[E,E,E,E,E,E];y.set(_,m*g*E)}let w=new dt;w.setAttribute("position",new Gt(v,x)),w.setAttribute("uv",new Gt(b,p)),w.setAttribute("faceIndex",new Gt(y,m)),e.push(w),r>Sa&&r--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function p1(n,e,t){let i=new On(n,e,t);return i.texture.mapping=tc,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function ju(n,e,t,i,r){n.viewport.set(e,t,i,r),n.scissor.set(e,t,i,r)}function wM(n,e,t){let i=new Float32Array(lo),r=new z(0,1,0);return new Jt({name:"SphericalGaussianBlur",defines:{n:lo,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Np(),fragmentShader:`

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
		`,blending:Er,depthTest:!1,depthWrite:!1})}function m1(){return new Jt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Np(),fragmentShader:`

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
		`,blending:Er,depthTest:!1,depthWrite:!1})}function g1(){return new Jt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Np(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Er,depthTest:!1,depthWrite:!1})}function Np(){return`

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
	`}function MM(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){let l=a.mapping,c=l===xa||l===fu,d=l===to||l===no;if(c||d){let u=e.get(a),h=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==h)return t===null&&(t=new Aa(n)),u=c?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{let f=a.image;return c&&f&&f.height>0||d&&f&&r(f)?(t===null&&(t=new Aa(n)),u=c?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",s),u.texture):null}}}return a}function r(a){let l=0,c=6;for(let d=0;d<c;d++)a[d]!==void 0&&l++;return l===c}function s(a){let l=a.target;l.removeEventListener("dispose",s);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function SM(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let r;switch(i){case"WEBGL_depth_texture":r=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=n.getExtension(i)}return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let r=t(i);return r===null&&lc("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function TM(n,e,t,i){let r={},s=new WeakMap;function o(u){let h=u.target;h.index!==null&&e.remove(h.index);for(let g in h.attributes)e.remove(h.attributes[g]);h.removeEventListener("dispose",o),delete r[h.id];let f=s.get(h);f&&(e.remove(f),s.delete(h)),i.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,t.memory.geometries--}function a(u,h){return r[h.id]===!0||(h.addEventListener("dispose",o),r[h.id]=!0,t.memory.geometries++),h}function l(u){let h=u.attributes;for(let f in h)e.update(h[f],n.ARRAY_BUFFER)}function c(u){let h=[],f=u.index,g=u.attributes.position,x=0;if(f!==null){let v=f.array;x=f.version;for(let b=0,y=v.length;b<y;b+=3){let w=v[b+0],E=v[b+1],M=v[b+2];h.push(w,E,E,M,M,w)}}else if(g!==void 0){let v=g.array;x=g.version;for(let b=0,y=v.length/3-1;b<y;b+=3){let w=b+0,E=b+1,M=b+2;h.push(w,E,E,M,M,w)}}else return;let p=new(mp(h)?Tl:Sl)(h,1);p.version=x;let m=s.get(u);m&&e.remove(m),s.set(u,p)}function d(u){let h=s.get(u);if(h){let f=u.index;f!==null&&h.version<f.version&&c(u)}else c(u);return s.get(u)}return{get:a,update:l,getWireframeAttribute:d}}function AM(n,e,t){let i;function r(h){i=h}let s,o;function a(h){s=h.type,o=h.bytesPerElement}function l(h,f){n.drawElements(i,f,s,h*o),t.update(f,i,1)}function c(h,f,g){g!==0&&(n.drawElementsInstanced(i,f,s,h*o,g),t.update(f,i,g))}function d(h,f,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,s,h,0,g);let p=0;for(let m=0;m<g;m++)p+=f[m];t.update(p,i,1)}function u(h,f,g,x){if(g===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let m=0;m<h.length;m++)c(h[m]/o,f[m],x[m]);else{p.multiDrawElementsInstancedWEBGL(i,f,0,s,h,0,x,0,g);let m=0;for(let v=0;v<g;v++)m+=f[v]*x[v];t.update(m,i,1)}}this.setMode=r,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=d,this.renderMultiDrawInstances=u}function EM(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(s/3);break;case n.LINES:t.lines+=a*(s/2);break;case n.LINE_STRIP:t.lines+=a*(s-1);break;case n.LINE_LOOP:t.lines+=a*s;break;case n.POINTS:t.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function RM(n,e,t){let i=new WeakMap,r=new bt;function s(o,a,l){let c=o.morphTargetInfluences,d=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=d!==void 0?d.length:0,h=i.get(a);if(h===void 0||h.count!==u){let A=function(){M.dispose(),i.delete(a),a.removeEventListener("dispose",A)};h!==void 0&&h.texture.dispose();let f=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],b=0;f===!0&&(b=1),g===!0&&(b=2),x===!0&&(b=3);let y=a.attributes.position.count*b,w=1;y>e.maxTextureSize&&(w=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let E=new Float32Array(y*w*4*u),M=new _l(E,y,w,u);M.type=fi,M.needsUpdate=!0;let R=b*4;for(let _=0;_<u;_++){let T=p[_],P=m[_],I=v[_],N=y*w*4*_;for(let W=0;W<T.count;W++){let G=W*R;f===!0&&(r.fromBufferAttribute(T,W),E[N+G+0]=r.x,E[N+G+1]=r.y,E[N+G+2]=r.z,E[N+G+3]=0),g===!0&&(r.fromBufferAttribute(P,W),E[N+G+4]=r.x,E[N+G+5]=r.y,E[N+G+6]=r.z,E[N+G+7]=0),x===!0&&(r.fromBufferAttribute(I,W),E[N+G+8]=r.x,E[N+G+9]=r.y,E[N+G+10]=r.z,E[N+G+11]=I.itemSize===4?r.w:1)}}h={count:u,texture:M,size:new be(y,w)},i.set(a,h),a.addEventListener("dispose",A)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let g=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",h.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",h.size)}return{update:s}}function CM(n,e,t,i){let r=new WeakMap;function s(l){let c=i.render.frame,d=l.geometry,u=e.get(l,d);if(r.get(u)!==c&&(e.update(u),r.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),r.get(l)!==c&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){let h=l.skeleton;r.get(h)!==c&&(h.update(),r.set(h,c))}return u}function o(){r=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:s,dispose:o}}var N1=new Vt,x1=new Zs(1,1),B1=new _l,U1=new zd,F1=new El,v1=[],y1=[],b1=new Float32Array(16),_1=new Float32Array(9),w1=new Float32Array(4);function Ra(n,e,t){let i=n[0];if(i<=0||i>0)return n;let r=e*t,s=v1[r];if(s===void 0&&(s=new Float32Array(r),v1[r]=s),e!==0){i.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(s,a)}return s}function Qt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function en(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Qu(n,e){let t=y1[e];t===void 0&&(t=new Int32Array(e),y1[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function kM(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function IM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Qt(t,e))return;n.uniform2fv(this.addr,e),en(t,e)}}function PM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Qt(t,e))return;n.uniform3fv(this.addr,e),en(t,e)}}function LM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Qt(t,e))return;n.uniform4fv(this.addr,e),en(t,e)}}function DM(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Qt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),en(t,e)}else{if(Qt(t,i))return;w1.set(i),n.uniformMatrix2fv(this.addr,!1,w1),en(t,i)}}function NM(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Qt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),en(t,e)}else{if(Qt(t,i))return;_1.set(i),n.uniformMatrix3fv(this.addr,!1,_1),en(t,i)}}function BM(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Qt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),en(t,e)}else{if(Qt(t,i))return;b1.set(i),n.uniformMatrix4fv(this.addr,!1,b1),en(t,i)}}function UM(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function FM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Qt(t,e))return;n.uniform2iv(this.addr,e),en(t,e)}}function OM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Qt(t,e))return;n.uniform3iv(this.addr,e),en(t,e)}}function zM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Qt(t,e))return;n.uniform4iv(this.addr,e),en(t,e)}}function HM(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function GM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Qt(t,e))return;n.uniform2uiv(this.addr,e),en(t,e)}}function VM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Qt(t,e))return;n.uniform3uiv(this.addr,e),en(t,e)}}function WM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Qt(t,e))return;n.uniform4uiv(this.addr,e),en(t,e)}}function qM(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?(x1.compareFunction=hp,s=x1):s=N1,t.setTexture2D(e||s,r)}function XM(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||U1,r)}function $M(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTextureCube(e||F1,r)}function YM(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||B1,r)}function KM(n){switch(n){case 5126:return kM;case 35664:return IM;case 35665:return PM;case 35666:return LM;case 35674:return DM;case 35675:return NM;case 35676:return BM;case 5124:case 35670:return UM;case 35667:case 35671:return FM;case 35668:case 35672:return OM;case 35669:case 35673:return zM;case 5125:return HM;case 36294:return GM;case 36295:return VM;case 36296:return WM;case 35678:case 36198:case 36298:case 36306:case 35682:return qM;case 35679:case 36299:case 36307:return XM;case 35680:case 36300:case 36308:case 36293:return $M;case 36289:case 36303:case 36311:case 36292:return YM}}function ZM(n,e){n.uniform1fv(this.addr,e)}function jM(n,e){let t=Ra(e,this.size,2);n.uniform2fv(this.addr,t)}function JM(n,e){let t=Ra(e,this.size,3);n.uniform3fv(this.addr,t)}function QM(n,e){let t=Ra(e,this.size,4);n.uniform4fv(this.addr,t)}function e3(n,e){let t=Ra(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function t3(n,e){let t=Ra(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function n3(n,e){let t=Ra(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function i3(n,e){n.uniform1iv(this.addr,e)}function r3(n,e){n.uniform2iv(this.addr,e)}function s3(n,e){n.uniform3iv(this.addr,e)}function o3(n,e){n.uniform4iv(this.addr,e)}function a3(n,e){n.uniform1uiv(this.addr,e)}function l3(n,e){n.uniform2uiv(this.addr,e)}function c3(n,e){n.uniform3uiv(this.addr,e)}function d3(n,e){n.uniform4uiv(this.addr,e)}function u3(n,e,t){let i=this.cache,r=e.length,s=Qu(t,r);Qt(i,s)||(n.uniform1iv(this.addr,s),en(i,s));for(let o=0;o!==r;++o)t.setTexture2D(e[o]||N1,s[o])}function h3(n,e,t){let i=this.cache,r=e.length,s=Qu(t,r);Qt(i,s)||(n.uniform1iv(this.addr,s),en(i,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||U1,s[o])}function f3(n,e,t){let i=this.cache,r=e.length,s=Qu(t,r);Qt(i,s)||(n.uniform1iv(this.addr,s),en(i,s));for(let o=0;o!==r;++o)t.setTextureCube(e[o]||F1,s[o])}function p3(n,e,t){let i=this.cache,r=e.length,s=Qu(t,r);Qt(i,s)||(n.uniform1iv(this.addr,s),en(i,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||B1,s[o])}function m3(n){switch(n){case 5126:return ZM;case 35664:return jM;case 35665:return JM;case 35666:return QM;case 35674:return e3;case 35675:return t3;case 35676:return n3;case 5124:case 35670:return i3;case 35667:case 35671:return r3;case 35668:case 35672:return s3;case 35669:case 35673:return o3;case 5125:return a3;case 36294:return l3;case 36295:return c3;case 36296:return d3;case 35678:case 36198:case 36298:case 36306:case 35682:return u3;case 35679:case 36299:case 36307:return h3;case 35680:case 36300:case 36308:case 36293:return f3;case 36289:case 36303:case 36311:case 36292:return p3}}var Ep=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=KM(t.type)}},Rp=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=m3(t.type)}},Cp=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let r=this.seq;for(let s=0,o=r.length;s!==o;++s){let a=r[s];a.setValue(e,t[a.id],i)}}},Ap=/(\w+)(\])?(\[|\.)?/g;function M1(n,e){n.seq.push(e),n.map[e.id]=e}function g3(n,e,t){let i=n.name,r=i.length;for(Ap.lastIndex=0;;){let s=Ap.exec(i),o=Ap.lastIndex,a=s[1],l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===r){M1(t,c===void 0?new Ep(a,n,e):new Rp(a,n,e));break}else{let u=t.map[a];u===void 0&&(u=new Cp(a),M1(t,u)),t=u}}}var Ta=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){let s=e.getActiveUniform(t,r),o=e.getUniformLocation(t,s.name);g3(s,o,this)}}setValue(e,t,i,r){let s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){let r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,o=t.length;s!==o;++s){let a=t[s],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,r)}}static seqWithValue(e,t){let i=[];for(let r=0,s=e.length;r!==s;++r){let o=e[r];o.id in t&&i.push(o)}return i}};function S1(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var x3=37297,v3=0;function y3(n,e){let t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}var T1=new ot;function b3(n){mt._getMatrix(T1,mt.workingColorSpace,n);let e=`mat3( ${T1.elements.map(t=>t.toFixed(4))} )`;switch(mt.getTransfer(n)){case yl:return[e,"LinearTransferOETF"];case Et:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function A1(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=n.getShaderInfoLog(e).trim();if(i&&r==="")return"";let s=/ERROR: 0:(\d+)/.exec(r);if(s){let o=parseInt(s[1]);return t.toUpperCase()+`

`+r+`

`+y3(n.getShaderSource(e),o)}else return r}function _3(n,e){let t=b3(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function w3(n,e){let t;switch(e){case Dg:t="Linear";break;case Ng:t="Reinhard";break;case Bg:t="Cineon";break;case Ug:t="ACESFilmic";break;case Og:t="AgX";break;case zg:t="Neutral";break;case Fg:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Ju=new z;function M3(){mt.getLuminanceCoefficients(Ju);let n=Ju.x.toFixed(4),e=Ju.y.toFixed(4),t=Ju.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function S3(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(cc).join(`
`)}function T3(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function A3(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){let s=n.getActiveAttrib(e,r),o=s.name,a=1;s.type===n.FLOAT_MAT2&&(a=2),s.type===n.FLOAT_MAT3&&(a=3),s.type===n.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function cc(n){return n!==""}function E1(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function R1(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var E3=/^[ \t]*#include +<([\w\d./]+)>/gm;function kp(n){return n.replace(E3,C3)}var R3=new Map;function C3(n,e){let t=ut[e];if(t===void 0){let i=R3.get(e);if(i!==void 0)t=ut[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return kp(t)}var k3=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function C1(n){return n.replace(k3,I3)}function I3(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function k1(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function P3(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Jf?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===fg?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Ji&&(e="SHADOWMAP_TYPE_VSM"),e}function L3(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case to:case no:e="ENVMAP_TYPE_CUBE";break;case tc:e="ENVMAP_TYPE_CUBE_UV";break}return e}function D3(n){let e="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===no&&(e="ENVMAP_MODE_REFRACTION"),e}function N3(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case hu:e="ENVMAP_BLENDING_MULTIPLY";break;case Pg:e="ENVMAP_BLENDING_MIX";break;case Lg:e="ENVMAP_BLENDING_ADD";break}return e}function B3(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function U3(n,e,t,i){let r=n.getContext(),s=t.defines,o=t.vertexShader,a=t.fragmentShader,l=P3(t),c=L3(t),d=D3(t),u=N3(t),h=B3(t),f=S3(t),g=T3(s),x=r.createProgram(),p,m,v=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(cc).join(`
`),p.length>0&&(p+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(cc).join(`
`),m.length>0&&(m+=`
`)):(p=[k1(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+d:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(cc).join(`
`),m=[k1(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+d:"",t.envMap?"#define "+u:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Cr?"#define TONE_MAPPING":"",t.toneMapping!==Cr?ut.tonemapping_pars_fragment:"",t.toneMapping!==Cr?w3("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ut.colorspace_pars_fragment,_3("linearToOutputTexel",t.outputColorSpace),M3(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(cc).join(`
`)),o=kp(o),o=E1(o,t),o=R1(o,t),a=kp(a),a=E1(a,t),a=R1(a,t),o=C1(o),a=C1(a),t.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,p=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,m=["#define varying in",t.glslVersion===fp?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===fp?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let b=v+p+o,y=v+m+a,w=S1(r,r.VERTEX_SHADER,b),E=S1(r,r.FRAGMENT_SHADER,y);r.attachShader(x,w),r.attachShader(x,E),t.index0AttributeName!==void 0?r.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(x,0,"position"),r.linkProgram(x);function M(T){if(n.debug.checkShaderErrors){let P=r.getProgramInfoLog(x).trim(),I=r.getShaderInfoLog(w).trim(),N=r.getShaderInfoLog(E).trim(),W=!0,G=!0;if(r.getProgramParameter(x,r.LINK_STATUS)===!1)if(W=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,x,w,E);else{let B=A1(r,w,"vertex"),k=A1(r,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(x,r.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+P+`
`+B+`
`+k)}else P!==""?console.warn("THREE.WebGLProgram: Program Info Log:",P):(I===""||N==="")&&(G=!1);G&&(T.diagnostics={runnable:W,programLog:P,vertexShader:{log:I,prefix:p},fragmentShader:{log:N,prefix:m}})}r.deleteShader(w),r.deleteShader(E),R=new Ta(r,x),A=A3(r,x)}let R;this.getUniforms=function(){return R===void 0&&M(this),R};let A;this.getAttributes=function(){return A===void 0&&M(this),A};let _=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return _===!1&&(_=r.getProgramParameter(x,x3)),_},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=v3++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=w,this.fragmentShader=E,this}var F3=0,Ip=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Pp(e),t.set(e,i)),i}},Pp=class{constructor(e){this.id=F3++,this.code=e,this.usedTimes=0}};function O3(n,e,t,i,r,s,o){let a=new wl,l=new Ip,c=new Set,d=[],u=r.logarithmicDepthBuffer,h=r.vertexTextures,f=r.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(A){return c.add(A),A===0?"uv":`uv${A}`}function p(A,_,T,P,I){let N=P.fog,W=I.geometry,G=A.isMeshStandardMaterial?P.environment:null,B=(A.isMeshStandardMaterial?t:e).get(A.envMap||G),k=B&&B.mapping===tc?B.image.height:null,U=g[A.type];A.precision!==null&&(f=r.getMaxPrecision(A.precision),f!==A.precision&&console.warn("THREE.WebGLProgram.getParameters:",A.precision,"not supported, using",f,"instead."));let H=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,$=H!==void 0?H.length:0,ie=0;W.morphAttributes.position!==void 0&&(ie=1),W.morphAttributes.normal!==void 0&&(ie=2),W.morphAttributes.color!==void 0&&(ie=3);let ae,O,Q,de;if(U){let Me=er[U];ae=Me.vertexShader,O=Me.fragmentShader}else ae=A.vertexShader,O=A.fragmentShader,l.update(A),Q=l.getVertexShaderID(A),de=l.getFragmentShaderID(A);let le=n.getRenderTarget(),ye=n.state.buffers.depth.getReversed(),Pe=I.isInstancedMesh===!0,we=I.isBatchedMesh===!0,Re=!!A.map,Ce=!!A.matcap,V=!!B,C=!!A.aoMap,oe=!!A.lightMap,j=!!A.bumpMap,se=!!A.normalMap,q=!!A.displacementMap,K=!!A.emissiveMap,ee=!!A.metalnessMap,L=!!A.roughnessMap,S=A.anisotropy>0,F=A.clearcoat>0,Y=A.dispersion>0,Z=A.iridescence>0,re=A.sheen>0,ge=A.transmission>0,ve=S&&!!A.anisotropyMap,Ee=F&&!!A.clearcoatMap,Ve=F&&!!A.clearcoatNormalMap,fe=F&&!!A.clearcoatRoughnessMap,_e=Z&&!!A.iridescenceMap,Fe=Z&&!!A.iridescenceThicknessMap,He=re&&!!A.sheenColorMap,Se=re&&!!A.sheenRoughnessMap,Ke=!!A.specularMap,Xe=!!A.specularColorMap,at=!!A.specularIntensityMap,J=ge&&!!A.transmissionMap,ke=ge&&!!A.thicknessMap,he=!!A.gradientMap,xe=!!A.alphaMap,Le=A.alphaTest>0,Ie=!!A.alphaHash,tt=!!A.extensions,Tt=Cr;A.toneMapped&&(le===null||le.isXRRenderTarget===!0)&&(Tt=n.toneMapping);let me={shaderID:U,shaderType:A.type,shaderName:A.name,vertexShader:ae,fragmentShader:O,defines:A.defines,customVertexShaderID:Q,customFragmentShaderID:de,isRawShaderMaterial:A.isRawShaderMaterial===!0,glslVersion:A.glslVersion,precision:f,batching:we,batchingColor:we&&I._colorsTexture!==null,instancing:Pe,instancingColor:Pe&&I.instanceColor!==null,instancingMorph:Pe&&I.morphTexture!==null,supportsVertexTextures:h,outputColorSpace:le===null?n.outputColorSpace:le.isXRRenderTarget===!0?le.texture.colorSpace:pn,alphaToCoverage:!!A.alphaToCoverage,map:Re,matcap:Ce,envMap:V,envMapMode:V&&B.mapping,envMapCubeUVHeight:k,aoMap:C,lightMap:oe,bumpMap:j,normalMap:se,displacementMap:h&&q,emissiveMap:K,normalMapObjectSpace:se&&A.normalMapType===qg,normalMapTangentSpace:se&&A.normalMapType===Yu,metalnessMap:ee,roughnessMap:L,anisotropy:S,anisotropyMap:ve,clearcoat:F,clearcoatMap:Ee,clearcoatNormalMap:Ve,clearcoatRoughnessMap:fe,dispersion:Y,iridescence:Z,iridescenceMap:_e,iridescenceThicknessMap:Fe,sheen:re,sheenColorMap:He,sheenRoughnessMap:Se,specularMap:Ke,specularColorMap:Xe,specularIntensityMap:at,transmission:ge,transmissionMap:J,thicknessMap:ke,gradientMap:he,opaque:A.transparent===!1&&A.blending===Os&&A.alphaToCoverage===!1,alphaMap:xe,alphaTest:Le,alphaHash:Ie,combine:A.combine,mapUv:Re&&x(A.map.channel),aoMapUv:C&&x(A.aoMap.channel),lightMapUv:oe&&x(A.lightMap.channel),bumpMapUv:j&&x(A.bumpMap.channel),normalMapUv:se&&x(A.normalMap.channel),displacementMapUv:q&&x(A.displacementMap.channel),emissiveMapUv:K&&x(A.emissiveMap.channel),metalnessMapUv:ee&&x(A.metalnessMap.channel),roughnessMapUv:L&&x(A.roughnessMap.channel),anisotropyMapUv:ve&&x(A.anisotropyMap.channel),clearcoatMapUv:Ee&&x(A.clearcoatMap.channel),clearcoatNormalMapUv:Ve&&x(A.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:fe&&x(A.clearcoatRoughnessMap.channel),iridescenceMapUv:_e&&x(A.iridescenceMap.channel),iridescenceThicknessMapUv:Fe&&x(A.iridescenceThicknessMap.channel),sheenColorMapUv:He&&x(A.sheenColorMap.channel),sheenRoughnessMapUv:Se&&x(A.sheenRoughnessMap.channel),specularMapUv:Ke&&x(A.specularMap.channel),specularColorMapUv:Xe&&x(A.specularColorMap.channel),specularIntensityMapUv:at&&x(A.specularIntensityMap.channel),transmissionMapUv:J&&x(A.transmissionMap.channel),thicknessMapUv:ke&&x(A.thicknessMap.channel),alphaMapUv:xe&&x(A.alphaMap.channel),vertexTangents:!!W.attributes.tangent&&(se||S),vertexColors:A.vertexColors,vertexAlphas:A.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!W.attributes.uv&&(Re||xe),fog:!!N,useFog:A.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:A.flatShading===!0,sizeAttenuation:A.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:ye,skinning:I.isSkinnedMesh===!0,morphTargets:W.morphAttributes.position!==void 0,morphNormals:W.morphAttributes.normal!==void 0,morphColors:W.morphAttributes.color!==void 0,morphTargetsCount:$,morphTextureStride:ie,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:A.dithering,shadowMapEnabled:n.shadowMap.enabled&&T.length>0,shadowMapType:n.shadowMap.type,toneMapping:Tt,decodeVideoTexture:Re&&A.map.isVideoTexture===!0&&mt.getTransfer(A.map.colorSpace)===Et,decodeVideoTextureEmissive:K&&A.emissiveMap.isVideoTexture===!0&&mt.getTransfer(A.emissiveMap.colorSpace)===Et,premultipliedAlpha:A.premultipliedAlpha,doubleSided:A.side===Pt,flipSided:A.side===vn,useDepthPacking:A.depthPacking>=0,depthPacking:A.depthPacking||0,index0AttributeName:A.index0AttributeName,extensionClipCullDistance:tt&&A.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(tt&&A.extensions.multiDraw===!0||we)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:A.customProgramCacheKey()};return me.vertexUv1s=c.has(1),me.vertexUv2s=c.has(2),me.vertexUv3s=c.has(3),c.clear(),me}function m(A){let _=[];if(A.shaderID?_.push(A.shaderID):(_.push(A.customVertexShaderID),_.push(A.customFragmentShaderID)),A.defines!==void 0)for(let T in A.defines)_.push(T),_.push(A.defines[T]);return A.isRawShaderMaterial===!1&&(v(_,A),b(_,A),_.push(n.outputColorSpace)),_.push(A.customProgramCacheKey),_.join()}function v(A,_){A.push(_.precision),A.push(_.outputColorSpace),A.push(_.envMapMode),A.push(_.envMapCubeUVHeight),A.push(_.mapUv),A.push(_.alphaMapUv),A.push(_.lightMapUv),A.push(_.aoMapUv),A.push(_.bumpMapUv),A.push(_.normalMapUv),A.push(_.displacementMapUv),A.push(_.emissiveMapUv),A.push(_.metalnessMapUv),A.push(_.roughnessMapUv),A.push(_.anisotropyMapUv),A.push(_.clearcoatMapUv),A.push(_.clearcoatNormalMapUv),A.push(_.clearcoatRoughnessMapUv),A.push(_.iridescenceMapUv),A.push(_.iridescenceThicknessMapUv),A.push(_.sheenColorMapUv),A.push(_.sheenRoughnessMapUv),A.push(_.specularMapUv),A.push(_.specularColorMapUv),A.push(_.specularIntensityMapUv),A.push(_.transmissionMapUv),A.push(_.thicknessMapUv),A.push(_.combine),A.push(_.fogExp2),A.push(_.sizeAttenuation),A.push(_.morphTargetsCount),A.push(_.morphAttributeCount),A.push(_.numDirLights),A.push(_.numPointLights),A.push(_.numSpotLights),A.push(_.numSpotLightMaps),A.push(_.numHemiLights),A.push(_.numRectAreaLights),A.push(_.numDirLightShadows),A.push(_.numPointLightShadows),A.push(_.numSpotLightShadows),A.push(_.numSpotLightShadowsWithMaps),A.push(_.numLightProbes),A.push(_.shadowMapType),A.push(_.toneMapping),A.push(_.numClippingPlanes),A.push(_.numClipIntersection),A.push(_.depthPacking)}function b(A,_){a.disableAll(),_.supportsVertexTextures&&a.enable(0),_.instancing&&a.enable(1),_.instancingColor&&a.enable(2),_.instancingMorph&&a.enable(3),_.matcap&&a.enable(4),_.envMap&&a.enable(5),_.normalMapObjectSpace&&a.enable(6),_.normalMapTangentSpace&&a.enable(7),_.clearcoat&&a.enable(8),_.iridescence&&a.enable(9),_.alphaTest&&a.enable(10),_.vertexColors&&a.enable(11),_.vertexAlphas&&a.enable(12),_.vertexUv1s&&a.enable(13),_.vertexUv2s&&a.enable(14),_.vertexUv3s&&a.enable(15),_.vertexTangents&&a.enable(16),_.anisotropy&&a.enable(17),_.alphaHash&&a.enable(18),_.batching&&a.enable(19),_.dispersion&&a.enable(20),_.batchingColor&&a.enable(21),A.push(a.mask),a.disableAll(),_.fog&&a.enable(0),_.useFog&&a.enable(1),_.flatShading&&a.enable(2),_.logarithmicDepthBuffer&&a.enable(3),_.reverseDepthBuffer&&a.enable(4),_.skinning&&a.enable(5),_.morphTargets&&a.enable(6),_.morphNormals&&a.enable(7),_.morphColors&&a.enable(8),_.premultipliedAlpha&&a.enable(9),_.shadowMapEnabled&&a.enable(10),_.doubleSided&&a.enable(11),_.flipSided&&a.enable(12),_.useDepthPacking&&a.enable(13),_.dithering&&a.enable(14),_.transmission&&a.enable(15),_.sheen&&a.enable(16),_.opaque&&a.enable(17),_.pointsUvs&&a.enable(18),_.decodeVideoTexture&&a.enable(19),_.decodeVideoTextureEmissive&&a.enable(20),_.alphaToCoverage&&a.enable(21),A.push(a.mask)}function y(A){let _=g[A.type],T;if(_){let P=er[_];T=r1.clone(P.uniforms)}else T=A.uniforms;return T}function w(A,_){let T;for(let P=0,I=d.length;P<I;P++){let N=d[P];if(N.cacheKey===_){T=N,++T.usedTimes;break}}return T===void 0&&(T=new U3(n,_,A,s),d.push(T)),T}function E(A){if(--A.usedTimes===0){let _=d.indexOf(A);d[_]=d[d.length-1],d.pop(),A.destroy()}}function M(A){l.remove(A)}function R(){l.dispose()}return{getParameters:p,getProgramCacheKey:m,getUniforms:y,acquireProgram:w,releaseProgram:E,releaseShaderCache:M,programs:d,dispose:R}}function z3(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function r(o,a,l){n.get(o)[a]=l}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function H3(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function I1(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function P1(){let n=[],e=0,t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function o(u,h,f,g,x,p){let m=n[e];return m===void 0?(m={id:u.id,object:u,geometry:h,material:f,groupOrder:g,renderOrder:u.renderOrder,z:x,group:p},n[e]=m):(m.id=u.id,m.object=u,m.geometry=h,m.material=f,m.groupOrder=g,m.renderOrder=u.renderOrder,m.z=x,m.group=p),e++,m}function a(u,h,f,g,x,p){let m=o(u,h,f,g,x,p);f.transmission>0?i.push(m):f.transparent===!0?r.push(m):t.push(m)}function l(u,h,f,g,x,p){let m=o(u,h,f,g,x,p);f.transmission>0?i.unshift(m):f.transparent===!0?r.unshift(m):t.unshift(m)}function c(u,h){t.length>1&&t.sort(u||H3),i.length>1&&i.sort(h||I1),r.length>1&&r.sort(h||I1)}function d(){for(let u=e,h=n.length;u<h;u++){let f=n[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:a,unshift:l,finish:d,sort:c}}function G3(){let n=new WeakMap;function e(i,r){let s=n.get(i),o;return s===void 0?(o=new P1,n.set(i,[o])):r>=s.length?(o=new P1,s.push(o)):o=s[r],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function V3(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new z,color:new qe};break;case"SpotLight":t={position:new z,direction:new z,color:new qe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new z,color:new qe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new z,skyColor:new qe,groundColor:new qe};break;case"RectAreaLight":t={color:new qe,position:new z,halfWidth:new z,halfHeight:new z};break}return n[e.id]=t,t}}}function W3(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new be};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new be};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new be,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var q3=0;function X3(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function $3(n){let e=new V3,t=W3(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new z);let r=new z,s=new st,o=new st;function a(c){let d=0,u=0,h=0;for(let A=0;A<9;A++)i.probe[A].set(0,0,0);let f=0,g=0,x=0,p=0,m=0,v=0,b=0,y=0,w=0,E=0,M=0;c.sort(X3);for(let A=0,_=c.length;A<_;A++){let T=c[A],P=T.color,I=T.intensity,N=T.distance,W=T.shadow&&T.shadow.map?T.shadow.map.texture:null;if(T.isAmbientLight)d+=P.r*I,u+=P.g*I,h+=P.b*I;else if(T.isLightProbe){for(let G=0;G<9;G++)i.probe[G].addScaledVector(T.sh.coefficients[G],I);M++}else if(T.isDirectionalLight){let G=e.get(T);if(G.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){let B=T.shadow,k=t.get(T);k.shadowIntensity=B.intensity,k.shadowBias=B.bias,k.shadowNormalBias=B.normalBias,k.shadowRadius=B.radius,k.shadowMapSize=B.mapSize,i.directionalShadow[f]=k,i.directionalShadowMap[f]=W,i.directionalShadowMatrix[f]=T.shadow.matrix,v++}i.directional[f]=G,f++}else if(T.isSpotLight){let G=e.get(T);G.position.setFromMatrixPosition(T.matrixWorld),G.color.copy(P).multiplyScalar(I),G.distance=N,G.coneCos=Math.cos(T.angle),G.penumbraCos=Math.cos(T.angle*(1-T.penumbra)),G.decay=T.decay,i.spot[x]=G;let B=T.shadow;if(T.map&&(i.spotLightMap[w]=T.map,w++,B.updateMatrices(T),T.castShadow&&E++),i.spotLightMatrix[x]=B.matrix,T.castShadow){let k=t.get(T);k.shadowIntensity=B.intensity,k.shadowBias=B.bias,k.shadowNormalBias=B.normalBias,k.shadowRadius=B.radius,k.shadowMapSize=B.mapSize,i.spotShadow[x]=k,i.spotShadowMap[x]=W,y++}x++}else if(T.isRectAreaLight){let G=e.get(T);G.color.copy(P).multiplyScalar(I),G.halfWidth.set(T.width*.5,0,0),G.halfHeight.set(0,T.height*.5,0),i.rectArea[p]=G,p++}else if(T.isPointLight){let G=e.get(T);if(G.color.copy(T.color).multiplyScalar(T.intensity),G.distance=T.distance,G.decay=T.decay,T.castShadow){let B=T.shadow,k=t.get(T);k.shadowIntensity=B.intensity,k.shadowBias=B.bias,k.shadowNormalBias=B.normalBias,k.shadowRadius=B.radius,k.shadowMapSize=B.mapSize,k.shadowCameraNear=B.camera.near,k.shadowCameraFar=B.camera.far,i.pointShadow[g]=k,i.pointShadowMap[g]=W,i.pointShadowMatrix[g]=T.shadow.matrix,b++}i.point[g]=G,g++}else if(T.isHemisphereLight){let G=e.get(T);G.skyColor.copy(T.color).multiplyScalar(I),G.groundColor.copy(T.groundColor).multiplyScalar(I),i.hemi[m]=G,m++}}p>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ne.LTC_FLOAT_1,i.rectAreaLTC2=Ne.LTC_FLOAT_2):(i.rectAreaLTC1=Ne.LTC_HALF_1,i.rectAreaLTC2=Ne.LTC_HALF_2)),i.ambient[0]=d,i.ambient[1]=u,i.ambient[2]=h;let R=i.hash;(R.directionalLength!==f||R.pointLength!==g||R.spotLength!==x||R.rectAreaLength!==p||R.hemiLength!==m||R.numDirectionalShadows!==v||R.numPointShadows!==b||R.numSpotShadows!==y||R.numSpotMaps!==w||R.numLightProbes!==M)&&(i.directional.length=f,i.spot.length=x,i.rectArea.length=p,i.point.length=g,i.hemi.length=m,i.directionalShadow.length=v,i.directionalShadowMap.length=v,i.pointShadow.length=b,i.pointShadowMap.length=b,i.spotShadow.length=y,i.spotShadowMap.length=y,i.directionalShadowMatrix.length=v,i.pointShadowMatrix.length=b,i.spotLightMatrix.length=y+w-E,i.spotLightMap.length=w,i.numSpotLightShadowsWithMaps=E,i.numLightProbes=M,R.directionalLength=f,R.pointLength=g,R.spotLength=x,R.rectAreaLength=p,R.hemiLength=m,R.numDirectionalShadows=v,R.numPointShadows=b,R.numSpotShadows=y,R.numSpotMaps=w,R.numLightProbes=M,i.version=q3++)}function l(c,d){let u=0,h=0,f=0,g=0,x=0,p=d.matrixWorldInverse;for(let m=0,v=c.length;m<v;m++){let b=c[m];if(b.isDirectionalLight){let y=i.directional[u];y.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),y.direction.sub(r),y.direction.transformDirection(p),u++}else if(b.isSpotLight){let y=i.spot[f];y.position.setFromMatrixPosition(b.matrixWorld),y.position.applyMatrix4(p),y.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),y.direction.sub(r),y.direction.transformDirection(p),f++}else if(b.isRectAreaLight){let y=i.rectArea[g];y.position.setFromMatrixPosition(b.matrixWorld),y.position.applyMatrix4(p),o.identity(),s.copy(b.matrixWorld),s.premultiply(p),o.extractRotation(s),y.halfWidth.set(b.width*.5,0,0),y.halfHeight.set(0,b.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),g++}else if(b.isPointLight){let y=i.point[h];y.position.setFromMatrixPosition(b.matrixWorld),y.position.applyMatrix4(p),h++}else if(b.isHemisphereLight){let y=i.hemi[x];y.direction.setFromMatrixPosition(b.matrixWorld),y.direction.transformDirection(p),x++}}}return{setup:a,setupView:l,state:i}}function L1(n){let e=new $3(n),t=[],i=[];function r(d){c.camera=d,t.length=0,i.length=0}function s(d){t.push(d)}function o(d){i.push(d)}function a(){e.setup(t)}function l(d){e.setupView(t,d)}let c={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:c,setupLights:a,setupLightsView:l,pushLight:s,pushShadow:o}}function Y3(n){let e=new WeakMap;function t(r,s=0){let o=e.get(r),a;return o===void 0?(a=new L1(n),e.set(r,[a])):s>=o.length?(a=new L1(n),o.push(a)):a=o[s],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var K3=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Z3=`uniform sampler2D shadow_pass;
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
}`;function j3(n,e,t){let i=new ha,r=new be,s=new be,o=new bt,a=new Zd({depthPacking:Wg}),l=new jd,c={},d=t.maxTextureSize,u={[Ri]:vn,[vn]:Ri,[Pt]:Pt},h=new Jt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new be},radius:{value:4}},vertexShader:K3,fragmentShader:Z3}),f=h.clone();f.defines.HORIZONTAL_PASS=1;let g=new dt;g.setAttribute("position",new Gt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new it(g,h),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Jf;let m=this.type;this.render=function(E,M,R){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||E.length===0)return;let A=n.getRenderTarget(),_=n.getActiveCubeFace(),T=n.getActiveMipmapLevel(),P=n.state;P.setBlending(Er),P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);let I=m!==Ji&&this.type===Ji,N=m===Ji&&this.type!==Ji;for(let W=0,G=E.length;W<G;W++){let B=E[W],k=B.shadow;if(k===void 0){console.warn("THREE.WebGLShadowMap:",B,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;r.copy(k.mapSize);let U=k.getFrameExtents();if(r.multiply(U),s.copy(k.mapSize),(r.x>d||r.y>d)&&(r.x>d&&(s.x=Math.floor(d/U.x),r.x=s.x*U.x,k.mapSize.x=s.x),r.y>d&&(s.y=Math.floor(d/U.y),r.y=s.y*U.y,k.mapSize.y=s.y)),k.map===null||I===!0||N===!0){let $=this.type!==Ji?{minFilter:fn,magFilter:fn}:{};k.map!==null&&k.map.dispose(),k.map=new On(r.x,r.y,$),k.map.texture.name=B.name+".shadowMap",k.camera.updateProjectionMatrix()}n.setRenderTarget(k.map),n.clear();let H=k.getViewportCount();for(let $=0;$<H;$++){let ie=k.getViewport($);o.set(s.x*ie.x,s.y*ie.y,s.x*ie.z,s.y*ie.w),P.viewport(o),k.updateMatrices(B,$),i=k.getFrustum(),y(M,R,k.camera,B,this.type)}k.isPointLightShadow!==!0&&this.type===Ji&&v(k,R),k.needsUpdate=!1}m=this.type,p.needsUpdate=!1,n.setRenderTarget(A,_,T)};function v(E,M){let R=e.update(x);h.defines.VSM_SAMPLES!==E.blurSamples&&(h.defines.VSM_SAMPLES=E.blurSamples,f.defines.VSM_SAMPLES=E.blurSamples,h.needsUpdate=!0,f.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new On(r.x,r.y)),h.uniforms.shadow_pass.value=E.map.texture,h.uniforms.resolution.value=E.mapSize,h.uniforms.radius.value=E.radius,n.setRenderTarget(E.mapPass),n.clear(),n.renderBufferDirect(M,null,R,h,x,null),f.uniforms.shadow_pass.value=E.mapPass.texture,f.uniforms.resolution.value=E.mapSize,f.uniforms.radius.value=E.radius,n.setRenderTarget(E.map),n.clear(),n.renderBufferDirect(M,null,R,f,x,null)}function b(E,M,R,A){let _=null,T=R.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(T!==void 0)_=T;else if(_=R.isPointLight===!0?l:a,n.localClippingEnabled&&M.clipShadows===!0&&Array.isArray(M.clippingPlanes)&&M.clippingPlanes.length!==0||M.displacementMap&&M.displacementScale!==0||M.alphaMap&&M.alphaTest>0||M.map&&M.alphaTest>0){let P=_.uuid,I=M.uuid,N=c[P];N===void 0&&(N={},c[P]=N);let W=N[I];W===void 0&&(W=_.clone(),N[I]=W,M.addEventListener("dispose",w)),_=W}if(_.visible=M.visible,_.wireframe=M.wireframe,A===Ji?_.side=M.shadowSide!==null?M.shadowSide:M.side:_.side=M.shadowSide!==null?M.shadowSide:u[M.side],_.alphaMap=M.alphaMap,_.alphaTest=M.alphaTest,_.map=M.map,_.clipShadows=M.clipShadows,_.clippingPlanes=M.clippingPlanes,_.clipIntersection=M.clipIntersection,_.displacementMap=M.displacementMap,_.displacementScale=M.displacementScale,_.displacementBias=M.displacementBias,_.wireframeLinewidth=M.wireframeLinewidth,_.linewidth=M.linewidth,R.isPointLight===!0&&_.isMeshDistanceMaterial===!0){let P=n.properties.get(_);P.light=R}return _}function y(E,M,R,A,_){if(E.visible===!1)return;if(E.layers.test(M.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&_===Ji)&&(!E.frustumCulled||i.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,E.matrixWorld);let I=e.update(E),N=E.material;if(Array.isArray(N)){let W=I.groups;for(let G=0,B=W.length;G<B;G++){let k=W[G],U=N[k.materialIndex];if(U&&U.visible){let H=b(E,U,A,_);E.onBeforeShadow(n,E,M,R,I,H,k),n.renderBufferDirect(R,null,I,H,E,k),E.onAfterShadow(n,E,M,R,I,H,k)}}}else if(N.visible){let W=b(E,N,A,_);E.onBeforeShadow(n,E,M,R,I,W,null),n.renderBufferDirect(R,null,I,W,E,null),E.onAfterShadow(n,E,M,R,I,W,null)}}let P=E.children;for(let I=0,N=P.length;I<N;I++)y(P[I],M,R,A,_)}function w(E){E.target.removeEventListener("dispose",w);for(let R in c){let A=c[R],_=E.target.uuid;_ in A&&(A[_].dispose(),delete A[_])}}}var J3={[su]:ou,[au]:du,[lu]:uu,[zs]:cu,[ou]:su,[du]:au,[uu]:lu,[cu]:zs};function Q3(n,e){function t(){let J=!1,ke=new bt,he=null,xe=new bt(0,0,0,0);return{setMask:function(Le){he!==Le&&!J&&(n.colorMask(Le,Le,Le,Le),he=Le)},setLocked:function(Le){J=Le},setClear:function(Le,Ie,tt,Tt,me){me===!0&&(Le*=Tt,Ie*=Tt,tt*=Tt),ke.set(Le,Ie,tt,Tt),xe.equals(ke)===!1&&(n.clearColor(Le,Ie,tt,Tt),xe.copy(ke))},reset:function(){J=!1,he=null,xe.set(-1,0,0,0)}}}function i(){let J=!1,ke=!1,he=null,xe=null,Le=null;return{setReversed:function(Ie){if(ke!==Ie){let tt=e.get("EXT_clip_control");Ie?tt.clipControlEXT(tt.LOWER_LEFT_EXT,tt.ZERO_TO_ONE_EXT):tt.clipControlEXT(tt.LOWER_LEFT_EXT,tt.NEGATIVE_ONE_TO_ONE_EXT),ke=Ie;let Tt=Le;Le=null,this.setClear(Tt)}},getReversed:function(){return ke},setTest:function(Ie){Ie?le(n.DEPTH_TEST):ye(n.DEPTH_TEST)},setMask:function(Ie){he!==Ie&&!J&&(n.depthMask(Ie),he=Ie)},setFunc:function(Ie){if(ke&&(Ie=J3[Ie]),xe!==Ie){switch(Ie){case su:n.depthFunc(n.NEVER);break;case ou:n.depthFunc(n.ALWAYS);break;case au:n.depthFunc(n.LESS);break;case zs:n.depthFunc(n.LEQUAL);break;case lu:n.depthFunc(n.EQUAL);break;case cu:n.depthFunc(n.GEQUAL);break;case du:n.depthFunc(n.GREATER);break;case uu:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}xe=Ie}},setLocked:function(Ie){J=Ie},setClear:function(Ie){Le!==Ie&&(ke&&(Ie=1-Ie),n.clearDepth(Ie),Le=Ie)},reset:function(){J=!1,he=null,xe=null,Le=null,ke=!1}}}function r(){let J=!1,ke=null,he=null,xe=null,Le=null,Ie=null,tt=null,Tt=null,me=null;return{setTest:function(Me){J||(Me?le(n.STENCIL_TEST):ye(n.STENCIL_TEST))},setMask:function(Me){ke!==Me&&!J&&(n.stencilMask(Me),ke=Me)},setFunc:function(Me,Be,lt){(he!==Me||xe!==Be||Le!==lt)&&(n.stencilFunc(Me,Be,lt),he=Me,xe=Be,Le=lt)},setOp:function(Me,Be,lt){(Ie!==Me||tt!==Be||Tt!==lt)&&(n.stencilOp(Me,Be,lt),Ie=Me,tt=Be,Tt=lt)},setLocked:function(Me){J=Me},setClear:function(Me){me!==Me&&(n.clearStencil(Me),me=Me)},reset:function(){J=!1,ke=null,he=null,xe=null,Le=null,Ie=null,tt=null,Tt=null,me=null}}}let s=new t,o=new i,a=new r,l=new WeakMap,c=new WeakMap,d={},u={},h=new WeakMap,f=[],g=null,x=!1,p=null,m=null,v=null,b=null,y=null,w=null,E=null,M=new qe(0,0,0),R=0,A=!1,_=null,T=null,P=null,I=null,N=null,W=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,B=0,k=n.getParameter(n.VERSION);k.indexOf("WebGL")!==-1?(B=parseFloat(/^WebGL (\d)/.exec(k)[1]),G=B>=1):k.indexOf("OpenGL ES")!==-1&&(B=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),G=B>=2);let U=null,H={},$=n.getParameter(n.SCISSOR_BOX),ie=n.getParameter(n.VIEWPORT),ae=new bt().fromArray($),O=new bt().fromArray(ie);function Q(J,ke,he,xe){let Le=new Uint8Array(4),Ie=n.createTexture();n.bindTexture(J,Ie),n.texParameteri(J,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(J,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let tt=0;tt<he;tt++)J===n.TEXTURE_3D||J===n.TEXTURE_2D_ARRAY?n.texImage3D(ke,0,n.RGBA,1,1,xe,0,n.RGBA,n.UNSIGNED_BYTE,Le):n.texImage2D(ke+tt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Le);return Ie}let de={};de[n.TEXTURE_2D]=Q(n.TEXTURE_2D,n.TEXTURE_2D,1),de[n.TEXTURE_CUBE_MAP]=Q(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),de[n.TEXTURE_2D_ARRAY]=Q(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),de[n.TEXTURE_3D]=Q(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),le(n.DEPTH_TEST),o.setFunc(zs),j(!1),se(jf),le(n.CULL_FACE),C(Er);function le(J){d[J]!==!0&&(n.enable(J),d[J]=!0)}function ye(J){d[J]!==!1&&(n.disable(J),d[J]=!1)}function Pe(J,ke){return u[J]!==ke?(n.bindFramebuffer(J,ke),u[J]=ke,J===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=ke),J===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=ke),!0):!1}function we(J,ke){let he=f,xe=!1;if(J){he=h.get(ke),he===void 0&&(he=[],h.set(ke,he));let Le=J.textures;if(he.length!==Le.length||he[0]!==n.COLOR_ATTACHMENT0){for(let Ie=0,tt=Le.length;Ie<tt;Ie++)he[Ie]=n.COLOR_ATTACHMENT0+Ie;he.length=Le.length,xe=!0}}else he[0]!==n.BACK&&(he[0]=n.BACK,xe=!0);xe&&n.drawBuffers(he)}function Re(J){return g!==J?(n.useProgram(J),g=J,!0):!1}let Ce={[ls]:n.FUNC_ADD,[mg]:n.FUNC_SUBTRACT,[gg]:n.FUNC_REVERSE_SUBTRACT};Ce[xg]=n.MIN,Ce[vg]=n.MAX;let V={[yg]:n.ZERO,[bg]:n.ONE,[_g]:n.SRC_COLOR,[Nd]:n.SRC_ALPHA,[Eg]:n.SRC_ALPHA_SATURATE,[Tg]:n.DST_COLOR,[Mg]:n.DST_ALPHA,[wg]:n.ONE_MINUS_SRC_COLOR,[Bd]:n.ONE_MINUS_SRC_ALPHA,[Ag]:n.ONE_MINUS_DST_COLOR,[Sg]:n.ONE_MINUS_DST_ALPHA,[Rg]:n.CONSTANT_COLOR,[Cg]:n.ONE_MINUS_CONSTANT_COLOR,[kg]:n.CONSTANT_ALPHA,[Ig]:n.ONE_MINUS_CONSTANT_ALPHA};function C(J,ke,he,xe,Le,Ie,tt,Tt,me,Me){if(J===Er){x===!0&&(ye(n.BLEND),x=!1);return}if(x===!1&&(le(n.BLEND),x=!0),J!==pg){if(J!==p||Me!==A){if((m!==ls||y!==ls)&&(n.blendEquation(n.FUNC_ADD),m=ls,y=ls),Me)switch(J){case Os:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Rr:n.blendFunc(n.ONE,n.ONE);break;case Qf:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case ep:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",J);break}else switch(J){case Os:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Rr:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case Qf:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case ep:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",J);break}v=null,b=null,w=null,E=null,M.set(0,0,0),R=0,p=J,A=Me}return}Le=Le||ke,Ie=Ie||he,tt=tt||xe,(ke!==m||Le!==y)&&(n.blendEquationSeparate(Ce[ke],Ce[Le]),m=ke,y=Le),(he!==v||xe!==b||Ie!==w||tt!==E)&&(n.blendFuncSeparate(V[he],V[xe],V[Ie],V[tt]),v=he,b=xe,w=Ie,E=tt),(Tt.equals(M)===!1||me!==R)&&(n.blendColor(Tt.r,Tt.g,Tt.b,me),M.copy(Tt),R=me),p=J,A=!1}function oe(J,ke){J.side===Pt?ye(n.CULL_FACE):le(n.CULL_FACE);let he=J.side===vn;ke&&(he=!he),j(he),J.blending===Os&&J.transparent===!1?C(Er):C(J.blending,J.blendEquation,J.blendSrc,J.blendDst,J.blendEquationAlpha,J.blendSrcAlpha,J.blendDstAlpha,J.blendColor,J.blendAlpha,J.premultipliedAlpha),o.setFunc(J.depthFunc),o.setTest(J.depthTest),o.setMask(J.depthWrite),s.setMask(J.colorWrite);let xe=J.stencilWrite;a.setTest(xe),xe&&(a.setMask(J.stencilWriteMask),a.setFunc(J.stencilFunc,J.stencilRef,J.stencilFuncMask),a.setOp(J.stencilFail,J.stencilZFail,J.stencilZPass)),K(J.polygonOffset,J.polygonOffsetFactor,J.polygonOffsetUnits),J.alphaToCoverage===!0?le(n.SAMPLE_ALPHA_TO_COVERAGE):ye(n.SAMPLE_ALPHA_TO_COVERAGE)}function j(J){_!==J&&(J?n.frontFace(n.CW):n.frontFace(n.CCW),_=J)}function se(J){J!==ug?(le(n.CULL_FACE),J!==T&&(J===jf?n.cullFace(n.BACK):J===hg?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):ye(n.CULL_FACE),T=J}function q(J){J!==P&&(G&&n.lineWidth(J),P=J)}function K(J,ke,he){J?(le(n.POLYGON_OFFSET_FILL),(I!==ke||N!==he)&&(n.polygonOffset(ke,he),I=ke,N=he)):ye(n.POLYGON_OFFSET_FILL)}function ee(J){J?le(n.SCISSOR_TEST):ye(n.SCISSOR_TEST)}function L(J){J===void 0&&(J=n.TEXTURE0+W-1),U!==J&&(n.activeTexture(J),U=J)}function S(J,ke,he){he===void 0&&(U===null?he=n.TEXTURE0+W-1:he=U);let xe=H[he];xe===void 0&&(xe={type:void 0,texture:void 0},H[he]=xe),(xe.type!==J||xe.texture!==ke)&&(U!==he&&(n.activeTexture(he),U=he),n.bindTexture(J,ke||de[J]),xe.type=J,xe.texture=ke)}function F(){let J=H[U];J!==void 0&&J.type!==void 0&&(n.bindTexture(J.type,null),J.type=void 0,J.texture=void 0)}function Y(){try{n.compressedTexImage2D(...arguments)}catch(J){console.error("THREE.WebGLState:",J)}}function Z(){try{n.compressedTexImage3D(...arguments)}catch(J){console.error("THREE.WebGLState:",J)}}function re(){try{n.texSubImage2D(...arguments)}catch(J){console.error("THREE.WebGLState:",J)}}function ge(){try{n.texSubImage3D(...arguments)}catch(J){console.error("THREE.WebGLState:",J)}}function ve(){try{n.compressedTexSubImage2D(...arguments)}catch(J){console.error("THREE.WebGLState:",J)}}function Ee(){try{n.compressedTexSubImage3D(...arguments)}catch(J){console.error("THREE.WebGLState:",J)}}function Ve(){try{n.texStorage2D(...arguments)}catch(J){console.error("THREE.WebGLState:",J)}}function fe(){try{n.texStorage3D(...arguments)}catch(J){console.error("THREE.WebGLState:",J)}}function _e(){try{n.texImage2D(...arguments)}catch(J){console.error("THREE.WebGLState:",J)}}function Fe(){try{n.texImage3D(...arguments)}catch(J){console.error("THREE.WebGLState:",J)}}function He(J){ae.equals(J)===!1&&(n.scissor(J.x,J.y,J.z,J.w),ae.copy(J))}function Se(J){O.equals(J)===!1&&(n.viewport(J.x,J.y,J.z,J.w),O.copy(J))}function Ke(J,ke){let he=c.get(ke);he===void 0&&(he=new WeakMap,c.set(ke,he));let xe=he.get(J);xe===void 0&&(xe=n.getUniformBlockIndex(ke,J.name),he.set(J,xe))}function Xe(J,ke){let xe=c.get(ke).get(J);l.get(ke)!==xe&&(n.uniformBlockBinding(ke,xe,J.__bindingPointIndex),l.set(ke,xe))}function at(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),d={},U=null,H={},u={},h=new WeakMap,f=[],g=null,x=!1,p=null,m=null,v=null,b=null,y=null,w=null,E=null,M=new qe(0,0,0),R=0,A=!1,_=null,T=null,P=null,I=null,N=null,ae.set(0,0,n.canvas.width,n.canvas.height),O.set(0,0,n.canvas.width,n.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:le,disable:ye,bindFramebuffer:Pe,drawBuffers:we,useProgram:Re,setBlending:C,setMaterial:oe,setFlipSided:j,setCullFace:se,setLineWidth:q,setPolygonOffset:K,setScissorTest:ee,activeTexture:L,bindTexture:S,unbindTexture:F,compressedTexImage2D:Y,compressedTexImage3D:Z,texImage2D:_e,texImage3D:Fe,updateUBOMapping:Ke,uniformBlockBinding:Xe,texStorage2D:Ve,texStorage3D:fe,texSubImage2D:re,texSubImage3D:ge,compressedTexSubImage2D:ve,compressedTexSubImage3D:Ee,scissor:He,viewport:Se,reset:at}}function eS(n,e,t,i,r,s,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new be,d=new WeakMap,u,h=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(L,S){return f?new OffscreenCanvas(L,S):la("canvas")}function x(L,S,F){let Y=1,Z=ee(L);if((Z.width>F||Z.height>F)&&(Y=F/Math.max(Z.width,Z.height)),Y<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let re=Math.floor(Y*Z.width),ge=Math.floor(Y*Z.height);u===void 0&&(u=g(re,ge));let ve=S?g(re,ge):u;return ve.width=re,ve.height=ge,ve.getContext("2d").drawImage(L,0,0,re,ge),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Z.width+"x"+Z.height+") to ("+re+"x"+ge+")."),ve}else return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Z.width+"x"+Z.height+")."),L;return L}function p(L){return L.generateMipmaps}function m(L){n.generateMipmap(L)}function v(L){return L.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?n.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function b(L,S,F,Y,Z=!1){if(L!==null){if(n[L]!==void 0)return n[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let re=S;if(S===n.RED&&(F===n.FLOAT&&(re=n.R32F),F===n.HALF_FLOAT&&(re=n.R16F),F===n.UNSIGNED_BYTE&&(re=n.R8)),S===n.RED_INTEGER&&(F===n.UNSIGNED_BYTE&&(re=n.R8UI),F===n.UNSIGNED_SHORT&&(re=n.R16UI),F===n.UNSIGNED_INT&&(re=n.R32UI),F===n.BYTE&&(re=n.R8I),F===n.SHORT&&(re=n.R16I),F===n.INT&&(re=n.R32I)),S===n.RG&&(F===n.FLOAT&&(re=n.RG32F),F===n.HALF_FLOAT&&(re=n.RG16F),F===n.UNSIGNED_BYTE&&(re=n.RG8)),S===n.RG_INTEGER&&(F===n.UNSIGNED_BYTE&&(re=n.RG8UI),F===n.UNSIGNED_SHORT&&(re=n.RG16UI),F===n.UNSIGNED_INT&&(re=n.RG32UI),F===n.BYTE&&(re=n.RG8I),F===n.SHORT&&(re=n.RG16I),F===n.INT&&(re=n.RG32I)),S===n.RGB_INTEGER&&(F===n.UNSIGNED_BYTE&&(re=n.RGB8UI),F===n.UNSIGNED_SHORT&&(re=n.RGB16UI),F===n.UNSIGNED_INT&&(re=n.RGB32UI),F===n.BYTE&&(re=n.RGB8I),F===n.SHORT&&(re=n.RGB16I),F===n.INT&&(re=n.RGB32I)),S===n.RGBA_INTEGER&&(F===n.UNSIGNED_BYTE&&(re=n.RGBA8UI),F===n.UNSIGNED_SHORT&&(re=n.RGBA16UI),F===n.UNSIGNED_INT&&(re=n.RGBA32UI),F===n.BYTE&&(re=n.RGBA8I),F===n.SHORT&&(re=n.RGBA16I),F===n.INT&&(re=n.RGBA32I)),S===n.RGB&&F===n.UNSIGNED_INT_5_9_9_9_REV&&(re=n.RGB9_E5),S===n.RGBA){let ge=Z?yl:mt.getTransfer(Y);F===n.FLOAT&&(re=n.RGBA32F),F===n.HALF_FLOAT&&(re=n.RGBA16F),F===n.UNSIGNED_BYTE&&(re=ge===Et?n.SRGB8_ALPHA8:n.RGBA8),F===n.UNSIGNED_SHORT_4_4_4_4&&(re=n.RGBA4),F===n.UNSIGNED_SHORT_5_5_5_1&&(re=n.RGB5_A1)}return(re===n.R16F||re===n.R32F||re===n.RG16F||re===n.RG32F||re===n.RGBA16F||re===n.RGBA32F)&&e.get("EXT_color_buffer_float"),re}function y(L,S){let F;return L?S===null||S===fs||S===ba?F=n.DEPTH24_STENCIL8:S===fi?F=n.DEPTH32F_STENCIL8:S===ya&&(F=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===fs||S===ba?F=n.DEPTH_COMPONENT24:S===fi?F=n.DEPTH_COMPONENT32F:S===ya&&(F=n.DEPTH_COMPONENT16),F}function w(L,S){return p(L)===!0||L.isFramebufferTexture&&L.minFilter!==fn&&L.minFilter!==kn?Math.log2(Math.max(S.width,S.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?S.mipmaps.length:1}function E(L){let S=L.target;S.removeEventListener("dispose",E),R(S),S.isVideoTexture&&d.delete(S)}function M(L){let S=L.target;S.removeEventListener("dispose",M),_(S)}function R(L){let S=i.get(L);if(S.__webglInit===void 0)return;let F=L.source,Y=h.get(F);if(Y){let Z=Y[S.__cacheKey];Z.usedTimes--,Z.usedTimes===0&&A(L),Object.keys(Y).length===0&&h.delete(F)}i.remove(L)}function A(L){let S=i.get(L);n.deleteTexture(S.__webglTexture);let F=L.source,Y=h.get(F);delete Y[S.__cacheKey],o.memory.textures--}function _(L){let S=i.get(L);if(L.depthTexture&&(L.depthTexture.dispose(),i.remove(L.depthTexture)),L.isWebGLCubeRenderTarget)for(let Y=0;Y<6;Y++){if(Array.isArray(S.__webglFramebuffer[Y]))for(let Z=0;Z<S.__webglFramebuffer[Y].length;Z++)n.deleteFramebuffer(S.__webglFramebuffer[Y][Z]);else n.deleteFramebuffer(S.__webglFramebuffer[Y]);S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer[Y])}else{if(Array.isArray(S.__webglFramebuffer))for(let Y=0;Y<S.__webglFramebuffer.length;Y++)n.deleteFramebuffer(S.__webglFramebuffer[Y]);else n.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&n.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let Y=0;Y<S.__webglColorRenderbuffer.length;Y++)S.__webglColorRenderbuffer[Y]&&n.deleteRenderbuffer(S.__webglColorRenderbuffer[Y]);S.__webglDepthRenderbuffer&&n.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let F=L.textures;for(let Y=0,Z=F.length;Y<Z;Y++){let re=i.get(F[Y]);re.__webglTexture&&(n.deleteTexture(re.__webglTexture),o.memory.textures--),i.remove(F[Y])}i.remove(L)}let T=0;function P(){T=0}function I(){let L=T;return L>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+r.maxTextures),T+=1,L}function N(L){let S=[];return S.push(L.wrapS),S.push(L.wrapT),S.push(L.wrapR||0),S.push(L.magFilter),S.push(L.minFilter),S.push(L.anisotropy),S.push(L.internalFormat),S.push(L.format),S.push(L.type),S.push(L.generateMipmaps),S.push(L.premultiplyAlpha),S.push(L.flipY),S.push(L.unpackAlignment),S.push(L.colorSpace),S.join()}function W(L,S){let F=i.get(L);if(L.isVideoTexture&&q(L),L.isRenderTargetTexture===!1&&L.version>0&&F.__version!==L.version){let Y=L.image;if(Y===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Y.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{O(F,L,S);return}}t.bindTexture(n.TEXTURE_2D,F.__webglTexture,n.TEXTURE0+S)}function G(L,S){let F=i.get(L);if(L.version>0&&F.__version!==L.version){O(F,L,S);return}t.bindTexture(n.TEXTURE_2D_ARRAY,F.__webglTexture,n.TEXTURE0+S)}function B(L,S){let F=i.get(L);if(L.version>0&&F.__version!==L.version){O(F,L,S);return}t.bindTexture(n.TEXTURE_3D,F.__webglTexture,n.TEXTURE0+S)}function k(L,S){let F=i.get(L);if(L.version>0&&F.__version!==L.version){Q(F,L,S);return}t.bindTexture(n.TEXTURE_CUBE_MAP,F.__webglTexture,n.TEXTURE0+S)}let U={[jt]:n.REPEAT,[Wi]:n.CLAMP_TO_EDGE,[oa]:n.MIRRORED_REPEAT},H={[fn]:n.NEAREST,[pu]:n.NEAREST_MIPMAP_NEAREST,[io]:n.NEAREST_MIPMAP_LINEAR,[kn]:n.LINEAR,[va]:n.LINEAR_MIPMAP_NEAREST,[Ii]:n.LINEAR_MIPMAP_LINEAR},$={[Xg]:n.NEVER,[Jg]:n.ALWAYS,[$g]:n.LESS,[hp]:n.LEQUAL,[Yg]:n.EQUAL,[jg]:n.GEQUAL,[Kg]:n.GREATER,[Zg]:n.NOTEQUAL};function ie(L,S){if(S.type===fi&&e.has("OES_texture_float_linear")===!1&&(S.magFilter===kn||S.magFilter===va||S.magFilter===io||S.magFilter===Ii||S.minFilter===kn||S.minFilter===va||S.minFilter===io||S.minFilter===Ii)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(L,n.TEXTURE_WRAP_S,U[S.wrapS]),n.texParameteri(L,n.TEXTURE_WRAP_T,U[S.wrapT]),(L===n.TEXTURE_3D||L===n.TEXTURE_2D_ARRAY)&&n.texParameteri(L,n.TEXTURE_WRAP_R,U[S.wrapR]),n.texParameteri(L,n.TEXTURE_MAG_FILTER,H[S.magFilter]),n.texParameteri(L,n.TEXTURE_MIN_FILTER,H[S.minFilter]),S.compareFunction&&(n.texParameteri(L,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(L,n.TEXTURE_COMPARE_FUNC,$[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===fn||S.minFilter!==io&&S.minFilter!==Ii||S.type===fi&&e.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||i.get(S).__currentAnisotropy){let F=e.get("EXT_texture_filter_anisotropic");n.texParameterf(L,F.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,r.getMaxAnisotropy())),i.get(S).__currentAnisotropy=S.anisotropy}}}function ae(L,S){let F=!1;L.__webglInit===void 0&&(L.__webglInit=!0,S.addEventListener("dispose",E));let Y=S.source,Z=h.get(Y);Z===void 0&&(Z={},h.set(Y,Z));let re=N(S);if(re!==L.__cacheKey){Z[re]===void 0&&(Z[re]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,F=!0),Z[re].usedTimes++;let ge=Z[L.__cacheKey];ge!==void 0&&(Z[L.__cacheKey].usedTimes--,ge.usedTimes===0&&A(S)),L.__cacheKey=re,L.__webglTexture=Z[re].texture}return F}function O(L,S,F){let Y=n.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(Y=n.TEXTURE_2D_ARRAY),S.isData3DTexture&&(Y=n.TEXTURE_3D);let Z=ae(L,S),re=S.source;t.bindTexture(Y,L.__webglTexture,n.TEXTURE0+F);let ge=i.get(re);if(re.version!==ge.__version||Z===!0){t.activeTexture(n.TEXTURE0+F);let ve=mt.getPrimaries(mt.workingColorSpace),Ee=S.colorSpace===Ir?null:mt.getPrimaries(S.colorSpace),Ve=S.colorSpace===Ir||ve===Ee?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ve);let fe=x(S.image,!1,r.maxTextureSize);fe=K(S,fe);let _e=s.convert(S.format,S.colorSpace),Fe=s.convert(S.type),He=b(S.internalFormat,_e,Fe,S.colorSpace,S.isVideoTexture);ie(Y,S);let Se,Ke=S.mipmaps,Xe=S.isVideoTexture!==!0,at=ge.__version===void 0||Z===!0,J=re.dataReady,ke=w(S,fe);if(S.isDepthTexture)He=y(S.format===_a,S.type),at&&(Xe?t.texStorage2D(n.TEXTURE_2D,1,He,fe.width,fe.height):t.texImage2D(n.TEXTURE_2D,0,He,fe.width,fe.height,0,_e,Fe,null));else if(S.isDataTexture)if(Ke.length>0){Xe&&at&&t.texStorage2D(n.TEXTURE_2D,ke,He,Ke[0].width,Ke[0].height);for(let he=0,xe=Ke.length;he<xe;he++)Se=Ke[he],Xe?J&&t.texSubImage2D(n.TEXTURE_2D,he,0,0,Se.width,Se.height,_e,Fe,Se.data):t.texImage2D(n.TEXTURE_2D,he,He,Se.width,Se.height,0,_e,Fe,Se.data);S.generateMipmaps=!1}else Xe?(at&&t.texStorage2D(n.TEXTURE_2D,ke,He,fe.width,fe.height),J&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,fe.width,fe.height,_e,Fe,fe.data)):t.texImage2D(n.TEXTURE_2D,0,He,fe.width,fe.height,0,_e,Fe,fe.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){Xe&&at&&t.texStorage3D(n.TEXTURE_2D_ARRAY,ke,He,Ke[0].width,Ke[0].height,fe.depth);for(let he=0,xe=Ke.length;he<xe;he++)if(Se=Ke[he],S.format!==Pn)if(_e!==null)if(Xe){if(J)if(S.layerUpdates.size>0){let Le=bp(Se.width,Se.height,S.format,S.type);for(let Ie of S.layerUpdates){let tt=Se.data.subarray(Ie*Le/Se.data.BYTES_PER_ELEMENT,(Ie+1)*Le/Se.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,he,0,0,Ie,Se.width,Se.height,1,_e,tt)}S.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,he,0,0,0,Se.width,Se.height,fe.depth,_e,Se.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,he,He,Se.width,Se.height,fe.depth,0,Se.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Xe?J&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,he,0,0,0,Se.width,Se.height,fe.depth,_e,Fe,Se.data):t.texImage3D(n.TEXTURE_2D_ARRAY,he,He,Se.width,Se.height,fe.depth,0,_e,Fe,Se.data)}else{Xe&&at&&t.texStorage2D(n.TEXTURE_2D,ke,He,Ke[0].width,Ke[0].height);for(let he=0,xe=Ke.length;he<xe;he++)Se=Ke[he],S.format!==Pn?_e!==null?Xe?J&&t.compressedTexSubImage2D(n.TEXTURE_2D,he,0,0,Se.width,Se.height,_e,Se.data):t.compressedTexImage2D(n.TEXTURE_2D,he,He,Se.width,Se.height,0,Se.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Xe?J&&t.texSubImage2D(n.TEXTURE_2D,he,0,0,Se.width,Se.height,_e,Fe,Se.data):t.texImage2D(n.TEXTURE_2D,he,He,Se.width,Se.height,0,_e,Fe,Se.data)}else if(S.isDataArrayTexture)if(Xe){if(at&&t.texStorage3D(n.TEXTURE_2D_ARRAY,ke,He,fe.width,fe.height,fe.depth),J)if(S.layerUpdates.size>0){let he=bp(fe.width,fe.height,S.format,S.type);for(let xe of S.layerUpdates){let Le=fe.data.subarray(xe*he/fe.data.BYTES_PER_ELEMENT,(xe+1)*he/fe.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,xe,fe.width,fe.height,1,_e,Fe,Le)}S.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,fe.width,fe.height,fe.depth,_e,Fe,fe.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,He,fe.width,fe.height,fe.depth,0,_e,Fe,fe.data);else if(S.isData3DTexture)Xe?(at&&t.texStorage3D(n.TEXTURE_3D,ke,He,fe.width,fe.height,fe.depth),J&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,fe.width,fe.height,fe.depth,_e,Fe,fe.data)):t.texImage3D(n.TEXTURE_3D,0,He,fe.width,fe.height,fe.depth,0,_e,Fe,fe.data);else if(S.isFramebufferTexture){if(at)if(Xe)t.texStorage2D(n.TEXTURE_2D,ke,He,fe.width,fe.height);else{let he=fe.width,xe=fe.height;for(let Le=0;Le<ke;Le++)t.texImage2D(n.TEXTURE_2D,Le,He,he,xe,0,_e,Fe,null),he>>=1,xe>>=1}}else if(Ke.length>0){if(Xe&&at){let he=ee(Ke[0]);t.texStorage2D(n.TEXTURE_2D,ke,He,he.width,he.height)}for(let he=0,xe=Ke.length;he<xe;he++)Se=Ke[he],Xe?J&&t.texSubImage2D(n.TEXTURE_2D,he,0,0,_e,Fe,Se):t.texImage2D(n.TEXTURE_2D,he,He,_e,Fe,Se);S.generateMipmaps=!1}else if(Xe){if(at){let he=ee(fe);t.texStorage2D(n.TEXTURE_2D,ke,He,he.width,he.height)}J&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,_e,Fe,fe)}else t.texImage2D(n.TEXTURE_2D,0,He,_e,Fe,fe);p(S)&&m(Y),ge.__version=re.version,S.onUpdate&&S.onUpdate(S)}L.__version=S.version}function Q(L,S,F){if(S.image.length!==6)return;let Y=ae(L,S),Z=S.source;t.bindTexture(n.TEXTURE_CUBE_MAP,L.__webglTexture,n.TEXTURE0+F);let re=i.get(Z);if(Z.version!==re.__version||Y===!0){t.activeTexture(n.TEXTURE0+F);let ge=mt.getPrimaries(mt.workingColorSpace),ve=S.colorSpace===Ir?null:mt.getPrimaries(S.colorSpace),Ee=S.colorSpace===Ir||ge===ve?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ee);let Ve=S.isCompressedTexture||S.image[0].isCompressedTexture,fe=S.image[0]&&S.image[0].isDataTexture,_e=[];for(let xe=0;xe<6;xe++)!Ve&&!fe?_e[xe]=x(S.image[xe],!0,r.maxCubemapSize):_e[xe]=fe?S.image[xe].image:S.image[xe],_e[xe]=K(S,_e[xe]);let Fe=_e[0],He=s.convert(S.format,S.colorSpace),Se=s.convert(S.type),Ke=b(S.internalFormat,He,Se,S.colorSpace),Xe=S.isVideoTexture!==!0,at=re.__version===void 0||Y===!0,J=Z.dataReady,ke=w(S,Fe);ie(n.TEXTURE_CUBE_MAP,S);let he;if(Ve){Xe&&at&&t.texStorage2D(n.TEXTURE_CUBE_MAP,ke,Ke,Fe.width,Fe.height);for(let xe=0;xe<6;xe++){he=_e[xe].mipmaps;for(let Le=0;Le<he.length;Le++){let Ie=he[Le];S.format!==Pn?He!==null?Xe?J&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Le,0,0,Ie.width,Ie.height,He,Ie.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Le,Ke,Ie.width,Ie.height,0,Ie.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Xe?J&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Le,0,0,Ie.width,Ie.height,He,Se,Ie.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Le,Ke,Ie.width,Ie.height,0,He,Se,Ie.data)}}}else{if(he=S.mipmaps,Xe&&at){he.length>0&&ke++;let xe=ee(_e[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,ke,Ke,xe.width,xe.height)}for(let xe=0;xe<6;xe++)if(fe){Xe?J&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,0,0,_e[xe].width,_e[xe].height,He,Se,_e[xe].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,Ke,_e[xe].width,_e[xe].height,0,He,Se,_e[xe].data);for(let Le=0;Le<he.length;Le++){let tt=he[Le].image[xe].image;Xe?J&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Le+1,0,0,tt.width,tt.height,He,Se,tt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Le+1,Ke,tt.width,tt.height,0,He,Se,tt.data)}}else{Xe?J&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,0,0,He,Se,_e[xe]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,Ke,He,Se,_e[xe]);for(let Le=0;Le<he.length;Le++){let Ie=he[Le];Xe?J&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Le+1,0,0,He,Se,Ie.image[xe]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Le+1,Ke,He,Se,Ie.image[xe])}}}p(S)&&m(n.TEXTURE_CUBE_MAP),re.__version=Z.version,S.onUpdate&&S.onUpdate(S)}L.__version=S.version}function de(L,S,F,Y,Z,re){let ge=s.convert(F.format,F.colorSpace),ve=s.convert(F.type),Ee=b(F.internalFormat,ge,ve,F.colorSpace),Ve=i.get(S),fe=i.get(F);if(fe.__renderTarget=S,!Ve.__hasExternalTextures){let _e=Math.max(1,S.width>>re),Fe=Math.max(1,S.height>>re);Z===n.TEXTURE_3D||Z===n.TEXTURE_2D_ARRAY?t.texImage3D(Z,re,Ee,_e,Fe,S.depth,0,ge,ve,null):t.texImage2D(Z,re,Ee,_e,Fe,0,ge,ve,null)}t.bindFramebuffer(n.FRAMEBUFFER,L),se(S)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Y,Z,fe.__webglTexture,0,j(S)):(Z===n.TEXTURE_2D||Z>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&Z<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,Y,Z,fe.__webglTexture,re),t.bindFramebuffer(n.FRAMEBUFFER,null)}function le(L,S,F){if(n.bindRenderbuffer(n.RENDERBUFFER,L),S.depthBuffer){let Y=S.depthTexture,Z=Y&&Y.isDepthTexture?Y.type:null,re=y(S.stencilBuffer,Z),ge=S.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ve=j(S);se(S)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ve,re,S.width,S.height):F?n.renderbufferStorageMultisample(n.RENDERBUFFER,ve,re,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,re,S.width,S.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,ge,n.RENDERBUFFER,L)}else{let Y=S.textures;for(let Z=0;Z<Y.length;Z++){let re=Y[Z],ge=s.convert(re.format,re.colorSpace),ve=s.convert(re.type),Ee=b(re.internalFormat,ge,ve,re.colorSpace),Ve=j(S);F&&se(S)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ve,Ee,S.width,S.height):se(S)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ve,Ee,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,Ee,S.width,S.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function ye(L,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,L),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Y=i.get(S.depthTexture);Y.__renderTarget=S,(!Y.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),W(S.depthTexture,0);let Z=Y.__webglTexture,re=j(S);if(S.depthTexture.format===aa)se(S)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,Z,0,re):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,Z,0);else if(S.depthTexture.format===_a)se(S)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,Z,0,re):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,Z,0);else throw new Error("Unknown depthTexture format")}function Pe(L){let S=i.get(L),F=L.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==L.depthTexture){let Y=L.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),Y){let Z=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,Y.removeEventListener("dispose",Z)};Y.addEventListener("dispose",Z),S.__depthDisposeCallback=Z}S.__boundDepthTexture=Y}if(L.depthTexture&&!S.__autoAllocateDepthBuffer){if(F)throw new Error("target.depthTexture not supported in Cube render targets");ye(S.__webglFramebuffer,L)}else if(F){S.__webglDepthbuffer=[];for(let Y=0;Y<6;Y++)if(t.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer[Y]),S.__webglDepthbuffer[Y]===void 0)S.__webglDepthbuffer[Y]=n.createRenderbuffer(),le(S.__webglDepthbuffer[Y],L,!1);else{let Z=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,re=S.__webglDepthbuffer[Y];n.bindRenderbuffer(n.RENDERBUFFER,re),n.framebufferRenderbuffer(n.FRAMEBUFFER,Z,n.RENDERBUFFER,re)}}else if(t.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=n.createRenderbuffer(),le(S.__webglDepthbuffer,L,!1);else{let Y=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Z=S.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Z),n.framebufferRenderbuffer(n.FRAMEBUFFER,Y,n.RENDERBUFFER,Z)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function we(L,S,F){let Y=i.get(L);S!==void 0&&de(Y.__webglFramebuffer,L,L.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),F!==void 0&&Pe(L)}function Re(L){let S=L.texture,F=i.get(L),Y=i.get(S);L.addEventListener("dispose",M);let Z=L.textures,re=L.isWebGLCubeRenderTarget===!0,ge=Z.length>1;if(ge||(Y.__webglTexture===void 0&&(Y.__webglTexture=n.createTexture()),Y.__version=S.version,o.memory.textures++),re){F.__webglFramebuffer=[];for(let ve=0;ve<6;ve++)if(S.mipmaps&&S.mipmaps.length>0){F.__webglFramebuffer[ve]=[];for(let Ee=0;Ee<S.mipmaps.length;Ee++)F.__webglFramebuffer[ve][Ee]=n.createFramebuffer()}else F.__webglFramebuffer[ve]=n.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){F.__webglFramebuffer=[];for(let ve=0;ve<S.mipmaps.length;ve++)F.__webglFramebuffer[ve]=n.createFramebuffer()}else F.__webglFramebuffer=n.createFramebuffer();if(ge)for(let ve=0,Ee=Z.length;ve<Ee;ve++){let Ve=i.get(Z[ve]);Ve.__webglTexture===void 0&&(Ve.__webglTexture=n.createTexture(),o.memory.textures++)}if(L.samples>0&&se(L)===!1){F.__webglMultisampledFramebuffer=n.createFramebuffer(),F.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,F.__webglMultisampledFramebuffer);for(let ve=0;ve<Z.length;ve++){let Ee=Z[ve];F.__webglColorRenderbuffer[ve]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,F.__webglColorRenderbuffer[ve]);let Ve=s.convert(Ee.format,Ee.colorSpace),fe=s.convert(Ee.type),_e=b(Ee.internalFormat,Ve,fe,Ee.colorSpace,L.isXRRenderTarget===!0),Fe=j(L);n.renderbufferStorageMultisample(n.RENDERBUFFER,Fe,_e,L.width,L.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ve,n.RENDERBUFFER,F.__webglColorRenderbuffer[ve])}n.bindRenderbuffer(n.RENDERBUFFER,null),L.depthBuffer&&(F.__webglDepthRenderbuffer=n.createRenderbuffer(),le(F.__webglDepthRenderbuffer,L,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(re){t.bindTexture(n.TEXTURE_CUBE_MAP,Y.__webglTexture),ie(n.TEXTURE_CUBE_MAP,S);for(let ve=0;ve<6;ve++)if(S.mipmaps&&S.mipmaps.length>0)for(let Ee=0;Ee<S.mipmaps.length;Ee++)de(F.__webglFramebuffer[ve][Ee],L,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Ee);else de(F.__webglFramebuffer[ve],L,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0);p(S)&&m(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ge){for(let ve=0,Ee=Z.length;ve<Ee;ve++){let Ve=Z[ve],fe=i.get(Ve);t.bindTexture(n.TEXTURE_2D,fe.__webglTexture),ie(n.TEXTURE_2D,Ve),de(F.__webglFramebuffer,L,Ve,n.COLOR_ATTACHMENT0+ve,n.TEXTURE_2D,0),p(Ve)&&m(n.TEXTURE_2D)}t.unbindTexture()}else{let ve=n.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(ve=L.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ve,Y.__webglTexture),ie(ve,S),S.mipmaps&&S.mipmaps.length>0)for(let Ee=0;Ee<S.mipmaps.length;Ee++)de(F.__webglFramebuffer[Ee],L,S,n.COLOR_ATTACHMENT0,ve,Ee);else de(F.__webglFramebuffer,L,S,n.COLOR_ATTACHMENT0,ve,0);p(S)&&m(ve),t.unbindTexture()}L.depthBuffer&&Pe(L)}function Ce(L){let S=L.textures;for(let F=0,Y=S.length;F<Y;F++){let Z=S[F];if(p(Z)){let re=v(L),ge=i.get(Z).__webglTexture;t.bindTexture(re,ge),m(re),t.unbindTexture()}}}let V=[],C=[];function oe(L){if(L.samples>0){if(se(L)===!1){let S=L.textures,F=L.width,Y=L.height,Z=n.COLOR_BUFFER_BIT,re=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ge=i.get(L),ve=S.length>1;if(ve)for(let Ee=0;Ee<S.length;Ee++)t.bindFramebuffer(n.FRAMEBUFFER,ge.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ee,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,ge.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ee,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,ge.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ge.__webglFramebuffer);for(let Ee=0;Ee<S.length;Ee++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(Z|=n.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(Z|=n.STENCIL_BUFFER_BIT)),ve){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,ge.__webglColorRenderbuffer[Ee]);let Ve=i.get(S[Ee]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Ve,0)}n.blitFramebuffer(0,0,F,Y,0,0,F,Y,Z,n.NEAREST),l===!0&&(V.length=0,C.length=0,V.push(n.COLOR_ATTACHMENT0+Ee),L.depthBuffer&&L.resolveDepthBuffer===!1&&(V.push(re),C.push(re),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,C)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,V))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ve)for(let Ee=0;Ee<S.length;Ee++){t.bindFramebuffer(n.FRAMEBUFFER,ge.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ee,n.RENDERBUFFER,ge.__webglColorRenderbuffer[Ee]);let Ve=i.get(S[Ee]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,ge.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ee,n.TEXTURE_2D,Ve,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ge.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.resolveDepthBuffer===!1&&l){let S=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[S])}}}function j(L){return Math.min(r.maxSamples,L.samples)}function se(L){let S=i.get(L);return L.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function q(L){let S=o.render.frame;d.get(L)!==S&&(d.set(L,S),L.update())}function K(L,S){let F=L.colorSpace,Y=L.format,Z=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||F!==pn&&F!==Ir&&(mt.getTransfer(F)===Et?(Y!==Pn||Z!==Qi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",F)),S}function ee(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(c.width=L.naturalWidth||L.width,c.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(c.width=L.displayWidth,c.height=L.displayHeight):(c.width=L.width,c.height=L.height),c}this.allocateTextureUnit=I,this.resetTextureUnits=P,this.setTexture2D=W,this.setTexture2DArray=G,this.setTexture3D=B,this.setTextureCube=k,this.rebindTextures=we,this.setupRenderTarget=Re,this.updateRenderTargetMipmap=Ce,this.updateMultisampleRenderTarget=oe,this.setupDepthRenderbuffer=Pe,this.setupFrameBufferTexture=de,this.useMultisampledRTT=se}function tS(n,e){function t(i,r=Ir){let s,o=mt.getTransfer(r);if(i===Qi)return n.UNSIGNED_BYTE;if(i===gu)return n.UNSIGNED_SHORT_4_4_4_4;if(i===xu)return n.UNSIGNED_SHORT_5_5_5_1;if(i===rp)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===np)return n.BYTE;if(i===ip)return n.SHORT;if(i===ya)return n.UNSIGNED_SHORT;if(i===mu)return n.INT;if(i===fs)return n.UNSIGNED_INT;if(i===fi)return n.FLOAT;if(i===kr)return n.HALF_FLOAT;if(i===sp)return n.ALPHA;if(i===op)return n.RGB;if(i===Pn)return n.RGBA;if(i===ap)return n.LUMINANCE;if(i===lp)return n.LUMINANCE_ALPHA;if(i===aa)return n.DEPTH_COMPONENT;if(i===_a)return n.DEPTH_STENCIL;if(i===vu)return n.RED;if(i===yu)return n.RED_INTEGER;if(i===cp)return n.RG;if(i===bu)return n.RG_INTEGER;if(i===_u)return n.RGBA_INTEGER;if(i===nc||i===ic||i===rc||i===sc)if(o===Et)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===nc)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ic)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===rc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===sc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===nc)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ic)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===rc)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===sc)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===wu||i===Mu||i===Su||i===Tu)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===wu)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Mu)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Su)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Tu)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Au||i===Eu||i===Ru)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Au||i===Eu)return o===Et?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===Ru)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Cu||i===ku||i===Iu||i===Pu||i===Lu||i===Du||i===Nu||i===Bu||i===Uu||i===Fu||i===Ou||i===zu||i===Hu||i===Gu)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Cu)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===ku)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Iu)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Pu)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Lu)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Du)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Nu)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Bu)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Uu)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Fu)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Ou)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===zu)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Hu)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Gu)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===oc||i===Vu||i===Wu)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===oc)return o===Et?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Vu)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Wu)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===dp||i===qu||i===Xu||i===$u)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===oc)return s.COMPRESSED_RED_RGTC1_EXT;if(i===qu)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Xu)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===$u)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===ba?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var nS=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,iS=`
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

}`,Lp=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,i){if(this.texture===null){let r=new Vt,s=e.properties.get(r);s.__webglTexture=t.texture,(t.depthNear!==i.depthNear||t.depthFar!==i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Jt({vertexShader:nS,fragmentShader:iS,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new it(new sn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Dp=class extends _r{constructor(e,t){super();let i=this,r=null,s=1,o=null,a="local-floor",l=1,c=null,d=null,u=null,h=null,f=null,g=null,x=new Lp,p=t.getContextAttributes(),m=null,v=null,b=[],y=[],w=new be,E=null,M=new Yt;M.viewport=new bt;let R=new Yt;R.viewport=new bt;let A=[M,R],_=new ru,T=null,P=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(O){let Q=b[O];return Q===void 0&&(Q=new da,b[O]=Q),Q.getTargetRaySpace()},this.getControllerGrip=function(O){let Q=b[O];return Q===void 0&&(Q=new da,b[O]=Q),Q.getGripSpace()},this.getHand=function(O){let Q=b[O];return Q===void 0&&(Q=new da,b[O]=Q),Q.getHandSpace()};function I(O){let Q=y.indexOf(O.inputSource);if(Q===-1)return;let de=b[Q];de!==void 0&&(de.update(O.inputSource,O.frame,c||o),de.dispatchEvent({type:O.type,data:O.inputSource}))}function N(){r.removeEventListener("select",I),r.removeEventListener("selectstart",I),r.removeEventListener("selectend",I),r.removeEventListener("squeeze",I),r.removeEventListener("squeezestart",I),r.removeEventListener("squeezeend",I),r.removeEventListener("end",N),r.removeEventListener("inputsourceschange",W);for(let O=0;O<b.length;O++){let Q=y[O];Q!==null&&(y[O]=null,b[O].disconnect(Q))}T=null,P=null,x.reset(),e.setRenderTarget(m),f=null,h=null,u=null,r=null,v=null,ae.stop(),i.isPresenting=!1,e.setPixelRatio(E),e.setSize(w.width,w.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(O){s=O,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(O){a=O,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(O){c=O},this.getBaseLayer=function(){return h!==null?h:f},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(O){if(r=O,r!==null){if(m=e.getRenderTarget(),r.addEventListener("select",I),r.addEventListener("selectstart",I),r.addEventListener("selectend",I),r.addEventListener("squeeze",I),r.addEventListener("squeezestart",I),r.addEventListener("squeezeend",I),r.addEventListener("end",N),r.addEventListener("inputsourceschange",W),p.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(w),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let de=null,le=null,ye=null;p.depth&&(ye=p.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,de=p.stencil?_a:aa,le=p.stencil?ba:fs);let Pe={colorFormat:t.RGBA8,depthFormat:ye,scaleFactor:s};u=new XRWebGLBinding(r,t),h=u.createProjectionLayer(Pe),r.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),v=new On(h.textureWidth,h.textureHeight,{format:Pn,type:Qi,depthTexture:new Zs(h.textureWidth,h.textureHeight,le,void 0,void 0,void 0,void 0,void 0,void 0,de),stencilBuffer:p.stencil,colorSpace:e.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1})}else{let de={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(r,t,de),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),v=new On(f.framebufferWidth,f.framebufferHeight,{format:Pn,type:Qi,colorSpace:e.outputColorSpace,stencilBuffer:p.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await r.requestReferenceSpace(a),ae.setContext(r),ae.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function W(O){for(let Q=0;Q<O.removed.length;Q++){let de=O.removed[Q],le=y.indexOf(de);le>=0&&(y[le]=null,b[le].disconnect(de))}for(let Q=0;Q<O.added.length;Q++){let de=O.added[Q],le=y.indexOf(de);if(le===-1){for(let Pe=0;Pe<b.length;Pe++)if(Pe>=y.length){y.push(de),le=Pe;break}else if(y[Pe]===null){y[Pe]=de,le=Pe;break}if(le===-1)break}let ye=b[le];ye&&ye.connect(de)}}let G=new z,B=new z;function k(O,Q,de){G.setFromMatrixPosition(Q.matrixWorld),B.setFromMatrixPosition(de.matrixWorld);let le=G.distanceTo(B),ye=Q.projectionMatrix.elements,Pe=de.projectionMatrix.elements,we=ye[14]/(ye[10]-1),Re=ye[14]/(ye[10]+1),Ce=(ye[9]+1)/ye[5],V=(ye[9]-1)/ye[5],C=(ye[8]-1)/ye[0],oe=(Pe[8]+1)/Pe[0],j=we*C,se=we*oe,q=le/(-C+oe),K=q*-C;if(Q.matrixWorld.decompose(O.position,O.quaternion,O.scale),O.translateX(K),O.translateZ(q),O.matrixWorld.compose(O.position,O.quaternion,O.scale),O.matrixWorldInverse.copy(O.matrixWorld).invert(),ye[10]===-1)O.projectionMatrix.copy(Q.projectionMatrix),O.projectionMatrixInverse.copy(Q.projectionMatrixInverse);else{let ee=we+q,L=Re+q,S=j-K,F=se+(le-K),Y=Ce*Re/L*ee,Z=V*Re/L*ee;O.projectionMatrix.makePerspective(S,F,Y,Z,ee,L),O.projectionMatrixInverse.copy(O.projectionMatrix).invert()}}function U(O,Q){Q===null?O.matrixWorld.copy(O.matrix):O.matrixWorld.multiplyMatrices(Q.matrixWorld,O.matrix),O.matrixWorldInverse.copy(O.matrixWorld).invert()}this.updateCamera=function(O){if(r===null)return;let Q=O.near,de=O.far;x.texture!==null&&(x.depthNear>0&&(Q=x.depthNear),x.depthFar>0&&(de=x.depthFar)),_.near=R.near=M.near=Q,_.far=R.far=M.far=de,(T!==_.near||P!==_.far)&&(r.updateRenderState({depthNear:_.near,depthFar:_.far}),T=_.near,P=_.far),M.layers.mask=O.layers.mask|2,R.layers.mask=O.layers.mask|4,_.layers.mask=M.layers.mask|R.layers.mask;let le=O.parent,ye=_.cameras;U(_,le);for(let Pe=0;Pe<ye.length;Pe++)U(ye[Pe],le);ye.length===2?k(_,M,R):_.projectionMatrix.copy(M.projectionMatrix),H(O,_,le)};function H(O,Q,de){de===null?O.matrix.copy(Q.matrixWorld):(O.matrix.copy(de.matrixWorld),O.matrix.invert(),O.matrix.multiply(Q.matrixWorld)),O.matrix.decompose(O.position,O.quaternion,O.scale),O.updateMatrixWorld(!0),O.projectionMatrix.copy(Q.projectionMatrix),O.projectionMatrixInverse.copy(Q.projectionMatrixInverse),O.isPerspectiveCamera&&(O.fov=Vs*2*Math.atan(1/O.projectionMatrix.elements[5]),O.zoom=1)}this.getCamera=function(){return _},this.getFoveation=function(){if(!(h===null&&f===null))return l},this.setFoveation=function(O){l=O,h!==null&&(h.fixedFoveation=O),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=O)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(_)};let $=null;function ie(O,Q){if(d=Q.getViewerPose(c||o),g=Q,d!==null){let de=d.views;f!==null&&(e.setRenderTargetFramebuffer(v,f.framebuffer),e.setRenderTarget(v));let le=!1;de.length!==_.cameras.length&&(_.cameras.length=0,le=!0);for(let we=0;we<de.length;we++){let Re=de[we],Ce=null;if(f!==null)Ce=f.getViewport(Re);else{let C=u.getViewSubImage(h,Re);Ce=C.viewport,we===0&&(e.setRenderTargetTextures(v,C.colorTexture,C.depthStencilTexture),e.setRenderTarget(v))}let V=A[we];V===void 0&&(V=new Yt,V.layers.enable(we),V.viewport=new bt,A[we]=V),V.matrix.fromArray(Re.transform.matrix),V.matrix.decompose(V.position,V.quaternion,V.scale),V.projectionMatrix.fromArray(Re.projectionMatrix),V.projectionMatrixInverse.copy(V.projectionMatrix).invert(),V.viewport.set(Ce.x,Ce.y,Ce.width,Ce.height),we===0&&(_.matrix.copy(V.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale)),le===!0&&_.cameras.push(V)}let ye=r.enabledFeatures;if(ye&&ye.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&u){let we=u.getDepthInformation(de[0]);we&&we.isValid&&we.texture&&x.init(e,we,r.renderState)}}for(let de=0;de<b.length;de++){let le=y[de],ye=b[de];le!==null&&ye!==void 0&&ye.update(le,Q,c||o)}$&&$(O,Q),Q.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Q}),g=null}let ae=new D1;ae.setAnimationLoop(ie),this.setAnimationLoop=function(O){$=O},this.dispose=function(){}}},oo=new Hn,rS=new st;function sS(n,e){function t(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function i(p,m){m.color.getRGB(p.fogColor.value,gp(n)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function r(p,m,v,b,y){m.isMeshBasicMaterial||m.isMeshLambertMaterial?s(p,m):m.isMeshToonMaterial?(s(p,m),u(p,m)):m.isMeshPhongMaterial?(s(p,m),d(p,m)):m.isMeshStandardMaterial?(s(p,m),h(p,m),m.isMeshPhysicalMaterial&&f(p,m,y)):m.isMeshMatcapMaterial?(s(p,m),g(p,m)):m.isMeshDepthMaterial?s(p,m):m.isMeshDistanceMaterial?(s(p,m),x(p,m)):m.isMeshNormalMaterial?s(p,m):m.isLineBasicMaterial?(o(p,m),m.isLineDashedMaterial&&a(p,m)):m.isPointsMaterial?l(p,m,v,b):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function s(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,t(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===vn&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,t(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===vn&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,t(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,t(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let v=e.get(m),b=v.envMap,y=v.envMapRotation;b&&(p.envMap.value=b,oo.copy(y),oo.x*=-1,oo.y*=-1,oo.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(oo.y*=-1,oo.z*=-1),p.envMapRotation.value.setFromMatrix4(rS.makeRotationFromEuler(oo)),p.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,p.aoMapTransform))}function o(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform))}function a(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,v,b){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*v,p.scale.value=b*.5,m.map&&(p.map.value=m.map,t(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function d(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function u(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function h(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function f(p,m,v){p.ior.value=m.ior,m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===vn&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=v.texture,p.transmissionSamplerSize.value.set(v.width,v.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function x(p,m){let v=e.get(m).light;p.referencePosition.value.setFromMatrixPosition(v.matrixWorld),p.nearDistance.value=v.shadow.camera.near,p.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function oS(n,e,t,i){let r={},s={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(v,b){let y=b.program;i.uniformBlockBinding(v,y)}function c(v,b){let y=r[v.id];y===void 0&&(g(v),y=d(v),r[v.id]=y,v.addEventListener("dispose",p));let w=b.program;i.updateUBOMapping(v,w);let E=e.render.frame;s[v.id]!==E&&(h(v),s[v.id]=E)}function d(v){let b=u();v.__bindingPointIndex=b;let y=n.createBuffer(),w=v.__size,E=v.usage;return n.bindBuffer(n.UNIFORM_BUFFER,y),n.bufferData(n.UNIFORM_BUFFER,w,E),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,b,y),y}function u(){for(let v=0;v<a;v++)if(o.indexOf(v)===-1)return o.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(v){let b=r[v.id],y=v.uniforms,w=v.__cache;n.bindBuffer(n.UNIFORM_BUFFER,b);for(let E=0,M=y.length;E<M;E++){let R=Array.isArray(y[E])?y[E]:[y[E]];for(let A=0,_=R.length;A<_;A++){let T=R[A];if(f(T,E,A,w)===!0){let P=T.__offset,I=Array.isArray(T.value)?T.value:[T.value],N=0;for(let W=0;W<I.length;W++){let G=I[W],B=x(G);typeof G=="number"||typeof G=="boolean"?(T.__data[0]=G,n.bufferSubData(n.UNIFORM_BUFFER,P+N,T.__data)):G.isMatrix3?(T.__data[0]=G.elements[0],T.__data[1]=G.elements[1],T.__data[2]=G.elements[2],T.__data[3]=0,T.__data[4]=G.elements[3],T.__data[5]=G.elements[4],T.__data[6]=G.elements[5],T.__data[7]=0,T.__data[8]=G.elements[6],T.__data[9]=G.elements[7],T.__data[10]=G.elements[8],T.__data[11]=0):(G.toArray(T.__data,N),N+=B.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,P,T.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(v,b,y,w){let E=v.value,M=b+"_"+y;if(w[M]===void 0)return typeof E=="number"||typeof E=="boolean"?w[M]=E:w[M]=E.clone(),!0;{let R=w[M];if(typeof E=="number"||typeof E=="boolean"){if(R!==E)return w[M]=E,!0}else if(R.equals(E)===!1)return R.copy(E),!0}return!1}function g(v){let b=v.uniforms,y=0,w=16;for(let M=0,R=b.length;M<R;M++){let A=Array.isArray(b[M])?b[M]:[b[M]];for(let _=0,T=A.length;_<T;_++){let P=A[_],I=Array.isArray(P.value)?P.value:[P.value];for(let N=0,W=I.length;N<W;N++){let G=I[N],B=x(G),k=y%w,U=k%B.boundary,H=k+U;y+=U,H!==0&&w-H<B.storage&&(y+=w-H),P.__data=new Float32Array(B.storage/Float32Array.BYTES_PER_ELEMENT),P.__offset=y,y+=B.storage}}}let E=y%w;return E>0&&(y+=w-E),v.__size=y,v.__cache={},this}function x(v){let b={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(b.boundary=4,b.storage=4):v.isVector2?(b.boundary=8,b.storage=8):v.isVector3||v.isColor?(b.boundary=16,b.storage=12):v.isVector4?(b.boundary=16,b.storage=16):v.isMatrix3?(b.boundary=48,b.storage=48):v.isMatrix4?(b.boundary=64,b.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),b}function p(v){let b=v.target;b.removeEventListener("dispose",p);let y=o.indexOf(b.__bindingPointIndex);o.splice(y,1),n.deleteBuffer(r[b.id]),delete r[b.id],delete s[b.id]}function m(){for(let v in r)n.deleteBuffer(r[v]);o=[],r={},s={}}return{bind:l,update:c,dispose:m}}var Ea=class{constructor(e={}){let{canvas:t=Qg(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:h=!1}=e;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=o;let g=new Uint32Array(4),x=new Int32Array(4),p=null,m=null,v=[],b=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Cr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let y=this,w=!1;this._outputColorSpace=ft;let E=0,M=0,R=null,A=-1,_=null,T=new bt,P=new bt,I=null,N=new qe(0),W=0,G=t.width,B=t.height,k=1,U=null,H=null,$=new bt(0,0,G,B),ie=new bt(0,0,G,B),ae=!1,O=new ha,Q=!1,de=!1,le=new st,ye=new st,Pe=new z,we=new bt,Re={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ce=!1;function V(){return R===null?k:1}let C=i;function oe(D,te){return t.getContext(D,te)}try{let D={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:d,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"175"}`),t.addEventListener("webglcontextlost",xe,!1),t.addEventListener("webglcontextrestored",Le,!1),t.addEventListener("webglcontextcreationerror",Ie,!1),C===null){let te="webgl2";if(C=oe(te,D),C===null)throw oe(te)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(D){throw console.error("THREE.WebGLRenderer: "+D.message),D}let j,se,q,K,ee,L,S,F,Y,Z,re,ge,ve,Ee,Ve,fe,_e,Fe,He,Se,Ke,Xe,at,J;function ke(){j=new SM(C),j.init(),Xe=new tS(C,j),se=new xM(C,j,e,Xe),q=new Q3(C,j),se.reverseDepthBuffer&&h&&q.buffers.depth.setReversed(!0),K=new EM(C),ee=new z3,L=new eS(C,j,q,ee,se,Xe,K),S=new yM(y),F=new MM(y),Y=new L2(C),at=new mM(C,Y),Z=new TM(C,Y,K,at),re=new CM(C,Z,Y,K),He=new RM(C,se,L),fe=new vM(ee),ge=new O3(y,S,F,j,se,at,fe),ve=new sS(y,ee),Ee=new G3,Ve=new Y3(j),Fe=new pM(y,S,F,q,re,f,l),_e=new j3(y,re,se),J=new oS(C,K,se,q),Se=new gM(C,j,K),Ke=new AM(C,j,K),K.programs=ge.programs,y.capabilities=se,y.extensions=j,y.properties=ee,y.renderLists=Ee,y.shadowMap=_e,y.state=q,y.info=K}ke();let he=new Dp(y,C);this.xr=he,this.getContext=function(){return C},this.getContextAttributes=function(){return C.getContextAttributes()},this.forceContextLoss=function(){let D=j.get("WEBGL_lose_context");D&&D.loseContext()},this.forceContextRestore=function(){let D=j.get("WEBGL_lose_context");D&&D.restoreContext()},this.getPixelRatio=function(){return k},this.setPixelRatio=function(D){D!==void 0&&(k=D,this.setSize(G,B,!1))},this.getSize=function(D){return D.set(G,B)},this.setSize=function(D,te,ce=!0){if(he.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}G=D,B=te,t.width=Math.floor(D*k),t.height=Math.floor(te*k),ce===!0&&(t.style.width=D+"px",t.style.height=te+"px"),this.setViewport(0,0,D,te)},this.getDrawingBufferSize=function(D){return D.set(G*k,B*k).floor()},this.setDrawingBufferSize=function(D,te,ce){G=D,B=te,k=ce,t.width=Math.floor(D*ce),t.height=Math.floor(te*ce),this.setViewport(0,0,D,te)},this.getCurrentViewport=function(D){return D.copy(T)},this.getViewport=function(D){return D.copy($)},this.setViewport=function(D,te,ce,ue){D.isVector4?$.set(D.x,D.y,D.z,D.w):$.set(D,te,ce,ue),q.viewport(T.copy($).multiplyScalar(k).round())},this.getScissor=function(D){return D.copy(ie)},this.setScissor=function(D,te,ce,ue){D.isVector4?ie.set(D.x,D.y,D.z,D.w):ie.set(D,te,ce,ue),q.scissor(P.copy(ie).multiplyScalar(k).round())},this.getScissorTest=function(){return ae},this.setScissorTest=function(D){q.setScissorTest(ae=D)},this.setOpaqueSort=function(D){U=D},this.setTransparentSort=function(D){H=D},this.getClearColor=function(D){return D.copy(Fe.getClearColor())},this.setClearColor=function(){Fe.setClearColor(...arguments)},this.getClearAlpha=function(){return Fe.getClearAlpha()},this.setClearAlpha=function(){Fe.setClearAlpha(...arguments)},this.clear=function(D=!0,te=!0,ce=!0){let ue=0;if(D){let ne=!1;if(R!==null){let Te=R.texture.format;ne=Te===_u||Te===bu||Te===yu}if(ne){let Te=R.texture.type,De=Te===Qi||Te===fs||Te===ya||Te===ba||Te===gu||Te===xu,Oe=Fe.getClearColor(),ze=Fe.getClearAlpha(),et=Oe.r,nt=Oe.g,Ze=Oe.b;De?(g[0]=et,g[1]=nt,g[2]=Ze,g[3]=ze,C.clearBufferuiv(C.COLOR,0,g)):(x[0]=et,x[1]=nt,x[2]=Ze,x[3]=ze,C.clearBufferiv(C.COLOR,0,x))}else ue|=C.COLOR_BUFFER_BIT}te&&(ue|=C.DEPTH_BUFFER_BIT),ce&&(ue|=C.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),C.clear(ue)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",xe,!1),t.removeEventListener("webglcontextrestored",Le,!1),t.removeEventListener("webglcontextcreationerror",Ie,!1),Fe.dispose(),Ee.dispose(),Ve.dispose(),ee.dispose(),S.dispose(),F.dispose(),re.dispose(),at.dispose(),J.dispose(),ge.dispose(),he.dispose(),he.removeEventListener("sessionstart",rt),he.removeEventListener("sessionend",Dt),X.stop()};function xe(D){D.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),w=!0}function Le(){console.log("THREE.WebGLRenderer: Context Restored."),w=!1;let D=K.autoReset,te=_e.enabled,ce=_e.autoUpdate,ue=_e.needsUpdate,ne=_e.type;ke(),K.autoReset=D,_e.enabled=te,_e.autoUpdate=ce,_e.needsUpdate=ue,_e.type=ne}function Ie(D){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",D.statusMessage)}function tt(D){let te=D.target;te.removeEventListener("dispose",tt),Tt(te)}function Tt(D){me(D),ee.remove(D)}function me(D){let te=ee.get(D).programs;te!==void 0&&(te.forEach(function(ce){ge.releaseProgram(ce)}),D.isShaderMaterial&&ge.releaseShaderCache(D))}this.renderBufferDirect=function(D,te,ce,ue,ne,Te){te===null&&(te=Re);let De=ne.isMesh&&ne.matrixWorld.determinant()<0,Oe=Un(D,te,ce,ue,ne);q.setMaterial(ue,De);let ze=ce.index,et=1;if(ue.wireframe===!0){if(ze=Z.getWireframeAttribute(ce),ze===void 0)return;et=2}let nt=ce.drawRange,Ze=ce.attributes.position,vt=nt.start*et,Mt=(nt.start+nt.count)*et;Te!==null&&(vt=Math.max(vt,Te.start*et),Mt=Math.min(Mt,(Te.start+Te.count)*et)),ze!==null?(vt=Math.max(vt,0),Mt=Math.min(Mt,ze.count)):Ze!=null&&(vt=Math.max(vt,0),Mt=Math.min(Mt,Ze.count));let Xt=Mt-vt;if(Xt<0||Xt===1/0)return;at.setup(ne,ue,Oe,ce,ze);let Ft,yt=Se;if(ze!==null&&(Ft=Y.get(ze),yt=Ke,yt.setIndex(Ft)),ne.isMesh)ue.wireframe===!0?(q.setLineWidth(ue.wireframeLinewidth*V()),yt.setMode(C.LINES)):yt.setMode(C.TRIANGLES);else if(ne.isLine){let je=ue.linewidth;je===void 0&&(je=1),q.setLineWidth(je*V()),ne.isLineSegments?yt.setMode(C.LINES):ne.isLineLoop?yt.setMode(C.LINE_LOOP):yt.setMode(C.LINE_STRIP)}else ne.isPoints?yt.setMode(C.POINTS):ne.isSprite&&yt.setMode(C.TRIANGLES);if(ne.isBatchedMesh)if(ne._multiDrawInstances!==null)lc("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),yt.renderMultiDrawInstances(ne._multiDrawStarts,ne._multiDrawCounts,ne._multiDrawCount,ne._multiDrawInstances);else if(j.get("WEBGL_multi_draw"))yt.renderMultiDraw(ne._multiDrawStarts,ne._multiDrawCounts,ne._multiDrawCount);else{let je=ne._multiDrawStarts,hn=ne._multiDrawCounts,St=ne._multiDrawCount,Mi=ze?Y.get(ze).bytesPerElement:1,Oo=ee.get(ue).currentProgram.getUniforms();for(let $n=0;$n<St;$n++)Oo.setValue(C,"_gl_DrawID",$n),yt.render(je[$n]/Mi,hn[$n])}else if(ne.isInstancedMesh)yt.renderInstances(vt,Xt,ne.count);else if(ce.isInstancedBufferGeometry){let je=ce._maxInstanceCount!==void 0?ce._maxInstanceCount:1/0,hn=Math.min(ce.instanceCount,je);yt.renderInstances(vt,Xt,hn)}else yt.render(vt,Xt)};function Me(D,te,ce){D.transparent===!0&&D.side===Pt&&D.forceSinglePass===!1?(D.side=vn,D.needsUpdate=!0,ht(D,te,ce),D.side=Ri,D.needsUpdate=!0,ht(D,te,ce),D.side=Pt):ht(D,te,ce)}this.compile=function(D,te,ce=null){ce===null&&(ce=D),m=Ve.get(ce),m.init(te),b.push(m),ce.traverseVisible(function(ne){ne.isLight&&ne.layers.test(te.layers)&&(m.pushLight(ne),ne.castShadow&&m.pushShadow(ne))}),D!==ce&&D.traverseVisible(function(ne){ne.isLight&&ne.layers.test(te.layers)&&(m.pushLight(ne),ne.castShadow&&m.pushShadow(ne))}),m.setupLights();let ue=new Set;return D.traverse(function(ne){if(!(ne.isMesh||ne.isPoints||ne.isLine||ne.isSprite))return;let Te=ne.material;if(Te)if(Array.isArray(Te))for(let De=0;De<Te.length;De++){let Oe=Te[De];Me(Oe,ce,ne),ue.add(Oe)}else Me(Te,ce,ne),ue.add(Te)}),m=b.pop(),ue},this.compileAsync=function(D,te,ce=null){let ue=this.compile(D,te,ce);return new Promise(ne=>{function Te(){if(ue.forEach(function(De){ee.get(De).currentProgram.isReady()&&ue.delete(De)}),ue.size===0){ne(D);return}setTimeout(Te,10)}j.get("KHR_parallel_shader_compile")!==null?Te():setTimeout(Te,10)})};let Be=null;function lt(D){Be&&Be(D)}function rt(){X.stop()}function Dt(){X.start()}let X=new D1;X.setAnimationLoop(lt),typeof self<"u"&&X.setContext(self),this.setAnimationLoop=function(D){Be=D,he.setAnimationLoop(D),D===null?X.stop():X.start()},he.addEventListener("sessionstart",rt),he.addEventListener("sessionend",Dt),this.render=function(D,te){if(te!==void 0&&te.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;if(D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),te.parent===null&&te.matrixWorldAutoUpdate===!0&&te.updateMatrixWorld(),he.enabled===!0&&he.isPresenting===!0&&(he.cameraAutoUpdate===!0&&he.updateCamera(te),te=he.getCamera()),D.isScene===!0&&D.onBeforeRender(y,D,te,R),m=Ve.get(D,b.length),m.init(te),b.push(m),ye.multiplyMatrices(te.projectionMatrix,te.matrixWorldInverse),O.setFromProjectionMatrix(ye),de=this.localClippingEnabled,Q=fe.init(this.clippingPlanes,de),p=Ee.get(D,v.length),p.init(),v.push(p),he.enabled===!0&&he.isPresenting===!0){let Te=y.xr.getDepthSensingMesh();Te!==null&&pe(Te,te,-1/0,y.sortObjects)}pe(D,te,0,y.sortObjects),p.finish(),y.sortObjects===!0&&p.sort(U,H),Ce=he.enabled===!1||he.isPresenting===!1||he.hasDepthSensing()===!1,Ce&&Fe.addToRenderList(p,D),this.info.render.frame++,Q===!0&&fe.beginShadows();let ce=m.state.shadowsArray;_e.render(ce,D,te),Q===!0&&fe.endShadows(),this.info.autoReset===!0&&this.info.reset();let ue=p.opaque,ne=p.transmissive;if(m.setupLights(),te.isArrayCamera){let Te=te.cameras;if(ne.length>0)for(let De=0,Oe=Te.length;De<Oe;De++){let ze=Te[De];Ue(ue,ne,D,ze)}Ce&&Fe.render(D);for(let De=0,Oe=Te.length;De<Oe;De++){let ze=Te[De];Ae(p,D,ze,ze.viewport)}}else ne.length>0&&Ue(ue,ne,D,te),Ce&&Fe.render(D),Ae(p,D,te);R!==null&&M===0&&(L.updateMultisampleRenderTarget(R),L.updateRenderTargetMipmap(R)),D.isScene===!0&&D.onAfterRender(y,D,te),at.resetDefaultState(),A=-1,_=null,b.pop(),b.length>0?(m=b[b.length-1],Q===!0&&fe.setGlobalState(y.clippingPlanes,m.state.camera)):m=null,v.pop(),v.length>0?p=v[v.length-1]:p=null};function pe(D,te,ce,ue){if(D.visible===!1)return;if(D.layers.test(te.layers)){if(D.isGroup)ce=D.renderOrder;else if(D.isLOD)D.autoUpdate===!0&&D.update(te);else if(D.isLight)m.pushLight(D),D.castShadow&&m.pushShadow(D);else if(D.isSprite){if(!D.frustumCulled||O.intersectsSprite(D)){ue&&we.setFromMatrixPosition(D.matrixWorld).applyMatrix4(ye);let De=re.update(D),Oe=D.material;Oe.visible&&p.push(D,De,Oe,ce,we.z,null)}}else if((D.isMesh||D.isLine||D.isPoints)&&(!D.frustumCulled||O.intersectsObject(D))){let De=re.update(D),Oe=D.material;if(ue&&(D.boundingSphere!==void 0?(D.boundingSphere===null&&D.computeBoundingSphere(),we.copy(D.boundingSphere.center)):(De.boundingSphere===null&&De.computeBoundingSphere(),we.copy(De.boundingSphere.center)),we.applyMatrix4(D.matrixWorld).applyMatrix4(ye)),Array.isArray(Oe)){let ze=De.groups;for(let et=0,nt=ze.length;et<nt;et++){let Ze=ze[et],vt=Oe[Ze.materialIndex];vt&&vt.visible&&p.push(D,De,vt,ce,we.z,Ze)}}else Oe.visible&&p.push(D,De,Oe,ce,we.z,null)}}let Te=D.children;for(let De=0,Oe=Te.length;De<Oe;De++)pe(Te[De],te,ce,ue)}function Ae(D,te,ce,ue){let ne=D.opaque,Te=D.transmissive,De=D.transparent;m.setupLightsView(ce),Q===!0&&fe.setGlobalState(y.clippingPlanes,ce),ue&&q.viewport(T.copy(ue)),ne.length>0&&Qe(ne,te,ce),Te.length>0&&Qe(Te,te,ce),De.length>0&&Qe(De,te,ce),q.buffers.depth.setTest(!0),q.buffers.depth.setMask(!0),q.buffers.color.setMask(!0),q.setPolygonOffset(!1)}function Ue(D,te,ce,ue){if((ce.isScene===!0?ce.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[ue.id]===void 0&&(m.state.transmissionRenderTarget[ue.id]=new On(1,1,{generateMipmaps:!0,type:j.has("EXT_color_buffer_half_float")||j.has("EXT_color_buffer_float")?kr:Qi,minFilter:Ii,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:mt.workingColorSpace}));let Te=m.state.transmissionRenderTarget[ue.id],De=ue.viewport||T;Te.setSize(De.z*y.transmissionResolutionScale,De.w*y.transmissionResolutionScale);let Oe=y.getRenderTarget();y.setRenderTarget(Te),y.getClearColor(N),W=y.getClearAlpha(),W<1&&y.setClearColor(16777215,.5),y.clear(),Ce&&Fe.render(ce);let ze=y.toneMapping;y.toneMapping=Cr;let et=ue.viewport;if(ue.viewport!==void 0&&(ue.viewport=void 0),m.setupLightsView(ue),Q===!0&&fe.setGlobalState(y.clippingPlanes,ue),Qe(D,ce,ue),L.updateMultisampleRenderTarget(Te),L.updateRenderTargetMipmap(Te),j.has("WEBGL_multisampled_render_to_texture")===!1){let nt=!1;for(let Ze=0,vt=te.length;Ze<vt;Ze++){let Mt=te[Ze],Xt=Mt.object,Ft=Mt.geometry,yt=Mt.material,je=Mt.group;if(yt.side===Pt&&Xt.layers.test(ue.layers)){let hn=yt.side;yt.side=vn,yt.needsUpdate=!0,Ge(Xt,ce,ue,Ft,yt,je),yt.side=hn,yt.needsUpdate=!0,nt=!0}}nt===!0&&(L.updateMultisampleRenderTarget(Te),L.updateRenderTargetMipmap(Te))}y.setRenderTarget(Oe),y.setClearColor(N,W),et!==void 0&&(ue.viewport=et),y.toneMapping=ze}function Qe(D,te,ce){let ue=te.isScene===!0?te.overrideMaterial:null;for(let ne=0,Te=D.length;ne<Te;ne++){let De=D[ne],Oe=De.object,ze=De.geometry,et=De.group,nt=De.material;nt.allowOverride===!0&&ue!==null&&(nt=ue),Oe.layers.test(ce.layers)&&Ge(Oe,te,ce,ze,nt,et)}}function Ge(D,te,ce,ue,ne,Te){D.onBeforeRender(y,te,ce,ue,ne,Te),D.modelViewMatrix.multiplyMatrices(ce.matrixWorldInverse,D.matrixWorld),D.normalMatrix.getNormalMatrix(D.modelViewMatrix),ne.onBeforeRender(y,te,ce,ue,D,Te),ne.transparent===!0&&ne.side===Pt&&ne.forceSinglePass===!1?(ne.side=vn,ne.needsUpdate=!0,y.renderBufferDirect(ce,te,ue,ne,D,Te),ne.side=Ri,ne.needsUpdate=!0,y.renderBufferDirect(ce,te,ue,ne,D,Te),ne.side=Pt):y.renderBufferDirect(ce,te,ue,ne,D,Te),D.onAfterRender(y,te,ce,ue,ne,Te)}function ht(D,te,ce){te.isScene!==!0&&(te=Re);let ue=ee.get(D),ne=m.state.lights,Te=m.state.shadowsArray,De=ne.state.version,Oe=ge.getParameters(D,ne.state,Te,te,ce),ze=ge.getProgramCacheKey(Oe),et=ue.programs;ue.environment=D.isMeshStandardMaterial?te.environment:null,ue.fog=te.fog,ue.envMap=(D.isMeshStandardMaterial?F:S).get(D.envMap||ue.environment),ue.envMapRotation=ue.environment!==null&&D.envMap===null?te.environmentRotation:D.envMapRotation,et===void 0&&(D.addEventListener("dispose",tt),et=new Map,ue.programs=et);let nt=et.get(ze);if(nt!==void 0){if(ue.currentProgram===nt&&ue.lightsStateVersion===De)return qt(D,Oe),nt}else Oe.uniforms=ge.getUniforms(D),D.onBeforeCompile(Oe,y),nt=ge.acquireProgram(Oe,ze),et.set(ze,nt),ue.uniforms=Oe.uniforms;let Ze=ue.uniforms;return(!D.isShaderMaterial&&!D.isRawShaderMaterial||D.clipping===!0)&&(Ze.clippingPlanes=fe.uniform),qt(D,Oe),ue.needsLights=yn(D),ue.lightsStateVersion=De,ue.needsLights&&(Ze.ambientLightColor.value=ne.state.ambient,Ze.lightProbe.value=ne.state.probe,Ze.directionalLights.value=ne.state.directional,Ze.directionalLightShadows.value=ne.state.directionalShadow,Ze.spotLights.value=ne.state.spot,Ze.spotLightShadows.value=ne.state.spotShadow,Ze.rectAreaLights.value=ne.state.rectArea,Ze.ltc_1.value=ne.state.rectAreaLTC1,Ze.ltc_2.value=ne.state.rectAreaLTC2,Ze.pointLights.value=ne.state.point,Ze.pointLightShadows.value=ne.state.pointShadow,Ze.hemisphereLights.value=ne.state.hemi,Ze.directionalShadowMap.value=ne.state.directionalShadowMap,Ze.directionalShadowMatrix.value=ne.state.directionalShadowMatrix,Ze.spotShadowMap.value=ne.state.spotShadowMap,Ze.spotLightMatrix.value=ne.state.spotLightMatrix,Ze.spotLightMap.value=ne.state.spotLightMap,Ze.pointShadowMap.value=ne.state.pointShadowMap,Ze.pointShadowMatrix.value=ne.state.pointShadowMatrix),ue.currentProgram=nt,ue.uniformsList=null,nt}function nn(D){if(D.uniformsList===null){let te=D.currentProgram.getUniforms();D.uniformsList=Ta.seqWithValue(te.seq,D.uniforms)}return D.uniformsList}function qt(D,te){let ce=ee.get(D);ce.outputColorSpace=te.outputColorSpace,ce.batching=te.batching,ce.batchingColor=te.batchingColor,ce.instancing=te.instancing,ce.instancingColor=te.instancingColor,ce.instancingMorph=te.instancingMorph,ce.skinning=te.skinning,ce.morphTargets=te.morphTargets,ce.morphNormals=te.morphNormals,ce.morphColors=te.morphColors,ce.morphTargetsCount=te.morphTargetsCount,ce.numClippingPlanes=te.numClippingPlanes,ce.numIntersection=te.numClipIntersection,ce.vertexAlphas=te.vertexAlphas,ce.vertexTangents=te.vertexTangents,ce.toneMapping=te.toneMapping}function Un(D,te,ce,ue,ne){te.isScene!==!0&&(te=Re),L.resetTextureUnits();let Te=te.fog,De=ue.isMeshStandardMaterial?te.environment:null,Oe=R===null?y.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:pn,ze=(ue.isMeshStandardMaterial?F:S).get(ue.envMap||De),et=ue.vertexColors===!0&&!!ce.attributes.color&&ce.attributes.color.itemSize===4,nt=!!ce.attributes.tangent&&(!!ue.normalMap||ue.anisotropy>0),Ze=!!ce.morphAttributes.position,vt=!!ce.morphAttributes.normal,Mt=!!ce.morphAttributes.color,Xt=Cr;ue.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(Xt=y.toneMapping);let Ft=ce.morphAttributes.position||ce.morphAttributes.normal||ce.morphAttributes.color,yt=Ft!==void 0?Ft.length:0,je=ee.get(ue),hn=m.state.lights;if(Q===!0&&(de===!0||D!==_)){let Rn=D===_&&ue.id===A;fe.setState(ue,D,Rn)}let St=!1;ue.version===je.__version?(je.needsLights&&je.lightsStateVersion!==hn.state.version||je.outputColorSpace!==Oe||ne.isBatchedMesh&&je.batching===!1||!ne.isBatchedMesh&&je.batching===!0||ne.isBatchedMesh&&je.batchingColor===!0&&ne.colorTexture===null||ne.isBatchedMesh&&je.batchingColor===!1&&ne.colorTexture!==null||ne.isInstancedMesh&&je.instancing===!1||!ne.isInstancedMesh&&je.instancing===!0||ne.isSkinnedMesh&&je.skinning===!1||!ne.isSkinnedMesh&&je.skinning===!0||ne.isInstancedMesh&&je.instancingColor===!0&&ne.instanceColor===null||ne.isInstancedMesh&&je.instancingColor===!1&&ne.instanceColor!==null||ne.isInstancedMesh&&je.instancingMorph===!0&&ne.morphTexture===null||ne.isInstancedMesh&&je.instancingMorph===!1&&ne.morphTexture!==null||je.envMap!==ze||ue.fog===!0&&je.fog!==Te||je.numClippingPlanes!==void 0&&(je.numClippingPlanes!==fe.numPlanes||je.numIntersection!==fe.numIntersection)||je.vertexAlphas!==et||je.vertexTangents!==nt||je.morphTargets!==Ze||je.morphNormals!==vt||je.morphColors!==Mt||je.toneMapping!==Xt||je.morphTargetsCount!==yt)&&(St=!0):(St=!0,je.__version=ue.version);let Mi=je.currentProgram;St===!0&&(Mi=ht(ue,te,ne));let Oo=!1,$n=!1,el=!1,Nt=Mi.getUniforms(),li=je.uniforms;if(q.useProgram(Mi.program)&&(Oo=!0,$n=!0,el=!0),ue.id!==A&&(A=ue.id,$n=!0),Oo||_!==D){q.buffers.depth.getReversed()?(le.copy(D.projectionMatrix),t1(le),n1(le),Nt.setValue(C,"projectionMatrix",le)):Nt.setValue(C,"projectionMatrix",D.projectionMatrix),Nt.setValue(C,"viewMatrix",D.matrixWorldInverse);let Fn=Nt.map.cameraPosition;Fn!==void 0&&Fn.setValue(C,Pe.setFromMatrixPosition(D.matrixWorld)),se.logarithmicDepthBuffer&&Nt.setValue(C,"logDepthBufFC",2/(Math.log(D.far+1)/Math.LN2)),(ue.isMeshPhongMaterial||ue.isMeshToonMaterial||ue.isMeshLambertMaterial||ue.isMeshBasicMaterial||ue.isMeshStandardMaterial||ue.isShaderMaterial)&&Nt.setValue(C,"isOrthographic",D.isOrthographicCamera===!0),_!==D&&(_=D,$n=!0,el=!0)}if(ne.isSkinnedMesh){Nt.setOptional(C,ne,"bindMatrix"),Nt.setOptional(C,ne,"bindMatrixInverse");let Rn=ne.skeleton;Rn&&(Rn.boneTexture===null&&Rn.computeBoneTexture(),Nt.setValue(C,"boneTexture",Rn.boneTexture,L))}ne.isBatchedMesh&&(Nt.setOptional(C,ne,"batchingTexture"),Nt.setValue(C,"batchingTexture",ne._matricesTexture,L),Nt.setOptional(C,ne,"batchingIdTexture"),Nt.setValue(C,"batchingIdTexture",ne._indirectTexture,L),Nt.setOptional(C,ne,"batchingColorTexture"),ne._colorsTexture!==null&&Nt.setValue(C,"batchingColorTexture",ne._colorsTexture,L));let ci=ce.morphAttributes;if((ci.position!==void 0||ci.normal!==void 0||ci.color!==void 0)&&He.update(ne,ce,Mi),($n||je.receiveShadow!==ne.receiveShadow)&&(je.receiveShadow=ne.receiveShadow,Nt.setValue(C,"receiveShadow",ne.receiveShadow)),ue.isMeshGouraudMaterial&&ue.envMap!==null&&(li.envMap.value=ze,li.flipEnvMap.value=ze.isCubeTexture&&ze.isRenderTargetTexture===!1?-1:1),ue.isMeshStandardMaterial&&ue.envMap===null&&te.environment!==null&&(li.envMapIntensity.value=te.environmentIntensity),$n&&(Nt.setValue(C,"toneMappingExposure",y.toneMappingExposure),je.needsLights&&Zt(li,el),Te&&ue.fog===!0&&ve.refreshFogUniforms(li,Te),ve.refreshMaterialUniforms(li,ue,k,B,m.state.transmissionRenderTarget[D.id]),Ta.upload(C,nn(je),li,L)),ue.isShaderMaterial&&ue.uniformsNeedUpdate===!0&&(Ta.upload(C,nn(je),li,L),ue.uniformsNeedUpdate=!1),ue.isSpriteMaterial&&Nt.setValue(C,"center",ne.center),Nt.setValue(C,"modelViewMatrix",ne.modelViewMatrix),Nt.setValue(C,"normalMatrix",ne.normalMatrix),Nt.setValue(C,"modelMatrix",ne.matrixWorld),ue.isShaderMaterial||ue.isRawShaderMaterial){let Rn=ue.uniformsGroups;for(let Fn=0,of=Rn.length;Fn<of;Fn++){let Ps=Rn[Fn];J.update(Ps,Mi),J.bind(Ps,Mi)}}return Mi}function Zt(D,te){D.ambientLightColor.needsUpdate=te,D.lightProbe.needsUpdate=te,D.directionalLights.needsUpdate=te,D.directionalLightShadows.needsUpdate=te,D.pointLights.needsUpdate=te,D.pointLightShadows.needsUpdate=te,D.spotLights.needsUpdate=te,D.spotLightShadows.needsUpdate=te,D.rectAreaLights.needsUpdate=te,D.hemisphereLights.needsUpdate=te}function yn(D){return D.isMeshLambertMaterial||D.isMeshToonMaterial||D.isMeshPhongMaterial||D.isMeshStandardMaterial||D.isShadowMaterial||D.isShaderMaterial&&D.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return M},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(D,te,ce){let ue=ee.get(D);ue.__autoAllocateDepthBuffer=D.resolveDepthBuffer===!1,ue.__autoAllocateDepthBuffer===!1&&(ue.__useRenderToTexture=!1),ee.get(D.texture).__webglTexture=te,ee.get(D.depthTexture).__webglTexture=ue.__autoAllocateDepthBuffer?void 0:ce,ue.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(D,te){let ce=ee.get(D);ce.__webglFramebuffer=te,ce.__useDefaultFramebuffer=te===void 0};let wi=C.createFramebuffer();this.setRenderTarget=function(D,te=0,ce=0){R=D,E=te,M=ce;let ue=!0,ne=null,Te=!1,De=!1;if(D){let ze=ee.get(D);if(ze.__useDefaultFramebuffer!==void 0)q.bindFramebuffer(C.FRAMEBUFFER,null),ue=!1;else if(ze.__webglFramebuffer===void 0)L.setupRenderTarget(D);else if(ze.__hasExternalTextures)L.rebindTextures(D,ee.get(D.texture).__webglTexture,ee.get(D.depthTexture).__webglTexture);else if(D.depthBuffer){let Ze=D.depthTexture;if(ze.__boundDepthTexture!==Ze){if(Ze!==null&&ee.has(Ze)&&(D.width!==Ze.image.width||D.height!==Ze.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");L.setupDepthRenderbuffer(D)}}let et=D.texture;(et.isData3DTexture||et.isDataArrayTexture||et.isCompressedArrayTexture)&&(De=!0);let nt=ee.get(D).__webglFramebuffer;D.isWebGLCubeRenderTarget?(Array.isArray(nt[te])?ne=nt[te][ce]:ne=nt[te],Te=!0):D.samples>0&&L.useMultisampledRTT(D)===!1?ne=ee.get(D).__webglMultisampledFramebuffer:Array.isArray(nt)?ne=nt[ce]:ne=nt,T.copy(D.viewport),P.copy(D.scissor),I=D.scissorTest}else T.copy($).multiplyScalar(k).floor(),P.copy(ie).multiplyScalar(k).floor(),I=ae;if(ce!==0&&(ne=wi),q.bindFramebuffer(C.FRAMEBUFFER,ne)&&ue&&q.drawBuffers(D,ne),q.viewport(T),q.scissor(P),q.setScissorTest(I),Te){let ze=ee.get(D.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_CUBE_MAP_POSITIVE_X+te,ze.__webglTexture,ce)}else if(De){let ze=ee.get(D.texture),et=te;C.framebufferTextureLayer(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,ze.__webglTexture,ce,et)}else if(D!==null&&ce!==0){let ze=ee.get(D.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,ze.__webglTexture,ce)}A=-1},this.readRenderTargetPixels=function(D,te,ce,ue,ne,Te,De){if(!(D&&D.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Oe=ee.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&De!==void 0&&(Oe=Oe[De]),Oe){q.bindFramebuffer(C.FRAMEBUFFER,Oe);try{let ze=D.texture,et=ze.format,nt=ze.type;if(!se.textureFormatReadable(et)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!se.textureTypeReadable(nt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}te>=0&&te<=D.width-ue&&ce>=0&&ce<=D.height-ne&&C.readPixels(te,ce,ue,ne,Xe.convert(et),Xe.convert(nt),Te)}finally{let ze=R!==null?ee.get(R).__webglFramebuffer:null;q.bindFramebuffer(C.FRAMEBUFFER,ze)}}},this.readRenderTargetPixelsAsync=async function(D,te,ce,ue,ne,Te,De){if(!(D&&D.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Oe=ee.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&De!==void 0&&(Oe=Oe[De]),Oe)if(te>=0&&te<=D.width-ue&&ce>=0&&ce<=D.height-ne){q.bindFramebuffer(C.FRAMEBUFFER,Oe);let ze=D.texture,et=ze.format,nt=ze.type;if(!se.textureFormatReadable(et))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!se.textureTypeReadable(nt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ze=C.createBuffer();C.bindBuffer(C.PIXEL_PACK_BUFFER,Ze),C.bufferData(C.PIXEL_PACK_BUFFER,Te.byteLength,C.STREAM_READ),C.readPixels(te,ce,ue,ne,Xe.convert(et),Xe.convert(nt),0);let vt=R!==null?ee.get(R).__webglFramebuffer:null;q.bindFramebuffer(C.FRAMEBUFFER,vt);let Mt=C.fenceSync(C.SYNC_GPU_COMMANDS_COMPLETE,0);return C.flush(),await e1(C,Mt,4),C.bindBuffer(C.PIXEL_PACK_BUFFER,Ze),C.getBufferSubData(C.PIXEL_PACK_BUFFER,0,Te),C.deleteBuffer(Ze),C.deleteSync(Mt),Te}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(D,te=null,ce=0){let ue=Math.pow(2,-ce),ne=Math.floor(D.image.width*ue),Te=Math.floor(D.image.height*ue),De=te!==null?te.x:0,Oe=te!==null?te.y:0;L.setTexture2D(D,0),C.copyTexSubImage2D(C.TEXTURE_2D,ce,0,0,De,Oe,ne,Te),q.unbindTexture()};let ai=C.createFramebuffer(),cr=C.createFramebuffer();this.copyTextureToTexture=function(D,te,ce=null,ue=null,ne=0,Te=null){Te===null&&(ne!==0?(lc("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Te=ne,ne=0):Te=0);let De,Oe,ze,et,nt,Ze,vt,Mt,Xt,Ft=D.isCompressedTexture?D.mipmaps[Te]:D.image;if(ce!==null)De=ce.max.x-ce.min.x,Oe=ce.max.y-ce.min.y,ze=ce.isBox3?ce.max.z-ce.min.z:1,et=ce.min.x,nt=ce.min.y,Ze=ce.isBox3?ce.min.z:0;else{let ci=Math.pow(2,-ne);De=Math.floor(Ft.width*ci),Oe=Math.floor(Ft.height*ci),D.isDataArrayTexture?ze=Ft.depth:D.isData3DTexture?ze=Math.floor(Ft.depth*ci):ze=1,et=0,nt=0,Ze=0}ue!==null?(vt=ue.x,Mt=ue.y,Xt=ue.z):(vt=0,Mt=0,Xt=0);let yt=Xe.convert(te.format),je=Xe.convert(te.type),hn;te.isData3DTexture?(L.setTexture3D(te,0),hn=C.TEXTURE_3D):te.isDataArrayTexture||te.isCompressedArrayTexture?(L.setTexture2DArray(te,0),hn=C.TEXTURE_2D_ARRAY):(L.setTexture2D(te,0),hn=C.TEXTURE_2D),C.pixelStorei(C.UNPACK_FLIP_Y_WEBGL,te.flipY),C.pixelStorei(C.UNPACK_PREMULTIPLY_ALPHA_WEBGL,te.premultiplyAlpha),C.pixelStorei(C.UNPACK_ALIGNMENT,te.unpackAlignment);let St=C.getParameter(C.UNPACK_ROW_LENGTH),Mi=C.getParameter(C.UNPACK_IMAGE_HEIGHT),Oo=C.getParameter(C.UNPACK_SKIP_PIXELS),$n=C.getParameter(C.UNPACK_SKIP_ROWS),el=C.getParameter(C.UNPACK_SKIP_IMAGES);C.pixelStorei(C.UNPACK_ROW_LENGTH,Ft.width),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,Ft.height),C.pixelStorei(C.UNPACK_SKIP_PIXELS,et),C.pixelStorei(C.UNPACK_SKIP_ROWS,nt),C.pixelStorei(C.UNPACK_SKIP_IMAGES,Ze);let Nt=D.isDataArrayTexture||D.isData3DTexture,li=te.isDataArrayTexture||te.isData3DTexture;if(D.isDepthTexture){let ci=ee.get(D),Rn=ee.get(te),Fn=ee.get(ci.__renderTarget),of=ee.get(Rn.__renderTarget);q.bindFramebuffer(C.READ_FRAMEBUFFER,Fn.__webglFramebuffer),q.bindFramebuffer(C.DRAW_FRAMEBUFFER,of.__webglFramebuffer);for(let Ps=0;Ps<ze;Ps++)Nt&&(C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,ee.get(D).__webglTexture,ne,Ze+Ps),C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,ee.get(te).__webglTexture,Te,Xt+Ps)),C.blitFramebuffer(et,nt,De,Oe,vt,Mt,De,Oe,C.DEPTH_BUFFER_BIT,C.NEAREST);q.bindFramebuffer(C.READ_FRAMEBUFFER,null),q.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else if(ne!==0||D.isRenderTargetTexture||ee.has(D)){let ci=ee.get(D),Rn=ee.get(te);q.bindFramebuffer(C.READ_FRAMEBUFFER,ai),q.bindFramebuffer(C.DRAW_FRAMEBUFFER,cr);for(let Fn=0;Fn<ze;Fn++)Nt?C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,ci.__webglTexture,ne,Ze+Fn):C.framebufferTexture2D(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,ci.__webglTexture,ne),li?C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,Rn.__webglTexture,Te,Xt+Fn):C.framebufferTexture2D(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,Rn.__webglTexture,Te),ne!==0?C.blitFramebuffer(et,nt,De,Oe,vt,Mt,De,Oe,C.COLOR_BUFFER_BIT,C.NEAREST):li?C.copyTexSubImage3D(hn,Te,vt,Mt,Xt+Fn,et,nt,De,Oe):C.copyTexSubImage2D(hn,Te,vt,Mt,et,nt,De,Oe);q.bindFramebuffer(C.READ_FRAMEBUFFER,null),q.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else li?D.isDataTexture||D.isData3DTexture?C.texSubImage3D(hn,Te,vt,Mt,Xt,De,Oe,ze,yt,je,Ft.data):te.isCompressedArrayTexture?C.compressedTexSubImage3D(hn,Te,vt,Mt,Xt,De,Oe,ze,yt,Ft.data):C.texSubImage3D(hn,Te,vt,Mt,Xt,De,Oe,ze,yt,je,Ft):D.isDataTexture?C.texSubImage2D(C.TEXTURE_2D,Te,vt,Mt,De,Oe,yt,je,Ft.data):D.isCompressedTexture?C.compressedTexSubImage2D(C.TEXTURE_2D,Te,vt,Mt,Ft.width,Ft.height,yt,Ft.data):C.texSubImage2D(C.TEXTURE_2D,Te,vt,Mt,De,Oe,yt,je,Ft);C.pixelStorei(C.UNPACK_ROW_LENGTH,St),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,Mi),C.pixelStorei(C.UNPACK_SKIP_PIXELS,Oo),C.pixelStorei(C.UNPACK_SKIP_ROWS,$n),C.pixelStorei(C.UNPACK_SKIP_IMAGES,el),Te===0&&te.generateMipmaps&&C.generateMipmap(hn),q.unbindTexture()},this.copyTextureToTexture3D=function(D,te,ce=null,ue=null,ne=0){return lc('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(D,te,ce,ue,ne)},this.initRenderTarget=function(D){ee.get(D).__webglFramebuffer===void 0&&L.setupRenderTarget(D)},this.initTexture=function(D){D.isCubeTexture?L.setTextureCube(D,0):D.isData3DTexture?L.setTexture3D(D,0):D.isDataArrayTexture||D.isCompressedArrayTexture?L.setTexture2DArray(D,0):L.setTexture2D(D,0),q.unbindTexture()},this.resetState=function(){E=0,M=0,R=null,q.reset(),at.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return qi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=mt._getDrawingBufferColorSpace(e),t.unpackColorSpace=mt._getUnpackColorSpace()}};var aS=new Qn(-1,1,1,-1,0,1),Bp=class extends dt{constructor(){super(),this.setAttribute("position",new We([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new We([0,2,0,0,2,0],2))}},lS=new Bp,eh=class{constructor(e){this._mesh=new it(lS,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,aS)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var Up="makers-workshop-graphics";function th(){try{return Bt.getItem(Up)||"auto"}catch{return"auto"}}function O1(n){let e=new Uint16Array(131072);for(let s=0;s<256*128;s++){let o=s%256/256,a=Math.floor(s/256)/128,l=Math.abs(o-.75)<.126&&a>.42&&a<.68,c=Math.abs(o-.5)<.056&&a>.46&&a<.64,d=l?2.6:c?4.2:.065,u=8*Math.exp(-350*(o-.25)**2-180*(a-.46)**2),h=a<.42?.22:.095,f=[d*.81+u+h,d+u*.24+h*.59,d*1.22+u*.04+h*.33,1];for(let g=0;g<4;g++)e[4*s+g]=Ml.toHalfFloat(f[g])}let t=new Ys(e,256,128,Pn,kr);t.mapping=xa,t.needsUpdate=!0;let i=new Aa(n),r=i.fromEquirectangular(t);return i.dispose(),t.dispose(),r}function z1(n,e){let t=new On(1,1,{type:kr,depthTexture:new Zs(1,1)}),i=new be,r=new eh(new Jt({depthTest:!1,depthWrite:!1,uniforms:{frame:{value:t.texture},depthMap:{value:t.depthTexture},pixel:{value:i},clip:{value:new be(e.near,e.far)}},vertexShader:`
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
      }`}));function s(o){let{width:a,height:l}=n.domElement;t.setSize(a,l),i.set(1/a,1/l),n.setRenderTarget(t),n.render(o,e),n.setRenderTarget(null),r.render(n)}return Object.assign(s,{dispose(){t.dispose(),r.material.dispose(),r.dispose()}})}var H1="makers-start-display",dc="fullscreen";try{Bt.getItem(H1)==="windowed"&&(dc="windowed")}catch{}async function G1(){if(!(dc!=="fullscreen"||!document.fullscreenEnabled||document.fullscreenElement)&&navigator.userActivation?.isActive!==!1)try{await document.documentElement.requestFullscreen()}catch{}}var cS=[["Menus"],["Open menu","Menu","P or Menu"],["Categories","LB / RB","Q / E"],["Pages, parts & stock","LT / RT","Z / C"],["Move selection","Left stick or D-pad","Arrows or WASD"],["Keep selected Forge preset","B","Use plan"],["Select / go back","A / B","Enter / Esc"],["Scroll lists","Right stick","Mouse wheel"],["Type / erase","A / X","Letters / Backspace"],["Finish / cancel text","Y / B","Enter / Esc"],["Workshop"],["Walk / look","Left / right stick","WASD / mouse"],["Fine aim / level view","Hold LT / click right stick",""],["Cursor / release mouse","","Alt / Esc"],["Workshop, Commissions, Collection, Menu","LB / RB then A","Click a heading"],["Walk to a station","Y \u2192 Walk to","Click a label"],["Use station / stop","A or RT / B","E / Esc"],["Journal / inventory","Y / X","J / Inventory"],["Labels / collection","D-pad up / down","H / Collection"],["Map","View","Journal \u2192 Regional map"],["Weapon inspection"],["Turn the weapon","Right stick","Drag or use arrows"],["Zoom in Stock","Hold X + LT / RT","Wheel"],["Zoom in full viewer","LT / RT","Wheel"],["Pan close-up","Hold X + left stick","Drag"],["Turn close-up","Right stick","Shift-drag"],["At the forge"],["Trace a mark","A","Trace with pointer"],["Zone / strike","D-pad / RT","1, 2, 3 / Space"],["Rotate at the hearth","Right stick","Drag"],["Heat / quench","A / RT","Enter / Enter"],["Angle / grind","Left stick / hold RT","\u2190 \u2192 / hold Space"],["Lift from wheel","Release RT","Release Space"],["Redo / accept result","X / A","Click Redo / Enter"],["Set work aside","B before heating, at anvil or wheel",""],["Practice knight"],["Sweep / rise / drop","X / Y / RT","Space / R / F"],["Next item / leave","RB / B","Next item / Esc"],["Regional map"],["Choose / travel","D-pad / A","Tab / Enter"],["Pan / zoom","Right stick / LT or RT","Drag / wheel"],["Book / gifts","Y / X","Click book / gifts"]],dS=`<table aria-label="Controls">
  <thead><tr><th>Action</th><th>Xbox</th><th>Keyboard &amp; mouse</th></tr></thead>
  <tbody>${cS.map(([n,e,t])=>e==null?`<tr><th colspan="3">${n}</th></tr>`:`<tr><th scope="row">${n}</th><td>${e||"\u2014"}</td><td>${t||"\u2014"}</td></tr>`).join("")}</tbody>
</table>`,uS=`<h2>Your first shift</h2>
<p>Walk through the gap in the woven fence or select a station to walk there. Open the journal for routes to every station and accept Osric\u2019s working knife. Make nails at Forge \u2192 Tools to learn the trade and choose your mark. Rest at the cot and visit Trade for daily salvage.</p>
<h2>The maker\u2019s mark</h2>
<p>Trace your mark once. Each new commission bears it automatically. Choose Mark to update it. Earlier pieces keep their original signatures.</p>
<h2>From forge to patron</h2>
<p>Choose parts at Forge and start work. Resume unfinished pieces from the journal. Inspect or sell finished work in Stock. Progress is stored in this browser.</p>
<p>Deliver for 1 guild point or pass the optional guild trial for 2. Match a patron\u2019s preferred finish for 5 extra silver. Select your rank to see unlocks.</p>
<h2>Playing on your device</h2>
<p>Press and release a controller button to begin. Click the workshop to capture the mouse for continuous turning. On touchscreens use the left stick and swipe to look. Pinch a weapon to zoom, then drag to pan.</p>`,hS=`<div class="settingsPage">
  <h2>Workshop settings</h2>
  <label>Current display <button id="fullscreen"></button></label>
  <div id="screenStatus" role="status"></div>
  <label>Start game in <select id="startDisplay"><option value="fullscreen">Fullscreen</option><option value="windowed">Windowed</option></select></label>
  <label>Workshop graphics <select id="graphics"><option value="auto">Automatic</option><option value="low">Performance</option><option value="medium">Balanced</option><option value="high">High</option></select></label>
  <div id="graphicsStatus" role="status"></div>
  <label>Controller look speed <select id="lookSpeed"><option value="0.6">Slow</option><option value="1">Normal</option><option value="1.5">Fast</option></select></label>
  <label>Workshop sound <button id="guideSound"></button></label>
  <label>Music volume <select id="musicVolume"><option value="off">Off</option><option value="faint">Faint</option><option value="soft">Soft</option><option value="full">Full</option></select></label>
</div>`,Fp=["Settings","Controls","Guide"],V1=`<div id="startMenu">
  <div class="bindings" aria-hidden="true"><i></i><i></i><i></i><i></i></div>
  <h1>By The Sword</h1>
  <div class="categoryBar" role="group" aria-label="Menu categories">
    ${Fp.map(n=>`<button aria-controls="start${n}">${n}</button>`).join("")}
  </div>
  <div class="startPage">
    ${[hS,dS,uS].map((n,e)=>`<div id="start${Fp[e]}" hidden>${n}</div>`).join("")}
  </div>
</div>`;function W1(n,e,t,i){let r=m=>document.getElementById(m),s=n.querySelectorAll(".categoryBar button"),o=n.querySelector(".startPage");function a(m){s.forEach((v,b)=>{v.classList.toggle("lit",b===m),v.setAttribute("aria-pressed",String(b===m)),r("start"+Fp[b]).hidden=b!==m}),o.scrollTop=0}s.forEach((m,v)=>m.onclick=()=>a(v)),a(0);let l=r("fullscreen"),c=r("screenStatus"),d=r("startDisplay");d.value=dc,d.disabled=!document.fullscreenEnabled,d.onchange=()=>{dc=d.value;try{Bt.setItem(H1,dc)}catch{c.textContent="Display preference applies to this visit only."}};let u=()=>{l.textContent=document.fullscreenElement?"Exit fullscreen":"Enter fullscreen",l.setAttribute("aria-label",l.textContent),l.disabled=!document.fullscreenEnabled,c.textContent=l.disabled?"Fullscreen is unavailable in this browser or embedded view.":""};u(),document.addEventListener("fullscreenchange",u),n.addEventListener("close",()=>document.removeEventListener("fullscreenchange",u),{once:!0}),l.onclick=async()=>{try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch{c.textContent="Browser blocked fullscreen. Click the button or press Enter to try again."}};let h=r("guideSound"),f=r("musicVolume");f.value=Ls,f.onchange=()=>w0(f.value);let g=()=>{f.disabled=!i(),h.textContent=i()?"On":"Off",h.setAttribute("aria-pressed",String(i()))};g(),h.onclick=()=>{r("sound").click(),g()};let x=r("lookSpeed");x.value=String(e),x.onchange=()=>t(Number(x.value));let p=r("graphics");p.value=th(),p.onchange=()=>{try{Bt.setItem(Up,p.value),r("graphicsStatus").textContent=r("titleScreen")?"Applies when you start the game.":"Applies on reload."}catch{r("graphicsStatus").textContent="Storage unavailable."}}}var q1=["Straight","Slender","Broad","Tapered","Flared","Curved","Swept","Recurved","Arched","Crescent"],X1=["Plain","Swept","Downswept","Compact","Wide","Short","Hooked","Long","Upswept","Bow"],zp=["Chestnut","Russet","Teal","Ochre","Indigo","Flax","Olive","Black","Crimson","Blue"],$1=zp,Y1=["Plain","Rimmed","Twin rim","Engraved","Gilded","Stepped","Ridged","Inlaid","Ornate","Regal"],Op=Array.from({length:10},(n,e)=>e+2+" bands"),K1=zp,fS=["Compact","Short","Broad","Wide","Great","Twin","Twin short","Twin broad","Twin wide","Twin great"],pS=["Leaf","Broad leaf","Wide leaf","Great leaf","Slim leaf","Winged","Broad wing","Wide wing","Great wing","Slim wing"],mS=zp,gS=Array.from({length:10},(n,e)=>e+5+" flutes"),xS=[[q1,X1,$1,Y1],[fS,Op,K1],[pS,Op,mS],[q1,X1,$1,Y1],[gS,Op,K1]];function Pi(n,e,t){return xS[n]?.[e]?.[t-1]||""}var qn=["Rough","Common","Fine","Masterwork"],nh=[.65,1,1.4,2],vS=[12,30,70,10,50],ih=(n,e)=>vS[n]+(e-1)*15;var co=(n,e,t)=>Math.round([85,31,65,19,47][n]*(1+(e-1)*.65)*nh[t]),uc=(n,e)=>n<e?0:Math.min(3,1+Math.floor((n-e)/25));function uo(n,e,t=Math.random()){let i=uc(n,e);return{normal:i,q:Math.max(0,Math.min(3,i+(t<.1?-1:t>=.9?1:0))),target:e}}function Pr(n){return qn.map((e,t)=>n.filter(i=>i===t).length+" "+e).filter(e=>!e.startsWith("0 ")).join(" \xB7 ")}function Z1(n){return'<div class="assay"><b>'+n+'</b><div><i style="height:'+n/1.8+'%"></i><em style="bottom:'+n/1.8+'%"></em></div><small>Skill</small></div>'}function j1(n){return'<svg class="labour" viewBox="0 0 160 104" fill="#b4996c">'+(/Refining|Salvage|Charcoal/i.test(n)?'<path class="flame" fill="#dc5924" d="M37 75Q19 55 45 25Q39 47 55 49Q76 26 69 2Q113 29 105 52L124 30Q147 66 120 82Z"/><path class="flame" fill="#ffca59" d="M55 86Q42 58 69 45L70 64L89 31Q119 73 95 85Z"/><path d="M19 72H141L123 93H37Z"/><path fill="#473429" d="M27 76H133L129 81H31Z"/>':'<path d="M14 59H145Q132 73 106 74L99 85L119 94H40L59 85L52 73Q20 72 14 59"/><path fill="#ffac47" d="M34 53H115V59H34Z"/><g class="mallet"><path fill="#ac733a" d="M79 33H152V42H79Z"/><path d="M57 22H91V53H57Z"/><path fill="#f9de9c" d="M57 22H91V27H57Z"/></g><path class="flash" stroke="#ffbe47" stroke-width="3" d="M49 42L32 32M44 50L21 47M98 49L122 42"/>')+"</svg>"}function cn(n){return n.lots??=Array.from({length:11},()=>[]),[...n.stock,...n.shift?.goods||[0,0]].forEach((t,i)=>{let r=n.lots[i];for(r.length>t&&r.splice(0,r.length-t);r.length<t;)r.push(1)}),n.lots}function ho(n,e,t,i){cn(n)[e].fill(i,-t)}function rh(n,e,t,i){let r=cn(n)[e].slice(0,t);return Math.round(r.reduce((s,o)=>s+nh[o]*i,0))}var Wt=["Hardwood","Charcoal","Iron ore","Crude iron","Wrought iron","Iron","Steel","Fine steel","Thamaskene steel"],zt=["Sword","Axe","Polearm","Dagger","Mace"],Li=[["Blade","Guard","Grip","Pommel"],["Head","Shaft","Binding"],["Head","Shaft","Banner"],["Blade","Guard","Grip","Pommel"],["Crown","Shaft","Binding"]],yS=[1,2,3,4,5],ps=n=>(n-1)%5+1;function sh(n){for(;n.parts.length<Li.length;)n.parts.push(Li[n.parts.length].map(()=>[1]));return n.serial=Math.max(n.serial??0,...n.items.map(e=>e.id||0)),n.pending??=[],n}var J1=[[10,"Charcoal Burner","Extra charcoal each batch"],[25,"Steel Maker","Direct steel recipe with crude iron returned"],[50,"Journeyman","First mace designs available"],[75,"Curious Smith","Double discovery chance"],[100,"Thamaskene","Refine the highest grade"],[125,"Practical Refiner & Smelter","Half stamina for both tasks"]];function Q1(){return{pending:[],day:1,stamina:120,xp:0,end:2,stock:[8,0,5,0,0,0,0,0,0],practice:0,lootDay:0,helper:!1,assistant:!1,energy:100,helperXP:0,parts:Li.map(n=>n.map(()=>[1])),items:[{type:0,tier:2,name:"River watch relic"},{type:1,tier:2,name:"Abandoned axe"}],equipped:null,serial:0}}var hc=n=>25+n.end*25,Je=n=>Math.min(hc(n),Math.floor(n.xp/10)),oh=n=>2+Math.floor(Je(n)/15)-n.end,fo=n=>n.practice>0&&Je(n)>=5,po=n=>n.assistant?Math.floor(n.helperXP/10):Je(n),ah=n=>n.assistant?n.energy:n.stamina,fc=(n,e)=>po(n)>=125?e/2:e;function ms(n,e,t,i=!1,r=1/0){if(n.assistant&&!i)return n.energy<e?"":(n.energy-=e,n.helperXP+=t,"Mira +"+t+" XP");if(n.stamina<e)return"";let s=Math.max(0,Math.min(Math.min(hc(n),r)*10-n.xp,Math.round(t*.5*(1+n.end*.1))));return n.stamina-=e,n.xp+=s,s?"+"+s+" Smithing XP":Je(n)>=r?"Mastered \xB7 No XP":"Raise Endurance for more XP"}function pc(n){let e=po(n);return[[[0,2],[1,e>=10?4:3],0],[[2,1],[3,2],0],[[3,2],[4,2],0],[[4,2],[5,2],0],[[5,2],[6,2],10],[[6,2],[7,2],40],[[7,2],[8,2],100],[[5,1],[6,1],25]]}function ex(n,e){let[[t,i],[r,s],o]=pc(n)[e];if(po(n)<o||n.stock[t]<i||e&&!n.stock[1])return"";let a=ms(n,fc(n,10),10+e*2,!1,30+o);return a?(n.stock[t]-=i,n.stock[r]+=s,e&&n.stock[1]--,e===7&&n.stock[3]++,a+" \xB7 +"+s+" "+Wt[r]+(e===7?" \xB7 +1 Crude iron":"")):""}function mo(n,e){let[t]=n.items.splice(e,1);return(t===n.equipped||t.id&&t.id===n.equipped)&&(n.equipped=null),t}function tx(n,e){let t=n.items[e];if(!t||!n.stock[1])return"";let i=ms(n,fc(n,16),14+t.tier*4,!1,20+10*t.tier);if(!i)return"";mo(n,e),n.stock[1]--;let r=t.id?t.tier+3:Math.max(4,t.tier+2);n.stock[r]+=2,i+=" \xB7 +2 "+Wt[r];let s=n.parts[t.type];function o(){let a=s.flatMap((h,f)=>yS.map((g,x)=>[f,x+1]).filter(([,g])=>!h.includes(g)));if(!a.length)return"";let l=Math.min(...a.map(h=>h[1])),c=a.filter(h=>h[1]<=Math.max(l,t.tier)),[d,u]=c[Math.floor(Math.random()*c.length)];return s[d].push(u),s[d].sort()," \xB7 Learned "+Pi(t.type,d,u)+" "+zt[t.type]+" "+Li[t.type][d]}return t.tier>1&&(i+=o()),Math.random()<(po(n)>=75?.4:.2)&&(i+=o()),i}function Lr(n,e){let t=Math.max(...e.map(ps)),i=ih(n,t),[r,s,o,a=1]=e.map(l=>ps(l)+(l>5?.5:0));return{tier:t,d:i,mat:t+3,stats:[12+n*3+r*5,48+s*3+o-r,36+o*4+a,45+n*19+r*4+s,(1+(r+s+n)*.15).toFixed(2),28+a*3+o*2+s]}}var go=40;function nx(n,e,t,i,r){if(!Li[e]||!Number.isInteger(r)||r<1||r>5||n.pending.length)return!1;let{d:s,mat:o}=Lr(e,t);return!!i&&fo(n)&&Je(n)>=s&&n.stamina>=go*r&&n.stock[1]>=r&&n.stock[o]>=2*r&&t.length===Li[e].length&&t.every((a,l)=>Pi(e,l,a)&&n.parts[e][l].includes(ps(a)))}function ix(n,e,t,i,r){let{tier:s,stats:o}=Lr(n,e),a=qn[i],l=Math.min(1,[.88,.43,.14,.03][i]+(1-r)*.25),c=Math.round(co(n,s,i)*r);return{type:n,tier:s,name:a+" "+zt[n],quality:a,wear:l,value:c,stats:o,parts:[...e],...t}}function rx(n,e){return n.animate([{opacity:1},{opacity:0}],{duration:matchMedia("(prefers-reduced-motion: reduce)").matches?0:e,easing:"ease-in-out",fill:"forwards"}).finished}function sx(n,e,t){let i=document.createElement("div");i.id="titleScreen",i.innerHTML=`<div class="titleScene">
    <img src="textures/title.webp" fetchpriority="high" alt="By The Sword">
    <div id="titleActions" role="group" aria-label="Main menu">
      <button id="newGame">New Game</button>
      <button id="titleLoad">Load Game</button>
      <button id="titleSettings">Settings</button>
    </div>
  </div>`;let r=document.querySelectorAll("body > header, #shop, main, #atelier");r.forEach(p=>p.inert=!0),document.body.append(i);let s=document.getElementById("titleActions"),o=i.querySelector("img"),a=document.querySelector("dialog"),l=a.querySelector("article"),c=document.getElementById("newGame");c.focus({preventScroll:!0});let d=new AbortController,u={signal:d.signal,capture:!0},h=!1;document.addEventListener("fullscreenchange",()=>{h=!document.fullscreenElement},u),di();for(let p of["pointerdown","keydown","click"])document.addEventListener(p,di,u);window.addEventListener("pagehide",p=>{p.persisted||id()},u);async function f(p){if(!i.inert){i.inert=!0,i.setAttribute("aria-busy","true"),a.open&&a.close(),di(),h||G1();try{await rx(s,320),await Promise.all([e(p),o.decode().catch(()=>{})]),await rx(i,550)}catch(m){console.error(m),i.inert=!1,i.removeAttribute("aria-busy"),s.getAnimations().forEach(b=>b.cancel()),s.innerHTML='<p role="alert">Could not open the workshop. Check WebGL 2 and try again.</p><button>Reload</button>';let v=s.querySelector("button");v.onclick=()=>location.reload(),v.focus();return}d.abort(),l.replaceChildren(),i.remove(),r.forEach(m=>m.inert=!1),t()}}function g(p){if(!n||p===n)return f(p);l.className="titlePage",l.innerHTML=`<h2>${p?"Load game":"New game"}</h2>
      <p>This will replace your current autosave. Named saves will be kept.</p>
      <div class="row"><button id="cancelStart" autofocus>Cancel</button>
      <button id="confirmStart">${p?"Load Game":"New Game"}</button></div>`,document.getElementById("cancelStart").onclick=()=>a.close(),document.getElementById("confirmStart").onclick=()=>f(p),a.open||a.showModal(),document.getElementById("cancelStart").focus()}function x(){l.className="titlePage",l.innerHTML="<h2>Load game</h2>";function p(m,v,b){let y=document.createElement("button");y.textContent=m;let w=document.createElement("span");v.shop&&(w.textContent="Day "+v.shop.day+" \xB7 Smithing "+Je(v.shop)+" \xB7 "+v.silver+" silver"),b&&(w.textContent+=" \xB7 "+new Date(b).toLocaleString()),y.append(w),y.onclick=()=>g(v),l.append(y)}n&&p("Autosave",n);try{let m=JSON.parse(Bt.getItem(tl)||"[]");for(let v of m)v?.data?.shop&&p(v.name,v.data,v.date);l.querySelector("button")||l.insertAdjacentHTML("beforeend","<p>No saved games yet.</p>")}catch{l.insertAdjacentHTML("beforeend","<p>Save library unavailable.</p>")}a.showModal(),l.querySelector("button")?.focus()}c.onclick=()=>g(),document.getElementById("titleLoad").onclick=x,document.getElementById("titleSettings").onclick=()=>document.getElementById("help").click()}function ox(n,e,t="the others"){return e&&n>0?"I\u2019ll tell "+t+" what fine work you do. "+e:e||(n>0?"I\u2019ll tell "+t+" what fine work you do.":"")}var Rt=(n,e=0,t=1)=>Math.min(t,Math.max(e,n)),xo=(n,e,t)=>n+(e-n)*t,mc=n=>Rt(n)**2*(3-2*Rt(n)),dn=(n,e,t)=>mc((n-e)/(t-e)),Di=Math.PI,tr=Di/180,{sin:An,cos:Ur,hypot:vo,round:gs,abs:Ni,min:Fr,max:Ln,sqrt:Or}=Math,Nr=(n,e)=>n.map((t,i)=>t-e[i]),ka=(n,e)=>n.map((t,i)=>t+e[i]),Dr=(n,e)=>n.map(t=>t*e),Ca=(n,e)=>n[0]*e[0]+n[1]*e[1]+n[2]*e[2],Br=n=>Dr(n,1/(vo(...n)||1)),lh=(n,e)=>[n[1]*e[2]-n[2]*e[1],n[2]*e[0]-n[0]*e[2],n[0]*e[1]-n[1]*e[0]],Bi=(n,e,t)=>[1,0,0,n,0,1,0,e,0,0,1,t,0,0,0,1],xs=(n,e=n,t=n)=>[n,0,0,0,0,e,0,0,0,0,t,0,0,0,0,1];function Hp(n,e){let t=An(n*tr),i=Ur(n*tr),r=(e+1)%3,s=(e+2)%3,o=xs(1);return o[r*5]=o[s*5]=i,o[r*4+s]=-t,o[s*4+r]=t,o}var ch=n=>Hp(n,0),vs=n=>Hp(n,1),Ui=n=>Hp(n,2);function En(n,e){let t=[];for(let i=0;i<16;i+=4)for(let r=0;r<4;r++)t.push(n[i]*e[r]+n[i+1]*e[r+4]+n[i+2]*e[r+8]+n[i+3]*e[r+12]);return t}var zr=(...n)=>n.reduce(En),Dn=(n,e=0,t=0,i=0)=>[0,4,8].map(r=>n[r]*e+n[r+1]*t+n[r+2]*i+n[r+3]);function gc(n,e){let t=Nr(e,n),i=Br(lh([0,1,0],t)),r=lh(Br(t),i);return[i[0],r[0],t[0],n[0],i[1],r[1],t[1],n[1],i[2],r[2],t[2],n[2],0,0,0,1]}function Gp(n,e,t,i,r){let s=Nr(e,n),o=Ln(.003,vo(...s)),a=Br(s),l=Br(Nr(t,Dr(a,Ca(a,t)))),c=(o*o+i*i-r*r)/(2*o);return ka(ka(n,Dr(a,c)),Dr(l,Or(Ln(4e-4,i*i-c*c))))}function ax(n,e){let t=Br(Nr(n,e)),i=Br(lh([0,0,1],t)),r=lh(t,i);return[...i,-Ca(i,n),...r,-Ca(r,n),...t,-Ca(t,n),0,0,0,1]}function lx(n,e,t){let i=2*vo(...Nr(e,t))/n;return En([i,0,0,0,0,i*16/9,0,0,0,0,-1.002,-.1001,0,0,-1,0],ax(e,t))}function xc(n,e,t,i){let r=Dn(n,e,t,i),s=n[12]*e+n[13]*t+n[14]*i+n[15];return[.5+.5*r[0]/s,.5-.5*r[1]/s,r[2]/s]}var yo=Br([-.7,.76,1]),cx=En(xs(.338,.336,-.123),ax(Dr(yo,5),[0,0,0]));var uh=["Counterattack","Long reach","Break guard","Quick changes"],TE=[["Sir Aldred","Will Fen",0,1,1,1,0,2,73,62,"A six-flanged head on an ash haft, with a leather grip. I need enough weight up front to knock a buckler aside.","Edwin, his squire",1],["Sir Hugh","Sir Beran",0,0,0,0,0,0,39,81,"A blunted blade, a straight guard and a wheel pommel. I want to strike back before Beran can get his shield up.","The marshal",2],["Adam Cooper","Hugh the Red",2,1,2,0,1,1,55,49,"A long blade with a straight guard and a leather grip. If trouble finds me on my walk home, I want to keep it at arm\u2019s length.","A watchman",3],["Wat Miller","Sir Reynold",1,0,1,0,1,3,71,68,"A light sword with a wheel pommel and a short grip. I\u2019ll show him a high cut, then go under his shield.","His brother Ned",4],["Sir Tobin","Sir Martin",0,0,0,0,0,3,76,69,"A blunt tournament blade with a wheel pommel and a straight guard. I need to change direction in the middle of a cut.","The marshal",5],["Simon the Carter","Ralph Ward",2,2,2,1,0,0,51,54,"An ash haft with a small flanged head and a leather grip. I need to swing back quickly after a block.","The innkeeper",6],["Ned Clay","Robert Pike",1,2,1,1,0,2,59,59,"Six iron flanges and a stout ash haft. I need to hit hard enough to put his guard out of the way.","A woodcutter",7],["Sir Oswin","Sir Giles",0,0,0,0,0,1,68,67,"A long, rebated blade with a straight crossguard and a wheel pommel. I want to reach his sword arm from a step away.","The marshal",0]].map(([n,e,t,i,r,s,o,a,l,c,d,u,h])=>({name:n,opp:e,role:t,foe:i,set:r,mace:s,other:o,request:a,skill:l,rival:c,quote:d,witness:u,next:h}));function Vp(n,[e,t,i]){let r=i/100+(n?0:.074),s=(e-(n?10:0))/100;return Number((t*(r**2+(n?.17:.092)*s**2)).toFixed(3))}var dx=[[[77,1.1,8],[91,1.25,11],[83,1.44,15],[76,1.04,7]],[[60,1.05,24],[73,1.21,31],[67,1.36,33],[57,.97,22]]].map((n,e)=>n.map(t=>[...t,Vp(e,t)])),bS=["Blade length","Mass","Balance","Inertia"],_S=["cm","kg","cm","kg\xB7m\xB2"],ux=[0,2,0,3],hx=[1,.01,1,.001];var Ia=(n,e=0)=>Number(n.toFixed(e)),Hr=(n,e)=>n.toFixed(ux[e])+" "+_S[e];var fx=(n,e)=>e===0?n.mace?"Overall length":"Blade length":bS[e];function dh(n,e){let[t,i,r]=e,s=n?i*(.31*((t-10)/100)**2+.36*(r/100)**2+.016):i*(.105*(t/100)**2+.012+.26*(r/100-.075));return[n?[53,76]:[68,94],n?[.88,1.6]:[.94,1.58],n?[18,38]:[6,18],[Ia(s*.68,3),Ia(s*1.4,3)]]}function px(n,e){let t=e.map((i,r)=>Ia(Rt(i,...dh(n,e)[r]),ux[r]));return t[3]=Rt(t[3],...dh(n,t)[3]),t}function hh(n,e,t){return{role:n,mace:e,p:t,arm:e?t[0]/100-.11:t[0]/100+.074}}function Pa(n,[e,t,i,r],s=100){let o=gs(174+162*Or(r/(n?.116:.086))+47*(t-1.1)+2.8*(i-(n?24:8))+.72*(100-s)),a=t*Or(i/(n?31:12))*(.78+.0022*s),l=e-(n?68:86),c=o<=(n?383:372),d=a>=(n?1.23:1.36),u=l>=0,h=o<=(n?349:339);return{recovery:o,force:a,reach:l,nimble:c,heavy:d,long:u,quick:h}}var vc=n=>n===0||n===4,Gr=(n,e)=>({intent:e,values:[...dx[+(n===4)][e]]});function mx(n){if(n===1)return{...Gr(0,0),parts:[1,1,1,1]};if(n===2)return{...Gr(0,1),parts:[1,6,6,6]}}var fh=(n,[e,t])=>Math.max(e,Math.min(n,t));function La(n,e,t){let i=n===4,r=dh(i,t),[s,,,o]=e;i?s>5&&(r[1][0]=1.02):(s>=6&&(r[0][1]-=3),[3,4,8,9].includes(s)&&(r[1][0]=1.12),s===2&&(r[1][1]=1.31),o>=6&&(r[2][1]-=2));let a=t[2]/100+(i?0:.074);return r[3][0]=Math.max(r[3][0],Math.ceil(1e3*t[1]*a**2)/1e3),r}function Vr(n,e,t){let i=px(n===4,t.values),r=La(n,e,i);for(let s=0;s<3;s++)i[s]=fh(i[s],r[s]);return i[3]=fh(Vp(n===4,i),La(n,e,i)[3]),{intent:t.intent,values:i}}function yc(n,e,t,i){let r=n===4,o=(i.reasons.includes("tip-overworked")?1:-1)*(1-i.score/100)*(r?3:e[0]>=6?7:9);return Math.round(fh(t.values[0]+o,La(n,e,t.values)[0]))}function ph(n){return n>=90?"Sound temper":n>=75?"Soft temper":"Weak temper"}function mh(n,e,t,i,{hammer:r,quench:s,grind:o}){let a=n===4,[l,c,d,u]=i.values,h=yc(n,e,i,r),f=h/l,g=a?0:.074,x=c,p=c*(d/100*f+g),m=u*f**2,v=(a?.06:.05)*(1-.05*(t-4));for(let[w,E]of(o.stockLeft??[]).entries()){let M=g+h/100*(a?[.6,.74,.84]:[.16,.48,.83])[w],R=E*v;x+=R,p+=R*M,m+=R*M**2}let b=[h,Ia(x,2),Math.round((p/x-g)*100),Ia(m,3)],y=Vr(n,e,{...i,values:b}).values;return y[3]=fh(b[3],La(n,e,y)[3]),{values:y,temper:s.score}}function pi(n){let e=t=>Array.isArray(t)&&t.length===4&&[94,1.6,38,1].every((i,r)=>Number.isFinite(t[r])&&t[r]>0&&t[r]<=i);return vc(n?.type)&&e(n.plan?.values)&&e(n.finished?.values)&&Number.isInteger(n.plan.intent)&&n.plan.intent>=0&&n.plan.intent<4&&Number.isFinite(n.finished.temper)&&n.finished.temper>=0&&n.finished.temper<=100}function gx(n,e){if(!n||e.type!==0||!pi(e))return;let t=Pa(!1,e.finished.values);return{parts:n.parts.every((i,r)=>i===e.parts?.[r]),style:n.intent===0?t.nimble:t.long}}function Wp(n,e){let t=Gr(n,e.intent),i=e.values.some((r,s)=>r!==t.values[s]);return uh[e.intent]+(i?" \xB7 Custom":"")}var xx=n=>[0,1,2,3].map(e=>fx({mace:n===4},e)),vx=n=>n.parts.map((e,t)=>Pi(0,t,e)).join(" \xB7 ");function yx(n,e,t){return`<button id="designSpecs" aria-haspopup="dialog">
    <span>Design specs</span><b>${Wp(n,e)} \u203A</b>
    <span>${e.values.map(Hr).join("  \xB7  ")}</span></button>`+(t?`<div class="preferred">\u25C6 Requested \xB7 ${vx(t)}</div>`:"")}function bx(n,e,t,i,r){let s=Vr(n,e,t),o=n===4,a=document.createElement("dialog");a.id="specSheet",a.setAttribute("aria-labelledby","specTitle"),a.innerHTML=`<small>${o?"Mace":"Sword"} \xB7 Forge</small>
    <h2 id="specTitle">Design specs</h2>
    ${i?`<div class="specNeed"><strong>Requested \xB7 ${uh[i.intent]}</strong>
      <div>${vx(i)}</div>
      ${i.intent===0?"Return quickly after a block.":"Keep the attacker at a distance."}
      Match the parts and handling for a referral.</div>`:""}
    <div class="specPresets">${uh.map((u,h)=>`<button data-preset="${h}">${u}</button>`).join("")}</div>
    <div class="specHeading"><strong id="draftName"></strong><span>My plan</span>${i?"<span>Target</span>":""}</div>
    ${xx(n).slice(0,3).map((u,h)=>`<label for="spec${h}"><span>${u}</span><output for="spec${h}"></output>
      ${i?`<span>${Hr(i.values[h],h)}</span>`:""}
      <input id="spec${h}" type="range" step="${hx[h]}" aria-label="${u}"></label>`).join("")}
    <div class="specHeading"><span>Inertia \xB7 calculated</span><output id="specInertia" for="spec0 spec1 spec2"></output>
      ${i?`<span>${Hr(i.values[3],3)}</span>`:""}</div>
    <div class="specFoot">Balance from the ${o?"hand":"guard"} \xB7 Rotational inertia about the hand</div>
    <div id="specHint" role="status"></div>
    <div class="row"><button id="cancelSpecs">Cancel</button><button id="applySpecs" class="primary">Use plan</button></div>`;let l=Array.from(a.querySelectorAll("input")),c=Array.from(a.querySelectorAll("[data-preset]"));function d(){let u=La(n,e,s.values);c.forEach((f,g)=>f.setAttribute("aria-pressed",String(g===s.intent))),a.querySelector("#draftName").textContent=Wp(n,s),l.forEach((f,g)=>{let[x,p]=u[g];f.min=String(x),f.max=String(p),f.value=String(s.values[g]),f.setAttribute("aria-valuetext",Hr(s.values[g],g)),f.parentElement.querySelector("output").textContent=Hr(s.values[g],g)}),a.querySelector("#specInertia").textContent=Hr(s.values[3],3);let h=Pa(o,s.values);a.querySelector("#specHint").textContent=[h.nimble?"Quick return after a block.":"Slow to return. Shorten the weapon or bring the balance closer.",h.long?"Long enough to fight at a distance.":"Add length to keep an opponent farther away.",h.heavy?"Weight up front helps move a shield.":"More weight up front helps move a shield.",h.quick?"Light enough to turn mid-cut.":"A lighter tip makes a change of direction easier."][s.intent]}c.forEach((u,h)=>u.onclick=()=>{a.dataset.presetChosen="true",s=Vr(n,e,Gr(n,h)),d()}),l.forEach((u,h)=>u.oninput=()=>{s.values[h]=u.valueAsNumber,s=Vr(n,e,s),d()}),a.querySelector("#cancelSpecs").onclick=()=>a.close(),a.querySelector("#applySpecs").onclick=()=>{a.close(),r(s)},a.onclose=()=>a.remove(),d(),document.body.append(a),a.showModal(),c[t.intent].focus({preventScroll:!0})}function Da(n){if(!pi(n))return"";let{type:e,plan:t,finished:i}=n,[r,s,,o]=i.values,a=[];return r!==t.values[0]&&a.push(r<t.values[0]?"The draw fell short.":"The tip drew out farther."),s!==t.values[1]?a.push(s>t.values[1]?"Grinding left extra metal.":"Grinding took off extra metal."):r===t.values[0]&&o!==t.values[3]&&a.push("Grinding shifted the weight."),a.push(ph(i.temper)+"."),`<div class="measurements"><strong>${Wp(e,t)}</strong>
    <table><thead><tr><th>Measure</th><th>Planned</th><th>Finished</th></tr></thead>
    <tbody>${xx(e).map((l,c)=>`<tr><th>${l}</th><td>${Hr(t.values[c],c)}</td><td${i.values[c]!==t.values[c]?' class="changed"':""}>${Hr(i.values[c],c)}</td></tr>`).join("")}</tbody></table>
    <div>${a.join(" ")}</div></div>`}var Ba=[[[10,22],[38,32],[50,49],[62,32],[90,22],[64,55],[50,81],[36,55],[10,22]],[[50,9],[60,40],[88,50],[60,60],[50,91],[40,60],[12,50],[40,40],[50,9]],[[19,77],[19,41],[35,55],[50,17],[65,55],[81,41],[81,77],[19,77]],[[12,70],[34,31],[45,50],[58,19],[88,70],[12,70]]],vh={value:0},_o=["Swallow","North Star","Crown","Peaks","Oak","Lightning","Crescent","Fox","Hourglass","Sun","Sail","Kite","Heart","Fir","Rune","Lotus"];Ba.push(...["50,90 50,61 20,45 12,23 40,34 50,9 60,34 88,23 80,45 50,61 50,90","61,9 17,56 44,56 34,91 83,39 55,39 61,9","68,11 39,14 18,34 16,62 35,84 60,88 82,72 56,73 38,53 44,29 68,11","10,14 43,33 57,33 90,14 79,61 50,89 21,61 10,14","19,15 81,15 19,85 81,85 19,15","50,8 62,27 84,25 74,47 91,65 64,67 50,91 36,67 9,65 26,47 16,25 38,27 50,8","47,11 47,63 13,65 26,83 73,83 88,65 60,63 47,11","50,8 84,39 50,90 16,39 50,8 50,90","50,87 11,45 18,21 37,17 50,32 63,17 82,21 89,45 50,87","50,9 23,45 36,45 13,76 44,76 50,92 56,76 87,76 64,45 77,45 50,9","23,86 23,16 79,50 23,86 79,16 79,86","50,83 18,66 10,32 36,48 50,12 64,48 90,32 82,66 50,83"].map(n=>n.split(" ").map(e=>e.split(",").map(Number))));function wS(){let n=document.createElement("canvas");n.width=n.height=1024;let e=n.getContext("2d"),t=e.createImageData(1024,1024),i=77;function r(){return i=i*16807%2147483647,i/2147483647}for(let o=0;o<t.data.length;o+=4){let a=80+r()*96;t.data.set([a,a,a,255],o)}e.putImageData(t,0,0);for(let o=0;o<22e3;o++){let a=r()*1024,l=r()*1024;e.strokeStyle=r()>.5?"#0005":"#fff6",e.lineWidth=.3+r()*.9,e.beginPath(),e.moveTo(a,l),e.lineTo(a+r()**4*160,l+(r()-.5)*(o<2e4?3:68)),e.stroke()}let s=new jn(n);return s.wrapS=s.wrapT=jt,s.anisotropy=4,s}var Ex={value:wS()},Rx={value:0};function Wr(n,e=0){return new Jt({side:Pt,uniforms:{age:Rx,tint:{value:new qe(n)},sun:vh,mode:{value:e},wear:Ex},vertexShader:`varying vec3 n,p;void main(){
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
}`})}var mi=Wr(12237238),Na=Wr(16052713),MS=Wr(4407364),yh=Wr(2631207,1),gi=Wr(12699598),bs=Wr(16119284),SS=Wr(5657684),kt=new _t;function _s(n,e,t=0,i=0,r=0){let s=new it(n,e);return s.position.set(t,i,r),kt.add(s),s}function TS(n,e,t){_s(new $l(new $i(n.map(i=>new z(...i))),n.length*5,e,7,!1),t)}function Cx(n,e,t,i,r,s){_s(new xn(i,r,9,52),s,n,e,t)}function AS(n,e,t,i,r,s,o){_s(new Gn(1,32,16),o,n,e,t).scale.set(i,r,s)}var qp=[[-2.39,1],[-1.55,.97],[3.58,.62],[4.34,.43],[5,0]],_x=[[-.32,0],[-.254,.056],[-.084,.091],[-.062,.068],[.062,.068],[.084,.091],[.254,.056],[.32,0]];function Xp(n){let e=new dt,t=[];for(let i=2;i<n.length;i+=2)t.push(i-2,i,i-1,i-1,i,i+1);return e.setAttribute("position",new We(n.flat(),3)),e.setIndex(t),e.computeVertexNormals(),e}var Yp=[];for(let n of[-1,1])for(let e=0;e<7;e++)Yp.push(_s(new dt,[bs,gi,bs,SS,bs,gi,bs][e]));var wx=0;function kx(n,e=!1){let t=e?-n:n;if(t===wx)return;let i=[1,.72,1.16,1.32,.93,1,.87,1.13,1.25,1.07][n-1],r=[0,0,0,0,-.23,.5,1.19,-.54,.89,1.57][n-1],s=[0,-.08,.25,-.4,.73,.06,.4,.02,-.18,.6][n-1],o=r?Array.from({length:97},(a,l)=>{let c=l/96;return[-2.39+7.39*c,1-.34*c-.18*c*c-.48*c**10]}):e?[qp[0],[-2.02,1-.03*.37/.84],...qp.slice(1)]:qp;Yp.forEach((a,l)=>{let c=l%7,d=l<7?-1:1,u=[],h=[];for(let[f,g]of o){let x=(f+2.39)/7.39,p=r*(n===8?x*x*(4*x-3):x*x),m=g*(i+s*x*x),v=e?an.lerp(Math.min(.48,m),m,an.smoothstep(f,-2.39,-2.02)):m;for(let[b,y]of[_x[c],_x[c+1]])u.push([f,p+b*v,y*d*g]),h.push((.32-Math.abs(b))*v,0)}if(a.geometry.dispose(),r)a.geometry=Xp(u);else{let f=Xp(u);f.setAttribute("uv",new We(h,2)),a.geometry=f.toNonIndexed(),a.geometry.computeVertexNormals(),f.dispose()}r&&a.geometry.setAttribute("uv",new We(h,2))}),wx=t}bs.vertexShader=`varying float margin;
`+bs.vertexShader.replace("n=normalMatrix","margin=uv.x;n=normalMatrix");bs.fragmentShader=`varying float margin;
`+bs.fragmentShader.replace("vec3 N=",`
 float notch=max(0.,1.-abs(fract(p.x*1.51+sign(p.y)*.29)-.5)*13.);
 if(age>0. && margin<age*notch*(.038+.017*sin(12.*p.x)+.008*sin(p.x*620.)))discard;
 vec3 N=`);kx(1);var Mx=kt.children.length;function Kp(n,e,t=0,i=0,r=!1){let s=new wr(n.map(([a,l])=>new be(l,a)),80),o=_s(s,e,t,0,i);r?o.rotation.x=Math.PI/2:o.rotation.z=-Math.PI/2}Kp([[-4.55,0],[-4.52,.17],[-4.27,.157],[-3.5,.177],[-2.55,.195]],yh);var Ix=[];for(let n=0;n<=880;n++){let e=n/880,t=-4.4+e*1.87,i=e*Math.PI*28;for(let r=0;r<=10;r++){let s=r/10,o=.156+.038*e+.015*Math.sin(s*Math.PI)+.003*Math.sin(i*3.7);Ix.push(t+s*.135,o*Math.cos(i),o*Math.sin(i))}}function Px(n,e,t){let i=new dt,r=[];for(let s=e;s<n.length/3;s++)s%e&&r.push(s-e-1,s-1,s,s-e-1,s,s-e);i.setAttribute("position",new We(n,3)),i.setIndex(r),i.computeVertexNormals(),_s(i,t)}Px(Ix,11,yh);for(let n of[-4.395,-2.536])Kp([[-.12,0],[-.12,.213],[-.09,.23],[-.074,.228],[-.068,.211],[.064,.205],[.079,.22],[.09,.22],[.105,.196],[.105,0]],mi,n);var _c=kt.children.length,Lx=n=>-2.37+.205*n*n,Dx=n=>.096+.134*Math.exp(-n*n*3.1)+.038*Math.pow(n/1.58,12),Nx=[];for(let n=-90;n<=90;n++){let e=n*1.58/90,t=Dx(e),i=Math.min(1,(90-Math.abs(n))*.46);for(let r=0;r<=48;r++){let s=r*Math.PI/24,o=a=>Math.sign(a)*Math.pow(Math.abs(a),.52);Nx.push(Lx(e)+t*o(Math.cos(s))*i,e,(t*.62+.048)*o(Math.sin(s))*i)}}Px(Nx,49,mi);for(let n of[-1,1])for(let e of[-1,1])for(let t=0;t<14;t++){let i=(.41+t*.078)*e,r=[[0,-.028],[.041,0],[0,.028],[-.041,0],[0,-.028]].map(([s,o])=>[Lx(i+o)+s,i+o,n*(Dx(i+o)*.62+.048)]);TS(r,.005,MS)}var gh=kt.children.length;Kp([[-.23,0],[-.225,.21],[-.203,.255],[-.13,.308],[0,.331],[.13,.308],[.203,.255],[.225,.21],[.23,0]],mi,-4.7,0,!0);var xh=document.createElement("canvas");xh.width=xh.height=512;var Zp=new jn(xh);Zp.colorSpace=ft;for(let n of[-1,1]){Cx(-4.7,0,.22*n,.219,.013,Na);let e=_s(new zl(.209,64),new gt({map:Zp}),-4.7,0,.232*n);e.rotation.y=n===1?0:Math.PI,e.rotation.z=.53*n}var ys=kt.children.slice(),bo=Wr(14854744),$p=Wr(7480350,1),Sx=[4796715,7877920,2380881,6768164,2564931,9998715,3423520,1512992,8789518,2245490],Tx=[12237238,12168345,8754327,11769188,14140052,9997175,12284997,5266037,13530691,16766838],ES=[12699598,8557973,10597052,14073751,15127978,10002343,12100488,5658743,13538424,14343405],Ax=ys[_c].geometry.attributes.position.array.slice(),bh=-2.39,Bx=.82/(5-bh);function Ua(n,e,t="",i=0,r=[1,1,1,1],s=0,o){Rx.value=i;let[a,l,c,d=1]=r,u=s===3,h=!s||u;for(;kt.children.length>ys.length;){let p=kt.children.at(-1);kt.remove(p),p.geometry.dispose()}for(let[p,m]of ys.entries())m.visible=h,m.userData.slot=p<Mx?0:p<_c?2:p<gh?1:3;if(yh.uniforms.tint.value.set(Sx[(h?c:l)-1]),mi.uniforms.tint.value.set(Tx[l-1]),bo.uniforms.tint.value.set(Tx[(h?d:c)-1]),$p.uniforms.tint.value.set(Sx[c-1]),h){let p=u?-1.36:0;kx(a,u);let m=!u&&o?o[0]/82:1,v=!u&&o?an.clamp(Math.sqrt(o[1]/1.2/m),.84,1.16):1;for(let I of Yp)I.scale.set(u?.81:m,u?1.36:v,v),I.position.x=u?.93:bh*(1-m);let b=[1,.35,-.6,1.2,.75,0,-1,.55,1.43,-.4][l-1],y=ys[_c],w=y.geometry.attributes.position;for(let I=0;I<w.count;I++){let N=Ax[I*3+1];w.setX(I,Ax[I*3]+.205*N*N*(b-1))}w.needsUpdate=!0,y.geometry.computeVertexNormals(),y.geometry.computeBoundingSphere();for(let I of ys.slice(_c,gh))I.visible=I===y||l===1,I.position.x=-p,I.scale.y=(u?.67:1)*[1,.88,1.1,.85,1.12,.78,.91,1.13,.93,1.03][l-1];let E=-4.395+(u?1:0),M=-2.665-p,R=(M-E)/(-2.395+4.395),[A,_,T,P]=ys.slice(Mx,_c);A.scale.y=R,_.scale.x=R,A.position.x=_.position.x=E+4.395*R,T.position.x=E,P.position.x=M;for(let I of ys.slice(gh))I.position.x=u?-3.7:-4.7,I.scale.y=.94+d*.06,I.material=I===ys[gh]?bo:I.material;for(let I=1;I<=c%4;I++){let N=(M+E)/2+(I-(c%4+1)/2)*.28;Cx(N,0,0,.2,.018,Na),kt.children.at(-1).rotation.y=1.57,kt.children.at(-1).userData.slot=2}if(l>1)for(let I of[-1,1])AS(-2.37+.51*b-p,I*y.scale.y*1.56,0,.15,.13,.14,bo),kt.children.at(-1).userData.slot=1}else RS(s,a,l,c);gi.uniforms.tint.value.set([ES[a-1],6583689,11971220][n]),gi.uniforms.mode.value=[0,2,3][n];let f=xh.getContext("2d");f.drawImage(Ex.value.image,0,0,512,512);let g=f.createLinearGradient(0,0,300,510);g.addColorStop(0,"#09090bed"),g.addColorStop(.47,"#413c36e0"),g.addColorStop(1,"#100f0ef2"),f.fillStyle=g,f.fillRect(0,0,512,512),f.save(),f.beginPath(),f.arc(256,256,235,0,7),f.strokeStyle="#a39680",f.lineWidth=3,f.stroke();for(let p=1;p<r[3];p++)f.beginPath(),f.arc(256,256,235-p*6,0,7),f.stroke();f.translate(256,t?193:256);let x=t?3.24:4.48;f.scale(x,x),f.beginPath(),Ba[e].forEach(([p,m])=>f.lineTo(p-50,m-50)),f.shadowColor="#000",f.shadowOffsetY=5,f.shadowBlur=4,f.lineJoin="round",f.strokeStyle="#e4d6bf",f.lineWidth=4,f.stroke(),f.fillStyle="#eee2cc",f.font="bold 31px Georgia,serif",f.textAlign="center",f.fillText(t,0,61,87),f.restore(),Zp.needsUpdate=!0}_o.push("Delta","Lozenge","Gate");Ba.push([[50,15],[86,79],[14,79],[50,15]],[[50,9],[81,50],[50,91],[19,50],[50,9]],[[18,80],[18,25],[82,25],[82,80],[18,80]]);function RS(n,e,t,i){let r=n===2,s=r?2.24:3.94;function o(f,g,x,p,m,v=0){let b=_s(f,g,x,p,v);return b.userData.slot=m,b}function a(f,g,x,p,m=1){let v=o(new Sn(g,g,x,32),p,f,0,m);return v.rotation.z=1.571,v}function l(f,g,x,p,m=0,v=0){return o(new Js(x,1),p,f,g,m,v)}function c(f,g,x,p=0){let m=new hs(f.map(([v,b])=>new be(v,b)));return o(new Xl(m,{depth:.024,bevelThickness:.008,bevelSize:.008,bevelSegments:3}),g,0,0,x,p-.012)}let d=(r?.117:.17)+.012*(t%4);a((s-4.82)/2,d,s+4.82,yh),a(-4.79,d+.055,.27,mi);for(let f=0;f<t+1;f++)a(-4.38+f*.29,d+.018,.056,mi);for(let f of[-1.76,s-.18])a(f,d+.065,.21,mi);function u(f,g,x,p=0){let m=Array.from({length:65},(v,b)=>f(b/64));for(let v of[-1,1])for(let b=0;b<x.length;b++){let y=[];for(let[w,E,M,R,A]of m)for(let[_,T]of[g[b],g[b+1]])y.push([w+(M-w)*_,E+(R-E)*_,v*A*T]);o(Xp(y),x[b],0,0,0).rotation.x=p}}function h(f,g,x,p,m){let v=1-m;return f*v**3+3*g*v*v*m+3*x*v*m*m+p*m**3}if(r){let f=.35+e%5*.08;for(let x of[-1,1])u(p=>{let m=2.08+2.81*p,v=Math.sin(Math.PI*p**.72);return[m,0,m,x*f*v,.15*(1-p**2)]},[[0,1],[.15,.73],[.8,.36],[1,0]],[mi,gi,Na]),e>5&&u(p=>{let m=2.08+.69*p;return[m,0,m-.24*(1-p),x*(.94-.71*p**.55),.084*Math.sin(Math.PI*p)]},[[0,0],[.45,1],[.87,.43],[1,0]],[gi,gi,Na]);a(2.13,d+.086,.19,mi,0);let g=.86+.13*i;c([[1.95,-.1],[1.19,-.1],[1.13,-g],[1.51,-g+.34],[1.94,-g-.06]],$p,2),l(1.56,-.57,.18,bo,2,.02)}else{for(let f=0;f<7+i;f++){let g=a(-1.39+f*.165,d+.035,.149,$p,2);g.rotation.z+=.07}for(let f of[-1.52,-1.39+(7+i)*.165])a(f,d+.07,.1,bo,2);if(n===1){let f=1.1+.14*((e-1)%5);for(let g of e>5?[1,-1]:[1])u(x=>{let p=Math.abs(2*x-1),m=x<.5?1.54:1.34,v=x<.5?f-.35:f-.09,b=3.61+Math.sign(x-.5)*h(0,.89,.21,m,p),y=.05+(v-.05)*p*p*(3-2*p),w=h(2.07,2.81,4.24,4.95,x),E=h(f-.35,f+.46,f+.48,f-.09,x);return[b,y*g,w,E*g,.135*Math.sin(Math.PI*x)]},[[0,0],[.08,1],[.78,.44],[.81,.47],[1,0]],[gi,gi,mi,Na]);a(3.61,d+.057,1.12,mi,0);for(let g of[-1,1])l(3.61,0,.128,bo,0,g*(d+.037)).scale.z=.53}else{l(3.46,0,.7,gi).scale.x=1.53;for(let f=0;f<e+4;f++)u(g=>{let x=2.38+2.16*g,p=Math.sin(Math.PI*g);return[x,.12,x,.12+(e>5?1.17:.92)*p**.58,.1*p]},[[0,0],[.43,1],[.89,.66],[1,0]],[gi,f%2?gi:mi,Na],f*Math.PI*2/(e+4));l(4.59,0,.32,bo)}}}var bc=new Map;function Ux(n,e,t,i=-1){let r=i===-2,s=r?t.plan?.values:pi(t)?t.finished.values:void 0,o=JSON.stringify([t.type,t.parts,t.wear,t.m,t.initials,t.f,i,s]);if(bc.has(o))return bc.get(o);Ua(t.f||0,t.m??16,t.initials,t.wear||0,r?t.parts.map(y=>y||1):t.parts,t.type,s),kt.position.set(0,0,0),kt.scale.setScalar(1),kt.rotation.set(r?0:.18,0,i<0?-.48:i===1&&[0,3].includes(t.type)?1.28:-.28,"ZYX"),kt.updateMatrixWorld(!0);let a=new mn;for(let y of kt.children)i>=0&&y.userData.slot!==i&&(y.visible=!1),y.visible&&a.expandByObject(y),r&&!t.parts[y.userData.slot]&&(y.visible=!1);let l=a.getCenter(new z),c=a.getSize(new z),d=r?1280:224,u=r?720:128,h=Math.max(c.x/d,c.y/u)*.59,f=new Qn(-d*h,d*h,u*h,-u*h,.1,120);f.position.set(l.x,l.y,50);let g=new On(d,u,{samples:2});g.texture.colorSpace=ft;let x=new Uint8Array(d*u*4);n.setRenderTarget(g),n.render(e,f),n.readRenderTargetPixels(g,0,0,d,u,x),n.setRenderTarget(null),g.dispose();let p=document.createElement("canvas");p.width=d,p.height=u;let m=p.getContext("2d"),v=m.createImageData(d,u);for(let y=0;y<u;y++)v.data.set(x.subarray(y*d*4,(y+1)*d*4),(u-y-1)*d*4);if(r)for(let y=0;y<v.data.length;y+=4)v.data[y]=228,v.data[y+1]=201,v.data[y+2]=148;m.putImageData(v,0,0);let b=p.toDataURL();return bc.size>260&&bc.clear(),bc.set(o,b),b}function Fx(n,e,t=n?-8:3){let i=e.values,{recovery:r,nimble:s,heavy:o,quick:a,long:l,reach:c}=Pa(!1,i),d=n?(372-r)/3:c*2,u=t+Math.max(-12,Math.min(12,d))>=0,f=(n?s:l)?n?"counter":"reach":o?"break":a?"feint":l?"reach":"counter",g={men:[{...hh(0,!1,i),custom:!0},n?hh(0,!1,[86,1.24,11,.132]):hh(1,!0,[65,1.23,29,.189])],set:n?0:1,recovery:r,win:u,tech:u?f:n?"feint":"break"},x=n?u?"My brother struck back before Beran could raise his shield.":s?"The sword was quick. My brother fell for Beran\u2019s feint.":"My brother was still bringing the blade round when Beran scored.":u?{reach:"My patrolman kept the rebel at the end of his blade.",counter:"My patrolman had to step in close and counter.",break:"My patrolman stepped in and knocked the shield aside.",feint:"My patrolman slipped a low cut under the shield."}[f]:"I saw the rebel break our patrolman\u2019s guard. He fell in the wood.",p=n?u?"Your blade came straight back after the block. I caught Beran before he could raise his shield.":s?"Your blade came back quickly. I fell for Beran\u2019s feint and left my leg open.":"I was still bringing the blade round when Beran scored. I need a quicker return after a block.":void 0,m=[(s?"Quick return":"Slow return")+" \xB7 "+(r/1e3).toFixed(2)+" s",(l?"Kept distance":"Fought close")+" \xB7 "+i[0]+" cm",o?"Enough weight to move a shield":"Light against a shield",a?"Easy to change direction":"Slow to change direction",e.temper>=90?"Edge held":e.temper>=75?"Edge dulled":"Edge nicked"];return{film:g,action:x,fighter:p,observations:m}}function Ox(n){return n.trim().split(`
`).map(e=>e.split(" ").filter(Boolean).map((t,i)=>Number(t)/(i===0?1e3:[1,2,6,7,8,11,12,13].includes(i)?100:1)))}var zx=Ox(`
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
`),Hx=Ox(`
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
`),Gx=[[[-.867,[[.035,.247,-.538],[.906,1.115,-1.07],[1.294,1.518,-.572],[1.66,1.895,-.221],[2.168,2.31,-.191],[2.554,2.744,.078],[3.472,3.707,-.154]]],[-1.389,[[.353,.53,-1.187],[.741,.94,-1.614],[1.201,1.354,-1.365],[1.524,1.755,-.997],[2.009,2.208,-.882],[2.885,3.212,-.689]]]],[[-.61,[[.48,.698,-.41],[.914,1.089,-.245],[1.332,1.501,-.323],[1.671,1.856,-.263],[2.048,2.246,-.734],[2.487,2.683,-.882]]],[-1.184,[[.311,.473,-1.277],[.774,.981,-.851],[1.211,1.391,-1.013],[1.907,2.088,-1.23],[2.303,2.54,-1.535]]]]];function _h(n,e){let t=0;for(;t<n.length-2&&e>n[t+1][0];)t++;let i=n[t],r=n[t+1],s=n[Ln(0,t-1)],o=n[Fr(t+2,n.length-1)],a=r[0]-i[0],l=Rt((e-i[0])/a);return i.slice(1).map((c,d)=>{let u=d+1,h=r[u],f=h-c,g=2*(c-s[u])*a/(i[0]-s[0]||1),x=2*(o[u]-h)*a/(o[0]-r[0]||1),p=f*g<=0?0:g*f/(f+g*.5),m=f*x<=0?0:x*f/(f+x*.5);return c+f*l*l*(3-2*l)+l*(1-l)*((1-l)*p-l*m)})}function CS(n,e,t){let[i,r]=Gx[n][e],s=0,o=0;for(let[a,l,c]of r){if(t<=a)break;let d=Rt((t-a)/(l-a));i=xo(i,c,.5-.5*Ur(Di*d)),s=.086*An(Di*d),o=17*An(Di*d)}return[i,s,o]}var ei=(n,e,t)=>n.map((i,r)=>xo(i,e[r],t)),wt=(n,e,t,i,r)=>dn(n,e,t)*(1-dn(n,i,r)),wc=[.29,.72,1.51,1.9,2.32,2.79,3.37],kS=[[2.79,1.244,.824,14,-11,-3,.292,-.428,1.246,44,-5,.247,.419,.982,51],[2.865,1.309,.773,2,-15,9,.215,-.436,1.24,56,-18,.196,.436,.847,66],[3.056,1.538,.707,-9,-28,7,.173,-.461,1.038,49,-29,.302,.383,.92,56],[3.258,1.527,.79,2,-19,3,.188,-.371,.935,6,-16,.412,.292,.966,31],[3.526,1.492,.859,12,-7,6,.235,-.394,.922,-19,-29,.366,.353,.968,32],[4.04,1.488,.855,11,-9,4,.23,-.372,.953,-16,-18,.364,.35,1.005,29]];function wh(n,e,t){let i=t.men[n],r=n===(t.win?0:1)?0:1,s=t.tech,o=!!t.set,a=t.men[t.win?0:1],l=t.men[t.win?1:0],c=_h(r?o||e<=2.79?Hx:kS:zx,e),[d,u,h,f,g]=c,x=c.slice(5,10),p=c.slice(10,14),m=r&&o?dn(e,3.03,3.389):0,v=wt(e,.04,.26,.34,.64),b=wt(e,.455,.68,.772,1.07),y=wt(e,1.29,1.485,1.579,1.71),w=wt(e,1.696,1.89,1.98,2.23),E=wt(e,2.14,2.3,2.394,2.595),M=wt(e,2.55,2.78,2.845,3.189),R=0,A=0,_=(a.arm-.56)*(a.mace?1:.79),T=l.arm-.924;if(r){if(d+=T*.67*b,x[0]-=T*.24*b,x[2]-=.25*T*b,(!o||a.role===2)&&(x[2]-=.048*b,x[4]+=wt(e,.712,.79,.857,1.026)*31,x[3]-=wt(e,.72,.775,.846,.946)*9),R=36*wt(e,.29,.368,.4,.58)+17*E,A=-19*wt(e,1.9,1.966,2.003,2.22),s==="feint"){let N=wt(e,2.019,2.335,2.733,2.925);p=ei(p,[.48,.24,1.448,21],N),x=ei(x,[.189,-.396,1.342,95,-16],N),h-=N*6,f-=N*31,R=-8*N}else if(s==="counter"||s==="reach"){let N=s==="counter",W=wt(e,2.012,2.274,2.78,2.959);p=ei(p,[.152,.437,.915,46],W),x=ei(x,_h([[2.01,.184,-.445,1.033,55,-36],[2.173,.207,-.45,1.579,121,-21],[2.23,.342,-.364,1.692,92,-6],[2.32,.684,-.208,1.248,N?11:33,1],[2.37,.683,-.165,1.17,10,13],[2.529,.418,-.483,1.06,-15,-41],[2.8,.31,-.499,1.041,6,-32]],e),W),d-=(.105-.6*T)*E,f+=19*E,h+=5*E}else o||(p=ei(p,[.445,.268,1.34,14],E));s!=="break"&&(d+=.055*M);let I=wt(e,2.79,2.857,2.902,3.139);A-=I*(s==="break"?33:13),g+=I*6,o||(A*=.6,h+=I*5)}else{d+=v*_*.79,x[2]-=v*(_*.15+(a.mace?0:.065)),x[0]-=v*_*.15,!i.mace&&e<.6&&(x[4]-=10*wt(e,.3,.4,.46,.6));let I=o?1:.54;if(A=-24*wt(e,.72,.769,.791,.967)*I,(!o||i.role===2)&&(p=ei(p,[.427,.093,1.385,-14],wt(e,.513,.694,.747,.881))),!o&&s==="feint"&&(h-=b*2),R=29*wt(e,.72,.783,.81,.94)-12*w+25*E,s==="feint"){let N=wt(e,2.02,2.26,2.837,3.122);x=ei(x,_h([[2.03,.208,-.442,1.233,67,-14],[2.24,.274,-.42,1.644,114,-14],[2.351,.51,-.31,1.469,57,-16],[2.49,.366,-.535,1.007,13,-71],[2.645,.443,-.52,.826,3,-72],[2.737,.589,-.372,.821,-6,-38],[2.79,.7,-.26,.847,o?0:-14,-2],[2.873,.722,.027,.755,-18,44],[2.96,.593,.105,.725,-34,58],[3.13,.482,-.102,.792,-31,13]],e),N),d+=.18*M,u-=.079*M,h+=7*M,f+=8*M}else if(s==="counter"||s==="reach"){let N=s==="counter",W=wt(e,2.038,2.265,2.91,3.255);N&&(p=ei(p,[.511,.223,1.326,-9],wt(e,2.09,2.3,2.358,2.57))),x=ei(x,_h([[2.026,.211,-.413,1.11,74,-23],[2.335,.248,-.408,N?.969:1.1,N?18:33,-27],[2.532,.236,-.464,1.223,N?62:6,-11],[2.702,.396,-.27,1.252,N?35:2,3],[2.79,.721,-.127,1.248,N?9:4,2],[2.845,.765,-.089,1.207,N?-4:1,1],[2.95,.606,-.203,.903,-25,-21],[3.21,.47,-.419,.929,-31,-36]],e),W);let G=_+.037;d+=(G-.036)*M,N||(d+=.17*E,h-=10*E),N&&(d-=.077*E),u+=.015*M,h-=6*M}else d+=_*(.88*E+.77*M),x[0]-=_*.15*(M+E),x[2]-=_*.24*M;if(!o){let N=dn(e,3.25,3.8);x=ei(x,[.322,-.341,1.35,54,-7],N),d+=.136*N}}let P=1-dn(e,2.78,3.02);return x[2]=Ln(x[2],.048-i.arm*An(x[3]*tr)*P),{r,d,z:u,lean:h,twist:f,roll:g,tilt:R,hand:x,guard:p,fall:m,flinch:A}}function IS(n,e,t,i,r){let[s,o,a]=CS(n,e,t),l=.173*i;if(n){if(t>2.79)if(r.set){let c=dn(t,e?3.064:3.14,e?3.477:3.585),d=wt(t,e?3.06:3.179,e?3.31:3.427,e?3.315:3.434,e?3.574:3.68);s=xo(s,e?-.7:-.633,c),o=.17*d-.009*c,l+=i*.073*c,a=-84*c-14*d}else if(e===1){let c=Rt((t-2.838)/.246);s-=.273*mc(c),o+=.08*An(Di*c)}else{let c=Rt((t-3.049)/.228);s-=.298*mc(c),o+=.065*An(Di*c)}}else{if(!r.set&&e===0){let c=Rt((t-3.49)/.225);s-=.148*mc(c)}e===1&&(l-=.082*i*wt(t,1.722,1.946,2.22,2.57))}return[[s,l,o+.092],a]}function PS(n,e,t,i){let r=e-2.832,s=wh(n,2.832,i),o=s.hand,a=o[0]-s.d,l=o[1],c=o[2],d=Rt(r/.319),u=dn(r,.3,.665),h=xo(o[3],-3,d)+4*wt(r,.32,.36,.365,.439),f=xo(o[4],63,d)+76*u,g=Ln(.064-t.arm*An(tr*h),c-1.88*r-4.91*r*r,.066+.086*wt(r,.319,.372,.387,.46));return zr(Bi(a+.123*d-.108*u,l+.702*d+.303*u,g),Ui(f),vs(90-h),Ui(74*d+93*u))}function Vx(n,e,t,i){let r=i.men[e],s=r.role,o=r.p,{d:a,z:l,lean:c,twist:d,roll:u,tilt:h,hand:f,guard:g,fall:x,flinch:p,r:m}=wh(e,t,i),v=Ui(180*e),b=(H,$,ie=0,ae=0)=>n.items.push({part:H,m:En(v,$),info:[e,s,ie,ae]}),y=Bi(-a,0,l),w=zr(y,vs(c),ch(u),Ui(d));b("coat",En(w,xs(s?.92:1,s?.958:1,1))),b(s?"smock":"skirt",zr(y,vs(c*(.38+.56*x)),ch(u*.47),Ui(d*.48),xs(1.055-.43*x,1.021,s?.835:1)));let E=zr(Bi(...Dn(w,0,0,.559)),Ui(d*.17),vs(xo((s?4:9)+c*.24+5*dn(t,2.12,2.51)+(!m&&i.set?17*dn(t,2.945,3.512):0)+p,c+4,dn(x,0,.946))),Bi(0,0,.101));b([e?"helmB":"helm","hood","cap"][s],E),n.heads[e]=Dn(En(v,E));for(let H=0;H<2;H++){let $=e?1-2*H:2*H-1,ie=Dn(En(y,Ui(e?-18:17)),0,.112*$,0),[ae,O]=IS(m,H,t,$,i),Q=Gp(ie,ae,[1,$*(.475+x*2.8),1.42*x],.441,.447);b("thigh",gc(ie,Q),1),b("calf",gc(Q,ae),1),b("boot",zr(Bi(...ae),Ui((H?48:14)*$),vs(O),Bi(0,0,-.093)),1),n.feet.push(...Dn(v,...ae).slice(0,2))}let[M,R,A,_,T]=f,P=zr(Bi(M-a,R,A),Ui(T),vs(90-_)),I=m&&i.set&&t>2.832?PS(e,t,r,i):P;if(r.mace){b("shaft",En(I,xs(1,1,r.arm/.54)),0,1);let H=Rt(Or(o[1]/1.23)*(1+(o[2]-29)*.009),.83,1.21);b("mace",zr(I,Bi(0,0,r.arm),xs(H)),0,1)}else r.custom?b("commission",I,0,1):b(i.set?"sword":"rebated",En(I,xs(Rt(Or(o[1]/1.2)*(1+(o[2]-10)*.012),.83,1.19),1,r.arm/.884)),0,1);b("hand",P),n.hands[e]=Dn(En(v,I)),n.tips[e]=Dn(En(v,I),0,0,r.arm);let[N,W,G,B]=g,k=zr(Bi(N-a,W,G),Ui(B),vs(h),ch(u*.7+x*77));b(s?"buckler":e?"cross":"heater",k);let U=En(k,Bi(-.093,s?0:-.11,.012));b("hand",U),n.shields[e]=Dn(En(v,k),.07,0,0);for(let H of[-1,1]){let $=Dn(w,0,H*.218,.411),ie=Dn(H<0?P:U),ae=Gp($,ie,H<0?[-.27,-.85,-1+.95*x]:[-.84,1,-.64+x],.334,.354);if(H>0){let O=[k[0],k[4],k[8]],Q=Ca(Nr(ae,Dn(k)),O);Q>-.103&&(ae=ka(ae,Dr(O,-.103-Q)))}x&&(ae=ei(ae,[-a-.123,H*.382,.103],dn(x,.6,1)),ae[2]=Ln(.095,ae[2])),b("upper",gc($,ae)),b("lower",gc(ae,ie))}}function Mh(n,e,t=!1){let i=n.win?0:1,r=i?-1:1,s=dn(e,2.275,2.78)*(1-dn(e,2.879,3.58)),o=dn(e,3.044,3.715),a=wt(e,1.27,1.86,1.998,2.385),l=wt(e,.68,1.166,1.341,1.895),c=o*(n.set?.339:.058),d=(.113*a-.32*l+.447*s+.548*o+.115*wt(e,3.12,3.339,3.46,3.817)*+!!n.set)*r,u=.089*wt(e,0,.103,.18,.325)+.104*wt(e,.407,.548,.61,.725)+.115*wt(e,1.18,1.34,1.426,1.517)+.184*wt(e,2.426,2.612,2.68,2.806),h=t?4.2:4.37-.17*An(e*3.75)-.72*a-1.014*s+.086*o+u*1.6,f=0,g=0;t||wc.forEach((b,y)=>{if(y===4&&(!n.set||n.tech==="feint"||n.tech==="reach")||y===6&&!n.set)return;let w=e-b;if(w<0||w>.204)return;let E=[.028,.042,.023,.034,.037,.079,.026][y],M=w*49;f+=Ur(M)*E*Math.exp(-w*19),g+=An(M*1.28)*E*r*(y%2?-1:1)*Math.exp(-w*22)});let x=n.tech==="feint"?-.22:.111,p=[d+g,-.015,1.042+u+s*x+.108*a-c+f],m=[p[0]+(-.669+1.5*dn(e,0,1.49)-1.79*dn(e,1.5,2.46)+1.85*dn(e,2.52,3.795))*r,-5.12,1.244+.23*l+.166*a-.126*s+.266*o],v={target:p,eye:m,width:h,proj:lx(h,m,p),items:[],feet:[],set:n.set,tips:[],shields:[],hands:[],heads:[],frame:[h/5.15,Rt(p[0]/5.15-.057*(m[0]-p[0]),h/10.3-.499,.499-h/10.3),Rt((p[2]-1.08)/2.897,h/10.3-.499,.499-h/10.3),h]};return Vx(v,0,e,n),Vx(v,1,e,n),v}function LS(n){return new Promise((e,t)=>{let i=new Image;i.onload=()=>e(i),i.onerror=t,i.src=n})}async function DS(n){let e={},t=await fetch(n);if(!t.ok)throw Error("Missing fighters");let i=await new Response(t.body.pipeThrough(new DecompressionStream("deflate"))).arrayBuffer(),r=new DataView(i),s=0;for(;s<i.byteLength;){let l="",c=r.getUint8(s++);for(let g=0;g<c;g++)l+=String.fromCharCode(r.getUint8(s++));let d=r.getUint32(s,!0),u=r.getUint32(s+4,!0);s+=8;let h=new Float32Array(d*12),f=new Uint16Array(u);for(let g=0;g<12;g++)for(let x=g;x<d*12;x+=12)g<3||g===6||g===7?(h[x]=r.getInt16(s,!0)/(g<3?23e3:1e4),s+=2):g<6?h[x]=r.getInt8(s++)/125:h[x]=r.getUint8(s++)/(g<11?255:1);for(let g=0,x=0;g<u;g++)x+=r.getInt16(s,!0),f[g]=x,s+=2;e[l]={v:h,ix:f}}let o=e.sword.v;for(let l=0;l<o.length;l+=12)o[l+11]===6&&o[l+8]<.25&&(o[l+8]=.138,o[l+9]=.36,o[l+10]=.196);let a=o.slice();for(let l=0;l<a.length;l+=12)a[l+2]>.87&&(a[l]=Math.sign(a[l])*Ln(Ni(a[l]),.006),a[l+1]*=1.55);return e.rebated={v:a,ix:e.sword.ix},e}var NS=["marl-ford","blackthorn-wood","tanners-lane"];async function Wx(n,e,t){let i=[],[r]=await Promise.all([DS(n+"fighters.bin"),...e.map(async s=>{i[s]=await LS(n+NS[s]+".webp")})]);return t&&(r.commission=t),{meshes:r,art:i}}function qx({off:n,stage:e,view:t,art:i,meshes:r}){let s=n.getContext("webgl2",{alpha:!1,antialias:!0,preserveDrawingBuffer:!0,failIfMajorPerformanceCaveat:!1});if(!s)return null;let o=s.getExtension("WEBGL_debug_renderer_info");if(o&&/swiftshader|llvmpipe|software/i.test(s.getParameter(o.UNMASKED_RENDERER_WEBGL)))return null;let a=n.width,l=n.height;function c(w,E){let M=s.createProgram();for(let[A,_]of[[w,s.VERTEX_SHADER],[E,s.FRAGMENT_SHADER]]){let T=s.createShader(_);if(s.shaderSource(T,`#version 300 es
precision highp float;precision highp int;precision highp sampler2DShadow;
`+A),s.compileShader(T),!s.getShaderParameter(T,s.COMPILE_STATUS))throw Error(s.getShaderInfoLog(T));s.attachShader(M,T)}if(s.linkProgram(M),!s.getProgramParameter(M,s.LINK_STATUS))throw Error(s.getProgramInfoLog(M));let R={};for(let A=0;A<s.getProgramParameter(M,s.ACTIVE_UNIFORMS);A++){let _=s.getActiveUniform(M,A).name;R[_.split("[")[0]]=s.getUniformLocation(M,_)}return{a:M,U:R}}let d=c(`layout(location=0) in vec3 vertex;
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
 }`),f=(w,E)=>s.uniformMatrix4fv(w,!1,[E[0],E[4],E[8],E[12],E[1],E[5],E[9],E[13],E[2],E[6],E[10],E[14],E[3],E[7],E[11],E[15]]);for(let w of Object.values(r))w.arr=s.createVertexArray(),s.bindVertexArray(w.arr),s.bindBuffer(s.ARRAY_BUFFER,s.createBuffer()),s.bufferData(s.ARRAY_BUFFER,w.v,s.STATIC_DRAW),s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,s.createBuffer()),s.bufferData(s.ELEMENT_ARRAY_BUFFER,w.ix,s.STATIC_DRAW),[3,3,2,4].forEach((E,M)=>{s.enableVertexAttribArray(M),s.vertexAttribPointer(M,E,s.FLOAT,!1,48,[0,12,24,32][M])});s.bindVertexArray(null);let g=s.TEXTURE_2D;function x(w,E=!1){s.activeTexture(s.TEXTURE0+w);let M=s.createTexture();s.bindTexture(g,M);for(let R of[s.TEXTURE_WRAP_S,s.TEXTURE_WRAP_T])s.texParameteri(g,R,E?s.REPEAT:s.CLAMP_TO_EDGE);for(let R of[s.TEXTURE_MIN_FILTER,s.TEXTURE_MAG_FILTER])s.texParameteri(g,R,s.LINEAR);return M}let p=768,m=x(0);s.texImage2D(g,0,s.DEPTH_COMPONENT24,p,p,0,s.DEPTH_COMPONENT,s.UNSIGNED_INT,null),s.texParameteri(g,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(g,s.TEXTURE_COMPARE_FUNC,s.LEQUAL);let v=s.createFramebuffer();if(s.bindFramebuffer(s.FRAMEBUFFER,v),s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,g,m,0),s.drawBuffers([s.NONE]),s.readBuffer(s.NONE),s.checkFramebufferStatus(s.FRAMEBUFFER)!==s.FRAMEBUFFER_COMPLETE)return null;x(1,!0),s.texImage2D(g,0,s.R8,512,512,0,s.RED,s.UNSIGNED_BYTE,Uint8Array.from({length:512*512},()=>Math.random()*256)),s.generateMipmap(g),s.texParameteri(g,s.TEXTURE_MIN_FILTER,s.LINEAR_MIPMAP_LINEAR),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!0),i.forEach((w,E)=>{w&&(x(2+E),s.texImage2D(g,0,s.RGB,s.RGB,s.UNSIGNED_BYTE,w))});let b=w=>(s.useProgram(w.a),f(w.U.light,cx),w.U),y=b(u);return s.uniform1i(y.sm,0),s.uniform1i(y.grain,1),s.uniform3fv(y.sun,yo),y=b(h),s.uniform1i(y.sm,0),w=>{if(s.isContextLost())return!1;function E(R){for(let A of w.items){f(R.model,A.m),R.info&&s.uniform4fv(R.info,A.info);let _=r[A.part];s.bindVertexArray(_.arr),s.drawElements(s.TRIANGLES,_.ix.length,s.UNSIGNED_SHORT,0)}}s.enable(s.DEPTH_TEST),s.bindFramebuffer(s.FRAMEBUFFER,v),s.viewport(0,0,p,p),s.clear(s.DEPTH_BUFFER_BIT),E(b(d)),s.bindFramebuffer(s.FRAMEBUFFER,null),s.viewport(0,0,a,l),s.bindVertexArray(null),s.disable(s.DEPTH_TEST);let M=b(h);return s.uniform1i(M.field,2+w.set),s.uniform2fv(M.feet,w.feet),s.uniform3fv(M.eye,w.eye),s.uniform3fv(M.pt,w.target),s.uniform4fv(M.framing,w.frame),s.drawArrays(s.TRIANGLES,0,3),s.enable(s.DEPTH_TEST),s.clear(s.DEPTH_BUFFER_BIT),M=b(u),f(M.proj,w.proj),s.uniform3fv(M.eye,w.eye),E(M),t.drawImage(n,0,0,e.width,e.height),!0}}function BS(n,e){let{v:t,ix:i}=n,r={commission:.005,sword:.007,rebated:.007,mace:.009,shaft:.013,helm:.017,helmB:.017,cap:.016,hood:.016,upper:.02,hand:.019,heater:.011,cross:.011,skirt:.013,coat:.016,smock:.012}[e]||.025,s=new Map,o=new Uint16Array(t.length/12),a=[],l=[];for(let c=0;c<t.length;c+=12){let d=((gs(t[c]/r)*160+gs(t[c+1]/r))*240+gs(t[c+2]/r))*32+t[c+11],u=s.get(d);u||(u=a.length/12,a.push(...t.subarray(c,c+12)),u++,s.set(d,u)),o[c/12]=u-1}for(let c=0;c<i.length;c+=3){let d=o[i[c]],u=o[i[c+1]],h=o[i[c+2]];d!==u&&d!==h&&u!==h&&l.push(d,u,h)}return{v:new Float32Array(a),ix:new Uint16Array(l)}}function jp({stage:n,view:e,art:t,meshes:i}){let r={};for(let[m,v]of Object.entries(i))r[m]=BS(v,m);let s=!1,o=document.createElement("canvas"),a=o.getContext("2d",{willReadFrequently:!0,alpha:!1}),l=0,c=0,d,u,h,f=new Float32Array(Math.max(...Object.values(i).map(m=>m.v.length/12))*6),g=Float32Array.from({length:32768},()=>Math.random()-.5);function x(m,v,b,y){let w=f[m],E=f[m+1],M=f[v]-w,R=f[v+1]-E,A=f[b]-w,_=f[b+1]-E,T=M*_-R*A;if(Ni(T)<.127)return;let P=Ln(0,Math.ceil(w+Fr(0,M,A))),I=Ln(0,Math.ceil(E+Fr(0,R,_))),N=Fr(l-1,Math.floor(w+Ln(0,M,A))),W=Fr(c-1,Math.floor(E+Ln(0,R,_)));if(N<P||W<I)return;let G=_/T,B=-A/T,k=-R/T,U=M/T,H=f[m+2],$=f[v+2]-H,ie=f[b+2]-H,ae=f[m+3],O=f[m+4],Q=f[m+5],de=f[v+3]-ae,le=f[v+4]-O,ye=f[v+5]-Q,Pe=f[b+3]-ae,we=f[b+4]-O,Re=f[b+5]-Q;for(let Ce=I;Ce<=W;Ce++){let V=G*(P-w)+B*(Ce-E),C=k*(P-w)+U*(Ce-E),oe=Ce*l+P;for(let j=P;j<=N;j++,oe++,V+=G,C+=k){if(V<-1e-4||C<-1e-4||V+C>1.0001)continue;let se=H+$*V+ie*C;if(se>=d[oe])continue;d[oe]=se;let q=g[oe&32767],K=y===4?q*33+((j+(Ce>>1))%3===0?20:-12):y===1||y===2?q*15:q*9,ee=oe*4;h[ee]=ae+V*de+C*Pe+K,h[ee+1]=O+V*le+C*we+K,h[ee+2]=Q+V*ye+C*Re+K}}}function p(m,v){let{v:b,ix:y}=s&&r[m.part]||i[m.part],w=m.m,E=En(v.proj,w),[M,R,A,_]=m.info,T=1/(w[0]*w[0]+w[4]*w[4]+w[8]*w[8]),P=1/(w[1]*w[1]+w[5]*w[5]+w[9]*w[9]),I=1/(w[2]*w[2]+w[6]*w[6]+w[10]*w[10]),[N,W,G]=Br(Nr(v.eye,Dn(w)));for(let B=0,k=0;B<b.length;B+=12,k+=6){let U=b[B],H=b[B+1],$=b[B+2],ie=E[12]*U+E[13]*H+E[14]*$+E[15];f[k]=l*(.5+.5*(E[0]*U+E[1]*H+E[2]*$+E[3])/ie),f[k+1]=c*(.5-.5*(E[4]*U+E[5]*H+E[6]*$+E[7])/ie),f[k+2]=ie;let ae=b[B+3]*T,O=b[B+4]*P,Q=b[B+5]*I,de=w[0]*ae+w[1]*O+w[2]*Q,le=w[4]*ae+w[5]*O+w[6]*Q,ye=w[8]*ae+w[9]*O+w[10]*Q,Pe=1/(Or(de*de+le*le+ye*ye)||1),we=de*N+le*W+ye*G;we<0&&(Pe=-Pe),de*=Pe,le*=Pe,ye*=Pe,we=Rt(we*Pe);let Re=b[B+8],Ce=b[B+9],V=b[B+10],C=b[B+11];M&&Ce>Re*1.5&&(Re=.639,Ce=.123,V=.069),R&&(C===11&&(C=5),C===4&&(C=5,Re=A?.215:M?.44:.11,Ce=A?.163:M?.102:.345,V=A?.121:M?.052:.19),A&&(C===1||C===2)&&(C=6,Re=.23,Ce=.128,V=.065)),_&&C===3&&M&&(C=1,Re=.68,Ce=.67,V=.61);let oe=Rt(-de*.487+le*.53+ye*.696),j=1-we;j*=j;let se=j*j,q=.86+.14*Rt((w[11]+w[10]*$)*.86);if(C===1||C===2||C===3||C===10){let K=2*we*de-N,ee=2*we*le-W,L=2*we*ye-G,S=L<0?.12-.26*L:L<.19?.12+L*4.6:1.13-L*.65,F=Rt(K*yo[0]+ee*yo[1]+L*yo[2]),Y=F*F;Y*=Y,Y*=Y;let Z=(C===10?.66:.23)+S*(C===2?.82:1)+g[B&32767]*.122+Y*Y*1.96;Re=Re*Z+.38*se,Ce=Ce*(Z+.024)+.343*se,V=V*(Z+.061+L*.078)+.317*se}else{if(C===11&&Ni(U)>.078){let S=Ni(H);(M?S<.028&&$>.135&&$<.405||S<.137&&Ni($-.295)<.026:S<.14&&Fr(Ni($-.241+.59*S),Ni($-.342+.59*S))<.024)&&(Re=.91,Ce=.798,V=.572)}let K=.16*oe+.15*se*oe,ee=C===4?.86:1,L=(.665+ye*.186+.73*oe+.13*Ni(de)+g[B*5&32767]*.124)*ee;Re=Re*L+K,Ce=Ce*(L+.039)+K*.79,V=V*(L+.062)+K*.5}f[k+3]=Re*259*q,f[k+4]=Ce*264*q,f[k+5]=V*264*q+4}for(let B=0;B<y.length;B+=3)x(y[B]*6,y[B+1]*6,y[B+2]*6,R?5:b[y[B]*12+11])}return(m,v)=>{s=v;let b=s?576:896;l!==b&&(l=o.width=b,c=o.height=l*9/16,d=new Float32Array(l*c)),d.fill(99);let[y,w,E]=m.frame;a.drawImage(t[m.set],l*(.5-(.5+w)/y),c*(.5-(.5-E)/y),l/y,c/y),a.beginPath();let M=(R,A,_,T)=>{let P=Dn(R,A,_,T),I=xc(m.proj,P[0]+.7*P[2],P[1]-.76*P[2],.003);return[I[0]*l,I[1]*c]};for(let R of m.items){let A={thigh:.105,calf:.072,upper:.08,lower:.067,boot:.109,coat:.207,smock:.229,skirt:.193,helm:.137,helmB:.136,hood:.137,cap:.14,heater:.285,buckler:.197,cross:.285,commission:.02,sword:.02,rebated:.02,shaft:.023,mace:.072}[R.part];if(!A)continue;let[_,T]=M(R.m,0,0,0),[P,I]=M(R.m,0,0,R.part==="coat"?.474:A<.106?.9:0),N=A*l/m.width;a.moveTo((_+P)/2,(T+I)/2),a.ellipse((_+P)/2,(T+I)/2,vo(P-_,I-T)*.54+N,N*.81,Math.atan2(I-T,P-_),0,Di*2)}a.fillStyle="rgba(19,20,26,.34)",a.fill();for(let R of m.items)if(R.part==="coat"&&R.m[11]<.39){let[A,_]=M(R.m,0,0,.255);a.beginPath(),a.ellipse(A,_,l*.118,c*.035,0,0,2*Di),a.fill()}for(let R=0;R<8;R+=2){let[A,_]=xc(m.proj,m.feet[R],m.feet[R+1],0);a.beginPath(),a.ellipse(A*l,_*c,l*.046,c*.015,0,0,Di*2),a.fill()}u=a.getImageData(0,0,l,c),h=u.data;for(let R of m.items)p(R,m);return a.putImageData(u,0,0),e.drawImage(o,0,0,n.width,n.height),!0}}function Xx(n,e,t,i,r){if(r<0)return;let s=n.width,o=n.height,a=e.createLinearGradient(0,0,0,o);if(a.addColorStop(0,"#ffdd8a13"),a.addColorStop(.55,"#65331000"),a.addColorStop(1,"#19100720"),e.fillStyle=a,e.fillRect(0,0,s,o),i.set===1){let h=e.createRadialGradient(s*.18,-16,0,s*.18,-16,s*.5);h.addColorStop(0,"#ffdf8b2b"),h.addColorStop(1,"#fab35900"),e.fillStyle=h,e.fillRect(0,0,s,o*.92);for(let f=0;f<41;f++){let g=f*277%s+An(f+r*.85)*9,x=(f*59+r*8+50)%o;e.fillStyle="rgba(255,244,191,"+(.18+.13*Ur(f*12+r*2))+")",e.fillRect(g,x,1.8,1.8)}}let l=t.win?0:1,c=1-l,d=l?-1:1,u=h=>{let f=xc(i.proj,...h);return[f[0]*s,f[1]*o]};if(e.save(),r>.025&&r<3.16)for(let h=0;h<2;h++){let f=wh(h,r-.021,t),[g,x,p,m,v]=f.hand,b=t.men[h];if(f.r&&r>2.832)continue;let y=h?-1:1,w=Ur(m*tr),E=[y*(g-f.d),y*x,p],M=ka(E,Dr([y*Ur(v*tr)*w,y*An(v*tr)*w,An(m*tr)],b.arm)),[R,A]=u(i.tips[h]),[_,T]=u(M),[P,I]=u(i.hands[h]),[N,W]=u(E),G=vo(R-_,A-T);if(G<19)continue;let B=Rt((G-19)/58),k=e.createLinearGradient(_,T,R,A);if(k.addColorStop(0,"rgba(170,165,147,0)"),k.addColorStop(.85,b.mace?"#906945":"#cbd3df"),k.addColorStop(1,b.mace?"#5b4335":"#f8f8ff"),e.globalAlpha=.207*B,e.fillStyle=k,e.beginPath(),e.moveTo(P,I),e.lineTo(R,A),e.lineTo(_,T),e.lineTo(N,W),e.fill(),b.mace){let U=e.createLinearGradient(_,T,R,A);U.addColorStop(0,"#90939c00"),U.addColorStop(.7,"#848186aa"),U.addColorStop(1,"#d6d5cb"),e.strokeStyle=U,e.lineWidth=s*.127/i.width,e.globalAlpha=.39*B,e.beginPath(),e.moveTo(_,T),e.lineTo(R,A),e.stroke()}e.globalAlpha=.19*B,e.strokeStyle=k,e.lineWidth=1.4,e.beginPath(),e.moveTo(_,T),e.lineTo(R,A),e.stroke()}for(let[h,f]of wc.entries()){let g=r-f;if(h===6||g<0||g>.152||h===4&&["feint","reach"].includes(t.tech))continue;let x=Mh(t,f),p=[x.shields[c],t.set&&t.men[l].role!==2?x.heads[l]:x.shields[l],[-.177*d,.002,1.385],x.shields[l],t.tech==="break"?x.shields[c]:x.shields[l],t.tech==="break"?x.tips[l]:ei(x.hands[l],x.tips[l],.92)][h],[m,v]=u(p),b=[.73,.75,1,.4,.71,1.15][h],y=gs(b*14),w=h===3||h===0&&!t.men[c].role||h===1&&!t.set||h===5&&(t.tech!=="break"||t.men[c].role===2);e.globalCompositeOperation=w?"source-over":"lighter";let E=Rt(1-g/.061);if(E>0&&!w){let M=e.createRadialGradient(m,v,0,m,v,34*b);M.addColorStop(0,"#ffefcf"),M.addColorStop(.25,"#ffb64078"),M.addColorStop(1,"#ff963500"),e.globalAlpha=E*.76,e.fillStyle=M,e.fillRect(m-45,v-45,90,90)}for(let M=0;M<y;M++){let R=g+.009,A=h*9+M*2.4,_=b*(163+M*143%424),T=Ur(A)*_,P=An(A)*_-.14*_,I=m+T*R,N=v+P*R+342*R*R;e.strokeStyle=w?M%2?"#604021":"#ffe0a6":M%2?"#ffa645":"#fff0c2",e.globalAlpha=Rt(1-g/(.079+M*.005))*(w?.76:.94),e.lineWidth=M%3===2?1:1.8,e.beginPath(),e.moveTo(I,N),e.lineTo(I+T*.017,N+P*.017),e.stroke()}e.globalCompositeOperation="source-over"}for(let[h,f,g]of[[.246,-.54,.4],[.472,1.24,.38],[.944,-1.57,.6],[1.097,.25,.54],[1.504,-.57,.54],[1.895,-.225,.7],[2.11,1.18,.53],[2.739,.07,.66],[3.15,.63,.45],[3.356,1.59,1.52]]){let x=r-h;if(x<0||x>.45||h>3&&!i.set)continue;let[p,m]=u([d*f,-.19,.032]);for(let v=0;v<(g>1?18:6);v++){let b=An(v*17+h)*g,y=v*47%120*g,w=p+b*(39+190*x),E=m-y*x,M=(.68+g)*(5+x*37);e.globalAlpha=.27*(1-x/.45);let R=e.createRadialGradient(w,E,0,w,E,M);R.addColorStop(0,"#ffeac0"),R.addColorStop(1,"#d0ae7700"),e.fillStyle=R,e.fillRect(w-M,E-M,2*M,2*M);let A=y*2.5*x-420*x*x;A>0&&(e.fillStyle=v%2?"#bfa261":"#3b2d1e",e.globalAlpha=.8*(1-x/.45),e.fillRect(w+b*16,m-A,2+v%3,2))}}e.restore()}var Fi=4.04;function $x(n,{base:e="assets/",sets:t=[0,1,2],weapon:i,onFrame:r=()=>{},onEnd:s=()=>{},sound:o=!0,low:a=!1}={}){let l=document.createElement("canvas"),c=n.getContext("2d",{alpha:!1});l.width=n.width=896,l.height=n.height=504;let d,u,h,f,g=0,x=!1,p,m=!1,v=1,b,y,w,E,M=[],R=Wx(e,t,i);for(let U of new Set(t.map(H=>+(H!==0)))){let H=U?"combat.mp3":"tournament.mp3";M[U]=fetch(e+H).then($=>$.arrayBuffer()).then(async $=>new OfflineAudioContext(1,1024,44100).decodeAudioData($)).catch(()=>null)}let A=R.then(U=>{if(!m){if(d={...U,off:l,stage:n,view:c},!a)try{u=qx(d)}catch(H){console.warn("Using software rendering",H)}u||(h=jp(d))}});function _(U=!1){if(m||!f||!d)return;let H=Mh(f,g,U);(!u||!u(H))&&(u=null,h??=jp(d),h(H,x)),Xx(n,c,f,H,g),r(g,x)}function T(){y&&(E&&y.stop(),y.disconnect()),y=w=E=null}async function P(){try{b??=new AudioContext({latencyHint:"interactive"});let U=y=b.createBufferSource(),[H]=await Promise.all([M[f.set?1:0],b.resume()]);if(!H||U!==y||!x||g>=Fi)return;let $=b.createGain();w=b.createGain(),w.gain.value=o?1:0,U.connect($).connect(w).connect(b.destination);let ie=b.currentTime;if(U.buffer=H,U.playbackRate.value=v,f.set&&["feint","reach"].includes(f.tech))for(let[ae,O]of[[2.267,1],[2.308,.09],[2.477,.09],[2.563,1]])g>=ae?$.gain.value=O:$.gain.linearRampToValueAtTime(O,ie+(ae-g)/v);U.start(ie,g),E={now:ie,offset:g}}catch{m||(E=null)}}function I(){x=!1,cancelAnimationFrame(p),T()}function N(U,H=0,$=!1){f=U,W(H,$)}function W(U,H=!1){I(),g=Rt(U,0,Fi),_(H)}function G(){if(!f||!d||m||x)return;g>=Fi&&(g=0),x=!0,v=Rt(1+(450-f.recovery)*32e-5,.968,1.047),o&&P();let U=g,H=performance.now();function $(){if(!x||m)return;let ie=U+(performance.now()-H)*.001*v;if(E&&b.state==="running"){let ae=E.offset+(b.currentTime-E.now-Math.min(.06,b.outputLatency||.01))*v;ae>=0&&Math.abs(ae-ie)<.6&&(ie=ae+(u?.006:.016))}for(let ae of wc)if(g<ae&&ie>=ae-.005&&ie<ae+.103){ie=ae+.005;break}if(g=Rt(ie,g,Fi),g>=Fi){I(),_(),s();return}_(),p=requestAnimationFrame($)}p=requestAnimationFrame($)}function B(U){o=U,w?w.gain.setTargetAtTime(U?1:0,b.currentTime,.005):U&&x&&(T(),P())}function k(){m=!0,I(),b?.close().catch(()=>{}),a||l.getContext("webgl2")?.getExtension("WEBGL_lose_context")?.loseContext(),u=h=d=null}return{ready:A,select:N,play:G,pause:I,seek:W,setSound:B,dispose:k,get playing(){return x},get time(){return g}}}function US(n){if(n.type!==0||n.parts?.length!==4||!n.verdict||!["hammer","quench","grind"].every(h=>Number.isFinite(n.results?.[h]?.score)))return;let e=n.patronId==="mara"&&n.title==="Last Crossing";if(!e&&!(n.patronId==="iven"&&n.title==="First Light"))return;let t=pi(n),i=t?Fx(e,n.finished):FS(e,n),{film:r,action:s,observations:o}=i,{win:a}=r,l=t?n.plan.intent:0,c=e?0:1,d=t?[c,l===c?1-c:l,4].map(h=>o[h]):o;return{film:r,result:e?a?"Won the final 2\u20131":"Lost the final 1\u20132":a?"The patrolman survived":"The patrolman fell",action:s,notes:d,maraDemo:e&&dr==="last-crossing",fighter:"fighter"in i?i.fighter:void 0,witness:!e&&!a,measured:t,label:e?"Watch final":"Watch fight",title:e?"Marl Ford \xB7 Tournament final":"Blackthorn Wood \xB7 Ambush",fighters:e?["Mara\u2019s brother","Sir Beran"]:["Iven\u2019s patrolman","Will Fen"]}}function FS(n,e){let[,t,i,r,s,o]=Array.isArray(e.stats)&&e.stats.length===6&&e.stats.every(v=>Number.isFinite(+v))?e.stats:Lr(0,e.parts).stats,{hammer:a,quench:l,grind:c}=e.results,d=(a.score+l.score+c.score)/3,u=Math.min(1,.82+(Number(r)-50)*.004),h=Math.round(385+(+s-1.3)*42-(t-50)*4-(i-41)*2+(100-d)*.95),g=(n?-8:3)+(d-72)*.38+(i-41)*.22>=0,x=u>.894?"reach":h<364?"feint":"counter",p={men:[{role:0,mace:!1,custom:!0,arm:u,p:[(u-.074)*100,+s,o]},{role:n?0:1,mace:!n,arm:n?.934:.54,p:n?[86,1.24,11]:[65,1.23,29]}],set:n?0:1,recovery:h,win:g,tech:g?x:n?"feint":"break"},m=g?{reach:"He kept his distance and landed the point as the other man stepped in.",counter:"He turned the blow aside and struck before the guard came back up.",feint:"He drew the guard high and cut beneath it."}[x]:n?"My brother took the bait. He raised his shield and left his leg open.":"The rebel knocked his guard aside. He never got it back up.";return{film:p,action:m,observations:["Shape "+a.score,"Quench "+l.score,"Edge "+c.score]}}function OS(n,e){let t=[],i=[],r=new z,s=new z,o=new ot,a=e?Bx:n/8.15;for(let l of kt.children){if(!l.visible||l.geometry.type==="TubeGeometry")continue;let c=l.geometry,{position:d,normal:u}=c.attributes;if(!d||!u||l.userData.slot===2&&d.count>2e3)continue;l.updateMatrix(),o.getNormalMatrix(l.matrix);let f=l.material.uniforms?.tint?.value?.clone().convertLinearToSRGB(),g=l.userData.slot===2?6:l.userData.slot===0?1:3,x=t.length/12;for(let m=0;m<d.count;m++)r.fromBufferAttribute(d,m).applyMatrix4(l.matrix),s.fromBufferAttribute(u,m).applyNormalMatrix(o),t.push(r.y*a,r.z*a,e?(r.x-bh)*a+.074:(r.x+3.15)*a,s.y,s.z,s.x,0,0,f?.r??.29,f?.g??.21,f?.b??.13,g);let p=c.getIndex();for(let m=0;m<(p?.count??d.count);m++)i.push(x+(p?p.getX(m):m))}return{v:new Float32Array(t),ix:new Uint16Array(i)}}function Jp(n,e,t,i,r,s="collection"){let o=US(e);if(!o)return;let a=document.createElement("button");a.id="watchEncounter",a.textContent=o.label+" \xB7 "+o.title.split(" \xB7 ")[0],n.querySelector("#back").before(a);let l=()=>{let{film:c,title:d,fighters:u,result:h,action:f,notes:g,witness:x}=o;i.className=o.maraDemo?"encounter maraDemo":"encounter",i.innerHTML=`<small>${d}</small>
    <div class="sides"><strong>\u25C6 ${u[0]} \xB7 Your sword</strong><span>${u[1]} \u25C6</span></div>
    <canvas role="img" aria-label="${u[0]} in green against ${u[1]} in red"></canvas>
    <div class="playback"><button id="runFilm" disabled>Loading\u2026</button>
    <input aria-label="Fight timeline" type="range" min="0" max="${Fi*1e3}" step="1" disabled>
    <button id="filmSound" aria-label="Fight sound"></button><button id="showResult">Report</button></div>
    <section class="boutResult" hidden aria-live="polite"><small>${h}</small>
    <p></p><div class="by"></div><div class="standing"></div></section>`;let p=i.querySelector("#runFilm"),m=i.querySelector("#filmSound"),v=i.querySelector("input"),b=i.querySelector(".boutResult"),y=i.querySelector("small"),w=i.querySelector(".boutResult .by"),E=i.querySelector("#showResult"),M=b.querySelector("p"),R=e.promise||e.verdict;if(o.maraDemo&&o.fighter){M.textContent="\u201C"+o.fighter+"\u201D \u2014 "+u[0];let B=document.createElement("p");B.textContent="\u201C"+e.verdict+"\u201D \u2014 "+e.client,M.after(B)}else M.textContent="\u201C"+f+(x?"":" "+R)+"\u201D \u2014 "+(x?"A surviving scout":e.client);w.textContent=g.join("  \xB7  ");let A=[e.standing>0&&"+"+e.standing+" standing in "+e.regionId,e.referral&&"Referral",x&&e.client+" \xB7 \u201C"+R+"\u201D"];b.querySelector(".standing").textContent=A.filter(Boolean).join(" \xB7 ");let _=r(),T=!1;function P(){m.textContent=_?"Sound on":"Muted",m.setAttribute("aria-pressed",String(_))}function I(){b.hidden=!1,p.textContent="Replay",o.maraDemo&&b.scrollIntoView({block:"nearest"})}P();let N=$x(i.querySelector("canvas"),{base:"encounters/assets/",sets:[c.set],weapon:OS(c.men[0].arm,o.measured),sound:_,onFrame(B,k){v.value=String(Math.round(B*1e3));let U=k?"Pause":B>=Fi?"Replay":"Resume";p.textContent!==U&&(p.textContent=U)},onEnd:I});function W(){T||(T=!0,N.dispose(),document.removeEventListener("visibilitychange",G),i.contains(p)&&(i.replaceChildren(),i.className=""),a.isConnected&&!t.open&&a.focus())}function G(){document.hidden&&N.playing&&N.seek(N.time)}document.addEventListener("visibilitychange",G),t.addEventListener("close",W,{once:!0}),t.showModal(),nd(t),N.ready.then(()=>{T||!t.open||!i.contains(p)||(p.disabled=v.disabled=!1,N.select(c,b.hidden?0:Fi),b.hidden&&!document.hidden&&N.play(),document.activeElement?.id==="close"&&p.focus({preventScroll:!0}))}).catch(()=>{T||(y.textContent="The fight could not load. Your delivery is safe.",p.hidden=v.hidden=m.hidden=!0,i.querySelector("canvas").hidden=!0,I())}),E.onclick=()=>{N.seek(Fi),I()},p.onclick=()=>{N.playing?N.seek(N.time):(b.hidden=!0,o.maraDemo&&(t.scrollTop=0),N.play())},v.oninput=()=>{N.seek(+v.value/1e3),b.hidden=N.time<Fi},m.onclick=()=>{_=!_,N.setSound(_),P()}};a.onclick=l,o.maraDemo&&s==="delivery"&&l()}var Yx=["a","b","x","y","lb","rb","lt","rt","view","menu",null,"rs","up","down","left","right"],xi=new WeakMap;function Kx(n=0,e=0){let t=Math.hypot(n,e);if(t<=.2)return[0,0];let i=(Math.min(1,t)-.2)/(.8*t);return[n*i,e*i]}function zS(){let n=0,e=0;return(t,i,r,s)=>{let o=Math.abs(r),a=Math.abs(s),c=o>a+(Math.abs(n)===1?-.12:n?.12:0)?Math.sign(r):2*Math.sign(s),d=i||(Math.max(o,a)>=(n?.32:.45)?c:0),u=d!==n||t>=e?d:0;return u&&(e=t+(d===n?115:380)),n=d,u}}function Zx(n){if(!navigator.getGamepads)return;let e=0,t=0,i="",r=zS(),s=[],o=!1,a=document.hasFocus();function l(){o&&n(null),o=!1,i="",t=0,r(0,0,0,0),s=[]}function c(f){if(e=requestAnimationFrame(c),document.hidden||!a)return;let g;try{g=Array.from(navigator.getGamepads()).find(T=>T?.connected&&T.mapping==="standard")}catch{cancelAnimationFrame(e),l();return}if(!g){i&&l();return}let x=g.index+":"+g.id;i!==x&&l();let[p,m]=Kx(g.axes[0],g.axes[1]),[v,b]=Kx(g.axes[2],g.axes[3]),y=Yx.map((T,P)=>{let I=g.buttons[P];return!T||!I?!1:P===6||P===7?I.value>=(s[P]?.3:.55):I.pressed}),w=Math.max(0,Math.min(.1,(f-t)/1e3));if(t=f,!i){!y.some(Boolean)&&!p&&!m&&!v&&!b&&(i=x);return}let E=Yx.find((T,P)=>y[P]&&!s[P])??null,M=s[7]&&!y[7];s=y;let R=Number(y[15])-Number(y[14]),A=Number(y[13])-Number(y[12]),_=r(f,R||A*2,p,m);(E||p||m||v||b||_)&&(o=!0),o&&n({press:E,direction:_,lx:p,ly:m,rx:v,ry:b,dt:w,lift:M,lt:y[6]?g.buttons[6].value:0,rt:y[7]?g.buttons[7].value:0,xHeld:y[2]})}e=requestAnimationFrame(c);let d=new AbortController,u={signal:d.signal,capture:!0};function h(){o&&(o=!1,n(null))}window.addEventListener("keydown",h,u),window.addEventListener("pointerdown",h,u),window.addEventListener("wheel",h,u),window.addEventListener("pointermove",h,u),window.addEventListener("blur",()=>{a=!1,l()},{signal:d.signal}),window.addEventListener("focus",()=>{a=!0},{signal:d.signal}),document.addEventListener("visibilitychange",l,u),window.addEventListener("gamepaddisconnected",l,u),window.addEventListener("pagehide",f=>{l(),f.persisted||(cancelAnimationFrame(e),d.abort())},u)}function jx(n,e){let t=document.createElement("dialog");return t.className="padSheet",t.setAttribute("aria-label",n),t.innerHTML="<small></small>"+e,t.querySelector("small").textContent=n,t.onclose=()=>t.remove(),document.body.append(t),t}function un(n,e){if(!document.body.classList.contains("usingPad")){confirm(n)&&e();return}let t=jx("Confirm action",'<p></p><div class="row"><button autofocus id="declineAction">Cancel</button><button id="confirmAction">Confirm</button></div>');t.querySelector("p").textContent=n,t.querySelector("#declineAction").onclick=()=>t.close(),t.querySelector("#confirmAction").onclick=()=>{t.open&&(t.close(),e())},t.showModal()}function Jx(n){if(document.body.classList.contains("usingPad"))return Qp(null,n);let e=prompt("Save name")?.trim().slice(0,48);e&&n(e)}function Qp(n,e){let t=n?.maxLength??48,i="ABCDEFGHIJKLMNOPQRSTUVWXYZ"+(n?"":"0123456789"),r=jx(n?"Initials":"Save name",`
    <output></output>
    <div class="padKeys">${Array.from(i,c=>"<button data-letter>"+c+"</button>").join("")}</div>
    <div class="row">
      ${n?"":'<button id="spaceKey">Space</button>'}
      <button id="eraseKey">Erase</button><button id="cancelKey">Cancel</button>
      <button id="doneKey">Done</button>
    </div>`),s=r.querySelector("#doneKey"),o=n?.value??"";function a(c){o=c.slice(0,t),r.querySelector("output").textContent=o+(o.length<t?"\u258F":""),s.disabled=!n&&!o.trim()}for(let c of r.querySelectorAll("[data-letter]"))c.onclick=()=>a(o+c.textContent);let l=r.querySelector("#spaceKey");l&&(l.onclick=()=>a(o+" ")),r.querySelector("#eraseKey").onclick=()=>a(o.slice(0,-1)),r.querySelector("#cancelKey").onclick=()=>r.close(),s.onclick=()=>{!r.open||s.disabled||(r.close(),e(o.trim()))},a(o),r.showModal()}function em(n){return!n.matches(":disabled")&&n.checkVisibility({visibilityProperty:!0})}function Nn(n,e="button,select,input"){return Array.from(n.querySelectorAll(e)).filter(em)}function Fa(n){let t=n.getRootNode().activeElement;if(t instanceof HTMLElement&&n.contains(t)&&t.matches("button,select,input")&&em(t))return t}function Oi(n){n&&(n.focus({preventScroll:!0}),n.matches(".town,.post-office")||n.scrollIntoView({block:"nearest",inline:"nearest"}))}var Mc=new WeakMap;function tm(n){let e=n.querySelector(".categoryBar .lit");return e?.id||e?.textContent||""}function Sh(n,e){e.closest(".categoryBar,.slotbar,.toolKinds")||e.matches(".leafTitle,#shut,#leave")||(Mc.has(n)||Mc.set(n,new Map),Mc.get(n).set(tm(n),HS(e)))}function HS(n){if(/^(sell|smelt|delete|slot|decline|scrap|releaseBrief)/.test(n.id))return"";if(n.id)return"#"+CSS.escape(n.id);for(let e of["family","slot","tier","pattern","good","stock","region","stop"])if(n.dataset[e]!=null)return"[data-"+e+'="'+CSS.escape(n.dataset[e])+'"]';return""}function wo(n){let e=Fa(n);if(e)return e;let t=Mc.get(n)?.get(tm(n)),i=t?n.querySelector(t):null,r=n instanceof ShadowRoot?"#pauseJourney,#atRest":n.id==="desk"?"#brief0,#next,#resume,#stamp,#forgeStudio,#saveGame,#stockStudio,#raise,#ref0,#loot,#advice button":n.id==="atelier"?"#makeTools,[data-pattern],[data-stock].lit,#newA":n.matches("main")?"#panel .choice,#back,#keepPiece":"#step,[autofocus]",s=Nn(n,r)[0],o=Nn(n,".scrollDesk button:not(.leafTitle),[data-good].lit")[0]??Nn(n,".categoryBar .lit")[0],a=i&&em(i)?i:s??o??Nn(n)[0];return Oi(a),a}function Sc(n,e,t){let i=e?n.indexOf(e):-1;return n[(i<0?t>0?0:n.length-1:i+t+n.length)%n.length]}function Qx(n,e){if(n instanceof HTMLSelectElement){let t=Array.from(n.options).filter(s=>!s.disabled),i=t.indexOf(n.selectedOptions[0]),r=t[(i+e+t.length)%t.length];return r&&(n.selectedIndex=r.index,n.dispatchEvent(new Event("change",{bubbles:!0}))),!0}return n instanceof HTMLInputElement&&n.type==="range"?(n.stepUp(e*(n.closest("#specSheet")?1:5)),n.dispatchEvent(new Event("input",{bubbles:!0})),!0):!1}function ev(n){let e=n.getBoundingClientRect(),t=e.top;for(let i=n.parentElement;i&&i!==document.body;i=i.parentElement)t+=i.scrollTop;if(n.closest("#purchase")){let i=document.getElementById("catalog");t+=i.scrollHeight-i.clientHeight}return{el:n,x:e.left+e.width/2,y:t+e.height/2,w:e.width,h:e.height,group:n.closest(".leaf,#panel,section")}}var tv=0,nv;function GS(n,e,t){let i=ev(e),r=Math.abs(t)===1,s=Math.sign(t);(r||e!==nv)&&(tv=i.x);let o=Nn(n),a,l=1/0;for(let c of o){if(c===e)continue;let d=ev(c),u=(d.x-i.x)*s,h=(d.y-i.y)*s,f=Math.abs(h)<(i.h+d.h)/2-1,g;if(r){if(u<(i.w+d.w)/2-1||!f&&(!i.group||!d.group||i.group===d.group))continue;g=u+Math.abs(h)*2+(f?0:1e3)}else{if(f||h<=0)continue;if(i.group&&d.group&&i.group!==d.group){let x=i.group.getBoundingClientRect(),p=d.group.getBoundingClientRect();if(x.left>=p.right||p.left>=x.right)continue}g=h*3+Math.abs(d.x-tv)}g<l&&(l=g,a=c)}return a&&(nv=r?void 0:a),a}function iv(n,e,t){if(t&&!Fa(n)){wo(n);return}let i=wo(n);if(!i)return;if(t){if(i.matches("[id^=visit],#next")?Mc.get(n)?.delete(tm(n)):Sh(n,i),i instanceof HTMLInputElement&&i.id==="letters")Qp(i,o=>{i.value=o,i.dispatchEvent(new Event("input",{bubbles:!0}))});else if(i.matches("[id^=sell]:not(#sellTools),#releaseBrief,[id^=decline]:not(#declineAction),[id^=smelt]")){let o=i.id.startsWith("decline")?"Decline this order and lose one trust?":i.id.startsWith("smelt")?"Smelt this piece? It will be consumed.":i.id==="releaseBrief"?"Release this brief?":"Sell this piece? It will leave your stock.";un(o,()=>i.click())}else Qx(i,1)||(i.click(),i.hasAttribute("data-stock")&&Oi(Nn(n,"#commission,#sellA")[0]));return}let r=Math.sign(e);if(Math.abs(e)===1&&Qx(i,r))return;let s=n instanceof ShadowRoot?Sc(Nn(n),i,r):GS(n,i,e);s&&(Oi(s),Sh(n,s))}function nm(n,e){let t=n.querySelector(".scrollDesk,#catalog,#journalPage,.startPage")??n;t.scrollHeight>t.clientHeight&&/auto|scroll/.test(getComputedStyle(t).overflowY)?t.scrollTop+=e:window.scrollBy(0,e)}var Ht=n=>document.getElementById(n);function Th(){let n=Array.from(document.querySelectorAll("dialog[open]")).at(-1);if(n?.classList.contains("county")){let t=n.querySelector("div").shadowRoot;return t.querySelector("dialog[open]")??t}if(n)return n;let e=document.getElementById("titleScreen");return e||(Ht("shop").hidden?Ht("atelier").hidden?document.querySelector("main"):Ht("atelier"):Ht("shop").classList.contains("reading")?Ht("desk"):Ht("world"))}function im(n,e,t=!1){if(n instanceof ShadowRoot){Oi(Nn(n,e>0?"#atRest,#pauseJourney":"#openGifts")[0]);return}let i=n.querySelector("#startMenu"),r="",s="";if(n.id==="desk"||n.id==="atelier"||i){if(t&&i)return;r=t?n.id==="desk"?".leafTitle":"[data-slot],[data-good],[data-stock]":".categoryBar button";let l=Nn(n,r);if(l.length<2)return;let c=l.findIndex(u=>u.matches(".lit,[aria-pressed=true]")),d=t?l[c+e]:Sc(l,l[c],e);if(!d)return;if(d.click(),i)Oi(d);else if(t&&n.id==="atelier"){let u=Nn(n,"[data-pattern].lit,[data-stock].lit,#makeTools")[0];Oi(u??Nn(n,"[data-pattern],[data-good].lit")[0])}else wo(n);return}if(t)return;if(n.id==="journal")r="#townIndex,#logIndex",s="[aria-pressed=true]";else if(n.matches(".couriers"))r="[data-region]",s="[aria-pressed=true]";else return;let o=Nn(n,r),a=Sc(o,o.find(l=>l.matches(s)),e);a?.click(),n.id==="journal"&&Oi(a)}function rv(n,e,t){Math.abs(e)===2&&n instanceof HTMLDialogElement&&n.querySelector("#startSettings[hidden]")?nm(n,e*38):iv(n,e,t)}function VS(){let n={arrowleft:-1,arrowright:1,arrowup:-2,arrowdown:2,a:-1,d:1,w:-2,s:2},e=()=>document.body.classList.remove("usingKeys");window.addEventListener("pointerdown",e,!0),window.addEventListener("pointermove",e,!0),window.addEventListener("wheel",e,!0),document.addEventListener("keydown",i=>{if(i.defaultPrevented||i.ctrlKey||i.altKey||i.metaKey||i.isComposing)return;let r=Th();if(r instanceof HTMLElement&&r.inert)return;let s=i.composedPath()[0];if(r instanceof ShadowRoot||r.id==="working"||xi.has(r))return;let o=i.key.toLowerCase(),a=r.querySelector("#startMenu");if(o==="p"&&(a||!(r instanceof HTMLDialogElement))&&!(s instanceof HTMLElement&&s.matches("textarea,input,[contenteditable]"))){if(i.preventDefault(),i.repeat)return;document.body.classList.add("usingKeys"),r instanceof HTMLDialogElement?r.close():Ht("help").click();return}if(r.id==="world"){["e","j"].includes(i.key.toLowerCase())&&document.body.classList.add("usingKeys");return}if(i.key==="Escape"&&r.matches("main")){i.preventDefault(),Ht("bench").click();return}if(s instanceof HTMLElement&&(s.isContentEditable||s.matches("input,textarea,select,#scene"))&&!(a&&(o==="q"||o==="e")))return;let l=n[o],c=o==="q"||o==="e",d=o==="z"||o==="c";if(o==="tab"||o==="enter"||o===" "){document.body.classList.add("usingKeys");let u=Fa(r);u?Sh(r,u):o!=="tab"&&s===document.body&&(i.preventDefault(),wo(r));return}!l&&!c&&!d||(document.body.classList.add("usingKeys"),i.preventDefault(),l?rv(r,l,!1):i.repeat||im(r,o==="q"||o==="z"?-1:1,d))},{capture:!0});let t=new MutationObserver(()=>{if(!document.body.classList.contains("usingKeys")||document.activeElement!==document.body&&!Ht("world").contains(document.activeElement))return;let i=Th();i instanceof HTMLElement&&i.matches("#desk,#atelier,main")&&wo(i)});window.addEventListener("resize",()=>{if(!document.body.matches(".usingKeys,.usingPad"))return;let i=Th();i instanceof HTMLElement&&i.matches("#desk,#atelier")&&Oi(Fa(i))});for(let i of[Ht("desk"),Ht("atelier"),Ht("panel")])t.observe(i,{childList:!0,subtree:!0})}function sv(n,e,t){let i=Ht("bench").parentElement,r=Array.from(i.querySelectorAll("button")),s;function o(d){if(s!==d){s?.blur(),s=d,i.classList.toggle("choosing",!!d);for(let u of r)u.classList.toggle("active",u===(d??r[0]));d?.focus({preventScroll:!0})}}let a,l=!1,c=!1;VS(),Zx(d=>{let u=n(),h=d?Th():void 0,f=h!==a;if(f&&a&&(c=!1,xi.get(a)?.(null),a===Ht("world")&&(o(),u.pad(null)),l=!!(d?.lt||d?.rt)&&d.press!=="rt"&&d.press!=="lt"),a=h,!d||!h){document.body.classList.remove("usingPad");return}f&&(document.body.classList.remove("usingKeys"),document.body.classList.add("usingPad"),h instanceof HTMLDialogElement&&(h.querySelector("#step")?Oi(Ht("step")):h.querySelector("#startMenu")&&Fa(h)?.id==="close"&&Oi(Nn(h,"#fullscreen,#graphics")[0]))),l&&(!d.lt&&!d.rt?l=!1:d={...d,lt:0,rt:0,lift:!1,press:d.press==="rt"||d.press==="lt"?null:d.press});let{press:g,ly:x,dt:p}=d,m=h instanceof HTMLElement?h.id:"";if(m==="working"||h instanceof HTMLElement&&h.inert)return;m==="heat"&&e(d,"heat");let v=xi.get(h);if(v&&(v(d),!(h instanceof ShadowRoot)))return;if(h instanceof HTMLDialogElement){if(g==="b"&&m==="commissionBoard"&&Nn(h,"#allOrders").length)return Ht("allOrders").click();if(g==="b"&&h.matches("#specSheet[data-preset-chosen]"))return Ht("applySpecs").click();if(g==="b"||g==="menu"&&h.querySelector("#startMenu"))return h.close();if(g==="x"&&h.querySelector("#eraseKey"))return Ht("eraseKey").click();if(g==="y"&&h.querySelector("#doneKey"))return Ht("doneKey").click()}else if(h instanceof ShadowRoot){if(g==="b")return h.getElementById("leaveMap").click();if(g==="x")return h.getElementById("openGifts").click();if(g==="y")return h.getElementById("journalOpen").click()}else{if(g==="menu")return Ht("help").click();if((m==="world"||m==="desk")&&!h.classList.contains("testing")&&g==="view")return u.map();if(m==="world"){if(h.classList.contains("testing"))return o(),u.pad(d,t());if(g==="lb"||g==="rb")o(Sc(r,s??r[0],g==="lb"?-1:1));else if(s&&(g==="a"||g==="b")){let w=s;o(),g==="a"&&w.click();return}else s&&(g||d.lx||x||d.rx||d.ry)&&o();return g==="down"?Ht("library").click():u.pad(d,t())}if(g==="b"&&m!=="titleScreen")return Ht(m==="desk"?"shut":m==="atelier"?"leave":"bench").click();if(m==="desk"){if(g==="y")return h.querySelector(".deskNav button").click();if(g==="x")return u.inventory()}}let b=m==="atelier"&&h.querySelector("[data-stock].lit");if(b||h instanceof HTMLElement&&h.matches("main")){if(e(d,b?"stock":"viewer"),d.xHeld){c=!!(d.lx||x);return}}else d.ry&&h instanceof HTMLElement&&nm(h,d.ry*p*620);if(g==="lb"||g==="rb")return im(h,g==="lb"?-1:1);if(!(h instanceof ShadowRoot)&&(g==="lt"||g==="rt"))return im(h,g==="lt"?-1:1,!0);!d.lx&&!x&&(c=!1);let y=c?0:d.direction;y||g==="a"?rv(h,y,g==="a"):wo(h)})}var qr="river-gate";function Mo(n,e){let t=n.items.findIndex(i=>i.id&&i.id===e);return t<0?null:mo(n,t)}function ov(n,e,t){let i=Mo(n,e);return i&&t.push(i),i}function So(n,e){return e===qr?n.shop.shift.rep:n.regions?.[e]??0}function To(n,e,t){let i=Math.max(0,So(n,e)+t);return e===qr?n.shop.shift.rep=i:(n.regions??={})[e]=i,i}var Oa=n=>(n.day-1)*1440+n.shift.minute;function av(n,e,t,i,r,s){if(!Number.isSafeInteger(r)||r<0||r>n.silver||!Number.isFinite(s)||s<=Oa(n.shop)||!t||!i)return null;let o=Mo(n.shop,e);if(!o)return null;n.silver-=r;let a={id:"gift-"+e,patronId:t,regionId:i,item:o,fee:r,arrival:s,status:"sent"};return n.shipments??=[],n.shipments.push(a),a}function Ah(n){for(let e of n.shipments??[])e.status==="sent"&&e.arrival<=Oa(n.shop)&&(e.status="arrived")}function lv(n,e,t,i){let r=n.shipments?.find(s=>s.id===e);return r?.status!=="arrived"?!1:(r.reply=t,r.status="answered",To(n,r.regionId,i),!0)}function nr(n){return[n.pending,...n.held??[]].filter(e=>e?.length)}function cv(n,e,t){let i=nr(n),r=i.find(o=>t!=null?o[0].id===t:o[0].commission?.orderId===e);n.pending=r??[];let s=i.filter(o=>o!==r);s.length?n.held=s:delete n.held}function za(n,e){if(e){for(let t of[...n.items,...nr(n).flat()])t.commission?.orderId===e&&delete t.commission;n.forgeOrder===e&&(n.forgeOrder=null)}}var dv=`<svg class="labour dawn" viewBox="0 0 280 100" aria-hidden="true">
<defs><linearGradient id="sunrise" x2="0" y2="1"><stop stop-color="#6483a1"/><stop offset=".67" stop-color="#ffc278"/><stop offset="1" stop-color="#ff9347"/></linearGradient><radialGradient id="halo"><stop stop-color="#fffaca"/><stop offset="1" stop-color="#ffcd5e" stop-opacity="0"/></radialGradient></defs>
<rect width="280" height="100" fill="#101d38"/><g fill="#ffefc6">${Array.from({length:33},(n,e)=>`<circle cx="${e*71%279}" cy="${e*e*7%65}" r="${e%3*.4+.4}"/>`).join("")}</g>
<rect class="daylight" width="280" height="100" fill="url(#sunrise)"/>
<path class="moon" fill="#fff5cb" d="M74 12a17 17 0 1 0 14 26A19 19 0 0 1 74 12"/>
<g class="sun"><circle cx="189" cy="33" r="55" fill="url(#halo)"/><circle cx="189" cy="33" r="16" fill="#fffbd8"/></g>
<path fill="#494044" d="M0 56L32 44L66 60L122 40L160 67L202 56L220 65L258 42L280 53V100H0Z"/>
<path fill="#1e1c20" d="M0 64L41 73V59H35L60 42L82 59H77V77L110 82L157 76L181 81L224 67V52L219 55L231 28L243 55L237 52V68L280 50V100H0Z"/>
<path fill="#edb565" d="M53 62h5v7h-5zM63 62h5v7h-5z"/></svg>`;function uv(n){for(let e of n.orders)e.patronId??=["osric","edwin","matthias","agnes"][e.id],e.regionId??=qr,e.orderId??="village-"+(n.orderSerial=(n.orderSerial??0)+1)}var Tc=4,WS=15,ni=[{name:"Nails",count:10,ore:1,energy:8,mastery:10,seconds:3,price:3,xp:18},{name:"Horseshoes",count:4,ore:2,energy:11,mastery:25,seconds:4,price:7,xp:22},{name:"Charcoal",count:3,ore:2,energy:10,seconds:2.5,price:0,xp:10},{name:"Gather hardwood",count:2,ore:0,energy:18,seconds:6,price:0,xp:6}],Ac=[35,51,96,210],Kt=[["Osric","Village carpenter","The millwright finally laid the sill. Can you keep my lads in nails until the roof goes on?",100,3,2],["Edwin","Stablemaster","Six horses still stand barefoot. The south road is all flint.",24,2,3],["Matthias","Travelling merchant","Three marked daggers for the river fair. My buyers know good work.",3,2,4],["Agnes","Household steward","His lordship wants a ceremonial sword with a Swept guard for the oath taking.",1,4,8]];function tn(n){n.assistant=!1,cn(n);let e=n.shift??={minute:420,rep:0,relations:[0,0,0,0],goods:[0,0],queue:[],orders:[],message:"",tools:!1,debt:0};if(e.queueUnit!=="minutes"){for(let t of e.queue)t.left*=WS;e.queueUnit="minutes"}return!e.visitsStarted&&Je(n)>=30&&(e.visitsStarted=!0,zi(n).length||e.orders.push({id:0})),uv(e),e}var rm=[0,2,5,10];function Eh(n,e){return Je(n)>=30&&n.shift.rep>=rm[e]&&(e!==3||n.shift.relations[2]>0)}var zi=n=>n.shift.orders.filter(e=>e.due||Eh(n,e.id));function Rh(n,e){let t=tn(n),i=e.id;return!Eh(n,i)||!t.orders.includes(e)||e.due?!1:(e.due=n.day+Kt[i][4],e.pay=Ac[i]+Math.max(0,t.relations[i])*2,!0)}function Ec(n){if(Je(n)<30)return"First visitors at Smithing 30";let e=rm.findIndex((t,i)=>i>0&&!Eh(n,i));return e<0?"All visitor ranks unlocked":Kt[e][1]+" \xB7 "+rm[e]+" renown"+(e===3&&n.shift.relations[2]<=0?" and merchant trust":"")}var sm=[{name:"Black coffee",gain:8,price:1},{name:"Bread & cheese",gain:15,price:2}];function hv(n,e){let t=n.shop,i=tn(t),r=sm[e];if(!r||t.stamina>=120||n.silver<r.price||i.meals?.[e]===t.day)return"";let s=Math.min(r.gain,120-t.stamina);return n.silver-=r.price,t.stamina+=s,(i.meals??=[])[e]=t.day,r.name+" \xB7 +"+s+" stamina"}function Ch(n){let e=Je(n),i=[[5,"Choose your mark"],[10,"First dagger"],[12,"First sword"],[30,"Visiting customers and axes"],[40,"Fine steel"],[50,"First mace"],[70,"First polearm"],[72,"Tier V swords"],[75,"More discoveries"],[122,"Masterwork Tier V swords"],[125,"Lower refining costs"]].find(([r])=>e<r);return e>=25+n.end*25?"Raise Endurance in Perks to keep learning":i?i[1]+" at Smithing "+i[0]:"Next goal \xB7 Earn "+(n.shift.rep+1)+" renown"}function Xr(n){let e=Math.floor(tn(n).minute),t=Math.floor(e/60);return[t,e%60].map(i=>String(i).padStart(2,"0")).join(":")+" \xB7 "+(t<6?"Night":t<12?"Morning":t<17?"Afternoon":t<21?"Evening":"Night")}function fv(n){let e=n.shop,t=tn(e),i=t.minute<420?420-t.minute:1860-t.minute;pv(n,i),t.minute=420,e.energy=100,e.stamina=120}function Rc(n,e,t=!1){return Math.round(e*10*(n.shift?.tools?.9:1)*(1-Math.min(.2,(t?n.helperXP/10:Je(n))*.002)))/10}function pv(n,e){if(!Number.isFinite(e)||e<=0)return;let t=e,i=n.shop,r=tn(i);for(r.minute+=e;r.minute>=1440;){if(r.minute-=1440,i.day++,i.energy=100,i.helper){r.debt+=Tc;let a=Math.min(r.debt,n.silver);n.silver-=a,r.debt-=a,r.message="Mira received "+a+" silver. Balance due "+r.debt}let s=new Set;r.orders=r.orders.filter(a=>a.due&&a.due<=i.day?(za(i,a.orderId),s.add(a.id),r.rep=Math.max(0,r.rep-1),r.relations[a.id]--,r.message=Kt[a.id][0]+" left disappointed. \u22121 renown",!1):!0);let o=[3,2,1,0].find(a=>!s.has(a)&&!r.orders.some(l=>l.id===a)&&Eh(i,a));Je(i)>=30&&o!=null&&zi(i).length<3&&r.orders.push({id:o})}for(uv(r),Ah(n);t>0&&r.queue.length;){let s=r.queue[0],o=Math.min(s.left,t);if(t-=o,s.left-=o,s.left>0)break;if(s.outputs){for(let[c,d]of s.outputs)i.stock[c]+=d;cn(i),i.helperXP+=s.xp,r.message="Mira finished "+s.name,r.queue.shift();continue}let a=ni[s.id];s.id===3?i.stock[0]+=s.output:s.id===2?i.stock[1]+=s.output:r.goods[s.id]+=s.output;let l=uo(Math.floor(i.helperXP/10),[0,5,0,0][s.id]).q;ho(i,[9,10,1,0][s.id],s.output,l),i.helperXP+=a.xp,r.queue.shift(),r.message="Mira finished "+qn[l]+" \xB7 "+s.output+" "+a.name+" \xB7 +"+a.xp+" XP"}}function om(n,e,t){let i=tn(n),r=ni[e],s=e===2?0:2;if(!r||!n.helper||i.debt||!Number.isInteger(t)||t<1||t>10||n.energy<t*r.energy||n.stock[s]<t*r.ore)return!1;n.energy-=t*r.energy,n.stock[s]-=t*r.ore;for(let o=0;o<t;o++)i.queue.push({id:e,left:[45,60,30,30][e],day:n.day,output:e===2&&n.helperXP>=100?4:r.count});return cn(n),!0}function Ha(n,e){let t=n.shift.orders.find(i=>i.id===e&&i.due);return n.items.filter(i=>i.id&&(!i.commission||i.commission.orderId===t?.orderId)&&i.quality&&i.quality!=="Rough"&&(e===2?i.type===3:i.type===0&&i.parts?.[1]===2)).sort((i,r)=>+!!r.commission-+!!i.commission||i.value-r.value)}function kh(n,e){let t=n.shop,i=tn(t),r=e.id,[s,,,o,,a]=Kt[r];if(!i.orders.includes(e)||!(e.due>t.day))return"";let l=[];if(r<2){if(i.goods[r]<o)return"";i.goods[r]-=o}else{let c=Ha(t,r).slice(0,o);if(c.length<o)return"";for(let d of c)ov(t,d.id,l)}return za(t,e.orderId),n.silver+=e.pay,i.deliveries??=[],i.deliveries.push({...e,items:l,day:t.day}),To(n,e.regionId,a),i.relations[r]++,i.orders.splice(i.orders.indexOf(e),1),s+" paid "+e.pay+" silver \xB7 +"+a+" renown"}var ti=null;function Ih(n,e,t,i,r,s=!1){if(ti)return;let o=e==="Until morning";ti=n;let a=document.createElement("dialog");a.id="working",a.oncancel=u=>u.preventDefault(),a.innerHTML='<small>RIVER GATE \xB7 AT WORK</small><h2></h2><progress max="1"></progress><p></p>',o&&(a.querySelector("small").textContent="RIVER GATE \xB7 REST"),a.querySelector("h2").textContent=e,a.querySelector("h2").insertAdjacentHTML("afterend",(o?dv:j1(e))+'<div id="temper"></div>'),document.body.append(a),a.showModal();let l=performance.now();a.querySelector("p").textContent=t.toFixed(1)+" seconds remaining",a.querySelector("progress").value=0;let c=-1,d=setInterval(()=>{let u=(performance.now()-l)/1e3;if(!o&&Math.floor(u*1.6)!==c&&(c=Math.floor(u*1.6),i(/Refining|Salvage/i.test(e)?85+Math.random()*45:c%2?460:290)),a.querySelector("progress").value=u/t,a.querySelector("p").textContent=Math.max(0,t-u).toFixed(1)+" seconds remaining",u<t)return;if(clearInterval(d),a.close(),a.remove(),s){r(()=>{ti=null});return}ti=null;let h=[...n.stock],f=n.xp,g=n.serial;if(r(),o){i(530);return}let x=n.stock.map((m,v)=>m===h[v]?"":(m>h[v]?"+":"")+(m-h[v])+" "+Wt[v]).filter(Boolean),p=document.createElement("div");p.className="receipt",p.textContent=[n.serial!==g?n.items[0].name:e,...x,"+"+(n.xp-f)+" XP"].join(" \xB7 "),document.body.append(p),setTimeout(()=>p.remove(),3200),i(730)},80)}function mv(n,e){return n<420?420-n+e:n>=1320?1860-n+e:e+(n+e>1320?540:0)}function ir(n,e){let t=tn(n.shop).minute;pv(n,mv(t,e))}function rr(n,e,t=!1){let i=n.shift.minute+(t?e:mv(n.shift.minute,Math.ceil(e))),r=[Math.floor(i/60)%24,Math.floor(i%60)].map(s=>String(s).padStart(2,"0")).join(":");return e+" min \u2192 "+(i>=1440?"D"+(n.day+Math.floor(i/1440))+" ":"")+r}function gv(n){let e=pc(n).slice(1).map(([[t,i],[r,s],o],a)=>({name:"Refine "+Wt[r],inputs:[[t,i],[1,1]],outputs:a===6?[[r,s],[3,1]]:[[r,s]],energy:10,minutes:30,min:o,xp:12+a*2,item:null}));for(let t of n.items)t.id||e.push({name:"Smelt "+t.name,inputs:[[1,1]],outputs:[[Math.max(4,t.tier+2),2]],energy:16,minutes:45,min:0,xp:14+t.tier*4,item:t});return e}function xv(n,e){let t=tn(n);if(!n.helper||t.debt||!e||n.helperXP<e.min*10||n.energy<e.energy||e.inputs.some(([i,r])=>n.stock[i]<r)||e.item&&!n.items.includes(e.item))return!1;e.item&&n.items.splice(n.items.indexOf(e.item),1);for(let[i,r]of e.inputs)n.stock[i]-=r;return n.energy-=e.energy,cn(n),t.queue.push({...e,day:n.day,left:e.minutes}),!0}function vv(n,e){let t=tn(n);if(!Number.isInteger(e)||e<1||e>=t.queue.length)return!1;let[i]=t.queue.splice(e,1),r=ni[i.id];for(let[s,o]of i.inputs??[[i.id===2?0:2,r.ore]])n.stock[s]+=o;return i.item&&n.items.push(i.item),i.day===n.day&&(n.energy=Math.min(100,n.energy+(i.energy??r.energy))),cn(n),!0}var ws=["hammer","quench","grind"];function am(n){let e=(n-1)*15;return{hammer:95+e,quench:85+e,grind:90+e}}function yv(n,e,t,i,r,s,o,a){if(!nx(n,e,t,i,r))return!1;let{d:l,tier:c,mat:d}=Lr(e,t),u=am(c),h={difficulty:l,ceiling:uc(Je(n),l)},f=o&&{patronId:o.patronId,orderId:o.orderId,regionId:o.regionId};return n.pending=Array.from({length:r},()=>({id:++n.serial,type:e,parts:[...t],material:d,...vc(e)&&{plan:Vr(e,t,a??Gr(e,o?.request?.intent??(e===4?2:0)))},stamp:{...i},commission:f,stage:"hammer",results:{},challenges:{hammer:{...h,minutes:u.hammer,stamina:16},quench:{...h,minutes:u.quench,stamina:12},grind:{...h,minutes:u.grind,stamina:12}}})),n.stock[1]-=r,n.stock[d]-=2*r,cn(n),s(),!0}function Ph(n){return n.pending.reduce((e,t)=>e+ws.slice(ws.indexOf(t.stage)).reduce((i,r)=>i+t.challenges[r].stamina,0),0)}function Lh(n,e,t){return!n.pending.length||n.pending[0].id!==e?!1:(n.pending=[],t(),!0)}function qS(n){let e=ws.map(r=>n.results[r]),t=Math.min(e.every(r=>r.score>=90)?3:2,n.challenges.hammer.ceiling,...e.map(r=>r.gradeCap??3)),i=Math.min(...e.map(r=>r.valueFactor??1));return{...ix(n.type,n.parts,n.stamp,t,i),id:n.id,material:n.material,...n.plan&&{plan:n.plan,finished:mh(n.type,n.parts,n.material,n.plan,n.results)},commission:n.commission,results:n.results}}function Cc(n,e,t,i,r,s){let o=n.shop,a=o.pending;if(!a.length||a[0].id!==e||a.some(u=>u.stage!==t||u.results[t]))return!1;let l=a.reduce((u,h)=>u+h.challenges[t].stamina,0);if(o.stamina<l)return!1;let c=a.map(u=>i(u,u.challenges[t],r));for(let u of c){let h=u.gradeCap??3,f=u.valueFactor??1;if(!Array.isArray(u.reasons)||!u.reasons.every(g=>typeof g=="string")||!Number.isFinite(u.score)||u.score<0||u.score>100||!Number.isInteger(h)||h<0||h>3||!Number.isFinite(f)||f<0||f>1||!["continue","scrap"].includes(u.disposition))throw Error("Invalid stage result")}let d=ws[ws.indexOf(t)+1];return o.pending=[],a.forEach((u,h)=>{let f=u.results[t]=c[h],{tier:g,d:x}=Lr(u.type,u.parts);ms(o,u.challenges[t].stamina,d?0:28+g*7,!0,x+50),f.disposition!=="scrap"&&(d?(u.stage=d,o.pending.push(u)):o.items.unshift(qS(u)))}),ir(n,a.reduce((u,h)=>u+h.challenges[t].minutes,0)),s(),!0}var Bn=["Base","Center","Tip"],Ms=5,Nh=12;function Bh(n){return 3600-200*Math.max(0,n.ceiling-1)}var Ao=(n,e)=>Math.min(100,n*100/e),dm=n=>n===1?-1:1,Dh=(n,e,t)=>n+dm(e)*t*.24,lm=5+1e-9,Ga=n=>Math.abs(n-50)<=lm;function um(n,e,t){let i=Ao(n.lift,t),r=n.angle,s=0,o=0,a=100,l=0;if(!Number.isFinite(n.lift)||n.lift<0||!Number.isInteger(r/Ms)||r<0||r>100)throw Error("Invalid contact");function c(p){if(!Number.isFinite(p)||p<s||p>n.lift)throw Error("Invalid contact time");let m=Dh(r,e,Ao(s,t))-50,v=Dh(r,e,Ao(p,t))-50;(p>s||n.lift===0)&&(a=Math.min(a,m,v),l=Math.max(l,m,v),o+=(p-s)*(m*m+m*v+v*v)/3),s=p}for(let p of n.turns){if(p.at>=t)throw Error("Turn after sweep");if(c(p.at),r+=p.delta,Math.abs(p.delta)!==Ms||r<0||r>100)throw Error("Invalid turn")}s<t&&n.lift>t&&c(t),c(n.lift);let d=[];a<-lm&&d.push("angle-low"),l>lm&&d.push("angle-high"),Ga(i)||d.push(i<50?"early":"late");let u=Math.sqrt(o/(n.lift||1)),h=Math.max(0,1-Math.max(0,u-4)/30),f=Math.max(0,1-Math.max(0,Math.abs(i-50)-5)/40),g=(55*h+45*f)*Math.min(1,i/20),x=Bn[e].toLowerCase();return{score:d.length?Math.min(99,Math.round(g)):100,reasons:(d.length?d:["steady"]).map(p=>x+"-"+p)}}function cm(n,e){let t=n.map((c,d)=>um(c,d,e)),i=t.map(c=>c.score),r=Math.max(...i)-Math.min(...i),s=t.flatMap(c=>c.reasons);r>=20&&s.push("uneven");let o=i.reduce((c,d)=>c+d)/Bn.length,a=o===100?100:Math.round(.89*(o-r*.15)),l=t.map(({score:c,reasons:d},u)=>c===100?0:(Ao(n[u].lift,e)<45||Ga(Ao(n[u].lift,e))&&d.some(g=>g.endsWith("-low"))?1:-1)*(100-c)/100);return{score:a,reasons:s,stockLeft:l,weakest:i.indexOf(Math.min(...i))}}var hm=(n,e,t)=>{if(t.passes.length!==Bn.length)throw Error("Expected three passes");let i=Bh(e),r=cm(t.passes,i),{score:s,reasons:o,stockLeft:a}=r;if(t.rework){if(r.score>=90)throw Error("Edge already excellent");let l=[...t.passes];l[r.weakest]=t.rework;let c=cm(l,i);a=c.stockLeft,s=Math.min(c.score,r.score+Nh);let d=Bn[r.weakest].toLowerCase();o=[...c.reasons,"reworked-"+d,...r.reasons.filter(u=>u.startsWith(d+"-")).map(u=>"first-"+u)],s<c.score&&o.push("limited")}return{score:s,reasons:o,stockLeft:a,disposition:"continue",gradeCap:s>=90?3:s>=75?2:s>=50?1:0,valueFactor:.5+s/200}};function fm(n,e){let t=n.pending,i=cm(e,Bh(t[0].challenges.grind)),r=t.reduce((a,l)=>a+l.challenges.grind.stamina,0),s=t.reduce((a,l)=>a+l.challenges.grind.minutes,0),o=Math.ceil(r/2);return{section:i.weakest,stamina:o,minutes:Math.ceil(s/2),eligible:i.score<90&&n.stamina>=r+o}}function bv(n,e,t,i){let r=n.shop;if(r.pending[0]?.id!==e||r.pending[0].stage!=="grind")return!1;let s=t.rework&&fm(r,t.passes);return s&&!s.eligible?!1:Cc(n,e,"grind",hm,t,()=>{s&&(ms(r,s.stamina,0,!0),ir(n,s.minutes)),i()})}function Uh(n,e){let t=i=>n.includes(e.toLowerCase()+"-"+i);return[t("angle-low")&&t("angle-high")?"angle unsteady":t("angle-low")?"angle low":t("angle-high")?"angle high":"",t("early")?"ended early":t("late")?"ended late":""].filter(Boolean).join(", ")||"steady"}function Mv(n,e=!0){let{score:t,reasons:i}=n,r=t>=90?"Excellent":t>=75?"Good":t>=50?"Fair":"Rough",s=["Edge "+t+"/100",r];e&&s.push(...Bn.map(a=>a+" "+Uh(i,a))),i.includes("uneven")&&s.push("Uneven edge");let o=Bn.find(a=>i.includes("reworked-"+a.toLowerCase()));if(o){let a=i.filter(l=>l.startsWith("first-")).map(l=>l.slice(6));s.push(o+" reworked (was "+Uh(a,o)+")"),i.includes("limited")&&s.push("Gain capped at +"+Nh)}return s.join(" \xB7 ")}function Sv(n){return n&&!n.reasons.includes("automatic")?'<p class="edge-report">'+Mv(n)+"</p>":""}function Tv(n){if(!n||n.reasons.includes("automatic"))return"";if(n.score>=90)return" The edge is even from base to tip.";let e=Bn.find(r=>Uh(n.reasons,r)!=="steady");if(!e)return" I can still see where the edge was reworked.";let t=r=>n.reasons.includes(e.toLowerCase()+"-"+r),i=" at the "+e.toLowerCase();return t("early")?" The edge looks rushed"+i+".":t("late")?" You lingered too long"+i+".":" The angle wanders"+i+"."}var _v=n=>Ga(n)?Math.round(n):n<45?Math.floor(n):Math.ceil(n),wv=(n,e)=>`
  <div class="readout">${e}<span class="${n}-text"></span></div>
  <div class="gauge"><b class="${n}"></b></div>`;function Av(n,e,t,i){let r=n.pending[0],s=r.challenges.grind,o=Bh(s),a={passes:[]},l=document.createElement("dialog");l.id="grind",l.setAttribute("aria-labelledby","wheel-title"),l.innerHTML=`
    <small>Grinding wheel \xB7 3 of 3</small>
    <h2 id="wheel-title"></h2>
    <div class="passes">${Bn.map(O=>"<div>"+O+"<span></span></div>").join("")}</div>
    <div class="scene" aria-hidden="true">
      <div class="stone"></div><div class="blank"><b></b></div><div class="glint">\u2726</div>
    </div>
    <div class="play">
      ${wv("angle","Angle")}${wv("time","Lift")}
      <p>Use \u2190 / \u2192 to keep the angle in the bracket. Hold Space or Contact, then release in the lift bracket. Aim for 45\u201355 on both.</p>
      <div class="keys">
        <button aria-label="Lower angle">\u2190</button>
        <button class="primary" autofocus>Contact</button>
        <button aria-label="Raise angle">\u2192</button>
      </div>
    </div>
    <p role="status"></p>
    <button class="redo" hidden></button>
    <button class="accept primary" hidden>Finish &amp; stock</button>
    <button class="setAside">Set aside</button>`;let c=O=>l.querySelector(O);c("h2").textContent=e;let d=[...l.querySelectorAll(".passes div")],u=c(".play"),h=c("[role=status]"),f=c(".angle"),g=c(".time"),x=c(".blank"),p=c(".angle-text"),m=c(".time-text"),[v,b,y,w,E]=l.querySelectorAll("button"),M=0,R=0,A=0,_=0,T,P;function I(O){let Q=Ao(O,o),de=Math.max(0,Math.min(100,Dh(R,M,Q)));f.style.left=de+"%",g.style.left=Q+"%",x.style.transform="rotate("+(de-50)/5+"deg)",p.textContent=_v(de)+" \xB7 "+(Ga(de)?"Aligned":de<45?"Raise \u2192":"\u2190 Lower"),m.textContent=_v(Q)+" \xB7 "+(T===void 0?"Ready":Ga(Q)?"Lift now":Q<45?"Hold":"Late")}function N(O){M=O,R=[30,70,25][M],u.hidden=!1,w.hidden=E.hidden=!0,l.style.setProperty("--section",String(O)),d.forEach((Q,de)=>Q.classList.toggle("current",de===M)),d[M].querySelector("span").textContent=dm(M)>0?"Drifts \u2192":"\u2190 Drifts",h.textContent=(a.passes.length===Bn.length?"Rework \xB7 ":"")+Bn[M]+" pass \xB7 Adjust even while holding.",b.focus(),I(0)}function W(){u.hidden=!0,d[M].classList.remove("current");let O=hm(r,s,a);if(h.textContent=Mv(O,!1),r.plan){let{values:de}=mh(r.type,r.parts,r.material,r.plan,{hammer:r.results.hammer,quench:r.results.quench,grind:O});h.textContent+=" \xB7 "+de[1].toFixed(2)+" kg \xB7 Balance "+de[2]+" cm from the "+(r.type===4?"hand":"guard")}if(E.hidden=!1,E.focus(),a.rework||O.score>=90)return;let Q=fm(n,a.passes);w.hidden=!1,w.disabled=!Q.eligible,w.textContent="Rework "+Bn[Q.section]+" \xB7 +"+Q.minutes+" min \xB7 "+Q.stamina+" stamina",h.textContent+=Q.eligible?". One retry replaces this pass, even if worse. Gain up to "+Nh+" points.":". Too little stamina for rework.",w.onclick=()=>{!w.hidden&&!w.disabled&&!a.rework&&N(Q.section)}}function G(){let O=Math.max(0,performance.now()-A);I(O),O<o&&(_=requestAnimationFrame(G))}function B(O,Q){u.hidden||T!==void 0||document.hidden||(T=O,A=Q,P={angle:R,turns:[],lift:0},l.classList.add("holding"),G())}function k(O,Q){if(u.hidden||document.hidden||R+O<0||R+O>100)return;let de=T===void 0?0:Math.max(0,Q-A);de>=o||(R+=O,T!==void 0&&P.turns.push({at:de,delta:O}),I(de))}function U(){T=void 0,cancelAnimationFrame(_),l.classList.remove("holding")}function H(){T!==void 0&&(U(),I(0),h.textContent="Contact interrupted. Hold again to restart this pass.")}function $(O,Q){if(T!==O)return;if(document.hidden)return H();U(),P.lift=Math.max(0,Q-A);let de=um(P,M,o);d[M].querySelector("span").textContent=Uh(de.reasons,Bn[M]),a.passes.length===Bn.length?a.rework=P:a.passes.push(P),a.passes.length<Bn.length?N(a.passes.length):W()}let ie=c(".setAside");ie.onclick=()=>{H(),un("Set the piece aside? Your next attempt starts at the first grinding pass.",()=>{ae(),i()})},xi.set(l,O=>{if(!O){T==="pad"&&H();return}let{press:Q,direction:de,lift:le}=O;if(Q==="b")return ie.click();if(u.hidden){Q==="x"&&!w.hidden&&w.click(),Q==="a"&&E.click();return}let ye=performance.now();if(le)return $("pad",ye);Math.abs(de)===1&&k(de*Ms,ye),Q==="rt"&&B("pad",ye)}),b.onpointerdown=O=>{O.button!==0||T!==void 0||(b.setPointerCapture(O.pointerId),B(O.pointerId,O.timeStamp))},b.oncontextmenu=O=>O.preventDefault(),b.onpointerup=O=>$(O.pointerId,O.timeStamp),b.onlostpointercapture=O=>{T===O.pointerId&&H()};for(let O of[v,y]){let Q=O===v?-Ms:Ms;O.onpointerdown=de=>{de.button===0&&k(Q,de.timeStamp)},O.onclick=de=>{de.detail||k(Q,de.timeStamp)}}l.oncancel=O=>O.preventDefault(),l.onkeydown=O=>{if(O.stopPropagation(),O.repeat&&(O.key===" "||O.key==="Enter"))return O.preventDefault();u.hidden||O.altKey||O.ctrlKey||O.metaKey||["ArrowLeft","ArrowRight"," "].includes(O.key)&&(O.preventDefault(),O.key===" "?B("space",O.timeStamp):k(O.key==="ArrowLeft"?-Ms:Ms,O.timeStamp))},l.onkeyup=O=>{O.key===" "&&T==="space"&&(O.preventDefault(),$("space",O.timeStamp))},window.addEventListener("blur",H),document.addEventListener("visibilitychange",H);function ae(){U(),window.removeEventListener("blur",H),document.removeEventListener("visibilitychange",H),l.close(),l.remove()}E.onclick=()=>{!l.open||E.hidden||(ae(),t(a))},document.body.append(l),l.showModal(),N(0)}var Hi=[{id:qr,name:"River Gate",kingdom:"Acworth",kind:"Home",patron:"mara",contact:"Captain Mara",type:0,stage:"hammer",taste:"even shaping",fee:1,minutes:60},{id:"woolford",name:"Woolford",kingdom:"Wulfhamstead",kind:"Market",patron:"nell",contact:"Nell the factor",type:3,stage:"grind",taste:"a clean finish",fee:3,minutes:180,refers:"ashwick"},{id:"bellminster",name:"Bellminster",kingdom:"Thornburh",kind:"Guild",patron:"roan",contact:"Guildmaster Roan",type:0,stage:"quench",taste:"a sound quench",fee:5,minutes:300,refers:"highcourt"},{id:"ashwick",name:"Ashwick",kingdom:"Ashwold Keep",kind:"Estate",patron:"enid",contact:"Lady Enid",type:0,stage:"grind",taste:"a clean finish",fee:6,minutes:420,via:"woolford"},{id:"highcourt",name:"Highcourt",kingdom:"Eorlstan",kind:"Royal seat",patron:"steward",contact:"Royal Steward",type:0,stage:"hammer",taste:"even shaping",fee:9,minutes:600,via:"bellminster"}],$r=n=>Hi.find(e=>e.id===n),Yr=n=>n.shipments??[],kc=(n,e)=>!e.via||n.archive?.some(t=>t.patronId===e.patron)||Yr(n).some(t=>t.introduction===e.id||t.patronId===e.patron);function pm(n){let e=new Set(Yr(n).map(t=>t.item.id));return n.shop.items.filter(t=>Number.isSafeInteger(t.id)&&t.id>0&&!t.commission&&!e.has(t.id))}function mm(n,e){let t=n.results?.[e.stage]?.score;return n.type!==e.type?{good:!1,reason:"I was looking for a "+zt[e.type].toLowerCase()+"."}:t!=null&&t<70?{good:!1,reason:"I need "+e.taste+" ("+e.stage+" "+t+"/100)."}:{good:!0,reason:t==null?"Just the design I asked for.":"You gave me "+e.taste+" ("+e.stage+" "+t+"/100)."}}function gm(n,e){return Yr(n).reduce((t,i)=>i.patronId===e.patron?Math.max(t,i.arrival+1440):t,0)}function Ev(n,e,t,i){let r=$r(t),s=Oa(n.shop);if(!Number.isFinite(n.silver)||!r||!kc(n,r)||s<gm(n,r)||!pm(n).some(a=>a.id===e))return null;let o=av(n,e,r.patron,r.id,r.fee,s+r.minutes);return o&&i(),o}function Ic(n){Ah(n);let e=!1;for(let t of Yr(n)){if(t.status!=="arrived")continue;let i=$r(t.regionId);if(!i||i.patron!==t.patronId)continue;let{good:r,reason:s}=mm(t.item,i),o=r&&!Yr(n).some(d=>d.patronId===i.patron&&d.recognition),a=o&&i.refers?$r(i.refers):void 0,l=o?2:r?1:0,c=(r?"I\u2019ll display it here. ":"Thank you. I\u2019ve passed it to the town stores. ")+s+(a?" I\u2019ve written to "+a.contact+" at "+a.name+".":"");lv(n,t.id,c,l)&&(t.recognition=l,a&&(t.introduction=a.id,To(n,a.id,1)),e=!0)}return e}var Fh=14,sr=[{name:"Apprentice",skill:0,marks:[16,17,18]},{name:"Journeyman",skill:3,marks:[3,5,8,10,11]},{name:"Artisan",skill:8,marks:[0,1,6,7,12,14]},{name:"Master",skill:15,marks:[2,4,9,13,15]}],Cv=n=>sr.filter(e=>n>=e.skill).length-1,kv=[{patronId:"osric",client:"Osric",title:"The working knife",finish:0,brief:"A working knife for the mill. I\u2019ll supply the ore for your nail work. Show me an even shape."},{patronId:"mara",client:"Captain Mara",title:"Last Crossing",finish:2,brief:"My brother fights at Marl Ford. Give him a straight blade, plain guard, chestnut grip and plain pommel. He needs to strike back the instant he blocks."},{patronId:"iven",client:"Quartermaster Iven",title:"First Light",finish:0,brief:"For my patrol in Blackthorn Wood, fit a straight blade with a short guard, flax grip and stepped pommel. I want to keep a mace at arm\u2019s length."},{patronId:"iven",client:"Quartermaster Iven",title:"Tide Line",finish:1,brief:"This one goes on parade. Pay special attention to the finished edge."},{patronId:"nell",client:"Nell the factor",title:"Market day",finish:2,brief:"I want a knife to set out at my stall. A clean finish will draw the crowd."},{patronId:"roan",client:"Guildmaster Roan",title:"The Winter Hall",finish:0,brief:"A sword for the guild exhibition. Show us consistency across all three stages."},{patronId:"enid",client:"Lady Enid",title:"The Orchard",finish:2,brief:"I want a sword to present at court. The finish must be immaculate."},{patronId:"steward",client:"Royal Steward",title:"Vigil",finish:1,brief:"A ceremonial sword for the hall. I need an even shape from end to end."},{patronId:"edric",client:"King Edric",title:"The King\u2019s Oath",finish:0,brief:"Bring a sword worthy of the oath hall."}];function Iv(n){return Math.max(n.letterSerial??0,n.count+ +!!n.active)}function Rv(n,e){let t=kv[e],i=Hi.find(f=>f.patron===t.patronId),r=e===8?"highcourt":i?.id??qr,s=e===0||e===4?3:0,o=e===0||e===7?["hammer"]:e===1?["hammer","quench"]:e===3||e===4||e===6?["grind"]:ws,a=[0,0,40,60,55,65,75,75,90][e],l=e>=6?2:1,c=[20,30,42,48,50,65,90,100,180][e],d=e===0?5:e===1?6:0,u=e===8?Oh(n).referral:void 0,h=e===8&&u?"I remember your work for "+u.client+" on "+u.title+". "+t.brief:t.brief;return{...t,request:mx(e),brief:h,index:e,regionId:r,type:s,focus:o,minimum:a,tier:l,fee:c,deposit:d,orderId:"letter-"+Iv(n),days:e===0?5:3,material:e===8?5:4}}function Oh(n){let e=new Set(n.archive.filter(i=>i.excellent).map(i=>i.title)).size,t=n.archive.find(i=>i.referral&&(n.trust?.[i.patronId]??0)>=4&&So(n,i.regionId)>=6&&i.regionId!==qr);return{excellent:e,referral:t,ready:n.legacyCourt||!!t&&e>=3&&n.skill>=15}}function Ss(n){return n.active?[n.active,...n.otherBriefs??[]]:[]}function Pv(n){if(n.count<4)return[Rv(n,n.count)];let e=[2,3];for(let t of[4,5,6,7]){let i=Hi.find(r=>r.patron===kv[t].patronId);kc(n,i)&&(n.archive.some(r=>r.patronId==="iven"&&r.referral)||So(n,i.id)>0||n.royal)&&e.push(t)}return(n.royal||Oh(n).ready)&&e.unshift(8),e.map(t=>Rv(n,t))}function Pc(n){let e=Ss(n);return[...e,...Pv(n).filter(t=>!e.some(i=>i.index===t.index))]}function Eo(n,e){if(e)return Ss(n).find(t=>t.orderId===e)??n.shop.shift?.orders.find(t=>t.due&&t.orderId===e)}function Ro(n){let e=n.shop.forgeOrder;return e===void 0?n.active:Eo(n,e)}function Co(n,e,t){if(e?.index!=null&&n.active!==e){let i=Ss(n);if(!i.includes(e))throw Error("Unknown commission");n.otherBriefs=i.filter(r=>r!==e),n.active=e}n.shop.forgeOrder=e?.orderId??null,cv(n.shop,e?.orderId,t)}function Lv(n,e){if(e.index<2||!Ss(n).includes(e)||nr(n.shop).some(r=>r[0].commission?.orderId===e.orderId))return!1;za(n.shop,e.orderId);let[t,...i]=Ss(n).filter(r=>r!==e);return n.active=t,n.otherBriefs=i,!0}function xm(n){return n.active??Pc(n)[0]}function zh(n,e=xm(n).index){if(Ss(n).some(i=>i.index===e))return!1;let t=Pv(n).find(i=>i.index===e);return t?(n.letterSerial=Iv(n)+1,n.otherBriefs=Ss(n),n.active={...t,due:n.shop.day+t.days-1},Co(n,n.active),n.silver+=t.deposit,e||(n.shop.stock[2]+=6),e<2&&(n.shop.stock[1]++,n.shop.stock[4]+=2),!0):!1}function Dv(n){let e=n.shop;for(let t of Ss(n)){let i=nr(e).find(r=>r[0].commission?.orderId===t.orderId);i?t.attempt=i[0].id:t.attempt&&(t.index<2&&!t.replacement&&!e.items.some(r=>r.id===t.attempt)&&(e.stock[1]++,e.stock[4]+=2,t.replacement=!0),delete t.attempt)}}function Kr(n,e,t=1){let i=ws.map(M=>e.results?.[M]?.score??0),r=Math.min(...i),s=n.focus.map(M=>({key:M,score:e.results?.[M]?.score??0})),o=s.reduce((M,R)=>M.score<=R.score?M:R),a=t>n.due,l=e.commission&&e.commission.orderId!==n.orderId?"This piece belongs to another commission.":!e.id||e.type!==n.type?"Bring a signed "+(n.type?"working knife":"sword")+".":e.tier<n.tier||(e.material??e.tier+3)<n.material?"I need tier "+n.tier+" or better.":o.score<n.minimum?"Try another piece. Your "+o.key+" score was "+o.score+" and I need "+n.minimum+".":n.index===8&&e.quality!=="Masterwork"?"Bring a Masterwork for the oath hall.":"",c=!l,d=c&&!a&&o.score>=75,u=c&&!a&&n.finish===e.f?5:0,h=c?n.fee-n.deposit+u+(e.value||0):0,f=c&&!a&&r>=90&&e.quality==="Masterwork",g=c?d?2:1:0,x=["I\u2019ll send Captain Mara to your forge.","I\u2019ll recommend you to Quartermaster Iven.","I\u2019ll recommend you to Guildmaster Roan and Nell the factor.","I\u2019ll vouch for you before the guild.","I\u2019ll recommend your forge to the estate steward.","I\u2019ll send my recommendation to court.","I\u2019ll recommend you to the king.","I\u2019ll put your name before the king.","I\u2019ll recommend your forge to the royal household."][n.index],p=["the millers","my company","the watch","the other officers","the traders","the guild","my household","the other stewards","my knights"][n.index],m=gx(n.request,e),v=m&&(m.parts?m.style?"":n.request.intent===0?"It\u2019s slow to come back after a block.":"The blade falls short of the reach I asked for.":"Those aren\u2019t the parts I asked for."),b=d&&!v,y=ox(g,b?x:"",p),w=a?"You kept me waiting. I\u2019ll take it, but the extra silver stays in my purse.":d?{hammer:"The shape is true.",quench:"The steel took the quench well.",grind:"That\u2019s a clean finish."}[o.key]:"I\u2019ll take it. Next time, "+{hammer:"keep the shape more even.",quench:"take more care with the quench.",grind:"give the edge a steadier finish."}[o.key],E=l||(v||w)+" "+y;return{accepted:c,checks:s,late:a,strong:d,excellent:f,bonus:u,paid:h,standing:g,verdict:E,referral:b,praise:y,mismatch:v}}function Nv(n,e,t){let i=n.active;if(!i||!n.shop||!n.signature||!n.shop.items.includes(t))throw Error("No active delivery");let r=Kr(i,{...t,f:n.finish},n.shop.day);if(!r.accepted||!Mo(n.shop,t.id))throw Error(r.verdict);let{paid:s,excellent:o,strong:a,verdict:l,standing:c}=r,{orderId:d,patronId:u,regionId:h,title:f,client:g}=i,x=r.late?0:a?2:1,p={...n.trust,[u]:(n.trust?.[u]??0)+x};To(n,h,c);let v=n.archive.filter(E=>E.title===f).length>=2&&!o?0:e?2:1,b={...structuredClone(t),orderId:d,patronId:u,regionId:h,title:f,client:g,f:n.finish,paid:s,gain:v,trustGain:x,standing:c,verdict:l,excellent:o,referral:r.referral,...i.request&&{request:structuredClone(i.request),promise:r.praise},day:n.shop.day};za(n.shop,d);let[y,...w]=n.otherBriefs??[];return{...n,active:y,otherBriefs:w,trust:p,royal:n.royal||i.index===8,skill:n.skill+v,silver:n.silver+s,count:n.count+1,finish:0,archive:[b,...n.archive]}}function Ts(n){return[1,2,3].includes(n?.trialHits)?n.trialHits:0}function Va(n){let e=Ts(n);return e===3?"\u2713 Tested":e?"Testing \xB7 "+e+"/3":"Untested"}var XS={refine:"M17 2c2 8-5 8-3 15-3-2-4-4-4-6-8 9-2 19 6 19s15-8 7-20c1 5-2 6-2 6 2-7-4-14-4-14Z M16 30c-6-2-4-7 0-11 0 4 7 7 0 11Z",smelt:"M3 7h24l-4 5-4 13H9L6 12Zm3 5h17M11 15l2 7m-7 7h16M27 15s-5 6 0 6 0-6 0-6Z",trade:"M16 3v24m-6 1h12M3 10l13-4 13 4M7 9l-5 11h10Zm18 0-5 11h10ZM2 20q5 7 10 0m8 0q5 7 10 0",forge:"M2 14h9v-3h18v6h-5c-6 4-5 7 0 9v2H9v-2c5-2 6-6 2-7-4 0-7-2-9-5ZM12 14h17M17 7l-2-4m6 4 3-5M8 6l3 2",rest:"M19 3A13 13 0 1 0 29 21 12 12 0 0 1 19 3ZM24 6l1.5 4L30 11l-4.5 1L24 16l-1.5-4L19 11l3.5-1Z",poster:"M8 4h17q5 0 4 6h-5m0 13V8q0-4 2-4M8 4Q5 4 5 8v15m-3 0h18q0 5 3 5H6q-4 0-4-5ZM24 23h3q0 5-4 5M10 10h9m-9 4h9m-9 4h5",market:"M3 12l4-8h18l4 8ZM3 12q2 8 7 1 6 7 12 0 5 7 7-1M6 16v12h20V16M4 28h24M12 28v-8h8v8M11 12l2-8m6 0 2 8",food:"M4 12h19v5q0 10-10 10T4 17Zm19 2h4q5 0 1 6l-6 2M3 29h22M10 9c-4-4 3-4 0-7m6 7c-4-4 3-4 0-7",display:"M5 22h22M7 27V13m18 14V13M13 18V7l3-5 3 5v11m-9-2h12M16 18v8m-2 1h4M3 29h26",knight:"M5 5l11-3 11 3v10q0 9-11 15Q5 24 5 15ZM16 6v20M9 10h14m-12 3h10"};function As(n){return'<svg aria-hidden="true" viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="'+XS[n]+'"/></svg>'}function Es(n,e){return'<div class="spread">'+[n,e].map(([t,i],r)=>'<div class="leaf"><button class="leafTitle" aria-pressed="'+!r+'" aria-controls="leaf'+r+'">'+t+'</button><div class="leafBody" id="leaf'+r+'">'+i+"</div></div>").join("")+"</div>"}var Hh=n=>`<svg viewBox="0 0 180 120" aria-hidden="true"><defs><linearGradient id="iron${n}" x2=".8" y2="1"><stop stop-color="#656057"/><stop offset=".34" stop-color="#fbedd0"/><stop offset=".58" stop-color="#89867d"/><stop offset=".8" stop-color="#dfd5bb"/><stop offset="1" stop-color="#575349"/></linearGradient></defs><g fill="url(#iron${n})" stroke="#393229" stroke-width="1.4">${n===0?[0,1,2].map(e=>`<g transform="translate(${48+e*36} 15) rotate(${12-e*13} 4 42)"><path d="M0 9H10L8 76L4 94L1 77Z"/><path d="M-7 4L0 0H12L17 4V12L10 15H-3L-7 12Z"/><path d="M-7 4L-2 8H11L17 4" fill="none"/></g>`).join(""):`<path d="M55 108Q33 72 43 43C58 -4 122 -4 137 43Q147 72 125 108L105 101C144 15 36 15 75 101Z"/><path fill="none" stroke="#655b4c" stroke-width="3" d="M62 96C5 -5 175 -5 118 96"/>${[0,1].map(e=>[0,1,2].map(t=>`<circle fill="#211d18" cx="${90+(e?1:-1)*[32,36,32][t]}" cy="${41+21*t}" r="3.8"/>`).join("")).join("")}`}</g></svg>`;function ko(n,e,t){let i=ni[e],r=tn(n),s=t*i.count,o=t*i.energy,a=t*i.ore,l=Number.isInteger(t)&&t>=1&&t<=10&&n.stamina>=o&&n.stock[2]>=a,c=r.orders.find(d=>d.id===e&&d.due);return{j:i,qty:s,energy:o,ore:a,make:l,seconds:t*Rc(n,i.seconds),stock:r.goods[e],sale:r.goods[e]>=s?rh(n,9+e,s,i.price/i.count):0,order:c?Kt[e][0]+" \xB7 "+r.goods[e]+" / "+Kt[e][3]+" \xB7 Due day "+(c.due-1):""}}function Bv(n,e,t){let{make:i,j:r,ore:s,energy:o,qty:a}=ko(n,e,t);if(!i)return"";let l=Array.from({length:t},()=>uo(Je(n),e*5).q),c=ms(n,o,t*r.xp,!0,r.mastery);if(!c)return"";n.stock[2]-=s;for(let d of l)n.shift.goods[e]+=r.count,ho(n,e+9,r.count,d);return e||(n.practice+=t),c+" \xB7 "+Pr(l)+" \xB7 Added "+a+" "+r.name}function Gh(n,e,t){let i=n.shop,{qty:r,sale:s}=ko(i,e,t);return!s||!Number.isInteger(t)||t<1?"":(i.shift.goods[e]-=r,cn(i),n.silver+=s,"Sold "+r+" \xB7 +"+s+" silver")}function Uv(n,e,t,i,r){let{j:s,qty:o,energy:a,ore:l,make:c,seconds:d,stock:u,sale:h,order:f}=ko(n,e,t),g=i?c?"Finished goods stay in stock for orders.":"Check your ore and stamina.":"Visit the Forge to make tools.";return{drawing:'<div id="drawing" class="toolArt">'+Hh(e)+"</div>",list:`<div class="eyebrow">Tools <span>In stock</span></div><div class="toolKinds">${ni.slice(0,2).map((x,p)=>`<button data-good="${p}" class="${e===p?"lit":""}" >${Hh(p)}${x.name} \xB7 ${n.shift.goods[p]}</button>`).join("")}</div>
 <p>${f||g}</p> <p>${o} ${s.name.toLowerCase()} \xB7 ${l} iron ore \xB7 ${a} stamina<br>Trains to Smithing ${s.mastery} \xB7 Common sale \xB7 ${s.price*t} silver</p>
 <div class="eyebrow">Stock \xB7 ${u}</div><p>${Pr(cn(n)[9+e])||"None yet"}</p>
 <div class="sale"><button id="sellTools" ${h?"":"disabled"}>Sell ${o}${h?" \xB7 "+h+" silver":""}</button></div>`,purchase:`<div role="status">${r||(!i||!c?g:l+" iron ore \xB7 "+a+" stamina \xB7 ~"+s.price*t+" silver")}</div><button id="makeTools" ${i&&c?"":"disabled"}>Make ${o} ${s.name} \xB7 ${rr(n,e?60:45)}</button>`,ore:l}}var $S=["Nails","Horseshoes","Marked daggers","Swept guard sword"],vm=n=>n?.type??(n?.id===2?3:n?.id===3?0:void 0),Zr=n=>n.title??$S[n.id],Wa=n=>n.client??Kt[n.id][0];function Fv(n,{atForge:e,start:t,test:i,inspect:r,changed:s}){let o=n.shop,a=document.createElement("dialog");a.id="commissionBoard",a.setAttribute("aria-labelledby","boardTitle"),document.body.append(a),a.onclose=()=>a.remove();let l=new Map;function c(v,b,y="",w=!1,E=!0){let M=String(l.size);return l.set(M,b),`<button data-task="${M}" ${y?'id="'+y+'"':""} class="${w?"orderPrimary":""}" ${E?"":"disabled"}>${v}</button>`}function d(v){return nr(o).find(b=>b[0].commission?.orderId===v.orderId)}let u=v=>o.items.filter(b=>b.commission?.orderId===v.orderId);function h(v){if(!v.due)return"Available";let b=d(v)?.[0];if(b)return"Resume \xB7 "+b.stage;if(v.id!=null){let w=v.id<2?o.shift.goods[v.id]:Ha(o,v.id).length;return w>=Kt[v.id][3]?"Ready to deliver":w+" / "+Kt[v.id][3]+" in stock"}let y=u(v);return y.length?y.some(w=>Kr(v,w,o.day).accepted)?"Ready to deliver":"Review work":v.draft?"Design in progress":"Accepted"}function f(v,b=!1,y){Co(n,v,y),a.close(),s(),t(v,b)}function g(v){v&&delete v.draft,f(v)}function x(v,b){let y=v.index!=null?Kr(v,b,o.day):null,w=b.value||5,E=y?.accepted?c("Deliver \xB7 Review finish",()=>{o.items.includes(b)&&(Co(n,v),a.close(),s(),r(b))},"",!0):"",M=i&&b.parts?c((Ts(b)===3?"Practice":"Test")+" at straw knight",()=>{a.close(),i(b.id)}):"",R=c("Sell \xB7 "+w+" silver",()=>un("Sell #"+b.id+" for "+w+" silver? The commission stays open.",()=>{Mo(o,b.id)&&(n.silver+=w,s(),m(v,"Sold #"+b.id+" \xB7 +"+w+" silver"))})),A=c("Scrap & restart",()=>un("Scrap #"+b.id+" and restart this commission? Materials are spent.",()=>{Mo(o,b.id)&&g(v)}));return`<div class="orderPiece"><strong>${b.name} \xB7 #${b.id}</strong> \xB7 ${Va(b)}
      ${y&&!y.accepted?"<p>"+y.verdict+"</p>":""}
      <div class="orderActions">${E+M+R+A}</div></div>`}function p(v){let b=v.id!=null,y=b?Kt[v.id][4]:v.days,w=v.due?v.due-Number(b):null,E=b?v.pay??Ac[v.id]+Math.max(0,o.shift.relations[v.id])*2:v.fee,M=b?Kt[v.id][3]+" \xD7 "+Zr(v)+(v.id>1?" \xB7 Common or better":""):zt[v.type]+" \xB7 Tier "+v.tier+"+ \xB7 "+v.focus.join(", ")+(v.minimum?" \u2265 "+v.minimum:" preferred")+(v.index===8?" \xB7 Masterwork":""),R=`<small>${Wa(v)} \xB7 ${w?w<o.day?"Late":"Due day "+w:y+" days"}</small>
      <h2>${Zr(v)}</h2><p>\u201C${b?Kt[v.id][2]:v.brief}\u201D</p>
      <div class="orderTerms">${M}<br>${E} silver${b?"":" + stock value"+(v.deposit?" \xB7 "+v.deposit+" deposit included":"")}</div>`;if(!v.due)return R+c("Accept & start",()=>{(b?Rh(o,v):zh(n,v.index))&&f(b?v:n.active)},"startOrder",!0);let A=d(v),_=u(v);if(A){let T=A[0],P=o.stamina>=Ph({...o,pending:A});R+=`<p>#${T.id} \xB7 Materials reserved${P?"":" \xB7 Rest before continuing"}</p>`,R+='<div class="orderActions">'+c("Resume "+T.stage,()=>f(v,!0),"resumeOrder",!0,P)+c("Scrap & restart",()=>un("Discard the unfinished work and restart? Committed materials are spent.",()=>{Co(n,v),Lh(o,T.id,()=>{})&&g(v)}),"scrapOrder")+"</div>"}else{if(v.draft){let T=v.draft.parts.filter(Boolean).length;R+="<p>Design saved \xB7 "+T+" / "+v.draft.parts.length+" parts selected</p>"}R+=c(v.draft?"Resume design":_.length?"Start another piece":"Start work",()=>f(v),"startOrder",!_.length),v.draft&&(R+=c("Restart design",()=>un("Clear the selected parts and plan? No materials have been spent on this design.",()=>g(v))))}if(b){let T=v.id,P=T<2?o.shift.goods[T]:Ha(o,T).length;R+='<div class="orderActions">'+c("Deliver from stock \xB7 "+P+" / "+Kt[T][3],()=>{let I=kh(n,v);I&&(s(),m(null,I))},"sendOrder",!0,P>=Kt[T][3]),T<2&&ko(o,T,1).sale&&(R+=c("Sell one batch",()=>{let I=Gh(n,T,1);s(),m(v,I)})),R+="</div>"}return R+=_.map(T=>x(v,T)).join(""),R}function m(v=null,b=""){l.clear();let y=[...Pc(n),...zi(o)],w=Ro(n),E=I=>y.filter(N=>!!N.due===I).map(N=>{let W=String(l.size);return l.set(W,()=>m(N)),`<button data-task="${W}" data-brief="${N.index??N.orderId}" aria-expanded="${N.index!=null?N.index===v?.index:N===v}">
        ${As(N===w?"forge":"poster")}<span><b>${Zr(N)}</b>
        ${Wa(N)}<br><em>${N===w?"Selected \xB7 ":""}${h(N)}</em></span></button>`}).join(""),M=E(!0),R=E(!1),A=nr(o).filter(I=>!I[0].commission),_=A.map(I=>c("Resume stock #"+I[0].id,()=>f(null,!0,I[0].id))).join("")+(e&&!A.length?c("Make for stock",()=>f(null),"freeDesign"):"");a.innerHTML=`<div class="boardHead"><h2 id="boardTitle">Commissions</h2>
      <span>Day ${o.day} \xB7 ${n.silver} silver</span><button id="closeBoard" aria-label="Close commissions">\xD7</button></div>
      <div class="boardBody"><div class="orderList">${M?"<small>Active</small>"+M:""}
      ${R?"<small>Available</small>"+R:""}${_}</div>
      ${v?'<button id="allOrders">\u2039 All commissions</button>':""}
      <div class="orderDetail">${b?'<div role="status">'+b+"</div>":""}
      ${v?p(v):'<div class="boardIntro">'+As("poster")+"<h2>Choose a commission</h2><p>Review the brief, work in progress and finished pieces.</p></div>"}
      ${v&&!e?'<div class="orderHint">Select your work here, then walk to the Forge to make it.</div>':""}</div></div>`,a.querySelector("#closeBoard").onclick=()=>a.close(),a.querySelectorAll("[data-task]").forEach(I=>I.onclick=l.get(I.dataset.task));let T=a.querySelector("#allOrders");T&&(T.onclick=()=>m()),(a.querySelector(".orderDetail .orderPrimary:enabled")??a.querySelector(v?".orderDetail button:enabled":"[data-brief]"))?.focus({preventScroll:!0}),v&&a.querySelector(".orderDetail").scrollIntoView({block:"nearest"})}m(),a.showModal(),a.querySelector("[data-brief]")?.focus({preventScroll:!0})}var Io=["Base","Middle","Tip"],ym=200;function bm({difficulty:n},e){let t=n-ih(e,1),i=t>=45?2:t>=15?1:0,r=[[2,2,2],[2,3,1],[3,2,3]][i];return{targets:r,count:r.reduce((s,o)=>s+o),sweep:[1200,1050,900][i],tolerance:[.15,.11,.08][i]}}function _m(n,e){return 1-Math.abs(1-n/e%2)}function wm(n,e){let t=e.strikes.slice(0,n.count);if(e.replace!==void 0){if(!Number.isInteger(e.replace)||!t[e.replace]||t.length!==n.count)throw Error("Invalid correction");e.strikes.length>n.count?t[e.replace]=e.strikes[n.count]:t.splice(e.replace,1)}let i=Io.map(()=>0),r=t.map(({zone:s,elapsed:o})=>{if(!Number.isInteger(s)||!Io[s]||!Number.isFinite(o)||o<ym)throw Error("Invalid strike");i[s]++;let a=Math.abs(_m(o,n.sweep)-.5);return a<=n.tolerance+1e-9?1:a<=2*n.tolerance?.5:0});return{counts:i,timing:r}}var Lc=(n,e,t)=>{let i=bm(e,n.type),{counts:r,timing:s}=wm(i,t);if(s.length!==i.count||t.strikes.length!==i.count+ +(t.replace!==void 0))throw Error("Incomplete or excess hammer input");let o=[],a=0;r.forEach((d,u)=>{let h=i.targets[u];d!==h&&o.push(Io[u].toLowerCase()+(d<h?"-underworked":"-overworked")),a+=Math.min(d,h)});let l=s.reduce((d,u)=>d+u,0)/i.count;l<1&&o.push("off-beat");let c=Math.round(100*(a/i.count)**2*(.4+.6*l));return{score:c,reasons:o.length?o:["even"],disposition:c<10?"scrap":"continue",gradeCap:c>=90?3:c>=75?2:c>=50?1:0,valueFactor:.5+c/200}};function Ov(n,e,t,i){let r=n.challenges.hammer,s=bm(r,n.type),o={strikes:[]},a=document.createElement("dialog");a.id="anvil",a.setAttribute("aria-labelledby","anvil-title"),a.innerHTML=`
    <small>THE ANVIL \xB7 1 OF 3</small>
    <h2 id="anvil-title"></h2>
    <p>Select a zone (1\u20133). Strike (Space) as the line crosses the bracket. Fill each zone to its target.</p>
    <div class="blank" aria-hidden="true"></div>
    <div class="zones">${Io.map((_,T)=>`
      <button><b>${T+1} \xB7 ${_}</b><span></span></button>`).join("")}</div>
    <div class="beat"><i></i><strong></strong></div>
    <p role="status"></p>
    <button class="primary" autofocus>Strike</button>
    <button class="redo" hidden></button>
    <button class="accept" hidden></button>
    <button class="setAside">Set aside</button>`,a.querySelector("h2").textContent=e;let l=[...a.querySelectorAll(".zones button")],c=a.querySelector("strong"),d=a.querySelector(".beat");d.querySelector("i").style.width=s.tolerance*200+"%";let u=a.querySelector("[role=status]"),h=a.querySelector(".primary"),f=a.querySelector(".redo"),g=a.querySelector(".accept"),x=0,p=performance.now(),m=0,v;function b(_){x=_,l.forEach((T,P)=>T.setAttribute("aria-pressed",String(P===x))),h.textContent="Strike \xB7 "+Io[x]}l.forEach((_,T)=>_.onclick=()=>b(T));function y(){c.style.left=_m(performance.now()-p,s.sweep)*100+"%",m=requestAnimationFrame(y)}function w(){document.hidden?v=performance.now():v!==void 0&&(p+=performance.now()-v,v=void 0)}function E(){let{counts:_,timing:T}=wm(s,o),P=T.length===s.count;if(l.forEach((k,U)=>{let H=_[U],$=s.targets[U];k.querySelector("span").textContent=H+"/"+$+" \xB7 "+(H<$?"Low":H>$?"High":"On target"),k.disabled=P}),h.hidden=d.hidden=P,g.hidden=!P,f.hidden=!0,!P){let k=T.at(-1);u.textContent=o.replace!==void 0?"One replacement strike remaining.":T.length+" / "+s.count+" strikes"+(k===void 0?"":" \xB7 "+(k===1?"On beat":k?"Near beat":"Off beat"));return}g.focus(),cancelAnimationFrame(m);let I=Lc(n,r,o),N=I.disposition==="scrap"?"Scrap":"Max "+qn[Math.min(r.ceiling,I.gradeCap??3)],W=I.reasons.map(k=>k==="off-beat"?"Off beat":k==="even"?"Even and on beat":k[0].toUpperCase()+k.slice(1).replace("-"," "));if(n.plan&&I.disposition!=="scrap"){let k=yc(n.type,n.parts,n.plan,I);W.push("Drawn to "+k+" cm of "+n.plan.values[0]+" cm planned")}if(u.textContent=[I.score+"/100",N,...W].join(" \xB7 "),g.textContent=I.disposition==="scrap"?"Scrap \xB7 materials lost":"Commit & continue to Quench",o.replace!==void 0)return;let G=_.some((k,U)=>k>s.targets[U]),B=-1;if(o.strikes.forEach(({zone:k},U)=>{G&&_[k]<=s.targets[k]||(B<0||T[U]<T[B])&&(B=U)}),G||T[B]<1){let k=o.strikes[B].zone;f.hidden=!1,f.textContent="Redo one "+Io[k]+" strike",f.onclick=()=>{o.replace=B,b(G?_.findIndex((U,H)=>U<s.targets[H]):k),p=performance.now(),E(),y(),h.focus()}}}function M(){let _=performance.now(),T=_-p;v!==void 0||h.hidden||T<ym||(o.strikes.push({zone:x,elapsed:T}),p=_,E())}let R=a.querySelector(".setAside");R.onclick=()=>un("Set the piece aside? Your next attempt starts at the first hammer strike.",()=>{A(),i()}),xi.set(a,_=>{if(!_)return;let{press:T,direction:P}=_;if(T==="b")return R.click();h.hidden?(T==="x"&&!f.hidden&&f.click(),T==="a"&&(Lc(n,r,o).disposition==="scrap"?un("Scrap this piece and lose the materials?",()=>g.click()):g.click())):T==="rt"?M():P&&b((x+Math.sign(P)+l.length)%l.length)}),h.onclick=M,a.oncancel=_=>_.preventDefault(),a.onkeydown=_=>{if(_.stopPropagation(),_.repeat&&[" ","Enter"].includes(_.key))return _.preventDefault();h.hidden||_.altKey||_.ctrlKey||_.metaKey||(_.key===" "?(_.preventDefault(),M()):/^[123]$/.test(_.key)&&b(Number(_.key)-1))};function A(){cancelAnimationFrame(m),document.removeEventListener("visibilitychange",w),a.close(),a.remove()}g.onclick=()=>{g.hidden||!a.open||(A(),t(o))},document.addEventListener("visibilitychange",w),document.body.append(a),b(0),E(),a.showModal(),y()}var Gv=4400,Mm=3.3,Vv=Math.expm1(Mm);function zv(n){let e=Math.min(1,Math.max(0,n/Gv));return 100*(Math.expm1(Mm*e)/Vv)}function Hv(n){return Gv*Math.log1p(n/100*Vv)/Mm}function Wv(n){let e=Math.max(0,n-1),t=8-2*e;return{low:60-t,high:60+t,tolerance:25-2*e}}function qv(n,e){let{low:t,high:i,tolerance:r}=Wv(e),s=Math.max(t-n,n-i),o=n>=100?"timeout":n<t?"early":n>i?"late":"ideal",a=s<=0?0:s<=7?1:s<=15?2:s<=r?3:4;return{reason:o,label:["Excellent","Good","Fair","Poor","Critical failure"][a],grade:Math.max(0,e-[0,0,1,2,3][a]),factor:[1,.92,.85,.6,0][a],pitch:[784,587,440,262,110][a]}}function Xv(n,e,t,i,r,s,o){let{low:a,high:l,tolerance:c}=Wv(t),d=document.createElement("dialog");d.id="heat",d.onkeydown=T=>{T.repeat&&(T.key==="Enter"||T.key===" ")&&T.preventDefault()},d.oncancel=T=>T.preventDefault(),d.innerHTML=`
    <small>HEAT TREATMENT</small>
    <h2>${e} \xB7 Unfinished</h2>
    <div class="metalView"></div>
    <div class="scale"><span>Low</span><b>Ideal</b><span>High</span></div>
    <div class="track"><em></em><i></i><strong>\u25B2</strong></div>
    <p role="status">Drag to inspect \xB7 Max ${qn[t]}<br>Aim for gold. Outside the bronze band, the piece is lost.</p>
    <button class="primary" autofocus>Heat Treat</button>
    <button class="setAside">Set aside</button>`;let u=d.querySelector(".metalView"),h=d.querySelector("strong"),f=d.querySelector("button"),g=d.querySelector("p"),x=d.querySelector("h2"),p=n.parentElement;u.append(n),n.style.visibility="visible",d.style.setProperty("--ideal",a+"%"),d.style.setProperty("--span",l-a+"%"),d.style.setProperty("--margin",c+"%"),document.body.append(d),d.showModal();let m,v,b,y=!1;function w(){p.prepend(n),d.close(),d.remove()}let E=d.querySelector(".setAside");E.onclick=()=>{m===void 0&&(w(),o())},xi.set(d,T=>{if(T?.press==="b"&&m===void 0)return E.click();T?.press===(m!==void 0&&!y?"rt":"a")&&f.click()});function M(T){h.style.left=T+"%",u.style.setProperty("--heat",String(T/100)),d.classList.toggle("approaching",!y&&T>=a-c&&T<a)}function R(T){if(y)return;y=!0,cancelAnimationFrame(b),document.removeEventListener("visibilitychange",_),M(T);let P=qv(T,t),I=P.reason==="early",N=Math.abs(Hv(T)-Hv(I?a:l)),W=P.reason==="timeout"?"Time ran out":P.reason==="ideal"?"Right on target":(I?"Early":"Late")+" by "+Math.ceil(N)+" ms";x.textContent=P.label+(P.factor?" \xB7 "+qn[P.grade]:" \xB7 Piece lost"),g.textContent=W+" \xB7 "+r(T),u.classList.add("cooled"),i(P.pitch),setTimeout(()=>i(P.pitch*(P.factor?1.5:.75)),130),f.textContent=P.factor?"Continue to Grind":"Return to Design",f.onclick=G=>{G.detail>1||(w(),s())}}function A(){if(y||v!==void 0)return;let T=zv(performance.now()-m);if(T>=100)return R(100);M(T),b=requestAnimationFrame(A)}function _(){document.hidden&&v===void 0?(v=performance.now(),cancelAnimationFrame(b)):!document.hidden&&v!==void 0&&(m+=performance.now()-v,v=void 0,A())}f.onclick=T=>{E.hidden=!0,m=T.timeStamp,x.textContent=e+" \xB7 Heating",g.innerHTML="The arrow speeds up. Watch for the glow.<br>Quench inside the gold band.",f.textContent="Quench",i(196),f.onclick=P=>{v===void 0&&P.detail<2&&R(zv(P.timeStamp-m))},document.addEventListener("visibilitychange",_),_(),A()}}var $v=(n,e,t)=>{let i=qv(t,e.ceiling);return{score:Math.round(i.factor*100),reasons:[i.reason],disposition:i.factor?"continue":"scrap",gradeCap:i.grade,valueFactor:i.factor}};var xt=n=>document.getElementById(n),Vh=["I","II","III","IV","V"],Dc=n=>Li[n].map(()=>1),qa=(n,e=Dc(n))=>({type:n,parts:e,m:16});function Yv(n){return'<svg viewBox="0 0 60 36" width="47"><g fill="'+["#a8794b","#424140","#8c6350","#6c6053","#948478","#aaa9a4","#b6c2cb","#fce4b6","#d7ccf5"][n]+'">'+(n===0?'<path d="M2 20L36 4l19 4v12L20 34 2 31Z"/><path fill="#0006" d="M20 21L55 8v12L20 34Z"/><path stroke="#ffe2b265" d="M10 21L43 6M16 22L51 8"/>':n<3?'<path d="M4 26L9 13 24 5 34 9 43 7 57 23 49 31 24 33Z"/><path fill="#fff4" d="M9 13L24 5 34 9 21 21Z"/><path fill="#0007" d="M21 21L34 9 38 24 57 23 49 31 24 33Z"/>':'<path d="M4 18L37 5 54 9 58 20 23 33 2 29Z"/><path fill="#0006" d="M4 18L23 22 54 9 58 20 23 33 2 29Z"/><path fill="#fff4" d="M4 18L23 22 23 33 2 29Z"/><path fill="none" stroke="#fff9" d="M4 18L23 22 54 9"/>')+"</g></svg>"}function Nc(n){let e=n+3;return'<span aria-hidden="true" class="supplyIcon" style="background-position:'+e%4*100/3+"% "+Math.floor(e/4)*50+'%"></span>'}function Kv(n,e,t,i,r,s,o,a,l){let c=!1,d=xt("atelier"),u=document.querySelector("section"),h=document.querySelector("main");xt("families").className="categoryBar",xt("families").setAttribute("role","group"),xt("families").setAttribute("aria-label","Forge categories");let f=!1,g=0,x=!1,p=0,m=0,v=0,b=0,y="",w=zt.map((B,k)=>Dc(k).fill(0)),E=new Map;function M(){d.hidden||(window.scrollTo(0,0),u.style.visibility="",d.hidden=!0,h.prepend(u),xt("parts").hidden=!1,xt("bench").classList.add("active"),document.body.classList.remove("designing"))}let R=(B,k=-1)=>'<img alt="" src="'+i(B,k)+'">';function A(B=!1,k=-1){f=k>=0,g=f?k:0;let U=Ro(n);w=zt.map((H,$)=>Dc($).fill(0)),p=vm(U)??0,m=0,E.clear(),U?.draft&&(w[p]=[...U.draft.parts],m=Math.max(0,w[p].indexOf(0)),U.draft.plan&&E.set(p,U.draft.plan)),x=B,v=b=0,y="",sh(n.shop),document.exitPointerLock?.(),xt("shop").hidden=!0,h.hidden=!0,d.hidden=!1,document.body.classList.add("designing"),window.scrollTo(0,0),xt("bench").classList.remove("active"),xt("display").prepend(u),xt("parts").hidden=!0,a(),P()}function _(){let B=Ro(n);return(f?B?.id===g:vm(B)===p)?B:void 0}function T(){let B=_();B&&!x&&!f&&(B.draft={parts:[...w[p]],plan:E.get(p)},e())}function P(){let B=n,k=B.shop,U=w[p],H=Lr(p,U.map(q=>q||1)),$=Je(k);v=Math.max(0,Math.min(v,k.items.length-1));let ie=k.items[v],ae=x?ie:{...qa(p,U),...B.signature},O=x?Eo(n,ie?.commission?.orderId):_(),Q=O?"\u25C6 "+Zr(O)+" \xB7 "+Wa(O):"Workshop stock",de=U.some((q,K)=>q&&!k.parts[p][K].includes(ps(q))),le=uc($,H.d),ye=Object.values(am(H.tier)).reduce((q,K)=>q+K,0),Pe=k.pending.length?"Resume or scrap unfinished work in Commissions":U.includes(0)?"Select "+Li[p].filter((q,K)=>!U[K]).join(", "):xt("shop").dataset.station!=="3"?"Visit Forge to craft":fo(k)?B.signature?$<H.d?"Requires Smithing "+H.d:de?"Learn this tier at Smelt":k.stamina<go?"Rest to recover stamina":k.stock[1]<1?"Need charcoal":k.stock[H.mat]<2?"Need 2 "+Wt[H.mat]:"":"Choose a mark at the Forge":"Make nails and reach Smithing 5";if(xt("aTop").innerHTML='<div><small>River Gate \xB7 Career</small><b id="forgeSkill">Smithing '+$+"</b><strong>"+B.silver+" silver</strong><span>"+k.stamina+" stamina \xB7 "+Xr(k).slice(0,5)+'</span></div><div><button id="blueprint" '+(x||f?"":"hidden")+'>Design</button><button id="leave">Exit \xD7</button></div>',xt("families").innerHTML=zt.map((q,K)=>'<button data-family="'+K+'" class="'+(!f&&!x&&p===K?"lit":"")+'">'+R(qa(K))+"<span>"+q+"</span></button>").join("")+'<button id="toolsFamily" class="'+(f?"lit":"")+'">'+Hh(1)+'<span>Tools</span></button><button id="stock" class="'+(x?"lit":"")+'">'+As("display")+"<span>Stock \xB7 "+k.items.length+"</span></button>",d.querySelectorAll("#families button").forEach(q=>q.setAttribute("aria-pressed",String(q.classList.contains("lit")))),xt("aTop").querySelector("small").textContent=Q,f){let q=Uv(k,g,1,xt("shop").dataset.station==="3",y);u.style.visibility="hidden",xt("drawing")?.remove(),xt("display").insertAdjacentHTML("beforeend",q.drawing),xt("captionA").innerHTML="<small>Tools \xB7 Batch production</small><h2>"+(g?"Horseshoes":"Nails")+"</h2>",xt("stores").innerHTML=Wt.map((K,ee)=>'<div title="'+K+'" class="'+(ee!==2?"":k.stock[ee]<q.ore?"short":"used")+'">'+Nc(ee)+"<b>"+k.stock[ee]+(ee===2?" <em>\u2212"+q.ore+"</em>":"")+"</b><span>"+K+"</span></div>").join(""),xt("catalog").innerHTML=q.list,se(),xt("purchase").innerHTML=q.purchase;return}xt("captionA").innerHTML="<small>"+(x?ie?"In stock \xB7 Tier "+Vh[ie.tier-1]:"Stockroom":"Design \xB7 "+U.filter(Boolean).length+" / "+U.length+" parts")+"</small><h2>"+(x?ie?.name||"Empty rack":zt[p]+(U[0]?" \xB7 "+Pi(p,0,U[0]):""))+"</h2>",xt("stores").innerHTML=Wt.map((q,K)=>{let ee=x?0:K===1?1:K===H.mat?2:0;return'<div title="'+q+'" class="'+(ee?k.stock[K]<ee?"short":"used":"")+'">'+Nc(K)+"<b>"+k.stock[K]+(ee?" <em>\u2212"+ee+"</em>":"")+"</b><span>"+q+"</span></div>"}).join("");let we=ae?.parts||Dc(ae?.type||0),Re=x?ie?.stats:H.stats,Ce=xt("catalog"),V=Ce.scrollTop,C=p===0?O?.request:void 0,oe=!x&&vc(p)?Vr(p,U,E.get(p)??Gr(p,C?.intent??(p===4?2:0))):void 0,j=Li[p];Ce.innerHTML=x?'<div class="eyebrow '+(k.items.length>1?"stockIndex":"")+'">Workshop inventory <span>'+k.items.length+" pieces</span></div>"+(k.items.map((q,K)=>'<button class="stockRow '+(K===v?"lit":"")+'" data-stock="'+K+'">'+R(q)+"<div>"+q.name+"<span>Tier "+Vh[q.tier-1]+(q.id?" \xB7 \u2116 "+q.id+(q.parts?" \xB7 "+Va(q):""):" \xB7 Salvage")+"</span></div><b>"+(q.value||5)+" silver</b></button>").join("")||"<p>Your rack is empty. Forge a piece to put it up for sale.</p>"):(oe?yx(p,oe,C):"")+'<div class="slotbar">'+j.map((q,K)=>'<button data-slot="'+K+'" aria-pressed="'+(m===K)+'" class="'+(m===K?"lit":"")+'">'+q+"<span>"+(Pi(p,K,U[K])||"Choose")+"</span></button>").join("")+'</div><div class="tierbar">'+["All",...Vh].map((q,K)=>'<button data-tier="'+K+'" class="'+(b===K?"lit":"")+'">'+q+"</button>").join("")+'</div><div class="motifs">'+[1,6,2,7,3,8,4,9,5,10].filter(q=>!b||ps(q)===b).map(q=>{let K=Dc(p);K[m]=q;let ee=k.parts[p][m].includes(ps(q));return'<button class="'+(U[m]===q?"lit":"")+'" data-pattern="'+q+'" '+(C?.parts[m]===q?"data-requested ":"")+'aria-label="'+Pi(p,m,q)+" "+j[m]+(ee?"":" locked")+(C?.parts[m]===q?" requested":"")+'"><i>'+Vh[ps(q)-1]+"</i>"+R(qa(p,K),m)+"<span>"+Pi(p,m,q)+(ee?"":'<small class="lock">Locked</small>')+"</span></button>"}).join("")+"</div>",Ce.innerHTML+=(x&&ie?.parts?"<p>"+we.map((q,K)=>Li[ie.type][K]+" \u2014 "+Pi(ie.type,K,q)).join(" \xB7 ")+"</p>":"")+(Re?'<div class="eyebrow">'+(x?"Appraisal":"Smithing "+$+" / Difficulty "+H.d)+"<span>"+(x?ie.quality:$<H.d?"Locked":"Max \xB7 "+qn[le]+" \xB7 "+co(p,H.tier,le)+" silver")+"</span></div>"+(oe||pi(ie)&&x?"":'<div class="ratings">'+["Damage","Speed","Handling","Length","Weight","Balance"].map((q,K)=>"<div>"+q+" <b>"+Number((+Re[K]).toFixed(2))+'</b><div><div style="width:'+Math.min(100,100*Re[K]/[65,75,70,150,4,70][K])+'%"></div></div></div>').join("")+"</div>"):""),x&&ie&&Ce.insertAdjacentHTML("beforeend",Da(ie)+Sv(ie.results?.grind));function se(){let q=document.createElement("button");q.id="selectCommission",q.setAttribute("aria-haspopup","dialog"),q.innerHTML="<span>Commissions \u203A</span><b></b>",q.querySelector("b").textContent=Q,xt("catalog").prepend(q)}se(),oe&&(xt("designSpecs").onclick=()=>{bx(p,U,oe,C,q=>{E.set(p,q),T(),P(),xt("designSpecs").focus({preventScroll:!0})})}),Ce.scrollTop=V,xt("purchase").innerHTML='<div role="status">'+(y||(x?ie?"After sale \xB7 "+(B.silver+(ie.value||5))+" silver":"Choose Design to begin":Pe||"2 "+Wt[H.mat]+" \xB7 1 charcoal \xB7 "+go+" stamina \xB7 ~"+co(p,H.tier,le)+" silver"))+"</div>"+(x?ie?'<div class="sale">'+(ie.id&&[0,3].includes(ie.type)?'<button id="commission">Commission</button>':"")+'<button id="sellA">Sell \xB7 '+(ie.value||5)+" silver</button></div>":'<button id="newA">New design</button>':'<button id="makeA" '+(Pe?"disabled":"")+">Forge "+zt[p]+" \xB7 "+rr(k,ye)+"</button>"),u.style.visibility=x&&ae?"visible":"hidden",xt("drawing")?.remove(),x?t(ae||qa(p)):xt("display").insertAdjacentHTML("beforeend",'<div id="drawing">'+Z1(U.some(Boolean)?H.d:0)+(U.some(Boolean)?R({...qa(p,U),plan:oe},-2):'<div class="study">'+As("forge")+"<div>Choose a "+j[m].toLowerCase()+" style</div></div>")+"</div>")}d.addEventListener("click",B=>{let k=B.target.closest("button");if(!k||k.disabled||c||ti||k.closest("section"))return;let U=k.dataset,H=n.shop;if(y="",k.id!=="designSpecs"){if(k.id==="selectCommission"||k.id==="commission"&&Eo(n,H.items[v]?.commission?.orderId)?.id!=null){xt("commissions").click();return}if(k.id==="leave"){r();return}if(k.id==="commission"){let $=H.items[v];M(),s($);return}if(k.id==="toolsFamily"&&(f=!0,x=!1),U.good!=null&&(g=+U.good),k.id==="makeTools"&&!ti&&!k.disabled){let $=ko(H,g,1);if(!$.make||xt("shop").dataset.station!=="3")return;Ih(H,$.qty+" "+$.j.name,$.seconds,o,()=>{let ie=Je(H);y=Bv(H,g,1),y&&ir(n,g?60:45),e();let ae=ie<5&&Je(H)>=5||ie<10&&Je(H)>=10;(g!==0||!ae||!y||!l("nails",y))&&P()});return}if(k.id==="sellTools"&&(y=Gh(n,g,1),e(),o(740)),(k.id==="blueprint"||k.id==="newA")&&(x=!1),(["blueprint","newA","stock"].includes(k.id)||U.family!=null)&&(f=!1),k.id==="stock"&&(v=0,x=!0),U.family!=null&&(p=+U.family,b=m=0,x=!1),U.slot!=null&&(m=+U.slot,b=0),U.pattern!=null){w[p][m]=+U.pattern,T();let $=w[p].indexOf(0);$>=0&&(m=$,b=0)}if(U.tier!=null&&(b=+U.tier),U.stock!=null&&(v=+U.stock),k.id==="makeA"){if(xt("shop").dataset.station!=="3")return;let $=_();yv(H,p,w[p],n.signature,1,()=>{$&&delete $.draft,e()},$,E.get(p))&&W();return}if(k.id==="sellA"&&H.items[v]){let $=mo(H,v);n.silver+=$.value||5,y="Sold "+$.name+" \xB7 +"+($.value||5)+" silver",v=Math.max(0,Math.min(v,H.items.length-1)),o(800),e()}U.pattern==null&&U.tier==null&&(xt("catalog").scrollTop=0),x&&["makeA","stock"].includes(k.id)&&window.innerWidth<=800&&window.scrollTo(0,0),(U.family!=null||U.stock!=null||["stock","makeA","sellA","blueprint","newA"].includes(k.id))&&a(),P()}}),document.addEventListener("keydown",B=>{B.key!=="Escape"||c||ti||d.hidden||document.querySelector("dialog[open]")||(B.preventDefault(),r())});function I(){return!!n.shop.pending.length&&n.shop.stamina>=Ph(n.shop)}function N(){ti||!I()||(A(),W())}function W(){let B=n.shop,k=B.pending[0],{id:U,stage:H}=k;c=!0,p=k.type,w[p]=[...k.parts],k.plan&&E.set(p,k.plan);let $=Eo(n,k.commission?.orderId),ie=($?Zr($)+" \xB7 ":"")+zt[p]+" \xB7 "+Xr(B).slice(0,5)+" \xB7 "+k.challenges[H].minutes+" min \xB7 "+k.challenges[H].stamina+" stamina";function ae(){c=!1,v=m=b=0,x&&(w.forEach(Q=>Q.fill(0)),E.clear()),a(),P(),window.scrollTo(0,0)}function O(){c=!1,r()}if(H==="hammer"){Ov(k,ie,Q=>{if(!Cc(n,U,H,Lc,Q,e))return ae();if(B.pending.length)return W();y="Materials spent",ae()},O);return}if(H==="quench"){a(),Xv(u,ie,k.challenges.quench.ceiling,o,de=>(Cc(n,U,H,$v,de,e),y=B.pending.length?"Ready to grind":"Materials spent",B.pending.length&&k.plan?ph(k.results.quench.score)+" \xB7 "+y:y),()=>B.pending.length?W():ae(),O);let Q=k.plan&&[yc(p,k.parts,k.plan,k.results.hammer),k.plan.values[1]];t({...qa(p,k.parts),...k.stamp,wear:.65,drawn:Q});return}Av(B,ie,Q=>{let de=B.xp;if(!bv(n,U,Q,e))return ae();if(B.pending.length)return W();x=!0,y=ie+" \xB7 "+B.items[0].name+" \xB7 +"+(B.xp-de)+" XP",ae()},O)}function G(){Lh(n.shop,n.shop.pending[0]?.id,e)}return{open:A,close:M,image:R,resume:N,scrap:G,canResume:I,running:()=>c,refresh(){!d.hidden&&!xt("heat")&&P()}}}var Zv=`<svg aria-hidden="true" class="defs" xmlns="http://www.w3.org/2000/svg">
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
`;var jv=`:host {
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
`;var vi={Stanburh:[274,423,124,108,11],Oakhaven:[275,734,112,97,8],Eorlstan:[872,133,136,116,1],"Bastards Haven":[518,164,119,101,3],"Ashwold Keep":[759,310,128,106,2],Thorncastel:[1255,381,122,104,5],Dunstanmere:[1025,362,111,94,10],Thornburh:[719,528,118,101,4],Brackenford:[447,603,129,108,6],Acworth:[988,650,159,132,0],Hrafnaburh:[1233,740,116,100,7],Wulfhamstead:[701,754,124,107,9]},Tm=[["Bastards Haven","Stanburh",88,"C449 182 435 235 414 254 S353 267 357 314 S293 367 274 423"],["Stanburh","Brackenford",84,"C312 459 397 413 415 451 S442 470 464 509 Q483 534 447 603"],["Brackenford","Oakhaven",75,"C436 650 406 685 373 709 S313 693 275 734"],["Oakhaven","Wulfhamstead",128,"C298 795 393 795 421 768 S497 741 527 758 S605 797 641 774 Q679 755 701 754"],["Bastards Haven","Eorlstan",100,"C568 160 570 109 627 115 S686 136 714 118 S786 93 810 114 Q842 136 872 133"],["Eorlstan","Ashwold Keep",88,"C853 206 807 195 814 232 S773 274 759 310"],["Bastards Haven","Ashwold Keep",94,"C570 162 586 227 633 222 S671 270 714 281 Q744 291 759 310"],["Bastards Haven","Brackenford",159,"C541 248 511 272 536 318 S555 382 521 413 S499 471 477 497 S455 546 447 603"],["Ashwold Keep","Thornburh",98,"C774 372 709 372 726 422 S694 470 719 528"],["Ashwold Keep","Dunstanmere",89,"C838 328 846 290 885 309 S917 353 956 348 S994 366 1025 362"],["Dunstanmere","Thorncastel",64,"C1073 382 1091 426 1133 407 S1189 393 1255 381"],["Dunstanmere","Acworth",58,"C1020 432 938 394 931 454 S879 524 907 560 S946 607 988 650"],["Thorncastel","Acworth",114,"C1254 435 1200 439 1195 479 S1119 504 1104 553 S1041 620 988 650"],["Brackenford","Thornburh",73,"C495 586 513 529 565 548 S650 499 719 528"],["Thornburh","Acworth",60,"C752 571 766 551 803 558 S838 620 882 624 S936 659 988 650"],["Thornburh","Wulfhamstead",64,"C718 577 661 602 684 651 S677 707 701 754"],["Brackenford","Wulfhamstead",78,"C470 667 537 641 547 681 S593 688 621 720 S666 742 701 754"],["Wulfhamstead","Acworth",68,"C736 747 793 772 820 727 S896 734 930 681 Q957 663 988 650"],["Acworth","Hrafnaburh",61,"C1055 650 1048 703 1102 697 S1154 755 1233 740"]],Xa="Bastards Haven",Rs=Object.keys(vi),Sm=new Map(Rs.map(n=>[n,[]]));Tm.forEach(([n,e,t],i)=>{Sm.get(n).push({to:e,miles:t,index:i,reverse:!1}),Sm.get(e).push({to:n,miles:t,index:i,reverse:!0})});function Jv(n,e){let t=new Set(Rs),i=new Map;for(i.set(n,{miles:0,legs:[]});t.size;){let r,s=1/0;for(let a of t){let l=i.get(a)?.miles??1/0;l<s&&(r=a,s=l)}if(!r)break;let o=i.get(r);if(r===e)return o;t.delete(r);for(let a of Sm.get(r)){let l=o.miles+a.miles;l<(i.get(a.to)?.miles??1/0)&&i.set(a.to,{miles:l,legs:[...o.legs,a]})}}throw new Error("Unreachable kingdom: "+e)}var Am={"Bastards Haven":["#531f38","a b e f h g"],Eorlstan:["#4b92d5","b c r d e"],Stanburh:["#9473ca","g h k l m n"],"Ashwold Keep":["#f8ad21","e d i j k h f"],Dunstanmere:["#aa68bc","d r s t u j i"],Thorncastel:["#26ad76","r A B J C s"],Brackenford:["#20a09c","l k j o p q v m"],Thornburh:["#76b849","j u w x p o"],Acworth:["#e2464d","u t s C D E F x w"],Oakhaven:["#e8803c","n m v q G H"],Wulfhamstead:["#daa128","q p x F I G"],Hrafnaburh:["#6465c9","E D C J K I F"]},Qv={a:[0,-20],b:[698,-20],c:[1170,-20],d:[931,209],e:[689,203],f:[636,263],g:[-10,226],h:[538,294],i:[888,280],j:[822,423],k:[572,399],l:[445,434],m:[409,628],n:[-10,613],o:[576,501],p:[605,634],q:[496,703],r:[1125,174],s:[1134,493],t:[1027,458],u:[892,480],v:[441,677],w:[828,554],x:[797,641],A:[1596,160],B:[1596,549],C:[1171,620],D:[1150,643],E:[1101,670],F:[889,721],G:[464,1012],H:[-10,1012],I:[1002,1012],J:[1596,601],K:[1596,1012]};function ey(n){let e="http://www.w3.org/2000/svg",t=new Map;function i(r,s){if(r>s)return i(s,r).slice().reverse();let o=r+s;if(!t.has(o)){let l=function([c,d],[u,h]){if(Math.hypot(u-c,h-d)<10)return[[c,d],[u,h]];a=a*16807%2147483647;let f=(a/2147483647-.5)*.28,g=[(c+u)/2+(h-d)*f,(d+h)/2-(u-c)*f];return[...l([c,d],g).slice(0,-1),...l(g,[u,h])]},a=r.charCodeAt(0)*5569+s.charCodeAt(0)*5791;t.set(o,l(Qv[r],Qv[s]))}return t.get(o)}for(let[r,[s,o]]of Object.entries(Am)){let a=o.split(" "),l=a.flatMap((d,u)=>i(d,a[(u+1)%a.length]).slice(0,-1)),c=document.createElementNS(e,"path");c.setAttribute("d","M"+l.map(d=>d.map(u=>u.toFixed(1)).join(" ")).join("L")+"Z"),c.setAttribute("fill",s),c.style.setProperty("--ink",s),c.dataset.realm=r,n.append(c)}for(let r of t.values()){let s=document.createElementNS(e,"polyline");s.setAttribute("points",r.map(o=>o.join(",")).join(" ")),n.append(s)}}var ty=(n,e)=>{let t="shade"+n.replaceAll(" ",""),i=e?["#54100c","#a72317","#c63c25","#7b1610","#ffdf88","#761d10"]:["#8a4b22","#e7b773","#ffebbe","#cf8943","#633116","#c48d4c"];return`<svg viewBox="0 0 160 45" preserveAspectRatio="none" aria-hidden="true">
 <defs><linearGradient id="${t}" x1="0" x2="0" y1="0" y2="1">
 <stop stop-color="${i[3]}"/><stop offset=".11" stop-color="${i[2]}"/><stop offset=".29" stop-color="${i[e?1:2]}"/><stop offset=".8" stop-color="${i[1]}"/><stop offset="1" stop-color="${i[3]}"/></linearGradient></defs>
 <g stroke="#492610" stroke-width="1.65" stroke-linejoin="round">
 <path fill="${i[5]}" d="M23 14 2 10 8 25 1 40 24 38 28 21ZM137 14 158 10 152 25 159 40 136 38 132 21Z"/>
 <path fill="${i[0]}" d="m12 37 11 6 4-10m121 4-11 6-4-10"/>
 <path fill="url(#${t})" d="M12 5Q80 1 148 5Q143 21 148 37Q83 34 12 37Q17 21 12 5Z"/>
 </g><path d="M15 7Q80 3 145 7M15 35Q80 32 145 35" fill="none" stroke="${i[4]}" stroke-width="1" opacity=".8"/>
 </svg>`};function ny(n,e){let t,i,r=!1,s;function o(h,f,g=.13,x=1.7){if(!r)return;let p=t.currentTime+f;[1,2,3,4].forEach((m,v)=>{let b=t.createOscillator(),y=t.createGain();b.frequency.value=h*m,b.type="sine",y.gain.setValueAtTime(1e-5,p),y.gain.exponentialRampToValueAtTime(g/[1,3,5,12][v],p+.012),y.gain.exponentialRampToValueAtTime(1e-5,p+x/(v*.7+1)),b.connect(y),y.connect(i),b.start(p),b.stop(p+x+.06)})}function a(){[293.66,440].forEach((h,f)=>o(h,f*.14))}function l(){[392,493.88,587.33,784].forEach((h,f)=>o(h,f*.14))}let c=0,d=[[146.83,293.66,440,392,329.63,293.66,220,246.94],[130.81,261.63,329.63,392,523.25,392,329.63,261.63],[98,196,293.66,392,493.88,392,293.66,246.94],[110,220,329.63,440,392,329.63,293.66,220],[146.83,293.66,440,587.33,659.26,587.33,493.88,440],[130.81,261.63,392,523.25,493.88,392,329.63,261.63],[110,220,329.63,392,440,329.63,261.63,246.94],[146.83,220,293.66,369.99,440,293.66,0,0]];function u(){d[c++%d.length].forEach((h,f)=>{h&&o(h,f*.51,f===0?.125:.075,f===0?3.6:2.1)}),s=setTimeout(u,4080)}return n.onclick=async()=>{t||(t=new AudioContext,i=t.createGain(),i.connect(t.destination)),await t.resume(),n.isConnected&&(r=!r,i.gain.setTargetAtTime(r?.75:0,t.currentTime,.045),r?u():clearTimeout(s),e(n,r?"Mute map music":"Play map music",r?"sound":"muted"),n.setAttribute("aria-pressed",String(r)))},{playDeparture:a,playArrival:l,close(){clearTimeout(s),t?.close()}}}function iy(n,{state:e,save:t,close:i,post:r,openPost:s}){let o=n.attachShadow({mode:"open"});o.innerHTML="<style>"+jv+"</style>"+Zv;let a=X=>o.getElementById(X),l=new AbortController,c=(X,pe)=>window.addEventListener(X,pe,{signal:l.signal}),d="http://www.w3.org/2000/svg",u=1586,h=992,f=(X,pe,Ae)=>Math.min(Ae,Math.max(X,pe)),g=X=>X*X*(3-2*X),x=matchMedia("(prefers-reduced-motion: reduce)"),p=a("world"),m=a("viewport"),v=a("traveler"),b=a("journal"),y=X=>'<svg aria-hidden="true"><use href="#'+X+'"/></svg>',w=(X,pe,Ae)=>{X.setAttribute("aria-label",pe),X.querySelector("use").setAttribute("href","#"+Ae)};o.querySelectorAll(".page-border,.framed").forEach(X=>{X.insertAdjacentHTML("beforeend",'<svg class="ornament" aria-hidden="true"><use href="#corner"/></svg>'.repeat(4))});let E=ny(a("audio"),w);ey(a("realms"));let M={},R=[],A=new Set(["Acworth"]),_="Acworth",T=null,P=null,I=X=>Jv(_,X);function N(X,pe){R.push({from:_,stops:pe.legs.map(Ae=>Ae.to),miles:pe.miles});for(let Ae of pe.legs)A.add(Ae.to);_=X}let W=e.travel?.destinations,G=Array.isArray(W)?W.filter(X=>Rs.includes(X)):[];for(let X of G)N(X,I(X));a("current").textContent=_,a("restLabel").textContent=_===Xa?"Rebel territory":"Current location",v.setAttribute("aria-label","Your horse and wagon in "+_);function B(){e.travel={destinations:G},T&&(e.travel.underway={target:T.dest,progress:T.elapsed/T.duration,paused:T.paused&&!Ie}),t()}let k=!1,U=0,H=(X,pe,Ae)=>{X.style.left=pe/u*100+"%",X.style.top=Ae/h*100+"%"},$=X=>"--pos:"+vi[X][4]%4/3*100+"% "+Math.floor(vi[X][4]/4)*50+"%",ie=(X,pe)=>{let Ae=M[X];Ae.classList.toggle("here",pe),Ae.querySelector(".ribbon").innerHTML=ty(X,pe)+"<b>"+X+"</b>",Ae.setAttribute("aria-label",pe?X+", current location. Open travel journal":"Travel to "+X)};for(let X of Rs){let[pe,Ae,Ue,Qe]=vi[X],Ge=M[X]=document.createElement("button");Ge.className="town",Ge.style.cssText="--tw:"+Ue+"em;--th:"+Qe+"em;"+$(X),H(Ge,pe,Ae),Ge.innerHTML='<span class="town-inner"><span class="sprite"></span><span class="ribbon"></span></span>',X===Xa&&(Ge.classList.add("rebel"),Ge.title="Bastards Haven \xB7 Rebel territory",Ge.querySelector(".town-inner").insertAdjacentHTML("beforeend",`<svg class="rebel-flag" viewBox="0 0 54 47" aria-hidden="true">
   <path d="M4 45V4" stroke="#422714" stroke-width="3"/>
   <circle cx="4" cy="4" r="3" fill="#f4cc70" stroke="#492913"/>
   <path d="M5 6C20 0 31 16 52 7L41 18L50 25Q38 23 32 29C22 29 16 21 5 26Z" fill="#191617" stroke="#d9ae68" stroke-width="1.3"/>
   <path d="M13 10L29 24M14 23L28 11" stroke="#fbe3a8" stroke-width="3"/>
  </svg>`)),ie(X,X===_),a("towns").append(Ge),Ge.addEventListener("pointerenter",ht=>{ht.pointerType==="mouse"&&!K.size&&!k&&de(X)}),Ge.addEventListener("pointermove",ht=>{ht.pointerType==="mouse"&&!K.size&&!k&&P!==X&&de(X)}),Ge.addEventListener("pointerleave",()=>{P===X&&de(null)}),Ge.addEventListener("focus",()=>{(Ge.matches(":focus-visible")||document.body.classList.contains("usingPad"))&&!T&&(ge(X),de(X))}),Ge.addEventListener("blur",()=>{P===X&&de(null)}),Ge.addEventListener("click",ht=>{T||performance.now()<U||ht.detail>1||(X===_?Tt(!1):at(X))})}function ae(X,pe){let Ae;for(let Ue of["dirt","track"])Ae=document.createElementNS(d,"path"),Ae.setAttribute("d",pe),Ae.setAttribute("class",Ue),X.append(Ae);return Ae}let O=Tm.map(([X,pe,,Ae])=>{let[Ue,Qe]=vi[X],Ge="M"+Ue+" "+Qe+Ae,ht=ae(a("roads"),Ge);return{a:X,b:pe,d:Ge,line:ht,length:ht.getTotalLength()}});function Q(X){a("highlight").replaceChildren();for(let pe of X?.legs||[])ae(a("highlight"),O[pe.index].d)}function de(X){if(T)return;P&&M[P].classList.remove("over"),P=X===_?null:X,P&&M[P].classList.add("over");let pe=P?I(P):null;Q(pe),a("instruction").textContent=pe?(P===Xa?"Rebel territory":P)+" \xB7 "+pe.miles+" miles":"Select a town to travel"}let le,ye,Pe,we,Re=0,Ce,V=1,C=0,oe=0,j,se={x:0,y:0},q=!0,K=new Map,ee,L,S,F=()=>le>=ye*1.17;function Y(X,pe,Ae){V=f(Ae,1,3.5),C=f(X,le-Pe*V,0),oe=f(pe,ye-(we+Re)*V,0),p.style.transform="translate3d("+C+"px,"+(oe+Re*V)+"px,0) scale("+V+")",a("out").disabled=V<=1.001,a("in").disabled=V>=3.499}function Z(X,pe,Ae,Ue=300){cancelAnimationFrame(j);let Qe=performance.now(),Ge=C,ht=oe,nn=V;X=f(X,le-Pe*Ae,0),pe=f(pe,ye-(we+Re)*Ae,0);function qt(Un){let Zt=Ue&&!x.matches?g(f((Un-Qe)/Ue,0,1)):1;Y(Ge+(X-Ge)*Zt,ht+(pe-ht)*Zt,nn+(Ae-nn)*Zt),Zt<1&&(j=requestAnimationFrame(qt))}qt(Qe)}function re(X,pe,Ae=V,Ue=300){Z(le/2-X*Pe/u*Ae,ye/2-(Re+pe*we/h)*Ae,Ae,Ue)}function ge(X,pe=V,Ae=300){let[Ue,Qe]=vi[X];re(Ue+(X==="Eorlstan"||X==="Bastards Haven"?25:0),Qe-50,pe,Ae)}function ve(X){let[pe,Ae,,Ue]=vi[X],Qe=Ce*u/Pe,Ge=Ce*h/we;return Ae<(Ue*.8+118)*Ge||X==="Eorlstan"||X==="Bastards Haven"?{x:pe+123*Qe,y:Ae-6*Ge}:X==="Thornburh"||X==="Wulfhamstead"?{x:pe-22*Qe,y:Ae-Ue*.8*Ge}:{x:pe,y:Ae-Ue*.9*Ge}}function Ee(X,pe){se={x:X,y:pe},H(v,X,pe)}function Ve(){let X=ve(_);Ee(X.x,X.y)}function fe(X=!1){let pe=le?[(le/2-C)*u/(Pe*V),(ye/2-oe-Re*V)*h/(we*V)]:null;le=m.clientWidth,ye=m.clientHeight;let Ae=le/ye,Ue=Ae<.7;Re=Ae<1.2?Math.min(61,Math.max(38,ye*.063)):0;let Ge=Ue?Math.min(ye*1.5,le*2.98):Math.min(ye*1.26,le*1.53);Pe=Math.max(le,Ge,Math.min(860,le*1.81)),we=Math.max(ye,Pe/2.01,530)-Re,p.style.setProperty("--topInset",Re+"px"),Ce=Math.min(we/h*1.09,Pe/u*1.13,(we/h+Pe/u)/2),p.style.width=Pe+"px",p.style.height=we+"px",p.style.fontSize=Ce+"px",p.style.setProperty("--minLabel",Math.min(17,31*Ce)+"px"),Be(),T?T.paused&&ke(T.elapsed/T.duration):Ve(),X&&_!=="Acworth"?ge(_,1,0):X||!pe||V===1&&_==="Acworth"&&!T?re(F()?u/2:Ue?873:852,480,1,0):re(...pe,V,0)}function _e(X,pe,Ae,Ue=220){de(null);let Qe=f(Ae,1,3.5);Z(X-(X-C)*Qe/V,pe-(pe-oe)*Qe/V,Qe,Ue)}function Fe(){q=!0,T?re(se.x,se.y-50):ge(_)}a("in").onclick=()=>_e(le/2,ye/2,V*1.33),a("out").onclick=()=>_e(le/2,ye/2,V/1.33),a("center").onclick=Fe,xi.set(o,X=>{if(!X)return;let{rx:pe,ry:Ae,lt:Ue,rt:Qe,dt:Ge}=X;!pe&&!Ae&&!Ue&&!Qe||(T&&(q=!1),cancelAnimationFrame(j),(Ue||Qe)&&_e(le/2,ye/2,V*Math.exp((Qe-Ue)*Ge),0),(pe||Ae)&&Y(C-pe*560*Ge,oe-Ae*560*Ge,V))}),m.addEventListener("wheel",X=>{if(X.ctrlKey||X.deltaY){X.preventDefault();let pe=X.deltaY*(X.deltaMode?18:1);_e(X.clientX,X.clientY,V*Math.exp(-pe*.002),0),T&&(q=!1)}},{passive:!1}),m.addEventListener("dblclick",X=>{X.target.closest("button")||_e(X.clientX,X.clientY,V>1.5?1:2)});let He=(X,pe)=>Math.hypot(X.x-pe.x,X.y-pe.y);function Se(){let[X,pe]=K.values();return{x:(X.x+pe.x)/2,y:(X.y+pe.y)/2,d:Math.max(1,He(X,pe))}}m.addEventListener("pointerdown",X=>{X.button===0&&(cancelAnimationFrame(j),K.set(X.pointerId,{x:X.clientX,y:X.clientY}),K.size===1?(S=!1,ee={x:X.clientX,y:X.clientY,tx:C,ty:oe}):K.size===2&&(L={...Se(),tx:C,ty:oe,zoom:V},S=!0))}),c("pointermove",X=>{if(X.pointerType==="mouse"&&(k=!1),!K.has(X.pointerId))return;let pe={x:X.clientX,y:X.clientY};if(K.set(X.pointerId,pe),!(!S&&He(pe,ee)<5))if(S=!0,q=!1,de(null),m.classList.add("dragging"),K.size>=2){let{d:Ae,x:Ue,y:Qe}=Se(),Ge=L,ht=f(Ge.zoom*Ae/Ge.d,1,3.5);Y(Ue-(Ge.x-Ge.tx)*ht/Ge.zoom,Qe-(Ge.y-Ge.ty)*ht/Ge.zoom,ht)}else Y(ee.tx+pe.x-ee.x,ee.ty+pe.y-ee.y,V)});function Ke(X){K.delete(X.pointerId)&&(K.size===1&&(ee={...[...K.values()][0],tx:C,ty:oe}),K.size===0&&m.classList.remove("dragging"),S&&(U=performance.now()+120))}c("pointerup",Ke),c("pointercancel",Ke),c("resize",()=>fe()),o.addEventListener("keydown",X=>{if(b.open||X.ctrlKey||X.altKey||X.metaKey)return;let pe={ArrowLeft:[95,0],ArrowUp:[0,95],ArrowRight:[-95,0],ArrowDown:[0,-95]};if(X.key in pe){X.preventDefault(),q=!1;let[Ae,Ue]=pe[X.key];Z(C+Ae,oe+Ue,V,110)}(X.key==="+"||X.key==="=")&&a("in").click(),X.key==="-"&&a("out").click(),(X.key==="0"||X.key==="Home")&&(X.preventDefault(),ge(_,1)),X.key===" "&&T&&!X.target.closest("button")&&(X.preventDefault(),he())});let Xe;function at(X,pe){if(T||X===_)return;let Ae=I(X);clearTimeout(Xe),de(null),Q(Ae),[...a("highlight").querySelectorAll(".track")].forEach((nn,qt)=>{Ae.legs[qt].reverse&&(nn.style.animationDirection="reverse")}),a("highlight").classList.add("tracing");let Ue=x.matches?950:Math.min(14500,2200+Ae.miles*36),Qe=Number.isFinite(pe?.progress)?f(pe.progress,0,1):0;T={...Ae,dest:X,duration:Ue,elapsed:Qe*Ue,paused:!1,last:0},q=!0,k=!0,ie(_,!1);for(let nn of Object.values(M))nn.disabled=!0;p.classList.add("moving"),a("atRest").hidden=!0,a("onRoad").hidden=!1,a("target").textContent=X,a("via").textContent="Traveling to",a("announce").textContent="Traveling from "+_+" to "+X+", "+Ae.miles+" miles.",v.setAttribute("aria-label","Traveling to "+X),w(a("pauseJourney"),"Pause","pause");let[Ge,ht]=vi[_];(Ge/u*Pe*V+C<40||Ge/u*Pe*V+C>le-40||(Re+ht/h*we)*V+oe<60||(Re+ht/h*we)*V+oe>ye-65)&&ge(_,1,0),m.focus({preventScroll:!0}),pe||E.playDeparture(),ke(Qe),pe?.paused?he():T.frame=requestAnimationFrame(J)}function J(X){if(!T||T.paused)return;T.last&&(T.elapsed+=Math.min(80,X-T.last)),T.last=X;let pe=Math.min(1,T.elapsed/T.duration);ke(pe),pe>=1?xe():T.frame=requestAnimationFrame(J)}function ke(X){let pe=T,Ae=f(460/pe.duration,.035,.12),Ue=f((X-Ae)/(1-2*Ae),0,1),Qe=Ue*pe.miles,Ge=Qe,ht;for(ht of pe.legs){if(Ge<=ht.miles||ht.to===pe.dest)break;Ge-=ht.miles}let nn=f(Ge/ht.miles,0,1),qt=O[ht.index];v.classList.toggle("west",vi[ht.to][0]<vi[ht.reverse?qt.b:qt.a][0]);let{x:Un,y:Zt}=qt.line.getPointAtLength((ht.reverse?1-nn:nn)*qt.length);if(X<Ae||X>1-Ae){let ai=ve(X<Ae?_:pe.dest),cr=g(f(Math.min(X,1-X)/Ae,0,1));Un=ai.x+(Un-ai.x)*cr,Zt=ai.y+(Zt-ai.y)*cr}if(Ee(Un,Zt),q){let ai=Un*Pe/u*V+C,cr=(Re+Zt*we/h)*V+oe,D=Math.min(140*V,le*.32),te=Math.min(118*Ce*V+40,ye*.36),ce=Math.min(170,ye*.32),ue=ai-f(ai,D,le-D),ne=cr-f(cr,te,ye-ce);(ue||ne)&&(cancelAnimationFrame(j),Y(C-ue,oe-ne,V))}a("progress").firstElementChild.style.transform="scaleX("+Ue+")",a("progress").setAttribute("aria-valuenow",Math.round(Ue*100));let yn=Math.max(0,Math.ceil(pe.miles-Qe)),wi=yn+(yn===1?" mile left":" miles left");a("miles").textContent!==wi&&(a("miles").textContent=wi)}function he(){if(!T)return;T.paused=!T.paused,v.firstElementChild.style.animationPlayState=T.paused?"paused":"running";let X=T.paused;w(a("pauseJourney"),X?"Resume":"Pause",X?"play":"pause"),a("via").textContent=X?"Paused en route to":"Traveling to",a("highlight").classList.toggle("tracing",!X),X?cancelAnimationFrame(T.frame):(T.last=0,T.frame=requestAnimationFrame(J))}function xe(){if(T){cancelAnimationFrame(T.frame),N(T.dest,T),G.push(_),T=null,B(),a("highlight").classList.remove("tracing"),Q(null),ie(_,!0),p.classList.remove("moving"),v.firstElementChild.style.animationPlayState="running",Ve();for(let X of Object.values(M))X.disabled=!1;a("atRest").hidden=!1,a("onRoad").hidden=!0,a("current").textContent=_,a("restLabel").textContent="Arrived in",a("announce").textContent="You have arrived in "+_,v.setAttribute("aria-label","Your horse and wagon in "+_),Xe=setTimeout(()=>a("restLabel").textContent=_===Xa?"Rebel territory":"Current location",3e3),(!F()||V>1||we+Re>ye)&&ge(_,V,380),E.playArrival()}}a("pauseJourney").onclick=he,a("skipJourney").onclick=xe;function Le(X){a("townIndex").setAttribute("aria-pressed",String(!X)),a("logIndex").setAttribute("aria-pressed",String(X)),a("summary").textContent=A.size+" of "+Rs.length+" kingdoms visited   \xB7   "+R.reduce((Ae,Ue)=>Ae+Ue.miles,0)+" miles traveled";let pe=a("journalPage");if(pe.replaceChildren(),X){R.length||(pe.innerHTML='<div class="empty">Your journey begins in '+_+".<br>Choose a town to take to the road.</div>");for(let Ae of R.slice().reverse()){let Ue=document.createElement("div");Ue.className="journal-row log",Ue.innerHTML=y("pin")+'<span class="name">'+[Ae.from,...Ae.stops].join(" \u2192 ")+"</span><small>"+Ae.miles+" mi</small>",pe.append(Ue)}}else{let Ae=Rs.map(Ue=>({name:Ue,miles:I(Ue).miles})).sort((Ue,Qe)=>Ue.miles-Qe.miles);for(let{name:Ue,miles:Qe}of Ae){let Ge=document.createElement("button");Ge.className="journal-row",Ge.style.borderLeft="4px solid "+Am[Ue][0],Ge.innerHTML='<span class="sprite" style="'+$(Ue)+'"></span><span class="name">'+Ue+(Ue===Xa?'<small class="rebel-note">Rebel territory</small>':"")+"</span><small>"+(Qe?Qe+" mi":"You are here")+"</small>"+y(Qe?"next":"pin"),T&&(Ge.disabled=!0),Ge.setAttribute("aria-label",Qe?"Travel to "+Ue+", "+Qe+" miles":"Find "+Ue),Ge.onclick=()=>{b.close(),Qe?at(Ue):Fe()},pe.append(Ge)}}pe.scrollTop=0}let Ie=!1;function tt(){de(null),Ie=T&&!T.paused,Ie&&he()}function Tt(X){tt(),Le(X),b.showModal()}function me(){Ie&&T?.paused&&he(),Ie=!1}b.addEventListener("close",me),b.addEventListener("click",X=>{if(X.target!==b)return;let pe=b.getBoundingClientRect();(X.clientX<pe.left||X.clientX>pe.right||X.clientY<pe.top||X.clientY>pe.bottom)&&b.close()}),a("journalClose").onclick=()=>b.close(),a("journalOpen").onclick=()=>Tt(!0),a("atRest").onclick=()=>Tt(!1),a("townIndex").onclick=()=>Le(!1),a("logIndex").onclick=()=>Le(!0);let Me=Hi.map(X=>{let pe=document.createElement("button");return pe.className="post-office",pe.dataset.stop=X.id,pe.innerHTML=y("mail"),pe.title=X.name+" \xB7 "+X.contact+" \xB7 Gifts and letters",pe.setAttribute("aria-label",pe.title),pe.onclick=()=>{performance.now()>=U&&rt(X)},pe.onfocus=()=>{(pe.matches(":focus-visible")||document.body.classList.contains("usingPad"))&&ge(X.kingdom)},a("towns").append(pe),{stop:X,button:pe}});function Be(){for(let{stop:X,button:pe}of Me){let[Ae,Ue,Qe,Ge]=vi[X.kingdom];H(pe,Ae+Qe*.39*Ce*u/Pe,Ue-Ge*.56*Ce*h/we)}}function lt(){for(let{stop:X,button:pe}of Me){let Ae=Yr(e).some(Ue=>Ue.regionId===X.id&&Ue.status!=="answered");pe.classList.toggle("pending",Ae)}}function rt(X){tt(),s(X)}r.addEventListener("close",()=>{lt(),me()}),a("openGifts").onclick=()=>rt(Hi.find(X=>X.kingdom===_)??Hi[0]),a("leaveMap").onclick=i,lt(),fe(!0),m.focus({preventScroll:!0});let Dt=e.travel?.underway;return Rs.includes(Dt?.target)&&at(Dt.target,Dt),c("pagehide",()=>{T&&B()}),()=>{l.abort(),clearTimeout(Xe),cancelAnimationFrame(j),E.close(),T&&(cancelAnimationFrame(T.frame),B())}}var Bc=n=>String(n).replaceAll("&","&amp;").replaceAll("<","&lt;"),Po=n=>"Day "+(1+Math.floor(n/1440))+" \xB7 "+[Math.floor(n/60)%24,Math.floor(n%60)].map(e=>String(e).padStart(2,"0")).join(":"),Wh=n=>"#"+n.id+" "+Bc(n.name);function ZS(n,e){let t=(n.shop.shift.deliveries??[]).filter(r=>r.regionId===e).slice(-3).reverse(),i=n.archive.filter(r=>r.regionId===e).slice(0,3);return t.map(r=>{let s=Kt[r.id];return s?`<p>Day ${r.day} \xB7 ${s[0]} received ${r.items?.length?r.items.map(Wh).join(", "):s[3]+(r.id===0?" nails":" horseshoes")}.
      +${s[5]} standing \xB7 +1 trust (now ${n.shop.shift.relations[r.id]})</p>`:""}).join("")+i.map(r=>`<p>${Bc(r.client||r.patronId)} \xB7
    ${Bc(r.title||r.orderId)} delivered here${r.standing!=null?" \xB7 +"+r.standing+" standing \xB7 +"+r.trustGain+" personal trust":""}</p>`).join("")}function ry(n,e,t,i){return e("Regional map & gifts",()=>jS(n,t,i),!0,"regionalMap")}function jS(n,e,t){let i=document.createElement("dialog");i.className="county",i.setAttribute("aria-label","Regional map and gifts");let r=document.createElement("div"),s=document.createElement("dialog");s.className="couriers",s.setAttribute("aria-label","Gifts and correspondence");let o=document.createElement("link");o.rel="stylesheet",o.href="textures/kingdoms/fonts.css",i.append(o,r,s),document.body.append(i),Ic(n)&&e(),i.showModal(),nd(i);let a=Hi[0],l=0,c=iy(r,{state:n,save:e,close:()=>i.close(),post:s,openPost(u){a=u,l=0,d(),s.showModal(),s.scrollTop=0}});i.onclose=()=>{c(),i.remove(),t(),document.getElementById("regionalMap")?.focus({preventScroll:!0})};function d(u=""){Ic(n)&&e();let h=a,f=Oa(n.shop),g=Yr(n).slice().reverse(),x=pm(n),p=x.find(_=>_.id===l),m=kc(n,h),v=gm(n,h),b=v>f?"Next courier accepted "+Po(v):n.silver<h.fee?"Insufficient silver for this courier.":"",y=g.filter(_=>_.regionId===h.id),w=y.map(_=>`<p><b>${Wh(_.item)} \u2192 ${Bc(_.patronId===h.patron?h.contact:_.patronId)}</b>
      \xB7 ${_.fee} silver<br>${_.status==="answered"?Po(_.arrival)+" \xB7 \u201C"+Bc(_.reply)+"\u201D"+(_.recognition!=null?" +"+_.recognition+" standing here.":"")+(_.introduction?" +1 standing in "+$r(_.introduction)?.name+".":""):"En route \xB7 Due "+Po(_.arrival)}</p>`).join(""),E=g.filter(_=>_.introduction===h.id).map(_=>`<p>${Po(_.arrival)} \xB7 +1 standing from ${$r(_.regionId)?.contact}\u2019s recommendation
      after receiving ${Wh(_.item)}.</p>`).join(""),M=p&&mm(p,h);s.innerHTML=`<div class="countyHead"><h2>Gifts &amp; letters</h2><button data-back>Back to map</button></div>
      <div role="group" aria-label="Destinations">${Hi.map(_=>{let T=g.filter(I=>I.regionId===_.id),P=T.filter(I=>I.status!=="answered").length;return`<button data-region="${_.id}" aria-pressed="${_===h}"><b>${_.name}</b> \xB7 ${_.kingdom}
          <span>${So(n,_.id)} standing${P?" \xB7 "+P+" en route":T.length?" \xB7 "+T.length+" answered":""}</span></button>`}).join("")}</div>
      <div role="status">${u}</div>
      <h3>${h.name}, ${h.kingdom}</h3><p>${h.kind} \xB7 ${So(n,h.id)} standing</p>
      ${m?`<p><b>${h.contact}</b> \xB7 Trust ${n.trust?.[h.patron]??0} \xB7 Seeks a ${zt[h.type].toLowerCase()} with ${h.taste}
        (${h.stage} 70+ when recorded). ${y.some(_=>_.recognition)?"Recognises your mark.":""}</p>
        <p>${Po(f)} \xB7 ${n.silver} silver in hand \xB7 Courier ${h.fee} silver \xB7 Due ${Po(f+h.minutes)}</p>
        ${x.length?`<label>Send from stock <select><option value="">Choose a piece</option>
          ${x.map(_=>`<option value="${_.id}" ${_===p?"selected":""}>${Wh(_)} \xB7 ${_.value||5} silver</option>`).join("")}</select></label>
          ${p?`<p>${M.good?"Likely welcome":"Poor fit"} \xB7 \u201C${M.reason}\u201D
            <br>Give up ${p.value||5} silver in sale value${n.shop.equipped===p.id?" and unequip this piece":""}.
            Gifts leave stock permanently. No order is promised.</p>
            <button data-send ${b?"disabled":""}>Confirm gift #${p.id} to ${h.contact} \xB7 Pay ${h.fee} silver</button>`:""}`:"<p>No uncommitted finished pieces in stock.</p>"}
        <p>${b}</p>`:`<p>Seek an introduction from ${$r(h.via)?.contact} in ${$r(h.via)?.name}.</p>`}
      <h3>Correspondence & deliveries</h3>
      ${E+w+ZS(n,h.id)||"<p>No letters or deliveries here yet.</p>"}`,s.querySelector("[data-back]").onclick=()=>s.close(),s.querySelectorAll("[data-region]").forEach(_=>{_.onclick=()=>{a=$r(_.dataset.region),d(),s.querySelector("[aria-pressed=true]").focus()}});let R=s.querySelector("select");R&&(R.onchange=()=>{l=Number(R.value),d(),s.querySelector("select")?.focus()});let A=s.querySelector("[data-send]");A&&(A.onclick=()=>{let _=Ev(n,p.id,h.id,e);l=0,d(_?"Dispatched to "+h.contact+" \xB7 Due "+Po(_.arrival):"Dispatch unavailable. Check stock and funds."),s.querySelector("[aria-pressed=true]").focus()})}}var JS=[...ni.slice(0,2).map(n=>[n.count+" "+n.name,...nh.map(e=>Math.round(e*n.price))]),...[3,1,4,2,0].map(n=>[zt[n],...qn.map((e,t)=>co(n,1,t))])],Em="data:image/svg+xml;charset=utf-8,"+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="740" height="920" viewBox="0 0 740 920">
<defs><radialGradient id="p"><stop stop-color="#ffe8b9"/><stop offset="1" stop-color="#c39357"/></radialGradient></defs>
<rect width="740" height="920" fill="url(#p)"/><g fill="none" stroke="#702f19"><rect x="20" y="20" width="700" height="880" stroke-width="6"/><rect x="31" y="31" width="678" height="858"/><path d="M65 165H675M65 235H675M65 740H675"/></g>
<g font-family="Georgia,serif" text-anchor="middle" fill="#462514">
<text x="370" y="94" font-size="54" font-weight="bold">Ye Market Rates</text><text x="370" y="139" font-size="31">Ever in demand at River Gate</text>
${[["Goods","Rough","Common","Fine","Master"],...JS].map((n,e)=>n.map((t,i)=>`<text x="${[54,320,440,551,642][i]}" text-anchor="${i?"middle":"start"}" y="${211+e*71}" font-size="${e?33:27}" fill="${e?"#462514":"#782f18"}">${t}</text>`).join("")).join("")}
<text x="370" y="793" font-size="30">Prices in silver \xB7 Tier I \xB7 Masterwork at right</text>
<text x="370" y="846" font-size="29">Sell batches at Production, pieces from Stock.</text></g></svg>`);function QS(n,e){let t=new on().load(Em);t.colorSpace=ft;let i=new it(new sn(1.23,1.53),new gt({map:t,color:15258288}));i.rotation.y=Math.PI/2,i.position.set(...e),n.add(i)}function sy(n,e){e&&QS(n,e);let t=(a,l,c,d,u)=>{let h=new it(a,new Qs({color:l}));return h.position.set(c,d,u),n.add(h),h},i=new ki(16764551,1.9,2.25);i.position.set(-3.83,1.81,.34),n.add(i);let r=11700549;for(let a=0;a<5;a++){let l=.49+a*.57;for(let c of[1.52,2.12])t(new Sn(.024,.024,.21,10),r,4.88,c,l).rotation.z=Math.PI/2}let s=(a,l,c,d,u)=>t(new Sn(a,l,c,24),d,-4.55,u,.23);s(.104,.075,.155,10703920,1.01),s(.093,.093,.01,2691081,1.088),t(new xn(.055,.014,8,20),11360563,-4.55,1.02,.119).rotation.y=Math.PI/2,t(new Sn(.227,.18,.048,32),12884321,-4.55,.96,.78),t(new Gn(.144,16,12),12681272,-4.59,1.022,.75).scale.set(.79,.64,1.24),t(new Sn(.106,.106,.07,3),16766081,-4.435,1.02,.83);let o=Array.from({length:3},(a,l)=>{let c=t(new Gn(.026,8,6),16772559,-4.55,1.13,.23);return c.material.transparent=!0,c.material.depthWrite=!1,c});return a=>o.forEach((l,c)=>{let d=(a*.57+c/3)%1;l.position.y=1.13+d*.28,l.position.z=.23+.04*Math.sin(7*d+c),l.scale.set(.6,1+d,.7),l.material.opacity=.21*(1-d)})}function qh(n,e){return n.filter(t=>t.id&&t.parts&&t.type===3===e).sort((t,i)=>i.value-t.value||i.id-t.id).slice(0,5)}function oy(n,e,t){let i="",r=new _t;return n.add(r),s=>{let o=qh(s,!1),a=qh(s,!0),l=JSON.stringify([o,a]);if(i===l)return;i=l,r.traverse(d=>{d.isMesh&&(d.geometry.dispose(),d.material.map&&d.material.map.dispose(),d.material.dispose())}),r.clear();function c(d,u,h){let{frame:f,size:g}=Rm(d,e,t);f.scale.setScalar(Math.min((h?.65:1.48)/g.x,(h?.36:.49)/g.y)),h?(f.rotation.set(-Math.PI/2,0,Math.PI/2),f.position.set(2.95+u*.39,.96+g.z*f.scale.x/2,2.9)):(f.rotation.set(0,-Math.PI/2,-Math.PI/2,"YXZ"),f.position.set(4.78,1.84,.49+u*.57)),r.add(f)}o.forEach((d,u)=>c(d,u,!1)),a.forEach((d,u)=>c(d,u,!0))}}function Rm(n,e,t){t(n.f||0,n.m??16,n.initials||"",n.wear||0,n.parts,n.type);let i=new _t,r=new Map;for(let l of e.children){if(!l.visible)continue;let c=l.clone();if(c.geometry=l.geometry.clone(),r.has(l.material))c.material=r.get(l.material);else{if(c.material=l.material.clone(),c.material.uniforms?.wear&&(c.material.uniforms.wear.value=l.material.uniforms.wear.value),l.material.map?.image instanceof HTMLCanvasElement){let d=l.material.map.image,u=document.createElement("canvas");u.width=d.width,u.height=d.height,u.getContext("2d").drawImage(d,0,0),c.material.map=new jn(u),c.material.map.colorSpace=ft}r.set(l.material,c.material)}i.add(c)}let s=new mn().setFromObject(i),o=s.getSize(new z);i.position.copy(s.getCenter(new z)).negate();let a=new _t;return a.add(i),{frame:a,size:o}}var eT=[[0,"I   Gather thy stores","Seek ore and wood at Trade each dawn."],[1,"II   Tend the coals","Visit Refine. Two woods yield three coals."],[4,"III   Reclaim the old","At Smelt, salvage yieldeth metal and designs."],[2,"IV   Earn thy keep","Make nails. Set thy mark at skill five."],[5,"V   Choose each part","Dagger 10 \xB7 Axe 30 \xB7 Mace 50","Polearm 70 \xB7 Sword 12 \xB7 Each tier adds 15."],[6,"VI   Watch the line","Above, a finer piece. Below, a lesser one.","Each piece taketh the full measure of time."],[7,"VII   Bring thy work to market","Sell thy stock or fulfil an order.","At the cot, save thy day and take thy rest."]],tT='<svg xmlns="http://www.w3.org/2000/svg" width="640" height="930" viewBox="0 0 640 930"><defs><radialGradient id="vellum"><stop stop-color="#fae4ae"/><stop offset="1" stop-color="#bc8e53"/></radialGradient></defs><rect width="640" height="930" fill="url(#vellum)"/><g stroke="#6c361e" fill="none"><rect x="17" y="17" width="606" height="896" stroke-width="5"/><rect x="26" y="26" width="588" height="878"/><path d="M60 117H580M60 125H580"/></g><g font-family="Georgia,serif" fill="#432516"><text x="320" y="85" font-weight="bold" text-anchor="middle" font-size="48">Ye Smith\u2019s Calling</text>'+eT.map(([n,e,t,i],r)=>'<g transform="translate(42 '+(164+r*105)+')">'+Yv(n).replace("<svg ",'<svg y="-16" height="45" ')+'<text x="70" font-size="31" fill="#702c18" font-weight="bold">'+e+'</text><text x="70" y="32" font-size="24">'+t+'</text><text x="70" y="60" font-size="24">'+(i||"")+"</text></g>").join("")+"</g></svg>",Cm="data:image/svg+xml;charset=utf-8,"+encodeURIComponent(tT);function ay(n,e){let t=new on().load(Cm);t.colorSpace=ft;let i=new it(new sn(1.12,1.63),new gt({map:t,color:14272421}));i.rotation.y=Math.PI/2,i.position.set(...e),n.add(i)}var nT=n=>n.replaceAll("&","&amp;").replaceAll("<","&lt;"),ly=n=>`<svg width="62" height="70" viewBox="0 0 64 74" style="float:left;margin-right:13px" aria-hidden="true">
<ellipse cx="32" cy="37" rx="30" ry="35" fill="#35261d" stroke="#bd9a5e"/>
<clipPath id="frame${n}"><ellipse cx="32" cy="37" rx="29" ry="34"/></clipPath>
<g clip-path="url(#frame${n})"><path fill="${["#956443","#495f56","#88453a","#514665","#43626a"][n]}" d="M0 76Q3 50 26 48L38 47Q61 51 66 76"/>
<path fill="#b07850" d="M18 20L46 21L43 43L32 54L20 44Z"/><path fill="#dca374" d="M31 24L44 25L41 40L34 46L30 38L34 37Z"/>
<path stroke="#40251a" stroke-width="2" d="M21 31l7 1m7 0l6-2M29 42h7"/>
<path fill="${n===1?"#aaa092":"#56321f"}" d="${n<3?"M18 32L26 41L34 39L43 37L39 55L30 59L20 50Z":"M16 18L22 22L17 54L9 57Z"}"/>
<path fill="${["#66372b","#362b22","#915326","#c9b897","#997143"][n]}" d="M12 28L16 ${12+n*2}L36 7L49 17L53 26L32 23Z"/><path stroke="#c5a26a" fill="none" d="M11 28L32 23L54 26M18 51L32 65L46 51"/></g></svg>`;function cy(n,e,t,i,r,s){let o=n.shop,a=1,l="";function c(){let f=tn(o);return(o.helper?'<hr><small>Mira \xB7 repeated jobs</small><div class="row">'+[1,2,3,4,5,6,7,8,9,10].map(g=>e((g===a?"\u25C6 ":"")+g,()=>{a=g,i(7)},!0,"qty"+g,"link")).join("")+"</div>":"")+ni.map((g,x)=>{if(x===3)return o.helper?e("Mira \xB7 Gather "+a*2+" hardwood \xB7 "+a*g.energy+" stamina \xB7 "+[45,60,30,30][x]*a+" min \xB7 wage included",()=>{om(o,x,a)&&t("Mira left for the woodlot")},o.energy>=a*g.energy&&!f.debt,"assign3"):"";if(x===2&&!o.helper)return"";let p=x===2?0:2,m=a*g.ore,v=a*g.energy,b=a*(x===2&&Je(o)>=10?4:g.count),y=x<2?rh(o,x+9,b,g.price/g.count):0,w=o.stock[p]>=m;return"<hr><b>"+g.name+" \xB7 "+(x===2?o.stock[1]:f.goods[x])+' in stock</b><div class="by">'+Pr(cn(o)[x===2?1:x+9])+"</div><p>"+m+(p?" ore":" hardwood")+" of "+o.stock[p]+" \xB7 "+v+" stamina"+(g.price?" \xB7 Base sale "+a*g.price+" silver":"")+"</p>"+(x<2?e("Walk to Forge \u2192 Tools",s,!0,"walkTools"+x):"")+(o.helper?e("Mira \xB7 "+(x===2&&o.helperXP>=100?a*4:a*g.count)+" units \xB7 "+[45,60,30,30][x]*a+" min + queue \xB7 wage included",()=>{om(o,x,a)&&t("Reserved supplies \xB7 "+g.name+" assigned")},w&&o.energy>=v&&!f.debt,"assign"+x):"")+(x<2?e("Sell "+b+" \xB7 "+y+" silver",()=>{f.goods[x]-=b,n.silver+=y,t("Stock sold")},f.goods[x]>=b,"goods"+x):"")}).join("")}function d(){let f=tn(o);return o.helper?Es(["Staff",ly(4)+"<b>Mira \xB7 Charcoal burner</b><p>Smithing "+Math.floor(o.helperXP/10)+" \xB7 "+o.helperXP+" XP \xB7 "+o.energy+" stamina \xB7 "+Tc+' silver/day</p><div class="by">At Smithing 10 Mira produces four charcoal per batch.</div>'+(f.debt?e("Pay arrears \xB7 "+f.debt,()=>{n.silver-=f.debt,f.debt=0,t("Wages settled")},n.silver>=f.debt):"")+'<p id="queue">'+km(o)+"</p>"+f.queue.map((g,x)=>x?e("Cancel "+(g.name||ni[g.id].name)+" \xB7 Return supplies",()=>{vv(o,x)&&t("Unstarted job cancelled")},!0,"cancelJob"+x):"").join("")+gv(o).map((g,x)=>e("Mira \xB7 "+g.name+" \xB7 "+g.inputs.map(([p,m])=>m+" "+Wt[p]).join(" + ")+" \xB7 "+g.energy+" stamina \xB7 "+g.minutes+" min"+(g.min?" \xB7 Smithing "+g.min:""),()=>{xv(o,g)&&t("Reserved supplies \xB7 "+g.name)},!f.debt&&o.helperXP>=g.min*10&&o.energy>=g.energy&&g.inputs.every(([p,m])=>o.stock[p]>=m),"job"+x)).join("")+'<div class="by">'+f.message+"</div>"],["Production",c()]):"<p>Hire a charcoal burner at Trade for 30 silver and "+Tc+" silver per day.</p>"+c()}function u(f=null,g=e){let x=tn(o);return!f&&!zi(o).length?"<p>"+(Je(o)<30?"Customers begin visiting at Smithing 30.":"Renown "+x.rep+" \xB7 "+Ec(o)+". Check back tomorrow.")+"</p>"+e("Plan production \u2192",()=>i(7)):"<small>RIVER GATE \xB7 RENOWN "+x.rep+"</small><p>"+(f?"":Ec(o)+"<br>")+x.message+"</p>"+(f?[f]:zi(o)).map(p=>{let m=p.id,[v,b,y,w,E,M]=Kt[m],R=Ha(o,m),A=m<2?x.goods[m]:R.length,_=p.pay??Ac[m]+Math.max(0,x.relations[m])*2;return"<hr>"+ly(m)+"<b>"+v+"</b><p>"+b+" \xB7 Trust "+x.relations[m]+'</p><p style="clear:both"><i>\u201C'+y+"\u201D</i></p><b>"+Math.min(w,A)+" / "+w+" "+["nails","horseshoes","marked daggers \xB7 Common or better","Swept guard sword \xB7 Common or better"][m]+"</b><p>"+_+" silver \xB7 +"+M+" renown \xB7 +1 trust<br>"+(p.due?"Deliver by end of day "+(p.due-1):E+" days including today")+" \xB7 Late \u22121 trust & renown</p>"+(m<2?'<p class="by">Forge \u2192 Tools \u2192 '+ni[m].name+" \xB7 Keep the batch in stock.</p>":"")+(p.due?g("Deliver from stock"+(m>=2?" \xB7 "+R.slice(0,w).map(T=>"#"+T.id).join(", "):""),()=>t(kh(n,p)),A>=w,"deliver"+m):g("Accept order",()=>{Rh(o,p)&&t(v+" expects delivery")},!0,"accept"+m)+g("Decline",()=>{x.orders.splice(x.orders.indexOf(p),1),x.relations[m]--,t("Declined \xB7 \u22121 trust")},!0,"decline"+m,"link"))}).join("")+(f?"":e("Production & staff \u2192",()=>i(7)))}function h(){let f=[];try{f=JSON.parse(Bt.getItem(tl)||"[]")}catch{return"<p>Save library unavailable</p>"}function g(v){try{Bt.setItem(tl,JSON.stringify(f)),t(v)}catch{t("Storage full \xB7 save failed")}}function x(v){try{Bt.setItem(zo,JSON.stringify(v)),history.replaceState({...history.state,restoreCareer:!0},""),n.loading=!0,location.reload()}catch{t("Load failed \xB7 check browser storage")}}function p(v){return{name:v,date:Date.now(),data:{...structuredClone(n),version:Fh}}}let m=tn(o);return Es(["Recovery","<p>Morning at 07:00 \xB7 Stamina restored."+(o.helper?" Mira works during the hours you skip. Wages "+Tc+" silver.":"")+"</p>"+e("Rest until morning",()=>r("Until morning",3,()=>{fv(n),t("Day "+o.day+" \xB7 Stamina restored"+(m.message?" \xB7 "+m.message:""),"rest")}),!0,"sleep","primary")],["Save & load",e("Save game",()=>{l="save",i(4)},!0,"saveGame")+e("Load game",()=>{l="load",i(4)},!0,"loadGame")+e("Return to workshop",()=>{l="",document.getElementById("shut").click()})+(l==="save"?e("Name a new save\u2026",()=>Jx(v=>{let b=f.findIndex(w=>w.name===v),y=()=>{f[b<0?f.length:b]=p(v),g("Game saved")};b<0?y():un("Overwrite "+v+"?",y)}),!0,"newSave"):"")+(l?f.map((v,b)=>{let y=v.data.shop;return"<hr><b>"+nT(v.name)+"</b><p>"+new Date(v.date).toLocaleString()+"<br>Day "+y.day+" \xB7 "+Xr(y)+"<br>Smithing "+Je(y)+" \xB7 "+v.data.silver+" silver \xB7 Renown "+y.shift.rep+"<br>"+(y.shift.tools?"Improved":"Rented")+" bench \xB7 "+(y.helper?"Staff employed":"Solo")+"</p>"+e(l==="save"?"Overwrite":"Load",()=>un((l==="save"?"Overwrite ":"Restore and replace current progress with ")+v.name+"?",()=>{l==="save"?(f[b]=p(v.name),g("Overwritten")):x(v.data)}),!0,"slot"+b)+e("Delete",()=>un("Delete "+v.name+"?",()=>{f.splice(b,1),g("Deleted")}),!0,"delete"+b,"link")}).join("")||"<p>No named saves yet.</p>":"")])}return{staff:d,orders:u,bed:h}}var km=n=>n.shift.queue.length?"Finish \xB7 "+rr(n,Math.ceil(n.shift.queue.reduce((e,t)=>e+t.left,0)),!0)+" \xB7 "+n.shift.queue.map((e,t)=>(t?"Next":"Working")+" \xB7 "+(e.name||ni[e.id].name)).join(" / "):"Available for work";function iT(n){let e=n.createBuffer(1,Math.ceil(n.sampleRate*.32),n.sampleRate),t=e.getChannelData(0),i=.075+Math.random()*.035,r=0,s=0,o=0,a=0,l=0,c=g=>1-Math.exp(-Math.PI*2*g/n.sampleRate),d=c(174+Math.random()*68),u=c(126),h=c(470+Math.random()*100);for(let g=0;g<t.length;g++){let x=g/n.sampleRate,p=Math.random()*2-1;r+=(p-r)*d,s+=(r-s)*u,o+=(p-o)*h,a+=(o-a)*h;let m=(1-Math.exp(-x*74))*Math.exp(-x*17),v=Math.exp(-(((x-i)/.054)**2)),b=Math.min(1,x/.01,(t.length-g-1)/(.045*n.sampleRate));t[g]=b*(s*(m*2.5+.48*v)+(a-r)*(.19*v+.34*m)),l=Math.max(l,Math.abs(t[g]))}let f=(.057+Math.random()*.012)/l;for(let g=0;g<t.length;g++)t[g]*=f;return e}function dy(n,e,t){let i,r,s,o=0,a=0,l,c,d,u,h=18,f=9,g=[],x,p,m=6;function v(){if(!n()||!window.AudioContext)return;if(i){i.state==="suspended"&&i.resume();return}i=new AudioContext;let E=i.createBuffer(1,i.sampleRate*7,i.sampleRate),M=E.getChannelData(0),R=i.createBuffer(1,E.length,i.sampleRate),A=R.getChannelData(0),_=0,T=0;for(let k=0;k<M.length;k++){let U=Math.random()*2-1;Math.random()<69e-6&&(T=.25+Math.random()*.62),T*=.993,_=_*.975+U*.025,A[k]=_,M[k]=U*(.011+T)}l=i.createStereoPanner(),l.connect(i.destination),c=i.createStereoPanner(),c.connect(i.destination);function P(k,U=l){let H=i.createBufferSource();H.buffer=k,H.loop=!0;let $=i.createGain();return $.gain.value=0,H.connect($),$.connect(U),H.start(),$}r=P(E),s=P(R);async function I(){try{let k=await fetch("audio/birds.mp3",{signal:t});if(!k.ok)return;let U=await i.decodeAudioData(await k.arrayBuffer());t.aborted||(u=P(U,i.destination))}catch{}}I();let N=i.createBiquadFilter();N.type="lowpass",N.frequency.value=510,N.Q.value=1.4,N.connect(c),d=P(R,N);for(let k=0;k<10;k++)g.push(iT(i));x=i.createGain(),x.gain.value=0,x.connect(c),p=i.createBuffer(1,i.sampleRate,i.sampleRate);let W=p.getChannelData(0),G=0,B=0;for(let k=0;k<W.length;k++){let U=k/i.sampleRate,H=U<.49?U:U-.49,$=(U<.49?107:91)+32*Math.sin(H*10)-48*H+3*Math.sin(94*H);G+=Math.PI*2*$/i.sampleRate,B=.81*B+.19*(Math.random()*2-1);let ie=Math.sin(Math.PI*Math.min(1,H/.34))**2,ae=.13*Math.sin(G*2)+.21*Math.sin(G*4)+.08*Math.sin(G*5);W[k]=ie*(ae*(.36+.64*Math.max(0,Math.sin(G)))+B*.34)}}function b(E=0,M=0,R=0){if(u){let A=n()&&!document.hidden?R:0;u.gain.setTargetAtTime(A,i.currentTime,A?.35:.04)}i&&(!E||!n()||document.hidden)&&d.gain.setTargetAtTime(0,i.currentTime,.08),i&&s.gain.setTargetAtTime(n()&&!document.hidden?M:0,i.currentTime,.11),i&&(!E||!n()||document.hidden)&&x.gain.setTargetAtTime(0,i.currentTime,.04),i&&r.gain.setTargetAtTime(n()&&!document.hidden?E:0,i.currentTime,.065)}document.addEventListener("visibilitychange",()=>b(),{signal:t}),t.addEventListener("abort",()=>{i?.close()},{once:!0});function y(E,M,R,A){if(!i)return;let[_,T]=e.hearth,[P,I]=e.street,N=Math.hypot(_-M,T-R);if(b(.045+.38/(1+N),.064*Math.max(0,Math.min(1,(3.4-N)/1.8))**2,.042+.078*Math.max(0,Math.min(1,(N-3)/7))),!n()||document.hidden)return;let W=i.currentTime;function G(U,H,$){U.pan.setTargetAtTime(.81*(H*Math.cos(A)-$*Math.sin(A))/Math.max(1,Math.hypot(H,$)),W,.12)}if(G(l,_-M,T-R),G(c,P-M,I-R),d.gain.setTargetAtTime((.016+.008*Math.sin(W*.48)+.005*Math.sin(W*.79))/(1+.13*Math.hypot(P-M,I-R)),W,.32),W>h){for(let[U,H,$]of[[246,.18,3],[493,.14,2.3],[589,.073,1.6],[1011,.045,.7]]){let ie=i.createOscillator(),ae=i.createGain();ie.frequency.value=U,ae.gain.setValueAtTime(0,W),ae.gain.linearRampToValueAtTime(H,W+.022),ae.gain.exponentialRampToValueAtTime(1e-4,W+$),ie.connect(ae),ae.connect(x),ie.start(W),ie.stop(W+$)}h=W+62+Math.random()*48}if(W>f){let U=i.createOscillator(),H=i.createGain();U.type="triangle",U.frequency.setValueAtTime(172,W),U.frequency.exponentialRampToValueAtTime(99+Math.random()*28,W+.41),H.gain.setValueAtTime(0,W),H.gain.linearRampToValueAtTime(.045,W+.11),H.gain.linearRampToValueAtTime(0,W+.49),U.connect(H),H.connect(r),U.start(),U.stop(W+.51),f=W+15+Math.random()*27}if(x.gain.setTargetAtTime(Math.max(.004,Math.min(.051,(N-4)*.006)),i.currentTime,.16),i.currentTime>=m&&N>7.5){let U=i.createBufferSource();U.buffer=p,U.playbackRate.value=.79+Math.random()*.29,U.connect(x),U.start(),m=i.currentTime+23+Math.random()*26}if(!E||W<o)return;let B=i.createBufferSource(),k=i.createStereoPanner();k.pan.value=a%2?.11:-.11,B.buffer=g[a++%g.length],B.playbackRate.value=.94+.1*Math.random(),B.connect(k).connect(i.destination),B.start(),o=W+.2}function w(E,M,R=!1){if(v(),!i||!n())return;let A=i.createBuffer(1,Math.ceil(i.sampleRate*.35),i.sampleRate),_=A.getChannelData(0),T=0;for(let I=0;I<_.length;I++){let N=I/i.sampleRate;T+=.23*(Math.random()*2-1-T);let W=Math.sin((104-M*11)*6.28*N+3*(1-Math.exp(-80*N)));_[I]=E?(W*.22+T*.45)*Math.exp(-21*N):T*.18*Math.sin(N*9)**2}let P=i.createBufferSource();if(P.buffer=A,P.playbackRate.value=1.1-M*.1,P.connect(i.destination),P.start(),R)for(let[I,N]of[392,493.88,587.33].entries()){let W=i.createOscillator(),G=i.createGain(),B=i.currentTime+.09+I*.08;W.frequency.value=N,G.gain.setValueAtTime(0,B),G.gain.linearRampToValueAtTime(.042,B+.012),G.gain.exponentialRampToValueAtTime(1e-4,B+.7),W.connect(G).connect(i.destination),W.start(B),W.stop(B+.71)}}return{start:v,volume:b,update:y,trial:w}}var Xn=[{id:"refine",name:"Refine",panel:0,visit:"visit0"},{id:"smelt",name:"Smelt",panel:1,visit:"visit1"},{id:"trade",name:"Trade",panel:2,visit:"visit2"},{id:"forge",name:"Forge",panel:3,visit:"visit3"},{id:"rest",name:"Rest",panel:4,visit:"visit4"},{id:"poster",name:"Guild poster",panel:9,visit:"visitPoster"},{id:"market",name:"Market rates",panel:10,visit:"visitMarket"},{id:"food",name:"Coffee & food",panel:11,visit:"visitFood"},{id:"display",name:"Display",panel:12,visit:"visitDisplay"},{id:"knight",name:"Straw knight",panel:null,visit:"visitKnight"}];var Uc={speed:1.9,frame:.42},Fc=(n,e)=>Math.hypot(e.x-n.x,e.z-n.z),$a=(n,e,t)=>({x:n.x+(e.x-n.x)*t,z:n.z+(e.z-n.z)*t}),uy=(n,e,[t,i,r,s])=>n>t&&n<i&&e>r&&e<s;function hy({x:n,z:e},t,i,[r,s,o,a]){if(!t&&(n<=r||n>=s)||!i&&(e<=o||e>=a))return;let l=Math.max(t?((t>0?r:s)-n)/t:-1/0,i?((i>0?o:a)-e)/i:-1/0),c=Math.min(t?((t>0?s:r)-n)/t:1/0,i?((i>0?a:o)-e)/i:1/0);if(l<c&&l<1&&c>0)return{enter:l,exit:c}}function py({floor:n,obstacles:e,equipment:t}){let i=[...e];for(let c of Object.values(t))c?.obstacle&&i.push(c.obstacle);let r=i.map(([c,d,u,h])=>[c-.22,d+.22,u-.22,h+.22]);function s(c,d){return n.some(u=>uy(c,d,u))&&!r.some(u=>uy(c,d,u))}function o({x:c,z:d}){let u=0;for(let[g,x,p,m]of n)u=Math.max(u,Math.min(c-g,x-c,d-p,m-d));for(let[g,x,p,m]of r)u=Math.min(u,Math.max(g-c,c-x,p-d,d-m));let h=.018,f=u-Uc.speed*Uc.frame-h;return h*Math.max(0,Math.min(1,f/.25))}function a(c,d){let u=d.x-c.x,h=d.z-c.z,f=Math.min(c.x,d.x),g=Math.max(c.x,d.x),x=Math.min(c.z,d.z),p=Math.max(c.z,d.z);for(let v of r)if(!(g<=v[0]||f>=v[1]||p<=v[2]||x>=v[3])&&hy(c,u,h,v))return!1;for(let v of n)if(f>v[0]&&g<v[1]&&x>v[2]&&p<v[3])return!0;let m=0;for(;;){let v=m;for(let b of n){let y=hy(c,u,h,b);if(y&&y.enter<m&&y.exit>m&&(m=y.exit),m>1)return!0}if(m===v)return!1}}function l(c,d,u,h){if(!s(c,d)||!s(u,h))return[];let f={x:c,z:d},g={x:u,z:h};if(a(f,g))return[g];let x=.16,p=Math.max(...n.map(y=>y[1]))-Math.min(...n.map(y=>y[0])),m=Math.ceil(p/x)+1,v=[{x:c,z:d,id:0,prev:null}],b=new Set([0]);for(let y=0;y<v.length;y++){let w=v[y];if(Fc(w,g)<.5&&a(w,g)){let E=[g];for(let M=w;M.prev;M=M.prev)E.push({x:M.x,z:M.z});return E.push(f),rT(E.reverse(),a)}for(let E=-1;E<=1;E++)for(let M=-1;M<=1;M++){let R=w.id+E+M*m;if(b.has(R))continue;let A={x:w.x+x*E,z:w.z+x*M,id:R,prev:w};a(w,A)&&(b.add(R),v.push(A))}}return[]}return{free:s,clear:a,swayRadius:o,route:l}}function rT(n,e){let t=[n[0]];for(let r=0;r<n.length-1;){let s=n.length-1;for(;s>r+1&&!e(n[r],n[s]);)s--;t.push(n[s]),r=s}let i=[];for(let r=1;r<t.length-1;r++){let s=t[r-1],o=t[r],a=t[r+1],l=Fc(s,o),c=Fc(o,a),d=Math.min(.75,l*.45,c*.45),u=[o];for(;d>=.04;d/=2){let h=$a(o,s,d/l),f=$a(o,a,d/c),g=[h];for(let x of[.25,.5,.75])g.push($a($a(h,o,x),$a(o,f,x),x));if(g.push(f),g.every((x,p)=>!p||e(g[p-1],x))){u=g;break}}i.push(...u)}return i.push(t[t.length-1]),i}function fy(n,e,t,i){let r=n,s=0,o=0;for(let a of e){let l=Fc(r,a),c=t-s,d=c<l?$a(r,a,c/l):a;if(o&&i&&!i(n,d)||(r=d,s+=Math.min(c,l),c<l))break;o++}return{position:r,travelled:s,passed:o}}function my(n,e,t){let i=e.slice(),r={x:n.x,z:n.z},s=0,o=i.reduce((a,l,c)=>a+Fc(c?i[c-1]:r,l),0);return a=>{s=Math.min(Uc.speed,s+a*6,.55+o*2.6);let{position:l,travelled:c,passed:d}=fy(r,i,s*a,t);r=l,d&&i.splice(0,d),o=i.length?Math.max(0,o-c):0;let u=fy(r,i,1.35).position;return{position:r,travelled:c,ahead:u,remaining:o,arrived:!i.length}}}function gy(n,e,t,i,r,s,o,a,l,c,d){let{spawn:u,equipment:h}=n,{swayRadius:f,clear:g,route:x}=py(n),p=Xn.map(me=>h[me.id]),m=new AbortController,{signal:v}=m,b=new ResizeObserver(ge);e.innerHTML='<canvas id="walkCanvas" tabindex="0" aria-label="First-person workshop"></canvas><div class="edges"></div><div id="aim"></div><div id="stick"><div></div></div><div id="places"></div><button id="use"></button>';let y=me=>document.getElementById(me),w=y("walkCanvas"),E=y("use"),M=y("stick"),R=new Map,A=new ResizeObserver(me=>{for(let Me of me)Me.borderBoxSize[0]?.inlineSize&&R.set(Me.target,Me.borderBoxSize[0].inlineSize);K=!0}),_=Xn.map(({name:me},Me)=>{if(!p[Me])return null;let Be=document.createElement("button");return Be.className="pin",Be.id="walk"+Me,Be.textContent=me,Be.onclick=()=>Se(Me),y("places").append(Be),A.observe(Be),Be}),T,P,I,N,W,G,B=document.querySelector("#scene").getContext("webgl2"),k=B?.getExtension("WEBGL_debug_renderer_info"),U=th(),H=!1,$,ie=k&&/swiftshader|llvmpipe|software/i.test(B.getParameter(k.UNMASKED_RENDERER_WEBGL)),ae=U==="low"||U==="auto"&&ie,O=new z(...u.position),Q=new z,de=0,le=u.yaw,ye=u.pitch,Pe=0,we=0,Re=.5,Ce=0,V=-1,C,oe=0,j=0,se=null,q=!1,K=!0,ee=0,L=0,S=!1,F=new Set,Y=(me,Me,Be)=>Math.min(Be,Math.max(Me,me)),Z=dy(o,n.sounds,v);function re(me){me?.target instanceof Element&&me.target.closest("#sound,#guideSound")||(di(),q&&i()&&Z.start())}document.addEventListener("pointerdown",re,{signal:v}),document.addEventListener("keydown",re,{signal:v}),y("sound").addEventListener("click",()=>{q&&Z.start(),Z.volume()},{signal:v});function ge(){if(!I||!w.clientWidth)return;let me=w.clientWidth,Me=w.clientHeight;P.aspect=me/Me,P.fov=Y(89-17*me/Me,56,82),P.updateProjectionMatrix(),I.setPixelRatio(Math.min(devicePixelRatio,1.55,Math.sqrt((ae?ie?24e4:61e4:H?33e5:165e4)/(me*Me)))),I.setSize(me,Me,!1),K=!0}function ve(){T=new qs,P=new Yt(64,1,.038,78),I=new Ea({canvas:w,antialias:!ae,powerPreference:"high-performance"});let me=I.extensions.has("EXT_color_buffer_float");H=!!(me&&!ae&&(U==="high"||U==="auto"&&!matchMedia("(pointer: coarse)").matches)),me&&!ae&&(N=O1(I),T.environment=N.texture,T.environmentIntensity=.22),$=H?z1(I,P):Me=>I.render(Me,P),W=n.mount({scene:T,camera:P,root:e,software:ae,equipment:h,signal:v,sword:a,style:l,player:c,sound:Z.trial,save:d}),G=W.trial,b.observe(w),ge()}async function Ee(){let me=Ku,Me=new Promise(lt=>{let rt=me.onLoad;me.onLoad=()=>{me.onLoad=rt,rt?.(),lt()},me.itemStart(n.id),me.itemEnd(n.id)}),Be=["binding","metalwork","stores"].map(lt=>{let rt=new Image;return rt.src="textures/guild/"+lt+".webp",rt.decode().catch(()=>{})});await Promise.all([Me,document.fonts.ready,...Be]),ge(),P.position.copy(O),xe(performance.now()),await new Promise(requestAnimationFrame)}function Ve(){C=void 0,K=!0}function fe(){Ve(),ee=L=0,Fe=0,e.classList.remove("steering"),F.clear(),se=null,oe=j=0,M.firstElementChild.style.transform=""}let _e=!1,Fe=0;function He(){!_e&&!r()&&!G?.active&&!C&&!document.pointerLockElement&&w.requestPointerLock?.()?.catch?.(()=>{})}function Se(me,Me){let Be=p[me];if(!q||!Be)return;s(),fe();let[lt,rt]=Be.stand,Dt=x(O.x,O.z,lt,rt);Dt.length&&(C={station:me,itemId:Me,advance:my(O,Dt,g)})}function Ke(me,Me){if(fe(),document.pointerLockElement===w&&document.exitPointerLock(),me===-1)return t(-1);let Be=p[me];if(Be){if(Xn[me].id==="knight"){if(!G||!c())return;O.set(Be.stand[0],u.position[1],Be.stand[1]),le=0,ye=-.18,K=!0,G.enter(Me);return}t(Xn[me].panel)}}function Xe(me,Me){!q||!i()||r()||G?.active||(Ve(),le-=me*.0036,ye=Y(ye-Me*.0036,-1.24,1.27),K=!0)}function at(){V!==-1&&Ke(V)}E.onclick=at;function J(){V=-1;let me=1/0,Me=w.clientWidth,Be=w.clientHeight;for(let rt=0;rt<p.length;rt++){let Dt=p[rt],X=_[rt];if(!Dt||!X)continue;if(Xn[rt].id==="knight"&&!c()){X.hidden=!0;continue}let[pe,Ae,Ue]=Dt.at,Qe=Math.hypot(pe-O.x,Ue-O.z);Q.set(pe,Ae,Ue).project(P);let Ge=Tt(rt),ht=Math.abs(Q.x)+Qe*.13;if(Ge&&Q.z<1&&Math.abs(Q.x)<1.18&&ht<me&&(V=rt,me=ht),X.hidden=O.z>(Dt.maxZ??1/0)||O.z<(Dt.minZ??-1/0)||Q.z>1||Q.z<0||Math.abs(Q.x)>.94||Q.y>.84||Q.y<-.88||!!C,!X.hidden){let nn=(R.get(X)??84)/2+6;X.style.left=Y((Q.x+1)*Me/2,nn,Me-nn)+"px",X.style.top=Y((1-Q.y)*Be/2,70,Be-96)+"px"}}V>=0&&(_[V].hidden=!0);let lt=_.filter(rt=>!!rt&&!rt.hidden);for(let rt=0;rt<lt.length;rt++)for(let Dt=0;Dt<rt;Dt++){let X=lt[rt],pe=lt[Dt],Ae=((R.get(X)??100)+(R.get(pe)??100))/2+6;Math.abs(parseFloat(X.style.left)-parseFloat(pe.style.left))<Ae&&Math.abs(parseFloat(X.style.top)-parseFloat(pe.style.top))<43&&(X.style.top=parseFloat(pe.style.top)+46+"px")}E.hidden=!C&&V<0,E.hidden||(E.textContent=C?"Walking to "+Xn[C.station].name+"\u2026":(S?"A  \xB7  ":"E  \xB7  ")+Xn[V].name),E.disabled=!!C}function ke(me,Me=1){if(!me){S&&(ee=L=0,S=!1,K=!0);return}if(!q||!i()||r())return;let{press:Be,lx:lt,ly:rt,rx:Dt,ry:X,dt:pe,lt:Ae}=me;if(S||(S=!0,Fe=0,K=!0,re()),ee=lt,L=rt,G?.active){Be==="b"&&(fe(),G.leave(),K=!0),(Be==="x"||Be==="y"||Be==="rt")&&G.swing(Be==="x"?0:Be==="y"?1:2),(Be==="rb"||Be==="lb")&&e.querySelector("#cycle:not([hidden])")?.click();return}if(lt||rt||Dt||X){Ve();let Ue=pe*Me*(Ae?.35:1);(Dt||X)&&Xe(Dt*Ue*580,X*Ue*420)}Be==="rs"&&(ye=u.pitch,K=!0),Be==="up"&&e.classList.toggle("quiet"),Be==="b"&&(fe(),K=!0),Be==="y"&&Ke(-1),Be==="x"&&(Le(),t(5)),!C&&(Be==="a"||Be==="rt")&&at()}function he(me){if(!q)return;if(we=requestAnimationFrame(he),!i()){fe(),Z.volume(),K=!0,Pe=me;return}let Me=Math.max(0,Math.min(C?Uc.frame:.12,(me-Pe)/1e3));Pe=me;let Be=qt=>Number(F.has(qt)),lt=Be("d")-Be("a")+oe+ee,rt=Be("s")-Be("w")+j+L,Dt=O.x,X=O.z,pe=!1,Ae=!1,Ue=0;if(ae&&!Fe&&!G?.active&&!K&&!C&&!F.size&&!oe&&!j&&!ee&&!L&&me-de<(r()?1500:160))return;if(de=me,G?.active&&h.knight){lt+=Be("arrowright")-Be("arrowleft"),rt+=Be("arrowdown")-Be("arrowup");let qt=Me*1.35/Math.max(1,Math.hypot(lt,rt)),[Un,,Zt]=h.knight.at,yn=Y(Math.hypot(O.x-Un,O.z-Zt)+rt*qt,1.41,3.25);le=Y(le+lt*qt/yn,-.78,.78),O.x=Un+yn*Math.sin(le),O.z=Zt+yn*Math.cos(le),ye=-Math.atan2(.29,yn),pe=!!(lt||rt)}else if(!r()){let qt=Be("arrowright")-Be("arrowleft"),Un=Be("arrowdown")-Be("arrowup");if((qt||Un||Fe)&&Xe((qt+Fe)*Me*500,Un*Me*400),C){let{at:[Zt,,yn],tilt:wi=-.26}=p[C.station],{position:ai,travelled:cr,ahead:D,remaining:te,arrived:ce}=C.advance(Me);O.x=ai.x,O.z=ai.z,Ue=cr;let ue=Y(1-te/1.8,0,1),ne=Math.atan2(O.x-Zt,O.z-yn),Te=ce?ne:Math.atan2(O.x-D.x,O.z-D.z),De=et=>Math.atan2(Math.sin(et),Math.cos(et)),Oe=Te+De(ne-Te)*ue,ze=1-Math.exp(-Me*6);le+=De(Oe-le)*ze,ye+=(-.12+(wi+.12)*ue-ye)*ze,pe=!0,Ae=ce}else if(lt||rt){let Zt=Me*2.35/Math.max(1,Math.hypot(lt,rt)),yn=O.x+(lt*Math.cos(le)+rt*Math.sin(le))*Zt,wi=O.z+(rt*Math.cos(le)-lt*Math.sin(le))*Zt;g(O,{x:yn,z:wi})?(O.x=yn,O.z=wi):g(O,{x:yn,z:O.z})?O.x=yn:g(O,{x:O.x,z:wi})&&(O.z=wi),pe=!0}}let Qe=Ue||Math.hypot(O.x-Dt,O.z-X),Ge=Math.floor(Re);Re+=Qe/.84;let ht=Math.floor(Re)>Ge;Ce+=((Qe>0?1:0)-Ce)*(1-Math.exp(-Me*12));let nn=f(O)*Math.sin(Re*Math.PI)*Ce;P.position.copy(O),P.position.x+=nn*Math.cos(le),P.position.z-=nn*Math.sin(le),P.position.y-=.024*Math.cos(Re*2*Math.PI)*Ce,xe(me,pe,Ae,ht)}function xe(me,Me=!1,Be=!1,lt=!1){P.rotation.set(ye,le,0,"YXZ"),P.updateMatrixWorld(),(Me||K)&&(J(),K=!1),Be&&C&&Ke(C.station,C.itemId),Z.update(lt,O.x,O.z,le),W.update(me),$(T)}document.addEventListener("keydown",me=>{if(me.key==="Alt"&&q&&i()&&!r()&&!G?.active){if(me.preventDefault(),me.repeat)return;_e=!_e,Fe=0,e.classList.toggle("steering",!_e),_e?document.pointerLockElement===w&&document.exitPointerLock():He();return}if(me.defaultPrevented||document.getElementById("working")||!q||!i()||me.altKey||me.ctrlKey||me.metaKey)return;let Me=me.key.toLowerCase(),Be=["w","a","s","d","arrowleft","arrowright","arrowup","arrowdown"].includes(Me);if(G?.active){Me==="escape"&&(fe(),G.leave(),K=!0),Be&&(me.preventDefault(),F.add(Me));let lt=[" ","r","f"].indexOf(Me);lt>=0&&(me.preventDefault(),me.repeat||G.swing(lt));return}if(Me==="h"&&!me.repeat&&!r()){e.classList.toggle("quiet");return}if(Me==="j"&&!r()&&!me.repeat){Ke(-1);return}if(Me==="escape"){fe(),s();return}r()||["INPUT","SELECT"].includes(me.target.tagName)||(Me==="e"&&!me.repeat&&!C&&V>=0&&at(),Be&&(me.preventDefault(),F.add(Me),Ve()))},{signal:v}),window.addEventListener("keyup",me=>F.delete(me.key.toLowerCase()),{signal:v}),window.addEventListener("blur",fe,{signal:v}),w.oncontextmenu=me=>{G?.active&&me.preventDefault()},w.onpointerdown=me=>{if(G?.active){G.swing(me.button===2?1:me.button===1?2:0);return}if(r()){s();return}me.pointerType==="mouse"&&He(),w.focus(),w.setPointerCapture(me.pointerId),se={id:me.pointerId,x:me.clientX,y:me.clientY}},e.onpointermove=me=>{if(document.pointerLockElement!==w){if(me.pointerType==="mouse"){let Me=!_e&&!me.altKey&&!C&&q&&i()&&!r()&&!G?.active;e.classList.toggle("steering",Me),Fe=Me?me.clientX<=4?-1:me.clientX>=innerWidth-5?1:0:0,Me&&Xe(me.movementX,me.movementY);return}se?.id===me.pointerId&&(Xe(me.clientX-se.x,me.clientY-se.y),se.x=me.clientX,se.y=me.clientY)}},e.onpointerleave=()=>{Fe=0,e.classList.remove("steering")},w.onlostpointercapture=()=>se=null,w.ondblclick=He,document.addEventListener("pointerlockchange",()=>{Fe=0,document.pointerLockElement===w&&(_e||r()||!i()||!q)&&document.exitPointerLock()},{signal:v}),document.addEventListener("mousemove",me=>{!_e&&document.pointerLockElement===w&&!C&&!me.altKey&&Xe(me.movementX,me.movementY)},{signal:v}),M.onpointerdown=me=>{M.setPointerCapture(me.pointerId),Ve(),M.onpointermove(me)},M.onpointermove=me=>{if(!M.hasPointerCapture(me.pointerId))return;let Me=M.getBoundingClientRect(),Be=me.clientX-Me.left-Me.width/2,lt=me.clientY-Me.top-Me.height/2,rt=Math.max(28,Math.hypot(Be,lt));oe=Be/rt,j=lt/rt,M.firstElementChild.style.transform="translate("+oe*27+"px,"+j*27+"px)"},M.onlostpointercapture=()=>{oe=j=0,M.firstElementChild.style.transform=""};function Le(){G?.leave(),document.pointerLockElement===w&&document.exitPointerLock(),fe(),K=!0}function Ie(me){v.aborted||(Le(),Z.volume(),cancelAnimationFrame(we),q=me,me&&(I||ve(),ge(),Pe=performance.now(),we=requestAnimationFrame(he)))}function tt(){v.aborted||(Ie(!1),m.abort(),id(),b.disconnect(),A.disconnect(),W?.dispose(),$?.dispose?.(),N?.dispose(),I?.dispose(),e.onpointermove=e.onpointerleave=null,e.replaceChildren())}function Tt(me){let Me=p[me];return!!Me&&Math.hypot(Me.at[0]-O.x,Me.at[2]-O.z)<2.18}return{go:Se,pad:ke,nearby:Tt,exhibit(me){W?.exhibit(me)},set:Ie,pause:Le,dispose:tt,ready:Ee,listen:re}}var Oc={5:"Inventory",6:"Perks",7:"Production",8:"Village orders"};for(let n of Xn)n.panel!==null&&(Oc[n.panel]=n.id==="display"?"Finest stock":n.name);function xy(n,e,t,i,r,s,o,a,l,c,d){let u=S=>document.getElementById(S),h=u("desk"),f=u("shop"),g=document.querySelector("main"),x=-1,p=-1,m="",v=!1,b="",y=()=>!f.inert&&!f.hidden&&!document.querySelector("dialog[open]:not(#working)"),w=gy(n,u("world"),I,y,()=>v,R,c,kt,Ua,()=>t,i),E=S=>!!n.equipment[Xn[S].id];function M(S){E(S)?w.go(S):I(-1,Xn[S].name+" is unavailable in this workshop.")}function R(){p=x=-1,v=!1,f.classList.remove("reading"),w.pause()}u("log").onclick=()=>v?R():I();let A=new MutationObserver(()=>{f.hidden&&w.set(!1)});A.observe(f,{attributes:!0,attributeFilter:["hidden"]});let _=new Map;function T(S,F,Y=!0,Z="",re="action"){let ge="act"+_.size;return _.set(ge,F),`<button data-act="${ge}" ${Z?'id="'+Z+'"':""} class="${re}" ${Y?"":"disabled"}>${S}</button>`}let P=(S,F,Y="")=>T(S,F,!0,Y,"link");function I(S=-1,F=""){u("orderCue")?.remove(),w.pause(),v=!0,f.classList.add("reading"),Xn.some(Y=>Y.panel===S)&&(p=S),x=S,m=F,q(),h.scrollTop=0}function N(S,F){return!S||b!==S?!1:(d.close(),K(!0,F),!0)}function W(S,F=""){S&&(i(),r(330+Je(t)*2),N(F,S)||(m=S,q(),h.scrollTop=0))}function G(){return'<div class="bag">'+Wt.map((S,F)=>`<div>${Nc(F)}<div><b>${t.stock[F]}</b> ${S}<div class="by">${Pr(cn(t)[F])}</div></div></div>`).join("")+"</div>"}function B(){return t.pending?.length?[3,"Resume your unfinished work. Materials are already paid."]:e.active&&t.items.some(S=>Kr(a(),S,t.day).accepted)?[5,"Choose Inspect beside the finished piece to deliver."]:t.stamina<10?[4,"Sleep at the cot to recover stamina and refresh daily salvage.","rest"]:!t.stock[1]&&t.stock[0]<2&&t.lootDay===t.day?[4,"Rest to refresh daily salvage.","rest"]:t.stock[1]?!t.stock[4]&&t.items.some(S=>!S.id)?t.stamina<16?[4,"Rest before smelting.","rest"]:[1,"Smelt a spare relic for metal and a design.","smelt"]:Je(t)<10&&!t.stock[2]?t.lootDay===t.day?[4,"Rest to refresh daily salvage.","rest"]:[2,"Collect ore with your daily salvage.","loot"]:!t.practice||Je(t)<5&&t.stock[2]?[3,"Choose Forge \u2192 Tools and make nails. Reach Smithing 5 to choose your mark. You can sell nails later in Production.","nails"]:fo(t)&&!e.signature?[3,"Choose your mark, then trace the points or use the step button.","mark"]:oh(t)>0&&Je(t)>=hc(t)?[6,"Raise Endurance to keep gaining Smithing XP."]:e.active?.type===0&&Je(t)<12?t.stock[2]<2?t.lootDay===t.day?[4,"Rest to refresh daily salvage.","rest"]:[2,"Collect daily salvage for horseshoe ore.","loot"]:t.stamina<11?[4,"Rest for horseshoe work.","rest"]:[3,"Make horseshoes in Tools to reach Smithing 12."]:Je(t)<10||t.stock[4]<2?fo(t)&&Je(t)<10&&t.stock[2]?[3,"Make nails at Tools to reach Smithing 10 for your first dagger.","nails"]:t.stock[3]>=2?[0,"Refine two crude iron into wrought iron.","ref2"]:t.stock[2]?[0,"Refine one iron ore into crude iron.","ref1"]:t.lootDay===t.day?[4,"Rest to refresh daily salvage.","rest"]:[2,"Collect daily salvage for ore and spare metal.","loot"]:t.stamina<go?[4,"Rest before starting a piece.","rest"]:[3,a().type===3?"Choose Dagger for the working knife. Choose a style for each part.":"Choose four sword parts. After hammering, quench in the gold band and finish grinding."]:t.stock[0]>=2?[0,"Turn two hardwood into charcoal at Refine.","ref0"]:[2,"Collect daily salvage for more hardwood.","loot"]}function k(){let[S,F,Y]=B();b=e.count===0&&(!e.signature||Je(t)<10)?Y??"":"";let re=S>=5?()=>I(S):()=>M(S),ge=x<0?U():"",ve=t.pending?.[0],Ee=ve?T("Resume "+ve.stage+" \xB7 "+t.pending.length+" \xD7 "+zt[ve.type],()=>d.resume(),E(3)&&d.canResume(),"resume","primary")+T("Scrap unfinished work \xB7 materials spent",()=>un("Discard unfinished work? All committed materials will be lost.",()=>{d.scrap(),W("Work scrapped")}),!0,"scrap")+(d.canResume()?"":T("Rest to recover stamina",()=>M(4))):"";if(x>=0&&x!==S)return"";let Ve=S===3?"":T((S>=5?"Open ":"Walk to ")+Oc[S]+" \u2192",re,S>=5||E(S),"next"),fe="<p>"+F+(S===3&&x<0&&!ve?" Walk to the Forge to begin.":"")+"</p>"+(ve?Ee:x===S?"":Ve);if(x>=0)return fe;let _e="<small>Next step</small>"+fe;return m||ve||!e.count&&t.xp>0?_e+"<hr>"+ge:ge+"<hr>"+_e}function U(){let S=Oh(e),F=e.count>=4&&!e.royal?"<p>Court \xB7 "+S.excellent+"/3 distinct Masterwork briefs \xB7 "+e.skill+"/15 guild points \xB7 "+(S.referral?"Regional referral earned":"Earn a recommendation with 4 personal trust and 6 standing in that region.")+"</p>":"",Y=e.archive[0];return(Y?.verdict?"<p>"+Y.client+" \xB7 "+Y.verdict+"</p>":"")+F+Pc(e).map(Z=>{let re=!!Z.due,ge=(Z.type?"Working knife (Dagger) \xB7 Smithing 10":"Sword \xB7 Smithing "+(12+(Z.tier-1)*15))+" \xB7 Tier "+Z.tier+"+ \xB7 "+Wt[Math.max(Z.material,Z.tier+3)]+" or better \xB7 "+Z.focus.join(", ")+(Z.minimum?" \u2265 "+Z.minimum:" preferred")+(Z.index===8?" \xB7 Masterwork":""),ve=re?"Due day "+Z.due:Z.days+" days including today",Ee=Z.fee+" silver including "+Z.deposit+" deposit, plus stock value \xB7 +5 for "+["Moonsteel","Midnight","River mist"][Z.finish]+" on time",Ve=re?(Z.replacement?"<p>Replacement supplies issued.</p>":"")+(t.day>Z.due?"<p>Late delivery accepted without premium or trust.</p>":"")+(Z.index>=2&&!nr(t).some(fe=>fe[0].commission?.orderId===Z.orderId)?T("Release brief",()=>{Lv(e,Z)&&W("Brief released. Your stock is unchanged.")},!0,Z===e.active?"releaseBrief":"releaseBrief"+Z.index,"link"):""):T("Accept \xB7 "+Z.client,()=>{zh(e,Z.index)&&W("Accepted \xB7 "+Z.title)},!0,"brief"+Z.index);return'<small class="briefTitle">'+Z.client+" \xB7 "+Z.title+'</small><p class="request">\u201C'+Z.brief+'\u201D</p><div class="by">'+ge+"<br>"+ve+" \xB7 "+Ee+"<br>Personal trust "+(e.trust?.[Z.patronId]??0)+(Z.index<2?" \xB7 Metal and charcoal supplied":"")+"</div>"+Ve}).join("<hr>")}function H(){return'<div class="waypoints">'+Xn.map(({id:F,name:Y,visit:Z},re)=>E(re)?T(As(F)+(F==="knight"?"Yard \xB7 ":"")+Y,()=>M(re),!0,Z):"").join("")+"</div>"+ry(e,T,i,q)+'<div class="milestone">'+Ch(t)+"<br>Renown "+t.shift.rep+" \xB7 "+(Je(t)<30?"Visitors at Smithing 30":Ec(t))+"</div>"}function $(){return'<div class="by">Smithing '+Je(t)+" \xB7 "+t.stamina+" stamina</div>"}let ie=(S,F,Y)=>Ih(t,S,F,r,Y),ae=cy(e,T,W,I,ie,()=>M(3));function O(){if(!y()||ti||t.pending?.length||Je(t)<30||document.hidden)return;let S=t.shift,F=zi(t).find(ge=>!ge.due&&!ge.seen);if(!F||S.visitDay===t.day)return;w.pause();let Y=document.createElement("dialog");Y.id="visitor";let Z={},re=(ge,ve,Ee,Ve)=>(Z[Ve]=ve,'<button id="'+Ve+'" class="'+(Ve.startsWith("accept")?"primary":"sub")+'">'+ge+"</button>");Y.innerHTML="<small>A VISITOR AT THE SMITHY</small><br>"+ae.orders(F,re)+'<button id="later" class="sub">Review later in the journal</button>',document.body.append(Y),Y.onclose=()=>Y.remove(),Y.onclick=ge=>{let ve=ge.target.id;(ve==="later"||Z[ve])&&(Y.close(),Y.remove(),Z[ve]&&(I(8),Z[ve]()))},Y.showModal(),F.seen=!0,S.visitDay=t.day,i(),r(580)}function Q(){return"<p>One serving of each per day. Stamina stops at 120.</p>"+sm.map((S,F)=>{let Y=t.shift.meals?.[F]===t.day;return T(S.name+" \xB7 "+S.price+' silver<div class="by">'+(Y?"Back tomorrow":"+"+S.gain+" stamina")+"</div>",()=>W(hv(e,F)),!Y&&t.stamina<120&&e.silver>=S.price,"meal"+F)}).join("")+T("Return to work",R)}function de(){return[!1,!0].map(S=>"<small>"+(S?"Dagger table":"Wall rack")+"</small>"+(qh(t.items,S).map(F=>'<p class="stockLine">'+d.image(F)+F.name+" \xB7 #"+F.id+" \xB7 "+F.value+" silver</p>").join("")||"<p>Space for five pieces.</p>")).join("<hr>")+T("Inspect stock",()=>d.open(!0))}function le(){u("log").textContent="Day "+t.day+" \xB7 "+Xr(t)+" \xB7 Journal",u("world").style.filter="brightness("+(t.shift.minute<360||t.shift.minute>=1260?.57:t.shift.minute>=1020?.8:1)+")",u("deskTime")&&(u("deskTime").textContent="D"+t.day+" \xB7 "+Xr(t).slice(0,5)),u("queue")&&(u("queue").textContent=km(t))}let ye=setInterval(()=>{e.loading||O(),le()},500);function Pe(){return $()+pc(t).map(([[S,F],[Y,Z],re],ge)=>{let ve=fc(t,10),Ee=Rc(t,ge?ge<4?3.5:5:2.5),Ve=po(t)>=re&&t.stock[S]>=F&&(!ge||t.stock[1]>=1)&&ah(t)>=ve;return T(F+" "+Wt[S]+" \u2192 "+Z+" "+Wt[Y]+(ge===7?" + 1 crude iron":"")+'<div class="by">'+(po(t)<re?"Requires Smithing "+re:(ge?"1 charcoal \xB7 ":"")+ve+" stamina \xB7 "+rr(t,30))+"</div>",()=>ie("Refining "+Wt[Y],Ee,()=>{let fe=uo(Je(t),re).q,_e=ex(t,ge);_e&&(ho(t,Y,Z,fe),ir(e,30),W(Pr([fe])+" \xB7 "+_e,"ref"+ge))}),Ve,"ref"+ge)}).join("")}function we(){return $()+"<p>One piece per firing.</p>"+(t.items.map((S,F)=>{let Y=fc(t,16);return T(S.name+(S.id?" #"+S.id:"")+" \xB7 1 charcoal \xB7 "+Y+" stamina \xB7 "+rr(t,45),()=>ie("Salvage \xB7 "+S.name,Rc(t,3+S.tier*.55),()=>{let Z=tx(t,F);Z&&(ho(t,S.id?3+S.tier:Math.max(4,S.tier+2),2,uo(Je(t),S.tier*5).q),ir(e,45),W(Z,"smelt"))}),t.stock[1]>=1&&ah(t)>=Y,"smelt"+F)}).join("")||"<p>No salvage. Visit Trade.</p>")}function Re(S){let F=e.silver-S;return F<0?-F+" silver short":F+" silver left"}function Ce(){return(t.shift.tools?"":T("Improve bench \xB7 45 silver \xB7 10% faster routine work",()=>{e.silver-=45,t.shift.tools=!0,W("Bench improved")},e.silver>=45))+T("Sell from stock \u2192",()=>d.open(!0),!0,"tradeStudio")+T("Collect salvage \xB7 Free daily",()=>{let S=(t.day-1)%zt.length,F=Math.min(5,2+Math.floor(Je(t)/20));t.items.push({type:S,tier:F,name:"Salvaged "+zt[S]}),t.stock[0]+=4,t.stock[2]+=2,t.lootDay=t.day,W("+4 hardwood \xB7 +2 ore \xB7 "+zt[S],"loot")},t.lootDay!==t.day,"loot")+[0,2,1].map(S=>{let F=[3,5,4][S];return T("Buy 4 "+Wt[S]+" \xB7 "+F+' silver<div class="by">'+t.stock[S]+" in stock \xB7 "+rr(t,15)+" \xB7 "+Re(F)+"</div>",()=>{e.silver-=F,ir(e,15),t.stock[S]+=4,W("Bought 4 "+Wt[S]+" \xB7 \u2212"+F+" silver")},e.silver>=F,"buy"+S)}).join("")+(t.helper?"<p>Mira \xB7 "+t.energy+" stamina</p>":T('Hire a charcoal burner \xB7 30 silver<div class="by">'+Re(30)+"</div>",()=>{e.silver-=30,t.helper=!0,W("Mira hired \xB7 Open Production to assign work")},e.silver>=30,"hire"))}function V(){if(ti||d.running()||document.querySelector("dialog[open]"))return;let S=p===3||w.nearby(3);w.pause(),Fv(e,{atForge:S,changed(){i(),g.hidden?(q(),d.refresh()):K()},inspect:s,test:E(9)?F=>{d.close(),K(),w.go(9,F)}:null,start(F,Y){if(S){p=x=3,q(),Y?d.resume():d.open(!1,F?.id<2?F.id:-1);return}d.close(),K(),R();let Z=document.createElement("div");Z.id="orderCue",Z.setAttribute("role","status"),Z.textContent=(F?Zr(F):"Workshop stock")+" \xB7 Walk to the Forge to "+(Y?"resume":"begin"),u("orderCue")?.remove(),f.append(Z),setTimeout(()=>Z.remove(),6500)}})}u("commissions").onclick=V;function C(){let S=Ro(e),F=T("Open forge \u2192",()=>d.open(!1,S?.id<2?S.id:-1),!0,"forgeStudio","primary")+T("Commissions"+(S?" \xB7 "+Zr(S)+" \xB7 "+Wa(S):" \xB7 Select work"),V,!0,"forgeOrders"),Y=T("Tools \xB7 Nails & horseshoes",()=>d.open(!1,0),!0,"openTools")+T("Production & staff",()=>I(7));return fo(t)?(e.signature?"":T("Choose your mark",o,!0,"stamp","primary"))+F+Y:F+Y+"<p>Make nails and reach Smithing 5 to sign your mark. First dagger at 10.</p>"}function oe(){return ae.bed()}function j(){return Es(["Stock",T(t.shift.goods[0]+" nails \xB7 "+t.shift.goods[1]+" horseshoes \u2192",()=>I(7))+T("Browse stock in 3D \u2192",()=>d.open(!0),!0,"stockStudio","primary")+(t.items.map((S,F)=>'<p class="stockLine">'+d.image(S)+S.name+" \xB7 Tier "+S.tier+(S.id&&S.parts?" \xB7 #"+S.id+' <b class="testStatus">'+Va(S)+"</b>":"")+(S.id===t.equipped?" \xB7 Equipped":"")+'</p><div class="row">'+(S.id&&S.parts&&E(9)?P(Ts(S)===3?"Practice":Ts(S)?"Continue test":"Test",()=>w.go(9,S.id),"testPiece"+S.id):"")+(S.id&&[0,3].includes(S.type)?P("Inspect",()=>s(S),"inspect"+F):"")+(S.id?P(S.id===t.equipped?"Unequip":"Equip",()=>{t.equipped=t.equipped===S.id?null:S.id,W("Loadout updated")}):"")+P("Sell \xB7 "+(S.value||5),()=>{mo(t,F),e.silver+=S.value||5,W("Sold "+S.name)},"sell"+F)+P("Smelt \u2192",()=>M(1))+"</div><hr>").join("")||"<p>No weapons in stock.</p>")],["Supplies",G()])}function se(){return Es(["Endurance","<p>"+Ch(t)+"</p><p>Endurance "+t.end+" \xB7 +"+t.end*10+"% XP<br>Learning limit "+hc(t)+" \xB7 "+t.xp+" XP</p>"+T("Raise Endurance \xB7 "+oh(t)+" points",()=>{t.end++,W("Learning limit raised")},oh(t)>0,"raise")+'<div class="by">Earn a point every 15 levels. Nails train to 10, horseshoes to 25. Forged designs train 50 levels past their requirement.</div>'],["Unlocks",J1.map(([S,F,Y])=>"<p>"+(Je(t)>=S?"\u2713 ":"")+S+" \xB7 "+F+'</p><div class="by">'+Y+"</div>").join("")+(t.helper?"<p>Mira \xB7 Smithing "+Math.floor(t.helperXP/10)+" \xB7 "+t.energy+" stamina</p>":"")])}function q(){_.clear(),tn(t),le(),f.hidden||w.exhibit(t.items),f.dataset.station=String(x),u("meters").innerHTML=P("Smithing "+Je(t)+" \u203A",()=>I(6),"skills")+'<span class="energy">Stamina <span class="bar"><div style="width:'+100*t.stamina/120+'%"></div></span>'+t.stamina+'</span><span class="coins">'+e.silver+" silver</span>"+P("Inventory ("+t.items.length+")",()=>I(5),"bag");let S='<div id="funds"><b id="balance">'+e.silver+' silver</b><span class="energy">'+t.stamina+' stamina</span><strong>Guild Ledger</strong><span class="deskSkill">Smithing '+Je(t)+" \xB7 "+t.xp+' XP</span><span id="deskTime">D'+t.day+" \xB7 "+Xr(t).slice(0,5)+"</span>"+T("\xD7 Close",R,!0,"shut","link")+"</div>",F=new Map([[-1,"Overview"],[5,"Inventory"],[6,"Perks"],[8,zi(t).length?"Orders \xB7 "+zi(t).length:"Orders"],[7,"Staff"]]);p>=0&&F.set(p,Oc[p]);let Y='<div class="deskNav"><div class="categoryBar" role="group" aria-label="Journal categories">'+Array.from(F,([fe,_e])=>T(_e,()=>I(fe),!0,fe===8?"orders":fe===7?"staff":"",fe===x?"lit":"")).join("")+"</div>"+(e.signature?P("Mark",o,"editMark"):"")+"</div>",Z="<h1>"+Oc[x]+"</h1>",re='<div id="advice">'+k()+"</div>",ge=x<0?Es(["Commission",re],["Walk to",H()]):re+(x<=3&&(x===3?t.stamina:ah(t))<go?T("Low stamina \xB7 Walk to rest",()=>M(4)):"")+[Pe,we,Ce,C,oe,j,se,ae.staff,ae.orders,()=>'<img style="width:100%" src="'+Cm+'" alt="Ye Smith\u2019s Calling \xB7 A guide to the trade">',()=>'<img style="width:100%" src="'+Em+'" alt="Market rates by quality in silver">',Q,de][x](),ve=x<0?ge:x<=3?Es([Oc[x],ge],["Supplies",G()]):Z+ge,Ee='<div class="resources">'+Wt.map((fe,_e)=>'<span title="'+fe+" \xB7 "+Pr(cn(t)[_e])+'">'+Nc(_e)+t.stock[_e]+"</span>").join("")+"</div>";u("purse")?.remove(),f.insertAdjacentHTML("beforeend",'<div id="purse"><div class="milestone">'+(Je(t)<30?"Visitors at Smithing 30 \xB7 "+Je(t)+" / 30":Ch(t))+"</div>"+Ee+"</div>");let Ve='<div class="bindings" aria-hidden="true"><i></i><i></i><i></i><i></i></div>';h.innerHTML=Ve+S+Ee+Y+'<div class="scrollDesk">'+(l()?"":"<p>Session only \xB7 Storage unavailable</p>")+(m?'<div role="status" id="notice">'+m+"</div>":"")+ve+"</div>",h.querySelectorAll(".categoryBar button").forEach(fe=>fe.setAttribute("aria-pressed",String(fe.classList.contains("lit")))),document.querySelectorAll("#shop [data-act]").forEach(fe=>fe.onclick=_.get(fe.dataset.act))}h.addEventListener("focusin",S=>{let F=S.target.closest(".leaf");F&&h.querySelectorAll(".leafTitle").forEach(Y=>Y.setAttribute("aria-pressed",String(F.contains(Y))))}),h.addEventListener("click",S=>{let F=S.target.closest(".leafTitle");if(!F)return;let Z=F.nextElementSibling.querySelector("button:enabled")??F;F.scrollIntoView({block:"start"}),Z.focus({preventScroll:!0}),Z.scrollIntoView({block:"nearest"})});function K(S=!1,F=""){let Y=f.hidden,Z=x;if(f.hidden=!1,g.hidden=!0,m="",R(),w.set(!0),S)return I(-1,F);Y&&Z>=0?I(Z):q()}function ee(){clearInterval(ye),A.disconnect(),u("log").onclick=null,f.querySelectorAll("button[data-act]").forEach(S=>S.onclick=null),_.clear(),w.dispose()}function L(){!y()||ti||((!v||x!==-1)&&I(),u("regionalMap").click())}return Object.assign(K,{follow:N,dispose:ee,map:L,pad:w.pad,ready:w.ready,listen:w.listen,inventory:()=>I(5)})}function Xh(n){let e=new Set;n.traverse(t=>{let{geometry:i,material:r}=t;if(i&&e.add(i),!!r){for(let s of Array.isArray(r)?r:[r])if(!e.has(s)){e.add(s);for(let o of Object.values(s))o instanceof Vt&&e.add(o)}}});for(let t of e)t.dispose();n.clear()}function $h(n,e=!1){let t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),r=new Set(Object.keys(n[0].morphAttributes)),s={},o={},a=n[0].morphTargetsRelative,l=new dt,c=0;for(let d=0;d<n.length;++d){let u=n[d],h=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in u.attributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;s[f]===void 0&&(s[f]=[]),s[f].push(u.attributes[f]),h++}if(h!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in u.morphAttributes){if(!r.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(u.morphAttributes[f])}if(e){let f;if(t)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,f,d),c+=f}}if(t){let d=0,u=[];for(let h=0;h<n.length;++h){let f=n[h].index;for(let g=0;g<f.count;++g)u.push(f.getX(g)+d);d+=n[h].attributes.position.count}l.setIndex(u)}for(let d in s){let u=vy(s[d]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+d+" attribute."),null;l.setAttribute(d,u)}for(let d in o){let u=o[d][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[d]=[];for(let h=0;h<u;++h){let f=[];for(let x=0;x<o[d].length;++x)f.push(o[d][x][h]);let g=vy(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+d+" morphAttribute."),null;l.morphAttributes[d].push(g)}}return l}function vy(n){let e,t,i,r=-1,s=0;for(let c=0;c<n.length;++c){let d=n[c];if(e===void 0&&(e=d.array.constructor),e!==d.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=d.itemSize),t!==d.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=d.normalized),i!==d.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=d.gpuType),r!==d.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=d.count*t}let o=new e(s),a=new Gt(o,t,i),l=0;for(let c=0;c<n.length;++c){let d=n[c];if(d.isInterleavedBufferAttribute){let u=l/t;for(let h=0,f=d.count;h<f;h++)for(let g=0;g<t;g++){let x=d.getComponent(h,g);a.setComponent(h+u,g,x)}}else o.set(d.array,l);l+=d.count*t}return r!==void 0&&(a.gpuType=r),a}function Im(n,e){if(e===up)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),n;if(e===wa||e===ac){let t=n.getIndex();if(t===null){let o=[],a=n.getAttribute("position");if(a!==void 0){for(let l=0;l<a.count;l++)o.push(l);n.setIndex(o),t=n.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),n}let i=t.count-2,r=[];if(e===wa)for(let o=1;o<=i;o++)r.push(t.getX(0)),r.push(t.getX(o)),r.push(t.getX(o+1));else for(let o=0;o<i;o++)o%2===0?(r.push(t.getX(o)),r.push(t.getX(o+1)),r.push(t.getX(o+2))):(r.push(t.getX(o+2)),r.push(t.getX(o+1)),r.push(t.getX(o)));r.length/3!==i&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let s=n.clone();return s.setIndex(r),s.clearGroups(),s}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),n}var Yh=class extends ji{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Fm(t)}),this.register(function(t){return new Om(t)}),this.register(function(t){return new Ym(t)}),this.register(function(t){return new Km(t)}),this.register(function(t){return new Zm(t)}),this.register(function(t){return new Hm(t)}),this.register(function(t){return new Gm(t)}),this.register(function(t){return new Vm(t)}),this.register(function(t){return new Wm(t)}),this.register(function(t){return new Um(t)}),this.register(function(t){return new qm(t)}),this.register(function(t){return new zm(t)}),this.register(function(t){return new $m(t)}),this.register(function(t){return new Xm(t)}),this.register(function(t){return new Nm(t)}),this.register(function(t){return new jm(t)}),this.register(function(t){return new Jm(t)})}load(e,t,i,r){let s=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let c=Ar.extractUrlBase(e);o=Ar.resolveURL(c,this.path)}else o=Ar.extractUrlBase(e);this.manager.itemStart(e);let a=function(c){r?r(c):console.error(c),s.manager.itemError(e),s.manager.itemEnd(e)},l=new ga(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{s.parse(c,o,function(d){t(d),s.manager.itemEnd(e)},a)}catch(d){a(d)}},i,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,i,r){let s,o={},a={},l=new TextDecoder;if(typeof e=="string")s=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===My){try{o[pt.KHR_BINARY_GLTF]=new Qm(e)}catch(u){r&&r(u);return}s=JSON.parse(o[pt.KHR_BINARY_GLTF].content)}else s=JSON.parse(l.decode(e));else s=e;if(s.asset===void 0||s.asset.version[0]<2){r&&r(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new o0(s,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let d=0;d<this.pluginCallbacks.length;d++){let u=this.pluginCallbacks[d](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[u.name]=u,o[u.name]=!0}if(s.extensionsUsed)for(let d=0;d<s.extensionsUsed.length;++d){let u=s.extensionsUsed[d],h=s.extensionsRequired||[];switch(u){case pt.KHR_MATERIALS_UNLIT:o[u]=new Bm;break;case pt.KHR_DRACO_MESH_COMPRESSION:o[u]=new e0(s,this.dracoLoader);break;case pt.KHR_TEXTURE_TRANSFORM:o[u]=new t0;break;case pt.KHR_MESH_QUANTIZATION:o[u]=new n0;break;default:h.indexOf(u)>=0&&a[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(i,r)}parseAsync(e,t){let i=this;return new Promise(function(r,s){i.parse(e,t,r,s)})}};function sT(){let n={};return{get:function(e){return n[e]},add:function(e,t){n[e]=t},remove:function(e){delete n[e]},removeAll:function(){n={}}}}var pt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Nm=class{constructor(e){this.parser=e,this.name=pt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let i=0,r=t.length;i<r;i++){let s=t[i];s.extensions&&s.extensions[this.name]&&s.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,s.extensions[this.name].light)}}_loadLight(e){let t=this.parser,i="light:"+e,r=t.cache.get(i);if(r)return r;let s=t.json,l=((s.extensions&&s.extensions[this.name]||{}).lights||[])[e],c,d=new qe(16777215);l.color!==void 0&&d.setRGB(l.color[0],l.color[1],l.color[2],pn);let u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new Ql(d),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new ki(d),c.distance=u;break;case"spot":c=new Jl(d),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),jr(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),r=Promise.resolve(c),t.cache.add(i,r),r}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,i=this.parser,s=i.json.nodes[e],a=(s.extensions&&s.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return i._getNodeRef(t.cache,a,l)})}},Bm=class{constructor(){this.name=pt.KHR_MATERIALS_UNLIT}getMaterialType(){return gt}extendParams(e,t,i){let r=[];e.color=new qe(1,1,1),e.opacity=1;let s=t.pbrMetallicRoughness;if(s){if(Array.isArray(s.baseColorFactor)){let o=s.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],pn),e.opacity=o[3]}s.baseColorTexture!==void 0&&r.push(i.assignTexture(e,"map",s.baseColorTexture,ft))}return Promise.all(r)}},Um=class{constructor(e){this.parser=e,this.name=pt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let r=this.parser.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=r.extensions[this.name].emissiveStrength;return s!==void 0&&(t.emissiveIntensity=s),Promise.resolve()}},Fm=class{constructor(e){this.parser=e,this.name=pt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Vn}extendMaterialParams(e,t){let i=this.parser,r=i.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],o=r.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&s.push(i.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&s.push(i.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(s.push(i.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new be(a,a)}return Promise.all(s)}},Om=class{constructor(e){this.parser=e,this.name=pt.KHR_MATERIALS_DISPERSION}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Vn}extendMaterialParams(e,t){let r=this.parser.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=r.extensions[this.name];return t.dispersion=s.dispersion!==void 0?s.dispersion:0,Promise.resolve()}},zm=class{constructor(e){this.parser=e,this.name=pt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Vn}extendMaterialParams(e,t){let i=this.parser,r=i.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],o=r.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&s.push(i.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&s.push(i.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(s)}},Hm=class{constructor(e){this.parser=e,this.name=pt.KHR_MATERIALS_SHEEN}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Vn}extendMaterialParams(e,t){let i=this.parser,r=i.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[];t.sheenColor=new qe(0,0,0),t.sheenRoughness=0,t.sheen=1;let o=r.extensions[this.name];if(o.sheenColorFactor!==void 0){let a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],pn)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&s.push(i.assignTexture(t,"sheenColorMap",o.sheenColorTexture,ft)),o.sheenRoughnessTexture!==void 0&&s.push(i.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(s)}},Gm=class{constructor(e){this.parser=e,this.name=pt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Vn}extendMaterialParams(e,t){let i=this.parser,r=i.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],o=r.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&s.push(i.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(s)}},Vm=class{constructor(e){this.parser=e,this.name=pt.KHR_MATERIALS_VOLUME}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Vn}extendMaterialParams(e,t){let i=this.parser,r=i.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],o=r.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&s.push(i.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;let a=o.attenuationColor||[1,1,1];return t.attenuationColor=new qe().setRGB(a[0],a[1],a[2],pn),Promise.all(s)}},Wm=class{constructor(e){this.parser=e,this.name=pt.KHR_MATERIALS_IOR}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Vn}extendMaterialParams(e,t){let r=this.parser.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=r.extensions[this.name];return t.ior=s.ior!==void 0?s.ior:1.5,Promise.resolve()}},qm=class{constructor(e){this.parser=e,this.name=pt.KHR_MATERIALS_SPECULAR}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Vn}extendMaterialParams(e,t){let i=this.parser,r=i.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],o=r.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&s.push(i.assignTexture(t,"specularIntensityMap",o.specularTexture));let a=o.specularColorFactor||[1,1,1];return t.specularColor=new qe().setRGB(a[0],a[1],a[2],pn),o.specularColorTexture!==void 0&&s.push(i.assignTexture(t,"specularColorMap",o.specularColorTexture,ft)),Promise.all(s)}},Xm=class{constructor(e){this.parser=e,this.name=pt.EXT_MATERIALS_BUMP}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Vn}extendMaterialParams(e,t){let i=this.parser,r=i.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],o=r.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&s.push(i.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(s)}},$m=class{constructor(e){this.parser=e,this.name=pt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Vn}extendMaterialParams(e,t){let i=this.parser,r=i.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],o=r.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&s.push(i.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(s)}},Ym=class{constructor(e){this.parser=e,this.name=pt.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,i=t.json,r=i.textures[e];if(!r.extensions||!r.extensions[this.name])return null;let s=r.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(i.extensionsRequired&&i.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,s.source,o)}},Km=class{constructor(e){this.parser=e,this.name=pt.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){let t=this.name,i=this.parser,r=i.json,s=r.textures[e];if(!s.extensions||!s.extensions[t])return null;let o=s.extensions[t],a=r.images[o.source],l=i.textureLoader;if(a.uri){let c=i.options.manager.getHandler(a.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return i.loadTextureImage(e,o.source,l);if(r.extensionsRequired&&r.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return i.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},Zm=class{constructor(e){this.parser=e,this.name=pt.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){let t=this.name,i=this.parser,r=i.json,s=r.textures[e];if(!s.extensions||!s.extensions[t])return null;let o=s.extensions[t],a=r.images[o.source],l=i.textureLoader;if(a.uri){let c=i.options.manager.getHandler(a.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return i.loadTextureImage(e,o.source,l);if(r.extensionsRequired&&r.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return i.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},jm=class{constructor(e){this.name=pt.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,i=t.bufferViews[e];if(i.extensions&&i.extensions[this.name]){let r=i.extensions[this.name],s=this.parser.getDependency("buffer",r.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return s.then(function(a){let l=r.byteOffset||0,c=r.byteLength||0,d=r.count,u=r.byteStride,h=new Uint8Array(a,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(d,u,h,r.mode,r.filter).then(function(f){return f.buffer}):o.ready.then(function(){let f=new ArrayBuffer(d*u);return o.decodeGltfBuffer(new Uint8Array(f),d,u,h,r.mode,r.filter),f})})}else return null}},Jm=class{constructor(e){this.name=pt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,i=t.nodes[e];if(!i.extensions||!i.extensions[this.name]||i.mesh===void 0)return null;let r=t.meshes[i.mesh];for(let c of r.primitives)if(c.mode!==yi.TRIANGLES&&c.mode!==yi.TRIANGLE_STRIP&&c.mode!==yi.TRIANGLE_FAN&&c.mode!==void 0)return null;let o=i.extensions[this.name].attributes,a=[],l={};for(let c in o)a.push(this.parser.getDependency("accessor",o[c]).then(d=>(l[c]=d,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(c=>{let d=c.pop(),u=d.isGroup?d.children:[d],h=c[0].count,f=[];for(let g of u){let x=new st,p=new z,m=new In,v=new z(1,1,1),b=new Il(g.geometry,g.material,h);for(let y=0;y<h;y++)l.TRANSLATION&&p.fromBufferAttribute(l.TRANSLATION,y),l.ROTATION&&m.fromBufferAttribute(l.ROTATION,y),l.SCALE&&v.fromBufferAttribute(l.SCALE,y),b.setMatrixAt(y,x.compose(p,m,v));for(let y in l)if(y==="_COLOR_0"){let w=l[y];b.instanceColor=new us(w.array,w.itemSize,w.normalized)}else y!=="TRANSLATION"&&y!=="ROTATION"&&y!=="SCALE"&&g.geometry.setAttribute(y,l[y]);It.prototype.copy.call(b,g),this.parser.assignFinalMaterial(b),f.push(b)}return d.isGroup?(d.clear(),d.add(...f),d):f[0]}))}},My="glTF",zc=12,yy={JSON:1313821514,BIN:5130562},Qm=class{constructor(e){this.name=pt.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,zc),i=new TextDecoder;if(this.header={magic:i.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==My)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let r=this.header.length-zc,s=new DataView(e,zc),o=0;for(;o<r;){let a=s.getUint32(o,!0);o+=4;let l=s.getUint32(o,!0);if(o+=4,l===yy.JSON){let c=new Uint8Array(e,zc+o,a);this.content=i.decode(c)}else if(l===yy.BIN){let c=zc+o;this.body=e.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},e0=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=pt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let i=this.json,r=this.dracoLoader,s=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},l={},c={};for(let d in o){let u=r0[d]||d.toLowerCase();a[u]=o[d]}for(let d in e.attributes){let u=r0[d]||d.toLowerCase();if(o[d]!==void 0){let h=i.accessors[e.attributes[d]],f=Ya[h.componentType];c[u]=f.name,l[u]=h.normalized===!0}}return t.getDependency("bufferView",s).then(function(d){return new Promise(function(u,h){r.decodeDracoFile(d,function(f){for(let g in f.attributes){let x=f.attributes[g],p=l[g];p!==void 0&&(x.normalized=p)}u(f)},a,c,pn,h)})})}},t0=class{constructor(){this.name=pt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},n0=class{constructor(){this.name=pt.KHR_MESH_QUANTIZATION}},Kh=class extends Mr{constructor(e,t,i,r){super(e,t,i,r)}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,s=e*r*3+r;for(let o=0;o!==r;o++)t[o]=i[s+o];return t}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,d=r-t,u=(i-t)/d,h=u*u,f=h*u,g=e*c,x=g-c,p=-2*f+3*h,m=f-h,v=1-p,b=m-h+u;for(let y=0;y!==a;y++){let w=o[x+y+a],E=o[x+y+l]*d,M=o[g+y+a],R=o[g+y]*d;s[y]=v*w+b*E+p*M+m*R}return s}},oT=new In,i0=class extends Kh{interpolate_(e,t,i,r){let s=super.interpolate_(e,t,i,r);return oT.fromArray(s).normalize().toArray(s),s}},yi={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Ya={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},by={9728:fn,9729:kn,9984:pu,9985:va,9986:io,9987:Ii},_y={33071:Wi,33648:oa,10497:jt},Pm={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},r0={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Cs={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},aT={CUBICSPLINE:void 0,LINEAR:Gs,STEP:Hs},Lm={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function lT(n){return n.DefaultMaterial===void 0&&(n.DefaultMaterial=new Ot({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Ri})),n.DefaultMaterial}function Lo(n,e,t){for(let i in t.extensions)n[i]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[i]=t.extensions[i])}function jr(n,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(n.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function cT(n,e,t){let i=!1,r=!1,s=!1;for(let c=0,d=e.length;c<d;c++){let u=e[c];if(u.POSITION!==void 0&&(i=!0),u.NORMAL!==void 0&&(r=!0),u.COLOR_0!==void 0&&(s=!0),i&&r&&s)break}if(!i&&!r&&!s)return Promise.resolve(n);let o=[],a=[],l=[];for(let c=0,d=e.length;c<d;c++){let u=e[c];if(i){let h=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):n.attributes.position;o.push(h)}if(r){let h=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):n.attributes.normal;a.push(h)}if(s){let h=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):n.attributes.color;l.push(h)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){let d=c[0],u=c[1],h=c[2];return i&&(n.morphAttributes.position=d),r&&(n.morphAttributes.normal=u),s&&(n.morphAttributes.color=h),n.morphTargetsRelative=!0,n})}function dT(n,e){if(n.updateMorphTargets(),e.weights!==void 0)for(let t=0,i=e.weights.length;t<i;t++)n.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(n.morphTargetInfluences.length===t.length){n.morphTargetDictionary={};for(let i=0,r=t.length;i<r;i++)n.morphTargetDictionary[t[i]]=i}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function uT(n){let e,t=n.extensions&&n.extensions[pt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Dm(t.attributes):e=n.indices+":"+Dm(n.attributes)+":"+n.mode,n.targets!==void 0)for(let i=0,r=n.targets.length;i<r;i++)e+=":"+Dm(n.targets[i]);return e}function Dm(n){let e="",t=Object.keys(n).sort();for(let i=0,r=t.length;i<r;i++)e+=t[i]+":"+n[t[i]]+";";return e}function s0(n){switch(n){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function hT(n){return n.search(/\.jpe?g($|\?)/i)>0||n.search(/^data\:image\/jpeg/)===0?"image/jpeg":n.search(/\.webp($|\?)/i)>0||n.search(/^data\:image\/webp/)===0?"image/webp":n.search(/\.ktx2($|\?)/i)>0||n.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var fT=new st,o0=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new sT,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let i=!1,r=-1,s=!1,o=-1;if(typeof navigator<"u"){let a=navigator.userAgent;i=/^((?!chrome|android).)*safari/i.test(a)===!0;let l=a.match(/Version\/(\d+)/);r=i&&l?parseInt(l[1],10):-1,s=a.indexOf("Firefox")>-1,o=s?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||i&&r<17||s&&o<98?this.textureLoader=new on(this.options.manager):this.textureLoader=new ec(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new ga(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let i=this,r=this.json,s=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([i.getDependencies("scene"),i.getDependencies("animation"),i.getDependencies("camera")])}).then(function(o){let a={scene:o[0][r.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:r.asset,parser:i,userData:{}};return Lo(s,a,r),jr(a,r),Promise.all(i._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(let l of a.scenes)l.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],i=this.json.meshes||[];for(let r=0,s=t.length;r<s;r++){let o=t[r].joints;for(let a=0,l=o.length;a<l;a++)e[o[a]].isBone=!0}for(let r=0,s=e.length;r<s;r++){let o=e[r];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(i[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,i){if(e.refs[t]<=1)return i;let r=i.clone(),s=(o,a)=>{let l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(let[c,d]of o.children.entries())s(d,a.children[c])};return s(i,r),r.name+="_instance_"+e.uses[t]++,r}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let i=0;i<t.length;i++){let r=e(t[i]);if(r)return r}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let i=[];for(let r=0;r<t.length;r++){let s=e(t[r]);s&&i.push(s)}return i}getDependency(e,t){let i=e+":"+t,r=this.cache.get(i);if(!r){switch(e){case"scene":r=this.loadScene(t);break;case"node":r=this._invokeOne(function(s){return s.loadNode&&s.loadNode(t)});break;case"mesh":r=this._invokeOne(function(s){return s.loadMesh&&s.loadMesh(t)});break;case"accessor":r=this.loadAccessor(t);break;case"bufferView":r=this._invokeOne(function(s){return s.loadBufferView&&s.loadBufferView(t)});break;case"buffer":r=this.loadBuffer(t);break;case"material":r=this._invokeOne(function(s){return s.loadMaterial&&s.loadMaterial(t)});break;case"texture":r=this._invokeOne(function(s){return s.loadTexture&&s.loadTexture(t)});break;case"skin":r=this.loadSkin(t);break;case"animation":r=this._invokeOne(function(s){return s.loadAnimation&&s.loadAnimation(t)});break;case"camera":r=this.loadCamera(t);break;default:if(r=this._invokeOne(function(s){return s!=this&&s.getDependency&&s.getDependency(e,t)}),!r)throw new Error("Unknown type: "+e);break}this.cache.add(i,r)}return r}getDependencies(e){let t=this.cache.get(e);if(!t){let i=this,r=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(r.map(function(s,o){return i.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],i=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[pt.KHR_BINARY_GLTF].body);let r=this.options;return new Promise(function(s,o){i.load(Ar.resolveURL(t.uri,r.path),s,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(i){let r=t.byteLength||0,s=t.byteOffset||0;return i.slice(s,s+r)})}loadAccessor(e){let t=this,i=this.json,r=this.json.accessors[e];if(r.bufferView===void 0&&r.sparse===void 0){let o=Pm[r.type],a=Ya[r.componentType],l=r.normalized===!0,c=new a(r.count*o);return Promise.resolve(new Gt(c,o,l))}let s=[];return r.bufferView!==void 0?s.push(this.getDependency("bufferView",r.bufferView)):s.push(null),r.sparse!==void 0&&(s.push(this.getDependency("bufferView",r.sparse.indices.bufferView)),s.push(this.getDependency("bufferView",r.sparse.values.bufferView))),Promise.all(s).then(function(o){let a=o[0],l=Pm[r.type],c=Ya[r.componentType],d=c.BYTES_PER_ELEMENT,u=d*l,h=r.byteOffset||0,f=r.bufferView!==void 0?i.bufferViews[r.bufferView].byteStride:void 0,g=r.normalized===!0,x,p;if(f&&f!==u){let m=Math.floor(h/f),v="InterleavedBuffer:"+r.bufferView+":"+r.componentType+":"+m+":"+r.count,b=t.cache.get(v);b||(x=new c(a,m*f,r.count*f/d),b=new Xs(x,f/d),t.cache.add(v,b)),p=new cs(b,l,h%f/d,g)}else a===null?x=new c(r.count*l):x=new c(a,h,r.count*l),p=new Gt(x,l,g);if(r.sparse!==void 0){let m=Pm.SCALAR,v=Ya[r.sparse.indices.componentType],b=r.sparse.indices.byteOffset||0,y=r.sparse.values.byteOffset||0,w=new v(o[1],b,r.sparse.count*m),E=new c(o[2],y,r.sparse.count*l);a!==null&&(p=new Gt(p.array.slice(),p.itemSize,p.normalized)),p.normalized=!1;for(let M=0,R=w.length;M<R;M++){let A=w[M];if(p.setX(A,E[M*l]),l>=2&&p.setY(A,E[M*l+1]),l>=3&&p.setZ(A,E[M*l+2]),l>=4&&p.setW(A,E[M*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}p.normalized=g}return p})}loadTexture(e){let t=this.json,i=this.options,s=t.textures[e].source,o=t.images[s],a=this.textureLoader;if(o.uri){let l=i.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(e,s,a)}loadTextureImage(e,t,i){let r=this,s=this.json,o=s.textures[e],a=s.images[t],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,i).then(function(d){d.flipY=!1,d.name=o.name||a.name||"",d.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(d.name=a.uri);let h=(s.samplers||{})[o.sampler]||{};return d.magFilter=by[h.magFilter]||kn,d.minFilter=by[h.minFilter]||Ii,d.wrapS=_y[h.wrapS]||jt,d.wrapT=_y[h.wrapT]||jt,d.generateMipmaps=!d.isCompressedTexture&&d.minFilter!==fn&&d.minFilter!==kn,r.associations.set(d,{textures:e}),d}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let i=this,r=this.json,s=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());let o=r.images[e],a=self.URL||self.webkitURL,l=o.uri||"",c=!1;if(o.bufferView!==void 0)l=i.getDependency("bufferView",o.bufferView).then(function(u){c=!0;let h=new Blob([u],{type:o.mimeType});return l=a.createObjectURL(h),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let d=Promise.resolve(l).then(function(u){return new Promise(function(h,f){let g=h;t.isImageBitmapLoader===!0&&(g=function(x){let p=new Vt(x);p.needsUpdate=!0,h(p)}),t.load(Ar.resolveURL(u,s.path),g,void 0,f)})}).then(function(u){return c===!0&&a.revokeObjectURL(l),jr(u,o),u.userData.mimeType=o.mimeType||hT(o.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),u});return this.sourceCache[e]=d,d}assignTexture(e,t,i,r){let s=this;return this.getDependency("texture",i.index).then(function(o){if(!o)return null;if(i.texCoord!==void 0&&i.texCoord>0&&(o=o.clone(),o.channel=i.texCoord),s.extensions[pt.KHR_TEXTURE_TRANSFORM]){let a=i.extensions!==void 0?i.extensions[pt.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let l=s.associations.get(o);o=s.extensions[pt.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),s.associations.set(o,l)}}return r!==void 0&&(o.colorSpace=r),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,i=e.material,r=t.attributes.tangent===void 0,s=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+i.uuid,l=this.cache.get(a);l||(l=new Ci,Mn.prototype.copy.call(l,i),l.color.copy(i.color),l.map=i.map,l.sizeAttenuation=!1,this.cache.add(a,l)),i=l}else if(e.isLine){let a="LineBasicMaterial:"+i.uuid,l=this.cache.get(a);l||(l=new fa,Mn.prototype.copy.call(l,i),l.color.copy(i.color),l.map=i.map,this.cache.add(a,l)),i=l}if(r||s||o){let a="ClonedMaterial:"+i.uuid+":";r&&(a+="derivative-tangents:"),s&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=i.clone(),s&&(l.vertexColors=!0),o&&(l.flatShading=!0),r&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(i))),i=l}e.material=i}getMaterialType(){return Ot}loadMaterial(e){let t=this,i=this.json,r=this.extensions,s=i.materials[e],o,a={},l=s.extensions||{},c=[];if(l[pt.KHR_MATERIALS_UNLIT]){let u=r[pt.KHR_MATERIALS_UNLIT];o=u.getMaterialType(),c.push(u.extendParams(a,s,t))}else{let u=s.pbrMetallicRoughness||{};if(a.color=new qe(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){let h=u.baseColorFactor;a.color.setRGB(h[0],h[1],h[2],pn),a.opacity=h[3]}u.baseColorTexture!==void 0&&c.push(t.assignTexture(a,"map",u.baseColorTexture,ft)),a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),c.push(t.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture))),o=this._invokeOne(function(h){return h.getMaterialType&&h.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(h){return h.extendMaterialParams&&h.extendMaterialParams(e,a)})))}s.doubleSided===!0&&(a.side=Pt);let d=s.alphaMode||Lm.OPAQUE;if(d===Lm.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,d===Lm.MASK&&(a.alphaTest=s.alphaCutoff!==void 0?s.alphaCutoff:.5)),s.normalTexture!==void 0&&o!==gt&&(c.push(t.assignTexture(a,"normalMap",s.normalTexture)),a.normalScale=new be(1,1),s.normalTexture.scale!==void 0)){let u=s.normalTexture.scale;a.normalScale.set(u,u)}if(s.occlusionTexture!==void 0&&o!==gt&&(c.push(t.assignTexture(a,"aoMap",s.occlusionTexture)),s.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=s.occlusionTexture.strength)),s.emissiveFactor!==void 0&&o!==gt){let u=s.emissiveFactor;a.emissive=new qe().setRGB(u[0],u[1],u[2],pn)}return s.emissiveTexture!==void 0&&o!==gt&&c.push(t.assignTexture(a,"emissiveMap",s.emissiveTexture,ft)),Promise.all(c).then(function(){let u=new o(a);return s.name&&(u.name=s.name),jr(u,s),t.associations.set(u,{materials:e}),s.extensions&&Lo(r,u,s),u})}createUniqueName(e){let t=Ct.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,i=this.extensions,r=this.primitiveCache;function s(a){return i[pt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(l){return wy(l,a,t)})}let o=[];for(let a=0,l=e.length;a<l;a++){let c=e[a],d=uT(c),u=r[d];if(u)o.push(u.promise);else{let h;c.extensions&&c.extensions[pt.KHR_DRACO_MESH_COMPRESSION]?h=s(c):h=wy(new dt,c,t),r[d]={primitive:c,promise:h},o.push(h)}}return Promise.all(o)}loadMesh(e){let t=this,i=this.json,r=this.extensions,s=i.meshes[e],o=s.primitives,a=[];for(let l=0,c=o.length;l<c;l++){let d=o[l].material===void 0?lT(this.cache):this.getDependency("material",o[l].material);a.push(d)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(l){let c=l.slice(0,l.length-1),d=l[l.length-1],u=[];for(let f=0,g=d.length;f<g;f++){let x=d[f],p=o[f],m,v=c[f];if(p.mode===yi.TRIANGLES||p.mode===yi.TRIANGLE_STRIP||p.mode===yi.TRIANGLE_FAN||p.mode===void 0)m=s.isSkinnedMesh===!0?new Cl(x,v):new it(x,v),m.isSkinnedMesh===!0&&m.normalizeSkinWeights(),p.mode===yi.TRIANGLE_STRIP?m.geometry=Im(m.geometry,ac):p.mode===yi.TRIANGLE_FAN&&(m.geometry=Im(m.geometry,wa));else if(p.mode===yi.LINES)m=new Pl(x,v);else if(p.mode===yi.LINE_STRIP)m=new Ks(x,v);else if(p.mode===yi.LINE_LOOP)m=new Ll(x,v);else if(p.mode===yi.POINTS)m=new Xi(x,v);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+p.mode);Object.keys(m.geometry.morphAttributes).length>0&&dT(m,s),m.name=t.createUniqueName(s.name||"mesh_"+e),jr(m,s),p.extensions&&Lo(r,m,p),t.assignFinalMaterial(m),u.push(m)}for(let f=0,g=u.length;f<g;f++)t.associations.set(u[f],{meshes:e,primitives:f});if(u.length===1)return s.extensions&&Lo(r,u[0],s),u[0];let h=new _t;s.extensions&&Lo(r,h,s),t.associations.set(h,{meshes:e});for(let f=0,g=u.length;f<g;f++)h.add(u[f]);return h})}loadCamera(e){let t,i=this.json.cameras[e],r=i[i.type];if(!r){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return i.type==="perspective"?t=new Yt(an.radToDeg(r.yfov),r.aspectRatio||1,r.znear||1,r.zfar||2e6):i.type==="orthographic"&&(t=new Qn(-r.xmag,r.xmag,r.ymag,-r.ymag,r.znear,r.zfar)),i.name&&(t.name=this.createUniqueName(i.name)),jr(t,i),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],i=[];for(let r=0,s=t.joints.length;r<s;r++)i.push(this._loadNodeShallow(t.joints[r]));return t.inverseBindMatrices!==void 0?i.push(this.getDependency("accessor",t.inverseBindMatrices)):i.push(null),Promise.all(i).then(function(r){let s=r.pop(),o=r,a=[],l=[];for(let c=0,d=o.length;c<d;c++){let u=o[c];if(u){a.push(u);let h=new st;s!==null&&h.fromArray(s.array,c*16),l.push(h)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new kl(a,l)})}loadAnimation(e){let t=this.json,i=this,r=t.animations[e],s=r.name?r.name:"animation_"+e,o=[],a=[],l=[],c=[],d=[];for(let u=0,h=r.channels.length;u<h;u++){let f=r.channels[u],g=r.samplers[f.sampler],x=f.target,p=x.node,m=r.parameters!==void 0?r.parameters[g.input]:g.input,v=r.parameters!==void 0?r.parameters[g.output]:g.output;x.node!==void 0&&(o.push(this.getDependency("node",p)),a.push(this.getDependency("accessor",m)),l.push(this.getDependency("accessor",v)),c.push(g),d.push(x))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(d)]).then(function(u){let h=u[0],f=u[1],g=u[2],x=u[3],p=u[4],m=[];for(let v=0,b=h.length;v<b;v++){let y=h[v],w=f[v],E=g[v],M=x[v],R=p[v];if(y===void 0)continue;y.updateMatrix&&y.updateMatrix();let A=i._createAnimationTracks(y,w,E,M,R);if(A)for(let _=0;_<A.length;_++)m.push(A[_])}return new Kl(s,void 0,m)})}createNodeMesh(e){let t=this.json,i=this,r=t.nodes[e];return r.mesh===void 0?null:i.getDependency("mesh",r.mesh).then(function(s){let o=i._getNodeRef(i.meshCache,r.mesh,s);return r.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,c=r.weights.length;l<c;l++)a.morphTargetInfluences[l]=r.weights[l]}),o})}loadNode(e){let t=this.json,i=this,r=t.nodes[e],s=i._loadNodeShallow(e),o=[],a=r.children||[];for(let c=0,d=a.length;c<d;c++)o.push(i.getDependency("node",a[c]));let l=r.skin===void 0?Promise.resolve(null):i.getDependency("skin",r.skin);return Promise.all([s,Promise.all(o),l]).then(function(c){let d=c[0],u=c[1],h=c[2];h!==null&&d.traverse(function(f){f.isSkinnedMesh&&f.bind(h,fT)});for(let f=0,g=u.length;f<g;f++)d.add(u[f]);return d})}_loadNodeShallow(e){let t=this.json,i=this.extensions,r=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let s=t.nodes[e],o=s.name?r.createUniqueName(s.name):"",a=[],l=r._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&a.push(l),s.camera!==void 0&&a.push(r.getDependency("camera",s.camera).then(function(c){return r._getNodeRef(r.cameraCache,s.camera,c)})),r._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){a.push(c)}),this.nodeCache[e]=Promise.all(a).then(function(c){let d;if(s.isBone===!0?d=new ua:c.length>1?d=new _t:c.length===1?d=c[0]:d=new It,d!==c[0])for(let u=0,h=c.length;u<h;u++)d.add(c[u]);if(s.name&&(d.userData.name=s.name,d.name=o),jr(d,s),s.extensions&&Lo(i,d,s),s.matrix!==void 0){let u=new st;u.fromArray(s.matrix),d.applyMatrix4(u)}else s.translation!==void 0&&d.position.fromArray(s.translation),s.rotation!==void 0&&d.quaternion.fromArray(s.rotation),s.scale!==void 0&&d.scale.fromArray(s.scale);return r.associations.has(d)||r.associations.set(d,{}),r.associations.get(d).nodes=e,d}),this.nodeCache[e]}loadScene(e){let t=this.extensions,i=this.json.scenes[e],r=this,s=new _t;i.name&&(s.name=r.createUniqueName(i.name)),jr(s,i),i.extensions&&Lo(t,s,i);let o=i.nodes||[],a=[];for(let l=0,c=o.length;l<c;l++)a.push(r.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let d=0,u=l.length;d<u;d++)s.add(l[d]);let c=d=>{let u=new Map;for(let[h,f]of r.associations)(h instanceof Mn||h instanceof Vt)&&u.set(h,f);return d.traverse(h=>{let f=r.associations.get(h);f!=null&&u.set(h,f)}),u};return r.associations=c(s),s})}_createAnimationTracks(e,t,i,r,s){let o=[],a=e.name?e.name:e.uuid,l=[];Cs[s.path]===Cs.weights?e.traverse(function(h){h.morphTargetInfluences&&l.push(h.name?h.name:h.uuid)}):l.push(a);let c;switch(Cs[s.path]){case Cs.weights:c=Yi;break;case Cs.rotation:c=Ki;break;case Cs.translation:case Cs.scale:c=Zi;break;default:i.itemSize===1?c=Yi:c=Zi;break}let d=r.interpolation!==void 0?aT[r.interpolation]:Gs,u=this._getArrayFromAccessor(i);for(let h=0,f=l.length;h<f;h++){let g=new c(l[h]+"."+Cs[s.path],t.array,u,d);r.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),o.push(g)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let i=s0(t.constructor),r=new Float32Array(t.length);for(let s=0,o=t.length;s<o;s++)r[s]=t[s]*i;t=r}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(i){let r=this instanceof Ki?i0:Kh;return new r(this.times,this.values,this.getValueSize()/3,i)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function pT(n,e,t){let i=e.attributes,r=new mn;if(i.POSITION!==void 0){let a=t.json.accessors[i.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(r.set(new z(l[0],l[1],l[2]),new z(c[0],c[1],c[2])),a.normalized){let d=s0(Ya[a.componentType]);r.min.multiplyScalar(d),r.max.multiplyScalar(d)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let s=e.targets;if(s!==void 0){let a=new z,l=new z;for(let c=0,d=s.length;c<d;c++){let u=s[c];if(u.POSITION!==void 0){let h=t.json.accessors[u.POSITION],f=h.min,g=h.max;if(f!==void 0&&g!==void 0){if(l.setX(Math.max(Math.abs(f[0]),Math.abs(g[0]))),l.setY(Math.max(Math.abs(f[1]),Math.abs(g[1]))),l.setZ(Math.max(Math.abs(f[2]),Math.abs(g[2]))),h.normalized){let x=s0(Ya[h.componentType]);l.multiplyScalar(x)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}r.expandByVector(a)}n.boundingBox=r;let o=new zn;r.getCenter(o.center),o.radius=r.min.distanceTo(r.max)/2,n.boundingSphere=o}function wy(n,e,t){let i=e.attributes,r=[];function s(o,a){return t.getDependency("accessor",o).then(function(l){n.setAttribute(a,l)})}for(let o in i){let a=r0[o]||o.toLowerCase();a in n.attributes||r.push(s(i[o],a))}if(e.indices!==void 0&&!n.index){let o=t.getDependency("accessor",e.indices).then(function(a){n.setIndex(a)});r.push(o)}return mt.workingColorSpace!==pn&&"COLOR_0"in i&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${mt.workingColorSpace}" not supported.`),jr(n,e),pT(n,e,t),Promise.all(r).then(function(){return e.targets!==void 0?cT(n,e.targets,t):n})}function Sy(n,e,t,i){let r=new on;function s(d){let u=r.load("textures/"+d+".jpg");return u.wrapS=u.wrapT=jt,u.anisotropy=4,u}t.normalMap=s("wood_normal"),t.normalScale.setScalar(.68),t.roughnessMap=s("wood_rough"),t.bumpMap=null;let o=s("rock_ao");o.channel=0;let a=new Ot({vertexColors:!0,map:s("rock_diff"),normalMap:s("rock_nor_gl"),roughnessMap:s("rock_rough"),aoMap:o,aoMapIntensity:.86});a.map.colorSpace=ft;let l=new Ot({vertexColors:!0,roughness:.44}),c=new Ot({vertexColors:!0,roughness:1,bumpMap:a.map,bumpScale:.002});new Yh().load("textures/workshop.glb",({scene:d})=>{if(i.aborted)return Xh(d);d.traverse(u=>{u instanceof it&&(u.material=u.name==="Gritstone"?a:u.name==="Clay"?l:c)}),n.add(d),e.visible=!1},void 0,()=>{i.aborted||console.warn("Workshop masonry unavailable, retaining iron hood")})}function Ty({box:n,cyl:e,piece:t,timber:i,metal:r,iron:s,beam:o,oak:a,brick:l,rand:c,software:d,lit:u,halo:h}){let f=Math.PI;for(let p of[-1,1]){for(let m of[-4.24,4.26])for(let v of[p*1.74,p*5]){let b=Math.abs(v)>3?-p:p;n(v+b*.54,2.85,m,.168,1.42,.156,i,o,.014,0,-b*.79),n(v,3.34,m,.154,.149,.39,i,a,.012);for(let y of[2.48,3.26])e(v,y,m,.027,.027,.29,i,a,f/2,0,9)}for(let m of[2])n(p*4.94,1.69,m,.185,3.39,.17,i,o,.012),n(p*4.51,2.82,m,.16,1.36,.14,i,o,.012,0,p*.78);for(let m=0;m<8;m++)n(p*(1.99+m*.178),1.21,4.47,.173,2.34,.081,i,m%3?o:a,.008);for(let m of[.42,1.98]){n(p*2.56,m,4.53,1.48,.104,.052,r,s,.009),e(p*1.82,m,4.52,.048,.048,.25);for(let v=0;v<6;v++)e(p*(1.99+.223*v),m,4.57,.023,.023,.036,r,8615015,f/2,0,8)}if(n(p*2.61,1.18,4.54,.124,1.86,.058,i,o,.009,0,-p*.72),p<0)for(let m of[1.08,2.96])n(3.36,m,-4.29,3.31,.155,.28,i,o,.013),n(5,m,-2.14,.28,.155,4.12,i,o,.013);n(3.33+p*.87,2.01,-4.29,.093,1.87,.14,i,o,.008),n(5,2.01,-2.12+p*.96,.13,1.87,.105,i,o,.009)}for(let p=0;p<17;p++){let m=1.92+p*.18;n(m,2.69,-4.26,.023,.48,.029,r,s,0,0,p%2?.39:-.39)}n(3.35,2.46,-4.29,3.28,.067,.13,i,o);for(let p of[1.52,2.12]){n(4.78,p,1.64,.42,.118,2.91,i,a,.012);for(let m of[.44,2.78])n(4.81,p-.18,m,.067,.41,.088,i,o,.007,0,-.81)}let g=new sn(1.74,1.38,36,26),x=g.attributes.position;for(let p=0;p<x.count;p++){let m=x.getX(p),v=x.getY(p),b=Math.max(0,Math.abs(m)-.56);x.setXYZ(p,Math.sign(m)*(Math.min(.56,Math.abs(m))+.09*Math.sin(b*5))+.009*Math.cos(27*v),.74-b*.84+.015*Math.sin(21*m+2*Math.sin(v*5))+.007*Math.sin(39*v+5*m),-v+.022*Math.sin(9*m))}if(g.computeVertexNormals(),t(g,l,3625042,4.29,0,1.56),!d){for(let p of[-1,1]){let m=p*1.52,v=-2.04;for(let b=0;b<12;b++)t(new xn(.041,.009,5,12).scale(.78,1.55,1),r,s,m,3.17-b*.102,v,0,b%2?1.48:.14);t(new xn(.081,.014,7,18,4.85),r,s,m,1.905,v,0,.33,1.57)}for(let p of[-1,1]){for(let m=0;m<4;m++)n(4.11,.09+m*.119,2.9+p*.29,.92,.11,.04,i,o,.006),n(4.11+p*.44,.09+m*.119,2.9,.05,.11,.56,i,a,.006);for(let m of[-1,1]){n(4.11+p*.39,.27,2.9+m*.323,.076,.53,.038,i,a,.006);for(let v of[.09,.45])e(4.11+p*.39,v,2.9+m*.345,.014,.014,.014,r,s,f/2,0,7)}}for(let p=0;p<18;p++)t(new xn(.221+p*.003,.013,5,28),i,p%2?a:o,3.59,.027+p*.023,-3.45,f/2);for(let p=0;p<16;p++){let m=p*f/8;n(3.59+.25*Math.sin(m),.22,-3.45+.25*Math.cos(m),.016,.44,.019,i,a,0,m,0,.13)}for(let p of[3.92,4.05,4.17]){let m=.11+c()*.14;e(p,.94+m/2,-3.4,.033,.041,m,l,16505244),e(p,.965+m,-3.4,.001,.014,.057,u,16767107),h(p,.965+m,-3.4,.24,16758360,.46)}}}function Ay(n,e){let t={value:0};for(let[o,a]of[[2.18,.68],[3.26,1.37],[4.5,.72]]){let l=new it(new sn(1,1),new Jt({side:Pt,transparent:!0,depthWrite:!1,blending:Rr,uniforms:{origin:{value:o},width:{value:a},time:t},vertexShader:`uniform float origin,width; varying vec2 v; varying float fade;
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
       }`}));l.frustumCulled=!1,n.add(l)}let i=new dt,r=new We(new Float32Array(72),3);i.setAttribute("position",r);let s=new Xi(i,new Ci({size:.59,map:e,transparent:!0,opacity:.12,color:11773082,depthWrite:!1}));return s.frustumCulled=!1,n.add(s),o=>{t.value=o;for(let a=0;a<24;a++){let l=(o*.39+a*.618)%1;r.setXYZ(a,(1-l*.64)*.75*Math.sin(a*5)+.1*Math.sin(o+l*7),1.02+l*1.34,-3.08-.31*l)}r.needsUpdate=!0}}function Ey({shadow:n,piece:e,software:t,box:i,cyl:r,timber:s,beam:o,oak:a,metal:l,iron:c,brick:d,brass:u,lump:h,rand:f}){let g=Math.PI;function x(m,v){n(m,v,3.6,1.95);for(let b of[-1,1]){for(let y of[-1,1])i(m+.96*b,.43,v+y*.31,.125,.86,.125,s,o,.01),n(m+.96*b,v+y*.31,.51,.51);i(m,.73,v+b*.32,2.16,.17,.09,s,o),i(m+.96*b,.28,v,.1,.12,.81)}for(let b of[-1,1]){i(m+.731*b,.52,v,.082,.76,.094,s,o,.009,0,b*.72);for(let y=-2;y<=2;y++)r(m+.96*b,.932,v+y*.193,.013,.014,.005,l,c,0,0,8)}i(m,.22,v,2.11,.1,.11);for(let b=-2;b<=2;b++)i(m,.87,v+b*.193,2.32,.125,.19,s,a,.009);for(let b of[-1,1])r(m+.96*b,.74,v+.38,.025,.025,.04,l,c,g/2)}function p(m,v,b=1){if(n(m,v,1.46*b,1.46*b),!t){for(let y=0;y<20;y++){let w=new hs;w.moveTo(.36,0),w.bezierCurveTo(.45,.28,.45,.64,.36,.92),w.lineTo(.336,.92),w.bezierCurveTo(.426,.64,.426,.28,.336,0),w.closePath();let E=w.getPoints(5).map(R=>R.multiplyScalar(b)),M=new wr(E,2,y*g/10,g/10-.006);e(M,s,[10777161,12158553,9856061,9066292,11631700][y%5],m,0,v)}for(let[y,w]of[[.09,.386],[.36,.428],[.57,.428],[.83,.386]]){r(m,y*b,v,(w+.011)*b,(w+.011)*b,.048*b,l,c,0,0,40);for(let E=0;E<10;E++)e(new Js(.014*b),l,8681063,m+b*(w+.01)*Math.cos(.628*E),y*b,v+b*(w+.01)*Math.sin(.628*E))}for(let y=-3;y<=3;y++)i(m+y*.095*b,.91*b,v,.093*b,.029*b,2*b*Math.sqrt(.335**2-(y*.095)**2),s,o,.004);return}r(m,.23*b,v,.434*b,.369*b,.46*b,s,o,0,0,14),r(m,.69*b,v,.37*b,.434*b,.46*b,s,a,0,0,14);for(let y of[.09,.36,.57,.84]){let w=(y>.2&&y<.7?.438:.398)*b;r(m,y*b,v,w,w,.062*b,l,c,0,0,14)}r(m,.923*b,v,.357*b,.357*b,.02,s,o)}x(-3.25,-3.65),x(3.25,-3.65),p(-4.45,-2.74),p(-4.34,-1.78,.84),x(3.73,2.9),i(3.73,.942,2.9,2.21,.014,.85,d,6104348);for(let m of[2.5,3.3])i(3.73,.952,m,2.2,.006,.014,l,u);for(let m of[1.52,2.12])i(4.99,m,1.63,.1,.125,2.95,s,o);i(-4.57,.87,.54,.78,.125,1.24,s,a);for(let m of[-4.83,-4.31])for(let v of[.04,1.05])i(m,.42,v,.09,.85,.09,s,o);i(-4.57,.65,.54,.75,.15,1.13,s,o);for(let m=0;m<4;m++)for(let v=0;v<5-m;v++){let b=-4.1+v*.19+m*.09,y=-3.53+f()*.15;r(b,1.02+m*.16,y,.097,.094,.67,s,o,g/2,0,9),r(b,1.02+m*.16,y+.338,.082,.082,.01,s,13345139,g/2,0,9)}for(let m of[-1,1])i(-2.76+m*.38,1.06,-3.61,.049,.26,.74),i(-2.76,1.06,-3.61+m*.36,.8,.26,.045);for(let m=0;m<35;m++)h(-3.03+f()*.54,1.19+f()*.1,-3.87+f()*.51,.104,.113,.098,d,f()<.5?3289907:6841185);for(let m=0;m<3;m++)i(-3.05,1.92+m*.33,-4.17,2.12,.137,.081,s,o);for(let m=0;m<7;m++){let v=-3.96+m*.282,b=1.95+f()*.25;r(v,b,-4.03,.022,.025,.7,s,a),i(v,b+.31,-4.03,.216,.131,.12,l,c,.015),r(v,2.25,-4.07,.015,.015,.19,l,u,g/2)}}function or(n){return()=>(n=n*16807%2147483647,n/2147483647)}function Do(n,e,t){let i=document.createElement("canvas");i.width=n,i.height=e,t(i.getContext("2d"));let r=new jn(i);return r.wrapS=r.wrapT=jt,r.anisotropy=4,r}function Ry(){let n=or(321),e=Float32Array.from({length:65536},()=>n()-.5);function t(u,h,f){u*=f,h*=f;let g=Math.floor(u),x=Math.floor(h),p=g&f-1,m=g+1&f-1,v=(x&f-1)*256,b=(x+1&f-1)*256;return u-=g,h-=x,u=u*u*(3-2*u),h=h*h*(3-2*h),(e[p+v]*(1-u)+e[m+v]*u)*(1-h)+(e[p+b]*(1-u)+e[m+b]*u)*h}let i=Do(512,512,u=>{let h=u.createImageData(512,512);for(let f=0;f<512*512;f++){let g=f%512/512,x=(f>>9)/512,p=t(g,x,4)*.4+t(g,x,8)*.3+t(g,x,16)*.19,m=t(g,x,32)*.2+t(g,x,64)*.16+t(g,x,128)*.22,b=(.68+p+m+t(g,x,256)*.27+(n()-.5)*.27)*255;h.data.set([b,b,b,255],f*4)}u.putImageData(h,0,0);for(let f=0;f<3300;f++){u.strokeStyle=n()<.5?"#140d0744":"#fff5dc27",u.lineWidth=n()*1.4;let g=n()*512,x=n()*512;u.beginPath(),u.moveTo(g,x),u.lineTo(g+4*n(),x+(n()-.5)*3),u.stroke()}}),r=new Ot({roughness:.84,vertexColors:!0}),s=new Ot({map:i,bumpMap:i,bumpScale:.004,roughness:.92,vertexColors:!0}),o=new Ot({bumpMap:i,bumpScale:.0015,roughnessMap:i,roughness:.69,metalness:.74,vertexColors:!0}),a=new Qs({vertexColors:!0}),l=new gt({vertexColors:!0}),c=Do(128,128,u=>{let h=u.createRadialGradient(64,64,0,64,64,64);h.addColorStop(0,"#000f"),h.addColorStop(.46,"#000b"),h.addColorStop(1,"#0000"),u.fillStyle=h,u.fillRect(0,0,128,128)}),d=Do(128,128,u=>{let h=u.createRadialGradient(64,64,0,64,64,64);for(let[f,g]of[[0,1],[.12,.65],[.36,.21],[.66,.06],[1,0]])h.addColorStop(f,"rgba(255,255,255,"+g+")");u.fillStyle=h,u.fillRect(0,0,128,128)});return{timber:r,brick:s,metal:o,flat:a,lit:l,shade:c,glow:d}}function Cy(n,e,t,i){let r={value:0},s=new Jt({transparent:!0,depthWrite:!1,blending:Rr,side:Pt,uniforms:{time:r},vertexShader:"varying vec2 q;void main(){q=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 q;uniform float time;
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
 `});for(let o=0;o<3;o++){let a=new it(new sn(1.65-o*.22,1.1-o*.23),s);a.position.set(e+.07*o,t+.55-o*.115,i+o*.19),a.rotation.y=(o-1)*.37,n.add(a)}return r}var Hc=[{form:"porch",x:-9.8,z:26,yaw:2.05,half:4.05,rise:.24},{form:"croft",x:23,z:4,yaw:-1.87,half:3.82,rise:.14},{form:"hall",x:-23,z:-.8,yaw:1.7,half:3.38,rise:.08},{form:"hall",x:9,z:-23,yaw:-.92,half:3.92,rise:.24},{form:"croft",x:18,z:-28,yaw:-.15,half:3.27,rise:0},{form:"croft",x:-28,z:15,yaw:1.22,half:3.55,rise:.04}];function ky(n,e){let t=Math.hypot(n,e);return an.smoothstep(t,13,32)*(1.15+.44*Math.sin(.31*n+.16*e)+.35*Math.cos(.33*e-.11*n))}function Gc(n,e){let t=ky(n,e);for(let i of Hc){let r=(n-i.x)**2+(e-i.z)**2;r<49&&(t=an.lerp(ky(i.x,i.z),t,an.smoothstep(r,16,49)))}return t}var a0=[[15,19,11.9,10,1],[19,22,8,-6,0],[24,26,12,9,0],[10,25,7.2,-6.2,1],[26,15,9.6,8,1],[30,19,6,4.6,0],[-16,-17,13,-11,1],[-22,-21,11,7,0],[-18,-25,8,7,1],[-12,-19,8,6,0],[-22,-10,8.1,7.7,1],[-14.5,16.2,10.8,-9.2,1],[-18,18.7,8,6,0],[-16.5,29,11,-8.2,0],[-22,31,11.7,11,1],[-5,34,6.3,4.8,1],[7.2,35,4.9,-3.8,0],[12.6,8.7,10.3,8,0],[26,-1,8,-7.2,1],[32,-3,12,8,0],[16,-13,10.9,9.1,1],[18,-11,7,-5,0],[32,-20,9,8,1],[2.6,-29,9.7,8.2,1],[-3.5,-16,7.7,5,0],[-13.7,4.5,9,7,0],[-29,4,10,9,1],[-35,10,7,-5,0]];function Iy(n,e){let t=or(608);for(let{x:r,z:s,half:o,yaw:a}of Hc)e(r-1.25,s-.65,o*2+1.7,6.1,.48,5,-a),e(r,s,o*2+.54,4.85,.78,3,-a);let i=n.createRadialGradient(0,0,0,0,0,1);i.addColorStop(0,"rgba(0,0,0,.32)"),i.addColorStop(1,"rgba(0,0,0,0)"),n.fillStyle=i;for(let[r,s,o,a]of a0){e(r,s,1.35,.97,.66,5),e(r-o*.24,s-o*.13,o*.56,.32,.42,3,.5),e(r-o*.56,s-o*.28,Math.abs(a)*.8,Math.abs(a)*.48,.33,17,.45);for(let l=0;l<46;l++){let c=Math.sqrt(t())*a*.45,d=t()*Math.PI*2;n.save(),n.translate(r-o*.67+c*Math.cos(d),s-o*.19+c*.7*Math.sin(d)),n.scale(.7+t(),.4+t()),n.fillRect(-1,-1,2,2),n.restore()}}}function mT(n){let e=new on().load("textures/vale.png");e.colorSpace=ft;let t=new gt({map:e,side:vn,fog:!1});t.onBeforeCompile=r=>{r.fragmentShader=r.fragmentShader.replace("#include <map_fragment>",`
      vec2 p = vec2((1.-vMapUv.x)*.89, .39 + (vMapUv.y-.5)*3.95);
      vec3 field = texture2D(map,p).rgb;
      vec3 end = texture2D(map,p+vec2(.89,0.)).rgb;
      field = mix(end,field,smoothstep(0.,.11,p.x));
      vec3 blue = mix(vec3(.61,.72,.83),vec3(.23,.39,.62),smoothstep(.56,.9,vMapUv.y));
      field = field*vec3(1.13,1.17,1.23) + vec3(.035,.044,.052);
      field = mix(vec3(.244,.209,.13),field,smoothstep(.368,.434,p.y));
      diffuseColor.rgb = mix(field,blue,smoothstep(.58,1.,p.y));
    `)};let i=new Gn(56,48,32,.78*Math.PI,Math.PI);for(let r of[0,Math.PI]){let s=new it(i,t);s.rotation.y=r,s.position.set(0,1.59,4),s.renderOrder=12,n.add(s)}}function Py(n,e){mT(n);let t=or(716),i=[],r=[],s=[],o=[];function a(p,m,v,b,y,w,E,M,R,A,_,T){let P=b<2,I=new qe(w).multiplyScalar(T),N=Math.cos(y),W=-Math.sin(y),G=i.length/3,B=P?3:1;for(let k=0;k<=B;k++){let U=k/B,H=v*(U-(_-E)/(R-E)),$=p+H*N,ie=m+H*W,ae=P&&(k===0||k===B),O=Gc($,ie)-(P?b*.18:.23);for(let Q of ae?[.18]:[0,1]){let de=Q?1:P?.89:.42;i.push($,O+Q*b,ie),r.push(I.r*de,I.g*de,I.b*de,ae?0:P&&!Q?.17:1),s.push((E+U*(R-E))/1536,1-(A+Q*(M-A))/1024)}}P?o.push(G,G+1,G+2,G+1,G+3,G+4,G+1,G+4,G+2,G+3,G+5,G+4):o.push(G,G+2,G+3,G,G+3,G+1)}for(let[p,m,v,b,y]of a0){let w=Math.atan2(-p,5-m),E=t()>.5?16773086:15201260;y?a(p,m,b,v,w,E,740,0,1535,834,1075,1.25):a(p,m,b,v,w,E,0,0,729,834,365,.94)}let l=o.length;function c(p,m,v,b,y){let w=t()*1060;v*=1-.9*an.smoothstep(e(p,m),.02,.51),a(p,m,v*(2.5+t()),v,b,12636066,w,848,w+440,1015,w+220,y)}function d(p,m,v,b,y){for(let w=0;w<b;w++){let E=t()*Math.PI*2,M=t()*v;c(p+Math.cos(E)*M,m+Math.sin(E)*M,y*(.46+t()*.64),Math.atan2(-p,5-m)+Math.sin(E)*.9,.78+t()*.6)}}for(let[p,m]of a0)d(p,m,2.4,17,.74);for(let{x:p,z:m,half:v,yaw:b}of Hc)for(let y of[-1,1])for(let w=0;w<46;w++){let E=w<16,M=E?y*(v+.16+t()*.55):(t()*2-1)*(v+.5),R=E?t()*5-2.5:y*(2.25+t()*.72);!E&&y===1&&Math.abs(M)<1.15||c(p+M*Math.cos(b)+R*Math.sin(b),m-M*Math.sin(b)+R*Math.cos(b),.38+t()*.64,b+(E?Math.PI/2:0)+t()-.5,.4+t()*.46)}for(let p=0;p<230;p++){let m=t()*Math.PI*2,v=30+t()*9;d(Math.cos(m)*v,Math.sin(m)*v,3.3,6,.78+t()*.72)}for(let p=0;p<115;p++){let m=t()*44-22,v=t()*41-19;Math.abs(m)<11&&v<13&&v>-10||d(m,v,2.5,10,.47+t()*.33)}for(let[p,m]of[[16,30],[11,33],[20,29],[-14,28],[-22,21],[9,20]])d(p,m,5.6,28,1.08);for(let[p,m]of[[5,14],[6,18],[10,14],[-4,15],[-7,18],[-10,14],[2,12],[-1,12],[9,7],[-10,8],[13,3],[-13,10]])d(p,m,2.7,20,.56);let u=new dt;u.setAttribute("position",new We(i,3)),u.setAttribute("color",new We(r,4)),u.setAttribute("uv",new We(s,2)),u.setIndex(o);let h=new on().load("textures/meadow.webp");h.colorSpace=ft;let f=new gt({map:h,vertexColors:!0,side:Pt,alphaTest:.37}),g=new gt({map:h,vertexColors:!0,side:Pt,transparent:!0,opacity:.91,forceSinglePass:!0,depthWrite:!1});u.addGroup(0,l,0),u.addGroup(l,o.length-l,1);let x=new it(u,[f,g]);x.renderOrder=9,n.add(x)}var gT=[[[0,2],[0,4.3],[-.28,7],[.76,11.56],[1.97,15.4],[.92,18.8],[-2.4,23.3],[-2.7,26],[.9,30],[3,34]],[[1.97,15.4],[4.7,16.9],[9,16.1],[15,12.8],[17.3,8],[16.6,3.9],[12.7,-1.9],[10,-5.4],[10.9,-11],[11.5,-14.9],[8.1,-16.4],[4.8,-19.5],[-2,-22.5],[-6.8,-30],[-8,-34]],[[.92,18.8],[-3.5,20.5],[-9,19.4],[-12,16],[-17.4,11.8],[-18.5,5.7],[-17.2,-.7],[-13,-5.7],[-8,-10],[-5,-14],[-6,-20]]],xT=[[[-2.4,23.3],[-4.8,23.7],[-7.1,24.6]],[[16.6,3.9],[18.8,3.6],[20.9,3.4]],[[-17.2,-.7],[-19,.1],[-20.9,-1]],[[4.8,-19.5],[6,-20.1],[7.3,-21.7]],[[-6,-20],[-4.6,-21.8],[-2,-22.5]],[[10,-5.4],[7.4,-5.85],[3,-5.83]],[[11.5,-14.9],[16.5,-21.6],[17.7,-25.6]],[[-17.4,11.8],[-22,12.9],[-25.3,16]]];function vT(n){return new $i(n.map(([e,t])=>new z(e,0,t)))}function Ly(n,e){let t=vT(n),i=new Path2D,r=new Path2D,s=t.getSpacedPoints(Math.ceil(t.getLength()*5));for(let o of e?[0,-.76,.76]:[0]){let a=o?r:i;s.forEach(({x:l,z:c},d)=>{let u=s[Math.max(0,d-1)],h=s[Math.min(d+1,s.length-1)],f=h.x-u.x,g=h.z-u.z,x=o*(1+.037*Math.sin(d*.31))/Math.hypot(f,g);d===0?a.moveTo(l+x*g,c-x*f):a.lineTo(l+x*g,c-x*f)})}return{centre:i,tracks:r}}function Dy(n){n.save(),n.globalCompositeOperation="multiply",n.fillStyle="#f00",n.fillRect(-32,-32,64,64),n.globalCompositeOperation="lighter",n.lineJoin=n.lineCap="round";function e(t,i,r){n.strokeStyle=r;for(let s of i)n.lineWidth=s,n.stroke(t)}for(let t of gT){let{centre:i,tracks:r}=Ly(t,!0);e(i,[3.84,3.35,2.92,2.46],"#002000"),e(r,[1.56,1.07,.71,.42],"#001f00"),e(r,[.73,.51,.37,.28,.21,.14,.08],"#000024")}for(let t of xT)e(Ly(t,!1).centre,[1.71,1.33,1.07,.77,.54],"#002b00");n.restore()}function Ny(n){let{width:e,height:t}=n,{data:i}=n.getContext("2d").getImageData(0,0,e,t);return(r,s)=>{let o=Math.floor((.5+r/64)*e),a=Math.floor((.5+s/64)*t);return o<0||o>=e||a<0||a>=t?0:i[(a*e+o)*4+2]/255}}function By(){let n=or(381);return Do(384,384,e=>{e.fillStyle="#423930",e.fillRect(0,0,384,384);for(let t=0;t<12;t++)for(let i=0;i<16;i++){let r=i*24+t%2*12,s=.64+n()*.48,o=Math.floor(n()*3);for(let a of[r,r-384]){if(a+24<0)continue;let l=t*32,c=e.createLinearGradient(0,l,0,l+32);c.addColorStop(0,"#5b5144"),c.addColorStop(.16,"#998f7f"),c.addColorStop(.93,"#d3caba"),c.addColorStop(1,"#fdf0d5"),e.fillStyle=c,e.globalAlpha=Math.min(1,s),e.fillRect(a,l,22,32-o),e.globalAlpha=1;for(let d=0;d<9;d++)e.fillStyle=d%3?"#45352c30":"#fff7dd2c",e.fillRect(a+Math.floor(n()*21),l+n()*6,1+n(),12+n()*14)}}})}function Uy(n,e,t){let{x:i,z:r,yaw:s,half:o,rise:a,form:l}=n,c=l==="hall",d=l==="croft",u=Gc(i,r),h=9006934,f=6507322,g=2.15,x=(d?2.23:2.36)+a,p=x+(c?3.32:d?2.15:2.82),m=(p-x+.23)/(g+.42),v=0,b=1,y=2,w=3,E=4,M=5;function R(B,k=new z(i,u,r)){let U=Math.sin(B),H=Math.cos(B);return($,ie,ae)=>new z(k.x+H*$+U*ae,k.y+ie,k.z-U*$+H*ae)}function A(B,k,U,H,$,ie,ae,O,Q=1){e(ae,O,B(k,H,ie),B(U,H,ie),B(U,$,ie),B(k,$,ie),(U-k)*.57,($-H)*.53,Q)}function _(B,k,U,H,$,ie){let ae=2*Math.ceil(k/.22),O=Q=>$-ie*Math.abs(Q)-.025;for(let Q=0;Q<ae;Q++){let de=k*(2*Q/ae-1),le=k*(2*(Q+1)/ae-1);e(v,12426099,B(de,H,U),B(le,H,U),B(le,O(le),U),B(de,O(de),U),.14,1,.56)}t(B(-k,H,U),B(k,H,U),.105,f,4)}function T(B,k,U,H,$){for(let ie of[-1,1]){let ae=B(-k*ie,H,U*ie),O=B(k*ie,H,U*ie),Q=B(k*ie,$,0),de=B(-k*ie,$,0);if(c){let le=new z(0,.24,0),ye=ae.clone().add(le),Pe=O.clone().add(le),we=Q.clone().add(le),Re=de.clone().add(le);e(y,11771255,ye,Pe,we,Re,k*.76,1.23,1.16),e(v,3548694,de,Q,O,ae,k,1.23),e(y,9532230,ae,O,Pe,ye,k*.9,.13),e(y,9202489,O,Q,we,Pe,1.6,.1),e(y,9202489,de,ae,ye,Re,1.6,.1),ie===1&&t(we,Re,.19,9795657,6);for(let Ce=-4;Ce<=4;Ce++)t(B(k*Ce/4.3,$+.48,-ie*.15),B(k*Ce/4.3,$-.41,ie*.58),.055,f,4)}else e(M,d?8881272:12039337,ae,O,Q,de,k*.65,ae.distanceTo(de)*.28,1.25);t(ae,O,.107,f,4),t(O,Q,.098,h,5),t(de,ae,.098,h,5)}t(B(-k-.06,$,0),B(k+.06,$,0),.13,9798772,6)}function P(B,k,U){A(B,k-.58,k+.58,.62,2.03,U+.055,v,f),A(B,k-.46,k+.46,.78,1.91,U+.09,E,4477019,.55);for(let H=-1;H<=1;H++)t(B(k+H*.24,.77,U+.12),B(k+H*.24,1.93,U+.12),.025,h,4);for(let H of[.72,1.32,1.96])t(B(k-.57,H,U+.13),B(k+.57,H,U+.13),H===1.32?.044:.068,h,4)}let I=R(s);for(let B=0;B<4;B++){let k=R(s+B*Math.PI/2),U=B%2===1,H=U?g:o,$=U?o:g;if(A(k,-H,H,-.74,.39,$,w,7892063),A(k,-H,H,.39,U?x:p-m*g-.027,$,c||d?b:w,c?14860943:d?16313040:11434077,.44),c)for(let ie of[-1,1])t(k(ie*H,.47,$+.07),k(ie*(H-.81),x-.16,$+.07),.074,f,4);for(let ie of[.36,x-.07])t(k(-H,ie,$+.035),k(H,ie,$+.035),.105,h,4);for(let ie of U?[-H,H]:[-H,-H*.39,H*.39,H])t(k(ie,-.09,$+.035),k(ie,x+.04,$+.035),.119,h,4);if(U){if(_(k,g,$,x,p,m),d||P(k,0,$),c){t(k(0,x,$+.04),k(0,p,$+.04),.11,f,4);continue}let ie=k(0,p-1.16,$+.045),ae=O=>k(.31*Math.cos(O*Math.PI/6),p-1.16+.31*Math.sin(O*Math.PI/6),$+.045);for(let O=0;O<12;O++){let Q=ae(O),de=ae(O+1);e(E,3156259,ie,Q,de,de),t(Q,de,.032,f,4)}}else{for(let ie of d?[1]:[-1,1])P(k,ie*H*.66,$);if(d)for(let ie of[-1,1]){let ae=H*.66+ie*.8;A(k,ae-.19,ae+.19,.69,1.98,$+.09,v,7043424)}}}T(I,o+.35,g+.42,x-.23,p);let N=.92,W=g+(l==="porch"?.87:.04);if(l==="porch"){_(I,N,W,2.15,3.34,(3.34-2.12)/1.06);for(let B of[-1,1]){let k=R(s+B*Math.PI/2,I(0,0,g+.435));A(k,-.435,.435,-.22,2.25,N,v,h,.62),t(I(B*N,-.2,W),I(B*N,2.18,W),.1,h,5)}T(R(s+Math.PI/2,I(0,0,g+.05)),1.24,1.06,2.12,3.34),A(I,-N,N,-.18,2.15,W,v,9864302)}else{for(let B of[-1,1])t(I(B*.69,-.08,W+.02),I(B*.69,2.17,W+.02),.092,h,4);if(t(I(-.83,2.08,W+.04),I(.83,2.08,W+.04),.12,f,4),d){e(M,8945779,I(-1,2.08,W+.78),I(1,2.08,W+.78),I(1,2.48,g),I(-1,2.48,g),.7,.28);for(let B of[-1,1])t(I(B*.74,1.55,W),I(B*.74,2.08,W+.65),.07,f,4)}}A(I,-.62,.62,0,2.08,W+.032,E,3746079);for(let B=0;B<6;B++)A(I,-.54+B*.18,-.37+B*.18,0,1.99,W+.064,v,10652529,.72);for(let B of[.38,1.59])t(I(-.54,B,W+.09),I(.52,B,W+.09),.047,f,4);if(d)return;let G=I(o*(c?.64:-.53),p+(c?.8:.56),-.26);for(let B=0;B<4;B++){let k=R(s+B*Math.PI/2,G);A(k,-.245,.245,-1.7,0,.245,w,8741194,.69),A(k,-.31,.31,-.09,.09,.31,w,5654588)}return G}function Fy(n,e,t,i){let r=or(117),s=Math.PI*2,o=Math.PI,a=Do(1024,1024,M=>{M.fillStyle="#fff",M.fillRect(0,0,1024,1024),M.translate(512,512),M.scale(16,16);function R(A,_,T,P,I,N,W=0){M.save(),M.translate(A,_),M.rotate(W),M.filter="blur("+N+"px)",M.fillStyle="rgba(0,0,0,"+I+")",M.fillRect(-T/2,-P/2,T,P),M.restore()}R(0,1,10.7,10,.42,5),R(-1.32,2.83,10.7,8.6,.38,2);for(let A of[-4.8,-1.68,1.68,4.8])R(A-.51,5.52,.22,3.35,.52,1,.38);for(let A of[-1,1])R(A*3.13-.22,4.74,3.6,.93,.61,2),R(A*7.58,7.86,.63,7,.72,3),R(A*4.92,0,.68,9,.62,4);R(4.04,7.58,2.34,2.62,.65,4,-.38),R(4.38,7.1,2.2,1.22,.83,4,-.36),R(0,11.8,16,.81,.76,3),Iy(M,R);for(let A=0;A<550;A++){let _=r()*26-13,T=r()*27-13;Math.abs(_)<5||Math.abs(_)<7&&T>6||(M.fillStyle="rgba(0,0,0,.12)",M.beginPath(),M.ellipse(_,T,r()*.88,r()*.4,0,0,s),M.fill())}Dy(M)}),l=Ny(a.image);Py(n,l);let c=By();i&&(a.anisotropy=c.anisotropy=1);let d=[e("rough_woodDiffuse"),e("plastered_wall_03Diffuse"),e("reed_roof_04Diffuse"),e("old_stone_wallDiffuse"),null,c],u=d.map(()=>({p:[],uv:[],c:[]})),h=z,f=new h(.56,.79,.24).normalize(),g=new h,x=0;function p(M,R,A){return new h(M*Math.cos(x)+A*Math.sin(x)+g.x,R,-M*Math.sin(x)+A*Math.cos(x)+g.z)}function m(M,R,A,_,T,P,I=1,N=1,W=1){let G=u[M],B=new h().crossVectors(_.clone().sub(A),P.clone().sub(A)).normalize(),k=.24+.92*Math.max(0,B.dot(f))+.1*B.y,U=new qe(R).multiplyScalar(k*(M===2?1:.81+r()*.32)),H=r()*.8;for(let $ of T===P?[0,1,2]:[0,1,2,0,2,3]){let ie=[A,_,T,P][$],ae=($>1?W:1)*(.6+.4*Math.min(1,Math.max(0,ie.y*3)));G.p.push(ie.x,ie.y,ie.z),G.uv.push(H+($===1||$===2?I:0),$>1?N:0),G.c.push(U.r*ae,U.g*ae,U.b*ae)}}function v(M,R,A,_,T=5,P=!1){let I=R.clone().sub(M).normalize(),N=new h().crossVectors(I,Math.abs(I.y)>.92?new h(0,0,1):new h(0,1,0)).normalize(),W=new h().crossVectors(I,N),G=U=>N.clone().multiplyScalar(A*Math.cos(s*U/T)).addScaledVector(W,A*Math.sin(s*U/T));for(let U=0;U<T;U++){let H=G(U),$=G(U+1);m(0,_,M.clone().add(H),M.clone().add($),R.clone().add($),R.clone().add(H),A*2.5,M.distanceTo(R)*.86)}if(!P)return;let B=u[0],k=new qe(_).multiplyScalar(.92);for(let U=1;U<T-1;U++)for(let H of[0,U,U+1]){let $=G(H);B.p.push(R.x+$.x,R.y+$.y,R.z+$.z),B.uv.push(.5+$.dot(N),.5+$.dot(W)),B.c.push(k.r,k.g,k.b)}}function b(M,R,A,_,T=1){g.set(M,0,R),x=_;let P=Math.round(A/.51),I=A/P;for(let N=0;N<=P;N++){let W=N===0||N===P,G=T+.065+r()*.17,B=p(N*I,-.08,0),k=p(N*I+r()*.13-.065,G,r()*.04);v(B,k,W?.085:.043,9860183,5,!0),v(k,k.clone().add(new h(.008,.05,0)),W?.066:.031,12231556,5,!0)}for(let N=0;N<Math.floor(T/.065);N++){let W;for(let G=0;G<=P*2;G++){let B=p(G*I/2,.044+N*.065+.021*Math.sin(G*.7+N*.26)+r()*.012,.069*Math.cos(G*o/2+N*o)+r()*.015);W&&v(W,B,.026+r()*.012,[11242086,9728341,7691850,10389102][N%4],4),W=B}}}b(-5,4.29,3.52,0,1.13),b(1.48,4.29,3.52,0,1.13),b(-7.6,4.31,2.6,0),b(5,4.31,2.6,0),b(7.6,4.3,7.26,-o/2,.86),b(-7.6,4.3,7.26,-o/2,.86),b(-7.6,11.56,6.86,0,.89),b(2.26,11.56,5.34,0,.89),g.set(.76,0,11.56),x=0;for(let M of[-1,1]){let R=1.48*M;v(p(R,-.06,0),p(R,1.18,0),.116,7689017,6),v(p(R,1.16,0),p(R,1.23,0),.127,5458242,6,!0),v(p(0,.15,.04),p(R,.88,.04),.057,9794124,4);for(let A of[.19,.54,.87])v(p(-.02*M,A,0),p(R,A,0),.087,10058069,4),v(p(R*.82,A,-.048),p(R,A,-.048),.064,4867130,4)}v(p(0,.08,0),p(0,.99,0),.073,8805696,5,!0),b(5.08,-4.22,4.27,-o/2,.86),b(-1,-7.2,9,0,.83);let y=Hc.map(M=>Uy(M,m,v)).filter(M=>M!==void 0);g.set(0,0,0),x=0;for(let M=0;M<42;M++){let R=-5.46+M*.26,A=3.86+.037*Math.cos(M*.81);m(2,10453843,p(R,A,5.22),p(R+.27,A,5.22),p(R+.27,4.31,5.11),p(R,4.31,5.11),.147,.34);for(let _=0;_<13;_++){let T=R+r()*.26,P=p(T,A-.043-r()*.185,5.244);m(4,8874045,P,P,p(T+.026,A+.05,5.23),p(T,A+.05,5.23))}}g.set(4.46,0,7.07),x=-.36;for(let M of[-1,1]){let R=M*.91,A=p(R,.62,0);for(let _=0;_<24;_++){let T=(P,I)=>p(R,.62+I*Math.cos(P*s/24),I*Math.sin(P*s/24));v(T(_,.574),T(_+1,.574),.058,9069115),v(T(_,.624),T(_+1,.624),.017,3683638),_%2===0&&v(A,T(_,.57),.034,11371090)}v(p(R-.19,.62,0),p(R+.19,.62,0),.12,8872003,8),v(p(R*.66,.68,-1.01),p(R*.66,.147,2.19),.057,7360822);for(let _=0;_<5;_++){let T=.64+.133*_,P=M*(.538+_*.048);m(0,9596753,p(P,T,-.92),p(P,T,1.05),p(P+M*.04,T+.113,1.05),p(P+M*.04,T+.113,-.92),.88,.09),_<4&&m(0,9596494,p(-.565,T,M*.928),p(.565,T,M*.928),p(.62,T+.116,M*.928),p(-.62,T+.116,M*.928),.8,.08)}for(let _ of[-.79,.79])v(p(.5*M,.53,_),p(.778*M,1.4,_),.046,7624254)}m(0,7951667,p(-.57,.61,-1),p(-.57,.61,1),p(.57,.61,1),p(.57,.61,-1)),v(p(-.94,.62,0),p(.94,.62,0),.082,5388072);for(let M=0;M<5900;M++){let R=r()*28-14,A=r()*26-13;if(!(Math.abs(R)>8.8||A<-8||A>12.8||Math.abs(R)<5.28&&A<4.21&&A>-4.83)&&(Math.abs(A-4.48)<.63&&Math.abs(R)>1.58||Math.abs(Math.abs(R)-7.6)<.57||Math.abs(A-11.56)<.81||Math.abs(R)>8||A<-6.8||A>11.2||A>5&&Math.abs(R)>3.4&&r()<.24)){if(l(R+.08,A+.08)>.13)continue;let _=.06+r()**2*.32;for(let T=0;T<8;T++){let P=new h(R+r()*.16,-.01,A+r()*.17),I=P.clone().add(new h(.016+r()*.017,0,.014)),N=P.clone().add(new h(r()*.38-.14,_*(.54+r()*.78),r()*.27-.11));m(4,[7694389,7629108,10454337,6314029][T%4],P,I,N,N,1,1,2.05)}}}let w=e("brown_mud_02Diffuse");u.forEach((M,R)=>{let A=new dt;for(let[T,P,I]of[["position",M.p,3],["color",M.c,3],["uv",M.uv,2]])A.setAttribute(T,new We(P,I));let _=new gt({vertexColors:!0,map:d[R],side:Pt});d[R]&&(_.customProgramCacheKey=()=>"weather"+R,_.onBeforeCompile=T=>{T.uniforms.grit={value:w},T.vertexShader=`varying vec3 wPos;
`+T.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
wPos=position;`),T.fragmentShader=`uniform sampler2D grit;varying vec3 wPos;
`+T.fragmentShader.replace("#include <color_fragment>",`
 #include <color_fragment>
 vec2 p=vec2(wPos.x+.73*wPos.z,wPos.y+.12*wPos.z);
 float stain=texture2D(grit,p*.31).r;
 float speck=texture2D(grit,p*1.47).r;
 float foot=smoothstep(0.,.8,wPos.y+stain*.68);
 diffuseColor.rgb*=clamp(.54+1.35*stain+.75*speck,.53,1.66)*mix(.38,1.,foot);
 ${R===5?"diffuseColor.rgb*=gl_FrontFacing ? clamp(.39+stain*1.8+speck,.58,1.4) : .16;":""}
 ${R===3?"diffuseColor.rgb*=clamp(.24+2.6*stain+1.65*speck,.52,1.74);":""}
 ${R===2?"diffuseColor.rgb*=clamp(.04+1.74*stain+1.49*speck,.4,1.42);":""}
 ${R===1?"diffuseColor.rgb*=.67+.44*smoothstep(.02,.83,sin(wPos.y*1.64+stain*1.13));":""}
 `)}),n.add(new it(A,_))});let E=y.flatMap((M,R)=>Array.from({length:6},(A,_)=>{let T=new $s(new ds({map:t,transparent:!0,depthWrite:!1,color:12695461}));return n.add(T),{p:M,k:R,i:_,o:T}}));return{shade:a,update(M){for(let{p:R,k:A,i:_,o:T}of E){let P=(_/6+M*.095+A*.13)%1;T.position.set(R.x-P*P*1.75+Math.sin(_+M)*.09,R.y+P*3.1,R.z+.11*Math.cos(_*M)),T.scale.setScalar(.86+3.61*P),T.material.opacity=.65*(1-P)}}}}function Oy({scene:n,software:e,timber:t,glow:i,rand:r,box:s,flat:o,lump:a,brick:l}){let c=Math.PI,d=new on;function u(E){let M=d.load("textures/"+E+".jpg");return M.wrapS=M.wrapT=jt,M.anisotropy=e?1:6,M}t.map=u("rough_woodDiffuse"),t.bumpMap=t.map,t.bumpScale=.003;let h=new Ot({roughness:.94,map:u("old_stone_wallDiffuse"),vertexColors:!0});h.bumpMap=h.map,h.bumpScale=.009;let f=Fy(n,u,i,e),g=u("brown_mud_02Diffuse"),x=u("sparse_grassDiffuse");g.colorSpace=x.colorSpace=ft;let p=u("dirt_floorDiffuse"),m=u("dirt_floornor_gl");p.colorSpace=ft,p.repeat.set(13,13),m.repeat.copy(p.repeat);let v=yT(r),b=new gt({vertexColors:!0,map:p}),y={value:1};b.onBeforeCompile=E=>{E.uniforms.hearthLight=y,E.uniforms.grain={value:m},E.uniforms.sod={value:x},E.uniforms.mud={value:g},E.uniforms.ao={value:f.shade},E.fragmentShader=`uniform float hearthLight; uniform sampler2D grain,mud,sod,ao;
`+E.fragmentShader.replace("#include <map_fragment>",`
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
 `)};let w=new it(v,b);w.renderOrder=4,n.add(w);for(let E=0;E<780;E++){let M=r()*10-5,R=r()*8.7-4.35;if(!(Math.abs(M)<2.8&&Math.abs(R)<2.8&&r()<.88))if(r()<.48)s(M,.006,R,.005+r()*.008,.004,.06+r()*.18,o,r()<.5?11635530:8480311,0,r()*c);else{let A=.009+r()**3*.055;a(M,.003,R,A,A*.45,A*.71,l,r()<.65?6837056:3156261)}}return{yard:f,rubble:h,hearthLight:y}}function yT(n){let e=new sn(64,64,144,144);e.rotateX(-Math.PI/2);let t=e.attributes.position,i=[],r=s=>s+Math.sign(s)*(Math.max(0,Math.abs(s)-16)/16)**2*18;for(let s=0;s<t.count;s++){let o=r(t.getX(s)),a=r(t.getZ(s));t.setX(s,o),t.setZ(s,a),e.attributes.uv.setXY(s,.5+o/64,.5-a/64);let l=Math.max(Math.min((o-1.75)*2,(-a-3.6)*1.1),Math.min((o-4)*1.2,(-a+.42)*2)),c=an.smoothstep(Math.max(l,a-3.9,Math.abs(o)-5,-a-4),-1.25,1.25),d=Math.exp(-.83*o*o-.52*(a+2.48)**2),u=.64+.16*Math.sin(3*o+a)*Math.cos(2*a)+n()*.16-d*.42,h=Math.exp(-.44*o*o-.46*(a+2.74)**2);i.push(u*(.169+c*.59)+h*.74,u*(.146+c*.66)+h*.22,u*(.133+c*.71)+h*.06),t.setY(s,Gc(o,a)-.006+n()*.009+c*.004*Math.sin(4*a+o))}return e.computeVertexNormals(),e.setAttribute("color",new We(i,3)),e}var Vc=new z;function bi(n,e,t,i,r,s){let o=2*Math.PI*r/4,a=Math.max(s-2*r,0),l=Math.PI/4;Vc.copy(e),Vc[i]=0,Vc.normalize();let c=.5*o/(o+a),d=1-Vc.angleTo(n)/l;return Math.sign(Vc[t])===1?d*c:a/(o+a)+c+c*(1-d)}var Zh=class extends gn{constructor(e=1,t=1,i=1,r=2,s=.1){if(r=r*2+1,s=Math.min(e/2,t/2,i/2,s),super(1,1,1,r,r,r),r===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let a=new z,l=new z,c=new z(e,t,i).divideScalar(2).subScalar(s),d=this.attributes.position.array,u=this.attributes.normal.array,h=this.attributes.uv.array,f=d.length/6,g=new z,x=.5/r;for(let p=0,m=0;p<d.length;p+=3,m+=2)switch(a.fromArray(d,p),l.copy(a),l.x-=Math.sign(l.x)*x,l.y-=Math.sign(l.y)*x,l.z-=Math.sign(l.z)*x,l.normalize(),d[p+0]=c.x*Math.sign(a.x)+l.x*s,d[p+1]=c.y*Math.sign(a.y)+l.y*s,d[p+2]=c.z*Math.sign(a.z)+l.z*s,u[p+0]=l.x,u[p+1]=l.y,u[p+2]=l.z,Math.floor(p/f)){case 0:g.set(1,0,0),h[m+0]=bi(g,l,"z","y",s,i),h[m+1]=1-bi(g,l,"y","z",s,t);break;case 1:g.set(-1,0,0),h[m+0]=1-bi(g,l,"z","y",s,i),h[m+1]=1-bi(g,l,"y","z",s,t);break;case 2:g.set(0,1,0),h[m+0]=1-bi(g,l,"x","z",s,e),h[m+1]=bi(g,l,"z","x",s,i);break;case 3:g.set(0,-1,0),h[m+0]=1-bi(g,l,"x","z",s,e),h[m+1]=1-bi(g,l,"z","x",s,i);break;case 4:g.set(0,0,1),h[m+0]=1-bi(g,l,"x","y",s,e),h[m+1]=1-bi(g,l,"y","x",s,t);break;case 5:g.set(0,0,-1),h[m+0]=bi(g,l,"x","y",s,e),h[m+1]=1-bi(g,l,"y","x",s,t);break}}};function zy({scene:n,fallback:e,hoodIron:t,software:i,piece:r,metal:s,iron:o,cyl:a,lit:l,box:c,halo:d,light:u,batches:h,streetStone:f,streetWood:g}){let x=Math.PI,p=z;function m(y,w,E){for(let M=w+.23;M<3.42;M+=.114)r(new xn(.047,.009,5,10).scale(.73,1.6,1),s,o,y,M,E,0,M%.228<.114?0:x/2);a(y,w,E,.106,.106,.298,l,16763498);for(let M=0;M<6;M++)c(y+.112*Math.sin(M*x/3),w,E+.112*Math.cos(M*x/3),.018,.341,.018,s);a(y,w+.205,E,.052,.175,.131),a(y,w-.167,E,.142,.119,.058),d(y,w,E,.99,16755277,.53),u(y,w,E,16753232,1.64,4)}m(-2.33,2.34,-2.96),m(-1.87,2.54,3.26),n.add(new Zl(12179455,14194018,.46)),u(3.59,2.2,-4.75,12902911,10.8,7),u(5.46,2.51,-1.18,12902911,9.8,7),u(0,2.24,5.43,16772559,17,7),u(-1.4,2.7,.7,16758132,1.32,4.8);let v=n.children.filter(y=>y.isPointLight),b={value:0};for(let[y,w]of h){let E=$h(w);if(y===f||y===g){let{position:A,normal:_,color:T}=E.attributes;for(let P=0;P<A.count;P++){let I=.46+.35*Math.min(1,A.getY(P)*.52)+.16*_.getZ(P)+.19*_.getY(P);T.setXYZ(P,I*T.getX(P),I*T.getY(P),I*T.getZ(P))}}w.forEach(A=>A.dispose());let M=y;if(i&&!y.isMeshBasicMaterial){let{position:A,normal:_,color:T}=E.attributes,P=new p,I=new p,N=new p;for(let W=0;W<A.count;W++){P.fromBufferAttribute(A,W),I.fromBufferAttribute(_,W);let G=.078+.004*I.y,B=.073+.035*I.y,k=.079+.057*I.y;for(let U of v){N.subVectors(U.position,P);let H=N.length();if(H>=U.distance)continue;let $=Math.max(0,I.dot(N)/H),ie=U.intensity*$*(1-(H/U.distance)**4)**2/(x*Math.max(.05,H**1.65));G+=U.color.r*ie,B+=U.color.g*ie,k+=U.color.b*ie}T.setXYZ(W,G*T.getX(W),B*T.getY(W),k*T.getZ(W))}y.map&&(y.map.anisotropy=1),M=new gt({map:y.map,vertexColors:!0})}i&&!y.isMeshBasicMaterial&&(M.onBeforeCompile=A=>{A.uniforms.pulse=b,A.vertexShader=`uniform float pulse;
`+A.vertexShader.replace("#include <color_vertex>",`
          #include <color_vertex>
          vec3 hearth = position - vec3(0.,1.26,-2.78);
          vColor.rgb *= 1. + pulse * exp(-.32*dot(hearth,hearth));`)}),(y===t?e:n).add(new it(E,M))}return b}function Gi(n,e,t,i=0,r=0,s=0){let o=new it(e,t);return o.position.set(i,r,s),n.add(o),o}var No=n=>new Ot({color:n,roughness:.85}),bT=new Gn(1,16,12);function Bo(n,e,t,i,r,s,o,a){let l=Gi(n,bT,e,t,i,r);return l.scale.set(s,o,a),l}function Wc(n,e,t,i,r,s=i){return Gi(n,new Sn(i,s,r,32),e,0,t)}function c0(n){let e=new Map;for(let t of n.children){t.updateMatrix(),e.has(t.material)||e.set(t.material,[]);let i=t.geometry.clone().applyMatrix4(t.matrix);e.get(t.material).push(i.index?i.toNonIndexed():i)}n.clear();for(let[t,i]of e)Gi(n,$h(i),t)}function Hy(n){let e=new _t;n.add(e);let t=No(11832161),i=No(5647131),r=No(16307343),s=No(3152917);t.map=new on().load("textures/oak.png"),t.map.colorSpace=ft;let o=document.createElement("canvas");o.width=o.height=256;let a=o.getContext("2d");a.fillStyle="#cfcbc3",a.fillRect(0,0,256,256);for(let x=0;x<256;x++)a.fillStyle=x%4?"#ffffff30":"#29160555",a.fillRect(x,0,1,256),a.fillRect(0,x,256,1);for(let x=0;x<9e3;x++)a.fillStyle=x%2?"#27150840":"#ffffff55",a.fillRect(Math.random()*256,Math.random()*256,1,4);let l=new jn(o);l.wrapS=l.wrapT=jt,l.repeat.set(4,2);let c=x=>new Ot({color:x,map:l,bumpMap:l,bumpScale:.002}),d=c(15185525),u=c(11615017),h=No(13535546);for(let x of[-1,1])Gi(n,new gn(1,.12,.14),t,0,.06).rotation.y=x*.8;Gi(e,new gn(.15,1.68,.16),t,0,.84),Gi(e,new gn(1.55,.12,.12),t,0,1.36);function f(x,p,m,v){let b=new wr(p.map(([w,E])=>new be(w,E)),64),y=b.attributes.position;for(let w=0;w<y.count;w++){let E=Math.atan2(y.getX(w),y.getZ(w)),M=y.getY(w),R=1+.019*Math.sin(E*15+M*6)+.012*Math.cos(E*23-M*11);y.setXYZ(w,y.getX(w)*R,M+.006*Math.sin(E*7),y.getZ(w)*R*v)}b.computeVertexNormals(),Gi(e,b,x,0,m)}f(d,[[0,0],[.23,.02],[.26,.19],[.278,.4],[.31,.63],[.27,.72],[0,.78]],.75,.76),f(u,[[.29,0],[.32,.13],[.35,.26],[.38,.38],[.3,.46],[.16,.49]],1.02,.77),f(d,[[0,0],[.14,.035],[.185,.14],[.18,.32],[.13,.39],[.06,.41],[0,.42]],1.52,.91);for(let x of[1.49,1.52,1.55])Wc(e,u,x,.204-(x-1.49),.039);for(let x of[.83,.88,1.04])Wc(e,i,x,x>1?.31:.27,.048).scale.z=.81;for(let x of[-1,1]){for(let[p,m,v,b]of[[.485,.132,.34,d],[.37,.159,.15,u],[.44,.162,.025,h],[.604,.14,.059,i],[.645,.143,.014,r]]){let y=Wc(e,b,1.36,m,v);y.position.x=x*p,y.rotation.z=Math.PI/2}for(let p of[-1,1]){Bo(e,s,x*.07,1.765,.154,.012,.04,.011).rotation.z=p*.76;for(let m=0;m<8;m++)Bo(e,r,x*(.182+m*.01),1.13+m*.038,.208+m*.0018,.004,.018,.006).rotation.z=p*.9}}for(let x=-4;x<=4;x++)Bo(e,s,x*.019,1.664+x*x*.0016,.17-x*x*.0013,.004,.013,.006).rotation.z=.35;for(let[x,p,m]of[[.219,.274,i],[.184,.287,d],[.082,.3,u]])Gi(e,new gn(x,x,.022),m,0,1.278,p).rotation.z=Math.PI/4;for(let x=0;x<4;x++)for(let p=-4;p<=4;p++){let m=(x+.5)*Math.PI/2;Bo(e,r,.099*Math.cos(m)-p*.021*Math.sin(m),1.278+.099*Math.sin(m)+p*.021*Math.cos(m),.288,.003,.007,.003).rotation.z=m}let g=[h,r,No(9984032)];for(let x=0;x<360;x++){let p=x*2.4,m=x%2?1:-1,v=.065+Math.random()*.13,b=new Sn(.001,.004,v,4);x<180?Gi(e,b,g[x%3],.21*Math.sin(p),.79-v*.34,.15*Math.cos(p)).rotation.z=.4*Math.sin(p):Gi(e,b,g[x%3],m*(.64+v*.36),1.36+.109*Math.sin(p),.102*Math.cos(p)).rotation.z=-m*(1.64+.32*Math.sin(p))}return c0(e),e}var Gy=24;function l0(n,e,t,i=[]){let r=new $i(t.map(([p,m,v])=>new z(p,m,v)),!1,"catmullrom",.43),s=[],o=[],a=[],l=[],c=Gy,d=(t.length-1)*6,u=new z(1,0,0),h=new z,f=new z,g=p=>Math.sign(p)*Math.abs(p)**.76;for(let p=0;p<=d;p++){let m=p/d,v=r.getPoint(m),b=r.getTangent(Math.min(m,1-12/d));f.crossVectors(b,u).normalize(),h.crossVectors(f,b).normalize();let y=Math.min(Math.floor(p/6),t.length-2),w=M=>an.lerp(t[y][M],t[y+1][M],p/6-y),E=0;for(let M of i)E+=Math.exp(-(((m-M)*d/1.15)**2));for(let M=0;M<c;M++){let R=M*2*Math.PI/c,A=g(Math.cos(R)),_=g(Math.sin(R)),T=v.clone().addScaledVector(h,A*w(3)*(1-.06*E)).addScaledVector(f,_*w(4)*(1-.11*E));s.push(T.x/1e3,T.y/1e3,T.z/1e3);let P=(1-.49*Math.abs(A)**6)*(1-.42*E)*(.65+.35*Math.min(1,m*5));if(l.push(P,P,P),a.push(M/c,m*1.8),p<d){let I=p*c+M,N=p*c+(M+1)%c;o.push(I,N,I+c,N,N+c,I+c)}}}let x=new dt;return x.setAttribute("position",new We(s,3)),x.setAttribute("uv",new We(a,2)),x.setAttribute("color",new We(l,3)),x.setIndex(o),x.computeVertexNormals(),Gi(n,x,e)}function _T(){let n=document.createElement("canvas");n.width=n.height=256;let e=n.getContext("2d"),t=e.createImageData(256,256),i=913;for(let s=0;s<t.data.length;s+=4){i=Math.imul(i,1664525)+1013904223>>>0;let o=135+(i>>>25)*.9;t.data.set([o,o,o,255],s)}e.putImageData(t,0,0);let r=new jn(n);return r.wrapS=r.wrapT=jt,r.anisotropy=4,r}function Vy(n){let e=_T(),t=(p,m=!1)=>new Ot({color:p,vertexColors:m,map:e,bumpMap:e,bumpScale:55e-5,roughness:.69}),i=t(7750957,!0),r=t(5779743,!0),s=t(9458227),o=t(3480597),a=t(4728604),l=new Ot({color:13014866,metalness:.6,roughness:.42}),c=No(13738858);l0(n,r,[[-31,-85,44,1,1],[-24,-72,36,40,34],[-15,-58,28,48,37],[-5,-45,18,55,39],[0,-33,10,59,36],[0,-25,3,55,24],[0,-21,0,1,1]],[.34,.41]);let d=[];for(let p=0;p<4;p++){let m=new _t;n.add(m),d.push(m),m.position.set([.043,.013,-.016,-.043][p],-.029,.026);let v=[15.2,15.6,14.6,12.8][p],b=[1,1.04,.985,.9][p];m.scale.set(1,b,b);let y=l0(m,i,[[0,-22,-9,1,1],[0,-12,2,v,19],[0,4,10,v,18],[0,22,12,v,16],[0,42,10,v,16],[0,56,3,v,15],[0,63,-12,v*.97,14],[0,65,-29,v*.94,14],[0,59,-47,v*.93,13],[0,45,-58,v*.89,13],[0,32,-61,v*.78,11],[0,25,-61,v*.52,7],[0,22,-61,v*.3,4],[0,21,-61,0,0]],[.27,.32,.51,.555,.72]),w=new _t;m.add(w);let E=y.geometry.attributes.position,M=R=>new z().fromBufferAttribute(E,R*Gy+20);for(let R=12;R<47;R+=3){let A=M(R),_=M(R+1).sub(M(R-1));Bo(w,c,A.x,A.y,A.z,75e-5,_.length()*.44,75e-5).quaternion.setFromUnitVectors(new z(0,1,0),_.normalize())}c0(w)}let u=new _t;n.add(u),u.position.set(.025,-.04,-.016),l0(u,i,[[-16,-8,12,0,0],[1,0,2,27,25],[17,14,-9,24,22],[25,34,-16,20,20],[25,54,-24,19,18],[17,72,-31,18,17],[5,82,-31,17,16],[-6,85,-28,16,15],[-14,86,-23,13,13],[-18,86,-20,9,9],[-20,86,-18.5,5,5],[-21,86,-17.75,0,0]],[.27,.38,.43]);let h=new _t;n.parent.add(h),Wc(h,a,-.67,.045,1.32,.113);for(let[p,m,v,b]of[[-.083,.063,.112,s],[-.03,.065,.012,o],[-.137,.069,.014,o],[-.047,.064,.003,o],[-.118,.064,.003,o],[-.08,.065,.042,a],[-.082,.066,.026,s],[-.181,.063,.066,a],[-.214,.067,.01,o],[-.239,.065,.04,s],[-.26,.067,.008,o]])Wc(h,b,p,m,v);for(let p=0;p<48;p++){let m=p*Math.PI/24;for(let v of[-.041,-.125])Bo(h,c,.063*Math.sin(m),v,.063*Math.cos(m),.0027,85e-5,.0011).rotation.y=m;if(p%6===0)for(let[v,b,y]of[[.066,.0075,o],[.067,.0056,l]])Bo(h,y,v*Math.sin(m),-.082,v*Math.cos(m),b,b,.0026).rotation.y=m}c0(h);let f=new z(0,-1,0),g=new z,x=new z(-.022,-.053,.031);return p=>{h.position.copy(x).applyQuaternion(n.quaternion).add(n.position),g.set(.47,-.52,-.17).sub(h.position),h.quaternion.setFromUnitVectors(f,g.normalize()),d.forEach((m,v)=>m.rotation.x=(1-p)*(.055+v*.025)),u.rotation.x=.09*(1-p)}}var d0=[{name:"Sweep",duration:670,side:1,lift:0,impact:.39,ready:[.46,-.04,-.64,.8,.35,.48],touch:[.92,2.05,.04],finish:[-.29,-.1,-.69,1.4,2.8,.18]},{name:"Rise",duration:790,side:-1,lift:-1,impact:.43,ready:[-.16,-.35,-.7,-.65,2.35,-.45],touch:[-.55,1.31,.43],finish:[.28,.19,-.64,-.44,.86,1.18]},{name:"Drop",duration:930,side:0,lift:1,impact:.52,ready:[.12,.26,-.57,.08,.48,1.79],touch:[.13,1.53,-.39],finish:[-.045,-.32,-.68,.25,1.85,-1.04]}];function Wy(n,e,t,i,r,s,o,a,l){let c=new _t,d=new _t,u=new _t,h=new _t;c.position.set(l[0],0,l[2]),n.add(c,e),e.add(d),d.add(u),u.add(h);let f=new ki(16770508,2.3,2.7);f.position.set(-.4,1.87,1.34),c.add(f);let g=Hy(c),x=Vy(u);d.visible=!1;let p=new _t;c.add(p);let m=new gn(.005,.047,.006),v=new Gn(.007,5,4),b=new gt({color:16768928}),y=new gt({color:13273149});for(let C=0;C<42;C++)p.add(new it(C%3?m:v,C%2?b:y));p.visible=!1;let w=document.createElement("div");w.id="trial",w.hidden=!0,w.innerHTML=`<div><small>Item testing</small><strong></strong>
 <span class="assessment"><label for="testingProgress">Testing progress</label><b></b>
 <progress id="testingProgress" max="3"></progress></span>
 <output aria-live="polite"></output><span class="range"></span></div>
 <footer><button id="cycle">Next item</button><button class="primary" id="swing">Sweep</button><button id="rise">Rise</button><button id="drop">Drop</button><button id="leaveTrial">Leave</button></footer>`,t.append(w);let E=C=>w.querySelector("#"+C),M=w.querySelector("output"),R=w.querySelector("progress"),A=w.querySelector(".range"),_=()=>"Assessment complete \xB7 "+N[W].quality+" \xB7 Practice freely",T=!1,P=null,I=["swing","rise","drop"].map(E),N=[],W=0,G=0,B=0,k=null,U=!1,H=d0[0],$=0;function ie(){h.traverse(C=>{C.isMesh&&(C.geometry.dispose(),C.material.map?.image instanceof HTMLCanvasElement&&C.material.map.dispose(),C.material.dispose())}),h.clear(),P=null,T=!1,g.position.y=0,g.scale.y=1,g.rotation.set(0,0,0),p.visible=d.visible=!1,k=null,I.forEach(C=>C.classList.remove("acting")),w.ariaBusy="false",U=!1}function ae(){R.value=G,w.querySelector(".assessment").classList.toggle("complete",G===3),w.querySelector("label").textContent=G===3?"\u2713 Tested":"Testing progress",w.querySelector("b").textContent=Math.round(G/3*100)+"%"}function O(){ie();let C=N[W];if(G=Ts(C),A.textContent="",ae(),E("cycle").hidden=N.length<2,I.forEach(q=>q.hidden=!C),w.querySelector(".assessment").hidden=!C,w.querySelector("strong").textContent=C?C.name+" \xB7 Tier "+C.tier+" \xB7 #"+C.id:"The straw knight",M.textContent=C?G===3?_():G?"Assessment in progress\u2026":"Choose an action or tap the scene.":"Forge a piece and bring it here to test.",!C)return;let{frame:oe,size:j}=Rm(C,i,r),se=[.83,.71,1,.53,.72][C.type]??.78;oe.scale.setScalar(se/j.x),oe.position.x=se*[.35,.29,.19,.27,.29][C.type],B=oe.position.x+se*.47,h.add(oe),$=performance.now(),d.visible=!0}function Q(){ie(),w.hidden=!0,t.classList.remove("testing"),N=[]}function de(C=0){if(N.length){if(k!==null){T&&(P=C);return}P=null,H=d0[C],k=performance.now(),I.forEach((oe,j)=>oe.classList.toggle("acting",j===C)),w.ariaBusy="true",U=!1,G<3&&(M.textContent=H.name+"\u2026"),o(!1,C)}}E("leaveTrial").onclick=Q,I.forEach((C,oe)=>C.onclick=()=>de(oe)),E("cycle").onclick=()=>{N.length&&(W=(W+1)%N.length,O())};let le=C=>an.smoothstep(C,0,1),ye=new z,Pe=new z,we=new z,Re=new In,Ce=new In,V=new Hn;return{get active(){return!w.hidden},leave:Q,swing:de,enter(C){let oe=s();oe&&(N=oe.items.filter(j=>j.id&&j.parts),W=Math.max(0,N.findIndex(j=>j.id===(C??oe.equipped))),w.hidden=!1,t.classList.add("testing"),O())},update(C){if(w.hidden||!N.length)return;let{duration:oe,side:j,lift:se,name:q,impact:K,ready:ee,touch:L,finish:S}=H,F=Math.hypot(e.position.x-l[0],e.position.z-l[2]),Y=F<=1.74+B*.32,Z=(Y?"In range":"Move closer")+" \xB7 "+F.toFixed(1)+" m";A.textContent!==Z&&(A.textContent=Z),A.classList.toggle("far",!Y);let re=k===null?0:Math.min(1,Math.max(0,(C-k)/oe));if(!T&&re>=K)if(T=!0,k=C-K*oe,re=K,U=Y,U){let Se=G===2;G<3&&(N[W].trialHits=++G,a(),ae()),M.textContent=G===3?_():q+" strike \xB7 Assessment in progress\u2026",o(!0,d0.indexOf(H),Se)}else M.textContent=G===3?_():"Out of range \xB7 Move closer";let ge=C*.0023,ve=le((C-$)/360),Ee=Math.min(.31,.31*e.aspect);u.position.set(Ee+.006*Math.sin(ge),-.162+.009*Math.cos(ge),-.72),u.rotation.set(.04,.32+.02*Math.cos(ge),1.54+.025*Math.sin(ge),"YXZ");let Ve=le(re/(K-.18)),fe=le((re-K+.18)/.18),_e=le((re-K-.045)/.205),Fe=le((re-K-.25)/(.75-K)),He=Ve*(1-Fe);if(He>0){let Se=Math.min(1,e.aspect+.18);ye.set(ee[0]*Se,ee[1],ee[2]),Ce.setFromEuler(V.set(ee[3],ee[4],ee[5],"YXZ")),Re.setFromEuler(V.set(L[0],L[1],L[2],"YXZ")),we.set(l[0],1.28,l[2]+.31),e.worldToLocal(we),we.z=Math.max(we.z,-(1.43+B*.32)),Pe.set(-B,0,0).applyQuaternion(Re),ye.lerp(we.add(Pe),fe),Ce.slerp(Re,fe),we.set(S[0]*Se,S[1],S[2]),ye.lerp(we,_e),Ce.slerp(Re.setFromEuler(V.set(S[3],S[4],S[5],"YXZ")),_e),u.position.lerp(ye,He),u.quaternion.slerp(Ce,He)}if(u.position.y-=.32*(1-ve)*(1-He),x(.3+.65*He+.05*Math.sin(ge)),U){let Se=Math.min(1,(re-K)/(1-K)),Ke=Math.sin(Se*10)*(1-Se)**2;g.rotation.set(-(.1+.06*se)*Ke,-j*.26*Ke,j*.085*Ke),g.position.y=-se*.12*Ke,g.scale.y=1-Math.max(se,0)*.045*Ke,u.position.z+=.08*Ke,p.visible=Se<1,p.children.forEach((Xe,at)=>{Xe.position.set(Se*(.55*Math.sin(at*7)-j*.47),1.28+Se*(.98+Math.cos(at*7)-se*.68)-1.64*Se*Se,.32+Se*(at%7)*.093),Xe.rotation.set(Se*11,at,at+Se*9),Xe.scale.setScalar(1-Se)})}re>=1&&(k=null,I.forEach(Se=>Se.classList.remove("acting")),w.ariaBusy="false",U=T=!1,P!==null&&de(P))}}}var qy=n=>{let{scene:e,camera:t,root:i,software:r,equipment:s,signal:o,sword:a,style:l,player:c,sound:d,save:u}=n,h=wT(e,r,s,o);s.poster&&ay(e,s.poster.at);let f=sy(e,s.market?.at),g=s.display&&oy(e,a,l),x=s.knight&&Wy(e,t,i,a,l,c,d,u,s.knight.at);return{trial:x,exhibit(p){g?.(p)},update(p){h(p*.001),f(p*.001),x?.update(p)},dispose(){Xh(e)}}};function wT(n,e,t,i){let r=or(587),s=Math.PI,{timber:o,brick:a,metal:l,flat:c,lit:d,shade:u,glow:h}=Ry(),f=14394748,g=10253138,x=8880505,p=4736840,m=10778957,v=new Map;function b(V,C,oe,j,se,q,K=0,ee=0,L=0){let S=V.index?V.toNonIndexed():V,{position:F,normal:Y,uv:Z}=S.attributes,re=new qe(oe),ge=[],ve=r(),Ee=r(),Ve=C===o;for(let fe=0;fe<F.count;fe++){let _e=F.getX(fe),Fe=F.getY(fe),He=F.getZ(fe),Se=Math.abs(Y.getY(fe))>.65,Ke=Math.abs(Y.getX(fe))>.65,Xe=V.parameters,at=Ve&&Xe?.depth>Math.max(Xe.width,Xe.height),J=Ve&&Xe?.height>Xe?.width,ke=Ke?He:_e,he=Se?He:Fe;Z.setXY(fe,ve+(Ve?(at?Ke?Fe:_e:J?ke:he)*.69:ke*.41),Ee+(Ve?(at?He:J?he:ke)*.37:he*.41)),ge.push(re.r,re.g,re.b)}S.setAttribute("color",new We(ge,3)),S.rotateZ(L),S.rotateX(K),S.rotateY(ee),S.translate(j,se,q),v.has(C)||v.set(C,[]),v.get(C).push(S)}function y(V,C,oe,j,se,q,K=o,ee=f,L=0,S=0,F=0,Y=0){b(L&&!(e&&K===a&&L<=.025)?new Zh(j,se,q,1,L):new gn(j,se,q),K,ee,V,C,oe,Y,S,F)}function w(V,C,oe,j,se,q,K=l,ee=p,L=0,S=0,F=16){b(new Sn(j,se,q,F),K,ee,V,C,oe,L,0,S)}function E(V,C,oe,j,se,q,K=a,ee=x){b(new Gl(1,0).scale(j,se,q),K,ee,V,C,oe,0,r()*6,r()*.4)}function M(V,C,oe,j,se,q,K=0){let ee=new it(new sn(se,q),new gt({map:V,side:Pt,transparent:!0,depthWrite:!1}));return ee.position.set(C,oe,j),ee.rotation.y=K,n.add(ee),ee}function R(V,C,oe,j,se=.012,q=.91){let K=M(u,V,se,C,oe,j);K.rotation.x=-s/2,K.material.opacity=q}function A(V,C,oe,j,se,q){let K=new $s(new ds({map:h,color:se,opacity:q,depthWrite:!1,blending:Rr}));return K.position.set(V,C,oe),K.scale.setScalar(j),n.add(K),K}function _(V,C,oe,j,se,q){let K=new ki(j,se,q,1.65);return K.position.set(V,C,oe),n.add(K),K}let{yard:T,rubble:P,hearthLight:I}=Oy({scene:n,software:e,timber:o,glow:h,rand:r,box:y,flat:c,lump:E,brick:a}),N=[9985332,10053956,8606775,7557431,10713430],W=()=>N[Math.floor(r()*N.length)];for(let V of[-1,1]){for(let C=0;C<36;C++){let oe=(C-17.5)*.29;if(V===1||oe>1.66)continue;let j=3.55+r()*.11;y(oe,j/2-.04,V*(4.46+r()*.034),.289,j,.089,o,W(),0,0,(r()-.5)*.002)}for(let C=0;C<31;C++){let oe=(C-15)*.29;V===1&&oe<.04||y(V*(5.14+r()*.036),1.76,oe,.29,3.65,.088,o,W(),0,s/2)}for(let C of[-5,-1.74,1.74,5])y(C,1.79,V*4.29,.222,3.65,.24,o,g,.009),R(C,V*4.29,1.05,1.17),V>0&&R(C-.24,3.46,.76,3.4,.013,.48),y(C,.145,V*4.29,.285,.31,.295,a,x,.025);for(let C of[-4.25,-.07,4.25])y(V*5,1.8,C,.235,3.65,.24,o,g,.014),y(V*4.52,2.92,C,.147,1.67,.169,o,g,.008,0,V*.79);y(0,3.38,V*4.25,10.4,.26,.25,o,g),y(V*5,3.38,0,.25,.26,9,o,g),y(-1.67,.24,-4.32,6.56,.14,.12,o,g),V<0&&R(0,V*4.34,17,2.45),R(4.8*V,0,2,12)}for(let V=-12;V<=12;V++)y(V*.46,3.74,0,.455,.1,10.32,o,W(),0,0,0,-.044);for(let V of[-4.25,-2,0,2,4.25])y(0,3.375+.044*V,V,10.4,.216,.22,o,g,.01);for(let V=-5;V<=5;V++)y(V,3.58,0,.13,.167,10.18,o,g,0,0,0,-.044);y(0,.37,-3.63,2.35,.76,1.51,P,6771781),y(0,1.44,-4.075,2.35,1.59,.42,P,2300952),y(0,.745,-3.53,2.68,.138,1.67,a,4800053,.024);for(let V of[-1.066,1.066])y(V,1.375,-3.635,.208,1.192,1.275,P,7690051),y(V,1.475,-3.03,.074,1.38,.074,l,p);let G=new _t,B=l.clone();n.add(G),e||Sy(n,G,o,i),Ty({box:y,cyl:w,piece:b,timber:o,metal:l,iron:p,beam:g,oak:f,brick:a,rand:r,software:e,lit:d,halo:A});let k=new Sn(.39,1,1.08,4,1,!1,s/4);k.scale(1.92,1,1.21),b(k,B,3550504,0,2.63,-3.62),y(0,2.073,-3.62,2.77,.149,1.763,B,p,.019),y(0,3.418,-3.62,1.06,.77,.685,B,2695972);for(let V=-1.27;V<1.34;V+=.19)w(V,2.072,-2.73,.018,.018,.034,B,8880506,s/2,0,8);for(let V=0;V<110;V++){let C=r()*1.86-.93,oe=-2.88-r()*.47;E(C,.82+r()*.07,oe,.1,.069,.081,r()<.32?d:a,r()<.5?14958344:4726806)}for(let V=0;V<90;V++){let C=r()*1.65-.825,oe=-3.42+r()*.48;E(C,.865+r()*.035,oe,.057,.024,.044,d,r()<.28?16759367:13184004)}if(!e)for(let V=0;V<150;V++){let C=(r()-.5)*2.83,oe=-2.69+r()**2*1.38,j=Math.abs(C)<1.47&&oe<-1.84?.037:.005,se=.009+r()**4*.044;E(C,j,oe,se,.45*se,.74*se,a,r()<.28?11183258:2762274)}let U=e?null:Ay(n,h),H=Cy(n,0,.81,-3.26),$=_(0,1.26,-2.78,16742438,8,6),ie=A(0,1.18,-2.7,3.6,16737557,.58);if(R(0,-3.04,5,2.4),Ey({piece:b,software:e,shadow:R,box:y,cyl:w,timber:o,beam:g,oak:f,metal:l,iron:p,brick:a,brass:m,lump:E,rand:r}),t.forge){let[V,,C]=t.forge.at,oe=V+.02;R(oe,C,2.2,1.8),R(oe-.36,C-.24,1.86,1.23,.013,.62),w(oe,.325,C,.38,.444,.65,o,g,0,0,13);for(let j of[.095,.58])w(oe,j,C,j<.4?.46:.404,j<.4?.46:.404,.054);y(oe,.69,C,.68,.126,.361,l,p,.024),y(oe,.812,C,.378,.23,.29,l,p,.03),y(oe,.953,C,.832,.179,.338,l,5855321,.028),y(oe,1.055,C,.876,.065,.342,l,11183521,.012),w(oe-.62,.975,C,.017,.145,.473,l,7367783,0,s/2),y(oe+.45,.93,C,.25,.134,.282,l,p,.02),y(oe+.12,1.105,C+.12,.066,.056,.58,o,f,.012,-.53),y(oe+.22,1.158,C-.057,.32,.138,.136,l,6380629,.016,-.53)}for(let V=0;V<5;V++)for(let C=0;C<5-V;C++)w(-4.5+C*.38+V*.19,.19+V*.33,3.51,.19,.19,1+r()*.21,o,f,s/2,0,10);y(0,2.86,4.49,1.16,.57,.088,o,9657912,.012);for(let V of[-.442,.442]){y(V,3.21,4.459,.045,.36,.048,l,p);for(let C of[2.67,3.05])w(V,C,4.55,.024,.022,.04,l,9799028,s/2)}Q(0,2.875,4.553,.19,0),R(4.21,1.12,2.52,3.6),y(4.29,.392,1.12,1.32,.19,2.31,o,g,.027);for(let V of[-1,1])for(let C of[-1,1])y(4.29+V*.598,.34,1.12+C*1.08,.126,.681,.126,o,f,.019);y(4.29,.552,1.12,1.21,.231,2.17,a,14796193,.087),y(4.29,.696,.421,.94,.222,.491,a,15126954,.1,.062),y(4.29,.652,1.52,1.237,.125,1.374,a,6702388,.04);let ae=new gt({map:o.map,vertexColors:!0}),O=new gt({map:P.map,vertexColors:!0});n.background=new qe(11381148),n.fog=new Rl(9602163,.017);for(let[V,C,oe]of[[6.8,-7.73,.46],[7.72,-7.86,.38],[9.35,-.87,.49],[9.11,.04,.4],[1.48,-8.45,.46]]){R(V,C,1.83,1.68,.023,.7),w(V,.55*oe,C,oe,.83*oe,1.1*oe,ae,f),w(V,1.65*oe,C,.83*oe,oe,1.1*oe,ae,g);for(let j of[.24,1,1.95])w(V,j*oe,C,(j===1?1.01:.89)*oe,(j===1?1.01:.89)*oe,.06,d,4470834)}for(let V=0;V<5;V++){let C=2.37+V%3*.75,oe=V<3?.332:.98;y(C,oe,-8.43,.721,.635,.619,ae,f);for(let j of[-1,1])y(C,oe+.269*j,-8.1,.732,.073,.054,ae,g);y(C,oe,-8.086,.818,.067,.041,ae,g,0,0,.658)}b(new xn(.682,.05,7,44),ae,g,3.42,.69,-7.93,.18);for(let V=0;V<7;V++)y(3.42,.69,-7.93,.034,1.39,.036,ae,g,0,0,V*s/7,.18);w(3.42,.69,-7.93,.104,.104,.25,ae,f,s/2),R(3.13,-8.47,4.3,2.26,.023,.8);for(let V=0;V<350;V++){let C=1.69+r()*8.04,oe=-4.7-r()*3.92,j=.023+r()**3*.086;E(C,.002,oe,j,j*.49,j*.695,O,r()<.6?8546373:7693658)}for(let V=0;V<5;V++)b(new xn(.162+V*.011,.011,6,22).scale(.79,1.82,1),o,15711864,-2.024,2.47,-3.993+V*.018,0,.21,V*.046);function Q(V,C,oe,j,se){let q=new xn(j,.024,6,26,s*1.52);q.scale(1,1.19,.48),q.rotateZ(s*.746+se),b(q,l,9801866,V,C,oe),w(V,C+j*1.01,oe-.03,.017,.017,.132,l,p,s/2);for(let K=0;K<7;K++){let ee=se+s*(.84+.22*K);w(V+j*Math.cos(ee),C+1.19*j*Math.sin(ee),oe+.014,.009,.009,.004,c,1380622,s/2,0,6)}}y(-3.01,2.73,-4.177,2.55,.203,.119,o,f);for(let V=0;V<6;V++)Q(-4.02+V*.388,2.62,-4.044,.121+r()*.03,r()*.37-.18);for(let V of[-1.74,1.74])for(let C=0;C<2;C++)Q(V,1.59+C*.39,-4.109,.127,r()*.27-.145);y(-1.54,.079,-.586,.66,.128,.512,o,f);for(let V of[-1,1])y(-1.54+V*.312,.18,-.586,.04,.19,.51,o,g),y(-1.54,.18,-.586+V*.24,.635,.19,.042,o,g);for(let V=0;V<47;V++){let C=-1.74+r()*.4,oe=-.73+r()*.31,j=.153+V*.0019;w(C,j,oe,.01,.001,.137,l,8617073,0,s/2,6),w(C-.065,j,oe,.02,.02,.011,l,11182743,0,s/2,6)}R(-1.54,-.61,1.03,.93);for(let V=0;V<1;V++)y(3.98,.982+V*.092,-3.78,.396,.088,.48,a,[7613985,2572346,g,8274468][V],.016,V*.113);for(let V of[-1,1]){y(3.17+V*.161,.954,-3.42,.31,.046,.432,c,15390384,.008,0,V*.062);for(let C=0;C<10;C++)y(3.17+V*.161,.988,-3.57+C*.033,.172+r()*.059,.003,.006,c,g)}w(2.61,1.279,-3.65,.022,.028,.68,l,m),w(2.61,.97,-3.65,.114,.165,.075,l,m),y(2.61,1.57,-3.65,.674,.027,.034,l,m);for(let V of[-1,1]){let C=2.61+V*.27;w(C,1.21,-3.65,.144,.083,.056,l,m);for(let oe of[-1,1])y(C+.053*oe,1.4,-3.65,.008,.361,.008,l,m,0,0,oe*.32)}let de=zy({fallback:G,hoodIron:B,scene:n,software:e,piece:b,metal:l,iron:p,cyl:w,lit:d,box:y,halo:A,light:_,batches:v,streetStone:O,streetWood:ae}),le=new dt,ye=[],Pe=[];for(let V=0;V<300;V++)ye.push(r()*8-4,r()*3.5,r()*7-3.5),Pe.push(.85,.65,.31);le.setAttribute("position",new We(ye,3)),le.setAttribute("color",new We(Pe,3));let we=new Xi(le,new Ci({size:.023,map:h,vertexColors:!0,transparent:!0,opacity:.62,depthWrite:!1}));n.add(we);let Re=new dt,Ce=new We(new Float32Array(135),3);return Re.setAttribute("position",Ce),n.add(new Xi(Re,new Ci({size:.016,color:16756039}))),V=>{U?.(V),T.update(V),H.value=V;let C=document.querySelector("#working:not(:has(.dawn))")?1:0;we.position.y=.13*Math.sin(V*.47);for(let oe=0;oe<45;oe++){let j=(V*(.5+.24*Math.cos(oe))+oe*.3351)%1;Ce.setXYZ(oe,Math.cos(oe*74)*.79+.065*Math.sin(V*3+oe),.86+j*(1+C*.6),-2.78-.14*Math.sin(oe))}Ce.needsUpdate=!0,$.intensity=10.8+C*(4+3*Math.sin(V*10))+.64*Math.sin(12*V)+.42*Math.sin(18.4*V),$.intensity+=.88*Math.sin(6.3*V+Math.sin(4.9*V)),de.value=$.intensity/8-1,I.value=$.intensity/9,ie.material.opacity=.56+.055*Math.sin(12*V)}}var Xy={id:"river-gate",spawn:{position:[-1.48,1.59,10.43],yaw:-.202,pitch:-.058},floor:[[-4.56,4.56,-3.78,3.95],[-1.2,1.2,3.9,4.85],[-7.26,7.26,4.63,11.22]],obstacles:[[3.08,5.8,5.78,8.17],[2.96,4.93,8.1,9.32],[-5.2,-3.82,-3.45,-1.18],[-1.86,-1.21,-.85,-.33],[-5,-2.48,3.07,4.5]],equipment:{refine:{at:[-3.23,1.45,-3.52],stand:[-3.22,-2.13],obstacle:[-5.2,-1.88,-4.5,-3.09]},smelt:{at:[0,1.85,-3.1],stand:[0,-1.62],obstacle:[-1.58,1.58,-4.5,-2.7]},trade:{at:[3.28,1.55,-3.62],stand:[3.28,-2.18],obstacle:[1.9,4.6,-4.5,-3.1],maxZ:5},forge:{at:[-1.74,1.32,.46],stand:[-1.72,1.85],obstacle:[-2.64,-1.12,.02,.9],maxZ:5},rest:{at:[4.33,1.04,1.2],stand:[2.68,1.19],obstacle:[3.53,5.2,-.15,2.42],maxZ:5},poster:{at:[-5.03,1.77,1.85],stand:[-3.42,1.85],tilt:.1,maxZ:5},market:{at:[-5.02,1.95,-1.98],stand:[-3.16,-1.88],tilt:.1,maxZ:5},food:{at:[-4.55,1.12,.53],stand:[-3.23,.55],obstacle:[-5,-4.16,-.09,1.17],tilt:-.4,maxZ:5},display:{at:[3.77,1.13,2.86],stand:[1.02,2.12],obstacle:[2.54,5,2.41,3.4],tilt:-.04,maxZ:5},knight:{at:[-3.7,1.45,6.5],stand:[-3.7,8.12],obstacle:[-4.33,-3.07,6,7],minZ:4.6}},sounds:{hearth:[0,-3.2],street:[5,-2]},mount:qy};var Ye=n=>document.getElementById(n);document.addEventListener("keydown",n=>{if(!n.repeat||!["Enter"," ","Escape"].includes(n.key))return;let e=n.composedPath()[0];e instanceof HTMLElement&&(e.isContentEditable||e.matches("input, textarea, select"))||(n.preventDefault(),n.stopPropagation())},{capture:!0});var _i=Ye("scene"),si=Ye("panel"),Fo=document.querySelector("dialog"),Yc=document.querySelector("article"),p0=new qs,Jh=new Qn(-6,6,4,-4,.1,1e4);Jh.position.z=5e3;p0.add(kt);var qc,oi=1,Zc=.095,jc=0,ar,ri,Zy,Uo,m0=0,ks=0,es=0,jy=0,Za=new Map;function ts(){kt.rotation.set(Zc,jc,Zy,"ZYX"),kt.scale.setScalar(Uo*oi);let n=new z(m0,0,0).applyQuaternion(kt.quaternion).multiplyScalar(-Uo*oi);kt.position.set(n.x+ks,n.y+es+ri*.015,0),qc.render(p0,Jh),Ye("zoom").textContent=Math.round(oi*100)+"%"}var MT=({rx:n,ry:e,lx:t,ly:i,rt:r,lt:s,xHeld:o,dt:a},l)=>{let c=l==="heat";!c&&(l==="viewer"||o)&&(s||r)&&Qa(Math.exp((r-s)*a*1.4));let[d,u]=!c&&o&&oi>1?[t,i]:[0,0];!n&&!e&&!d&&!u||(c&&o&&oi>1?(ks+=n*a*360,es-=e*a*360):(Zc+=e*a*2.4,jc+=n*a*2.4),oi>1&&(ks+=d*a*360,es-=u*a*360),ts())};function nf(n,e){oi=e,m0=n,ks=es=jc=0,Zc=.095,ts()}function lr(){vh.value=0,Ye("light").value=0,nf(0,1)}function g0(){if(!_i.clientWidth)return;ar=_i.clientWidth,ri=_i.clientHeight;let n=!Ye("atelier").hidden&&!Ye("heat"),e=n&&[1,2,4].includes(jy),t=n?Math.max(0,ri-(e?185:155))*(e?.43:.72):ri*.59,i=e?Math.min(ar*.78,Math.max(ri-110,80)*2.35):ar*.83;Zy=-Math.atan2(t,i),Uo=Math.hypot(t,i)/10,qc.setSize(ar,ri,!1),Object.assign(Jh,{left:-ar/2,right:ar/2,top:ri/2,bottom:-ri/2}),Jh.updateProjectionMatrix(),ts()}new ResizeObserver(g0).observe(_i);function Qa(n,e=ar/2,t=ri*.485){let i=Math.max(1,Math.min(10,oi*n));ks=(ks-e+ar/2)*i/oi+e-ar/2,es=(es+t-ri*.485)*i/oi-t+ri*.485,oi=i,i===1&&(m0=ks=es=0),ts()}Ye("minus").onclick=()=>Qa(.8);Ye("plus").onclick=()=>Qa(1.25);Ye("reset").onclick=lr;Ye("blade").onclick=()=>nf(1.1,2.55);Ye("hilt").onclick=()=>{let n=Math.min(2.4,(ri-165)/Uo/3.38,ar/Uo/4.35);nf(-3.21,n),es=.39*Uo*n,ts()};Ye("seal").onclick=()=>nf(-4.7,Math.min(7,ri/Uo*.88));Ye("light").oninput=n=>{vh.value=n.target.value*.016,ts()};_i.onwheel=n=>{n.preventDefault(),Qa(Math.exp(-n.deltaY*.0016),n.offsetX,n.offsetY)};_i.ondblclick=n=>oi>1?lr():Qa(3,n.offsetX,n.offsetY);_i.onpointerdown=n=>{_i.setPointerCapture(n.pointerId),Za.set(n.pointerId,n)};_i.onlostpointercapture=n=>Za.delete(n.pointerId);_i.onpointermove=n=>{let e=Za.get(n.pointerId);if(!e)return;Za.set(n.pointerId,n);let t=n.clientX-e.clientX,i=n.clientY-e.clientY;if(Za.size===2){let r=[...Za.values()].find(o=>o!==n),s=o=>Math.max(1,Math.hypot(o.clientX-r.clientX,o.clientY-r.clientY));Qa(s(n)/s(e),(r.offsetX+n.offsetX)/2,(r.offsetY+n.offsetY)/2)}else oi>1&&!n.shiftKey?(ks+=t,es-=i):(Zc+=i*.014,jc+=t*.008);ts()};_i.onkeydown=n=>{n.key.startsWith("Arrow")&&(n.preventDefault(),jc+=n.key==="ArrowRight"?.15:n.key==="ArrowLeft"?-.15:0,Zc+=n.key==="ArrowUp"?.15:n.key==="ArrowDown"?-.15:0,ts())};var Ka;function Is(n=470){if(!Yn||Ye("shop").inert||!window.AudioContext)return;Ka??=new AudioContext;let e=Ka.createOscillator(),t=Ka.createGain();e.frequency.value=n,e.connect(t),t.connect(Ka.destination),t.gain.value=.05,t.gain.exponentialRampToValueAtTime(1e-4,Ka.currentTime+.7),e.start(),e.stop(Ka.currentTime+.71)}function Jy(){Ye("sound").setAttribute("aria-pressed",String(Yn)),Ye("sound").innerHTML='<svg width="18" height="18" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.6" fill="none"><path d="M3 9H7L12 4V20L7 15H3Z '+(Yn?"M15 8Q19 12 15 16M18 4Q26 12 18 20":"M16 9L22 15M22 9L16 15")+'"/></svg>'}Jy();Ye("sound").onclick=()=>{_0(),Jy(),Is()};var Xc=["Moonsteel","Midnight","River mist"],ST=["#697580,#f6fcff,#919fa8","#223241,#9aafcd,#364962","#817463,#efe8d5,#80796c"];function rf(n){return'<svg width="41" height="41" viewBox="0 0 100 100"><path fill="none" stroke="currentColor" stroke-width="4" d="M'+Ba[n].join(" L")+'"/></svg>'}function Qy(){return{signature:null,skill:0,silver:0,count:0,archive:[],finish:0,royal:!1}}var $e,Kc=!0;function TT(){try{let n=Bt.getItem(zo);if(n){let t=JSON.parse(n);return!t.version&&!Bt.getItem("makers-before-09")&&Bt.setItem("makers-before-09",n),t}let e=JSON.parse(Bt.getItem("makers-v1")||"[]").map(({m:t,f:i,initials:r})=>({m:t,f:i,initials:r||""}));if(e.length)return{...Qy(),archive:e}}catch{Kc=!1}}var jh=null;function x0(){let n=performance.now();jh!=null&&($e.playMs=($e.playMs??0)+n-jh),jh=document.hidden?null:n}function ja(){x0(),$e.shop?.shift&&(Ic($e),Dv($e),$e.shop.pending.some(n=>n.type===0)&&($e.firstSwordMs??=$e.playMs)),eb()}function eb(){$e.version=Fh;try{Bt.setItem(zo,JSON.stringify($e)),Kc=!0}catch{Kc=!1}}var Jr=()=>Cv($e.skill),v0=()=>xm($e),h0=n=>_o[n.m]+(n.initials?" \xB7 "+n.initials:"");function Ja(n){Ua(n.f,n.m,n.initials,n.wear??(Lt?.wear||0),n.parts||Lt?.parts,n.type??Lt?.type??0,pi(n)?n.finished.values:void 0),ts()}function sf(n,e=""){Yc.className=e,Yc.innerHTML=n,Fo.showModal()}Ye("close").onclick=()=>Fo.close();Ye("bench").onclick=()=>$c();Ye("bench").insertAdjacentHTML("afterend",'<button id="commissions" aria-haspopup="dialog">Commissions</button>');Ye("hint").textContent="RS \xB7 Rotate";Ye("bench").parentElement.append(Ye("help"));Ye("help").textContent="Menu";Ye("help").removeAttribute("aria-label");Ye("help").title="Menu (P)";Ye("help").onclick=()=>{document.pointerLockElement&&document.exitPointerLock(),sf(V1),W1(Fo,f0,n=>f0=n,()=>Yn)};function Qh(){let n=Jr(),e=sr[n+1];return`<button id="career"><span>${sr[n].name} \u203A</span><span>${$e.silver} silver</span></button>
 <div class="track"><div style="width:${e?100*($e.skill-sr[n].skill)/(e.skill-sr[n].skill):100}%"></div></div>
 <div class="by stats">${$e.skill} guild points \xB7 ${e?e.skill-$e.skill+" to "+e.name:"All marks unlocked"}</div>
 ${Kc?"":"<p>Storage unavailable. Progress lasts for this session only.</p>"}`}function tb(){sf("<small>GUILD REGISTER</small><h2>Mark progression</h2><p>"+$e.skill+" guild points \xB7 "+$e.count+" delivered \xB7 "+$e.silver+" silver</p>"+sr.map((n,e)=>`
 <div class="tier ${e>Jr()?"locked":""}"><div class="label">${n.name}<span>${n.skill} guild points \xB7 ${e?e+" letter"+(e>1?"s":""):"No letters"}</span></div>
 <div class="row">${n.marks.map(t=>rf(t)).join("")}</div></div>`).join("")+"<p>New briefs earn one point or two with the trial. Repeated work needs excellence after two deliveries. Read court requirements in the journal.</p>")}function ef(){Ye("career").onclick=tb}function Jc(){if(!Lt)return $c();if(!$e.signature)return y0();let n=v0(),e=Kr(n,{...Lt,f:$e.finish},ii.day);if(!$e.active||!e.accepted){si.innerHTML=Qh()+"<h1>"+Lt.name+"</h1>"+Da(Lt)+"<p>"+($e.active?e.verdict:"Accept a brief in the journal first.")+'</p><button class="primary" id="keepPiece">Keep in stock</button>',Ye("keepPiece").onclick=$c,ef(),Ja(Lt);return}si.innerHTML=Qh()+`<small>${Lt.quality.toUpperCase()} \xB7 COMMISSION &nbsp; ${String($e.count+1).padStart(2,"0")}</small><h1>${n.title}</h1>
 <p>\u201C${n.brief}\u201D</p><div class="by">\u2014 ${n.client}</div>
 ${Da(Lt)}
 ${e.mismatch?'<div class="by">'+e.mismatch+" No referral.</div>":""}
 <div class="label">Finish<span>${Xc[$e.finish]}</span></div><div class="row">${ST.map((t,i)=>`<button title="${Xc[i]}" aria-pressed="${i===$e.finish}" class="metal choice ${i===$e.finish?"selected":""}" style="background:linear-gradient(130deg,${t})"></button>`).join("")}</div>
 <div class="by">${e.checks.map(t=>t.key+" "+t.score).join(" \xB7 ")} \xB7 ${e.late?"Late \xB7 no premium":"+5 silver for "+Xc[n.finish]}</div>
 <button id="edit">${rf(Lt.m)}<span>${h0(Lt)}</span><span>Keep in stock \u203A</span></button>
 <button class="primary" id="deliver">Deliver \xB7 ${e.paid} silver</button>
 <button id="guildTrial" class="sub">Guild trial \xB7 +1 bonus guild point</button>`,ef(),si.querySelectorAll(".metal").forEach((t,i)=>t.onclick=()=>{$e.finish=i,Lt.f=i,ja(),Is(),Jc(),si.querySelectorAll(".metal")[i].focus()}),Ye("edit").onclick=$c,Ye("deliver").onclick=()=>nb(!1),Ye("guildTrial").onclick=ET,Ja({...Lt,f:$e.finish})}function y0(){Lt=null,b0(),lr();let n={...$e.signature||{m:16,initials:""}},e=Jr(),t=sr.slice(0,e+1).flatMap(r=>r.marks);si.innerHTML=Qh()+`<small>SMITH\u2019S SIGNATURE</small><h1>${$e.signature?"Change your mark":"Choose your mark"}</h1>
 <p>${$e.signature?"Your new mark will appear on future pieces. Your collection keeps its original seals.":"Every piece you deliver will carry this mark. You can change it as your skill grows."}</p>
 <div class="label">Symbol<span id="symbol"></span></div>
 <div class="marks ${e===0?"starter":""}">${t.map(r=>`<button title="${_o[r]}" class="choice">${rf(r)}</button>`).join("")}</div>
 ${e?`<label class="label">Initials \xB7 up to ${e}<input id="letters" maxlength="${e}" placeholder="${"ABC".slice(0,e)}" autocomplete="off"></label>`:'<div class="by bonus">Lettering unlocks at Journeyman \xB7 3 guild points</div>'}
 <button class="primary" id="sign">${$e.signature?"Update":"Set"} maker\u2019s mark</button>
 <button class="sub" id="cancel">${$e.signature?"Keep current mark":"View skill unlocks"}</button>`,ef();function i(){Ye("symbol").textContent=_o[n.m],si.querySelectorAll(".choice").forEach((r,s)=>{r.classList.toggle("selected",t[s]===n.m),r.setAttribute("aria-pressed",String(t[s]===n.m))}),Ja({...n,f:0,wear:Math.max(0,1-Je(ii)/28)})}si.querySelectorAll(".choice").forEach((r,s)=>r.onclick=()=>{n.m=t[s],Is(),i(),Ye("seal").click()}),e&&(Ye("letters").value=n.initials,Ye("letters").oninput=r=>{n.initials=r.target.value.toUpperCase().replace(/[^A-Z]/g,"").slice(0,e),r.target.value=n.initials,i(),Ye("seal").click()}),Ye("sign").onclick=()=>AT(n),Ye("cancel").onclick=$e.signature?()=>{lr(),Jc()}:tb,i()}Ye("library").onclick=()=>{let n=$e.archive;sf("<small>WORKSHOP ARCHIVE</small><h2>Collection</h2>"+(n.length?n.map((e,t)=>`<button class="entry">${rf(e.m)}<div>${e.title||"Prototype"} \xB7 #${n.length-t}<div class="by">${Xc[e.f]} \xB7 ${h0(e)}</div></div></button>`).join(""):"<p>Deliver your first commission to display it here.</p>"),"archive"),Yc.querySelectorAll(".entry").forEach((e,t)=>e.onclick=()=>{Fo.close(),Lt=null,b0(),lr();let i=n[t];Ja(i),si.innerHTML=`<small>COLLECTION \xB7 #${n.length-t}</small><h1>${i.title||"Prototype"}</h1><p>${i.client||"From your original workshop"}</p><div class="by">${i.quality||""}</div>${Da(i)}
 <div class="divider"></div><p>${Xc[i.f]} \xB7 ${h0(i)}</p>${i.paid?`<p>${i.paid} silver \xB7 +${i.gain} guild points${i.standing==null?"":`<br>+${i.trustGain} trust \xB7 +${i.standing} standing in ${i.regionId}${i.referral?" \xB7 Referral":""}`}</p>`:""}
 <button class="primary" id="back">Return to workshop</button>`,Jp(si,i,Fo,Yc,()=>Yn),Ye("back").onclick=Ye("bench").onclick})};function nb(n){let e=Jr(),t=v0();if(!$e.active||!Lt||!ii.items.includes(Lt)||!Kr($e.active,Lt,ii.day).accepted)return;let i=Nv($e,n,Lt);Object.assign($e,i),x0(),Lt.type===0&&($e.firstSwordDeliveryMs??=$e.playMs),Lt=null,ja(),Is(780);let r=i.archive[0];lr(),Ja(r),si.innerHTML=Qh()+`<small>COMMISSION DELIVERED</small><h1>${t.title}</h1><p>\u201C${r.verdict}${Tv(r.results?.grind)}\u201D</p><div class="by">\u2014 ${t.client}</div>
 <div class="divider"></div><p>+${r.paid} silver &nbsp; \xB7 &nbsp; +${r.gain} guild points<br>+${r.trustGain} trust \xB7 +${r.standing} standing in ${r.regionId}${r.referral?" \xB7 Referral":""}</p>
 ${e<Jr()?`<button class="promotion" id="upgrade">Promoted to ${sr[Jr()].name}<br><span>${sr[Jr()].marks.length} new symbols \xB7 ${Jr()} initial${Jr()>1?"s":""} \u203A</span></button>`:""}
 <button class="primary" id="back">Return to workshop \u2192</button>`,ef(),Ye("upgrade")&&(Ye("upgrade").onclick=y0),Ye("back").onclick=Jc,Jp(si,r,Fo,Yc,()=>Yn,"delivery")}function AT(n){let e=Ba[n.m],t=0;sf("<small>YOUR SIGNATURE</small><h2>"+_o[n.m]+'</h2><p>Trace the gold points in order, returning to the start. Drag or tap each point.</p><svg id="trace" viewBox="0 0 100 100"></svg><button class="primary" id="step"></button>');let i=Ye("trace");function r(){i.innerHTML='<circle cx="50" cy="50" r="48" stroke="#977443" fill="#101617"/><path stroke="#73634a" stroke-dasharray="2 2" fill="none" d="M'+e.join(" L")+'"/>'+(t?'<path stroke="#fbd489" stroke-width="2" fill="none" d="M'+e.slice(0,t).join(" L")+'"/>':"")+e.slice(0,-1).map(([a,l])=>'<circle cx="'+a+'" cy="'+l+'" r="1.5" fill="#b9a681"/>').join("")+'<circle cx="'+e[t][0]+'" cy="'+e[t][1]+'" r="5" fill="#f4c77d"/><text x="'+e[t][0]+'" y="'+(e[t][1]+2)+'" text-anchor="middle" fill="#101010" font-size="7">'+(t+1)+"</text>",Ye("step").textContent="Trace point "+(t+1)+" of "+e.length}function s(){if(Is(350+t*45),++t<e.length)return r();$e.signature={...n},ja(),Fo.close(),lr(),Qr.follow("mark","Your mark is ready")||Jc()}Ye("step").onclick=s,i.onpointerdown=a=>{i.setPointerCapture(a.pointerId),o(a)},i.onpointermove=a=>{a.buttons&&o(a)};function o(a){if(t>=e.length)return;let l=i.getBoundingClientRect(),[c,d]=e[t];Math.hypot((a.clientX-l.left)*100/l.width-c,(a.clientY-l.top)*100/l.height-d)<8&&s()}r()}function ET(){let n={...Lt,f:$e.finish};lr();let e=[n,{...n,m:(n.m+1)%_o.length},{...n,f:(n.f+1)%3}];for(let r=2;r;r--){let s=Math.floor(Math.random()*(r+1));[e[r],e[s]]=[e[s],e[r]]}si.innerHTML='<small>GUILD TRIAL</small><h1>Find your work</h1><p>Compare all three pieces. Look closely at the finish and your seal.</p><div class="row">'+["I","II","III"].map(r=>'<button class="choice">'+r+"</button>").join("")+'</div><p id="note" role="status"></p><button class="primary" id="pick">Identify & deliver</button><button class="sub" id="leave">Return to workshop</button>';let t=si.querySelectorAll(".choice"),i;t.forEach((r,s)=>r.onclick=()=>{i=s,t.forEach(o=>o.classList.toggle("selected",o===r)),Ja(e[s]),Ye("note").textContent=""}),Ye("leave").onclick=Ye("bench").onclick,t[0].click(),Ye("pick").onclick=()=>{if(e[i]!==n){Is(170),Ye("note").textContent="Look again. The "+(e[i].m===n.m?"finish":"mark")+" is different.";return}nb(!0)}}var ii,tf,Qr,Lt=null;function b0(){tf.close(),Ye("shop").hidden=!0,document.querySelector("main").hidden=!1,g0()}function $y(n){let e=Eo($e,n.commission?.orderId);e?.index!=null&&e!==$e.active&&(Co($e,e),ja()),Lt=n,$e.finish=n.f||0,b0(),lr(),Jc()}function $c(){tf.close(),Lt=null,Qr(!!ii.pending.length)}function Yy(n=Qy()){if($e=n,ii=$e.shop??=Q1(),qc=new Ea({canvas:_i,alpha:!0,antialias:!0}),qc.setPixelRatio(Math.min(devicePixelRatio,2)),sh(ii),($e.version??0)<14){$e.count>=8&&$e.skill>=15&&(ii.shift?.rep??0)>=20&&($e.legacyCourt=!0);for(let e of[...ii.pending,...ii.items])e.commission?.orderId?.startsWith("letter-")&&delete e.commission}tf=Kv($e,ja,e=>{jy=e.type,Ua(e.f||0,e.m??16,e.initials,e.wear||0,e.parts,e.type,pi(e)?e.finished.values:e.drawn),g0()},(e,t)=>Ux(qc,p0,e,t),$c,$y,Is,lr,(e,t)=>Qr.follow(e,t)),Qr=xy(Xy,$e,ii,ja,Is,$y,y0,v0,()=>Kc,()=>Yn,tf),window.addEventListener("pagehide",e=>{e.persisted||Qr.dispose()}),document.body.classList.add("inGame"),Qr(!!dr||!!ii.pending?.length||!$e.count&&Je(ii)<30)}function Ky(){jh=document.hidden?null:performance.now(),document.addEventListener("visibilitychange",x0)}var f0=1,u0=TT(),ib=history.state?.restoreCareer;if(ib){let{restoreCareer:n,...e}=history.state;history.replaceState(e,"")}dr||ib||new URLSearchParams(location.search).get("career")==="1"?(Yy(u0),Ky()):sx(u0,async n=>{Yy(n),await Qr.ready(),(!n||n!==u0)&&eb()},()=>{Ky(),Qr.listen()});sv(()=>Qr,MT,()=>f0);})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
