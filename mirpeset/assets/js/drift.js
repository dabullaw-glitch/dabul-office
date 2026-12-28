(()=>{var wg=Object.defineProperty;var Ag=(i,t)=>{for(var e in t)wg(i,e,{get:t[e],enumerable:!0})};var kp=0,nf=1,Gp=2;var fr=1,Vp=2,fo=3,Zi=0,Fn=1,Qe=2,dr=0,po=1,dn=2,sf=3,rf=4,Hp=5;var pr=100,Xp=101,Wp=102,qp=103,Yp=104,Zp=200,Jp=201,$p=202,Kp=203,of=204,af=205,jp=206,Qp=207,tm=208,em=209,nm=210,im=211,sm=212,rm=213,om=214,Jl=0,$l=1,Kl=2,Zr=3,jl=4,Ql=5,tc=6,ec=7,Dc=0,am=1,lm=2,xi=0,lf=1,cf=2,hf=3,uf=4,Ia=5,ff=6,df=7;var pf=300,ds=301,Ns=302,mr=303,Pa=304,Hi=1e3,Gi=1001,nc=1002,Ze=1003,Nc=1004;var mf=1005;var Nn=1006,cm=1007;var gr=1008;var qn=1009,gf=1010,xf=1011,mo=1012,Uc=1013,Li=1014,On=1015,Yn=1016,Fc=1017,Oc=1018,xr=1020,_f=35902,vf=35899,yf=1021,Mf=1022,Bn=1023,Xi=1026,Ji=1027,Bc=1028,zc=1029,Us=1030,kc=1031;var Gc=1033,La=33776,Da=33777,Na=33778,Ua=33779,Vc=35840,Hc=35841,Xc=35842,Wc=35843,qc=36196,Yc=37492,Zc=37496,Jc=37488,$c=37489,Fa=37490,Kc=37491,jc=37808,Qc=37809,th=37810,eh=37811,nh=37812,ih=37813,sh=37814,rh=37815,oh=37816,ah=37817,lh=37818,ch=37819,hh=37820,uh=37821,fh=36492,dh=36494,ph=36495,mh=36283,gh=36284,Oa=36285,xh=36286;var Qo=2300,ic=2301,Yl=2302,Xu=2303,Wu=2400,qu=2401,Yu=2402;var hm=3200;var Ba=0,um=1,ps="",Mn="srgb",ta="srgb-linear",ea="linear",Ce="srgb";var Zl=7680;var fm=519,dm=512,pm=513,mm=514,bf=515,gm=516,xm=517,Sf=518,wf=519,Af=35044,go=35048;var Tf="300 es",fi=2e3,Jr=2001;function Tg(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var Eg={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Eg.Float16Array=Float16Array);function Cg(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function na(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function _m(){let i=na("canvas");return i.style.display="block",i}var Kd={},$r=null;function ia(...i){let t="THREE."+i.shift();$r?$r("log",t,...i):console.log(t,...i)}function vm(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Kt(...i){i=vm(i);let t="THREE."+i.shift();if($r)$r("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function $t(...i){i=vm(i);let t="THREE."+i.shift();if($r)$r("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function di(...i){let t=i.join(" ");t in Kd||(Kd[t]=!0,Kt(...i))}function ym(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Mm={[Jl]:Jl,[Kl]:tc,[jl]:jl,[Zr]:Ql,[$l]:$l,[tc]:Kl,[ec]:ec,[Ql]:Zr},Wi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},En=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var mu=Math.PI/180,sc=180/Math.PI;function Fs(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(En[i&255]+En[i>>8&255]+En[i>>16&255]+En[i>>24&255]+"-"+En[t&255]+En[t>>8&255]+"-"+En[t>>16&15|64]+En[t>>24&255]+"-"+En[e&63|128]+En[e>>8&255]+"-"+En[e>>16&255]+En[e>>24&255]+En[n&255]+En[n>>8&255]+En[n>>16&255]+En[n>>24&255]).toLowerCase()}function de(i,t,e){return Math.max(t,Math.min(e,i))}function Rg(i,t){return(i%t+t)%t}function gu(i,t,e){return(1-e)*i+e*t}function _h(i){return Math.pow(2,Math.floor(Math.log2(i)))}function vh(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function bm(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=vh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Sm(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=vh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Lf=class Lf{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=de(this.x,t.x,e.x),this.y=de(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=de(this.x,t,e),this.y=de(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(de(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(de(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Lf.prototype.isVector2=!0;var ht=Lf,ii=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],f=r[o+0],p=r[o+1],d=r[o+2],x=r[o+3];if(u!==x||l!==f||c!==p||h!==d){let m=l*f+c*p+h*d+u*x;m<0&&(f=-f,p=-p,d=-d,x=-x,m=-m);let g=1-a;if(m<.9995){let v=Math.acos(m),S=Math.sin(v);g=Math.sin(g*v)/S,a=Math.sin(a*v)/S,l=l*g+f*a,c=c*g+p*a,h=h*g+d*a,u=u*g+x*a}else{l=l*g+f*a,c=c*g+p*a,h=h*g+d*a,u=u*g+x*a;let v=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=v,c*=v,h*=v,u*=v}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[o],f=r[o+1],p=r[o+2],d=r[o+3];return t[e]=a*d+h*u+l*p-c*f,t[e+1]=l*d+h*f+c*u-a*p,t[e+2]=c*d+h*p+a*f-l*u,t[e+3]=h*d-a*u-l*f-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),u=a(r/2),f=l(n/2),p=l(s/2),d=l(r/2);switch(o){case"XYZ":this._x=f*h*u+c*p*d,this._y=c*p*u-f*h*d,this._z=c*h*d+f*p*u,this._w=c*h*u-f*p*d;break;case"YXZ":this._x=f*h*u+c*p*d,this._y=c*p*u-f*h*d,this._z=c*h*d-f*p*u,this._w=c*h*u+f*p*d;break;case"ZXY":this._x=f*h*u-c*p*d,this._y=c*p*u+f*h*d,this._z=c*h*d+f*p*u,this._w=c*h*u-f*p*d;break;case"ZYX":this._x=f*h*u-c*p*d,this._y=c*p*u+f*h*d,this._z=c*h*d-f*p*u,this._w=c*h*u+f*p*d;break;case"YZX":this._x=f*h*u+c*p*d,this._y=c*p*u+f*h*d,this._z=c*h*d-f*p*u,this._w=c*h*u-f*p*d;break;case"XZY":this._x=f*h*u-c*p*d,this._y=c*p*u-f*h*d,this._z=c*h*d+f*p*u,this._w=c*h*u+f*p*d;break;default:Kt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=n+a+u;if(f>0){let p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(o-s)*p}else if(n>a&&n>u){let p=2*Math.sqrt(1+n-a-u);this._w=(h-l)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+c)/p}else if(a>u){let p=2*Math.sqrt(1+a-n-u);this._w=(r-c)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+u-n-a);this._w=(o-s)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(de(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Df=class Df{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(jd.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(jd.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),h=2*(a*e-r*s),u=2*(r*n-o*e);return this.x=e+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=de(this.x,t.x,e.x),this.y=de(this.y,t.y,e.y),this.z=de(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=de(this.x,t,e),this.y=de(this.y,t,e),this.z=de(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(de(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return xu.copy(this).projectOnVector(t),this.sub(xu)}reflect(t){return this.sub(xu.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(de(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Df.prototype.isVector3=!0;var k=Df,xu=new k,jd=new ii,Nf=class Nf{constructor(t,e,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],p=n[5],d=n[8],x=s[0],m=s[3],g=s[6],v=s[1],S=s[4],y=s[7],b=s[2],M=s[5],_=s[8];return r[0]=o*x+a*v+l*b,r[3]=o*m+a*S+l*M,r[6]=o*g+a*y+l*_,r[1]=c*x+h*v+u*b,r[4]=c*m+h*S+u*M,r[7]=c*g+h*y+u*_,r[2]=f*x+p*v+d*b,r[5]=f*m+p*S+d*M,r[8]=f*g+p*y+d*_,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,f=a*l-h*r,p=c*r-o*l,d=e*u+n*f+s*p;if(d===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/d;return t[0]=u*x,t[1]=(s*c-h*n)*x,t[2]=(a*n-s*o)*x,t[3]=f*x,t[4]=(h*e-s*l)*x,t[5]=(s*r-a*e)*x,t[6]=p*x,t[7]=(n*l-c*e)*x,t[8]=(o*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return di("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(_u.makeScale(t,e)),this}rotate(t){return di("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(_u.makeRotation(-t)),this}translate(t,e){return di("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(_u.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Nf.prototype.isMatrix3=!0;var re=Nf,_u=new re,Qd=new re().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),tp=new re().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Ig(){let i={enabled:!0,workingColorSpace:ta,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Ce&&(s.r=ls(s.r),s.g=ls(s.g),s.b=ls(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Ce&&(s.r=Yr(s.r),s.g=Yr(s.g),s.b=Yr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ps?ea:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ta]:{primaries:t,whitePoint:n,transfer:ea,toXYZ:Qd,fromXYZ:tp,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Mn},outputColorSpaceConfig:{drawingBufferColorSpace:Mn}},[Mn]:{primaries:t,whitePoint:n,transfer:Ce,toXYZ:Qd,fromXYZ:tp,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Mn}}}),i}var ye=Ig();function ls(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Yr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Rr,rc=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Rr===void 0&&(Rr=na("canvas")),Rr.width=t.width,Rr.height=t.height;let s=Rr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Rr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=na("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ls(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ls(e[n]/255)*255):e[n]=ls(e[n]);return{data:e,width:t.width,height:t.height}}else return Kt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Pg=0,Kr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Pg++}),this.uuid=Fs(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(vu(s[o].image)):r.push(vu(s[o]))}else r=vu(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function vu(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?rc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Kt("Texture: Unable to serialize Texture."),{})}var Lg=0,yu=new k,Un=class i extends Wi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Gi,s=Gi,r=Nn,o=gr,a=Bn,l=qn,c=i.DEFAULT_ANISOTROPY,h=ps){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Lg++}),this.uuid=Fs(),this.name="",this.source=new Kr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ht(0,0),this.repeat=new ht(1,1),this.center=new ht(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new re,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(yu).x}get height(){return this.source.getSize(yu).y}get depth(){return this.source.getSize(yu).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Kt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Kt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==pf)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Hi:t.x=t.x-Math.floor(t.x);break;case Gi:t.x=t.x<0?0:1;break;case nc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Hi:t.y=t.y-Math.floor(t.y);break;case Gi:t.y=t.y<0?0:1;break;case nc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Un.DEFAULT_IMAGE=null;Un.DEFAULT_MAPPING=pf;Un.DEFAULT_ANISOTROPY=1;var Uf=class Uf{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=de(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],p=l[5],d=l[9],x=l[2],m=l[6],g=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(d-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(d+m)<.1&&Math.abs(c+p+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let S=(c+1)/2,y=(p+1)/2,b=(g+1)/2,M=(h+f)/4,_=(u+x)/4,w=(d+m)/4;return S>y&&S>b?S<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(S),s=M/n,r=_/n):y>b?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=M/s,r=w/s):b<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(b),n=_/r,s=w/r),this.set(n,s,r,e),this}let v=Math.sqrt((m-d)*(m-d)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(v)<.001&&(v=1),this.x=(m-d)/v,this.y=(u-x)/v,this.z=(f-h)/v,this.w=Math.acos((c+p+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=de(this.x,t.x,e.x),this.y=de(this.y,t.y,e.y),this.z=de(this.z,t.z,e.z),this.w=de(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=de(this.x,t,e),this.y=de(this.y,t,e),this.z=de(this.z,t,e),this.w=de(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(de(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Uf.prototype.isVector4=!0;var Ue=Uf,oc=class extends Wi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Nn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Ue(0,0,t,e),this.scissorTest=!1,this.viewport=new Ue(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Un({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Nn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=t,l.height=e,l.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Kr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},In=class extends oc{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},sa=class extends Un{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ze,this.minFilter=Ze,this.wrapR=Gi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var ac=class extends Un{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ze,this.minFilter=Ze,this.wrapR=Gi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Lc=class Lc{constructor(t,e,n,s,r,o,a,l,c,h,u,f,p,d,x,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,h,u,f,p,d,x,m)}set(t,e,n,s,r,o,a,l,c,h,u,f,p,d,x,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=s,g[1]=r,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=h,g[10]=u,g[14]=f,g[3]=p,g[7]=d,g[11]=x,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Lc().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Ir.setFromMatrixColumn(t,0).length(),r=1/Ir.setFromMatrixColumn(t,1).length(),o=1/Ir.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=o*h,p=o*u,d=a*h,x=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=p+d*c,e[5]=f-x*c,e[9]=-a*l,e[2]=x-f*c,e[6]=d+p*c,e[10]=o*l}else if(t.order==="YXZ"){let f=l*h,p=l*u,d=c*h,x=c*u;e[0]=f+x*a,e[4]=d*a-p,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=p*a-d,e[6]=x+f*a,e[10]=o*l}else if(t.order==="ZXY"){let f=l*h,p=l*u,d=c*h,x=c*u;e[0]=f-x*a,e[4]=-o*u,e[8]=d+p*a,e[1]=p+d*a,e[5]=o*h,e[9]=x-f*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let f=o*h,p=o*u,d=a*h,x=a*u;e[0]=l*h,e[4]=d*c-p,e[8]=f*c+x,e[1]=l*u,e[5]=x*c+f,e[9]=p*c-d,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let f=o*l,p=o*c,d=a*l,x=a*c;e[0]=l*h,e[4]=x-f*u,e[8]=d*u+p,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=p*u+d,e[10]=f-x*u}else if(t.order==="XZY"){let f=o*l,p=o*c,d=a*l,x=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+x,e[5]=o*h,e[9]=p*u-d,e[2]=d*u-p,e[6]=a*h,e[10]=x*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Dg,t,Ng)}lookAt(t,e,n){let s=this.elements;return ei.subVectors(t,e),ei.lengthSq()===0&&(ei.z=1),ei.normalize(),Ss.crossVectors(n,ei),Ss.lengthSq()===0&&(Math.abs(n.z)===1?ei.x+=1e-4:ei.z+=1e-4,ei.normalize(),Ss.crossVectors(n,ei)),Ss.normalize(),fl.crossVectors(ei,Ss),s[0]=Ss.x,s[4]=fl.x,s[8]=ei.x,s[1]=Ss.y,s[5]=fl.y,s[9]=ei.y,s[2]=Ss.z,s[6]=fl.z,s[10]=ei.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],p=n[13],d=n[2],x=n[6],m=n[10],g=n[14],v=n[3],S=n[7],y=n[11],b=n[15],M=s[0],_=s[4],w=s[8],I=s[12],A=s[1],D=s[5],N=s[9],C=s[13],P=s[2],B=s[6],V=s[10],R=s[14],G=s[3],U=s[7],q=s[11],O=s[15];return r[0]=o*M+a*A+l*P+c*G,r[4]=o*_+a*D+l*B+c*U,r[8]=o*w+a*N+l*V+c*q,r[12]=o*I+a*C+l*R+c*O,r[1]=h*M+u*A+f*P+p*G,r[5]=h*_+u*D+f*B+p*U,r[9]=h*w+u*N+f*V+p*q,r[13]=h*I+u*C+f*R+p*O,r[2]=d*M+x*A+m*P+g*G,r[6]=d*_+x*D+m*B+g*U,r[10]=d*w+x*N+m*V+g*q,r[14]=d*I+x*C+m*R+g*O,r[3]=v*M+S*A+y*P+b*G,r[7]=v*_+S*D+y*B+b*U,r[11]=v*w+S*N+y*V+b*q,r[15]=v*I+S*C+y*R+b*O,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],p=t[14],d=t[3],x=t[7],m=t[11],g=t[15],v=l*p-c*f,S=a*p-c*u,y=a*f-l*u,b=o*p-c*h,M=o*f-l*h,_=o*u-a*h;return e*(x*v-m*S+g*y)-n*(d*v-m*b+g*M)+s*(d*S-x*b+g*_)-r*(d*y-x*M+m*_)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],h=t[10];return e*(o*h-a*c)-n*(r*h-a*l)+s*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],p=t[11],d=t[12],x=t[13],m=t[14],g=t[15],v=e*a-n*o,S=e*l-s*o,y=e*c-r*o,b=n*l-s*a,M=n*c-r*a,_=s*c-r*l,w=h*x-u*d,I=h*m-f*d,A=h*g-p*d,D=u*m-f*x,N=u*g-p*x,C=f*g-p*m,P=v*C-S*N+y*D+b*A-M*I+_*w;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let B=1/P;return t[0]=(a*C-l*N+c*D)*B,t[1]=(s*N-n*C-r*D)*B,t[2]=(x*_-m*M+g*b)*B,t[3]=(f*M-u*_-p*b)*B,t[4]=(l*A-o*C-c*I)*B,t[5]=(e*C-s*A+r*I)*B,t[6]=(m*y-d*_-g*S)*B,t[7]=(h*_-f*y+p*S)*B,t[8]=(o*N-a*A+c*w)*B,t[9]=(n*A-e*N-r*w)*B,t[10]=(d*M-x*y+g*v)*B,t[11]=(u*y-h*M-p*v)*B,t[12]=(a*I-o*D-l*w)*B,t[13]=(e*D-n*I+s*w)*B,t[14]=(x*S-d*b-m*v)*B,t[15]=(h*b-u*S+f*v)*B,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,f=r*c,p=r*h,d=r*u,x=o*h,m=o*u,g=a*u,v=l*c,S=l*h,y=l*u,b=n.x,M=n.y,_=n.z;return s[0]=(1-(x+g))*b,s[1]=(p+y)*b,s[2]=(d-S)*b,s[3]=0,s[4]=(p-y)*M,s[5]=(1-(f+g))*M,s[6]=(m+v)*M,s[7]=0,s[8]=(d+S)*_,s[9]=(m-v)*_,s[10]=(1-(f+x))*_,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=Ir.set(s[0],s[1],s[2]).length(),a=Ir.set(s[4],s[5],s[6]).length(),l=Ir.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Si.copy(this);let c=1/o,h=1/a,u=1/l;return Si.elements[0]*=c,Si.elements[1]*=c,Si.elements[2]*=c,Si.elements[4]*=h,Si.elements[5]*=h,Si.elements[6]*=h,Si.elements[8]*=u,Si.elements[9]*=u,Si.elements[10]*=u,e.setFromRotationMatrix(Si),n.x=o,n.y=a,n.z=l,this}makePerspective(t,e,n,s,r,o,a=fi,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(n-s),f=(e+t)/(e-t),p=(n+s)/(n-s),d,x;if(l)d=r/(o-r),x=o*r/(o-r);else if(a===fi)d=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===Jr)d=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=fi,l=!1){let c=this.elements,h=2/(e-t),u=2/(n-s),f=-(e+t)/(e-t),p=-(n+s)/(n-s),d,x;if(l)d=1/(o-r),x=o/(o-r);else if(a===fi)d=-2/(o-r),x=-(o+r)/(o-r);else if(a===Jr)d=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=d,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};Lc.prototype.isMatrix4=!0;var be=Lc,Ir=new k,Si=new be,Dg=new k(0,0,0),Ng=new k(1,1,1),Ss=new k,fl=new k,ei=new k,ep=new be,np=new ii,pi=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(de(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-de(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(de(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-de(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(de(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-de(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:Kt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return ep.makeRotationFromQuaternion(t),this.setFromRotationMatrix(ep,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return np.setFromEuler(this),this.setFromQuaternion(np,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};pi.DEFAULT_ORDER="XYZ";var ra=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Ug=0,ip=new k,Pr=new ii,is=new be,dl=new k,ko=new k,Fg=new k,Og=new ii,sp=new k(1,0,0),rp=new k(0,1,0),op=new k(0,0,1),ap={type:"added"},Bg={type:"removed"},Lr={type:"childadded",child:null},Mu={type:"childremoved",child:null},bu=!0,Su=!0,un=class i extends Wi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ug++}),this.uuid=Fs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new k,e=new pi,n=new ii,s=new k(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new be},normalMatrix:{value:new re}}),this.matrix=new be,this.matrixWorld=new be,this.matrixAutoUpdate=bu,this.matrixWorldAutoUpdate=Su,this.matrixWorldNeedsUpdate=!1,this.layers=new ra,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Pr.setFromAxisAngle(t,e),this.quaternion.multiply(Pr),this}rotateOnWorldAxis(t,e){return Pr.setFromAxisAngle(t,e),this.quaternion.premultiply(Pr),this}rotateX(t){return this.rotateOnAxis(sp,t)}rotateY(t){return this.rotateOnAxis(rp,t)}rotateZ(t){return this.rotateOnAxis(op,t)}translateOnAxis(t,e){return ip.copy(t).applyQuaternion(this.quaternion),this.position.add(ip.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(sp,t)}translateY(t){return this.translateOnAxis(rp,t)}translateZ(t){return this.translateOnAxis(op,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(is.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?dl.copy(t):dl.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),ko.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?is.lookAt(ko,dl,this.up):is.lookAt(dl,ko,this.up),this.quaternion.setFromRotationMatrix(is),s&&(is.extractRotation(s.matrixWorld),Pr.setFromRotationMatrix(is),this.quaternion.premultiply(Pr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?($t("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(ap),Lr.child=t,this.dispatchEvent(Lr),Lr.child=null):$t("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Bg),Mu.child=t,this.dispatchEvent(Mu),Mu.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),is.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),is.multiply(t.parent.matrixWorld)),t.applyMatrix4(is),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(ap),Lr.child=t,this.dispatchEvent(Lr),Lr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ko,t,Fg),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ko,Og,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),p=o(t.animations),d=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),p.length>0&&(n.animations=p),d.length>0&&(n.nodes=d)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return di('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),bu}static set DEFAULT_MATRIX_AUTO_UPDATE(t){di('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),bu=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return di('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Su}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){di('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Su=t}};un.DEFAULT_UP=new k(0,1,0);var je=class extends un{constructor(){super(),this.isGroup=!0,this.type="Group"}},zg={type:"move"},jr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new je,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new je,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new je,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,n),g=this._getHandJoint(c,x);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),p=.02,d=.005;c.inputState.pinching&&f>p+d?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=p-d&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(zg)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new je;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},wm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},wi={h:0,s:0,l:0},tr={h:0,s:0,l:0};function wu(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Bt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Mn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ye.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=ye.workingColorSpace){return this.r=t,this.g=e,this.b=n,ye.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=ye.workingColorSpace){if(t=Rg(t,1),e=de(e,0,1),n=de(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=wu(o,r,t+1/3),this.g=wu(o,r,t),this.b=wu(o,r,t-1/3)}return ye.colorSpaceToWorking(this,s),this}setStyle(t,e=Mn){function n(r){r!==void 0&&parseFloat(r)<1&&Kt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Kt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);Kt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Mn){let n=wm[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Kt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ls(t.r),this.g=ls(t.g),this.b=ls(t.b),this}copyLinearToSRGB(t){return this.r=Yr(t.r),this.g=Yr(t.g),this.b=Yr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Mn){return ye.workingToColorSpace(Cn.copy(this),t),Math.round(de(Cn.r*255,0,255))*65536+Math.round(de(Cn.g*255,0,255))*256+Math.round(de(Cn.b*255,0,255))}getHexString(t=Mn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ye.workingColorSpace){ye.workingToColorSpace(Cn.copy(this),e);let n=Cn.r,s=Cn.g,r=Cn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ye.workingColorSpace){return ye.workingToColorSpace(Cn.copy(this),e),t.r=Cn.r,t.g=Cn.g,t.b=Cn.b,t}getStyle(t=Mn){ye.workingToColorSpace(Cn.copy(this),t);let e=Cn.r,n=Cn.g,s=Cn.b;return t!==Mn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(wi),this.setHSL(wi.h+t,wi.s+e,wi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(wi),t.getHSL(tr),wi.s===0&&(wi.h=tr.h),tr.s===0&&(tr.h=wi.h);let n=gu(wi.h,tr.h,e),s=gu(wi.s,tr.s,e),r=gu(wi.l,tr.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Cn=new Bt;Bt.NAMES=wm;var oa=class i{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Bt(t),this.density=e}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}},aa=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Bt(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},rr=class extends un{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new pi,this.environmentIntensity=1,this.environmentRotation=new pi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Ai=new k,ss=new k,Au=new k,rs=new k,Dr=new k,Nr=new k,lp=new k,Tu=new k,Eu=new k,Cu=new k,Ru=new Ue,Iu=new Ue,Pu=new Ue,Qr=class i{constructor(t=new k,e=new k,n=new k){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Ai.subVectors(t,e),s.cross(Ai);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Ai.subVectors(s,e),ss.subVectors(n,e),Au.subVectors(t,e);let o=Ai.dot(Ai),a=Ai.dot(ss),l=Ai.dot(Au),c=ss.dot(ss),h=ss.dot(Au),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,p=(c*l-a*h)*f,d=(o*h-a*l)*f;return r.set(1-p-d,d,p)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,rs)===null?!1:rs.x>=0&&rs.y>=0&&rs.x+rs.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,rs)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,rs.x),l.addScaledVector(o,rs.y),l.addScaledVector(a,rs.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return Ru.setScalar(0),Iu.setScalar(0),Pu.setScalar(0),Ru.fromBufferAttribute(t,e),Iu.fromBufferAttribute(t,n),Pu.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Ru,r.x),o.addScaledVector(Iu,r.y),o.addScaledVector(Pu,r.z),o}static isFrontFacing(t,e,n,s){return Ai.subVectors(n,e),ss.subVectors(t,e),Ai.cross(ss).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ai.subVectors(this.c,this.b),ss.subVectors(this.a,this.b),Ai.cross(ss).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;Dr.subVectors(s,n),Nr.subVectors(r,n),Tu.subVectors(t,n);let l=Dr.dot(Tu),c=Nr.dot(Tu);if(l<=0&&c<=0)return e.copy(n);Eu.subVectors(t,s);let h=Dr.dot(Eu),u=Nr.dot(Eu);if(h>=0&&u<=h)return e.copy(s);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),e.copy(n).addScaledVector(Dr,o);Cu.subVectors(t,r);let p=Dr.dot(Cu),d=Nr.dot(Cu);if(d>=0&&p<=d)return e.copy(r);let x=p*c-l*d;if(x<=0&&c>=0&&d<=0)return a=c/(c-d),e.copy(n).addScaledVector(Nr,a);let m=h*d-p*u;if(m<=0&&u-h>=0&&p-d>=0)return lp.subVectors(r,s),a=(u-h)/(u-h+(p-d)),e.copy(s).addScaledVector(lp,a);let g=1/(m+x+f);return o=x*g,a=f*g,e.copy(n).addScaledVector(Dr,o).addScaledVector(Nr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},qi=class{constructor(t=new k(1/0,1/0,1/0),e=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Ti.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Ti.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Ti.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Ti):Ti.fromBufferAttribute(r,o),Ti.applyMatrix4(t.matrixWorld),this.expandByPoint(Ti);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),pl.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),pl.copy(n.boundingBox)),pl.applyMatrix4(t.matrixWorld),this.union(pl)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Ti),Ti.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Go),ml.subVectors(this.max,Go),Ur.subVectors(t.a,Go),Fr.subVectors(t.b,Go),Or.subVectors(t.c,Go),!Lu(kg,Ur,Fr,Or,ml)))return!1;ws.subVectors(Fr,Ur),As.subVectors(Or,Fr),er.subVectors(Ur,Or);let e=[0,-ws.z,ws.y,0,-As.z,As.y,0,-er.z,er.y,ws.z,0,-ws.x,As.z,0,-As.x,er.z,0,-er.x,-ws.y,ws.x,0,-As.y,As.x,0,-er.y,er.x,0];return Lu(e,Ur,Fr,Or,ml)?(gl.crossVectors(ws,As),e=[gl.x,gl.y,gl.z],Lu(e,Ur,Fr,Or,ml)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ti).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ti).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(os[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),os[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),os[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),os[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),os[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),os[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),os[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),os[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(os),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},os=[new k,new k,new k,new k,new k,new k,new k,new k],Ti=new k,pl=new qi,Ur=new k,Fr=new k,Or=new k,ws=new k,As=new k,er=new k,Go=new k,ml=new k,gl=new k,nr=new k,kg=[1,0,0,0,1,0,0,0,1];function Lu(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){nr.fromArray(i,r);let a=s.x*Math.abs(nr.x)+s.y*Math.abs(nr.y)+s.z*Math.abs(nr.z),l=t.dot(nr),c=e.dot(nr),h=n.dot(nr);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var an=new k,xl=new ht,Gg=0,Ye=class extends Wi{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Gg++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Af,this.updateRanges=[],this.gpuType=On,this.version=0,this._normalizationScale=t!==void 0?vh(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)xl.fromBufferAttribute(this,e),xl.applyMatrix3(t),this.setXY(e,xl.x,xl.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)an.fromBufferAttribute(this,e),an.applyMatrix3(t),this.setXYZ(e,an.x,an.y,an.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)an.fromBufferAttribute(this,e),an.applyMatrix4(t),this.setXYZ(e,an.x,an.y,an.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)an.fromBufferAttribute(this,e),an.applyNormalMatrix(t),this.setXYZ(e,an.x,an.y,an.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)an.fromBufferAttribute(this,e),an.transformDirection(t),this.setXYZ(e,an.x,an.y,an.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):bm(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Sm(t,this.array)}};var to=class extends Ye{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var eo=class extends Ye{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Mt=class extends Ye{constructor(t,e,n){super(new Float32Array(t),e,n)}},Vg=new qi,Vo=new k,Du=new k,Yi=class{constructor(t=new k,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Vg.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Vo.subVectors(t,this.center);let e=Vo.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Vo,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Du.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Vo.copy(t.center).add(Du)),this.expandByPoint(Vo.copy(t.center).sub(Du))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Hg=0,ui=new be,Nu=new un,Br=new k,ni=new qi,Ho=new qi,zi=new k,_l=new k,vl=new k,ee=class i extends Wi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Hg++}),this.uuid=Fs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Tg(t)?eo:to)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new re().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return ui.makeRotationFromQuaternion(t),this.applyMatrix4(ui),this}rotateX(t){return ui.makeRotationX(t),this.applyMatrix4(ui),this}rotateY(t){return ui.makeRotationY(t),this.applyMatrix4(ui),this}rotateZ(t){return ui.makeRotationZ(t),this.applyMatrix4(ui),this}translate(t,e,n){return ui.makeTranslation(t,e,n),this.applyMatrix4(ui),this}scale(t,e,n){return ui.makeScale(t,e,n),this.applyMatrix4(ui),this}lookAt(t){return Nu.lookAt(t),Nu.updateMatrix(),this.applyMatrix4(Nu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Br).negate(),this.translate(Br.x,Br.y,Br.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Mt(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Kt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new qi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){$t("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];ni.setFromBufferAttribute(r),this.morphTargetsRelative?(_l.addVectors(this.boundingBox.min,ni.min),vl.addVectors(this.boundingBox.max,ni.max),this.boundingBox.expandByPoint(_l),this.boundingBox.expandByPoint(vl)):(this.boundingBox.expandByPoint(ni.min),this.boundingBox.expandByPoint(ni.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&$t('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Yi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){$t("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(t){let n=this.boundingSphere.center;if(ni.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Ho.setFromBufferAttribute(a),this.morphTargetsRelative?(_l.addVectors(ni.min,Ho.min),vl.addVectors(ni.max,Ho.max),ni.expandByPoint(_l),ni.expandByPoint(vl)):(ni.expandByPoint(Ho.min),ni.expandByPoint(Ho.max))}ni.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)zi.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(zi));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)zi.fromBufferAttribute(a,c),l&&(Br.fromBufferAttribute(t,c),zi.add(Br)),s=Math.max(s,n.distanceToSquared(zi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&$t('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){$t("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Ye(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let I=0;I<n.count;I++)a[I]=new k,l[I]=new k;let h=new k,u=new k,f=new k,p=new ht,d=new ht,x=new ht,m=new k,g=new k;function v(I,A,D){c[I]=c[A]=c[D]=1,h.fromBufferAttribute(n,I),u.fromBufferAttribute(n,A),f.fromBufferAttribute(n,D),p.fromBufferAttribute(r,I),d.fromBufferAttribute(r,A),x.fromBufferAttribute(r,D),u.sub(h),f.sub(h),d.sub(p),x.sub(p);let N=1/(d.x*x.y-x.x*d.y);isFinite(N)&&(m.copy(u).multiplyScalar(x.y).addScaledVector(f,-d.y).multiplyScalar(N),g.copy(f).multiplyScalar(d.x).addScaledVector(u,-x.x).multiplyScalar(N),a[I].add(m),a[A].add(m),a[D].add(m),l[I].add(g),l[A].add(g),l[D].add(g))}let S=this.groups;S.length===0&&(S=[{start:0,count:t.count}]);for(let I=0,A=S.length;I<A;++I){let D=S[I],N=D.start,C=D.count;for(let P=N,B=Math.min(t.count,N+C);P<B;P+=3)v(t.getX(P+0),t.getX(P+1),t.getX(P+2))}let y=new k,b=new k,M=new k,_=new k;function w(I){M.fromBufferAttribute(s,I),_.copy(M);let A=a[I];y.copy(A),y.sub(M.multiplyScalar(M.dot(A))).normalize(),y.lengthSq()===0&&(Math.abs(_.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(_,y).normalize()),b.crossVectors(_,A);let N=b.dot(l[I])<0?-1:1;o.setXYZW(I,y.x,y.y,y.z,N)}for(let I=0,A=n.count;I<A;++I)c[I]&&w(I);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Ye(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,p=n.count;f<p;f++)n.setXYZ(f,0,0,0);let s=new k,r=new k,o=new k,a=new k,l=new k,c=new k,h=new k,u=new k;if(t)for(let f=0,p=t.count;f<p;f+=3){let d=t.getX(f+0),x=t.getX(f+1),m=t.getX(f+2);s.fromBufferAttribute(e,d),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,d),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(d,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,p=e.count;f<p;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)zi.fromBufferAttribute(t,e),zi.normalize(),t.setXYZ(e,zi.x,zi.y,zi.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h),p=0,d=0;for(let x=0,m=l.length;x<m;x++){a.isInterleavedBufferAttribute?p=l[x]*a.data.stride+a.offset:p=l[x]*h;for(let g=0;g<h;g++)f[d++]=c[p++]}return new Ye(f,h,u)}if(this.index===null)return Kt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let f=c[h],p=t(f,n);l.push(p)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let p=c[u];h.push(p.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,p=u.length;f<p;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},la=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Af,this.updateRanges=[],this.version=0,this.uuid=Fs()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=cp(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=cp(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function cp(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Fs()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var Dn=new k,no=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?vh(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Dn.fromBufferAttribute(this,e),Dn.applyMatrix4(t),this.setXYZ(e,Dn.x,Dn.y,Dn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Dn.fromBufferAttribute(this,e),Dn.applyNormalMatrix(t),this.setXYZ(e,Dn.x,Dn.y,Dn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Dn.fromBufferAttribute(this,e),Dn.transformDirection(t),this.setXYZ(e,Dn.x,Dn.y,Dn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){ia("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Ye(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){ia("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):bm(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Sm(t,this.data.array)}},Uu=new k,Xg=new k,Wg=new re,Ei=class{constructor(t=new k(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Uu.subVectors(n,e).cross(Xg.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Uu),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Wg.getNormalMatrix(t),s=this.coplanarPoint(Uu).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},qg=0,mi=class extends Wi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:qg++}),this.uuid=Fs(),this.name="",this.type="Material",this.blending=po,this.side=Zi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=of,this.blendDst=af,this.blendEquation=pr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Bt(0,0,0),this.blendAlpha=0,this.depthFunc=Zr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=fm,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Zl,this.stencilZFail=Zl,this.stencilZPass=Zl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Kt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Kt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Bt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Ei().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ht().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ht().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},io=class extends mi{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Bt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},zr,Xo=new k,kr=new k,Gr=new k,Vr=new ht,Wo=new ht,Am=new be,yl=new k,qo=new k,Ml=new k,hp=new ht,Fu=new ht,up=new ht,ca=class extends un{constructor(t=new io){if(super(),this.isSprite=!0,this.type="Sprite",zr===void 0){zr=new ee;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new la(e,5);zr.setIndex([0,1,2,0,2,3]),zr.setAttribute("position",new no(n,3,0,!1)),zr.setAttribute("uv",new no(n,2,3,!1))}this.geometry=zr,this.material=t,this.center=new ht(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&$t('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),kr.setFromMatrixScale(this.matrixWorld),Am.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Gr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&kr.multiplyScalar(-Gr.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;bl(yl.set(-.5,-.5,0),Gr,o,kr,s,r),bl(qo.set(.5,-.5,0),Gr,o,kr,s,r),bl(Ml.set(.5,.5,0),Gr,o,kr,s,r),hp.set(0,0),Fu.set(1,0),up.set(1,1);let a=t.ray.intersectTriangle(yl,qo,Ml,!1,Xo);if(a===null&&(bl(qo.set(-.5,.5,0),Gr,o,kr,s,r),Fu.set(0,1),a=t.ray.intersectTriangle(yl,Ml,qo,!1,Xo),a===null))return;let l=t.ray.origin.distanceTo(Xo);l<t.near||l>t.far||e.push({distance:l,point:Xo.clone(),uv:Qr.getInterpolation(Xo,yl,qo,Ml,hp,Fu,up,new ht),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this.count=t.count,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e.object.count=this.count,e}};function bl(i,t,e,n,s,r){Vr.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Wo.x=r*Vr.x-s*Vr.y,Wo.y=s*Vr.x+r*Vr.y):Wo.copy(Vr),i.copy(t),i.x+=Wo.x,i.y+=Wo.y,i.applyMatrix4(Am)}var as=new k,Ou=new k,Sl=new k,wl=new k,so=class{constructor(t=new k,e=new k(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,as)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=as.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(as.copy(this.origin).addScaledVector(this.direction,e),as.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Ou.copy(t).add(e).multiplyScalar(.5),Sl.copy(e).sub(t).normalize(),wl.copy(this.origin).sub(Ou);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Sl),a=wl.dot(this.direction),l=-wl.dot(Sl),c=wl.lengthSq(),h=Math.abs(1-o*o),u,f,p,d;if(h>0)if(u=o*l-a,f=o*a-l,d=r*h,u>=0)if(f>=-d)if(f<=d){let x=1/h;u*=x,f*=x,p=u*(u+o*f+2*a)+f*(o*u+f+2*l)+c}else f=r,u=Math.max(0,-(o*f+a)),p=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(o*f+a)),p=-u*u+f*(f+2*l)+c;else f<=-d?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-l),r),p=-u*u+f*(f+2*l)+c):f<=d?(u=0,f=Math.min(Math.max(-r,-l),r),p=f*(f+2*l)+c):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-l),r),p=-u*u+f*(f+2*l)+c);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),p=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Ou).addScaledVector(Sl,f),p}intersectSphere(t,e){if(t.radius<0)return null;as.subVectors(t.center,this.origin);let n=as.dot(this.direction),s=as.dot(as)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,as)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,u=t.x-o.x,f=t.y-o.y,p=t.z-o.z,d=e.x-o.x,x=e.y-o.y,m=e.z-o.z,g=n.x-o.x,v=n.y-o.y,S=n.z-o.z,y=Math.abs(l),b=Math.abs(c),M=Math.abs(h),_,w,I,A,D,N,C,P,B,V,R,G;if(y>=b&&y>=M?(I=l,N=u,B=d,G=g,l>=0?(_=c,w=h,A=f,D=p,C=x,P=m,V=v,R=S):(_=h,w=c,A=p,D=f,C=m,P=x,V=S,R=v)):b>=M?(I=c,N=f,B=x,G=v,c>=0?(_=h,w=l,A=p,D=u,C=m,P=d,V=S,R=g):(_=l,w=h,A=u,D=p,C=d,P=m,V=g,R=S)):(I=h,N=p,B=m,G=S,h>=0?(_=l,w=c,A=u,D=f,C=d,P=x,V=g,R=v):(_=c,w=l,A=f,D=u,C=x,P=d,V=v,R=g)),I===0)return null;let U=_/I,q=w/I,O=1/I,Y=A-U*N,$=D-q*N,H=C-U*B,nt=P-q*B,Z=V-U*G,it=R-q*G,F=Z*nt-it*H,tt=Y*it-$*Z,pt=H*$-nt*Y;if(s){if(F<0||tt<0||pt<0)return null}else if((F<0||tt<0||pt<0)&&(F>0||tt>0||pt>0))return null;let mt=F+tt+pt;if(mt===0)return null;let It=O*(F*N+tt*B+pt*G);return(mt>0?It<0:It>0)?null:this.at(It/mt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ve=class extends mi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Bt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new pi,this.combine=Dc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},fp=new be,ir=new so,Al=new Yi,dp=new k,Tl=new k,El=new k,Cl=new k,pp=new k,mp=new k,gp=new k,Rl=new ht,Il=new ht,Pl=new ht,Bu=new Ue,Ll=new Ue,xp=new k,Dl=new k,le=class extends un{constructor(t=new ee,e=new Ve){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],o=s.morphAttributes[t],a=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(o&&l){Ll.setScalar(0);for(let c=0,h=o.length;c<h;c++){let u=l[c];u!==0&&(Bu.fromBufferAttribute(o[c],e),a?Ll.addScaledVector(Bu,u):Ll.addScaledVector(Bu.sub(n),u))}n.add(Ll)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Al.copy(n.boundingSphere),Al.applyMatrix4(r),ir.copy(t.ray).recast(t.near),!(Al.containsPoint(ir.origin)===!1&&(ir.intersectSphere(Al,dp)===null||ir.origin.distanceToSquared(dp)>(t.far-t.near)**2))&&(fp.copy(r).invert(),ir.copy(t.ray).applyMatrix4(fp),!(n.boundingBox!==null&&ir.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ir)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let d=0,x=f.length;d<x;d++){let m=f[d],g=o[m.materialIndex],v=Math.max(m.start,p.start),S=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let y=v,b=S;y<b;y+=3){let M=a.getX(y),_=a.getX(y+1),w=a.getX(y+2);s=Nl(this,g,t,n,c,h,u,M,_,w),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let d=Math.max(0,p.start),x=Math.min(a.count,p.start+p.count);for(let m=d,g=x;m<g;m+=3){let v=a.getX(m),S=a.getX(m+1),y=a.getX(m+2);s=Nl(this,o,t,n,c,h,u,v,S,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let d=0,x=f.length;d<x;d++){let m=f[d],g=o[m.materialIndex],v=Math.max(m.start,p.start),S=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let y=v,b=S;y<b;y+=3){let M=y,_=y+1,w=y+2;s=Nl(this,g,t,n,c,h,u,M,_,w),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let d=Math.max(0,p.start),x=Math.min(l.count,p.start+p.count);for(let m=d,g=x;m<g;m+=3){let v=m,S=m+1,y=m+2;s=Nl(this,o,t,n,c,h,u,v,S,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function Yg(i,t,e,n,s,r,o,a){let l;if(t.side===Fn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===Zi,a),l===null)return null;Dl.copy(a),Dl.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Dl);return c<e.near||c>e.far?null:{distance:c,point:Dl.clone(),object:i}}function Nl(i,t,e,n,s,r,o,a,l,c){i.getVertexAttribute("position",a,Tl),i.getVertexAttribute("position",l,El),i.getVertexAttribute("position",c,Cl);let h=Yg(i,t,e,n,Tl,El,Cl,xp);if(h){let u=new k;Qr.getBarycoord(xp,Tl,El,Cl,u),s&&(i.getVertexAttribute("uv",a,Rl),i.getVertexAttribute("uv",l,Il),i.getVertexAttribute("uv",c,Pl),h.uv=new ht().addScaledVector(Rl,u.x).addScaledVector(Il,u.y).addScaledVector(Pl,u.z)),r&&(i.getVertexAttribute("uv1",a,Rl),i.getVertexAttribute("uv1",l,Il),i.getVertexAttribute("uv1",c,Pl),h.uv1=new ht().addScaledVector(Rl,u.x).addScaledVector(Il,u.y).addScaledVector(Pl,u.z)),o&&(i.getVertexAttribute("normal",a,pp),i.getVertexAttribute("normal",l,mp),i.getVertexAttribute("normal",c,gp),h.normal=new k().addScaledVector(pp,u.x).addScaledVector(mp,u.y).addScaledVector(gp,u.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new k,materialIndex:0};Qr.getNormal(Tl,El,Cl,f.normal),h.face=f,h.barycoord=u}return h}var cs=class extends Un{constructor(t=null,e=1,n=1,s,r,o,a,l,c=Ze,h=Ze,u,f){super(null,o,a,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ci=class extends Ye{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Hr=new be,_p=new be,Ul=[],vp=new qi,Zg=new be,Yo=new le,Zo=new Yi,Es=class extends le{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ci(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Zg)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new qi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Hr),vp.copy(t.boundingBox).applyMatrix4(Hr),this.boundingBox.union(vp)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Yi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Hr),Zo.copy(t.boundingSphere).applyMatrix4(Hr),this.boundingSphere.union(Zo)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Yo.geometry=this.geometry,Yo.material=this.material,Yo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Zo.copy(this.boundingSphere),Zo.applyMatrix4(n),t.ray.intersectsSphere(Zo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Hr),_p.multiplyMatrices(n,Hr),Yo.matrixWorld=_p,Yo.raycast(t,Ul);for(let o=0,a=Ul.length;o<a;o++){let l=Ul[o];l.instanceId=r,l.object=this,e.push(l)}Ul.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Ci(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new cs(new Float32Array(s*this.count),s,this.count,Bc,On));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},sr=new Yi,Jg=new ht(.5,.5),Fl=new k,Cs=class{constructor(t=new Ei,e=new Ei,n=new Ei,s=new Ei,r=new Ei,o=new Ei){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=fi,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],f=r[6],p=r[7],d=r[8],x=r[9],m=r[10],g=r[11],v=r[12],S=r[13],y=r[14],b=r[15];if(s[0].setComponents(c-o,p-h,g-d,b-v).normalize(),s[1].setComponents(c+o,p+h,g+d,b+v).normalize(),s[2].setComponents(c+a,p+u,g+x,b+S).normalize(),s[3].setComponents(c-a,p-u,g-x,b-S).normalize(),n)s[4].setComponents(l,f,m,y).normalize(),s[5].setComponents(c-l,p-f,g-m,b-y).normalize();else if(s[4].setComponents(c-l,p-f,g-m,b-y).normalize(),e===fi)s[5].setComponents(c+l,p+f,g+m,b+y).normalize();else if(e===Jr)s[5].setComponents(l,f,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),sr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),sr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(sr)}intersectsSprite(t){sr.center.set(0,0,0);let e=Jg.distanceTo(t.center);return sr.radius=.7071067811865476+e,sr.applyMatrix4(t.matrixWorld),this.intersectsSphere(sr)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Fl.x=s.normal.x>0?t.max.x:t.min.x,Fl.y=s.normal.y>0?t.max.y:t.min.y,Fl.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Fl)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},yp=new be,lc=class i{constructor(){this.coordinateSystem=fi,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];yp.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Cs),n[s].setFromProjectionMatrix(yp,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Cs),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var or=class extends mi{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Bt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},cc=new k,hc=new k,Mp=new be,Jo=new so,Ol=new Yi,zu=new k,bp=new k,uc=class extends un{constructor(t=new ee,e=new or){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)cc.fromBufferAttribute(e,s-1),hc.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=cc.distanceTo(hc);t.setAttribute("lineDistance",new Mt(n,1))}else Kt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ol.copy(n.boundingSphere),Ol.applyMatrix4(s),Ol.radius+=r,t.ray.intersectsSphere(Ol)===!1)return;Mp.copy(s).invert(),Jo.copy(t.ray).applyMatrix4(Mp);let a=r/s.getMaxScaleOnAxis(),l=a*a,c=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let p=Math.max(0,o.start),d=Math.min(h.count,o.start+o.count);for(let x=p,m=d-1;x<m;x+=c){let g=h.getX(x),v=h.getX(x+1),S=Bl(this,t,Jo,l,g,v,x);S&&e.push(S)}if(this.isLineLoop){let x=h.getX(d-1),m=h.getX(p),g=Bl(this,t,Jo,l,x,m,d-1);g&&e.push(g)}}else{let p=Math.max(0,o.start),d=Math.min(f.count,o.start+o.count);for(let x=p,m=d-1;x<m;x+=c){let g=Bl(this,t,Jo,l,x,x+1,x);g&&e.push(g)}if(this.isLineLoop){let x=Bl(this,t,Jo,l,d-1,p,d-1);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Bl(i,t,e,n,s,r,o){let a=i.geometry.attributes.position;if(cc.fromBufferAttribute(a,s),hc.fromBufferAttribute(a,r),e.distanceSqToSegment(cc,hc,zu,bp)>n)return;zu.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(zu);if(!(c<t.near||c>t.far))return{distance:c,point:bp.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var Sp=new k,wp=new k,ro=class extends uc{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)Sp.fromBufferAttribute(e,s),wp.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Sp.distanceTo(wp);t.setAttribute("lineDistance",new Mt(n,1))}else Kt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var hs=class extends mi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Bt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Ap=new be,Zu=new so,zl=new Yi,kl=new k,us=class extends un{constructor(t=new ee,e=new hs){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),zl.copy(n.boundingSphere),zl.applyMatrix4(s),zl.radius+=r,t.ray.intersectsSphere(zl)===!1)return;Ap.copy(s).invert(),Zu.copy(t.ray).applyMatrix4(Ap);let a=r/s.getMaxScaleOnAxis(),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){let f=Math.max(0,o.start),p=Math.min(c.count,o.start+o.count);for(let d=f,x=p;d<x;d++){let m=c.getX(d);kl.fromBufferAttribute(u,m),Tp(kl,m,l,s,t,e,this)}}else{let f=Math.max(0,o.start),p=Math.min(u.count,o.start+o.count);for(let d=f,x=p;d<x;d++)kl.fromBufferAttribute(u,d),Tp(kl,d,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Tp(i,t,e,n,s,r,o){let a=Zu.distanceSqToPoint(i);if(a<e){let l=new k;Zu.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var ha=class extends Un{constructor(t=[],e=ds,n,s,r,o,a,l,c,h){super(t,e,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Ri=class extends Un{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var fs=class extends Un{constructor(t,e,n=Li,s,r,o,a=Ze,l=Ze,c,h=Xi,u=1){if(h!==Xi&&h!==Ji)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:u};super(f,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Kr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},ua=class extends fs{constructor(t,e=Li,n=ds,s,r,o=Ze,a=Ze,l,c=Xi){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,n,s,r,o,a,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},fa=class extends Un{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Je=class i extends ee{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],f=0,p=0;d("z","y","x",-1,-1,n,e,t,o,r,0),d("z","y","x",1,-1,n,e,-t,o,r,1),d("x","z","y",1,1,t,n,e,s,o,2),d("x","z","y",1,-1,t,n,-e,s,o,3),d("x","y","z",1,-1,t,e,n,s,r,4),d("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Mt(c,3)),this.setAttribute("normal",new Mt(h,3)),this.setAttribute("uv",new Mt(u,2));function d(x,m,g,v,S,y,b,M,_,w,I){let A=y/_,D=b/w,N=y/2,C=b/2,P=M/2,B=_+1,V=w+1,R=0,G=0,U=new k;for(let q=0;q<V;q++){let O=q*D-C;for(let Y=0;Y<B;Y++){let $=Y*A-N;U[x]=$*v,U[m]=O*S,U[g]=P,c.push(U.x,U.y,U.z),U[x]=0,U[m]=0,U[g]=M>0?1:-1,h.push(U.x,U.y,U.z),u.push(Y/_),u.push(1-q/w),R+=1}}for(let q=0;q<w;q++)for(let O=0;O<_;O++){let Y=f+O+B*q,$=f+O+B*(q+1),H=f+(O+1)+B*(q+1),nt=f+(O+1)+B*q;l.push(Y,$,nt),l.push($,H,nt),G+=6}a.addGroup(p,G,I),p+=G,f+=R}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},oo=class i extends ee{constructor(t=1,e=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:s,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let o=[],a=[],l=[],c=[],h=e/2,u=Math.PI/2*t,f=e,p=2*u+f,d=n*2+r,x=s+1,m=new k,g=new k;for(let v=0;v<=d;v++){let S=0,y=0,b=0,M=0;if(v<=n){let I=v/n,A=I*Math.PI/2;y=-h-t*Math.cos(A),b=t*Math.sin(A),M=-t*Math.cos(A),S=I*u}else if(v<=n+r){let I=(v-n)/r;y=-h+I*e,b=t,M=0,S=u+I*f}else{let I=(v-n-r)/n,A=I*Math.PI/2;y=h+t*Math.sin(A),b=t*Math.cos(A),M=t*Math.sin(A),S=u+f+I*u}let _=Math.max(0,Math.min(1,S/p)),w=0;v===0?w=-.5/s:v===d&&(w=.5/s);for(let I=0;I<=s;I++){let A=I/s,D=A*Math.PI*2,N=Math.sin(D),C=Math.cos(D);g.x=-b*C,g.y=y,g.z=b*N,a.push(g.x,g.y,g.z),m.set(-b*C,M,b*N),m.normalize(),l.push(m.x,m.y,m.z),c.push(A+w,_)}if(v>0){let I=(v-1)*x;for(let A=0;A<s;A++){let D=I+A,N=I+A+1,C=v*x+A,P=v*x+A+1;o.push(D,N,C),o.push(N,P,C)}}}this.setIndex(o),this.setAttribute("position",new Mt(a,3)),this.setAttribute("normal",new Mt(l,3)),this.setAttribute("uv",new Mt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},ao=class i extends ee{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new k,h=new ht;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){let p=n+u/e*s;c.x=t*Math.cos(p),c.y=t*Math.sin(p),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[f]/t+1)/2,h.y=(o[f+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Mt(o,3)),this.setAttribute("normal",new Mt(a,3)),this.setAttribute("uv",new Mt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},en=class i extends ee{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],p=[],d=0,x=[],m=n/2,g=0;v(),o===!1&&(t>0&&S(!0),e>0&&S(!1)),this.setIndex(h),this.setAttribute("position",new Mt(u,3)),this.setAttribute("normal",new Mt(f,3)),this.setAttribute("uv",new Mt(p,2));function v(){let y=new k,b=new k,M=0,_=(e-t)/n;for(let w=0;w<=r;w++){let I=[],A=w/r,D=A*(e-t)+t;for(let N=0;N<=s;N++){let C=N/s,P=C*l+a,B=Math.sin(P),V=Math.cos(P);b.x=D*B,b.y=-A*n+m,b.z=D*V,u.push(b.x,b.y,b.z),y.set(B,_,V).normalize(),f.push(y.x,y.y,y.z),p.push(C,1-A),I.push(d++)}x.push(I)}for(let w=0;w<s;w++)for(let I=0;I<r;I++){let A=x[I][w],D=x[I+1][w],N=x[I+1][w+1],C=x[I][w+1];(t>0||I!==0)&&(h.push(A,D,C),M+=3),(e>0||I!==r-1)&&(h.push(D,N,C),M+=3)}c.addGroup(g,M,0),g+=M}function S(y){let b=d,M=new ht,_=new k,w=0,I=y===!0?t:e,A=y===!0?1:-1;for(let N=1;N<=s;N++)u.push(0,m*A,0),f.push(0,A,0),p.push(.5,.5),d++;let D=d;for(let N=0;N<=s;N++){let P=N/s*l+a,B=Math.cos(P),V=Math.sin(P);_.x=I*V,_.y=m*A,_.z=I*B,u.push(_.x,_.y,_.z),f.push(0,A,0),M.x=B*.5+.5,M.y=V*.5*A+.5,p.push(M.x,M.y),d++}for(let N=0;N<s;N++){let C=b+N,P=D+N;y===!0?h.push(P,P+1,C):h.push(P+1,P,C),w+=3}c.addGroup(g,w,y===!0?1:2),g+=w}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},gi=class i extends en{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},fc=class i extends ee{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),c(n),h(),this.setAttribute("position",new Mt(r,3)),this.setAttribute("normal",new Mt(r.slice(),3)),this.setAttribute("uv",new Mt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(v){let S=new k,y=new k,b=new k;for(let M=0;M<e.length;M+=3)p(e[M+0],S),p(e[M+1],y),p(e[M+2],b),l(S,y,b,v)}function l(v,S,y,b){let M=b+1,_=[];for(let w=0;w<=M;w++){_[w]=[];let I=v.clone().lerp(y,w/M),A=S.clone().lerp(y,w/M),D=M-w;for(let N=0;N<=D;N++)N===0&&w===M?_[w][N]=I:_[w][N]=I.clone().lerp(A,N/D)}for(let w=0;w<M;w++)for(let I=0;I<2*(M-w)-1;I++){let A=Math.floor(I/2);I%2===0?(f(_[w][A+1]),f(_[w+1][A]),f(_[w][A])):(f(_[w][A+1]),f(_[w+1][A+1]),f(_[w+1][A]))}}function c(v){let S=new k;for(let y=0;y<r.length;y+=3)S.x=r[y+0],S.y=r[y+1],S.z=r[y+2],S.normalize().multiplyScalar(v),r[y+0]=S.x,r[y+1]=S.y,r[y+2]=S.z}function h(){let v=new k;for(let S=0;S<r.length;S+=3){v.x=r[S+0],v.y=r[S+1],v.z=r[S+2];let y=m(v)/2/Math.PI+.5,b=g(v)/Math.PI+.5;o.push(y,1-b)}d(),u()}function u(){for(let v=0;v<o.length;v+=6){let S=o[v+0],y=o[v+2],b=o[v+4],M=Math.max(S,y,b),_=Math.min(S,y,b);M>.9&&_<.1&&(S<.2&&(o[v+0]+=1),y<.2&&(o[v+2]+=1),b<.2&&(o[v+4]+=1))}}function f(v){r.push(v.x,v.y,v.z)}function p(v,S){let y=v*3;S.x=t[y+0],S.y=t[y+1],S.z=t[y+2]}function d(){let v=new k,S=new k,y=new k,b=new k,M=new ht,_=new ht,w=new ht;for(let I=0,A=0;I<r.length;I+=9,A+=6){v.set(r[I+0],r[I+1],r[I+2]),S.set(r[I+3],r[I+4],r[I+5]),y.set(r[I+6],r[I+7],r[I+8]),M.set(o[A+0],o[A+1]),_.set(o[A+2],o[A+3]),w.set(o[A+4],o[A+5]),b.copy(v).add(S).add(y).divideScalar(3);let D=m(b);x(M,A+0,v,D),x(_,A+2,S,D),x(w,A+4,y,D)}}function x(v,S,y,b){b<0&&v.x===1&&(o[S]=v.x-1),y.x===0&&y.z===0&&(o[S]=b/2/Math.PI+.5)}function m(v){return Math.atan2(v.z,-v.x)}function g(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var si=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Kt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],f=n[s+1]-h,p=(o-h)/f;return(s+p)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new ht:new k);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new k,s=[],r=[],o=[],a=new k,l=new be;for(let p=0;p<=t;p++){let d=p/t;s[p]=this.getTangentAt(d,new k)}r[0]=new k,o[0]=new k;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let p=1;p<=t;p++){if(r[p]=r[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(s[p-1],s[p]),a.length()>Number.EPSILON){a.normalize();let d=Math.acos(de(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(a,d))}o[p].crossVectors(s[p],r[p])}if(e===!0){let p=Math.acos(de(r[0].dot(r[t]),-1,1));p/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(p=-p);for(let d=1;d<=t;d++)r[d].applyMatrix4(l.makeRotationAxis(s[d],p*d)),o[d].crossVectors(s[d],r[d])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},lo=class extends si{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new ht){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,p=c-this.aY;l=f*h-p*u+this.aX,c=f*u+p*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},dc=class extends lo{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Ef(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let f=(o-r)/c-(a-r)/(c+h)+(a-o)/h,p=(a-o)/h-(l-o)/(h+u)+(l-a)/u;f*=h,p*=h,s(o,a,f,p)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var Ep=new k,Cp=new k,ku=new Ef,Gu=new Ef,Vu=new Ef,Wn=class extends si{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new k){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(Cp.subVectors(s[0],s[1]).add(s[0]),c=Cp);let u=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Ep.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Ep),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,d=Math.pow(c.distanceToSquared(u),p),x=Math.pow(u.distanceToSquared(f),p),m=Math.pow(f.distanceToSquared(h),p);x<1e-4&&(x=1),d<1e-4&&(d=x),m<1e-4&&(m=x),ku.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,d,x,m),Gu.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,d,x,m),Vu.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,d,x,m)}else this.curveType==="catmullrom"&&(ku.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),Gu.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),Vu.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return n.set(ku.calc(l),Gu.calc(l),Vu.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new k().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Rp(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function $g(i,t){let e=1-i;return e*e*t}function Kg(i,t){return 2*(1-i)*i*t}function jg(i,t){return i*i*t}function Ko(i,t,e,n){return $g(i,t)+Kg(i,e)+jg(i,n)}function Qg(i,t){let e=1-i;return e*e*e*t}function tx(i,t){let e=1-i;return 3*e*e*i*t}function ex(i,t){return 3*(1-i)*i*i*t}function nx(i,t){return i*i*i*t}function jo(i,t,e,n,s){return Qg(i,t)+tx(i,e)+ex(i,n)+nx(i,s)}var da=class extends si{constructor(t=new ht,e=new ht,n=new ht,s=new ht){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new ht){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(jo(t,s.x,r.x,o.x,a.x),jo(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},pc=class extends si{constructor(t=new k,e=new k,n=new k,s=new k){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new k){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(jo(t,s.x,r.x,o.x,a.x),jo(t,s.y,r.y,o.y,a.y),jo(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},pa=class extends si{constructor(t=new ht,e=new ht){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ht){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ht){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},mc=class extends si{constructor(t=new k,e=new k){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new k){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new k){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ma=class extends si{constructor(t=new ht,e=new ht,n=new ht){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ht){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Ko(t,s.x,r.x,o.x),Ko(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ga=class extends si{constructor(t=new k,e=new k,n=new k){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new k){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Ko(t,s.x,r.x,o.x),Ko(t,s.y,r.y,o.y),Ko(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},xa=class extends si{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ht){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(Rp(a,l.x,c.x,h.x,u.x),Rp(a,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new ht().fromArray(s))}return this}},gc=Object.freeze({__proto__:null,ArcCurve:dc,CatmullRomCurve3:Wn,CubicBezierCurve:da,CubicBezierCurve3:pc,EllipseCurve:lo,LineCurve:pa,LineCurve3:mc,QuadraticBezierCurve:ma,QuadraticBezierCurve3:ga,SplineCurve:xa}),xc=class extends si{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new gc[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new gc[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},_a=class extends xc{constructor(t){super(),this.type="Path",this.currentPoint=new ht,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new pa(this.currentPoint.clone(),new ht(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new ma(this.currentPoint.clone(),new ht(t,e),new ht(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new da(this.currentPoint.clone(),new ht(t,e),new ht(n,s),new ht(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new xa(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,o,a,l),this}absellipse(t,e,n,s,r,o,a,l){let c=new lo(t,e,n,s,r,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Ii=class extends _a{constructor(t){super(t),this.uuid=Fs(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new _a().fromJSON(s))}return this}};function ix(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Tm(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=lx(i,t,r,e)),i.length>80*e){a=i[0],l=i[1];let h=a,u=l;for(let f=e;f<s;f+=e){let p=i[f],d=i[f+1];p<a&&(a=p),d<l&&(l=d),p>h&&(h=p),d>u&&(u=d)}c=Math.max(h-a,u-l),c=c!==0?32767/c:0}return va(r,o,e,a,l,c,0),o}function Tm(i,t,e,n,s){let r;if(s===vx(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=Ip(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=Ip(o/n|0,i[o],i[o+1],r);return r&&co(r,r.next)&&(Ma(r),r=r.next),r}function ar(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(co(e,e.next)||qe(e.prev,e,e.next)===0)){if(Ma(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function va(i,t,e,n,s,r,o){if(!i)return;!o&&r&&dx(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?rx(i,n,s,r):sx(i)){t.push(l.i,i.i,c.i),Ma(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=ox(ar(i),t),va(i,t,e,n,s,r,2)):o===2&&ax(i,t,e,n,s,r):va(ar(i),t,e,n,s,r,1);break}}}function sx(i){let t=i.prev,e=i,n=i.next;if(qe(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=Math.min(s,r,o),u=Math.min(a,l,c),f=Math.max(s,r,o),p=Math.max(a,l,c),d=n.next;for(;d!==t;){if(d.x>=h&&d.x<=f&&d.y>=u&&d.y<=p&&$o(s,a,r,l,o,c,d.x,d.y)&&qe(d.prev,d,d.next)>=0)return!1;d=d.next}return!0}function rx(i,t,e,n){let s=i.prev,r=i,o=i.next;if(qe(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,u=r.y,f=o.y,p=Math.min(a,l,c),d=Math.min(h,u,f),x=Math.max(a,l,c),m=Math.max(h,u,f),g=Ju(p,d,t,e,n),v=Ju(x,m,t,e,n),S=i.prevZ,y=i.nextZ;for(;S&&S.z>=g&&y&&y.z<=v;){if(S.x>=p&&S.x<=x&&S.y>=d&&S.y<=m&&S!==s&&S!==o&&$o(a,h,l,u,c,f,S.x,S.y)&&qe(S.prev,S,S.next)>=0||(S=S.prevZ,y.x>=p&&y.x<=x&&y.y>=d&&y.y<=m&&y!==s&&y!==o&&$o(a,h,l,u,c,f,y.x,y.y)&&qe(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;S&&S.z>=g;){if(S.x>=p&&S.x<=x&&S.y>=d&&S.y<=m&&S!==s&&S!==o&&$o(a,h,l,u,c,f,S.x,S.y)&&qe(S.prev,S,S.next)>=0)return!1;S=S.prevZ}for(;y&&y.z<=v;){if(y.x>=p&&y.x<=x&&y.y>=d&&y.y<=m&&y!==s&&y!==o&&$o(a,h,l,u,c,f,y.x,y.y)&&qe(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function ox(i,t){let e=i;do{let n=e.prev,s=e.next.next;!co(n,s)&&Cm(n,e,e.next,s)&&ya(n,s)&&ya(s,n)&&(t.push(n.i,e.i,s.i),Ma(e),Ma(e.next),e=i=s),e=e.next}while(e!==i);return ar(e)}function ax(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&gx(o,a)){let l=Rm(o,a);o=ar(o,o.next),l=ar(l,l.next),va(o,t,e,n,s,r,0),va(l,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function lx(i,t,e,n){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,l=r<o-1?t[r+1]*n:i.length,c=Tm(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(mx(c))}s.sort(cx);for(let r=0;r<s.length;r++)e=hx(s[r],e);return e}function cx(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function hx(i,t){let e=ux(i,t);if(!e)return t;let n=Rm(e,i);return ar(n,n.next),ar(e,e.next)}function ux(i,t){let e=t,n=i.x,s=i.y,r=-1/0,o;if(co(i,e))return e;do{if(co(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>r&&(r=u,o=e.x<e.next.x?e:e.next,u===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;e=o;do{if(n>=e.x&&e.x>=l&&n!==e.x&&Em(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let u=Math.abs(s-e.y)/(n-e.x);ya(e,i)&&(u<h||u===h&&(e.x>o.x||e.x===o.x&&fx(o,e)))&&(o=e,h=u)}e=e.next}while(e!==a);return o}function fx(i,t){return qe(i.prev,i,t.prev)<0&&qe(t.next,i,i.next)<0}function dx(i,t,e,n){let s=i;do s.z===0&&(s.z=Ju(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,px(s)}function px(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function Ju(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function mx(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Em(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function $o(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&Em(i,t,e,n,s,r,o,a)}function gx(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!xx(i,t)&&(ya(i,t)&&ya(t,i)&&_x(i,t)&&(qe(i.prev,i,t.prev)||qe(i,t.prev,t))||co(i,t)&&qe(i.prev,i,i.next)>0&&qe(t.prev,t,t.next)>0)}function qe(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function co(i,t){return i.x===t.x&&i.y===t.y}function Cm(i,t,e,n){let s=Vl(qe(i,t,e)),r=Vl(qe(i,t,n)),o=Vl(qe(e,n,i)),a=Vl(qe(e,n,t));return!!(s!==r&&o!==a||s===0&&Gl(i,e,t)||r===0&&Gl(i,n,t)||o===0&&Gl(e,i,n)||a===0&&Gl(e,t,n))}function Gl(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Vl(i){return i>0?1:i<0?-1:0}function xx(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Cm(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function ya(i,t){return qe(i.prev,i,i.next)<0?qe(i,t,i.next)>=0&&qe(i,i.prev,t)>=0:qe(i,t,i.prev)<0||qe(i,i.next,t)<0}function _x(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Rm(i,t){let e=$u(i.i,i.x,i.y),n=$u(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Ip(i,t,e,n){let s=$u(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Ma(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function $u(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function vx(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Ku=class{static triangulate(t,e,n=2){return ix(t,e,n)}},Vi=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Pp(t),Lp(n,t);let o=t.length;e.forEach(Pp);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,Lp(n,e[l]);let a=Ku.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Pp(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Lp(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var lr=class i extends ee{constructor(t=new Ii([new ht(.5,.5),new ht(-.5,.5),new ht(-.5,-.5),new ht(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new Mt(s,3)),this.setAttribute("uv",new Mt(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,p=e.bevelThickness!==void 0?e.bevelThickness:.2,d=e.bevelSize!==void 0?e.bevelSize:p-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,g=e.extrudePath,v=e.UVGenerator!==void 0?e.UVGenerator:yx,S,y=!1,b,M,_,w;if(g){S=g.getSpacedPoints(h),y=!0,f=!1;let at=g.isCatmullRomCurve3?g.closed:!1;b=g.computeFrenetFrames(h,at),M=new k,_=new k,w=new k}f||(m=0,p=0,d=0,x=0);let I=a.extractPoints(c),A=I.shape,D=I.holes;!Vi.isClockWise(A)&&(A=A.reverse());for(let at=0,_t=D.length;at<_t;at++){let gt=D[at];Vi.isClockWise(gt)&&(D[at]=gt.reverse())}function C(at){let gt=10000000000000001e-36,Ut=at[0];for(let Ct=1;Ct<=at.length;Ct++){let oe=Ct%at.length,Wt=at[oe],me=Wt.x-Ut.x,_e=Wt.y-Ut.y,Ae=me*me+_e*_e,W=Math.max(Math.abs(Wt.x),Math.abs(Wt.y),Math.abs(Ut.x),Math.abs(Ut.y)),rn=gt*W*W;if(Ae<=rn){at.splice(oe,1),Ct--;continue}Ut=Wt}}C(A),D.forEach(C);let P=D.length,B=A;for(let at=0;at<P;at++){let _t=D[at];A=A.concat(_t)}function V(at,_t,gt){return _t||$t("ExtrudeGeometry: vec does not exist"),at.clone().addScaledVector(_t,gt)}let R=A.length;function G(at,_t,gt){let Ut,Ct,oe,Wt=at.x-_t.x,me=at.y-_t.y,_e=gt.x-at.x,Ae=gt.y-at.y,W=Wt*Wt+me*me,rn=Wt*Ae-me*_e;if(Math.abs(rn)>Number.EPSILON){let ge=Math.sqrt(W),De=Math.sqrt(_e*_e+Ae*Ae),bt=_t.x-me/ge,$e=_t.y+Wt/ge,Jt=gt.x-Ae/De,ne=gt.y+_e/De,L=((Jt-bt)*Ae-(ne-$e)*_e)/(Wt*Ae-me*_e);Ut=bt+Wt*L-at.x,Ct=$e+me*L-at.y;let T=Ut*Ut+Ct*Ct;if(T<=2)return new ht(Ut,Ct);oe=Math.sqrt(T/2)}else{let ge=!1;Wt>Number.EPSILON?_e>Number.EPSILON&&(ge=!0):Wt<-Number.EPSILON?_e<-Number.EPSILON&&(ge=!0):Math.sign(me)===Math.sign(Ae)&&(ge=!0),ge?(Ut=-me,Ct=Wt,oe=Math.sqrt(W)):(Ut=Wt,Ct=me,oe=Math.sqrt(W/2))}return new ht(Ut/oe,Ct/oe)}let U=[];for(let at=0,_t=B.length,gt=_t-1,Ut=at+1;at<_t;at++,gt++,Ut++)gt===_t&&(gt=0),Ut===_t&&(Ut=0),U[at]=G(B[at],B[gt],B[Ut]);let q=[],O,Y=U.concat();for(let at=0,_t=P;at<_t;at++){let gt=D[at];O=[];for(let Ut=0,Ct=gt.length,oe=Ct-1,Wt=Ut+1;Ut<Ct;Ut++,oe++,Wt++)oe===Ct&&(oe=0),Wt===Ct&&(Wt=0),O[Ut]=G(gt[Ut],gt[oe],gt[Wt]);q.push(O),Y=Y.concat(O)}let $;if(m===0)$=Vi.triangulateShape(B,D);else{let at=[],_t=[];for(let gt=0;gt<m;gt++){let Ut=gt/m,Ct=p*Math.cos(Ut*Math.PI/2),oe=d*Math.sin(Ut*Math.PI/2)+x;for(let Wt=0,me=B.length;Wt<me;Wt++){let _e=V(B[Wt],U[Wt],oe);tt(_e.x,_e.y,-Ct),Ut===0&&at.push(_e)}for(let Wt=0,me=P;Wt<me;Wt++){let _e=D[Wt];O=q[Wt];let Ae=[];for(let W=0,rn=_e.length;W<rn;W++){let ge=V(_e[W],O[W],oe);tt(ge.x,ge.y,-Ct),Ut===0&&Ae.push(ge)}Ut===0&&_t.push(Ae)}}$=Vi.triangulateShape(at,_t)}let H=$.length,nt=d+x;for(let at=0;at<R;at++){let _t=f?V(A[at],Y[at],nt):A[at];y?(_.copy(b.normals[0]).multiplyScalar(_t.x),M.copy(b.binormals[0]).multiplyScalar(_t.y),w.copy(S[0]).add(_).add(M),tt(w.x,w.y,w.z)):tt(_t.x,_t.y,0)}for(let at=1;at<=h;at++)for(let _t=0;_t<R;_t++){let gt=f?V(A[_t],Y[_t],nt):A[_t];y?(_.copy(b.normals[at]).multiplyScalar(gt.x),M.copy(b.binormals[at]).multiplyScalar(gt.y),w.copy(S[at]).add(_).add(M),tt(w.x,w.y,w.z)):tt(gt.x,gt.y,u/h*at)}for(let at=m-1;at>=0;at--){let _t=at/m,gt=p*Math.cos(_t*Math.PI/2),Ut=d*Math.sin(_t*Math.PI/2)+x;for(let Ct=0,oe=B.length;Ct<oe;Ct++){let Wt=V(B[Ct],U[Ct],Ut);tt(Wt.x,Wt.y,u+gt)}for(let Ct=0,oe=D.length;Ct<oe;Ct++){let Wt=D[Ct];O=q[Ct];for(let me=0,_e=Wt.length;me<_e;me++){let Ae=V(Wt[me],O[me],Ut);y?tt(Ae.x,Ae.y+S[h-1].y,S[h-1].x+gt):tt(Ae.x,Ae.y,u+gt)}}}Z(),it();function Z(){let at=s.length/3;if(f){let _t=0,gt=R*_t;for(let Ut=0;Ut<H;Ut++){let Ct=$[Ut];pt(Ct[2]+gt,Ct[1]+gt,Ct[0]+gt)}_t=h+m*2,gt=R*_t;for(let Ut=0;Ut<H;Ut++){let Ct=$[Ut];pt(Ct[0]+gt,Ct[1]+gt,Ct[2]+gt)}}else{for(let _t=0;_t<H;_t++){let gt=$[_t];pt(gt[2],gt[1],gt[0])}for(let _t=0;_t<H;_t++){let gt=$[_t];pt(gt[0]+R*h,gt[1]+R*h,gt[2]+R*h)}}n.addGroup(at,s.length/3-at,0)}function it(){let at=s.length/3,_t=0;F(B,_t),_t+=B.length;for(let gt=0,Ut=D.length;gt<Ut;gt++){let Ct=D[gt];F(Ct,_t),_t+=Ct.length}n.addGroup(at,s.length/3-at,1)}function F(at,_t){let gt=at.length;for(;--gt>=0;){let Ut=gt,Ct=gt-1;Ct<0&&(Ct=at.length-1);for(let oe=0,Wt=h+m*2;oe<Wt;oe++){let me=R*oe,_e=R*(oe+1),Ae=_t+Ut+me,W=_t+Ct+me,rn=_t+Ct+_e,ge=_t+Ut+_e;mt(Ae,W,rn,ge)}}}function tt(at,_t,gt){l.push(at),l.push(_t),l.push(gt)}function pt(at,_t,gt){It(at),It(_t),It(gt);let Ut=s.length/3,Ct=v.generateTopUV(n,s,Ut-3,Ut-2,Ut-1);Gt(Ct[0]),Gt(Ct[1]),Gt(Ct[2])}function mt(at,_t,gt,Ut){It(at),It(_t),It(Ut),It(_t),It(gt),It(Ut);let Ct=s.length/3,oe=v.generateSideWallUV(n,s,Ct-6,Ct-3,Ct-2,Ct-1);Gt(oe[0]),Gt(oe[1]),Gt(oe[3]),Gt(oe[1]),Gt(oe[2]),Gt(oe[3])}function It(at){s.push(l[at*3+0]),s.push(l[at*3+1]),s.push(l[at*3+2])}function Gt(at){r.push(at.x),r.push(at.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Mx(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new gc[s.type]().fromJSON(s)),new i(n,t.options)}},yx={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new ht(r,o),new ht(a,l),new ht(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],u=t[n*3+2],f=t[s*3],p=t[s*3+1],d=t[s*3+2],x=t[r*3],m=t[r*3+1],g=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new ht(o,1-l),new ht(c,1-u),new ht(f,1-d),new ht(x,1-g)]:[new ht(a,1-l),new ht(h,1-u),new ht(p,1-d),new ht(m,1-g)]}};function Mx(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var ba=class i extends fc{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},Pi=class i extends ee{constructor(t=[new ht(0,-.5),new ht(.5,0),new ht(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=de(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/e,u=new k,f=new ht,p=new k,d=new k,x=new k,m=0,g=0;for(let v=0;v<=t.length-1;v++)switch(v){case 0:m=t[v+1].x-t[v].x,g=t[v+1].y-t[v].y,p.x=g*1,p.y=-m,p.z=g*0,x.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case t.length-1:x.normalize(),l.push(x.x,x.y,x.z);break;default:m=t[v+1].x-t[v].x,g=t[v+1].y-t[v].y,p.x=g*1,p.y=-m,p.z=g*0,d.copy(p),p.x+=x.x,p.y+=x.y,p.z+=x.z,p.normalize(),l.push(p.x,p.y,p.z),x.copy(d)}for(let v=0;v<=e;v++){let S=n+v*h*s,y=Math.sin(S),b=Math.cos(S);for(let M=0;M<=t.length-1;M++){u.x=t[M].x*y,u.y=t[M].y,u.z=t[M].x*b,o.push(u.x,u.y,u.z),f.x=v/e,f.y=M/(t.length-1),a.push(f.x,f.y);let _=l[3*M+0]*y,w=l[3*M+1],I=l[3*M+0]*b;c.push(_,w,I)}}for(let v=0;v<e;v++)for(let S=0;S<t.length-1;S++){let y=S+v*t.length,b=y,M=y+t.length,_=y+t.length+1,w=y+1;r.push(b,M,w),r.push(_,w,M)}this.setIndex(r),this.setAttribute("position",new Mt(o,3)),this.setAttribute("uv",new Mt(a,2)),this.setAttribute("normal",new Mt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var Re=class i extends ee{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,u=t/a,f=e/l,p=[],d=[],x=[],m=[];for(let g=0;g<h;g++){let v=g*f-o;for(let S=0;S<c;S++){let y=S*u-r;d.push(y,-v,0),x.push(0,0,1),m.push(S/a),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let v=0;v<a;v++){let S=v+c*g,y=v+c*(g+1),b=v+1+c*(g+1),M=v+1+c*g;p.push(S,y,M),p.push(y,b,M)}this.setIndex(p),this.setAttribute("position",new Mt(d,3)),this.setAttribute("normal",new Mt(x,3)),this.setAttribute("uv",new Mt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},Sa=class i extends ee{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],l=[],c=[],h=[],u=t,f=(e-t)/s,p=new k,d=new ht;for(let x=0;x<=s;x++){for(let m=0;m<=n;m++){let g=r+m/n*o;p.x=u*Math.cos(g),p.y=u*Math.sin(g),l.push(p.x,p.y,p.z),c.push(0,0,1),d.x=(p.x/e+1)/2,d.y=(p.y/e+1)/2,h.push(d.x,d.y)}u+=f}for(let x=0;x<s;x++){let m=x*(n+1);for(let g=0;g<n;g++){let v=g+m,S=v,y=v+n+1,b=v+n+2,M=v+1;a.push(S,y,M),a.push(y,b,M)}}this.setIndex(a),this.setAttribute("position",new Mt(l,3)),this.setAttribute("normal",new Mt(c,3)),this.setAttribute("uv",new Mt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},wa=class i extends ee{constructor(t=new Ii([new ht(0,.5),new ht(-.5,-.5),new ht(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],o=[],a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new Mt(s,3)),this.setAttribute("normal",new Mt(r,3)),this.setAttribute("uv",new Mt(o,2));function c(h){let u=s.length/3,f=h.extractPoints(e),p=f.shape,d=f.holes;Vi.isClockWise(p)===!1&&(p=p.reverse());for(let m=0,g=d.length;m<g;m++){let v=d[m];Vi.isClockWise(v)===!0&&(d[m]=v.reverse())}let x=Vi.triangulateShape(p,d);for(let m=0,g=d.length;m<g;m++){let v=d[m];p=p.concat(v)}for(let m=0,g=p.length;m<g;m++){let v=p[m];s.push(v.x,v.y,0),r.push(0,0,1),o.push(v.x,v.y)}for(let m=0,g=x.length;m<g;m++){let v=x[m],S=v[0]+u,y=v[1]+u,b=v[2]+u;n.push(S,y,b),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return bx(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];n.push(o)}return new i(n,t.curveSegments)}};function bx(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var nn=class i extends ee{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new k,f=new k,p=[],d=[],x=[],m=[];for(let g=0;g<=n;g++){let v=[],S=g/n,y=o+S*a,b=t*Math.cos(y),M=Math.sqrt(t*t-b*b),_=0;g===0&&o===0?_=.5/e:g===n&&l===Math.PI&&(_=-.5/e);for(let w=0;w<=e;w++){let I=w/e,A=s+I*r;u.x=-M*Math.cos(A),u.y=b,u.z=M*Math.sin(A),d.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),m.push(I+_,1-S),v.push(c++)}h.push(v)}for(let g=0;g<n;g++)for(let v=0;v<e;v++){let S=h[g][v+1],y=h[g][v],b=h[g+1][v],M=h[g+1][v+1];(g!==0||o>0)&&p.push(S,y,M),(g!==n-1||l<Math.PI)&&p.push(y,b,M)}this.setIndex(p),this.setAttribute("position",new Mt(d,3)),this.setAttribute("normal",new Mt(x,3)),this.setAttribute("uv",new Mt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var fn=class i extends ee{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],u=[],f=new k,p=new k,d=new k;for(let x=0;x<=n;x++){let m=o+x/n*a;for(let g=0;g<=s;g++){let v=g/s*r;p.x=(t+e*Math.cos(m))*Math.cos(v),p.y=(t+e*Math.cos(m))*Math.sin(v),p.z=e*Math.sin(m),c.push(p.x,p.y,p.z),f.x=t*Math.cos(v),f.y=t*Math.sin(v),d.subVectors(p,f).normalize(),h.push(d.x,d.y,d.z),u.push(g/s),u.push(x/n)}}for(let x=1;x<=n;x++)for(let m=1;m<=s;m++){let g=(s+1)*x+m-1,v=(s+1)*(x-1)+m-1,S=(s+1)*(x-1)+m,y=(s+1)*x+m;l.push(g,v,y),l.push(v,S,y)}this.setIndex(l),this.setAttribute("position",new Mt(c,3)),this.setAttribute("normal",new Mt(h,3)),this.setAttribute("uv",new Mt(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var ri=class i extends ee{constructor(t=new ga(new k(-1,-1,0),new k(-1,1,0),new k(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new k,l=new k,c=new ht,h=new k,u=[],f=[],p=[],d=[];x(),this.setIndex(d),this.setAttribute("position",new Mt(u,3)),this.setAttribute("normal",new Mt(f,3)),this.setAttribute("uv",new Mt(p,2));function x(){for(let S=0;S<e;S++)m(S);m(r===!1?e:0),v(),g()}function m(S){h=t.getPointAt(S/e,h);let y=o.normals[S],b=o.binormals[S];for(let M=0;M<=s;M++){let _=M/s*Math.PI*2,w=Math.sin(_),I=-Math.cos(_);l.x=I*y.x+w*b.x,l.y=I*y.y+w*b.y,l.z=I*y.z+w*b.z,l.normalize(),f.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,u.push(a.x,a.y,a.z)}}function g(){for(let S=1;S<=e;S++)for(let y=1;y<=s;y++){let b=(s+1)*(S-1)+(y-1),M=(s+1)*S+(y-1),_=(s+1)*S+y,w=(s+1)*(S-1)+y;d.push(b,M,w),d.push(M,_,w)}}function v(){for(let S=0;S<=e;S++)for(let y=0;y<=s;y++)c.x=S/e,c.y=y/s,p.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new gc[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function _r(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Dp(s))s.isRenderTargetTexture?(Kt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Dp(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Pn(i){let t={};for(let e=0;e<i.length;e++){let n=_r(i[e]);for(let s in n)t[s]=n[s]}return t}function Dp(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Sx(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Cf(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ye.workingColorSpace}var Im={clone:_r,merge:Pn},wx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ax=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,yn=class extends mi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=wx,this.fragmentShader=Ax,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=_r(t.uniforms),this.uniformsGroups=Sx(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Bt().setHex(s.value);break;case"v2":this.uniforms[n].value=new ht().fromArray(s.value);break;case"v3":this.uniforms[n].value=new k().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Ue().fromArray(s.value);break;case"m3":this.uniforms[n].value=new re().fromArray(s.value);break;case"m4":this.uniforms[n].value=new be().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},_c=class extends yn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Xe=class extends mi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Bt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Bt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ba,this.normalScale=new ht(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new pi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Aa=class extends Xe{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ht(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Bt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Bt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Bt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get reflectivity(){return de(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(t){this.ior=(1+.4*t)/(1-.4*t)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return di('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){di('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var Rs=class extends mi{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Bt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Bt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ba,this.normalScale=new ht(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new pi,this.combine=Dc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},vc=class extends mi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=hm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},yc=class extends mi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Xr(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Hl(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Is=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Mc=class extends Is{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Wu,endingEnd:Wu}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case qu:r=t,a=2*e-n;break;case Yu:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case qu:o=t,l=2*n-e;break;case Yu:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,p=this._weightNext,d=(n-e)/(s-e),x=d*d,m=x*d,g=-f*m+2*f*x-f*d,v=(1+f)*m+(-1.5-2*f)*x+(-.5+f)*d+1,S=(-1-p)*m+(1.5+p)*x+.5*d,y=p*m-p*x;for(let b=0;b!==a;++b)r[b]=g*o[h+b]+v*o[c+b]+S*o[l+b]+y*o[u+b];return r}},bc=class extends Is{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(s-e),u=1-h;for(let f=0;f!==a;++f)r[f]=o[c+f]*u+o[l+f]*h;return r}},Sc=class extends Is{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},wc=class extends Is{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this.inTangents,u=this.outTangents;if(!h||!u){let d=(n-e)/(s-e),x=1-d;for(let m=0;m!==a;++m)r[m]=o[c+m]*x+o[l+m]*d;return r}let f=a*2,p=t-1;for(let d=0;d!==a;++d){let x=o[c+d],m=o[l+d],g=p*f+d*2,v=u[g],S=u[g+1],y=t*f+d*2,b=h[y],M=h[y+1],_=Ex(n,e,v,b,s);r[d]=Pm(_,x,S,M,m)}return r}};function Pm(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function Tx(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Ex(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let a=Pm(r,t,e,n,s)-i;if(Math.abs(a)<1e-10)break;let l=Tx(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var oi=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Xr(e,this.TimeBufferType),this.values=Xr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Xr(t.times,Array),values:Xr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Hl(t.settings)&&(n.settings={inTangents:Xr(t.settings.inTangents,Array),outTangents:Xr(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Sc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new bc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Mc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new wc(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Qo:e=this.InterpolantFactoryMethodDiscrete;break;case ic:e=this.InterpolantFactoryMethodLinear;break;case Yl:e=this.InterpolantFactoryMethodSmooth;break;case Xu:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Kt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Qo;case this.InterpolantFactoryMethodLinear:return ic;case this.InterpolantFactoryMethodSmooth:return Yl;case this.InterpolantFactoryMethodBezier:return Xu}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;Hl(this.settings)&&(Np(this.settings.inTangents,t),Np(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Hl(this.settings)&&(Up(this.settings.inTangents,t),Up(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&($t("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&($t("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){$t("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){$t("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&Cg(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){$t("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Yl,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let u=a*n,f=u-n,p=u+n;for(let d=0;d!==n;++d){let x=e[u+d];if(x!==e[f+d]||x!==e[p+d]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*n,f=o*n;for(let p=0;p!==n;++p)e[f+p]=e[u+p]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Hl(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Np(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Up(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}oi.prototype.ValueTypeName="";oi.prototype.TimeBufferType=Float32Array;oi.prototype.ValueBufferType=Float32Array;oi.prototype.DefaultInterpolation=ic;var Ps=class extends oi{constructor(t,e,n){super(t,e,n)}};Ps.prototype.ValueTypeName="bool";Ps.prototype.ValueBufferType=Array;Ps.prototype.DefaultInterpolation=Qo;Ps.prototype.InterpolantFactoryMethodLinear=void 0;Ps.prototype.InterpolantFactoryMethodSmooth=void 0;var Ac=class extends oi{constructor(t,e,n,s){super(t,e,n,s)}};Ac.prototype.ValueTypeName="color";var Tc=class extends oi{constructor(t,e,n,s){super(t,e,n,s)}};Tc.prototype.ValueTypeName="number";var Ec=class extends Is{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)ii.slerpFlat(r,0,o,c-a,o,c,l);return r}},Ta=class extends oi{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Ec(this.times,this.values,this.getValueSize(),t)}};Ta.prototype.ValueTypeName="quaternion";Ta.prototype.InterpolantFactoryMethodSmooth=void 0;var Ls=class extends oi{constructor(t,e,n){super(t,e,n)}};Ls.prototype.ValueTypeName="string";Ls.prototype.ValueBufferType=Array;Ls.prototype.DefaultInterpolation=Qo;Ls.prototype.InterpolantFactoryMethodLinear=void 0;Ls.prototype.InterpolantFactoryMethodSmooth=void 0;var Cc=class extends oi{constructor(t,e,n,s){super(t,e,n,s)}};Cc.prototype.ValueTypeName="vector";var Rc=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let p=c[u],d=c[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return d}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Lm=new Rc,Ic=class{constructor(t){this.manager=t!==void 0?t:Lm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Ic.DEFAULT_MATERIAL_NAME="__DEFAULT";var ho=class extends un{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Bt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},cr=class extends ho{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(un.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Bt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Hu=new be,Fp=new k,Op=new k,Ea=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ht(512,512),this.mapType=qn,this.map=null,this.mapPass=null,this.matrix=new be,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Cs,this._frameExtents=new ht(1,1),this._viewportCount=1,this._viewports=[new Ue(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Fp.setFromMatrixPosition(t.matrixWorld),e.position.copy(Fp),Op.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Op),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Hu.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Hu,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Jr||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(Hu)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Xl=new k,Wl=new ii,ki=new k,hr=class extends un{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new be,this.projectionMatrix=new be,this.projectionMatrixInverse=new be,this.coordinateSystem=fi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Xl,Wl,ki),ki.x===1&&ki.y===1&&ki.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Xl,Wl,ki.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(Xl,Wl,ki),ki.x===1&&ki.y===1&&ki.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Xl,Wl,ki.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Ts=new k,Bp=new ht,zp=new ht,Rn=class extends hr{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=sc*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(mu*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return sc*2*Math.atan(Math.tan(mu*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ts.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ts.x,Ts.y).multiplyScalar(-t/Ts.z),Ts.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ts.x,Ts.y).multiplyScalar(-t/Ts.z)}getViewSize(t,e){return this.getViewBounds(t,Bp,zp),e.subVectors(zp,Bp)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(mu*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var ju=class extends Ea{constructor(){super(new Rn(90,1,.5,500)),this.isPointLightShadow=!0}},Ca=class extends ho{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new ju}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},Ra=class extends hr{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Qu=class extends Ea{constructor(){super(new Ra(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ds=class extends ho{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(un.DEFAULT_UP),this.updateMatrix(),this.target=new un,this.shadow=new Qu}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var ur=class extends ee{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Wr=-90,qr=1,uo=class extends un{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Rn(Wr,qr,t,e);s.layers=this.layers,this.add(s);let r=new Rn(Wr,qr,t,e);r.layers=this.layers,this.add(r);let o=new Rn(Wr,qr,t,e);o.layers=this.layers,this.add(o);let a=new Rn(Wr,qr,t,e);a.layers=this.layers,this.add(a);let l=new Rn(Wr,qr,t,e);l.layers=this.layers,this.add(l);let c=new Rn(Wr,qr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===fi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Jr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),d=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=x,t.setRenderTarget(n,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,f,p),t.xr.enabled=d,n.texture.needsPMREMUpdate=!0}},Pc=class extends Rn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Rf="\\[\\]\\.:\\/",Cx=new RegExp("["+Rf+"]","g"),If="[^"+Rf+"]",Rx="[^"+Rf.replace("\\.","")+"]",Ix=/((?:WC+[\/:])*)/.source.replace("WC",If),Px=/(WCOD+)?/.source.replace("WCOD",Rx),Lx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",If),Dx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",If),Nx=new RegExp("^"+Ix+Px+Lx+Dx+"$"),Ux=["material","materials","bones","map"],ql=["__proto__","constructor","prototype"],tf=class{constructor(t,e,n){let s=n||Ge.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ge=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Cx,"")}static parseTrackName(t){let e=Nx.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Ux.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Kt("PropertyBinding: No target node found for track: "+this.path+".");return}if(ql.includes(n)||ql.includes(e.objectIndex)||ql.includes(s)||ql.includes(r)){$t("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){$t("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){$t("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){$t("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){$t("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){$t("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){$t("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){$t("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;$t("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){$t("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){$t("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(o[r]===void 0){$t("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ge.Composite=tf;Ge.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ge.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ge.prototype.GetterByBindingType=[Ge.prototype._getValue_direct,Ge.prototype._getValue_array,Ge.prototype._getValue_arrayElement,Ge.prototype._getValue_toArray];Ge.prototype.SetterByBindingTypeAndVersioning=[[Ge.prototype._setValue_direct,Ge.prototype._setValue_direct_setNeedsUpdate,Ge.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ge.prototype._setValue_array,Ge.prototype._setValue_array_setNeedsUpdate,Ge.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ge.prototype._setValue_arrayElement,Ge.prototype._setValue_arrayElement_setNeedsUpdate,Ge.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ge.prototype._setValue_fromArray,Ge.prototype._setValue_fromArray_setNeedsUpdate,Ge.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Fb=new Float32Array(1);var Ff=class Ff{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};Ff.prototype.isMatrix2=!0;var ef=Ff;function Pf(i,t,e,n){let s=Fx(n);switch(e){case yf:return i*t;case Bc:return i*t/s.components*s.byteLength;case zc:return i*t/s.components*s.byteLength;case Us:return i*t*2/s.components*s.byteLength;case kc:return i*t*2/s.components*s.byteLength;case Mf:return i*t*3/s.components*s.byteLength;case Bn:return i*t*4/s.components*s.byteLength;case Gc:return i*t*4/s.components*s.byteLength;case La:case Da:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Na:case Ua:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Hc:case Wc:return Math.max(i,16)*Math.max(t,8)/4;case Vc:case Xc:return Math.max(i,8)*Math.max(t,8)/2;case qc:case Yc:case Jc:case $c:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Zc:case Fa:case Kc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case jc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Qc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case th:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case eh:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case nh:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case ih:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case sh:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case rh:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case oh:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case ah:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case lh:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case ch:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case hh:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case uh:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case fh:case dh:case ph:return Math.ceil(i/4)*Math.ceil(t/4)*16;case mh:case gh:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Oa:case xh:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Fx(i){switch(i){case qn:case gf:return{byteLength:1,components:1};case mo:case xf:case Yn:return{byteLength:2,components:1};case Fc:case Oc:return{byteLength:2,components:4};case Li:case Uc:case On:return{byteLength:4,components:1};case _f:case vf:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Kt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function t0(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Vx(i){let t=new WeakMap;function e(l,c){let h=l.array,u=l.usage,f=h.byteLength,p=i.createBuffer();i.bindBuffer(c,p),i.bufferData(c,h,u),l.onUploadCallback();let d;if(h instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)d=i.HALF_FLOAT;else if(h instanceof Uint16Array)d=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)d=i.SHORT;else if(h instanceof Uint32Array)d=i.UNSIGNED_INT;else if(h instanceof Int32Array)d=i.INT;else if(h instanceof Int8Array)d=i.BYTE;else if(h instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:p,type:d,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:f}}function n(l,c,h){let u=c.array,f=c.updateRanges;if(i.bindBuffer(h,l),f.length===0)i.bufferSubData(h,0,u);else{f.sort(s);let p=0;for(let d=1;d<f.length;d++){let x=f[p],m=f[d];m.start<=x.start+x.count+1?x.count=Math.max(x.count,m.start+m.count-x.start):(++p,f[p]=m)}f.length=p+1;for(let d=0,x=f.length;d<x;d++){let m=f[d];i.bufferSubData(h,m.start*u.BYTES_PER_ELEMENT,u,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=t.get(l);(!u||u.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:o,update:a}}var Hx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Xx=`#ifdef USE_ALPHAHASH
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
#endif`,Wx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,qx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Yx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Zx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Jx=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,$x=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Kx=`#ifdef USE_BATCHING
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
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,jx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Qx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,t1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,e1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,n1=`#ifdef USE_IRIDESCENCE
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
#endif`,i1=`#ifdef USE_BUMPMAP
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
#endif`,s1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,r1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,o1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,a1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,l1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,c1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,h1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,u1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,f1=`#define PI 3.141592653589793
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
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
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
} // validated`,d1=`vec3 transformedNormal = objectNormal;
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
#endif`,p1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,m1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,g1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,x1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,_1="gl_FragColor = linearToOutputTexel( gl_FragColor );",v1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,y1=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,M1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,b1=`#ifdef USE_ENVMAP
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
#endif`,S1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,w1=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,A1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,T1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,E1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,C1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,R1=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,I1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,P1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,L1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,D1=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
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
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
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
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,N1=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,U1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,F1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,O1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,B1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,z1=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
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
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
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
#endif`,k1=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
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
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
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
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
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
		return 0.5 / max( gv + gl, EPSILON );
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
		float roughness = max( material.clearcoatRoughness, 0.045 );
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
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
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
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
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
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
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
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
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
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,G1=`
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
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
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
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,V1=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,H1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,X1=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,W1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,q1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Y1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Z1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,J1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,$1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,K1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,j1=`#if defined( USE_POINTS_UV )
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
#endif`,Q1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,t_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,e_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,n_=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,i_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,s_=`#ifdef USE_MORPHTARGETS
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
#endif`,r_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,o_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#ifdef DOUBLE_SIDED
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
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,a_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,l_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,c_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,h_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,u_=`#ifdef USE_NORMALMAP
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
#endif`,f_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,d_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,p_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,m_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,g_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,x_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,__=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,v_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,y_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,M_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,b_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,S_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,w_=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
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
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,A_=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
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
#endif`,T_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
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
#endif`,E_=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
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
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
}`,C_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,R_=`#ifdef USE_SKINNING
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
#endif`,I_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,P_=`#ifdef USE_SKINNING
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
#endif`,L_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,D_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,N_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,U_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,F_=`#ifdef USE_TRANSMISSION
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
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,O_=`#ifdef USE_TRANSMISSION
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
#endif`,B_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,z_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,k_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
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
#endif`,G_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,V_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,H_=`uniform sampler2D t2D;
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
}`,X_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,W_=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,q_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Y_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Z_=`#include <common>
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
}`,J_=`#if DEPTH_PACKING == 3200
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,$_=`#define DISTANCE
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
}`,K_=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,j_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Q_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,tv=`uniform float scale;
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
}`,ev=`uniform vec3 diffuse;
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
}`,nv=`#include <common>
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
}`,iv=`uniform vec3 diffuse;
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
}`,sv=`#define LAMBERT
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
}`,rv=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,ov=`#define MATCAP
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
}`,av=`#define MATCAP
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
}`,lv=`#define NORMAL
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
}`,cv=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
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
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,hv=`#define PHONG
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
}`,uv=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,fv=`#define STANDARD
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
}`,dv=`#define STANDARD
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
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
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
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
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
}`,pv=`#define TOON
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
}`,mv=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
}`,gv=`uniform float size;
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
}`,xv=`uniform vec3 diffuse;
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
}`,_v=`#include <common>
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
}`,vv=`uniform vec3 color;
uniform float opacity;
#include <common>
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
	#include <premultiplied_alpha_fragment>
}`,yv=`uniform float rotation;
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
}`,Mv=`uniform vec3 diffuse;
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
}`,ae={alphahash_fragment:Hx,alphahash_pars_fragment:Xx,alphamap_fragment:Wx,alphamap_pars_fragment:qx,alphatest_fragment:Yx,alphatest_pars_fragment:Zx,aomap_fragment:Jx,aomap_pars_fragment:$x,batching_pars_vertex:Kx,batching_vertex:jx,begin_vertex:Qx,beginnormal_vertex:t1,bsdfs:e1,iridescence_fragment:n1,bumpmap_pars_fragment:i1,clipping_planes_fragment:s1,clipping_planes_pars_fragment:r1,clipping_planes_pars_vertex:o1,clipping_planes_vertex:a1,color_fragment:l1,color_pars_fragment:c1,color_pars_vertex:h1,color_vertex:u1,common:f1,defaultnormal_vertex:d1,displacementmap_pars_vertex:p1,displacementmap_vertex:m1,emissivemap_fragment:g1,emissivemap_pars_fragment:x1,colorspace_fragment:_1,colorspace_pars_fragment:v1,envmap_fragment:y1,envmap_common_pars_fragment:M1,envmap_pars_fragment:b1,envmap_pars_vertex:S1,envmap_physical_pars_fragment:N1,envmap_vertex:w1,fog_vertex:A1,fog_pars_vertex:T1,fog_fragment:E1,fog_pars_fragment:C1,gradientmap_pars_fragment:R1,lightmap_pars_fragment:I1,lights_lambert_fragment:P1,lights_lambert_pars_fragment:L1,lights_pars_begin:D1,lights_toon_fragment:U1,lights_toon_pars_fragment:F1,lights_phong_fragment:O1,lights_phong_pars_fragment:B1,lights_physical_fragment:z1,lights_physical_pars_fragment:k1,lights_fragment_begin:G1,lights_fragment_maps:V1,lights_fragment_end:H1,lightprobes_pars_fragment:X1,logdepthbuf_fragment:W1,logdepthbuf_pars_fragment:q1,logdepthbuf_pars_vertex:Y1,logdepthbuf_vertex:Z1,map_fragment:J1,map_pars_fragment:$1,map_particle_fragment:K1,map_particle_pars_fragment:j1,metalnessmap_fragment:Q1,metalnessmap_pars_fragment:t_,morphinstance_vertex:e_,morphcolor_vertex:n_,morphnormal_vertex:i_,morphtarget_pars_vertex:s_,morphtarget_vertex:r_,normal_fragment_begin:o_,normal_fragment_maps:a_,normal_pars_fragment:l_,normal_pars_vertex:c_,normal_vertex:h_,normalmap_pars_fragment:u_,clearcoat_normal_fragment_begin:f_,clearcoat_normal_fragment_maps:d_,clearcoat_pars_fragment:p_,iridescence_pars_fragment:m_,opaque_fragment:g_,packing:x_,premultiplied_alpha_fragment:__,project_vertex:v_,dithering_fragment:y_,dithering_pars_fragment:M_,roughnessmap_fragment:b_,roughnessmap_pars_fragment:S_,shadowmap_pars_fragment:w_,shadowmap_pars_vertex:A_,shadowmap_vertex:T_,shadowmask_pars_fragment:E_,skinbase_vertex:C_,skinning_pars_vertex:R_,skinning_vertex:I_,skinnormal_vertex:P_,specularmap_fragment:L_,specularmap_pars_fragment:D_,tonemapping_fragment:N_,tonemapping_pars_fragment:U_,transmission_fragment:F_,transmission_pars_fragment:O_,uv_pars_fragment:B_,uv_pars_vertex:z_,uv_vertex:k_,worldpos_vertex:G_,background_vert:V_,background_frag:H_,backgroundCube_vert:X_,backgroundCube_frag:W_,cube_vert:q_,cube_frag:Y_,depth_vert:Z_,depth_frag:J_,distance_vert:$_,distance_frag:K_,equirect_vert:j_,equirect_frag:Q_,linedashed_vert:tv,linedashed_frag:ev,meshbasic_vert:nv,meshbasic_frag:iv,meshlambert_vert:sv,meshlambert_frag:rv,meshmatcap_vert:ov,meshmatcap_frag:av,meshnormal_vert:lv,meshnormal_frag:cv,meshphong_vert:hv,meshphong_frag:uv,meshphysical_vert:fv,meshphysical_frag:dv,meshtoon_vert:pv,meshtoon_frag:mv,points_vert:gv,points_frag:xv,shadow_vert:_v,shadow_frag:vv,sprite_vert:yv,sprite_frag:Mv},Ga=class extends In{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new ha(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Je(5,5,5),r=new yn({name:"CubemapFromEquirect",uniforms:_r(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Fn,blending:dr});r.uniforms.tEquirect.value=e;let o=new le(s,r),a=e.minFilter;return e.minFilter===gr&&(e.minFilter=Nn),new uo(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},bh=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new uo(1,10,null),this._boxMesh=new le(new Je(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===ds||t.mapping===Ns?(this._cubemapMaterial===null&&(this._cubemapMaterial=Nm(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Dm(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Nm(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Dm(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Sh(i,t,e){return new Ga(i,{minFilter:gr,generateMipmaps:t,type:Yn,colorSpace:ta,depthBuffer:e})}function vo(i,t,e){return new yn({name:i,uniforms:t,vertexShader:ae.cube_vert,fragmentShader:e,side:Fn,blending:dr,depthTest:!1,depthWrite:!1})}function Dm(i){return vo(i+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function Nm(i){return vo(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var bv=256,Um=256,Sv=512,zf=class{constructor(t){this._cubeMapGenerator=new bh(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(_h(6/r),16),bv),a=Math.min(2*o,Um),l=2/a,c=2/o,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=Sh(o,!1,!1),n.texture.minFilter=Nn);let u=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=wv());let f=this._blurMaterial.uniforms;return f.envMap.value=u.texture,f.falloff.value=-.5/(h*h),f.level.value=Math.log2(u.width/a),f.sourceSize.value=a,f.radius.value=o>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===ds||t.mapping===Ns?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(_h(s),Um),Sv);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Sh(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function wv(){return vo("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var Dt={common:{diffuse:{value:new Bt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new re},alphaMap:{value:null},alphaMapTransform:{value:new re},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new re}},envmap:{envMap:{value:null},envMapRotation:{value:new re},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new re}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new re}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new re},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new re},normalScale:{value:new ht(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new re},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new re}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new re}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new re}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Bt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Bt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new re},alphaTest:{value:0},uvTransform:{value:new re}},sprite:{diffuse:{value:new Bt(16777215)},opacity:{value:1},center:{value:new ht(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new re},alphaMap:{value:null},alphaMapTransform:{value:new re},alphaTest:{value:0}}},Ki={basic:{uniforms:Pn([Dt.common,Dt.specularmap,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.fog]),vertexShader:ae.meshbasic_vert,fragmentShader:ae.meshbasic_frag},lambert:{uniforms:Pn([Dt.common,Dt.specularmap,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.fog,Dt.lights,{emissive:{value:new Bt(0)},envMapIntensity:{value:1}}]),vertexShader:ae.meshlambert_vert,fragmentShader:ae.meshlambert_frag},phong:{uniforms:Pn([Dt.common,Dt.specularmap,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.fog,Dt.lights,{emissive:{value:new Bt(0)},specular:{value:new Bt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ae.meshphong_vert,fragmentShader:ae.meshphong_frag},standard:{uniforms:Pn([Dt.common,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.roughnessmap,Dt.metalnessmap,Dt.fog,Dt.lights,{emissive:{value:new Bt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ae.meshphysical_vert,fragmentShader:ae.meshphysical_frag},toon:{uniforms:Pn([Dt.common,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.gradientmap,Dt.fog,Dt.lights,{emissive:{value:new Bt(0)}}]),vertexShader:ae.meshtoon_vert,fragmentShader:ae.meshtoon_frag},matcap:{uniforms:Pn([Dt.common,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.fog,{matcap:{value:null}}]),vertexShader:ae.meshmatcap_vert,fragmentShader:ae.meshmatcap_frag},points:{uniforms:Pn([Dt.points,Dt.fog]),vertexShader:ae.points_vert,fragmentShader:ae.points_frag},dashed:{uniforms:Pn([Dt.common,Dt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ae.linedashed_vert,fragmentShader:ae.linedashed_frag},depth:{uniforms:Pn([Dt.common,Dt.displacementmap]),vertexShader:ae.depth_vert,fragmentShader:ae.depth_frag},normal:{uniforms:Pn([Dt.common,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,{opacity:{value:1}}]),vertexShader:ae.meshnormal_vert,fragmentShader:ae.meshnormal_frag},sprite:{uniforms:Pn([Dt.sprite,Dt.fog]),vertexShader:ae.sprite_vert,fragmentShader:ae.sprite_frag},background:{uniforms:{uvTransform:{value:new re},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ae.background_vert,fragmentShader:ae.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new re}},vertexShader:ae.backgroundCube_vert,fragmentShader:ae.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ae.cube_vert,fragmentShader:ae.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ae.equirect_vert,fragmentShader:ae.equirect_frag},distance:{uniforms:Pn([Dt.common,Dt.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ae.distance_vert,fragmentShader:ae.distance_frag},shadow:{uniforms:Pn([Dt.lights,Dt.fog,{color:{value:new Bt(0)},opacity:{value:1}}]),vertexShader:ae.shadow_vert,fragmentShader:ae.shadow_frag}};Ki.physical={uniforms:Pn([Ki.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new re},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new re},clearcoatNormalScale:{value:new ht(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new re},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new re},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new re},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new re},sheen:{value:0},sheenColor:{value:new Bt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new re},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new re},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new re},transmissionSamplerSize:{value:new ht},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new re},attenuationDistance:{value:0},attenuationColor:{value:new Bt(0)},specularColor:{value:new Bt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new re},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new re},anisotropyVector:{value:new ht},anisotropyMap:{value:null},anisotropyMapTransform:{value:new re}}]),vertexShader:ae.meshphysical_vert,fragmentShader:ae.meshphysical_frag};var yh={r:0,b:0,g:0},Av=new be,e0=new re;e0.set(-1,0,0,0,1,0,0,0,1);function Tv(i,t,e,n,s,r){let o=new Bt(0),a=s===!0?0:1,l,c,h=null,u=0,f=null,p=new WeakMap,d=null;function x(b){let M=b.isScene===!0?b.background:null;if(M&&M.isTexture){let _=M.mapping;(_===ds||_===Ns||_===mr||_===Pa)&&b.backgroundBlurriness>0&&M.isPMREMTexture===!1?M=m(b):M=t.get(M)}return M}function m(b){let M=b.background,_=p.get(b);_===void 0&&(_={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){_.texture.removeEventListener("dispose",_.onTextureDispose),_.texture=null,_.renderTarget.dispose(),_.renderTarget=null}},p.set(b,_));let w=b.backgroundBlurriness;if(_.texture!==M||_.version!==M.pmremVersion||_.blurriness!==w){let I=M.image;if(!(I&&(M.isCubeTexture===!0?I.length===6&&I.includes(void 0)===!1:I.height>0)))return null;d===null&&(d=new zf(i)),_.renderTarget=d.fromTexture(M,w,_.renderTarget),_.texture!==M&&(_.texture!==null&&_.texture.removeEventListener("dispose",_.onTextureDispose),M.addEventListener("dispose",_.onTextureDispose),_.texture=M),_.version=M.pmremVersion,_.blurriness=w}return _.renderTarget.texture}function g(b){let M=!1,_=x(b);_===null?S(o,a):_&&_.isColor&&(S(_,1),M=!0);let w=i.xr.getEnvironmentBlendMode();w==="additive"?e.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||M)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(b,M){let _=x(M);_&&_.isCubeTexture?(c===void 0&&(c=new le(new Je(1,1,1),new yn({name:"BackgroundCubeMaterial",uniforms:_r(Ki.backgroundCube.uniforms),vertexShader:Ki.backgroundCube.vertexShader,fragmentShader:Ki.backgroundCube.fragmentShader,side:Fn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(w,I,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Av.makeRotationFromEuler(M.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(e0),c.material.toneMapped=ye.getTransfer(_.colorSpace)!==Ce,(h!==_||u!==_.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,h=_,u=_.version,f=i.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new le(new Re(2,2),new yn({name:"BackgroundMaterial",uniforms:_r(Ki.background.uniforms),vertexShader:Ki.background.vertexShader,fragmentShader:Ki.background.fragmentShader,side:Zi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=ye.getTransfer(_.colorSpace)!==Ce,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(h!==_||u!==_.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,h=_,u=_.version,f=i.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null))}function S(b,M){b.getRGB(yh,Cf(i)),e.buffers.color.setClear(yh.r,yh.g,yh.b,M,r)}function y(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),p=new WeakMap,d!==null&&(d.dispose(),d=null)}return{getClearColor:function(){return o},setClearColor:function(b,M=1){o.set(b),a=M,S(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(b){a=b,S(o,a)},render:g,addToRenderList:v,dispose:y}}function Ev(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(D,N,C,P,B){let V=!1,R=u(D,P,C,N);r!==R&&(r=R,c(r.object)),V=p(D,P,C,B),V&&d(D,P,C,B),B!==null&&t.update(B,i.ELEMENT_ARRAY_BUFFER),(V||o)&&(o=!1,y(D,N,C,P),B!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(B).buffer))}function l(){return i.createVertexArray()}function c(D){return i.bindVertexArray(D)}function h(D){return i.deleteVertexArray(D)}function u(D,N,C,P){let B=P.wireframe===!0,V=n[N.id];V===void 0&&(V={},n[N.id]=V);let R=D.isInstancedMesh===!0?D.id:0,G=V[R];G===void 0&&(G={},V[R]=G);let U=G[C.id];U===void 0&&(U={},G[C.id]=U);let q=U[B];return q===void 0&&(q=f(l()),U[B]=q),q}function f(D){let N=[],C=[],P=[];for(let B=0;B<e;B++)N[B]=0,C[B]=0,P[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:C,attributeDivisors:P,object:D,attributes:{},index:null}}function p(D,N,C,P){let B=r.attributes,V=N.attributes,R=0,G=C.getAttributes();for(let U in G)if(G[U].location>=0){let O=B[U],Y=V[U];if(Y===void 0&&(U==="instanceMatrix"&&D.instanceMatrix&&(Y=D.instanceMatrix),U==="instanceColor"&&D.instanceColor&&(Y=D.instanceColor)),O===void 0||O.attribute!==Y||Y&&O.data!==Y.data)return!0;R++}return r.attributesNum!==R||r.index!==P}function d(D,N,C,P){let B={},V=N.attributes,R=0,G=C.getAttributes();for(let U in G)if(G[U].location>=0){let O=V[U];O===void 0&&(U==="instanceMatrix"&&D.instanceMatrix&&(O=D.instanceMatrix),U==="instanceColor"&&D.instanceColor&&(O=D.instanceColor));let Y={};Y.attribute=O,O&&O.data&&(Y.data=O.data),B[U]=Y,R++}r.attributes=B,r.attributesNum=R,r.index=P}function x(){let D=r.newAttributes;for(let N=0,C=D.length;N<C;N++)D[N]=0}function m(D){g(D,0)}function g(D,N){let C=r.newAttributes,P=r.enabledAttributes,B=r.attributeDivisors;C[D]=1,P[D]===0&&(i.enableVertexAttribArray(D),P[D]=1),B[D]!==N&&(i.vertexAttribDivisor(D,N),B[D]=N)}function v(){let D=r.newAttributes,N=r.enabledAttributes;for(let C=0,P=N.length;C<P;C++)N[C]!==D[C]&&(i.disableVertexAttribArray(C),N[C]=0)}function S(D,N,C,P,B,V,R){R===!0?i.vertexAttribIPointer(D,N,C,B,V):i.vertexAttribPointer(D,N,C,P,B,V)}function y(D,N,C,P){x();let B=P.attributes,V=C.getAttributes(),R=N.defaultAttributeValues;for(let G in V){let U=V[G];if(U.location>=0){let q=B[G];if(q===void 0&&(G==="instanceMatrix"&&D.instanceMatrix&&(q=D.instanceMatrix),G==="instanceColor"&&D.instanceColor&&(q=D.instanceColor)),q!==void 0){let O=q.normalized,Y=q.itemSize,$=t.get(q);if($===void 0)continue;let H=$.buffer,nt=$.type,Z=$.bytesPerElement,it=nt===i.INT||nt===i.UNSIGNED_INT||q.gpuType===Uc;if(q.isInterleavedBufferAttribute){let F=q.data,tt=F.isInterleavedBuffer===!0?F.stride:F.itemSize,pt=q.offset;if(F.isInstancedInterleavedBuffer||F.isInstancedBufferAttribute){for(let mt=0;mt<U.locationSize;mt++)g(U.location+mt,F.meshPerAttribute);D.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=F.meshPerAttribute*F.count)}else for(let mt=0;mt<U.locationSize;mt++)m(U.location+mt);i.bindBuffer(i.ARRAY_BUFFER,H);for(let mt=0;mt<U.locationSize;mt++)S(U.location+mt,Y/U.locationSize,nt,O,tt*Z,(pt+Y/U.locationSize*mt)*Z,it)}else{if(q.isInstancedBufferAttribute){for(let F=0;F<U.locationSize;F++)g(U.location+F,q.meshPerAttribute);D.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let F=0;F<U.locationSize;F++)m(U.location+F);i.bindBuffer(i.ARRAY_BUFFER,H);for(let F=0;F<U.locationSize;F++)S(U.location+F,Y/U.locationSize,nt,O,Y*Z,Y/U.locationSize*F*Z,it)}}else if(R!==void 0){let O=R[G];if(O!==void 0)switch(O.length){case 2:i.vertexAttrib2fv(U.location,O);break;case 3:i.vertexAttrib3fv(U.location,O);break;case 4:i.vertexAttrib4fv(U.location,O);break;default:i.vertexAttrib1fv(U.location,O)}}}}v()}function b(){I();for(let D in n){let N=n[D];for(let C in N){let P=N[C];for(let B in P){let V=P[B];for(let R in V)h(V[R].object),delete V[R];delete P[B]}}delete n[D]}}function M(D){if(n[D.id]===void 0)return;let N=n[D.id];for(let C in N){let P=N[C];for(let B in P){let V=P[B];for(let R in V)h(V[R].object),delete V[R];delete P[B]}}delete n[D.id]}function _(D){for(let N in n){let C=n[N];for(let P in C){let B=C[P];if(B[D.id]===void 0)continue;let V=B[D.id];for(let R in V)h(V[R].object),delete V[R];delete B[D.id]}}}function w(D){for(let N in n){let C=n[N],P=D.isInstancedMesh===!0?D.id:0,B=C[P];if(B!==void 0){for(let V in B){let R=B[V];for(let G in R)h(R[G].object),delete R[G];delete B[V]}delete C[P],Object.keys(C).length===0&&delete n[N]}}}function I(){A(),o=!0,r!==s&&(r=s,c(r.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:I,resetDefaultState:A,dispose:b,releaseStatesOfGeometry:M,releaseStatesOfObject:w,releaseStatesOfProgram:_,initAttributes:x,enableAttribute:m,disableUnusedAttributes:v}}function Cv(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function o(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function a(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let f=0;for(let p=0;p<h;p++)f+=c[p];e.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function Rv(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let _=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(_){return!(_!==Bn&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(_){let w=_===Yn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(_!==qn&&_!==On&&!w&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Kt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&Kt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&Kt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),d=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),b=i.getParameter(i.MAX_SAMPLES),M=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:p,maxVertexTextures:d,maxTextureSize:x,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:v,maxVaryings:S,maxFragmentUniforms:y,maxSamples:b,samples:M}}function Iv(i){let t=this,e=null,n=0,s=!1,r=!1,o=new Ei,a=new re,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let p=u.length!==0||f||n!==0||s;return s=f,n=u.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,p){let d=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,g=i.get(u);if(!s||d===null||d.length===0||r&&!m)r?h(null):c();else{let v=r?0:n,S=v*4,y=g.clippingState||null;l.value=y,y=h(d,f,S,p);for(let b=0;b!==S;++b)y[b]=e[b];g.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,p,d){let x=u!==null?u.length:0,m=null;if(x!==0){if(m=l.value,d!==!0||m===null){let g=p+x*4,v=f.matrixWorldInverse;a.getNormalMatrix(v),(m===null||m.length<g)&&(m=new Float32Array(g));for(let S=0,y=p;S!==x;++S,y+=4)o.copy(u[S]).applyMatrix4(v,a),o.normal.toArray(m,y),m[y+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}var Fm=256,Pv=3,Lv=20,n0=256,i0=16,Dv=3,Nv=new k,Uv=new Bt,_o=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new bh(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=Nv}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,f=l.autoClearColor,p=l.autoClearDepth,d=l.autoClearStencil,x=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(t.background=l.getClearColor(Uv));let m=new uo(n,s,h);return m.position.copy(a),m.update(l,t),l.autoClear=u,l.autoClearColor=f,l.autoClearDepth=p,l.autoClearStencil=d,t.background=x,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Fm,_h(t))}_fromTexture(t,e){t.mapping===ds||t.mapping===Ns?this._setSize(t.image.length===0?Fm:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Sh(t,!1,!1),n=Math.log2(t)-Pv;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Sh(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Fv(),this._integrationMaterial=Ov());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/i0);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-Dv)r.roughness.value=a,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(n0*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Bv());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function Fv(){return vo("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${n0}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Ov(){return vo("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:i0}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Bv(){return vo("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Lv}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function zv(i){let t=new WeakMap,e=new WeakMap,n=null;function s(f,p=!1){return f==null?null:p?o(f):r(f)}function r(f){if(f&&f.isTexture){let p=f.mapping;if(p===mr||p===Pa)if(t.has(f)){let d=t.get(f).texture;return a(d,f.mapping)}else{let d=f.image;if(d&&d.height>0){let x=new Ga(d.height);return x.fromEquirectangularTexture(i,f),t.set(f,x),f.addEventListener("dispose",c),a(x.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let p=f.mapping,d=p===mr||p===Pa,x=p===ds||p===Ns;if(d||x){let m=e.get(f),g=m!==void 0?m.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==g)return n===null&&(n=new _o(i)),m=d?n.fromEquirectangular(f,m):n.fromCubemap(f,m),m.texture.pmremVersion=f.pmremVersion,e.set(f,m),m.texture;if(m!==void 0)return m.texture;{let v=f.image;return d&&v&&v.height>0||x&&v&&l(v)?(n===null&&(n=new _o(i)),m=d?n.fromEquirectangular(f):n.fromCubemap(f),m.texture.pmremVersion=f.pmremVersion,e.set(f,m),f.addEventListener("dispose",h),m.texture):null}}}return f}function a(f,p){return p===mr?f.mapping=ds:p===Pa&&(f.mapping=Ns),f}function l(f){let p=0,d=6;for(let x=0;x<d;x++)f[x]!==void 0&&p++;return p===d}function c(f){let p=f.target;p.removeEventListener("dispose",c);let d=t.get(p);d!==void 0&&(t.delete(p),d.dispose())}function h(f){let p=f.target;p.removeEventListener("dispose",h);let d=e.get(p);d!==void 0&&(e.delete(p),d.dispose())}function u(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function kv(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&di("WebGLRenderer: "+n+" extension not supported."),s}}}function Gv(i,t,e,n){let s={},r=new WeakMap,o=new FinalizationRegistry(d=>delete s[d]);function a(d){l(d.target)}function l(d){d.index!==null&&t.remove(d.index);for(let m in d.attributes)t.remove(d.attributes[m]);d.removeEventListener("dispose",a),delete s[d.id],o.unregister(d);let x=r.get(d);x&&(t.remove(x),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function c(d,x){return s[x.id]!==void 0||(x.addEventListener("dispose",a),s[x.id]=new WeakRef(x),o.register(x,x.id,x),e.memory.geometries++),x}function h(d){let x=d.attributes;for(let m in x)t.update(x[m],i.ARRAY_BUFFER)}function u(d){let x=d.index,m=d.attributes.position,g=0;if(m===void 0)return;let v=x!==null?x.count:m.count-1,S=m.count>=65535?eo:to,y=new S(Math.ceil(v/3)*6,1),b=y.array;if(x!==null){let _=x.array;g=x.version;for(let w=0,I=0;w<v;w+=3){let A=_[w+0],D=_[w+1],N=_[w+2];b[I++]=A,b[I++]=D,b[I++]=D,b[I++]=N,b[I++]=N,b[I++]=A}}else{g=m.version;for(let _=0,w=0;_<v;_+=3){let I=_+0,A=_+1,D=_+2;b[w++]=I,b[w++]=A,b[w++]=A,b[w++]=D,b[w++]=D,b[w++]=I}}y.version=g;let M=r.get(d);M&&t.remove(M),r.set(d,y)}function f(d){let x=r.get(d);if(x){let m=d.index;m!==null&&x.version<m.version&&u(d)}else u(d);return r.get(d)}function p(){for(let d in s){let x=s[d].deref();x!==void 0&&l(x)}}return{get:c,update:h,getWireframeAttribute:f,dispose:p}}function Vv(i,t,e){let n;function s(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,f){i.drawElements(n,f,r,u*o),e.update(f,n,1)}function c(u,f,p){p!==0&&(i.drawElementsInstanced(n,f,r,u*o,p),e.update(f,n,p))}function h(u,f,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,u,0,p);let x=0;for(let m=0;m<p;m++)x+=f[m];e.update(x,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Hv(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:$t("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Xv(i,t,e){let n=new WeakMap,s=new Ue;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(a);if(f===void 0||f.count!==u){let I=function(){_.dispose(),n.delete(a),a.removeEventListener("dispose",I)};f!==void 0&&f.texture.dispose();let p=a.morphAttributes.position!==void 0,d=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],S=0;p===!0&&(S=1),d===!0&&(S=2),x===!0&&(S=3);let y=a.attributes.position.count*S,b=1;y>t.maxTextureSize&&(b=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let M=new Float32Array(y*b*4*u),_=new sa(M,y,b,u);_.type=On,_.needsUpdate=!0;let w=S*4;for(let A=0;A<u;A++){let D=m[A],N=g[A],C=v[A],P=y*b*4*A;for(let B=0;B<D.count;B++){let V=B*w;p===!0&&(s.fromBufferAttribute(D,B),M[P+V+0]=s.x,M[P+V+1]=s.y,M[P+V+2]=s.z,M[P+V+3]=0),d===!0&&(s.fromBufferAttribute(N,B),M[P+V+4]=s.x,M[P+V+5]=s.y,M[P+V+6]=s.z,M[P+V+7]=0),x===!0&&(s.fromBufferAttribute(C,B),M[P+V+8]=s.x,M[P+V+9]=s.y,M[P+V+10]=s.z,M[P+V+11]=C.itemSize===4?s.w:1)}}f={count:u,texture:_,size:new ht(y,b)},n.set(a,f),a.addEventListener("dispose",I)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let p=0;for(let x=0;x<c.length;x++)p+=c[x];let d=a.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",d),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function Wv(i,t,e,n,s){let r=new WeakMap;function o(c){let h=s.render.frame,u=c.geometry,f=t.get(c,u);if(r.get(f)!==h&&(t.update(f),r.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let p=c.skeleton;r.get(p)!==h&&(p.update(),r.set(p,h))}return f}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var qv={[lf]:"LINEAR_TONE_MAPPING",[cf]:"REINHARD_TONE_MAPPING",[hf]:"CINEON_TONE_MAPPING",[uf]:"ACES_FILMIC_TONE_MAPPING",[ff]:"AGX_TONE_MAPPING",[df]:"NEUTRAL_TONE_MAPPING",[Ia]:"CUSTOM_TONE_MAPPING"};function Yv(i,t,e,n,s,r){let o=new In(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new ee;h.setAttribute("position",new Mt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Mt([0,2,0,0,2,0],2));let u=new _c({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new le(h,u),p=new Ra(-1,1,1,-1,0,1),d=null,x=null,m=!1,g,v=null,S=[],y=!1,b=performance.now();this.setSize=function(M,_){o.setSize(M,_),a!==null&&a.setSize(M,_),l!==null&&l.setSize(M,_);for(let w=0;w<S.length;w++){let I=S[w];I.setSize&&I.setSize(M,_)}},this.setEffects=function(M){S=M,y=S.length>0&&S[0].isRenderPass===!0;let _=o.width,w=o.height;S.length>0&&a===null&&(a=new In(_,w,{type:Yn,depthBuffer:!1,stencilBuffer:!1}),l=new In(_,w,{type:Yn,depthBuffer:!1,stencilBuffer:!1}));let I=s===!0&&S.some(A=>A.needsDepthTexture===!0);I!==(o.depthTexture!==null)&&(I===!0&&c===null&&(c=new fs(_,w),r===!0&&(c.format=Ji,c.type=xr)),o.dispose(),o.depthTexture=I?c:null,o.resolveDepthBuffer=I,o.storeMultisampledDepthBuffer=I);for(let A=0;A<S.length;A++){let D=S[A];D.setSize&&D.setSize(_,w),I&&D.needsDepthTexture===!0&&D.setDepthTexture&&D.setDepthTexture(c)}},this.begin=function(M,_){if(m||M.toneMapping===xi&&S.length===0)return!1;if(v=_,_!==null){let w=_.width,I=_.height;(o.width!==w||o.height!==I)&&this.setSize(w,I)}return y===!1&&M.setRenderTarget(o),g=M.toneMapping,M.toneMapping=xi,!0},this.hasRenderPass=function(){return y},this.end=function(M){M.toneMapping=g,m=!0;let _=performance.now(),w=(_-b)/1e3;b=_;let I=o,A=a;for(let D=0;D<S.length;D++){let N=S[D];N.enabled!==!1&&(N.render(M,A,I,w),N.needsSwap!==!1&&(I=A,A=A===a?l:a))}if(d!==M.outputColorSpace||x!==M.toneMapping){d=M.outputColorSpace,x=M.toneMapping,u.defines={},ye.getTransfer(d)===Ce&&(u.defines.SRGB_TRANSFER="");let D=qv[x];D&&(u.defines[D]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=I.texture,M.setRenderTarget(v),M.render(f,p),v=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var s0=new Un,r0=new fs(1,1),o0=new ua(1),a0=new sa,l0=new ac,c0=new ha,Om=[],Bm=[],zm=new Float32Array(16),km=new Float32Array(9),Gm=new Float32Array(4);function yo(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Om[s];if(r===void 0&&(r=new Float32Array(s),Om[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function pn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function mn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Ah(i,t){let e=Bm[t];e===void 0&&(e=new Int32Array(t),Bm[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Zv(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Jv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(pn(e,t))return;i.uniform2fv(this.addr,t),mn(e,t)}}function $v(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(pn(e,t))return;i.uniform3fv(this.addr,t),mn(e,t)}}function Kv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(pn(e,t))return;i.uniform4fv(this.addr,t),mn(e,t)}}function jv(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(pn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),mn(e,t)}else{if(pn(e,n))return;Gm.set(n),i.uniformMatrix2fv(this.addr,!1,Gm),mn(e,n)}}function Qv(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(pn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),mn(e,t)}else{if(pn(e,n))return;km.set(n),i.uniformMatrix3fv(this.addr,!1,km),mn(e,n)}}function ty(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(pn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),mn(e,t)}else{if(pn(e,n))return;zm.set(n),i.uniformMatrix4fv(this.addr,!1,zm),mn(e,n)}}function ey(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function ny(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(pn(e,t))return;i.uniform2iv(this.addr,t),mn(e,t)}}function iy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(pn(e,t))return;i.uniform3iv(this.addr,t),mn(e,t)}}function sy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(pn(e,t))return;i.uniform4iv(this.addr,t),mn(e,t)}}function ry(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function oy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(pn(e,t))return;i.uniform2uiv(this.addr,t),mn(e,t)}}function ay(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(pn(e,t))return;i.uniform3uiv(this.addr,t),mn(e,t)}}function ly(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(pn(e,t))return;i.uniform4uiv(this.addr,t),mn(e,t)}}function Th(i){return i.version===0&&(i.compareFunction=wf,i.needsUpdate=!0),i}function cy(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Th(r0):r=s0,e.setTexture2D(t||r,s)}function hy(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||l0,s)}function uy(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Th(o0):r=c0,e.setTextureCube(t||r,s)}function fy(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||a0,s)}function dy(i){switch(i){case 5126:return Zv;case 35664:return Jv;case 35665:return $v;case 35666:return Kv;case 35674:return jv;case 35675:return Qv;case 35676:return ty;case 5124:case 35670:return ey;case 35667:case 35671:return ny;case 35668:case 35672:return iy;case 35669:case 35673:return sy;case 5125:return ry;case 36294:return oy;case 36295:return ay;case 36296:return ly;case 35678:case 36198:case 36298:case 36306:case 35682:return cy;case 35679:case 36299:case 36307:return hy;case 35680:case 36300:case 36308:case 36293:return uy;case 36289:case 36303:case 36311:case 36292:return fy}}function py(i,t){i.uniform1fv(this.addr,t)}function my(i,t){let e=yo(t,this.size,2);i.uniform2fv(this.addr,e)}function gy(i,t){let e=yo(t,this.size,3);i.uniform3fv(this.addr,e)}function xy(i,t){let e=yo(t,this.size,4);i.uniform4fv(this.addr,e)}function _y(i,t){let e=yo(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function vy(i,t){let e=yo(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function yy(i,t){let e=yo(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function My(i,t){i.uniform1iv(this.addr,t)}function by(i,t){i.uniform2iv(this.addr,t)}function Sy(i,t){i.uniform3iv(this.addr,t)}function wy(i,t){i.uniform4iv(this.addr,t)}function Ay(i,t){i.uniform1uiv(this.addr,t)}function Ty(i,t){i.uniform2uiv(this.addr,t)}function Ey(i,t){i.uniform3uiv(this.addr,t)}function Cy(i,t){i.uniform4uiv(this.addr,t)}function Ry(i,t,e){let n=this.cache,s=t.length,r=Ah(e,s);pn(n,r)||(i.uniform1iv(this.addr,r),mn(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=Th(r0):o=s0;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function Iy(i,t,e){let n=this.cache,s=t.length,r=Ah(e,s);pn(n,r)||(i.uniform1iv(this.addr,r),mn(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||l0,r[o])}function Py(i,t,e){let n=this.cache,s=t.length,r=Ah(e,s);pn(n,r)||(i.uniform1iv(this.addr,r),mn(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=Th(o0):o=c0;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function Ly(i,t,e){let n=this.cache,s=t.length,r=Ah(e,s);pn(n,r)||(i.uniform1iv(this.addr,r),mn(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||a0,r[o])}function Dy(i){switch(i){case 5126:return py;case 35664:return my;case 35665:return gy;case 35666:return xy;case 35674:return _y;case 35675:return vy;case 35676:return yy;case 5124:case 35670:return My;case 35667:case 35671:return by;case 35668:case 35672:return Sy;case 35669:case 35673:return wy;case 5125:return Ay;case 36294:return Ty;case 36295:return Ey;case 36296:return Cy;case 35678:case 36198:case 36298:case 36306:case 35682:return Ry;case 35679:case 36299:case 36307:return Iy;case 35680:case 36300:case 36308:case 36293:return Py;case 36289:case 36303:case 36311:case 36292:return Ly}}var kf=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=dy(e.type)}},Gf=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Dy(e.type)}},Vf=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},Of=/(\w+)(\])?(\[|\.)?/g;function Vm(i,t){i.seq.push(t),i.map[t.id]=t}function Ny(i,t,e){let n=i.name,s=n.length;for(Of.lastIndex=0;;){let r=Of.exec(n),o=Of.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Vm(e,c===void 0?new kf(a,i,t):new Gf(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new Vf(a),Vm(e,u)),e=u}}}var xo=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);Ny(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function Hm(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Uy=37297,Fy=0;function Oy(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Xm=new re;function By(i){ye._getMatrix(Xm,ye.workingColorSpace,i);let t=`mat3( ${Xm.elements.map(e=>e.toFixed(4))} )`;switch(ye.getTransfer(i)){case ea:return[t,"LinearTransferOETF"];case Ce:return[t,"sRGBTransferOETF"];default:return Kt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Wm(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+Oy(i.getShaderSource(t),a)}else return r}function zy(i,t){let e=By(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var ky={[lf]:"Linear",[cf]:"Reinhard",[hf]:"Cineon",[uf]:"ACESFilmic",[ff]:"AgX",[df]:"Neutral",[Ia]:"Custom"};function Gy(i,t){let e=ky[t];return e===void 0?(Kt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Mh=new k;function Vy(){ye.getLuminanceCoefficients(Mh);let i=Mh.x.toFixed(4),t=Mh.y.toFixed(4),e=Mh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Hy(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ka).join(`
`)}function Xy(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Wy(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function ka(i){return i!==""}function qm(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Ym(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var qy=/^[ \t]*#include +<([\w\d./]+)>/gm;function Hf(i){return i.replace(qy,Yy)}function Yy(i,t){let e=ae[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Hf(e)}var Zy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Zm(i){return i.replace(Zy,Jy)}function Jy(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Jm(i){let t=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var $y={[fr]:"SHADOWMAP_TYPE_PCF",[fo]:"SHADOWMAP_TYPE_VSM"};function Ky(i){return $y[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var jy={[Ns]:"ENVMAP_MODE_REFRACTION"};function Qy(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":jy[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var tM={[Dc]:"ENVMAP_BLENDING_MULTIPLY",[am]:"ENVMAP_BLENDING_MIX",[lm]:"ENVMAP_BLENDING_ADD"};function eM(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":tM[i.combine]||"ENVMAP_BLENDING_NONE"}function nM(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=Ky(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Qy(e),u=eM(e),f=Hy(e),p=Xy(r),d=s.createProgram(),x,m,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(ka).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(ka).join(`
`),m.length>0&&(m+=`
`)):(x=[Jm(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ka).join(`
`),m=[Jm(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==xi?"#define TONE_MAPPING":"",e.toneMapping!==xi?ae.tonemapping_pars_fragment:"",e.toneMapping!==xi?Gy("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ae.colorspace_pars_fragment,zy("linearToOutputTexel",e.outputColorSpace),Vy(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ka).join(`
`)),o=Hf(o),o=qm(o,e),o=Ym(o,e),a=Hf(a),a=qm(a,e),a=Ym(a,e),o=Zm(o),a=Zm(a),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,x=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",e.glslVersion===Tf?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Tf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let v=g+x+o,S=g+m+a,y=Hm(s,s.VERTEX_SHADER,v),b=Hm(s,s.FRAGMENT_SHADER,S);s.attachShader(d,y),s.attachShader(d,b),e.index0AttributeName!==void 0?s.bindAttribLocation(d,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(d,0,"position"),s.linkProgram(d);function M(A){if(i.debug.checkShaderErrors){let D=s.getProgramInfoLog(d)||"",N=s.getShaderInfoLog(y)||"",C=s.getShaderInfoLog(b)||"",P=D.trim(),B=N.trim(),V=C.trim(),R=!0,G=!0;if(s.getProgramParameter(d,s.LINK_STATUS)===!1)if(R=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,d,y,b);else{let U=Wm(s,y,"vertex"),q=Wm(s,b,"fragment");$t("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(d,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+P+`
`+U+`
`+q)}else P!==""?Kt("WebGLProgram: Program Info Log:",P):(B===""||V==="")&&(G=!1);G&&(A.diagnostics={runnable:R,programLog:P,vertexShader:{log:B,prefix:x},fragmentShader:{log:V,prefix:m}})}s.deleteShader(y),s.deleteShader(b),_=new xo(s,d),w=Wy(s,d)}let _;this.getUniforms=function(){return _===void 0&&M(this),_};let w;this.getAttributes=function(){return w===void 0&&M(this),w};let I=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=s.getProgramParameter(d,Uy)),I},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(d),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Fy++,this.cacheKey=t,this.usedTimes=1,this.program=d,this.vertexShader=y,this.fragmentShader=b,this}var iM=0,Xf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Wf(t),e.set(t,n)),n}},Wf=class{constructor(t){this.id=iM++,this.code=t,this.usedTimes=0}};function sM(i){return i===Us||i===Fa||i===Oa}function rM(i,t,e,n,s,r){let o=new ra,a=new Xf,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(_){return l.add(_),_===0?"uv":`uv${_}`}function d(_,w,I,A,D,N){let C=A.fog,P=D.geometry,B=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?A.environment:null,V=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,R=t.get(_.envMap||B,V),G=f[_.type],U=n.precision;_.precision!==null&&(U=n.getMaxPrecision(_.precision),U!==_.precision&&Kt("WebGLProgram.getParameters:",_.precision,"not supported, using",U,"instead."));let q=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,O=q!==void 0?q.length:0,Y=0;P.morphAttributes.position!==void 0&&(Y=1),P.morphAttributes.normal!==void 0&&(Y=2),P.morphAttributes.color!==void 0&&(Y=3);let $,H,nt,Z;if(G){let Lt=Ki[G];$=Lt.vertexShader,H=Lt.fragmentShader}else{$=_.vertexShader,H=_.fragmentShader;let Lt=a.getVertexShaderStage(_),fe=a.getFragmentShaderStage(_);a.update(_,Lt,fe),nt=Lt.id,Z=fe.id}let it=i.getRenderTarget(),F=i.state.buffers.depth.getReversed(),tt=D.isInstancedMesh===!0,pt=D.isBatchedMesh===!0,mt=!!_.map,It=!!_.matcap,Gt=!!R,at=Gt&&R.isPMREMTexture===!0,_t=!!_.aoMap,gt=!!_.lightMap,Ut=!!_.bumpMap&&_.wireframe===!1,Ct=!!_.normalMap,oe=!!_.displacementMap,Wt=!!_.emissiveMap,me=!!_.metalnessMap,_e=!!_.roughnessMap,Ae=_.anisotropy>0,W=_.clearcoat>0,rn=_.diffuseRoughness>0,ge=_.dispersion>0,De=_.retroreflectivity>0,bt=_.iridescence>0,$e=_.sheen>0,Jt=_.transmission>0,ne=Ae&&!!_.anisotropyMap,L=W&&!!_.clearcoatMap,T=W&&!!_.clearcoatNormalMap,K=W&&!!_.clearcoatRoughnessMap,ut=rn&&!!_.diffuseRoughnessMap,ct=bt&&!!_.iridescenceMap,St=bt&&!!_.iridescenceThicknessMap,At=$e&&!!_.sheenColorMap,rt=$e&&!!_.sheenRoughnessMap,ot=!!_.specularMap,wt=!!_.specularColorMap,Ot=!!_.specularIntensityMap,z=Jt&&!!_.transmissionMap,st=Jt&&!!_.thicknessMap,ft=!!_.gradientMap,yt=!!_.alphaMap,Rt=_.alphaTest>0,Pt=!!_.alphaHash,jt=!!_.extensions,dt=xi;_.toneMapped&&(it===null||it.isXRRenderTarget===!0)&&(dt=i.toneMapping);let he=at?R.isCompressedCubeTexture?R.image[0].mipmaps:R.mipmaps:null,Xt={shaderID:G,shaderType:_.type,shaderName:_.name,vertexShader:$,fragmentShader:H,defines:_.defines,customVertexShaderID:nt,customFragmentShaderID:Z,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:U,batching:pt,batchingColor:pt&&D._colorsTexture!==null,instancing:tt,instancingColor:tt&&D.instanceColor!==null,instancingMorph:tt&&D.morphTexture!==null,outputColorSpace:it===null?i.outputColorSpace:it.isXRRenderTarget===!0?it.texture.colorSpace:ye.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:mt,matcap:It,envMap:Gt,envMapMode:Gt&&R.mapping,envMapPMREM:at,envMapMaxLod:at?he.length-1:null,envMapSize:at?he[0].width:null,aoMap:_t,lightMap:gt,bumpMap:Ut,normalMap:Ct,displacementMap:oe,emissiveMap:Wt,normalMapObjectSpace:Ct&&_.normalMapType===um,normalMapTangentSpace:Ct&&_.normalMapType===Ba,packedNormalMap:Ct&&_.normalMapType===Ba&&sM(_.normalMap.format),metalnessMap:me,roughnessMap:_e,anisotropy:Ae,anisotropyMap:ne,clearcoat:W,clearcoatMap:L,clearcoatNormalMap:T,clearcoatRoughnessMap:K,diffuseRoughness:rn,diffuseRoughnessMap:ut,dispersion:ge,retroreflection:De,iridescence:bt,iridescenceMap:ct,iridescenceThicknessMap:St,sheen:$e,sheenColorMap:At,sheenRoughnessMap:rt,specularMap:ot,specularColorMap:wt,specularIntensityMap:Ot,transmission:Jt,transmissionMap:z,thicknessMap:st,gradientMap:ft,opaque:_.transparent===!1&&_.blending===po&&_.alphaToCoverage===!1,alphaMap:yt,alphaTest:Rt,alphaHash:Pt,combine:_.combine,mapUv:mt&&p(_.map.channel),aoMapUv:_t&&p(_.aoMap.channel),lightMapUv:gt&&p(_.lightMap.channel),bumpMapUv:Ut&&p(_.bumpMap.channel),normalMapUv:Ct&&p(_.normalMap.channel),displacementMapUv:oe&&p(_.displacementMap.channel),emissiveMapUv:Wt&&p(_.emissiveMap.channel),metalnessMapUv:me&&p(_.metalnessMap.channel),roughnessMapUv:_e&&p(_.roughnessMap.channel),anisotropyMapUv:ne&&p(_.anisotropyMap.channel),clearcoatMapUv:L&&p(_.clearcoatMap.channel),clearcoatNormalMapUv:T&&p(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:K&&p(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ut&&p(_.diffuseRoughnessMap.channel),iridescenceMapUv:ct&&p(_.iridescenceMap.channel),iridescenceThicknessMapUv:St&&p(_.iridescenceThicknessMap.channel),sheenColorMapUv:At&&p(_.sheenColorMap.channel),sheenRoughnessMapUv:rt&&p(_.sheenRoughnessMap.channel),specularMapUv:ot&&p(_.specularMap.channel),specularColorMapUv:wt&&p(_.specularColorMap.channel),specularIntensityMapUv:Ot&&p(_.specularIntensityMap.channel),transmissionMapUv:z&&p(_.transmissionMap.channel),thicknessMapUv:st&&p(_.thicknessMap.channel),alphaMapUv:yt&&p(_.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(Ct||Ae),vertexNormals:!!P.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!P.attributes.uv&&(mt||yt),fog:!!C,useFog:_.fog===!0,fogExp2:!!C&&C.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||P.attributes.normal===void 0&&Ct===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:F,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:P.attributes.position!==void 0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:O,morphTextureStride:Y,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbeGrids:N.filter(Lt=>Lt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:dt,decodeVideoTexture:mt&&_.map.isVideoTexture===!0&&ye.getTransfer(_.map.colorSpace)===Ce,decodeVideoTextureEmissive:Wt&&_.emissiveMap.isVideoTexture===!0&&ye.getTransfer(_.emissiveMap.colorSpace)===Ce,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Qe,flipSided:_.side===Fn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:jt&&_.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(jt&&_.extensions.multiDraw===!0||pt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Xt.vertexUv1s=l.has(1),Xt.vertexUv2s=l.has(2),Xt.vertexUv3s=l.has(3),l.clear(),Xt}function x(_){let w=[];if(_.shaderID?w.push(_.shaderID):(w.push(_.customVertexShaderID),w.push(_.customFragmentShaderID)),_.defines!==void 0)for(let I in _.defines)w.push(I),w.push(_.defines[I]);return _.isRawShaderMaterial===!1&&(m(w,_),g(w,_)),w.push(_.customProgramCacheKey),w.join()}function m(_,w){_.push(w.precision),_.push(w.outputColorSpace),_.push(w.envMapMode),_.push(w.envMapPMREM),_.push(w.envMapMaxLod),_.push(w.envMapSize),_.push(w.mapUv),_.push(w.alphaMapUv),_.push(w.lightMapUv),_.push(w.aoMapUv),_.push(w.bumpMapUv),_.push(w.normalMapUv),_.push(w.displacementMapUv),_.push(w.emissiveMapUv),_.push(w.metalnessMapUv),_.push(w.roughnessMapUv),_.push(w.anisotropyMapUv),_.push(w.clearcoatMapUv),_.push(w.clearcoatNormalMapUv),_.push(w.clearcoatRoughnessMapUv),_.push(w.diffuseRoughnessMapUv),_.push(w.iridescenceMapUv),_.push(w.iridescenceThicknessMapUv),_.push(w.sheenColorMapUv),_.push(w.sheenRoughnessMapUv),_.push(w.specularMapUv),_.push(w.specularColorMapUv),_.push(w.specularIntensityMapUv),_.push(w.transmissionMapUv),_.push(w.thicknessMapUv),_.push(w.combine),_.push(w.fogExp2),_.push(w.sizeAttenuation),_.push(w.morphTargetsCount),_.push(w.numSunLights),_.push(w.numDirLights),_.push(w.numPointLights),_.push(w.numSpotLights),_.push(w.numSpotLightMaps),_.push(w.numHemiLights),_.push(w.numRectAreaLights),_.push(w.numSunLightShadows),_.push(w.numDirLightShadows),_.push(w.numPointLightShadows),_.push(w.numSpotLightShadows),_.push(w.numSpotLightShadowsWithMaps),_.push(w.numLightProbeGrids),_.push(w.shadowMapType),_.push(w.toneMapping),_.push(w.numClippingPlanes),_.push(w.numClipIntersection),_.push(w.depthPacking)}function g(_,w){o.disableAll(),w.instancing&&o.enable(0),w.instancingColor&&o.enable(1),w.instancingMorph&&o.enable(2),w.matcap&&o.enable(3),w.envMap&&o.enable(4),w.normalMapObjectSpace&&o.enable(5),w.normalMapTangentSpace&&o.enable(6),w.clearcoat&&o.enable(7),w.iridescence&&o.enable(8),w.alphaTest&&o.enable(9),w.vertexColors&&o.enable(10),w.vertexAlphas&&o.enable(11),w.vertexUv1s&&o.enable(12),w.vertexUv2s&&o.enable(13),w.vertexUv3s&&o.enable(14),w.vertexTangents&&o.enable(15),w.anisotropy&&o.enable(16),w.alphaHash&&o.enable(17),w.batching&&o.enable(18),w.dispersion&&o.enable(19),w.retroreflection&&o.enable(24),w.diffuseRoughness&&o.enable(25),w.batchingColor&&o.enable(20),w.gradientMap&&o.enable(21),w.packedNormalMap&&o.enable(22),w.vertexNormals&&o.enable(23),_.push(o.mask),o.disableAll(),w.fog&&o.enable(0),w.useFog&&o.enable(1),w.flatShading&&o.enable(2),w.logarithmicDepthBuffer&&o.enable(3),w.reversedDepthBuffer&&o.enable(4),w.skinning&&o.enable(5),w.morphTargets&&o.enable(6),w.morphNormals&&o.enable(7),w.morphColors&&o.enable(8),w.premultipliedAlpha&&o.enable(9),w.shadowMapEnabled&&o.enable(10),w.doubleSided&&o.enable(11),w.flipSided&&o.enable(12),w.useDepthPacking&&o.enable(13),w.dithering&&o.enable(14),w.transmission&&o.enable(15),w.sheen&&o.enable(16),w.opaque&&o.enable(17),w.pointsUvs&&o.enable(18),w.decodeVideoTexture&&o.enable(19),w.decodeVideoTextureEmissive&&o.enable(20),w.alphaToCoverage&&o.enable(21),w.numLightProbeGrids>0&&o.enable(22),w.hasPositionAttribute&&o.enable(23),_.push(o.mask)}function v(_){let w=f[_.type],I;if(w){let A=Ki[w];I=Im.clone(A.uniforms)}else I=_.uniforms;return I}function S(_,w){let I=h.get(w);return I!==void 0?++I.usedTimes:(I=new nM(i,w,_,s),c.push(I),h.set(w,I)),I}function y(_){if(--_.usedTimes===0){let w=c.indexOf(_);c[w]=c[c.length-1],c.pop(),h.delete(_.cacheKey),_.destroy()}}function b(_){a.remove(_)}function M(){a.dispose()}return{getParameters:d,getProgramCacheKey:x,getUniforms:v,acquireProgram:S,releaseProgram:y,releaseShaderCache:b,programs:c,dispose:M}}function oM(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function aM(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function $m(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Km(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(f){let p=0;return f.isInstancedMesh&&(p+=2),f.isSkinnedMesh&&(p+=1),p}function a(f,p,d,x,m,g){let v=i[t];return v===void 0?(v={id:f.id,object:f,geometry:p,material:d,materialVariant:o(f),groupOrder:x,renderOrder:f.renderOrder,z:m,group:g},i[t]=v):(v.id=f.id,v.object=f,v.geometry=p,v.material=d,v.materialVariant=o(f),v.groupOrder=x,v.renderOrder=f.renderOrder,v.z=m,v.group=g),t++,v}function l(f,p,d,x,m,g,v){v.reversedDepth===!0&&(m=-m);let S=a(f,p,d,x,m,g);d.transmission>0?n.push(S):d.transparent===!0?s.push(S):e.push(S)}function c(f,p,d,x,m,g){let v=a(f,p,d,x,m,g);d.transmission>0?n.unshift(v):d.transparent===!0?s.unshift(v):e.unshift(v)}function h(f,p){e.length>1&&e.sort(f||aM),n.length>1&&n.sort(p||$m),s.length>1&&s.sort(p||$m)}function u(){for(let f=t,p=i.length;f<p;f++){let d=i[f];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function lM(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new Km,i.set(n,[o])):s>=r.length?(o=new Km,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function cM(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new k,color:new Bt};break;case"SpotLight":e={position:new k,direction:new k,color:new Bt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new k,color:new Bt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new k,skyColor:new Bt,groundColor:new Bt};break;case"RectAreaLight":e={color:new Bt,position:new k,halfWidth:new k,halfHeight:new k};break}return i[t.id]=e,e}}}function hM(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ht};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ht};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ht,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var uM=0;function fM(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function dM(i){let t=new cM,e=hM(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new k,r=new be,o=new be;function a(c){let h=0,u=0,f=0,p=0,d=0,x=0,m=0,g=0,v=0,S=0,y=0,b=0,M=0,_=0,w=0,I=0;c.sort(fM);for(let D=0,N=c.length;D<N;D++){let C=c[D],P=C.color,B=C.intensity,V=C.distance,R=null;if(C.shadow&&C.shadow.map&&(C.shadow.map.texture.format===Us?R=C.shadow.map.texture:R=C.shadow.map.depthTexture||C.shadow.map.texture),C.isAmbientLight)h+=P.r*B,u+=P.g*B,f+=P.b*B;else if(C.isSunLight){let G=t.get(C);if(G.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let U=C.shadow,q=e.get(C);q.shadowIntensity=U.intensity,q.shadowBias=U.bias,q.shadowNormalBias=U.normalBias,q.shadowRadius=U.radius,q.shadowMapSize.copy(U.mapSize).multiply(U.getFrameExtents()),n.sunShadow[d]=q,n.sunShadowMap[d]=R;let O=U.getViewportCount();for(let Y=0;Y<O;Y++)n.sunShadowMatrix[x+Y]=U.getMatrix(Y),n.sunShadowCascade[x+Y]=U._cascadeData[Y];x+=O,d++}n.sun[p]=G,p++}else if(C.isDirectionalLight){let G=t.get(C);if(G.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let U=C.shadow,q=e.get(C);q.shadowIntensity=U.intensity,q.shadowBias=U.bias,q.shadowNormalBias=U.normalBias,q.shadowRadius=U.radius,q.shadowMapSize=U.mapSize,n.directionalShadow[m]=q,n.directionalShadowMap[m]=R,n.directionalShadowMatrix[m]=C.shadow.matrix,b++}n.directional[m]=G,m++}else if(C.isSpotLight){let G=t.get(C);G.position.setFromMatrixPosition(C.matrixWorld),G.color.copy(P).multiplyScalar(B),G.distance=V,G.coneCos=Math.cos(C.angle),G.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),G.decay=C.decay,n.spot[v]=G;let U=C.shadow;if(C.map&&(n.spotLightMap[w]=C.map,w++,U.updateMatrices(C),C.castShadow&&I++),n.spotLightMatrix[v]=U.matrix,C.castShadow){let q=e.get(C);q.shadowIntensity=U.intensity,q.shadowBias=U.bias,q.shadowNormalBias=U.normalBias,q.shadowRadius=U.radius,q.shadowMapSize=U.mapSize,n.spotShadow[v]=q,n.spotShadowMap[v]=R,_++}v++}else if(C.isRectAreaLight){let G=t.get(C);G.color.copy(P).multiplyScalar(B),G.halfWidth.set(C.width*.5,0,0),G.halfHeight.set(0,C.height*.5,0),n.rectArea[S]=G,S++}else if(C.isPointLight){let G=t.get(C);if(G.color.copy(C.color).multiplyScalar(C.intensity),G.distance=C.distance,G.decay=C.decay,C.castShadow){let U=C.shadow,q=e.get(C);q.shadowIntensity=U.intensity,q.shadowBias=U.bias,q.shadowNormalBias=U.normalBias,q.shadowRadius=U.radius,q.shadowMapSize=U.mapSize,q.shadowCameraNear=U.camera.near,q.shadowCameraFar=U.camera.far,n.pointShadow[g]=q,n.pointShadowMap[g]=R,n.pointShadowMatrix[g]=C.shadow.matrix,M++}n.point[g]=G,g++}else if(C.isHemisphereLight){let G=t.get(C);G.skyColor.copy(C.color).multiplyScalar(B),G.groundColor.copy(C.groundColor).multiplyScalar(B),n.hemi[y]=G,y++}}S>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Dt.LTC_FLOAT_1,n.rectAreaLTC2=Dt.LTC_FLOAT_2):(n.rectAreaLTC1=Dt.LTC_HALF_1,n.rectAreaLTC2=Dt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let A=n.hash;(A.sunLength!==p||A.directionalLength!==m||A.pointLength!==g||A.spotLength!==v||A.rectAreaLength!==S||A.hemiLength!==y||A.numSunShadows!==d||A.numDirectionalShadows!==b||A.numPointShadows!==M||A.numSpotShadows!==_||A.numSpotMaps!==w)&&(n.sun.length=p,n.directional.length=m,n.spot.length=v,n.rectArea.length=S,n.point.length=g,n.hemi.length=y,n.sunShadow.length=d,n.sunShadowMap.length=d,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.directionalShadowMatrix.length=b,n.pointShadow.length=M,n.pointShadowMap.length=M,n.pointShadowMatrix.length=M,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+w-I,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=I,A.sunLength=p,A.directionalLength=m,A.pointLength=g,A.spotLength=v,A.rectAreaLength=S,A.hemiLength=y,A.numSunShadows=d,A.numDirectionalShadows=b,A.numPointShadows=M,A.numSpotShadows=_,A.numSpotMaps=w,n.version=uM++)}function l(c,h){let u=0,f=0,p=0,d=0,x=0,m=0,g=h.matrixWorldInverse;for(let v=0,S=c.length;v<S;v++){let y=c[v];if(y.isSunLight){let b=n.sun[u];b.direction.setFromMatrixPosition(y.matrixWorld),b.direction.transformDirection(g),u++}else if(y.isDirectionalLight){let b=n.directional[f];b.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(g),f++}else if(y.isSpotLight){let b=n.spot[d];b.position.setFromMatrixPosition(y.matrixWorld),b.position.applyMatrix4(g),b.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(g),d++}else if(y.isRectAreaLight){let b=n.rectArea[x];b.position.setFromMatrixPosition(y.matrixWorld),b.position.applyMatrix4(g),o.identity(),r.copy(y.matrixWorld),r.premultiply(g),o.extractRotation(r),b.halfWidth.set(y.width*.5,0,0),b.halfHeight.set(0,y.height*.5,0),b.halfWidth.applyMatrix4(o),b.halfHeight.applyMatrix4(o),x++}else if(y.isPointLight){let b=n.point[p];b.position.setFromMatrixPosition(y.matrixWorld),b.position.applyMatrix4(g),p++}else if(y.isHemisphereLight){let b=n.hemi[m];b.direction.setFromMatrixPosition(y.matrixWorld),b.direction.transformDirection(g),m++}}}return{setup:a,setupView:l,state:n}}function jm(i){let t=new dM(i),e=[],n=[],s=[];function r(u){h.camera=u,e.length=0,n.length=0,s.length=0}function o(u){u.isLightProbeGrid?s.push(u):e.push(u)}function a(u){n.push(u)}function l(){t.setup(e),s.sort((u,f)=>u.priority-f.priority||u.id-f.id)}function c(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function pM(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new jm(i),t.set(s,[a])):r>=o.length?(a=new jm(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var mM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,gM=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,xM=[new k(1,0,0),new k(-1,0,0),new k(0,1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1)],_M=[new k(0,-1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1),new k(0,-1,0),new k(0,-1,0)],Qm=new be,za=new k,Bf=new k;function vM(i,t,e){let n=new Cs,s=new ht,r=new ht,o=new Ue,a=new vc,l=new yc,c={},h=e.maxTextureSize,u={[Zi]:Fn,[Fn]:Zi,[Qe]:Qe},f=new yn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ht},radius:{value:4}},vertexShader:mM,fragmentShader:gM}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let d=new ee;d.setAttribute("position",new Ye(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new le(d,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=fr;let g=this.type;this.render=function(M,_,w){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||M.length===0)return;this.type===Vp&&(Kt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=fr);let I=i.getRenderTarget(),A=i.getActiveCubeFace(),D=i.getActiveMipmapLevel(),N=i.state;N.setBlending(dr),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let C=g!==this.type;C&&_.traverse(function(P){P.material&&(Array.isArray(P.material)?P.material.forEach(B=>B.needsUpdate=!0):P.material.needsUpdate=!0)});for(let P=0,B=M.length;P<B;P++){let V=M[P],R=V.shadow;if(R===void 0){Kt("WebGLShadowMap:",V,"has no shadow.");continue}if(R.autoUpdate===!1&&R.needsUpdate===!1)continue;s.copy(R.mapSize);let G=R.getFrameExtents();s.multiply(G),r.copy(R.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/G.x),s.x=r.x*G.x,R.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/G.y),s.y=r.y*G.y,R.mapSize.y=r.y));let U=i.state.buffers.depth.getReversed();if(R.camera._reversedDepth=U,R.map===null||C===!0){if(R.map!==null&&(R.map.depthTexture!==null&&(R.map.depthTexture.dispose(),R.map.depthTexture=null),R.map.dispose()),this.type===fo){if(V.isPointLight){Kt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}R.map=new In(s.x,s.y,{format:Us,type:Yn,minFilter:Nn,magFilter:Nn,generateMipmaps:!1}),R.map.texture.name=V.name+".shadowMap",R.map.depthTexture=new fs(s.x,s.y,On),R.map.depthTexture.name=V.name+".shadowMapDepth",R.map.depthTexture.format=Xi,R.map.depthTexture.compareFunction=null,R.map.depthTexture.minFilter=Ze,R.map.depthTexture.magFilter=Ze}else V.isPointLight?(R.map=new Ga(s.x),R.map.depthTexture=new ua(s.x,Li)):(R.map=new In(s.x,s.y),R.map.depthTexture=new fs(s.x,s.y,Li)),R.map.depthTexture.name=V.name+".shadowMap",R.map.depthTexture.format=Xi,this.type===fr?(R.map.depthTexture.compareFunction=U?Sf:bf,R.map.depthTexture.minFilter=Nn,R.map.depthTexture.magFilter=Nn):(R.map.depthTexture.compareFunction=null,R.map.depthTexture.minFilter=Ze,R.map.depthTexture.magFilter=Ze);R.camera.updateProjectionMatrix()}R.map.isWebGLCubeRenderTarget!==!0&&(R.map.width!==s.x||R.map.height!==s.y)&&R.map.setSize(s.x,s.y);let q=R.map.isWebGLCubeRenderTarget?6:R.getViewportCount();V.isPointLight!==!0&&R.updateMatrices(V,w);let O=(R.camera.layers.mask&4294967294)!==0?R.camera.layers:w.layers;for(let Y=0;Y<q;Y++){let $=R.getCamera(Y);if(V.isPointLight){let H=R.camera,nt=R.matrix,Z=V.distance||H.far;Z!==H.far&&(H.far=Z,H.updateProjectionMatrix()),za.setFromMatrixPosition(V.matrixWorld),H.position.copy(za),Bf.copy(H.position),Bf.add(xM[Y]),H.up.copy(_M[Y]),H.lookAt(Bf),H.updateMatrixWorld(),nt.makeTranslation(-za.x,-za.y,-za.z),Qm.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),R._frustum.setFromProjectionMatrix(Qm,H.coordinateSystem,H.reversedDepth)}if(R.map.isWebGLCubeRenderTarget)i.setRenderTarget(R.map,Y),i.clear();else{Y===0&&(i.setRenderTarget(R.map),i.clear());let H=R.getViewport(Y);o.set(r.x*H.x,r.y*H.y,r.x*H.z,r.y*H.w),N.viewport(o)}n=R.getFrustum(Y),y(_,w,$,V,O,this.type)}R.isPointLightShadow!==!0&&this.type===fo&&v(R,w),R.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(I,A,D)};function v(M,_){let w=t.update(x);f.defines.VSM_SAMPLES!==M.blurSamples&&(f.defines.VSM_SAMPLES=M.blurSamples,p.defines.VSM_SAMPLES=M.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),M.mapPass===null?M.mapPass=new In(s.x,s.y,{format:Us,type:Yn}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),f.uniforms.shadow_pass.value=M.map.depthTexture,f.uniforms.resolution.value.set(M.map.width,M.map.height),f.uniforms.radius.value=M.radius,i.setRenderTarget(M.mapPass),i.clear(),i.renderBufferDirect(_,null,w,f,x,null),p.uniforms.shadow_pass.value=M.mapPass.texture,p.uniforms.resolution.value.set(M.map.width,M.map.height),p.uniforms.radius.value=M.radius,i.setRenderTarget(M.map),i.clear(),i.renderBufferDirect(_,null,w,p,x,null)}function S(M,_,w,I){let A=null,D=w.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(D!==void 0)A=D;else if(A=w.isPointLight===!0?l:a,i.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let N=A.uuid,C=_.uuid,P=c[N];P===void 0&&(P={},c[N]=P);let B=P[C];B===void 0&&(B=A.clone(),P[C]=B,_.addEventListener("dispose",b)),A=B}if(A.visible=_.visible,A.wireframe=_.wireframe,I===fo?A.side=_.shadowSide!==null?_.shadowSide:_.side:A.side=_.shadowSide!==null?_.shadowSide:u[_.side],A.alphaMap=_.alphaMap,A.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,A.map=_.map,A.clipShadows=_.clipShadows,A.clippingPlanes=_.clippingPlanes,A.clipIntersection=_.clipIntersection,A.displacementMap=_.displacementMap,A.displacementScale=_.displacementScale,A.displacementBias=_.displacementBias,A.wireframeLinewidth=_.wireframeLinewidth,A.linewidth=_.linewidth,w.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let N=i.properties.get(A);N.light=w}return A}function y(M,_,w,I,A,D){if(M.visible===!1)return;if(M.layers.test(A)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&D===fo)&&(!M.frustumCulled||M.intersectsFrustum(n))){M.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,M.matrixWorld);let P=t.update(M),B=M.material;if(Array.isArray(B)){let V=P.groups;for(let R=0,G=V.length;R<G;R++){let U=V[R],q=B[U.materialIndex];if(q&&q.visible){let O=S(M,q,I,D);M.onBeforeShadow(i,M,_,w,P,O,U),i.renderBufferDirect(w,null,P,O,M,U),M.onAfterShadow(i,M,_,w,P,O,U)}}}else if(B.visible){let V=S(M,B,I,D);M.onBeforeShadow(i,M,_,w,P,V,null),i.renderBufferDirect(w,null,P,V,M,null),M.onAfterShadow(i,M,_,w,P,V,null)}}let C=M.children;for(let P=0,B=C.length;P<B;P++)y(C[P],_,w,I,A,D)}function b(M){M.target.removeEventListener("dispose",b);for(let w in c){let I=c[w],A=M.target.uuid;A in I&&(I[A].dispose(),delete I[A])}}}function yM(i,t){function e(){let z=!1,st=new Ue,ft=null,yt=new Ue(0,0,0,0);return{setMask:function(Rt){ft!==Rt&&!z&&(i.colorMask(Rt,Rt,Rt,Rt),ft=Rt)},setLocked:function(Rt){z=Rt},setClear:function(Rt,Pt,jt,dt,he){he===!0&&(Rt*=dt,Pt*=dt,jt*=dt),st.set(Rt,Pt,jt,dt),yt.equals(st)===!1&&(i.clearColor(Rt,Pt,jt,dt),yt.copy(st))},reset:function(){z=!1,ft=null,yt.set(-1,0,0,0)}}}function n(){let z=!1,st=!1,ft=null,yt=null,Rt=null;return{setReversed:function(Pt){if(st!==Pt){let jt=t.get("EXT_clip_control");Pt?jt.clipControlEXT(jt.LOWER_LEFT_EXT,jt.ZERO_TO_ONE_EXT):jt.clipControlEXT(jt.LOWER_LEFT_EXT,jt.NEGATIVE_ONE_TO_ONE_EXT),st=Pt;let dt=Rt;Rt=null,this.setClear(dt)}},getReversed:function(){return st},setTest:function(Pt){Pt?F(i.DEPTH_TEST):tt(i.DEPTH_TEST)},setMask:function(Pt){ft!==Pt&&!z&&(i.depthMask(Pt),ft=Pt)},setFunc:function(Pt){if(st&&(Pt=Mm[Pt]),yt!==Pt){switch(Pt){case Jl:i.depthFunc(i.NEVER);break;case $l:i.depthFunc(i.ALWAYS);break;case Kl:i.depthFunc(i.LESS);break;case Zr:i.depthFunc(i.LEQUAL);break;case jl:i.depthFunc(i.EQUAL);break;case Ql:i.depthFunc(i.GEQUAL);break;case tc:i.depthFunc(i.GREATER);break;case ec:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}yt=Pt}},setLocked:function(Pt){z=Pt},setClear:function(Pt){Rt!==Pt&&(Rt=Pt,st&&(Pt=1-Pt),i.clearDepth(Pt))},reset:function(){z=!1,ft=null,yt=null,Rt=null,st=!1}}}function s(){let z=!1,st=null,ft=null,yt=null,Rt=null,Pt=null,jt=null,dt=null,he=null;return{setTest:function(Xt){z||(Xt?F(i.STENCIL_TEST):tt(i.STENCIL_TEST))},setMask:function(Xt){st!==Xt&&!z&&(i.stencilMask(Xt),st=Xt)},setFunc:function(Xt,Lt,fe){(ft!==Xt||yt!==Lt||Rt!==fe)&&(i.stencilFunc(Xt,Lt,fe),ft=Xt,yt=Lt,Rt=fe)},setOp:function(Xt,Lt,fe){(Pt!==Xt||jt!==Lt||dt!==fe)&&(i.stencilOp(Xt,Lt,fe),Pt=Xt,jt=Lt,dt=fe)},setLocked:function(Xt){z=Xt},setClear:function(Xt){he!==Xt&&(i.clearStencil(Xt),he=Xt)},reset:function(){z=!1,st=null,ft=null,yt=null,Rt=null,Pt=null,jt=null,dt=null,he=null}}}let r=new e,o=new n,a=new s,l={},c=new WeakMap,h={},u={},f={},p=new WeakMap,d=[],x=null,m=!1,g=null,v=null,S=null,y=null,b=null,M=null,_=null,w=new Bt(0,0,0),I=0,A=!1,D=null,N=null,C=null,P=null,B=null,V=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),R=!1,G=0,U=i.getParameter(i.VERSION);U.indexOf("WebGL")!==-1?(G=parseFloat(/^WebGL (\d)/.exec(U)[1]),R=G>=1):U.indexOf("OpenGL ES")!==-1&&(G=parseFloat(/^OpenGL ES (\d)/.exec(U)[1]),R=G>=2);let q=null,O={},Y=i.getParameter(i.SCISSOR_BOX),$=i.getParameter(i.VIEWPORT),H=new Ue().fromArray(Y),nt=new Ue().fromArray($);function Z(z,st,ft,yt){let Rt=new Uint8Array(4),Pt=i.createTexture();i.bindTexture(z,Pt),i.texParameteri(z,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(z,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let jt=0;jt<ft;jt++)z===i.TEXTURE_3D||z===i.TEXTURE_2D_ARRAY?i.texImage3D(st,0,i.RGBA,1,1,yt,0,i.RGBA,i.UNSIGNED_BYTE,Rt):i.texImage2D(st+jt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Rt);return Pt}let it={};it[i.TEXTURE_2D]=Z(i.TEXTURE_2D,i.TEXTURE_2D,1),it[i.TEXTURE_CUBE_MAP]=Z(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),it[i.TEXTURE_2D_ARRAY]=Z(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),it[i.TEXTURE_3D]=Z(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),F(i.DEPTH_TEST),o.setFunc(Zr),Ct(!1),oe(nf),F(i.CULL_FACE),gt(dr);function F(z){h[z]!==!0&&(i.enable(z),h[z]=!0)}function tt(z){h[z]!==!1&&(i.disable(z),h[z]=!1)}function pt(z,st){return z===i.FRAMEBUFFER?f[i.DRAW_FRAMEBUFFER]===st&&f[i.READ_FRAMEBUFFER]===st?!1:(i.bindFramebuffer(i.FRAMEBUFFER,st),f[i.DRAW_FRAMEBUFFER]=st,f[i.READ_FRAMEBUFFER]=st,!0):f[z]===st?!1:(i.bindFramebuffer(z,st),f[z]=st,!0)}function mt(z){return z===i.FRAMEBUFFER&&(z=i.DRAW_FRAMEBUFFER),f[z]||null}function It(z,st){let ft=d,yt=!1;if(z){ft=p.get(st),ft===void 0&&(ft=[],p.set(st,ft));let Rt=z.textures;if(ft.length!==Rt.length||ft[0]!==i.COLOR_ATTACHMENT0){for(let Pt=0,jt=Rt.length;Pt<jt;Pt++)ft[Pt]=i.COLOR_ATTACHMENT0+Pt;ft.length=Rt.length,yt=!0}}else ft[0]!==i.BACK&&(ft[0]=i.BACK,yt=!0);yt&&i.drawBuffers(ft)}function Gt(z){return x!==z?(i.useProgram(z),x=z,!0):!1}let at={[pr]:i.FUNC_ADD,[Xp]:i.FUNC_SUBTRACT,[Wp]:i.FUNC_REVERSE_SUBTRACT};at[qp]=i.MIN,at[Yp]=i.MAX;let _t={[Zp]:i.ZERO,[Jp]:i.ONE,[$p]:i.SRC_COLOR,[of]:i.SRC_ALPHA,[nm]:i.SRC_ALPHA_SATURATE,[tm]:i.DST_COLOR,[jp]:i.DST_ALPHA,[Kp]:i.ONE_MINUS_SRC_COLOR,[af]:i.ONE_MINUS_SRC_ALPHA,[em]:i.ONE_MINUS_DST_COLOR,[Qp]:i.ONE_MINUS_DST_ALPHA,[im]:i.CONSTANT_COLOR,[sm]:i.ONE_MINUS_CONSTANT_COLOR,[rm]:i.CONSTANT_ALPHA,[om]:i.ONE_MINUS_CONSTANT_ALPHA};function gt(z,st,ft,yt,Rt,Pt,jt,dt,he,Xt){if(z===dr){m===!0&&(tt(i.BLEND),m=!1);return}if(m===!1&&(F(i.BLEND),m=!0),z!==Hp){if(z!==g||Xt!==A){if((v!==pr||b!==pr)&&(i.blendEquation(i.FUNC_ADD),v=pr,b=pr),Xt)switch(z){case po:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case dn:i.blendFunc(i.ONE,i.ONE);break;case sf:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case rf:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:$t("WebGLState: Invalid blending: ",z);break}else switch(z){case po:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case dn:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case sf:$t("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case rf:$t("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:$t("WebGLState: Invalid blending: ",z);break}S=null,y=null,M=null,_=null,w.set(0,0,0),I=0,g=z,A=Xt}return}Rt=Rt||st,Pt=Pt||ft,jt=jt||yt,(st!==v||Rt!==b)&&(i.blendEquationSeparate(at[st],at[Rt]),v=st,b=Rt),(ft!==S||yt!==y||Pt!==M||jt!==_)&&(i.blendFuncSeparate(_t[ft],_t[yt],_t[Pt],_t[jt]),S=ft,y=yt,M=Pt,_=jt),(dt.equals(w)===!1||he!==I)&&(i.blendColor(dt.r,dt.g,dt.b,he),w.copy(dt),I=he),g=z,A=!1}function Ut(z,st){z.side===Qe?tt(i.CULL_FACE):F(i.CULL_FACE);let ft=z.side===Fn;st&&(ft=!ft),Ct(ft),z.blending===po&&z.transparent===!1?gt(dr):gt(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),o.setFunc(z.depthFunc),o.setTest(z.depthTest),o.setMask(z.depthWrite),r.setMask(z.colorWrite);let yt=z.stencilWrite;a.setTest(yt),yt&&(a.setMask(z.stencilWriteMask),a.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),a.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),me(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?F(i.SAMPLE_ALPHA_TO_COVERAGE):tt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ct(z){D!==z&&(z?i.frontFace(i.CW):i.frontFace(i.CCW),D=z)}function oe(z){z!==kp?(F(i.CULL_FACE),z!==N&&(z===nf?i.cullFace(i.BACK):z===Gp?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):tt(i.CULL_FACE),N=z}function Wt(z){z!==C&&(R&&i.lineWidth(z),C=z)}function me(z,st,ft){z?(F(i.POLYGON_OFFSET_FILL),(P!==st||B!==ft)&&(P=st,B=ft,o.getReversed()&&(st=-st,ft=-ft),i.polygonOffset(st,ft))):tt(i.POLYGON_OFFSET_FILL)}function _e(z){z?F(i.SCISSOR_TEST):tt(i.SCISSOR_TEST)}function Ae(z){z===void 0&&(z=i.TEXTURE0+V-1),q!==z&&(i.activeTexture(z),q=z)}function W(z,st,ft){ft===void 0&&(q===null?ft=i.TEXTURE0+V-1:ft=q);let yt=O[ft];yt===void 0&&(yt={type:void 0,texture:void 0},O[ft]=yt),(yt.type!==z||yt.texture!==st)&&(q!==ft&&(i.activeTexture(ft),q=ft),i.bindTexture(z,st||it[z]),yt.type=z,yt.texture=st)}function rn(){let z=O[q];z!==void 0&&z.type!==void 0&&(i.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function ge(){try{i.compressedTexImage2D(...arguments)}catch(z){$t("WebGLState:",z)}}function De(){try{i.compressedTexImage3D(...arguments)}catch(z){$t("WebGLState:",z)}}function bt(){try{i.texSubImage2D(...arguments)}catch(z){$t("WebGLState:",z)}}function $e(){try{i.texSubImage3D(...arguments)}catch(z){$t("WebGLState:",z)}}function Jt(){try{i.compressedTexSubImage2D(...arguments)}catch(z){$t("WebGLState:",z)}}function ne(){try{i.compressedTexSubImage3D(...arguments)}catch(z){$t("WebGLState:",z)}}function L(){try{i.texStorage2D(...arguments)}catch(z){$t("WebGLState:",z)}}function T(){try{i.texStorage3D(...arguments)}catch(z){$t("WebGLState:",z)}}function K(){try{i.texImage2D(...arguments)}catch(z){$t("WebGLState:",z)}}function ut(){try{i.texImage3D(...arguments)}catch(z){$t("WebGLState:",z)}}function ct(z){return u[z]!==void 0?u[z]:i.getParameter(z)}function St(z,st){u[z]!==st&&(i.pixelStorei(z,st),u[z]=st)}function At(z){H.equals(z)===!1&&(i.scissor(z.x,z.y,z.z,z.w),H.copy(z))}function rt(z){nt.equals(z)===!1&&(i.viewport(z.x,z.y,z.z,z.w),nt.copy(z))}function ot(z,st){let ft=c.get(st);ft===void 0&&(ft=new WeakMap,c.set(st,ft));let yt=ft.get(z);yt===void 0&&(yt=i.getUniformBlockIndex(st,z.name),i.uniformBlockBinding(st,yt,yt),ft.set(z,yt))}function wt(z,st,ft){let Rt=c.get(st).get(z);l[Rt]!==ft&&(i.bindBufferBase(i.UNIFORM_BUFFER,Rt,ft),l[Rt]=ft)}function Ot(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},q=null,O={},f={},l={},p=new WeakMap,d=[],x=null,m=!1,g=null,v=null,S=null,y=null,b=null,M=null,_=null,w=new Bt(0,0,0),I=0,A=!1,D=null,N=null,C=null,P=null,B=null,H.set(0,0,i.canvas.width,i.canvas.height),nt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:F,disable:tt,bindFramebuffer:pt,getBoundFramebuffer:mt,drawBuffers:It,useProgram:Gt,setBlending:gt,setMaterial:Ut,setFlipSided:Ct,setCullFace:oe,setLineWidth:Wt,setPolygonOffset:me,setScissorTest:_e,activeTexture:Ae,bindTexture:W,unbindTexture:rn,compressedTexImage2D:ge,compressedTexImage3D:De,texImage2D:K,texImage3D:ut,pixelStorei:St,getParameter:ct,updateUBOMapping:ot,uniformBlockBinding:wt,texStorage2D:L,texStorage3D:T,texSubImage2D:bt,texSubImage3D:$e,compressedTexSubImage2D:Jt,compressedTexSubImage3D:ne,scissor:At,viewport:rt,reset:Ot}}function MM(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ht,h=new WeakMap,u=new Set,f,p=new WeakMap,d=new Set,x=new FinalizationRegistry(L=>d.delete(L)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(L,T){return m?new OffscreenCanvas(L,T):na("canvas")}function v(L,T,K){let ut=1,ct=ne(L);if((ct.width>K||ct.height>K)&&(ut=K/Math.max(ct.width,ct.height)),ut<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let St=Math.floor(ut*ct.width),At=Math.floor(ut*ct.height);f===void 0&&(f=g(St,At));let rt=T?g(St,At):f;return rt.width=St,rt.height=At,rt.getContext("2d").drawImage(L,0,0,St,At),Kt("WebGLRenderer: Texture has been resized from ("+ct.width+"x"+ct.height+") to ("+St+"x"+At+")."),rt}else return"data"in L&&Kt("WebGLRenderer: Image in DataTexture is too big ("+ct.width+"x"+ct.height+")."),L;return L}function S(L){return L.type===On&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:L.generateMipmaps}function y(L){i.generateMipmap(L)}function b(L){return L.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?i.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(L,T,K,ut,ct,St=!1){if(L!==null){if(i[L]!==void 0)return i[L];Kt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let At;ut&&(At=t.get("EXT_texture_norm16"),At||Kt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let rt=T;if(T===i.RED&&(K===i.FLOAT&&(rt=i.R32F),K===i.HALF_FLOAT&&(rt=i.R16F),K===i.UNSIGNED_BYTE&&(rt=i.R8),K===i.UNSIGNED_SHORT&&At&&(rt=At.R16_EXT),K===i.SHORT&&At&&(rt=At.R16_SNORM_EXT)),T===i.RED_INTEGER&&(K===i.UNSIGNED_BYTE&&(rt=i.R8UI),K===i.UNSIGNED_SHORT&&(rt=i.R16UI),K===i.UNSIGNED_INT&&(rt=i.R32UI),K===i.BYTE&&(rt=i.R8I),K===i.SHORT&&(rt=i.R16I),K===i.INT&&(rt=i.R32I)),T===i.RG&&(K===i.FLOAT&&(rt=i.RG32F),K===i.HALF_FLOAT&&(rt=i.RG16F),K===i.UNSIGNED_BYTE&&(rt=i.RG8),K===i.UNSIGNED_SHORT&&At&&(rt=At.RG16_EXT),K===i.SHORT&&At&&(rt=At.RG16_SNORM_EXT)),T===i.RG_INTEGER&&(K===i.UNSIGNED_BYTE&&(rt=i.RG8UI),K===i.UNSIGNED_SHORT&&(rt=i.RG16UI),K===i.UNSIGNED_INT&&(rt=i.RG32UI),K===i.BYTE&&(rt=i.RG8I),K===i.SHORT&&(rt=i.RG16I),K===i.INT&&(rt=i.RG32I)),T===i.RGB_INTEGER&&(K===i.UNSIGNED_BYTE&&(rt=i.RGB8UI),K===i.UNSIGNED_SHORT&&(rt=i.RGB16UI),K===i.UNSIGNED_INT&&(rt=i.RGB32UI),K===i.BYTE&&(rt=i.RGB8I),K===i.SHORT&&(rt=i.RGB16I),K===i.INT&&(rt=i.RGB32I)),T===i.RGBA_INTEGER&&(K===i.UNSIGNED_BYTE&&(rt=i.RGBA8UI),K===i.UNSIGNED_SHORT&&(rt=i.RGBA16UI),K===i.UNSIGNED_INT&&(rt=i.RGBA32UI),K===i.BYTE&&(rt=i.RGBA8I),K===i.SHORT&&(rt=i.RGBA16I),K===i.INT&&(rt=i.RGBA32I)),T===i.RGB&&(K===i.UNSIGNED_SHORT&&At&&(rt=At.RGB16_EXT),K===i.SHORT&&At&&(rt=At.RGB16_SNORM_EXT),K===i.UNSIGNED_INT_5_9_9_9_REV&&(rt=i.RGB9_E5),K===i.UNSIGNED_INT_10F_11F_11F_REV&&(rt=i.R11F_G11F_B10F)),T===i.RGBA){let ot=St?ea:ye.getTransfer(ct);K===i.FLOAT&&(rt=i.RGBA32F),K===i.HALF_FLOAT&&(rt=i.RGBA16F),K===i.UNSIGNED_BYTE&&(rt=ot===Ce?i.SRGB8_ALPHA8:i.RGBA8),K===i.UNSIGNED_SHORT&&At&&(rt=At.RGBA16_EXT),K===i.SHORT&&At&&(rt=At.RGBA16_SNORM_EXT),K===i.UNSIGNED_SHORT_4_4_4_4&&(rt=i.RGBA4),K===i.UNSIGNED_SHORT_5_5_5_1&&(rt=i.RGB5_A1)}return(rt===i.R16F||rt===i.R32F||rt===i.RG16F||rt===i.RG32F||rt===i.RGBA16F||rt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),rt}function _(L,T){let K;return L?T===null||T===Li||T===xr?K=i.DEPTH24_STENCIL8:T===On?K=i.DEPTH32F_STENCIL8:T===mo&&(K=i.DEPTH24_STENCIL8,Kt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Li||T===xr?K=i.DEPTH_COMPONENT24:T===On?K=i.DEPTH_COMPONENT32F:T===mo&&(K=i.DEPTH_COMPONENT16),K}function w(L,T){return S(L)===!0||L.isFramebufferTexture&&L.minFilter!==Ze&&L.minFilter!==Nn?Math.log2(Math.max(T.width,T.height))+1:L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?T.mipmaps.length:1}function I(L){let T=new WeakRef(L);n.get(L).__ref=T,d.add(T),x.register(L,T,T)}function A(L){let T=n.get(L).__ref;T!==void 0&&(d.delete(T),x.unregister(T))}function D(L){C(L.target)}function N(L){P(L.target)}function C(L){L.removeEventListener("dispose",D),A(L),V(L),L.isVideoTexture&&h.delete(L),L.isHTMLTexture&&u.delete(L)}function P(L){L.removeEventListener("dispose",N),A(L),G(L)}function B(){for(let L of d){let T=L.deref();T!==void 0&&(T.isRenderTarget===!0?P(T):C(T))}d.clear(),u.clear()}function V(L){let T=n.get(L);if(T.__webglInit===void 0)return;let K=L.source,ut=p.get(K);if(ut){let ct=ut[T.__cacheKey];ct.usedTimes--,ct.usedTimes===0&&R(L),Object.keys(ut).length===0&&p.delete(K)}n.remove(L)}function R(L){let T=n.get(L);i.deleteTexture(T.__webglTexture);let K=L.source,ut=p.get(K);delete ut[T.__cacheKey],o.memory.textures--}function G(L){let T=n.get(L);T.__depthDisposeCallback&&T.__depthDisposeCallback();let K=L.depthTexture;if(K&&K.renderTarget===L&&C(K),L.isWebGLCubeRenderTarget)for(let ct=0;ct<6;ct++){if(Array.isArray(T.__webglFramebuffer[ct]))for(let St=0;St<T.__webglFramebuffer[ct].length;St++)i.deleteFramebuffer(T.__webglFramebuffer[ct][St]);else i.deleteFramebuffer(T.__webglFramebuffer[ct]);T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer[ct])}else{if(Array.isArray(T.__webglFramebuffer))for(let ct=0;ct<T.__webglFramebuffer.length;ct++)i.deleteFramebuffer(T.__webglFramebuffer[ct]);else i.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&i.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let ct=0;ct<T.__webglColorRenderbuffer.length;ct++)T.__webglColorRenderbuffer[ct]&&i.deleteRenderbuffer(T.__webglColorRenderbuffer[ct]);T.__webglDepthRenderbuffer&&i.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let ut=L.textures;for(let ct=0,St=ut.length;ct<St;ct++){let At=n.get(ut[ct]);At.__webglTexture&&(i.deleteTexture(At.__webglTexture),o.memory.textures--),n.remove(ut[ct])}n.remove(L)}let U=0;function q(){U=0}function O(){return U}function Y(L){U=L}function $(){let L=U;return L>=s.maxTextures&&Kt("WebGLTextures: Trying to use "+(L+1)+" texture units while this GPU supports only "+s.maxTextures),U+=1,L}function H(L){let T=[];return T.push(L.wrapS),T.push(L.wrapT),T.push(L.wrapR||0),T.push(L.magFilter),T.push(L.minFilter),T.push(L.anisotropy),T.push(L.internalFormat),T.push(L.format),T.push(L.type),T.push(L.generateMipmaps),T.push(L.mipmapsAutoUpdate),T.push(L.premultiplyAlpha),T.push(L.flipY),T.push(L.unpackAlignment),T.push(L.colorSpace),T.join()}function nt(L,T){let K=n.get(L);if(L.isVideoTexture&&$e(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&K.__version!==L.version){let ut=L.image;if(ut===null)Kt("WebGLRenderer: Texture marked for update but no image data found.");else if(ut.complete===!1)Kt("WebGLRenderer: Texture marked for update but image is incomplete");else{gt(K,L,T);return}}else L.isExternalTexture&&(K.__webglTexture=L.sourceTexture?L.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,K.__webglTexture,i.TEXTURE0+T)}function Z(L,T){let K=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&K.__version!==L.version){gt(K,L,T);return}else L.isExternalTexture&&(K.__webglTexture=L.sourceTexture?L.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,K.__webglTexture,i.TEXTURE0+T)}function it(L,T){let K=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&K.__version!==L.version){gt(K,L,T);return}e.bindTexture(i.TEXTURE_3D,K.__webglTexture,i.TEXTURE0+T)}function F(L,T){let K=n.get(L);if(L.version>0&&K.__version!==L.version){Ut(K,L,T);return}e.bindTexture(i.TEXTURE_CUBE_MAP,K.__webglTexture,i.TEXTURE0+T)}let tt={[Hi]:i.REPEAT,[Gi]:i.CLAMP_TO_EDGE,[nc]:i.MIRRORED_REPEAT},pt={[Ze]:i.NEAREST,[Nc]:i.NEAREST_MIPMAP_NEAREST,[mf]:i.NEAREST_MIPMAP_LINEAR,[Nn]:i.LINEAR,[cm]:i.LINEAR_MIPMAP_NEAREST,[gr]:i.LINEAR_MIPMAP_LINEAR},mt={[dm]:i.NEVER,[wf]:i.ALWAYS,[pm]:i.LESS,[bf]:i.LEQUAL,[mm]:i.EQUAL,[Sf]:i.GEQUAL,[gm]:i.GREATER,[xm]:i.NOTEQUAL};function It(L,T){let K=T.magFilter,ut=T.minFilter;if(T.type===On&&T.format!==Xi&&T.format!==Ji&&t.has("OES_texture_float_linear")===!1&&((K!==Ze||ut!==Ze&&ut!==Nc)&&di("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),K=Ze,ut=ut!==Ze&&ut!==Nn&&T.mipmaps.length>0?Nc:Ze),i.texParameteri(L,i.TEXTURE_WRAP_S,tt[T.wrapS]),i.texParameteri(L,i.TEXTURE_WRAP_T,tt[T.wrapT]),(L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY)&&i.texParameteri(L,i.TEXTURE_WRAP_R,tt[T.wrapR]),i.texParameteri(L,i.TEXTURE_MAG_FILTER,pt[K]),i.texParameteri(L,i.TEXTURE_MIN_FILTER,pt[ut]),T.compareFunction&&(i.texParameteri(L,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(L,i.TEXTURE_COMPARE_FUNC,mt[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Ze||T.minFilter!==mf&&T.minFilter!==gr||T.type===On&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let ct=t.get("EXT_texture_filter_anisotropic");i.texParameterf(L,ct.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function Gt(L,T){let K=!1;L.__webglInit===void 0&&(L.__webglInit=!0,T.addEventListener("dispose",D),I(T));let ut=T.source,ct=p.get(ut);ct===void 0&&(ct={},p.set(ut,ct));let St=H(T);if(St!==L.__cacheKey){ct[St]===void 0&&(ct[St]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,K=!0),ct[St].usedTimes++;let At=ct[L.__cacheKey];At!==void 0&&(ct[L.__cacheKey].usedTimes--,At.usedTimes===0&&R(T)),L.__cacheKey=St,L.__webglTexture=ct[St].texture}return K}function at(L,T,K){return Math.floor(Math.floor(L/K)/T)}function _t(L,T,K,ut){let St=L.updateRanges;if(St.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,T.width,T.height,K,ut,T.data);else{St.sort((Ot,z)=>Ot.start-z.start);let At=0;for(let Ot=1;Ot<St.length;Ot++){let z=St[At],st=St[Ot],ft=z.start+z.count,yt=at(st.start,T.width,4),Rt=at(z.start,T.width,4);st.start<=ft+1&&yt===Rt&&at(st.start+st.count-1,T.width,4)===yt?z.count=Math.max(z.count,st.start+st.count-z.start):(++At,St[At]=st)}St.length=At+1;let rt=e.getParameter(i.UNPACK_ROW_LENGTH),ot=e.getParameter(i.UNPACK_SKIP_PIXELS),wt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,T.width);for(let Ot=0,z=St.length;Ot<z;Ot++){let st=St[Ot],ft=Math.floor(st.start/4),yt=Math.ceil(st.count/4),Rt=ft%T.width,Pt=Math.floor(ft/T.width),jt=yt,dt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,Rt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Pt),e.texSubImage2D(i.TEXTURE_2D,0,Rt,Pt,jt,dt,K,ut,T.data)}L.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,rt),e.pixelStorei(i.UNPACK_SKIP_PIXELS,ot),e.pixelStorei(i.UNPACK_SKIP_ROWS,wt)}}function gt(L,T,K){let ut=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(ut=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(ut=i.TEXTURE_3D);let ct=Gt(L,T),St=T.source;e.bindTexture(ut,L.__webglTexture,i.TEXTURE0+K);let At=n.get(St);if(St.version!==At.__version||ct===!0){if(e.activeTexture(i.TEXTURE0+K),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let dt=ye.getPrimaries(ye.workingColorSpace),he=T.colorSpace===ps?null:ye.getPrimaries(T.colorSpace),Xt=T.colorSpace===ps||dt===he?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Xt)}e.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment);let ot=v(T.image,!1,s.maxTextureSize);ot=Jt(T,ot);let wt=r.convert(T.format,T.colorSpace),Ot=r.convert(T.type),z=M(T.internalFormat,wt,Ot,T.normalized,T.colorSpace,T.isVideoTexture);It(ut,T);let st,ft=T.mipmaps,yt=T.isVideoTexture!==!0,Rt=At.__version===void 0||ct===!0,Pt=St.dataReady,jt=w(T,ot);if(T.isDepthTexture)z=_(T.format===Ji,T.type),Rt&&(yt?e.texStorage2D(i.TEXTURE_2D,1,z,ot.width,ot.height):e.texImage2D(i.TEXTURE_2D,0,z,ot.width,ot.height,0,wt,Ot,null));else if(T.isDataTexture)if(ft.length>0){yt&&Rt&&e.texStorage2D(i.TEXTURE_2D,jt,z,ft[0].width,ft[0].height);for(let dt=0,he=ft.length;dt<he;dt++)st=ft[dt],yt?Pt&&e.texSubImage2D(i.TEXTURE_2D,dt,0,0,st.width,st.height,wt,Ot,st.data):e.texImage2D(i.TEXTURE_2D,dt,z,st.width,st.height,0,wt,Ot,st.data);T.generateMipmaps=!1}else yt?(Rt&&e.texStorage2D(i.TEXTURE_2D,jt,z,ot.width,ot.height),Pt&&_t(T,ot,wt,Ot)):e.texImage2D(i.TEXTURE_2D,0,z,ot.width,ot.height,0,wt,Ot,ot.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){yt&&Rt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,jt,z,ft[0].width,ft[0].height,ot.depth);for(let dt=0,he=ft.length;dt<he;dt++)if(st=ft[dt],T.format!==Bn)if(wt!==null)if(yt){if(Pt)if(T.layerUpdates.size>0){let Xt=Pf(st.width,st.height,T.format,T.type);for(let Lt of T.layerUpdates){let fe=st.data.subarray(Lt*Xt/st.data.BYTES_PER_ELEMENT,(Lt+1)*Xt/st.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,dt,0,0,Lt,st.width,st.height,1,wt,fe)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,dt,0,0,0,st.width,st.height,ot.depth,wt,st.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,dt,z,st.width,st.height,ot.depth,0,st.data,0,0);else Kt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else yt?Pt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,dt,0,0,0,st.width,st.height,ot.depth,wt,Ot,st.data):e.texImage3D(i.TEXTURE_2D_ARRAY,dt,z,st.width,st.height,ot.depth,0,wt,Ot,st.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{yt&&Rt&&e.texStorage2D(i.TEXTURE_2D,jt,z,ft[0].width,ft[0].height);for(let dt=0,he=ft.length;dt<he;dt++)st=ft[dt],T.format!==Bn?wt!==null?yt?Pt&&e.compressedTexSubImage2D(i.TEXTURE_2D,dt,0,0,st.width,st.height,wt,st.data):e.compressedTexImage2D(i.TEXTURE_2D,dt,z,st.width,st.height,0,st.data):Kt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):yt?Pt&&e.texSubImage2D(i.TEXTURE_2D,dt,0,0,st.width,st.height,wt,Ot,st.data):e.texImage2D(i.TEXTURE_2D,dt,z,st.width,st.height,0,wt,Ot,st.data)}else if(T.isDataArrayTexture)if(yt){if(Rt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,jt,z,ot.width,ot.height,ot.depth),Pt)if(T.layerUpdates.size>0){let dt=Pf(ot.width,ot.height,T.format,T.type);for(let he of T.layerUpdates){let Xt=ot.data.subarray(he*dt/ot.data.BYTES_PER_ELEMENT,(he+1)*dt/ot.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,he,ot.width,ot.height,1,wt,Ot,Xt)}T.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ot.width,ot.height,ot.depth,wt,Ot,ot.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,z,ot.width,ot.height,ot.depth,0,wt,Ot,ot.data);else if(T.isData3DTexture)yt?(Rt&&e.texStorage3D(i.TEXTURE_3D,jt,z,ot.width,ot.height,ot.depth),Pt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ot.width,ot.height,ot.depth,wt,Ot,ot.data)):e.texImage3D(i.TEXTURE_3D,0,z,ot.width,ot.height,ot.depth,0,wt,Ot,ot.data);else if(T.isFramebufferTexture){if(Rt)if(yt)e.texStorage2D(i.TEXTURE_2D,jt,z,ot.width,ot.height);else{let dt=ot.width,he=ot.height;for(let Xt=0;Xt<jt;Xt++)e.texImage2D(i.TEXTURE_2D,Xt,z,dt,he,0,wt,Ot,null),dt>>=1,he>>=1}}else if(T.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let dt=i.canvas;if(dt.getAttribute("content")!=="drawable"&&dt.setAttribute("content","drawable"),ot.hasAttribute("drawable")||ot.setAttribute("drawable",""),ot.parentNode!==dt){dt.appendChild(ot),u.add(T),dt.onpaint=fe=>{let on=fe.changedElements;for(let Mi of u)on.includes(Mi.image)&&(Mi.needsUpdate=!0)},dt.requestPaint();return}let he;try{he=dt.getElementImageDefaultSize(ot)}catch(fe){if(fe.name!=="InvalidStateError")throw fe;dt.requestPaint();return}let Xt=Math.ceil(he.width),Lt=Math.ceil(he.height);if(Xt===0||Lt===0)return;(Rt||L.__width!==Xt||L.__height!==Lt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Xt,Lt,0,i.RGBA,i.UNSIGNED_BYTE,null),L.__width=Xt,L.__height=Lt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,ot,{width:Xt,height:Lt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ft.length>0){if(yt&&Rt){let dt=ne(ft[0]);e.texStorage2D(i.TEXTURE_2D,jt,z,dt.width,dt.height)}for(let dt=0,he=ft.length;dt<he;dt++)st=ft[dt],yt?Pt&&e.texSubImage2D(i.TEXTURE_2D,dt,0,0,wt,Ot,st):e.texImage2D(i.TEXTURE_2D,dt,z,wt,Ot,st);T.generateMipmaps=!1}else if(yt){if(Rt){let dt=ne(ot);e.texStorage2D(i.TEXTURE_2D,jt,z,dt.width,dt.height)}Pt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,wt,Ot,ot)}else e.texImage2D(i.TEXTURE_2D,0,z,wt,Ot,ot);S(T)&&T.mipmapsAutoUpdate===!0&&y(ut),At.__version=St.version,T.onUpdate&&T.onUpdate(T)}L.__version=T.version}function Ut(L,T,K){if(T.image.length!==6)return;let ut=Gt(L,T),ct=T.source;e.bindTexture(i.TEXTURE_CUBE_MAP,L.__webglTexture,i.TEXTURE0+K);let St=n.get(ct);if(ct.version!==St.__version||ut===!0){e.activeTexture(i.TEXTURE0+K);let At=ye.getPrimaries(ye.workingColorSpace),rt=T.colorSpace===ps?null:ye.getPrimaries(T.colorSpace),ot=T.colorSpace===ps||At===rt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ot);let wt=T.isCompressedTexture||T.image[0].isCompressedTexture,Ot=T.image[0]&&T.image[0].isDataTexture,z=[];for(let Lt=0;Lt<6;Lt++)!wt&&!Ot?z[Lt]=v(T.image[Lt],!0,s.maxCubemapSize):z[Lt]=Ot?T.image[Lt].image:T.image[Lt],z[Lt]=Jt(T,z[Lt]);let st=z[0],ft=r.convert(T.format,T.colorSpace),yt=r.convert(T.type),Rt=M(T.internalFormat,ft,yt,T.normalized,T.colorSpace),Pt=T.isVideoTexture!==!0,jt=St.__version===void 0||ut===!0,dt=ct.dataReady,he=w(T,st);It(i.TEXTURE_CUBE_MAP,T);let Xt;if(T.isDepthTexture){if(Rt=_(T.format===Ji,T.type),jt)if(Pt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,Rt,st.width,st.height);else for(let Lt=0;Lt<6;Lt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,0,Rt,st.width,st.height,0,ft,yt,null)}else if(wt){Pt&&jt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,he,Rt,st.width,st.height);for(let Lt=0;Lt<6;Lt++){Xt=z[Lt].mipmaps;for(let fe=0;fe<Xt.length;fe++){let on=Xt[fe];T.format!==Bn?ft!==null?Pt?dt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,fe,0,0,on.width,on.height,ft,on.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,fe,Rt,on.width,on.height,0,on.data):Kt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Pt?dt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,fe,0,0,on.width,on.height,ft,yt,on.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,fe,Rt,on.width,on.height,0,ft,yt,on.data)}}}else{if(Xt=T.mipmaps,Pt&&jt){Xt.length>0&&he++;let Lt=ne(z[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,he,Rt,Lt.width,Lt.height)}for(let Lt=0;Lt<6;Lt++)if(Ot){Pt?dt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,0,0,0,z[Lt].width,z[Lt].height,ft,yt,z[Lt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,0,Rt,z[Lt].width,z[Lt].height,0,ft,yt,z[Lt].data);for(let fe=0;fe<Xt.length;fe++){let Mi=Xt[fe].image[Lt].image;Pt?dt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,fe+1,0,0,Mi.width,Mi.height,ft,yt,Mi.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,fe+1,Rt,Mi.width,Mi.height,0,ft,yt,Mi.data)}}else{Pt?dt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,0,0,0,ft,yt,z[Lt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,0,Rt,ft,yt,z[Lt]);for(let fe=0;fe<Xt.length;fe++){let on=Xt[fe];Pt?dt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,fe+1,0,0,ft,yt,on.image[Lt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,fe+1,Rt,ft,yt,on.image[Lt])}}}S(T)&&T.mipmapsAutoUpdate===!0&&y(i.TEXTURE_CUBE_MAP),St.__version=ct.version,T.onUpdate&&T.onUpdate(T)}L.__version=T.version}function Ct(L,T,K,ut,ct,St){let At=r.convert(K.format,K.colorSpace),rt=r.convert(K.type),ot=M(K.internalFormat,At,rt,K.normalized,K.colorSpace),wt=n.get(T),Ot=n.get(K);if(Ot.__renderTarget=T,!wt.__hasExternalTextures){let z=Math.max(1,T.width>>St),st=Math.max(1,T.height>>St);ct===i.TEXTURE_3D||ct===i.TEXTURE_2D_ARRAY?e.texImage3D(ct,St,ot,z,st,T.depth,0,At,rt,null):e.texImage2D(ct,St,ot,z,st,0,At,rt,null)}e.bindFramebuffer(i.FRAMEBUFFER,L),bt(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ut,ct,Ot.__webglTexture,0,De(T)):(ct===i.TEXTURE_2D||ct>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ct<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ut,ct,Ot.__webglTexture,St),e.bindFramebuffer(i.FRAMEBUFFER,null)}function oe(L,T,K){if(i.bindRenderbuffer(i.RENDERBUFFER,L),T.depthBuffer){let ut=T.depthTexture,ct=ut&&ut.isDepthTexture?ut.type:null,St=_(T.stencilBuffer,ct),At=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;bt(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,De(T),St,T.width,T.height):K?i.renderbufferStorageMultisample(i.RENDERBUFFER,De(T),St,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,St,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,At,i.RENDERBUFFER,L)}else{let ut=T.textures;for(let ct=0;ct<ut.length;ct++){let St=ut[ct],At=r.convert(St.format,St.colorSpace),rt=r.convert(St.type),ot=M(St.internalFormat,At,rt,St.normalized,St.colorSpace);bt(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,De(T),ot,T.width,T.height):K?i.renderbufferStorageMultisample(i.RENDERBUFFER,De(T),ot,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,ot,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Wt(L,T,K){let ut=T.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,L),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ct=n.get(T.depthTexture);ct.__renderTarget=T;let St=ut?T.depthTexture.image[0]:T.depthTexture.image;(!ct.__webglTexture||St.width!==T.width||St.height!==T.height)&&(St.width=T.width,St.height=T.height,T.depthTexture.needsUpdate=!0),ut?F(T.depthTexture,0):nt(T.depthTexture,0);let At=ct.__webglTexture,rt=De(T),ot=ut?i.TEXTURE_CUBE_MAP_POSITIVE_X+K:i.TEXTURE_2D,wt=T.depthTexture.format===Ji?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(T.depthTexture.format===Xi)bt(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,wt,ot,At,0,rt):i.framebufferTexture2D(i.FRAMEBUFFER,wt,ot,At,0);else if(T.depthTexture.format===Ji)bt(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,wt,ot,At,0,rt):i.framebufferTexture2D(i.FRAMEBUFFER,wt,ot,At,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function me(L){let T=n.get(L),K=L.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==L.depthTexture){let ut=L.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),ut){let ct=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,ut.removeEventListener("dispose",ct)};ut.addEventListener("dispose",ct),T.__depthDisposeCallback=ct}T.__boundDepthTexture=ut}if(L.depthTexture&&!T.__autoAllocateDepthBuffer)if(K)for(let ut=0;ut<6;ut++)Wt(T.__webglFramebuffer[ut],L,ut);else L.texture.mipmaps.length>0?Wt(T.__webglFramebuffer[0],L,0):Wt(T.__webglFramebuffer,L,0);else if(K){T.__webglDepthbuffer=[];for(let ut=0;ut<6;ut++)if(e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[ut]),T.__webglDepthbuffer[ut]===void 0)T.__webglDepthbuffer[ut]=i.createRenderbuffer(),oe(T.__webglDepthbuffer[ut],L,!1);else{let ct=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,St=T.__webglDepthbuffer[ut];i.bindRenderbuffer(i.RENDERBUFFER,St),i.framebufferRenderbuffer(i.FRAMEBUFFER,ct,i.RENDERBUFFER,St)}}else if(L.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),oe(T.__webglDepthbuffer,L,!1);else{let ct=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,St=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,St),i.framebufferRenderbuffer(i.FRAMEBUFFER,ct,i.RENDERBUFFER,St)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function _e(L,T,K){let ut=n.get(L);T!==void 0&&Ct(ut.__webglFramebuffer,L,L.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),K!==void 0&&me(L)}function Ae(L){let T=L.texture,K=n.get(L),ut=n.get(T);L.addEventListener("dispose",N),I(L);let ct=L.textures,St=L.isWebGLCubeRenderTarget===!0,At=ct.length>1;if(At||(ut.__webglTexture===void 0&&(ut.__webglTexture=i.createTexture()),ut.__version=T.version,o.memory.textures++),St){K.__webglFramebuffer=[];for(let rt=0;rt<6;rt++)if(T.mipmaps.length>0){K.__webglFramebuffer[rt]=[];for(let ot=0;ot<T.mipmaps.length;ot++)K.__webglFramebuffer[rt][ot]=i.createFramebuffer()}else K.__webglFramebuffer[rt]=i.createFramebuffer()}else{if(T.mipmaps.length>0){K.__webglFramebuffer=[];for(let rt=0;rt<T.mipmaps.length;rt++)K.__webglFramebuffer[rt]=i.createFramebuffer()}else K.__webglFramebuffer=i.createFramebuffer();if(At)for(let rt=0,ot=ct.length;rt<ot;rt++){let wt=n.get(ct[rt]);wt.__webglTexture===void 0&&(wt.__webglTexture=i.createTexture(),o.memory.textures++)}if(L.samples>0&&bt(L)===!1){K.__webglMultisampledFramebuffer=i.createFramebuffer(),K.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,K.__webglMultisampledFramebuffer);for(let rt=0;rt<ct.length;rt++){let ot=ct[rt];K.__webglColorRenderbuffer[rt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,K.__webglColorRenderbuffer[rt]);let wt=r.convert(ot.format,ot.colorSpace),Ot=r.convert(ot.type),z=M(ot.internalFormat,wt,Ot,ot.normalized,ot.colorSpace,L.isXRRenderTarget===!0),st=De(L);i.renderbufferStorageMultisample(i.RENDERBUFFER,st,z,L.width,L.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+rt,i.RENDERBUFFER,K.__webglColorRenderbuffer[rt])}i.bindRenderbuffer(i.RENDERBUFFER,null),L.depthBuffer&&(K.__webglDepthRenderbuffer=i.createRenderbuffer(),oe(K.__webglDepthRenderbuffer,L,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(St){e.bindTexture(i.TEXTURE_CUBE_MAP,ut.__webglTexture),It(i.TEXTURE_CUBE_MAP,T);for(let rt=0;rt<6;rt++)if(T.mipmaps.length>0)for(let ot=0;ot<T.mipmaps.length;ot++)Ct(K.__webglFramebuffer[rt][ot],L,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,ot);else Ct(K.__webglFramebuffer[rt],L,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0);S(T)?y(i.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}else if(At){for(let rt=0,ot=ct.length;rt<ot;rt++){let wt=ct[rt],Ot=n.get(wt),z=i.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(z=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(z,Ot.__webglTexture),It(z,wt),Ct(K.__webglFramebuffer,L,wt,i.COLOR_ATTACHMENT0+rt,z,0),S(wt)&&y(z)}e.unbindTexture()}else{let rt=i.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(rt=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(rt,ut.__webglTexture),It(rt,T),T.mipmaps.length>0)for(let ot=0;ot<T.mipmaps.length;ot++)Ct(K.__webglFramebuffer[ot],L,T,i.COLOR_ATTACHMENT0,rt,ot);else Ct(K.__webglFramebuffer,L,T,i.COLOR_ATTACHMENT0,rt,0);S(T)?y(rt):T.mipmaps.length>0&&i.texParameteri(rt,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}L.depthBuffer&&me(L)}function W(L){let T=L.textures;for(let K=0,ut=T.length;K<ut;K++){let ct=T[K];if(S(ct)&&ct.mipmapsAutoUpdate===!0){let St=b(L),At=n.get(ct).__webglTexture;e.bindTexture(St,At),y(St),e.unbindTexture()}}}let rn=[];function ge(L){if(L.samples>0){if(bt(L)===!1){let T=L.textures,K=L.width,ut=L.height,ct=i.COLOR_BUFFER_BIT,St=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,At=n.get(L),rt=T.length>1;if(rt)for(let wt=0;wt<T.length;wt++)e.bindFramebuffer(i.FRAMEBUFFER,At.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+wt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,At.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+wt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,At.__webglMultisampledFramebuffer),L.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,At.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,At.__webglFramebuffer);for(let wt=0;wt<T.length;wt++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(ct|=i.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(ct|=i.STENCIL_BUFFER_BIT)),rt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,At.__webglColorRenderbuffer[wt]);let Ot=n.get(T[wt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ot,0)}i.blitFramebuffer(0,0,K,ut,0,0,K,ut,ct,i.NEAREST),l===!0&&(rn.length=0,rn.push(i.COLOR_ATTACHMENT0+wt),L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&rn.push(St),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,rn))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),rt)for(let wt=0;wt<T.length;wt++){e.bindFramebuffer(i.FRAMEBUFFER,At.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+wt,i.RENDERBUFFER,At.__webglColorRenderbuffer[wt]);let Ot=n.get(T[wt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,At.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+wt,i.TEXTURE_2D,Ot,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,At.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&l){let T=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}}function De(L){return Math.min(s.maxSamples,L.samples)}function bt(L){let T=n.get(L);return L.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function $e(L){let T=o.render.frame;h.get(L)!==T&&(h.set(L,T),L.update())}function Jt(L,T){let K=L.colorSpace,ut=L.format,ct=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||K!==ta&&K!==ps&&(ye.getTransfer(K)===Ce?(ut!==Bn||ct!==qn)&&Kt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):$t("WebGLTextures: Unsupported texture color space:",K)),T}function ne(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(c.width=L.naturalWidth||L.width,c.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(c.width=L.displayWidth,c.height=L.displayHeight):(c.width=L.width,c.height=L.height),c}this.allocateTextureUnit=$,this.resetTextureUnits=q,this.getTextureUnits=O,this.setTextureUnits=Y,this.setTexture2D=nt,this.setTexture2DArray=Z,this.setTexture3D=it,this.setTextureCube=F,this.rebindTextures=_e,this.setupRenderTarget=Ae,this.updateRenderTargetMipmap=W,this.updateMultisampleRenderTarget=ge,this.setupDepthRenderbuffer=me,this.setupFrameBufferTexture=Ct,this.useMultisampledRTT=bt,this.dispose=B}function bM(i,t){function e(n,s=ps){let r,o=ye.getTransfer(s);if(n===qn)return i.UNSIGNED_BYTE;if(n===Fc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Oc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===_f)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===vf)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===gf)return i.BYTE;if(n===xf)return i.SHORT;if(n===mo)return i.UNSIGNED_SHORT;if(n===Uc)return i.INT;if(n===Li)return i.UNSIGNED_INT;if(n===On)return i.FLOAT;if(n===Yn)return i.HALF_FLOAT;if(n===yf)return i.ALPHA;if(n===Mf)return i.RGB;if(n===Bn)return i.RGBA;if(n===Xi)return i.DEPTH_COMPONENT;if(n===Ji)return i.DEPTH_STENCIL;if(n===Bc)return i.RED;if(n===zc)return i.RED_INTEGER;if(n===Us)return i.RG;if(n===kc)return i.RG_INTEGER;if(n===Gc)return i.RGBA_INTEGER;if(n===La||n===Da||n===Na||n===Ua)if(o===Ce)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===La)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Da)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Na)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ua)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===La)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Da)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Na)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ua)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Vc||n===Hc||n===Xc||n===Wc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Vc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Hc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Xc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Wc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===qc||n===Yc||n===Zc||n===Jc||n===$c||n===Fa||n===Kc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===qc||n===Yc)return o===Ce?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Zc)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Jc)return r.COMPRESSED_R11_EAC;if(n===$c)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Fa)return r.COMPRESSED_RG11_EAC;if(n===Kc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===jc||n===Qc||n===th||n===eh||n===nh||n===ih||n===sh||n===rh||n===oh||n===ah||n===lh||n===ch||n===hh||n===uh)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===jc)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Qc)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===th)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===eh)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===nh)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ih)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===sh)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===rh)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===oh)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ah)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===lh)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ch)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===hh)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===uh)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===fh||n===dh||n===ph)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===fh)return o===Ce?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===dh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ph)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===mh||n===gh||n===Oa||n===xh)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===mh)return r.COMPRESSED_RED_RGTC1_EXT;if(n===gh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Oa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===xh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===xr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var SM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,wM=`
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

}`,qf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new fa(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new yn({vertexShader:SM,fragmentShader:wM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new le(new Re(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Yf=class extends Wi{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,p=null,d=null,x=typeof XRWebGLBinding<"u",m=new qf,g={},v=e.getContextAttributes(),S=null,y=null,b=[],M=[],_=new ht,w=null,I=null,A=new Rn;A.viewport=new Ue;let D=new Rn;D.viewport=new Ue;let N=[A,D],C=new Pc,P=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(H){let nt=b[H];return nt===void 0&&(nt=new jr,b[H]=nt),nt.getTargetRaySpace()},this.getControllerGrip=function(H){let nt=b[H];return nt===void 0&&(nt=new jr,b[H]=nt),nt.getGripSpace()},this.getHand=function(H){let nt=b[H];return nt===void 0&&(nt=new jr,b[H]=nt),nt.getHandSpace()};function V(H){let nt=M.indexOf(H.inputSource);if(nt===-1)return;let Z=b[nt];Z!==void 0&&(Z.update(H.inputSource,H.frame,c||o),Z.dispatchEvent({type:H.type,data:H.inputSource}))}function R(){s.removeEventListener("select",V),s.removeEventListener("selectstart",V),s.removeEventListener("selectend",V),s.removeEventListener("squeeze",V),s.removeEventListener("squeezestart",V),s.removeEventListener("squeezeend",V),s.removeEventListener("end",R),s.removeEventListener("inputsourceschange",G);for(let H=0;H<b.length;H++){let nt=M[H];nt!==null&&(M[H]=null,b[H].disconnect(nt))}P=null,B=null,m.reset();for(let H in g)delete g[H];if(t.setRenderTarget(S),p=null,f=null,u=null,s=null,y=null,$.stop(),n.isPresenting=!1,t.setPixelRatio(w),t.setSize(_.width,_.height,!1),I!==null){let H=I.camera;H.fov=I.fov,H.zoom=I.zoom,H.updateProjectionMatrix(),I=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(H){r=H,n.isPresenting===!0&&Kt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(H){a=H,n.isPresenting===!0&&Kt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(H){c=H},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return d},this.getSession=function(){return s},this.setSession=async function(H){if(s=H,s!==null){if(S=t.getRenderTarget(),s.addEventListener("select",V),s.addEventListener("selectstart",V),s.addEventListener("selectend",V),s.addEventListener("squeeze",V),s.addEventListener("squeezestart",V),s.addEventListener("squeezeend",V),s.addEventListener("end",R),s.addEventListener("inputsourceschange",G),v.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(_),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Z=null,it=null,F=null;v.depth&&(F=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Z=v.stencil?Ji:Xi,it=v.stencil?xr:Li);let tt={colorFormat:e.RGBA8,depthFormat:F,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(tt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),y=new In(f.textureWidth,f.textureHeight,{format:Bn,type:qn,depthTexture:new fs(f.textureWidth,f.textureHeight,it,void 0,void 0,void 0,void 0,void 0,void 0,Z),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let Z={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,Z),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),y=new In(p.framebufferWidth,p.framebufferHeight,{format:Bn,type:qn,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),$.setContext(s),$.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function G(H){for(let nt=0;nt<H.removed.length;nt++){let Z=H.removed[nt],it=M.indexOf(Z);it>=0&&(M[it]=null,b[it].disconnect(Z))}for(let nt=0;nt<H.added.length;nt++){let Z=H.added[nt],it=M.indexOf(Z);if(it===-1){for(let tt=0;tt<b.length;tt++)if(tt>=M.length){M.push(Z),it=tt;break}else if(M[tt]===null){M[tt]=Z,it=tt;break}if(it===-1)break}let F=b[it];F&&F.connect(Z)}}function U(H,nt){nt===null?H.matrixWorld.copy(H.matrix):H.matrixWorld.multiplyMatrices(nt.matrixWorld,H.matrix),H.matrixWorldInverse.copy(H.matrixWorld).invert()}this.updateCamera=function(H){if(s===null)return;let nt=H.near,Z=H.far;m.texture!==null&&(m.depthNear>0&&(nt=m.depthNear),m.depthFar>0&&(Z=m.depthFar)),C.near=D.near=A.near=nt,C.far=D.far=A.far=Z,(P!==C.near||B!==C.far)&&(s.updateRenderState({depthNear:C.near,depthFar:C.far}),P=C.near,B=C.far),C.layers.mask=H.layers.mask|6,A.layers.mask=C.layers.mask&-5,D.layers.mask=C.layers.mask&-3;let it=H.parent,F=C.cameras;U(C,it);for(let tt=0;tt<F.length;tt++)U(F[tt],it);C.projectionMatrix.copy(A.projectionMatrix),C.projectionMatrixInverse.copy(A.projectionMatrixInverse),I===null&&H.isPerspectiveCamera&&(I={camera:H,fov:H.fov,zoom:H.zoom}),q(H,C,it)};function q(H,nt,Z){Z===null?H.matrix.copy(nt.matrixWorld):(H.matrix.copy(Z.matrixWorld),H.matrix.invert(),H.matrix.multiply(nt.matrixWorld)),H.matrix.decompose(H.position,H.quaternion,H.scale),H.updateMatrixWorld(!0),H.projectionMatrix.copy(nt.projectionMatrix),H.projectionMatrixInverse.copy(nt.projectionMatrixInverse),H.isPerspectiveCamera&&(H.fov=sc*2*Math.atan(1/H.projectionMatrix.elements[5]),H.zoom=1)}this.getCamera=function(){return C},this.getFoveation=function(){if(!(f===null&&p===null))return l},this.setFoveation=function(H){l=H,f!==null&&(f.fixedFoveation=H),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=H)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(C)},this.getCameraTexture=function(H){return g[H]};let O=null;function Y(H,nt){if(h=nt.getViewerPose(c||o),d=nt,h!==null){let Z=h.views;p!==null&&(t.setRenderTargetFramebuffer(y,p.framebuffer),t.setRenderTarget(y));let it=!1;Z.length!==C.cameras.length&&(C.cameras.length=0,it=!0);for(let mt=0;mt<Z.length;mt++){let It=Z[mt],Gt=null;if(p!==null)Gt=p.getViewport(It);else{let _t=u.getViewSubImage(f,It);Gt=_t.viewport,mt===0&&(t.setRenderTargetTextures(y,_t.colorTexture,_t.depthStencilTexture),t.setRenderTarget(y))}let at=N[mt];at===void 0&&(at=new Rn,at.layers.enable(mt),at.viewport=new Ue,N[mt]=at),at.matrix.fromArray(It.transform.matrix),at.matrix.decompose(at.position,at.quaternion,at.scale),at.projectionMatrix.fromArray(It.projectionMatrix),at.projectionMatrixInverse.copy(at.projectionMatrix).invert(),at.viewport.set(Gt.x,Gt.y,Gt.width,Gt.height),mt===0&&(C.matrix.copy(at.matrix),C.matrix.decompose(C.position,C.quaternion,C.scale)),it===!0&&C.cameras.push(at)}let F=s.enabledFeatures;if(F&&F.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){u=n.getBinding();let mt=u.getDepthInformation(Z[0]);mt&&mt.isValid&&mt.texture&&m.init(mt,s.renderState)}if(F&&F.includes("camera-access")&&x){t.state.unbindTexture(),u=n.getBinding();for(let mt=0;mt<Z.length;mt++){let It=Z[mt].camera;if(It){let Gt=g[It];Gt||(Gt=new fa,g[It]=Gt);let at=u.getCameraImage(It);Gt.sourceTexture=at}}}}for(let Z=0;Z<b.length;Z++){let it=M[Z],F=b[Z];it!==null&&F!==void 0&&F.update(it,nt,c||o)}O&&O(H,nt),nt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:nt}),d=null}let $=new t0;$.setAnimationLoop(Y),this.setAnimationLoop=function(H){O=H},this.dispose=function(){}}},AM=new be,h0=new re;h0.set(-1,0,0,0,1,0,0,0,1);function TM(i,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,Cf(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,v,S,y){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),u(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),f(m,g),g.isMeshPhysicalMaterial&&p(m,g,y)):g.isMeshMatcapMaterial?(r(m,g),d(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),x(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(o(m,g),g.isLineDashedMaterial&&a(m,g)):g.isPointsMaterial?l(m,g,v,S):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===Fn&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===Fn&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let v=t.get(g),S=v.envMap,y=v.envMapRotation;S&&(m.envMap.value=S,m.envMapRotation.value.setFromMatrix4(AM.makeRotationFromEuler(y)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(h0),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function o(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function a(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,v,S){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*v,m.scale.value=S*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function u(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function f(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function p(m,g,v){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Fn&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function d(m,g){g.matcap&&(m.matcap.value=g.matcap)}function x(m,g){let v=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function EM(i,t,e,n){let s={},r={};function o(v,S){let y=S.program;n.uniformBlockBinding(v,y,s[v.id])}function a(v,S){let y=s[v.id];y===void 0&&(d(v),y=l(v),s[v.id]=y,v.addEventListener("dispose",m));let b=S.program;n.updateUBOMapping(v,b);let M=t.render.frame;r[v.id]!==M&&(c(v),r[v.id]=M)}function l(v){let S=i.createBuffer(),y=v.__size,b=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,S),i.bufferData(i.UNIFORM_BUFFER,y,b),i.bindBuffer(i.UNIFORM_BUFFER,null),S}function c(v){let S=s[v.id],y=v.uniforms,b=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let M=0,_=y.length;M<_;M++){let w=y[M];if(Array.isArray(w))for(let I=0,A=w.length;I<A;I++)h(w[I],M,I,b);else h(w,M,0,b)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(v,S,y,b){if(f(v,S,y,b)===!0){let M=v.__offset,_=v.value;if(Array.isArray(_)){let w=0;for(let I=0;I<_.length;I++){let A=_[I],D=x(A,!0);u(A,v.__data,w),w+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else u(_,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,M,v.__data)}}function u(v,S,y){typeof v=="number"||typeof v=="boolean"?S[y]=v:v.isMatrix3?(S[y]=v.elements[0],S[y+1]=v.elements[1],S[y+2]=v.elements[2],S[y+3]=0,S[y+4]=v.elements[3],S[y+5]=v.elements[4],S[y+6]=v.elements[5],S[y+7]=0,S[y+8]=v.elements[6],S[y+9]=v.elements[7],S[y+10]=v.elements[8],S[y+11]=0):ArrayBuffer.isView(v)?S.set(v.subarray(0,S.length-y),y):v.toArray(S,y)}function f(v,S,y,b){let M=v.value,_=S+"_"+y;if(Array.isArray(M)){b[_]===void 0&&(b[_]=[]);let w=b[_],I=!1;for(let A=0;A<M.length;A++)p(M[A],w,A)===!0&&(I=!0);return I}return p(M,b,_)}function p(v,S,y){if(S[y]===void 0)return typeof v=="number"||typeof v=="boolean"?S[y]=v:ArrayBuffer.isView(v)?S[y]=v.slice():S[y]=v.clone(),!0;{let b=S[y];if(typeof v=="number"||typeof v=="boolean"){if(b!==v)return S[y]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(b.equals(v)===!1)return b.copy(v),!0}}return!1}function d(v){let S=v.uniforms,y=0,b=16;for(let _=0,w=S.length;_<w;_++){let I=Array.isArray(S[_])?S[_]:[S[_]];for(let A=0,D=I.length;A<D;A++){let N=I[A],C=Array.isArray(N.value)?N.value:[N.value],P=Array.isArray(S[_])||Array.isArray(N.value),B=y;for(let R=0,G=C.length;R<G;R++){let U=C[R],q=x(U,P),O=y%b,Y=O%q.boundary,$=O+Y;y+=Y,$!==0&&b-$<q.storage&&(y+=b-$),R===0&&(B=y),y+=q.storage}let V=N.type==="int"?Int32Array:N.type==="uint"?Uint32Array:Float32Array;N.__data=new V((y-B)/Float32Array.BYTES_PER_ELEMENT),N.__offset=B}}let M=y%b;return M>0&&(y+=b-M),v.__size=y,v.__cache={},this}function x(v,S){let y={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(y.boundary=4,y.storage=4):v.isVector2?(y.boundary=8,y.storage=8):v.isVector3||v.isColor?(y.boundary=16,y.storage=12):v.isVector4?(y.boundary=16,y.storage=16):v.isMatrix3?(y.boundary=16,y.storage=48):v.isMatrix4?(y.boundary=16,y.storage=64):v.isTexture?Kt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(y.boundary=16,y.storage=v.byteLength):Kt("WebGLRenderer: Unsupported uniform value type.",v),S===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function m(v){let S=v.target;S.removeEventListener("dispose",m),i.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function g(){for(let v in s)i.deleteBuffer(s[v]);s={},r={}}return{bind:o,update:a,dispose:g}}var CM=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),$i=null;function RM(){return $i===null&&($i=new cs(CM,16,16,Us,Yn),$i.name="DFG_LUT",$i.minFilter=Nn,$i.magFilter=Nn,$i.wrapS=Gi,$i.wrapT=Gi,$i.generateMipmaps=!1,$i.needsUpdate=!0),$i}var wh=class{constructor(t={}){let{canvas:e=_m(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:p=qn}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let x=p,m=new Set([Gc,kc,zc]),g=new Set([qn,Li,mo,xr,Fc,Oc]),v=new Uint32Array(4),S=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},b=null,M=null,_=[],w=[],I=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=xi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,D=!1,N=null,C=null,P=null,B=null;this._outputColorSpace=Mn;let V=0,R=0,G=null,U=-1,q=null,O=new Ue,Y=new Ue,$=null,H=new Bt(0),nt=0,Z=e.width,it=e.height,F=1,tt=null,pt=null,mt=new Ue(0,0,Z,it),It=new Ue(0,0,Z,it),Gt=!1,at=new Cs,_t=new lc,gt=!1,Ut=!1,Ct=new be,oe=new k,Wt=new Ue,me={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},_e=!1;function Ae(){return G===null?F:1}let W=n;function rn(E,X){return e.getContext(E,X)}let ge,De,bt,$e,Jt,ne,L,T,K,ut,ct,St,At,rt,ot,wt,Ot,z,st,ft,yt,Rt,Pt;try{let E={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",he,!1),e.addEventListener("webglcontextrestored",Xt,!1),e.addEventListener("webglcontextcreationerror",Lt,!1),W===null){let X="webgl2";if(W=rn(X,E),W===null)throw rn(X)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}jt()}catch(E){throw e.removeEventListener("webglcontextlost",he,!1),e.removeEventListener("webglcontextrestored",Xt,!1),e.removeEventListener("webglcontextcreationerror",Lt,!1),$t("WebGLRenderer: "+E.message),E}function jt(){ge=new kv(W),ge.init(),yt=new bM(W,ge),De=new Rv(W,ge,t,yt),bt=new yM(W,ge),De.reversedDepthBuffer&&f&&bt.buffers.depth.setReversed(!0),C=W.createFramebuffer(),P=W.createFramebuffer(),B=W.createFramebuffer(),$e=new Hv(W),Jt=new oM,ne=new MM(W,ge,bt,Jt,De,yt,$e),L=new zv(A),T=new Vx(W),Rt=new Ev(W,T),K=new Gv(W,T,$e,Rt),ut=new Wv(W,K,T,Rt,$e),z=new Xv(W,De,ne),ot=new Iv(Jt),ct=new rM(A,L,ge,De,Rt,ot),St=new TM(A,Jt),At=new lM,rt=new pM(ge),Ot=new Tv(A,L,bt,ut,d,l),wt=new vM(A,ut,De),Pt=new EM(W,$e,De,bt),st=new Cv(W,ge,$e),ft=new Vv(W,ge,$e),$e.programs=ct.programs,A.capabilities=De,A.extensions=ge,A.properties=Jt,A.renderLists=At,A.shadowMap=wt,A.state=bt,A.info=$e}x!==qn&&(I=new Yv(x,e.width,e.height,a,s,r));let dt=new Yf(A,W);this.xr=dt,this.getContext=function(){return W},this.getContextAttributes=function(){return W.getContextAttributes()},this.forceContextLoss=function(){let E=ge.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=ge.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return F},this.setPixelRatio=function(E){E===void 0||E===F||(F=E,this.setSize(Z,it,!1))},this.getSize=function(E){return E.set(Z,it)},this.setSize=function(E,X,et=!0){if(dt.isPresenting){Kt("WebGLRenderer: Can't change size while VR device is presenting.");return}Z=E,it=X,e.width=Math.floor(E*F),e.height=Math.floor(X*F),et===!0&&(e.style.width=E+"px",e.style.height=X+"px"),I!==null&&I.setSize(e.width,e.height),this.setViewport(0,0,E,X)},this.getDrawingBufferSize=function(E){return E.set(Z*F,it*F).floor()},this.setDrawingBufferSize=function(E,X,et){Z=E,it=X,F=et,e.width=Math.floor(E*et),e.height=Math.floor(X*et),I!==null&&I.setSize(e.width,e.height),this.setViewport(0,0,E,X)},this.setEffects=function(E){if(x===qn){$t("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let X=0;X<E.length;X++)if(E[X].isOutputPass===!0){Kt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(O)},this.getViewport=function(E){return E.copy(mt)},this.setViewport=function(E,X,et,j){E.isVector4?mt.set(E.x,E.y,E.z,E.w):mt.set(E,X,et,j),bt.viewport(O.copy(mt).multiplyScalar(Ae()).round())},this.getScissor=function(E){return E.copy(It)},this.setScissor=function(E,X,et,j){E.isVector4?It.set(E.x,E.y,E.z,E.w):It.set(E,X,et,j),bt.scissor(Y.copy(It).multiplyScalar(Ae()).round())},this.getScissorTest=function(){return Gt},this.setScissorTest=function(E){bt.setScissorTest(Gt=E)},this.setOpaqueSort=function(E){tt=E},this.setTransparentSort=function(E){pt=E},this.getClearColor=function(E){return E.copy(Ot.getClearColor())},this.setClearColor=function(){Ot.setClearColor(...arguments)},this.getClearAlpha=function(){return Ot.getClearAlpha()},this.setClearAlpha=function(){Ot.setClearAlpha(...arguments)},this.clear=function(E=!0,X=!0,et=!0){let j=0;if(E){let Q=!1;if(G!==null){let Tt=G.texture.format;Q=m.has(Tt)}if(Q){let Tt=G.texture.type,zt=g.has(Tt),Et=Ot.getClearColor(),Nt=Ot.getClearAlpha(),Yt=Et.r,te=Et.g,ve=Et.b;zt?(v[0]=Yt,v[1]=te,v[2]=ve,v[3]=Nt,W.clearBufferuiv(W.COLOR,0,v)):(S[0]=Yt,S[1]=te,S[2]=ve,S[3]=Nt,W.clearBufferiv(W.COLOR,0,S))}else j|=W.COLOR_BUFFER_BIT}X&&(j|=W.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),et&&(j|=W.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),j!==0&&W.clear(j)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),N=E},this.dispose=function(){e.removeEventListener("webglcontextlost",he,!1),e.removeEventListener("webglcontextrestored",Xt,!1),e.removeEventListener("webglcontextcreationerror",Lt,!1),I!==null&&I.dispose(),Ot.dispose(),At.dispose(),rt.dispose(),ne.dispose(),Jt.dispose(),L.dispose(),ut.dispose(),K.dispose(),Rt.dispose(),Pt.dispose(),ct.dispose(),dt.dispose(),dt.removeEventListener("sessionstart",Gd),dt.removeEventListener("sessionend",Vd),Ks.stop()};function he(E){E.preventDefault(),ia("WebGLRenderer: Context Lost."),D=!0}function Xt(){ia("WebGLRenderer: Context Restored."),D=!1;let E=$e.autoReset,X=wt.enabled,et=wt.autoUpdate,j=wt.needsUpdate,Q=wt.type;jt(),$e.autoReset=E,wt.enabled=X,wt.autoUpdate=et,wt.needsUpdate=j,wt.type=Q}function Lt(E){$t("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function fe(E){let X=E.target;X.removeEventListener("dispose",fe),on(X)}function on(E){Mi(E),Jt.remove(E)}function Mi(E){let X=Jt.get(E).programs;X!==void 0&&(X.forEach(function(et){ct.releaseProgram(et)}),(E.isShaderMaterial||E.isNodeMaterial)&&ct.releaseShaderCache(E))}this.renderBufferDirect=function(E,X,et,j,Q,Tt){X===null&&(X=me);let zt=Q.isMesh&&Q.matrixWorld.determinantAffine()<0,Et=Mg(E,X,et,j,Q);bt.setMaterial(j,zt);let Nt=et.index,Yt=1;if(j.wireframe===!0){if(Nt=K.getWireframeAttribute(et),Nt===void 0)return;Yt=2}let te=et.drawRange,ve=et.attributes.position,Vt=te.start*Yt,xe=(te.start+te.count)*Yt;Tt!==null&&(Vt=Math.max(Vt,Tt.start*Yt),xe=Math.min(xe,(Tt.start+Tt.count)*Yt)),Nt!==null?(Vt=Math.max(Vt,0),xe=Math.min(xe,Nt.count)):ve!=null&&(Vt=Math.max(Vt,0),xe=Math.min(xe,ve.count));let Ke=xe-Vt;if(Ke<0||Ke===1/0)return;Rt.setup(Q,j,Et,et,Nt);let Be,Ne=st;if(Nt!==null&&(Be=T.get(Nt),Ne=ft,Ne.setIndex(Be)),Q.isMesh)j.wireframe===!0?(bt.setLineWidth(j.wireframeLinewidth*Ae()),Ne.setMode(W.LINES)):Ne.setMode(W.TRIANGLES);else if(Q.isLine){let An=j.linewidth;An===void 0&&(An=1),bt.setLineWidth(An*Ae()),Q.isLineSegments?Ne.setMode(W.LINES):Q.isLineLoop?Ne.setMode(W.LINE_LOOP):Ne.setMode(W.LINE_STRIP)}else Q.isPoints?Ne.setMode(W.POINTS):Q.isSprite&&Ne.setMode(W.TRIANGLES);if(Q.isBatchedMesh)if(ge.get("WEBGL_multi_draw"))Ne.renderMultiDraw(Q._multiDrawStarts,Q._multiDrawCounts,Q._multiDrawCount);else{let An=Q._multiDrawStarts,kt=Q._multiDrawCounts,Ln=Q._multiDrawCount,Ee=Nt?T.get(Nt).bytesPerElement:1,js=Jt.get(j).currentProgram.getUniforms();for(let Tn=0;Tn<Ln;Tn++)js.setValue(W,"_gl_DrawID",Tn),Ne.render(An[Tn]/Ee,kt[Tn])}else if(Q.isInstancedMesh)Ne.renderInstances(Vt,Ke,Q.count);else if(et.isInstancedBufferGeometry){let An=et._maxInstanceCount!==void 0?et._maxInstanceCount:1/0,kt=Math.min(et.instanceCount,An);Ne.renderInstances(Vt,Ke,kt)}else Ne.render(Vt,Ke)};function kd(E,X,et,j){N!==null&&E.isNodeMaterial&&N.setObject(j,E),gt===!0&&ot.setState(E,et,!1),E.transparent===!0&&E.side===Qe&&E.forceSinglePass===!1?(E.side=Fn,E.needsUpdate=!0,zo(E,X,j),E.side=Zi,E.needsUpdate=!0,zo(E,X,j),E.side=Qe):zo(E,X,j)}this.compile=function(E,X,et=null){et===null&&(et=E),N!==null&&N.renderStart(E,X,et),M=rt.get(et),M.init(X),w.push(M),et.traverseVisible(function(Q){Q.isLight&&Q.layers.test(X.layers)&&(M.pushLight(Q),Q.castShadow&&M.pushShadow(Q))}),E!==et&&E.traverseVisible(function(Q){Q.isLight&&Q.layers.test(X.layers)&&(M.pushLight(Q),Q.castShadow&&M.pushShadow(Q))}),M.setupLights(),N!==null&&N.updateLights(M.state.lightsArray),Ut=this.localClippingEnabled,gt=ot.init(this.clippingPlanes,Ut),gt===!0&&ot.setGlobalState(this.clippingPlanes,X),N!==null&&wt.render(M.state.shadowsArray,et,X);let j=new Set;return E.traverse(function(Q){if(!(Q.isMesh||Q.isPoints||Q.isLine||Q.isSprite))return;let Tt=Q.material;if(Tt)if(Array.isArray(Tt))for(let zt=0;zt<Tt.length;zt++){let Et=Tt[zt];kd(Et,et,X,Q),j.add(Et)}else kd(Tt,et,X,Q),j.add(Tt)}),M=w.pop(),N!==null&&N.renderEnd(),j},this.compileAsync=function(E,X,et=null){let j=this.compile(E,X,et);return new Promise(Q=>{function Tt(){if(j.forEach(function(zt){let Nt=Jt.get(zt).currentProgram;(Nt===void 0||Nt.isReady())&&j.delete(zt)}),j.size===0){Q(E);return}setTimeout(Tt,10)}ge.get("KHR_parallel_shader_compile")!==null?Tt():setTimeout(Tt,10)})};let du=null;function vg(E){du&&du(E)}function Gd(){Ks.stop()}function Vd(){Ks.start()}let Ks=new t0;Ks.setAnimationLoop(vg),typeof self<"u"&&Ks.setContext(self),this.setAnimationLoop=function(E){du=E,dt.setAnimationLoop(E),E===null?Ks.stop():Ks.start()},dt.addEventListener("sessionstart",Gd),dt.addEventListener("sessionend",Vd),this.render=function(E,X){if(X!==void 0&&X.isCamera!==!0){$t("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;N!==null&&N.renderStart(E,X);let et=dt.enabled===!0&&dt.isPresenting===!0,j=I!==null&&(G===null||et)&&I.begin(A,G);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),X.parent===null&&X.matrixWorldAutoUpdate===!0&&X.updateMatrixWorld(),dt.enabled===!0&&dt.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(dt.cameraAutoUpdate===!0&&dt.updateCamera(X),X=dt.getCamera()),E.isScene===!0&&E.onBeforeRender(A,E,X,G),M=rt.get(E,w.length),M.init(X),M.state.textureUnits=ne.getTextureUnits(),w.push(M),Ct.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),X.isArrayCamera?_t.setFromArrayCamera(X):at.setFromProjectionMatrix(Ct,fi,X.reversedDepth),Ut=this.localClippingEnabled,gt=ot.init(this.clippingPlanes,Ut),b=At.get(E,_.length),b.init(),_.push(b),this.info.render.frame++,dt.enabled===!0&&dt.isPresenting===!0){let zt=A.xr.getDepthSensingMesh();zt!==null&&pu(zt,X,-1/0,A.sortObjects)}pu(E,X,0,A.sortObjects),b.finish(),N!==null&&N.updateLights(M.state.lightsArray),A.sortObjects===!0&&b.sort(tt,pt),_e=dt.enabled===!1||dt.isPresenting===!1||dt.hasDepthSensing()===!1,_e&&Ot.addToRenderList(b,E),this.info.autoReset===!0&&this.info.reset(),gt===!0&&ot.beginShadows();let Q=M.state.shadowsArray;if(wt.render(Q,E,X),gt===!0&&ot.endShadows(),(j&&I.hasRenderPass())===!1){let zt=b.opaque,Et=b.transmissive;if(M.setupLights(),X.isArrayCamera){let Nt=X.cameras;if(Et.length>0)for(let Yt=0,te=Nt.length;Yt<te;Yt++){let ve=Nt[Yt];Xd(zt,Et,E,ve)}_e&&Ot.render(E);for(let Yt=0,te=Nt.length;Yt<te;Yt++){let ve=Nt[Yt];Hd(b,E,ve,ve.viewport)}}else Et.length>0&&Xd(zt,Et,E,X),_e&&Ot.render(E),Hd(b,E,X)}G!==null&&R===0&&(ne.updateMultisampleRenderTarget(G),ne.updateRenderTargetMipmap(G)),j&&I.end(A),E.isScene===!0&&E.onAfterRender(A,E,X),Rt.resetDefaultState(),U=-1,q=null,w.pop(),w.length>0?(M=w[w.length-1],ne.setTextureUnits(M.state.textureUnits),gt===!0&&ot.setGlobalState(A.clippingPlanes,M.state.camera)):M=null,_.pop(),_.length>0?b=_[_.length-1]:b=null,N!==null&&N.renderEnd()};function pu(E,X,et,j){if(E.visible===!1)return;if(E.layers.test(X.layers)){if(E.isGroup)et=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(X);else if(E.isLight)M.pushLight(E),E.castShadow&&M.pushShadow(E);else if(E.isSprite){let zt=X.isArrayCamera?_t:at;if(!E.frustumCulled||E.intersectsFrustum(zt)){j&&Wt.setFromMatrixPosition(E.matrixWorld).applyMatrix4(Ct);let Et=ut.update(E),Nt=E.material;Nt.visible&&b.push(E,Et,Nt,et,Wt.z,null,X)}}else if(E.isMesh||E.isLine||E.isPoints){let zt=X.isArrayCamera?_t:at;if(!E.frustumCulled||E.intersectsFrustum(zt)){let Et=ut.update(E),Nt=E.material;if(j&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Wt.copy(E.boundingSphere.center)):(Et.boundingSphere===null&&Et.computeBoundingSphere(),Wt.copy(Et.boundingSphere.center)),Wt.applyMatrix4(E.matrixWorld).applyMatrix4(Ct)),Array.isArray(Nt)){let Yt=Et.groups;for(let te=0,ve=Yt.length;te<ve;te++){let Vt=Yt[te],xe=Nt[Vt.materialIndex];xe&&xe.visible&&b.push(E,Et,xe,et,Wt.z,Vt,X)}}else Nt.visible&&b.push(E,Et,Nt,et,Wt.z,null,X)}}}let Tt=E.children;for(let zt=0,Et=Tt.length;zt<Et;zt++)pu(Tt[zt],X,et,j)}function Hd(E,X,et,j){let{opaque:Q,transmissive:Tt,transparent:zt}=E;M.setupLightsView(et),gt===!0&&ot.setGlobalState(A.clippingPlanes,et),j&&bt.viewport(O.copy(j)),Q.length>0&&hl(Q,X,et),Tt.length>0&&hl(Tt,X,et),zt.length>0&&hl(zt,X,et),bt.buffers.depth.setTest(!0),bt.buffers.depth.setMask(!0),bt.buffers.color.setMask(!0),bt.setPolygonOffset(!1)}function Xd(E,X,et,j){if((et.isScene===!0?et.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[j.id]===void 0){let Vt=ge.has("EXT_color_buffer_half_float")||ge.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[j.id]=new In(1,1,{generateMipmaps:!0,type:Vt?Yn:qn,minFilter:gr,samples:Math.max(4,De.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ye.workingColorSpace})}let Tt=M.state.transmissionRenderTarget[j.id],zt=j.viewport||O;Tt.setSize(zt.z*A.transmissionResolutionScale,zt.w*A.transmissionResolutionScale);let Et=A.getRenderTarget(),Nt=A.getActiveCubeFace(),Yt=A.getActiveMipmapLevel();A.setRenderTarget(Tt),A.getClearColor(H),nt=A.getClearAlpha(),nt<1&&A.setClearColor(16777215,.5),A.clear(),_e&&Ot.render(et);let te=A.toneMapping;A.toneMapping=xi;let ve=j.viewport;if(j.viewport!==void 0&&(j.viewport=void 0),M.setupLightsView(j),gt===!0&&ot.setGlobalState(A.clippingPlanes,j),hl(E,et,j),ne.updateMultisampleRenderTarget(Tt),ne.updateRenderTargetMipmap(Tt),ge.has("WEBGL_multisampled_render_to_texture")===!1){let Vt=!1;for(let xe=0,Ke=X.length;xe<Ke;xe++){let Be=X[xe],{object:Ne,geometry:An,material:kt,group:Ln}=Be;if(kt.side===Qe&&Ne.layers.test(j.layers)){let Ee=kt.side;kt.side=Fn,kt.needsUpdate=!0,Wd(Ne,et,j,An,kt,Ln),kt.side=Ee,kt.needsUpdate=!0,Vt=!0}}Vt===!0&&(ne.updateMultisampleRenderTarget(Tt),ne.updateRenderTargetMipmap(Tt))}A.setRenderTarget(Et,Nt,Yt),A.setClearColor(H,nt),ve!==void 0&&(j.viewport=ve),A.toneMapping=te}function hl(E,X,et){let j=X.isScene===!0?X.overrideMaterial:null;for(let Q=0,Tt=E.length;Q<Tt;Q++){let zt=E[Q],{object:Et,geometry:Nt,group:Yt}=zt,te=zt.material;te.allowOverride===!0&&j!==null&&(te=j),Et.layers.test(et.layers)&&Wd(Et,X,et,Nt,te,Yt)}}function Wd(E,X,et,j,Q,Tt){N!==null&&Q.isNodeMaterial&&N.setObject(E,Q),E.onBeforeRender(A,X,et,j,Q,Tt),E.modelViewMatrix.multiplyMatrices(et.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),Q.onBeforeRender(A,X,et,j,E,Tt),Q.transparent===!0&&Q.side===Qe&&Q.forceSinglePass===!1?(Q.side=Fn,Q.needsUpdate=!0,A.renderBufferDirect(et,X,j,Q,E,Tt),Q.side=Zi,Q.needsUpdate=!0,A.renderBufferDirect(et,X,j,Q,E,Tt),Q.side=Qe):A.renderBufferDirect(et,X,j,Q,E,Tt),E.onAfterRender(A,X,et,j,Q,Tt)}function qd(E){let X=0;for(let et of E)et.texture!==null&&X++;return X}function zo(E,X,et){X.isScene!==!0&&(X=me);let j=Jt.get(E),Q=M.state.lights,Tt=M.state.shadowsArray,zt=Q.state.version,Et=ct.getParameters(E,Q.state,Tt,X,et,M.state.lightProbeGridArray),Nt=ct.getProgramCacheKey(Et),Yt=j.programs;j.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?X.environment:null,j.fog=X.fog;let te=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;j.envMap=L.get(E.envMap||j.environment,te),j.envMapRotation=j.environment!==null&&E.envMap===null?X.environmentRotation:E.envMapRotation,Yt===void 0&&(E.addEventListener("dispose",fe),Yt=new Map,j.programs=Yt,j.programVariants=new Map);let ve=Yt.get(Nt);if(ve!==void 0){if(j.currentProgram===ve&&j.lightsStateVersion===zt)return Zd(E,Et),ve}else Et.uniforms=ct.getUniforms(E),N!==null&&E.isNodeMaterial&&N.build(E,et,Et),E.onBeforeCompile(Et,A),ve=ct.acquireProgram(Et,Nt),Yt.set(Nt,ve),j.uniforms=Et.uniforms;let Vt=j.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Vt.clippingPlanes=ot.uniform),Zd(E,Et),j.needsLights=Sg(E),j.lightsStateVersion=zt,j.needsLights&&(Vt.ambientLightColor.value=Q.state.ambient,Vt.sunLights.value=Q.state.sun,Vt.sunLightShadows.value=Q.state.sunShadow,Vt.directionalLights.value=Q.state.directional,Vt.directionalLightShadows.value=Q.state.directionalShadow,Vt.spotLights.value=Q.state.spot,Vt.spotLightShadows.value=Q.state.spotShadow,Vt.rectAreaLights.value=Q.state.rectArea,Vt.ltc_1.value=Q.state.rectAreaLTC1,Vt.ltc_2.value=Q.state.rectAreaLTC2,Vt.pointLights.value=Q.state.point,Vt.pointLightShadows.value=Q.state.pointShadow,Vt.hemisphereLights.value=Q.state.hemi,Vt.sunShadowMatrix.value=Q.state.sunShadowMatrix,Vt.sunShadowCascade.value=Q.state.sunShadowCascade,Vt.directionalShadowMatrix.value=Q.state.directionalShadowMatrix,Vt.spotLightMatrix.value=Q.state.spotLightMatrix,Vt.spotLightMap.value=Q.state.spotLightMap,Vt.pointShadowMatrix.value=Q.state.pointShadowMatrix),j.numLightProbeGrids=qd(M.state.lightProbeGridArray),j.currentProgram=ve,j.uniformsList=null,ve}function yg(E,X,et,j,Q){let Tt=Jt.get(E),zt=Tt.currentProgram.id+","+j+","+Q,Et=Tt.programVariants.get(zt);return Et===void 0?(Et=zo(E,X,et),Tt.programVariants.set(zt,Et)):(Tt.currentProgram=Et,Tt.uniformsList=null,Tt.outputColorSpace=j,Tt.toneMapping=Q),Et}function Yd(E){if(E.uniformsList===null){let X=E.currentProgram.getUniforms();E.uniformsList=xo.seqWithValue(X.seq,E.uniforms)}return E.uniformsList}function Zd(E,X){let et=Jt.get(E);et.outputColorSpace=X.outputColorSpace,et.batching=X.batching,et.batchingColor=X.batchingColor,et.instancing=X.instancing,et.instancingColor=X.instancingColor,et.instancingMorph=X.instancingMorph,et.skinning=X.skinning,et.morphTargets=X.morphTargets,et.morphNormals=X.morphNormals,et.morphColors=X.morphColors,et.morphTargetsCount=X.morphTargetsCount,et.numClippingPlanes=X.numClippingPlanes,et.numIntersection=X.numClipIntersection,et.vertexAlphas=X.vertexAlphas,et.vertexTangents=X.vertexTangents,et.toneMapping=X.toneMapping}function Mg(E,X,et,j,Q){X.isScene!==!0&&(X=me),ne.resetTextureUnits();let Tt=X.fog,zt=j.isMeshStandardMaterial||j.isMeshLambertMaterial||j.isMeshPhongMaterial?X.environment:null,Et=G===null?A.outputColorSpace:G.isXRRenderTarget===!0?G.texture.colorSpace:ye.workingColorSpace,Nt=j.isMeshStandardMaterial||j.isMeshLambertMaterial&&!j.envMap||j.isMeshPhongMaterial&&!j.envMap,Yt=L.get(j.envMap||zt,Nt),te=j.vertexColors===!0&&!!et.attributes.color&&et.attributes.color.itemSize===4,ve=!!et.attributes.tangent&&(!!j.normalMap||j.anisotropy>0),Vt=!!et.morphAttributes.position,xe=!!et.morphAttributes.normal,Ke=!!et.morphAttributes.color,Be=xi;j.toneMapped&&(G===null||G.isXRRenderTarget===!0)&&(Be=A.toneMapping);let Ne=et.morphAttributes.position||et.morphAttributes.normal||et.morphAttributes.color,An=Ne!==void 0?Ne.length:0,kt=Jt.get(j),Ln=M.state.lights;if(gt===!0&&(Ut===!0||E!==q)){let ke=E===q&&j.id===U;ot.setState(j,E,ke)}let Ee=!1,js=!1;j.version===kt.__version?kt.needsLights&&kt.lightsStateVersion!==Ln.state.version||Q.isBatchedMesh&&kt.batching===!1||!Q.isBatchedMesh&&kt.batching===!0||Q.isBatchedMesh&&kt.batchingColor===!0&&Q._colorsTexture===null||Q.isBatchedMesh&&kt.batchingColor===!1&&Q._colorsTexture!==null||Q.isInstancedMesh&&kt.instancing===!1||!Q.isInstancedMesh&&kt.instancing===!0||Q.isSkinnedMesh&&kt.skinning===!1||!Q.isSkinnedMesh&&kt.skinning===!0||Q.isInstancedMesh&&kt.instancingColor===!0&&Q.instanceColor===null||Q.isInstancedMesh&&kt.instancingColor===!1&&Q.instanceColor!==null||Q.isInstancedMesh&&kt.instancingMorph===!0&&Q.morphTexture===null||Q.isInstancedMesh&&kt.instancingMorph===!1&&Q.morphTexture!==null||kt.envMap!==Yt||j.fog===!0&&kt.fog!==Tt||kt.numClippingPlanes!==void 0&&(kt.numClippingPlanes!==ot.numPlanes||kt.numIntersection!==ot.numIntersection)||kt.vertexAlphas!==te||kt.vertexTangents!==ve||kt.morphTargets!==Vt||kt.morphNormals!==xe||kt.morphColors!==Ke||kt.morphTargetsCount!==An||kt.numLightProbeGrids!==qd(M.state.lightProbeGridArray)?Ee=!0:(kt.outputColorSpace!==Et||kt.toneMapping!==Be)&&(js=!0):(Ee=!0,kt.__version=j.version);let Tn=kt.currentProgram;(Ee===!0||js===!0)&&(Tn=js===!0?yg(j,X,Q,Et,Be):zo(j,X,Q),N&&j.isNodeMaterial&&N.onUpdateProgram(j,Tn,kt));let ul=!1,bs=!1,Qs=!1,Se=Tn.getUniforms(),vn=kt.uniforms;if(bt.useProgram(Tn.program)&&(ul=!0,bs=!0,Qs=!0),j.id!==U&&(U=j.id,bs=!0),ul||q!==E){bt.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),Se.setValue(W,"projectionMatrix",E.projectionMatrix),Se.setValue(W,"viewMatrix",E.matrixWorldInverse);let hn=Se.map.cameraPosition;hn!==void 0&&hn.setValue(W,oe.setFromMatrixPosition(E.matrixWorld)),De.logarithmicDepthBuffer&&Se.setValue(W,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(j.isMeshPhongMaterial||j.isMeshToonMaterial||j.isMeshLambertMaterial||j.isMeshBasicMaterial||j.isMeshStandardMaterial||j.isShaderMaterial)&&Se.setValue(W,"isOrthographic",E.isOrthographicCamera===!0),q!==E&&(q=E,bs=!0,Qs=!0)}if(kt.needsLights&&(Ln.state.sunShadowMap.length>0&&Se.setValue(W,"sunShadowMap",Ln.state.sunShadowMap,ne),Ln.state.directionalShadowMap.length>0&&Se.setValue(W,"directionalShadowMap",Ln.state.directionalShadowMap,ne),Ln.state.spotShadowMap.length>0&&Se.setValue(W,"spotShadowMap",Ln.state.spotShadowMap,ne),Ln.state.pointShadowMap.length>0&&Se.setValue(W,"pointShadowMap",Ln.state.pointShadowMap,ne)),Q.isSkinnedMesh){Se.setOptional(W,Q,"bindMatrix"),Se.setOptional(W,Q,"bindMatrixInverse");let ke=Q.skeleton;ke&&(ke.boneTexture===null&&ke.computeBoneTexture(),Se.setValue(W,"boneTexture",ke.boneTexture,ne))}Q.isBatchedMesh&&(Se.setOptional(W,Q,"batchingTexture"),Se.setValue(W,"batchingTexture",Q._matricesTexture,ne),Se.setOptional(W,Q,"batchingIdTexture"),Se.setValue(W,"batchingIdTexture",Q._indirectTexture,ne),Se.setOptional(W,Q,"batchingColorTexture"),Q._colorsTexture!==null&&Se.setValue(W,"batchingColorTexture",Q._colorsTexture,ne));let bi=et.morphAttributes;if((bi.position!==void 0||bi.normal!==void 0||bi.color!==void 0)&&z.update(Q,et,Tn),(bs||kt.receiveShadow!==Q.receiveShadow)&&(kt.receiveShadow=Q.receiveShadow,Se.setValue(W,"receiveShadow",Q.receiveShadow)),(j.isMeshStandardMaterial||j.isMeshLambertMaterial||j.isMeshPhongMaterial)&&j.envMap===null&&X.environment!==null&&(vn.envMapIntensity.value=X.environmentIntensity),vn.dfgLUT!==void 0&&(vn.dfgLUT.value=RM()),bs){if(Se.setValue(W,"toneMappingExposure",A.toneMappingExposure),kt.needsLights&&bg(vn,Qs),Tt&&j.fog===!0&&St.refreshFogUniforms(vn,Tt),St.refreshMaterialUniforms(vn,j,F,it,M.state.transmissionRenderTarget[E.id]),kt.needsLights&&kt.numLightProbeGrids>0){let ke=y,hn=0;for(let Bi of M.state.lightProbeGridArray)Bi.texture!==null&&(ke.textures[hn]=Bi.texture,ke.min[hn]=Bi.boundingBox.min,ke.max[hn]=Bi.boundingBox.max,ke.resolution[hn]=Bi.resolution,ke.intensity[hn]=Bi.intensity,hn++);for(let Bi in ke)ke[Bi].length=hn;vn.probesSH.value=ke.textures,vn.probesMin.value=ke.min,vn.probesMax.value=ke.max,vn.probesResolution.value=ke.resolution,vn.probesIntensity.value=ke.intensity}xo.upload(W,Yd(kt),vn,ne)}if(j.isShaderMaterial&&j.uniformsNeedUpdate===!0&&(xo.upload(W,Yd(kt),vn,ne),j.uniformsNeedUpdate=!1),j.isSpriteMaterial&&Se.setValue(W,"center",Q.center),Se.setValue(W,"modelViewMatrix",Q.modelViewMatrix),Se.setValue(W,"normalMatrix",Q.normalMatrix),Se.setValue(W,"modelMatrix",Q.matrixWorld),j.uniformsGroups!==void 0){let ke=j.uniformsGroups;for(let hn=0,Bi=ke.length;hn<Bi;hn++){let $d=ke[hn];Pt.update($d,Tn),Pt.bind($d,Tn)}}return Tn}function bg(E,X){E.ambientLightColor.needsUpdate=X,E.sunLights.needsUpdate=X,E.sunLightShadows.needsUpdate=X,E.directionalLights.needsUpdate=X,E.directionalLightShadows.needsUpdate=X,E.pointLights.needsUpdate=X,E.pointLightShadows.needsUpdate=X,E.spotLights.needsUpdate=X,E.spotLightShadows.needsUpdate=X,E.rectAreaLights.needsUpdate=X,E.hemisphereLights.needsUpdate=X}function Sg(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return V},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return G},this.setRenderTargetTextures=function(E,X,et){let j=Jt.get(E);j.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,j.__autoAllocateDepthBuffer===!1&&(j.__useRenderToTexture=!1),Jt.get(E.texture).__webglTexture=X,Jt.get(E.depthTexture).__webglTexture=j.__autoAllocateDepthBuffer?void 0:et,j.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,X){let et=Jt.get(E);et.__webglFramebuffer=X,et.__useDefaultFramebuffer=X===void 0},this.setRenderTarget=function(E,X=0,et=0){G=E,V=X,R=et;let j=null,Q=!1,Tt=!1;if(E){let Et=Jt.get(E);if(Et.__useDefaultFramebuffer!==void 0){bt.bindFramebuffer(W.FRAMEBUFFER,Et.__webglFramebuffer),O.copy(E.viewport),Y.copy(E.scissor),$=E.scissorTest,bt.viewport(O),bt.scissor(Y),bt.setScissorTest($),U=-1;return}else if(Et.__webglFramebuffer===void 0)ne.setupRenderTarget(E);else if(Et.__hasExternalTextures)ne.rebindTextures(E,Jt.get(E.texture).__webglTexture,Jt.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let te=E.depthTexture;if(Et.__boundDepthTexture!==te){if(te!==null&&Jt.has(te)&&(E.width!==te.image.width||E.height!==te.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ne.setupDepthRenderbuffer(E)}}let Nt=E.texture;(Nt.isData3DTexture||Nt.isDataArrayTexture||Nt.isCompressedArrayTexture)&&(Tt=!0);let Yt=Jt.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Yt[X])?j=Yt[X][et]:j=Yt[X],Q=!0):E.samples>0&&ne.useMultisampledRTT(E)===!1?j=Jt.get(E).__webglMultisampledFramebuffer:Array.isArray(Yt)?j=Yt[et]:j=Yt,O.copy(E.viewport),Y.copy(E.scissor),$=E.scissorTest}else O.copy(mt).multiplyScalar(F).round(),Y.copy(It).multiplyScalar(F).round(),$=Gt;if(et!==0&&(j=C),bt.bindFramebuffer(W.FRAMEBUFFER,j)&&bt.drawBuffers(E,j),bt.viewport(O),bt.scissor(Y),bt.setScissorTest($),Q){let Et=Jt.get(E.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_CUBE_MAP_POSITIVE_X+X,Et.__webglTexture,et)}else if(Tt){let Et=X;for(let Nt=0;Nt<E.textures.length;Nt++){let Yt=Jt.get(E.textures[Nt]);W.framebufferTextureLayer(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0+Nt,Yt.__webglTexture,et,Et)}}else if(E!==null&&et!==0){let Et=Jt.get(E.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,Et.__webglTexture,et)}U=-1};function Jd(E){let X=Jt.get(E);return(X.__readFormat!==E.format||X.__readType!==E.type)&&(X.__readFormat=E.format,X.__readType=E.type,X.__formatReadable=De.textureFormatReadable(E.format),X.__typeReadable=De.textureTypeReadable(E.type)),X}this.readRenderTargetPixels=function(E,X,et,j,Q,Tt,zt,Et=0){if(!(E&&E.isWebGLRenderTarget)){$t("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Nt=Jt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&zt!==void 0&&(Nt=Nt[zt]),Array.isArray(Nt)&&(Nt=Nt[0]),Nt){let Yt=bt.getBoundFramebuffer(W.READ_FRAMEBUFFER);bt.bindFramebuffer(W.READ_FRAMEBUFFER,Nt);try{let te=E.textures[Et],ve=te.format,Vt=te.type;E.textures.length>1&&W.readBuffer(W.COLOR_ATTACHMENT0+Et);let xe=Jd(te);if(xe.__formatReadable===!1){$t("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(xe.__typeReadable===!1){$t("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}X>=0&&X<=E.width-j&&et>=0&&et<=E.height-Q&&W.readPixels(X,et,j,Q,yt.convert(ve),yt.convert(Vt),Tt)}finally{bt.bindFramebuffer(W.READ_FRAMEBUFFER,Yt)}}},this.readRenderTargetPixelsAsync=async function(E,X,et,j,Q,Tt,zt,Et=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Nt=Jt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&zt!==void 0&&(Nt=Nt[zt]),Array.isArray(Nt)&&(Nt=Nt[0]),Nt)if(X>=0&&X<=E.width-j&&et>=0&&et<=E.height-Q){let Yt=bt.getBoundFramebuffer(W.READ_FRAMEBUFFER);bt.bindFramebuffer(W.READ_FRAMEBUFFER,Nt);let te=E.textures[Et],ve=te.format,Vt=te.type;E.textures.length>1&&W.readBuffer(W.COLOR_ATTACHMENT0+Et);let xe=Jd(te);if(xe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(xe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ke=W.createBuffer();W.bindBuffer(W.PIXEL_PACK_BUFFER,Ke),W.bufferData(W.PIXEL_PACK_BUFFER,Tt.byteLength,W.STREAM_READ),W.readPixels(X,et,j,Q,yt.convert(ve),yt.convert(Vt),0),W.bindBuffer(W.PIXEL_PACK_BUFFER,null),bt.bindFramebuffer(W.READ_FRAMEBUFFER,Yt);let Be=W.fenceSync(W.SYNC_GPU_COMMANDS_COMPLETE,0);return W.flush(),await ym(W,Be,4),W.bindBuffer(W.PIXEL_PACK_BUFFER,Ke),W.getBufferSubData(W.PIXEL_PACK_BUFFER,0,Tt),W.bindBuffer(W.PIXEL_PACK_BUFFER,null),W.deleteBuffer(Ke),W.deleteSync(Be),Tt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,X=null,et=0){let j=Math.pow(2,-et),Q=Math.floor(E.image.width*j),Tt=Math.floor(E.image.height*j),zt=X!==null?X.x:0,Et=X!==null?X.y:0;ne.setTexture2D(E,0),bt.activeTexture(W.TEXTURE0),W.copyTexSubImage2D(W.TEXTURE_2D,et,0,0,zt,Et,Q,Tt),bt.unbindTexture()},this.copyTextureToTexture=function(E,X,et=null,j=null,Q=0,Tt=0){let zt,Et,Nt,Yt,te,ve,Vt,xe,Ke,Be=E.isCompressedTexture?E.mipmaps[Tt]:E.image;if(et!==null)zt=et.max.x-et.min.x,Et=et.max.y-et.min.y,Nt=et.isBox3?et.max.z-et.min.z:1,Yt=et.min.x,te=et.min.y,ve=et.isBox3?et.min.z:0;else{let Se=Math.pow(2,-Q);zt=Math.floor(E.width*Se),Et=Math.floor(E.height*Se),E.isDataArrayTexture?Nt=Be.depth:E.isData3DTexture?Nt=Math.floor(Be.depth*Se):Nt=1,Yt=0,te=0,ve=0}j!==null?(Vt=j.x,xe=j.y,Ke=j.z):(Vt=0,xe=0,Ke=0);let Ne=yt.convert(X.format),An=yt.convert(X.type),kt;X.isData3DTexture?(ne.setTexture3D(X,0),kt=W.TEXTURE_3D):X.isDataArrayTexture||X.isCompressedArrayTexture?(ne.setTexture2DArray(X,0),kt=W.TEXTURE_2D_ARRAY):(ne.setTexture2D(X,0),kt=W.TEXTURE_2D),bt.activeTexture(W.TEXTURE0),bt.pixelStorei(W.UNPACK_FLIP_Y_WEBGL,X.flipY),bt.pixelStorei(W.UNPACK_PREMULTIPLY_ALPHA_WEBGL,X.premultiplyAlpha),bt.pixelStorei(W.UNPACK_ALIGNMENT,X.unpackAlignment);let Ln=bt.getParameter(W.UNPACK_ROW_LENGTH),Ee=bt.getParameter(W.UNPACK_IMAGE_HEIGHT),js=bt.getParameter(W.UNPACK_SKIP_PIXELS),Tn=bt.getParameter(W.UNPACK_SKIP_ROWS),ul=bt.getParameter(W.UNPACK_SKIP_IMAGES);bt.pixelStorei(W.UNPACK_ROW_LENGTH,Be.width),bt.pixelStorei(W.UNPACK_IMAGE_HEIGHT,Be.height),bt.pixelStorei(W.UNPACK_SKIP_PIXELS,Yt),bt.pixelStorei(W.UNPACK_SKIP_ROWS,te),bt.pixelStorei(W.UNPACK_SKIP_IMAGES,ve);let bs=E.isDataArrayTexture||E.isData3DTexture,Qs=X.isDataArrayTexture||X.isData3DTexture;if(E.isDepthTexture){let Se=Jt.get(E),vn=Jt.get(X),bi=Jt.get(Se.__renderTarget),ke=Jt.get(vn.__renderTarget);bt.bindFramebuffer(W.READ_FRAMEBUFFER,bi.__webglFramebuffer),bt.bindFramebuffer(W.DRAW_FRAMEBUFFER,ke.__webglFramebuffer);for(let hn=0;hn<Nt;hn++)bs&&(W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,Jt.get(E).__webglTexture,Q,ve+hn),W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,Jt.get(X).__webglTexture,Tt,Ke+hn)),W.blitFramebuffer(Yt,te,Yt+zt,te+Et,Vt,xe,Vt+zt,xe+Et,W.DEPTH_BUFFER_BIT,W.NEAREST);bt.bindFramebuffer(W.READ_FRAMEBUFFER,null),bt.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else if(Q!==0||E.isRenderTargetTexture||Jt.has(E)){let Se=Jt.get(E),vn=Jt.get(X);bt.bindFramebuffer(W.READ_FRAMEBUFFER,P),bt.bindFramebuffer(W.DRAW_FRAMEBUFFER,B);for(let bi=0;bi<Nt;bi++)bs?W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,Se.__webglTexture,Q,ve+bi):W.framebufferTexture2D(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,Se.__webglTexture,Q),Qs?W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,vn.__webglTexture,Tt,Ke+bi):W.framebufferTexture2D(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,vn.__webglTexture,Tt),Q!==0?W.blitFramebuffer(Yt,te,Yt+zt,te+Et,Vt,xe,Vt+zt,xe+Et,W.COLOR_BUFFER_BIT,W.NEAREST):Qs?W.copyTexSubImage3D(kt,Tt,Vt,xe,Ke+bi,Yt,te,zt,Et):W.copyTexSubImage2D(kt,Tt,Vt,xe,Yt,te,zt,Et);bt.bindFramebuffer(W.READ_FRAMEBUFFER,null),bt.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else Qs?E.isDataTexture||E.isData3DTexture?W.texSubImage3D(kt,Tt,Vt,xe,Ke,zt,Et,Nt,Ne,An,Be.data):X.isCompressedArrayTexture?W.compressedTexSubImage3D(kt,Tt,Vt,xe,Ke,Be.width,Be.height,Nt,Ne,Be.data):W.texSubImage3D(kt,Tt,Vt,xe,Ke,zt,Et,Nt,Ne,An,Be):E.isDataTexture?W.texSubImage2D(W.TEXTURE_2D,Tt,Vt,xe,zt,Et,Ne,An,Be.data):E.isCompressedTexture?W.compressedTexSubImage2D(W.TEXTURE_2D,Tt,Vt,xe,Be.width,Be.height,Ne,Be.data):W.texSubImage2D(W.TEXTURE_2D,Tt,Vt,xe,zt,Et,Ne,An,Be);bt.pixelStorei(W.UNPACK_ROW_LENGTH,Ln),bt.pixelStorei(W.UNPACK_IMAGE_HEIGHT,Ee),bt.pixelStorei(W.UNPACK_SKIP_PIXELS,js),bt.pixelStorei(W.UNPACK_SKIP_ROWS,Tn),bt.pixelStorei(W.UNPACK_SKIP_IMAGES,ul),Tt===0&&X.generateMipmaps===!0&&X.mipmapsAutoUpdate===!0&&W.generateMipmap(kt),bt.unbindTexture()},this.initRenderTarget=function(E){Jt.get(E).__webglFramebuffer===void 0&&ne.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?ne.setTextureCube(E,0):E.isData3DTexture?ne.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?ne.setTexture2DArray(E,0):ne.setTexture2D(E,0),bt.unbindTexture()},this.resetState=function(){V=0,R=0,G=null,bt.reset(),Rt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return fi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ye._getDrawingBufferColorSpace(t),e.unpackColorSpace=ye._getUnpackColorSpace()}};var vr=[{id:"town",name:"עיר האבן",line:"רחוב מתפתל בין בתי אבן, ברושים ובוגנוויליה",laps:3,edge:2.2,hw:6,p:[[0,-104,26,0],[0,26,26,3],[34,62,24,6],[34,112,24,9],[76,144,24,12],[130,114,22,14],[118,58,17,15],[70,34,17,14],[84,-8,18,12],[150,-14,22,10],[186,-72,26,6],[142,-132,24,2],[92,-94,24,1],[46,-132,24,0]],medals:[0,0,0]},{id:"canyon",name:"קניון הרוחות",line:"פניות רחבות בין קירות סלע, וקפיצה אחת גדולה",laps:3,edge:4.2,hw:7,p:[[0,-140,38,0],[0,96,44,4],[50,148,36,8],[50,212,32,10],[108,254,36,13],[176,216,34,12],[160,140,32,8],[210,74,36,9],[198,-4,36,7],[244,-66,38,4],[214,-146,44,1],[140,-150,38,0],[96,-100,34,2],[52,-170,28,0]],jump:[.072,24,2],at:.3,medals:[0,0,0]},{id:"sea",name:"הטיילת בלילה",line:"ישורת ארוכה מול הים, ואז סמטאות צפופות",laps:3,edge:2.2,hw:6.5,p:[[0,-156,24,0],[0,136,24,0],[58,150,20,0],[74,92,20,0],[128,98,22,0],[150,38,22,0],[92,14,19,0],[92,-38,19,0],[150,-60,22,0],[136,-156,26,0],[70,-122,34,0]],medals:[0,0,0]}],Os=Math.hypot,Me=i=>(i=(i+Math.PI)%(2*Math.PI),i<0?i+Math.PI:i-Math.PI),ce=(i,t,e)=>i<t?t:i>e?e:i;function IM(i){let t=i.length,e=[];for(let n=0;n<t;n++){let s=i[(n+t-1)%t],r=i[n],o=i[(n+1)%t],a=s[0]-r[0],l=s[1]-r[1],c=o[0]-r[0],h=o[1]-r[1],u=Os(a,l),f=Os(c,h);a/=u,l/=u,c/=f,h/=f;let p=Math.acos(ce(a*c+l*h,-1,1)),d=Math.min(r[2]/Math.tan(p/2),u*.5,f*.5),x=d*Math.tan(p/2),m=a+c,g=l+h,v=Os(m,g),S=x/Math.sin(p/2),y=r[0]+m/v*S,b=r[1]+g/v*S,M=Math.atan2(r[1]+l*d-b,r[0]+a*d-y),_=Math.atan2(r[1]+h*d-b,r[0]+c*d-y),w=Me(_-M),I=Math.max(2,Math.ceil(Math.abs(w)*x/1));for(let A=0;A<=I;A++)e.push([y+Math.cos(M+w*A/I)*x,b+Math.sin(M+w*A/I)*x,A===I>>1?r[3]:null])}return e}function u0(i,t){let e=i.length,n=[0];for(let l=0;l<e;l++){let c=i[l],h=i[(l+1)%e];n.push(n[l]+Os(h[0]-c[0],h[1]-c[1]))}let s=n[e],r=Math.round(s/t),o=[],a=0;for(let l=0;l<r;l++){let c=l*s/r;for(;n[a+1]<c;)a++;let h=i[a],u=i[(a+1)%e],f=(c-n[a])/(n[a+1]-n[a]||1);o.push([h[0]+(u[0]-h[0])*f,h[1]+(u[1]-h[1])*f])}return{o,tot:s,L:n}}function f0(i){let t=IM(i.p),e=u0(t,1),n=[];t.forEach((g,v)=>{g[2]!==null&&n.push([e.L[v]/e.tot,g[2]])});let s=e.o;for(let g=0;g<26;g++)s=s.map((v,S)=>{let y=s[(S+s.length-1)%s.length],b=s[(S+1)%s.length];return[(y[0]+v[0]*2+b[0])/4,(y[1]+v[1]*2+b[1])/4]});let r=u0(s,2),o=r.o,a=0,l=1e9,c=i.p[0],h=i.p[1],u=c[0]+(h[0]-c[0])*(i.at||.42),f=c[1]+(h[1]-c[1])*(i.at||.42);o.forEach((g,v)=>{let S=Os(g[0]-u,g[1]-f);S<l&&(l=S,a=v)});let p=o.length,d=a/p;o=o.slice(a).concat(o.slice(0,a));let x={...i,n:p,len:r.tot,ds:r.tot/p,x:new Float32Array(p),z:new Float32Array(p),y:new Float32Array(p),tx:new Float32Array(p),tz:new Float32Array(p),k:new Float32Array(p),sl:new Float32Array(p),lim:i.hw+i.edge},m=g=>{g=(g+1)%1;for(let v=0;v<n.length;v++){let S=n[v],y=n[(v+1)%n.length],b=S[0],M=y[0];M<b&&(M+=1);let _=g;if(_<b&&(_+=1),_>=b&&_<=M){let w=(_-b)/(M-b);return S[1]+(y[1]-S[1])*(w*w*(3-2*w))}}return 0};for(let g=0;g<p;g++)x.x[g]=o[g][0],x.z[g]=o[g][1],x.y[g]=m(g/p+d);if(i.jump){let[g,v,S]=i.jump,y=Math.round(g*p),b=Math.round(v/x.ds);for(let M=-b;M<=6;M++){let _=M<=0?(M+b)/b:1-M/6;x.y[(y+M+p)%p]+=S*(M<=0?_*_*(3-2*_)*.4+_*.6:_*_)}x.jumpAt=y}for(let g=0;g<p;g++){let v=(g+p-1)%p,S=(g+1)%p,y=x.x[S]-x.x[v],b=x.z[S]-x.z[v],M=Os(y,b);x.tx[g]=y/M,x.tz[g]=b/M,x.sl[g]=(x.y[S]-x.y[v])/M}for(let g=0;g<p;g++){let v=(g+p-1)%p,S=(g+1)%p;x.k[g]=Me(Math.atan2(x.tx[S],x.tz[S])-Math.atan2(x.tx[v],x.tz[v]))/(2*x.ds)}return x.line=PM(x),x}function PM(i){let t=i.n,e=new Float32Array(t),n=i.hw-1.7,s=a=>i.x[a]+i.tz[a]*e[a],r=a=>i.z[a]-i.tx[a]*e[a];for(let a of[12,8,5,3,2,1])for(let l=0;l<400;l++)for(let c=0;c<t;c++){let h=l&1?t-1-c:c,u=(h+t-a)%t,f=(h+a)%t,p=(h+t-2*a)%t,d=(h+2*a)%t,x=(4*s(u)+4*s(f)-s(p)-s(d))/6-i.x[h],m=(4*r(u)+4*r(f)-r(p)-r(d))/6-i.z[h],g=x*i.tz[h]-m*i.tx[h];e[h]=ce(e[h]+(g-e[h])*.8,-n,n)}let o=new Float32Array(t);for(let a=0;a<t;a++){let l=(a+t-3)%t,c=(a+3)%t,h=Math.atan2(s(a)-s(l),r(a)-r(l)),u=Math.atan2(s(c)-s(a),r(c)-r(a));o[a]=Me(u-h)/(3*i.ds)}return{o:e,k:o}}function ji(i,t,e,n,s){let r=i.n,o=n,a=1e18;if(n<0)for(let S=0;S<r;S++){let y=(i.x[S]-t)**2+(i.z[S]-e)**2;y<a&&(a=y,o=S)}else for(let S=-7;S<=7;S++){let y=(n+S+r)%r,b=(i.x[y]-t)**2+(i.z[y]-e)**2;b<a&&(a=b,o=y)}let l=t-i.x[o],c=e-i.z[o],h=(l*i.tx[o]+c*i.tz[o])/i.ds,u=o,f=h;f<0&&(u=(o+r-1)%r,f+=1),f=ce(f,0,1);let p=(u+1)%r,d=i.tx[u]+(i.tx[p]-i.tx[u])*f,x=i.tz[u]+(i.tz[p]-i.tz[u])*f,m=Os(d,x),g=i.x[u]+(i.x[p]-i.x[u])*f,v=i.z[u]+(i.z[p]-i.z[u])*f;return s.i=o,s.s=(u+f)*i.ds%i.len,s.tx=d/m,s.tz=x/m,s.d=(t-g)*s.tz-(e-v)*s.tx,s.y=i.y[u]+(i.y[p]-i.y[u])*f,s.sl=i.sl[u]+(i.sl[p]-i.sl[u])*f,s}var d0={id:"park",name:"רחבת הנמל",line:"משטח פתוח ליד המים, רק אתם והצמיגים",open:!0,w:78,h:54,rc:22,isl:[[0,0,7],[-44,20,3.2],[-44,-20,3.2],[44,20,3.2],[44,-20,3.2],[0,33,2.2],[0,-33,2.2]]};function p0(i,t,e,n){let s=Math.abs(t)-(i.w-i.rc),r=Math.abs(e)-(i.h-i.rc),o,a=0,l=0;if(s>0&&r>0){let c=Os(s,r);o=i.rc-c,a=-Math.sign(t)*s/c,l=-Math.sign(e)*r/c}else s>r?(o=i.rc-s,a=-Math.sign(t)):(o=i.rc-r,l=-Math.sign(e));return n.d=o,n.nx=a,n.nz=l,n}var zn=1/120,LM=24,Di=[{id:"tzabar",name:"צבר",line:"קטן, זריז וסולח. טוב להתחיל איתו",top:31,acc:10,grip:14,slide:20.2,fill:1,mass:1},{id:"limon",name:"לימון",line:"אף עגול, זנב קל. מחליק בקלות",top:31.3,acc:9.6,grip:13.2,slide:20.8,fill:1.1,mass:.95},{id:"argaz",name:"ארגז",line:"מסחרית קטנה ועיקשת. כבדה בפגיעות",top:30.4,acc:10.7,grip:13.6,slide:19.9,fill:1.05,mass:1.25},{id:"haruv",name:"חרוב",line:"טנדר עם ארגז עץ. יוצא חזק מפנייה",top:30.8,acc:10.8,grip:13.1,slide:20,fill:1.08,mass:1.15},{id:"savta",name:"סבתא",line:"מכונית משפחתית ותיקה עם מנוע צעיר",top:31.7,acc:9.5,grip:13.8,slide:19.7,fill:1.02,mass:1.1},{id:"galshan",name:"גלשן",line:"גג פתוח וגלשן מאחור. קלה מאוד",top:31.1,acc:10.3,grip:13.4,slide:20.7,fill:1.04,mass:.85},{id:"duchifat",name:"דוכיפת",line:"כנף גדולה ואחיזה טובה במהירות",top:31.8,acc:9.6,grip:14.6,slide:19.9,fill:.98,mass:1},{id:"shual",name:"שועל",line:"נמוכה ומהירה. דורשת יד עדינה",top:32.5,acc:9.5,grip:13.1,slide:20.4,fill:1.02,mass:.95}],Mo=1.2;function Kf(i,t,e,n){return{spec:i,x:t,z:e,y:0,vy:0,air:0,th:n,vx:0,vz:0,wr:0,phi:n,v:0,b:0,dir:0,dt:0,held:0,boost:0,burn:!1,kick:0,st:0,off:0,L:{i:-1,s:0,d:0,tx:0,tz:1,y:0,sl:0},prog:0,lap:0,hit:0,slip:0,stuck:0,gy:0,score:0,ev:[]}}var Zn={b0:.44,b1:.4,free:.66,k:40,c:8.5,drag:.52,hold:2.4},DM=i=>1.32*i/(i+.24);function m0(i,t,e,n=zn){let s=i.spec;i.ev.length=0;let r=ce(t.st||0,-1,1),o=Math.abs(r)<Math.abs(i.st)||r*i.st<0?11:7;i.st+=ce(r-i.st,-o*n,o*n);let a=i.st,l=t.gas===void 0?1:t.gas,c=i.air>.08,h=i.v,u=h<0,f=i.off;i.burn=!!t.boost&&i.boost>0&&!t.brake,i.burn&&(i.boost=Math.max(0,i.boost-n/2.4),i.boost||(i.burn=!1));let p=s.top*(i.burn?1.2:1)*(f?.72:1)+i.kick*0,d=0;c||(d=l*s.acc*(i.burn?1.75:1)*(1-(Math.max(0,h)/p)**2),h>p&&(d=Math.max(d,-9)),d+=i.slip*2.2*l,l===0&&(d-=h*.35),t.brake&&(d=h>.6?-24:-s.acc*.55*(h>-9?1:0)),d-=i.L.sl*9*(h<0?-1:1),f&&(d-=h*.35));let x=Me(i.th-i.phi),m=Math.max(Math.abs(h),4);if(c)i.th+=i.w*n*.6,x=Me(i.th-i.phi),i.wr=0;else if(i.dir===0)if(t.drift&&Math.abs(r)>.22&&h>10.5)i.dir=Math.sign(r),i.dt=0,i.held=0,i.wr=i.dir*1.5,i.ev.push("slide");else{let g=s.grip*(f?.6:1),v=a*Math.min(2.5,g/m)*ce(h/5,-1,1);i.w=(i.w||0)+(v-(i.w||0))*Math.min(1,10*n),i.th+=i.w*n,x=Me(i.th-i.phi);let S=x*Math.min(1,10*n);i.phi+=S,x-=S,h>8&&(d-=Math.abs(a)*h*.055),t.drift&&h>1&&Math.abs(r)<.22&&(d-=9)}if(i.dir!==0&&!c){let g=i.dir,v=a*g;i.dt+=n,t.drift?i.held+=n:i.held=0,t.drift&&r*g<-.5&&i.dt>.28&&(i.dir=-g,i.dt=.05,i.held=0,i.ev.push("flip"));let S=Math.max(0,i.held-Zn.hold)*.55,y=t.drift?ce(Zn.b0+Zn.b1*v,.12,1)+Math.min(.45,S):Zn.free*Math.max(0,v)**.8;y*=i.dir;let b=Math.abs(x),M=(s.slide*DM(b)*Math.sign(x)*(v<0&&x*g>0?1+.55*v:1)+s.grip*Math.max(0,v)*g*Math.max(0,1-b*2.6))*(f?.6:1),_=ce(M/m,-2.4,2.4);i.wr+=(Zn.k*(y-x)-Zn.c*i.wr)*n,i.phi+=_*n,i.th+=(_+i.wr)*n,i.w=_+i.wr,x=Me(i.th-i.phi);let w=Math.sin(x);if(d=d*Math.max(.25,Math.cos(x))-Zn.drag*w*w*Math.abs(h)-(b>.95?(b-.95)*30:0)-(t.drift?1.2:0),!f&&h>9){let I=(.04+.26*Math.min(1,b/.75))*Math.min(1.15,h/23)*s.fill*n*(i.burn?.35:1);i.boost=Math.min(1,i.boost+I)}if(!t.drift&&(b<.1||x*i.dir<0)||h<7){let I=i.dt;i.dir=0,i.wr=0,I>.55&&h>=7&&!f&&(i.kick=Math.min(1,I/2)*3.2,i.ev.push("out"))}}if(i.kick>0){let g=Math.min(i.kick,9*n);i.kick-=g,h+=g}h+=d*n,!t.brake&&u&&h>0&&(h=Math.max(h,0)),i.th=Me(i.th),i.phi=Me(i.phi),i.v=h,i.vx=Math.sin(i.phi)*h,i.vz=Math.cos(i.phi)*h,i.x+=i.vx*n,i.z+=i.vz*n,i.hit>0&&(i.hit=Math.max(0,i.hit-n)),NM(i,e,n),i.b=i.v>4?Me(i.th-i.phi):0}function $f(i){let t=Math.hypot(i.vx,i.vz),e=i.v<0;if(t<.01){i.v=0;return}i.v=e?-t:t,i.phi=Math.atan2(e?-i.vx:i.vx,e?-i.vz:i.vz)}var Va={d:0,nx:0,nz:0};function Jf(i,t,e,n){i.x+=t*n,i.z+=e*n;let s=i.vx*t+i.vz*e;if(s>=0)return;let r=-s,o=i.th;i.vx-=t*s*1.22,i.vz-=e*s*1.22;let a=Math.max(.5,1-r*.022);i.vx*=a,i.vz*=a;let l=i.phi;$f(i),i.th=Me(i.th+Me(i.phi-i.th)*Math.min(1,.12+r*.05)),r>4.5?(i.dir&&(i.dir=0,i.wr=0),i.ev.push("wall"),i.hitV=r,i.hit=.5):r>.8&&i.ev.push("rub")}function NM(i,t,e){if(t.open){p0(t,i.x,i.z,Va),Va.d<Mo&&Jf(i,Va.nx,Va.nz,Mo-Va.d);for(let a of t.isl){let l=i.x-a[0],c=i.z-a[1],h=Math.hypot(l,c);h<a[2]+Mo&&Jf(i,l/h,c/h,a[2]+Mo-h)}i.y=0,i.gy=0,i.air=0,i.off=0;return}let n=i.L.i;if(ji(t,i.x,i.z,i.L.i,i.L),n>=0){let a=i.L.s-(i.ps??i.L.s);a>t.len/2?a-=t.len:a<-t.len/2&&(a+=t.len),i.prog+=a}i.ps=i.L.s;let s=t.lim-Mo;if(Math.abs(i.L.d)>s){let a=Math.sign(i.L.d);Jf(i,-i.L.tz*a,i.L.tx*a,Math.abs(i.L.d)-s)}i.off=Math.abs(i.L.d)>t.hw+.5?1:0;let r=i.L.y,o=(r-i.gy)/e;i.gy=r,(i.y===void 0||Math.abs(i.y-r)>8)&&(i.y=r,i.vy=0),i.vy-=LM*e,i.y+=i.vy*e,i.y<=r&&(i.air>.25&&i.ev.push("land"),i.y=r,i.vy=Math.abs(o)<14?o:0),i.air=i.y-r}function g0(i,t){let e=t.x-i.x,n=t.z-i.z,s=Math.hypot(e,n)||.01,r=Mo*2-.25;if(s>=r||Math.abs(i.y-t.y)>1.4)return 0;let o=e/s,a=n/s,l=i.spec.mass,c=t.spec.mass,h=l+c,u=r-s;i.x-=o*u*c/h,i.z-=a*u*c/h,t.x+=o*u*l/h,t.z+=a*u*l/h;let f=(t.vx-i.vx)*o+(t.vz-i.vz)*a;if(f>=0)return 0;let p=-f*1.35/(1/l+1/c);i.vx-=o*p/l,i.vz-=a*p/l,t.vx+=o*p/c,t.vz+=a*p/c;let d=i.phi,x=t.phi;return $f(i),$f(t),i.th=Me(i.th+Me(i.phi-d)*.45),t.th=Me(t.th+Me(t.phi-x)*.45),-f}function Ha(i,t,e,n){let s=t.n,r=(Math.round(e/t.ds)%s+s)%s;i.x=t.x[r]+t.tz[r]*n,i.z=t.z[r]-t.tx[r]*n,i.th=i.phi=Math.atan2(t.tx[r],t.tz[r]),i.v=i.vx=i.vz=i.wr=i.w=i.dir=i.kick=0,i.vy=0,i.air=0,i.L.i=r,ji(t,i.x,i.z,r,i.L),i.y=i.gy=i.L.y,i.ps=i.L.s}function Eh(i,t,e=0){return{skill:i,rnd:t,lane:e,ln:0,lt:0,err:0,errT:3+t()*9,mode:"",inp:{st:0,drift:!1,boost:!1,brake:!1,gas:1},tap:0,bw:0}}function Ch(i,t){let e=i.n,n=new Float32Array(e);for(let s=0;s<e;s++){let r=Math.abs(i.line.k[s]);n[s]=Math.min(60,Math.sqrt(t.slide*.9/Math.max(r,.002)))}for(let s=0;s<2;s++)for(let r=e-1;r>=0;r--){let o=(r+1)%e;n[r]=Math.min(n[r],Math.sqrt(n[o]**2+20*i.ds))}return n}function jf(i,t,e,n,s,r){let o=i.inp,a=e.n,l=i.rnd,c=i.skill;i.errT-=s,i.errT<=0&&(i.mode?(i.mode="",i.err=0,i.errT=5+l()*9+c*8):(i.mode=l()<.5?"late":"loose",i.err=(l()-.5)*(1.25-c)*1.9,i.errT=.35+l()*.5)),i.lt-=s,i.lt<=0&&(i.lt=1.2+l()*2,i.ln=i.lane+(l()-.5)*2.4*(1.15-c));let h=Math.max(t.v,6),u=5.5+h*.4,f=(t.L.i+Math.round(u/e.ds))%a,p=e.line.o[f]+i.ln;if(r)for(let D of r){if(D===t||D.out)continue;let N=D.prog-t.prog;N>1&&N<10&&D.v<t.v+1&&Math.abs(D.L.d-t.L.d)<2.4&&(p+=(D.L.d>t.L.d||D.L.d===t.L.d&&i.lane>0?-1:1)*2.6)}p=ce(p,-e.hw+1.3,e.hw-1.3);let d=e.x[f]+e.tz[f]*p,x=e.z[f]-e.tx[f]*p,m=d-t.x,g=x-t.z,v=Math.hypot(m,g),S=Me(Math.atan2(m,g)-t.phi),y=2*h*Math.sin(S)/v,b=Math.abs(y)*h,M=t.spec.grip*(t.off?.6:1),_=(t.L.i+Math.round(h*.18/e.ds))%a,w=n[_]*(.6+.4*c)*(i.mode==="late"?1.1:1);if(o.brake=h>w+4.5,o.gas=h>w+.6||h>t.spec.top*(.8+.2*c)&&!t.burn?0:1,t.dir===0){let D=Math.min(2.5,M/h);o.st=ce(y/D+Me(t.phi-t.th)*.6,-1,1);let N=(t.L.i+Math.round(h*.3/e.ds))%a,C=Math.abs(e.line.k[N])*h*h;o.drift=b>M*1.02&&C>M*.85&&h>12&&!t.off,o.drift&&(o.st=Math.sign(y)),i.tap=.12}else{let D=t.dir,N=ce(y*D*h/(t.spec.slide*(t.off?.6:1)*1.32),-.2,.82),C=N<=0?0:.24*N/(1-N);i.tap-=s;let P=C+(C-Math.abs(t.b))*.25;N<-.08&&b>M?(o.drift=!0,o.st=-D):P>Zn.free*.92?(o.drift=!0,o.st=ce((P-Zn.b0)/Zn.b1,-.3,1)*D):(o.drift=i.tap>0,o.st=o.drift?ce((P-Zn.b0)/Zn.b1,-.3,1)*D:ce(Math.max(0,P)/Zn.free,0,1)**1.25*D)}i.mode==="loose"&&(o.st=ce(o.st+i.err*.6,-1,1));let I=(t.L.i+Math.round((12+h*.55)/e.ds))%a,A=n[I]>h+7&&Math.abs(t.b)<.3&&!t.off;return t.burn?o.boost=A||Math.abs(t.b)<.2&&n[I]>h+3:o.boost=A&&t.boost>.22+.3*(1-c),o}function Rh(i,t){let e=i.n,n=new Float32Array(e);for(let s=0;s<e;s++){let r=Math.max(Math.abs(i.line.k[s]),Math.abs(i.k[s])*.86);n[s]=Math.min(60,Math.sqrt(t.grip*.95/Math.max(r,.002)))}for(let s=0;s<2;s++)for(let r=e-1;r>=0;r--){let o=(r+1)%e;n[r]=Math.min(n[r],Math.sqrt(n[o]**2+18*i.ds))}return n}var bo={i:0,s:0,d:0,tx:0,tz:1,y:0,sl:0},bn={st:0,drift:!1,boost:!1,brake:!1,gas:1};function x0(i,t,e,n){if(bn.st=t.st||0,bn.drift=!!t.drift,bn.boost=!!t.boost,bn.brake=!!t.brake,bn.gas=t.gas===void 0?1:t.gas,e.open||i.off&&i.v<8)return bn;let s=(i.L.i+Math.round(i.v*.22/e.ds))%e.n;i.dir===0&&!bn.drift&&!bn.boost&&i.v>n[s]+.8?(bn.gas=0,i.v>n[s]+2.2&&(bn.brake=!0)):i.dir!==0&&i.v>n[s]*1.34&&(bn.gas=0);let r=i.dir?ce(i.w-i.wr,-1.6,1.6):i.w||0,o=.5,a=i.phi+r*o*.5;ji(e,i.x+Math.sin(a)*i.v*o,i.z+Math.cos(a)*i.v*o,i.L.i,bo);let l=e.hw-1.6,c=Math.abs(bo.d),h=Math.sign(bo.d);return c>l?(bn.st=ce(bn.st-h*Math.min(1.15,(c-l)*.32),-1,1),i.dir&&i.dir===h&&c>l+1&&(bn.drift=!1)):Math.abs(bn.st)<.05&&(bn.st=i.dir?0:ce(Me(Math.atan2(bo.tx,bo.tz)-i.phi)*1.1-bo.d*.02,-.5,.5)),bn}function UM(i){let t=i>>>0||1;return()=>(t=Math.imul(t^t>>>15,1|t),t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296)}var FM=["נועם","תמר","איתי","שירה","יונתן","ליאור","דנה","עומר","מיכל","רותם","אורי","הילה"],_0={},Xa=i=>i==="park"?d0:_0[i]||(_0[i]=f0(vr.find(t=>t.id===i))),v0=[100,75,60,48,38,30,24,20],Lh={town:[30.5,33,37],canyon:[37.5,41,46],sea:[31.5,35,39.5]},ms={time:75,medals:[14e3,9e3,5e3]},Ih=[["קל",.08],["רגיל",.32],["קשה",.74]],Ph=class{constructor(t){this.o=t;let e=this.T=Xa(t.track);this.mode=t.mode,this.t=0,this.count=t.mode==="race"||t.mode==="gates"||t.mode==="skill"?3.2:0,this.rnd=UM(t.seed||Date.now()),this.cars=[],this.done=!1,this.ev=[],this.auto=null;let n=Kf(Di[t.car|0],0,0,0);if(n.me=!0,n.name="אני",n.ci=t.car|0,this.me=n,t.mode==="race"||t.mode==="gates"){let s=(Ih[t.level??1]||Ih[1])[1],r=FM.slice().sort(()=>this.rnd()-.5),o=t.seat??7,a=0;for(let l=0;l<8;l++){let c;if(l===o)c=n;else{let h=(a*3+1+(t.seed||0))%8;c=Kf(Di[h],0,0,0),c.ci=h,c.paint=a+1,c.name=r[a];let u=ce(s+.24-a/6*.46,0,1);c.D=Eh(u,this.rnd,(this.rnd()-.5)*2),c.plan=Ch(e,c.spec),a++}Ha(c,e,-6-l*4.6,l%2?-2.6:2.6),c.prog=-6-l*4.6,c.grid=l,this.cars.push(c)}this.laps=e.laps,this.total=e.laps*e.len,t.mode==="gates"&&(this.gate=0,this.gap=e.len*.5,this.next=e.len*.75,this.total=1e9)}else t.mode==="time"?(Ha(n,e,-46,0),n.prog=-46,n.v=16,this.cars.push(n),this.lapT=0,this.best=t.best||0,this.rec=[],this.recT=0,this.ghost=t.ghost||null,this.laps=0,this.started=!1):(n.x=-20,n.z=-42,n.th=n.phi=Math.PI/2,this.cars.push(n),this.combo=0,this.mult=1,this.bank=0,this.left=ms.time,this.gi=0,this.passed=0,this.quiet=0);this.asst=t.help===!1||e.open?null:Rh(e,n.spec),this.order()}emit(t,e){this.ev.push([t,e])}autopilot(t=.8){this.auto=Eh(t,this.rnd,0),this.T.open||(this.plan=Ch(this.T,this.me.spec))}step(t){this.ev.length=0;let e=this.T,n=zn;if(this.count>0){t.boost&&(this.early=!0);let s=Math.ceil(this.count);if(this.count-=n,Math.ceil(this.count)!==s&&this.emit("count",Math.ceil(this.count)),this.count>0){for(let r of this.cars)r.ev.length=0,r.rev=.4+.3*Math.sin(this.t*9+r.x);this.t0=0;return}this.count=0,this.jump=!0,this.emit("go")}this.done&&(t={st:0,gas:0,drift:!1,boost:!1,brake:!1}),this.t+=n,t.boost?this.jump&&this.t<.38&&!this.early&&(this.me.kick=5,this.emit("rocket")):this.early=!1,(this.t>.38||t.boost&&!this.early)&&(this.jump=!1);for(let s of this.cars){if(s.out){this.coast(s,e);continue}if(s.slip=0,this.cars.length>1){for(let o of this.cars)if(o!==s&&!o.out){let a=o.prog-s.prog;a>3&&a<13&&Math.abs(o.L.d-s.L.d)<1.6&&s.v>18&&(s.slip=1)}}let r=s.me?this.asst&&!this.auto?x0(s,t,e,this.asst):t:null;(s.D&&!s.me||s.me&&(this.auto||s.fin))&&(r=s.me&&!this.auto?(this.auto2??(this.auto2=(this.plan2=Ch(e,s.spec),Eh(.5,this.rnd,0))),jf(this.auto2,s,e,this.plan2,n,this.cars)):e.open?this.parkBot(s):jf(s.me?this.auto:s.D,s,e,s.me?this.plan:s.plan,n,this.cars)),s.fin&&r&&(r.boost=!1,s.v>20&&(r.gas=0)),m0(s,r,e,n),e.open?s.me:(Math.abs(s.v)<2.2&&!(s.me&&t.brake)?s.stuck+=n:s.stuck=0,s.stuck>1.6&&this.reset(s))}for(let s=0;s<this.cars.length;s++)for(let r=s+1;r<this.cars.length;r++){let o=this.cars[s],a=this.cars[r];if(o.out||a.out)continue;let l=g0(o,a);l>1.5&&(o.me||a.me)&&this.emit("bump",l)}this.mode==="race"?this.race():this.mode==="gates"?this.gates():this.mode==="time"?this.time(n):this.drift(n),this.order()}coast(t,e){t.ev.length=0}reset(t){let e=this.T;if(t.stuck=0,e.open){t.x=-20,t.z=-42,t.th=t.phi=Math.PI/2,t.v=0,t.dir=0;return}let n=t.prog;Ha(t,e,t.L.s,0),t.prog=n,t.v=9}order(){this.rank=this.cars.slice().sort((t,e)=>t.fin&&e.fin?t.fin-e.fin:t.fin?-1:e.fin?1:t.out&&e.out?e.out-t.out:t.out?1:e.out?-1:e.prog-t.prog),this.rank.forEach((t,e)=>t.pos=e+1)}race(){let t=0;for(let e of this.cars)if(!e.fin){let n=Math.floor(e.prog/this.T.len);n>e.lap&&(e.lap=n,e.me&&n<this.laps&&this.emit("lap",n)),e.prog>=this.total?(e.fin=this.t-(e.prog-this.total)/Math.max(e.v,1),e.me&&(this.done=!0,this.emit("finish"))):t++}this.over=t===0}gates(){let t=this.cars.filter(n=>!n.out);if(t.length===1){this.over||(t[0].fin=this.t,this.over=!0,t[0].me&&(this.done=!0),this.emit("finish"));return}if(t.filter(n=>n.prog>=this.next).length>=t.length-1){let n=t.find(s=>s.prog<this.next)||t.sort((s,r)=>s.prog-r.prog)[0];n.out=this.t,this.gate++,this.next+=this.gap,this.emit("gate",n),n.me&&(this.done=!0,this.emit("finish"))}}time(t){let e=this.me,n=this.T;if(!this.started){e.prog>=0&&(this.started=!0,this.lapT=e.prog/Math.max(e.v,1),this.rec=[],this.recT=0,this.emit("start"));return}if(this.lapT+=t,this.recT-=t,this.recT<=0&&(this.recT+=.1,this.rec.push(Math.round(e.x*20),Math.round(e.z*20),Math.round(e.th*100),Math.round(e.y*20))),e.prog>=n.len){e.prog-=n.len;let s=e.prog/Math.max(e.v,1),r=this.lapT-s;this.laps++,this.last=r;let o=this.rec,a=!1;(!this.best||r<this.best)&&(this.best=r,this.ghost=o,a=!0),this.emit("laptime",{t:r,best:a,rec:o}),this.lapT=s,this.rec=[],this.recT=0}else e.prog<-5&&this.started&&e.prog<-60&&(Ha(e,n,-46,0),e.prog=-46,this.started=!1)}ghostAt(t){let e=this.ghost;if(!e||!this.started)return null;let n=e.length/4,s=t*10,r=Math.floor(s);if(r>=n-1)return null;let o=s-r,a=r*4,l=a+4;return{x:(e[a]+(e[l]-e[a])*o)/20,z:(e[a+1]+(e[l+1]-e[a+1])*o)/20,th:e[a+2]/100+Me(e[l+2]/100-e[a+2]/100)*o,y:(e[a+3]+(e[l+3]-e[a+3])*o)/20}}drift(t){let e=this.me,n=this.mode==="skill";if(this.done)return;let s=Math.abs(e.b);if(e.dir&&e.v>9&&s>.16){this.combo+=s/.6*(e.v/24)*260*t*this.mult,this.quiet=0;for(let r of e.ev)r==="flip"&&(this.mult=Math.min(6,this.mult+.5),this.emit("mult",this.mult))}else this.combo>0&&(this.quiet+=t,this.quiet>1.3&&this.cash());if(e.ev.includes("wall")&&this.combo>0&&(this.emit("lost",Math.round(this.combo)),this.combo=0,this.mult=1),n){let r=Ni[this.gi%Ni.length],o=e.x-r[0],a=e.z-r[1],l=o*Math.sin(r[2])+a*Math.cos(r[2]),c=o*Math.cos(r[2])-a*Math.sin(r[2]);if(Math.abs(c)<OM&&Math.abs(l)<1.2){let h=e.dir&&s>.16?Math.round(300+Math.min(1,s/.8)*500):120;this.combo+=h*this.mult,this.mult=Math.min(6,this.mult+(h>120?.5:0)),this.quiet=0,this.passed++,this.gi++,this.emit("pass",{p:h,slide:h>120})}this.left-=t,this.left<=0&&(this.left=0,this.cash(),this.done=!0,this.emit("finish"))}}cash(){if(this.combo<=0)return;let t=Math.round(this.combo);this.bank+=t,this.combo=0,this.mult=1,this.emit("bank",t)}parkBot(t){let e=Ni[this.gi%Ni.length],n=this.auto.inp,s=e[0],r=e[1],o=Me(Math.atan2(s-t.x,r-t.z)-t.phi),a=Math.hypot(s-t.x,r-t.z),l=0;for(let h of this.T.isl){let u=h[0]-t.x,f=h[1]-t.z,p=Math.hypot(u,f),d=Me(Math.atan2(u,f)-t.phi);p<h[2]+16&&p<a&&Math.abs(d)<.9&&(l-=Math.sign(d||1)*(1.1-Math.abs(d))*1.3)}let c=o+l;return n.brake=t.v>23&&Math.abs(c)>.8,n.gas=t.v>22?0:1,n.boost=!1,t.dir===0?(n.st=ce(c*2.2,-1,1),n.drift=Math.abs(c)>.32&&t.v>11):(n.drift=c*t.dir>.5,n.st=ce(c*1.9,-1,1)),n}settle(t=90){let e=0;for(;!this.over&&e<t/zn;){let n=this.done;this.step({st:0}),e++}return this.rank}},OM=5,Ni=[[22,-40,1.57],[62,-16,0],[44,38,-1.57],[14,18,-2.2],[-20,34,-1.57],[-62,8,3.14],[-44,-38,1.57],[-20,-12,.6],[18,14,1.57],[58,16,3.14],[24,-18,-1.9],[-24,-22,-1.57],[-60,-4,0],[-22,16,1.57]];function He(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new ee;l.morphTargetsRelative=a;let c=0;for(let h=0;h<i.length;++h){let u=i[h],f=0,p=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in u.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(u.attributes[d]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in u.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[d].length!==i[0].morphAttributes[d].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+d+'" morph attribute.'),null;o[d]===void 0&&(o[d]=[]),o[d].push(u.morphAttributes[d]),p++}if(p!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let d;if(e)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,d,h),c+=d}}if(e){let h=0,u=[];for(let f=0;f<i.length;++f){let p=i[f].index;for(let d=0;d<p.count;++d)u.push(p.getX(d)+h);h+=i[f].attributes.position.count}l.setIndex(u)}for(let h in r){let u=y0(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<u;++f){let p=[];for(let x=0;x<o[h].length;++x)p.push(o[h][x][f]);let d=y0(p);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(d)}}}return l}function y0(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let u=h.isInterleavedBufferAttribute?On:h.gpuType;if(s===-1&&(s=u),s!==u)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new Ye(o,e,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let u=l/e;for(let f=0,p=h.count;f<p;f++)for(let d=0;d<e;d++){let x=h.getComponent(f,d);a.setComponent(f+u,d,x)}}else o.set(h.array,l);l+=h.count*e}return s!==void 0&&(a.gpuType=s),a}var BM=new Float64Array(1),Uw=new Int32Array(BM.buffer);var Wa=new k;function _i(i,t,e,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;Wa.copy(t),Wa[n]=0,Wa.normalize();let c=.5*o/(o+a),h=1-Wa.angleTo(i)/l;return Math.sign(Wa[e])===1?h*c:a/(o+a)+c+c*(1-h)}var Dh=class i extends Je{constructor(t=1,e=1,n=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new k,c=new k,h=new k(t,e,n).divideScalar(2).subScalar(r),u=this.attributes.position.array,f=this.attributes.normal.array,p=this.attributes.uv.array,d=u.length/6,x=new k,m=.5/o;for(let g=0,v=0;g<u.length;g+=3,v+=2)switch(l.fromArray(u,g),c.copy(l),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),u[g+0]=h.x*Math.sign(l.x)+c.x*r,u[g+1]=h.y*Math.sign(l.y)+c.y*r,u[g+2]=h.z*Math.sign(l.z)+c.z*r,f[g+0]=c.x,f[g+1]=c.y,f[g+2]=c.z,Math.floor(g/d)){case 0:x.set(1,0,0),p[v+0]=_i(x,c,"z","y",r,n),p[v+1]=1-_i(x,c,"y","z",r,e);break;case 1:x.set(-1,0,0),p[v+0]=1-_i(x,c,"z","y",r,n),p[v+1]=1-_i(x,c,"y","z",r,e);break;case 2:x.set(0,1,0),p[v+0]=1-_i(x,c,"x","z",r,t),p[v+1]=_i(x,c,"z","x",r,n);break;case 3:x.set(0,-1,0),p[v+0]=1-_i(x,c,"x","z",r,t),p[v+1]=1-_i(x,c,"z","x",r,n);break;case 4:x.set(0,0,1),p[v+0]=1-_i(x,c,"x","y",r,t),p[v+1]=1-_i(x,c,"y","x",r,e);break;case 5:x.set(0,0,-1),p[v+0]=_i(x,c,"x","y",r,t),p[v+1]=1-_i(x,c,"y","x",r,e);break}}static fromJSON(t){return new i(t.width,t.height,t.depth,t.segments,t.radius)}};var wo=[["פטרול","#0f5a5c",.25],["לימון","#e0a013",.15],["חול","#d9c7a0",.1],["ים","#1c5fa8",.25],["לבנה","#ece8dd",.1],["זית","#6b7436",.2],["בוגנוויליה","#b3235f",.25],["חרס","#b4532a",.15],["לילה","#1a2030",.45],["טורקיז","#2aa6a0",.2],["נחושת","#a8613a",.7],["זהב","#c9973a",.8]],Uh=["פלדה","חמישה קרניים","רשת","צלחת","כוכב","זהב עמוק"],M0=(i,t,e)=>(e=e<i?0:e>t?1:(e-i)/(t-i),e*e*(3-2*e)),qa=(...i)=>new k(...i),Qf=(i,t,e)=>i<t?t:i>e?e:i;function Ao(i){return i=i.slice().sort((t,e)=>t[0]-e[0]),t=>{if(t<=i[0][0])return i[0][1];for(let e=0;e<i.length-1;e++)if(t<=i[e+1][0]){let n=(t-i[e][0])/(i[e+1][0]-i[e][0]);return i[e][1]+(i[e+1][1]-i[e][1])*(n*n*(3-2*n))}return i[i.length-1][1]}}function id(i,t){let e=new ee;return e.setAttribute("position",new Mt(i,3)),e.setIndex(t),e.computeVertexNormals(),e}var gn=.415,sd=.345;function zM(i){let t=i.len/2,e=Ao(i.top),n=Ao(i.w),s=i.low??.2,r=i.rf??.2,o=i.rr??.18,a=[],l=i.wb/2;for(let b of[0,.06,.16,.3,.46,.64,.82,1])a.push(t-r*b*1,-t+o*b*1);for(let b of[l,-l]){for(let M=0;M<=12;M++)a.push(b+gn*Math.cos(Math.PI*M/12));a.push(b+gn+.012,b-gn-.012)}for(let b=-t+.25;b<t-.2;b+=.13)Math.abs(Math.abs(b)-l)>gn+.04&&a.push(b);a.sort((b,M)=>M-b);let c=5,h=9,u=(c+h)*2+1,f=[],p=(u-1)/2,d=i.n||4.2,x=(b,M)=>b>=M?0:M-Math.sqrt(Math.max(0,M*M-(M-b)*(M-b)));for(let b of a){let M=Math.max(x(t-b,r),x(b+t,o)),_=e(b)-M*.8,w=n(b)-M,I=s+M*.45;for(let D of[l,-l]){let N=Math.abs(b-D);N<gn&&(I=Math.max(I,sd+Math.sqrt(gn*gn-N*N)))}let A=Math.max(I+.02,s+(_-s)*(i.waist??.5));for(let D=0;D<u;D++){let N=Math.abs(D-p),C=D<p?1:-1,P,B;if(N>=h){let G=(p-N)/c;B=I+(A-I)*G;let U=Qf((A-B)/(A-s+.01),0,1);P=w*(1-.075*U*U)}else{let G=N/h*Math.PI/2,U=Math.pow(Math.sin(G),2/d),q=Math.pow(Math.cos(G),2/d);P=w*U,B=A+(_-A)*q+(i.crown??.03)*(1-U*U)}let V=b,R=P/w;b>0?V-=(i.bow??.1)*R*R*Qf((b-t+.7)/.7,0,1):V+=(i.bowr??.06)*R*R*Qf((-b-t+.7)/.7,0,1),f.push(P*C,B,V)}}let m=[],g=[],v=a.length;for(let b=0;b<v-1;b++)for(let M=0;M<u-1;M++){let _=b*u+M,w=_+1,I=_+u,A=I+1,D=Math.abs(f[_*3]+f[w*3])/2,N=Math.abs(M+.5-p)<h-2;(i.stripe&&N&&D<i.stripe?g:m).push(_,I,w,w,I,A)}for(let[b,M]of[[0,1],[v-1,0]]){let _=f.length/3;f.push(0,(f[(b*u+p)*3+1]+f[b*u*3+1])/2,f[(b*u+p)*3+2]),M?m.push(_,b*u+u-1,b*u):m.push(_,b*u,b*u+u-1);for(let w=0;w<u-1;w++){let I=b*u+w,A=I+1;M?m.push(_,I,A):m.push(_,A,I)}}let S=id(f,m.concat(g)),y={main:S.clone().setIndex(m)};return g.length&&(y.stripe=S.clone().setIndex(g)),y}function kM(i){let t=[],e=i.r??.13,n=(m,g,v)=>{for(let S=0;S<m;S++)t.push([g,S/m,v,(S+1)/m])},s=i.b??.02;n(6,m=>[1-2*m,1,0],"glass"),n(4,m=>[-1,1,m],"frame");let r=[[0,.06,1,"frame"],[.06,.5+s-.045,4,"win"],[.5+s-.045,.5+s+.045,1,"frame"],[.5+s+.045,.94,4,i.van?"frame":"win"],[.94,1,1,"frame"]];for(let[m,g,v,S]of r)n(v,y=>[-1,1-2*(m+(g-m)*y),2],S);n(4,m=>[-1,-1,3+m],"frame"),n(6,m=>[-1+2*m,-1,4.5],"rear"),n(4,m=>[1,-1,5+m],"frame");for(let[m,g,v,S]of r.slice().reverse())n(v,y=>[1,1-2*(g+(m-g)*y),6.5],S);n(4,m=>[1,1,7+m],"frame");let o=[[0,0],[.1,0],[.3,0],[.55,0],[.8,0],[.86,0]],a=i.rr??.13;for(let m=1;m<=5;m++){let g=m/5*Math.PI/2;o.push([1,a*(1-Math.cos(g)),Math.sin(g)])}o.push([1,.2,1,1],[1,.6,1,1],[1,1,1,1]);let l=[],c=t.length,h=i.y1-i.y0;o.forEach(([m,g,v,S],y)=>{let b=v!==void 0,M=b?1:m,_=i.z0f+(i.z1f-i.z0f)*Math.min(1,M*1),w=i.z0r+(i.z1r-i.z0r)*M,I=i.w0+(i.w1-i.w0)*M,A=(_+w)/2,D=(_-w)/2,N=I,C=i.y0+h*(b?.86+.14*0:m),P=0;b&&(C=i.y0+h*.86+h*(1-.86)*v,P=S?0:g,S&&(C+=(i.crown??.035)*(1-(1-g)*(1-g)))),b&&(D=(i.z0f+(i.z1f-i.z0f)*.93-(i.z0r+(i.z1r-i.z0r)*.93))/2,N=i.w0+(i.w1-i.w0)*.93);let B=b?(i.z0f+(i.z1f-i.z0f)*.93+(i.z0r+(i.z1r-i.z0r)*.93))/2:A,V=N-P,R=D-P;if(S){let U=(1-g)/1;V=(N-a)*U,R=(D-a)*U}let G=S?Math.min(e,V,R):Math.max(.02,e-P*.2);for(let[U,q]of t){let O=U(q),Y,$,H=O[2],nt=Math.max(0,V-G),Z=Math.max(0,R-G);if(H===0)Y=O[0]*nt,$=R;else if(H<=1){let F=H*Math.PI/2;Y=-nt-G*Math.sin(F),$=Z+G*Math.cos(F)}else if(H===2)Y=-V,$=O[1]*Z;else if(H<=4){let F=(H-3)*Math.PI/2;Y=-nt-G*Math.cos(F),$=-Z-G*Math.sin(F)}else if(H===4.5)Y=O[0]*nt,$=-R;else if(H<=6){let F=(H-5)*Math.PI/2;Y=nt+G*Math.sin(F),$=-Z-G*Math.cos(F)}else if(H===6.5)Y=V,$=O[1]*Z;else{let F=(H-7)*Math.PI/2;Y=nt+G*Math.cos(F),$=Z+G*Math.sin(F)}let it=(i.bow??.05)*(1-($/(R||1))**2)*(S?0:1);Y+=Math.sign(Y)*it*Math.abs(Y)/(V||1)*(H===2||H===6.5?1:.3),$+=($>0?1:-1)*(i.bowf??.07)*(1-(Y/(V||1))**2)*(H===0||H===4.5?1:0)*(S?.5:1),l.push(Y,C,B+$)}});let u=[],f=[],p=[];for(let m=0;m<o.length-1;m++)for(let g=0;g<c;g++){let v=m*c+g,S=m*c+(g+1)%c,y=v+c,b=S+c,M=t[g][2],_=m>=1&&m<=3&&M!=="frame";(m>=5?p:_?f:u).push(v,y,S,S,y,b)}let d=[];for(let m=0;m<c;m++){if(!(t[m][2]!=="frame")||t[(m+c-1)%c][2]===t[m][2])continue;let v=m;for(;t[v%c][2]===t[m][2];)v++;let S=(b,M)=>{let _=(b*c+M%c)*3,w=l[_],I=l[_+2],A=l[2]*0+(i.z0f+i.z0r)/2;return[w*1.004,l[_+1],A+(I-A)*1.004]},y=[];for(let b=m;b<=v;b++)y.push(S(1,b));y.push(S(2,v),S(3,v));for(let b=v;b>=m;b--)y.push(S(4,b));y.push(S(3,m),S(2,m)),d.push({tag:t[m][2],p:y})}let x=id(l,u.concat(f,p));return{seals:d,frame:x.clone().setIndex(u),glass:x.clone().setIndex(f),roof:x.clone().setIndex(p)}}var ie=(i,t)=>{i=i.index?i.toNonIndexed():i;let e=new Bt(t),n=i.attributes.position.count,s=new Float32Array(n*3);for(let r=0;r<n;r++)s[r*3]=e.r,s[r*3+1]=e.g,s[r*3+2]=e.b;return i.setAttribute("color",new Mt(s,3)),i.deleteAttribute("uv"),i},lt=(i,t,e,n,s=0,r=0,o=0)=>(s&&i.rotateX(s),r&&i.rotateY(r),o&&i.rotateZ(o),i.translate(t,e,n)),vt=(i,t,e,n=.03)=>We&&Math.min(i,t,e)<.07?new Je(i,t,e):new Dh(i,t,e,!We&&(i>.2&&t>.1||n>.04)?2:1,Math.min(n,i/2.01,t/2.01,e/2.01)),Gn=(i,t,e=20,n=i)=>new en(i,n,t,Ui(e)),kn=(i,t,e=20,n=!1)=>new ri(new Wn(i.map(s=>qa(...s)),n,"catmullrom",.2),Ui(e),t,We?5:7,n),We=!1,Ui=i=>We?Math.max(6,Math.round(i*.5)):i,Fe="#17181b",Ya="#2a2c30",Jn="#c9ccd0";var GM=(i,t,e,n=.075)=>{let s=[[gn-.012,-.3],[gn-.012,0],[gn-.012,e],[gn+.018,e+.022],[gn+n*.7,e+.014],[gn+n,e-.03],[gn+n+.012,0],[gn+n+.004,-.2],[gn+n-.06,-.3]].reverse().map(o=>new ht(o[0],o[1])),r=new Pi(s,We?12:22,Math.PI-.1,Math.PI+.2);return r.rotateZ(-Math.PI/2),i<0&&r.rotateY(Math.PI),r.translate(i,sd,t)},Bs=(i,t,e)=>[[1.7,i],[1,t],[0,t-.012],[-1,t+.01],[-1.7,e]],VM={tzabar:{len:3.24,wb:2.02,top:[[1.62,.76],[1.3,.82],[.8,.885],[.5,.91],[-1.62,.9]],w:Bs(.74,.8,.77),n:5,waist:.56,rf:.16,rr:.13,bow:.08,cab:{z0f:.8,z1f:.36,z0r:-1.58,z1r:-1.34,w0:.755,w1:.61,y0:.86,y1:1.43,b:0,r:.1},two:1,fl:"body",bb:1,lamp:["round",.56,.6,.135],tail:["round",.6,.66,.095],spo:"roof",grille:[.62,.13,.6],extra:"tz",num:7},limon:{len:3.2,wb:2,top:[[1.6,.6],[1.25,.72],[.95,.8],[.45,.84],[-.6,.86],[-1,.84],[-1.6,.62]],w:Bs(.66,.81,.68),n:3,waist:.55,rf:.3,rr:.34,bow:.2,bowr:.16,crown:.02,cab:{z0f:.62,z1f:.05,z0r:-1.24,z1r:-.52,w0:.7,w1:.5,y0:.8,y1:1.3,b:-.03,r:.17,rr:.17,crown:.022},two:1,fl:"body",lamp:["round",.53,.6,.15],tail:["round",.5,.56,.075],spo:"duck",grille:[.66,.15,.44],extra:"li",num:12},argaz:{len:3,wb:1.94,top:[[1.5,.84],[1.3,.93],[1,.97],[-1.5,.97]],w:Bs(.75,.79,.78),n:6,waist:.6,rf:.13,rr:.1,bow:.07,cab:{z0f:1.34,z1f:.98,z0r:-1.47,z1r:-1.43,w0:.765,w1:.69,y0:.92,y1:1.7,b:-.1,r:.1,van:1,rr:.11},two:0,fl:"dark",lamp:["round",.55,.64,.115],tail:["tall",.68,.8,.1],spo:"",grille:[.56,.09,.64],extra:"ar",num:8},haruv:{len:3.36,wb:2.1,top:[[1.68,.78],[1.35,.85],[.8,.9],[.4,.92],[-.3,.92],[-1.68,.9]],w:Bs(.75,.8,.78),n:5.4,waist:.58,rf:.15,rr:.08,bow:.07,cab:{z0f:.78,z1f:.46,z0r:-.42,z1r:-.32,w0:.75,w1:.63,y0:.88,y1:1.46,b:.44,r:.1},two:0,fl:"dark",lamp:["round",.56,.62,.125],tail:["tall",.7,.66,.09],spo:"",grille:[.7,.15,.6],extra:"ha",num:24},savta:{len:3.4,wb:2.06,top:[[1.7,.74],[1.35,.82],[.75,.86],[.3,.88],[-.8,.88],[-1.2,.84],[-1.7,.76]],w:Bs(.73,.79,.74),n:4.6,waist:.55,rf:.17,rr:.17,bow:.08,cab:{z0f:.72,z1f:.3,z0r:-1.06,z1r:-.72,w0:.735,w1:.6,y0:.84,y1:1.38,b:0,r:.11},two:1,fl:"thin",lamp:["twin",.52,.62,.085],tail:["wide",.52,.64,.07],spo:"",grille:[.52,.12,.6],extra:"sa",num:61},galshan:{len:3.1,wb:2,top:[[1.55,.68],[1.2,.8],[.6,.86],[.35,.86],[-.8,.86],[-1.55,.82]],w:Bs(.66,.76,.7),n:3.8,waist:.55,rf:.24,rr:.18,bow:.13,open:1,two:1,stripe:0,fl:"big",lamp:["pod",.42,.8,.13],tail:["round",.52,.64,.07],spo:"",grille:[.4,.1,.55],extra:"ga",num:3},duchifat:{len:3.34,wb:2.04,top:[[1.67,.62],[1.2,.74],[.7,.84],[.4,.87],[-1,.9],[-1.67,.87]],w:Bs(.75,.8,.79),n:5.4,waist:.56,rf:.13,rr:.12,bow:.1,stripe:.2,cab:{z0f:.66,z1f:.16,z0r:-1.52,z1r:-1.06,w0:.745,w1:.59,y0:.84,y1:1.35,b:.02,r:.1},two:0,fl:"body",lamp:["rect",.54,.6,.12],tail:["rect",.55,.68,.09],spo:"wing",grille:[.56,.1,.5],extra:"du",num:17},shual:{len:3.4,wb:2.08,top:[[1.7,.5],[1.35,.63],[.9,.73],[.2,.78],[-.7,.8],[-1.2,.78],[-1.7,.68]],w:Bs(.7,.83,.76),n:3.8,waist:.56,rf:.2,rr:.15,bow:.17,low:.17,stripe:0,cab:{z0f:.36,z1f:-.2,z0r:-1.42,z1r:-.72,w0:.71,w1:.51,y0:.74,y1:1.17,b:-.04,r:.14,rr:.13,crown:.018},two:1,fl:"body",lamp:["slit",.52,.6,.1],tail:["bar",0,.62,.05],spo:"lip",bb:1,grille:[.8,.12,.38],extra:"sh",num:5}},So=(i,t=We?16:26)=>new Pi(i.map(e=>new ht(e[0],e[1])),t),td=[];function HM(i,t=.33,e=.345){let n=[],s=t/2,r=e*.66;n.push(ie(So([[r*.98,-s],[e*.9,-s],[e*.985,-s*.78],[e,-s*.5],[e*.975,-s*.47],[e*.975,-s*.4],[e,-s*.37],[e,-.012],[e*.975,-.008],[e*.975,.008],[e,.012],[e,s*.37],[e*.975,s*.4],[e*.975,s*.47],[e,s*.5],[e*.985,s*.78],[e*.9,s],[e*.74,s*1.02],[r,s*.93],[r*.98,s*.6]]),"#1b1b1d"));let o=["#8f959b","#b88a3e","#3a3d42","#cfc9ba","#22252b","#d9a23c"][i],a=i===5||i===2||i===1?"#d8a94c":"#c3c7cb";n.push(ie(So([[r*1,s*.9],[r*1,s*1],[r*.93,s*1],[r*.9,s*.75],[r*.88,i===5?-s*.1:s*.2]]),a)),n.push(ie(So([[r*.9,s*0],[r*.5,-s*.05],[.001,-s*.05]]),i===3?o:"#101113")),n.push(ie(lt(Gn(r*.62,.02),0,s*.05,0),"#7a7d82"));let l=i===5?s*.12:s*.42,c=(u,f,p,d,x=.9)=>{for(let m=0;m<u;m++){let g=vt(r*x,p,f,.012);g.translate(r*x*.5,l,0),g.rotateY(m/u*Math.PI*2),n.push(ie(g,d))}};if(i===0){n.push(ie(So([[r*.9,l-.02],[r*.82,l+.02],[r*.55,l+.05],[r*.3,l+.03],[.001,l+.03]]),o));for(let u=0;u<8&&!We;u++)n.push(ie(lt(Gn(.022,.03,10),Math.cos(u/8*6.283)*r*.68,l+.035,Math.sin(u/8*6.283)*r*.68),"#1a1b1d"))}if((i===1||i===5)&&c(5,.062,.05,o),i===2)for(let u=0;u<10;u++)for(let f of[-1,1]){let p=vt(r*.92,.028,.018,.006);p.translate(r*.46,0,0),p.rotateY(f*.28),p.translate(0,l,0),p.rotateY(u/10*Math.PI*2),n.push(ie(p,u%1?o:"#c79a45"))}if(i===3){n.push(ie(So([[r*.9,l-.01],[r*.7,l+.045],[r*.3,l+.06],[.001,l+.065]]),o));for(let u=0;u<3;u++)n.push(ie(So([[r*(.78-u*.16),l+.05+u*.006],[r*(.75-u*.16),l+.056+u*.006],[r*(.72-u*.16),l+.05+u*.006]]),"#9a968b"))}i===4&&(c(6,.04,.06,"#c9ccd0"),c(6,.09,.035,o,.7)),n.push(ie(lt(Gn(.042,.05,14),0,l+.03,0),i===5?"#3a2c14":"#c9ccd0"));for(let u=0;u<5&&!We;u++)n.push(ie(lt(Gn(.009,.03,6),Math.cos(u/5*6.283)*.062,l+.03,Math.sin(u/5*6.283)*.062),"#303338"));let h=He(n);return h.rotateZ(-Math.PI/2),h}var XM=(i,t)=>{let e=i+(t?10:0);return td[e]||(We=t,td[e]=HM(i),We=!1),td[e]},ed={};function WM(i,t=!1){let e=i+(t?"_":"");if(ed[e])return ed[e];We=t;let n=VM[i],s=zM(n),r=[s.main],o=[],a=[],l=[],c=[],h=[],u=[],f=Ao(n.w),p=Ao(n.top),d=n.len/2,x=n.wb/2;if(s.stripe&&o.push(s.stripe),n.cab){let R=kM(n.cab);r.push(R.frame),l.push(R.glass),(n.two?o:r).push(R.roof);{let U=n.cab,q=U.y1-U.y0,O=(U.z0f+U.z0r)/2,Y=Math.min(.142,q*.27),$=Math.max(U.z1f-.46,(U.z1f+U.z1r)/2+.02),H=U.y0+Math.min(.29,q*.84-Y*1.1),nt=.27,[Z,it,F]=qM[n.extra];for(let pt of[R.frame,R.roof]){let mt=ie(pt.clone(),"#131418"),It=mt.attributes.position;for(let Gt=0;Gt<It.count;Gt++)It.setXYZ(Gt,It.getX(Gt)*.972,U.y0+(It.getY(Gt)-U.y0)*.972,O+(It.getZ(Gt)-O)*.978);a.push(mt)}let tt=(pt,mt,It,Gt,at,_t=1,gt=1,Ut=1)=>a.push(ie(new nn(pt,Ui(18),Ui(12)).scale(_t,gt,Ut).translate(mt,It,Gt),at));tt(Y,nt,H,$,it,1,1.02,1.08),a.push(ie(lt(vt(Y*1.62,Y*.6,Y*1,Y*.25),nt,H+Y*.04,$+Y*.66),"#0c0d10")),a.push(ie(lt(vt(Y*.42,Y*.16,Y*2,Y*.05),nt,H+Y*.96,$-.01),F)),tt(.185,nt,U.y0+.03,$-.02,Z,1.05,.95,.72);for(let pt of[1,-1])a.push(ie(kn([[nt+pt*.17,U.y0+.1,$],[nt+pt*.2,U.y0+.02,$+.18],[nt+pt*.1,U.y0+.08,$+.36]],.042,8),Z));a.push(ie(lt(new fn(.135,.017,6,Ui(22)),nt,U.y0+.07,$+.38,-.42),"#0c0d10"));for(let pt of[nt,-nt])a.push(ie(lt(vt(.4,q*.4,.11,.05),pt,U.y0+q*.17,$-.2,-.14),"#5b4632"));if(U.z1f-U.z1r>1.2&&!U.van)for(let pt of[nt,-nt])a.push(ie(lt(vt(.4,q*.32,.11,.05),pt,U.y0+q*.14,$-.86,-.14),"#5b4632"));a.push(ie(lt(vt(U.w0*1.75,.1,.22,.04),0,U.y0+.015,U.z0f-.17),"#1c1d21"))}if(!We)for(let U of R.seals)a.push(ie(new ri(new Wn(U.p.map(q=>qa(...q)),!0,"catmullrom",.02),U.p.length*2+8,.0125,5,!0),"#0b0b0d"));let G=R.seals.find(U=>U.tag==="rear");if(G&&!We){let U=qa(...G.p[1]),q=G.p.length,O=qa(...G.p[3]),Y=qa(...G.p[q-6]),$=(H,nt)=>{let Z=O.clone().lerp(Y,nt);return[H,Z.y,Z.z-.022]};if(a.push(ie(kn([$(.02,0),$(.16,.12),$(.36,.22)],.01,8),"#0b0b0d")),a.push(ie(lt(Gn(.03,.035,10),...$(.02,-.02),Math.PI/2),"#0b0b0d")),!n.cab.van)for(let H=1;H<6;H++)a.push(ie(kn([[-.5,0],[0,0],[.5,0]].map(([nt])=>{let Z=$(nt*n.cab.w1/.62,H/6);return[Z[0],Z[1],Z[2]+.017+Math.abs(nt)*.02]}),.0032,6),"#6a4a2c"))}}let m=(R,G)=>a.push(ie(R,G));m(lt(vt(1.06,.34,n.len-.42,.05),0,.38,0),"#0d0d0f"),m(lt(vt(1,.3,n.wb+.62,.05),0,n.extra==="li"||n.extra==="sh"?.5:.62,0),"#0d0d0f"),m(lt(vt(f(0)*2-.1,.09,n.len-.5,.03),0,.215,0),Ya);for(let R of[1,-1]){let G=n.wb-gn*2-.06;(n.fl==="body"?r:a).push(n.fl==="body"?lt(vt(.1,.1,G,.035),R*(f(0)-.005),.245,0):ie(lt(vt(.1,.1,G,.035),R*(f(0)-.005),.245,0),Fe));for(let U of[x,-x]){let q=n.fl==="thin"?.06:n.fl==="big"?.2:.14,O=GM(R*(f(U)-.03),U,q,n.fl==="thin"?.05:.1);if(n.fl==="body"?r.push(O):n.fl==="thin"?a.push(ie(O,Jn)):a.push(ie(O,Fe)),!We&&n.fl!=="thin")for(let Y=0;Y<6;Y++){let $=.3+Y*(Math.PI-.6)/5,H=Gn(.017,.014,8);H.rotateZ(-R*Math.PI/2),m(H.translate(R*(f(U)-.03+q+.014),sd+Math.sin($)*(gn+.055),U+Math.cos($)*(gn+.055)),"#c4c7cb")}}}let g=(R,G,U,q,O)=>{let Y=n.bb?H=>r.push(H):H=>m(H,O),$=n.bb?.19:.13;Y(lt(vt(q,$,.18,.055),0,U,R-G*.02));for(let H of[1,-1])Y(lt(vt(.17,$-.005,.42,.055),H*(q/2-.03),U,R-G*.24,0,H*G*.12));if(n.bb&&m(lt(vt(q-.1,.05,.17,.02),0,U-$/2-.012,R-G*.03),Fe),G<0)for(let H of[1,-1])m(lt(vt(.21,.075,.03,.012),H*(q/2-.26),U+.012,R-.075),Fe),h.push(ie(lt(vt(.18,.05,.03,.01),H*(q/2-.26),U+.012,R-.083),"#a8140c"))},v=f(d)*2+.02;if(n.extra==="sa")for(let R of[1,-1]){m(kn([[-.8,.4,R*(d-.4)],[-.74,.4,R*(d-.04)],[-.4,.4,R*(d+.05)],[.4,.4,R*(d+.05)],[.74,.4,R*(d-.04)],[.8,.4,R*(d-.4)]],.052,36),Jn);for(let G of[.34,-.34])m(lt(vt(.07,.18,.06),G,.41,R*(d+.08)),Jn)}else if(n.extra==="ga")for(let R of[1,-1])m(kn([[-.5,.3,R*(d-.1)],[-.52,.4,R*(d+.08)],[0,.42,R*(d+.13)],[.52,.4,R*(d+.08)],[.5,.3,R*(d-.1)]],.04,30),"#e6e2d6"),m(kn([[-.3,.41,R*(d+.1)],[-.27,.62,R*(d+.07)],[0,.64,R*(d+.08)],[.27,.62,R*(d+.07)],[.3,.41,R*(d+.1)]],.028,24),"#e6e2d6");else g(d-.04,1,.335,v,Fe),g(-d+.04,-1,.36,v,Fe),m(lt(vt(v-.22,.035,.6,.012),0,.222,d-.33),Ya);let S=d+.004,y=n.grille;m(lt(vt(y[0],y[1]+.03,.05,.03),0,y[2],S-.012),n.extra==="sa"||n.extra==="li"?Jn:Fe),m(lt(vt(y[0]-.05,y[1]-.02,.05,.02),0,y[2],S+.002),"#08080a");for(let R=0;R<3;R++)m(lt(vt(y[0]-.07,.012,.05,.005),0,y[2]-y[1]/2+.03+R*(y[1]-.05)/2,S+.006),n.extra==="sa"?Jn:"#33363b");let b=R=>d-(n.bow??.1)*(R/f(d))**2,[M,_,w,I]=n.lamp;for(let R of[1,-1]){let G=b(_)-.01,U=(q,O,Y,$,H="#e9e2cc")=>{m(lt(Gn($*1.16,.12,26,$*1.05),q,O,Y-.03,Math.PI/2),n.extra==="tz"||n.extra==="ar"?Fe:Jn),m(lt(new fn($*1.04,$*.13,We?5:8,Ui(26)),q,O,Y+.03),Jn);let nt=new nn($,Ui(20),Ui(10),0,6.283,0,Math.PI/2);if(nt.scale(1,.42,1),c.push(ie(lt(nt,q,O,Y+.02,Math.PI/2),We?H:"#a9a394")),!We){let Z=new nn($*.46,16,8,0,6.283,0,Math.PI/2);Z.scale(1,.5,1),c.push(ie(lt(Z,q,O,Y+.02+$*.36,Math.PI/2),"#fff4d6"))}We||(m(lt(new fn($*.55,$*.035,5,20),q,O,Y+.02+$*.34),"#8f897a"),m(lt(new nn($*.16,8,6),q,O,Y+.02+$*.4),"#8f897a"))};if(M==="round"&&U(R*_,w,G-.02,I),M==="twin"&&(U(R*(_+.055),w,G-.02,I),U(R*(_-.135),w,G+0,I*.86,"#e6d29a")),M==="pod"){m(lt(Gn(I*1.12,.2,24,I*.6),R*_,w+.04,1.24,Math.PI/2),Jn);let q=new nn(I,20,10,0,6.283,0,Math.PI/2);q.scale(1,.4,1),c.push(ie(lt(q,R*_,w+.04,1.335,Math.PI/2),"#fff1cf"))}M==="rect"&&(m(lt(vt(.33,.18,.08,.03),R*_,w,G-0,0,R*.12),Fe),c.push(ie(lt(vt(.27,.12,.08,.03),R*_,w,G+.02,0,R*.12),"#fff1cf"))),M==="slit"&&(m(lt(vt(.36,.11,.1,.03),R*_,w,G-0,0,R*.24,-R*.1),Fe),c.push(ie(lt(vt(.31,.05,.1,.02),R*_,w+.012,G+.014,0,R*.24,-R*.1),"#eaf4ff"))),m(lt(vt(.1,.05,.05,.02),R*(v/2-.1),.345,d+.03),"#e08a1c")}let A=R=>-d+(n.bowr??.06)*(R/f(-d))**2,[D,N,C,P]=n.tail;for(let R of[1,-1]){let G=A(N)+.012,U="#ff2a1c",q="#ff8a1c";if(D==="round"){m(lt(new fn(P*1.05,P*.16,We?5:8,Ui(22)),R*N,C,G-.02),Jn);let O=(Y,$,H,nt=.4)=>{let Z=new nn(Y,Ui(20),Ui(8),0,6.283,0,Math.PI/2);Z.scale(1,nt,1),h.push(ie(lt(Z,R*N,C,G-$,-Math.PI/2),H))};if(O(P,.012,"#8a0d07"),We)O(P*.7,.02,"#ff3018");else{h.push(ie(lt(new fn(P*.7,P*.11,6,24),R*N,C,G-.012-P*.27),"#ff3018")),O(P*.4,.012+P*.3,"#ff7a3a",.35);for(let Y=0;Y<14;Y++)h.push(ie(lt(vt(P*.018,P*.3,.008,.002),R*N+Math.sin(Y/14*6.283)*P*.5,C+Math.cos(Y/14*6.283)*P*.5,G-.014-P*.33,0,0,-Y/14*6.283),"#5a0804"))}}if(D==="tall"){if(m(lt(vt(P*1.35,.3,.06,.02),R*N,C,G),Fe),h.push(ie(lt(vt(P,.15,.07,.02),R*N,C+.055,G-.008),"#9c1009")),!We)for(let O=0;O<3;O++)h.push(ie(lt(vt(P*.8,.026,.07,.008),R*N,C+.01+O*.045,G-.016),U));h.push(ie(lt(vt(P,.075,.07,.02),R*N,C-.07,G-.008),q))}if(D==="wide"||D==="rect"){if(m(lt(vt(.36,P*2.1,.06,.02),R*N,C,G),D==="wide"?Jn:Fe),h.push(ie(lt(vt(.22,P*1.6,.07,.02),R*(N-.045),C,G-.008),"#9c1009")),!We)for(let O=0;O<3;O++)h.push(ie(lt(vt(.19,P*.3,.07,.008),R*(N-.045),C+(O-1)*P*.46,G-.016),U));h.push(ie(lt(vt(.07,P*1.6,.07,.02),R*(N+.12),C,G-.004),q))}}D==="bar"&&(m(lt(vt(1.36,.12,.06,.03),0,C,-d+.02),Fe),h.push(ie(lt(vt(1.26,.045,.07,.02),0,C,-d+.008),"#ff2a1c"))),m(lt(vt(.4,.12,.02,.012),0,n.extra==="li"?.42:.5,-d-.012),"#e9e4d4");for(let R of n.extra==="du"||n.extra==="li"?[.24,.36]:n.extra==="sh"?[.14,-.14]:[.4]){let G=n.extra==="du"||n.extra==="li"?.048:.062;m(lt(Gn(G,.26,18),R,.225,-d-.05,Math.PI/2),"#a5a8ad"),m(lt(new fn(G*.94,.009,6,18),R,.225,-d-.18),"#d9dce0"),m(lt(Gn(G*.8,.01,14),R,.225,-d-.181,Math.PI/2),"#050505")}if(n.cab){let R=n.cab,G=R.z0f-.2;for(let U of[1,-1]){let q=f(0)-.012;for(let H of n.extra==="ha"?[R.z0f-.12,-.34]:[R.z0f-.12,R.van?-.05:-.46]){let nt=[],Z=R.y0-.035;for(let it=0;it<=5;it++){let F=.3+(Z-.3)*it/5;nt.push([U*(Nh(n,H,F)-.002),F,H])}m(kn(nt,.007,8),"#08080a")}let O=R.y0-.13,Y=-.28+(R.van?.38:n.extra==="ha"?.12:0);m(lt(vt(.03,.028,.13,.012),U*(Nh(n,Y,O)+.008),O,Y),n.fl==="thin"?Jn:Fe),m(lt(vt(.13,.03,.04,.012),U*(R.w0+.05),R.y0+.1,G),Fe);let $=vt(.15,.115,.1,.04);(n.two?o:r).push(lt($,U*(R.w0+.16),R.y0+.14,G)),m(lt(vt(.12,.085,.02,.02),U*(R.w0+.16),R.y0+.14,G-.048),"#8fa3b0")}for(let U of[.28,-.14])m(lt(vt(.4,.014,.014,.005),U,R.y0+.075,R.z0f+.035,0,0,.1),Fe)}if(!We){let R=n.cab?n.cab.van?.3:.13:.12,G=(n.cab?n.cab.y0:.84)-.3,U=.19;for(let q of[1,-1]){let O=[],Y=[],$=[],H=(Z,it)=>{let F=R+Math.cos(it)*Z,tt=G+Math.sin(it)*Z;O.push(q*(Nh(n,F,tt)+.007),tt,F),Y.push(.5-q*Math.cos(it)*Z/U*.5,.5+Math.sin(it)*Z/U*.5)};H(0,0);for(let Z of[U*.5,U])for(let it=0;it<28;it++)H(Z,it/28*6.2832);for(let Z=0;Z<28;Z++){let it=(Z+1)%28,F=(tt,pt,mt)=>q>0?$.push(tt,mt,pt):$.push(tt,pt,mt);F(0,1+Z,1+it),F(1+Z,29+Z,1+it),F(1+it,29+Z,29+it)}let nt=id(O,$);nt.setAttribute("uv",new Mt(Y,2)),u.push(nt)}}ZM[n.extra]?.({add:m,paint:r,two:o,glass:l,gf:c,gr:h,h:d,W:f,T:p,D:n});let B=R=>{R=R.index?R.toNonIndexed():R;for(let G of Object.keys(R.attributes))G!=="position"&&G!=="normal"&&R.deleteAttribute(G);return R},V=(R,G)=>R.length?He(G?R:R.map(B)):null;return We=!1,ed[e]={paint:b0(V(r)),two:b0(V(o)),glass:V(l),trim:V(a,1),gf:V(c,1),gr:V(h,1),num:u.length?He(u):null,no:n.num,wz:x,wx:f(x)-.1,fl:n.fl,len:n.len,tail:n.tail}}function b0(i){if(!i)return i;let t=i.attributes.position,e=i.attributes.normal,n=new Float32Array(t.count*3);for(let s=0;s<t.count;s++){let r=t.getY(s),o=(.42+.58*M0(.16,.6,r))*(e.getY(s)<-.3?.6:1),a=1-M0(.2,.55,r);n[s*3]=o*(1-.05*a),n[s*3+1]=o*(1-.12*a),n[s*3+2]=o*(1-.25*a)}return i.setAttribute("color",new Mt(n,3)),i}var qM={tz:["#b4532a","#ece6d6","#0f5a5c"],li:["#26425c","#e0a013","#17181b"],ar:["#6b7436","#e4dcc8","#b4532a"],ha:["#8a3b2a","#d9c7a0","#26425c"],sa:["#2c4a52","#b3235f","#ece6d6"],ga:["#26425c","#e9e4d6","#d98a1e"],du:["#b8322a","#1c5fa8","#ece6d6"],sh:["#1b1c20","#ece6d6","#c9973a"]},nd={};function YM(i){if(nd[i])return nd[i];let t=document.createElement("canvas");t.width=t.height=256;let e=t.getContext("2d");e.fillStyle="#f0e9d8",e.beginPath(),e.arc(128,128,126,0,7),e.fill(),e.lineWidth=7,e.strokeStyle="#15171b",e.beginPath(),e.arc(128,128,112,0,7),e.stroke(),e.fillStyle="#15171b",e.font="800 "+(i>9?132:158)+"px Heebo,Arial,sans-serif",e.textAlign="center",e.textBaseline="middle",e.fillText(String(i),128,138);let n=new Ri(t);return n.colorSpace=Mn,n.anisotropy=8,nd[i]=n}var S0=i=>(i.onBeforeCompile=t=>{t.fragmentShader=t.fragmentShader.replace("#include <emissivemap_fragment>","totalEmissiveRadiance*=diffuseColor.rgb;")},i.customProgramCacheKey=()=>"glow",i);function Nh(i,t,e){let n=Ao(i.top)(t),s=Ao(i.w)(t),r=i.low??.2,o=r+(n-r)*(i.waist??.5),a=i.n||4.2;if(e<=o){let c=(o-e)/(o-r+.01);return s*(1-.075*c*c)}let l=Math.min(1,(e-o)/(n-o));return s*Math.pow(Math.max(0,1-Math.pow(l,a)),1/a)}var ZM={tz({add:i,two:t,paint:e}){t.push(lt(vt(1.22,.05,.36,.022),0,1.485,-1.52,.13));for(let n of[1,-1])t.push(lt(vt(.05,.15,.38,.02),n*.61,1.455,-1.52,.13)),i(lt(vt(.03,.08,.16,.01),n*.34,1.435,-1.42),Fe);i(kn([[-.52,.8,-1.628],[0,.8,-1.634],[.52,.8,-1.628]],.007,10),"#08080a");for(let n of[1,-1])i(kn([[n*.52,.8,-1.626],[n*.5,.62,-1.632],[n*.44,.5,-1.632]],.006,8),"#08080a");i(lt(vt(.16,.035,.03,.012),0,.635,-1.632),"#08080a"),e.push(lt(vt(.34,.05,.34,.02),0,.905,1.02,.1)),i(lt(vt(.26,.03,.03,.01),0,.915,1.185),"#08080a")},li({add:i,paint:t,two:e}){t.push(lt(vt(1.12,.05,.26,.024),0,.8,-1.5,.3));for(let n of[1,-1])for(let s=0;s<4;s++)i(lt(vt(.17,.016,.03,.006),n*.3,.822-s*.006,.98+s*.055,.1,n*.12),"#0a0a0b");for(let n=0;n<5;n++)i(lt(vt(.5,.016,.026,.006),0,.868-n*.022,-1.02-n*.07,-.2),"#0a0a0b");for(let n of[1,-1])i(lt(Gn(.055,.06,16),n*.4,.42,1.56,Math.PI/2),"#e8d9a8")},ar({add:i,gf:t}){for(let s of[1,-1])i(kn([[s*.58,1.76,.86],[s*.6,1.76+.05,.7],[s*.6,1.76+.05,-1.3],[s*.58,1.76,-1.42]],.02,20),Fe);for(let s=0;s<5;s++)i(lt(vt(1.18,.028,.05,.01),0,1.76+.045,.62-s*.46),Ya);let n="#9a6b3a";for(let s=0;s<3;s++)for(let r of[1,-1])i(lt(vt(.78,.07,.022,.008),.05,1.76+.12+s*.085,-.38+r*.29),s%2?n:"#a97a45"),i(lt(vt(.022,.07,.56,.008),.05+r*.39,1.76+.12+s*.085,-.38),s%2?"#8d6133":n);for(let s=0;s<9;s++)i(lt(new nn(.105,12,9),.05+(s%3-1)*.23+(s>5?.05:0),1.76+.27+(s>5?.05:0),-.38+(Math.floor(s/3)-1)*.18),s%2?"#e07b16":"#ea8d22");i(lt(vt(.62,.1,.1,.04),0,1.76,.96),Fe);for(let s of[-.2,0,.2])t.push(ie(lt(Gn(.042,.02,14),s,1.76,1.015,Math.PI/2),"#ffe2a0"));i(lt(vt(.012,.74,.012,.004),0,1.25,-1.485),"#0c0c0e")},ha({add:i}){let t="#8a5a30",e="#9d6b3b";i(lt(vt(1.36,.03,1.02,.01),0,.925,-1.12),"#241a12");for(let n=0;n<3;n++){let s=.985+n*.095;for(let r of[1,-1])i(lt(vt(.035,.08,1.1,.012),r*.715,s,-1.1),n%2?t:e);i(lt(vt(1.46,.08,.035,.012),0,s,-1.645),n%2?e:t),i(lt(vt(1.46,.08,.035,.012),0,s,-.56),t)}for(let n of[1,-1])for(let s of[-.6,-1.1,-1.6])i(lt(vt(.03,.3,.05,.01),n*.742,1.07,s),Ya);i(lt(new fn(.24,.085,12,28),-.28,1.06,-1.12,Math.PI/2),"#1b1b1d"),i(lt(Gn(.12,.05,18),-.28,1.06,-1.12),"#b9bdc2");for(let n of[[.32,-.86],[.36,-1.28]])i(lt(vt(.42,.26,.34,.09),n[0],1.07,n[1],0,.2),"#c4a673"),i(lt(Gn(.035,.06,8),n[0],1.22,n[1]),"#7a5a30");i(kn([[-.62,.93,-.5],[-.6,1.5,-.5],[-.4,1.56,-.5],[.4,1.56,-.5],[.6,1.5,-.5],[.62,.93,-.5]],.032,34),Fe)},sa({add:i,D:t}){for(let e of[1,-1])i(kn([-.56,-.28,0,.28,.56].map(n=>[e*(Nh(t,n,.56)+.004),.56,n]),.012,14),Jn);for(let e of[.42,-.42])i(lt(vt(.03,.05,.9,.01),e,1.42,-.2),Jn);for(let e of[.12,-.52])i(lt(vt(.94,.03,.04,.01),0,1.45,e),Jn);i(lt(vt(.66,.18,.44,.05),.04,1.55,-.2),"#7a3b22"),i(lt(vt(.68,.05,.46,.02),.04,1.555,-.2),"#5d2b18");for(let e of[-.14,.22])i(lt(vt(.05,.19,.46,.01),e,1.552,-.2),"#c9a35a")},ga({add:i,two:t,glass:e,W:n}){i(lt(vt(1.14,.06,1.24,.03),0,.865,-.34),"#0e0e10");let s="#e6e2d6";i(kn([[-.6,.84,.52],[-.56,1.27,.3],[-.44,1.33,.27],[.44,1.33,.27],[.56,1.27,.3],[.6,.84,.52]],.026,34),s);let r=vt(1.08,.42,.014,.005);e.push(lt(r,0,1.08,.4,-.46)),i(kn([[-.6,.84,-.62],[-.6,1.38,-.62],[-.46,1.52,-.62],[.46,1.52,-.62],[.6,1.38,-.62],[.6,.84,-.62]],.036,40),s);for(let l of[1,-1])i(kn([[l*.52,1.46,-.62],[l*.56,1.2,-1.05],[l*.58,.84,-1.36]],.03,14),s);for(let l of[1,-1])i(lt(vt(.42,.16,.44,.07),l*.28,.94,-.22),"#8c5a34"),i(lt(vt(.42,.52,.14,.07),l*.28,1.14,-.46,-.16),"#9b663c");i(lt(new fn(.14,.018,8,24),.28,1.06,.16,-.5),Fe),i(lt(new oo(.155,.22,6,14),.28,1.16,-.32,-.12),"#26425c"),i(lt(new nn(.15,22,16),.28,1.47,-.29),"#e9e4d6"),i(lt(vt(.25,.085,.16,.04),.28,1.47,-.21),"#101216"),i(lt(vt(.05,.03,.31,.012),.28,1.61,-.29),"#d98a1e");for(let l of[1,-1])i(lt(new oo(.045,.26,4,8),.28+l*.15,1.12,-.1,1.15,-l*.25),"#26425c");let o=new nn(1,28,14);o.scale(.23,.035,1.02);let a=o.attributes.position;for(let l=0;l<a.count;l++){let c=a.getZ(l);a.setY(l,a.getY(l)+c*c*.06)}o.computeVertexNormals(),i(lt(o,-.3,1.6,-.66,.1),"#2f9fa0"),i(lt(vt(.03,.03,1.8,.01),-.3,1.625,-.66,.1),"#f1ead8");for(let l of[-.62,-1])i(lt(vt(.3,.03,.05,.01),-.3,1.545,l),Fe)},du({add:i,two:t,paint:e,gf:n}){for(let s of[1,-1])i(lt(vt(.03,.34,.22,.01),s*.56,1.06,-1.52,-.15),Fe),t.push(lt(vt(.03,.2,.4,.012),s*.8,1.27,-1.58));t.push(lt(vt(1.6,.04,.34,.018),0,1.25,-1.58,.14)),i(lt(vt(1.5,.025,.1,.01),0,1.33,-1.66,.4),Fe),e.push(lt(vt(.36,.09,.34,.04),0,1.375,-.14,.06)),i(lt(vt(.29,.05,.03,.01),0,1.38,.03),"#070708");for(let[s,r]of[[-.3,.085],[-.1,.085],[.1,.085],[.3,.085]]){i(lt(Gn(r*1.12,.09,20,r*.8),s,.76,1.58,Math.PI/2),Fe);let o=new nn(r,16,8,0,6.283,0,Math.PI/2);o.scale(1,.35,1),n.push(ie(lt(o,s,.76,1.62,Math.PI/2),"#ffe9b8"))}for(let s of[1,-1])for(let r=0;r<3;r++)i(lt(vt(.18,.018,.03,.006),s*.44,.845-r*.012,.92+r*.07,.14),"#0a0a0b");for(let s of[1,-1])i(lt(vt(.02,.14,.22,.01),s*.795,.27,-.62),Ya)},sh({add:i,paint:t,two:e}){t.push(lt(vt(1.24,.045,.2,.02),0,.8,-1.6,.35)),i(lt(vt(1.2,.02,.05,.008),0,.835,-1.69,.35),Fe);for(let n of[1,-1]){i(lt(vt(.03,.16,.34,.012),n*.815,.6,-.56,0,0,n*.05),"#0b0b0d");for(let s=0;s<3;s++)i(lt(vt(.03,.012,.3,.004),n*.822,.55+s*.045,-.56),"#33363b")}for(let n=0;n<5;n++)i(lt(vt(.6,.018,.05,.006),0,1.1-n*.063,-.82-n*.115,-.42),"#0c0d0f");for(let n=0;n<4;n++)i(lt(vt(.03,.1,.22,.008),-.36+n*.24,.24,-1.66),Fe)}};function w0(i,t){let e=i?Aa:Xe,n=i?{clearcoat:1,clearcoatRoughness:.06}:{};return{paint:(s,r)=>new e({color:s,vertexColors:!0,metalness:r,roughness:i?.38:.22,envMapIntensity:1.45,...n}),trim:new Xe({side:2,vertexColors:!0,metalness:.25,roughness:.42}),num:s=>new Xe({map:YM(s),alphaTest:.5,roughness:.35,polygonOffset:!0,polygonOffsetFactor:-2}),glass:new Xe({color:"#2f3c46",metalness:.8,roughness:.045,envMapIntensity:1.7,transparent:!0,opacity:.6}),gf:S0(new Xe({vertexColors:!0,metalness:.35,roughness:.08,envMapIntensity:1.4,emissive:"#ffdf9a",emissiveIntensity:.3})),wheel:new Xe({vertexColors:!0,metalness:.62,roughness:.36,envMapIntensity:1.5})}}var JM={"#ece8dd":"#1b2a3a","#d9c7a0":"#4a3524","#1a2030":"#c9973a"};function Za(i,t,e,n,s=!0,r=!1,o=null){let a=WM(i,r),l=new je,c=new je,[,h,u]=wo[t%wo.length],f=n.paint(h,u),p=n.paint(JM[h]||(i==="limon"||i==="shual"||i==="duchifat"?"#15171b":"#ece6d6"),.05),d=S0(new Xe({vertexColors:!0,roughness:.16,envMapIntensity:1.2,emissive:"#ffffff",emissiveIntensity:.8})),x=(v,S,y)=>{if(!v)return;let b=new le(v,S);return b.castShadow=s&&y,b.receiveShadow=!1,c.add(b),b};x(a.paint,f,1),x(a.two,p,1),x(a.glass,n.glass,1),x(a.trim,n.trim,!r),x(a.gf,n.gf),x(a.gr,d);let m=a.num?n.num(o??a.no):null;m&&x(a.num,m),l.add(c);let g=[];for(let[v,S]of[[1,1],[-1,1],[1,-1],[-1,-1]]){let y=new je,b=new le(XM(e,r),n.wheel);v<0&&(b.rotation.y=Math.PI);let M=new je;M.add(b),y.add(M),y.position.set(v*(a.wx+(a.fl==="big"?.09:a.fl==="thin"?-.02:.015)),.345,S*a.wz),S<0&&M.scale.set(1.18,1,1),b.castShadow=s,l.add(y),g.push({st:y,sp:M})}return l.userData={body:c,w:g,mp:f,m2:p,gr:d,mn:m,tail:a.tail,len:a.len},l}var pd={};Ag(pd,{bannerTex:()=>fd,chevTex:()=>zh,fbm:()=>ad,frondTex:()=>Bh,glowTex:()=>xs,groundTex:()=>Fi,kerbTex:()=>ld,leafTex:()=>cd,noise:()=>A0,paveTex:()=>Ja,puffTex:()=>hd,rippleTex:()=>ud,rnd:()=>gs,roadTex:()=>Fh,stoneTex:()=>Oh,strataTex:()=>dd,tex:()=>Vn});function gs(i){let t=i|0||7;return()=>(t=Math.imul(t^t>>>15,1|t),t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296)}var zs=(i,t,e)=>{let n=Math.imul(i,374761393)+Math.imul(t,668265263)+Math.imul(e,2147483647)|0;return n=Math.imul(n^n>>>13,1274126177),((n^n>>>16)>>>0)/4294967296},yr=(i,t,e)=>i+(t-i)*e,rd=i=>i*i*(3-2*i);function A0(i,t,e=0){let n=Math.floor(i),s=Math.floor(t),r=Math.floor(e),o=rd(i-n),a=rd(t-s),l=rd(e-r);return yr(yr(yr(zs(n,s,r),zs(n+1,s,r),o),yr(zs(n,s+1,r),zs(n+1,s+1,r),o),a),yr(yr(zs(n,s,r+1),zs(n+1,s,r+1),o),yr(zs(n,s+1,r+1),zs(n+1,s+1,r+1),o),a),l)}var ad=(i,t,e=0,n=4)=>{let s=0,r=.5;for(let o=0;o<n;o++)s+=r*A0(i,t,e),i=i*2.03+17,t=t*2.03+9,e=e*2.03+3,r*=.5;return s},$n=(i,t=i)=>{let e=document.createElement("canvas");return e.width=i,e.height=t,[e,e.getContext("2d",{willReadFrequently:!0})]};function Vn(i,t={}){let e=new Ri(i);return t.data||(e.colorSpace=Mn),t.rep!==!1&&(e.wrapS=e.wrapT=Hi),e.anisotropy=t.an||4,e}function T0(i,t){let e=i.width,n=i.height,s=i.getContext("2d").getImageData(0,0,e,n).data,[r,o]=$n(e,n),a=o.createImageData(e,n),l=(c,h)=>s[((h+n)%n*e+(c+e)%e)*4]/255;for(let c=0;c<n;c++)for(let h=0;h<e;h++){let u=(l(h-1,c)-l(h+1,c))*t,f=(l(h,c-1)-l(h,c+1))*t,p=Math.hypot(u,f,1),d=(c*e+h)*4;a.data[d]=(u/p*.5+.5)*255,a.data[d+1]=(-f/p*.5+.5)*255,a.data[d+2]=(1/p*.5+.5)*255,a.data[d+3]=255}return o.putImageData(a,0,0),Vn(r,{data:1})}var od=null;function Mr(i,t,e,n,s){if(!od){let[o,a]=$n(256),l=a.createImageData(256,256),c=gs(9);for(let h=0;h<l.data.length;h+=4){let u=c()+c()*.6-.8;l.data[h]=l.data[h+1]=l.data[h+2]=u>0?255:0,l.data[h+3]=Math.abs(u)*170}a.putImageData(l,0,0),od=o}i.save(),i.globalAlpha=Math.min(1,n/62),i.fillStyle=i.createPattern(od,"repeat"),i.fillRect(0,0,t,e),i.restore()}function Fh(i){let[n,s]=$n(512,1024),r=gs(5),o={town:"#5d5a57",canyon:"#6b625b",sea:"#3b3d42",park:"#6a6966"}[i];s.fillStyle=o,s.fillRect(0,0,512,1024);for(let a of[.3,.5,.72]){let l=s.createLinearGradient((a-.09)*512,0,(a+.09)*512,0);l.addColorStop(0,"rgba(20,18,18,0)"),l.addColorStop(.5,"rgba(20,18,18,.20)"),l.addColorStop(1,"rgba(20,18,18,0)"),s.fillStyle=l,s.fillRect(0,0,512,1024)}if(i!=="park")for(let a=0;a<5;a++){s.fillStyle=`rgba(${a%2?"30,28,28":"150,142,134"},.10)`;let l=60+r()*140,c=90+r()*200;s.fillRect(40+r()*(512-l-80),r()*(1024-c),l,c)}if(i==="canyon")for(let a of[0,1]){let l=s.createLinearGradient(a?512:0,0,a?402:110,0);l.addColorStop(0,"rgba(196,142,92,.75)"),l.addColorStop(1,"rgba(196,142,92,0)"),s.fillStyle=l,s.fillRect(0,0,512,1024)}s.strokeStyle="rgba(18,16,16,.35)";for(let a=0;a<7;a++){s.lineWidth=1+r(),s.beginPath();let l=r()*512,c=r()*1024;s.moveTo(l,c);for(let h=0;h<14;h++)l+=(r()-.5)*36,c+=r()*26,s.lineTo(l,c);s.stroke()}if(Mr(s,512,1024,24,3,1,{low:.35}),i!=="park"){s.fillStyle=i==="sea"?"rgba(226,222,210,.72)":"rgba(232,226,210,.66)";for(let a of[20,484])s.fillRect(a,0,8,1024);for(let a=0;a<2;a++)s.fillRect(512/2-4,a*1024/2+60,8,1024/4);s.globalCompositeOperation="destination-out",s.globalCompositeOperation="source-over",s.fillStyle=o;for(let a=0;a<420;a++){let l=[20,252,484][a%3]+r()*8;s.globalAlpha=.5,s.fillRect(l,r()*1024,1+r()*3,1+r()*5)}s.globalAlpha=1}return Vn(n,{an:8})}function ld(i="#b5492f",t="#e9e0cb"){let[e,n]=$n(64,256);return n.fillStyle=i,n.fillRect(0,0,64,128),n.fillStyle=t,n.fillRect(0,128,64,128),Mr(n,64,256,34,9),n.fillStyle="rgba(20,16,14,.35)",n.fillRect(0,0,64,3),n.fillRect(0,127,64,3),Vn(e)}function Oh(i={}){let[e,n]=$n(512),[s,r]=$n(512),o=gs(i.seed||11),a=i.rows||8,l=512/a;n.fillStyle=i.mortar||"#b9ab90",n.fillRect(0,0,512,512),r.fillStyle="#303030",r.fillRect(0,0,512,512);let c=i.cols||["#e9dfca","#ded1b6","#efe6d4","#d3c4a5","#e4d8c0","#d8c9ac"];for(let h=0;h<a;h++){let u=0,f=o()*60,p=[];for(;u<482;){let d=46+o()*74;p.push(u),u+=d}p.push(512);for(let d=0;d<p.length-1;d++){let x=p[d]+f,m=p[d+1]+f,g=m-x;if(g<14)continue;let v=c[o()*c.length|0],S=2.2,y=120+o()*110;for(let b of[0,-512]){let M=[x+S+b,h*l+S,g-S*2,l-S*2,7];n.fillStyle=v,n.beginPath(),n.roundRect(...M),n.fill();let _=n.createLinearGradient(0,h*l,0,h*l+l);_.addColorStop(0,"rgba(255,244,214,.28)"),_.addColorStop(.35,"rgba(0,0,0,0)"),_.addColorStop(1,"rgba(76,58,34,.20)"),n.fillStyle=_,n.fill(),r.fillStyle=`rgb(${y},${y},${y})`,r.beginPath(),r.roundRect(...M),r.fill()}}}return Mr(n,512,512,38,4),Mr(r,512,512,70,6),{map:Vn(e),nor:T0(s,2.6)}}function Fi(i,t=3){let[n,s]=$n(512),r=gs(t);s.fillStyle=i[0],s.fillRect(0,0,512,512);for(let o=0;o<900;o++){s.fillStyle=i[1+(r()*(i.length-1)|0)],s.globalAlpha=.1+r()*.22;let a=r()*512,l=r()*512,c=4+r()*30;for(let h of[0,-512,512])for(let u of[0,-512,512])s.beginPath(),s.ellipse(a+h,l+u,c,c*.6,r()*0+o,0,7),s.fill()}s.globalAlpha=1;for(let o=0;o<1500;o++)s.fillStyle=o%2?"rgba(40,30,18,.28)":"rgba(255,246,220,.22)",s.fillRect(r()*512,r()*512,1+r()*2.4,1+r()*2.4);return Mr(s,512,512,26,8),Vn(n)}function Ja(i,t,e=2){let[s,r]=$n(512),o=gs(e),a=8,l=512/a;for(let c=0;c<a;c++)for(let h=0;h<a;h++)r.fillStyle=(h+c)%4===0?t:i,r.fillRect(h*l,c*l,l,l),r.fillStyle=`rgba(${o()<.5?0:255},${o()<.5?0:240},200,${o()*.07})`,r.fillRect(h*l,c*l,l,l),r.strokeStyle="rgba(30,26,20,.35)",r.lineWidth=2,r.strokeRect(h*l,c*l,l,l);return Mr(r,512,512,26,5),Vn(s)}function cd(i){let[e,n]=$n(256),s=gs(i.length*31+i.charCodeAt(0)),r={cypress:[260,"ell",5,13,.5],olive:[170,"ell",5,17,1],flower:[120,"pet",17,17,1],bush:[170,"ell",9,15,1],broad:[90,"ell",14,26,1]}[i],[o,a,l,c]=r;for(let u=0;u<o;u++){let f=Math.sqrt(s())*256*.43,p=s()*6.283,d=256/2+Math.cos(p)*f,x=256/2+Math.sin(p)*f,m=u/o,g=120+m*110+s()*25;if(n.save(),n.translate(d,x),n.rotate(i==="cypress"?(s()-.5)*1.1:s()*6.283),a==="pet")if(m<.42)n.fillStyle=`rgb(${g*.4},${g*.62},${g*.28})`,n.beginPath(),n.ellipse(0,0,6,14,0,0,7),n.fill();else{for(let v=0;v<3;v++)n.rotate(2.094),n.fillStyle=`rgb(${g*.88},${g*.15+v*7},${g*.6})`,n.beginPath(),n.ellipse(0,8,7,11,0,0,7),n.fill();n.fillStyle="rgba(255,244,214,.9)",n.beginPath(),n.arc(0,0,2.2,0,7),n.fill()}else n.fillStyle=`rgb(${g},${g},${g})`,n.beginPath(),n.ellipse(0,0,l*(.7+s()*.5),c*(.7+s()*.5),0,0,7),n.fill(),n.fillStyle="rgba(255,255,255,.18)",n.beginPath(),n.ellipse(-l*.25,0,l*.3,c*.8,0,0,7),n.fill();n.restore()}return E0(n,256,256),Vn(e,{rep:!1})}function E0(i,t,e){let n=i.getImageData(0,0,t,e),s=n.data,r=0,o=0,a=0,l=0;for(let c=0;c<s.length;c+=4)s[c+3]>200&&(r+=s[c],o+=s[c+1],a+=s[c+2],l++);r/=l,o/=l,a/=l;for(let c=0;c<s.length;c+=4)if(s[c+3]<200){let h=s[c+3]/200;s[c]=s[c]*h+r*(1-h),s[c+1]=s[c+1]*h+o*(1-h),s[c+2]=s[c+2]*h+a*(1-h),s[c+3]<3&&(s[c+3]=1)}i.putImageData(n,0,0)}function Bh(){let[i,t]=$n(256,64);t.lineCap="round";for(let e=0;e<58;e++){let n=6+e*4.2,s=30*Math.sin(Math.min(1,(e+6)/16)*1.57)*(1-Math.max(0,e-34)/40);for(let r of[1,-1]){let o=130+e*37%50;t.strokeStyle=`rgb(${o},${o},${o})`,t.lineWidth=3.1,t.beginPath(),t.moveTo(n,32),t.lineTo(n+13,32+r*s),t.stroke()}}return t.strokeStyle="rgb(220,205,160)",t.lineWidth=3,t.beginPath(),t.moveTo(0,32),t.lineTo(250,32),t.stroke(),E0(t,256,64),Vn(i,{rep:!1})}function xs(i=2.2){let e=new Uint8Array(65536);for(let s=0;s<128;s++)for(let r=0;r<128;r++){let o=Math.min(1,Math.hypot(r-63.5,s-63.5)/63),a=Math.pow(1-o,i)*255,l=(s*128+r)*4;e[l]=e[l+1]=e[l+2]=255,e[l+3]=a}let n=new cs(e,128,128,Bn);return n.magFilter=1006,n.minFilter=1006,n.needsUpdate=!0,n}function hd(){let t=new Uint8Array(65536);for(let n=0;n<128;n++)for(let s=0;s<128;s++){let r=s/128-.5,o=n/128-.5,a=Math.hypot(r,o)*2,l=ad(s/17+3,n/17+8,1,4)*2-.45,c=Math.max(0,Math.min(1,(1-a*a)*1.5*l*(1-a*.2))),h=.72+.28*Math.min(1,Math.max(0,.6+o*.9+(ad(s/12,n/12,5,3)-.45)*1.1)),u=(n*128+s)*4;t[u]=t[u+1]=t[u+2]=h*255,t[u+3]=a>=1?0:c*255}let e=new cs(t,128,128,Bn);return e.magFilter=1006,e.minFilter=1006,e.needsUpdate=!0,e}function ud(){let t=new Float32Array(65536),e=gs(4),n=[];for(let o=0;o<26;o++){let a=e()*6.283,l=2+Math.floor(e()*13);n.push([Math.round(Math.cos(a)*l),Math.round(Math.sin(a)*l),e()*6.283,1/(1+l*.35)])}for(let o=0;o<256;o++)for(let a=0;a<256;a++){let l=0;for(let[c,h,u,f]of n)l+=Math.sin((c*a+h*o)/256*6.28318+u)*f;t[o*256+a]=l}let s=new Uint8Array(256*256*4);for(let o=0;o<256;o++)for(let a=0;a<256;a++){let l=o*256+a,c=t[o*256+(a+1)%256]-t[o*256+(a+256-1)%256],h=t[(o+1)%256*256+a]-t[(o+256-1)%256*256+a];s[l*4]=Math.max(0,Math.min(255,128+c*190)),s[l*4+1]=Math.max(0,Math.min(255,128+h*190)),s[l*4+2]=255,s[l*4+3]=255}let r=new cs(s,256,256,Bn);return r.wrapS=r.wrapT=Hi,r.magFilter=1006,r.minFilter=1008,r.generateMipmaps=!0,r.needsUpdate=!0,r}function fd(){let[i,t]=$n(1024,128);t.fillStyle="#14161b",t.fillRect(0,0,1024,128);for(let e of[0,1])for(let n=0;n<10;n++)for(let s=0;s<4;s++)t.fillStyle=(n+s)%2?"#14161b":"#efe6d2",t.fillRect(e?1024-(n+1)*32:n*32,s*32,32,32);return t.fillStyle="#e3b255",t.font="800 92px Heebo, Arial, sans-serif",t.textAlign="center",t.textBaseline="middle",t.direction="rtl",t.fillText("החלקה",512,70),Vn(i,{rep:!1})}function zh(){let[i,t]=$n(256,128);t.fillStyle="#17191e",t.fillRect(0,0,256,128),t.strokeStyle="#f0c25a",t.lineWidth=20,t.lineJoin="miter";for(let e of[62,146])t.beginPath(),t.moveTo(e,22),t.lineTo(e+42,64),t.lineTo(e,106),t.stroke();return t.strokeStyle="#8c6a26",t.lineWidth=5,t.strokeRect(3,3,250,122),Vn(i,{rep:!1})}function dd(){let[t,e]=$n(512),n=gs(21),s=["#e9c7a0","#d9a878","#f0d6b2","#c48a5e","#e2b88c","#b87a50","#f3dfc2","#cf9a6c"],r=0;for(;r<512;){let u=8+n()*34;e.fillStyle=s[n()*s.length|0],e.fillRect(0,r,512,u+1),r+=u}let o=e.getImageData(0,0,512,512),a=e.createImageData(512,512);for(let u=0;u<512;u++)for(let f=0;f<512;f++){let p=f/512*6.28318,d=(u+Math.round(Math.sin(p*2)*5+Math.sin(p*5+1)*3+Math.sin(p*11+u*.02)*1.6)+512)%512,x=(u*512+f)*4,m=(d*512+f)*4;for(let g=0;g<3;g++)a.data[x+g]=o.data[m+g];a.data[x+3]=255}e.putImageData(a,0,0),e.strokeStyle="rgba(70,36,18,.30)";for(let u=0;u<46;u++){e.lineWidth=.8+n()*2,e.beginPath();let f=n()*512,p=n()*512;e.moveTo(f,p);for(let d=0;d<5;d++)f+=(n()-.5)*12,p+=8+n()*22,e.lineTo(f,p);e.stroke()}for(let u=0;u<60;u++)e.fillStyle=`rgba(${u%2?"60,30,14":"255,240,214"},.14)`,e.fillRect(n()*512,n()*512,30+n()*120,1+n()*4);Mr(e,512,512,30,13);let[l,c]=$n(512);c.drawImage(t,0,0);let h=c.getImageData(0,0,512,512);for(let u=0;u<h.data.length;u+=4){let f=(h.data[u]+h.data[u+1]+h.data[u+2])/3;h.data[u]=h.data[u+1]=h.data[u+2]=f}return c.putImageData(h,0,0),{map:Vn(t),nor:T0(l,2.2)}}var{noise:ai,fbm:kh,rnd:md}=pd,xn=(i,t,e)=>i+(t-i)*e,li=(i,t,e)=>(e=ce((e-i)/(t-i),0,1),e*e*(3-2*e));ae.tonemapping_pars_fragment=ae.tonemapping_pars_fragment.replace("vec3 CustomToneMapping( vec3 color ) { return color; }","vec3 CustomToneMapping(vec3 color){vec3 c=ACESFilmicToneMapping(color);float l=dot(c,vec3(.2126,.7152,.0722));c=max(mix(vec3(l),c,1.13),0.);c=mix(c,c*c*(3.-2.*c),.22);return c*mix(vec3(.95,.985,1.07),vec3(1.045,1.,.95),smoothstep(.02,.55,l));}");var gd={town:{sun:[-.66,.36,-.4],sunC:"#ffd8a4",sunI:4.2,hemi:["#a9c4ec","#a07c4c",.92],zen:[.07,.24,.66],mid:[.3,.56,.92],hor:[1.02,.88,.72],cloud:.34,glow:[1,.72,.42],fog:["#dcc9b0",.0031],env:.62,exp:1,hills:0},canyon:{sun:[.55,.55,-.42],sunC:"#ffdfae",sunI:4.2,hemi:["#b4cdf0","#b87b4d",.98],zen:[.13,.34,.7],mid:[.46,.66,.86],hor:[1,.84,.64],cloud:.3,glow:[1,.82,.55],fog:["#e2c6a4",.0034],env:.55,exp:.98,hills:1},sea:{sun:[-.42,.36,.82],sunC:"#a9c1ea",sunI:1.15,hemi:["#5670a4","#6d4f38",1.25],zen:[.012,.022,.06],mid:[.03,.055,.125],hor:[.115,.125,.2],cloud:.42,glow:[.6,.7,.9],fog:["#1c2338",.0042],env:.9,exp:1.12,night:1,hills:2},park:{sun:[.8,.22,-.42],sunC:"#ffc489",sunI:3.1,hemi:["#a9b9da","#8a6f62",1.05],zen:[.17,.26,.52],mid:[.62,.55,.66],hor:[1.05,.7,.42],cloud:.55,glow:[1,.6,.3],fog:["#d8b096",.0028],env:.6,exp:1,hills:3}},ue=i=>new k(...i),$M=`precision highp float;varying vec2 vUv;uniform vec3 sun,zen,mid,hor,glow;uniform float cloud,night,hills,lo,hdr;
float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float F(vec2 p){float s=0.,a=.5;for(int i=0;i<6;i++){s+=a*n(p);p=mat2(1.6,1.2,-1.2,1.6)*p+3.1;a*=.5;}return s;}
float ring(float a,float k,float s){float q=a/6.2831853;float w=smoothstep(.96,1.,q);return mix(F(vec2(q*k,s)),F(vec2((q-1.)*k,s)),w);}
void main(){float az=vUv.x*6.2831853,el=mix(lo,1.5707963,vUv.y);vec3 d=vec3(cos(el)*sin(az),sin(el),cos(el)*cos(az)),s=normalize(sun);float y=max(d.y,0.),sd=max(dot(d,s),0.);
vec3 c=mix(hor,mid,smoothstep(0.,.20,y));c=mix(c,zen,smoothstep(.12,.75,y));c+=glow*(pow(sd,5.)*.16+pow(sd,40.)*.30)*(night>.5?.35:1.);
vec2 p=d.xz/(d.y+.16)*1.5;float a=F(p+vec2(3.,7.)),b=F(p+s.xz*.16+vec2(3.,7.));float m=smoothstep(1.-cloud-.10,1.-cloud+.26,a+.12)*smoothstep(.02,.16,d.y);float lit=clamp(.55+(a-b)*3.2,0.,1.);
vec3 cc=night>.5?mix(vec3(.03,.04,.075),vec3(.16,.19,.28),lit):mix(mix(mid,hor,.35)*.74,vec3(1.08,1.02,.96)*mix(vec3(1.),glow,.28),lit);c=mix(c,cc,m*.86);
if(night>.5){vec2 g=vec2(az*90.,el*90.);vec2 i=floor(g);float r=h(i);vec2 o=fract(g)-vec2(h(i+3.),h(i+7.))*.6-.2;float st=step(.955,r)*smoothstep(.13,.0,length(o))*(.4+.6*h(i+11.));c+=vec3(.9,.95,1.)*st*(1.-m)*smoothstep(.03,.2,d.y);
 float md=acos(clamp(dot(d,s),-1.,1.));float disc=smoothstep(.036,.0335,md);vec2 q=vec2(dot(d,normalize(cross(vec3(0,1,0),s))),d.y-s.y)*30.;c=mix(c,vec3(1.02,.98,.88)*(.62+.50*F(q*1.9+4.)),disc);c+=vec3(.42,.46,.55)*exp(-md*10.)*.42;}
else c+=vec3(1.,.93,.80)*smoothstep(.9992,.9997,dot(d,s))*3.*hdr+glow*pow(sd,900.)*(1.+hdr*22.);
// far land
if(hills<.5){float e1=.055+.075*ring(az,9.,1.),e2=.030+.060*ring(az,14.,5.),e3=.004+.052*ring(az,20.,9.);c=mix(c,mix(vec3(.62,.70,.80),hor,.30),smoothstep(e1+.0025,e1,el));c=mix(c,mix(vec3(.45,.56,.60),hor,.22),smoothstep(e2+.002,e2,el));float tex=F(vec2(az*60.,el*190.));c=mix(c,mix(vec3(.30,.41,.33),hor,.16)*(.82+.36*tex),smoothstep(e3+.002,e3,el));}
else if(hills<1.5){for(int k=0;k<3;k++){float fk=float(k);float q=ring(az,13.+fk*6.,2.+fk*4.);float t=smoothstep(.40,.50,q)*.07+smoothstep(.55,.60,q)*.045;float e=.018+t*(1.-.22*fk)+.02*ring(az,40.,7.+fk);vec3 rk=mix(vec3(.74,.55,.47),hor,.55-.22*fk);float band=.88+.18*F(vec2(az*4.+fk*9.,el*150.));rk*=band*(.9+.2*F(vec2(az*70.,el*18.)));c=mix(c,rk,smoothstep(e+.0018,e,el));}}
else if(hills<2.5){float sea=smoothstep(.0,-1.,d.x);float e=.012+.075*ring(az,10.,3.);float land=smoothstep(-.80,-.55,d.x);e*=land;vec3 lc=vec3(.035,.045,.075);c=mix(c,lc,smoothstep(e+.002,e,el)*step(.001,land));vec2 g=vec2(az*170.,el*260.);vec2 i=floor(g);float r=h(i);float on=step(.80,r)*smoothstep(e*.92,e*.2,el)*step(0.,el);c+=mix(vec3(1.,.66,.30),vec3(1.,.90,.72),h(i+5.))*on*smoothstep(.42,.05,length(fract(g)-.5))*.95*land;}
else{float e=.006+.05*ring(az,10.,3.);c=mix(c,mix(vec3(.42,.38,.46),hor,.35),smoothstep(e+.002,e,el));}
if(el<0.)c=hdr>.5?mix(mix(mid,hor,.5)*.22,hor*(night>.5?.30:.24)*vec3(1.05,.95,.82),smoothstep(-.5,-.02,el)):mix(c,hor*(night>.5?.5:.8),.6);if(hdr>.5&&night>.5)c+=vec3(1.36,.82,.40)*smoothstep(.03,.12,el)*smoothstep(.62,.26,el)*(.35+1.5*smoothstep(.35,.0,abs(fract(az*1.592)-.5)));gl_FragColor=vec4(c,1.);}`;function xd(i,t,e){let n={sun:{value:ue(t.sun)},zen:{value:ue(t.zen)},mid:{value:ue(t.mid)},hor:{value:ue(t.hor)},glow:{value:ue(t.glow)},cloud:{value:t.cloud},night:{value:t.night?1:0},hills:{value:t.hills},lo:{value:-.12},hdr:{value:0}},s=new yn({uniforms:n,vertexShader:"varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:$M,depthTest:!1,depthWrite:!1}),r=new rr,o=new hr,a=new le(new Re(2,2),s);a.frustumCulled=!1,r.add(a);let l=e>1?4096:2048,c=new In(l,l/4,{type:Yn,wrapS:Hi,generateMipmaps:!1}),h=i.toneMapping;i.toneMapping=xi,i.setRenderTarget(c),i.render(r,o),n.lo.value=-Math.PI/2,n.hdr.value=1;let u=new In(512,256,{type:Yn,wrapS:Hi});u.texture.mapping=mr,i.setRenderTarget(u),i.render(r,o),i.setRenderTarget(null),i.toneMapping=h;let f=new _o(i),p=f.fromEquirectangular(u.texture);f.dispose(),u.dispose(),s.dispose();let d=new ee,x=[],m=[],g=[],v=48,S=16;for(let b=0;b<=S;b++){let M=Math.pow(b/S,1.4),_=xn(-.12,Math.PI/2,M);for(let w=0;w<=v;w++){let I=w/v*Math.PI*2;x.push(Math.cos(_)*Math.sin(I),Math.sin(_),Math.cos(_)*Math.cos(I)),m.push(w/v,M)}}for(let b=0;b<S;b++)for(let M=0;M<v;M++){let _=b*(v+1)+M,w=_+v+1;g.push(_,_+1,w,_+1,w+1,w)}d.setAttribute("position",new Mt(x,3)),d.setAttribute("uv",new Mt(m,2)),d.setIndex(g);let y=new le(d,new Ve({map:c.texture,side:Qe,depthWrite:!1,fog:!1}));return y.scale.setScalar(900),y.renderOrder=-10,y.frustumCulled=!1,{dome:y,env:p.texture,free(){c.dispose(),p.dispose(),d.dispose(),y.material.dispose()}}}var se=(i,t,e)=>{i.index&&(i=i.toNonIndexed());let n=new Bt(t),s=i.attributes.position.count,r=new Float32Array(s*3),o=i.attributes.position;for(let a=0;a<s;a++){let l=e?e(o.getX(a),o.getY(a),o.getZ(a)):1;r[a*3]=n.r*l,r[a*3+1]=n.g*l,r[a*3+2]=n.b*l}return i.setAttribute("color",new Ye(r,3)),i},Ht=(i,t,e,n,s,r,o,a={})=>{let l=new Je(i,t,e);return a.ry&&l.rotateY(a.ry),a.rx&&l.rotateX(a.rx),l.translate(n,s,r),D0(l,a.s||4),se(l,o,a.fn)};function D0(i,t){let e=i.attributes.position,n=i.attributes.normal,s=i.attributes.uv;for(let r=0;r<e.count;r++){let o=Math.abs(n.getX(r)),a=Math.abs(n.getY(r)),l=Math.abs(n.getZ(r));a>o&&a>l?s.setXY(r,e.getX(r)/t,e.getZ(r)/t):o>l?s.setXY(r,e.getZ(r)/t,e.getY(r)/t):s.setXY(r,e.getX(r)/t,e.getY(r)/t)}}var To=(i,t,e,n,s,r,o,a)=>se(new en(i,t,e,n).translate(s,r,o),a);function Gh(i,t,e=!0){let n=i.length,s=i[0].length,r=[],o=[],a=[],l=e?n+1:n;for(let h=0;h<l;h++)for(let u=0;u<s;u++){let f=i[h%n][u];r.push(f[0],f[1],f[2]),o.push(...t(h,u,f))}for(let h=0;h<l-1;h++)for(let u=0;u<s-1;u++){let f=h*s+u,p=f+1,d=f+s,x=d+1;a.push(f,p,d,p,x,d)}let c=new ee;return c.setAttribute("position",new Mt(r,3)),c.setAttribute("uv",new Mt(o,2)),c.setIndex(a),c.computeVertexNormals(),c}var Pe=(i,t,e,n)=>[i.x[t]+i.tz[t]*e,i.y[t]+n,i.z[t]-i.tx[t]*e];function ks(i,t,e,n,s=.45){let r=[],o=[],a=[],l=[];for(let h=0;h<i;h++){let u=t(h/i,n),[f,p,d,x,m,g,v=1,S=1]=u,y=e*(.75+n()*.5)*S,b=ue([x,m,g]).normalize(),M=ue([n()-.5,n()-.5,n()-.5]).multiplyScalar(.9),_=b.clone().add(M).normalize(),w=ue([0,1,0]).cross(_);w.lengthSq()<.01&&w.set(1,0,0),w.normalize();let I=_.clone().cross(w),A=(n()-.5)*1.2,D=Math.cos(A),N=Math.sin(A),C=w.clone().multiplyScalar(D).addScaledVector(I,N).multiplyScalar(y/2),P=I.clone().multiplyScalar(D).addScaledVector(w,-N).multiplyScalar(y/2);for(let[B,V]of[[-1,-1],[1,-1],[1,1],[-1,-1],[1,1],[-1,1]]){r.push(f+C.x*B+P.x*V,p+C.y*B+P.y*V,d+C.z*B+P.z*V),o.push(b.x,b.y+.15,b.z),a.push(B*.5+.5,V*.5+.5);let R=xn(s,1,v);l.push(R,R,R)}}let c=new ee;return c.setAttribute("position",new Mt(r,3)),c.setAttribute("normal",new Mt(o,3)),c.setAttribute("uv",new Mt(a,2)),c.setAttribute("color",new Mt(l,3)),c}function N0(i,t,e,n){let s=gd[i],r=new je,o=[],a=[],l=md(77),c={value:0},h=I=>(o.push(I),I),u=xd(e,s,n);o.push({dispose:u.free}),r.add(u.dome);let f=I=>h(new Xe({roughness:.92,metalness:0,...I})),p=(I,A,D={})=>{h(I);let N=new le(I,A);return N.castShadow=!!D.cast,N.receiveShadow=D.recv!==!1,D.order&&(N.renderOrder=D.order),r.add(N),N},d=(I,A,D=.5)=>{let N=h(new Rs({map:h(cd(I)),color:A,alphaTest:.42,vertexColors:!0,side:Qe}));return N.onBeforeCompile=C=>{C.uniforms.uT=c,C.vertexShader=`uniform float uT;
`+C.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 float wv=sin(uT*1.7+position.x*1.3+position.y*.9+${D.toFixed(1)}*float(gl_InstanceID))*.035*min(position.y,3.);transformed.x+=wv;transformed.z+=wv*.6;`),C.fragmentShader=C.fragmentShader.replace("#include <normal_fragment_begin>",ae.normal_fragment_begin.replace(/gl_FrontFacing \? 1\.0 : - 1\.0/,"1.0"))},N},x=(I,A,D,N={})=>{if(!D.length)return;h(I);let C=new Es(I,A,D.length),P=new be,B=new ii,V=ue([0,1,0]),R=new Bt;return D.forEach((G,U)=>{B.setFromAxisAngle(V,G[3]||0);let q=G[4]||1;if(P.compose(ue([G[0],G[1],G[2]]),B,ue([q,q*(G[5]||1),q])),C.setMatrixAt(U,P),N.tint){let O=N.tint(U,G);R.set(O),C.setColorAt(U,R)}}),C.castShadow=n>0&&N.cast!==!1,C.receiveShadow=N.recv!==!1,C.computeBoundingSphere(),r.add(C),C},m=[.5,.8,1][n],g={x:0,y:0,z:0,s:0,d:0,i:0,tx:0,tz:0,sl:0},v=(I,A)=>{let D=1e9,N=0;for(let C=0;C<t.n;C++){let P=(t.x[C]-I)**2+(t.z[C]-A)**2;P<D&&(D=P,N=C)}return[Math.sqrt(D),N]},y={id:i,T:t,K:s,G:r,own:h,upd:a,r:l,time:c,mat:f,add:p,leafM:d,inst:x,dens:m,dist:v,stone:I=>{let A=Oh(I);return h(A.map),h(A.nor),A},q:n,rn:e};t.open?ob(y):(jM(y),{town:nb,canyon:ib,sea:rb}[i](y)),KM(y);let b=new Ds(s.sunC,s.sunI),M=ue(s.sun).normalize();if(b.position.copy(M).multiplyScalar(90),n>0){b.castShadow=!0;let I=b.shadow,A=n>1?46:36;I.mapSize.set(n>1?2048:1024,n>1?2048:1024),Object.assign(I.camera,{left:-A,right:A,top:A,bottom:-A,near:1,far:220}),I.bias=-6e-4,I.normalBias=.06}r.add(b,b.target);let _=new cr(...s.hemi);r.add(_);let w=ue([0,0,0]);return{G:r,env:u.env,K:s,dome:u.dome,fog:new oa(s.fog[0],s.fog[1]),sun:b,dist:v,update(I,A,D,N,C){c.value=I,u.dome.position.copy(A.position);let P=2;w.set(Math.round(D/P)*P,N,Math.round(C/P)*P),b.target.position.copy(w),b.position.copy(w).addScaledVector(M,110);for(let B of a)B(I)},free(){for(let I of o)I.dispose();b.shadow.map&&b.shadow.map.dispose()}}}var C0=(i,t,e,n)=>(i.onBeforeCompile=s=>{s.uniforms.uT=t,s.vertexShader=`uniform float uT;
`+s.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
`+n)},i.customProgramCacheKey=()=>e,i);function KM(i){let{T:t,id:e,G:n,own:s,time:r,upd:o,add:a,mat:l,r:c,q:h,K:u}=i,f=e!=="sea";{let d=s(new ee),x=f?1:.8;d.setAttribute("position",new Mt([0,0,.34,-.85,0,-.1,0,0,-.06,0,0,.34,0,0,-.06,.85,0,-.1,0,0,.42,-.07,0,-.34,.07,0,-.34].map(S=>S*x),3));let m=s(C0(new Ve({color:e==="town"?"#4a4a50":e==="sea"?"#8b93a8":"#3a302a",side:Qe}),r,"bird","float fp=sin(uT*(5.5+float(gl_InstanceID%5))+float(gl_InstanceID)*2.1)*smoothstep(-.4,.7,sin(uT*.6+float(gl_InstanceID)));transformed.y+=abs(position.x)*fp*.75+abs(position.x)*.18;")),g=t.open?0:(Math.min(...t.x)+Math.max(...t.x))/2,v=t.open?0:(Math.min(...t.z)+Math.max(...t.z))/2;for(let[S,y,b,M]of[[9,52,26,.1],[6,95,40,-.06]]){let _=new Es(d,m,S),w=new be,I=new ii;for(let A=0;A<S;A++){let D=A*.1+(A%2?.05:0),N=y+A%3*4-A*1.7,C=1+c()*.4;I.setFromEuler(new pi(0,D+(M>0?0:Math.PI)+Math.PI/2*0,M>0?.35:-.35)),w.compose(ue([Math.cos(-D)*N,b+A%4*1.5,Math.sin(-D)*N]),I,ue([C,C,C])),_.setMatrixAt(A,w)}_.frustumCulled=!1,_.position.set(g,0,v),n.add(_),o.push(A=>{_.rotation.y=-A*M*-1})}}if(e==="town"){let d=[],x=[],m=[],g=["#c4472f","#ead9b0","#1f6a6c","#d49a32","#b3235f"].map(A=>new Bt(A)),v=[],S=[],y=t.lim+1.5;for(let A=30;A<t.len-20;A+=t.len/9){let D=Math.floor(A/t.ds)%t.n;for(let N=0;N<3;N++){let C=(D+N*5)%t.n,P=Pe(t,C,y,5.4+N*.3),B=Pe(t,(C+(N%2?3:t.n-3))%t.n,-y,5.7-N*.2),V=20;for(let R=0;R<V;R++){let G=$=>{let H=$/V;return[xn(P[0],B[0],H),xn(P[1],B[1],H)-Math.sin(H*Math.PI)*1.05,xn(P[2],B[2],H)]},U=G(R),q=G(R+1),O=G(R+.5);v.push(...U,...q);let Y=g[(R+N)%5];d.push(...G(R+.14),...G(R+.86),O[0],O[1]-.58,O[2]),m.push(0,0,1);for(let $=0;$<3;$++)x.push(Y.r,Y.g,Y.b)}for(let[R,G]of[[P,P[1]],[B,B[1]]])v.push(R[0],R[1]-6,R[2],R[0],R[1]+.1,R[2])}}let b=s(new ee);b.setAttribute("position",new Mt(d,3)),b.setAttribute("color",new Mt(x,3)),b.setAttribute("tip",new Mt(m,1)),b.computeVertexNormals();let M=s(new Rs({vertexColors:!0,side:Qe}));C0(M,r,"flag","transformed.x+=tip*sin(uT*4.1+position.x*1.7+position.z*2.3)*.24;transformed.z+=tip*cos(uT*3.3+position.x*2.1)*.20;");let _=M.onBeforeCompile;M.onBeforeCompile=A=>{_(A),A.vertexShader=`attribute float tip;
`+A.vertexShader};let w=new le(b,M);n.add(w);let I=s(new ee);I.setAttribute("position",new Mt(v,3)),n.add(new ro(I,s(new or({color:"#3b3630"}))))}if(e==="sea"){let d=[],x=[],m=t.lim+1.2;for(let g=20;g<t.len;g+=26){let v=Math.floor(g/t.ds)%t.n;if(t.x[v]<18)continue;let S=Pe(t,v,m,5.3),y=Pe(t,(v+4)%t.n,-m,5.6),b=22,M=_=>[xn(S[0],y[0],_),xn(S[1],y[1],_)-Math.sin(_*Math.PI)*1,xn(S[2],y[2],_)];for(let _=0;_<b;_++){x.push(...M(_/b),...M((_+1)/b));let w=M((_+.5)/b);d.push(w[0],w[1]-.12,w[2])}for(let _ of[S,y])x.push(_[0],_[1]-5.4,_[2],_[0],_[1]+.1,_[2])}if(d.length){let g=s(new ee);g.setAttribute("position",new Mt(x,3)),n.add(new ro(g,s(new or({color:"#14161c"}))));let v=s(new ee);v.setAttribute("position",new Mt(d,3));let S=s(xs(1.9));for(let[y,b,M]of[[1,.55,"#ff9d45"],[.3,1,"#fff0cf"]]){let _=new us(v,s(new hs({map:S,color:M,size:y,transparent:!0,blending:dn,depthWrite:!1,opacity:b,fog:!1})));_.renderOrder=4,n.add(_)}}}let p={town:["#e0408f",.075,150],canyon:["#f0c998",.055,170],park:["#f4d3b0",.05,90]}[e];if(p&&h>0){let d=p[2],x=[];for(let S=0;S<d;S++)x.push(c()*44,c()*9,c()*44);let m=s(new ee);m.setAttribute("position",new Mt(x,3));let g=s(new yn({transparent:!0,depthWrite:!1,uniforms:{t:r,c:{value:new Bt(p[0])},s:{value:p[1]},h:{value:600},p:{value:e==="town"?1:0}},vertexShader:"uniform float t,s,h,p;varying float a;varying float al;void main(){vec3 q=position+vec3(t*1.1+sin(t*.9+position.y*3.)*.8,-t*mix(.12,.62,p),t*.5+cos(t*.7+position.x)*.6);vec3 o=cameraPosition-vec3(22.,3.4,22.);q=o+mod(q-o,vec3(44.,9.,44.));a=t*(1.+fract(position.x)*3.)+position.z;vec4 v=viewMatrix*vec4(q,1.);al=smoothstep(20.,12.,-v.z)*smoothstep(2.6,5.,-v.z);gl_PointSize=s*h/max(.5,-v.z);gl_Position=projectionMatrix*v;}",fragmentShader:`uniform vec3 c;uniform float p;varying float a,al;void main(){vec2 u=gl_PointCoord-.5;float k=cos(a),s=sin(a);u=mat2(k,-s,s,k)*u;u.y*=mix(1.,1.6+1.2*sin(a*1.7),p);float d=length(u);float f=mix(smoothstep(.5,.0,d)*.55,step(d,.42),p);if(f*al<.02)discard;gl_FragColor=vec4(c*(.75+.5*(u.x+.5)),f*al);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`})),v=new us(m,g);v.frustumCulled=!1,v.renderOrder=6,n.add(v),i.air=g}}function jM(i){let{T:t,id:e,add:n,mat:s,own:r,G:o,inst:a}=i,l=t.n,c=t.ds,h=t.hw,u=Math.round(t.len/16),f=r(Fh(e)),p=[];for(let M=0;M<l;M++)p.push([h,h*.5,0,-h*.5,-h].map(_=>Pe(t,M,_,0)));let d=Gh(p,(M,_)=>[_/4,M/l*u]),x=e==="sea";{let M=s({map:f,roughness:x?.46:.86,metalness:x?.1:0,envMapIntensity:x?1.3:.5});M.onBeforeCompile=_=>{_.fragmentShader=_.fragmentShader.replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
reflectedLight.directSpecular=min(reflectedLight.directSpecular,vec3(.20,.22,.27));`)},n(d,M)}let m=r(ld(e==="sea"?"#b04a35":e==="canyon"?"#a8552f":"#b04f34")),g=s({map:m,roughness:.7}),v=s({map:r(Ja(e==="canyon"?"#b98d62":"#bfae8c",e==="canyon"?"#b08257":"#b3a17d")),roughness:.9}),S=M=>{let _=0;for(let w=-5;w<=5;w++)_=Math.max(_,Math.abs(t.k[(M+w+l)%l]));return _>.011};for(let M of[1,-1])for(let _ of[!0,!1]){let w=[],I=[],A=[],D=0;for(let C=0;C<l;C++){if(S(C)!==_)continue;let P=(C+1)%l,B=U=>[Pe(t,U,M*h,0),Pe(t,U,M*(h+.1),.1),Pe(t,U,M*(h+.85),.1),Pe(t,U,M*(h+.95),0)],V=B(C),R=B(P),G=w.length/3;for(let[U,q]of[[V,C],[R,C+1]])U.forEach((O,Y)=>{w.push(...O),I.push(Y/3,q*c/3.2)});for(let U=0;U<3;U++){let q=G+U,O=G+4+U;M>0?A.push(q,O,q+1,q+1,O,O+1):A.push(q,q+1,O,q+1,O+1,O)}}let N=new ee;N.setAttribute("position",new Mt(w,3)),N.setAttribute("uv",new Mt(I,2)),N.setIndex(A),N.computeVertexNormals(),n(N,_?g:v)}{let[M,_]=[document.createElement("canvas")];M.width=256,M.height=64;let w=M.getContext("2d");for(let N=0;N<16;N++)for(let C=0;C<4;C++)w.fillStyle=(N+C)%2?"#191a1e":"#e9e2d2",w.fillRect(N*16,C*16,16,16);let I=r(Vn(M,{rep:!1})),A=t.n-0,D=Gh([0,1].map(N=>[h-.1,-h+.1].map(C=>Pe(t,(N+t.n)%t.n,C,.025))),(N,C)=>[C,N],!1);n(D,s({map:I,polygonOffset:!0,polygonOffsetFactor:-2})),QM(i,0,fd())}let y=[],b=-99;for(let M=0;M<l;M++){let _=t.k[M];if(Math.abs(_)>.03&&(M-b)*c>7.5){b=M;let w=-Math.sign(_),I=t.lim+.75,A=Pe(t,M,w*I,0),D=Math.atan2(-t.tz[M]*w-t.tx[M]*1.1,t.tx[M]*w-t.tz[M]*1.1);y.push([A[0],A[1]+1.15,A[2],D,1,1,w])}}for(let M of[1,-1]){let _=new Re(1.7,.85);M>0&&_.scale(1,1,1);let w=_.attributes.uv;if(M<0)for(let I=0;I<w.count;I++)w.setX(I,1-w.getX(I));a(_,s({map:r(zh()),roughness:.6,emissive:"#ffffff",emissiveMap:r(zh()),emissiveIntensity:e==="sea"?.55:.12,side:Qe}),y.filter(I=>I[6]===M))}a(He([To(.05,.05,1.7,8,-.6,-.55,-.06,"#4a4d52"),To(.05,.05,1.7,8,.6,-.55,-.06,"#4a4d52")]),s({vertexColors:!0}),y)}function QM(i,t,e){let{T:n,add:s,mat:r,own:o,G:a}=i,l=n.lim+.4,c=6.2,h=[],u="#2a2d33";for(let g of[1,-1]){for(let[v,S]of[[-.3,-.3],[.3,-.3],[-.3,.3],[.3,.3]])h.push(Ht(.1,c,.1,g*l+v,c/2,S,u));for(let v=.4;v<c;v+=.8)h.push(Ht(.07,.07,.62,g*l-.3,v,0,u,{rx:.7}),Ht(.07,.07,.62,g*l+.3,v,0,u,{rx:-.7}));h.push(Ht(1.3,.5,1.3,g*l,.25,0,"#8d8674"))}h.push(Ht(l*2+.8,.14,.14,0,c,.3,u),Ht(l*2+.8,.14,.14,0,c,-.3,u),Ht(l*2+.8,.14,.14,0,c-1.5,.3,u),Ht(l*2+.8,.14,.14,0,c-1.5,-.3,u),Ht(l*2+.8,.06,.7,0,c+.08,0,"#c9973a"));let f=new je,p=s(He(h),r({vertexColors:!0,roughness:.6}),{cast:!0}),d=s(new Re(l*1.7,1.36),r({map:o(e),roughness:.7,side:Zi,emissive:"#ffffff",emissiveMap:e,emissiveIntensity:.25}));d.position.set(0,c-.75,-.4),d.rotation.y=Math.PI;let x=d.clone();x.position.z=.4,x.rotation.y=0,f.add(p,d,x);let m=Pe(n,t,0,0);return f.position.set(...m),f.rotation.y=Math.atan2(n.tx[t],n.tz[t]),a.add(f),f}function _d(i,t,e,n={}){let{T:s,add:r}=i,o=1e9,a=-1e9,l=1e9,c=-1e9;for(let S=0;S<s.n;S++)o=Math.min(o,s.x[S]),a=Math.max(a,s.x[S]),l=Math.min(l,s.z[S]),c=Math.max(c,s.z[S]);let h=n.pad||170,u=[7,5.4,4.4][i.q];o-=h,a+=h,l-=h,c+=h;let f=Math.ceil((a-o)/u),p=Math.ceil((c-l)/u),d=[],x=[],m=[],g=[];for(let S=0;S<=p;S++)for(let y=0;y<=f;y++){let b=o+y*u,M=l+S*u,[_,w]=t(b,M);d.push(b,_,M),x.push(b/9,M/9),m.push(...w)}for(let S=0;S<p;S++)for(let y=0;y<f;y++){let b=S*(f+1)+y,M=b+f+1;g.push(b,M,b+1,b+1,M,M+1)}let v=new ee;return v.setAttribute("position",new Mt(d,3)),v.setAttribute("uv",new Mt(x,2)),v.setAttribute("color",new Mt(m,3)),v.setIndex(g),v.computeVertexNormals(),r(v,e)}function U0(i,t,e,n=[1,-1],s){let{T:r,add:o}=i,a=r.n,l=0,c=[0];for(let h=1;h<t.length;h++)c.push(c[h-1]+Math.hypot(t[h][0]-t[h-1][0],t[h][1]-t[h-1][1]));for(let h of n){let u=[];for(let p=0;p<a;p++)u.push(t.map(d=>Pe(r,p,h*(r.lim+d[0]),d[1])));let f=Gh(u,(p,d)=>[p*r.ds/3.2,c[d]/3.2]);if(!(h<0)){let p=f.index.array;for(let d=0;d<p.length;d+=3){let x=p[d];p[d]=p[d+1],p[d+1]=x}f.computeVertexNormals()}o(f,e,{cast:i.q>0})}}function vd(i,t,e=.6){let{T:n,add:s}=i,r=[],o=n.n;for(let a of[1,-1]){let l=[];for(let u=0;u<o;u++)l.push([Pe(n,u,a*(n.hw+.9),.02),Pe(n,u,a*(n.lim+e),.03)]);let c=Gh(l,(u,f)=>[f*(n.lim+e-n.hw)/3,u*n.ds/3]);if(!(a<0)){let u=c.index.array;for(let f=0;f<u.length;f+=3){let p=u[f];u[f]=u[f+1],u[f+1]=p}}c.computeVertexNormals();let h=c.attributes.normal;for(let u=0;u<h.count;u++)h.getY(u)<0&&h.setXYZ(u,-h.getX(u),-h.getY(u),-h.getZ(u));s(c,t)}}function R0(i,t){let e=[],n=[],s=[],r=t.w,o=t.d,a=t.h,l=t.tone||"#ffffff",c=t.shut||"#3f6f97",h=(m,g,v,S,y,b,M)=>e.push(Ht(m,g,v,S,y,b,M||l)),u=(m,g,v,S,y,b,M,_)=>{t.lo&&(_=0);let w=[],I=B=>(B.rotateY(S),B.translate(m,g,v),B),A=(B,V)=>n.push(I(se(B,V))),D=t.night&&i()<(t.lit??.55),N=new Ii;N.moveTo(-y/2,0),N.lineTo(y/2,0),N.lineTo(y/2,b),M?N.absarc(0,b,y/2,0,Math.PI):N.lineTo(-y/2,b),N.lineTo(-y/2,0);let C=new wa(N,t.lo?3:5);if(C.translate(0,0,.03),(D?s:n).push(I(se(C,D?i()<.3?"#ffd9a0":"#ffb765":"#20272f"))),t.lo)return;let P=new Je(y+.26,.13,.2);if(A(P.translate(0,-.06,.09),"#e6d5ae"),A(new Je(.05,b+(M?y/2:0),.05).translate(0,(b+(M?y/2:0))/2,.05),"#e8dfcb"),A(new Je(y,.05,.05).translate(0,b*.62,.05),"#e8dfcb"),M){let B=new Sa(y/2-.01,y/2+.17,8,1,0,Math.PI);A(B.translate(0,b,.06),"#e6d3a8")}if(_)for(let B of[1,-1])A(new Je(y*.52,b*1.02,.06).rotateY(B*.22).translate(B*(y*.78),b/2,.12),c)},f=(m,g,v)=>{let S=y=>y.rotateY(v).translate(m,0,g);n.push(S(se(new Je(1.1,2.1,.08).translate(0,1.05,.05),c)),S(se(new ao(.55,10,0,Math.PI).translate(0,2.1,.09),"#20272f")),S(se(new Je(1.6,.18,.7).translate(0,.09,.3),"#d8c59a")))};h(r,a+4,o,0,(a-4)/2,0);let p=(m,g,v,S,y)=>{for(let b of[1,-1])e.push(Ht(m+.3,.5,.3,S,g+.25,y+b*(v/2),l),Ht(.3,.5,v+.3,S+b*(m/2),g+.25,y,l))};if(t.roof==="hip"){let m=new gi(Math.SQRT1_2,1,4,1);m.rotateY(Math.PI/4),m.scale(r+1,1.7,o+1),m.translate(0,a+.85,0),n.push(se(m,"#b5603c",(g,v)=>.72+.28*Math.sin(v*28)*.5+.2)),n.push(Ht(r+1,.16,o+1,0,a+.02,0,"#8f4a2e"))}else{if(p(r,a,o,0,0),t.dome){let m=new nn(Math.min(r,o)*.3,18,8,0,7,0,Math.PI/2);m.translate(0,a+.05,0),e.push(se(m,"#f1e8d2"))}if(t.up){let m=r*.55,g=o*.7,v=(i()<.5?1:-1)*r*.2;h(m,2.9,g,v,a+1.45,-o*.1),p(m,a+2.9,g,v,-o*.1),u(v,a+.9,-o*.1+g/2,0,.9,1.1,1,1)}}let d=Math.max(1,Math.round(a/3.2));for(let m=0;m<d;m++){let g=m*3.1+.95;for(let[v,S,y,b]of[[r,0,0,o/2],[o,Math.PI/2,r/2,0],[o,-Math.PI/2,-r/2,0]]){let M=Math.max(1,Math.floor(v/2.7));for(let _=0;_<M;_++){let w=(_+.5)/M*v-v/2;if(m===0&&S===0&&_===M>>1){f(w,o/2,0);continue}if(i()<.16)continue;let I=y+(S===0?w:0),A=b+(S===0?0:w);u(I,g,A,S,.95,1.25,i()<.75,i()<.7)}}}if(i()<.5)for(let m=0;m<5;m++)h(1.1,.36,.42,r/2+.55,.18+m*.36,o/2-.4-m*.42);t.awn&&n.push(Ht(2.4,.07,1.3,-r*.22,2.75,o/2+.6,t.awn,{rx:.28}));let x=m=>m.length?He(m.map(g=>(g=g.index?g.toNonIndexed():g,g))):null;return[x(e),x(n),x(s)]}function F0(i,t){let{T:e,dist:n,r:s}=i,r=[];for(let o of t.sides||[1,-1])for(let[a,l]of t.rows)for(let c=s()*6;c<e.len-3;c+=l*(.85+s()*.4)){let h=Math.floor(c/e.ds)%e.n;if((c<16||c>e.len-10)&&a<8)continue;let u=t.pick(s),f=u.R,p=e.lim+a+f*.72,d=Pe(e,h,o*p,0),[x]=n(d[0],d[2]);x<e.lim+f*.72+1.6||t.ok&&!t.ok(d,o)||r.some(m=>Math.hypot(m[0]-d[0],m[2]-d[2])<(m[6].R+f)*.8)||r.push([d[0],t.y?t.y(d[0],d[2],d[1],a):d[1],d[2],Math.atan2(-e.tz[h]*o,e.tx[h]*o)+(s()-.5)*.16,1,1,u,a<8])}return r}var I0=(i,t,e=1)=>[ks(t,(n,s)=>{let r=.5+n*6.6,o=s()*6.283,a=.78*Math.pow(Math.sin(Math.min(1,(1-n)*1.15+.04)*1.5),.8)*(n<.1?.7:1),l=a*(.72+s()*.3);return[Math.cos(o)*l,r,Math.sin(o)*l,Math.cos(o),.28,Math.sin(o),ce(.25+n*.75+(l/a-.8)*.8,0,1),.75+(1-n)*.5]},1.25*e,i,.35),se(new en(.1,.15,1.2,6).translate(0,.5,0),"#6d5138")],P0=(i,t,e=1,n=1)=>{let s=[[0,2.7,0,1.25],[.95,2.4,.3,.95],[-.9,2.5,-.3,1],[.1,2.35,-.95,.9],[-.2,2.3,.95,.9]],r=ks(t,(a,l)=>{let c=s[Math.floor(l()*s.length)],h=l()*6.283,u=Math.acos(1-1.55*l()),f=Math.sin(u)*Math.cos(h),p=Math.cos(u),d=Math.sin(u)*Math.sin(h);return[c[0]+f*c[3],c[1]*e+p*c[3]*.85,c[2]+d*c[3],f+c[0]*.4,p+.2,d+c[2]*.4,ce(.45+p*.5,0,1)]},1.05*n,i,.3),o=[];for(let[a,l,c]of[[0,0,.2],[.5,.2,.13],[-.45,-.2,.12]]){let h=new Wn([ue([0,-.4,0]),ue([.12+a*.2,.8*e,l*.2]),ue([a*1.3,2*e,l*1.3])]);o.push(se(new ri(h,5,c,6),"#7d6a52"))}return[r,He(o)]},O0=i=>{let t=[],e=[],n=[],s=[],o=ue([.5,6.6,.1]),a=17;for(let x=0;x<a;x++){let m=x/a*6.283*2+i()*.3,g=.95-x/a*1.25,v=2.7+i()*.5,S=5,y=o.clone(),b=ue([Math.cos(m)*Math.cos(g),Math.sin(g),Math.sin(m)*Math.cos(g)]),M=ue([-Math.sin(m),0,Math.cos(m)]),_=[y.clone()];for(let w=0;w<S;w++)y=y.clone().addScaledVector(b,v/S),_.push(y),b=b.clone(),b.y-=.36,b.normalize();for(let w=0;w<S;w++){let A=(D,N)=>{let C=_[D].clone().addScaledVector(M,N*.62);return C.y-=.12,C};for(let[D,N]of[[w,-1],[w+1,-1],[w+1,1],[w,-1],[w+1,1],[w,1]]){let C=A(D,N);t.push(C.x,C.y,C.z),e.push(Math.cos(m)*.3,1,Math.sin(m)*.3),n.push(D/S,N*.5+.5);let P=.5+.5*(g+.3)/1.25*1+.1;s.push(P,P,P)}}}let l=new ee;for(let[x,m,g]of[["position",t,3],["normal",e,3],["uv",n,2],["color",s,3]])l.setAttribute(x,new Mt(m,g));let c=new Wn([ue([0,-.5,0]),ue([.05,2.2,0]),ue([.25,4.6,.05]),o]),h=new ri(c,16,.19,8),u=h.attributes.position,f=h.attributes.uv;for(let x=0;x<u.count;x++){let m=Math.floor(x/9);if(m%2){let g=c.getPointAt(Math.min(1,m/16));u.setXYZ(x,g.x+(u.getX(x)-g.x)*1.22,u.getY(x),g.z+(u.getZ(x)-g.z)*1.22)}}h.computeVertexNormals();let p=se(h,"#9a7c56",(x,m)=>.75+.25*Math.sin(m*9)),d=[];for(let x=0;x<5;x++)d.push(se(new nn(.16,5,3).translate(o.x+Math.cos(x*1.3)*.25,6.6-.25,o.z+Math.sin(x*1.3)*.25),"#b2702c"));return[l,He([p,...d])]},tb=()=>He([se(new en(.17,.24,.5,10).translate(0,.25,0),"#23262b"),se(new en(.055,.08,4.2,8).translate(0,2.3,0),"#23262b"),se(new fn(.1,.03,5,10).rotateX(1.57).translate(0,1.3,0),"#c9973a"),se(new en(.3,.1,.14,8).translate(0,4.42,0),"#23262b"),se(new gi(.34,.26,8).translate(0,5.05,0),"#23262b")]),eb=()=>se(new en(.24,.15,.46,8).translate(0,4.7,0),"#ffd99a");function yd(i,t,e){let{inst:n,mat:s,own:r,G:o,q:a}=i;n(tb(),s({vertexColors:!0,roughness:.5,metalness:.4}),t);let l=r(new Ve({vertexColors:!0,color:e?"#ffffff":"#c9b48a"}));if(n(eb(),l,t,{cast:!1,recv:!1}),!e)return;let c=r(xs(2.6)),h=new ee;h.setAttribute("position",new Mt(t.flatMap(g=>[g[0],g[1]+4.7,g[2]]),3)),r(h);let u=r(new hs({map:c,color:"#ffb05a",size:4.6,transparent:!0,blending:dn,depthWrite:!1,opacity:.75})),f=new us(h,u);o.add(f);let p=new Re(1,1).rotateX(-Math.PI/2),d=r(new Ve({map:c,color:"#ff9d45",transparent:!0,blending:dn,depthWrite:!1,opacity:.42,polygonOffset:!0,polygonOffsetFactor:-3})),x=t.map(g=>[g[0]+(g[6]?.[0]||0),g[1]+.05,g[2]+(g[6]?.[1]||0),0,17]),m=n(p,d,x,{cast:!1,recv:!1});m&&(m.renderOrder=2);{let g=r(new ur);g.setAttribute("position",new Mt([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),g.setIndex([0,1,2,0,2,3]),g.setAttribute("o",new Ci(new Float32Array(t.flatMap(y=>[y[0],y[1],y[2]])),3)),g.instanceCount=t.length;let v=r(new yn({transparent:!0,depthWrite:!1,blending:dn,polygonOffset:!0,polygonOffsetFactor:-4,side:Qe,vertexShader:"attribute vec3 o;varying vec2 u;varying float k;void main(){u=position.xy;vec3 c=cameraPosition-o;float D=length(c.xz),H=max(c.y,.5);vec2 d=c.xz/max(D,.01),s=vec2(-d.y,d.x);float t=D*4.7/(4.7+H),l=.8+t*.34;vec2 p=o.xz+d*(t+u.y*l)+s*u.x*(.35+D*.012);k=smoothstep(80.,14.,D)*mix(.22,1.,smoothstep(.9,2.4,H));gl_Position=projectionMatrix*viewMatrix*vec4(p.x,o.y+.06,p.y,1.);}",fragmentShader:`varying vec2 u;varying float k;void main(){float a=exp(-u.x*u.x*5.)*pow(max(0.,1.-u.y*u.y),1.4);gl_FragColor=vec4(vec3(1.,.60,.26)*a*k*.26,1.);
#include <colorspace_fragment>
}`})),S=new le(g,v);S.frustumCulled=!1,S.renderOrder=2,o.add(S)}}function nb(i){let{T:t,r:e,mat:n,own:s,add:r,inst:o,leafM:a,dens:l,dist:c,stone:h,q:u}=i,f=h({seed:11}),p=h({seed:5,rows:7,cols:["#d8cbb0","#cabb9c","#e0d5bd","#bcab8a"],mortar:"#9a8c70"}),d=70,x=20,m=(Z,it)=>{let[F,tt]=c(Z,it),pt=Math.max(0,F-t.lim-1),mt=t.y[tt]-.45,It=kh(Z/70+4,it/70+9,2,4)*26-9+(Math.hypot(Z-d,it-x)<120?4:0),Gt=pt<=0?mt-(F<t.hw+1?.5:.1):xn(mt,Math.max(mt-9,mt*.75+It),li(0,75,pt))+li(0,7,pt)*.5,at=ai(Z/11,it/11,3),_t=.75+at*.4,gt=ai(Z/40,it/40,7);return[Gt,[_t*xn(.62,.93,gt),_t*xn(.68,.83,gt),_t*xn(.42,.6,gt)]]};_d(i,m,n({map:s(Fi(["#b9ab7d","#8f9a58","#a89a6c","#7d8a4a","#c9b88a","#6f7d44"])),vertexColors:!0,roughness:1})),vd(i,n({map:s(Ja("#c4ad82","#b59c70",5)),roughness:.95}),.5),U0(i,[[0,-.6],[0,.86],[-.05,.86],[-.05,1],[.55,1],[.55,.86],[.5,.86],[.5,-2.5]],n({map:p.map,normalMap:p.nor,roughness:.95}));let g=[],v=md(5),S=[[9,8,6.3,{roof:"hip",shut:"#3f7f8c",pl:1,awn:"#2f6f9a"}],[7,8,6.4,{shut:"#4c7a57",pl:1}],[8,7,3.5,{up:1,shut:"#2f6f9a",pl:1}],[8,7,3.4,{dome:1}],[7,7,6.4,{shut:"#3f6f97"}],[9,7,6.3,{up:1,shut:"#567a4a"}],[7,8,3.5,{up:1}],[8,8,6.4,{roof:"hip",shut:"#8c4634"}],[10,8,6.5,{shut:"#3f7f8c",awn:"#b8573a"}]],y=n({map:f.map,normalMap:f.nor,vertexColors:!0,roughness:.95}),b=n({map:s(Fi(["#ffffff","#f6f1e6","#ece4d4","#fffdf6"],19)),vertexColors:!0,roughness:.9}),M=n({vertexColors:!0,roughness:.8});for(let[Z,it,F,tt]of S)g.push({R:Math.hypot(Z,it)/2,pl:tt.pl,g:R0(v,{w:Z,d:it,h:F,...tt}),f:R0(v,{w:Z,d:it,h:F,...tt,lo:1})});let _=F0(i,{rows:u?[[2.8,14.5],[16,15],[30,18]]:[[2.8,17],[17,21]],pick:Z=>g[Z()*g.length|0],y:(Z,it,F,tt)=>tt<8?F-.35:m(Z,it)[0]-.2}),w=["#fffaf0","#f6ecd8","#fff2de","#f3e8d4","#fff6e8"],I=["#fdf6ea","#f3d9b4","#f7e6cc","#eec6a6","#f9f1e4"];g.forEach((Z,it)=>{let F=Z.pl?I:w,tt=Z.pl?b:y,pt=_.filter(Gt=>Gt[6]===Z),mt=pt.filter(Gt=>Gt[7]),It=pt.filter(Gt=>!Gt[7]);o(Z.g[0],tt,mt,{tint:Gt=>F[(Gt*3+it)%5]}),o(Z.g[1],M,mt,{cast:u>1}),o(Z.f[0],tt,It,{cast:!1,tint:Gt=>F[(Gt*3+it)%5]}),o(Z.f[1],M,It,{cast:!1})}),i.houses=_;let A=(Z,it,F)=>_.every(tt=>Math.hypot(tt[0]-Z,tt[2]-it)>tt[6].R*.86+F),D=[],N=[],C=[],P=[],B=[],V=[];for(let Z=0;Z<t.n;Z+=2)for(let it of[1,-1]){let F=e(),tt=t.lim+1.6+e()*2.4,pt=Pe(t,Z,it*tt,-.4),mt=A(pt[0],pt[2],.6)&&c(pt[0],pt[2])[0]>t.lim+1.2;if(F<.4*l&&mt?D.push([pt[0],pt[1],pt[2],e()*6,.8+e()*.5,.9+e()*.35]):F<.62*l&&mt&&A(pt[0],pt[2],1.5)&&N.push([pt[0],pt[1],pt[2],e()*6,.9+e()*.35]),e()<.34*l){let It=Pe(t,Z,it*(t.lim+.28),.86);C.push([...It,Math.atan2(-t.tz[Z]*it,t.tx[Z]*it),.85+e()*.6])}else if(e()<.1){let It=Pe(t,Z,it*(t.lim+.25),1);V.push([...It,0,.8+e()*.4])}Z%14===0&&it===(Z%28?1:-1)&&mt&&B.push([...Pe(t,Z,it*(t.lim+1),0),0,1])}let R=[],G=[];for(let Z=0;Z<560*l;Z++){let it=e()*t.n|0,F=e()<.5?1:-1,tt=t.lim+8+e()*e()*110,pt=Pe(t,it,F*tt,0),[mt]=c(pt[0],pt[2]);if(mt<t.lim+5||!A(pt[0],pt[2],1))continue;let It=m(pt[0],pt[2])[0]-.3;(e()<.42?R:e()<.75?G:P).push([pt[0],It,pt[2],e()*6,.85+e()*.7])}for(let Z of _)if(Z[6]&&e()<.6*l){let it=Z[3],F=Z[6].R*.62;C.push([Z[0]+Math.cos(it)*F*(e()<.5?1:-1)*.6+Math.sin(it)*F*.9,Z[1]+2.6+e(),Z[2]-Math.sin(it)*F*.3+Math.cos(it)*F*.9,it,1.5+e()*.7])}let U=n({vertexColors:!0}),q=a("cypress","#5f7f47"),O=a("olive","#a9b284"),Y={tint:Z=>["#ffffff","#e6f0d2","#d8e6c6"][Z%3]},$={tint:Z=>["#ffffff","#e8eed8","#f0ecc8"][Z%3]};{let Z=I0(e,u?130:80),it=P0(e,u?130:80),F=I0(e,42,1.7),tt=P0(e,42,1,1.6);o(Z[0],q,D,Y),o(Z[1],U,D,{cast:!1}),o(it[0],O,N,$),o(it[1],U,N,{cast:!1}),o(F[0],q,R,{cast:!1,...Y}),o(tt[0],O,G,{cast:!1,...$})}let H=ks(u?105:55,(Z,it)=>{let F=(it()+it()-1)*2.3,tt=1-(F/2.4)**2,pt=it(),mt=(.55-pt*1.25)*tt,It=-.3+(pt<.45?pt*1.3:.58-(pt-.45)*.12)*tt+it()*.16;return[F,mt,It,F*.25,.55+mt*.6,pt<.3?.2:1,ce(.55+mt*.6,0,1)]},.62,e,.34);o(H,a("flower","#ffffff"),C,{tint:Z=>["#ffffff","#ffd9f2","#ffe6d8","#ffffff"][Z%4]});let nt=ks(40,(Z,it)=>{let F=it()*6.283,tt=it()*1.4;return[Math.cos(F)*Math.cos(tt)*.7,.35+Math.sin(tt)*.6,Math.sin(F)*Math.cos(tt)*.7,Math.cos(F),1,Math.sin(F),.4+Math.sin(tt)*.6]},.7,e);o(nt,a("bush","#8c9a56"),P),o(He([se(new Pi([[.13,0],[.2,.16],[.23,.34],[.19,.36],[.17,.3],[.001,.28]].map(Z=>new ht(...Z)),10),"#b4633c")]),M,V),o(ks(14,(Z,it)=>[(it()-.5)*.2,.5+it()*.25,(it()-.5)*.2,it()-.5,1,it()-.5,.6+it()*.4],.42,e),a("flower","#ffffff"),V),yd(i,B,!1),i.hf=m}function ib(i){let{T:t,r:e,mat:n,own:s,add:r,inst:o,leafM:a,dens:l,dist:c,stone:h,q:u}=i,f=t.n,p=(C,P)=>{let B=ai(C*t.ds/46+(P>0?0:50),P*3+9,1);return li(.6,.7,B)},d=(C,P)=>{let B=C/f,V=R=>{let G=C%f*t.ds;return xn(ai(G/R,P*7,4),ai((G-t.len)/R,P*7,4),li(.9,1,B))};return xn(5+V(38)*13+V(14)*3,.5,p(C%f,P)*(1-li(.93,.99,B))*li(0,.04,B))},x={};for(let C of[1,-1]){let P=Array.from({length:f},(B,V)=>d(V,C));for(let B=0;B<4;B++)P=P.map((V,R)=>(P[(R+f-1)%f]+V*2+P[(R+1)%f])/4);x[C]=P}let m=C=>{let P=ai(C*.62,2,3),B=ai(C*2.4,8,1),V=[[.86,.6,.46],[.97,.8,.64],[.74,.47,.36],[1,.9,.76]],R=P*3.999|0,G=P*4-R,U=V[R],q=V[Math.min(3,R+1)];return U.map((O,Y)=>xn(O,q[Y],G*.6)*(.84+B*.3))},g=dd();s(g.map),s(g.nor);let v=g.map,S=n({map:v,normalMap:g.nor,vertexColors:!0,roughness:.96});for(let C of[1,-1]){let P=u?11:7,B=[],V=[],R=[],G=[];for(let Y=0;Y<=f;Y++){let $=Y%f,H=x[C][$];for(let nt=0;nt<=P;nt++){let Z=nt/P,it,F;if(nt===P)it=H+.4,F=12.4;else{let It=Z*P/(P-1);it=-1+It*(H+1);let Gt=t.x[$],at=t.z[$],_t=kh(Gt/9+C*30,at/9,it/5,3)-.45,gt=Math.floor(it/2.6)*.42;F=.35+Math.max(0,gt)*.55+Math.max(0,_t)*3.4*Math.min(1,it/2.5+.15)+It*It*1.4}let tt=Pe(t,$,C*(t.lim+F),it);B.push(...tt),V.push(Y*t.ds/t.len*Math.round(t.len/19),(it+t.y[$]*.6)/11);let pt=m(it*.6+t.y[$]*.6+ai(Y/20,3,C)*1.6),mt=.58+.42*li(-.2,2.6,it);R.push(...pt.map(It=>It*mt))}}let U=P+1;for(let Y=0;Y<f;Y++)for(let $=0;$<P;$++){let H=Y*U+$,nt=H+1,Z=H+U,it=Z+1;C<0?G.push(H,nt,Z,nt,it,Z):G.push(H,Z,nt,nt,Z,it)}let q=new ee;q.setAttribute("position",new Mt(B,3)),q.setAttribute("uv",new Mt(V,2)),q.setAttribute("color",new Mt(R,3)),q.setIndex(G),q=q.toNonIndexed(),q.computeVertexNormals();let O=q.attributes.normal;r(q,S,{cast:u>0})}let y=(C,P)=>{let[B,V]=c(C,P),R={},G=(C-t.x[V])*t.tz[V]-(P-t.z[V])*t.tx[V]>0?1:-1,U=B-t.lim,q=x[G][V],O=t.y[V]+q+.2+(kh(C/46,P/46,1,4)-.45)*li(8,60,U)*30-li(40,150,U)*4,Y=U<7.9?t.y[V]-(B<t.hw+1?.9:.6):O,$=.86+ai(C/9,P/9,4)*.3,H=li(0,14,Math.abs(Y%7));return[Y,[$*xn(.9,.98,H),$*xn(.7,.8,H),$*xn(.5,.6,H)]]};_d(i,y,n({map:s(Fi(["#e6c79c","#d6ad7c","#f0d9b4","#c79a6a","#dbb888"])),vertexColors:!0,roughness:1}),{pad:230}),vd(i,n({map:s(Fi(["#d9b184","#c99c6c","#e6c79c","#b98a5c"],4)),roughness:1}),1.2);let b=new ba(1,u>1?2:1);{let C=b.attributes.position;for(let P=0;P<C.count;P++){let B=C.getX(P),V=C.getY(P),R=C.getZ(P),G=.72+kh(B*1.3+5,V*1.3+5,R*1.3+5,3)*.62;C.setXYZ(P,B*G*1.15,V*G*.78,R*G)}b.computeVertexNormals()}se(b,"#c98a5e",(C,P)=>.8+.3*ai(P*4+9,1,1)),b.setAttribute("color",se(b,"#f3d9c0",(C,P)=>.8+.3*ai(P*4+9,1,1)).attributes.color);let M=[],_=[],w=[];for(let C=0;C<f;C++)for(let P of[1,-1]){let B=x[P][C]<2.4;if(e()<(B?.62:.13)*(.4+l*.6)){let V=.45+e()*(B?1.1:.55),R=Pe(t,C,P*(t.lim+.35+V*.8),0);M.push([R[0],R[1]+V*.18,R[2],e()*6,V])}if(e()<.1*l&&_.push([...Pe(t,C,P*(t.lim+.1+e()*.4),0),e()*6,.5+e()*.4]),C%5===0&&e()<.5*l){let V=Pe(t,C,P*(t.lim+10+e()*26),0),R=y(V[0],V[2])[0];c(V[0],V[2])[0]>t.lim+10&&(e()<.45?w:_).push([V[0],R-.2,V[2],e()*6,.9+e()*.8])}}for(let C=0;C<170*l;C++){let P=e()*f|0,B=e()<.5?1:-1,V=Pe(t,P,B*(t.lim+11+e()*90),0);if(c(V[0],V[2])[0]<t.lim+10)continue;let R=.6+e()*e()*3.4;w.every(G=>Math.hypot(G[0]-V[0],G[2]-V[2])>R*1.4+2)&&M.push([V[0],y(V[0],V[2])[0]+R*.15,V[2],e()*6,R])}o(b,n({map:v,vertexColors:!0,roughness:.96}),M,{tint:C=>["#ffffff","#f2ddc6","#ffe8cf"][C%3]});let I=[ks(u?90:50,(C,P)=>{let B=P()*6.283,V=Math.sqrt(P())*2.3;return[Math.cos(B)*V+.3,2.9+.35*(1-V/2.3)+P()*.25,Math.sin(B)*V,Math.cos(B)*.3,1,Math.sin(B)*.3,.45+P()*.55]},1.05,e,.35),He([[.3,0],[1.3,.5],[-.9,-.6]].map(([C,P])=>se(new ri(new Wn([ue([0,-.3,0]),ue([.1,1.2,0]),ue([C,2.9,P])]),5,.11,5),"#6f5641")))];o(I[0],a("olive","#8f9a58"),w),o(I[1],n({vertexColors:!0}),w),o(ks(26,(C,P)=>{let B=P()*6.283,V=P()*1.4;return[Math.cos(B)*Math.cos(V)*.6,.25+Math.sin(V)*.5,Math.sin(B)*Math.cos(V)*.6,Math.cos(B),1,Math.sin(B),.4+Math.sin(V)*.6]},.6,e),a("olive","#b0a870"),_);let A=sb(),D=[],N=0;for(let C=20;C<f&&D.length<11;C+=3)for(let P of[1,-1])if(x[P][C]<1.3&&C-N>12){N=C;let B=24+e()*18;for(let V=0;V<3;V++){let R=Pe(t,(C+V*3)%f,P*(t.lim+B+V*2.4),0);c(R[0],R[2])[0]>t.lim+13&&D.push([R[0],y(R[0],R[2])[0]-.05,R[2],Math.atan2(t.tx[C],t.tz[C])+(e()-.5)*.7,V===2?.75:1])}}o(A,n({vertexColors:!0,roughness:.95}),D),i.camels=D.length}function sb(){let i="#b98d5c",t=[],e=(r,o,a,l,c,h,u=0,f=i)=>{let p=new nn(1,10,7);p.scale(l,c,h),u&&p.rotateX(u),t.push(se(p.translate(r,o,a),f,(d,x)=>.72+.28*li(1,2.4,x)))};e(0,1.72,0,.4,.44,.88),e(0,2.18,-.05,.24,.38,.42),e(0,1.8,.62,.3,.34,.4),e(0,1.78,-.62,.32,.36,.4);let n=new Wn([ue([0,1.75,.85]),ue([0,1.62,1.28]),ue([0,1.95,1.58]),ue([0,2.45,1.66])]),s=new ri(n,12,.16,9);t.push(se(s,i)),e(0,2.55,1.8,.13,.15,.27,.12),e(0,2.48,2.02,.09,.1,.14,.1,"#a57c4e");for(let r of[1,-1])e(r*.1,2.7,1.66,.03,.08,.04);for(let r of[1,-1])for(let[o,a]of[[.6,.05],[-.62,-.08]]){let l=new Wn([ue([r*.2,1.6,o]),ue([r*.21,.95,o+a]),ue([r*.21,.45,o-a*.6]),ue([r*.21,.03,o])]);t.push(se(new ri(l,8,.075,7),i)),e(r*.21,.95,o+a,.1,.11,.1),e(r*.21,.05,o+.04,.11,.06,.14,0,"#8f6a42")}return t.push(se(new ri(new Wn([ue([0,1.85,-.98]),ue([0,1.5,-1.12]),ue([0,1.15,-1.08])]),6,.03,5),i)),t.push(Ht(.84,.05,.62,0,2.02,-.05,"#8e2f3c",{})),t.push(se(new nn(1,12,6,0,6.3,0,1.5).scale(.42,.2,.5).translate(0,1.98,-.05),"#a83f48")),He(t.map(r=>(r=r.index?r.toNonIndexed():r,r.deleteAttribute("uv"),r)))}function B0(i,t,e,n,s,r){let{K:o,own:a,add:l,time:c,q:h}=i,u=a(new yn({uniforms:{t:c,n:{value:a(ud())},sun:{value:ue(o.sun).normalize()},sc:{value:new Bt(o.sunC).multiplyScalar(o.night?1.3:1.5)},deep:{value:o.night?new Bt(.006,.013,.03):new Bt(.03,.1,.14)},hor:{value:ue(o.hor).multiplyScalar(o.night?.55:.72)},mid:{value:ue(o.mid)},fc:{value:new Bt(o.fog[0])},fd:{value:o.fog[1]}},vertexShader:"varying vec3 p;void main(){vec4 w=modelMatrix*vec4(position,1.);p=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:`varying vec3 p;uniform float t,fd;uniform sampler2D n;uniform vec3 sun,sc,deep,hor,mid,fc;void main(){vec3 v=normalize(cameraPosition-p);float D=distance(cameraPosition,p);vec2 a=texture2D(n,p.xz*.045+vec2(t*.012,t*.018)).xy-.5,b=texture2D(n,p.xz*.013-vec2(t*.009,-t*.006)).xy-.5;float fl=1./(1.+D*.012);vec3 N=normalize(vec3((a.x+b.x)*.75*fl,1.,(a.y+b.y)*.75*fl));float f=.04+.96*pow(1.-max(dot(N,v),0.),5.);vec3 r=reflect(-v,N);vec3 s=mix(hor,mid,smoothstep(0.,.35,r.y));vec3 c=mix(deep,s,f);float sp=max(dot(normalize(r),sun),0.);c+=sc*(pow(sp,240.)*5.+pow(sp,24.)*.22);float fo=1.-exp(-fd*fd*D*D*.35);c=mix(c,hor*.95,fo);gl_FragColor=vec4(c,1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
 }`})),f=new Re(n,s).rotateX(-Math.PI/2).translate(t,r,e);return l(f,u,{recv:!1})}function L0(i,t){let e=[],n=[],s=[],{w:r,d:o,h:a}=t,l=Math.round(a/3),c=t.col;if(e.push(Ht(r,a+1,o,0,a/2-.5,0,c)),t.curve){let u=new en(o/2,o/2,a+1,18).translate(r/2,a/2-.5,0);D0(u,4),e.push(se(u,c))}for(let u=0;u<l;u++){let f=u*3+.9;n.push(Ht(r+(t.curve?0:.3),.14,.5,0,u*3+2.72,o/2+.2,"#d9d5c9"));let p=Math.floor(r/2.3);for(let d=0;d<p;d++){let x=(d+.5)/p*r-r/2,m=i()<.5,g=new Re(1.35,1.35).translate(x,f+.7,o/2+.02);(m?s:n).push(se(g,m?["#ffc67a","#ffe2b0","#ffab58","#bcd4ff"][i()*3.3|0]:"#1c2430")),t.lo||n.push(se(new Re(.06,1.35).translate(x,f+.7,o/2+.04),"#c9c5b8"))}if(u>0&&t.balc){let d=(u%2?1:-1)*r*.2;n.push(Ht(r*.5,.14,1.4,d,u*3+.05,o/2+.7,"#e6e2d6"),Ht(r*.5,.75,.08,d,u*3+.45,o/2+1.38,"#e6e2d6"))}for(let d of[1,-1])for(let x=0;x<Math.floor(o/2.6);x++){let m=(x+.5)*2.6-o/2;if(d>0&&t.curve)continue;let g=i()<.4,v=new Re(1.1,1.2).rotateY(d*Math.PI/2).translate(d*(r/2+.02),f+.7,m);(g?s:n).push(se(v,g?"#ffbd70":"#1c2430"))}}e.push(Ht(r+.2,.5,.2,0,a+.2,o/2,c),Ht(r+.2,.5,.2,0,a+.2,-o/2,c),Ht(.2,.5,o,r/2,a+.2,0,c),Ht(.2,.5,o,-r/2,a+.2,0,c));for(let u=0;u<(t.lo?0:3);u++){let f=(i()-.5)*r*.7,p=(i()-.5)*o*.6;n.push(To(.45,.45,1.1,10,f,a+1,p,"#dcdad2"),Ht(1.5,.06,1,f+.9,a+.75,p,"#20303f",{rx:-.5}))}if(t.shop){s.push(se(new Re(r*.82,1.9).translate(0,1.25,o/2+.03),"#ffcf8a"));for(let f=0;f<5;f++)n.push(Ht(.08,1.95,.08,(f/4-.5)*r*.82,1.25,o/2+.06,"#23262b"));n.push(Ht(r*.9,.08,1.7,0,2.55,o/2+.8,t.shop,{rx:.2}));let u=t.neon||"#ff5c93";s.push(Ht(r*.9,.07,.07,0,2.36,o/2+1.66,u),se(new fn(.52,.05,6,20).translate(r*.32,3.75,o/2+.62),u),Ht(.07,.62,.07,r*.32,3.75,o/2+.62,u),Ht(.06,.06,.6,r*.32,3.75,o/2+.3,"#8a8f98"))}let h=u=>He(u);return[h(e),h(n),h(s)]}function rb(i){let{T:t,r:e,mat:n,own:s,add:r,inst:o,leafM:a,dens:l,dist:c,q:h,G:u}=i,f=s(Ja("#8d8575","#6f6a60",3)),p=O=>O<-t.lim+1;_d(i,(O,Y)=>{let[$]=c(O,Y),H=O<-13.5?-3.2:$<t.lim+1?-.35:-.06,nt=.75+ai(O/12,Y/12,1)*.35;return[H,[nt,nt,nt]]},n({map:s(Fi(["#6d6a63","#7a766b","#5f5c57","#837d70"])),vertexColors:!0,roughness:.95}),{pad:150}),vd(i,n({map:f,roughness:.7,envMapIntensity:.8}),.8);{let O=new Re(6.4,660,1,1).rotateX(-Math.PI/2).translate(-11.6,.045,0),Y=O.attributes.uv;for(let $=0;$<Y.count;$++)Y.setXY($,Y.getX($)*2,Y.getY($)*206);r(O,n({map:f,roughness:.7})),r(Ht(1.2,3.6,660,-14.9,-1.7,0,"#9b907c"),n({vertexColors:!0}))}{let O=[],Y=new Re(26,660,14,120).rotateX(-Math.PI/2).translate(-28,0,0),$=Y.attributes.position;for(let H=0;H<$.count;H++){let nt=$.getX(H),Z=$.getZ(H);$.setY(H,xn(-1.7,-3.1,li(-16,-40,nt)*1)-(-nt-15)*.05+ai(nt/3,Z/3,2)*.18)}Y.computeVertexNormals(),r(Y,n({map:s(Fi(["#b79f78","#a78f68","#c4ae88","#98815c"],6)),roughness:1}))}B0(i,-440,0,820,1700,-2.85),U0(i,[[0,-.4],[0,.72],[-.05,.72],[-.05,.86],[.42,.86],[.42,.72],[.38,.72],[.38,-1.2]],n({color:"#d2c8b2",roughness:.8}));let x=[];for(let O=-326;O<326;O+=2.2)x.push([-14.6,0,O]);o(He([se(new Pi([[.13,0],[.13,.08],[.07,.16],[.12,.42],[.07,.72],[.12,.84],[.12,.9]].map(O=>new ht(...O)),5),"#cfc6b2"),Ht(.24,.1,2.2,0,.95,0,"#d8cfba"),se(new Pi([[.09,0],[.06,.16],[.1,.42],[.06,.9]].map(O=>new ht(...O)),5).translate(0,0,.73),"#cfc6b2"),se(new Pi([[.09,0],[.06,.16],[.1,.42],[.06,.9]].map(O=>new ht(...O)),5).translate(0,0,-.73),"#cfc6b2")].map(O=>O.index?O.toNonIndexed():O)),n({vertexColors:!0,roughness:.7}),x);let m=[],g=md(8),v=[[13,9,12,{balc:1,col:"#d8d2c4",shop:"#7d2f35"}],[11,9,9,{balc:1,curve:1,col:"#cfc4b0"}],[12,9,15,{balc:1,col:"#c6c4c0",shop:"#2d5a66",neon:"#46e2d2"}],[10,8,6,{col:"#d6c3a2",shop:"#a8622f",neon:"#ffb648"}],[14,10,18,{balc:1,curve:1,col:"#d3cfc6"}]];for(let[O,Y,$,H]of v)m.push({R:Math.hypot(O,Y)/2,g:L0(g,{w:O,d:Y,h:$,...H}),f:L0(g,{w:O,d:Y,h:$,...H,lo:1})});let S=F0(i,{rows:h?[[3.4,15.5],[21,21]]:[[3.4,18]],pick:O=>m[O()*m.length|0],ok:O=>O[0]>-2,y:(O,Y,$)=>0});for(let O=-300;O<300;O+=24)for(let Y of[-0])if(Math.abs(O)>200){let $=m[e()*5|0];S.push([6+$.R,0,O,-Math.PI/2,1,1,$,!1])}let y=n({map:s(Fi(["#ffffff","#faf8f2","#f2efe6","#fdfbf6"],7)),vertexColors:!0,roughness:.85}),b=n({vertexColors:!0,roughness:.7});for(let O of[y,b])O.onBeforeCompile=Y=>{Y.vertexShader=`varying float vWy;
`+Y.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vWy=position.y;`),Y.fragmentShader=`varying float vWy;
`+Y.fragmentShader.replace("#include <emissivemap_fragment>","totalEmissiveRadiance+=vec3(.50,.27,.10)*exp(-max(vWy,0.)*.30)*diffuseColor.rgb;")};let M=s(new Ve({vertexColors:!0}));m.forEach(O=>{let Y=S.filter(nt=>nt[6]===O),$=Y.filter(nt=>nt[7]),H=Y.filter(nt=>!nt[7]);o(O.g[0],y,$),o(O.g[1],b,$,{cast:!1}),o(O.g[2],M,$,{cast:!1,recv:!1}),o(O.f[0],y,H,{cast:!1}),o(O.f[1],b,H,{cast:!1}),o(O.f[2],M,H,{cast:!1,recv:!1})});let _=(O,Y,$)=>S.every(H=>Math.hypot(H[0]-O,H[2]-Y)>H[6].R*.8+$),w=[],I=[],A=[],D=[];for(let O=-318;O<318;O+=11)w.push([-12.9+(e()-.5)*.4,0,O+e()*2,e()*6,.95+e()*.35]),(h||O%2)&&I.push([-10.4,0,O+5.5,0,1,1,[3.4,0]]),e()<.6&&D.push([-13.6,.05,O+3,Math.PI/2,1]);for(let O=0;O<t.n;O+=5)for(let Y of[1,-1]){let $=Pe(t,O,Y*(t.lim+1.5),0);$[0]<2||!_($[0],$[2],.3)||c($[0],$[2])[0]<t.lim+1.2||((O/5|0)%2?I.push([$[0],0,$[2],0,1,1,[-t.tz[O]*Y*4,t.tx[O]*Y*4]]):e()<.7?w.push([$[0]+t.tz[O]*Y*.8,0,$[2]-t.tx[O]*Y*.8,e()*6,.8+e()*.3]):A.push([$[0],0,$[2],e()*6,1]))}let N=O0(e),C=s(new Rs({map:s(Bh()),color:"#7d9a55",alphaTest:.4,vertexColors:!0,side:Qe,emissive:"#5a3d14",emissiveIntensity:.22}));o(N[0],C,w),o(N[1],n({vertexColors:!0}),w),yd(i,I,!0),o(ks(44,(O,Y)=>{let $=Y()*6.283,H=Y()*1.4;return[Math.cos($)*Math.cos(H)*.7,.5+Math.sin(H)*.6,Math.sin($)*Math.cos(H)*.7,Math.cos($),1,Math.sin($),.4+Math.sin(H)*.6]},.66,e),a("flower","#c9a9c4"),A),o(He([Ht(1.8,.07,.16,0,.46,-.17,"#8a5c36"),Ht(1.8,.07,.16,0,.46,.02,"#8a5c36"),Ht(1.8,.07,.16,0,.46,.21,"#8a5c36"),Ht(1.8,.16,.06,0,.7,-.32,"#8a5c36",{rx:-.15}),Ht(1.8,.16,.06,0,.92,-.36,"#8a5c36",{rx:-.15}),Ht(.08,.46,.5,.7,.23,0,"#23262b"),Ht(.08,.46,.5,-.7,.23,0,"#23262b")]),b,D);let P=[];for(let O=0;O<60*l;O++)P.push([-18-e()*9,-2-e()*.3,(e()-.5)*560,e()*6,1]);let B=new gi(1.25,.55,8,1,!0);o(He([se(B.translate(0,2.1,0),"#c5533f",(O,Y,$)=>Math.floor((Math.atan2($,O)+7)/.7854)%2?1:2),To(.03,.03,2.2,6,0,1.1,0,"#e6e0d0")].map(O=>O.index?O.toNonIndexed():O)),n({vertexColors:!0,side:Qe}),P);let V=new nn(1,16,8,0,6.3,Math.PI/2,Math.PI/2);V.scale(1,1,3);let R=He([se(V,"#e8e4da"),Ht(1.7,.08,4.6,0,0,0,"#a37a4c"),Ht(1,.6,1.5,0,.3,-.2,"#f1eee6"),To(.05,.05,7.5,6,0,3.7,.5,"#d9d6cc"),Ht(.08,.08,2.8,0,1.1,-1,"#d9d6cc")].map(O=>O.index?O.toNonIndexed():O)),G=[];for(let O=0;O<16;O++)G.push([-52-e()*70,-2.55,(O-8)*30+e()*14,e()*6,1+e()*.5]);let U=o(R,b,G,{cast:!1}),q=s(new ee);q.setAttribute("position",new Mt(G.flatMap(O=>[O[0],O[1]+7.5*O[4],O[2]]),3)),u.add(new us(q,s(new hs({map:s(xs(2.5)),color:"#ffe2ad",size:2.2,transparent:!0,blending:dn,depthWrite:!1})))),i.palms=w.length}function ob(i){let{T:t,r:e,mat:n,own:s,add:r,inst:o,G:a,q:l,dens:c}=i,h=t.w,u=t.h,f=s(Fh("park")),p=new Ii,d=6,x=h+d,m=u+d,g=t.rc+d;p.moveTo(-x+g,-m),p.lineTo(x-g,-m),p.absarc(x-g,-m+g,g,-Math.PI/2,0),p.lineTo(x,m-g),p.absarc(x-g,m-g,g,0,Math.PI/2),p.lineTo(-x+g,m),p.absarc(-x+g,m-g,g,Math.PI/2,Math.PI),p.lineTo(-x,-m+g),p.absarc(-x+g,-m+g,g,Math.PI,Math.PI*1.5);let v=new Re(360,360).rotateX(-Math.PI/2),S=v.attributes.uv;for(let F=0;F<S.count;F++)S.setXY(F,S.getX(F)*30,S.getY(F)*18);v.translate(0,0,360/2-u-22),r(v,n({map:f,roughness:.82}));let y=document.createElement("canvas");y.width=2048,y.height=1536;let b=y.getContext("2d"),M=F=>1024+F*2048/(h*2+4),_=F=>768+F*1536/(u*2+4),w=2048/(h*2+4);b.lineWidth=5,b.strokeStyle="rgba(236,226,200,.8)";for(let F of t.isl)b.beginPath(),b.arc(M(F[0]),_(F[1]),(F[2]+5)*w,0,7),b.setLineDash([22,18]),b.stroke();b.setLineDash([]),b.strokeStyle="rgba(224,170,70,.85)",b.beginPath(),b.arc(M(0),_(0),19*w,0,7),b.stroke();for(let F=0;F<9;F++)for(let tt of[1,-1])b.save(),b.translate(M(-32+F*8),_(tt*(u-5))),b.rotate(.5),b.fillStyle="rgba(236,226,200,.7)",b.fillRect(-2.5,-32,5,64),b.restore();for(let F=0;F<60;F++){b.strokeStyle="rgba(18,16,16,.20)",b.lineWidth=5,b.beginPath();let tt=e()*6,pt=(e()-.5)*h*1.6,mt=(e()-.5)*u*1.6,It=8+e()*22;b.arc(M(pt),_(mt),It*w,tt,tt+.6+e()*1.8),b.stroke(),b.beginPath(),b.arc(M(pt),_(mt),(It+1.5)*w,tt,tt+.6+e()*1.6),b.stroke()}let I=s(Vn(y,{rep:!1,an:8})),A=new Re(h*2+4,u*2+4).rotateX(-Math.PI/2).translate(0,.02,0);r(A,n({map:I,transparent:!0,roughness:.85,polygonOffset:!0,polygonOffsetFactor:-1})),B0(i,0,-u-22-300,1400,600,-1.8),r(Ht(360,3,1.6,0,-1.35,-u-22,"#a79f8f"),n({vertexColors:!0}));let D=[],N=[],C=(F,tt,pt)=>N.push([F,0,tt,pt]),P=2.05;for(let F=-h+t.rc;F<=h-t.rc;F+=P)for(let tt of[1,-1])C(F,tt*(u+.45),0);for(let F=-u+t.rc;F<=u-t.rc;F+=P)for(let tt of[1,-1])C(tt*(h+.45),F,Math.PI/2);for(let[F,tt,pt]of[[1,1,0],[-1,1,Math.PI/2],[-1,-1,Math.PI],[1,-1,Math.PI*1.5]]){let mt=t.rc+.45,It=Math.round(mt*Math.PI/2/P);for(let Gt=0;Gt<It;Gt++){let at=pt+(Gt+.5)/It*Math.PI/2;C(F*(h-t.rc)+Math.cos(at)*mt,tt*(u-t.rc)+Math.sin(at)*mt,-at+Math.PI/2)}}let B=new lr(new Ii([[-.36,0],[.36,0],[.3,.22],[.14,.38],[.11,.86],[-.11,.86],[-.14,.38],[-.3,.22]].map(F=>new ht(...F))),{depth:1.98,bevelEnabled:!1}).translate(0,0,-.99).rotateY(Math.PI/2);o(se(B,"#ffffff",(F,tt)=>.8+.2*li(0,.8,tt)),n({vertexColors:!0,roughness:.8}),N,{tint:F=>F%6<3?"#b5502f":"#e6dcc6"});let V=[],R=[];for(let F of t.isl){let tt=Math.max(8,Math.round(F[2]*6.283/.95));for(let pt=0;pt<tt;pt++)for(let mt=0;mt<2;mt++)V.push([F[0]+Math.cos(pt/tt*6.283)*(F[2]-.42),.16+mt*.28,F[1]+Math.sin(pt/tt*6.283)*(F[2]-.42),0,1,1,pt]);R.push(F)}o(new fn(.33,.145,6,11).rotateX(Math.PI/2),n({roughness:.8}),V,{tint:(F,tt)=>tt[6]%4<2?"#e4dac4":tt[6]%4===2?"#b5502f":"#1e1f22"}),o(new en(1,1,.34,28).translate(0,.17,0),n({map:s(Fi(["#8d8a52","#a59a62","#6f7a40","#b8a873"])),roughness:1}),t.isl.map(F=>[F[0],0,F[1],0,F[2]-.8,1/(F[2]-.8)]));let G=O0(e),U=[];for(let F of t.isl)if(F[2]>5)for(let tt=0;tt<3;tt++)U.push([F[0]+Math.cos(tt*2.1)*2.6,.2,F[1]+Math.sin(tt*2.1)*2.6,tt*2,1.1+tt*.12]);else U.push([F[0],.2,F[1],e()*6,.95]);for(let F=-150;F<150;F+=15)U.push([F,0,u+16,e()*6,1.2+e()*.3]);o(G[0],s(new Rs({map:s(Bh()),color:"#93a85a",alphaTest:.4,vertexColors:!0,side:Qe})),U),o(G[1],n({vertexColors:!0}),U);let q=[Ht(2.44,2.5,6.06,0,1.3,0,"#ffffff")];for(let F=0;F<10;F++)for(let tt of[1,-1])q.push(Ht(.06,2.2,.26,tt*1.23,1.3,-2.75+F*.61,"#d4d4d4"));for(let F of[1,-1])for(let tt of[3,-3])q.push(Ht(.18,2.6,.14,F*1.17,1.3,tt,"#bdbdbd"));q.push(Ht(.06,2.2,.06,.35,1.3,3.06,"#8a8a8a"),Ht(.06,2.2,.06,-.35,1.3,3.06,"#8a8a8a"));let O=[],Y=(F,tt,pt,mt)=>{for(let It=0;It<mt;It++)O.push([F+(e()-.5)*.2,It*2.6,tt+(e()-.5)*.2,pt+(e()-.5)*.02,1])};for(let F=-u-10;F<u+12;F+=6.6)for(let tt of[1,-1])for(let pt=0;pt<3;pt++)e()<.86&&Y(tt*(h+9+pt*3),F,0,1+(e()*(2.2+pt)|0));for(let F=-h+8;F<h;F+=6.7)for(let tt=0;tt<2;tt++)Math.abs(F)>20&&e()<.8&&Y(F,u+8+tt*3,Math.PI/2,1+(e()*2.4|0));o(He(q),n({vertexColors:!0,roughness:.62,metalness:.15}),O,{tint:F=>["#a8472f","#2f6673","#c79a45","#6d7a3f","#3d4f6b","#d2c5a8","#8c3b3f"][F*5%7]});let $=[],H="#c07a35";for(let F of[1,-1])for(let tt of[-5,5])$.push(Ht(1,26,1,F*8,13,tt,H),Ht(16,.8,.8,0,8,tt,H));$.push(Ht(17,1.2,1.2,0,26,5,H),Ht(17,1.2,1.2,0,26,-5,H),Ht(2.2,1.6,58,0,27.4,-14,H),Ht(1,14,1,0,34,-2,H),Ht(3.4,2.6,4,0,25,-22,"#e6dcc6"),Ht(6,3,5,0,29.6,8,"#e6dcc6"));for(let[F,tt,pt,mt]of[[34,40,-2,-40],[34,34,-2,12]]){let It=new en(.12,.12,Math.hypot(tt-28+0,mt-pt)*1,5)}o(He($),n({vertexColors:!0,roughness:.6}),[[-46,-2,-u-20,0,1],[36,-2,-u-20,0,1],[112,-2,-u-20,0,1]]);let nt=[];for(let F of[-60,0,60]){let tt=new en(11,11,46,20,1,!1,-Math.PI/2,Math.PI).rotateX(Math.PI/2).rotateY(Math.PI/2).translate(F,5,u+42);nt.push(se(tt,"#a9a498",(pt,mt)=>.7+.3*Math.sin(pt*3)*.4+.1),Ht(46,5.2,22,F,2.6,u+42,"#c9b48e"),Ht(8,4.4,.3,F-10,2.2,u+30.9,"#3f5a63"),Ht(8,4.4,.3,F+10,2.2,u+30.9,"#3f5a63"))}r(He(nt.map(F=>F.index?F.toNonIndexed():F)),n({vertexColors:!0,roughness:.8,side:Qe}),{cast:l>0});let Z=[];for(let F=-60;F<=60;F+=30)for(let tt of[1,-1])Z.push([F,0,tt*(u+3),0,1.6]);yd(i,Z,!1);let it=He([se(new gi(.17,.62,12).translate(0,.34,0),"#d9632b",(F,tt)=>tt>.28&&tt<.44?2:1),Ht(.44,.05,.44,0,.03,0,"#d9632b")].map(F=>F.index?F.toNonIndexed():F));i.cone=it}function z0(i){let t=new je,e=[],n=[],s=Oh({seed:23,rows:7,cols:["#b0a898","#a09887","#bcb4a4","#928a7a"],mortar:"#5d5445"}),r=(d,x,m=1)=>{let g=new le(d,x);return g.receiveShadow=!0,g.castShadow=!!m&&i>0,t.add(g),g};{let d=new Re(34,9);d.translate(0,4.28,-5.2);let x=d.attributes.uv;for(let m=0;m<4;m++)x.setXY(m,x.getX(m)*34/3.6,x.getY(m)*9/3.6);r(d,new Xe({map:s.map,normalMap:s.nor,roughness:.95}),0)}{let d=Fi(["#58544c","#4e4a43","#625d54","#46433d"],31);d.repeat.set(9,9),r(new ao(30,40).rotateX(-Math.PI/2).translate(0,-.22,0),new Xe({map:d,roughness:.42,metalness:.12,envMapIntensity:.7}),0)}let o=(...d)=>e.push(Ht(...d)),a=(d,x,m,g,v,S,y=16,b=d)=>e.push(To(d,b,x,y,m,g,v,S)),l="#6b4a2e",c="#7d5836",h="#2b2e34";for(let d of[-9.2,-3.1,3.1,9.2])o(.34,6.4,.34,d,2.98,-4.95,l);o(20,.36,.36,0,5.5,-4.95,c);for(let d of[-6.1,0,6.1])for(let x of[1,-1])o(.2,1.5,.2,d+x*2.55,5,-4.95,l,{ry:0});{let d=new Re(2.5,1.8).translate(0,3.35,-5.12),x=d.attributes.position,m=new Float32Array(12);for(let g=0;g<4;g++){let v=new Bt(x.getY(g)>3?"#5d7fb8":"#f0a45a");m.set([v.r,v.g,v.b],g*3)}d.setAttribute("color",new Ye(m,3)),n.push(d.toNonIndexed()),o(2.75,.14,.2,0,2.38,-5.02,"#d9ccb0"),o(2.75,.14,.2,0,4.3,-5.02,"#d9ccb0");for(let g of[-1.3,-.42,.42,1.3])o(.09,1.9,.14,g,3.35,-5.02,"#d9ccb0");o(2.6,.08,.12,0,3.45,-5.02,"#d9ccb0")}for(let d of[1,-1]){let x=d*6.1;o(4.3,.12,1,x,.86,-4.5,c);for(let m of[-2,2])for(let g of[-4.9,-4.1])o(.12,1.05,.12,x+m,.32,g,l);o(4.1,.08,.8,x,.18,-4.5,l),o(4.3,1.7,.07,x,2.35,-5.08,"#3a4a4c");for(let m=0;m<9;m++){let g=x-1.75+m*.44,v=.5+m*7%5*.12;o(.05,v,.05,g,2.75-v/2,-5,m%3?"#b9bec4":"#8a2f26"),o(.15+m%2*.09,.12,.05,g,2.75-v,-5,m%2?"#c9ced3":"#d0a040")}o(4,.07,.42,x,3.55,-4.9,c);for(let m=0;m<8;m++){let g=x-1.7+m*.48,v=["#b4532a","#1f6a6c","#d49a32","#d9ccb0","#7a2f3a"][(m+(d>0?0:2))%5];m%3===2?o(.34,.3,.3,g,3.74,-4.9,v):a(.12,.34,g,3.76,-4.9,v)}o(.95,.34,.55,x-d*1.1,1.1,-4.45,"#a5342a"),o(.5,.05,.08,x-d*1.1,1.31,-4.45,"#c9ced3"),a(.17,.42,x+d*.6,1.13,-4.5,"#d9ccb0"),a(.13,.3,x+d*1.1,1.07,-4.4,"#1f6a6c"),a(.1,.36,x+d*1.45,1.1,-4.6,"#d49a32")}o(1.1,1.15,.7,3.75,.42,-4.3,"#a5342a");for(let d=0;d<5;d++)o(.9,.04,.04,3.75,.05+d*.2,-3.94,"#d8dce0");a(.38,1.1,-3.7,.33,-4.3,"#2f6673",20);for(let d of[0,.35,.7])a(.4,.05,-3.7,d,-4.3,"#24505b",20);let u=(d,x,m,g=0)=>{let v=new fn(.36,.16,8,20);v.rotateX(g?0:Math.PI/2),v.translate(d,x,m),e.push(se(v,"#1c1d20")),g&&e.push(se(new en(.24,.24,.12,14).rotateX(Math.PI/2).translate(d,x,m),"#c9973a"))};for(let d=0;d<4;d++)u(-4.75,-.06+d*.31,-3.5),d<3&&u(-5.65,-.06+d*.31,-3.25),d<3&&u(5,-.06+d*.31,-3.4);u(5.95,.32,-3.6,1),u(-6.6,.32,-3.5,1);for(let d of[-6.1,-2.1,2.1,6.1])o(.03,1.6,.03,d,5.9,-3.4,h),e.push(se(new en(.1,.44,.34,20,1,!0).translate(d,4.98,-3.4),"#1f6a6c")),n.push(se(new nn(.15,12,8).translate(d,4.86,-3.4),"#fff0cf"));for(let d=0;d<26;d++){let x=-9+d*.72,m=5.05-Math.sin(d%6.5/6.5*Math.PI)*.34,g=new ee;g.setAttribute("position",new Mt([x-.24,m,-4.72,x,m-.5,-4.7,x+.24,m,-4.72],3)),g.setAttribute("normal",new Mt([0,0,1,0,0,1,0,0,1],3)),g.setAttribute("uv",new Mt([0,0,1,0,1,1],2)),e.push(se(g,["#c4472f","#ead9b0","#1f6a6c","#d49a32","#b3235f"][d%5]))}let f=d=>d.index?d.toNonIndexed():d;r(He(e.map(f)),new Xe({vertexColors:!0,roughness:.62,metalness:.12,side:Qe}));{let d=He(n.map(f).map(x=>(x.deleteAttribute("uv"),x)));r(d,new Ve({vertexColors:!0}),0)}let p=new ee;p.setAttribute("position",new Mt([-6.1,-2.1,2.1,6.1].flatMap(d=>[d,4.84,-3.3]),3)),t.add(new us(p,new hs({map:xs(2.4),color:"#ffb866",size:3.4,transparent:!0,blending:dn,depthWrite:!1,opacity:.7})));for(let d of[-4.4,4.4]){let x=new Ca("#ffcf98",15,11,1.8);x.position.set(d,4.2,-2.6),t.add(x)}return t}var Hh=class{constructor(t,e){this.max=t,this.n=0,this.i=0;let n=new ur;n.setAttribute("position",new Mt([-.5,-.5,0,.5,-.5,0,.5,.5,0,-.5,.5,0],3)),n.setIndex([0,1,2,0,2,3]),this.a=new Ci(new Float32Array(t*4),4),this.b=new Ci(new Float32Array(t*4),4),this.a.setUsage(go),this.b.setUsage(go),n.setAttribute("a",this.a),n.setAttribute("b",this.b),n.instanceCount=0,this.tx=hd(),this.m=new yn({transparent:!0,depthWrite:!1,uniforms:{m:{value:this.tx},l:{value:new Bt(e)}},vertexShader:"attribute vec4 a,b;varying vec2 u;varying vec4 c;void main(){u=position.xy+.5;float s=sin(b.x),k=cos(b.x);vec2 q=mat2(k,s,-s,k)*position.xy*a.w;vec4 p=viewMatrix*vec4(a.x,a.y+(b.z<1.5?a.w*.30:0.),a.z,1.);p.xy+=q;c=vec4(b.y,b.z,b.w,1.);gl_Position=projectionMatrix*p;}",fragmentShader:`uniform sampler2D m;uniform vec3 l;varying vec2 u;varying vec4 c;void main(){vec4 t=texture2D(m,u);vec3 k=c.y<.5?vec3(.93,.92,.90):c.y<1.5?vec3(.80,.62,.43):vec3(3.2,1.7,.5);float f=c.y>1.5?1.:t.r;gl_FragColor=vec4(k*f*(c.y>1.5?vec3(1.):l),t.a*c.x);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}),this.mesh=new le(n,this.m),this.mesh.frustumCulled=!1,this.mesh.renderOrder=5,this.p=[];for(let s=0;s<t;s++)this.p.push({t:9,L:1})}add(t,e,n,s,r,o,a,l,c,h,u){let f=this.p[this.i=(this.i+1)%this.max];Object.assign(f,{x:t,y:e,z:n,vx:s,vy:r,vz:o,s0:a,s1:l,L:c,al:h,kind:u,t:0,r:Math.random()*6.28,w:(Math.random()-.5)*1.6})}step(t,e){let n=this.a.array,s=this.b.array,r=0;for(let a of this.p){if(a.t>=a.L||(a.t+=t,a.t>=a.L))continue;let l=a.t/a.L,c=a.kind===2?.4:2.4;a.vx-=a.vx*c*t,a.vz-=a.vz*c*t,a.kind===2?a.vy-=14*t:a.vy-=a.vy*1.2*t,a.x+=a.vx*t,a.y+=a.vy*t,a.z+=a.vz*t,a.y<.04&&a.kind===2&&(a.y=.04,a.vy*=-.4),a.r+=a.w*t,a.d=(a.x-e.x)**2+(a.z-e.z)**2}let o=this.p.filter(a=>a.t<a.L);o.sort((a,l)=>l.d-a.d);for(let a of o){let l=a.t/a.L,c=r*4;n[c]=a.x,n[c+1]=a.y,n[c+2]=a.z,n[c+3]=a.s0+(a.s1-a.s0)*Math.sqrt(l),s[c]=a.r;let h=Math.min(1,Math.max(0,(Math.sqrt(a.d)-2.4)/4.6));s[c+1]=a.al*Math.min(1,l*9)*(1-l)*(a.kind===2?1:h),s[c+2]=a.kind,r++}this.mesh.geometry.instanceCount=r,this.a.needsUpdate=this.b.needsUpdate=!0}free(){this.mesh.geometry.dispose(),this.m.dispose(),this.tx.dispose()}},Xh=class{constructor(){this.v=0,this.m=new yn({transparent:!0,depthTest:!1,depthWrite:!1,blending:dn,uniforms:{t:{value:0},k:{value:0},a:{value:1.6}},vertexShader:"varying vec2 u;void main(){u=position.xy;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:"varying vec2 u;uniform float t,k,a;float h(float n){return fract(sin(n*91.7)*43758.5);}void main(){vec2 p=u*vec2(a,1.);p.y-=.06;float r=length(p),g=atan(p.y,p.x)*30.;float o=0.;for(int i=0;i<2;i++){float q=g*(1.+float(i)*.7),c=floor(q),f=fract(q)-.5;float n=h(c+float(i)*37.);float w=smoothstep(.5,.0,abs(f)*2.2);float s=fract(n*7.+t*(2.6+n*2.)-r*.75);o+=step(.62,n)*w*smoothstep(.0,.25,s)*smoothstep(.9,.3,s);}o*=smoothstep(.62,1.35,r)*k;gl_FragColor=vec4(vec3(.80,.90,1.)*o*.42,1.);}"}),this.mesh=new le(new Re(2,2),this.m),this.mesh.frustumCulled=!1,this.mesh.renderOrder=60,this.mesh.visible=!1}step(t,e,n,s){this.v+=(+e-this.v)*Math.min(1,t*(e?9:4)),this.mesh.visible=this.v>.02;let r=this.m.uniforms;r.t.value=n,r.k.value=this.v,r.a.value=s}},Wh=class{constructor(t){this.max=t,this.i=0;let e=new ee;this.p=new Ye(new Float32Array(t*12),3),this.c=new Ye(new Float32Array(t*16),4),this.p.setUsage(go),this.c.setUsage(go),e.setAttribute("position",this.p),e.setAttribute("color",this.c);let n=new Uint32Array(t*6);for(let s=0;s<t;s++)n.set([s*4,s*4+1,s*4+2,s*4+1,s*4+3,s*4+2],s*6);e.setIndex(new Ye(n,1)),this.m=new Ve({vertexColors:!0,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4,side:2}),this.mesh=new le(e,this.m),this.mesh.frustumCulled=!1,this.mesh.renderOrder=1,this.w=new Map}lay(t,e,n,s,r,o,a){let l=this.w.get(t);if(a<=0){l&&(l.on=!1);return}if(l||(l={},this.w.set(t,l)),!l.on){Object.assign(l,{on:!0,x:e,y:n,z:s,nx:r,nz:o,al:0});return}let c=(e-l.x)**2+(s-l.z)**2;if(c<.2)return;{let d=1/Math.sqrt(c);r=(s-l.z)*d,o=-(e-l.x)*d,l.al||(l.nx=r,l.nz=o)}let h=.13,u=this.i,f=this.p.array,p=this.c.array;this.i=(u+1)%this.max,f.set([l.x+l.nx*h,l.y,l.z+l.nz*h,l.x-l.nx*h,l.y,l.z-l.nz*h,e+r*h,n,s+o*h,e-r*h,n,s-o*h],u*12);for(let d=0;d<4;d++)p.set([.025,.022,.02,d<2?l.al:a],u*16+d*4);Object.assign(l,{x:e,y:n,z:s,nx:r,nz:o,al:a}),this.p.clearUpdateRanges?.(),this.p.needsUpdate=this.c.needsUpdate=!0}free(){this.mesh.geometry.dispose(),this.m.dispose()}},Md,Vh;function k0(i){Md??(Md=xs(1.6)),Vh??(Vh=(()=>{let r=new gi(.115,1,10,1,!0);return r.rotateX(-Math.PI/2),r.translate(0,0,-.5),r})());let t=new je,e=new Ve({color:"#3f8dff",transparent:!0,opacity:.75,blending:dn,depthWrite:!1,side:2}),n=new Ve({color:"#cfe6ff",transparent:!0,opacity:.95,blending:dn,depthWrite:!1,side:2});for(let r of[.34,-.34]){let o=new le(Vh,e),a=new le(Vh,n);a.scale.set(.55,.55,.55),o.position.set(r,.3,-i/2),a.position.copy(o.position),t.add(o,a)}let s=new ca(new io({map:Md,color:"#5a9dff",blending:dn,transparent:!0,depthWrite:!1,opacity:.6}));return s.position.set(0,.35,-i/2-.3),s.scale.set(2.4,1.6,1),t.add(s),t.visible=!1,t}var bd;function G0(i,t,e){bd??(bd=new Ve({map:xs(2.2),color:"#ff2a14",transparent:!0,blending:dn,depthWrite:!1,opacity:.8,side:2}));let n=[],s=[],r=[];(i?[i,-i]:[.45,-.45,0]).forEach((c,h)=>{let u=i?.42:.5;for(let[p,d]of[[-1,-1],[1,-1],[1,1],[-1,1]])n.push(c+p*u,t+d*u*.8,-e/2-.12),s.push(p*.5+.5,d*.5+.5);let f=h*4;r.push(f,f+2,f+1,f,f+3,f+2)});let a=new ee;a.setAttribute("position",new Mt(n,3)),a.setAttribute("uv",new Mt(s,2)),a.setIndex(r);let l=new le(a,bd);return l.renderOrder=4,l}function V0(){let i=document.createElement("canvas");i.width=i.height=64;let t=i.getContext("2d"),e=t.createRadialGradient(32,32,6,32,32,31);e.addColorStop(0,"rgba(0,0,0,.62)"),e.addColorStop(.6,"rgba(0,0,0,.36)"),e.addColorStop(1,"rgba(0,0,0,0)"),t.fillStyle=e,t.fillRect(0,0,64,64);let n=new Ve({map:new Ri(i),transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-5});return()=>{let s=new le(new Re(2.5,4.4).rotateX(-Math.PI/2),n);return s.position.y=.03,s.renderOrder=2,s}}function H0(){let i=document.createElement("canvas");i.width=128,i.height=256;let t=i.getContext("2d"),e=t.createImageData(128,256);for(let n=0;n<256;n++)for(let s=0;s<128;s++){let r=(255-n)/255,o=(s-64)/64,a=0;for(let c of[-.16,.16]){let h=.1+r*.62,u=(o-c*(1-r*.2))/h;a+=Math.exp(-u*u*2.6)}a*=Math.pow(1-r,.9)*Math.min(1,r*9)*.62;let l=(n*128+s)*4;e.data[l]=e.data[l+1]=e.data[l+2]=255,e.data[l+3]=Math.min(255,a*255)}return t.putImageData(e,0,0),new Ve({map:new Ri(i),color:"#ffdfa6",transparent:!0,opacity:.5,blending:dn,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-6})}function X0(i){let t=new Re(11,18).rotateX(-Math.PI/2).rotateY(Math.PI).translate(0,.05,10.2),e=t.attributes.uv,n=new le(t,i);return n.renderOrder=3,n}function W0(i){let t=new je,e=new Xe({color:"#25282e",roughness:.5,metalness:.4}),n=new Ve({color:"#ffb43c"}),s=new Ve({color:"#ffb43c",transparent:!0,opacity:.13,depthWrite:!1,side:2,blending:dn});for(let l of[1,-1]){let c=new le(new Je(.7,5.2,.7),e);c.position.set(l*i,2.6,0);let h=new le(new Je(.12,4.6,.76),n);h.position.set(l*(i-.32),2.5,0),t.add(c,h)}let r=new le(new Je(i*2+.7,.7,.7),e);r.position.y=5.4;let o=new le(new Je(i*2-.6,.12,.78),n);o.position.y=5.02;let a=new le(new Re(i*2-.8,5),s);return a.position.y=2.5,t.add(r,o,a),t.userData.L=n,t.userData.S=s,t}function Sd(i){let t=new je,e=new Xe({vertexColors:!0,roughness:.7});for(let c of[1,-1])for(let h=0;h<3;h++){let u=new le(i,e);u.position.set(c*(5.4+h*.1),0,(h-1)*1.1),u.castShadow=!0,t.add(u)}let n=document.createElement("canvas");n.width=256,n.height=128;let s=n.getContext("2d");s.strokeStyle="#fff",s.lineWidth=16;for(let c=0;c<3;c++)s.beginPath(),s.moveTo(40,96-c*0+0-c*30+20),s.lineTo(128,60-c*30+20),s.lineTo(216,96-c*30+20),s.stroke();let r=new Ve({map:new Ri(n),color:"#ffc14a",transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-6,side:2}),o=new le(new Re(9.6,4.8).rotateX(-Math.PI/2).rotateY(Math.PI),r);o.position.y=.05,o.renderOrder=2;let a=new Ve({color:"#ffc14a",transparent:!0,opacity:.16,depthWrite:!1,side:2,blending:dn}),l=new le(new Re(10.4,2.6),a);return l.position.y=1.3,t.add(o,l),t.userData={m:r,wm:a},t}function q0(){let i=new Ii;i.moveTo(0,.62),i.lineTo(.46,-.3),i.lineTo(0,-.08),i.lineTo(-.46,-.3);let t=new lr(i,{depth:.12,bevelEnabled:!0,bevelSize:.03,bevelThickness:.03,bevelSegments:1}).rotateX(Math.PI/2);return new le(t,new Xe({color:"#e9ae3f",roughness:.35,metalness:.4,emissive:"#7a5210"}))}var qh=class{constructor(t){this.n=t;let e=new Re(.13,.19);this.mesh=new Es(e,new Ve({side:2,toneMapped:!1}),t),this.mesh.frustumCulled=!1,this.mesh.visible=!1;let n=["#e3b255","#b3235f","#1f7f80","#ece6d6","#c4472f","#3f7fc0"].map(s=>new Bt(s));this.p=[];for(let s=0;s<t;s++)this.mesh.setColorAt(s,n[s%6]),this.p.push({t:9});this.o=new un}burst(t,e,n,s,r,o){this.mesh.visible=!0;for(let a=0;a<this.n;a++){let l=a%2?1:-1,c=Math.random;Object.assign(this.p[a],{t:-c()*.5,x:t+r*o*l,y:e+1.2,z:n-s*o*l,vx:-r*l*(2+c()*6)+s*(c()*7+2),vy:6+c()*7,vz:s*l*(2+c()*6)+r*(c()*7+2),a:c()*6,b:c()*6,s:.8+c()*.6,k:2+c()*5})}}step(t){if(!this.mesh.visible)return;let e=this.o,n=0;this.p.forEach((s,r)=>{s.t+=t,s.t<0||s.t>6?e.scale.setScalar(0):(n++,s.vx*=1-1.1*t,s.vz*=1-1.1*t,s.vy=Math.max(s.vy-9*t,-1.5),s.x+=(s.vx+Math.sin(s.t*3+s.a)*.6)*t,s.y+=s.vy*t,s.z+=(s.vz+Math.cos(s.t*2.4+s.b)*.6)*t,e.position.set(s.x,s.y,s.z),e.rotation.set(s.a+s.t*s.k,s.b+s.t*s.k*.7,0),e.scale.setScalar(s.s*Math.min(1,(6-s.t)*2))),e.updateMatrix(),this.mesh.setMatrixAt(r,e.matrix)}),this.mesh.instanceMatrix.needsUpdate=!0,!n&&this.p.every(s=>s.t>6)&&(this.mesh.visible=!1)}};var Yh=class{constructor(){this.on=!1}start(){if(!this.c){let t=window.AudioContext||window.webkitAudioContext;if(!t)return!1;let e=this.c=new t,n=(h,u)=>{let f=e.createGain();return f.gain.value=h,f.connect(u),f},s=e.createDynamicsCompressor();s.connect(e.destination),this.m=n(0,s),this.ef=e.createBiquadFilter(),this.ef.type="lowpass",this.ef.Q.value=1.1,this.eg=n(0,this.m);let r=e.createWaveShaper(),o=new Float32Array(257);for(let h=0;h<257;h++){let u=h/128-1;o[h]=Math.tanh(u*2.4)}r.curve=o,this.ef.connect(r),r.connect(this.eg),this.o=[["sawtooth",1,.34],["square",.5,.26],["sawtooth",1.503,.12],["triangle",.25,.42]].map(([h,u,f])=>{let p=e.createOscillator();return p.type=h,p.connect(n(f,this.ef)),p.start(),[p,u]});let a=e.createBuffer(1,e.sampleRate*2,e.sampleRate),l=a.getChannelData(0);for(let h=0;h<l.length;h++)l[h]=Math.random()*2-1;this.nb=a;let c=(h,u,f,p)=>{let d=e.createBufferSource();d.buffer=a,d.loop=!0;let x=e.createBiquadFilter();x.type=h,x.frequency.value=u,x.Q.value=f;let m=n(0,p);return d.connect(x),x.connect(m),d.start(0,Math.random()),[x,m]};this.ty=c("bandpass",1050,5,this.m),this.ty2=c("bandpass",640,3,this.m),this.wi=c("lowpass",520,.4,this.m),this.bo=c("bandpass",420,.8,this.m),this.gr=c("lowpass",260,.7,this.m)}return this.c.resume(),this.on=!0,this.m.gain.setTargetAtTime(.55,this.c.currentTime,.08),!0}stop(){this.on=!1,this.c&&this.m.gain.setTargetAtTime(0,this.c.currentTime,.05)}hush(t){this.c&&this.on&&this.m.gain.setTargetAtTime(t?0:.55,this.c.currentTime,.08)}drive(t){if(!this.on)return;let e=this.c.currentTime,n=(u,f,p=.05)=>u.setTargetAtTime(f,e,p),s=Math.abs(t.v),r=s<8?0:s<15?1:s<22?2:3,o=[0,6.5,12.5,18.5][r],a=[9,16.5,23.5,38][r],l=t.rev!==void 0?t.rev:Math.min(1.1,(s-o)/(a-o)*.72+.3+(t.slide?.1:0)+(t.burn?.12:0)),c=48+l*118;for(let[u,f]of this.o)n(u.frequency,c*f*2*.5+0,.035);n(this.ef.frequency,260+l*1500+(t.burn?900:0)),n(this.eg.gain,t.off?0:.15+.11*t.gas*l,.06);let h=t.air||t.dirt?0:Math.min(1,Math.max(0,Math.abs(t.b)-.12)/.5)*Math.min(1,s/14);n(this.ty[1].gain,h*.34),n(this.ty[0].frequency,900+Math.abs(t.b)*520+s*7),n(this.ty2[1].gain,h*.26),n(this.wi[1].gain,Math.min(.16,(s/36)**2*.16)),n(this.bo[1].gain,t.burn?.34:0,.06),n(this.bo[0].frequency,t.burn?900:380,.25),n(this.gr[1].gain,t.dirt?Math.min(.5,s/30):0)}quiet(){this.on&&this.drive({v:0,b:0,gas:0,off:1})}tone(t,e=.16,n="triangle",s=.3,r){if(!this.on)return;let o=this.c,a=o.createOscillator(),l=o.createGain(),c=o.currentTime;a.type=n,a.frequency.setValueAtTime(t,c),r&&a.frequency.exponentialRampToValueAtTime(r,c+e),l.gain.setValueAtTime(0,c),l.gain.linearRampToValueAtTime(s,c+.01),l.gain.exponentialRampToValueAtTime(.001,c+e),a.connect(l),l.connect(this.m),a.start(),a.stop(c+e+.02)}hit(t){if(!this.on)return;let e=this.c,n=e.createBufferSource(),s=e.createBiquadFilter(),r=e.createGain(),o=e.currentTime;n.buffer=this.nb,s.type="lowpass",s.frequency.value=700+t*500,r.gain.setValueAtTime(Math.min(.8,.2+t*.6),o),r.gain.exponentialRampToValueAtTime(.001,o+.26),n.connect(s),s.connect(r),r.connect(this.m),n.start(0,Math.random()),n.stop(o+.3),this.tone(120,.18,"sine",.5*t,48)}chord(t,e=.09){t.forEach((n,s)=>setTimeout(()=>this.tone(n,.34,"triangle",.26),s*e*1e3))}};var qt=(i,t=document)=>t.querySelector(i),Ys=(i,t=document)=>[...t.querySelectorAll(i)],vi=window.el,cl=window.store,Ed={race:["מירוץ","שבעה יריבים, שלוש הקפות"],gates:["השער האחרון","מי שעובר אחרון בשער, יוצא"],time:["נגד השעון","חמש הקפות מול הצל שלכם"],skill:["מסלול מיומנות","להחליק דרך השערים, 75 שניות"],park:["חניון החלקות","בלי שעון ובלי יריבים"]},eu=["זהב","כסף","ארד"],Y0=[110,70,40],Xs=[[60,"p",3],[140,"w",3],[230,"c",3],[330,"p",5],[430,"w",2],[550,"c",4],[690,"p",6],[840,"c",5],[1e3,"w",4],[1170,"p",7],[1360,"c",6],[1570,"p",8],[1800,"p",9],[2050,"c",7],[2350,"p",10],[2700,"w",5],[3e3,"p",11]],ab={p:[0,1,2,4],w:[0,1],c:[0,1,2]},lb={pts:0,car:0,paint:0,wheel:1,mode:"race",track:"town",level:0,best:{},med:{},wins:0,races:0,help:!0,q:null,left:!1,tip:0},xt=Object.assign({},lb,cl.get("drift",{})),ys=()=>{xt.t=Date.now(),cl.set("drift",xt)},Dd=()=>{let i=cl.get("drift",null);i&&(i.t||0)>(xt.t||0)&&Qt==="home"&&(Object.assign(xt,i),ll(),ln(Js),uu())},Hn=window.Shell,cn=!!window.DRIFT_MANUAL,cb=i=>{let t=cl.get("drift.g."+i,null);return t&&(t.g||t)},Zh=(i,t)=>ab[i].includes(t)||Xs.some(e=>e[1]===i&&e[2]===t&&xt.pts>=e[0]),Jh=(i,t)=>(Xs.find(e=>e[1]===i&&e[2]===t)||[0])[0],nu=i=>i[1]==="c"?"המכונית "+Di[i[2]].name:i[1]==="p"?"צבע "+wo[i[2]][0]:"גלגלי "+Uh[i[2]],jn=i=>{if(!i)return"";let t=Math.floor(i/60),e=i-t*60;return t+":"+(e<10?"0":"")+e.toFixed(2)},Qn=i=>Math.round(i).toLocaleString("he-IL"),Te=qt("#dr"),wr=qt("#dr-cv"),ti=matchMedia("(prefers-reduced-motion:reduce)"),il=matchMedia("(pointer:coarse)"),ze=new Yh,Le=null,Ie=null,iu="",pe,Ft,hi,J=null,Qt="home",Ms=0,Oe=[],_n,ci,ig,sg,yi,Zs,Ws,qs,vs,sl,Cd=!1,Eo=!1,Gs=0,Po=0;var Rd=[2,1.5,1.2,.95,.75],Vs=0,Lo=!0,wn=1,Co=0,Ka=0,br=0,$a=0,Ro=60,hb=new k,ts=0,Z0=0,Hs=null,$h=0,ub=!1,ns,Zt=null,Sr=0,Oi={a:null,i:0,acc:0,fin:-1};function Nd(){if(Le)return!0;let i=null;try{i=wr.getContext("webgl2",{antialias:!0,powerPreference:"high-performance",alpha:!1})}catch{}if(!i||window.DRIFT_NOGL)return!1;try{Le=new wh({canvas:wr,context:i,antialias:!0})}catch{return!1}Le.toneMapping=Ia,Le.shadowMap.type=fr;let t=navigator.hardwareConcurrency||4,e=navigator.deviceMemory||4;return wn=xt.q!==null&&xt.q!==void 0?xt.q:il.matches?t<=4||e<=2?0:1:t>=8?2:1,Vs=wn===0?2:il.matches?1:0,Le.shadowMap.enabled=wn>0,Lo=wn>0,wr.addEventListener("webglcontextlost",n=>{n.preventDefault(),cancelAnimationFrame(Ms),Ms=0,ln("nogl")}),pe=new rr,Ft=new Rn(60,1,.25,1700),hi=w0(wn>1),ig=V0(),sg=H0(),sl=new Xh,ns=new qh(wn?170:90),pe.add(sl.mesh,ns.mesh),Uo(),!0}function Uo(){if(!Le)return;let i=Te.clientWidth,t=Te.clientHeight,e=Math.min(window.devicePixelRatio||1,Rd[Vs]);Le.setPixelRatio(e),Le.setSize(i,t,!1),Ft.aspect=i/t,Ft.updateProjectionMatrix()}new ResizeObserver(()=>{Uo(),Le&&!Ms&&!cn&&(Qt==="garage"||J&&Qt!=="home")&&Bo(performance.now(),!0)}).observe(Te);var ja=()=>new Promise(i=>setTimeout(i,30));async function rg(i){if(iu===i&&Ie)return;await ja(),Ie&&(pe.remove(Ie.G),Ie.free(),Ie=null),_n&&(pe.remove(_n.mesh),_n.free(),pe.remove(ci.mesh),ci.free()),Ie=N0(i,Xa(i),Le,wn),iu=i,pe.add(Ie.G),pe.environment=Ie.env,pe.environmentIntensity=Ie.K.env,pe.fog=Ie.fog,Le.toneMappingExposure=Ie.K.exp,Ie.sun.castShadow=Lo;let t=!!Ie.K.night;hi.gf.emissiveIntensity=t?2.4:.3,hi.trim.envMapIntensity=hi.wheel.envMapIntensity=t?1.5:1,_n=new Hh([110,240,380][wn],t?"#8391b4":i==="park"?"#f3dccb":"#ffffff"),ci=new Wh([700,1400,2200][wn]),pe.add(_n.mesh,ci.mesh),Sb(i)}function Ud(){for(let i of Oe)pe.remove(i.g),i.g.userData.mp.dispose(),i.g.userData.m2.dispose(),i.g.userData.gr.dispose(),i.g.userData.mn?.dispose();Oe=[];for(let i of[vs,yi,Zs,Ws,qs])i&&pe.remove(i);vs=yi=Zs=Ws=qs=null}function fb(i,t,e,n){let s=Za(i.spec.id,t,e,hi,wn>0,n,i.no),r=k0(s.userData.len);s.userData.body.add(r);let o=ig();if(o.visible=!0,wn>0&&o.scale.setScalar(.82),s.add(o),Ie.K.night){s.add(X0(sg));let l=s.userData.tail;s.userData.body.add(G0(l[1],l[2],s.userData.len))}pe.add(s);let a={c:i,g:s,fl:r,x:i.x,y:i.y,z:i.z,th:i.th,roll:0,pit:0,sus:0,sv:0,spin:0,st:0,pv:0,px:i.x,py:i.y,pz:i.z,pth:i.th,em:0};return Oe.push(a),a}var db=[4,3,7,1,6,9,5,8,2,10],pb=[24,11,38,2,56,19,41],mb={town:"drift_t1.jpg",canyon:"drift_t2.jpg",sea:"drift_t3.jpg",park:"drift_t4.jpg"};async function og(i){if(!Nd()){ln("nogl");return}ze.quiet(),Qt="wait";let t=i.mode==="skill"||i.mode==="park",e=t?"park":i.track,n;if(cn){await J0(i),Qt="play";return}Cd=!0;let s=new Promise(o=>n=o),r=Hn.scene(async()=>{ti.matches&&eg(!0);try{await J0(i)}finally{eg(!1),n()}Qt="play",rl()},{title:t?"רחבת הנמל":vr.find(o=>o.id===e).name,sub:Ed[i.mode][0],pic:mb[e]});await s,await r,Cd=!1,Po=0}async function J0(i){Zt=null,Sr=0,Oi.i=0,Oi.acc=0,Oi.fin=-1,Ft.clearViewOffset(),ns.mesh.visible=!1,Te.classList.remove("fin","tv"),Object.assign(xt,{mode:i.mode,track:i.mode==="skill"||i.mode==="park"?xt.track:i.track,level:i.level}),ys();let t=i.mode==="skill"||i.mode==="park"?"park":i.track;mg(!0),await rg(t),ln("play"),Ud(),ci.i=0,ci.c.array.fill(0),ci.c.needsUpdate=!0,ci.w.clear(),J=new Ph({mode:i.mode,track:t,level:i.level,car:xt.car,help:xt.help,seed:Math.random()*1e9|0,best:xt.best[t]||0,ghost:cb(t)}),J.level=i.level,J.count>0&&!cn&&(J.count=3.5);let e=0,n=db.filter(r=>r!==xt.paint);for(let r of J.cars)r.no=r.me?null:pb[e],fb(r,r.me?xt.paint:n[e%n.length],r.me?xt.wheel:(e*2+1)%5,!r.me&&wn<2),r.me||e++;if(J.mode==="time"&&(vs=xb(),vs.visible=!1,pe.add(vs)),J.mode==="gates"&&(yi=W0(J.T.lim+.6),pe.add(yi),ag()),J.mode==="skill"){let r=gb();Zs=Sd(r),Ws=Sd(r),Ws.userData.m.opacity=.28,Ws.userData.wm.opacity=.05,qs=q0(),pe.add(Zs,Ws,qs),lg()}let s=J.me;$a=s.th,br=s.y,hb.set(s.x-Math.sin(s.th)*8,s.y+4,s.z-Math.cos(s.th)*8),ts=0,Ro=60,bb(),Ie.update(0,Ft,s.x,s.y,s.z),Do(0,1),lu(0,!0),Le.compile(pe,Ft),Le.render(pe,Ft),await ja(),Gs=0,Po=0,Co=0,Ka=0,ub=!1,tn.reset(),Te.dataset.mode=J.mode,Rb()}var wd=null;function gb(){if(wd)return wd;let i=new gi(.17,.62,12).translate(0,.34,0).toNonIndexed(),t=i.attributes.position.count,e=new Float32Array(t*3),n=i.attributes.position;for(let s=0;s<t;s++){let r=n.getY(s)>.26&&n.getY(s)<.46;e.set(r?[.9,.85,.75]:[.7,.13,.03],s*3)}return i.setAttribute("color",new Ye(e,3)),wd=i}function xb(){let i=Za(Di[xt.car].id,xt.paint,xt.wheel,hi,!1,!0),t=new Ve({color:"#ffe2a0",transparent:!0,opacity:.26,depthWrite:!1});return i.traverse(e=>{e.isMesh&&(e.material=t,e.castShadow=!1)}),i}function ag(){let i=J.T,t=(J.next%i.len+i.len)%i.len,e=Math.floor(t/i.ds)%i.n;yi.position.set(i.x[e],i.y[e],i.z[e]),yi.rotation.y=Math.atan2(i.tx[e],i.tz[e])}function lg(){for(let[i,t]of[[Zs,0],[Ws,1]]){let e=Ni[(J.gi+t)%Ni.length];i.position.set(e[0],0,e[1]),i.rotation.y=e[2]}}function rl(){Ms||(Po=0,Ms=requestAnimationFrame(Bo))}function Oo(){cancelAnimationFrame(Ms),Ms=0}function Bo(i,t){t||(Ms=requestAnimationFrame(Bo));let e=Po?Math.min(.1,(i-Po)/1e3):1/60;if(Po=i,Qt==="garage"){Pb(e);return}if(!(!J||!Ie)){if(!Cd&&(Qt==="play"||Qt==="end")){Gs+=e;let n=0,s=tn.read();for(Zt&&(J.over||J.mode!=="race"&&J.mode!=="gates")&&(Gs=0);Gs>=zn&&n<14;){for(let o of Oe)o.px=o.c.x,o.py=o.c.y,o.pz=o.c.z,o.pth=o.c.th;if(J.step(s),Gs-=zn,n++,fg(),Zt||(au(zn),cg(zn)),!J)return}n>=14&&(Gs=0),Zt&&vb(e)}ns.step(Qt==="pause"?0:e),Do(e,Zt?1:ce(Gs/zn,0,1)),lu(e),_n.step(Qt==="pause"?0:e,Ft.position),sl.step(e,Zt||Qt!=="play"||ti.matches?0:J.me.burn?1:J.me.slip?.42:0,i/1e3,Ft.aspect),Ie.update(i/1e3,Ft,J.me.x,J.me.y,J.me.z),Le.render(pe,Ft),t||(Bd(e),Ab(),ug(e))}}function _b(i){for(let t=0;t<i&&J;t++){for(let e of Oe)e.px=e.c.x,e.py=e.c.y,e.pz=e.c.z,e.pth=e.c.th;J.step(tn.read()),fg(),Zt||cg(zn),t%4===0&&J&&(au(zn*4),Do(zn*4,1),lu(zn*4),_n.step(zn*4,Ft.position))}}function Do(i,t){let e=Ie.K.night;for(let n of Oe){let s=n.rc||n.c,r=n.g.userData;if(n.g.visible=!s.out,s.out)continue;let o=n.px+(s.x-n.px)*t,a=n.py+(s.y-n.py)*t,l=n.pz+(s.z-n.pz)*t,c=n.pth+Me(s.th-n.pth)*t;n.x=o,n.y=a,n.z=l,n.th=c;let h=s.v,u=i?(h-n.pv)/i:0;n.pv=h;let f=ce((s.w||0)*h,-24,24),p=i?1-Math.exp(-i*9):1;n.roll+=(ce(f*.0062+s.b*.05,-.17,.17)-n.roll)*p,n.pit+=(ce(-u*.0045,-.06,.07)-n.pit)*p;let d=s.L.tx!==void 0&&!J.T.open?Me(c-Math.atan2(s.L.tx,s.L.tz)):0,x=J.T.open?0:s.L.sl,m=s.air>.1;n.sp=(n.sp||0)+((m?-0:-Math.atan(x*Math.cos(d)))-(n.sp||0))*(i?1-Math.exp(-i*(m?1.5:14)):1);let g=m?0:Math.atan(x*Math.sin(d));s.ev.includes("land")&&(n.sv-=1.8),n.sv+=(-n.sus*160-n.sv*14)*i,n.sus=ce(n.sus+n.sv*i,-.12,.1),s.off&&h>5&&(n.sus+=(Math.random()-.5)*.012),!s.me&&(o-Ft.position.x)**2+(a+1-Ft.position.y)**2+(l-Ft.position.z)**2<14&&(n.g.visible=!1),n.g.position.set(o,a,l),n.g.rotation.set(n.sp,c,-g,"YXZ"),r.body.rotation.set(n.pit,0,n.roll,"YXZ"),r.body.position.y=n.sus-.03+(J.count>0?Math.sin(performance.now()*.05+o)*.004:0);let v=ce((s.dir?-s.b*.85:0)+s.st*(s.dir?.22:.42),-.62,.62);n.st+=(v-n.st)*p,n.spin+=h*i/.345;for(let y=0;y<4;y++){let b=r.w[y];y<2&&(b.st.rotation.y=n.st),b.sp.rotation.x=(n.spin+(y>1&&s.dir?n.spin*.25:0))%6.283,b.st.position.y=.345-r.body.position.y*0+(y%2?-1:1)*n.roll*-.12}if(n.fl.visible=s.burn,s.burn){let y=.75+Math.random()*.6;n.fl.scale.set(1,1,1);for(let b=0;b<4;b++)n.fl.children[b].scale.z=(b%2?.55:1.05)*y}let S=(s.me?tn.brake||tn.lift:s.D?.inp.brake)||s.v<1;r.gr.emissiveIntensity=S?e?4.6:2.8:e?2.4:.8,e&&(hi.gf.emissiveIntensity=2.4)}if(vs){let n=Zt?null:J.ghostAt(J.lapT);vs.visible=!!n,n&&(vs.position.set(n.x,n.y,n.z),vs.rotation.y=n.th)}if(Zt&&qs&&(qs.visible=Zs.visible=Ws.visible=!1),Zs&&!Zt){let n=.75+.25*Math.sin(performance.now()*.006);Zs.userData.m.opacity=.55+.4*n;let s=Ni[J.gi%Ni.length],r=J.me;qs.position.set(Oe[0].x,2.55,Oe[0].z),qs.rotation.y=Math.atan2(s[0]-r.x,s[1]-r.z)}if(yi){let n=.5+.5*Math.sin(performance.now()*.007);yi.userData.S.opacity=.07+.1*n}}function au(i){let t=J.T;for(let e of Oe){let n=e.rc||e.c;if(n.out)continue;let s=n.x-Ft.position.x,r=n.z-Ft.position.z;if(s*s+r*r>(n.me?1e9:4200))continue;let a=Math.sin(n.th),l=Math.cos(n.th),c=Math.abs(n.b),h=n.air>.08?0:ce((c-.1)/.45,0,1)*ce(n.v/12,0,1);for(let u of[1,-1]){let f=n.x+l*.78*u-a*1,p=n.z-a*.78*u-l*1,d=n.y;if(!t.open&&!n.off&&n.L.sl&&(d=n.y-n.L.sl*1*Math.cos(Me(n.th-Math.atan2(n.L.tx,n.L.tz)))),ci.lay(n.grid!==void 0?n.grid*4+u:"m"+u,f,d+.028,p,l,-a,n.off?0:h>.05?.12+h*.38:tn.brake&&n.me&&n.v>8?.3:0),e.em+=i*(h*(n.me?100:20)+(n.off&&n.v>5?14:0))*.5,n.me&&c>.62&&n.v>13&&!n.off&&Math.random()<i*26&&_n.add(f,n.y+.08,p,n.vx*.35-a*2+(Math.random()-.5)*3,1.2+Math.random()*2,n.vz*.35-l*2+(Math.random()-.5)*3,.06,.02,.35+Math.random()*.35,1,2),e.em>1&&n.v>3){e.em-=1;let x=n.off?1:0,m=.8+h;_n.add(f,n.y+.22,p,n.vx*.22+(Math.random()-.5)*1.4+l*u*.5,.5+Math.random()*.8,n.vz*.22+(Math.random()-.5)*1.4-a*u*.5,.55,(x?2.4:3+Math.random()*1.8)*(.7+m*.3),.95+Math.random()*.8,x?.42:n.me?.4+h*.42:.26+h*.3,x)}}for(let u of n.ev){if(u==="wall"){let f=n.L.d>0?1:-1;for(let p=0;p<(n.me?16:6);p++)_n.add(n.x+(t.open?0:n.L.tz*f*1.1),n.y+.4,n.z-(t.open?0:n.L.tx*f*1.1),n.vx*.4+(Math.random()-.5)*7,1+Math.random()*3.6,n.vz*.4+(Math.random()-.5)*7,.09,.03,.4+Math.random()*.4,1,2);n.me&&(ts=Math.min(.5,(n.hitV||4)*.028),ze.hit((n.hitV||4)/18))}if(u==="land"){for(let f=0;f<8;f++)_n.add(n.x+(Math.random()-.5)*2,n.y+.1,n.z+(Math.random()-.5)*2,(Math.random()-.5)*5,.6,(Math.random()-.5)*5,.5,2,.6,.3,iu==="canyon"?1:0);n.me&&(ts=.16,ze.hit(.35))}n.me&&u==="out"&&(_s("יציאה נקייה"),ze.tone(420,.16,"triangle",.16,640))}}}var Xn={i:0,s:0,d:0,tx:0,tz:1,y:0,sl:0},Ad=new k,Td=new k,ol=1/30,No=450,Qa=11;function cg(i){if(J.count>0||!J)return;let t=Oi;if(t.acc+=i,t.acc<ol-1e-6)return;t.acc-=ol;let e=Oe.length*Qa;(!t.a||t.a.length!==No*e)&&(t.a=new Float32Array(No*e));let n=t.i%No*e;for(let s of Oe){let r=s.c;t.a.set([r.x,r.y,r.z,r.th,r.v,r.b,r.w||0,r.st,r.dir,(r.burn?1:0)+(r.out?2:0)+(r.off?4:0),r.air],n),n+=Qa}t.i++}function Ar(i){let t=Oi,e=Oe.length*Qa,n=Zt.a+i/ol,s=Math.min(Zt.b-1,Math.floor(n)),r=ce(n-s,0,1),o=s%No*e,a=Math.min(s+1,Zt.b-1)%No*e;Oe.forEach((l,c)=>{let h=l.rc||(l.rc={me:l.c.me,grid:l.c.grid,ev:[],L:{i:-1,s:0,d:0,tx:0,tz:1,y:0,sl:0}}),u=o+c*Qa,f=a+c*Qa,p=x=>t.a[u+x]+(t.a[f+x]-t.a[u+x])*r;Math.hypot(p(0)-h.x,p(2)-h.z)<9||(h.L.i=-1),h.x=p(0),h.y=p(1),h.z=p(2),h.th=t.a[u+3]+Me(t.a[f+3]-t.a[u+3])*r,h.v=p(4),h.b=p(5),h.w=p(6),h.st=p(7),h.dir=t.a[u+8];let d=t.a[u+9];h.burn=!!(d&1),h.out=!!(d&2),h.off=d&4?1:0,h.air=p(10),h.vx=Math.sin(h.th-h.b)*h.v,h.vz=Math.cos(h.th-h.b)*h.v,J.T.open||ji(J.T,h.x,h.z,h.L.i,h.L),l.px=h.x,l.py=h.y,l.pz=h.z,l.pth=h.th})}function su(){let i=Oi;if(!J||i.fin<0||i.i<60||!Oe.length)return!1;let t=J.me.out;Zt={a:Math.max(0,i.i-No+1,i.fin-300),b:t?i.fin:i.i,t:0,cut:0},Zt.d=(Zt.b-Zt.a-1)*ol,Zt.f=(i.fin-Zt.a)*ol;for(let o of Oe)o.rc=null;let e=J.T,n=Zt.d,s=n>9?[0,.24,.42,.66,.8,1]:[0,.45,1],r=n>9?["road","front","crane","side","line"]:["road","line"];Zt.s=r.map((o,a)=>({k:o,a:s[a]*n,b:s[a+1]*n}));for(let o of Zt.s){let a=o.k==="line"?Math.min(n,Zt.f+.35):o.a+(o.b-o.a)*.62;Ar(a);let l=Oe.find(c=>c.c.me).rc;if(e.open){let c=l.th+1.5;o.p=[l.x+Math.sin(c)*7.5,o.k==="crane"?6:1.5,l.z+Math.cos(c)*7.5];let h=Math.hypot(o.p[0]/(e.w-3),o.p[2]/(e.h-3));h>1&&(o.p[0]/=h,o.p[2]/=h)}else{let c=(l.L.i+(o.k==="line"?3:2))%e.n,h=e.k[c],u=Math.abs(h)>.008?-Math.sign(h):1,f=o.k==="crane"&&c>9&&c<e.n-9,p=u*(f?e.hw-1:e.hw+.75);o.p=[e.x[c]+e.tz[c]*p,e.y[c]+(f?6.2:o.k==="line"?1.15:.85),e.z[c]-e.tx[c]*p]}}if(!e.open){for(let o of Zt.s)if(o.p){let a=0;for(let l=0;l<6;l++){let c=o.a+(o.b-o.a)*(l+.3)/6;for(let p of Oe)p.rc.L.i=-1;Ar(c);let h=Oe.find(p=>p.c.me).rc,u=Math.hypot(h.x-o.p[0],h.z-o.p[2]),f=u>62;u<2.9&&(a=9);for(let p=1;p<8&&!f;p++){let d=p/8;ji(e,h.x+(o.p[0]-h.x)*d,h.z+(o.p[2]-h.z)*d,-1,Xn),Math.abs(Xn.d)>e.lim+(o.k==="crane"?.2:.9)&&(f=!0)}f&&a++}a>1&&(o.k=o.k==="line"||o.k==="crane"?"side":"front")}}for(let o of Oe)o.rc.L.i=-1;Ar(0);for(let o of ci.w.values())o.on=!1;return!0}function vb(i){let t=Zt.f>0&&Math.abs(Zt.t-Zt.f)<.55?.36:1,e=Zt.t;if(Zt.t+=i*t,e<Zt.f&&Zt.t>=Zt.f&&Od(),Zt.t>=Zt.d){Zt.t=0;for(let n of ci.w.values())n.on=!1;for(let n of Oe)n.rc.L.i=-1}Ar(Zt.t),au(i*t)}var Fd=!1;function Od(){if(!Fd||ti.matches)return;let i=Oe.find(n=>n.c.me),t=i.rc||i.c,e=J.T;if(e.open)ns.burst(t.x,0,t.z,Math.sin(t.th),Math.cos(t.th),4);else{let n=(t.L.i+4)%e.n;ns.burst(e.x[n],e.y[n],e.z[n],e.tx[n],e.tz[n],e.hw)}}function hg(){let i=J.T,t=Oe.find(d=>d.c.me),e=t.rc,n=Zt.s.find(d=>Zt.t<d.b)||Zt.s[Zt.s.length-1],s=(Zt.t-n.a)/(n.b-n.a),r=Ft.position,o=(d,x)=>[e.x+Math.sin(e.th+d)*x,e.z+Math.cos(e.th+d)*x],a=.7;if(n.k==="front"||n.k==="side"){let d=n.k==="front"?o(.55-s*.5,5.6):o(1.75-s*.55,4.3),x=d[0],m=d[1];if(!i.open){ji(i,x,m,e.L.i,Xn);let g=i.lim-.35;if(Math.abs(Xn.d)>g){let v=Math.abs(Xn.d)-g,S=Math.sign(Xn.d);x-=Xn.tz*S*v,m+=Xn.tx*S*v}}r.set(x,e.y+(n.k==="front"?1.25:.62),m)}else r.set(n.p[0],n.p[1],n.p[2]);Ft.lookAt(e.x,e.y+a,e.z);let l=Math.hypot(r.x-e.x,r.y-e.y-a,r.z-e.z),c=Ft.aspect<.85,h=Te.classList.contains("tv"),u=c?h?4.6:6.4:h?2.7:3.3;Ft.fov=ce(2*Math.atan(u/l)*57.3,c?24:15,c?84:64),Ro=Ft.fov;let f=Te.clientWidth,p=Te.clientHeight;h?Ft.clearViewOffset():Ft.setViewOffset(f,p,c?0:f*(p<521?.23:.15),c?p*.27:0,f,p),Ft.updateProjectionMatrix()}function lu(i,t){if(Zt){hg();return}let e=Oe.find(v=>v.c.me),n=e;if(J.mode==="gates"&&J.me.out){let v=J.rank[0];n=Oe.find(S=>S.c===v)||e}let s=n.c,r=Ft.aspect<.85,o=v=>t?1:1-Math.exp(-i*v),a=s.v>3?Me(s.phi+Me(s.th-s.phi)*.38):s.th;s.v<0&&(a=s.th),Qt==="end"&&!ti.matches&&(Sr=Math.min(1,Sr+i*.45)),$a=Me($a+Me(a-$a)*o(5.2));let l=J.count>0?Math.max(0,J.count-.6)/2.6:0,c=ti.matches?0:l*l,h=Sr*Sr*(3-2*Sr),u=$a+c*.42+h*2.5,f=(r?7.1:5.9)-h*1.2+Math.max(0,s.v)*.03+(s.burn?.5:0)+c*7,p=(r?3.35:2.35)+c*4.2-h*.9;br+=(n.y-br)*o(9);let d=n.x-Math.sin(u)*f,x=n.z-Math.cos(u)*f;if(!J.T.open){ji(J.T,d,x,s.L.i,Xn);let v=J.T.lim-.1-c*3;if(Math.abs(Xn.d)>v){let S=Math.abs(Xn.d)-v,y=Math.sign(Xn.d);d-=Xn.tz*y*S,x+=Xn.tx*y*S}br=Math.max(br,Xn.y-.6)}Ft.position.set(d,br+p,x),ti.matches||(ts>0&&(ts=Math.max(0,ts-i*1.4),Ft.position.x+=(Math.random()-.5)*ts,Ft.position.y+=(Math.random()-.5)*ts),s.burn&&s.me&&(Ft.position.y+=(Math.random()-.5)*.025));let m=r?5:6.5;Ad.set(n.x+Math.sin(u)*m,br+(r?.7:.95)+(J.T.open?0:s.L.sl*Math.cos(Me(s.th-Math.atan2(s.L.tx,s.L.tz)))*m*.8),n.z+Math.cos(u)*m),t?Td.copy(Ad):Td.lerp(Ad,1-Math.exp(-i*16)),Ft.lookAt(Td);let g=(r?72:58)+(ti.matches?0:Math.max(0,s.v)*.26+(s.burn?8:0));Ro+=(g-Ro)*o(4),Math.abs(Ft.fov-Ro)>.02&&(Ft.fov=Ro,Ft.updateProjectionMatrix())}function ug(i){Qt==="play"&&(Ka++,!(Ka<50)&&(Co=Co*.97+(i>.027?1:0)*.03,Co>.55&&(Co=0,Ka=0,Vs<Rd.length-1&&!(Vs>=2&&Lo)?(Vs++,Uo()):Lo?(Lo=!1,Ie.sun.castShadow=!1):Vs<Rd.length-1?(Vs++,Uo()):_n.max>60&&(_n.max=60),xt.q===null&&Vs>=3&&(xt.q=0,ys()))))}var tn={k:{},steer:0,tid:null,drift:!1,boost:!1,brake:!1,lift:!1,o:{},reset(){this.k={},this.steer=0,this.tid=null,this.tb=this.td=!1,Ys(".dr-b").forEach(i=>i.classList.remove("on")),cu(0,!1)},read(){if(this.test)return this.test(J);let i=this.k,t=(i.ArrowLeft||i.KeyA?1:0)-(i.ArrowRight||i.KeyD?1:0),e=!!(i.Space||this.td),n=!!(i.ShiftLeft||i.ShiftRight||i.KeyX||this.tb),s=!!(i.ArrowDown||i.KeyS);this.tid!==null&&(t=this.steer);let r=yb();r&&(Math.abs(r.x)>.12&&!t&&(t=-Math.sign(r.x)*Math.pow((Math.abs(r.x)-.12)/.88,1.25)),e=e||r.d,n=n||r.b,s=s||r.br),this.brake=s;let o=this.o;return o.st=t,o.drift=e,o.boost=n,o.brake=s,o.gas=1,o}},$0={};setInterval(()=>{if(Qt==="play"&&Js==="play"||document.hidden)return;let i=navigator.getGamepads?navigator.getGamepads():[];for(let t of i){if(!t||!t.connected||t.buttons.length<10)continue;let e=u=>!!(t.buttons[u]&&t.buttons[u].pressed),n=t.axes[1]||0,s=t.axes[0]||0,r={a:e(0),b:e(1)||e(9),f:e(13)||e(14)||n>.6||s<-.6,p:e(12)||e(15)||n<-.6||s>.6},o=$0;$0=r;let a=document.querySelector("dialog[open]"),l=a||nl(Js);if(!l)return;let c=[...l.querySelectorAll("button,a[href]")].filter(u=>u.offsetParent&&!u.disabled),h=c.indexOf(document.activeElement);(r.f&&!o.f||r.p&&!o.p)&&c.length&&c[h<0?0:(h+(r.f?1:-1)+c.length)%c.length].focus(),r.a&&!o.a&&(h>=0?c[h].click():(l.querySelector("[data-first]")||c[0])?.click()),r.b&&!o.b&&Qt==="pause"&&Fo();return}},90);var K0=!1;function yb(){let i=navigator.getGamepads?navigator.getGamepads():[];for(let t of i)if(t&&t.connected&&t.buttons.length>5){let e=r=>t.buttons[r]&&t.buttons[r].pressed,n=e(9);n&&!K0&&(Qt==="play"||Qt==="pause")&&(Qt==="play"?$s():Fo()),K0=n;let s=t.axes[0]||0;return e(14)&&(s=-1),e(15)&&(s=1),{x:s,d:e(0)||e(5),b:e(1)||e(2)||e(7),br:e(6)}}return null}addEventListener("keydown",i=>{if(i.code==="Escape"&&Te.classList.contains("tv")){i.preventDefault(),gg();return}if(!(Qt!=="play"&&Qt!=="pause")){if(i.code==="Escape"||i.code==="KeyP"){i.preventDefault(),Qt==="play"?$s():Fo();return}Qt==="play"&&(/^(Arrow|Space|Shift|KeyX)/.test(i.code)&&i.preventDefault(),i.code==="KeyR"&&!i.repeat&&J&&J.reset(J.me),tn.k[i.code]=!0)}});addEventListener("keyup",i=>{tn.k[i.code]=!1,Qt==="play"&&i.code==="Space"&&i.preventDefault()});addEventListener("blur",()=>{tn.k={},Qt==="play"&&J&&!cn&&$s()});document.addEventListener("visibilitychange",()=>{document.hidden&&Qt==="play"&&$s()});var ru=qt("#dr-zone"),Mb=qt("#dr-knob"),Kh=0;function cu(i,t){Mb.style.transform=`translateX(${i*52}px)`,qt("#dr-stick").classList.toggle("on",!!t)}ru.addEventListener("pointerdown",i=>{tn.tid===null&&(i.preventDefault(),tn.tid=i.pointerId,Kh=i.clientX,ru.setPointerCapture(i.pointerId),tn.steer=0,cu(0,!0))});ru.addEventListener("pointermove",i=>{if(i.pointerId!==tn.tid)return;let t=(i.clientX-Kh)/58;t>1.15&&(Kh=i.clientX-58*1.15),t<-1.15&&(Kh=i.clientX+58*1.15),t=ce(t,-1,1);let e=Math.abs(t);tn.steer=-Math.sign(t)*(e<.06?0:Math.pow((e-.06)/.94,1.15)),cu(t,!0)});for(let i of["pointerup","pointercancel","lostpointercapture"])ru.addEventListener(i,t=>{t.pointerId===tn.tid&&(tn.tid=null,tn.steer=0,cu(0,!1))});for(let[i,t]of[["#dr-bd","td"],["#dr-bb","tb"]]){let e=qt(i),n=null;e.addEventListener("pointerdown",s=>{s.preventDefault(),n=s.pointerId,e.setPointerCapture(n),tn[t]=!0,e.classList.add("on"),navigator.vibrate&&t==="td"&&navigator.vibrate(8)});for(let s of["pointerup","pointercancel","lostpointercapture"])e.addEventListener(s,r=>{r.pointerId===n&&(n=null,tn[t]=!1,e.classList.remove("on"))});e.addEventListener("contextmenu",s=>s.preventDefault())}Te.addEventListener("touchmove",i=>{Qt==="play"&&i.preventDefault()},{passive:!1});var we={pos:qt("#dr-pos"),lap:qt("#dr-lap"),time:qt("#dr-time"),sp:qt("#dr-sp"),bo:qt("#dr-bo"),big:qt("#dr-big"),toast:qt("#dr-toast"),live:qt("#dr-live"),list:qt("#dr-list"),sub:qt("#dr-sub")},Sn=(i,t)=>{i.textContent!==t&&(i.textContent=t)};function Io(i,t=900,e=""){we.big.textContent=i,we.big.className="dr-big "+e,we.big.offsetWidth,we.big.classList.add("in"),clearTimeout(Z0),Z0=setTimeout(()=>{we.big.classList.remove("in")},t)}var j0=0;function _s(i,t=1500){we.toast.textContent=i,we.toast.classList.add("in"),clearTimeout(j0),j0=setTimeout(()=>we.toast.classList.remove("in"),t)}var tl=i=>{we.live.textContent=i};function bb(){if(Te.dataset.mode=J.mode,we.list.textContent="",J.cars.length>1)for(let i=0;i<8;i++)we.list.append(vi("li",{},[vi("b"),vi("span")]));Sn(we.sub,""),qt("#dr-tip").hidden=!0,we.toast.classList.remove("in"),we.big.classList.remove("in"),sl.v=0,sl.mesh.visible=!1,Bd(1)}function Bd(i){let t=J.me;if(we.bo.style.transform=`scaleX(${t.boost.toFixed(3)})`,Te.classList.toggle("full",t.boost>.35),Te.classList.toggle("burn",t.burn),$h-=i,$h>0)return;$h=.1,Sn(we.sp,String(Math.round(Math.abs(t.v)*4.2)));let e=J.mode;if(e==="race")Sn(we.pos,t.pos+""),Sn(we.lap,"הקפה "+Math.min(J.laps,Math.max(1,t.lap+1))+" מתוך "+J.laps),Sn(we.time,jn(t.fin||J.t)||"0:00.00");else if(e==="gates"){let n=J.cars.filter(r=>!r.out).length;Sn(we.pos,t.pos+""),Sn(we.lap,"נשארו "+n);let s=J.next-t.prog;Sn(we.time,t.out?"":"השער בעוד "+Math.max(0,Math.round(s))+" מ'")}else if(e==="time")Sn(we.lap,"הקפה "+Math.min(5,J.laps+1)+" מתוך 5"),Sn(we.time,J.started?jn(J.lapT):"0:00.00"),Sn(we.sub,J.best?"השיא שלי "+jn(J.best):"עוד אין שיא");else{let n=J.bank;Sn(we.pos,Qn(n)),Sn(we.lap,e==="skill"?"שערים "+J.passed:"נקודות החלקה"),Sn(we.time,e==="skill"?Math.ceil(J.left)+" שניות":""),Sn(we.sub,J.combo>40?"+"+Qn(J.combo)+(J.mult>1?"  כפול "+J.mult:""):"")}if(J.cars.length>1){let n=we.list.children;J.rank.forEach((s,r)=>{let o=n[r];Sn(o.firstChild,r+1+""),Sn(o.lastChild,s.me?"אני":s.name),o.className=(s.me?"me":"")+(s.out?" out":"")})}wb()}function Sb(i){let t=Xa(i),e=qt("#dr-map"),n=e.width;Hs=null;let s=t.open?[-t.w,t.w]:[Math.min(...t.x),Math.max(...t.x)],r=t.open?[-t.h,t.h]:[Math.min(...t.z),Math.max(...t.z)],o=(n-28)/Math.max(s[1]-s[0],r[1]-r[0]),a=(s[0]+s[1])/2,l=(r[0]+r[1])/2,c=(f,p)=>[n/2-(f-a)*o,n/2-(p-l)*o],h=document.createElement("canvas");h.width=h.height=n;let u=h.getContext("2d");if(u.lineJoin="round",u.beginPath(),t.open){u.roundRect(...c(t.w,t.h),t.w*2*o,t.h*2*o,t.rc*o);for(let f of t.isl){let p=c(f[0],f[1]);u.moveTo(p[0]+f[2]*o,p[1]),u.arc(p[0],p[1],f[2]*o,0,7)}}else for(let f=0;f<=t.n;f++){let p=c(t.x[f%t.n],t.z[f%t.n]);f?u.lineTo(...p):u.moveTo(...p)}if(u.strokeStyle="rgba(8,9,12,.75)",u.lineWidth=t.open?6:13,u.stroke(),u.strokeStyle="#e9e2d2",u.lineWidth=t.open?2.5:7,u.stroke(),!t.open){let f=c(t.x[0],t.z[0]);u.fillStyle="#e3b255",u.fillRect(f[0]-7,f[1]-2,14,4)}Hs={b:h,f:c,c:e,g:e.getContext("2d"),n}}function wb(){if(!Hs)return;let i=Hs.g;i.clearRect(0,0,Hs.n,Hs.n),i.drawImage(Hs.b,0,0);let t=(e,n,s,r)=>{let o=Hs.f(e,n);i.beginPath(),i.arc(o[0],o[1],s,0,7),i.fillStyle="#0b0c10",i.fill(),i.beginPath(),i.arc(o[0],o[1],s-2,0,7),i.fillStyle=r,i.fill()};if(J.mode==="gates"&&!J.over&&t(yi.position.x,yi.position.z,8,"#ffb43c"),J.mode==="skill"){let e=Ni[J.gi%Ni.length];t(e[0],e[1],8,"#ffb43c")}for(let e of J.cars)!e.out&&!e.me&&t(e.x,e.z,6.5,"#8fa0b5");t(J.me.x,J.me.z,9,"#e3b255")}function Ab(){let i=Zt?Oe.find(e=>e.c.me).rc:J.me,t=J.count>0;ze.drive({v:i.v,b:i.dir||Math.abs(i.b)>.2?i.b:0,gas:1,burn:i.burn,slide:!!i.dir,air:i.air>.1,dirt:i.off,rev:t?.35+.22*Math.abs(Math.sin(J.t*3+performance.now()*.004)):void 0,off:Qt==="pause"||J.done&&i.v<2||Zt&&!Te.classList.contains("tv")})}var el=8,Q0=0,tg=0;function fg(){let i=J.me;{let t=i.boost>=1?3:Math.floor(i.boost*3+.001);t>tg&&!i.burn&&(ze.tone([0,440,554,740][t],.16,"triangle",.22),we.bo.parentNode.classList.remove("hit"),we.bo.offsetWidth,we.bo.parentNode.classList.add("hit")),tg=t}for(let[t,e]of J.ev)t==="count"&&e<=3&&(Io(String(e),700,"num"),ze.tone(392,.2,"triangle",.4),tl(String(e))),t==="go"&&(Io("צאו!",800,"go"),ze.tone(784,.45,"triangle",.45),tl("צאו")),t==="lap"&&(e===J.laps-1?(Io("הקפה אחרונה",1300),tl("הקפה אחרונה")):_s("הקפה "+(e+1)),ze.chord([523,659])),t==="rocket"&&(_s("זינוק מושלם!"),ze.chord([523,784,1047],.06)),t==="bump"&&(ze.hit(e/22),e>5&&(ts=Math.max(ts,.14))),t==="start"&&ze.tone(660,.2),t==="gate"&&(e.me?Io("יצאתם במקום "+e.pos,1600):_s(e.name+" בחוץ"),ag(),ze.chord(e.me?[330,262]:[523,784]),J.over&&yi&&(yi.visible=!1)),t==="laptime"&&Eb(e),t==="bank"&&e>=250&&(_s(Qn(e)+" נקודות"),ze.chord([587,784],.06)),t==="lost"&&e>200&&_s("הפגיעה מחקה "+Qn(e)),t==="mult"&&ze.tone(500+e*70,.12,"triangle",.18),t==="pass"&&(lg(),_s(e.slide?"שער בהחלקה":"עברתם, אבל בלי החלקה",900),ze.tone(e.slide?880:440,.18,"triangle",.25)),t==="finish"&&hu();if(J&&J.cars.length>1&&J.count<=0&&!J.done&&i.pos!==el){if(i.pos<el&&J.t>4){ze.tone(620,.1,"triangle",.14);let t=J.rank[i.pos];t&&t!==i&&!t.out&&J.t-Q0>1.2&&(Q0=J.t,_s("עקפתם את "+t.name,1100))}el=i.pos}}var Tb=(i,t)=>{let e=Lh[i];return t<=e[0]?0:t<=e[1]?1:t<=e[2]?2:-1};function dg(i,t){let e=xt.med[i]??-1;return t<0||e>=0&&e<=t?0:(xt.med[i]=t,Y0[t]-(e>=0?Y0[e]:0))}var al=0,Tr=-1,Er=[];function Eb({t:i,best:t,rec:e}){Er.push(i);let n=J.o.track,s=Tb(n,i);t&&(xt.best[n]=i,cl.set("drift.g."+n,{t:Date.now(),g:e}));let r=dg(n,s);r&&(al+=r,xt.pts+=r),s>=0&&(Tr<0||s<Tr)&&(Tr=s),ys(),Io(jn(i),1500,"num"),_s(r?"מדליית "+eu[s]+"!":t?"שיא חדש שלי":"עוד הקפה",1900),tl("הקפה "+jn(i)),ze.chord(t?[523,659,784]:[523,587]),J.laps>=5&&(J.done=!0,hu())}function hu(){let i=J.mode,t=J.me;Qt="end",Oi.fin=Oi.i,Sr=0,Te.classList.add("fin"),i==="time"&&(t.fin=J.t),tn.reset();let e=xt.pts,n="",s="",r=[];if(i==="race"||i==="gates"){let p=[1,1.3,1.6][J.level],d=Math.round(v0[t.pos-1]*p);xt.pts+=d,xt.races++,t.pos===1&&xt.wins++,n=t.pos===1?"ניצחון!":"מקום "+t.pos,s=i==="race"?"זמן "+jn(t.fin)+", רמה "+Ih[J.level][0]:t.pos===1?"נשארתם אחרונים על המסלול":"שרדתם "+J.gate+(J.gate===1?" שער":" שערים"),ze.chord(t.pos<=3?[523,659,784,1047]:[440,392])}else if(i==="time")n=jn(Math.min(...Er)),s="ההקפה הטובה שלי בסבב הזה. "+(Tr>=0?"מדליית "+eu[Tr]:"לארד צריך "+jn(Lh[J.o.track][2]));else if(i==="skill"){let p=J.bank,d=p>=ms.medals[0]?0:p>=ms.medals[1]?1:p>=ms.medals[2]?2:-1;p>(xt.best.skill||0)&&(xt.best.skill=p);let x=dg("skill",d);xt.pts+=x+Math.min(30,Math.round(p/500)),n=Qn(p)+" נקודות",s=d>=0?"מדליית "+eu[d]+", "+J.passed+" שערים":"לארד צריך "+Qn(ms.medals[2])+" נקודות",ze.chord(d>=0?[523,659,784]:[440,392])}else{let p=Math.min(40,Math.round(J.bank/150));xt.pts+=p,J.bank>(xt.best.park||0)&&(xt.best.park=Math.round(J.bank)),n=Qn(J.bank)+" נקודות",s="החלקות חופשיות ברחבת הנמל"}ys();let o=xt.pts-e+(i==="time"?al:0);qt("#dr-et").textContent=n,qt("#dr-er").classList.toggle("two",i==="race"||i==="gates"),qt("#dr-el").textContent=s,tl(n+". "+s);let a=qt("#dr-er");a.textContent="",i==="time"?Er.forEach((p,d)=>a.append(pg("הקפה "+(d+1),jn(p),p===Math.min(...Er)))):(i==="race"||i==="gates")&&zd();let l=Xs.filter(p=>xt.pts>=p[0]&&xt.pts-o<p[0]);qt("#dr-ep").textContent=o?"+"+o+" נקודות":"";let c=Xs.find(p=>xt.pts<p[0]),h=c&&Xs[Xs.indexOf(c)-1]?.[0]||0;qt("#dr-en").textContent=l.length?"נפתח: "+l.map(nu).join(", "):c?"עוד "+(c[0]-xt.pts)+" נקודות: "+nu(c):"כל הפרסים נפתחו",qt("#dr-eb").style.transform=`scaleX(${c?ce((xt.pts-h)/(c[0]-h),0,1):1})`,qt("#dr-eg").hidden=!l.length;let u=qt("#dr-enx");u.hidden=i==="skill"||i==="park",al=0,Fd=i==="race"||i==="gates"?t.pos<=3:/מדליית/.test(s),t.out||Od(),Io(n,1700,"go");let f=2300;clearTimeout(Cr),Cr=setTimeout(()=>{Qt==="end"&&(!cn&&!ti.matches&&su(),qt("#dr-tvb").hidden=Oi.fin<0||Oi.i<60,ln("end"))},cn?0:f)}var Cr=0,pg=(i,t,e,n)=>vi("div",{class:e?"me":""},[vi("span",{},[i,n?vi("em",{text:", "+n}):""]),vi("b",{text:t,dir:"auto"})]);function zd(){let i=qt("#dr-er");!J||!i||J.mode==="time"||(i.textContent="",J.rank.forEach((t,e)=>i.append(pg(e+1+". "+(t.me?"אני":t.name),J.mode==="race"?t.fin?jn(t.fin):"בדרך":t.out?"יצא בשער "+(8-e):J.over?"ניצחון":"במסלול",t.me,t.spec.name))),!J.over&&Qt==="end"&&!cn&&setTimeout(()=>{Qt==="end"&&zd()},1e3))}var nl=i=>qt("#dr-s-"+i),Js="home";function ln(i){Js=i;for(let t of Ys(".dr-s",Te))t.hidden=t.id!=="dr-s-"+i;if(Te.classList.toggle("playing",i==="play"),Te.classList.toggle("dim",i==="pause"),Te.classList.toggle("pic",i==="home"||i==="set"||i==="nogl"),i==="set"&&(ou(!0),tu()),i==="home"&&ou(!1),i!=="play"){let t=nl(i)?.querySelector("[data-first]");t&&i!=="home"?t.focus({preventScroll:!0}):i==="home"&&(document.activeElement,document.body)}}function eg(i){qt("#dr-load").hidden=!i}function ou(i){Te.classList.toggle("fix",i),document.documentElement.classList.toggle("dr-lock",i),i&&scrollTo(0,0),Uo()}function mg(i){let t=document,e=t.documentElement;ou(i),i&&il.matches&&e.requestFullscreen&&!t.fullscreenElement&&!cn&&(Eo=!0,e.requestFullscreen({navigationUI:"hide"}).catch(()=>{Eo=!1})),!i&&Eo&&t.fullscreenElement&&(Eo=!1,t.exitFullscreen().catch(()=>{})),i||scrollTo(0,0),Uo()}function $s(){Qt==="play"&&(Qt="pause",Oo(),ze.quiet(),tn.reset(),ll(),qt("#dr-pend").hidden=J.mode!=="park"&&!(J.mode==="time"&&J.laps>0),ln("pause"))}function Fo(){Qt==="pause"&&(Qt="play",ln("play"),Te.classList.remove("dim"),Gs=0,cn||rl())}function gg(){Te.classList.remove("tv"),ti.matches&&(Zt=null,Oe.forEach(i=>i.rc=null)),ln("end")}function jh(){Qt="home",Zt=null,Ft&&Ft.clearViewOffset(),Te.classList.remove("fin","tv"),ns&&(ns.mesh.visible=!1),Oo(),ze.quiet(),clearTimeout(Cr),J=null,Er=[],Le&&Ud(),mg(!1),ln("home"),uu(),Dd()}function Cb(){let i={mode:J.mode,track:J.o.track==="park"?xt.track:J.o.track,level:J.level??xt.level};clearTimeout(Cr),Oo(),Er=[],al=0,Tr=-1,el=8,og(i)}function Qh(i){Er=[],al=0,Tr=-1,el=8,og(i)}function uu(){let i=Object.keys(Ed);qt("#dr-hl").textContent=xt.races||xt.pts?Ed[xt.mode][0]+(xt.mode==="skill"||xt.mode==="park"?"":", "+vr.find(e=>e.id===xt.track).name)+", עם "+Di[xt.car].name:"מירוץ ראשון בעיר האבן, נגד שבעה יריבים";let t=Xs.find(e=>xt.pts<e[0]);qt("#dr-hp").textContent=xt.pts?Qn(xt.pts)+" נקודות. "+(t?"הפרס הבא: "+nu(t)+", ב"+t[0]:"כל הפרסים נפתחו"):""}var sn={};function tu(){Object.assign(sn,{mode:sn.mode||xt.mode,track:sn.track||xt.track,level:sn.level??xt.level});let i=sn.mode==="skill"||sn.mode==="park";Ys("[data-m]",nl("set")).forEach(e=>e.setAttribute("aria-pressed",e.dataset.m===sn.mode)),Ys("[data-t]",nl("set")).forEach(e=>{e.setAttribute("aria-pressed",e.dataset.t===sn.track);let n=e.dataset.t,s=xt.med[n],r=e.querySelector("small");r.textContent=xt.best[n]?"שיא "+jn(xt.best[n])+(s!==void 0?", "+eu[s]:""):"עוד אין שיא"}),qt("#dr-trk").hidden=i,qt("#dr-yard").hidden=!i,qt("#dr-yb").textContent=sn.mode==="skill"?(xt.best.skill?"השיא שלי "+Qn(xt.best.skill)+" נקודות. ":"")+"ארד "+Qn(ms.medals[2])+", כסף "+Qn(ms.medals[1])+", זהב "+Qn(ms.medals[0])+".":"אפשר לסיים מתי שרוצים, דרך כפתור העצירה.",qt("#dr-lev").hidden=!(sn.mode==="race"||sn.mode==="gates"),Ys("[data-l]",nl("set")).forEach(e=>e.setAttribute("aria-pressed",+e.dataset.l===sn.level));let t=Lh[sn.track];qt("#dr-md").hidden=sn.mode!=="time",qt("#dr-md").textContent="זהב "+jn(t[0])+", כסף "+jn(t[1])+", ארד "+jn(t[2]),qt("#dr-cn").textContent=Di[xt.car].name}function ll(){for(let i of Ys("[data-o]",Te)){let t=i.dataset.o;i.setAttribute("aria-pressed",!!xt[t])}Te.classList.toggle("left",xt.left),qt("#dr-q").textContent="תמונה: "+(xt.q===2?"חדה":xt.q===0?"קלה":"אוטומטית")}Te.addEventListener("click",i=>{let t=i.target.closest("button");if(!t)return;let e=t.dataset.a;if(t.dataset.m&&(sn.mode=t.dataset.m,tu()),t.dataset.t&&(sn.track=t.dataset.t,tu()),t.dataset.l&&(sn.level=+t.dataset.l,tu()),t.dataset.o){let n=t.dataset.o;xt[n]=!xt[n],n==="help"&&J&&(J.asst=xt.help&&!J.T.open?Rh(J.T,J.me.spec):null),ys(),ll()}if(e==="q"&&(xt.q=xt.q===2?0:xt.q===0?null:2,ys(),ll(),qt("#dr-qn").hidden=!1,iu=""),e==="quick"&&(sn.mode=null,Qh({mode:xt.mode,track:xt.track,level:xt.level})),e==="set"&&ln("set"),e==="home"&&jh(),e==="go"&&Qh({mode:sn.mode,track:sn.track,level:sn.level}),e==="garage"&&(cn?ng():Hn.scene(()=>new Promise(n=>ng(n)))),e==="pause"&&$s(),e==="resume"&&Fo(),e==="again"&&Cb(),e==="back"&&(J&&J.reset(J.me),Fo()),e==="tv"){if(!Zt&&!su())return;!Ms&&!cn&&rl(),Te.classList.add("tv"),ln("tv")}if(e==="tvx"&&gg(),e==="menu"&&(cn?(jh(),ln("set")):Hn.scene(()=>{jh(),ln("set")})),e==="done"&&(J.mode==="time"||J.cash(),J.done=!0,Te.classList.remove("dim"),hu(),clearTimeout(Cr),cn||(ti.matches||su(),rl()),qt("#dr-tvb").hidden=Oi.i<60,ln("end")),e==="next"){let n=vr.findIndex(r=>r.id===J.o.track),s={mode:J.mode,track:vr[(n+1)%3].id,level:J.level};Oo(),clearTimeout(Cr),Qh(s)}if(e==="gdone"){let n=()=>{Lb(),xg==="set"?ln("set"):(ln("home"),uu())};cn?n():Hn.scene(n)}if(e==="prizes"){let n=qt("#dr-pl");n.hidden=!n.hidden,t.setAttribute("aria-expanded",!n.hidden),n.hidden||n.scrollIntoView({block:"start",behavior:ti.matches?"auto":"smooth"})}});document.addEventListener("fullscreenchange",()=>{!document.fullscreenElement&&Eo&&(Eo=!1,Qt==="play"&&$s())});function Rb(){if(xt.tip>=3||J.mode==="park"&&xt.tip>1)return;let i=il.matches,t=qt("#dr-tip"),e=[[i?"האגודל בצד שמאל מכוון. הגז אוטומטי.":"החצים מכוונים. הגז אוטומטי.",3],[i?"לפני פנייה: מטים, ולוחצים על החלקה.":"לפני פנייה: חץ לצד ורווח להחלקה.",9],[i?"המד התמלא? דחיפה בישורת.":"המד התמלא? שיפט נותן דחיפה בישורת.",18]],n=J,s=0;xt.tip++,ys();let r=setInterval(()=>{if(J!==n||s>=e.length&&J.t>25||J.done){t.hidden=!0,clearInterval(r);return}if(Qt==="play"&&s<e.length&&J.t+3-J.count*0>=e[s][1]){t.textContent=xt.left&&i&&!s?e[0][0].replace("שמאל","ימין"):e[s][0],t.hidden=!1,s++;let o=s;setTimeout(()=>{s===o&&(t.hidden=!0)},5200)}},250)}var es=null,Qi=null,xg="home",Id=.7,fu=!1,Pd=0,Kn={c:0,p:0,w:0};function ng(i){if(xg=Js==="end"||Js==="play"?"home":Js,!Nd()){ln("nogl"),i&&i();return}clearTimeout(Cr),Oo(),setTimeout(()=>{if(ou(!0),Qt="garage",Zt=null,Te.classList.remove("fin","tv"),ns.mesh.visible=!1,J=null,Ud(),Ie&&(Ie.G.visible=!1),_n&&(_n.mesh.visible=ci.mesh.visible=!1),!es){let t={...gd.park,hills:0,cloud:.4,sun:[.5,.62,.55]},e=xd(Le,t,0),n=new je,s=new le(new en(3.1,3.2,.22,64),new Xe({color:"#6f675a",roughness:.5,metalness:.1}));s.position.y=-.11,s.receiveShadow=!0;let r=new le(new fn(3.12,.025,8,90).rotateX(Math.PI/2),new Xe({color:"#e3b255",metalness:.8,roughness:.3})),o=z0(wn),a=new Ds("#fff0d8",2.8);a.position.set(4,7,5),a.castShadow=wn>0,a.shadow.mapSize.set(2048,2048),Object.assign(a.shadow.camera,{left:-9,right:9,top:8,bottom:-6,far:26}),a.shadow.normalBias=.03;let l=new Ds("#8fb4ff",1.6);l.position.set(-5,3,-6),n.add(s,r,o,a,l,new cr("#ccd6ea","#5a4a38",.55)),es={g:n,env:e.env},pe.add(n)}es.g.visible=!0,es.keep=[pe.environment,pe.fog,pe.environmentIntensity,Le.toneMappingExposure],pe.environment=es.env,pe.environmentIntensity=.75,pe.fog=new aa("#17140f",13,34),pe.background=new Bt("#17140f"),Le.toneMappingExposure=1,hi.trim.envMapIntensity=hi.wheel.envMapIntensity=1,hi.gf.emissiveIntensity=.35,Kn={c:xt.car,p:xt.paint,w:xt.wheel},ln("garage"),_g(),cn?Bo(0,!0):rl(),i&&i()},30)}function Ib(){Qi&&(es.g.remove(Qi),Qi.userData.mp.dispose(),Qi.userData.m2.dispose(),Qi.userData.mn?.dispose()),Qi=Za(Di[Kn.c].id,Kn.p,Kn.w,hi,wn>0,!1),Qi.userData.w[0].st.rotation.y=Qi.userData.w[1].st.rotation.y=.38,es.g.add(Qi)}function Pb(i){!fu&&!ti.matches&&(Id+=i*.32),Qi.rotation.y=Id;let t=Ft.aspect,e=t<.85;Ft.fov=e?53:32;let n=!e&&t>1.2;Ft.position.set(0,2.35,e?8.6:9.2),Ft.lookAt(0,e?-.55:.62,0),n?Ft.setViewOffset(1e3*t,1e3,-1e3*t*.15,0,1e3*t,1e3):Ft.clearViewOffset(),Ft.updateProjectionMatrix(),Le.render(pe,Ft)}function Lb(){Oo(),es&&(es.g.visible=!1,pe.background=null,[pe.environment,pe.fog,pe.environmentIntensity,Le.toneMappingExposure]=es.keep,Ie&&(Ie.G.visible=!0),_n&&(_n.mesh.visible=ci.mesh.visible=!0),Ft.clearViewOffset(),Ft.fov=60,Ie&&(hi.gf.emissiveIntensity=Ie.K.night?2.4:.3),Qt="home")}var Db=[["מהירות",i=>(i.top-29.5)/3.4],["יציאה",i=>(i.acc-9)/2.1],["אחיזה",i=>(i.grip-12.6)/2.2],["החלקה",i=>(i.slide-19.2)/1.8]];function _g(){let i=Di[Kn.c],t=Zh("c",Kn.c);qt("#dr-gn").textContent=i.name,qt("#dr-gt").textContent=t?i.line:"נפתחת ב "+Jh("c",Kn.c)+" נקודות. יש לכם "+Qn(xt.pts),Db.forEach(([r,o],a)=>{Ys("#dr-gb i u")[a].style.transform=`scaleX(${ce(.18+o(i)*.8,.1,1)})`});let e=qt("#dr-gp"),n=qt("#dr-gw");e.textContent="",wo.forEach((r,o)=>{let a=Zh("p",o);e.append(vi("button",{type:"button",class:"dr-sw"+(a?"":" lk"),style:"--c:"+r[1],"aria-pressed":Kn.p===o,"aria-label":"צבע "+r[0]+(a?"":", נפתח ב "+Jh("p",o)+" נקודות"),onclick:()=>{Kn.p=o,Ld("p",o)}}))}),n.textContent="",Uh.forEach((r,o)=>{let a=Zh("w",o);n.append(vi("button",{type:"button",class:"dr-o"+(a?"":" lk"),"aria-pressed":Kn.w===o,text:r+(a?"":" ("+Jh("w",o)+")"),onclick:()=>{Kn.w=o,Ld("w",o)}}))}),Ib();let s=qt("#dr-pl");s.textContent="";for(let r of Xs)s.append(vi("li",{class:xt.pts>=r[0]?"has":""},[vi("span",{text:nu(r)}),vi("b",{text:xt.pts>=r[0]?"נפתח":Qn(r[0])})]))}function Ld(i,t){let e=document.activeElement,n=e&&e.parentElement&&e.parentElement.id,s=e?[...e.parentElement.children].indexOf(e):0,r=Zh(i,t);r&&(i==="c"&&(xt.car=t),i==="p"&&(xt.paint=t),i==="w"&&(xt.wheel=t),ys()),_g(),!r&&i!=="c"&&(qt("#dr-gt").textContent=(i==="p"?"צבע "+wo[t][0]:"גלגלי "+Uh[t])+" ייפתחו ב "+Jh(i,t)+" נקודות. בינתיים אפשר להסתכל."),(n==="dr-gp"||n==="dr-gw")&&qt("#"+n).children[s]?.focus(),cn&&Bo(0,!0)}for(let[i,t]of[["#dr-gprev",-1],["#dr-gnext",1]])qt(i).addEventListener("click",()=>{Kn.c=(Kn.c+t+8)%8,Ld("c",Kn.c)});wr.addEventListener("pointerdown",i=>{Qt==="garage"&&(fu=!0,Pd=i.clientX,wr.setPointerCapture(i.pointerId))});wr.addEventListener("pointermove",i=>{fu&&Qt==="garage"&&(Id+=(i.clientX-Pd)*.011,Pd=i.clientX,(ti.matches||cn)&&Bo(0,!0))});for(let i of["pointerup","pointercancel"])wr.addEventListener(i,()=>{fu=!1});Te.classList.toggle("touch",il.matches||"ontouchstart"in window);ll();uu();ln("home");{let i=qt("#dr-air"),t=i.getContext("2d"),e=qt(".dr-pic img"),n=[],s=0,r=null,o=()=>{let l=document.createElement("canvas");l.width=l.height=96;let c=l.getContext("2d");for(let h=0;h<26;h++){let u=Math.random()*6.28,f=Math.sqrt(Math.random())*24,p=48+Math.cos(u)*f,d=48+Math.sin(u)*f,x=12+Math.random()*13,m=c.createRadialGradient(p,d,0,p,d,x),g=205+Math.random()*50|0;m.addColorStop(0,`rgba(${g},${g-8},${g-18},.17)`),m.addColorStop(1,`rgba(${g},${g-8},${g-18},0)`),c.fillStyle=m,c.fillRect(0,0,96,96)}return l},a=l=>{if(requestAnimationFrame(a),Js!=="home"||Qt!=="home"||document.hidden||!e.complete||!e.naturalWidth){s=0;return}if(l-s<30)return;let c=s?Math.min(.06,(l-s)/1e3):.03;s=l,r=r||[o(),o(),o()];let h=Te.clientWidth,u=Te.clientHeight;(i.width!==h||i.height!==u)&&(i.width=h,i.height=u);let f=Math.max(h/1920,u/1088),p=(h-1920*f)*.2,d=(u-1088*f)*.6;t.setTransform(1,0,0,1,0,0),t.clearRect(0,0,h,u),t.setTransform(f,0,0,f,p,d),Math.random()<c*15&&n.push({k:0,x:560+Math.random()*70,y:842+Math.random()*24,vx:-90-Math.random()*120,vy:-14-Math.random()*34,t:0,L:2.2+Math.random()*1.4,r:46,s:Math.random()*3|0,a:Math.random()*6}),Math.random()<c*3&&n.push({k:0,x:300,y:742,vx:-70-Math.random()*50,vy:-10,t:0,L:1.6,r:22,s:1,a:Math.random()*6}),Math.random()<c*2.2&&n.push({k:1,x:Math.random()*1900,y:-20,vx:-22-Math.random()*30,vy:42+Math.random()*40,t:0,L:20,r:5+Math.random()*6,a:Math.random()*6}),Math.random()<c*9&&n.push({k:2,x:600+Math.random()*30,y:862,vx:-160-Math.random()*220,vy:-30-Math.random()*90,t:0,L:.5+Math.random()*.5,r:1.6+Math.random()*1.4}),n=n.filter(x=>{if(x.t+=c,x.t>x.L||x.y>1120)return!1;x.x+=x.vx*c,x.y+=x.vy*c;let m=x.t/x.L;if(x.k===0){x.vx*=1-c*.5;let g=x.r*(1+m*4.2);t.globalAlpha=Math.min(1,x.t*5)*(1-m)*.5,t.save(),t.translate(x.x,x.y),t.rotate(x.a+m),t.drawImage(r[x.s],-g,-g,g*2,g*2),t.restore()}else x.k===1?(x.x+=Math.sin(x.t*1.7+x.a)*24*c,t.globalAlpha=.9,t.fillStyle="#c92a7a",t.save(),t.translate(x.x,x.y),t.rotate(x.a+x.t*1.3),t.scale(1,.35+.6*Math.abs(Math.sin(x.t*2.1+x.a))),t.beginPath(),t.ellipse(0,0,x.r,x.r*.72,0,0,7),t.fill(),t.restore()):(x.vy+=190*c,t.globalAlpha=1-m,t.strokeStyle="#ffb648",t.lineWidth=x.r,t.beginPath(),t.moveTo(x.x,x.y),t.lineTo(x.x-x.vx*.035,x.y-x.vy*.035),t.stroke());return!0}),t.globalAlpha=1};!ti.matches&&!cn&&requestAnimationFrame(a)}Hn.on("sound",i=>{i?ze.start():ze.stop()});var Nb=()=>{Hn.sound&&!ze.on&&ze.start()};for(let i of["pointerup","keydown"])addEventListener(i,Nb);Hn.on("pause",()=>{Qt==="play"&&!cn&&$s()});Hn.busy=()=>J&&!J.done&&(Qt==="play"||Qt==="pause")&&J.mode!=="park"?J.mode==="time"?"ההקפה הזאת עוד לא נגמרה. השיאים שכבר נקבעו שמורים.":(J.mode==="skill"?"הסבב":"המירוץ")+" עוד לא נגמר. אם יוצאים עכשיו, הוא לא נחשב.":null;addEventListener("storage",Dd);document.addEventListener("visibilitychange",()=>{document.hidden||Dd()});{let i=!1;try{i=!!document.createElement("canvas").getContext("webgl2")}catch{}!i||window.DRIFT_NOGL?(ln("nogl"),Hn.ready()):cn?Hn.ready():(async()=>{try{if(Hn.progress(.15),await ja(),Nd()){Hn.progress(.3);let t=xt.mode==="skill"||xt.mode==="park"?"park":xt.track;await rg(t),Hn.progress(.75),await ja();let e=Xa(t),n=Za(Di[xt.car].id,xt.paint,xt.wheel,hi,wn>0,!1),s=e.open?-20:e.x[4],r=e.open?0:e.y[4],o=e.open?-42:e.z[4],a=e.open?1.57:Math.atan2(e.tx[4],e.tz[4]);n.position.set(s,r,o),n.rotation.y=a,pe.add(n),Ft.position.set(s-Math.sin(a)*7,r+2.5,o-Math.cos(a)*7),Ft.lookAt(s,r+1,o),Ie.update(0,Ft,s,r,o),Le.compile(pe,Ft),Le.render(pe,Ft),pe.remove(n),Hn.progress(.95)}}catch(t){console.error(t)}await ja(),Hn.ready();for(let t of Ys(".dr img[loading=lazy]"))t.loading="eager"})()}window.DRIFT={dbg(){let i=Oe.find(t=>t.c.me).rc;return[Zt.s.map(t=>[t.k,+t.a.toFixed(1),+t.b.toFixed(1),t.p&&t.p.map(e=>+e.toFixed(1))]),Ft.position.toArray(),[i.x,i.y,i.z],i.L.d,Ft.fov,Zt.f]},tv(i){if(!Zt&&!su())return 0;Zt.t=i,Ar(i);for(let t=0;t<20;t++)Ar(Math.max(0,i-(20-t)/30)),au(1/30),_n.step(1/30,Ft.position);return Ar(i),Do(1/60,1),hg(),Ie.update(J.t,Ft,J.me.x,J.me.y,J.me.z),Le.render(pe,Ft),Zt.d},party(i=50){Fd=!0,Od();for(let t=0;t<i;t++)ns.step(1/30)},shoot(i){Do(1/60,1);let t=J.me,e=t.th+i.a;Ft.position.set(t.x-Math.sin(e)*i.d,t.y+i.h,t.z-Math.cos(e)*i.d),Ft.fov=i.f,Ft.updateProjectionMatrix(),Ft.lookAt(t.x+Math.cos(e)*i.x,t.y+i.y,t.z-Math.sin(e)*i.x),_n.step(0,Ft.position),Ie.update(J.t,Ft,t.x,t.y,t.z),Le.render(pe,Ft)},S:xt,save:ys,start:Qh,step:_b,inp:tn,frame(){Do(1/60,1),lu(1/60),Ie.update(J.t,Ft,J.me.x,J.me.y,J.me.z),$h=0,Bd(1),Le.render(pe,Ft)},game:()=>J,state:()=>Qt,home:jh,pause:$s,resume:Fo,fin:hu,table:zd,info:()=>Le&&{...Le.info.render,pr:Le.getPixelRatio(),shOn:Lo,wq:wn},slow(){Co=1,Ka=99,Qt==="play"&&ug(1)},view(i){Object.assign(Ft.position,i)},cam:()=>Ft};})();
