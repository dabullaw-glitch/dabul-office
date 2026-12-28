(()=>{var A0=Object.defineProperty;var T0=(i,t)=>{for(var e in t)A0(i,e,{get:t[e],enumerable:!0})};var Kd=0,vu=1,Qd=2;var Xs=1,jd=2,qr=3,Ni=0,Rn=1,ln=2,qs=0,Yr=1,Nn=2,yu=3,Mu=4,tp=5;var Ys=100,ep=101,np=102,ip=103,sp=104,rp=200,op=201,ap=202,lp=203,bu=204,Su=205,cp=206,hp=207,up=208,fp=209,dp=210,pp=211,mp=212,gp=213,xp=214,Ml=0,bl=1,Sl=2,Pr=3,wl=4,Al=5,Tl=6,El=7,ic=0,_p=1,vp=2,oi=0,wu=1,Au=2,Tu=3,la=4,Eu=5,Cu=6,Ru=7;var Iu=300,ji=301,gs=302,Zs=303,ca=304,Ri=1e3,Ei=1001,Cl=1002,ke=1003,sc=1004;var Pu=1005;var Tn=1006,yp=1007;var Js=1008;var Un=1009,Lu=1010,Du=1011,Zr=1012,rc=1013,vi=1014,In=1015,Fn=1016,oc=1017,ac=1018,$s=1020,Nu=35902,Uu=35899,Fu=1021,Ou=1022,Pn=1023,Ii=1026,Ui=1027,lc=1028,cc=1029,xs=1030,hc=1031;var uc=1033,ha=33776,ua=33777,fa=33778,da=33779,fc=35840,dc=35841,pc=35842,mc=35843,gc=36196,xc=37492,_c=37496,vc=37488,yc=37489,pa=37490,Mc=37491,bc=37808,Sc=37809,wc=37810,Ac=37811,Tc=37812,Ec=37813,Cc=37814,Rc=37815,Ic=37816,Pc=37817,Lc=37818,Dc=37819,Nc=37820,Uc=37821,Fc=36492,Oc=36494,Bc=36495,zc=36283,kc=36284,ma=36285,Gc=36286;var Ro=2300,Rl=2301,vl=2302,lu=2303,cu=2400,hu=2401,uu=2402;var Mp=3200;var ga=0,bp=1,ts="",wn="srgb",Io="srgb-linear",Po="linear",we="srgb";var yl=7680;var Sp=519,wp=512,Ap=513,Tp=514,Bu=515,Ep=516,Cp=517,zu=518,ku=519,Gu=35044,Jr=35048;var Vu="300 es",ei=2e3,Lr=2001;function E0(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var C0={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(C0.Float16Array=Float16Array);function R0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Lo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Rp(){let i=Lo("canvas");return i.style.display="block",i}var fd={},Dr=null;function Do(...i){let t="THREE."+i.shift();Dr?Dr("log",t,...i):console.log(t,...i)}function Ip(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Jt(...i){i=Ip(i);let t="THREE."+i.shift();if(Dr)Dr("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function qt(...i){i=Ip(i);let t="THREE."+i.shift();if(Dr)Dr("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function ni(...i){let t=i.join(" ");t in fd||(fd[t]=!0,Jt(...i))}function Pp(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Lp={[Ml]:Ml,[Sl]:Tl,[wl]:wl,[Pr]:Al,[bl]:bl,[Tl]:Sl,[El]:El,[Al]:Pr},Pi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},dn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Nh=Math.PI/180,Il=180/Math.PI;function _s(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(dn[i&255]+dn[i>>8&255]+dn[i>>16&255]+dn[i>>24&255]+"-"+dn[t&255]+dn[t>>8&255]+"-"+dn[t>>16&15|64]+dn[t>>24&255]+"-"+dn[e&63|128]+dn[e>>8&255]+"-"+dn[e>>16&255]+dn[e>>24&255]+dn[n&255]+dn[n>>8&255]+dn[n>>16&255]+dn[n>>24&255]).toLowerCase()}function oe(i,t,e){return Math.max(t,Math.min(e,i))}function I0(i,t){return(i%t+t)%t}function Uh(i,t,e){return(1-e)*i+e*t}function Vc(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Hc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Dp(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Hc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Np(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Hc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Zu=class Zu{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=oe(this.x,t.x,e.x),this.y=oe(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=oe(this.x,t,e),this.y=oe(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(oe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(oe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Zu.prototype.isVector2=!0;var ct=Zu,ii=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],d=r[o+0],f=r[o+1],g=r[o+2],x=r[o+3];if(u!==x||l!==d||c!==f||h!==g){let m=l*d+c*f+h*g+u*x;m<0&&(d=-d,f=-f,g=-g,x=-x,m=-m);let p=1-a;if(m<.9995){let v=Math.acos(m),w=Math.sin(v);p=Math.sin(p*v)/w,a=Math.sin(a*v)/w,l=l*p+d*a,c=c*p+f*a,h=h*p+g*a,u=u*p+x*a}else{l=l*p+d*a,c=c*p+f*a,h=h*p+g*a,u=u*p+x*a;let v=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=v,c*=v,h*=v,u*=v}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[o],d=r[o+1],f=r[o+2],g=r[o+3];return t[e]=a*g+h*u+l*f-c*d,t[e+1]=l*g+h*d+c*u-a*f,t[e+2]=c*g+h*f+a*d-l*u,t[e+3]=h*g-a*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),u=a(r/2),d=l(n/2),f=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"YZX":this._x=d*h*u+c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u-d*f*g;break;case"XZY":this._x=d*h*u-c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u+d*f*g;break;default:Jt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=n+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(n>a&&n>u){let f=2*Math.sqrt(1+n-a-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>u){let f=2*Math.sqrt(1+a-n-u);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-n-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(oe(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Ju=class Ju{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(dd.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(dd.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),h=2*(a*e-r*s),u=2*(r*n-o*e);return this.x=e+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=oe(this.x,t.x,e.x),this.y=oe(this.y,t.y,e.y),this.z=oe(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=oe(this.x,t,e),this.y=oe(this.y,t,e),this.z=oe(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(oe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Fh.copy(this).projectOnVector(t),this.sub(Fh)}reflect(t){return this.sub(Fh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(oe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Ju.prototype.isVector3=!0;var z=Ju,Fh=new z,dd=new ii,$u=class $u{constructor(t,e,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],g=n[8],x=s[0],m=s[3],p=s[6],v=s[1],w=s[4],M=s[7],b=s[2],y=s[5],_=s[8];return r[0]=o*x+a*v+l*b,r[3]=o*m+a*w+l*y,r[6]=o*p+a*M+l*_,r[1]=c*x+h*v+u*b,r[4]=c*m+h*w+u*y,r[7]=c*p+h*M+u*_,r[2]=d*x+f*v+g*b,r[5]=d*m+f*w+g*y,r[8]=d*p+f*M+g*_,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,d=a*l-h*r,f=c*r-o*l,g=e*u+n*d+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return t[0]=u*x,t[1]=(s*c-h*n)*x,t[2]=(a*n-s*o)*x,t[3]=d*x,t[4]=(h*e-s*l)*x,t[5]=(s*r-a*e)*x,t[6]=f*x,t[7]=(n*l-c*e)*x,t[8]=(o*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return ni("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Oh.makeScale(t,e)),this}rotate(t){return ni("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Oh.makeRotation(-t)),this}translate(t,e){return ni("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Oh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};$u.prototype.isMatrix3=!0;var Qt=$u,Oh=new Qt,pd=new Qt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),md=new Qt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function P0(){let i={enabled:!0,workingColorSpace:Io,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===we&&(s.r=Yi(s.r),s.g=Yi(s.g),s.b=Yi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===we&&(s.r=Ir(s.r),s.g=Ir(s.g),s.b=Ir(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ts?Po:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Io]:{primaries:t,whitePoint:n,transfer:Po,toXYZ:pd,fromXYZ:md,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:wn},outputColorSpaceConfig:{drawingBufferColorSpace:wn}},[wn]:{primaries:t,whitePoint:n,transfer:we,toXYZ:pd,fromXYZ:md,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:wn}}}),i}var ge=P0();function Yi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ir(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var fr,Pl=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{fr===void 0&&(fr=Lo("canvas")),fr.width=t.width,fr.height=t.height;let s=fr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=fr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Lo("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Yi(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Yi(e[n]/255)*255):e[n]=Yi(e[n]);return{data:e,width:t.width,height:t.height}}else return Jt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},L0=0,Nr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:L0++}),this.uuid=_s(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Bh(s[o].image)):r.push(Bh(s[o]))}else r=Bh(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Bh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Pl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Jt("Texture: Unable to serialize Texture."),{})}var D0=0,zh=new z,En=class i extends Pi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Ei,s=Ei,r=Tn,o=Js,a=Pn,l=Un,c=i.DEFAULT_ANISOTROPY,h=ts){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:D0++}),this.uuid=_s(),this.name="",this.source=new Nr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ct(0,0),this.repeat=new ct(1,1),this.center=new ct(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Qt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(zh).x}get height(){return this.source.getSize(zh).y}get depth(){return this.source.getSize(zh).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Jt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Jt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Iu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ri:t.x=t.x-Math.floor(t.x);break;case Ei:t.x=t.x<0?0:1;break;case Cl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ri:t.y=t.y-Math.floor(t.y);break;case Ei:t.y=t.y<0?0:1;break;case Cl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};En.DEFAULT_IMAGE=null;En.DEFAULT_MAPPING=Iu;En.DEFAULT_ANISOTROPY=1;var Ku=class Ku{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=oe(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],g=l[9],x=l[2],m=l[6],p=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let w=(c+1)/2,M=(f+1)/2,b=(p+1)/2,y=(h+d)/4,_=(u+x)/4,S=(g+m)/4;return w>M&&w>b?w<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(w),s=y/n,r=_/n):M>b?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=y/s,r=S/s):b<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(b),n=_/r,s=S/r),this.set(n,s,r,e),this}let v=Math.sqrt((m-g)*(m-g)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(v)<.001&&(v=1),this.x=(m-g)/v,this.y=(u-x)/v,this.z=(d-h)/v,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=oe(this.x,t.x,e.x),this.y=oe(this.y,t.y,e.y),this.z=oe(this.z,t.z,e.z),this.w=oe(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=oe(this.x,t,e),this.y=oe(this.y,t,e),this.z=oe(this.z,t,e),this.w=oe(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(oe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Ku.prototype.isVector4=!0;var Ie=Ku,Ll=class extends Pi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Tn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Ie(0,0,t,e),this.scissorTest=!1,this.viewport=new Ie(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new En({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Tn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=t,l.height=e,l.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Nr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},mn=class extends Ll{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},No=class extends En{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ke,this.minFilter=ke,this.wrapR=Ei,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Dl=class extends En{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ke,this.minFilter=ke,this.wrapR=Ei,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var nc=class nc{constructor(t,e,n,s,r,o,a,l,c,h,u,d,f,g,x,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,h,u,d,f,g,x,m)}set(t,e,n,s,r,o,a,l,c,h,u,d,f,g,x,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new nc().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/dr.setFromMatrixColumn(t,0).length(),r=1/dr.setFromMatrixColumn(t,1).length(),o=1/dr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=o*h,f=o*u,g=a*h,x=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+g*c,e[5]=d-x*c,e[9]=-a*l,e[2]=x-d*c,e[6]=g+f*c,e[10]=o*l}else if(t.order==="YXZ"){let d=l*h,f=l*u,g=c*h,x=c*u;e[0]=d+x*a,e[4]=g*a-f,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=f*a-g,e[6]=x+d*a,e[10]=o*l}else if(t.order==="ZXY"){let d=l*h,f=l*u,g=c*h,x=c*u;e[0]=d-x*a,e[4]=-o*u,e[8]=g+f*a,e[1]=f+g*a,e[5]=o*h,e[9]=x-d*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let d=o*h,f=o*u,g=a*h,x=a*u;e[0]=l*h,e[4]=g*c-f,e[8]=d*c+x,e[1]=l*u,e[5]=x*c+d,e[9]=f*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let d=o*l,f=o*c,g=a*l,x=a*c;e[0]=l*h,e[4]=x-d*u,e[8]=g*u+f,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=f*u+g,e[10]=d-x*u}else if(t.order==="XZY"){let d=o*l,f=o*c,g=a*l,x=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+x,e[5]=o*h,e[9]=f*u-g,e[2]=g*u-f,e[6]=a*h,e[10]=x*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(N0,t,U0)}lookAt(t,e,n){let s=this.elements;return Wn.subVectors(t,e),Wn.lengthSq()===0&&(Wn.z=1),Wn.normalize(),as.crossVectors(n,Wn),as.lengthSq()===0&&(Math.abs(n.z)===1?Wn.x+=1e-4:Wn.z+=1e-4,Wn.normalize(),as.crossVectors(n,Wn)),as.normalize(),ka.crossVectors(Wn,as),s[0]=as.x,s[4]=ka.x,s[8]=Wn.x,s[1]=as.y,s[5]=ka.y,s[9]=Wn.y,s[2]=as.z,s[6]=ka.z,s[10]=Wn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],g=n[2],x=n[6],m=n[10],p=n[14],v=n[3],w=n[7],M=n[11],b=n[15],y=s[0],_=s[4],S=s[8],R=s[12],E=s[1],L=s[5],N=s[9],C=s[13],D=s[2],F=s[6],I=s[10],U=s[14],X=s[3],W=s[7],q=s[11],k=s[15];return r[0]=o*y+a*E+l*D+c*X,r[4]=o*_+a*L+l*F+c*W,r[8]=o*S+a*N+l*I+c*q,r[12]=o*R+a*C+l*U+c*k,r[1]=h*y+u*E+d*D+f*X,r[5]=h*_+u*L+d*F+f*W,r[9]=h*S+u*N+d*I+f*q,r[13]=h*R+u*C+d*U+f*k,r[2]=g*y+x*E+m*D+p*X,r[6]=g*_+x*L+m*F+p*W,r[10]=g*S+x*N+m*I+p*q,r[14]=g*R+x*C+m*U+p*k,r[3]=v*y+w*E+M*D+b*X,r[7]=v*_+w*L+M*F+b*W,r[11]=v*S+w*N+M*I+b*q,r[15]=v*R+w*C+M*U+b*k,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],g=t[3],x=t[7],m=t[11],p=t[15],v=l*f-c*d,w=a*f-c*u,M=a*d-l*u,b=o*f-c*h,y=o*d-l*h,_=o*u-a*h;return e*(x*v-m*w+p*M)-n*(g*v-m*b+p*y)+s*(g*w-x*b+p*_)-r*(g*M-x*y+m*_)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],h=t[10];return e*(o*h-a*c)-n*(r*h-a*l)+s*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],g=t[12],x=t[13],m=t[14],p=t[15],v=e*a-n*o,w=e*l-s*o,M=e*c-r*o,b=n*l-s*a,y=n*c-r*a,_=s*c-r*l,S=h*x-u*g,R=h*m-d*g,E=h*p-f*g,L=u*m-d*x,N=u*p-f*x,C=d*p-f*m,D=v*C-w*N+M*L+b*E-y*R+_*S;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let F=1/D;return t[0]=(a*C-l*N+c*L)*F,t[1]=(s*N-n*C-r*L)*F,t[2]=(x*_-m*y+p*b)*F,t[3]=(d*y-u*_-f*b)*F,t[4]=(l*E-o*C-c*R)*F,t[5]=(e*C-s*E+r*R)*F,t[6]=(m*M-g*_-p*w)*F,t[7]=(h*_-d*M+f*w)*F,t[8]=(o*N-a*E+c*S)*F,t[9]=(n*E-e*N-r*S)*F,t[10]=(g*y-x*M+p*v)*F,t[11]=(u*M-h*y-f*v)*F,t[12]=(a*R-o*L-l*S)*F,t[13]=(e*L-n*R+s*S)*F,t[14]=(x*w-g*b-m*v)*F,t[15]=(h*b-u*w+d*v)*F,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,d=r*c,f=r*h,g=r*u,x=o*h,m=o*u,p=a*u,v=l*c,w=l*h,M=l*u,b=n.x,y=n.y,_=n.z;return s[0]=(1-(x+p))*b,s[1]=(f+M)*b,s[2]=(g-w)*b,s[3]=0,s[4]=(f-M)*y,s[5]=(1-(d+p))*y,s[6]=(m+v)*y,s[7]=0,s[8]=(g+w)*_,s[9]=(m-v)*_,s[10]=(1-(d+x))*_,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=dr.set(s[0],s[1],s[2]).length(),a=dr.set(s[4],s[5],s[6]).length(),l=dr.set(s[8],s[9],s[10]).length();r<0&&(o=-o),ui.copy(this);let c=1/o,h=1/a,u=1/l;return ui.elements[0]*=c,ui.elements[1]*=c,ui.elements[2]*=c,ui.elements[4]*=h,ui.elements[5]*=h,ui.elements[6]*=h,ui.elements[8]*=u,ui.elements[9]*=u,ui.elements[10]*=u,e.setFromRotationMatrix(ui),n.x=o,n.y=a,n.z=l,this}makePerspective(t,e,n,s,r,o,a=ei,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(n-s),d=(e+t)/(e-t),f=(n+s)/(n-s),g,x;if(l)g=r/(o-r),x=o*r/(o-r);else if(a===ei)g=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===Lr)g=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=ei,l=!1){let c=this.elements,h=2/(e-t),u=2/(n-s),d=-(e+t)/(e-t),f=-(n+s)/(n-s),g,x;if(l)g=1/(o-r),x=o/(o-r);else if(a===ei)g=-2/(o-r),x=-(o+r)/(o-r);else if(a===Lr)g=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};nc.prototype.isMatrix4=!0;var Me=nc,dr=new z,ui=new Me,N0=new z(0,0,0),U0=new z(1,1,1),as=new z,ka=new z,Wn=new z,gd=new Me,xd=new ii,Li=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(oe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-oe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(oe(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-oe(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(oe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-oe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Jt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return gd.makeRotationFromQuaternion(t),this.setFromRotationMatrix(gd,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return xd.setFromEuler(this),this.setFromQuaternion(xd,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Li.DEFAULT_ORDER="XYZ";var Uo=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},F0=0,_d=new z,pr=new ii,Vi=new Me,Ga=new z,xo=new z,O0=new z,B0=new ii,vd=new z(1,0,0),yd=new z(0,1,0),Md=new z(0,0,1),bd={type:"added"},z0={type:"removed"},mr={type:"childadded",child:null},kh={type:"childremoved",child:null},Gh=!0,Vh=!0,gn=class i extends Pi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:F0++}),this.uuid=_s(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new z,e=new Li,n=new ii,s=new z(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Me},normalMatrix:{value:new Qt}}),this.matrix=new Me,this.matrixWorld=new Me,this.matrixAutoUpdate=Gh,this.matrixWorldAutoUpdate=Vh,this.matrixWorldNeedsUpdate=!1,this.layers=new Uo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return pr.setFromAxisAngle(t,e),this.quaternion.multiply(pr),this}rotateOnWorldAxis(t,e){return pr.setFromAxisAngle(t,e),this.quaternion.premultiply(pr),this}rotateX(t){return this.rotateOnAxis(vd,t)}rotateY(t){return this.rotateOnAxis(yd,t)}rotateZ(t){return this.rotateOnAxis(Md,t)}translateOnAxis(t,e){return _d.copy(t).applyQuaternion(this.quaternion),this.position.add(_d.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(vd,t)}translateY(t){return this.translateOnAxis(yd,t)}translateZ(t){return this.translateOnAxis(Md,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Vi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ga.copy(t):Ga.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),xo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Vi.lookAt(xo,Ga,this.up):Vi.lookAt(Ga,xo,this.up),this.quaternion.setFromRotationMatrix(Vi),s&&(Vi.extractRotation(s.matrixWorld),pr.setFromRotationMatrix(Vi),this.quaternion.premultiply(pr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(qt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(bd),mr.child=t,this.dispatchEvent(mr),mr.child=null):qt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(z0),kh.child=t,this.dispatchEvent(kh),kh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Vi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Vi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Vi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(bd),mr.child=t,this.dispatchEvent(mr),mr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xo,t,O0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xo,B0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),d=o(t.skeletons),f=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return ni('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Gh}static set DEFAULT_MATRIX_AUTO_UPDATE(t){ni('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Gh=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return ni('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Vh}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){ni('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Vh=t}};gn.DEFAULT_UP=new z(0,1,0);var Ze=class extends gn{constructor(){super(),this.isGroup=!0,this.type="Group"}},k0={type:"move"},Ur=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ze,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ze,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ze,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,n),p=this._getHandJoint(c,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;c.inputState.pinching&&d>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(k0)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Ze;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Up={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},fi={h:0,s:0,l:0},Ls={h:0,s:0,l:0};function Hh(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var kt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=wn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ge.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=ge.workingColorSpace){return this.r=t,this.g=e,this.b=n,ge.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=ge.workingColorSpace){if(t=I0(t,1),e=oe(e,0,1),n=oe(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Hh(o,r,t+1/3),this.g=Hh(o,r,t),this.b=Hh(o,r,t-1/3)}return ge.colorSpaceToWorking(this,s),this}setStyle(t,e=wn){function n(r){r!==void 0&&parseFloat(r)<1&&Jt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Jt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);Jt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=wn){let n=Up[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Jt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Yi(t.r),this.g=Yi(t.g),this.b=Yi(t.b),this}copyLinearToSRGB(t){return this.r=Ir(t.r),this.g=Ir(t.g),this.b=Ir(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=wn){return ge.workingToColorSpace(pn.copy(this),t),Math.round(oe(pn.r*255,0,255))*65536+Math.round(oe(pn.g*255,0,255))*256+Math.round(oe(pn.b*255,0,255))}getHexString(t=wn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ge.workingColorSpace){ge.workingToColorSpace(pn.copy(this),e);let n=pn.r,s=pn.g,r=pn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ge.workingColorSpace){return ge.workingToColorSpace(pn.copy(this),e),t.r=pn.r,t.g=pn.g,t.b=pn.b,t}getStyle(t=wn){ge.workingToColorSpace(pn.copy(this),t);let e=pn.r,n=pn.g,s=pn.b;return t!==wn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(fi),this.setHSL(fi.h+t,fi.s+e,fi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(fi),t.getHSL(Ls),fi.s===0&&(fi.h=Ls.h),Ls.s===0&&(Ls.h=fi.h);let n=Uh(fi.h,Ls.h,e),s=Uh(fi.s,Ls.s,e),r=Uh(fi.l,Ls.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},pn=new kt;kt.NAMES=Up;var Fo=class i{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new kt(t),this.density=e}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}},Oo=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new kt(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Os=class extends gn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Li,this.environmentIntensity=1,this.environmentRotation=new Li,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},di=new z,Hi=new z,Wh=new z,Wi=new z,gr=new z,xr=new z,Sd=new z,Xh=new z,qh=new z,Yh=new z,Zh=new Ie,Jh=new Ie,$h=new Ie,Fr=class i{constructor(t=new z,e=new z,n=new z){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),di.subVectors(t,e),s.cross(di);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){di.subVectors(s,e),Hi.subVectors(n,e),Wh.subVectors(t,e);let o=di.dot(di),a=di.dot(Hi),l=di.dot(Wh),c=Hi.dot(Hi),h=Hi.dot(Wh),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-a*h)*d,g=(o*h-a*l)*d;return r.set(1-f-g,g,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Wi)===null?!1:Wi.x>=0&&Wi.y>=0&&Wi.x+Wi.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,Wi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Wi.x),l.addScaledVector(o,Wi.y),l.addScaledVector(a,Wi.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return Zh.setScalar(0),Jh.setScalar(0),$h.setScalar(0),Zh.fromBufferAttribute(t,e),Jh.fromBufferAttribute(t,n),$h.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Zh,r.x),o.addScaledVector(Jh,r.y),o.addScaledVector($h,r.z),o}static isFrontFacing(t,e,n,s){return di.subVectors(n,e),Hi.subVectors(t,e),di.cross(Hi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return di.subVectors(this.c,this.b),Hi.subVectors(this.a,this.b),di.cross(Hi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;gr.subVectors(s,n),xr.subVectors(r,n),Xh.subVectors(t,n);let l=gr.dot(Xh),c=xr.dot(Xh);if(l<=0&&c<=0)return e.copy(n);qh.subVectors(t,s);let h=gr.dot(qh),u=xr.dot(qh);if(h>=0&&u<=h)return e.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),e.copy(n).addScaledVector(gr,o);Yh.subVectors(t,r);let f=gr.dot(Yh),g=xr.dot(Yh);if(g>=0&&f<=g)return e.copy(r);let x=f*c-l*g;if(x<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(n).addScaledVector(xr,a);let m=h*g-f*u;if(m<=0&&u-h>=0&&f-g>=0)return Sd.subVectors(r,s),a=(u-h)/(u-h+(f-g)),e.copy(s).addScaledVector(Sd,a);let p=1/(m+x+d);return o=x*p,a=d*p,e.copy(n).addScaledVector(gr,o).addScaledVector(xr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Di=class{constructor(t=new z(1/0,1/0,1/0),e=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(pi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(pi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=pi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,pi):pi.fromBufferAttribute(r,o),pi.applyMatrix4(t.matrixWorld),this.expandByPoint(pi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Va.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Va.copy(n.boundingBox)),Va.applyMatrix4(t.matrixWorld),this.union(Va)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,pi),pi.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(_o),Ha.subVectors(this.max,_o),_r.subVectors(t.a,_o),vr.subVectors(t.b,_o),yr.subVectors(t.c,_o),!Kh(G0,_r,vr,yr,Ha)))return!1;ls.subVectors(vr,_r),cs.subVectors(yr,vr),Ds.subVectors(_r,yr);let e=[0,-ls.z,ls.y,0,-cs.z,cs.y,0,-Ds.z,Ds.y,ls.z,0,-ls.x,cs.z,0,-cs.x,Ds.z,0,-Ds.x,-ls.y,ls.x,0,-cs.y,cs.x,0,-Ds.y,Ds.x,0];return Kh(e,_r,vr,yr,Ha)?(Wa.crossVectors(ls,cs),e=[Wa.x,Wa.y,Wa.z],Kh(e,_r,vr,yr,Ha)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,pi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(pi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Xi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Xi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Xi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Xi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Xi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Xi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Xi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Xi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Xi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Xi=[new z,new z,new z,new z,new z,new z,new z,new z],pi=new z,Va=new Di,_r=new z,vr=new z,yr=new z,ls=new z,cs=new z,Ds=new z,_o=new z,Ha=new z,Wa=new z,Ns=new z,G0=[1,0,0,0,1,0,0,0,1];function Kh(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Ns.fromArray(i,r);let a=s.x*Math.abs(Ns.x)+s.y*Math.abs(Ns.y)+s.z*Math.abs(Ns.z),l=t.dot(Ns),c=e.dot(Ns),h=n.dot(Ns);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Qe=new z,Xa=new ct,V0=0,Xe=class extends Pi{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:V0++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Gu,this.updateRanges=[],this.gpuType=In,this.version=0,this._normalizationScale=t!==void 0?Hc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Xa.fromBufferAttribute(this,e),Xa.applyMatrix3(t),this.setXY(e,Xa.x,Xa.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Qe.fromBufferAttribute(this,e),Qe.applyMatrix3(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Qe.fromBufferAttribute(this,e),Qe.applyMatrix4(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Qe.fromBufferAttribute(this,e),Qe.applyNormalMatrix(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Qe.fromBufferAttribute(this,e),Qe.transformDirection(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Dp(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Np(t,this.array)}};var Or=class extends Xe{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Br=class extends Xe{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Lt=class extends Xe{constructor(t,e,n){super(new Float32Array(t),e,n)}},H0=new Di,vo=new z,Qh=new z,Zi=class{constructor(t=new z,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):H0.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;vo.subVectors(t,this.center);let e=vo.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(vo,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Qh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(vo.copy(t.center).add(Qh)),this.expandByPoint(vo.copy(t.center).sub(Qh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},W0=0,ti=new Me,jh=new gn,Mr=new z,Xn=new Di,yo=new Di,Ai=new z,qa=new z,Ya=new z,fe=class i extends Pi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:W0++}),this.uuid=_s(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(E0(t)?Br:Or)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Qt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return ti.makeRotationFromQuaternion(t),this.applyMatrix4(ti),this}rotateX(t){return ti.makeRotationX(t),this.applyMatrix4(ti),this}rotateY(t){return ti.makeRotationY(t),this.applyMatrix4(ti),this}rotateZ(t){return ti.makeRotationZ(t),this.applyMatrix4(ti),this}translate(t,e,n){return ti.makeTranslation(t,e,n),this.applyMatrix4(ti),this}scale(t,e,n){return ti.makeScale(t,e,n),this.applyMatrix4(ti),this}lookAt(t){return jh.lookAt(t),jh.updateMatrix(),this.applyMatrix4(jh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Mr).negate(),this.translate(Mr.x,Mr.y,Mr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Lt(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Jt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Di);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){qt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Xn.setFromBufferAttribute(r),this.morphTargetsRelative?(qa.addVectors(this.boundingBox.min,Xn.min),Ya.addVectors(this.boundingBox.max,Xn.max),this.boundingBox.expandByPoint(qa),this.boundingBox.expandByPoint(Ya)):(this.boundingBox.expandByPoint(Xn.min),this.boundingBox.expandByPoint(Xn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&qt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Zi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){qt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(t){let n=this.boundingSphere.center;if(Xn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];yo.setFromBufferAttribute(a),this.morphTargetsRelative?(qa.addVectors(Xn.min,yo.min),Ya.addVectors(Xn.max,yo.max),Xn.expandByPoint(qa),Xn.expandByPoint(Ya)):(Xn.expandByPoint(yo.min),Xn.expandByPoint(yo.max))}Xn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Ai.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Ai));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Ai.fromBufferAttribute(a,c),l&&(Mr.fromBufferAttribute(t,c),Ai.add(Mr)),s=Math.max(s,n.distanceToSquared(Ai))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&qt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){qt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Xe(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let R=0;R<n.count;R++)a[R]=new z,l[R]=new z;let h=new z,u=new z,d=new z,f=new ct,g=new ct,x=new ct,m=new z,p=new z;function v(R,E,L){c[R]=c[E]=c[L]=1,h.fromBufferAttribute(n,R),u.fromBufferAttribute(n,E),d.fromBufferAttribute(n,L),f.fromBufferAttribute(r,R),g.fromBufferAttribute(r,E),x.fromBufferAttribute(r,L),u.sub(h),d.sub(h),g.sub(f),x.sub(f);let N=1/(g.x*x.y-x.x*g.y);isFinite(N)&&(m.copy(u).multiplyScalar(x.y).addScaledVector(d,-g.y).multiplyScalar(N),p.copy(d).multiplyScalar(g.x).addScaledVector(u,-x.x).multiplyScalar(N),a[R].add(m),a[E].add(m),a[L].add(m),l[R].add(p),l[E].add(p),l[L].add(p))}let w=this.groups;w.length===0&&(w=[{start:0,count:t.count}]);for(let R=0,E=w.length;R<E;++R){let L=w[R],N=L.start,C=L.count;for(let D=N,F=Math.min(t.count,N+C);D<F;D+=3)v(t.getX(D+0),t.getX(D+1),t.getX(D+2))}let M=new z,b=new z,y=new z,_=new z;function S(R){y.fromBufferAttribute(s,R),_.copy(y);let E=a[R];M.copy(E),M.sub(y.multiplyScalar(y.dot(E))).normalize(),M.lengthSq()===0&&(Math.abs(_.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(_,M).normalize()),b.crossVectors(_,E);let N=b.dot(l[R])<0?-1:1;o.setXYZW(R,M.x,M.y,M.z,N)}for(let R=0,E=n.count;R<E;++R)c[R]&&S(R);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Xe(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new z,r=new z,o=new z,a=new z,l=new z,c=new z,h=new z,u=new z;if(t)for(let d=0,f=t.count;d<f;d+=3){let g=t.getX(d+0),x=t.getX(d+1),m=t.getX(d+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ai.fromBufferAttribute(t,e),Ai.normalize(),t.setXYZ(e,Ai.x,Ai.y,Ai.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h),f=0,g=0;for(let x=0,m=l.length;x<m;x++){a.isInterleavedBufferAttribute?f=l[x]*a.data.stride+a.offset:f=l[x]*h;for(let p=0;p<h;p++)d[g++]=c[f++]}return new Xe(d,h,u)}if(this.index===null)return Jt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=t(d,n);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Bo=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Gu,this.updateRanges=[],this.version=0,this.uuid=_s()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=wd(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=wd(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function wd(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=_s()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var Sn=new z,zr=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?Hc(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Sn.fromBufferAttribute(this,e),Sn.applyMatrix4(t),this.setXYZ(e,Sn.x,Sn.y,Sn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Sn.fromBufferAttribute(this,e),Sn.applyNormalMatrix(t),this.setXYZ(e,Sn.x,Sn.y,Sn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Sn.fromBufferAttribute(this,e),Sn.transformDirection(t),this.setXYZ(e,Sn.x,Sn.y,Sn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){Do("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Xe(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Do("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Dp(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Np(t,this.data.array)}},tu=new z,X0=new z,q0=new Qt,mi=class{constructor(t=new z(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=tu.subVectors(n,e).cross(X0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(tu),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||q0.getNormalMatrix(t),s=this.coplanarPoint(tu).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Y0=0,gi=class extends Pi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Y0++}),this.uuid=_s(),this.name="",this.type="Material",this.blending=Yr,this.side=Ni,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=bu,this.blendDst=Su,this.blendEquation=Ys,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new kt(0,0,0),this.blendAlpha=0,this.depthFunc=Pr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Sp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=yl,this.stencilZFail=yl,this.stencilZPass=yl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Jt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Jt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new kt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new mi().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ct().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ct().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},kr=class extends gi{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new kt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},br,Mo=new z,Sr=new z,wr=new z,Ar=new ct,bo=new ct,Fp=new Me,Za=new z,So=new z,Ja=new z,Ad=new ct,eu=new ct,Td=new ct,zo=class extends gn{constructor(t=new kr){if(super(),this.isSprite=!0,this.type="Sprite",br===void 0){br=new fe;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Bo(e,5);br.setIndex([0,1,2,0,2,3]),br.setAttribute("position",new zr(n,3,0,!1)),br.setAttribute("uv",new zr(n,2,3,!1))}this.geometry=br,this.material=t,this.center=new ct(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&qt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Sr.setFromMatrixScale(this.matrixWorld),Fp.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),wr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Sr.multiplyScalar(-wr.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;$a(Za.set(-.5,-.5,0),wr,o,Sr,s,r),$a(So.set(.5,-.5,0),wr,o,Sr,s,r),$a(Ja.set(.5,.5,0),wr,o,Sr,s,r),Ad.set(0,0),eu.set(1,0),Td.set(1,1);let a=t.ray.intersectTriangle(Za,So,Ja,!1,Mo);if(a===null&&($a(So.set(-.5,.5,0),wr,o,Sr,s,r),eu.set(0,1),a=t.ray.intersectTriangle(Za,Ja,So,!1,Mo),a===null))return;let l=t.ray.origin.distanceTo(Mo);l<t.near||l>t.far||e.push({distance:l,point:Mo.clone(),uv:Fr.getInterpolation(Mo,Za,So,Ja,Ad,eu,Td,new ct),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this.count=t.count,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e.object.count=this.count,e}};function $a(i,t,e,n,s,r){Ar.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(bo.x=r*Ar.x-s*Ar.y,bo.y=s*Ar.x+r*Ar.y):bo.copy(Ar),i.copy(t),i.x+=bo.x,i.y+=bo.y,i.applyMatrix4(Fp)}var qi=new z,nu=new z,Ka=new z,Qa=new z,ko=class{constructor(t=new z,e=new z(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,qi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=qi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(qi.copy(this.origin).addScaledVector(this.direction,e),qi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){nu.copy(t).add(e).multiplyScalar(.5),Ka.copy(e).sub(t).normalize(),Qa.copy(this.origin).sub(nu);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Ka),a=Qa.dot(this.direction),l=-Qa.dot(Ka),c=Qa.lengthSq(),h=Math.abs(1-o*o),u,d,f,g;if(h>0)if(u=o*l-a,d=o*a-l,g=r*h,u>=0)if(d>=-g)if(d<=g){let x=1/h;u*=x,d*=x,f=u*(u+o*d+2*a)+d*(o*u+d+2*l)+c}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(nu).addScaledVector(Ka,d),f}intersectSphere(t,e){if(t.radius<0)return null;qi.subVectors(t.center,this.origin);let n=qi.dot(this.direction),s=qi.dot(qi)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,qi)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,u=t.x-o.x,d=t.y-o.y,f=t.z-o.z,g=e.x-o.x,x=e.y-o.y,m=e.z-o.z,p=n.x-o.x,v=n.y-o.y,w=n.z-o.z,M=Math.abs(l),b=Math.abs(c),y=Math.abs(h),_,S,R,E,L,N,C,D,F,I,U,X;if(M>=b&&M>=y?(R=l,N=u,F=g,X=p,l>=0?(_=c,S=h,E=d,L=f,C=x,D=m,I=v,U=w):(_=h,S=c,E=f,L=d,C=m,D=x,I=w,U=v)):b>=y?(R=c,N=d,F=x,X=v,c>=0?(_=h,S=l,E=f,L=u,C=m,D=g,I=w,U=p):(_=l,S=h,E=u,L=f,C=g,D=m,I=p,U=w)):(R=h,N=f,F=m,X=w,h>=0?(_=l,S=c,E=u,L=d,C=g,D=x,I=p,U=v):(_=c,S=l,E=d,L=u,C=x,D=g,I=v,U=p)),R===0)return null;let W=_/R,q=S/R,k=1/R,$=E-W*N,et=L-q*N,O=C-W*F,Y=D-q*F,at=I-W*X,lt=U-q*X,G=at*Y-lt*O,tt=$*lt-et*at,Ot=O*et-Y*$;if(s){if(G<0||tt<0||Ot<0)return null}else if((G<0||tt<0||Ot<0)&&(G>0||tt>0||Ot>0))return null;let Pt=G+tt+Ot;if(Pt===0)return null;let Gt=k*(G*N+tt*F+Ot*X);return(Pt>0?Gt<0:Gt>0)?null:this.at(Gt/Pt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ge=class extends gi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new kt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Li,this.combine=ic,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Ed=new Me,Us=new ko,ja=new Zi,Cd=new z,tl=new z,el=new z,nl=new z,Rd=new z,Id=new z,Pd=new z,il=new ct,sl=new ct,rl=new ct,iu=new Ie,ol=new Ie,Ld=new z,al=new z,ae=class extends gn{constructor(t=new fe,e=new Ge){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],o=s.morphAttributes[t],a=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(o&&l){ol.setScalar(0);for(let c=0,h=o.length;c<h;c++){let u=l[c];u!==0&&(iu.fromBufferAttribute(o[c],e),a?ol.addScaledVector(iu,u):ol.addScaledVector(iu.sub(n),u))}n.add(ol)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ja.copy(n.boundingSphere),ja.applyMatrix4(r),Us.copy(t.ray).recast(t.near),!(ja.containsPoint(Us.origin)===!1&&(Us.intersectSphere(ja,Cd)===null||Us.origin.distanceToSquared(Cd)>(t.far-t.near)**2))&&(Ed.copy(r).invert(),Us.copy(t.ray).applyMatrix4(Ed),!(n.boundingBox!==null&&Us.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Us)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){let m=d[g],p=o[m.materialIndex],v=Math.max(m.start,f.start),w=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let M=v,b=w;M<b;M+=3){let y=a.getX(M),_=a.getX(M+1),S=a.getX(M+2);s=ll(this,p,t,n,c,h,u,y,_,S),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let m=g,p=x;m<p;m+=3){let v=a.getX(m),w=a.getX(m+1),M=a.getX(m+2);s=ll(this,o,t,n,c,h,u,v,w,M),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){let m=d[g],p=o[m.materialIndex],v=Math.max(m.start,f.start),w=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let M=v,b=w;M<b;M+=3){let y=M,_=M+1,S=M+2;s=ll(this,p,t,n,c,h,u,y,_,S),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let m=g,p=x;m<p;m+=3){let v=m,w=m+1,M=m+2;s=ll(this,o,t,n,c,h,u,v,w,M),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function Z0(i,t,e,n,s,r,o,a){let l;if(t.side===Rn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===Ni,a),l===null)return null;al.copy(a),al.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(al);return c<e.near||c>e.far?null:{distance:c,point:al.clone(),object:i}}function ll(i,t,e,n,s,r,o,a,l,c){i.getVertexAttribute("position",a,tl),i.getVertexAttribute("position",l,el),i.getVertexAttribute("position",c,nl);let h=Z0(i,t,e,n,tl,el,nl,Ld);if(h){let u=new z;Fr.getBarycoord(Ld,tl,el,nl,u),s&&(i.getVertexAttribute("uv",a,il),i.getVertexAttribute("uv",l,sl),i.getVertexAttribute("uv",c,rl),h.uv=new ct().addScaledVector(il,u.x).addScaledVector(sl,u.y).addScaledVector(rl,u.z)),r&&(i.getVertexAttribute("uv1",a,il),i.getVertexAttribute("uv1",l,sl),i.getVertexAttribute("uv1",c,rl),h.uv1=new ct().addScaledVector(il,u.x).addScaledVector(sl,u.y).addScaledVector(rl,u.z)),o&&(i.getVertexAttribute("normal",a,Rd),i.getVertexAttribute("normal",l,Id),i.getVertexAttribute("normal",c,Pd),h.normal=new z().addScaledVector(Rd,u.x).addScaledVector(Id,u.y).addScaledVector(Pd,u.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new z,materialIndex:0};Fr.getNormal(tl,el,nl,d.normal),h.face=d,h.barycoord=u}return h}var Ji=class extends En{constructor(t=null,e=1,n=1,s,r,o,a,l,c=ke,h=ke,u,d){super(null,o,a,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var $i=class extends Xe{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Tr=new Me,Dd=new Me,cl=[],Nd=new Di,J0=new Me,wo=new ae,Ao=new Zi,Go=class extends ae{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new $i(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,J0)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Di),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Tr),Nd.copy(t.boundingBox).applyMatrix4(Tr),this.boundingBox.union(Nd)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Zi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Tr),Ao.copy(t.boundingSphere).applyMatrix4(Tr),this.boundingSphere.union(Ao)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(wo.geometry=this.geometry,wo.material=this.material,wo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ao.copy(this.boundingSphere),Ao.applyMatrix4(n),t.ray.intersectsSphere(Ao)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Tr),Dd.multiplyMatrices(n,Tr),wo.matrixWorld=Dd,wo.raycast(t,cl);for(let o=0,a=cl.length;o<a;o++){let l=cl[o];l.instanceId=r,l.object=this,e.push(l)}cl.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new $i(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ji(new Float32Array(s*this.count),s,this.count,lc,In));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Fs=new Zi,$0=new ct(.5,.5),hl=new z,us=class{constructor(t=new mi,e=new mi,n=new mi,s=new mi,r=new mi,o=new mi){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=ei,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],f=r[7],g=r[8],x=r[9],m=r[10],p=r[11],v=r[12],w=r[13],M=r[14],b=r[15];if(s[0].setComponents(c-o,f-h,p-g,b-v).normalize(),s[1].setComponents(c+o,f+h,p+g,b+v).normalize(),s[2].setComponents(c+a,f+u,p+x,b+w).normalize(),s[3].setComponents(c-a,f-u,p-x,b-w).normalize(),n)s[4].setComponents(l,d,m,M).normalize(),s[5].setComponents(c-l,f-d,p-m,b-M).normalize();else if(s[4].setComponents(c-l,f-d,p-m,b-M).normalize(),e===ei)s[5].setComponents(c+l,f+d,p+m,b+M).normalize();else if(e===Lr)s[5].setComponents(l,d,m,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Fs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Fs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Fs)}intersectsSprite(t){Fs.center.set(0,0,0);let e=$0.distanceTo(t.center);return Fs.radius=.7071067811865476+e,Fs.applyMatrix4(t.matrixWorld),this.intersectsSphere(Fs)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(hl.x=s.normal.x>0?t.max.x:t.min.x,hl.y=s.normal.y>0?t.max.y:t.min.y,hl.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(hl)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Ud=new Me,Nl=class i{constructor(){this.coordinateSystem=ei,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Ud.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new us),n[s].setFromProjectionMatrix(Ud,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new us),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Bs=class extends gi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new kt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Fd=new Me,fu=new ko,ul=new Zi,fl=new z,Gr=class extends gn{constructor(t=new fe,e=new Bs){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ul.copy(n.boundingSphere),ul.applyMatrix4(s),ul.radius+=r,t.ray.intersectsSphere(ul)===!1)return;Fd.copy(s).invert(),fu.copy(t.ray).applyMatrix4(Fd);let a=r/s.getMaxScaleOnAxis(),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){let d=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let g=d,x=f;g<x;g++){let m=c.getX(g);fl.fromBufferAttribute(u,m),Od(fl,m,l,s,t,e,this)}}else{let d=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let g=d,x=f;g<x;g++)fl.fromBufferAttribute(u,g),Od(fl,g,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Od(i,t,e,n,s,r,o){let a=fu.distanceSqToPoint(i);if(a<e){let l=new z;fu.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Vo=class extends En{constructor(t=[],e=ji,n,s,r,o,a,l,c,h){super(t,e,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Ki=class extends En{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Qi=class extends En{constructor(t,e,n=vi,s,r,o,a=ke,l=ke,c,h=Ii,u=1){if(h!==Ii&&h!==Ui)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:u};super(d,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Nr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Ho=class extends Qi{constructor(t,e=vi,n=ji,s,r,o=ke,a=ke,l,c=Ii){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,n,s,r,o,a,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Wo=class extends En{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Ve=class i extends fe{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],d=0,f=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,s,o,2),g("x","z","y",1,-1,t,n,-e,s,o,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Lt(c,3)),this.setAttribute("normal",new Lt(h,3)),this.setAttribute("uv",new Lt(u,2));function g(x,m,p,v,w,M,b,y,_,S,R){let E=M/_,L=b/S,N=M/2,C=b/2,D=y/2,F=_+1,I=S+1,U=0,X=0,W=new z;for(let q=0;q<I;q++){let k=q*L-C;for(let $=0;$<F;$++){let et=$*E-N;W[x]=et*v,W[m]=k*w,W[p]=D,c.push(W.x,W.y,W.z),W[x]=0,W[m]=0,W[p]=y>0?1:-1,h.push(W.x,W.y,W.z),u.push($/_),u.push(1-q/S),U+=1}}for(let q=0;q<S;q++)for(let k=0;k<_;k++){let $=d+k+F*q,et=d+k+F*(q+1),O=d+(k+1)+F*(q+1),Y=d+(k+1)+F*q;l.push($,et,Y),l.push(et,O,Y),X+=6}a.addGroup(f,X,R),f+=X,d+=U}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Vr=class i extends fe{constructor(t=1,e=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:s,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let o=[],a=[],l=[],c=[],h=e/2,u=Math.PI/2*t,d=e,f=2*u+d,g=n*2+r,x=s+1,m=new z,p=new z;for(let v=0;v<=g;v++){let w=0,M=0,b=0,y=0;if(v<=n){let R=v/n,E=R*Math.PI/2;M=-h-t*Math.cos(E),b=t*Math.sin(E),y=-t*Math.cos(E),w=R*u}else if(v<=n+r){let R=(v-n)/r;M=-h+R*e,b=t,y=0,w=u+R*d}else{let R=(v-n-r)/n,E=R*Math.PI/2;M=h+t*Math.sin(E),b=t*Math.cos(E),y=t*Math.sin(E),w=u+d+R*u}let _=Math.max(0,Math.min(1,w/f)),S=0;v===0?S=-.5/s:v===g&&(S=.5/s);for(let R=0;R<=s;R++){let E=R/s,L=E*Math.PI*2,N=Math.sin(L),C=Math.cos(L);p.x=-b*C,p.y=M,p.z=b*N,a.push(p.x,p.y,p.z),m.set(-b*C,y,b*N),m.normalize(),l.push(m.x,m.y,m.z),c.push(E+S,_)}if(v>0){let R=(v-1)*x;for(let E=0;E<s;E++){let L=R+E,N=R+E+1,C=v*x+E,D=v*x+E+1;o.push(L,N,C),o.push(N,D,C)}}}this.setIndex(o),this.setAttribute("position",new Lt(a,3)),this.setAttribute("normal",new Lt(l,3)),this.setAttribute("uv",new Lt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},zs=class i extends fe{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new z,h=new ct;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){let f=n+u/e*s;c.x=t*Math.cos(f),c.y=t*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[d]/t+1)/2,h.y=(o[d+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Lt(o,3)),this.setAttribute("normal",new Lt(a,3)),this.setAttribute("uv",new Lt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},nn=class i extends fe{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],g=0,x=[],m=n/2,p=0;v(),o===!1&&(t>0&&w(!0),e>0&&w(!1)),this.setIndex(h),this.setAttribute("position",new Lt(u,3)),this.setAttribute("normal",new Lt(d,3)),this.setAttribute("uv",new Lt(f,2));function v(){let M=new z,b=new z,y=0,_=(e-t)/n;for(let S=0;S<=r;S++){let R=[],E=S/r,L=E*(e-t)+t;for(let N=0;N<=s;N++){let C=N/s,D=C*l+a,F=Math.sin(D),I=Math.cos(D);b.x=L*F,b.y=-E*n+m,b.z=L*I,u.push(b.x,b.y,b.z),M.set(F,_,I).normalize(),d.push(M.x,M.y,M.z),f.push(C,1-E),R.push(g++)}x.push(R)}for(let S=0;S<s;S++)for(let R=0;R<r;R++){let E=x[R][S],L=x[R+1][S],N=x[R+1][S+1],C=x[R][S+1];(t>0||R!==0)&&(h.push(E,L,C),y+=3),(e>0||R!==r-1)&&(h.push(L,N,C),y+=3)}c.addGroup(p,y,0),p+=y}function w(M){let b=g,y=new ct,_=new z,S=0,R=M===!0?t:e,E=M===!0?1:-1;for(let N=1;N<=s;N++)u.push(0,m*E,0),d.push(0,E,0),f.push(.5,.5),g++;let L=g;for(let N=0;N<=s;N++){let D=N/s*l+a,F=Math.cos(D),I=Math.sin(D);_.x=R*I,_.y=m*E,_.z=R*F,u.push(_.x,_.y,_.z),d.push(0,E,0),y.x=F*.5+.5,y.y=I*.5*E+.5,f.push(y.x,y.y),g++}for(let N=0;N<s;N++){let C=b+N,D=L+N;M===!0?h.push(D,D+1,C):h.push(D+1,D,C),S+=3}c.addGroup(p,S,M===!0?1:2),p+=S}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},si=class i extends nn{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ul=class i extends fe{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),c(n),h(),this.setAttribute("position",new Lt(r,3)),this.setAttribute("normal",new Lt(r.slice(),3)),this.setAttribute("uv",new Lt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(v){let w=new z,M=new z,b=new z;for(let y=0;y<e.length;y+=3)f(e[y+0],w),f(e[y+1],M),f(e[y+2],b),l(w,M,b,v)}function l(v,w,M,b){let y=b+1,_=[];for(let S=0;S<=y;S++){_[S]=[];let R=v.clone().lerp(M,S/y),E=w.clone().lerp(M,S/y),L=y-S;for(let N=0;N<=L;N++)N===0&&S===y?_[S][N]=R:_[S][N]=R.clone().lerp(E,N/L)}for(let S=0;S<y;S++)for(let R=0;R<2*(y-S)-1;R++){let E=Math.floor(R/2);R%2===0?(d(_[S][E+1]),d(_[S+1][E]),d(_[S][E])):(d(_[S][E+1]),d(_[S+1][E+1]),d(_[S+1][E]))}}function c(v){let w=new z;for(let M=0;M<r.length;M+=3)w.x=r[M+0],w.y=r[M+1],w.z=r[M+2],w.normalize().multiplyScalar(v),r[M+0]=w.x,r[M+1]=w.y,r[M+2]=w.z}function h(){let v=new z;for(let w=0;w<r.length;w+=3){v.x=r[w+0],v.y=r[w+1],v.z=r[w+2];let M=m(v)/2/Math.PI+.5,b=p(v)/Math.PI+.5;o.push(M,1-b)}g(),u()}function u(){for(let v=0;v<o.length;v+=6){let w=o[v+0],M=o[v+2],b=o[v+4],y=Math.max(w,M,b),_=Math.min(w,M,b);y>.9&&_<.1&&(w<.2&&(o[v+0]+=1),M<.2&&(o[v+2]+=1),b<.2&&(o[v+4]+=1))}}function d(v){r.push(v.x,v.y,v.z)}function f(v,w){let M=v*3;w.x=t[M+0],w.y=t[M+1],w.z=t[M+2]}function g(){let v=new z,w=new z,M=new z,b=new z,y=new ct,_=new ct,S=new ct;for(let R=0,E=0;R<r.length;R+=9,E+=6){v.set(r[R+0],r[R+1],r[R+2]),w.set(r[R+3],r[R+4],r[R+5]),M.set(r[R+6],r[R+7],r[R+8]),y.set(o[E+0],o[E+1]),_.set(o[E+2],o[E+3]),S.set(o[E+4],o[E+5]),b.copy(v).add(w).add(M).divideScalar(3);let L=m(b);x(y,E+0,v,L),x(_,E+2,w,L),x(S,E+4,M,L)}}function x(v,w,M,b){b<0&&v.x===1&&(o[w]=v.x-1),M.x===0&&M.z===0&&(o[w]=b/2/Math.PI+.5)}function m(v){return Math.atan2(v.z,-v.x)}function p(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var qn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Jt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],d=n[s+1]-h,f=(o-h)/d;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new ct:new z);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new z,s=[],r=[],o=[],a=new z,l=new Me;for(let f=0;f<=t;f++){let g=f/t;s[f]=this.getTangentAt(g,new z)}r[0]=new z,o[0]=new z;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(oe(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,g))}o[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(oe(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],f*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Hr=class extends qn{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new ct){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Fl=class extends Hr{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Hu(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let d=(o-r)/c-(a-r)/(c+h)+(a-o)/h,f=(a-o)/h-(l-o)/(h+u)+(l-a)/u;d*=h,f*=h,s(o,a,d,f)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var Bd=new z,zd=new z,su=new Hu,ru=new Hu,ou=new Hu,Yn=class extends qn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new z){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(zd.subVectors(s[0],s[1]).add(s[0]),c=zd);let u=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Bd.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Bd),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(u),f),x=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),su.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,g,x,m),ru.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,g,x,m),ou.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,g,x,m)}else this.curveType==="catmullrom"&&(su.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),ru.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),ou.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(su.calc(l),ru.calc(l),ou.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new z().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function kd(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function K0(i,t){let e=1-i;return e*e*t}function Q0(i,t){return 2*(1-i)*i*t}function j0(i,t){return i*i*t}function Eo(i,t,e,n){return K0(i,t)+Q0(i,e)+j0(i,n)}function tg(i,t){let e=1-i;return e*e*e*t}function eg(i,t){let e=1-i;return 3*e*e*i*t}function ng(i,t){return 3*(1-i)*i*i*t}function ig(i,t){return i*i*i*t}function Co(i,t,e,n,s){return tg(i,t)+eg(i,e)+ng(i,n)+ig(i,s)}var Xo=class extends qn{constructor(t=new ct,e=new ct,n=new ct,s=new ct){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new ct){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Co(t,s.x,r.x,o.x,a.x),Co(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ol=class extends qn{constructor(t=new z,e=new z,n=new z,s=new z){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new z){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Co(t,s.x,r.x,o.x,a.x),Co(t,s.y,r.y,o.y,a.y),Co(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},qo=class extends qn{constructor(t=new ct,e=new ct){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ct){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ct){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Bl=class extends qn{constructor(t=new z,e=new z){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new z){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new z){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Yo=class extends qn{constructor(t=new ct,e=new ct,n=new ct){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ct){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Eo(t,s.x,r.x,o.x),Eo(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Zo=class extends qn{constructor(t=new z,e=new z,n=new z){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new z){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Eo(t,s.x,r.x,o.x),Eo(t,s.y,r.y,o.y),Eo(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Jo=class extends qn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ct){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(kd(a,l.x,c.x,h.x,u.x),kd(a,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new ct().fromArray(s))}return this}},zl=Object.freeze({__proto__:null,ArcCurve:Fl,CatmullRomCurve3:Yn,CubicBezierCurve:Xo,CubicBezierCurve3:Ol,EllipseCurve:Hr,LineCurve:qo,LineCurve3:Bl,QuadraticBezierCurve:Yo,QuadraticBezierCurve3:Zo,SplineCurve:Jo}),kl=class extends qn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new zl[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new zl[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},$o=class extends kl{constructor(t){super(),this.type="Path",this.currentPoint=new ct,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new qo(this.currentPoint.clone(),new ct(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Yo(this.currentPoint.clone(),new ct(t,e),new ct(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new Xo(this.currentPoint.clone(),new ct(t,e),new ct(n,s),new ct(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Jo(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,o,a,l),this}absellipse(t,e,n,s,r,o,a,l){let c=new Hr(t,e,n,s,r,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},xi=class extends $o{constructor(t){super(t),this.uuid=_s(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new $o().fromJSON(s))}return this}};function sg(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Op(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=cg(i,t,r,e)),i.length>80*e){a=i[0],l=i[1];let h=a,u=l;for(let d=e;d<s;d+=e){let f=i[d],g=i[d+1];f<a&&(a=f),g<l&&(l=g),f>h&&(h=f),g>u&&(u=g)}c=Math.max(h-a,u-l),c=c!==0?32767/c:0}return Ko(r,o,e,a,l,c,0),o}function Op(i,t,e,n,s){let r;if(s===yg(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=Gd(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=Gd(o/n|0,i[o],i[o+1],r);return r&&Wr(r,r.next)&&(jo(r),r=r.next),r}function ks(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Wr(e,e.next)||ze(e.prev,e,e.next)===0)){if(jo(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Ko(i,t,e,n,s,r,o){if(!i)return;!o&&r&&pg(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?og(i,n,s,r):rg(i)){t.push(l.i,i.i,c.i),jo(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=ag(ks(i),t),Ko(i,t,e,n,s,r,2)):o===2&&lg(i,t,e,n,s,r):Ko(ks(i),t,e,n,s,r,1);break}}}function rg(i){let t=i.prev,e=i,n=i.next;if(ze(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=Math.min(s,r,o),u=Math.min(a,l,c),d=Math.max(s,r,o),f=Math.max(a,l,c),g=n.next;for(;g!==t;){if(g.x>=h&&g.x<=d&&g.y>=u&&g.y<=f&&To(s,a,r,l,o,c,g.x,g.y)&&ze(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function og(i,t,e,n){let s=i.prev,r=i,o=i.next;if(ze(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,u=r.y,d=o.y,f=Math.min(a,l,c),g=Math.min(h,u,d),x=Math.max(a,l,c),m=Math.max(h,u,d),p=du(f,g,t,e,n),v=du(x,m,t,e,n),w=i.prevZ,M=i.nextZ;for(;w&&w.z>=p&&M&&M.z<=v;){if(w.x>=f&&w.x<=x&&w.y>=g&&w.y<=m&&w!==s&&w!==o&&To(a,h,l,u,c,d,w.x,w.y)&&ze(w.prev,w,w.next)>=0||(w=w.prevZ,M.x>=f&&M.x<=x&&M.y>=g&&M.y<=m&&M!==s&&M!==o&&To(a,h,l,u,c,d,M.x,M.y)&&ze(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;w&&w.z>=p;){if(w.x>=f&&w.x<=x&&w.y>=g&&w.y<=m&&w!==s&&w!==o&&To(a,h,l,u,c,d,w.x,w.y)&&ze(w.prev,w,w.next)>=0)return!1;w=w.prevZ}for(;M&&M.z<=v;){if(M.x>=f&&M.x<=x&&M.y>=g&&M.y<=m&&M!==s&&M!==o&&To(a,h,l,u,c,d,M.x,M.y)&&ze(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function ag(i,t){let e=i;do{let n=e.prev,s=e.next.next;!Wr(n,s)&&zp(n,e,e.next,s)&&Qo(n,s)&&Qo(s,n)&&(t.push(n.i,e.i,s.i),jo(e),jo(e.next),e=i=s),e=e.next}while(e!==i);return ks(e)}function lg(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&xg(o,a)){let l=kp(o,a);o=ks(o,o.next),l=ks(l,l.next),Ko(o,t,e,n,s,r,0),Ko(l,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function cg(i,t,e,n){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,l=r<o-1?t[r+1]*n:i.length,c=Op(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(gg(c))}s.sort(hg);for(let r=0;r<s.length;r++)e=ug(s[r],e);return e}function hg(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function ug(i,t){let e=fg(i,t);if(!e)return t;let n=kp(e,i);return ks(n,n.next),ks(e,e.next)}function fg(i,t){let e=t,n=i.x,s=i.y,r=-1/0,o;if(Wr(i,e))return e;do{if(Wr(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>r&&(r=u,o=e.x<e.next.x?e:e.next,u===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;e=o;do{if(n>=e.x&&e.x>=l&&n!==e.x&&Bp(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let u=Math.abs(s-e.y)/(n-e.x);Qo(e,i)&&(u<h||u===h&&(e.x>o.x||e.x===o.x&&dg(o,e)))&&(o=e,h=u)}e=e.next}while(e!==a);return o}function dg(i,t){return ze(i.prev,i,t.prev)<0&&ze(t.next,i,i.next)<0}function pg(i,t,e,n){let s=i;do s.z===0&&(s.z=du(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,mg(s)}function mg(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function du(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function gg(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Bp(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function To(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&Bp(i,t,e,n,s,r,o,a)}function xg(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!_g(i,t)&&(Qo(i,t)&&Qo(t,i)&&vg(i,t)&&(ze(i.prev,i,t.prev)||ze(i,t.prev,t))||Wr(i,t)&&ze(i.prev,i,i.next)>0&&ze(t.prev,t,t.next)>0)}function ze(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Wr(i,t){return i.x===t.x&&i.y===t.y}function zp(i,t,e,n){let s=pl(ze(i,t,e)),r=pl(ze(i,t,n)),o=pl(ze(e,n,i)),a=pl(ze(e,n,t));return!!(s!==r&&o!==a||s===0&&dl(i,e,t)||r===0&&dl(i,n,t)||o===0&&dl(e,i,n)||a===0&&dl(e,t,n))}function dl(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function pl(i){return i>0?1:i<0?-1:0}function _g(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&zp(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Qo(i,t){return ze(i.prev,i,i.next)<0?ze(i,t,i.next)>=0&&ze(i,i.prev,t)>=0:ze(i,t,i.prev)<0||ze(i,i.next,t)<0}function vg(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function kp(i,t){let e=pu(i.i,i.x,i.y),n=pu(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Gd(i,t,e,n){let s=pu(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function jo(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function pu(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function yg(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var mu=class{static triangulate(t,e,n=2){return sg(t,e,n)}},Ci=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Vd(t),Hd(n,t);let o=t.length;e.forEach(Vd);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,Hd(n,e[l]);let a=mu.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Vd(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Hd(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Gs=class i extends fe{constructor(t=new xi([new ct(.5,.5),new ct(-.5,.5),new ct(-.5,-.5),new ct(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new Lt(s,3)),this.setAttribute("uv",new Lt(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:f-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,p=e.extrudePath,v=e.UVGenerator!==void 0?e.UVGenerator:Mg,w,M=!1,b,y,_,S;if(p){w=p.getSpacedPoints(h),M=!0,d=!1;let rt=p.isCatmullRomCurve3?p.closed:!1;b=p.computeFrenetFrames(h,rt),y=new z,_=new z,S=new z}d||(m=0,f=0,g=0,x=0);let R=a.extractPoints(c),E=R.shape,L=R.holes;!Ci.isClockWise(E)&&(E=E.reverse());for(let rt=0,gt=L.length;rt<gt;rt++){let pt=L[rt];Ci.isClockWise(pt)&&(L[rt]=pt.reverse())}function C(rt){let pt=10000000000000001e-36,Dt=rt[0];for(let wt=1;wt<=rt.length;wt++){let te=wt%rt.length,Vt=rt[te],ce=Vt.x-Dt.x,pe=Vt.y-Dt.y,ye=ce*ce+pe*pe,H=Math.max(Math.abs(Vt.x),Math.abs(Vt.y),Math.abs(Dt.x),Math.abs(Dt.y)),$e=pt*H*H;if(ye<=$e){rt.splice(te,1),wt--;continue}Dt=Vt}}C(E),L.forEach(C);let D=L.length,F=E;for(let rt=0;rt<D;rt++){let gt=L[rt];E=E.concat(gt)}function I(rt,gt,pt){return gt||qt("ExtrudeGeometry: vec does not exist"),rt.clone().addScaledVector(gt,pt)}let U=E.length;function X(rt,gt,pt){let Dt,wt,te,Vt=rt.x-gt.x,ce=rt.y-gt.y,pe=pt.x-rt.x,ye=pt.y-rt.y,H=Vt*Vt+ce*ce,$e=Vt*ye-ce*pe;if(Math.abs($e)>Number.EPSILON){let he=Math.sqrt(H),Ce=Math.sqrt(pe*pe+ye*ye),xt=gt.x-ce/he,He=gt.y+Vt/he,Xt=pt.x-ye/Ce,Kt=pt.y+pe/Ce,P=((Xt-xt)*ye-(Kt-He)*pe)/(Vt*ye-ce*pe);Dt=xt+Vt*P-rt.x,wt=He+ce*P-rt.y;let A=Dt*Dt+wt*wt;if(A<=2)return new ct(Dt,wt);te=Math.sqrt(A/2)}else{let he=!1;Vt>Number.EPSILON?pe>Number.EPSILON&&(he=!0):Vt<-Number.EPSILON?pe<-Number.EPSILON&&(he=!0):Math.sign(ce)===Math.sign(ye)&&(he=!0),he?(Dt=-ce,wt=Vt,te=Math.sqrt(H)):(Dt=Vt,wt=ce,te=Math.sqrt(H/2))}return new ct(Dt/te,wt/te)}let W=[];for(let rt=0,gt=F.length,pt=gt-1,Dt=rt+1;rt<gt;rt++,pt++,Dt++)pt===gt&&(pt=0),Dt===gt&&(Dt=0),W[rt]=X(F[rt],F[pt],F[Dt]);let q=[],k,$=W.concat();for(let rt=0,gt=D;rt<gt;rt++){let pt=L[rt];k=[];for(let Dt=0,wt=pt.length,te=wt-1,Vt=Dt+1;Dt<wt;Dt++,te++,Vt++)te===wt&&(te=0),Vt===wt&&(Vt=0),k[Dt]=X(pt[Dt],pt[te],pt[Vt]);q.push(k),$=$.concat(k)}let et;if(m===0)et=Ci.triangulateShape(F,L);else{let rt=[],gt=[];for(let pt=0;pt<m;pt++){let Dt=pt/m,wt=f*Math.cos(Dt*Math.PI/2),te=g*Math.sin(Dt*Math.PI/2)+x;for(let Vt=0,ce=F.length;Vt<ce;Vt++){let pe=I(F[Vt],W[Vt],te);tt(pe.x,pe.y,-wt),Dt===0&&rt.push(pe)}for(let Vt=0,ce=D;Vt<ce;Vt++){let pe=L[Vt];k=q[Vt];let ye=[];for(let H=0,$e=pe.length;H<$e;H++){let he=I(pe[H],k[H],te);tt(he.x,he.y,-wt),Dt===0&&ye.push(he)}Dt===0&&gt.push(ye)}}et=Ci.triangulateShape(rt,gt)}let O=et.length,Y=g+x;for(let rt=0;rt<U;rt++){let gt=d?I(E[rt],$[rt],Y):E[rt];M?(_.copy(b.normals[0]).multiplyScalar(gt.x),y.copy(b.binormals[0]).multiplyScalar(gt.y),S.copy(w[0]).add(_).add(y),tt(S.x,S.y,S.z)):tt(gt.x,gt.y,0)}for(let rt=1;rt<=h;rt++)for(let gt=0;gt<U;gt++){let pt=d?I(E[gt],$[gt],Y):E[gt];M?(_.copy(b.normals[rt]).multiplyScalar(pt.x),y.copy(b.binormals[rt]).multiplyScalar(pt.y),S.copy(w[rt]).add(_).add(y),tt(S.x,S.y,S.z)):tt(pt.x,pt.y,u/h*rt)}for(let rt=m-1;rt>=0;rt--){let gt=rt/m,pt=f*Math.cos(gt*Math.PI/2),Dt=g*Math.sin(gt*Math.PI/2)+x;for(let wt=0,te=F.length;wt<te;wt++){let Vt=I(F[wt],W[wt],Dt);tt(Vt.x,Vt.y,u+pt)}for(let wt=0,te=L.length;wt<te;wt++){let Vt=L[wt];k=q[wt];for(let ce=0,pe=Vt.length;ce<pe;ce++){let ye=I(Vt[ce],k[ce],Dt);M?tt(ye.x,ye.y+w[h-1].y,w[h-1].x+pt):tt(ye.x,ye.y,u+pt)}}}at(),lt();function at(){let rt=s.length/3;if(d){let gt=0,pt=U*gt;for(let Dt=0;Dt<O;Dt++){let wt=et[Dt];Ot(wt[2]+pt,wt[1]+pt,wt[0]+pt)}gt=h+m*2,pt=U*gt;for(let Dt=0;Dt<O;Dt++){let wt=et[Dt];Ot(wt[0]+pt,wt[1]+pt,wt[2]+pt)}}else{for(let gt=0;gt<O;gt++){let pt=et[gt];Ot(pt[2],pt[1],pt[0])}for(let gt=0;gt<O;gt++){let pt=et[gt];Ot(pt[0]+U*h,pt[1]+U*h,pt[2]+U*h)}}n.addGroup(rt,s.length/3-rt,0)}function lt(){let rt=s.length/3,gt=0;G(F,gt),gt+=F.length;for(let pt=0,Dt=L.length;pt<Dt;pt++){let wt=L[pt];G(wt,gt),gt+=wt.length}n.addGroup(rt,s.length/3-rt,1)}function G(rt,gt){let pt=rt.length;for(;--pt>=0;){let Dt=pt,wt=pt-1;wt<0&&(wt=rt.length-1);for(let te=0,Vt=h+m*2;te<Vt;te++){let ce=U*te,pe=U*(te+1),ye=gt+Dt+ce,H=gt+wt+ce,$e=gt+wt+pe,he=gt+Dt+pe;Pt(ye,H,$e,he)}}}function tt(rt,gt,pt){l.push(rt),l.push(gt),l.push(pt)}function Ot(rt,gt,pt){Gt(rt),Gt(gt),Gt(pt);let Dt=s.length/3,wt=v.generateTopUV(n,s,Dt-3,Dt-2,Dt-1);jt(wt[0]),jt(wt[1]),jt(wt[2])}function Pt(rt,gt,pt,Dt){Gt(rt),Gt(gt),Gt(Dt),Gt(gt),Gt(pt),Gt(Dt);let wt=s.length/3,te=v.generateSideWallUV(n,s,wt-6,wt-3,wt-2,wt-1);jt(te[0]),jt(te[1]),jt(te[3]),jt(te[1]),jt(te[2]),jt(te[3])}function Gt(rt){s.push(l[rt*3+0]),s.push(l[rt*3+1]),s.push(l[rt*3+2])}function jt(rt){r.push(rt.x),r.push(rt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return bg(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new zl[s.type]().fromJSON(s)),new i(n,t.options)}},Mg={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new ct(r,o),new ct(a,l),new ct(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],u=t[n*3+2],d=t[s*3],f=t[s*3+1],g=t[s*3+2],x=t[r*3],m=t[r*3+1],p=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new ct(o,1-l),new ct(c,1-u),new ct(d,1-g),new ct(x,1-p)]:[new ct(a,1-l),new ct(h,1-u),new ct(f,1-g),new ct(m,1-p)]}};function bg(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var ta=class i extends Ul{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},_i=class i extends fe{constructor(t=[new ct(0,-.5),new ct(.5,0),new ct(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=oe(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/e,u=new z,d=new ct,f=new z,g=new z,x=new z,m=0,p=0;for(let v=0;v<=t.length-1;v++)switch(v){case 0:m=t[v+1].x-t[v].x,p=t[v+1].y-t[v].y,f.x=p*1,f.y=-m,f.z=p*0,x.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:x.normalize(),l.push(x.x,x.y,x.z);break;default:m=t[v+1].x-t[v].x,p=t[v+1].y-t[v].y,f.x=p*1,f.y=-m,f.z=p*0,g.copy(f),f.x+=x.x,f.y+=x.y,f.z+=x.z,f.normalize(),l.push(f.x,f.y,f.z),x.copy(g)}for(let v=0;v<=e;v++){let w=n+v*h*s,M=Math.sin(w),b=Math.cos(w);for(let y=0;y<=t.length-1;y++){u.x=t[y].x*M,u.y=t[y].y,u.z=t[y].x*b,o.push(u.x,u.y,u.z),d.x=v/e,d.y=y/(t.length-1),a.push(d.x,d.y);let _=l[3*y+0]*M,S=l[3*y+1],R=l[3*y+0]*b;c.push(_,S,R)}}for(let v=0;v<e;v++)for(let w=0;w<t.length-1;w++){let M=w+v*t.length,b=M,y=M+t.length,_=M+t.length+1,S=M+1;r.push(b,y,S),r.push(_,S,y)}this.setIndex(r),this.setAttribute("position",new Lt(o,3)),this.setAttribute("uv",new Lt(a,2)),this.setAttribute("normal",new Lt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var Ue=class i extends fe{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,u=t/a,d=e/l,f=[],g=[],x=[],m=[];for(let p=0;p<h;p++){let v=p*d-o;for(let w=0;w<c;w++){let M=w*u-r;g.push(M,-v,0),x.push(0,0,1),m.push(w/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let v=0;v<a;v++){let w=v+c*p,M=v+c*(p+1),b=v+1+c*(p+1),y=v+1+c*p;f.push(w,M,y),f.push(M,b,y)}this.setIndex(f),this.setAttribute("position",new Lt(g,3)),this.setAttribute("normal",new Lt(x,3)),this.setAttribute("uv",new Lt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},ea=class i extends fe{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],l=[],c=[],h=[],u=t,d=(e-t)/s,f=new z,g=new ct;for(let x=0;x<=s;x++){for(let m=0;m<=n;m++){let p=r+m/n*o;f.x=u*Math.cos(p),f.y=u*Math.sin(p),l.push(f.x,f.y,f.z),c.push(0,0,1),g.x=(f.x/e+1)/2,g.y=(f.y/e+1)/2,h.push(g.x,g.y)}u+=d}for(let x=0;x<s;x++){let m=x*(n+1);for(let p=0;p<n;p++){let v=p+m,w=v,M=v+n+1,b=v+n+2,y=v+1;a.push(w,M,y),a.push(M,b,y)}}this.setIndex(a),this.setAttribute("position",new Lt(l,3)),this.setAttribute("normal",new Lt(c,3)),this.setAttribute("uv",new Lt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},na=class i extends fe{constructor(t=new xi([new ct(0,.5),new ct(-.5,-.5),new ct(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],o=[],a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new Lt(s,3)),this.setAttribute("normal",new Lt(r,3)),this.setAttribute("uv",new Lt(o,2));function c(h){let u=s.length/3,d=h.extractPoints(e),f=d.shape,g=d.holes;Ci.isClockWise(f)===!1&&(f=f.reverse());for(let m=0,p=g.length;m<p;m++){let v=g[m];Ci.isClockWise(v)===!0&&(g[m]=v.reverse())}let x=Ci.triangulateShape(f,g);for(let m=0,p=g.length;m<p;m++){let v=g[m];f=f.concat(v)}for(let m=0,p=f.length;m<p;m++){let v=f[m];s.push(v.x,v.y,0),r.push(0,0,1),o.push(v.x,v.y)}for(let m=0,p=x.length;m<p;m++){let v=x[m],w=v[0]+u,M=v[1]+u,b=v[2]+u;n.push(w,M,b),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return Sg(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];n.push(o)}return new i(n,t.curveSegments)}};function Sg(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var sn=class i extends fe{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new z,d=new z,f=[],g=[],x=[],m=[];for(let p=0;p<=n;p++){let v=[],w=p/n,M=o+w*a,b=t*Math.cos(M),y=Math.sqrt(t*t-b*b),_=0;p===0&&o===0?_=.5/e:p===n&&l===Math.PI&&(_=-.5/e);for(let S=0;S<=e;S++){let R=S/e,E=s+R*r;u.x=-y*Math.cos(E),u.y=b,u.z=y*Math.sin(E),g.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),m.push(R+_,1-w),v.push(c++)}h.push(v)}for(let p=0;p<n;p++)for(let v=0;v<e;v++){let w=h[p][v+1],M=h[p][v],b=h[p+1][v],y=h[p+1][v+1];(p!==0||o>0)&&f.push(w,M,y),(p!==n-1||l<Math.PI)&&f.push(M,b,y)}this.setIndex(f),this.setAttribute("position",new Lt(g,3)),this.setAttribute("normal",new Lt(x,3)),this.setAttribute("uv",new Lt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Dn=class i extends fe{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],u=[],d=new z,f=new z,g=new z;for(let x=0;x<=n;x++){let m=o+x/n*a;for(let p=0;p<=s;p++){let v=p/s*r;f.x=(t+e*Math.cos(m))*Math.cos(v),f.y=(t+e*Math.cos(m))*Math.sin(v),f.z=e*Math.sin(m),c.push(f.x,f.y,f.z),d.x=t*Math.cos(v),d.y=t*Math.sin(v),g.subVectors(f,d).normalize(),h.push(g.x,g.y,g.z),u.push(p/s),u.push(x/n)}}for(let x=1;x<=n;x++)for(let m=1;m<=s;m++){let p=(s+1)*x+m-1,v=(s+1)*(x-1)+m-1,w=(s+1)*(x-1)+m,M=(s+1)*x+m;l.push(p,v,M),l.push(v,w,M)}this.setIndex(l),this.setAttribute("position",new Lt(c,3)),this.setAttribute("normal",new Lt(h,3)),this.setAttribute("uv",new Lt(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var ri=class i extends fe{constructor(t=new Zo(new z(-1,-1,0),new z(-1,1,0),new z(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new z,l=new z,c=new ct,h=new z,u=[],d=[],f=[],g=[];x(),this.setIndex(g),this.setAttribute("position",new Lt(u,3)),this.setAttribute("normal",new Lt(d,3)),this.setAttribute("uv",new Lt(f,2));function x(){for(let w=0;w<e;w++)m(w);m(r===!1?e:0),v(),p()}function m(w){h=t.getPointAt(w/e,h);let M=o.normals[w],b=o.binormals[w];for(let y=0;y<=s;y++){let _=y/s*Math.PI*2,S=Math.sin(_),R=-Math.cos(_);l.x=R*M.x+S*b.x,l.y=R*M.y+S*b.y,l.z=R*M.z+S*b.z,l.normalize(),d.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,u.push(a.x,a.y,a.z)}}function p(){for(let w=1;w<=e;w++)for(let M=1;M<=s;M++){let b=(s+1)*(w-1)+(M-1),y=(s+1)*w+(M-1),_=(s+1)*w+M,S=(s+1)*(w-1)+M;g.push(b,y,S),g.push(y,_,S)}}function v(){for(let w=0;w<=e;w++)for(let M=0;M<=s;M++)c.x=w/e,c.y=M/s,f.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new zl[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function Ks(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Wd(s))s.isRenderTargetTexture?(Jt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Wd(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function xn(i){let t={};for(let e=0;e<i.length;e++){let n=Ks(i[e]);for(let s in n)t[s]=n[s]}return t}function Wd(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function wg(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Wu(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ge.workingColorSpace}var Gp={clone:Ks,merge:xn},Ag=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Tg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Cn=class extends gi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ag,this.fragmentShader=Tg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ks(t.uniforms),this.uniformsGroups=wg(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new kt().setHex(s.value);break;case"v2":this.uniforms[n].value=new ct().fromArray(s.value);break;case"v3":this.uniforms[n].value=new z().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Ie().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Qt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Me().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Gl=class extends Cn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},je=class extends gi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new kt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new kt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ga,this.normalScale=new ct(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Li,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},ia=class extends je{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ct(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new kt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new kt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new kt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get reflectivity(){return oe(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(t){this.ior=(1+.4*t)/(1-.4*t)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return ni('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){ni('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var Vs=class extends gi{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new kt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new kt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ga,this.normalScale=new ct(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Li,this.combine=ic,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Vl=class extends gi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Mp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Hl=class extends gi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Er(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function ml(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var fs=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Wl=class extends fs{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:cu,endingEnd:cu}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case hu:r=t,a=2*e-n;break;case uu:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case hu:o=t,l=2*n-e;break;case uu:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(n-e)/(s-e),x=g*g,m=x*g,p=-d*m+2*d*x-d*g,v=(1+d)*m+(-1.5-2*d)*x+(-.5+d)*g+1,w=(-1-f)*m+(1.5+f)*x+.5*g,M=f*m-f*x;for(let b=0;b!==a;++b)r[b]=p*o[h+b]+v*o[c+b]+w*o[l+b]+M*o[u+b];return r}},Xl=class extends fs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(s-e),u=1-h;for(let d=0;d!==a;++d)r[d]=o[c+d]*u+o[l+d]*h;return r}},ql=class extends fs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Yl=class extends fs{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this.inTangents,u=this.outTangents;if(!h||!u){let g=(n-e)/(s-e),x=1-g;for(let m=0;m!==a;++m)r[m]=o[c+m]*x+o[l+m]*g;return r}let d=a*2,f=t-1;for(let g=0;g!==a;++g){let x=o[c+g],m=o[l+g],p=f*d+g*2,v=u[p],w=u[p+1],M=t*d+g*2,b=h[M],y=h[M+1],_=Cg(n,e,v,b,s);r[g]=Vp(_,x,w,y,m)}return r}};function Vp(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function Eg(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Cg(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let a=Vp(r,t,e,n,s)-i;if(Math.abs(a)<1e-10)break;let l=Eg(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var Zn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Er(e,this.TimeBufferType),this.values=Er(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Er(t.times,Array),values:Er(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),ml(t.settings)&&(n.settings={inTangents:Er(t.settings.inTangents,Array),outTangents:Er(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new ql(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Xl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Wl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Yl(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Ro:e=this.InterpolantFactoryMethodDiscrete;break;case Rl:e=this.InterpolantFactoryMethodLinear;break;case vl:e=this.InterpolantFactoryMethodSmooth;break;case lu:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Jt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ro;case this.InterpolantFactoryMethodLinear:return Rl;case this.InterpolantFactoryMethodSmooth:return vl;case this.InterpolantFactoryMethodBezier:return lu}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;ml(this.settings)&&(Xd(this.settings.inTangents,t),Xd(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;ml(this.settings)&&(qd(this.settings.inTangents,t),qd(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(qt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(qt("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){qt("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){qt("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&R0(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){qt("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===vl,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let u=a*n,d=u-n,f=u+n;for(let g=0;g!==n;++g){let x=e[u+g];if(x!==e[d+g]||x!==e[f+g]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*n,d=o*n;for(let f=0;f!==n;++f)e[d+f]=e[u+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,ml(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Xd(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function qd(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Zn.prototype.ValueTypeName="";Zn.prototype.TimeBufferType=Float32Array;Zn.prototype.ValueBufferType=Float32Array;Zn.prototype.DefaultInterpolation=Rl;var ds=class extends Zn{constructor(t,e,n){super(t,e,n)}};ds.prototype.ValueTypeName="bool";ds.prototype.ValueBufferType=Array;ds.prototype.DefaultInterpolation=Ro;ds.prototype.InterpolantFactoryMethodLinear=void 0;ds.prototype.InterpolantFactoryMethodSmooth=void 0;var Zl=class extends Zn{constructor(t,e,n,s){super(t,e,n,s)}};Zl.prototype.ValueTypeName="color";var Jl=class extends Zn{constructor(t,e,n,s){super(t,e,n,s)}};Jl.prototype.ValueTypeName="number";var $l=class extends fs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)ii.slerpFlat(r,0,o,c-a,o,c,l);return r}},sa=class extends Zn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new $l(this.times,this.values,this.getValueSize(),t)}};sa.prototype.ValueTypeName="quaternion";sa.prototype.InterpolantFactoryMethodSmooth=void 0;var ps=class extends Zn{constructor(t,e,n){super(t,e,n)}};ps.prototype.ValueTypeName="string";ps.prototype.ValueBufferType=Array;ps.prototype.DefaultInterpolation=Ro;ps.prototype.InterpolantFactoryMethodLinear=void 0;ps.prototype.InterpolantFactoryMethodSmooth=void 0;var Kl=class extends Zn{constructor(t,e,n,s){super(t,e,n,s)}};Kl.prototype.ValueTypeName="vector";var Ql=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],g=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Hp=new Ql,jl=class{constructor(t){this.manager=t!==void 0?t:Hp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};jl.DEFAULT_MATERIAL_NAME="__DEFAULT";var ra=class extends gn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new kt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Hs=class extends ra{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(gn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new kt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},au=new Me,Yd=new z,Zd=new z,tc=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ct(512,512),this.mapType=Un,this.map=null,this.mapPass=null,this.matrix=new Me,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new us,this._frameExtents=new ct(1,1),this._viewportCount=1,this._viewports=[new Ie(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Yd.setFromMatrixPosition(t.matrixWorld),e.position.copy(Yd),Zd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Zd),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){au.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(au,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Lr||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(au)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},gl=new z,xl=new ii,Ti=new z,Ws=class extends gn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Me,this.projectionMatrix=new Me,this.projectionMatrixInverse=new Me,this.coordinateSystem=ei,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(gl,xl,Ti),Ti.x===1&&Ti.y===1&&Ti.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(gl,xl,Ti.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(gl,xl,Ti),Ti.x===1&&Ti.y===1&&Ti.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(gl,xl,Ti.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},hs=new z,Jd=new ct,$d=new ct,An=class extends Ws{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Il*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Nh*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Il*2*Math.atan(Math.tan(Nh*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){hs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(hs.x,hs.y).multiplyScalar(-t/hs.z),hs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(hs.x,hs.y).multiplyScalar(-t/hs.z)}getViewSize(t,e){return this.getViewBounds(t,Jd,$d),e.subVectors($d,Jd)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Nh*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var oa=class extends Ws{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},gu=class extends tc{constructor(){super(new oa(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ms=class extends ra{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(gn.DEFAULT_UP),this.updateMatrix(),this.target=new gn,this.shadow=new gu}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var aa=class extends fe{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Cr=-90,Rr=1,Xr=class extends gn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new An(Cr,Rr,t,e);s.layers=this.layers,this.add(s);let r=new An(Cr,Rr,t,e);r.layers=this.layers,this.add(r);let o=new An(Cr,Rr,t,e);o.layers=this.layers,this.add(o);let a=new An(Cr,Rr,t,e);a.layers=this.layers,this.add(a);let l=new An(Cr,Rr,t,e);l.layers=this.layers,this.add(l);let c=new An(Cr,Rr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===ei)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Lr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=x,t.setRenderTarget(n,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},ec=class extends An{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Xu="\\[\\]\\.:\\/",Rg=new RegExp("["+Xu+"]","g"),qu="[^"+Xu+"]",Ig="[^"+Xu.replace("\\.","")+"]",Pg=/((?:WC+[\/:])*)/.source.replace("WC",qu),Lg=/(WCOD+)?/.source.replace("WCOD",Ig),Dg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",qu),Ng=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",qu),Ug=new RegExp("^"+Pg+Lg+Dg+Ng+"$"),Fg=["material","materials","bones","map"],_l=["__proto__","constructor","prototype"],xu=class{constructor(t,e,n){let s=n||Ne.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ne=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Rg,"")}static parseTrackName(t){let e=Ug.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Fg.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Jt("PropertyBinding: No target node found for track: "+this.path+".");return}if(_l.includes(n)||_l.includes(e.objectIndex)||_l.includes(s)||_l.includes(r)){qt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){qt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){qt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){qt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){qt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){qt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){qt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){qt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;qt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){qt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){qt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(o[r]===void 0){qt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ne.Composite=xu;Ne.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ne.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ne.prototype.GetterByBindingType=[Ne.prototype._getValue_direct,Ne.prototype._getValue_array,Ne.prototype._getValue_arrayElement,Ne.prototype._getValue_toArray];Ne.prototype.SetterByBindingTypeAndVersioning=[[Ne.prototype._setValue_direct,Ne.prototype._setValue_direct_setNeedsUpdate,Ne.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ne.prototype._setValue_array,Ne.prototype._setValue_array_setNeedsUpdate,Ne.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ne.prototype._setValue_arrayElement,Ne.prototype._setValue_arrayElement_setNeedsUpdate,Ne.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ne.prototype._setValue_fromArray,Ne.prototype._setValue_fromArray_setNeedsUpdate,Ne.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var LM=new Float32Array(1);var Qu=class Qu{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};Qu.prototype.isMatrix2=!0;var _u=Qu;function Yu(i,t,e,n){let s=Og(n);switch(e){case Fu:return i*t;case lc:return i*t/s.components*s.byteLength;case cc:return i*t/s.components*s.byteLength;case xs:return i*t*2/s.components*s.byteLength;case hc:return i*t*2/s.components*s.byteLength;case Ou:return i*t*3/s.components*s.byteLength;case Pn:return i*t*4/s.components*s.byteLength;case uc:return i*t*4/s.components*s.byteLength;case ha:case ua:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case fa:case da:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case dc:case mc:return Math.max(i,16)*Math.max(t,8)/4;case fc:case pc:return Math.max(i,8)*Math.max(t,8)/2;case gc:case xc:case vc:case yc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case _c:case pa:case Mc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case bc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Sc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case wc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Ac:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Tc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Ec:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Cc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Rc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Ic:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Pc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Lc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Dc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Nc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Uc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Fc:case Oc:case Bc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case zc:case kc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case ma:case Gc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Og(i){switch(i){case Un:case Lu:return{byteLength:1,components:1};case Zr:case Du:case Fn:return{byteLength:2,components:1};case oc:case ac:return{byteLength:2,components:4};case vi:case rc:case In:return{byteLength:4,components:1};case Nu:case Uu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Jt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function um(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Hg(i){let t=new WeakMap;function e(l,c){let h=l.array,u=l.usage,d=h.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,h,u),l.onUploadCallback();let g;if(h instanceof Float32Array)g=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)g=i.HALF_FLOAT;else if(h instanceof Uint16Array)g=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)g=i.SHORT;else if(h instanceof Uint32Array)g=i.UNSIGNED_INT;else if(h instanceof Int32Array)g=i.INT;else if(h instanceof Int8Array)g=i.BYTE;else if(h instanceof Uint8Array)g=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)g=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:g,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:d}}function n(l,c,h){let u=c.array,d=c.updateRanges;if(i.bindBuffer(h,l),d.length===0)i.bufferSubData(h,0,u);else{d.sort(s);let f=0;for(let g=1;g<d.length;g++){let x=d[f],m=d[g];m.start<=x.start+x.count+1?x.count=Math.max(x.count,m.start+m.count-x.start):(++f,d[f]=m)}d.length=f+1;for(let g=0,x=d.length;g<x;g++){let m=d[g];i.bufferSubData(h,m.start*u.BYTES_PER_ELEMENT,u,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=t.get(l);(!u||u.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:o,update:a}}var Wg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Xg=`#ifdef USE_ALPHAHASH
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
#endif`,qg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Yg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Zg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Jg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,$g=`#ifdef USE_AOMAP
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
#endif`,Kg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Qg=`#ifdef USE_BATCHING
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
#endif`,jg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,tx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ex=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,nx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ix=`#ifdef USE_IRIDESCENCE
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
#endif`,sx=`#ifdef USE_BUMPMAP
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
#endif`,rx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ox=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ax=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,lx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,cx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,hx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,ux=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,fx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,dx=`#define PI 3.141592653589793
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
} // validated`,px=`vec3 transformedNormal = objectNormal;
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
#endif`,mx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,gx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,xx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,_x=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,vx="gl_FragColor = linearToOutputTexel( gl_FragColor );",yx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Mx=`#ifdef USE_ENVMAP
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
#endif`,bx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Sx=`#ifdef USE_ENVMAP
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
#endif`,wx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ax=`#ifdef USE_ENVMAP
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
#endif`,Tx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ex=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Cx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Rx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ix=`#ifdef USE_GRADIENTMAP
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
}`,Px=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Lx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Dx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Nx=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Ux=`#ifdef USE_ANISOTROPY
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
#endif`,Fx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ox=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Bx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,zx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,kx=`PhysicalMaterial material;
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
#endif`,Gx=`uniform sampler2D dfgLUT;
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
}`,Vx=`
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
#endif`,Hx=`#if defined( RE_IndirectDiffuse )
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
#endif`,Wx=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Xx=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,qx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Yx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Zx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Jx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,$x=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Kx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Qx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,jx=`#if defined( USE_POINTS_UV )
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
#endif`,t_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,e_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,n_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,i_=`#if defined( USE_MORPHCOLORS )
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
#endif`,s_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,r_=`#ifdef USE_MORPHTARGETS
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
#endif`,o_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,a_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,l_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,c_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,h_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,u_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,f_=`#ifdef USE_NORMALMAP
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
#endif`,d_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,p_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,m_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,g_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,x_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,__=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,v_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,y_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,M_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,b_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,S_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,w_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,A_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,T_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,E_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,C_=`float getShadowMask() {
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
}`,R_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,I_=`#ifdef USE_SKINNING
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
#endif`,P_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,L_=`#ifdef USE_SKINNING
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
#endif`,D_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,N_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,U_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,F_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,O_=`#ifdef USE_TRANSMISSION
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
#endif`,B_=`#ifdef USE_TRANSMISSION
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
#endif`,z_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,k_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,G_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,V_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,H_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,W_=`uniform sampler2D t2D;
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
}`,q_=`uniform float backgroundBlurriness;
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
}`,Y_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Z_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,J_=`#include <common>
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
}`,$_=`#if DEPTH_PACKING == 3200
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
}`,K_=`#define DISTANCE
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
}`,Q_=`#define DISTANCE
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
}`,tv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ev=`uniform float scale;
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
}`,nv=`uniform vec3 diffuse;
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
}`,iv=`#include <common>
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
}`,sv=`uniform vec3 diffuse;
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
}`,rv=`#define LAMBERT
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
}`,ov=`#define LAMBERT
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
}`,av=`#define MATCAP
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
}`,lv=`#define MATCAP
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
}`,cv=`#define NORMAL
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
}`,hv=`#define NORMAL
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
}`,uv=`#define PHONG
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
}`,fv=`#define PHONG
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
}`,dv=`#define STANDARD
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
}`,pv=`#define STANDARD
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
}`,mv=`#define TOON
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
}`,gv=`#define TOON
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
}`,xv=`uniform float size;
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
}`,_v=`uniform vec3 diffuse;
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
}`,vv=`#include <common>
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
}`,yv=`uniform vec3 color;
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
}`,Mv=`uniform float rotation;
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
}`,bv=`uniform vec3 diffuse;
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
}`,ee={alphahash_fragment:Wg,alphahash_pars_fragment:Xg,alphamap_fragment:qg,alphamap_pars_fragment:Yg,alphatest_fragment:Zg,alphatest_pars_fragment:Jg,aomap_fragment:$g,aomap_pars_fragment:Kg,batching_pars_vertex:Qg,batching_vertex:jg,begin_vertex:tx,beginnormal_vertex:ex,bsdfs:nx,iridescence_fragment:ix,bumpmap_pars_fragment:sx,clipping_planes_fragment:rx,clipping_planes_pars_fragment:ox,clipping_planes_pars_vertex:ax,clipping_planes_vertex:lx,color_fragment:cx,color_pars_fragment:hx,color_pars_vertex:ux,color_vertex:fx,common:dx,defaultnormal_vertex:px,displacementmap_pars_vertex:mx,displacementmap_vertex:gx,emissivemap_fragment:xx,emissivemap_pars_fragment:_x,colorspace_fragment:vx,colorspace_pars_fragment:yx,envmap_fragment:Mx,envmap_common_pars_fragment:bx,envmap_pars_fragment:Sx,envmap_pars_vertex:wx,envmap_physical_pars_fragment:Ux,envmap_vertex:Ax,fog_vertex:Tx,fog_pars_vertex:Ex,fog_fragment:Cx,fog_pars_fragment:Rx,gradientmap_pars_fragment:Ix,lightmap_pars_fragment:Px,lights_lambert_fragment:Lx,lights_lambert_pars_fragment:Dx,lights_pars_begin:Nx,lights_toon_fragment:Fx,lights_toon_pars_fragment:Ox,lights_phong_fragment:Bx,lights_phong_pars_fragment:zx,lights_physical_fragment:kx,lights_physical_pars_fragment:Gx,lights_fragment_begin:Vx,lights_fragment_maps:Hx,lights_fragment_end:Wx,lightprobes_pars_fragment:Xx,logdepthbuf_fragment:qx,logdepthbuf_pars_fragment:Yx,logdepthbuf_pars_vertex:Zx,logdepthbuf_vertex:Jx,map_fragment:$x,map_pars_fragment:Kx,map_particle_fragment:Qx,map_particle_pars_fragment:jx,metalnessmap_fragment:t_,metalnessmap_pars_fragment:e_,morphinstance_vertex:n_,morphcolor_vertex:i_,morphnormal_vertex:s_,morphtarget_pars_vertex:r_,morphtarget_vertex:o_,normal_fragment_begin:a_,normal_fragment_maps:l_,normal_pars_fragment:c_,normal_pars_vertex:h_,normal_vertex:u_,normalmap_pars_fragment:f_,clearcoat_normal_fragment_begin:d_,clearcoat_normal_fragment_maps:p_,clearcoat_pars_fragment:m_,iridescence_pars_fragment:g_,opaque_fragment:x_,packing:__,premultiplied_alpha_fragment:v_,project_vertex:y_,dithering_fragment:M_,dithering_pars_fragment:b_,roughnessmap_fragment:S_,roughnessmap_pars_fragment:w_,shadowmap_pars_fragment:A_,shadowmap_pars_vertex:T_,shadowmap_vertex:E_,shadowmask_pars_fragment:C_,skinbase_vertex:R_,skinning_pars_vertex:I_,skinning_vertex:P_,skinnormal_vertex:L_,specularmap_fragment:D_,specularmap_pars_fragment:N_,tonemapping_fragment:U_,tonemapping_pars_fragment:F_,transmission_fragment:O_,transmission_pars_fragment:B_,uv_pars_fragment:z_,uv_pars_vertex:k_,uv_vertex:G_,worldpos_vertex:V_,background_vert:H_,background_frag:W_,backgroundCube_vert:X_,backgroundCube_frag:q_,cube_vert:Y_,cube_frag:Z_,depth_vert:J_,depth_frag:$_,distance_vert:K_,distance_frag:Q_,equirect_vert:j_,equirect_frag:tv,linedashed_vert:ev,linedashed_frag:nv,meshbasic_vert:iv,meshbasic_frag:sv,meshlambert_vert:rv,meshlambert_frag:ov,meshmatcap_vert:av,meshmatcap_frag:lv,meshnormal_vert:cv,meshnormal_frag:hv,meshphong_vert:uv,meshphong_frag:fv,meshphysical_vert:dv,meshphysical_frag:pv,meshtoon_vert:mv,meshtoon_frag:gv,points_vert:xv,points_frag:_v,shadow_vert:vv,shadow_frag:yv,sprite_vert:Mv,sprite_frag:bv},va=class extends mn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Vo(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ve(5,5,5),r=new Cn({name:"CubemapFromEquirect",uniforms:Ks(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Rn,blending:qs});r.uniforms.tEquirect.value=e;let o=new ae(s,r),a=e.minFilter;return e.minFilter===Js&&(e.minFilter=Tn),new Xr(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},qc=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Xr(1,10,null),this._boxMesh=new ae(new Ve(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===ji||t.mapping===gs?(this._cubemapMaterial===null&&(this._cubemapMaterial=Xp(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Wp(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Xp(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Wp(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Yc(i,t,e){return new va(i,{minFilter:Js,generateMipmaps:t,type:Fn,colorSpace:Io,depthBuffer:e})}function Qr(i,t,e){return new Cn({name:i,uniforms:t,vertexShader:ee.cube_vert,fragmentShader:e,side:Rn,blending:qs,depthTest:!1,depthWrite:!1})}function Wp(i){return Qr(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Xp(i){return Qr(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Sv=256,qp=256,wv=512,ef=class{constructor(t){this._cubeMapGenerator=new qc(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(Vc(6/r),16),Sv),a=Math.min(2*o,qp),l=2/a,c=2/o,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=Yc(o,!1,!1),n.texture.minFilter=Tn);let u=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=Av());let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(h*h),d.level.value=Math.log2(u.width/a),d.sourceSize.value=a,d.radius.value=o>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===ji||t.mapping===gs?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Vc(s),qp),wv);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Yc(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function Av(){return Qr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Rt={common:{diffuse:{value:new kt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Qt},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Qt}},envmap:{envMap:{value:null},envMapRotation:{value:new Qt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Qt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Qt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Qt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Qt},normalScale:{value:new ct(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Qt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Qt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Qt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Qt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new kt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new kt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0},uvTransform:{value:new Qt}},sprite:{diffuse:{value:new kt(16777215)},opacity:{value:1},center:{value:new ct(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Qt},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0}}},Oi={basic:{uniforms:xn([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.fog]),vertexShader:ee.meshbasic_vert,fragmentShader:ee.meshbasic_frag},lambert:{uniforms:xn([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,Rt.lights,{emissive:{value:new kt(0)},envMapIntensity:{value:1}}]),vertexShader:ee.meshlambert_vert,fragmentShader:ee.meshlambert_frag},phong:{uniforms:xn([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,Rt.lights,{emissive:{value:new kt(0)},specular:{value:new kt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ee.meshphong_vert,fragmentShader:ee.meshphong_frag},standard:{uniforms:xn([Rt.common,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.roughnessmap,Rt.metalnessmap,Rt.fog,Rt.lights,{emissive:{value:new kt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ee.meshphysical_vert,fragmentShader:ee.meshphysical_frag},toon:{uniforms:xn([Rt.common,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.gradientmap,Rt.fog,Rt.lights,{emissive:{value:new kt(0)}}]),vertexShader:ee.meshtoon_vert,fragmentShader:ee.meshtoon_frag},matcap:{uniforms:xn([Rt.common,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,{matcap:{value:null}}]),vertexShader:ee.meshmatcap_vert,fragmentShader:ee.meshmatcap_frag},points:{uniforms:xn([Rt.points,Rt.fog]),vertexShader:ee.points_vert,fragmentShader:ee.points_frag},dashed:{uniforms:xn([Rt.common,Rt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ee.linedashed_vert,fragmentShader:ee.linedashed_frag},depth:{uniforms:xn([Rt.common,Rt.displacementmap]),vertexShader:ee.depth_vert,fragmentShader:ee.depth_frag},normal:{uniforms:xn([Rt.common,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,{opacity:{value:1}}]),vertexShader:ee.meshnormal_vert,fragmentShader:ee.meshnormal_frag},sprite:{uniforms:xn([Rt.sprite,Rt.fog]),vertexShader:ee.sprite_vert,fragmentShader:ee.sprite_frag},background:{uniforms:{uvTransform:{value:new Qt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ee.background_vert,fragmentShader:ee.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Qt}},vertexShader:ee.backgroundCube_vert,fragmentShader:ee.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ee.cube_vert,fragmentShader:ee.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ee.equirect_vert,fragmentShader:ee.equirect_frag},distance:{uniforms:xn([Rt.common,Rt.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ee.distance_vert,fragmentShader:ee.distance_frag},shadow:{uniforms:xn([Rt.lights,Rt.fog,{color:{value:new kt(0)},opacity:{value:1}}]),vertexShader:ee.shadow_vert,fragmentShader:ee.shadow_frag}};Oi.physical={uniforms:xn([Oi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Qt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Qt},clearcoatNormalScale:{value:new ct(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Qt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Qt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Qt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Qt},sheen:{value:0},sheenColor:{value:new kt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Qt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Qt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Qt},transmissionSamplerSize:{value:new ct},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Qt},attenuationDistance:{value:0},attenuationColor:{value:new kt(0)},specularColor:{value:new kt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Qt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Qt},anisotropyVector:{value:new ct},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Qt}}]),vertexShader:ee.meshphysical_vert,fragmentShader:ee.meshphysical_frag};var Wc={r:0,b:0,g:0},Tv=new Me,fm=new Qt;fm.set(-1,0,0,0,1,0,0,0,1);function Ev(i,t,e,n,s,r){let o=new kt(0),a=s===!0?0:1,l,c,h=null,u=0,d=null,f=new WeakMap,g=null;function x(b){let y=b.isScene===!0?b.background:null;if(y&&y.isTexture){let _=y.mapping;(_===ji||_===gs||_===Zs||_===ca)&&b.backgroundBlurriness>0&&y.isPMREMTexture===!1?y=m(b):y=t.get(y)}return y}function m(b){let y=b.background,_=f.get(b);_===void 0&&(_={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){_.texture.removeEventListener("dispose",_.onTextureDispose),_.texture=null,_.renderTarget.dispose(),_.renderTarget=null}},f.set(b,_));let S=b.backgroundBlurriness;if(_.texture!==y||_.version!==y.pmremVersion||_.blurriness!==S){let R=y.image;if(!(R&&(y.isCubeTexture===!0?R.length===6&&R.includes(void 0)===!1:R.height>0)))return null;g===null&&(g=new ef(i)),_.renderTarget=g.fromTexture(y,S,_.renderTarget),_.texture!==y&&(_.texture!==null&&_.texture.removeEventListener("dispose",_.onTextureDispose),y.addEventListener("dispose",_.onTextureDispose),_.texture=y),_.version=y.pmremVersion,_.blurriness=S}return _.renderTarget.texture}function p(b){let y=!1,_=x(b);_===null?w(o,a):_&&_.isColor&&(w(_,1),y=!0);let S=i.xr.getEnvironmentBlendMode();S==="additive"?e.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||y)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(b,y){let _=x(y);_&&_.isCubeTexture?(c===void 0&&(c=new ae(new Ve(1,1,1),new Cn({name:"BackgroundCubeMaterial",uniforms:Ks(Oi.backgroundCube.uniforms),vertexShader:Oi.backgroundCube.vertexShader,fragmentShader:Oi.backgroundCube.fragmentShader,side:Rn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,R,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Tv.makeRotationFromEuler(y.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(fm),c.material.toneMapped=ge.getTransfer(_.colorSpace)!==we,(h!==_||u!==_.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=_,u=_.version,d=i.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new ae(new Ue(2,2),new Cn({name:"BackgroundMaterial",uniforms:Ks(Oi.background.uniforms),vertexShader:Oi.background.vertexShader,fragmentShader:Oi.background.fragmentShader,side:Ni,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=ge.getTransfer(_.colorSpace)!==we,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(h!==_||u!==_.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=_,u=_.version,d=i.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null))}function w(b,y){b.getRGB(Wc,Wu(i)),e.buffers.color.setClear(Wc.r,Wc.g,Wc.b,y,r)}function M(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,g!==null&&(g.dispose(),g=null)}return{getClearColor:function(){return o},setClearColor:function(b,y=1){o.set(b),a=y,w(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(b){a=b,w(o,a)},render:p,addToRenderList:v,dispose:M}}function Cv(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function a(L,N,C,D,F){let I=!1,U=u(L,D,C,N);r!==U&&(r=U,c(r.object)),I=f(L,D,C,F),I&&g(L,D,C,F),F!==null&&t.update(F,i.ELEMENT_ARRAY_BUFFER),(I||o)&&(o=!1,M(L,N,C,D),F!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(F).buffer))}function l(){return i.createVertexArray()}function c(L){return i.bindVertexArray(L)}function h(L){return i.deleteVertexArray(L)}function u(L,N,C,D){let F=D.wireframe===!0,I=n[N.id];I===void 0&&(I={},n[N.id]=I);let U=L.isInstancedMesh===!0?L.id:0,X=I[U];X===void 0&&(X={},I[U]=X);let W=X[C.id];W===void 0&&(W={},X[C.id]=W);let q=W[F];return q===void 0&&(q=d(l()),W[F]=q),q}function d(L){let N=[],C=[],D=[];for(let F=0;F<e;F++)N[F]=0,C[F]=0,D[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:C,attributeDivisors:D,object:L,attributes:{},index:null}}function f(L,N,C,D){let F=r.attributes,I=N.attributes,U=0,X=C.getAttributes();for(let W in X)if(X[W].location>=0){let k=F[W],$=I[W];if($===void 0&&(W==="instanceMatrix"&&L.instanceMatrix&&($=L.instanceMatrix),W==="instanceColor"&&L.instanceColor&&($=L.instanceColor)),k===void 0||k.attribute!==$||$&&k.data!==$.data)return!0;U++}return r.attributesNum!==U||r.index!==D}function g(L,N,C,D){let F={},I=N.attributes,U=0,X=C.getAttributes();for(let W in X)if(X[W].location>=0){let k=I[W];k===void 0&&(W==="instanceMatrix"&&L.instanceMatrix&&(k=L.instanceMatrix),W==="instanceColor"&&L.instanceColor&&(k=L.instanceColor));let $={};$.attribute=k,k&&k.data&&($.data=k.data),F[W]=$,U++}r.attributes=F,r.attributesNum=U,r.index=D}function x(){let L=r.newAttributes;for(let N=0,C=L.length;N<C;N++)L[N]=0}function m(L){p(L,0)}function p(L,N){let C=r.newAttributes,D=r.enabledAttributes,F=r.attributeDivisors;C[L]=1,D[L]===0&&(i.enableVertexAttribArray(L),D[L]=1),F[L]!==N&&(i.vertexAttribDivisor(L,N),F[L]=N)}function v(){let L=r.newAttributes,N=r.enabledAttributes;for(let C=0,D=N.length;C<D;C++)N[C]!==L[C]&&(i.disableVertexAttribArray(C),N[C]=0)}function w(L,N,C,D,F,I,U){U===!0?i.vertexAttribIPointer(L,N,C,F,I):i.vertexAttribPointer(L,N,C,D,F,I)}function M(L,N,C,D){x();let F=D.attributes,I=C.getAttributes(),U=N.defaultAttributeValues;for(let X in I){let W=I[X];if(W.location>=0){let q=F[X];if(q===void 0&&(X==="instanceMatrix"&&L.instanceMatrix&&(q=L.instanceMatrix),X==="instanceColor"&&L.instanceColor&&(q=L.instanceColor)),q!==void 0){let k=q.normalized,$=q.itemSize,et=t.get(q);if(et===void 0)continue;let O=et.buffer,Y=et.type,at=et.bytesPerElement,lt=Y===i.INT||Y===i.UNSIGNED_INT||q.gpuType===rc;if(q.isInterleavedBufferAttribute){let G=q.data,tt=G.isInterleavedBuffer===!0?G.stride:G.itemSize,Ot=q.offset;if(G.isInstancedInterleavedBuffer||G.isInstancedBufferAttribute){for(let Pt=0;Pt<W.locationSize;Pt++)p(W.location+Pt,G.meshPerAttribute);L.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=G.meshPerAttribute*G.count)}else for(let Pt=0;Pt<W.locationSize;Pt++)m(W.location+Pt);i.bindBuffer(i.ARRAY_BUFFER,O);for(let Pt=0;Pt<W.locationSize;Pt++)w(W.location+Pt,$/W.locationSize,Y,k,tt*at,(Ot+$/W.locationSize*Pt)*at,lt)}else{if(q.isInstancedBufferAttribute){for(let G=0;G<W.locationSize;G++)p(W.location+G,q.meshPerAttribute);L.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let G=0;G<W.locationSize;G++)m(W.location+G);i.bindBuffer(i.ARRAY_BUFFER,O);for(let G=0;G<W.locationSize;G++)w(W.location+G,$/W.locationSize,Y,k,$*at,$/W.locationSize*G*at,lt)}}else if(U!==void 0){let k=U[X];if(k!==void 0)switch(k.length){case 2:i.vertexAttrib2fv(W.location,k);break;case 3:i.vertexAttrib3fv(W.location,k);break;case 4:i.vertexAttrib4fv(W.location,k);break;default:i.vertexAttrib1fv(W.location,k)}}}}v()}function b(){R();for(let L in n){let N=n[L];for(let C in N){let D=N[C];for(let F in D){let I=D[F];for(let U in I)h(I[U].object),delete I[U];delete D[F]}}delete n[L]}}function y(L){if(n[L.id]===void 0)return;let N=n[L.id];for(let C in N){let D=N[C];for(let F in D){let I=D[F];for(let U in I)h(I[U].object),delete I[U];delete D[F]}}delete n[L.id]}function _(L){for(let N in n){let C=n[N];for(let D in C){let F=C[D];if(F[L.id]===void 0)continue;let I=F[L.id];for(let U in I)h(I[U].object),delete I[U];delete F[L.id]}}}function S(L){for(let N in n){let C=n[N],D=L.isInstancedMesh===!0?L.id:0,F=C[D];if(F!==void 0){for(let I in F){let U=F[I];for(let X in U)h(U[X].object),delete U[X];delete F[I]}delete C[D],Object.keys(C).length===0&&delete n[N]}}}function R(){E(),o=!0,r!==s&&(r=s,c(r.object))}function E(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:R,resetDefaultState:E,dispose:b,releaseStatesOfGeometry:y,releaseStatesOfObject:S,releaseStatesOfProgram:_,initAttributes:x,enableAttribute:m,disableUnusedAttributes:v}}function Rv(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function o(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function a(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let d=0;for(let f=0;f<h;f++)d+=c[f];e.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function Iv(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let _=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(_){return!(_!==Pn&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(_){let S=_===Fn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(_!==Un&&_!==In&&!S&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Jt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&Jt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&Jt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),w=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),b=i.getParameter(i.MAX_SAMPLES),y=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:v,maxVaryings:w,maxFragmentUniforms:M,maxSamples:b,samples:y}}function Pv(i){let t=this,e=null,n=0,s=!1,r=!1,o=new mi,a=new Qt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){let g=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,p=i.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{let v=r?0:n,w=v*4,M=p.clippingState||null;l.value=M,M=h(g,d,w,f);for(let b=0;b!==w;++b)M[b]=e[b];p.clippingState=M,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,f,g){let x=u!==null?u.length:0,m=null;if(x!==0){if(m=l.value,g!==!0||m===null){let p=f+x*4,v=d.matrixWorldInverse;a.getNormalMatrix(v),(m===null||m.length<p)&&(m=new Float32Array(p));for(let w=0,M=f;w!==x;++w,M+=4)o.copy(u[w]).applyMatrix4(v,a),o.normal.toArray(m,M),m[M+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}var Yp=256,Lv=3,Dv=20,dm=256,pm=16,Nv=3,Uv=new z,Fv=new kt,Kr=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new qc(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=Uv}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,g=l.autoClearStencil,x=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(t.background=l.getClearColor(Fv));let m=new Xr(n,s,h);return m.position.copy(a),m.update(l,t),l.autoClear=u,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=g,t.background=x,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Yp,Vc(t))}_fromTexture(t,e){t.mapping===ji||t.mapping===gs?this._setSize(t.image.length===0?Yp:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Yc(t,!1,!1),n=Math.log2(t)-Lv;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Yc(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Ov(),this._integrationMaterial=Bv());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/pm);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-Nv)r.roughness.value=a,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(dm*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=zv());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function Ov(){return Qr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${dm}u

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
	`)}function Bv(){return Qr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:pm}},`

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
	`)}function zv(){return Qr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Dv}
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
	`)}function kv(i){let t=new WeakMap,e=new WeakMap,n=null;function s(d,f=!1){return d==null?null:f?o(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===Zs||f===ca)if(t.has(d)){let g=t.get(d).texture;return a(g,d.mapping)}else{let g=d.image;if(g&&g.height>0){let x=new va(g.height);return x.fromEquirectangularTexture(i,d),t.set(d,x),d.addEventListener("dispose",c),a(x.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,g=f===Zs||f===ca,x=f===ji||f===gs;if(g||x){let m=e.get(d),p=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==p)return n===null&&(n=new Kr(i)),m=g?n.fromEquirectangular(d,m):n.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),m.texture;if(m!==void 0)return m.texture;{let v=d.image;return g&&v&&v.height>0||x&&v&&l(v)?(n===null&&(n=new Kr(i)),m=g?n.fromEquirectangular(d):n.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),d.addEventListener("dispose",h),m.texture):null}}}return d}function a(d,f){return f===Zs?d.mapping=ji:f===ca&&(d.mapping=gs),d}function l(d){let f=0,g=6;for(let x=0;x<g;x++)d[x]!==void 0&&f++;return f===g}function c(d){let f=d.target;f.removeEventListener("dispose",c);let g=t.get(f);g!==void 0&&(t.delete(f),g.dispose())}function h(d){let f=d.target;f.removeEventListener("dispose",h);let g=e.get(f);g!==void 0&&(e.delete(f),g.dispose())}function u(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function Gv(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&ni("WebGLRenderer: "+n+" extension not supported."),s}}}function Vv(i,t,e,n){let s={},r=new WeakMap,o=new FinalizationRegistry(g=>delete s[g]);function a(g){l(g.target)}function l(g){g.index!==null&&t.remove(g.index);for(let m in g.attributes)t.remove(g.attributes[m]);g.removeEventListener("dispose",a),delete s[g.id],o.unregister(g);let x=r.get(g);x&&(t.remove(x),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,e.memory.geometries--}function c(g,x){return s[x.id]!==void 0||(x.addEventListener("dispose",a),s[x.id]=new WeakRef(x),o.register(x,x.id,x),e.memory.geometries++),x}function h(g){let x=g.attributes;for(let m in x)t.update(x[m],i.ARRAY_BUFFER)}function u(g){let x=g.index,m=g.attributes.position,p=0;if(m===void 0)return;let v=x!==null?x.count:m.count-1,w=m.count>=65535?Br:Or,M=new w(Math.ceil(v/3)*6,1),b=M.array;if(x!==null){let _=x.array;p=x.version;for(let S=0,R=0;S<v;S+=3){let E=_[S+0],L=_[S+1],N=_[S+2];b[R++]=E,b[R++]=L,b[R++]=L,b[R++]=N,b[R++]=N,b[R++]=E}}else{p=m.version;for(let _=0,S=0;_<v;_+=3){let R=_+0,E=_+1,L=_+2;b[S++]=R,b[S++]=E,b[S++]=E,b[S++]=L,b[S++]=L,b[S++]=R}}M.version=p;let y=r.get(g);y&&t.remove(y),r.set(g,M)}function d(g){let x=r.get(g);if(x){let m=g.index;m!==null&&x.version<m.version&&u(g)}else u(g);return r.get(g)}function f(){for(let g in s){let x=s[g].deref();x!==void 0&&l(x)}}return{get:c,update:h,getWireframeAttribute:d,dispose:f}}function Hv(i,t,e){let n;function s(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,d){i.drawElements(n,d,r,u*o),e.update(d,n,1)}function c(u,d,f){f!==0&&(i.drawElementsInstanced(n,d,r,u*o,f),e.update(d,n,f))}function h(u,d,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,f);let x=0;for(let m=0;m<f;m++)x+=d[m];e.update(x,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Wv(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:qt("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Xv(i,t,e){let n=new WeakMap,s=new Ie;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(a);if(d===void 0||d.count!==u){let R=function(){_.dispose(),n.delete(a),a.removeEventListener("dispose",R)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],w=0;f===!0&&(w=1),g===!0&&(w=2),x===!0&&(w=3);let M=a.attributes.position.count*w,b=1;M>t.maxTextureSize&&(b=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let y=new Float32Array(M*b*4*u),_=new No(y,M,b,u);_.type=In,_.needsUpdate=!0;let S=w*4;for(let E=0;E<u;E++){let L=m[E],N=p[E],C=v[E],D=M*b*4*E;for(let F=0;F<L.count;F++){let I=F*S;f===!0&&(s.fromBufferAttribute(L,F),y[D+I+0]=s.x,y[D+I+1]=s.y,y[D+I+2]=s.z,y[D+I+3]=0),g===!0&&(s.fromBufferAttribute(N,F),y[D+I+4]=s.x,y[D+I+5]=s.y,y[D+I+6]=s.z,y[D+I+7]=0),x===!0&&(s.fromBufferAttribute(C,F),y[D+I+8]=s.x,y[D+I+9]=s.y,y[D+I+10]=s.z,y[D+I+11]=C.itemSize===4?s.w:1)}}d={count:u,texture:_,size:new ct(M,b)},n.set(a,d),a.addEventListener("dispose",R)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let g=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function qv(i,t,e,n,s){let r=new WeakMap;function o(c){let h=s.render.frame,u=c.geometry,d=t.get(c,u);if(r.get(d)!==h&&(t.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return d}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var Yv={[wu]:"LINEAR_TONE_MAPPING",[Au]:"REINHARD_TONE_MAPPING",[Tu]:"CINEON_TONE_MAPPING",[la]:"ACES_FILMIC_TONE_MAPPING",[Cu]:"AGX_TONE_MAPPING",[Ru]:"NEUTRAL_TONE_MAPPING",[Eu]:"CUSTOM_TONE_MAPPING"};function Zv(i,t,e,n,s,r){let o=new mn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new fe;h.setAttribute("position",new Lt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Lt([0,2,0,0,2,0],2));let u=new Gl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new ae(h,u),f=new oa(-1,1,1,-1,0,1),g=null,x=null,m=!1,p,v=null,w=[],M=!1,b=performance.now();this.setSize=function(y,_){o.setSize(y,_),a!==null&&a.setSize(y,_),l!==null&&l.setSize(y,_);for(let S=0;S<w.length;S++){let R=w[S];R.setSize&&R.setSize(y,_)}},this.setEffects=function(y){w=y,M=w.length>0&&w[0].isRenderPass===!0;let _=o.width,S=o.height;w.length>0&&a===null&&(a=new mn(_,S,{type:Fn,depthBuffer:!1,stencilBuffer:!1}),l=new mn(_,S,{type:Fn,depthBuffer:!1,stencilBuffer:!1}));let R=s===!0&&w.some(E=>E.needsDepthTexture===!0);R!==(o.depthTexture!==null)&&(R===!0&&c===null&&(c=new Qi(_,S),r===!0&&(c.format=Ui,c.type=$s)),o.dispose(),o.depthTexture=R?c:null,o.resolveDepthBuffer=R,o.storeMultisampledDepthBuffer=R);for(let E=0;E<w.length;E++){let L=w[E];L.setSize&&L.setSize(_,S),R&&L.needsDepthTexture===!0&&L.setDepthTexture&&L.setDepthTexture(c)}},this.begin=function(y,_){if(m||y.toneMapping===oi&&w.length===0)return!1;if(v=_,_!==null){let S=_.width,R=_.height;(o.width!==S||o.height!==R)&&this.setSize(S,R)}return M===!1&&y.setRenderTarget(o),p=y.toneMapping,y.toneMapping=oi,!0},this.hasRenderPass=function(){return M},this.end=function(y){y.toneMapping=p,m=!0;let _=performance.now(),S=(_-b)/1e3;b=_;let R=o,E=a;for(let L=0;L<w.length;L++){let N=w[L];N.enabled!==!1&&(N.render(y,E,R,S),N.needsSwap!==!1&&(R=E,E=E===a?l:a))}if(g!==y.outputColorSpace||x!==y.toneMapping){g=y.outputColorSpace,x=y.toneMapping,u.defines={},ge.getTransfer(g)===we&&(u.defines.SRGB_TRANSFER="");let L=Yv[x];L&&(u.defines[L]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=R.texture,y.setRenderTarget(v),y.render(d,f),v=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var mm=new En,gm=new Qi(1,1),xm=new Ho(1),_m=new No,vm=new Dl,ym=new Vo,Zp=[],Jp=[],$p=new Float32Array(16),Kp=new Float32Array(9),Qp=new Float32Array(4);function jr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Zp[s];if(r===void 0&&(r=new Float32Array(s),Zp[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function rn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function on(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Jc(i,t){let e=Jp[t];e===void 0&&(e=new Int32Array(t),Jp[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Jv(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function $v(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(rn(e,t))return;i.uniform2fv(this.addr,t),on(e,t)}}function Kv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(rn(e,t))return;i.uniform3fv(this.addr,t),on(e,t)}}function Qv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(rn(e,t))return;i.uniform4fv(this.addr,t),on(e,t)}}function jv(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(rn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),on(e,t)}else{if(rn(e,n))return;Qp.set(n),i.uniformMatrix2fv(this.addr,!1,Qp),on(e,n)}}function t1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(rn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),on(e,t)}else{if(rn(e,n))return;Kp.set(n),i.uniformMatrix3fv(this.addr,!1,Kp),on(e,n)}}function e1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(rn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),on(e,t)}else{if(rn(e,n))return;$p.set(n),i.uniformMatrix4fv(this.addr,!1,$p),on(e,n)}}function n1(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function i1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(rn(e,t))return;i.uniform2iv(this.addr,t),on(e,t)}}function s1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(rn(e,t))return;i.uniform3iv(this.addr,t),on(e,t)}}function r1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(rn(e,t))return;i.uniform4iv(this.addr,t),on(e,t)}}function o1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function a1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(rn(e,t))return;i.uniform2uiv(this.addr,t),on(e,t)}}function l1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(rn(e,t))return;i.uniform3uiv(this.addr,t),on(e,t)}}function c1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(rn(e,t))return;i.uniform4uiv(this.addr,t),on(e,t)}}function $c(i){return i.version===0&&(i.compareFunction=ku,i.needsUpdate=!0),i}function h1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=$c(gm):r=mm,e.setTexture2D(t||r,s)}function u1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||vm,s)}function f1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=$c(xm):r=ym,e.setTextureCube(t||r,s)}function d1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||_m,s)}function p1(i){switch(i){case 5126:return Jv;case 35664:return $v;case 35665:return Kv;case 35666:return Qv;case 35674:return jv;case 35675:return t1;case 35676:return e1;case 5124:case 35670:return n1;case 35667:case 35671:return i1;case 35668:case 35672:return s1;case 35669:case 35673:return r1;case 5125:return o1;case 36294:return a1;case 36295:return l1;case 36296:return c1;case 35678:case 36198:case 36298:case 36306:case 35682:return h1;case 35679:case 36299:case 36307:return u1;case 35680:case 36300:case 36308:case 36293:return f1;case 36289:case 36303:case 36311:case 36292:return d1}}function m1(i,t){i.uniform1fv(this.addr,t)}function g1(i,t){let e=jr(t,this.size,2);i.uniform2fv(this.addr,e)}function x1(i,t){let e=jr(t,this.size,3);i.uniform3fv(this.addr,e)}function _1(i,t){let e=jr(t,this.size,4);i.uniform4fv(this.addr,e)}function v1(i,t){let e=jr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function y1(i,t){let e=jr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function M1(i,t){let e=jr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function b1(i,t){i.uniform1iv(this.addr,t)}function S1(i,t){i.uniform2iv(this.addr,t)}function w1(i,t){i.uniform3iv(this.addr,t)}function A1(i,t){i.uniform4iv(this.addr,t)}function T1(i,t){i.uniform1uiv(this.addr,t)}function E1(i,t){i.uniform2uiv(this.addr,t)}function C1(i,t){i.uniform3uiv(this.addr,t)}function R1(i,t){i.uniform4uiv(this.addr,t)}function I1(i,t,e){let n=this.cache,s=t.length,r=Jc(e,s);rn(n,r)||(i.uniform1iv(this.addr,r),on(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=$c(gm):o=mm;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function P1(i,t,e){let n=this.cache,s=t.length,r=Jc(e,s);rn(n,r)||(i.uniform1iv(this.addr,r),on(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||vm,r[o])}function L1(i,t,e){let n=this.cache,s=t.length,r=Jc(e,s);rn(n,r)||(i.uniform1iv(this.addr,r),on(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=$c(xm):o=ym;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function D1(i,t,e){let n=this.cache,s=t.length,r=Jc(e,s);rn(n,r)||(i.uniform1iv(this.addr,r),on(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||_m,r[o])}function N1(i){switch(i){case 5126:return m1;case 35664:return g1;case 35665:return x1;case 35666:return _1;case 35674:return v1;case 35675:return y1;case 35676:return M1;case 5124:case 35670:return b1;case 35667:case 35671:return S1;case 35668:case 35672:return w1;case 35669:case 35673:return A1;case 5125:return T1;case 36294:return E1;case 36295:return C1;case 36296:return R1;case 35678:case 36198:case 36298:case 36306:case 35682:return I1;case 35679:case 36299:case 36307:return P1;case 35680:case 36300:case 36308:case 36293:return L1;case 36289:case 36303:case 36311:case 36292:return D1}}var nf=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=p1(e.type)}},sf=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=N1(e.type)}},rf=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},ju=/(\w+)(\])?(\[|\.)?/g;function jp(i,t){i.seq.push(t),i.map[t.id]=t}function U1(i,t,e){let n=i.name,s=n.length;for(ju.lastIndex=0;;){let r=ju.exec(n),o=ju.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){jp(e,c===void 0?new nf(a,i,t):new sf(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new rf(a),jp(e,u)),e=u}}}var $r=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);U1(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function tm(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var F1=37297,O1=0;function B1(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var em=new Qt;function z1(i){ge._getMatrix(em,ge.workingColorSpace,i);let t=`mat3( ${em.elements.map(e=>e.toFixed(4))} )`;switch(ge.getTransfer(i)){case Po:return[t,"LinearTransferOETF"];case we:return[t,"sRGBTransferOETF"];default:return Jt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function nm(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+B1(i.getShaderSource(t),a)}else return r}function k1(i,t){let e=z1(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var G1={[wu]:"Linear",[Au]:"Reinhard",[Tu]:"Cineon",[la]:"ACESFilmic",[Cu]:"AgX",[Ru]:"Neutral",[Eu]:"Custom"};function V1(i,t){let e=G1[t];return e===void 0?(Jt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Xc=new z;function H1(){ge.getLuminanceCoefficients(Xc);let i=Xc.x.toFixed(4),t=Xc.y.toFixed(4),e=Xc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function W1(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(_a).join(`
`)}function X1(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function q1(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function _a(i){return i!==""}function im(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function sm(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Y1=/^[ \t]*#include +<([\w\d./]+)>/gm;function of(i){return i.replace(Y1,Z1)}function Z1(i,t){let e=ee[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return of(e)}var J1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function rm(i){return i.replace(J1,$1)}function $1(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function om(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var K1={[Xs]:"SHADOWMAP_TYPE_PCF",[qr]:"SHADOWMAP_TYPE_VSM"};function Q1(i){return K1[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var j1={[gs]:"ENVMAP_MODE_REFRACTION"};function ty(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":j1[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var ey={[ic]:"ENVMAP_BLENDING_MULTIPLY",[_p]:"ENVMAP_BLENDING_MIX",[vp]:"ENVMAP_BLENDING_ADD"};function ny(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":ey[i.combine]||"ENVMAP_BLENDING_NONE"}function iy(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=Q1(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=ty(e),u=ny(e),d=W1(e),f=X1(r),g=s.createProgram(),x,m,p=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(_a).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(_a).join(`
`),m.length>0&&(m+=`
`)):(x=[om(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(_a).join(`
`),m=[om(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==oi?"#define TONE_MAPPING":"",e.toneMapping!==oi?ee.tonemapping_pars_fragment:"",e.toneMapping!==oi?V1("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ee.colorspace_pars_fragment,k1("linearToOutputTexel",e.outputColorSpace),H1(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(_a).join(`
`)),o=of(o),o=im(o,e),o=sm(o,e),a=of(a),a=im(a,e),a=sm(a,e),o=rm(o),a=rm(a),e.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,x=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",e.glslVersion===Vu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Vu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let v=p+x+o,w=p+m+a,M=tm(s,s.VERTEX_SHADER,v),b=tm(s,s.FRAGMENT_SHADER,w);s.attachShader(g,M),s.attachShader(g,b),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function y(E){if(i.debug.checkShaderErrors){let L=s.getProgramInfoLog(g)||"",N=s.getShaderInfoLog(M)||"",C=s.getShaderInfoLog(b)||"",D=L.trim(),F=N.trim(),I=C.trim(),U=!0,X=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(U=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,M,b);else{let W=nm(s,M,"vertex"),q=nm(s,b,"fragment");qt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+D+`
`+W+`
`+q)}else D!==""?Jt("WebGLProgram: Program Info Log:",D):(F===""||I==="")&&(X=!1);X&&(E.diagnostics={runnable:U,programLog:D,vertexShader:{log:F,prefix:x},fragmentShader:{log:I,prefix:m}})}s.deleteShader(M),s.deleteShader(b),_=new $r(s,g),S=q1(s,g)}let _;this.getUniforms=function(){return _===void 0&&y(this),_};let S;this.getAttributes=function(){return S===void 0&&y(this),S};let R=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=s.getProgramParameter(g,F1)),R},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=O1++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=M,this.fragmentShader=b,this}var sy=0,af=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new lf(t),e.set(t,n)),n}},lf=class{constructor(t){this.id=sy++,this.code=t,this.usedTimes=0}};function ry(i){return i===xs||i===pa||i===ma}function oy(i,t,e,n,s,r){let o=new Uo,a=new af,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(_){return l.add(_),_===0?"uv":`uv${_}`}function g(_,S,R,E,L,N){let C=E.fog,D=L.geometry,F=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?E.environment:null,I=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,U=t.get(_.envMap||F,I),X=d[_.type],W=n.precision;_.precision!==null&&(W=n.getMaxPrecision(_.precision),W!==_.precision&&Jt("WebGLProgram.getParameters:",_.precision,"not supported, using",W,"instead."));let q=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,k=q!==void 0?q.length:0,$=0;D.morphAttributes.position!==void 0&&($=1),D.morphAttributes.normal!==void 0&&($=2),D.morphAttributes.color!==void 0&&($=3);let et,O,Y,at;if(X){let Ct=Oi[X];et=Ct.vertexShader,O=Ct.fragmentShader}else{et=_.vertexShader,O=_.fragmentShader;let Ct=a.getVertexShaderStage(_),re=a.getFragmentShaderStage(_);a.update(_,Ct,re),Y=Ct.id,at=re.id}let lt=i.getRenderTarget(),G=i.state.buffers.depth.getReversed(),tt=L.isInstancedMesh===!0,Ot=L.isBatchedMesh===!0,Pt=!!_.map,Gt=!!_.matcap,jt=!!U,rt=jt&&U.isPMREMTexture===!0,gt=!!_.aoMap,pt=!!_.lightMap,Dt=!!_.bumpMap&&_.wireframe===!1,wt=!!_.normalMap,te=!!_.displacementMap,Vt=!!_.emissiveMap,ce=!!_.metalnessMap,pe=!!_.roughnessMap,ye=_.anisotropy>0,H=_.clearcoat>0,$e=_.diffuseRoughness>0,he=_.dispersion>0,Ce=_.retroreflectivity>0,xt=_.iridescence>0,He=_.sheen>0,Xt=_.transmission>0,Kt=ye&&!!_.anisotropyMap,P=H&&!!_.clearcoatMap,A=H&&!!_.clearcoatNormalMap,Z=H&&!!_.clearcoatRoughnessMap,ut=$e&&!!_.diffuseRoughnessMap,ot=xt&&!!_.iridescenceMap,_t=xt&&!!_.iridescenceThicknessMap,yt=He&&!!_.sheenColorMap,it=He&&!!_.sheenRoughnessMap,st=!!_.specularMap,vt=!!_.specularColorMap,Nt=!!_.specularIntensityMap,B=Xt&&!!_.transmissionMap,nt=Xt&&!!_.thicknessMap,ft=!!_.gradientMap,mt=!!_.alphaMap,At=_.alphaTest>0,Et=!!_.alphaHash,Zt=!!_.extensions,dt=oi;_.toneMapped&&(lt===null||lt.isXRRenderTarget===!0)&&(dt=i.toneMapping);let ne=rt?U.isCompressedCubeTexture?U.image[0].mipmaps:U.mipmaps:null,zt={shaderID:X,shaderType:_.type,shaderName:_.name,vertexShader:et,fragmentShader:O,defines:_.defines,customVertexShaderID:Y,customFragmentShaderID:at,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:W,batching:Ot,batchingColor:Ot&&L._colorsTexture!==null,instancing:tt,instancingColor:tt&&L.instanceColor!==null,instancingMorph:tt&&L.morphTexture!==null,outputColorSpace:lt===null?i.outputColorSpace:lt.isXRRenderTarget===!0?lt.texture.colorSpace:ge.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Pt,matcap:Gt,envMap:jt,envMapMode:jt&&U.mapping,envMapPMREM:rt,envMapMaxLod:rt?ne.length-1:null,envMapSize:rt?ne[0].width:null,aoMap:gt,lightMap:pt,bumpMap:Dt,normalMap:wt,displacementMap:te,emissiveMap:Vt,normalMapObjectSpace:wt&&_.normalMapType===bp,normalMapTangentSpace:wt&&_.normalMapType===ga,packedNormalMap:wt&&_.normalMapType===ga&&ry(_.normalMap.format),metalnessMap:ce,roughnessMap:pe,anisotropy:ye,anisotropyMap:Kt,clearcoat:H,clearcoatMap:P,clearcoatNormalMap:A,clearcoatRoughnessMap:Z,diffuseRoughness:$e,diffuseRoughnessMap:ut,dispersion:he,retroreflection:Ce,iridescence:xt,iridescenceMap:ot,iridescenceThicknessMap:_t,sheen:He,sheenColorMap:yt,sheenRoughnessMap:it,specularMap:st,specularColorMap:vt,specularIntensityMap:Nt,transmission:Xt,transmissionMap:B,thicknessMap:nt,gradientMap:ft,opaque:_.transparent===!1&&_.blending===Yr&&_.alphaToCoverage===!1,alphaMap:mt,alphaTest:At,alphaHash:Et,combine:_.combine,mapUv:Pt&&f(_.map.channel),aoMapUv:gt&&f(_.aoMap.channel),lightMapUv:pt&&f(_.lightMap.channel),bumpMapUv:Dt&&f(_.bumpMap.channel),normalMapUv:wt&&f(_.normalMap.channel),displacementMapUv:te&&f(_.displacementMap.channel),emissiveMapUv:Vt&&f(_.emissiveMap.channel),metalnessMapUv:ce&&f(_.metalnessMap.channel),roughnessMapUv:pe&&f(_.roughnessMap.channel),anisotropyMapUv:Kt&&f(_.anisotropyMap.channel),clearcoatMapUv:P&&f(_.clearcoatMap.channel),clearcoatNormalMapUv:A&&f(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Z&&f(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ut&&f(_.diffuseRoughnessMap.channel),iridescenceMapUv:ot&&f(_.iridescenceMap.channel),iridescenceThicknessMapUv:_t&&f(_.iridescenceThicknessMap.channel),sheenColorMapUv:yt&&f(_.sheenColorMap.channel),sheenRoughnessMapUv:it&&f(_.sheenRoughnessMap.channel),specularMapUv:st&&f(_.specularMap.channel),specularColorMapUv:vt&&f(_.specularColorMap.channel),specularIntensityMapUv:Nt&&f(_.specularIntensityMap.channel),transmissionMapUv:B&&f(_.transmissionMap.channel),thicknessMapUv:nt&&f(_.thicknessMap.channel),alphaMapUv:mt&&f(_.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(wt||ye),vertexNormals:!!D.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!D.attributes.uv&&(Pt||mt),fog:!!C,useFog:_.fog===!0,fogExp2:!!C&&C.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||D.attributes.normal===void 0&&wt===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:G,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:D.attributes.position!==void 0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:k,morphTextureStride:$,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbeGrids:N.filter(Ct=>Ct.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:dt,decodeVideoTexture:Pt&&_.map.isVideoTexture===!0&&ge.getTransfer(_.map.colorSpace)===we,decodeVideoTextureEmissive:Vt&&_.emissiveMap.isVideoTexture===!0&&ge.getTransfer(_.emissiveMap.colorSpace)===we,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===ln,flipSided:_.side===Rn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Zt&&_.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Zt&&_.extensions.multiDraw===!0||Ot)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return zt.vertexUv1s=l.has(1),zt.vertexUv2s=l.has(2),zt.vertexUv3s=l.has(3),l.clear(),zt}function x(_){let S=[];if(_.shaderID?S.push(_.shaderID):(S.push(_.customVertexShaderID),S.push(_.customFragmentShaderID)),_.defines!==void 0)for(let R in _.defines)S.push(R),S.push(_.defines[R]);return _.isRawShaderMaterial===!1&&(m(S,_),p(S,_)),S.push(_.customProgramCacheKey),S.join()}function m(_,S){_.push(S.precision),_.push(S.outputColorSpace),_.push(S.envMapMode),_.push(S.envMapPMREM),_.push(S.envMapMaxLod),_.push(S.envMapSize),_.push(S.mapUv),_.push(S.alphaMapUv),_.push(S.lightMapUv),_.push(S.aoMapUv),_.push(S.bumpMapUv),_.push(S.normalMapUv),_.push(S.displacementMapUv),_.push(S.emissiveMapUv),_.push(S.metalnessMapUv),_.push(S.roughnessMapUv),_.push(S.anisotropyMapUv),_.push(S.clearcoatMapUv),_.push(S.clearcoatNormalMapUv),_.push(S.clearcoatRoughnessMapUv),_.push(S.diffuseRoughnessMapUv),_.push(S.iridescenceMapUv),_.push(S.iridescenceThicknessMapUv),_.push(S.sheenColorMapUv),_.push(S.sheenRoughnessMapUv),_.push(S.specularMapUv),_.push(S.specularColorMapUv),_.push(S.specularIntensityMapUv),_.push(S.transmissionMapUv),_.push(S.thicknessMapUv),_.push(S.combine),_.push(S.fogExp2),_.push(S.sizeAttenuation),_.push(S.morphTargetsCount),_.push(S.numSunLights),_.push(S.numDirLights),_.push(S.numPointLights),_.push(S.numSpotLights),_.push(S.numSpotLightMaps),_.push(S.numHemiLights),_.push(S.numRectAreaLights),_.push(S.numSunLightShadows),_.push(S.numDirLightShadows),_.push(S.numPointLightShadows),_.push(S.numSpotLightShadows),_.push(S.numSpotLightShadowsWithMaps),_.push(S.numLightProbeGrids),_.push(S.shadowMapType),_.push(S.toneMapping),_.push(S.numClippingPlanes),_.push(S.numClipIntersection),_.push(S.depthPacking)}function p(_,S){o.disableAll(),S.instancing&&o.enable(0),S.instancingColor&&o.enable(1),S.instancingMorph&&o.enable(2),S.matcap&&o.enable(3),S.envMap&&o.enable(4),S.normalMapObjectSpace&&o.enable(5),S.normalMapTangentSpace&&o.enable(6),S.clearcoat&&o.enable(7),S.iridescence&&o.enable(8),S.alphaTest&&o.enable(9),S.vertexColors&&o.enable(10),S.vertexAlphas&&o.enable(11),S.vertexUv1s&&o.enable(12),S.vertexUv2s&&o.enable(13),S.vertexUv3s&&o.enable(14),S.vertexTangents&&o.enable(15),S.anisotropy&&o.enable(16),S.alphaHash&&o.enable(17),S.batching&&o.enable(18),S.dispersion&&o.enable(19),S.retroreflection&&o.enable(24),S.diffuseRoughness&&o.enable(25),S.batchingColor&&o.enable(20),S.gradientMap&&o.enable(21),S.packedNormalMap&&o.enable(22),S.vertexNormals&&o.enable(23),_.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reversedDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),S.numLightProbeGrids>0&&o.enable(22),S.hasPositionAttribute&&o.enable(23),_.push(o.mask)}function v(_){let S=d[_.type],R;if(S){let E=Oi[S];R=Gp.clone(E.uniforms)}else R=_.uniforms;return R}function w(_,S){let R=h.get(S);return R!==void 0?++R.usedTimes:(R=new iy(i,S,_,s),c.push(R),h.set(S,R)),R}function M(_){if(--_.usedTimes===0){let S=c.indexOf(_);c[S]=c[c.length-1],c.pop(),h.delete(_.cacheKey),_.destroy()}}function b(_){a.remove(_)}function y(){a.dispose()}return{getParameters:g,getProgramCacheKey:x,getUniforms:v,acquireProgram:w,releaseProgram:M,releaseShaderCache:b,programs:c,dispose:y}}function ay(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function ly(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function am(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function lm(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function a(d,f,g,x,m,p){let v=i[t];return v===void 0?(v={id:d.id,object:d,geometry:f,material:g,materialVariant:o(d),groupOrder:x,renderOrder:d.renderOrder,z:m,group:p},i[t]=v):(v.id=d.id,v.object=d,v.geometry=f,v.material=g,v.materialVariant=o(d),v.groupOrder=x,v.renderOrder=d.renderOrder,v.z=m,v.group=p),t++,v}function l(d,f,g,x,m,p,v){v.reversedDepth===!0&&(m=-m);let w=a(d,f,g,x,m,p);g.transmission>0?n.push(w):g.transparent===!0?s.push(w):e.push(w)}function c(d,f,g,x,m,p){let v=a(d,f,g,x,m,p);g.transmission>0?n.unshift(v):g.transparent===!0?s.unshift(v):e.unshift(v)}function h(d,f){e.length>1&&e.sort(d||ly),n.length>1&&n.sort(f||am),s.length>1&&s.sort(f||am)}function u(){for(let d=t,f=i.length;d<f;d++){let g=i[d];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function cy(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new lm,i.set(n,[o])):s>=r.length?(o=new lm,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function hy(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new z,color:new kt};break;case"SpotLight":e={position:new z,direction:new z,color:new kt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new z,color:new kt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new z,skyColor:new kt,groundColor:new kt};break;case"RectAreaLight":e={color:new kt,position:new z,halfWidth:new z,halfHeight:new z};break}return i[t.id]=e,e}}}function uy(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var fy=0;function dy(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function py(i){let t=new hy,e=uy(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new z,r=new Me,o=new Me;function a(c){let h=0,u=0,d=0,f=0,g=0,x=0,m=0,p=0,v=0,w=0,M=0,b=0,y=0,_=0,S=0,R=0;c.sort(dy);for(let L=0,N=c.length;L<N;L++){let C=c[L],D=C.color,F=C.intensity,I=C.distance,U=null;if(C.shadow&&C.shadow.map&&(C.shadow.map.texture.format===xs?U=C.shadow.map.texture:U=C.shadow.map.depthTexture||C.shadow.map.texture),C.isAmbientLight)h+=D.r*F,u+=D.g*F,d+=D.b*F;else if(C.isSunLight){let X=t.get(C);if(X.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let W=C.shadow,q=e.get(C);q.shadowIntensity=W.intensity,q.shadowBias=W.bias,q.shadowNormalBias=W.normalBias,q.shadowRadius=W.radius,q.shadowMapSize.copy(W.mapSize).multiply(W.getFrameExtents()),n.sunShadow[g]=q,n.sunShadowMap[g]=U;let k=W.getViewportCount();for(let $=0;$<k;$++)n.sunShadowMatrix[x+$]=W.getMatrix($),n.sunShadowCascade[x+$]=W._cascadeData[$];x+=k,g++}n.sun[f]=X,f++}else if(C.isDirectionalLight){let X=t.get(C);if(X.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let W=C.shadow,q=e.get(C);q.shadowIntensity=W.intensity,q.shadowBias=W.bias,q.shadowNormalBias=W.normalBias,q.shadowRadius=W.radius,q.shadowMapSize=W.mapSize,n.directionalShadow[m]=q,n.directionalShadowMap[m]=U,n.directionalShadowMatrix[m]=C.shadow.matrix,b++}n.directional[m]=X,m++}else if(C.isSpotLight){let X=t.get(C);X.position.setFromMatrixPosition(C.matrixWorld),X.color.copy(D).multiplyScalar(F),X.distance=I,X.coneCos=Math.cos(C.angle),X.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),X.decay=C.decay,n.spot[v]=X;let W=C.shadow;if(C.map&&(n.spotLightMap[S]=C.map,S++,W.updateMatrices(C),C.castShadow&&R++),n.spotLightMatrix[v]=W.matrix,C.castShadow){let q=e.get(C);q.shadowIntensity=W.intensity,q.shadowBias=W.bias,q.shadowNormalBias=W.normalBias,q.shadowRadius=W.radius,q.shadowMapSize=W.mapSize,n.spotShadow[v]=q,n.spotShadowMap[v]=U,_++}v++}else if(C.isRectAreaLight){let X=t.get(C);X.color.copy(D).multiplyScalar(F),X.halfWidth.set(C.width*.5,0,0),X.halfHeight.set(0,C.height*.5,0),n.rectArea[w]=X,w++}else if(C.isPointLight){let X=t.get(C);if(X.color.copy(C.color).multiplyScalar(C.intensity),X.distance=C.distance,X.decay=C.decay,C.castShadow){let W=C.shadow,q=e.get(C);q.shadowIntensity=W.intensity,q.shadowBias=W.bias,q.shadowNormalBias=W.normalBias,q.shadowRadius=W.radius,q.shadowMapSize=W.mapSize,q.shadowCameraNear=W.camera.near,q.shadowCameraFar=W.camera.far,n.pointShadow[p]=q,n.pointShadowMap[p]=U,n.pointShadowMatrix[p]=C.shadow.matrix,y++}n.point[p]=X,p++}else if(C.isHemisphereLight){let X=t.get(C);X.skyColor.copy(C.color).multiplyScalar(F),X.groundColor.copy(C.groundColor).multiplyScalar(F),n.hemi[M]=X,M++}}w>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Rt.LTC_FLOAT_1,n.rectAreaLTC2=Rt.LTC_FLOAT_2):(n.rectAreaLTC1=Rt.LTC_HALF_1,n.rectAreaLTC2=Rt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let E=n.hash;(E.sunLength!==f||E.directionalLength!==m||E.pointLength!==p||E.spotLength!==v||E.rectAreaLength!==w||E.hemiLength!==M||E.numSunShadows!==g||E.numDirectionalShadows!==b||E.numPointShadows!==y||E.numSpotShadows!==_||E.numSpotMaps!==S)&&(n.sun.length=f,n.directional.length=m,n.spot.length=v,n.rectArea.length=w,n.point.length=p,n.hemi.length=M,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.directionalShadowMatrix.length=b,n.pointShadow.length=y,n.pointShadowMap.length=y,n.pointShadowMatrix.length=y,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+S-R,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=R,E.sunLength=f,E.directionalLength=m,E.pointLength=p,E.spotLength=v,E.rectAreaLength=w,E.hemiLength=M,E.numSunShadows=g,E.numDirectionalShadows=b,E.numPointShadows=y,E.numSpotShadows=_,E.numSpotMaps=S,n.version=fy++)}function l(c,h){let u=0,d=0,f=0,g=0,x=0,m=0,p=h.matrixWorldInverse;for(let v=0,w=c.length;v<w;v++){let M=c[v];if(M.isSunLight){let b=n.sun[u];b.direction.setFromMatrixPosition(M.matrixWorld),b.direction.transformDirection(p),u++}else if(M.isDirectionalLight){let b=n.directional[d];b.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(p),d++}else if(M.isSpotLight){let b=n.spot[g];b.position.setFromMatrixPosition(M.matrixWorld),b.position.applyMatrix4(p),b.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(p),g++}else if(M.isRectAreaLight){let b=n.rectArea[x];b.position.setFromMatrixPosition(M.matrixWorld),b.position.applyMatrix4(p),o.identity(),r.copy(M.matrixWorld),r.premultiply(p),o.extractRotation(r),b.halfWidth.set(M.width*.5,0,0),b.halfHeight.set(0,M.height*.5,0),b.halfWidth.applyMatrix4(o),b.halfHeight.applyMatrix4(o),x++}else if(M.isPointLight){let b=n.point[f];b.position.setFromMatrixPosition(M.matrixWorld),b.position.applyMatrix4(p),f++}else if(M.isHemisphereLight){let b=n.hemi[m];b.direction.setFromMatrixPosition(M.matrixWorld),b.direction.transformDirection(p),m++}}}return{setup:a,setupView:l,state:n}}function cm(i){let t=new py(i),e=[],n=[],s=[];function r(u){h.camera=u,e.length=0,n.length=0,s.length=0}function o(u){u.isLightProbeGrid?s.push(u):e.push(u)}function a(u){n.push(u)}function l(){t.setup(e),s.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function my(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new cm(i),t.set(s,[a])):r>=o.length?(a=new cm(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var gy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,xy=`uniform sampler2D shadow_pass;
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
}`,_y=[new z(1,0,0),new z(-1,0,0),new z(0,1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1)],vy=[new z(0,-1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1),new z(0,-1,0),new z(0,-1,0)],hm=new Me,xa=new z,tf=new z;function yy(i,t,e){let n=new us,s=new ct,r=new ct,o=new Ie,a=new Vl,l=new Hl,c={},h=e.maxTextureSize,u={[Ni]:Rn,[Rn]:Ni,[ln]:ln},d=new Cn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ct},radius:{value:4}},vertexShader:gy,fragmentShader:xy}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let g=new fe;g.setAttribute("position",new Xe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new ae(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Xs;let p=this.type;this.render=function(y,_,S){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||y.length===0)return;this.type===jd&&(Jt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Xs);let R=i.getRenderTarget(),E=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),N=i.state;N.setBlending(qs),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let C=p!==this.type;C&&_.traverse(function(D){D.material&&(Array.isArray(D.material)?D.material.forEach(F=>F.needsUpdate=!0):D.material.needsUpdate=!0)});for(let D=0,F=y.length;D<F;D++){let I=y[D],U=I.shadow;if(U===void 0){Jt("WebGLShadowMap:",I,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;s.copy(U.mapSize);let X=U.getFrameExtents();s.multiply(X),r.copy(U.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/X.x),s.x=r.x*X.x,U.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/X.y),s.y=r.y*X.y,U.mapSize.y=r.y));let W=i.state.buffers.depth.getReversed();if(U.camera._reversedDepth=W,U.map===null||C===!0){if(U.map!==null&&(U.map.depthTexture!==null&&(U.map.depthTexture.dispose(),U.map.depthTexture=null),U.map.dispose()),this.type===qr){if(I.isPointLight){Jt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}U.map=new mn(s.x,s.y,{format:xs,type:Fn,minFilter:Tn,magFilter:Tn,generateMipmaps:!1}),U.map.texture.name=I.name+".shadowMap",U.map.depthTexture=new Qi(s.x,s.y,In),U.map.depthTexture.name=I.name+".shadowMapDepth",U.map.depthTexture.format=Ii,U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=ke,U.map.depthTexture.magFilter=ke}else I.isPointLight?(U.map=new va(s.x),U.map.depthTexture=new Ho(s.x,vi)):(U.map=new mn(s.x,s.y),U.map.depthTexture=new Qi(s.x,s.y,vi)),U.map.depthTexture.name=I.name+".shadowMap",U.map.depthTexture.format=Ii,this.type===Xs?(U.map.depthTexture.compareFunction=W?zu:Bu,U.map.depthTexture.minFilter=Tn,U.map.depthTexture.magFilter=Tn):(U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=ke,U.map.depthTexture.magFilter=ke);U.camera.updateProjectionMatrix()}U.map.isWebGLCubeRenderTarget!==!0&&(U.map.width!==s.x||U.map.height!==s.y)&&U.map.setSize(s.x,s.y);let q=U.map.isWebGLCubeRenderTarget?6:U.getViewportCount();I.isPointLight!==!0&&U.updateMatrices(I,S);let k=(U.camera.layers.mask&4294967294)!==0?U.camera.layers:S.layers;for(let $=0;$<q;$++){let et=U.getCamera($);if(I.isPointLight){let O=U.camera,Y=U.matrix,at=I.distance||O.far;at!==O.far&&(O.far=at,O.updateProjectionMatrix()),xa.setFromMatrixPosition(I.matrixWorld),O.position.copy(xa),tf.copy(O.position),tf.add(_y[$]),O.up.copy(vy[$]),O.lookAt(tf),O.updateMatrixWorld(),Y.makeTranslation(-xa.x,-xa.y,-xa.z),hm.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),U._frustum.setFromProjectionMatrix(hm,O.coordinateSystem,O.reversedDepth)}if(U.map.isWebGLCubeRenderTarget)i.setRenderTarget(U.map,$),i.clear();else{$===0&&(i.setRenderTarget(U.map),i.clear());let O=U.getViewport($);o.set(r.x*O.x,r.y*O.y,r.x*O.z,r.y*O.w),N.viewport(o)}n=U.getFrustum($),M(_,S,et,I,k,this.type)}U.isPointLightShadow!==!0&&this.type===qr&&v(U,S),U.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(R,E,L)};function v(y,_){let S=t.update(x);d.defines.VSM_SAMPLES!==y.blurSamples&&(d.defines.VSM_SAMPLES=y.blurSamples,f.defines.VSM_SAMPLES=y.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),y.mapPass===null?y.mapPass=new mn(s.x,s.y,{format:xs,type:Fn}):(y.mapPass.width!==y.map.width||y.mapPass.height!==y.map.height)&&y.mapPass.setSize(y.map.width,y.map.height),d.uniforms.shadow_pass.value=y.map.depthTexture,d.uniforms.resolution.value.set(y.map.width,y.map.height),d.uniforms.radius.value=y.radius,i.setRenderTarget(y.mapPass),i.clear(),i.renderBufferDirect(_,null,S,d,x,null),f.uniforms.shadow_pass.value=y.mapPass.texture,f.uniforms.resolution.value.set(y.map.width,y.map.height),f.uniforms.radius.value=y.radius,i.setRenderTarget(y.map),i.clear(),i.renderBufferDirect(_,null,S,f,x,null)}function w(y,_,S,R){let E=null,L=S.isPointLight===!0?y.customDistanceMaterial:y.customDepthMaterial;if(L!==void 0)E=L;else if(E=S.isPointLight===!0?l:a,i.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let N=E.uuid,C=_.uuid,D=c[N];D===void 0&&(D={},c[N]=D);let F=D[C];F===void 0&&(F=E.clone(),D[C]=F,_.addEventListener("dispose",b)),E=F}if(E.visible=_.visible,E.wireframe=_.wireframe,R===qr?E.side=_.shadowSide!==null?_.shadowSide:_.side:E.side=_.shadowSide!==null?_.shadowSide:u[_.side],E.alphaMap=_.alphaMap,E.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,E.map=_.map,E.clipShadows=_.clipShadows,E.clippingPlanes=_.clippingPlanes,E.clipIntersection=_.clipIntersection,E.displacementMap=_.displacementMap,E.displacementScale=_.displacementScale,E.displacementBias=_.displacementBias,E.wireframeLinewidth=_.wireframeLinewidth,E.linewidth=_.linewidth,S.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let N=i.properties.get(E);N.light=S}return E}function M(y,_,S,R,E,L){if(y.visible===!1)return;if(y.layers.test(E)&&(y.isMesh||y.isLine||y.isPoints)&&(y.castShadow||y.receiveShadow&&L===qr)&&(!y.frustumCulled||y.intersectsFrustum(n))){y.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,y.matrixWorld);let D=t.update(y),F=y.material;if(Array.isArray(F)){let I=D.groups;for(let U=0,X=I.length;U<X;U++){let W=I[U],q=F[W.materialIndex];if(q&&q.visible){let k=w(y,q,R,L);y.onBeforeShadow(i,y,_,S,D,k,W),i.renderBufferDirect(S,null,D,k,y,W),y.onAfterShadow(i,y,_,S,D,k,W)}}}else if(F.visible){let I=w(y,F,R,L);y.onBeforeShadow(i,y,_,S,D,I,null),i.renderBufferDirect(S,null,D,I,y,null),y.onAfterShadow(i,y,_,S,D,I,null)}}let C=y.children;for(let D=0,F=C.length;D<F;D++)M(C[D],_,S,R,E,L)}function b(y){y.target.removeEventListener("dispose",b);for(let S in c){let R=c[S],E=y.target.uuid;E in R&&(R[E].dispose(),delete R[E])}}}function My(i,t){function e(){let B=!1,nt=new Ie,ft=null,mt=new Ie(0,0,0,0);return{setMask:function(At){ft!==At&&!B&&(i.colorMask(At,At,At,At),ft=At)},setLocked:function(At){B=At},setClear:function(At,Et,Zt,dt,ne){ne===!0&&(At*=dt,Et*=dt,Zt*=dt),nt.set(At,Et,Zt,dt),mt.equals(nt)===!1&&(i.clearColor(At,Et,Zt,dt),mt.copy(nt))},reset:function(){B=!1,ft=null,mt.set(-1,0,0,0)}}}function n(){let B=!1,nt=!1,ft=null,mt=null,At=null;return{setReversed:function(Et){if(nt!==Et){let Zt=t.get("EXT_clip_control");Et?Zt.clipControlEXT(Zt.LOWER_LEFT_EXT,Zt.ZERO_TO_ONE_EXT):Zt.clipControlEXT(Zt.LOWER_LEFT_EXT,Zt.NEGATIVE_ONE_TO_ONE_EXT),nt=Et;let dt=At;At=null,this.setClear(dt)}},getReversed:function(){return nt},setTest:function(Et){Et?G(i.DEPTH_TEST):tt(i.DEPTH_TEST)},setMask:function(Et){ft!==Et&&!B&&(i.depthMask(Et),ft=Et)},setFunc:function(Et){if(nt&&(Et=Lp[Et]),mt!==Et){switch(Et){case Ml:i.depthFunc(i.NEVER);break;case bl:i.depthFunc(i.ALWAYS);break;case Sl:i.depthFunc(i.LESS);break;case Pr:i.depthFunc(i.LEQUAL);break;case wl:i.depthFunc(i.EQUAL);break;case Al:i.depthFunc(i.GEQUAL);break;case Tl:i.depthFunc(i.GREATER);break;case El:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}mt=Et}},setLocked:function(Et){B=Et},setClear:function(Et){At!==Et&&(At=Et,nt&&(Et=1-Et),i.clearDepth(Et))},reset:function(){B=!1,ft=null,mt=null,At=null,nt=!1}}}function s(){let B=!1,nt=null,ft=null,mt=null,At=null,Et=null,Zt=null,dt=null,ne=null;return{setTest:function(zt){B||(zt?G(i.STENCIL_TEST):tt(i.STENCIL_TEST))},setMask:function(zt){nt!==zt&&!B&&(i.stencilMask(zt),nt=zt)},setFunc:function(zt,Ct,re){(ft!==zt||mt!==Ct||At!==re)&&(i.stencilFunc(zt,Ct,re),ft=zt,mt=Ct,At=re)},setOp:function(zt,Ct,re){(Et!==zt||Zt!==Ct||dt!==re)&&(i.stencilOp(zt,Ct,re),Et=zt,Zt=Ct,dt=re)},setLocked:function(zt){B=zt},setClear:function(zt){ne!==zt&&(i.clearStencil(zt),ne=zt)},reset:function(){B=!1,nt=null,ft=null,mt=null,At=null,Et=null,Zt=null,dt=null,ne=null}}}let r=new e,o=new n,a=new s,l={},c=new WeakMap,h={},u={},d={},f=new WeakMap,g=[],x=null,m=!1,p=null,v=null,w=null,M=null,b=null,y=null,_=null,S=new kt(0,0,0),R=0,E=!1,L=null,N=null,C=null,D=null,F=null,I=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),U=!1,X=0,W=i.getParameter(i.VERSION);W.indexOf("WebGL")!==-1?(X=parseFloat(/^WebGL (\d)/.exec(W)[1]),U=X>=1):W.indexOf("OpenGL ES")!==-1&&(X=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),U=X>=2);let q=null,k={},$=i.getParameter(i.SCISSOR_BOX),et=i.getParameter(i.VIEWPORT),O=new Ie().fromArray($),Y=new Ie().fromArray(et);function at(B,nt,ft,mt){let At=new Uint8Array(4),Et=i.createTexture();i.bindTexture(B,Et),i.texParameteri(B,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(B,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Zt=0;Zt<ft;Zt++)B===i.TEXTURE_3D||B===i.TEXTURE_2D_ARRAY?i.texImage3D(nt,0,i.RGBA,1,1,mt,0,i.RGBA,i.UNSIGNED_BYTE,At):i.texImage2D(nt+Zt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,At);return Et}let lt={};lt[i.TEXTURE_2D]=at(i.TEXTURE_2D,i.TEXTURE_2D,1),lt[i.TEXTURE_CUBE_MAP]=at(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),lt[i.TEXTURE_2D_ARRAY]=at(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),lt[i.TEXTURE_3D]=at(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),G(i.DEPTH_TEST),o.setFunc(Pr),wt(!1),te(vu),G(i.CULL_FACE),pt(qs);function G(B){h[B]!==!0&&(i.enable(B),h[B]=!0)}function tt(B){h[B]!==!1&&(i.disable(B),h[B]=!1)}function Ot(B,nt){return B===i.FRAMEBUFFER?d[i.DRAW_FRAMEBUFFER]===nt&&d[i.READ_FRAMEBUFFER]===nt?!1:(i.bindFramebuffer(i.FRAMEBUFFER,nt),d[i.DRAW_FRAMEBUFFER]=nt,d[i.READ_FRAMEBUFFER]=nt,!0):d[B]===nt?!1:(i.bindFramebuffer(B,nt),d[B]=nt,!0)}function Pt(B){return B===i.FRAMEBUFFER&&(B=i.DRAW_FRAMEBUFFER),d[B]||null}function Gt(B,nt){let ft=g,mt=!1;if(B){ft=f.get(nt),ft===void 0&&(ft=[],f.set(nt,ft));let At=B.textures;if(ft.length!==At.length||ft[0]!==i.COLOR_ATTACHMENT0){for(let Et=0,Zt=At.length;Et<Zt;Et++)ft[Et]=i.COLOR_ATTACHMENT0+Et;ft.length=At.length,mt=!0}}else ft[0]!==i.BACK&&(ft[0]=i.BACK,mt=!0);mt&&i.drawBuffers(ft)}function jt(B){return x!==B?(i.useProgram(B),x=B,!0):!1}let rt={[Ys]:i.FUNC_ADD,[ep]:i.FUNC_SUBTRACT,[np]:i.FUNC_REVERSE_SUBTRACT};rt[ip]=i.MIN,rt[sp]=i.MAX;let gt={[rp]:i.ZERO,[op]:i.ONE,[ap]:i.SRC_COLOR,[bu]:i.SRC_ALPHA,[dp]:i.SRC_ALPHA_SATURATE,[up]:i.DST_COLOR,[cp]:i.DST_ALPHA,[lp]:i.ONE_MINUS_SRC_COLOR,[Su]:i.ONE_MINUS_SRC_ALPHA,[fp]:i.ONE_MINUS_DST_COLOR,[hp]:i.ONE_MINUS_DST_ALPHA,[pp]:i.CONSTANT_COLOR,[mp]:i.ONE_MINUS_CONSTANT_COLOR,[gp]:i.CONSTANT_ALPHA,[xp]:i.ONE_MINUS_CONSTANT_ALPHA};function pt(B,nt,ft,mt,At,Et,Zt,dt,ne,zt){if(B===qs){m===!0&&(tt(i.BLEND),m=!1);return}if(m===!1&&(G(i.BLEND),m=!0),B!==tp){if(B!==p||zt!==E){if((v!==Ys||b!==Ys)&&(i.blendEquation(i.FUNC_ADD),v=Ys,b=Ys),zt)switch(B){case Yr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Nn:i.blendFunc(i.ONE,i.ONE);break;case yu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Mu:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:qt("WebGLState: Invalid blending: ",B);break}else switch(B){case Yr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Nn:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case yu:qt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Mu:qt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:qt("WebGLState: Invalid blending: ",B);break}w=null,M=null,y=null,_=null,S.set(0,0,0),R=0,p=B,E=zt}return}At=At||nt,Et=Et||ft,Zt=Zt||mt,(nt!==v||At!==b)&&(i.blendEquationSeparate(rt[nt],rt[At]),v=nt,b=At),(ft!==w||mt!==M||Et!==y||Zt!==_)&&(i.blendFuncSeparate(gt[ft],gt[mt],gt[Et],gt[Zt]),w=ft,M=mt,y=Et,_=Zt),(dt.equals(S)===!1||ne!==R)&&(i.blendColor(dt.r,dt.g,dt.b,ne),S.copy(dt),R=ne),p=B,E=!1}function Dt(B,nt){B.side===ln?tt(i.CULL_FACE):G(i.CULL_FACE);let ft=B.side===Rn;nt&&(ft=!ft),wt(ft),B.blending===Yr&&B.transparent===!1?pt(qs):pt(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),o.setFunc(B.depthFunc),o.setTest(B.depthTest),o.setMask(B.depthWrite),r.setMask(B.colorWrite);let mt=B.stencilWrite;a.setTest(mt),mt&&(a.setMask(B.stencilWriteMask),a.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),a.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),ce(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?G(i.SAMPLE_ALPHA_TO_COVERAGE):tt(i.SAMPLE_ALPHA_TO_COVERAGE)}function wt(B){L!==B&&(B?i.frontFace(i.CW):i.frontFace(i.CCW),L=B)}function te(B){B!==Kd?(G(i.CULL_FACE),B!==N&&(B===vu?i.cullFace(i.BACK):B===Qd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):tt(i.CULL_FACE),N=B}function Vt(B){B!==C&&(U&&i.lineWidth(B),C=B)}function ce(B,nt,ft){B?(G(i.POLYGON_OFFSET_FILL),(D!==nt||F!==ft)&&(D=nt,F=ft,o.getReversed()&&(nt=-nt,ft=-ft),i.polygonOffset(nt,ft))):tt(i.POLYGON_OFFSET_FILL)}function pe(B){B?G(i.SCISSOR_TEST):tt(i.SCISSOR_TEST)}function ye(B){B===void 0&&(B=i.TEXTURE0+I-1),q!==B&&(i.activeTexture(B),q=B)}function H(B,nt,ft){ft===void 0&&(q===null?ft=i.TEXTURE0+I-1:ft=q);let mt=k[ft];mt===void 0&&(mt={type:void 0,texture:void 0},k[ft]=mt),(mt.type!==B||mt.texture!==nt)&&(q!==ft&&(i.activeTexture(ft),q=ft),i.bindTexture(B,nt||lt[B]),mt.type=B,mt.texture=nt)}function $e(){let B=k[q];B!==void 0&&B.type!==void 0&&(i.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function he(){try{i.compressedTexImage2D(...arguments)}catch(B){qt("WebGLState:",B)}}function Ce(){try{i.compressedTexImage3D(...arguments)}catch(B){qt("WebGLState:",B)}}function xt(){try{i.texSubImage2D(...arguments)}catch(B){qt("WebGLState:",B)}}function He(){try{i.texSubImage3D(...arguments)}catch(B){qt("WebGLState:",B)}}function Xt(){try{i.compressedTexSubImage2D(...arguments)}catch(B){qt("WebGLState:",B)}}function Kt(){try{i.compressedTexSubImage3D(...arguments)}catch(B){qt("WebGLState:",B)}}function P(){try{i.texStorage2D(...arguments)}catch(B){qt("WebGLState:",B)}}function A(){try{i.texStorage3D(...arguments)}catch(B){qt("WebGLState:",B)}}function Z(){try{i.texImage2D(...arguments)}catch(B){qt("WebGLState:",B)}}function ut(){try{i.texImage3D(...arguments)}catch(B){qt("WebGLState:",B)}}function ot(B){return u[B]!==void 0?u[B]:i.getParameter(B)}function _t(B,nt){u[B]!==nt&&(i.pixelStorei(B,nt),u[B]=nt)}function yt(B){O.equals(B)===!1&&(i.scissor(B.x,B.y,B.z,B.w),O.copy(B))}function it(B){Y.equals(B)===!1&&(i.viewport(B.x,B.y,B.z,B.w),Y.copy(B))}function st(B,nt){let ft=c.get(nt);ft===void 0&&(ft=new WeakMap,c.set(nt,ft));let mt=ft.get(B);mt===void 0&&(mt=i.getUniformBlockIndex(nt,B.name),i.uniformBlockBinding(nt,mt,mt),ft.set(B,mt))}function vt(B,nt,ft){let At=c.get(nt).get(B);l[At]!==ft&&(i.bindBufferBase(i.UNIFORM_BUFFER,At,ft),l[At]=ft)}function Nt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},q=null,k={},d={},l={},f=new WeakMap,g=[],x=null,m=!1,p=null,v=null,w=null,M=null,b=null,y=null,_=null,S=new kt(0,0,0),R=0,E=!1,L=null,N=null,C=null,D=null,F=null,O.set(0,0,i.canvas.width,i.canvas.height),Y.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:G,disable:tt,bindFramebuffer:Ot,getBoundFramebuffer:Pt,drawBuffers:Gt,useProgram:jt,setBlending:pt,setMaterial:Dt,setFlipSided:wt,setCullFace:te,setLineWidth:Vt,setPolygonOffset:ce,setScissorTest:pe,activeTexture:ye,bindTexture:H,unbindTexture:$e,compressedTexImage2D:he,compressedTexImage3D:Ce,texImage2D:Z,texImage3D:ut,pixelStorei:_t,getParameter:ot,updateUBOMapping:st,uniformBlockBinding:vt,texStorage2D:P,texStorage3D:A,texSubImage2D:xt,texSubImage3D:He,compressedTexSubImage2D:Xt,compressedTexSubImage3D:Kt,scissor:yt,viewport:it,reset:Nt}}function by(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ct,h=new WeakMap,u=new Set,d,f=new WeakMap,g=new Set,x=new FinalizationRegistry(P=>g.delete(P)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(P,A){return m?new OffscreenCanvas(P,A):Lo("canvas")}function v(P,A,Z){let ut=1,ot=Kt(P);if((ot.width>Z||ot.height>Z)&&(ut=Z/Math.max(ot.width,ot.height)),ut<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let _t=Math.floor(ut*ot.width),yt=Math.floor(ut*ot.height);d===void 0&&(d=p(_t,yt));let it=A?p(_t,yt):d;return it.width=_t,it.height=yt,it.getContext("2d").drawImage(P,0,0,_t,yt),Jt("WebGLRenderer: Texture has been resized from ("+ot.width+"x"+ot.height+") to ("+_t+"x"+yt+")."),it}else return"data"in P&&Jt("WebGLRenderer: Image in DataTexture is too big ("+ot.width+"x"+ot.height+")."),P;return P}function w(P){return P.type===In&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:P.generateMipmaps}function M(P){i.generateMipmap(P)}function b(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(P,A,Z,ut,ot,_t=!1){if(P!==null){if(i[P]!==void 0)return i[P];Jt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let yt;ut&&(yt=t.get("EXT_texture_norm16"),yt||Jt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let it=A;if(A===i.RED&&(Z===i.FLOAT&&(it=i.R32F),Z===i.HALF_FLOAT&&(it=i.R16F),Z===i.UNSIGNED_BYTE&&(it=i.R8),Z===i.UNSIGNED_SHORT&&yt&&(it=yt.R16_EXT),Z===i.SHORT&&yt&&(it=yt.R16_SNORM_EXT)),A===i.RED_INTEGER&&(Z===i.UNSIGNED_BYTE&&(it=i.R8UI),Z===i.UNSIGNED_SHORT&&(it=i.R16UI),Z===i.UNSIGNED_INT&&(it=i.R32UI),Z===i.BYTE&&(it=i.R8I),Z===i.SHORT&&(it=i.R16I),Z===i.INT&&(it=i.R32I)),A===i.RG&&(Z===i.FLOAT&&(it=i.RG32F),Z===i.HALF_FLOAT&&(it=i.RG16F),Z===i.UNSIGNED_BYTE&&(it=i.RG8),Z===i.UNSIGNED_SHORT&&yt&&(it=yt.RG16_EXT),Z===i.SHORT&&yt&&(it=yt.RG16_SNORM_EXT)),A===i.RG_INTEGER&&(Z===i.UNSIGNED_BYTE&&(it=i.RG8UI),Z===i.UNSIGNED_SHORT&&(it=i.RG16UI),Z===i.UNSIGNED_INT&&(it=i.RG32UI),Z===i.BYTE&&(it=i.RG8I),Z===i.SHORT&&(it=i.RG16I),Z===i.INT&&(it=i.RG32I)),A===i.RGB_INTEGER&&(Z===i.UNSIGNED_BYTE&&(it=i.RGB8UI),Z===i.UNSIGNED_SHORT&&(it=i.RGB16UI),Z===i.UNSIGNED_INT&&(it=i.RGB32UI),Z===i.BYTE&&(it=i.RGB8I),Z===i.SHORT&&(it=i.RGB16I),Z===i.INT&&(it=i.RGB32I)),A===i.RGBA_INTEGER&&(Z===i.UNSIGNED_BYTE&&(it=i.RGBA8UI),Z===i.UNSIGNED_SHORT&&(it=i.RGBA16UI),Z===i.UNSIGNED_INT&&(it=i.RGBA32UI),Z===i.BYTE&&(it=i.RGBA8I),Z===i.SHORT&&(it=i.RGBA16I),Z===i.INT&&(it=i.RGBA32I)),A===i.RGB&&(Z===i.UNSIGNED_SHORT&&yt&&(it=yt.RGB16_EXT),Z===i.SHORT&&yt&&(it=yt.RGB16_SNORM_EXT),Z===i.UNSIGNED_INT_5_9_9_9_REV&&(it=i.RGB9_E5),Z===i.UNSIGNED_INT_10F_11F_11F_REV&&(it=i.R11F_G11F_B10F)),A===i.RGBA){let st=_t?Po:ge.getTransfer(ot);Z===i.FLOAT&&(it=i.RGBA32F),Z===i.HALF_FLOAT&&(it=i.RGBA16F),Z===i.UNSIGNED_BYTE&&(it=st===we?i.SRGB8_ALPHA8:i.RGBA8),Z===i.UNSIGNED_SHORT&&yt&&(it=yt.RGBA16_EXT),Z===i.SHORT&&yt&&(it=yt.RGBA16_SNORM_EXT),Z===i.UNSIGNED_SHORT_4_4_4_4&&(it=i.RGBA4),Z===i.UNSIGNED_SHORT_5_5_5_1&&(it=i.RGB5_A1)}return(it===i.R16F||it===i.R32F||it===i.RG16F||it===i.RG32F||it===i.RGBA16F||it===i.RGBA32F)&&t.get("EXT_color_buffer_float"),it}function _(P,A){let Z;return P?A===null||A===vi||A===$s?Z=i.DEPTH24_STENCIL8:A===In?Z=i.DEPTH32F_STENCIL8:A===Zr&&(Z=i.DEPTH24_STENCIL8,Jt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===vi||A===$s?Z=i.DEPTH_COMPONENT24:A===In?Z=i.DEPTH_COMPONENT32F:A===Zr&&(Z=i.DEPTH_COMPONENT16),Z}function S(P,A){return w(P)===!0||P.isFramebufferTexture&&P.minFilter!==ke&&P.minFilter!==Tn?Math.log2(Math.max(A.width,A.height))+1:P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?A.mipmaps.length:1}function R(P){let A=new WeakRef(P);n.get(P).__ref=A,g.add(A),x.register(P,A,A)}function E(P){let A=n.get(P).__ref;A!==void 0&&(g.delete(A),x.unregister(A))}function L(P){C(P.target)}function N(P){D(P.target)}function C(P){P.removeEventListener("dispose",L),E(P),I(P),P.isVideoTexture&&h.delete(P),P.isHTMLTexture&&u.delete(P)}function D(P){P.removeEventListener("dispose",N),E(P),X(P)}function F(){for(let P of g){let A=P.deref();A!==void 0&&(A.isRenderTarget===!0?D(A):C(A))}g.clear(),u.clear()}function I(P){let A=n.get(P);if(A.__webglInit===void 0)return;let Z=P.source,ut=f.get(Z);if(ut){let ot=ut[A.__cacheKey];ot.usedTimes--,ot.usedTimes===0&&U(P),Object.keys(ut).length===0&&f.delete(Z)}n.remove(P)}function U(P){let A=n.get(P);i.deleteTexture(A.__webglTexture);let Z=P.source,ut=f.get(Z);delete ut[A.__cacheKey],o.memory.textures--}function X(P){let A=n.get(P);A.__depthDisposeCallback&&A.__depthDisposeCallback();let Z=P.depthTexture;if(Z&&Z.renderTarget===P&&C(Z),P.isWebGLCubeRenderTarget)for(let ot=0;ot<6;ot++){if(Array.isArray(A.__webglFramebuffer[ot]))for(let _t=0;_t<A.__webglFramebuffer[ot].length;_t++)i.deleteFramebuffer(A.__webglFramebuffer[ot][_t]);else i.deleteFramebuffer(A.__webglFramebuffer[ot]);A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer[ot])}else{if(Array.isArray(A.__webglFramebuffer))for(let ot=0;ot<A.__webglFramebuffer.length;ot++)i.deleteFramebuffer(A.__webglFramebuffer[ot]);else i.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&i.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let ot=0;ot<A.__webglColorRenderbuffer.length;ot++)A.__webglColorRenderbuffer[ot]&&i.deleteRenderbuffer(A.__webglColorRenderbuffer[ot]);A.__webglDepthRenderbuffer&&i.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let ut=P.textures;for(let ot=0,_t=ut.length;ot<_t;ot++){let yt=n.get(ut[ot]);yt.__webglTexture&&(i.deleteTexture(yt.__webglTexture),o.memory.textures--),n.remove(ut[ot])}n.remove(P)}let W=0;function q(){W=0}function k(){return W}function $(P){W=P}function et(){let P=W;return P>=s.maxTextures&&Jt("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+s.maxTextures),W+=1,P}function O(P){let A=[];return A.push(P.wrapS),A.push(P.wrapT),A.push(P.wrapR||0),A.push(P.magFilter),A.push(P.minFilter),A.push(P.anisotropy),A.push(P.internalFormat),A.push(P.format),A.push(P.type),A.push(P.generateMipmaps),A.push(P.mipmapsAutoUpdate),A.push(P.premultiplyAlpha),A.push(P.flipY),A.push(P.unpackAlignment),A.push(P.colorSpace),A.join()}function Y(P,A){let Z=n.get(P);if(P.isVideoTexture&&He(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&Z.__version!==P.version){let ut=P.image;if(ut===null)Jt("WebGLRenderer: Texture marked for update but no image data found.");else if(ut.complete===!1)Jt("WebGLRenderer: Texture marked for update but image is incomplete");else{pt(Z,P,A);return}}else P.isExternalTexture&&(Z.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,Z.__webglTexture,i.TEXTURE0+A)}function at(P,A){let Z=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&Z.__version!==P.version){pt(Z,P,A);return}else P.isExternalTexture&&(Z.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,Z.__webglTexture,i.TEXTURE0+A)}function lt(P,A){let Z=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&Z.__version!==P.version){pt(Z,P,A);return}e.bindTexture(i.TEXTURE_3D,Z.__webglTexture,i.TEXTURE0+A)}function G(P,A){let Z=n.get(P);if(P.version>0&&Z.__version!==P.version){Dt(Z,P,A);return}e.bindTexture(i.TEXTURE_CUBE_MAP,Z.__webglTexture,i.TEXTURE0+A)}let tt={[Ri]:i.REPEAT,[Ei]:i.CLAMP_TO_EDGE,[Cl]:i.MIRRORED_REPEAT},Ot={[ke]:i.NEAREST,[sc]:i.NEAREST_MIPMAP_NEAREST,[Pu]:i.NEAREST_MIPMAP_LINEAR,[Tn]:i.LINEAR,[yp]:i.LINEAR_MIPMAP_NEAREST,[Js]:i.LINEAR_MIPMAP_LINEAR},Pt={[wp]:i.NEVER,[ku]:i.ALWAYS,[Ap]:i.LESS,[Bu]:i.LEQUAL,[Tp]:i.EQUAL,[zu]:i.GEQUAL,[Ep]:i.GREATER,[Cp]:i.NOTEQUAL};function Gt(P,A){let Z=A.magFilter,ut=A.minFilter;if(A.type===In&&A.format!==Ii&&A.format!==Ui&&t.has("OES_texture_float_linear")===!1&&((Z!==ke||ut!==ke&&ut!==sc)&&ni("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),Z=ke,ut=ut!==ke&&ut!==Tn&&A.mipmaps.length>0?sc:ke),i.texParameteri(P,i.TEXTURE_WRAP_S,tt[A.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,tt[A.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,tt[A.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,Ot[Z]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,Ot[ut]),A.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,Pt[A.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===ke||A.minFilter!==Pu&&A.minFilter!==Js||A.type===In&&t.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||n.get(A).__currentAnisotropy){let ot=t.get("EXT_texture_filter_anisotropic");i.texParameterf(P,ot.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,s.getMaxAnisotropy())),n.get(A).__currentAnisotropy=A.anisotropy}}}function jt(P,A){let Z=!1;P.__webglInit===void 0&&(P.__webglInit=!0,A.addEventListener("dispose",L),R(A));let ut=A.source,ot=f.get(ut);ot===void 0&&(ot={},f.set(ut,ot));let _t=O(A);if(_t!==P.__cacheKey){ot[_t]===void 0&&(ot[_t]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,Z=!0),ot[_t].usedTimes++;let yt=ot[P.__cacheKey];yt!==void 0&&(ot[P.__cacheKey].usedTimes--,yt.usedTimes===0&&U(A)),P.__cacheKey=_t,P.__webglTexture=ot[_t].texture}return Z}function rt(P,A,Z){return Math.floor(Math.floor(P/Z)/A)}function gt(P,A,Z,ut){let _t=P.updateRanges;if(_t.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,A.width,A.height,Z,ut,A.data);else{_t.sort((Nt,B)=>Nt.start-B.start);let yt=0;for(let Nt=1;Nt<_t.length;Nt++){let B=_t[yt],nt=_t[Nt],ft=B.start+B.count,mt=rt(nt.start,A.width,4),At=rt(B.start,A.width,4);nt.start<=ft+1&&mt===At&&rt(nt.start+nt.count-1,A.width,4)===mt?B.count=Math.max(B.count,nt.start+nt.count-B.start):(++yt,_t[yt]=nt)}_t.length=yt+1;let it=e.getParameter(i.UNPACK_ROW_LENGTH),st=e.getParameter(i.UNPACK_SKIP_PIXELS),vt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,A.width);for(let Nt=0,B=_t.length;Nt<B;Nt++){let nt=_t[Nt],ft=Math.floor(nt.start/4),mt=Math.ceil(nt.count/4),At=ft%A.width,Et=Math.floor(ft/A.width),Zt=mt,dt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,At),e.pixelStorei(i.UNPACK_SKIP_ROWS,Et),e.texSubImage2D(i.TEXTURE_2D,0,At,Et,Zt,dt,Z,ut,A.data)}P.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,it),e.pixelStorei(i.UNPACK_SKIP_PIXELS,st),e.pixelStorei(i.UNPACK_SKIP_ROWS,vt)}}function pt(P,A,Z){let ut=i.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(ut=i.TEXTURE_2D_ARRAY),A.isData3DTexture&&(ut=i.TEXTURE_3D);let ot=jt(P,A),_t=A.source;e.bindTexture(ut,P.__webglTexture,i.TEXTURE0+Z);let yt=n.get(_t);if(_t.version!==yt.__version||ot===!0){if(e.activeTexture(i.TEXTURE0+Z),(typeof ImageBitmap<"u"&&A.image instanceof ImageBitmap)===!1){let dt=ge.getPrimaries(ge.workingColorSpace),ne=A.colorSpace===ts?null:ge.getPrimaries(A.colorSpace),zt=A.colorSpace===ts||dt===ne?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,zt)}e.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment);let st=v(A.image,!1,s.maxTextureSize);st=Xt(A,st);let vt=r.convert(A.format,A.colorSpace),Nt=r.convert(A.type),B=y(A.internalFormat,vt,Nt,A.normalized,A.colorSpace,A.isVideoTexture);Gt(ut,A);let nt,ft=A.mipmaps,mt=A.isVideoTexture!==!0,At=yt.__version===void 0||ot===!0,Et=_t.dataReady,Zt=S(A,st);if(A.isDepthTexture)B=_(A.format===Ui,A.type),At&&(mt?e.texStorage2D(i.TEXTURE_2D,1,B,st.width,st.height):e.texImage2D(i.TEXTURE_2D,0,B,st.width,st.height,0,vt,Nt,null));else if(A.isDataTexture)if(ft.length>0){mt&&At&&e.texStorage2D(i.TEXTURE_2D,Zt,B,ft[0].width,ft[0].height);for(let dt=0,ne=ft.length;dt<ne;dt++)nt=ft[dt],mt?Et&&e.texSubImage2D(i.TEXTURE_2D,dt,0,0,nt.width,nt.height,vt,Nt,nt.data):e.texImage2D(i.TEXTURE_2D,dt,B,nt.width,nt.height,0,vt,Nt,nt.data);A.generateMipmaps=!1}else mt?(At&&e.texStorage2D(i.TEXTURE_2D,Zt,B,st.width,st.height),Et&&gt(A,st,vt,Nt)):e.texImage2D(i.TEXTURE_2D,0,B,st.width,st.height,0,vt,Nt,st.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){mt&&At&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Zt,B,ft[0].width,ft[0].height,st.depth);for(let dt=0,ne=ft.length;dt<ne;dt++)if(nt=ft[dt],A.format!==Pn)if(vt!==null)if(mt){if(Et)if(A.layerUpdates.size>0){let zt=Yu(nt.width,nt.height,A.format,A.type);for(let Ct of A.layerUpdates){let re=nt.data.subarray(Ct*zt/nt.data.BYTES_PER_ELEMENT,(Ct+1)*zt/nt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,dt,0,0,Ct,nt.width,nt.height,1,vt,re)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,dt,0,0,0,nt.width,nt.height,st.depth,vt,nt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,dt,B,nt.width,nt.height,st.depth,0,nt.data,0,0);else Jt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else mt?Et&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,dt,0,0,0,nt.width,nt.height,st.depth,vt,Nt,nt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,dt,B,nt.width,nt.height,st.depth,0,vt,Nt,nt.data);A.layerUpdates.size>0&&A.clearLayerUpdates()}else{mt&&At&&e.texStorage2D(i.TEXTURE_2D,Zt,B,ft[0].width,ft[0].height);for(let dt=0,ne=ft.length;dt<ne;dt++)nt=ft[dt],A.format!==Pn?vt!==null?mt?Et&&e.compressedTexSubImage2D(i.TEXTURE_2D,dt,0,0,nt.width,nt.height,vt,nt.data):e.compressedTexImage2D(i.TEXTURE_2D,dt,B,nt.width,nt.height,0,nt.data):Jt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):mt?Et&&e.texSubImage2D(i.TEXTURE_2D,dt,0,0,nt.width,nt.height,vt,Nt,nt.data):e.texImage2D(i.TEXTURE_2D,dt,B,nt.width,nt.height,0,vt,Nt,nt.data)}else if(A.isDataArrayTexture)if(mt){if(At&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Zt,B,st.width,st.height,st.depth),Et)if(A.layerUpdates.size>0){let dt=Yu(st.width,st.height,A.format,A.type);for(let ne of A.layerUpdates){let zt=st.data.subarray(ne*dt/st.data.BYTES_PER_ELEMENT,(ne+1)*dt/st.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ne,st.width,st.height,1,vt,Nt,zt)}A.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,st.width,st.height,st.depth,vt,Nt,st.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,B,st.width,st.height,st.depth,0,vt,Nt,st.data);else if(A.isData3DTexture)mt?(At&&e.texStorage3D(i.TEXTURE_3D,Zt,B,st.width,st.height,st.depth),Et&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,st.width,st.height,st.depth,vt,Nt,st.data)):e.texImage3D(i.TEXTURE_3D,0,B,st.width,st.height,st.depth,0,vt,Nt,st.data);else if(A.isFramebufferTexture){if(At)if(mt)e.texStorage2D(i.TEXTURE_2D,Zt,B,st.width,st.height);else{let dt=st.width,ne=st.height;for(let zt=0;zt<Zt;zt++)e.texImage2D(i.TEXTURE_2D,zt,B,dt,ne,0,vt,Nt,null),dt>>=1,ne>>=1}}else if(A.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let dt=i.canvas;if(dt.getAttribute("content")!=="drawable"&&dt.setAttribute("content","drawable"),st.hasAttribute("drawable")||st.setAttribute("drawable",""),st.parentNode!==dt){dt.appendChild(st),u.add(A),dt.onpaint=re=>{let Ke=re.changedElements;for(let ci of u)Ke.includes(ci.image)&&(ci.needsUpdate=!0)},dt.requestPaint();return}let ne;try{ne=dt.getElementImageDefaultSize(st)}catch(re){if(re.name!=="InvalidStateError")throw re;dt.requestPaint();return}let zt=Math.ceil(ne.width),Ct=Math.ceil(ne.height);if(zt===0||Ct===0)return;(At||P.__width!==zt||P.__height!==Ct)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,zt,Ct,0,i.RGBA,i.UNSIGNED_BYTE,null),P.__width=zt,P.__height=Ct),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,st,{width:zt,height:Ct}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ft.length>0){if(mt&&At){let dt=Kt(ft[0]);e.texStorage2D(i.TEXTURE_2D,Zt,B,dt.width,dt.height)}for(let dt=0,ne=ft.length;dt<ne;dt++)nt=ft[dt],mt?Et&&e.texSubImage2D(i.TEXTURE_2D,dt,0,0,vt,Nt,nt):e.texImage2D(i.TEXTURE_2D,dt,B,vt,Nt,nt);A.generateMipmaps=!1}else if(mt){if(At){let dt=Kt(st);e.texStorage2D(i.TEXTURE_2D,Zt,B,dt.width,dt.height)}Et&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,vt,Nt,st)}else e.texImage2D(i.TEXTURE_2D,0,B,vt,Nt,st);w(A)&&A.mipmapsAutoUpdate===!0&&M(ut),yt.__version=_t.version,A.onUpdate&&A.onUpdate(A)}P.__version=A.version}function Dt(P,A,Z){if(A.image.length!==6)return;let ut=jt(P,A),ot=A.source;e.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+Z);let _t=n.get(ot);if(ot.version!==_t.__version||ut===!0){e.activeTexture(i.TEXTURE0+Z);let yt=ge.getPrimaries(ge.workingColorSpace),it=A.colorSpace===ts?null:ge.getPrimaries(A.colorSpace),st=A.colorSpace===ts||yt===it?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,st);let vt=A.isCompressedTexture||A.image[0].isCompressedTexture,Nt=A.image[0]&&A.image[0].isDataTexture,B=[];for(let Ct=0;Ct<6;Ct++)!vt&&!Nt?B[Ct]=v(A.image[Ct],!0,s.maxCubemapSize):B[Ct]=Nt?A.image[Ct].image:A.image[Ct],B[Ct]=Xt(A,B[Ct]);let nt=B[0],ft=r.convert(A.format,A.colorSpace),mt=r.convert(A.type),At=y(A.internalFormat,ft,mt,A.normalized,A.colorSpace),Et=A.isVideoTexture!==!0,Zt=_t.__version===void 0||ut===!0,dt=ot.dataReady,ne=S(A,nt);Gt(i.TEXTURE_CUBE_MAP,A);let zt;if(A.isDepthTexture){if(At=_(A.format===Ui,A.type),Zt)if(Et)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,At,nt.width,nt.height);else for(let Ct=0;Ct<6;Ct++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,At,nt.width,nt.height,0,ft,mt,null)}else if(vt){Et&&Zt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,ne,At,nt.width,nt.height);for(let Ct=0;Ct<6;Ct++){zt=B[Ct].mipmaps;for(let re=0;re<zt.length;re++){let Ke=zt[re];A.format!==Pn?ft!==null?Et?dt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,re,0,0,Ke.width,Ke.height,ft,Ke.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,re,At,Ke.width,Ke.height,0,Ke.data):Jt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Et?dt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,re,0,0,Ke.width,Ke.height,ft,mt,Ke.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,re,At,Ke.width,Ke.height,0,ft,mt,Ke.data)}}}else{if(zt=A.mipmaps,Et&&Zt){zt.length>0&&ne++;let Ct=Kt(B[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,ne,At,Ct.width,Ct.height)}for(let Ct=0;Ct<6;Ct++)if(Nt){Et?dt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,0,0,B[Ct].width,B[Ct].height,ft,mt,B[Ct].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,At,B[Ct].width,B[Ct].height,0,ft,mt,B[Ct].data);for(let re=0;re<zt.length;re++){let ci=zt[re].image[Ct].image;Et?dt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,re+1,0,0,ci.width,ci.height,ft,mt,ci.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,re+1,At,ci.width,ci.height,0,ft,mt,ci.data)}}else{Et?dt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,0,0,ft,mt,B[Ct]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,At,ft,mt,B[Ct]);for(let re=0;re<zt.length;re++){let Ke=zt[re];Et?dt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,re+1,0,0,ft,mt,Ke.image[Ct]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,re+1,At,ft,mt,Ke.image[Ct])}}}w(A)&&A.mipmapsAutoUpdate===!0&&M(i.TEXTURE_CUBE_MAP),_t.__version=ot.version,A.onUpdate&&A.onUpdate(A)}P.__version=A.version}function wt(P,A,Z,ut,ot,_t){let yt=r.convert(Z.format,Z.colorSpace),it=r.convert(Z.type),st=y(Z.internalFormat,yt,it,Z.normalized,Z.colorSpace),vt=n.get(A),Nt=n.get(Z);if(Nt.__renderTarget=A,!vt.__hasExternalTextures){let B=Math.max(1,A.width>>_t),nt=Math.max(1,A.height>>_t);ot===i.TEXTURE_3D||ot===i.TEXTURE_2D_ARRAY?e.texImage3D(ot,_t,st,B,nt,A.depth,0,yt,it,null):e.texImage2D(ot,_t,st,B,nt,0,yt,it,null)}e.bindFramebuffer(i.FRAMEBUFFER,P),xt(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ut,ot,Nt.__webglTexture,0,Ce(A)):(ot===i.TEXTURE_2D||ot>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ot<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ut,ot,Nt.__webglTexture,_t),e.bindFramebuffer(i.FRAMEBUFFER,null)}function te(P,A,Z){if(i.bindRenderbuffer(i.RENDERBUFFER,P),A.depthBuffer){let ut=A.depthTexture,ot=ut&&ut.isDepthTexture?ut.type:null,_t=_(A.stencilBuffer,ot),yt=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;xt(A)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ce(A),_t,A.width,A.height):Z?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ce(A),_t,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,_t,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,yt,i.RENDERBUFFER,P)}else{let ut=A.textures;for(let ot=0;ot<ut.length;ot++){let _t=ut[ot],yt=r.convert(_t.format,_t.colorSpace),it=r.convert(_t.type),st=y(_t.internalFormat,yt,it,_t.normalized,_t.colorSpace);xt(A)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ce(A),st,A.width,A.height):Z?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ce(A),st,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,st,A.width,A.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Vt(P,A,Z){let ut=A.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,P),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ot=n.get(A.depthTexture);ot.__renderTarget=A;let _t=ut?A.depthTexture.image[0]:A.depthTexture.image;(!ot.__webglTexture||_t.width!==A.width||_t.height!==A.height)&&(_t.width=A.width,_t.height=A.height,A.depthTexture.needsUpdate=!0),ut?G(A.depthTexture,0):Y(A.depthTexture,0);let yt=ot.__webglTexture,it=Ce(A),st=ut?i.TEXTURE_CUBE_MAP_POSITIVE_X+Z:i.TEXTURE_2D,vt=A.depthTexture.format===Ui?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(A.depthTexture.format===Ii)xt(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,vt,st,yt,0,it):i.framebufferTexture2D(i.FRAMEBUFFER,vt,st,yt,0);else if(A.depthTexture.format===Ui)xt(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,vt,st,yt,0,it):i.framebufferTexture2D(i.FRAMEBUFFER,vt,st,yt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ce(P){let A=n.get(P),Z=P.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==P.depthTexture){let ut=P.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),ut){let ot=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,ut.removeEventListener("dispose",ot)};ut.addEventListener("dispose",ot),A.__depthDisposeCallback=ot}A.__boundDepthTexture=ut}if(P.depthTexture&&!A.__autoAllocateDepthBuffer)if(Z)for(let ut=0;ut<6;ut++)Vt(A.__webglFramebuffer[ut],P,ut);else P.texture.mipmaps.length>0?Vt(A.__webglFramebuffer[0],P,0):Vt(A.__webglFramebuffer,P,0);else if(Z){A.__webglDepthbuffer=[];for(let ut=0;ut<6;ut++)if(e.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[ut]),A.__webglDepthbuffer[ut]===void 0)A.__webglDepthbuffer[ut]=i.createRenderbuffer(),te(A.__webglDepthbuffer[ut],P,!1);else{let ot=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,_t=A.__webglDepthbuffer[ut];i.bindRenderbuffer(i.RENDERBUFFER,_t),i.framebufferRenderbuffer(i.FRAMEBUFFER,ot,i.RENDERBUFFER,_t)}}else if(P.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=i.createRenderbuffer(),te(A.__webglDepthbuffer,P,!1);else{let ot=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,_t=A.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,_t),i.framebufferRenderbuffer(i.FRAMEBUFFER,ot,i.RENDERBUFFER,_t)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function pe(P,A,Z){let ut=n.get(P);A!==void 0&&wt(ut.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Z!==void 0&&ce(P)}function ye(P){let A=P.texture,Z=n.get(P),ut=n.get(A);P.addEventListener("dispose",N),R(P);let ot=P.textures,_t=P.isWebGLCubeRenderTarget===!0,yt=ot.length>1;if(yt||(ut.__webglTexture===void 0&&(ut.__webglTexture=i.createTexture()),ut.__version=A.version,o.memory.textures++),_t){Z.__webglFramebuffer=[];for(let it=0;it<6;it++)if(A.mipmaps.length>0){Z.__webglFramebuffer[it]=[];for(let st=0;st<A.mipmaps.length;st++)Z.__webglFramebuffer[it][st]=i.createFramebuffer()}else Z.__webglFramebuffer[it]=i.createFramebuffer()}else{if(A.mipmaps.length>0){Z.__webglFramebuffer=[];for(let it=0;it<A.mipmaps.length;it++)Z.__webglFramebuffer[it]=i.createFramebuffer()}else Z.__webglFramebuffer=i.createFramebuffer();if(yt)for(let it=0,st=ot.length;it<st;it++){let vt=n.get(ot[it]);vt.__webglTexture===void 0&&(vt.__webglTexture=i.createTexture(),o.memory.textures++)}if(P.samples>0&&xt(P)===!1){Z.__webglMultisampledFramebuffer=i.createFramebuffer(),Z.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,Z.__webglMultisampledFramebuffer);for(let it=0;it<ot.length;it++){let st=ot[it];Z.__webglColorRenderbuffer[it]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Z.__webglColorRenderbuffer[it]);let vt=r.convert(st.format,st.colorSpace),Nt=r.convert(st.type),B=y(st.internalFormat,vt,Nt,st.normalized,st.colorSpace,P.isXRRenderTarget===!0),nt=Ce(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,nt,B,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+it,i.RENDERBUFFER,Z.__webglColorRenderbuffer[it])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(Z.__webglDepthRenderbuffer=i.createRenderbuffer(),te(Z.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(_t){e.bindTexture(i.TEXTURE_CUBE_MAP,ut.__webglTexture),Gt(i.TEXTURE_CUBE_MAP,A);for(let it=0;it<6;it++)if(A.mipmaps.length>0)for(let st=0;st<A.mipmaps.length;st++)wt(Z.__webglFramebuffer[it][st],P,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+it,st);else wt(Z.__webglFramebuffer[it],P,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+it,0);w(A)?M(i.TEXTURE_CUBE_MAP):A.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),e.unbindTexture()}else if(yt){for(let it=0,st=ot.length;it<st;it++){let vt=ot[it],Nt=n.get(vt),B=i.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(B=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(B,Nt.__webglTexture),Gt(B,vt),wt(Z.__webglFramebuffer,P,vt,i.COLOR_ATTACHMENT0+it,B,0),w(vt)&&M(B)}e.unbindTexture()}else{let it=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(it=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(it,ut.__webglTexture),Gt(it,A),A.mipmaps.length>0)for(let st=0;st<A.mipmaps.length;st++)wt(Z.__webglFramebuffer[st],P,A,i.COLOR_ATTACHMENT0,it,st);else wt(Z.__webglFramebuffer,P,A,i.COLOR_ATTACHMENT0,it,0);w(A)?M(it):A.mipmaps.length>0&&i.texParameteri(it,i.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),e.unbindTexture()}P.depthBuffer&&ce(P)}function H(P){let A=P.textures;for(let Z=0,ut=A.length;Z<ut;Z++){let ot=A[Z];if(w(ot)&&ot.mipmapsAutoUpdate===!0){let _t=b(P),yt=n.get(ot).__webglTexture;e.bindTexture(_t,yt),M(_t),e.unbindTexture()}}}let $e=[];function he(P){if(P.samples>0){if(xt(P)===!1){let A=P.textures,Z=P.width,ut=P.height,ot=i.COLOR_BUFFER_BIT,_t=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,yt=n.get(P),it=A.length>1;if(it)for(let vt=0;vt<A.length;vt++)e.bindFramebuffer(i.FRAMEBUFFER,yt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+vt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,yt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+vt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,yt.__webglMultisampledFramebuffer),P.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,yt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,yt.__webglFramebuffer);for(let vt=0;vt<A.length;vt++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(ot|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(ot|=i.STENCIL_BUFFER_BIT)),it){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,yt.__webglColorRenderbuffer[vt]);let Nt=n.get(A[vt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Nt,0)}i.blitFramebuffer(0,0,Z,ut,0,0,Z,ut,ot,i.NEAREST),l===!0&&($e.length=0,$e.push(i.COLOR_ATTACHMENT0+vt),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&$e.push(_t),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,$e))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),it)for(let vt=0;vt<A.length;vt++){e.bindFramebuffer(i.FRAMEBUFFER,yt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+vt,i.RENDERBUFFER,yt.__webglColorRenderbuffer[vt]);let Nt=n.get(A[vt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,yt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+vt,i.TEXTURE_2D,Nt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,yt.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&l){let A=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[A])}}}function Ce(P){return Math.min(s.maxSamples,P.samples)}function xt(P){let A=n.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function He(P){let A=o.render.frame;h.get(P)!==A&&(h.set(P,A),P.update())}function Xt(P,A){let Z=P.colorSpace,ut=P.format,ot=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||Z!==Io&&Z!==ts&&(ge.getTransfer(Z)===we?(ut!==Pn||ot!==Un)&&Jt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):qt("WebGLTextures: Unsupported texture color space:",Z)),A}function Kt(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=et,this.resetTextureUnits=q,this.getTextureUnits=k,this.setTextureUnits=$,this.setTexture2D=Y,this.setTexture2DArray=at,this.setTexture3D=lt,this.setTextureCube=G,this.rebindTextures=pe,this.setupRenderTarget=ye,this.updateRenderTargetMipmap=H,this.updateMultisampleRenderTarget=he,this.setupDepthRenderbuffer=ce,this.setupFrameBufferTexture=wt,this.useMultisampledRTT=xt,this.dispose=F}function Sy(i,t){function e(n,s=ts){let r,o=ge.getTransfer(s);if(n===Un)return i.UNSIGNED_BYTE;if(n===oc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ac)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Nu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Uu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Lu)return i.BYTE;if(n===Du)return i.SHORT;if(n===Zr)return i.UNSIGNED_SHORT;if(n===rc)return i.INT;if(n===vi)return i.UNSIGNED_INT;if(n===In)return i.FLOAT;if(n===Fn)return i.HALF_FLOAT;if(n===Fu)return i.ALPHA;if(n===Ou)return i.RGB;if(n===Pn)return i.RGBA;if(n===Ii)return i.DEPTH_COMPONENT;if(n===Ui)return i.DEPTH_STENCIL;if(n===lc)return i.RED;if(n===cc)return i.RED_INTEGER;if(n===xs)return i.RG;if(n===hc)return i.RG_INTEGER;if(n===uc)return i.RGBA_INTEGER;if(n===ha||n===ua||n===fa||n===da)if(o===we)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ha)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ua)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===fa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===da)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ha)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ua)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===fa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===da)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===fc||n===dc||n===pc||n===mc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===fc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===dc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===pc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===mc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===gc||n===xc||n===_c||n===vc||n===yc||n===pa||n===Mc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===gc||n===xc)return o===we?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===_c)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===vc)return r.COMPRESSED_R11_EAC;if(n===yc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===pa)return r.COMPRESSED_RG11_EAC;if(n===Mc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===bc||n===Sc||n===wc||n===Ac||n===Tc||n===Ec||n===Cc||n===Rc||n===Ic||n===Pc||n===Lc||n===Dc||n===Nc||n===Uc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===bc)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Sc)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===wc)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ac)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Tc)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ec)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Cc)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Rc)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ic)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Pc)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Lc)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Dc)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Nc)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Uc)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Fc||n===Oc||n===Bc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Fc)return o===we?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Oc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Bc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===zc||n===kc||n===ma||n===Gc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===zc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===kc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ma)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Gc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===$s?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var wy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ay=`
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

}`,cf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Wo(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Cn({vertexShader:wy,fragmentShader:Ay,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ae(new Ue(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},hf=class extends Pi{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,g=null,x=typeof XRWebGLBinding<"u",m=new cf,p={},v=e.getContextAttributes(),w=null,M=null,b=[],y=[],_=new ct,S=null,R=null,E=new An;E.viewport=new Ie;let L=new An;L.viewport=new Ie;let N=[E,L],C=new ec,D=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(O){let Y=b[O];return Y===void 0&&(Y=new Ur,b[O]=Y),Y.getTargetRaySpace()},this.getControllerGrip=function(O){let Y=b[O];return Y===void 0&&(Y=new Ur,b[O]=Y),Y.getGripSpace()},this.getHand=function(O){let Y=b[O];return Y===void 0&&(Y=new Ur,b[O]=Y),Y.getHandSpace()};function I(O){let Y=y.indexOf(O.inputSource);if(Y===-1)return;let at=b[Y];at!==void 0&&(at.update(O.inputSource,O.frame,c||o),at.dispatchEvent({type:O.type,data:O.inputSource}))}function U(){s.removeEventListener("select",I),s.removeEventListener("selectstart",I),s.removeEventListener("selectend",I),s.removeEventListener("squeeze",I),s.removeEventListener("squeezestart",I),s.removeEventListener("squeezeend",I),s.removeEventListener("end",U),s.removeEventListener("inputsourceschange",X);for(let O=0;O<b.length;O++){let Y=y[O];Y!==null&&(y[O]=null,b[O].disconnect(Y))}D=null,F=null,m.reset();for(let O in p)delete p[O];if(t.setRenderTarget(w),f=null,d=null,u=null,s=null,M=null,et.stop(),n.isPresenting=!1,t.setPixelRatio(S),t.setSize(_.width,_.height,!1),R!==null){let O=R.camera;O.fov=R.fov,O.zoom=R.zoom,O.updateProjectionMatrix(),R=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(O){r=O,n.isPresenting===!0&&Jt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(O){a=O,n.isPresenting===!0&&Jt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(O){c=O},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(O){if(s=O,s!==null){if(w=t.getRenderTarget(),s.addEventListener("select",I),s.addEventListener("selectstart",I),s.addEventListener("selectend",I),s.addEventListener("squeeze",I),s.addEventListener("squeezestart",I),s.addEventListener("squeezeend",I),s.addEventListener("end",U),s.addEventListener("inputsourceschange",X),v.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(_),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let at=null,lt=null,G=null;v.depth&&(G=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,at=v.stencil?Ui:Ii,lt=v.stencil?$s:vi);let tt={colorFormat:e.RGBA8,depthFormat:G,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(tt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),M=new mn(d.textureWidth,d.textureHeight,{format:Pn,type:Un,depthTexture:new Qi(d.textureWidth,d.textureHeight,lt,void 0,void 0,void 0,void 0,void 0,void 0,at),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let at={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,at),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new mn(f.framebufferWidth,f.framebufferHeight,{format:Pn,type:Un,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),et.setContext(s),et.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function X(O){for(let Y=0;Y<O.removed.length;Y++){let at=O.removed[Y],lt=y.indexOf(at);lt>=0&&(y[lt]=null,b[lt].disconnect(at))}for(let Y=0;Y<O.added.length;Y++){let at=O.added[Y],lt=y.indexOf(at);if(lt===-1){for(let tt=0;tt<b.length;tt++)if(tt>=y.length){y.push(at),lt=tt;break}else if(y[tt]===null){y[tt]=at,lt=tt;break}if(lt===-1)break}let G=b[lt];G&&G.connect(at)}}function W(O,Y){Y===null?O.matrixWorld.copy(O.matrix):O.matrixWorld.multiplyMatrices(Y.matrixWorld,O.matrix),O.matrixWorldInverse.copy(O.matrixWorld).invert()}this.updateCamera=function(O){if(s===null)return;let Y=O.near,at=O.far;m.texture!==null&&(m.depthNear>0&&(Y=m.depthNear),m.depthFar>0&&(at=m.depthFar)),C.near=L.near=E.near=Y,C.far=L.far=E.far=at,(D!==C.near||F!==C.far)&&(s.updateRenderState({depthNear:C.near,depthFar:C.far}),D=C.near,F=C.far),C.layers.mask=O.layers.mask|6,E.layers.mask=C.layers.mask&-5,L.layers.mask=C.layers.mask&-3;let lt=O.parent,G=C.cameras;W(C,lt);for(let tt=0;tt<G.length;tt++)W(G[tt],lt);C.projectionMatrix.copy(E.projectionMatrix),C.projectionMatrixInverse.copy(E.projectionMatrixInverse),R===null&&O.isPerspectiveCamera&&(R={camera:O,fov:O.fov,zoom:O.zoom}),q(O,C,lt)};function q(O,Y,at){at===null?O.matrix.copy(Y.matrixWorld):(O.matrix.copy(at.matrixWorld),O.matrix.invert(),O.matrix.multiply(Y.matrixWorld)),O.matrix.decompose(O.position,O.quaternion,O.scale),O.updateMatrixWorld(!0),O.projectionMatrix.copy(Y.projectionMatrix),O.projectionMatrixInverse.copy(Y.projectionMatrixInverse),O.isPerspectiveCamera&&(O.fov=Il*2*Math.atan(1/O.projectionMatrix.elements[5]),O.zoom=1)}this.getCamera=function(){return C},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(O){l=O,d!==null&&(d.fixedFoveation=O),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=O)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(C)},this.getCameraTexture=function(O){return p[O]};let k=null;function $(O,Y){if(h=Y.getViewerPose(c||o),g=Y,h!==null){let at=h.views;f!==null&&(t.setRenderTargetFramebuffer(M,f.framebuffer),t.setRenderTarget(M));let lt=!1;at.length!==C.cameras.length&&(C.cameras.length=0,lt=!0);for(let Pt=0;Pt<at.length;Pt++){let Gt=at[Pt],jt=null;if(f!==null)jt=f.getViewport(Gt);else{let gt=u.getViewSubImage(d,Gt);jt=gt.viewport,Pt===0&&(t.setRenderTargetTextures(M,gt.colorTexture,gt.depthStencilTexture),t.setRenderTarget(M))}let rt=N[Pt];rt===void 0&&(rt=new An,rt.layers.enable(Pt),rt.viewport=new Ie,N[Pt]=rt),rt.matrix.fromArray(Gt.transform.matrix),rt.matrix.decompose(rt.position,rt.quaternion,rt.scale),rt.projectionMatrix.fromArray(Gt.projectionMatrix),rt.projectionMatrixInverse.copy(rt.projectionMatrix).invert(),rt.viewport.set(jt.x,jt.y,jt.width,jt.height),Pt===0&&(C.matrix.copy(rt.matrix),C.matrix.decompose(C.position,C.quaternion,C.scale)),lt===!0&&C.cameras.push(rt)}let G=s.enabledFeatures;if(G&&G.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){u=n.getBinding();let Pt=u.getDepthInformation(at[0]);Pt&&Pt.isValid&&Pt.texture&&m.init(Pt,s.renderState)}if(G&&G.includes("camera-access")&&x){t.state.unbindTexture(),u=n.getBinding();for(let Pt=0;Pt<at.length;Pt++){let Gt=at[Pt].camera;if(Gt){let jt=p[Gt];jt||(jt=new Wo,p[Gt]=jt);let rt=u.getCameraImage(Gt);jt.sourceTexture=rt}}}}for(let at=0;at<b.length;at++){let lt=y[at],G=b[at];lt!==null&&G!==void 0&&G.update(lt,Y,c||o)}k&&k(O,Y),Y.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Y}),g=null}let et=new um;et.setAnimationLoop($),this.setAnimationLoop=function(O){k=O},this.dispose=function(){}}},Ty=new Me,Mm=new Qt;Mm.set(-1,0,0,0,1,0,0,0,1);function Ey(i,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Wu(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,v,w,M){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(m,p):p.isMeshLambertMaterial?(r(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,M)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),x(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,v,w):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Rn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Rn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let v=t.get(p),w=v.envMap,M=v.envMapRotation;w&&(m.envMap.value=w,m.envMapRotation.value.setFromMatrix4(Ty.makeRotationFromEuler(M)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Mm),m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,v,w){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*v,m.scale.value=w*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,v){m.ior.value=p.ior,p.diffuseRoughness>0&&(m.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=p.diffuseRoughnessMap,e(p.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Rn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.retroreflectivity>0&&(m.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){let v=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Cy(i,t,e,n){let s={},r={};function o(v,w){let M=w.program;n.uniformBlockBinding(v,M,s[v.id])}function a(v,w){let M=s[v.id];M===void 0&&(g(v),M=l(v),s[v.id]=M,v.addEventListener("dispose",m));let b=w.program;n.updateUBOMapping(v,b);let y=t.render.frame;r[v.id]!==y&&(c(v),r[v.id]=y)}function l(v){let w=i.createBuffer(),M=v.__size,b=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,w),i.bufferData(i.UNIFORM_BUFFER,M,b),i.bindBuffer(i.UNIFORM_BUFFER,null),w}function c(v){let w=s[v.id],M=v.uniforms,b=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,w);for(let y=0,_=M.length;y<_;y++){let S=M[y];if(Array.isArray(S))for(let R=0,E=S.length;R<E;R++)h(S[R],y,R,b);else h(S,y,0,b)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(v,w,M,b){if(d(v,w,M,b)===!0){let y=v.__offset,_=v.value;if(Array.isArray(_)){let S=0;for(let R=0;R<_.length;R++){let E=_[R],L=x(E,!0);u(E,v.__data,S),S+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else u(_,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,y,v.__data)}}function u(v,w,M){typeof v=="number"||typeof v=="boolean"?w[M]=v:v.isMatrix3?(w[M]=v.elements[0],w[M+1]=v.elements[1],w[M+2]=v.elements[2],w[M+3]=0,w[M+4]=v.elements[3],w[M+5]=v.elements[4],w[M+6]=v.elements[5],w[M+7]=0,w[M+8]=v.elements[6],w[M+9]=v.elements[7],w[M+10]=v.elements[8],w[M+11]=0):ArrayBuffer.isView(v)?w.set(v.subarray(0,w.length-M),M):v.toArray(w,M)}function d(v,w,M,b){let y=v.value,_=w+"_"+M;if(Array.isArray(y)){b[_]===void 0&&(b[_]=[]);let S=b[_],R=!1;for(let E=0;E<y.length;E++)f(y[E],S,E)===!0&&(R=!0);return R}return f(y,b,_)}function f(v,w,M){if(w[M]===void 0)return typeof v=="number"||typeof v=="boolean"?w[M]=v:ArrayBuffer.isView(v)?w[M]=v.slice():w[M]=v.clone(),!0;{let b=w[M];if(typeof v=="number"||typeof v=="boolean"){if(b!==v)return w[M]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(b.equals(v)===!1)return b.copy(v),!0}}return!1}function g(v){let w=v.uniforms,M=0,b=16;for(let _=0,S=w.length;_<S;_++){let R=Array.isArray(w[_])?w[_]:[w[_]];for(let E=0,L=R.length;E<L;E++){let N=R[E],C=Array.isArray(N.value)?N.value:[N.value],D=Array.isArray(w[_])||Array.isArray(N.value),F=M;for(let U=0,X=C.length;U<X;U++){let W=C[U],q=x(W,D),k=M%b,$=k%q.boundary,et=k+$;M+=$,et!==0&&b-et<q.storage&&(M+=b-et),U===0&&(F=M),M+=q.storage}let I=N.type==="int"?Int32Array:N.type==="uint"?Uint32Array:Float32Array;N.__data=new I((M-F)/Float32Array.BYTES_PER_ELEMENT),N.__offset=F}}let y=M%b;return y>0&&(M+=b-y),v.__size=M,v.__cache={},this}function x(v,w){let M={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(M.boundary=4,M.storage=4):v.isVector2?(M.boundary=8,M.storage=8):v.isVector3||v.isColor?(M.boundary=16,M.storage=12):v.isVector4?(M.boundary=16,M.storage=16):v.isMatrix3?(M.boundary=16,M.storage=48):v.isMatrix4?(M.boundary=16,M.storage=64):v.isTexture?Jt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(M.boundary=16,M.storage=v.byteLength):Jt("WebGLRenderer: Unsupported uniform value type.",v),w===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function m(v){let w=v.target;w.removeEventListener("dispose",m),i.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function p(){for(let v in s)i.deleteBuffer(s[v]);s={},r={}}return{bind:o,update:a,dispose:p}}var Ry=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Fi=null;function Iy(){return Fi===null&&(Fi=new Ji(Ry,16,16,xs,Fn),Fi.name="DFG_LUT",Fi.minFilter=Tn,Fi.magFilter=Tn,Fi.wrapS=Ei,Fi.wrapT=Ei,Fi.generateMipmaps=!1,Fi.needsUpdate=!0),Fi}var Zc=class{constructor(t={}){let{canvas:e=Rp(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=Un}=t;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=o;let x=f,m=new Set([uc,hc,cc]),p=new Set([Un,vi,Zr,$s,oc,ac]),v=new Uint32Array(4),w=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]},b=null,y=null,_=[],S=[],R=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=oi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let E=this,L=!1,N=null,C=null,D=null,F=null;this._outputColorSpace=wn;let I=0,U=0,X=null,W=-1,q=null,k=new Ie,$=new Ie,et=null,O=new kt(0),Y=0,at=e.width,lt=e.height,G=1,tt=null,Ot=null,Pt=new Ie(0,0,at,lt),Gt=new Ie(0,0,at,lt),jt=!1,rt=new us,gt=new Nl,pt=!1,Dt=!1,wt=new Me,te=new z,Vt=new Ie,ce={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},pe=!1;function ye(){return X===null?G:1}let H=n;function $e(T,V){return e.getContext(T,V)}let he,Ce,xt,He,Xt,Kt,P,A,Z,ut,ot,_t,yt,it,st,vt,Nt,B,nt,ft,mt,At,Et;try{let T={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",ne,!1),e.addEventListener("webglcontextrestored",zt,!1),e.addEventListener("webglcontextcreationerror",Ct,!1),H===null){let V="webgl2";if(H=$e(V,T),H===null)throw $e(V)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Zt()}catch(T){throw e.removeEventListener("webglcontextlost",ne,!1),e.removeEventListener("webglcontextrestored",zt,!1),e.removeEventListener("webglcontextcreationerror",Ct,!1),qt("WebGLRenderer: "+T.message),T}function Zt(){he=new Gv(H),he.init(),mt=new Sy(H,he),Ce=new Iv(H,he,t,mt),xt=new My(H,he),Ce.reversedDepthBuffer&&d&&xt.buffers.depth.setReversed(!0),C=H.createFramebuffer(),D=H.createFramebuffer(),F=H.createFramebuffer(),He=new Wv(H),Xt=new ay,Kt=new by(H,he,xt,Xt,Ce,mt,He),P=new kv(E),A=new Hg(H),At=new Cv(H,A),Z=new Vv(H,A,He,At),ut=new qv(H,Z,A,At,He),B=new Xv(H,Ce,Kt),st=new Pv(Xt),ot=new oy(E,P,he,Ce,At,st),_t=new Ey(E,Xt),yt=new cy,it=new my(he),Nt=new Ev(E,P,xt,ut,g,l),vt=new yy(E,ut,Ce),Et=new Cy(H,He,Ce,xt),nt=new Rv(H,he,He),ft=new Hv(H,he,He),He.programs=ot.programs,E.capabilities=Ce,E.extensions=he,E.properties=Xt,E.renderLists=yt,E.shadowMap=vt,E.state=xt,E.info=He}x!==Un&&(R=new Zv(x,e.width,e.height,a,s,r));let dt=new hf(E,H);this.xr=dt,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){let T=he.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=he.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return G},this.setPixelRatio=function(T){T===void 0||T===G||(G=T,this.setSize(at,lt,!1))},this.getSize=function(T){return T.set(at,lt)},this.setSize=function(T,V,Q=!0){if(dt.isPresenting){Jt("WebGLRenderer: Can't change size while VR device is presenting.");return}at=T,lt=V,e.width=Math.floor(T*G),e.height=Math.floor(V*G),Q===!0&&(e.style.width=T+"px",e.style.height=V+"px"),R!==null&&R.setSize(e.width,e.height),this.setViewport(0,0,T,V)},this.getDrawingBufferSize=function(T){return T.set(at*G,lt*G).floor()},this.setDrawingBufferSize=function(T,V,Q){at=T,lt=V,G=Q,e.width=Math.floor(T*Q),e.height=Math.floor(V*Q),R!==null&&R.setSize(e.width,e.height),this.setViewport(0,0,T,V)},this.setEffects=function(T){if(x===Un){qt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let V=0;V<T.length;V++)if(T[V].isOutputPass===!0){Jt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(k)},this.getViewport=function(T){return T.copy(Pt)},this.setViewport=function(T,V,Q,J){T.isVector4?Pt.set(T.x,T.y,T.z,T.w):Pt.set(T,V,Q,J),xt.viewport(k.copy(Pt).multiplyScalar(ye()).round())},this.getScissor=function(T){return T.copy(Gt)},this.setScissor=function(T,V,Q,J){T.isVector4?Gt.set(T.x,T.y,T.z,T.w):Gt.set(T,V,Q,J),xt.scissor($.copy(Gt).multiplyScalar(ye()).round())},this.getScissorTest=function(){return jt},this.setScissorTest=function(T){xt.setScissorTest(jt=T)},this.setOpaqueSort=function(T){tt=T},this.setTransparentSort=function(T){Ot=T},this.getClearColor=function(T){return T.copy(Nt.getClearColor())},this.setClearColor=function(){Nt.setClearColor(...arguments)},this.getClearAlpha=function(){return Nt.getClearAlpha()},this.setClearAlpha=function(){Nt.setClearAlpha(...arguments)},this.clear=function(T=!0,V=!0,Q=!0){let J=0;if(T){let K=!1;if(X!==null){let Mt=X.texture.format;K=m.has(Mt)}if(K){let Mt=X.texture.type,Ut=p.has(Mt),bt=Nt.getClearColor(),It=Nt.getClearAlpha(),Wt=bt.r,$t=bt.g,me=bt.b;Ut?(v[0]=Wt,v[1]=$t,v[2]=me,v[3]=It,H.clearBufferuiv(H.COLOR,0,v)):(w[0]=Wt,w[1]=$t,w[2]=me,w[3]=It,H.clearBufferiv(H.COLOR,0,w))}else J|=H.COLOR_BUFFER_BIT}V&&(J|=H.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Q&&(J|=H.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),J!==0&&H.clear(J)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),N=T},this.dispose=function(){e.removeEventListener("webglcontextlost",ne,!1),e.removeEventListener("webglcontextrestored",zt,!1),e.removeEventListener("webglcontextcreationerror",Ct,!1),R!==null&&R.dispose(),Nt.dispose(),yt.dispose(),it.dispose(),Kt.dispose(),Xt.dispose(),P.dispose(),ut.dispose(),Z.dispose(),At.dispose(),Et.dispose(),ot.dispose(),dt.dispose(),dt.removeEventListener("sessionstart",nd),dt.removeEventListener("sessionend",id),Rs.stop()};function ne(T){T.preventDefault(),Do("WebGLRenderer: Context Lost."),L=!0}function zt(){Do("WebGLRenderer: Context Restored."),L=!1;let T=He.autoReset,V=vt.enabled,Q=vt.autoUpdate,J=vt.needsUpdate,K=vt.type;Zt(),He.autoReset=T,vt.enabled=V,vt.autoUpdate=Q,vt.needsUpdate=J,vt.type=K}function Ct(T){qt("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function re(T){let V=T.target;V.removeEventListener("dispose",re),Ke(V)}function Ke(T){ci(T),Xt.remove(T)}function ci(T){let V=Xt.get(T).programs;V!==void 0&&(V.forEach(function(Q){ot.releaseProgram(Q)}),(T.isShaderMaterial||T.isNodeMaterial)&&ot.releaseShaderCache(T))}this.renderBufferDirect=function(T,V,Q,J,K,Mt){V===null&&(V=ce);let Ut=K.isMesh&&K.matrixWorld.determinantAffine()<0,bt=b0(T,V,Q,J,K);xt.setMaterial(J,Ut);let It=Q.index,Wt=1;if(J.wireframe===!0){if(It=Z.getWireframeAttribute(Q),It===void 0)return;Wt=2}let $t=Q.drawRange,me=Q.attributes.position,Bt=$t.start*Wt,ue=($t.start+$t.count)*Wt;Mt!==null&&(Bt=Math.max(Bt,Mt.start*Wt),ue=Math.min(ue,(Mt.start+Mt.count)*Wt)),It!==null?(Bt=Math.max(Bt,0),ue=Math.min(ue,It.count)):me!=null&&(Bt=Math.max(Bt,0),ue=Math.min(ue,me.count));let We=ue-Bt;if(We<0||We===1/0)return;At.setup(K,J,bt,Q,It);let Pe,Re=nt;if(It!==null&&(Pe=A.get(It),Re=ft,Re.setIndex(Pe)),K.isMesh)J.wireframe===!0?(xt.setLineWidth(J.wireframeLinewidth*ye()),Re.setMode(H.LINES)):Re.setMode(H.TRIANGLES);else if(K.isLine){let un=J.linewidth;un===void 0&&(un=1),xt.setLineWidth(un*ye()),K.isLineSegments?Re.setMode(H.LINES):K.isLineLoop?Re.setMode(H.LINE_LOOP):Re.setMode(H.LINE_STRIP)}else K.isPoints?Re.setMode(H.POINTS):K.isSprite&&Re.setMode(H.TRIANGLES);if(K.isBatchedMesh)if(he.get("WEBGL_multi_draw"))Re.renderMultiDraw(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount);else{let un=K._multiDrawStarts,Ft=K._multiDrawCounts,bn=K._multiDrawCount,Se=It?A.get(It).bytesPerElement:1,Is=Xt.get(J).currentProgram.getUniforms();for(let fn=0;fn<bn;fn++)Is.setValue(H,"_gl_DrawID",fn),Re.render(un[fn]/Se,Ft[fn])}else if(K.isInstancedMesh)Re.renderInstances(Bt,We,K.count);else if(Q.isInstancedBufferGeometry){let un=Q._maxInstanceCount!==void 0?Q._maxInstanceCount:1/0,Ft=Math.min(Q.instanceCount,un);Re.renderInstances(Bt,We,Ft)}else Re.render(Bt,We)};function ed(T,V,Q,J){N!==null&&T.isNodeMaterial&&N.setObject(J,T),pt===!0&&st.setState(T,Q,!1),T.transparent===!0&&T.side===ln&&T.forceSinglePass===!1?(T.side=Rn,T.needsUpdate=!0,go(T,V,J),T.side=Ni,T.needsUpdate=!0,go(T,V,J),T.side=ln):go(T,V,J)}this.compile=function(T,V,Q=null){Q===null&&(Q=T),N!==null&&N.renderStart(T,V,Q),y=it.get(Q),y.init(V),S.push(y),Q.traverseVisible(function(K){K.isLight&&K.layers.test(V.layers)&&(y.pushLight(K),K.castShadow&&y.pushShadow(K))}),T!==Q&&T.traverseVisible(function(K){K.isLight&&K.layers.test(V.layers)&&(y.pushLight(K),K.castShadow&&y.pushShadow(K))}),y.setupLights(),N!==null&&N.updateLights(y.state.lightsArray),Dt=this.localClippingEnabled,pt=st.init(this.clippingPlanes,Dt),pt===!0&&st.setGlobalState(this.clippingPlanes,V),N!==null&&vt.render(y.state.shadowsArray,Q,V);let J=new Set;return T.traverse(function(K){if(!(K.isMesh||K.isPoints||K.isLine||K.isSprite))return;let Mt=K.material;if(Mt)if(Array.isArray(Mt))for(let Ut=0;Ut<Mt.length;Ut++){let bt=Mt[Ut];ed(bt,Q,V,K),J.add(bt)}else ed(Mt,Q,V,K),J.add(Mt)}),y=S.pop(),N!==null&&N.renderEnd(),J},this.compileAsync=function(T,V,Q=null){let J=this.compile(T,V,Q);return new Promise(K=>{function Mt(){if(J.forEach(function(Ut){let It=Xt.get(Ut).currentProgram;(It===void 0||It.isReady())&&J.delete(Ut)}),J.size===0){K(T);return}setTimeout(Mt,10)}he.get("KHR_parallel_shader_compile")!==null?Mt():setTimeout(Mt,10)})};let Lh=null;function y0(T){Lh&&Lh(T)}function nd(){Rs.stop()}function id(){Rs.start()}let Rs=new um;Rs.setAnimationLoop(y0),typeof self<"u"&&Rs.setContext(self),this.setAnimationLoop=function(T){Lh=T,dt.setAnimationLoop(T),T===null?Rs.stop():Rs.start()},dt.addEventListener("sessionstart",nd),dt.addEventListener("sessionend",id),this.render=function(T,V){if(V!==void 0&&V.isCamera!==!0){qt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;N!==null&&N.renderStart(T,V);let Q=dt.enabled===!0&&dt.isPresenting===!0,J=R!==null&&(X===null||Q)&&R.begin(E,X);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),dt.enabled===!0&&dt.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(dt.cameraAutoUpdate===!0&&dt.updateCamera(V),V=dt.getCamera()),T.isScene===!0&&T.onBeforeRender(E,T,V,X),y=it.get(T,S.length),y.init(V),y.state.textureUnits=Kt.getTextureUnits(),S.push(y),wt.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),V.isArrayCamera?gt.setFromArrayCamera(V):rt.setFromProjectionMatrix(wt,ei,V.reversedDepth),Dt=this.localClippingEnabled,pt=st.init(this.clippingPlanes,Dt),b=yt.get(T,_.length),b.init(),_.push(b),this.info.render.frame++,dt.enabled===!0&&dt.isPresenting===!0){let Ut=E.xr.getDepthSensingMesh();Ut!==null&&Dh(Ut,V,-1/0,E.sortObjects)}Dh(T,V,0,E.sortObjects),b.finish(),N!==null&&N.updateLights(y.state.lightsArray),E.sortObjects===!0&&b.sort(tt,Ot),pe=dt.enabled===!1||dt.isPresenting===!1||dt.hasDepthSensing()===!1,pe&&Nt.addToRenderList(b,T),this.info.autoReset===!0&&this.info.reset(),pt===!0&&st.beginShadows();let K=y.state.shadowsArray;if(vt.render(K,T,V),pt===!0&&st.endShadows(),(J&&R.hasRenderPass())===!1){let Ut=b.opaque,bt=b.transmissive;if(y.setupLights(),V.isArrayCamera){let It=V.cameras;if(bt.length>0)for(let Wt=0,$t=It.length;Wt<$t;Wt++){let me=It[Wt];rd(Ut,bt,T,me)}pe&&Nt.render(T);for(let Wt=0,$t=It.length;Wt<$t;Wt++){let me=It[Wt];sd(b,T,me,me.viewport)}}else bt.length>0&&rd(Ut,bt,T,V),pe&&Nt.render(T),sd(b,T,V)}X!==null&&U===0&&(Kt.updateMultisampleRenderTarget(X),Kt.updateRenderTargetMipmap(X)),J&&R.end(E),T.isScene===!0&&T.onAfterRender(E,T,V),At.resetDefaultState(),W=-1,q=null,S.pop(),S.length>0?(y=S[S.length-1],Kt.setTextureUnits(y.state.textureUnits),pt===!0&&st.setGlobalState(E.clippingPlanes,y.state.camera)):y=null,_.pop(),_.length>0?b=_[_.length-1]:b=null,N!==null&&N.renderEnd()};function Dh(T,V,Q,J){if(T.visible===!1)return;if(T.layers.test(V.layers)){if(T.isGroup)Q=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(V);else if(T.isLight)y.pushLight(T),T.castShadow&&y.pushShadow(T);else if(T.isSprite){let Ut=V.isArrayCamera?gt:rt;if(!T.frustumCulled||T.intersectsFrustum(Ut)){J&&Vt.setFromMatrixPosition(T.matrixWorld).applyMatrix4(wt);let bt=ut.update(T),It=T.material;It.visible&&b.push(T,bt,It,Q,Vt.z,null,V)}}else if(T.isMesh||T.isLine||T.isPoints){let Ut=V.isArrayCamera?gt:rt;if(!T.frustumCulled||T.intersectsFrustum(Ut)){let bt=ut.update(T),It=T.material;if(J&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Vt.copy(T.boundingSphere.center)):(bt.boundingSphere===null&&bt.computeBoundingSphere(),Vt.copy(bt.boundingSphere.center)),Vt.applyMatrix4(T.matrixWorld).applyMatrix4(wt)),Array.isArray(It)){let Wt=bt.groups;for(let $t=0,me=Wt.length;$t<me;$t++){let Bt=Wt[$t],ue=It[Bt.materialIndex];ue&&ue.visible&&b.push(T,bt,ue,Q,Vt.z,Bt,V)}}else It.visible&&b.push(T,bt,It,Q,Vt.z,null,V)}}}let Mt=T.children;for(let Ut=0,bt=Mt.length;Ut<bt;Ut++)Dh(Mt[Ut],V,Q,J)}function sd(T,V,Q,J){let{opaque:K,transmissive:Mt,transparent:Ut}=T;y.setupLightsView(Q),pt===!0&&st.setGlobalState(E.clippingPlanes,Q),J&&xt.viewport(k.copy(J)),K.length>0&&Ba(K,V,Q),Mt.length>0&&Ba(Mt,V,Q),Ut.length>0&&Ba(Ut,V,Q),xt.buffers.depth.setTest(!0),xt.buffers.depth.setMask(!0),xt.buffers.color.setMask(!0),xt.setPolygonOffset(!1)}function rd(T,V,Q,J){if((Q.isScene===!0?Q.overrideMaterial:null)!==null)return;if(y.state.transmissionRenderTarget[J.id]===void 0){let Bt=he.has("EXT_color_buffer_half_float")||he.has("EXT_color_buffer_float");y.state.transmissionRenderTarget[J.id]=new mn(1,1,{generateMipmaps:!0,type:Bt?Fn:Un,minFilter:Js,samples:Math.max(4,Ce.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ge.workingColorSpace})}let Mt=y.state.transmissionRenderTarget[J.id],Ut=J.viewport||k;Mt.setSize(Ut.z*E.transmissionResolutionScale,Ut.w*E.transmissionResolutionScale);let bt=E.getRenderTarget(),It=E.getActiveCubeFace(),Wt=E.getActiveMipmapLevel();E.setRenderTarget(Mt),E.getClearColor(O),Y=E.getClearAlpha(),Y<1&&E.setClearColor(16777215,.5),E.clear(),pe&&Nt.render(Q);let $t=E.toneMapping;E.toneMapping=oi;let me=J.viewport;if(J.viewport!==void 0&&(J.viewport=void 0),y.setupLightsView(J),pt===!0&&st.setGlobalState(E.clippingPlanes,J),Ba(T,Q,J),Kt.updateMultisampleRenderTarget(Mt),Kt.updateRenderTargetMipmap(Mt),he.has("WEBGL_multisampled_render_to_texture")===!1){let Bt=!1;for(let ue=0,We=V.length;ue<We;ue++){let Pe=V[ue],{object:Re,geometry:un,material:Ft,group:bn}=Pe;if(Ft.side===ln&&Re.layers.test(J.layers)){let Se=Ft.side;Ft.side=Rn,Ft.needsUpdate=!0,od(Re,Q,J,un,Ft,bn),Ft.side=Se,Ft.needsUpdate=!0,Bt=!0}}Bt===!0&&(Kt.updateMultisampleRenderTarget(Mt),Kt.updateRenderTargetMipmap(Mt))}E.setRenderTarget(bt,It,Wt),E.setClearColor(O,Y),me!==void 0&&(J.viewport=me),E.toneMapping=$t}function Ba(T,V,Q){let J=V.isScene===!0?V.overrideMaterial:null;for(let K=0,Mt=T.length;K<Mt;K++){let Ut=T[K],{object:bt,geometry:It,group:Wt}=Ut,$t=Ut.material;$t.allowOverride===!0&&J!==null&&($t=J),bt.layers.test(Q.layers)&&od(bt,V,Q,It,$t,Wt)}}function od(T,V,Q,J,K,Mt){N!==null&&K.isNodeMaterial&&N.setObject(T,K),T.onBeforeRender(E,V,Q,J,K,Mt),T.modelViewMatrix.multiplyMatrices(Q.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),K.onBeforeRender(E,V,Q,J,T,Mt),K.transparent===!0&&K.side===ln&&K.forceSinglePass===!1?(K.side=Rn,K.needsUpdate=!0,E.renderBufferDirect(Q,V,J,K,T,Mt),K.side=Ni,K.needsUpdate=!0,E.renderBufferDirect(Q,V,J,K,T,Mt),K.side=ln):E.renderBufferDirect(Q,V,J,K,T,Mt),T.onAfterRender(E,V,Q,J,K,Mt)}function ad(T){let V=0;for(let Q of T)Q.texture!==null&&V++;return V}function go(T,V,Q){V.isScene!==!0&&(V=ce);let J=Xt.get(T),K=y.state.lights,Mt=y.state.shadowsArray,Ut=K.state.version,bt=ot.getParameters(T,K.state,Mt,V,Q,y.state.lightProbeGridArray),It=ot.getProgramCacheKey(bt),Wt=J.programs;J.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?V.environment:null,J.fog=V.fog;let $t=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;J.envMap=P.get(T.envMap||J.environment,$t),J.envMapRotation=J.environment!==null&&T.envMap===null?V.environmentRotation:T.envMapRotation,Wt===void 0&&(T.addEventListener("dispose",re),Wt=new Map,J.programs=Wt,J.programVariants=new Map);let me=Wt.get(It);if(me!==void 0){if(J.currentProgram===me&&J.lightsStateVersion===Ut)return cd(T,bt),me}else bt.uniforms=ot.getUniforms(T),N!==null&&T.isNodeMaterial&&N.build(T,Q,bt),T.onBeforeCompile(bt,E),me=ot.acquireProgram(bt,It),Wt.set(It,me),J.uniforms=bt.uniforms;let Bt=J.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Bt.clippingPlanes=st.uniform),cd(T,bt),J.needsLights=w0(T),J.lightsStateVersion=Ut,J.needsLights&&(Bt.ambientLightColor.value=K.state.ambient,Bt.sunLights.value=K.state.sun,Bt.sunLightShadows.value=K.state.sunShadow,Bt.directionalLights.value=K.state.directional,Bt.directionalLightShadows.value=K.state.directionalShadow,Bt.spotLights.value=K.state.spot,Bt.spotLightShadows.value=K.state.spotShadow,Bt.rectAreaLights.value=K.state.rectArea,Bt.ltc_1.value=K.state.rectAreaLTC1,Bt.ltc_2.value=K.state.rectAreaLTC2,Bt.pointLights.value=K.state.point,Bt.pointLightShadows.value=K.state.pointShadow,Bt.hemisphereLights.value=K.state.hemi,Bt.sunShadowMatrix.value=K.state.sunShadowMatrix,Bt.sunShadowCascade.value=K.state.sunShadowCascade,Bt.directionalShadowMatrix.value=K.state.directionalShadowMatrix,Bt.spotLightMatrix.value=K.state.spotLightMatrix,Bt.spotLightMap.value=K.state.spotLightMap,Bt.pointShadowMatrix.value=K.state.pointShadowMatrix),J.numLightProbeGrids=ad(y.state.lightProbeGridArray),J.currentProgram=me,J.uniformsList=null,me}function M0(T,V,Q,J,K){let Mt=Xt.get(T),Ut=Mt.currentProgram.id+","+J+","+K,bt=Mt.programVariants.get(Ut);return bt===void 0?(bt=go(T,V,Q),Mt.programVariants.set(Ut,bt)):(Mt.currentProgram=bt,Mt.uniformsList=null,Mt.outputColorSpace=J,Mt.toneMapping=K),bt}function ld(T){if(T.uniformsList===null){let V=T.currentProgram.getUniforms();T.uniformsList=$r.seqWithValue(V.seq,T.uniforms)}return T.uniformsList}function cd(T,V){let Q=Xt.get(T);Q.outputColorSpace=V.outputColorSpace,Q.batching=V.batching,Q.batchingColor=V.batchingColor,Q.instancing=V.instancing,Q.instancingColor=V.instancingColor,Q.instancingMorph=V.instancingMorph,Q.skinning=V.skinning,Q.morphTargets=V.morphTargets,Q.morphNormals=V.morphNormals,Q.morphColors=V.morphColors,Q.morphTargetsCount=V.morphTargetsCount,Q.numClippingPlanes=V.numClippingPlanes,Q.numIntersection=V.numClipIntersection,Q.vertexAlphas=V.vertexAlphas,Q.vertexTangents=V.vertexTangents,Q.toneMapping=V.toneMapping}function b0(T,V,Q,J,K){V.isScene!==!0&&(V=ce),Kt.resetTextureUnits();let Mt=V.fog,Ut=J.isMeshStandardMaterial||J.isMeshLambertMaterial||J.isMeshPhongMaterial?V.environment:null,bt=X===null?E.outputColorSpace:X.isXRRenderTarget===!0?X.texture.colorSpace:ge.workingColorSpace,It=J.isMeshStandardMaterial||J.isMeshLambertMaterial&&!J.envMap||J.isMeshPhongMaterial&&!J.envMap,Wt=P.get(J.envMap||Ut,It),$t=J.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,me=!!Q.attributes.tangent&&(!!J.normalMap||J.anisotropy>0),Bt=!!Q.morphAttributes.position,ue=!!Q.morphAttributes.normal,We=!!Q.morphAttributes.color,Pe=oi;J.toneMapped&&(X===null||X.isXRRenderTarget===!0)&&(Pe=E.toneMapping);let Re=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,un=Re!==void 0?Re.length:0,Ft=Xt.get(J),bn=y.state.lights;if(pt===!0&&(Dt===!0||T!==q)){let De=T===q&&J.id===W;st.setState(J,T,De)}let Se=!1,Is=!1;J.version===Ft.__version?Ft.needsLights&&Ft.lightsStateVersion!==bn.state.version||K.isBatchedMesh&&Ft.batching===!1||!K.isBatchedMesh&&Ft.batching===!0||K.isBatchedMesh&&Ft.batchingColor===!0&&K._colorsTexture===null||K.isBatchedMesh&&Ft.batchingColor===!1&&K._colorsTexture!==null||K.isInstancedMesh&&Ft.instancing===!1||!K.isInstancedMesh&&Ft.instancing===!0||K.isSkinnedMesh&&Ft.skinning===!1||!K.isSkinnedMesh&&Ft.skinning===!0||K.isInstancedMesh&&Ft.instancingColor===!0&&K.instanceColor===null||K.isInstancedMesh&&Ft.instancingColor===!1&&K.instanceColor!==null||K.isInstancedMesh&&Ft.instancingMorph===!0&&K.morphTexture===null||K.isInstancedMesh&&Ft.instancingMorph===!1&&K.morphTexture!==null||Ft.envMap!==Wt||J.fog===!0&&Ft.fog!==Mt||Ft.numClippingPlanes!==void 0&&(Ft.numClippingPlanes!==st.numPlanes||Ft.numIntersection!==st.numIntersection)||Ft.vertexAlphas!==$t||Ft.vertexTangents!==me||Ft.morphTargets!==Bt||Ft.morphNormals!==ue||Ft.morphColors!==We||Ft.morphTargetsCount!==un||Ft.numLightProbeGrids!==ad(y.state.lightProbeGridArray)?Se=!0:(Ft.outputColorSpace!==bt||Ft.toneMapping!==Pe)&&(Is=!0):(Se=!0,Ft.__version=J.version);let fn=Ft.currentProgram;(Se===!0||Is===!0)&&(fn=Is===!0?M0(J,V,K,bt,Pe):go(J,V,K),N&&J.isNodeMaterial&&N.onUpdateProgram(J,fn,Ft));let za=!1,os=!1,Ps=!1,ve=fn.getUniforms(),an=Ft.uniforms;if(xt.useProgram(fn.program)&&(za=!0,os=!0,Ps=!0),J.id!==W&&(W=J.id,os=!0),za||q!==T){xt.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),ve.setValue(H,"projectionMatrix",T.projectionMatrix),ve.setValue(H,"viewMatrix",T.matrixWorldInverse);let en=ve.map.cameraPosition;en!==void 0&&en.setValue(H,te.setFromMatrixPosition(T.matrixWorld)),Ce.logarithmicDepthBuffer&&ve.setValue(H,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(J.isMeshPhongMaterial||J.isMeshToonMaterial||J.isMeshLambertMaterial||J.isMeshBasicMaterial||J.isMeshStandardMaterial||J.isShaderMaterial)&&ve.setValue(H,"isOrthographic",T.isOrthographicCamera===!0),q!==T&&(q=T,os=!0,Ps=!0)}if(Ft.needsLights&&(bn.state.sunShadowMap.length>0&&ve.setValue(H,"sunShadowMap",bn.state.sunShadowMap,Kt),bn.state.directionalShadowMap.length>0&&ve.setValue(H,"directionalShadowMap",bn.state.directionalShadowMap,Kt),bn.state.spotShadowMap.length>0&&ve.setValue(H,"spotShadowMap",bn.state.spotShadowMap,Kt),bn.state.pointShadowMap.length>0&&ve.setValue(H,"pointShadowMap",bn.state.pointShadowMap,Kt)),K.isSkinnedMesh){ve.setOptional(H,K,"bindMatrix"),ve.setOptional(H,K,"bindMatrixInverse");let De=K.skeleton;De&&(De.boneTexture===null&&De.computeBoneTexture(),ve.setValue(H,"boneTexture",De.boneTexture,Kt))}K.isBatchedMesh&&(ve.setOptional(H,K,"batchingTexture"),ve.setValue(H,"batchingTexture",K._matricesTexture,Kt),ve.setOptional(H,K,"batchingIdTexture"),ve.setValue(H,"batchingIdTexture",K._indirectTexture,Kt),ve.setOptional(H,K,"batchingColorTexture"),K._colorsTexture!==null&&ve.setValue(H,"batchingColorTexture",K._colorsTexture,Kt));let hi=Q.morphAttributes;if((hi.position!==void 0||hi.normal!==void 0||hi.color!==void 0)&&B.update(K,Q,fn),(os||Ft.receiveShadow!==K.receiveShadow)&&(Ft.receiveShadow=K.receiveShadow,ve.setValue(H,"receiveShadow",K.receiveShadow)),(J.isMeshStandardMaterial||J.isMeshLambertMaterial||J.isMeshPhongMaterial)&&J.envMap===null&&V.environment!==null&&(an.envMapIntensity.value=V.environmentIntensity),an.dfgLUT!==void 0&&(an.dfgLUT.value=Iy()),os){if(ve.setValue(H,"toneMappingExposure",E.toneMappingExposure),Ft.needsLights&&S0(an,Ps),Mt&&J.fog===!0&&_t.refreshFogUniforms(an,Mt),_t.refreshMaterialUniforms(an,J,G,lt,y.state.transmissionRenderTarget[T.id]),Ft.needsLights&&Ft.numLightProbeGrids>0){let De=M,en=0;for(let wi of y.state.lightProbeGridArray)wi.texture!==null&&(De.textures[en]=wi.texture,De.min[en]=wi.boundingBox.min,De.max[en]=wi.boundingBox.max,De.resolution[en]=wi.resolution,De.intensity[en]=wi.intensity,en++);for(let wi in De)De[wi].length=en;an.probesSH.value=De.textures,an.probesMin.value=De.min,an.probesMax.value=De.max,an.probesResolution.value=De.resolution,an.probesIntensity.value=De.intensity}$r.upload(H,ld(Ft),an,Kt)}if(J.isShaderMaterial&&J.uniformsNeedUpdate===!0&&($r.upload(H,ld(Ft),an,Kt),J.uniformsNeedUpdate=!1),J.isSpriteMaterial&&ve.setValue(H,"center",K.center),ve.setValue(H,"modelViewMatrix",K.modelViewMatrix),ve.setValue(H,"normalMatrix",K.normalMatrix),ve.setValue(H,"modelMatrix",K.matrixWorld),J.uniformsGroups!==void 0){let De=J.uniformsGroups;for(let en=0,wi=De.length;en<wi;en++){let ud=De[en];Et.update(ud,fn),Et.bind(ud,fn)}}return fn}function S0(T,V){T.ambientLightColor.needsUpdate=V,T.sunLights.needsUpdate=V,T.sunLightShadows.needsUpdate=V,T.directionalLights.needsUpdate=V,T.directionalLightShadows.needsUpdate=V,T.pointLights.needsUpdate=V,T.pointLightShadows.needsUpdate=V,T.spotLights.needsUpdate=V,T.spotLightShadows.needsUpdate=V,T.rectAreaLights.needsUpdate=V,T.hemisphereLights.needsUpdate=V}function w0(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return I},this.getActiveMipmapLevel=function(){return U},this.getRenderTarget=function(){return X},this.setRenderTargetTextures=function(T,V,Q){let J=Xt.get(T);J.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,J.__autoAllocateDepthBuffer===!1&&(J.__useRenderToTexture=!1),Xt.get(T.texture).__webglTexture=V,Xt.get(T.depthTexture).__webglTexture=J.__autoAllocateDepthBuffer?void 0:Q,J.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,V){let Q=Xt.get(T);Q.__webglFramebuffer=V,Q.__useDefaultFramebuffer=V===void 0},this.setRenderTarget=function(T,V=0,Q=0){X=T,I=V,U=Q;let J=null,K=!1,Mt=!1;if(T){let bt=Xt.get(T);if(bt.__useDefaultFramebuffer!==void 0){xt.bindFramebuffer(H.FRAMEBUFFER,bt.__webglFramebuffer),k.copy(T.viewport),$.copy(T.scissor),et=T.scissorTest,xt.viewport(k),xt.scissor($),xt.setScissorTest(et),W=-1;return}else if(bt.__webglFramebuffer===void 0)Kt.setupRenderTarget(T);else if(bt.__hasExternalTextures)Kt.rebindTextures(T,Xt.get(T.texture).__webglTexture,Xt.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let $t=T.depthTexture;if(bt.__boundDepthTexture!==$t){if($t!==null&&Xt.has($t)&&(T.width!==$t.image.width||T.height!==$t.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Kt.setupDepthRenderbuffer(T)}}let It=T.texture;(It.isData3DTexture||It.isDataArrayTexture||It.isCompressedArrayTexture)&&(Mt=!0);let Wt=Xt.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Wt[V])?J=Wt[V][Q]:J=Wt[V],K=!0):T.samples>0&&Kt.useMultisampledRTT(T)===!1?J=Xt.get(T).__webglMultisampledFramebuffer:Array.isArray(Wt)?J=Wt[Q]:J=Wt,k.copy(T.viewport),$.copy(T.scissor),et=T.scissorTest}else k.copy(Pt).multiplyScalar(G).round(),$.copy(Gt).multiplyScalar(G).round(),et=jt;if(Q!==0&&(J=C),xt.bindFramebuffer(H.FRAMEBUFFER,J)&&xt.drawBuffers(T,J),xt.viewport(k),xt.scissor($),xt.setScissorTest(et),K){let bt=Xt.get(T.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_CUBE_MAP_POSITIVE_X+V,bt.__webglTexture,Q)}else if(Mt){let bt=V;for(let It=0;It<T.textures.length;It++){let Wt=Xt.get(T.textures[It]);H.framebufferTextureLayer(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0+It,Wt.__webglTexture,Q,bt)}}else if(T!==null&&Q!==0){let bt=Xt.get(T.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,bt.__webglTexture,Q)}W=-1};function hd(T){let V=Xt.get(T);return(V.__readFormat!==T.format||V.__readType!==T.type)&&(V.__readFormat=T.format,V.__readType=T.type,V.__formatReadable=Ce.textureFormatReadable(T.format),V.__typeReadable=Ce.textureTypeReadable(T.type)),V}this.readRenderTargetPixels=function(T,V,Q,J,K,Mt,Ut,bt=0){if(!(T&&T.isWebGLRenderTarget)){qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let It=Xt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Ut!==void 0&&(It=It[Ut]),Array.isArray(It)&&(It=It[0]),It){let Wt=xt.getBoundFramebuffer(H.READ_FRAMEBUFFER);xt.bindFramebuffer(H.READ_FRAMEBUFFER,It);try{let $t=T.textures[bt],me=$t.format,Bt=$t.type;T.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+bt);let ue=hd($t);if(ue.__formatReadable===!1){qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ue.__typeReadable===!1){qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=T.width-J&&Q>=0&&Q<=T.height-K&&H.readPixels(V,Q,J,K,mt.convert(me),mt.convert(Bt),Mt)}finally{xt.bindFramebuffer(H.READ_FRAMEBUFFER,Wt)}}},this.readRenderTargetPixelsAsync=async function(T,V,Q,J,K,Mt,Ut,bt=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let It=Xt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Ut!==void 0&&(It=It[Ut]),Array.isArray(It)&&(It=It[0]),It)if(V>=0&&V<=T.width-J&&Q>=0&&Q<=T.height-K){let Wt=xt.getBoundFramebuffer(H.READ_FRAMEBUFFER);xt.bindFramebuffer(H.READ_FRAMEBUFFER,It);let $t=T.textures[bt],me=$t.format,Bt=$t.type;T.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+bt);let ue=hd($t);if(ue.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ue.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let We=H.createBuffer();H.bindBuffer(H.PIXEL_PACK_BUFFER,We),H.bufferData(H.PIXEL_PACK_BUFFER,Mt.byteLength,H.STREAM_READ),H.readPixels(V,Q,J,K,mt.convert(me),mt.convert(Bt),0),H.bindBuffer(H.PIXEL_PACK_BUFFER,null),xt.bindFramebuffer(H.READ_FRAMEBUFFER,Wt);let Pe=H.fenceSync(H.SYNC_GPU_COMMANDS_COMPLETE,0);return H.flush(),await Pp(H,Pe,4),H.bindBuffer(H.PIXEL_PACK_BUFFER,We),H.getBufferSubData(H.PIXEL_PACK_BUFFER,0,Mt),H.bindBuffer(H.PIXEL_PACK_BUFFER,null),H.deleteBuffer(We),H.deleteSync(Pe),Mt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,V=null,Q=0){let J=Math.pow(2,-Q),K=Math.floor(T.image.width*J),Mt=Math.floor(T.image.height*J),Ut=V!==null?V.x:0,bt=V!==null?V.y:0;Kt.setTexture2D(T,0),xt.activeTexture(H.TEXTURE0),H.copyTexSubImage2D(H.TEXTURE_2D,Q,0,0,Ut,bt,K,Mt),xt.unbindTexture()},this.copyTextureToTexture=function(T,V,Q=null,J=null,K=0,Mt=0){let Ut,bt,It,Wt,$t,me,Bt,ue,We,Pe=T.isCompressedTexture?T.mipmaps[Mt]:T.image;if(Q!==null)Ut=Q.max.x-Q.min.x,bt=Q.max.y-Q.min.y,It=Q.isBox3?Q.max.z-Q.min.z:1,Wt=Q.min.x,$t=Q.min.y,me=Q.isBox3?Q.min.z:0;else{let ve=Math.pow(2,-K);Ut=Math.floor(T.width*ve),bt=Math.floor(T.height*ve),T.isDataArrayTexture?It=Pe.depth:T.isData3DTexture?It=Math.floor(Pe.depth*ve):It=1,Wt=0,$t=0,me=0}J!==null?(Bt=J.x,ue=J.y,We=J.z):(Bt=0,ue=0,We=0);let Re=mt.convert(V.format),un=mt.convert(V.type),Ft;V.isData3DTexture?(Kt.setTexture3D(V,0),Ft=H.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(Kt.setTexture2DArray(V,0),Ft=H.TEXTURE_2D_ARRAY):(Kt.setTexture2D(V,0),Ft=H.TEXTURE_2D),xt.activeTexture(H.TEXTURE0),xt.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,V.flipY),xt.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),xt.pixelStorei(H.UNPACK_ALIGNMENT,V.unpackAlignment);let bn=xt.getParameter(H.UNPACK_ROW_LENGTH),Se=xt.getParameter(H.UNPACK_IMAGE_HEIGHT),Is=xt.getParameter(H.UNPACK_SKIP_PIXELS),fn=xt.getParameter(H.UNPACK_SKIP_ROWS),za=xt.getParameter(H.UNPACK_SKIP_IMAGES);xt.pixelStorei(H.UNPACK_ROW_LENGTH,Pe.width),xt.pixelStorei(H.UNPACK_IMAGE_HEIGHT,Pe.height),xt.pixelStorei(H.UNPACK_SKIP_PIXELS,Wt),xt.pixelStorei(H.UNPACK_SKIP_ROWS,$t),xt.pixelStorei(H.UNPACK_SKIP_IMAGES,me);let os=T.isDataArrayTexture||T.isData3DTexture,Ps=V.isDataArrayTexture||V.isData3DTexture;if(T.isDepthTexture){let ve=Xt.get(T),an=Xt.get(V),hi=Xt.get(ve.__renderTarget),De=Xt.get(an.__renderTarget);xt.bindFramebuffer(H.READ_FRAMEBUFFER,hi.__webglFramebuffer),xt.bindFramebuffer(H.DRAW_FRAMEBUFFER,De.__webglFramebuffer);for(let en=0;en<It;en++)os&&(H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Xt.get(T).__webglTexture,K,me+en),H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Xt.get(V).__webglTexture,Mt,We+en)),H.blitFramebuffer(Wt,$t,Wt+Ut,$t+bt,Bt,ue,Bt+Ut,ue+bt,H.DEPTH_BUFFER_BIT,H.NEAREST);xt.bindFramebuffer(H.READ_FRAMEBUFFER,null),xt.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else if(K!==0||T.isRenderTargetTexture||Xt.has(T)){let ve=Xt.get(T),an=Xt.get(V);xt.bindFramebuffer(H.READ_FRAMEBUFFER,D),xt.bindFramebuffer(H.DRAW_FRAMEBUFFER,F);for(let hi=0;hi<It;hi++)os?H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,ve.__webglTexture,K,me+hi):H.framebufferTexture2D(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,ve.__webglTexture,K),Ps?H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,an.__webglTexture,Mt,We+hi):H.framebufferTexture2D(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,an.__webglTexture,Mt),K!==0?H.blitFramebuffer(Wt,$t,Wt+Ut,$t+bt,Bt,ue,Bt+Ut,ue+bt,H.COLOR_BUFFER_BIT,H.NEAREST):Ps?H.copyTexSubImage3D(Ft,Mt,Bt,ue,We+hi,Wt,$t,Ut,bt):H.copyTexSubImage2D(Ft,Mt,Bt,ue,Wt,$t,Ut,bt);xt.bindFramebuffer(H.READ_FRAMEBUFFER,null),xt.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else Ps?T.isDataTexture||T.isData3DTexture?H.texSubImage3D(Ft,Mt,Bt,ue,We,Ut,bt,It,Re,un,Pe.data):V.isCompressedArrayTexture?H.compressedTexSubImage3D(Ft,Mt,Bt,ue,We,Pe.width,Pe.height,It,Re,Pe.data):H.texSubImage3D(Ft,Mt,Bt,ue,We,Ut,bt,It,Re,un,Pe):T.isDataTexture?H.texSubImage2D(H.TEXTURE_2D,Mt,Bt,ue,Ut,bt,Re,un,Pe.data):T.isCompressedTexture?H.compressedTexSubImage2D(H.TEXTURE_2D,Mt,Bt,ue,Pe.width,Pe.height,Re,Pe.data):H.texSubImage2D(H.TEXTURE_2D,Mt,Bt,ue,Ut,bt,Re,un,Pe);xt.pixelStorei(H.UNPACK_ROW_LENGTH,bn),xt.pixelStorei(H.UNPACK_IMAGE_HEIGHT,Se),xt.pixelStorei(H.UNPACK_SKIP_PIXELS,Is),xt.pixelStorei(H.UNPACK_SKIP_ROWS,fn),xt.pixelStorei(H.UNPACK_SKIP_IMAGES,za),Mt===0&&V.generateMipmaps===!0&&V.mipmapsAutoUpdate===!0&&H.generateMipmap(Ft),xt.unbindTexture()},this.initRenderTarget=function(T){Xt.get(T).__webglFramebuffer===void 0&&Kt.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?Kt.setTextureCube(T,0):T.isData3DTexture?Kt.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?Kt.setTexture2DArray(T,0):Kt.setTexture2D(T,0),xt.unbindTexture()},this.resetState=function(){I=0,U=0,X=null,xt.reset(),At.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ei}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ge._getDrawingBufferColorSpace(t),e.unpackColorSpace=ge._getUnpackColorSpace()}};var to=[{id:"town",name:"עיר האבן",line:"רחוב מתפתל בין בתי אבן, ברושים ובוגנוויליה",laps:3,edge:2.2,hw:6,p:[[0,-104,26,0],[0,26,26,3],[34,62,24,6],[34,112,24,9],[76,144,24,12],[130,114,22,14],[118,58,17,15],[70,34,17,14],[84,-8,18,12],[150,-14,22,10],[186,-72,26,6],[142,-132,24,2],[92,-94,24,1],[46,-132,24,0]],medals:[0,0,0]},{id:"canyon",name:"קניון הרוחות",line:"פניות רחבות בין קירות סלע, וקפיצה אחת גדולה",laps:3,edge:4.2,hw:7,p:[[0,-140,38,0],[0,96,44,4],[50,148,36,8],[50,212,32,10],[108,254,36,13],[176,216,34,12],[160,140,32,8],[210,74,36,9],[198,-4,36,7],[244,-66,38,4],[214,-146,44,1],[140,-150,38,0],[96,-100,34,2],[52,-170,28,0]],jump:[.072,24,2],at:.3,medals:[0,0,0]},{id:"sea",name:"הטיילת בלילה",line:"ישורת ארוכה מול הים, ואז סמטאות צפופות",laps:3,edge:2.2,hw:6.5,p:[[0,-156,24,0],[0,136,24,0],[58,150,20,0],[74,92,20,0],[128,98,22,0],[150,38,22,0],[92,14,19,0],[92,-38,19,0],[150,-60,22,0],[136,-156,26,0],[70,-122,34,0]],medals:[0,0,0]}],vs=Math.hypot,_e=i=>(i=(i+Math.PI)%(2*Math.PI),i<0?i+Math.PI:i-Math.PI),ie=(i,t,e)=>i<t?t:i>e?e:i;function Py(i){let t=i.length,e=[];for(let n=0;n<t;n++){let s=i[(n+t-1)%t],r=i[n],o=i[(n+1)%t],a=s[0]-r[0],l=s[1]-r[1],c=o[0]-r[0],h=o[1]-r[1],u=vs(a,l),d=vs(c,h);a/=u,l/=u,c/=d,h/=d;let f=Math.acos(ie(a*c+l*h,-1,1)),g=Math.min(r[2]/Math.tan(f/2),u*.5,d*.5),x=g*Math.tan(f/2),m=a+c,p=l+h,v=vs(m,p),w=x/Math.sin(f/2),M=r[0]+m/v*w,b=r[1]+p/v*w,y=Math.atan2(r[1]+l*g-b,r[0]+a*g-M),_=Math.atan2(r[1]+h*g-b,r[0]+c*g-M),S=_e(_-y),R=Math.max(2,Math.ceil(Math.abs(S)*x/1));for(let E=0;E<=R;E++)e.push([M+Math.cos(y+S*E/R)*x,b+Math.sin(y+S*E/R)*x,E===R>>1?r[3]:null])}return e}function bm(i,t){let e=i.length,n=[0];for(let l=0;l<e;l++){let c=i[l],h=i[(l+1)%e];n.push(n[l]+vs(h[0]-c[0],h[1]-c[1]))}let s=n[e],r=Math.round(s/t),o=[],a=0;for(let l=0;l<r;l++){let c=l*s/r;for(;n[a+1]<c;)a++;let h=i[a],u=i[(a+1)%e],d=(c-n[a])/(n[a+1]-n[a]||1);o.push([h[0]+(u[0]-h[0])*d,h[1]+(u[1]-h[1])*d])}return{o,tot:s,L:n}}function Sm(i){let t=Py(i.p),e=bm(t,1),n=[];t.forEach((p,v)=>{p[2]!==null&&n.push([e.L[v]/e.tot,p[2]])});let s=e.o;for(let p=0;p<26;p++)s=s.map((v,w)=>{let M=s[(w+s.length-1)%s.length],b=s[(w+1)%s.length];return[(M[0]+v[0]*2+b[0])/4,(M[1]+v[1]*2+b[1])/4]});let r=bm(s,2),o=r.o,a=0,l=1e9,c=i.p[0],h=i.p[1],u=c[0]+(h[0]-c[0])*(i.at||.42),d=c[1]+(h[1]-c[1])*(i.at||.42);o.forEach((p,v)=>{let w=vs(p[0]-u,p[1]-d);w<l&&(l=w,a=v)});let f=o.length,g=a/f;o=o.slice(a).concat(o.slice(0,a));let x={...i,n:f,len:r.tot,ds:r.tot/f,x:new Float32Array(f),z:new Float32Array(f),y:new Float32Array(f),tx:new Float32Array(f),tz:new Float32Array(f),k:new Float32Array(f),sl:new Float32Array(f),lim:i.hw+i.edge},m=p=>{p=(p+1)%1;for(let v=0;v<n.length;v++){let w=n[v],M=n[(v+1)%n.length],b=w[0],y=M[0];y<b&&(y+=1);let _=p;if(_<b&&(_+=1),_>=b&&_<=y){let S=(_-b)/(y-b);return w[1]+(M[1]-w[1])*(S*S*(3-2*S))}}return 0};for(let p=0;p<f;p++)x.x[p]=o[p][0],x.z[p]=o[p][1],x.y[p]=m(p/f+g);if(i.jump){let[p,v,w]=i.jump,M=Math.round(p*f),b=Math.round(v/x.ds);for(let y=-b;y<=6;y++){let _=y<=0?(y+b)/b:1-y/6;x.y[(M+y+f)%f]+=w*(y<=0?_*_*(3-2*_)*.4+_*.6:_*_)}x.jumpAt=M}for(let p=0;p<f;p++){let v=(p+f-1)%f,w=(p+1)%f,M=x.x[w]-x.x[v],b=x.z[w]-x.z[v],y=vs(M,b);x.tx[p]=M/y,x.tz[p]=b/y,x.sl[p]=(x.y[w]-x.y[v])/y}for(let p=0;p<f;p++){let v=(p+f-1)%f,w=(p+1)%f;x.k[p]=_e(Math.atan2(x.tx[w],x.tz[w])-Math.atan2(x.tx[v],x.tz[v]))/(2*x.ds)}return x.line=Ly(x),x}function Ly(i){let t=i.n,e=new Float32Array(t),n=i.hw-1.7,s=a=>i.x[a]+i.tz[a]*e[a],r=a=>i.z[a]-i.tx[a]*e[a];for(let a of[12,8,5,3,2,1])for(let l=0;l<400;l++)for(let c=0;c<t;c++){let h=l&1?t-1-c:c,u=(h+t-a)%t,d=(h+a)%t,f=(h+t-2*a)%t,g=(h+2*a)%t,x=(4*s(u)+4*s(d)-s(f)-s(g))/6-i.x[h],m=(4*r(u)+4*r(d)-r(f)-r(g))/6-i.z[h],p=x*i.tz[h]-m*i.tx[h];e[h]=ie(e[h]+(p-e[h])*.8,-n,n)}let o=new Float32Array(t);for(let a=0;a<t;a++){let l=(a+t-3)%t,c=(a+3)%t,h=Math.atan2(s(a)-s(l),r(a)-r(l)),u=Math.atan2(s(c)-s(a),r(c)-r(a));o[a]=_e(u-h)/(3*i.ds)}return{o:e,k:o}}function Qs(i,t,e,n,s){let r=i.n,o=n,a=1e18;if(n<0)for(let w=0;w<r;w++){let M=(i.x[w]-t)**2+(i.z[w]-e)**2;M<a&&(a=M,o=w)}else for(let w=-7;w<=7;w++){let M=(n+w+r)%r,b=(i.x[M]-t)**2+(i.z[M]-e)**2;b<a&&(a=b,o=M)}let l=t-i.x[o],c=e-i.z[o],h=(l*i.tx[o]+c*i.tz[o])/i.ds,u=o,d=h;d<0&&(u=(o+r-1)%r,d+=1),d=ie(d,0,1);let f=(u+1)%r,g=i.tx[u]+(i.tx[f]-i.tx[u])*d,x=i.tz[u]+(i.tz[f]-i.tz[u])*d,m=vs(g,x),p=i.x[u]+(i.x[f]-i.x[u])*d,v=i.z[u]+(i.z[f]-i.z[u])*d;return s.i=o,s.s=(u+d)*i.ds%i.len,s.tx=g/m,s.tz=x/m,s.d=(t-p)*s.tz-(e-v)*s.tx,s.y=i.y[u]+(i.y[f]-i.y[u])*d,s.sl=i.sl[u]+(i.sl[f]-i.sl[u])*d,s}var wm={id:"park",name:"רחבת הנמל",line:"משטח פתוח ליד המים, רק אתם והצמיגים",open:!0,w:78,h:54,rc:22,isl:[[0,0,7],[-44,20,3.2],[-44,-20,3.2],[44,20,3.2],[44,-20,3.2],[0,33,2.2],[0,-33,2.2]]};function Am(i,t,e,n){let s=Math.abs(t)-(i.w-i.rc),r=Math.abs(e)-(i.h-i.rc),o,a=0,l=0;if(s>0&&r>0){let c=vs(s,r);o=i.rc-c,a=-Math.sign(t)*s/c,l=-Math.sign(e)*r/c}else s>r?(o=i.rc-s,a=-Math.sign(t)):(o=i.rc-r,l=-Math.sign(e));return n.d=o,n.nx=a,n.nz=l,n}var Jn=1/120,Dy=24,Bi=[{id:"tzabar",name:"צבר",line:"קטן, זריז וסולח. טוב להתחיל איתו",top:31,acc:10,grip:14,slide:20.2,fill:1,mass:1},{id:"limon",name:"לימון",line:"אף עגול, זנב קל. מחליק בקלות",top:31.3,acc:9.6,grip:13.2,slide:20.8,fill:1.1,mass:.95},{id:"argaz",name:"ארגז",line:"מסחרית קטנה ועיקשת. כבדה בפגיעות",top:30.4,acc:10.7,grip:13.6,slide:19.9,fill:1.05,mass:1.25},{id:"haruv",name:"חרוב",line:"טנדר עם ארגז עץ. יוצא חזק מפנייה",top:30.8,acc:10.8,grip:13.1,slide:20,fill:1.08,mass:1.15},{id:"savta",name:"סבתא",line:"מכונית משפחתית ותיקה עם מנוע צעיר",top:31.7,acc:9.5,grip:13.8,slide:19.7,fill:1.02,mass:1.1},{id:"galshan",name:"גלשן",line:"גג פתוח וגלשן מאחור. קלה מאוד",top:31.1,acc:10.3,grip:13.4,slide:20.7,fill:1.04,mass:.85},{id:"duchifat",name:"דוכיפת",line:"כנף גדולה ואחיזה טובה במהירות",top:31.8,acc:9.6,grip:14.6,slide:19.9,fill:.98,mass:1},{id:"shual",name:"שועל",line:"נמוכה ומהירה. דורשת יד עדינה",top:32.5,acc:9.5,grip:13.1,slide:20.4,fill:1.02,mass:.95}],eo=1.2;function pf(i,t,e,n){return{spec:i,x:t,z:e,y:0,vy:0,air:0,th:n,vx:0,vz:0,wr:0,phi:n,v:0,b:0,dir:0,dt:0,held:0,boost:0,burn:!1,kick:0,st:0,off:0,L:{i:-1,s:0,d:0,tx:0,tz:1,y:0,sl:0},prog:0,lap:0,hit:0,slip:0,stuck:0,gy:0,score:0,ev:[]}}var On={b0:.44,b1:.4,free:.66,k:40,c:8.5,drag:.52,hold:2.4},Ny=i=>1.32*i/(i+.24);function Tm(i,t,e,n=Jn){let s=i.spec;i.ev.length=0;let r=ie(t.st||0,-1,1),o=Math.abs(r)<Math.abs(i.st)||r*i.st<0?11:7;i.st+=ie(r-i.st,-o*n,o*n);let a=i.st,l=t.gas===void 0?1:t.gas,c=i.air>.08,h=i.v,u=h<0,d=i.off;i.burn=!!t.boost&&i.boost>0&&!t.brake,i.burn&&(i.boost=Math.max(0,i.boost-n/2.4),i.boost||(i.burn=!1));let f=s.top*(i.burn?1.2:1)*(d?.72:1)+i.kick*0,g=0;c||(g=l*s.acc*(i.burn?1.75:1)*(1-(Math.max(0,h)/f)**2),h>f&&(g=Math.max(g,-9)),g+=i.slip*2.2*l,l===0&&(g-=h*.35),t.brake&&(g=h>.6?-24:-s.acc*.55*(h>-9?1:0)),g-=i.L.sl*9*(h<0?-1:1),d&&(g-=h*.35));let x=_e(i.th-i.phi),m=Math.max(Math.abs(h),4);if(c)i.th+=i.w*n*.6,x=_e(i.th-i.phi),i.wr=0;else if(i.dir===0)if(t.drift&&Math.abs(r)>.22&&h>10.5)i.dir=Math.sign(r),i.dt=0,i.held=0,i.wr=i.dir*1.5,i.ev.push("slide");else{let p=s.grip*(d?.6:1),v=a*Math.min(2.5,p/m)*ie(h/5,-1,1);i.w=(i.w||0)+(v-(i.w||0))*Math.min(1,10*n),i.th+=i.w*n,x=_e(i.th-i.phi);let w=x*Math.min(1,10*n);i.phi+=w,x-=w,h>8&&(g-=Math.abs(a)*h*.055),t.drift&&h>1&&(g-=9)}if(i.dir!==0&&!c){let p=i.dir,v=a*p;i.dt+=n,t.drift?i.held+=n:i.held=0,t.drift&&r*p<-.5&&i.dt>.28&&(i.dir=-p,i.dt=.05,i.held=0,i.ev.push("flip"));let w=Math.max(0,i.held-On.hold)*.55,M=t.drift?ie(On.b0+On.b1*v,.12,1)+Math.min(.45,w):On.free*Math.max(0,v)**.8;M*=i.dir;let b=Math.abs(x),y=(s.slide*Ny(b)*Math.sign(x)*(v<0&&x*p>0?1+.55*v:1)+s.grip*Math.max(0,v)*p*Math.max(0,1-b*2.6))*(d?.6:1),_=ie(y/m,-2.4,2.4);i.wr+=(On.k*(M-x)-On.c*i.wr)*n,i.phi+=_*n,i.th+=(_+i.wr)*n,i.w=_+i.wr,x=_e(i.th-i.phi);let S=Math.sin(x);if(g=g*Math.max(.25,Math.cos(x))-On.drag*S*S*Math.abs(h)-(b>.95?(b-.95)*30:0)-(t.drift?1.2:0),!d&&h>9){let R=(.04+.26*Math.min(1,b/.75))*Math.min(1.15,h/23)*s.fill*n*(i.burn?.35:1);i.boost=Math.min(1,i.boost+R)}if(!t.drift&&(b<.1||x*i.dir<0)||h<7){let R=i.dt;i.dir=0,i.wr=0,R>.55&&h>=7&&!d&&(i.kick=Math.min(1,R/2)*3.2,i.ev.push("out"))}}if(i.kick>0){let p=Math.min(i.kick,9*n);i.kick-=p,h+=p}h+=g*n,!t.brake&&u&&h>0&&(h=Math.max(h,0)),i.th=_e(i.th),i.phi=_e(i.phi),i.v=h,i.vx=Math.sin(i.phi)*h,i.vz=Math.cos(i.phi)*h,i.x+=i.vx*n,i.z+=i.vz*n,i.hit>0&&(i.hit=Math.max(0,i.hit-n)),Uy(i,e,n),i.b=i.v>4?_e(i.th-i.phi):0}function df(i){let t=Math.hypot(i.vx,i.vz),e=i.v<0;if(t<.01){i.v=0;return}i.v=e?-t:t,i.phi=Math.atan2(e?-i.vx:i.vx,e?-i.vz:i.vz)}var ya={d:0,nx:0,nz:0};function ff(i,t,e,n){i.x+=t*n,i.z+=e*n;let s=i.vx*t+i.vz*e;if(s>=0)return;let r=-s,o=i.th;i.vx-=t*s*1.22,i.vz-=e*s*1.22;let a=Math.max(.5,1-r*.022);i.vx*=a,i.vz*=a;let l=i.phi;df(i),i.th=_e(i.th+_e(i.phi-i.th)*Math.min(1,.12+r*.05)),r>4.5?(i.dir&&(i.dir=0,i.wr=0),i.ev.push("wall"),i.hitV=r,i.hit=.5):r>.8&&i.ev.push("rub")}function Uy(i,t,e){if(t.open){Am(t,i.x,i.z,ya),ya.d<eo&&ff(i,ya.nx,ya.nz,eo-ya.d);for(let a of t.isl){let l=i.x-a[0],c=i.z-a[1],h=Math.hypot(l,c);h<a[2]+eo&&ff(i,l/h,c/h,a[2]+eo-h)}i.y=0,i.gy=0,i.air=0,i.off=0;return}let n=i.L.i;if(Qs(t,i.x,i.z,i.L.i,i.L),n>=0){let a=i.L.s-(i.ps??i.L.s);a>t.len/2?a-=t.len:a<-t.len/2&&(a+=t.len),i.prog+=a}i.ps=i.L.s;let s=t.lim-eo;if(Math.abs(i.L.d)>s){let a=Math.sign(i.L.d);ff(i,-i.L.tz*a,i.L.tx*a,Math.abs(i.L.d)-s)}i.off=Math.abs(i.L.d)>t.hw+.5?1:0;let r=i.L.y,o=(r-i.gy)/e;i.gy=r,(i.y===void 0||Math.abs(i.y-r)>8)&&(i.y=r,i.vy=0),i.vy-=Dy*e,i.y+=i.vy*e,i.y<=r&&(i.air>.25&&i.ev.push("land"),i.y=r,i.vy=Math.abs(o)<14?o:0),i.air=i.y-r}function Em(i,t){let e=t.x-i.x,n=t.z-i.z,s=Math.hypot(e,n)||.01,r=eo*2-.25;if(s>=r||Math.abs(i.y-t.y)>1.4)return 0;let o=e/s,a=n/s,l=i.spec.mass,c=t.spec.mass,h=l+c,u=r-s;i.x-=o*u*c/h,i.z-=a*u*c/h,t.x+=o*u*l/h,t.z+=a*u*l/h;let d=(t.vx-i.vx)*o+(t.vz-i.vz)*a;if(d>=0)return 0;let f=-d*1.35/(1/l+1/c);i.vx-=o*f/l,i.vz-=a*f/l,t.vx+=o*f/c,t.vz+=a*f/c;let g=i.phi,x=t.phi;return df(i),df(t),i.th=_e(i.th+_e(i.phi-g)*.45),t.th=_e(t.th+_e(t.phi-x)*.45),-d}function Ma(i,t,e,n){let s=t.n,r=(Math.round(e/t.ds)%s+s)%s;i.x=t.x[r]+t.tz[r]*n,i.z=t.z[r]-t.tx[r]*n,i.th=i.phi=Math.atan2(t.tx[r],t.tz[r]),i.v=i.vx=i.vz=i.wr=i.w=i.dir=i.kick=0,i.vy=0,i.air=0,i.L.i=r,Qs(t,i.x,i.z,r,i.L),i.y=i.gy=i.L.y,i.ps=i.L.s}function Kc(i,t,e=0){return{skill:i,rnd:t,lane:e,ln:0,lt:0,err:0,errT:3+t()*9,mode:"",inp:{st:0,drift:!1,boost:!1,brake:!1,gas:1},tap:0,bw:0}}function Qc(i,t){let e=i.n,n=new Float32Array(e);for(let s=0;s<e;s++){let r=Math.abs(i.line.k[s]);n[s]=Math.min(60,Math.sqrt(t.slide*.9/Math.max(r,.002)))}for(let s=0;s<2;s++)for(let r=e-1;r>=0;r--){let o=(r+1)%e;n[r]=Math.min(n[r],Math.sqrt(n[o]**2+20*i.ds))}return n}function mf(i,t,e,n,s,r){let o=i.inp,a=e.n,l=i.rnd,c=i.skill;i.errT-=s,i.errT<=0&&(i.mode?(i.mode="",i.err=0,i.errT=5+l()*9+c*8):(i.mode=l()<.5?"late":"loose",i.err=(l()-.5)*(1.25-c)*1.9,i.errT=.35+l()*.5)),i.lt-=s,i.lt<=0&&(i.lt=1.2+l()*2,i.ln=i.lane+(l()-.5)*2.4*(1.15-c));let h=Math.max(t.v,6),u=5.5+h*.4,d=(t.L.i+Math.round(u/e.ds))%a,f=e.line.o[d]+i.ln;if(r)for(let L of r){if(L===t||L.out)continue;let N=L.prog-t.prog;N>1&&N<10&&L.v<t.v+1&&Math.abs(L.L.d-t.L.d)<2.4&&(f+=(L.L.d>t.L.d||L.L.d===t.L.d&&i.lane>0?-1:1)*2.6)}f=ie(f,-e.hw+1.3,e.hw-1.3);let g=e.x[d]+e.tz[d]*f,x=e.z[d]-e.tx[d]*f,m=g-t.x,p=x-t.z,v=Math.hypot(m,p),w=_e(Math.atan2(m,p)-t.phi),M=2*h*Math.sin(w)/v,b=Math.abs(M)*h,y=t.spec.grip*(t.off?.6:1),_=(t.L.i+Math.round(h*.18/e.ds))%a,S=n[_]*(.6+.4*c)*(i.mode==="late"?1.1:1);if(o.brake=h>S+4.5,o.gas=h>S+.6||h>t.spec.top*(.8+.2*c)&&!t.burn?0:1,t.dir===0){let L=Math.min(2.5,y/h);o.st=ie(M/L+_e(t.phi-t.th)*.6,-1,1);let N=(t.L.i+Math.round(h*.3/e.ds))%a,C=Math.abs(e.line.k[N])*h*h;o.drift=b>y*1.02&&C>y*.85&&h>12&&!t.off,o.drift&&(o.st=Math.sign(M)),i.tap=.12}else{let L=t.dir,N=ie(M*L*h/(t.spec.slide*(t.off?.6:1)*1.32),-.2,.82),C=N<=0?0:.24*N/(1-N);i.tap-=s;let D=C+(C-Math.abs(t.b))*.25;N<-.08&&b>y?(o.drift=!0,o.st=-L):D>On.free*.92?(o.drift=!0,o.st=ie((D-On.b0)/On.b1,-.3,1)*L):(o.drift=i.tap>0,o.st=o.drift?ie((D-On.b0)/On.b1,-.3,1)*L:ie(Math.max(0,D)/On.free,0,1)**1.25*L)}i.mode==="loose"&&(o.st=ie(o.st+i.err*.6,-1,1));let R=(t.L.i+Math.round((12+h*.55)/e.ds))%a,E=n[R]>h+7&&Math.abs(t.b)<.3&&!t.off;return t.burn?o.boost=E||Math.abs(t.b)<.2&&n[R]>h+3:o.boost=E&&t.boost>.22+.3*(1-c),o}function jc(i,t){let e=i.n,n=new Float32Array(e);for(let s=0;s<e;s++){let r=Math.max(Math.abs(i.line.k[s]),Math.abs(i.k[s])*.86);n[s]=Math.min(60,Math.sqrt(t.grip*.95/Math.max(r,.002)))}for(let s=0;s<2;s++)for(let r=e-1;r>=0;r--){let o=(r+1)%e;n[r]=Math.min(n[r],Math.sqrt(n[o]**2+18*i.ds))}return n}var no={i:0,s:0,d:0,tx:0,tz:1,y:0,sl:0},cn={st:0,drift:!1,boost:!1,brake:!1,gas:1};function Cm(i,t,e,n){if(cn.st=t.st||0,cn.drift=!!t.drift,cn.boost=!!t.boost,cn.brake=!!t.brake,cn.gas=t.gas===void 0?1:t.gas,e.open||i.off&&i.v<8)return cn;let s=(i.L.i+Math.round(i.v*.22/e.ds))%e.n;i.dir===0&&!cn.drift&&!cn.boost&&i.v>n[s]+.8?(cn.gas=0,i.v>n[s]+2.2&&(cn.brake=!0)):i.dir!==0&&i.v>n[s]*1.34&&(cn.gas=0);let r=i.dir?ie(i.w-i.wr,-1.6,1.6):i.w||0,o=.5,a=i.phi+r*o*.5;Qs(e,i.x+Math.sin(a)*i.v*o,i.z+Math.cos(a)*i.v*o,i.L.i,no);let l=e.hw-1.6,c=Math.abs(no.d),h=Math.sign(no.d);return c>l?(cn.st=ie(cn.st-h*Math.min(1.15,(c-l)*.32),-1,1),i.dir&&i.dir===h&&c>l+1&&(cn.drift=!1)):Math.abs(cn.st)<.05&&(cn.st=i.dir?0:ie(_e(Math.atan2(no.tx,no.tz)-i.phi)*1.1-no.d*.02,-.5,.5)),cn}function Fy(i){let t=i>>>0||1;return()=>(t=Math.imul(t^t>>>15,1|t),t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296)}var Oy=["נועם","תמר","איתי","שירה","יונתן","ליאור","דנה","עומר","מיכל","רותם","אורי","הילה"],Rm={},nh=i=>i==="park"?wm:Rm[i]||(Rm[i]=Sm(to.find(t=>t.id===i))),Im=[100,75,60,48,38,30,24,20],ih={town:[30.5,33,37],canyon:[37.5,41,46],sea:[31.5,35,39.5]},es={time:75,medals:[14e3,9e3,5e3]},th=[["קל",.08],["רגיל",.32],["קשה",.74]],eh=class{constructor(t){this.o=t;let e=this.T=nh(t.track);this.mode=t.mode,this.t=0,this.count=t.mode==="race"||t.mode==="gates"||t.mode==="skill"?3.2:0,this.rnd=Fy(t.seed||Date.now()),this.cars=[],this.done=!1,this.ev=[],this.auto=null;let n=pf(Bi[t.car|0],0,0,0);if(n.me=!0,n.name="אני",n.ci=t.car|0,this.me=n,t.mode==="race"||t.mode==="gates"){let s=(th[t.level??1]||th[1])[1],r=Oy.slice().sort(()=>this.rnd()-.5),o=t.seat??7,a=0;for(let l=0;l<8;l++){let c;if(l===o)c=n;else{let h=(a*3+1+(t.seed||0))%8;c=pf(Bi[h],0,0,0),c.ci=h,c.paint=a+1,c.name=r[a];let u=ie(s+.24-a/6*.46,0,1);c.D=Kc(u,this.rnd,(this.rnd()-.5)*2),c.plan=Qc(e,c.spec),a++}Ma(c,e,-6-l*4.6,l%2?-2.6:2.6),c.prog=-6-l*4.6,c.grid=l,this.cars.push(c)}this.laps=e.laps,this.total=e.laps*e.len,t.mode==="gates"&&(this.gate=0,this.gap=e.len*.5,this.next=e.len*.75,this.total=1e9)}else t.mode==="time"?(Ma(n,e,-46,0),n.prog=-46,n.v=16,this.cars.push(n),this.lapT=0,this.best=t.best||0,this.rec=[],this.recT=0,this.ghost=t.ghost||null,this.laps=0,this.started=!1):(n.x=-20,n.z=-42,n.th=n.phi=Math.PI/2,this.cars.push(n),this.combo=0,this.mult=1,this.bank=0,this.left=es.time,this.gi=0,this.passed=0,this.quiet=0);this.asst=t.help===!1||e.open?null:jc(e,n.spec),this.order()}emit(t,e){this.ev.push([t,e])}autopilot(t=.8){this.auto=Kc(t,this.rnd,0),this.T.open||(this.plan=Qc(this.T,this.me.spec))}step(t){this.ev.length=0;let e=this.T,n=Jn;if(this.count>0){let s=Math.ceil(this.count);if(this.count-=n,Math.ceil(this.count)!==s&&this.emit("count",Math.ceil(this.count)),this.count>0){for(let r of this.cars)r.ev.length=0,r.rev=.4+.3*Math.sin(this.t*9+r.x);this.t0=0;return}this.count=0,this.emit("go")}this.done&&(t={st:0,gas:0,drift:!1,boost:!1,brake:!1}),this.t+=n;for(let s of this.cars){if(s.out){this.coast(s,e);continue}if(s.slip=0,this.cars.length>1){for(let o of this.cars)if(o!==s&&!o.out){let a=o.prog-s.prog;a>3&&a<13&&Math.abs(o.L.d-s.L.d)<1.6&&s.v>18&&(s.slip=1)}}let r=s.me?this.asst&&!this.auto?Cm(s,t,e,this.asst):t:null;(s.D&&!s.me||s.me&&(this.auto||s.fin))&&(r=s.me&&!this.auto?(this.auto2??(this.auto2=(this.plan2=Qc(e,s.spec),Kc(.5,this.rnd,0))),mf(this.auto2,s,e,this.plan2,n,this.cars)):e.open?this.parkBot(s):mf(s.me?this.auto:s.D,s,e,s.me?this.plan:s.plan,n,this.cars)),s.fin&&r&&(r.boost=!1,s.v>20&&(r.gas=0)),Tm(s,r,e,n),e.open?s.me:(Math.abs(s.v)<2.2&&!(s.me&&t.brake)?s.stuck+=n:s.stuck=0,s.stuck>1.6&&this.reset(s))}for(let s=0;s<this.cars.length;s++)for(let r=s+1;r<this.cars.length;r++){let o=this.cars[s],a=this.cars[r];if(o.out||a.out)continue;let l=Em(o,a);l>1.5&&(o.me||a.me)&&this.emit("bump",l)}this.mode==="race"?this.race():this.mode==="gates"?this.gates():this.mode==="time"?this.time(n):this.drift(n),this.order()}coast(t,e){t.ev.length=0}reset(t){let e=this.T;if(t.stuck=0,e.open){t.x=-20,t.z=-42,t.th=t.phi=Math.PI/2,t.v=0,t.dir=0;return}let n=t.prog;Ma(t,e,t.L.s,0),t.prog=n,t.v=9}order(){this.rank=this.cars.slice().sort((t,e)=>t.fin&&e.fin?t.fin-e.fin:t.fin?-1:e.fin?1:t.out&&e.out?e.out-t.out:t.out?1:e.out?-1:e.prog-t.prog),this.rank.forEach((t,e)=>t.pos=e+1)}race(){let t=0;for(let e of this.cars)if(!e.fin){let n=Math.floor(e.prog/this.T.len);n>e.lap&&(e.lap=n,e.me&&n<this.laps&&this.emit("lap",n)),e.prog>=this.total?(e.fin=this.t-(e.prog-this.total)/Math.max(e.v,1),e.me&&(this.done=!0,this.emit("finish"))):t++}this.over=t===0}gates(){let t=this.cars.filter(n=>!n.out);if(t.length===1){this.over||(t[0].fin=this.t,this.over=!0,t[0].me&&(this.done=!0),this.emit("finish"));return}if(t.filter(n=>n.prog>=this.next).length>=t.length-1){let n=t.find(s=>s.prog<this.next)||t.sort((s,r)=>s.prog-r.prog)[0];n.out=this.t,this.gate++,this.next+=this.gap,this.emit("gate",n),n.me&&(this.done=!0,this.emit("finish"))}}time(t){let e=this.me,n=this.T;if(!this.started){e.prog>=0&&(this.started=!0,this.lapT=e.prog/Math.max(e.v,1),this.rec=[],this.recT=0,this.emit("start"));return}if(this.lapT+=t,this.recT-=t,this.recT<=0&&(this.recT+=.1,this.rec.push(Math.round(e.x*20),Math.round(e.z*20),Math.round(e.th*100),Math.round(e.y*20))),e.prog>=n.len){e.prog-=n.len;let s=e.prog/Math.max(e.v,1),r=this.lapT-s;this.laps++,this.last=r;let o=this.rec,a=!1;(!this.best||r<this.best)&&(this.best=r,this.ghost=o,a=!0),this.emit("laptime",{t:r,best:a,rec:o}),this.lapT=s,this.rec=[],this.recT=0}else e.prog<-5&&this.started&&e.prog<-60&&(Ma(e,n,-46,0),e.prog=-46,this.started=!1)}ghostAt(t){let e=this.ghost;if(!e||!this.started)return null;let n=e.length/4,s=t*10,r=Math.floor(s);if(r>=n-1)return null;let o=s-r,a=r*4,l=a+4;return{x:(e[a]+(e[l]-e[a])*o)/20,z:(e[a+1]+(e[l+1]-e[a+1])*o)/20,th:e[a+2]/100+_e(e[l+2]/100-e[a+2]/100)*o,y:(e[a+3]+(e[l+3]-e[a+3])*o)/20}}drift(t){let e=this.me,n=this.mode==="skill";if(this.done)return;let s=Math.abs(e.b);if(e.dir&&e.v>9&&s>.16){this.combo+=s/.6*(e.v/24)*260*t*this.mult,this.quiet=0;for(let r of e.ev)r==="flip"&&(this.mult=Math.min(6,this.mult+.5),this.emit("mult",this.mult))}else this.combo>0&&(this.quiet+=t,this.quiet>1.3&&this.cash());if(e.ev.includes("wall")&&this.combo>0&&(this.emit("lost",Math.round(this.combo)),this.combo=0,this.mult=1),n){let r=yi[this.gi%yi.length],o=e.x-r[0],a=e.z-r[1],l=o*Math.sin(r[2])+a*Math.cos(r[2]),c=o*Math.cos(r[2])-a*Math.sin(r[2]);if(Math.abs(c)<By&&Math.abs(l)<1.2){let h=e.dir&&s>.16?Math.round(300+Math.min(1,s/.8)*500):120;this.combo+=h*this.mult,this.mult=Math.min(6,this.mult+(h>120?.5:0)),this.quiet=0,this.passed++,this.gi++,this.emit("pass",{p:h,slide:h>120})}this.left-=t,this.left<=0&&(this.left=0,this.cash(),this.done=!0,this.emit("finish"))}}cash(){if(this.combo<=0)return;let t=Math.round(this.combo);this.bank+=t,this.combo=0,this.mult=1,this.emit("bank",t)}parkBot(t){let e=yi[this.gi%yi.length],n=this.auto.inp,s=e[0],r=e[1],o=_e(Math.atan2(s-t.x,r-t.z)-t.phi),a=Math.hypot(s-t.x,r-t.z),l=0;for(let h of this.T.isl){let u=h[0]-t.x,d=h[1]-t.z,f=Math.hypot(u,d),g=_e(Math.atan2(u,d)-t.phi);f<h[2]+16&&f<a&&Math.abs(g)<.9&&(l-=Math.sign(g||1)*(1.1-Math.abs(g))*1.3)}let c=o+l;return n.brake=t.v>23&&Math.abs(c)>.8,n.gas=t.v>22?0:1,n.boost=!1,t.dir===0?(n.st=ie(c*2.2,-1,1),n.drift=Math.abs(c)>.32&&t.v>11):(n.drift=c*t.dir>.5,n.st=ie(c*1.9,-1,1)),n}settle(t=90){let e=0;for(;!this.over&&e<t/Jn;){let n=this.done;this.step({st:0}),e++}return this.rank}},By=5,yi=[[22,-40,1.57],[62,-16,0],[44,38,-1.57],[14,18,-2.2],[-20,34,-1.57],[-62,8,3.14],[-44,-38,1.57],[-20,-12,.6],[18,14,1.57],[58,16,3.14],[24,-18,-1.9],[-24,-22,-1.57],[-60,-4,0],[-22,16,1.57]];function qe(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new fe;l.morphTargetsRelative=a;let c=0;for(let h=0;h<i.length;++h){let u=i[h],d=0,f=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let g in u.attributes){if(!n.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+g+'" attribute exists among all geometries, or in none of them.'),null;r[g]===void 0&&(r[g]=[]),r[g].push(u.attributes[g]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let g in u.morphAttributes){if(!s.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[g].length!==i[0].morphAttributes[g].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+g+'" morph attribute.'),null;o[g]===void 0&&(o[g]=[]),o[g].push(u.morphAttributes[g]),f++}if(f!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let g;if(e)g=u.index.count;else if(u.attributes.position!==void 0)g=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,g,h),c+=g}}if(e){let h=0,u=[];for(let d=0;d<i.length;++d){let f=i[d].index;for(let g=0;g<f.count;++g)u.push(f.getX(g)+h);h+=i[d].attributes.position.count}l.setIndex(u)}for(let h in r){let u=Pm(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){let f=[];for(let x=0;x<o[h].length;++x)f.push(o[h][x][d]);let g=Pm(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}}return l}function Pm(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let u=h.isInterleavedBufferAttribute?In:h.gpuType;if(s===-1&&(s=u),s!==u)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new Xe(o,e,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let u=l/e;for(let d=0,f=h.count;d<f;d++)for(let g=0;g<e;g++){let x=h.getComponent(d,g);a.setComponent(d+u,g,x)}}else o.set(h.array,l);l+=h.count*e}return s!==void 0&&(a.gpuType=s),a}var zy=new Float64Array(1),Uw=new Int32Array(zy.buffer);var ba=new z;function ai(i,t,e,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;ba.copy(t),ba[n]=0,ba.normalize();let c=.5*o/(o+a),h=1-ba.angleTo(i)/l;return Math.sign(ba[e])===1?h*c:a/(o+a)+c+c*(1-h)}var sh=class i extends Ve{constructor(t=1,e=1,n=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new z,c=new z,h=new z(t,e,n).divideScalar(2).subScalar(r),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,g=u.length/6,x=new z,m=.5/o;for(let p=0,v=0;p<u.length;p+=3,v+=2)switch(l.fromArray(u,p),c.copy(l),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),u[p+0]=h.x*Math.sign(l.x)+c.x*r,u[p+1]=h.y*Math.sign(l.y)+c.y*r,u[p+2]=h.z*Math.sign(l.z)+c.z*r,d[p+0]=c.x,d[p+1]=c.y,d[p+2]=c.z,Math.floor(p/g)){case 0:x.set(1,0,0),f[v+0]=ai(x,c,"z","y",r,n),f[v+1]=1-ai(x,c,"y","z",r,e);break;case 1:x.set(-1,0,0),f[v+0]=1-ai(x,c,"z","y",r,n),f[v+1]=1-ai(x,c,"y","z",r,e);break;case 2:x.set(0,1,0),f[v+0]=1-ai(x,c,"x","z",r,t),f[v+1]=ai(x,c,"z","x",r,n);break;case 3:x.set(0,-1,0),f[v+0]=1-ai(x,c,"x","z",r,t),f[v+1]=1-ai(x,c,"z","x",r,n);break;case 4:x.set(0,0,1),f[v+0]=1-ai(x,c,"x","y",r,t),f[v+1]=1-ai(x,c,"y","x",r,e);break;case 5:x.set(0,0,-1),f[v+0]=ai(x,c,"x","y",r,t),f[v+1]=1-ai(x,c,"y","x",r,e);break}}static fromJSON(t){return new i(t.width,t.height,t.depth,t.segments,t.radius)}};var ro=[["פטרול","#0f5a5c",.25],["לימון","#e0a013",.15],["חול","#d9c7a0",.1],["ים","#1c5fa8",.25],["לבנה","#ece8dd",.1],["זית","#6b7436",.2],["בוגנוויליה","#b3235f",.25],["חרס","#b4532a",.15],["לילה","#1a2030",.45],["טורקיז","#2aa6a0",.2],["נחושת","#a8613a",.7],["זהב","#c9973a",.8]],rh=["פלדה","חמישה קרניים","רשת","צלחת","כוכב","זהב עמוק"],ky=(...i)=>new z(...i),gf=(i,t,e)=>i<t?t:i>e?e:i;function oo(i){return i=i.slice().sort((t,e)=>t[0]-e[0]),t=>{if(t<=i[0][0])return i[0][1];for(let e=0;e<i.length-1;e++)if(t<=i[e+1][0]){let n=(t-i[e][0])/(i[e+1][0]-i[e][0]);return i[e][1]+(i[e+1][1]-i[e][1])*(n*n*(3-2*n))}return i[i.length-1][1]}}function Lm(i,t){let e=new fe;return e.setAttribute("position",new Lt(i,3)),e.setIndex(t),e.computeVertexNormals(),e}var _n=.415,yf=.345;function Gy(i){let t=i.len/2,e=oo(i.top),n=oo(i.w),s=i.low??.2,r=i.rf??.2,o=i.rr??.18,a=[],l=i.wb/2;for(let b of[0,.06,.16,.3,.46,.64,.82,1])a.push(t-r*b*1,-t+o*b*1);for(let b of[l,-l]){for(let y=0;y<=12;y++)a.push(b+_n*Math.cos(Math.PI*y/12));a.push(b+_n+.012,b-_n-.012)}for(let b=-t+.25;b<t-.2;b+=.13)Math.abs(Math.abs(b)-l)>_n+.04&&a.push(b);a.sort((b,y)=>y-b);let c=5,h=9,u=(c+h)*2+1,d=[],f=(u-1)/2,g=i.n||4.2,x=(b,y)=>b>=y?0:y-Math.sqrt(Math.max(0,y*y-(y-b)*(y-b)));for(let b of a){let y=Math.max(x(t-b,r),x(b+t,o)),_=e(b)-y*.8,S=n(b)-y,R=s+y*.45;for(let L of[l,-l]){let N=Math.abs(b-L);N<_n&&(R=Math.max(R,yf+Math.sqrt(_n*_n-N*N)))}let E=Math.max(R+.02,s+(_-s)*(i.waist??.5));for(let L=0;L<u;L++){let N=Math.abs(L-f),C=L<f?1:-1,D,F;if(N>=h){let X=(f-N)/c;F=R+(E-R)*X;let W=gf((E-F)/(E-s+.01),0,1);D=S*(1-.075*W*W)}else{let X=N/h*Math.PI/2,W=Math.pow(Math.sin(X),2/g),q=Math.pow(Math.cos(X),2/g);D=S*W,F=E+(_-E)*q+(i.crown??.03)*(1-W*W)}let I=b,U=D/S;b>0?I-=(i.bow??.1)*U*U*gf((b-t+.7)/.7,0,1):I+=(i.bowr??.06)*U*U*gf((-b-t+.7)/.7,0,1),d.push(D*C,F,I)}}let m=[],p=[],v=a.length;for(let b=0;b<v-1;b++)for(let y=0;y<u-1;y++){let _=b*u+y,S=_+1,R=_+u,E=R+1,L=Math.abs(d[_*3]+d[S*3])/2,N=Math.abs(y+.5-f)<h-2;(i.stripe&&N&&L<i.stripe?p:m).push(_,R,S,S,R,E)}for(let[b,y]of[[0,1],[v-1,0]]){let _=d.length/3;d.push(0,(d[(b*u+f)*3+1]+d[b*u*3+1])/2,d[(b*u+f)*3+2]),y?m.push(_,b*u+u-1,b*u):m.push(_,b*u,b*u+u-1);for(let S=0;S<u-1;S++){let R=b*u+S,E=R+1;y?m.push(_,R,E):m.push(_,E,R)}}let w=Lm(d,m.concat(p)),M={main:w.clone().setIndex(m)};return p.length&&(M.stripe=w.clone().setIndex(p)),M}function Vy(i){let t=[],e=i.r??.13,n=(x,m,p)=>{for(let v=0;v<x;v++)t.push([m,v/x,p,(v+1)/x])},s=i.b??.02;n(6,x=>[1-2*x,1,0],"glass"),n(4,x=>[-1,1,x],"frame");let r=[[0,.06,1,"frame"],[.06,.5+s-.045,4,"win"],[.5+s-.045,.5+s+.045,1,"frame"],[.5+s+.045,.94,4,i.van?"frame":"win"],[.94,1,1,"frame"]];for(let[x,m,p,v]of r)n(p,w=>[-1,1-2*(x+(m-x)*w),2],v);n(4,x=>[-1,-1,3+x],"frame"),n(6,x=>[-1+2*x,-1,4.5],"rear"),n(4,x=>[1,-1,5+x],"frame");for(let[x,m,p,v]of r.slice().reverse())n(p,w=>[1,1-2*(m+(x-m)*w),6.5],v);n(4,x=>[1,1,7+x],"frame");let o=[[0,0],[.1,0],[.3,0],[.55,0],[.8,0],[.86,0]],a=i.rr??.13;for(let x=1;x<=5;x++){let m=x/5*Math.PI/2;o.push([1,a*(1-Math.cos(m)),Math.sin(m)])}o.push([1,.2,1,1],[1,.6,1,1],[1,1,1,1]);let l=[],c=t.length,h=i.y1-i.y0;o.forEach(([x,m,p,v],w)=>{let M=p!==void 0,b=M?1:x,y=i.z0f+(i.z1f-i.z0f)*Math.min(1,b*1),_=i.z0r+(i.z1r-i.z0r)*b,S=i.w0+(i.w1-i.w0)*b,R=(y+_)/2,E=(y-_)/2,L=S,N=i.y0+h*(M?.86+.14*0:x),C=0;M&&(N=i.y0+h*.86+h*(1-.86)*p,C=v?0:m,v&&(N+=(i.crown??.035)*(1-(1-m)*(1-m)))),M&&(E=(i.z0f+(i.z1f-i.z0f)*.93-(i.z0r+(i.z1r-i.z0r)*.93))/2,L=i.w0+(i.w1-i.w0)*.93);let D=M?(i.z0f+(i.z1f-i.z0f)*.93+(i.z0r+(i.z1r-i.z0r)*.93))/2:R,F=L-C,I=E-C;if(v){let X=(1-m)/1;F=(L-a)*X,I=(E-a)*X}let U=v?Math.min(e,F,I):Math.max(.02,e-C*.2);for(let[X,W]of t){let q=X(W),k,$,et=q[2],O=Math.max(0,F-U),Y=Math.max(0,I-U);if(et===0)k=q[0]*O,$=I;else if(et<=1){let lt=et*Math.PI/2;k=-O-U*Math.sin(lt),$=Y+U*Math.cos(lt)}else if(et===2)k=-F,$=q[1]*Y;else if(et<=4){let lt=(et-3)*Math.PI/2;k=-O-U*Math.cos(lt),$=-Y-U*Math.sin(lt)}else if(et===4.5)k=q[0]*O,$=-I;else if(et<=6){let lt=(et-5)*Math.PI/2;k=O+U*Math.sin(lt),$=-Y-U*Math.cos(lt)}else if(et===6.5)k=F,$=q[1]*Y;else{let lt=(et-7)*Math.PI/2;k=O+U*Math.cos(lt),$=Y+U*Math.sin(lt)}let at=(i.bow??.05)*(1-($/(I||1))**2)*(v?0:1);k+=Math.sign(k)*at*Math.abs(k)/(F||1)*(et===2||et===6.5?1:.3),$+=($>0?1:-1)*(i.bowf??.07)*(1-(k/(F||1))**2)*(et===0||et===4.5?1:0)*(v?.5:1),l.push(k,N,D+$)}});let u=[],d=[],f=[];for(let x=0;x<o.length-1;x++)for(let m=0;m<c;m++){let p=x*c+m,v=x*c+(m+1)%c,w=p+c,M=v+c,b=t[m][2],y=x>=1&&x<=3&&b!=="frame";(x>=5?f:y?d:u).push(p,w,v,v,w,M)}let g=Lm(l,u.concat(d,f));return{frame:g.clone().setIndex(u),glass:g.clone().setIndex(d),roof:g.clone().setIndex(f)}}var Te=(i,t)=>{i=i.index?i.toNonIndexed():i;let e=new kt(t),n=i.attributes.position.count,s=new Float32Array(n*3);for(let r=0;r<n;r++)s[r*3]=e.r,s[r*3+1]=e.g,s[r*3+2]=e.b;return i.setAttribute("color",new Lt(s,3)),i.deleteAttribute("uv"),i},ht=(i,t,e,n,s=0,r=0,o=0)=>(s&&i.rotateX(s),r&&i.rotateY(r),o&&i.rotateZ(o),i.translate(t,e,n)),Tt=(i,t,e,n=.03)=>vn&&Math.min(i,t,e)<.07?new Ve(i,t,e):new sh(i,t,e,!vn&&(i>.2&&t>.1||n>.04)?2:1,Math.min(n,i/2.01,t/2.01,e/2.01)),$n=(i,t,e=20,n=i)=>new nn(i,n,t,so(e)),zi=(i,t,e=20,n=!1)=>new ri(new Yn(i.map(s=>ky(...s)),n,"catmullrom",.2),so(e),t,vn?5:7,n),vn=!1,so=i=>vn?Math.max(6,Math.round(i*.5)):i,Fe="#17181b",Sa="#2a2c30",Bn="#c9ccd0";var Hy=(i,t,e,n=.075)=>{let s=[[_n-.012,0],[_n-.012,e],[_n+.018,e+.022],[_n+n*.7,e+.014],[_n+n,e-.03],[_n+n+.012,0]].reverse().map(o=>new ct(o[0],o[1])),r=new _i(s,vn?12:22,Math.PI-.1,Math.PI+.2);return r.rotateZ(-Math.PI/2),i<0&&r.rotateY(Math.PI),r.translate(i,yf,t)},ys=(i,t,e)=>[[1.7,i],[1,t],[0,t-.012],[-1,t+.01],[-1.7,e]],Wy={tzabar:{len:3.24,wb:2.02,top:[[1.62,.76],[1.3,.82],[.8,.885],[.5,.91],[-1.62,.9]],w:ys(.74,.8,.77),n:5,waist:.56,rf:.16,rr:.13,bow:.08,cab:{z0f:.8,z1f:.36,z0r:-1.58,z1r:-1.4,w0:.755,w1:.62,y0:.86,y1:1.43,b:0,r:.1},two:1,fl:"dark",lamp:["round",.56,.6,.135],tail:["round",.6,.66,.095],spo:"roof",grille:[.62,.13,.6],extra:"tz"},limon:{len:3.2,wb:2,top:[[1.6,.6],[1.25,.72],[.95,.8],[.45,.84],[-.6,.86],[-1,.84],[-1.6,.62]],w:ys(.66,.81,.68),n:3,waist:.55,rf:.3,rr:.34,bow:.2,bowr:.16,crown:.02,cab:{z0f:.62,z1f:.05,z0r:-1.24,z1r:-.52,w0:.7,w1:.5,y0:.8,y1:1.3,b:-.03,r:.17,rr:.17,crown:.022},two:1,fl:"dark",lamp:["round",.53,.6,.15],tail:["round",.5,.56,.075],spo:"duck",grille:[.66,.15,.44],extra:"li"},argaz:{len:3,wb:1.94,top:[[1.5,.84],[1.3,.93],[1,.97],[-1.5,.97]],w:ys(.75,.79,.78),n:6,waist:.6,rf:.13,rr:.1,bow:.07,cab:{z0f:1.34,z1f:.98,z0r:-1.47,z1r:-1.43,w0:.765,w1:.69,y0:.92,y1:1.7,b:-.1,r:.1,van:1,rr:.11},two:0,fl:"dark",lamp:["round",.55,.64,.115],tail:["tall",.68,.8,.1],spo:"",grille:[.56,.09,.64],extra:"ar"},haruv:{len:3.36,wb:2.1,top:[[1.68,.78],[1.35,.85],[.8,.9],[.4,.92],[-.3,.92],[-1.68,.9]],w:ys(.75,.8,.78),n:5.4,waist:.58,rf:.15,rr:.08,bow:.07,cab:{z0f:.78,z1f:.46,z0r:-.42,z1r:-.32,w0:.75,w1:.63,y0:.88,y1:1.46,b:.44,r:.1},two:0,fl:"dark",lamp:["round",.56,.62,.125],tail:["tall",.7,.66,.09],spo:"",grille:[.7,.15,.6],extra:"ha"},savta:{len:3.4,wb:2.06,top:[[1.7,.74],[1.35,.82],[.75,.86],[.3,.88],[-.8,.88],[-1.2,.84],[-1.7,.76]],w:ys(.73,.79,.74),n:4.6,waist:.55,rf:.17,rr:.17,bow:.08,cab:{z0f:.72,z1f:.3,z0r:-1.06,z1r:-.72,w0:.735,w1:.6,y0:.84,y1:1.38,b:0,r:.11},two:1,fl:"thin",lamp:["twin",.52,.62,.085],tail:["wide",.52,.64,.07],spo:"",grille:[.52,.12,.6],extra:"sa"},galshan:{len:3.1,wb:2,top:[[1.55,.68],[1.2,.8],[.6,.86],[.35,.86],[-.8,.86],[-1.55,.82]],w:ys(.66,.76,.7),n:3.8,waist:.55,rf:.24,rr:.18,bow:.13,open:1,two:1,stripe:0,fl:"big",lamp:["pod",.42,.8,.13],tail:["round",.52,.64,.07],spo:"",grille:[.4,.1,.55],extra:"ga"},duchifat:{len:3.34,wb:2.04,top:[[1.67,.62],[1.2,.74],[.7,.84],[.4,.87],[-1,.9],[-1.67,.87]],w:ys(.75,.8,.79),n:5.4,waist:.56,rf:.13,rr:.12,bow:.1,stripe:.2,cab:{z0f:.66,z1f:.16,z0r:-1.52,z1r:-1.06,w0:.745,w1:.59,y0:.84,y1:1.35,b:.02,r:.1},two:0,fl:"body",lamp:["rect",.54,.6,.12],tail:["rect",.55,.68,.09],spo:"wing",grille:[.56,.1,.5],extra:"du"},shual:{len:3.4,wb:2.08,top:[[1.7,.5],[1.35,.63],[.9,.73],[.2,.78],[-.7,.8],[-1.2,.78],[-1.7,.68]],w:ys(.7,.83,.76),n:3.8,waist:.56,rf:.2,rr:.15,bow:.17,low:.17,stripe:0,cab:{z0f:.36,z1f:-.2,z0r:-1.42,z1r:-.72,w0:.71,w1:.51,y0:.74,y1:1.17,b:-.04,r:.14,rr:.13,crown:.018},two:1,fl:"body",lamp:["slit",.52,.6,.1],tail:["bar",0,.62,.05],spo:"lip",grille:[.8,.12,.38],extra:"sh"}},io=(i,t=vn?16:26)=>new _i(i.map(e=>new ct(e[0],e[1])),t),xf=[];function Xy(i,t=.27,e=.345){let n=[],s=t/2,r=e*.66;n.push(Te(io([[r*.98,-s],[e*.9,-s],[e*.985,-s*.78],[e,-s*.5],[e*.975,-s*.47],[e*.975,-s*.4],[e,-s*.37],[e,-.012],[e*.975,-.008],[e*.975,.008],[e,.012],[e,s*.37],[e*.975,s*.4],[e*.975,s*.47],[e,s*.5],[e*.985,s*.78],[e*.9,s],[e*.74,s*1.02],[r,s*.93],[r*.98,s*.6]]),"#1b1b1d"));let o=["#b9bdc2","#d5d8dc","#3a3d42","#e7e3d8","#22252b","#c8963a"][i],a=i===5||i===2?"#e0b65c":"#dfe2e6";n.push(Te(io([[r*1,s*.9],[r*1,s*1],[r*.93,s*1],[r*.9,s*.75],[r*.88,i===5?-s*.1:s*.2]]),a)),n.push(Te(io([[r*.9,s*0],[r*.5,-s*.05],[.001,-s*.05]]),i===3?o:"#101113")),n.push(Te(ht($n(r*.62,.02),0,s*.05,0),"#7a7d82"));let l=i===5?s*.12:s*.42,c=(u,d,f,g,x=.9)=>{for(let m=0;m<u;m++){let p=Tt(r*x,f,d,.012);p.translate(r*x*.5,l,0),p.rotateY(m/u*Math.PI*2),n.push(Te(p,g))}};if(i===0){n.push(Te(io([[r*.9,l-.02],[r*.82,l+.02],[r*.55,l+.05],[r*.3,l+.03],[.001,l+.03]]),o));for(let u=0;u<8&&!vn;u++)n.push(Te(ht($n(.022,.03,10),Math.cos(u/8*6.283)*r*.68,l+.035,Math.sin(u/8*6.283)*r*.68),"#1a1b1d"))}if((i===1||i===5)&&c(5,.062,.05,o),i===2)for(let u=0;u<10;u++)for(let d of[-1,1]){let f=Tt(r*.92,.028,.018,.006);f.translate(r*.46,0,0),f.rotateY(d*.28),f.translate(0,l,0),f.rotateY(u/10*Math.PI*2),n.push(Te(f,u%1?o:"#c79a45"))}if(i===3){n.push(Te(io([[r*.9,l-.01],[r*.7,l+.045],[r*.3,l+.06],[.001,l+.065]]),o));for(let u=0;u<3;u++)n.push(Te(io([[r*(.78-u*.16),l+.05+u*.006],[r*(.75-u*.16),l+.056+u*.006],[r*(.72-u*.16),l+.05+u*.006]]),"#9a968b"))}i===4&&(c(6,.04,.06,"#c9ccd0"),c(6,.09,.035,o,.7)),n.push(Te(ht($n(.042,.05,14),0,l+.03,0),i===5?"#3a2c14":"#c9ccd0"));for(let u=0;u<5&&!vn;u++)n.push(Te(ht($n(.009,.03,6),Math.cos(u/5*6.283)*.062,l+.03,Math.sin(u/5*6.283)*.062),"#303338"));let h=qe(n);return h.rotateZ(-Math.PI/2),h}var qy=(i,t)=>{let e=i+(t?10:0);return xf[e]||(vn=t,xf[e]=Xy(i),vn=!1),xf[e]},_f={};function Yy(i,t=!1){let e=i+(t?"_":"");if(_f[e])return _f[e];vn=t;let n=Wy[i],s=Gy(n),r=[s.main],o=[],a=[],l=[],c=[],h=[],u=oo(n.w),d=oo(n.top),f=n.len/2,g=n.wb/2;if(s.stripe&&o.push(s.stripe),n.cab){let I=Vy(n.cab);r.push(I.frame),l.push(I.glass),(n.two?o:r).push(I.roof)}let x=(I,U)=>a.push(Te(I,U));x(ht(Tt(1.06,.34,n.len-.42,.05),0,.38,0),"#0d0d0f"),x(ht(Tt(1,.3,n.wb+.62,.05),0,n.extra==="li"||n.extra==="sh"?.5:.62,0),"#0d0d0f"),x(ht(Tt(u(0)*2-.1,.09,n.len-.5,.03),0,.215,0),Sa);for(let I of[1,-1]){let U=n.wb-_n*2-.06;(n.fl==="body"?r:a).push(n.fl==="body"?ht(Tt(.1,.1,U,.035),I*(u(0)-.005),.245,0):Te(ht(Tt(.1,.1,U,.035),I*(u(0)-.005),.245,0),Fe));for(let X of[g,-g]){let W=n.fl==="thin"?.03:n.fl==="big"?.17:.085,q=Hy(I*(u(X)-.03),X,W,n.fl==="thin"?.04:.085);if(n.fl==="body"?r.push(q):n.fl==="thin"?a.push(Te(q,Bn)):a.push(Te(q,Fe)),!vn&&(n.fl==="dark"||n.fl==="big"))for(let k=0;k<5;k++){let $=.35+k*(Math.PI-.7)/4;x(ht(new sn(.013,8,6),I*(u(X)-.03+W+.014),yf+Math.sin($)*(_n+.045),X+Math.cos($)*(_n+.045)),"#8d9096")}}}let m=(I,U,X,W,q)=>{x(ht(Tt(W,.13,.16,.05),0,X,I-U*.02),q);for(let k of[1,-1])x(ht(Tt(.16,.125,.42,.05),k*(W/2-.03),X,I-U*.24,0,k*U*.12),q)},p=u(f)*2+.02;if(n.extra==="sa")for(let I of[1,-1]){x(zi([[-.8,.4,I*(f-.4)],[-.74,.4,I*(f-.04)],[-.4,.4,I*(f+.05)],[.4,.4,I*(f+.05)],[.74,.4,I*(f-.04)],[.8,.4,I*(f-.4)]],.052,36),Bn);for(let U of[.34,-.34])x(ht(Tt(.07,.18,.06),U,.41,I*(f+.08)),Bn)}else if(n.extra==="ga")for(let I of[1,-1])x(zi([[-.5,.3,I*(f-.1)],[-.52,.4,I*(f+.08)],[0,.42,I*(f+.13)],[.52,.4,I*(f+.08)],[.5,.3,I*(f-.1)]],.04,30),"#e6e2d6"),x(zi([[-.3,.41,I*(f+.1)],[-.27,.62,I*(f+.07)],[0,.64,I*(f+.08)],[.27,.62,I*(f+.07)],[.3,.41,I*(f+.1)]],.028,24),"#e6e2d6");else m(f-.04,1,.335,p,Fe),m(-f+.04,-1,.36,p,Fe),x(ht(Tt(p-.22,.035,.6,.012),0,.222,f-.33),Sa);let v=f+.004,w=n.grille;x(ht(Tt(w[0],w[1]+.03,.05,.03),0,w[2],v-.012),n.extra==="sa"||n.extra==="li"?Bn:Fe),x(ht(Tt(w[0]-.05,w[1]-.02,.05,.02),0,w[2],v+.002),"#08080a");for(let I=0;I<3;I++)x(ht(Tt(w[0]-.07,.012,.05,.005),0,w[2]-w[1]/2+.03+I*(w[1]-.05)/2,v+.006),n.extra==="sa"?Bn:"#33363b");let M=I=>f-(n.bow??.1)*(I/u(f))**2,[b,y,_,S]=n.lamp;for(let I of[1,-1]){let U=M(y)-.01,X=(W,q,k,$,et="#e9e2cc")=>{x(ht($n($*1.16,.12,26,$*1.05),W,q,k-.03,Math.PI/2),n.extra==="tz"||n.extra==="ar"?Fe:Bn),x(ht(new Dn($*1.04,$*.13,vn?5:8,so(26)),W,q,k+.03),Bn);let O=new sn($,so(20),so(10),0,6.283,0,Math.PI/2);O.scale(1,.42,1),c.push(Te(ht(O,W,q,k+.02,Math.PI/2),et)),vn||(x(ht(new Dn($*.55,$*.035,5,20),W,q,k+.02+$*.34),"#8f897a"),x(ht(new sn($*.16,8,6),W,q,k+.02+$*.4),"#8f897a"))};if(b==="round"&&X(I*y,_,U-.02,S),b==="twin"&&(X(I*(y+.055),_,U-.02,S),X(I*(y-.135),_,U+0,S*.86,"#e6d29a")),b==="pod"){x(ht($n(S*1.12,.2,24,S*.6),I*y,_+.04,1.24,Math.PI/2),Bn);let W=new sn(S,20,10,0,6.283,0,Math.PI/2);W.scale(1,.4,1),c.push(Te(ht(W,I*y,_+.04,1.335,Math.PI/2),"#fff1cf"))}b==="rect"&&(x(ht(Tt(.33,.18,.08,.03),I*y,_,U-0,0,I*.12),Fe),c.push(Te(ht(Tt(.27,.12,.08,.03),I*y,_,U+.02,0,I*.12),"#fff1cf"))),b==="slit"&&(x(ht(Tt(.36,.11,.1,.03),I*y,_,U-0,0,I*.24,-I*.1),Fe),c.push(Te(ht(Tt(.31,.05,.1,.02),I*y,_+.012,U+.014,0,I*.24,-I*.1),"#eaf4ff"))),x(ht(Tt(.1,.05,.05,.02),I*(p/2-.1),.345,f+.03),"#e08a1c")}let R=I=>-f+(n.bowr??.06)*(I/u(-f))**2,[E,L,N,C]=n.tail;for(let I of[1,-1]){let U=R(L)+.012,X="#ff2a1c",W="#ff8a1c";if(E==="round"){x(ht(new Dn(C*1.05,C*.16,vn?5:8,so(22)),I*L,N,U-.02),Bn);let q=new sn(C,18,8,0,6.283,0,Math.PI/2);q.scale(1,.4,1),h.push(Te(ht(q,I*L,N,U-.012,-Math.PI/2),X))}E==="tall"&&(x(ht(Tt(C*1.35,.3,.06,.02),I*L,N,U),Fe),h.push(Te(ht(Tt(C,.15,.07,.02),I*L,N+.055,U-.008),X)),h.push(Te(ht(Tt(C,.075,.07,.02),I*L,N-.07,U-.008),W))),(E==="wide"||E==="rect")&&(x(ht(Tt(.36,C*2.1,.06,.02),I*L,N,U),E==="wide"?Bn:Fe),h.push(Te(ht(Tt(.22,C*1.6,.07,.02),I*(L-.045),N,U-.008),X)),h.push(Te(ht(Tt(.07,C*1.6,.07,.02),I*(L+.12),N,U-.004),W)))}E==="bar"&&(x(ht(Tt(1.36,.12,.06,.03),0,N,-f+.02),Fe),h.push(Te(ht(Tt(1.26,.045,.07,.02),0,N,-f+.008),"#ff2a1c"))),x(ht(Tt(.4,.12,.02,.012),0,n.extra==="li"?.42:.5,-f-.012),"#e9e4d4");for(let I of n.extra==="du"||n.extra==="li"?[.24,.36]:n.extra==="sh"?[.12,-.12]:[.4])x(ht($n(.045,.22,16),I,.265,-f-.02,Math.PI/2),"#a5a8ad"),x(ht($n(.034,.01,14),I,.265,-f-.128,Math.PI/2),"#050505");if(n.cab){let I=n.cab,U=I.z0f-.2;for(let X of[1,-1]){let W=u(0)-.012;for(let et of n.extra==="ha"?[I.z0f-.12,-.34]:[I.z0f-.12,I.van?-.05:-.46]){let O=[],Y=I.y0-.035;for(let at=0;at<=5;at++){let lt=.3+(Y-.3)*at/5;O.push([X*(vf(n,et,lt)-.002),lt,et])}x(zi(O,.007,8),"#08080a")}let q=I.y0-.13,k=-.28+(I.van?.38:n.extra==="ha"?.12:0);x(ht(Tt(.03,.028,.13,.012),X*(vf(n,k,q)+.008),q,k),n.fl==="thin"?Bn:Fe),x(ht(Tt(.13,.03,.04,.012),X*(I.w0+.05),I.y0+.1,U),Fe);let $=Tt(.15,.115,.1,.04);(n.two?o:r).push(ht($,X*(I.w0+.16),I.y0+.14,U)),x(ht(Tt(.12,.085,.02,.02),X*(I.w0+.16),I.y0+.14,U-.048),"#8fa3b0")}for(let X of[.28,-.14])x(ht(Tt(.4,.014,.014,.005),X,I.y0+.075,I.z0f+.035,0,0,.1),Fe)}Zy[n.extra]?.({add:x,paint:r,two:o,glass:l,gf:c,gr:h,h:f,W:u,T:d,D:n});let D=I=>{I=I.index?I.toNonIndexed():I;for(let U of Object.keys(I.attributes))U!=="position"&&U!=="normal"&&I.deleteAttribute(U);return I},F=(I,U)=>I.length?qe(U?I:I.map(D)):null;return vn=!1,_f[e]={paint:F(r),two:F(o),glass:F(l),trim:F(a,1),gf:F(c,1),gr:F(h,1),wz:g,wx:u(g)-.1,fl:n.fl,len:n.len}}function vf(i,t,e){let n=oo(i.top)(t),s=oo(i.w)(t),r=i.low??.2,o=r+(n-r)*(i.waist??.5),a=i.n||4.2;if(e<=o){let c=(o-e)/(o-r+.01);return s*(1-.075*c*c)}let l=Math.min(1,(e-o)/(n-o));return s*Math.pow(Math.max(0,1-Math.pow(l,a)),1/a)}var Zy={tz({add:i,two:t,paint:e}){t.push(ht(Tt(1.16,.035,.3,.015),0,1.435,-1.5,.1));for(let n of[1,-1])t.push(ht(Tt(.035,.1,.26,.012),n*.57,1.41,-1.5));e.push(ht(Tt(.34,.05,.34,.02),0,.905,1.02,.1)),i(ht(Tt(.26,.03,.03,.01),0,.915,1.185),"#08080a")},li({add:i,paint:t,two:e}){t.push(ht(Tt(1.12,.05,.26,.024),0,.8,-1.5,.3));for(let n of[1,-1])for(let s=0;s<4;s++)i(ht(Tt(.17,.016,.03,.006),n*.3,.822-s*.006,.98+s*.055,.1,n*.12),"#0a0a0b");for(let n=0;n<5;n++)i(ht(Tt(.5,.016,.026,.006),0,.868-n*.022,-1.02-n*.07,-.2),"#0a0a0b");for(let n of[1,-1])i(ht($n(.055,.06,16),n*.4,.42,1.56,Math.PI/2),"#e8d9a8")},ar({add:i,gf:t}){for(let s of[1,-1])i(zi([[s*.58,1.76,.86],[s*.6,1.76+.05,.7],[s*.6,1.76+.05,-1.3],[s*.58,1.76,-1.42]],.02,20),Fe);for(let s=0;s<5;s++)i(ht(Tt(1.18,.028,.05,.01),0,1.76+.045,.62-s*.46),Sa);let n="#9a6b3a";for(let s=0;s<3;s++)for(let r of[1,-1])i(ht(Tt(.78,.07,.022,.008),.05,1.76+.12+s*.085,-.38+r*.29),s%2?n:"#a97a45"),i(ht(Tt(.022,.07,.56,.008),.05+r*.39,1.76+.12+s*.085,-.38),s%2?"#8d6133":n);for(let s=0;s<9;s++)i(ht(new sn(.105,12,9),.05+(s%3-1)*.23+(s>5?.05:0),1.76+.27+(s>5?.05:0),-.38+(Math.floor(s/3)-1)*.18),s%2?"#e07b16":"#ea8d22");i(ht(Tt(.62,.1,.1,.04),0,1.76,.96),Fe);for(let s of[-.2,0,.2])t.push(Te(ht($n(.042,.02,14),s,1.76,1.015,Math.PI/2),"#ffe2a0"));i(ht(Tt(.012,.74,.012,.004),0,1.25,-1.485),"#0c0c0e")},ha({add:i}){let t="#8a5a30",e="#9d6b3b";i(ht(Tt(1.36,.03,1.02,.01),0,.925,-1.12),"#241a12");for(let n=0;n<3;n++){let s=.985+n*.095;for(let r of[1,-1])i(ht(Tt(.035,.08,1.1,.012),r*.715,s,-1.1),n%2?t:e);i(ht(Tt(1.46,.08,.035,.012),0,s,-1.645),n%2?e:t),i(ht(Tt(1.46,.08,.035,.012),0,s,-.56),t)}for(let n of[1,-1])for(let s of[-.6,-1.1,-1.6])i(ht(Tt(.03,.3,.05,.01),n*.742,1.07,s),Sa);i(ht(new Dn(.24,.085,12,28),-.28,1.06,-1.12,Math.PI/2),"#1b1b1d"),i(ht($n(.12,.05,18),-.28,1.06,-1.12),"#b9bdc2");for(let n of[[.32,-.86],[.36,-1.28]])i(ht(Tt(.42,.26,.34,.09),n[0],1.07,n[1],0,.2),"#c4a673"),i(ht($n(.035,.06,8),n[0],1.22,n[1]),"#7a5a30");i(zi([[-.62,.93,-.5],[-.6,1.5,-.5],[-.4,1.56,-.5],[.4,1.56,-.5],[.6,1.5,-.5],[.62,.93,-.5]],.032,34),Fe)},sa({add:i,D:t}){for(let e of[1,-1])i(zi([-.56,-.28,0,.28,.56].map(n=>[e*(vf(t,n,.56)+.004),.56,n]),.012,14),Bn);for(let e of[.42,-.42])i(ht(Tt(.03,.05,.9,.01),e,1.42,-.2),Bn);for(let e of[.12,-.52])i(ht(Tt(.94,.03,.04,.01),0,1.45,e),Bn);i(ht(Tt(.66,.18,.44,.05),.04,1.55,-.2),"#7a3b22"),i(ht(Tt(.68,.05,.46,.02),.04,1.555,-.2),"#5d2b18");for(let e of[-.14,.22])i(ht(Tt(.05,.19,.46,.01),e,1.552,-.2),"#c9a35a")},ga({add:i,two:t,glass:e,W:n}){i(ht(Tt(1.14,.06,1.24,.03),0,.865,-.34),"#0e0e10");let s="#e6e2d6";i(zi([[-.6,.84,.52],[-.56,1.27,.3],[-.44,1.33,.27],[.44,1.33,.27],[.56,1.27,.3],[.6,.84,.52]],.026,34),s);let r=Tt(1.08,.42,.014,.005);e.push(ht(r,0,1.08,.4,-.46)),i(zi([[-.6,.84,-.62],[-.6,1.38,-.62],[-.46,1.52,-.62],[.46,1.52,-.62],[.6,1.38,-.62],[.6,.84,-.62]],.036,40),s);for(let l of[1,-1])i(zi([[l*.52,1.46,-.62],[l*.56,1.2,-1.05],[l*.58,.84,-1.36]],.03,14),s);for(let l of[1,-1])i(ht(Tt(.42,.16,.44,.07),l*.28,.94,-.22),"#8c5a34"),i(ht(Tt(.42,.52,.14,.07),l*.28,1.14,-.46,-.16),"#9b663c");i(ht(new Dn(.14,.018,8,24),.28,1.06,.16,-.5),Fe),i(ht(new Vr(.155,.22,6,14),.28,1.16,-.32,-.12),"#26425c"),i(ht(new sn(.15,22,16),.28,1.47,-.29),"#e9e4d6"),i(ht(Tt(.25,.085,.16,.04),.28,1.47,-.21),"#101216"),i(ht(Tt(.05,.03,.31,.012),.28,1.61,-.29),"#d98a1e");for(let l of[1,-1])i(ht(new Vr(.045,.26,4,8),.28+l*.15,1.12,-.1,1.15,-l*.25),"#26425c");let o=new sn(1,28,14);o.scale(.23,.035,1.02);let a=o.attributes.position;for(let l=0;l<a.count;l++){let c=a.getZ(l);a.setY(l,a.getY(l)+c*c*.06)}o.computeVertexNormals(),i(ht(o,-.3,1.6,-.66,.1),"#2f9fa0"),i(ht(Tt(.03,.03,1.8,.01),-.3,1.625,-.66,.1),"#f1ead8");for(let l of[-.62,-1])i(ht(Tt(.3,.03,.05,.01),-.3,1.545,l),Fe)},du({add:i,two:t,paint:e,gf:n}){for(let s of[1,-1])i(ht(Tt(.03,.34,.22,.01),s*.56,1.06,-1.52,-.15),Fe),t.push(ht(Tt(.03,.2,.4,.012),s*.8,1.27,-1.58));t.push(ht(Tt(1.6,.04,.34,.018),0,1.25,-1.58,.14)),i(ht(Tt(1.5,.025,.1,.01),0,1.33,-1.66,.4),Fe),e.push(ht(Tt(.36,.09,.34,.04),0,1.375,-.14,.06)),i(ht(Tt(.29,.05,.03,.01),0,1.38,.03),"#070708");for(let[s,r]of[[-.3,.085],[-.1,.085],[.1,.085],[.3,.085]]){i(ht($n(r*1.12,.09,20,r*.8),s,.76,1.58,Math.PI/2),Fe);let o=new sn(r,16,8,0,6.283,0,Math.PI/2);o.scale(1,.35,1),n.push(Te(ht(o,s,.76,1.62,Math.PI/2),"#ffe9b8"))}for(let s of[1,-1])for(let r=0;r<3;r++)i(ht(Tt(.18,.018,.03,.006),s*.44,.845-r*.012,.92+r*.07,.14),"#0a0a0b");for(let s of[1,-1])i(ht(Tt(.02,.14,.22,.01),s*.795,.27,-.62),Sa)},sh({add:i,paint:t,two:e}){t.push(ht(Tt(1.24,.045,.2,.02),0,.8,-1.6,.35)),i(ht(Tt(1.2,.02,.05,.008),0,.835,-1.69,.35),Fe);for(let n of[1,-1]){i(ht(Tt(.03,.16,.34,.012),n*.815,.6,-.56,0,0,n*.05),"#0b0b0d");for(let s=0;s<3;s++)i(ht(Tt(.03,.012,.3,.004),n*.822,.55+s*.045,-.56),"#33363b")}for(let n=0;n<5;n++)i(ht(Tt(.6,.018,.05,.006),0,1.1-n*.063,-.82-n*.115,-.42),"#0c0d0f");for(let n=0;n<4;n++)i(ht(Tt(.03,.1,.22,.008),-.36+n*.24,.24,-1.66),Fe)}};function Dm(i,t){let e=i?ia:je,n=i?{clearcoat:1,clearcoatRoughness:.06}:{};return{paint:(s,r)=>new e({color:s,metalness:r,roughness:i?.4:.24,envMapIntensity:1.35,...n}),trim:new je({side:2,vertexColors:!0,metalness:.25,roughness:.42}),glass:new je({color:"#27333c",metalness:.85,roughness:.05,envMapIntensity:1.25}),gf:new je({vertexColors:!0,metalness:.1,roughness:.12,emissive:"#ffdf9a",emissiveIntensity:.12}),wheel:new je({vertexColors:!0,metalness:.35,roughness:.45})}}var Jy={"#ece8dd":"#1b2a3a","#d9c7a0":"#4a3524","#1a2030":"#c9973a"};function oh(i,t,e,n,s=!0,r=!1){let o=Yy(i,r),a=new Ze,l=new Ze,[,c,h]=ro[t%ro.length],u=n.paint(c,h),d=n.paint(Jy[c]||(i==="limon"||i==="shual"||i==="duchifat"?"#15171b":"#ece6d6"),.05),f=new Ge({vertexColors:!0}),g=(m,p,v)=>{if(!m)return;let w=new ae(m,p);return w.castShadow=s&&v,w.receiveShadow=!1,l.add(w),w};g(o.paint,u,1),g(o.two,d,1),g(o.glass,n.glass,1),g(o.trim,n.trim,!r),g(o.gf,n.gf),g(o.gr,f),a.add(l);let x=[];for(let[m,p]of[[1,1],[-1,1],[1,-1],[-1,-1]]){let v=new Ze,w=new ae(qy(e,r),n.wheel);m<0&&(w.rotation.y=Math.PI);let M=new Ze;M.add(w),v.add(M),v.position.set(m*(o.wx+(o.fl==="big"?.08:.03)),.345,p*o.wz),p<0&&M.scale.set(1.12,1,1),w.castShadow=s,a.add(v),x.push({st:v,sp:M})}return a.userData={body:l,w:x,mp:u,m2:d,gr:f,len:o.len},a}var Pf={};T0(Pf,{bannerTex:()=>Rf,chevTex:()=>ch,fbm:()=>Sf,frondTex:()=>lh,glowTex:()=>ao,groundTex:()=>is,kerbTex:()=>wf,leafTex:()=>Tf,noise:()=>Nm,paveTex:()=>wa,puffTex:()=>Ef,rippleTex:()=>Cf,rnd:()=>ns,roadTex:()=>ah,stoneTex:()=>Af,strataTex:()=>If,tex:()=>Ln});function ns(i){let t=i|0||7;return()=>(t=Math.imul(t^t>>>15,1|t),t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296)}var Ms=(i,t,e)=>{let n=Math.imul(i,374761393)+Math.imul(t,668265263)+Math.imul(e,2147483647)|0;return n=Math.imul(n^n>>>13,1274126177),((n^n>>>16)>>>0)/4294967296},js=(i,t,e)=>i+(t-i)*e,Mf=i=>i*i*(3-2*i);function Nm(i,t,e=0){let n=Math.floor(i),s=Math.floor(t),r=Math.floor(e),o=Mf(i-n),a=Mf(t-s),l=Mf(e-r);return js(js(js(Ms(n,s,r),Ms(n+1,s,r),o),js(Ms(n,s+1,r),Ms(n+1,s+1,r),o),a),js(js(Ms(n,s,r+1),Ms(n+1,s,r+1),o),js(Ms(n,s+1,r+1),Ms(n+1,s+1,r+1),o),a),l)}var Sf=(i,t,e=0,n=4)=>{let s=0,r=.5;for(let o=0;o<n;o++)s+=r*Nm(i,t,e),i=i*2.03+17,t=t*2.03+9,e=e*2.03+3,r*=.5;return s},zn=(i,t=i)=>{let e=document.createElement("canvas");return e.width=i,e.height=t,[e,e.getContext("2d",{willReadFrequently:!0})]};function Ln(i,t={}){let e=new Ki(i);return t.data||(e.colorSpace=wn),t.rep!==!1&&(e.wrapS=e.wrapT=Ri),e.anisotropy=t.an||4,e}function Um(i,t){let e=i.width,n=i.height,s=i.getContext("2d").getImageData(0,0,e,n).data,[r,o]=zn(e,n),a=o.createImageData(e,n),l=(c,h)=>s[((h+n)%n*e+(c+e)%e)*4]/255;for(let c=0;c<n;c++)for(let h=0;h<e;h++){let u=(l(h-1,c)-l(h+1,c))*t,d=(l(h,c-1)-l(h,c+1))*t,f=Math.hypot(u,d,1),g=(c*e+h)*4;a.data[g]=(u/f*.5+.5)*255,a.data[g+1]=(-d/f*.5+.5)*255,a.data[g+2]=(1/f*.5+.5)*255,a.data[g+3]=255}return o.putImageData(a,0,0),Ln(r,{data:1})}var bf=null;function tr(i,t,e,n,s){if(!bf){let[o,a]=zn(256),l=a.createImageData(256,256),c=ns(9);for(let h=0;h<l.data.length;h+=4){let u=c()+c()*.6-.8;l.data[h]=l.data[h+1]=l.data[h+2]=u>0?255:0,l.data[h+3]=Math.abs(u)*170}a.putImageData(l,0,0),bf=o}i.save(),i.globalAlpha=Math.min(1,n/62),i.fillStyle=i.createPattern(bf,"repeat"),i.fillRect(0,0,t,e),i.restore()}function ah(i){let[n,s]=zn(512,1024),r=ns(5),o={town:"#5d5a57",canyon:"#6b625b",sea:"#3b3d42",park:"#6a6966"}[i];s.fillStyle=o,s.fillRect(0,0,512,1024);for(let a of[.3,.5,.72]){let l=s.createLinearGradient((a-.09)*512,0,(a+.09)*512,0);l.addColorStop(0,"rgba(20,18,18,0)"),l.addColorStop(.5,"rgba(20,18,18,.20)"),l.addColorStop(1,"rgba(20,18,18,0)"),s.fillStyle=l,s.fillRect(0,0,512,1024)}if(i!=="park")for(let a=0;a<5;a++){s.fillStyle=`rgba(${a%2?"30,28,28":"150,142,134"},.10)`;let l=60+r()*140,c=90+r()*200;s.fillRect(40+r()*(512-l-80),r()*(1024-c),l,c)}if(i==="canyon")for(let a of[0,1]){let l=s.createLinearGradient(a?512:0,0,a?402:110,0);l.addColorStop(0,"rgba(196,142,92,.75)"),l.addColorStop(1,"rgba(196,142,92,0)"),s.fillStyle=l,s.fillRect(0,0,512,1024)}s.strokeStyle="rgba(18,16,16,.35)";for(let a=0;a<7;a++){s.lineWidth=1+r(),s.beginPath();let l=r()*512,c=r()*1024;s.moveTo(l,c);for(let h=0;h<14;h++)l+=(r()-.5)*36,c+=r()*26,s.lineTo(l,c);s.stroke()}if(tr(s,512,1024,24,3,1,{low:.35}),i!=="park"){s.fillStyle=i==="sea"?"rgba(226,222,210,.72)":"rgba(232,226,210,.66)";for(let a of[20,484])s.fillRect(a,0,8,1024);for(let a=0;a<2;a++)s.fillRect(512/2-4,a*1024/2+60,8,1024/4);s.globalCompositeOperation="destination-out",s.globalCompositeOperation="source-over",s.fillStyle=o;for(let a=0;a<420;a++){let l=[20,252,484][a%3]+r()*8;s.globalAlpha=.5,s.fillRect(l,r()*1024,1+r()*3,1+r()*5)}s.globalAlpha=1}return Ln(n,{an:8})}function wf(i="#b5492f",t="#e9e0cb"){let[e,n]=zn(64,256);return n.fillStyle=i,n.fillRect(0,0,64,128),n.fillStyle=t,n.fillRect(0,128,64,128),tr(n,64,256,34,9),n.fillStyle="rgba(20,16,14,.35)",n.fillRect(0,0,64,3),n.fillRect(0,127,64,3),Ln(e)}function Af(i={}){let[e,n]=zn(512),[s,r]=zn(512),o=ns(i.seed||11),a=i.rows||8,l=512/a;n.fillStyle=i.mortar||"#a8916a",n.fillRect(0,0,512,512),r.fillStyle="#303030",r.fillRect(0,0,512,512);let c=i.cols||["#d9c39a","#cdb488","#e2cfa9","#c5a878","#d6bd90","#bfa173"];for(let h=0;h<a;h++){let u=0,d=o()*60,f=[];for(;u<482;){let g=46+o()*74;f.push(u),u+=g}f.push(512);for(let g=0;g<f.length-1;g++){let x=f[g]+d,m=f[g+1]+d,p=m-x;if(p<14)continue;let v=c[o()*c.length|0],w=2.2,M=120+o()*110;for(let b of[0,-512]){let y=[x+w+b,h*l+w,p-w*2,l-w*2,7];n.fillStyle=v,n.beginPath(),n.roundRect(...y),n.fill();let _=n.createLinearGradient(0,h*l,0,h*l+l);_.addColorStop(0,"rgba(255,244,214,.28)"),_.addColorStop(.35,"rgba(0,0,0,0)"),_.addColorStop(1,"rgba(66,42,16,.24)"),n.fillStyle=_,n.fill(),r.fillStyle=`rgb(${M},${M},${M})`,r.beginPath(),r.roundRect(...y),r.fill()}}}return tr(n,512,512,38,4),tr(r,512,512,70,6),{map:Ln(e),nor:Um(s,2.6)}}function is(i,t=3){let[n,s]=zn(512),r=ns(t);s.fillStyle=i[0],s.fillRect(0,0,512,512);for(let o=0;o<900;o++){s.fillStyle=i[1+(r()*(i.length-1)|0)],s.globalAlpha=.1+r()*.22;let a=r()*512,l=r()*512,c=4+r()*30;for(let h of[0,-512,512])for(let u of[0,-512,512])s.beginPath(),s.ellipse(a+h,l+u,c,c*.6,r()*0+o,0,7),s.fill()}s.globalAlpha=1;for(let o=0;o<1500;o++)s.fillStyle=o%2?"rgba(40,30,18,.28)":"rgba(255,246,220,.22)",s.fillRect(r()*512,r()*512,1+r()*2.4,1+r()*2.4);return tr(s,512,512,26,8),Ln(n)}function wa(i,t,e=2){let[s,r]=zn(512),o=ns(e),a=8,l=512/a;for(let c=0;c<a;c++)for(let h=0;h<a;h++)r.fillStyle=(h+c)%4===0?t:i,r.fillRect(h*l,c*l,l,l),r.fillStyle=`rgba(${o()<.5?0:255},${o()<.5?0:240},200,${o()*.07})`,r.fillRect(h*l,c*l,l,l),r.strokeStyle="rgba(30,26,20,.35)",r.lineWidth=2,r.strokeRect(h*l,c*l,l,l);return tr(r,512,512,26,5),Ln(s)}function Tf(i){let[e,n]=zn(256),s=ns(i.length*31+i.charCodeAt(0)),r={cypress:[260,"ell",5,13,.5],olive:[170,"ell",5,17,1],flower:[120,"pet",17,17,1],bush:[170,"ell",9,15,1],broad:[90,"ell",14,26,1]}[i],[o,a,l,c]=r;for(let u=0;u<o;u++){let d=Math.sqrt(s())*256*.43,f=s()*6.283,g=256/2+Math.cos(f)*d,x=256/2+Math.sin(f)*d,m=u/o,p=120+m*110+s()*25;if(n.save(),n.translate(g,x),n.rotate(i==="cypress"?(s()-.5)*1.1:s()*6.283),a==="pet")if(m<.42)n.fillStyle=`rgb(${p*.4},${p*.62},${p*.28})`,n.beginPath(),n.ellipse(0,0,6,14,0,0,7),n.fill();else{for(let v=0;v<3;v++)n.rotate(2.094),n.fillStyle=`rgb(${p*.88},${p*.15+v*7},${p*.6})`,n.beginPath(),n.ellipse(0,8,7,11,0,0,7),n.fill();n.fillStyle="rgba(255,244,214,.9)",n.beginPath(),n.arc(0,0,2.2,0,7),n.fill()}else n.fillStyle=`rgb(${p},${p},${p})`,n.beginPath(),n.ellipse(0,0,l*(.7+s()*.5),c*(.7+s()*.5),0,0,7),n.fill(),n.fillStyle="rgba(255,255,255,.18)",n.beginPath(),n.ellipse(-l*.25,0,l*.3,c*.8,0,0,7),n.fill();n.restore()}return Fm(n,256,256),Ln(e,{rep:!1})}function Fm(i,t,e){let n=i.getImageData(0,0,t,e),s=n.data,r=0,o=0,a=0,l=0;for(let c=0;c<s.length;c+=4)s[c+3]>200&&(r+=s[c],o+=s[c+1],a+=s[c+2],l++);r/=l,o/=l,a/=l;for(let c=0;c<s.length;c+=4)if(s[c+3]<200){let h=s[c+3]/200;s[c]=s[c]*h+r*(1-h),s[c+1]=s[c+1]*h+o*(1-h),s[c+2]=s[c+2]*h+a*(1-h),s[c+3]<3&&(s[c+3]=1)}i.putImageData(n,0,0)}function lh(){let[i,t]=zn(256,64);t.lineCap="round";for(let e=0;e<58;e++){let n=6+e*4.2,s=30*Math.sin(Math.min(1,(e+6)/16)*1.57)*(1-Math.max(0,e-34)/40);for(let r of[1,-1]){let o=130+e*37%50;t.strokeStyle=`rgb(${o},${o},${o})`,t.lineWidth=3.1,t.beginPath(),t.moveTo(n,32),t.lineTo(n+13,32+r*s),t.stroke()}}return t.strokeStyle="rgb(220,205,160)",t.lineWidth=3,t.beginPath(),t.moveTo(0,32),t.lineTo(250,32),t.stroke(),Fm(t,256,64),Ln(i,{rep:!1})}function ao(i=2.2){let e=new Uint8Array(65536);for(let s=0;s<128;s++)for(let r=0;r<128;r++){let o=Math.min(1,Math.hypot(r-63.5,s-63.5)/63),a=Math.pow(1-o,i)*255,l=(s*128+r)*4;e[l]=e[l+1]=e[l+2]=255,e[l+3]=a}let n=new Ji(e,128,128,Pn);return n.magFilter=1006,n.minFilter=1006,n.needsUpdate=!0,n}function Ef(){let t=new Uint8Array(65536);for(let n=0;n<128;n++)for(let s=0;s<128;s++){let r=s/128-.5,o=n/128-.5,a=Math.hypot(r,o)*2,l=Sf(s/17+3,n/17+8,1,4)*2-.45,c=Math.max(0,Math.min(1,(1-a*a)*1.5*l*(1-a*.2))),h=.72+.28*Math.min(1,Math.max(0,.6+o*.9+(Sf(s/12,n/12,5,3)-.45)*1.1)),u=(n*128+s)*4;t[u]=t[u+1]=t[u+2]=h*255,t[u+3]=a>=1?0:c*255}let e=new Ji(t,128,128,Pn);return e.magFilter=1006,e.minFilter=1006,e.needsUpdate=!0,e}function Cf(){let t=new Float32Array(65536),e=ns(4),n=[];for(let o=0;o<26;o++){let a=e()*6.283,l=2+Math.floor(e()*13);n.push([Math.round(Math.cos(a)*l),Math.round(Math.sin(a)*l),e()*6.283,1/(1+l*.35)])}for(let o=0;o<256;o++)for(let a=0;a<256;a++){let l=0;for(let[c,h,u,d]of n)l+=Math.sin((c*a+h*o)/256*6.28318+u)*d;t[o*256+a]=l}let s=new Uint8Array(256*256*4);for(let o=0;o<256;o++)for(let a=0;a<256;a++){let l=o*256+a,c=t[o*256+(a+1)%256]-t[o*256+(a+256-1)%256],h=t[(o+1)%256*256+a]-t[(o+256-1)%256*256+a];s[l*4]=Math.max(0,Math.min(255,128+c*190)),s[l*4+1]=Math.max(0,Math.min(255,128+h*190)),s[l*4+2]=255,s[l*4+3]=255}let r=new Ji(s,256,256,Pn);return r.wrapS=r.wrapT=Ri,r.magFilter=1006,r.minFilter=1008,r.generateMipmaps=!0,r.needsUpdate=!0,r}function Rf(){let[i,t]=zn(1024,128);t.fillStyle="#14161b",t.fillRect(0,0,1024,128);for(let e of[0,1])for(let n=0;n<10;n++)for(let s=0;s<4;s++)t.fillStyle=(n+s)%2?"#14161b":"#efe6d2",t.fillRect(e?1024-(n+1)*32:n*32,s*32,32,32);return t.fillStyle="#e3b255",t.font="800 92px Heebo, Arial, sans-serif",t.textAlign="center",t.textBaseline="middle",t.direction="rtl",t.fillText("החלקה",512,70),Ln(i,{rep:!1})}function ch(){let[i,t]=zn(256,128);t.fillStyle="#17191e",t.fillRect(0,0,256,128),t.strokeStyle="#f0c25a",t.lineWidth=20,t.lineJoin="miter";for(let e of[62,146])t.beginPath(),t.moveTo(e,22),t.lineTo(e+42,64),t.lineTo(e,106),t.stroke();return t.strokeStyle="#8c6a26",t.lineWidth=5,t.strokeRect(3,3,250,122),Ln(i,{rep:!1})}function If(){let[t,e]=zn(512),n=ns(21),s=["#e9c7a0","#d9a878","#f0d6b2","#c48a5e","#e2b88c","#b87a50","#f3dfc2","#cf9a6c"],r=0;for(;r<512;){let u=8+n()*34;e.fillStyle=s[n()*s.length|0],e.fillRect(0,r,512,u+1),r+=u}let o=e.getImageData(0,0,512,512),a=e.createImageData(512,512);for(let u=0;u<512;u++)for(let d=0;d<512;d++){let f=d/512*6.28318,g=(u+Math.round(Math.sin(f*2)*5+Math.sin(f*5+1)*3+Math.sin(f*11+u*.02)*1.6)+512)%512,x=(u*512+d)*4,m=(g*512+d)*4;for(let p=0;p<3;p++)a.data[x+p]=o.data[m+p];a.data[x+3]=255}e.putImageData(a,0,0),e.strokeStyle="rgba(70,36,18,.30)";for(let u=0;u<46;u++){e.lineWidth=.8+n()*2,e.beginPath();let d=n()*512,f=n()*512;e.moveTo(d,f);for(let g=0;g<5;g++)d+=(n()-.5)*12,f+=8+n()*22,e.lineTo(d,f);e.stroke()}for(let u=0;u<60;u++)e.fillStyle=`rgba(${u%2?"60,30,14":"255,240,214"},.14)`,e.fillRect(n()*512,n()*512,30+n()*120,1+n()*4);tr(e,512,512,30,13);let[l,c]=zn(512);c.drawImage(t,0,0);let h=c.getImageData(0,0,512,512);for(let u=0;u<h.data.length;u+=4){let d=(h.data[u]+h.data[u+1]+h.data[u+2])/3;h.data[u]=h.data[u+1]=h.data[u+2]=d}return c.putImageData(h,0,0),{map:Ln(t),nor:Um(l,2.2)}}var{noise:Kn,fbm:hh,rnd:Lf}=Pf,jn=(i,t,e)=>i+(t-i)*e,Qn=(i,t,e)=>(e=ie((e-i)/(t-i),0,1),e*e*(3-2*e)),Df={town:{sun:[-.62,.42,-.45],sunC:"#ffdca8",sunI:3.4,hemi:["#bcd3ee","#9a7f56",1],zen:[.12,.31,.7],mid:[.4,.62,.88],hor:[1,.86,.68],cloud:.42,glow:[1,.78,.5],fog:["#d9d2c4",.003],env:.55,exp:1,hills:0},canyon:{sun:[.55,.55,-.42],sunC:"#ffe6bd",sunI:3.7,hemi:["#c3d6ea","#b87b4d",1.05],zen:[.13,.34,.7],mid:[.46,.66,.86],hor:[1,.84,.64],cloud:.3,glow:[1,.82,.55],fog:["#e2c6a4",.0034],env:.55,exp:.98,hills:1},sea:{sun:[-.42,.36,.82],sunC:"#a9c1ea",sunI:1.15,hemi:["#4b638f","#5e4634",1.05],zen:[.012,.022,.06],mid:[.03,.055,.125],hor:[.115,.125,.2],cloud:.42,glow:[.6,.7,.9],fog:["#1c2338",.0042],env:.9,exp:1.12,night:1,hills:2},park:{sun:[.8,.22,-.42],sunC:"#ffc489",sunI:3.1,hemi:["#a9b9da","#8a6f62",1.05],zen:[.17,.26,.52],mid:[.62,.55,.66],hor:[1.05,.7,.42],cloud:.55,glow:[1,.6,.3],fog:["#d8b096",.0028],env:.6,exp:1,hills:3}},le=i=>new z(...i),$y=`precision highp float;varying vec2 vUv;uniform vec3 sun,zen,mid,hor,glow;uniform float cloud,night,hills,lo,hdr;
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
if(el<0.)c=mix(c,hor*(night>.5?.5:.8),.6);gl_FragColor=vec4(c,1.);}`;function Nf(i,t,e){let n={sun:{value:le(t.sun)},zen:{value:le(t.zen)},mid:{value:le(t.mid)},hor:{value:le(t.hor)},glow:{value:le(t.glow)},cloud:{value:t.cloud},night:{value:t.night?1:0},hills:{value:t.hills},lo:{value:-.12},hdr:{value:0}},s=new Cn({uniforms:n,vertexShader:"varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:$y,depthTest:!1,depthWrite:!1}),r=new Os,o=new Ws,a=new ae(new Ue(2,2),s);a.frustumCulled=!1,r.add(a);let l=e>1?4096:2048,c=new mn(l,l/4,{type:Fn,wrapS:Ri,generateMipmaps:!1}),h=i.toneMapping;i.toneMapping=oi,i.setRenderTarget(c),i.render(r,o),n.lo.value=-Math.PI/2,n.hdr.value=1;let u=new mn(512,256,{type:Fn,wrapS:Ri});u.texture.mapping=Zs,i.setRenderTarget(u),i.render(r,o),i.setRenderTarget(null),i.toneMapping=h;let d=new Kr(i),f=d.fromEquirectangular(u.texture);d.dispose(),u.dispose(),s.dispose();let g=new fe,x=[],m=[],p=[],v=48,w=16;for(let b=0;b<=w;b++){let y=Math.pow(b/w,1.4),_=jn(-.12,Math.PI/2,y);for(let S=0;S<=v;S++){let R=S/v*Math.PI*2;x.push(Math.cos(_)*Math.sin(R),Math.sin(_),Math.cos(_)*Math.cos(R)),m.push(S/v,y)}}for(let b=0;b<w;b++)for(let y=0;y<v;y++){let _=b*(v+1)+y,S=_+v+1;p.push(_,_+1,S,_+1,S+1,S)}g.setAttribute("position",new Lt(x,3)),g.setAttribute("uv",new Lt(m,2)),g.setIndex(p);let M=new ae(g,new Ge({map:c.texture,side:ln,depthWrite:!1,fog:!1}));return M.scale.setScalar(900),M.renderOrder=-10,M.frustumCulled=!1,{dome:M,env:f.texture,free(){c.dispose(),f.dispose(),g.dispose(),M.material.dispose()}}}var se=(i,t,e)=>{i.index&&(i=i.toNonIndexed());let n=new kt(t),s=i.attributes.position.count,r=new Float32Array(s*3),o=i.attributes.position;for(let a=0;a<s;a++){let l=e?e(o.getX(a),o.getY(a),o.getZ(a)):1;r[a*3]=n.r*l,r[a*3+1]=n.g*l,r[a*3+2]=n.b*l}return i.setAttribute("color",new Xe(r,3)),i},Ht=(i,t,e,n,s,r,o,a={})=>{let l=new Ve(i,t,e);return a.ry&&l.rotateY(a.ry),a.rx&&l.rotateX(a.rx),l.translate(n,s,r),Gm(l,a.s||4),se(l,o,a.fn)};function Gm(i,t){let e=i.attributes.position,n=i.attributes.normal,s=i.attributes.uv;for(let r=0;r<e.count;r++){let o=Math.abs(n.getX(r)),a=Math.abs(n.getY(r)),l=Math.abs(n.getZ(r));a>o&&a>l?s.setXY(r,e.getX(r)/t,e.getZ(r)/t):o>l?s.setXY(r,e.getZ(r)/t,e.getY(r)/t):s.setXY(r,e.getX(r)/t,e.getY(r)/t)}}var Aa=(i,t,e,n,s,r,o,a)=>se(new nn(i,t,e,n).translate(s,r,o),a);function uh(i,t,e=!0){let n=i.length,s=i[0].length,r=[],o=[],a=[],l=e?n+1:n;for(let h=0;h<l;h++)for(let u=0;u<s;u++){let d=i[h%n][u];r.push(d[0],d[1],d[2]),o.push(...t(h,u,d))}for(let h=0;h<l-1;h++)for(let u=0;u<s-1;u++){let d=h*s+u,f=d+1,g=d+s,x=g+1;a.push(d,f,g,f,x,g)}let c=new fe;return c.setAttribute("position",new Lt(r,3)),c.setAttribute("uv",new Lt(o,2)),c.setIndex(a),c.computeVertexNormals(),c}var Oe=(i,t,e,n)=>[i.x[t]+i.tz[t]*e,i.y[t]+n,i.z[t]-i.tx[t]*e];function bs(i,t,e,n,s=.45){let r=[],o=[],a=[],l=[];for(let h=0;h<i;h++){let u=t(h/i,n),[d,f,g,x,m,p,v=1,w=1]=u,M=e*(.75+n()*.5)*w,b=le([x,m,p]).normalize(),y=le([n()-.5,n()-.5,n()-.5]).multiplyScalar(.9),_=b.clone().add(y).normalize(),S=le([0,1,0]).cross(_);S.lengthSq()<.01&&S.set(1,0,0),S.normalize();let R=_.clone().cross(S),E=(n()-.5)*1.2,L=Math.cos(E),N=Math.sin(E),C=S.clone().multiplyScalar(L).addScaledVector(R,N).multiplyScalar(M/2),D=R.clone().multiplyScalar(L).addScaledVector(S,-N).multiplyScalar(M/2);for(let[F,I]of[[-1,-1],[1,-1],[1,1],[-1,-1],[1,1],[-1,1]]){r.push(d+C.x*F+D.x*I,f+C.y*F+D.y*I,g+C.z*F+D.z*I),o.push(b.x,b.y+.15,b.z),a.push(F*.5+.5,I*.5+.5);let U=jn(s,1,v);l.push(U,U,U)}}let c=new fe;return c.setAttribute("position",new Lt(r,3)),c.setAttribute("normal",new Lt(o,3)),c.setAttribute("uv",new Lt(a,2)),c.setAttribute("color",new Lt(l,3)),c}function Vm(i,t,e,n){let s=Df[i],r=new Ze,o=[],a=[],l=Lf(77),c={value:0},h=R=>(o.push(R),R),u=Nf(e,s,n);o.push({dispose:u.free}),r.add(u.dome);let d=R=>h(new je({roughness:.92,metalness:0,...R})),f=(R,E,L={})=>{h(R);let N=new ae(R,E);return N.castShadow=!!L.cast,N.receiveShadow=L.recv!==!1,L.order&&(N.renderOrder=L.order),r.add(N),N},g=(R,E,L=.5)=>{let N=h(new Vs({map:h(Tf(R)),color:E,alphaTest:.42,vertexColors:!0,side:ln}));return N.onBeforeCompile=C=>{C.uniforms.uT=c,C.vertexShader=`uniform float uT;
`+C.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 float wv=sin(uT*1.7+position.x*1.3+position.y*.9+${L.toFixed(1)}*float(gl_InstanceID))*.035*min(position.y,3.);transformed.x+=wv;transformed.z+=wv*.6;`),C.fragmentShader=C.fragmentShader.replace("#include <normal_fragment_begin>",ee.normal_fragment_begin.replace(/gl_FrontFacing \? 1\.0 : - 1\.0/,"1.0"))},N},x=(R,E,L,N={})=>{if(!L.length)return;h(R);let C=new Go(R,E,L.length),D=new Me,F=new ii,I=le([0,1,0]),U=new kt;return L.forEach((X,W)=>{F.setFromAxisAngle(I,X[3]||0);let q=X[4]||1;if(D.compose(le([X[0],X[1],X[2]]),F,le([q,q*(X[5]||1),q])),C.setMatrixAt(W,D),N.tint){let k=N.tint(W,X);U.set(k),C.setColorAt(W,U)}}),C.castShadow=n>0&&N.cast!==!1,C.receiveShadow=N.recv!==!1,C.computeBoundingSphere(),r.add(C),C},m=[.5,.8,1][n],p={x:0,y:0,z:0,s:0,d:0,i:0,tx:0,tz:0,sl:0},v=(R,E)=>{let L=1e9,N=0;for(let C=0;C<t.n;C++){let D=(t.x[C]-R)**2+(t.z[C]-E)**2;D<L&&(L=D,N=C)}return[Math.sqrt(L),N]},M={id:i,T:t,K:s,G:r,own:h,upd:a,r:l,time:c,mat:d,add:f,leafM:g,inst:x,dens:m,dist:v,stone:R=>{let E=Af(R);return h(E.map),h(E.nor),E},q:n,rn:e};t.open?rM(M):(Ky(M),{town:eM,canyon:nM,sea:sM}[i](M));let b=new ms(s.sunC,s.sunI),y=le(s.sun).normalize();if(b.position.copy(y).multiplyScalar(90),n>0){b.castShadow=!0;let R=b.shadow,E=n>1?46:36;R.mapSize.set(n>1?2048:1024,n>1?2048:1024),Object.assign(R.camera,{left:-E,right:E,top:E,bottom:-E,near:1,far:220}),R.bias=-6e-4,R.normalBias=.06}r.add(b,b.target);let _=new Hs(...s.hemi);r.add(_);let S=le([0,0,0]);return{G:r,env:u.env,K:s,dome:u.dome,fog:new Fo(s.fog[0],s.fog[1]),sun:b,dist:v,update(R,E,L,N,C){c.value=R,u.dome.position.copy(E.position);let D=2;S.set(Math.round(L/D)*D,N,Math.round(C/D)*D),b.target.position.copy(S),b.position.copy(S).addScaledVector(y,110);for(let F of a)F(R)},free(){for(let R of o)R.dispose();b.shadow.map&&b.shadow.map.dispose()}}}function Ky(i){let{T:t,id:e,add:n,mat:s,own:r,G:o,inst:a}=i,l=t.n,c=t.ds,h=t.hw,u=Math.round(t.len/16),d=r(ah(e)),f=[];for(let y=0;y<l;y++)f.push([h,h*.5,0,-h*.5,-h].map(_=>Oe(t,y,_,0)));let g=uh(f,(y,_)=>[_/4,y/l*u]),x=e==="sea";n(g,s({map:d,roughness:x?.46:.86,metalness:x?.1:0,envMapIntensity:x?1.3:.5}));let m=r(wf(e==="sea"?"#b04a35":e==="canyon"?"#a8552f":"#b04f34")),p=s({map:m,roughness:.7}),v=s({map:r(wa(e==="canyon"?"#b98d62":"#bfae8c",e==="canyon"?"#b08257":"#b3a17d")),roughness:.9}),w=y=>{let _=0;for(let S=-5;S<=5;S++)_=Math.max(_,Math.abs(t.k[(y+S+l)%l]));return _>.011};for(let y of[1,-1])for(let _ of[!0,!1]){let S=[],R=[],E=[],L=0;for(let C=0;C<l;C++){if(w(C)!==_)continue;let D=(C+1)%l,F=W=>[Oe(t,W,y*h,0),Oe(t,W,y*(h+.1),.1),Oe(t,W,y*(h+.85),.1),Oe(t,W,y*(h+.95),0)],I=F(C),U=F(D),X=S.length/3;for(let[W,q]of[[I,C],[U,C+1]])W.forEach((k,$)=>{S.push(...k),R.push($/3,q*c/3.2)});for(let W=0;W<3;W++){let q=X+W,k=X+4+W;y>0?E.push(q,k,q+1,q+1,k,k+1):E.push(q,q+1,k,q+1,k+1,k)}}let N=new fe;N.setAttribute("position",new Lt(S,3)),N.setAttribute("uv",new Lt(R,2)),N.setIndex(E),N.computeVertexNormals(),n(N,_?p:v)}{let[y,_]=[document.createElement("canvas")];y.width=256,y.height=64;let S=y.getContext("2d");for(let N=0;N<16;N++)for(let C=0;C<4;C++)S.fillStyle=(N+C)%2?"#191a1e":"#e9e2d2",S.fillRect(N*16,C*16,16,16);let R=r(Ln(y,{rep:!1})),E=t.n-0,L=uh([0,1].map(N=>[h-.1,-h+.1].map(C=>Oe(t,(N+t.n)%t.n,C,.025))),(N,C)=>[C,N],!1);n(L,s({map:R,polygonOffset:!0,polygonOffsetFactor:-2})),Qy(i,0,Rf())}let M=[],b=-99;for(let y=0;y<l;y++){let _=t.k[y];if(Math.abs(_)>.03&&(y-b)*c>7.5){b=y;let S=-Math.sign(_),R=t.lim+.75,E=Oe(t,y,S*R,0),L=Math.atan2(-t.tz[y]*S-t.tx[y]*1.1,t.tx[y]*S-t.tz[y]*1.1);M.push([E[0],E[1]+1.15,E[2],L,1,1,S])}}for(let y of[1,-1]){let _=new Ue(1.7,.85);y>0&&_.scale(1,1,1);let S=_.attributes.uv;if(y<0)for(let R=0;R<S.count;R++)S.setX(R,1-S.getX(R));a(_,s({map:r(ch()),roughness:.6,emissive:"#ffffff",emissiveMap:r(ch()),emissiveIntensity:e==="sea"?.55:.12,side:ln}),M.filter(R=>R[6]===y))}a(qe([Aa(.05,.05,1.7,8,-.6,-.55,-.06,"#4a4d52"),Aa(.05,.05,1.7,8,.6,-.55,-.06,"#4a4d52")]),s({vertexColors:!0}),M)}function Qy(i,t,e){let{T:n,add:s,mat:r,own:o,G:a}=i,l=n.lim+.4,c=6.2,h=[],u="#2a2d33";for(let p of[1,-1]){for(let[v,w]of[[-.3,-.3],[.3,-.3],[-.3,.3],[.3,.3]])h.push(Ht(.1,c,.1,p*l+v,c/2,w,u));for(let v=.4;v<c;v+=.8)h.push(Ht(.07,.07,.62,p*l-.3,v,0,u,{rx:.7}),Ht(.07,.07,.62,p*l+.3,v,0,u,{rx:-.7}));h.push(Ht(1.3,.5,1.3,p*l,.25,0,"#8d8674"))}h.push(Ht(l*2+.8,.14,.14,0,c,.3,u),Ht(l*2+.8,.14,.14,0,c,-.3,u),Ht(l*2+.8,.14,.14,0,c-1.5,.3,u),Ht(l*2+.8,.14,.14,0,c-1.5,-.3,u),Ht(l*2+.8,.06,.7,0,c+.08,0,"#c9973a"));let d=new Ze,f=s(qe(h),r({vertexColors:!0,roughness:.6}),{cast:!0}),g=s(new Ue(l*1.7,1.36),r({map:o(e),roughness:.7,side:Ni,emissive:"#ffffff",emissiveMap:e,emissiveIntensity:.25}));g.position.set(0,c-.75,-.4),g.rotation.y=Math.PI;let x=g.clone();x.position.z=.4,x.rotation.y=0,d.add(f,g,x);let m=Oe(n,t,0,0);return d.position.set(...m),d.rotation.y=Math.atan2(n.tx[t],n.tz[t]),a.add(d),d}function Uf(i,t,e,n={}){let{T:s,add:r}=i,o=1e9,a=-1e9,l=1e9,c=-1e9;for(let w=0;w<s.n;w++)o=Math.min(o,s.x[w]),a=Math.max(a,s.x[w]),l=Math.min(l,s.z[w]),c=Math.max(c,s.z[w]);let h=n.pad||170,u=[7,5.4,4.4][i.q];o-=h,a+=h,l-=h,c+=h;let d=Math.ceil((a-o)/u),f=Math.ceil((c-l)/u),g=[],x=[],m=[],p=[];for(let w=0;w<=f;w++)for(let M=0;M<=d;M++){let b=o+M*u,y=l+w*u,[_,S]=t(b,y);g.push(b,_,y),x.push(b/9,y/9),m.push(...S)}for(let w=0;w<f;w++)for(let M=0;M<d;M++){let b=w*(d+1)+M,y=b+d+1;p.push(b,y,b+1,b+1,y,y+1)}let v=new fe;return v.setAttribute("position",new Lt(g,3)),v.setAttribute("uv",new Lt(x,2)),v.setAttribute("color",new Lt(m,3)),v.setIndex(p),v.computeVertexNormals(),r(v,e)}function Hm(i,t,e,n=[1,-1],s){let{T:r,add:o}=i,a=r.n,l=0,c=[0];for(let h=1;h<t.length;h++)c.push(c[h-1]+Math.hypot(t[h][0]-t[h-1][0],t[h][1]-t[h-1][1]));for(let h of n){let u=[];for(let f=0;f<a;f++)u.push(t.map(g=>Oe(r,f,h*(r.lim+g[0]),g[1])));let d=uh(u,(f,g)=>[f*r.ds/3.2,c[g]/3.2]);if(!(h<0)){let f=d.index.array;for(let g=0;g<f.length;g+=3){let x=f[g];f[g]=f[g+1],f[g+1]=x}d.computeVertexNormals()}o(d,e,{cast:i.q>0})}}function Ff(i,t,e=.6){let{T:n,add:s}=i,r=[],o=n.n;for(let a of[1,-1]){let l=[];for(let u=0;u<o;u++)l.push([Oe(n,u,a*(n.hw+.9),.02),Oe(n,u,a*(n.lim+e),.03)]);let c=uh(l,(u,d)=>[d*(n.lim+e-n.hw)/3,u*n.ds/3]);if(!(a<0)){let u=c.index.array;for(let d=0;d<u.length;d+=3){let f=u[d];u[d]=u[d+1],u[d+1]=f}}c.computeVertexNormals();let h=c.attributes.normal;for(let u=0;u<h.count;u++)h.getY(u)<0&&h.setXYZ(u,-h.getX(u),-h.getY(u),-h.getZ(u));s(c,t)}}function Om(i,t){let e=[],n=[],s=[],r=t.w,o=t.d,a=t.h,l=t.tone||"#ffffff",c=t.shut||"#3f6f97",h=(m,p,v,w,M,b,y)=>e.push(Ht(m,p,v,w,M,b,y||l)),u=(m,p,v,w,M,b,y,_)=>{t.lo&&(_=0);let S=[],R=F=>(F.rotateY(w),F.translate(m,p,v),F),E=(F,I)=>n.push(R(se(F,I))),L=t.night&&i()<(t.lit??.55),N=new xi;N.moveTo(-M/2,0),N.lineTo(M/2,0),N.lineTo(M/2,b),y?N.absarc(0,b,M/2,0,Math.PI):N.lineTo(-M/2,b),N.lineTo(-M/2,0);let C=new na(N,t.lo?3:5);if(C.translate(0,0,.03),(L?s:n).push(R(se(C,L?i()<.3?"#ffd9a0":"#ffb765":"#20272f"))),t.lo)return;let D=new Ve(M+.26,.13,.2);if(E(D.translate(0,-.06,.09),"#e6d5ae"),E(new Ve(.05,b+(y?M/2:0),.05).translate(0,(b+(y?M/2:0))/2,.05),"#e8dfcb"),E(new Ve(M,.05,.05).translate(0,b*.62,.05),"#e8dfcb"),y){let F=new ea(M/2-.01,M/2+.17,8,1,0,Math.PI);E(F.translate(0,b,.06),"#e6d3a8")}if(_)for(let F of[1,-1])E(new Ve(M*.52,b*1.02,.06).rotateY(F*.22).translate(F*(M*.78),b/2,.12),c)},d=(m,p,v)=>{let w=M=>M.rotateY(v).translate(m,0,p);n.push(w(se(new Ve(1.1,2.1,.08).translate(0,1.05,.05),c)),w(se(new zs(.55,10,0,Math.PI).translate(0,2.1,.09),"#20272f")),w(se(new Ve(1.6,.18,.7).translate(0,.09,.3),"#d8c59a")))};h(r,a+4,o,0,(a-4)/2,0);let f=(m,p,v,w,M)=>{for(let b of[1,-1])e.push(Ht(m+.3,.5,.3,w,p+.25,M+b*(v/2),l),Ht(.3,.5,v+.3,w+b*(m/2),p+.25,M,l))};if(t.roof==="hip"){let m=new si(Math.SQRT1_2,1,4,1);m.rotateY(Math.PI/4),m.scale(r+1,1.7,o+1),m.translate(0,a+.85,0),n.push(se(m,"#b5603c",(p,v)=>.72+.28*Math.sin(v*28)*.5+.2)),n.push(Ht(r+1,.16,o+1,0,a+.02,0,"#8f4a2e"))}else{if(f(r,a,o,0,0),t.dome){let m=new sn(Math.min(r,o)*.3,18,8,0,7,0,Math.PI/2);m.translate(0,a+.05,0),e.push(se(m,"#f1e8d2"))}if(t.up){let m=r*.55,p=o*.7,v=(i()<.5?1:-1)*r*.2;h(m,2.9,p,v,a+1.45,-o*.1),f(m,a+2.9,p,v,-o*.1),u(v,a+.9,-o*.1+p/2,0,.9,1.1,1,1)}}let g=Math.max(1,Math.round(a/3.2));for(let m=0;m<g;m++){let p=m*3.1+.95;for(let[v,w,M,b]of[[r,0,0,o/2],[o,Math.PI/2,r/2,0],[o,-Math.PI/2,-r/2,0]]){let y=Math.max(1,Math.floor(v/2.7));for(let _=0;_<y;_++){let S=(_+.5)/y*v-v/2;if(m===0&&w===0&&_===y>>1){d(S,o/2,0);continue}if(i()<.16)continue;let R=M+(w===0?S:0),E=b+(w===0?0:S);u(R,p,E,w,.95,1.25,i()<.75,i()<.7)}}}if(i()<.5)for(let m=0;m<5;m++)h(1.1,.36,.42,r/2+.55,.18+m*.36,o/2-.4-m*.42);t.awn&&n.push(Ht(2.4,.07,1.3,-r*.22,2.75,o/2+.6,t.awn,{rx:.28}));let x=m=>m.length?qe(m.map(p=>(p=p.index?p.toNonIndexed():p,p))):null;return[x(e),x(n),x(s)]}function Wm(i,t){let{T:e,dist:n,r:s}=i,r=[];for(let o of t.sides||[1,-1])for(let[a,l]of t.rows)for(let c=s()*6;c<e.len-3;c+=l*(.85+s()*.4)){let h=Math.floor(c/e.ds)%e.n;if((c<16||c>e.len-10)&&a<8)continue;let u=t.pick(s),d=u.R,f=e.lim+a+d*.72,g=Oe(e,h,o*f,0),[x]=n(g[0],g[2]);x<e.lim+d*.72+1.6||t.ok&&!t.ok(g,o)||r.some(m=>Math.hypot(m[0]-g[0],m[2]-g[2])<(m[6].R+d)*.8)||r.push([g[0],t.y?t.y(g[0],g[2],g[1],a):g[1],g[2],Math.atan2(-e.tz[h]*o,e.tx[h]*o)+(s()-.5)*.16,1,1,u,a<8])}return r}var Bm=(i,t,e=1)=>[bs(t,(n,s)=>{let r=.5+n*6.6,o=s()*6.283,a=.78*Math.pow(Math.sin(Math.min(1,(1-n)*1.15+.04)*1.5),.8)*(n<.1?.7:1),l=a*(.72+s()*.3);return[Math.cos(o)*l,r,Math.sin(o)*l,Math.cos(o),.28,Math.sin(o),ie(.25+n*.75+(l/a-.8)*.8,0,1),.75+(1-n)*.5]},1.25*e,i,.35),se(new nn(.1,.15,1.2,6).translate(0,.5,0),"#6d5138")],zm=(i,t,e=1,n=1)=>{let s=[[0,2.7,0,1.25],[.95,2.4,.3,.95],[-.9,2.5,-.3,1],[.1,2.35,-.95,.9],[-.2,2.3,.95,.9]],r=bs(t,(a,l)=>{let c=s[Math.floor(l()*s.length)],h=l()*6.283,u=Math.acos(1-1.55*l()),d=Math.sin(u)*Math.cos(h),f=Math.cos(u),g=Math.sin(u)*Math.sin(h);return[c[0]+d*c[3],c[1]*e+f*c[3]*.85,c[2]+g*c[3],d+c[0]*.4,f+.2,g+c[2]*.4,ie(.45+f*.5,0,1)]},1.05*n,i,.3),o=[];for(let[a,l,c]of[[0,0,.2],[.5,.2,.13],[-.45,-.2,.12]]){let h=new Yn([le([0,-.4,0]),le([.12+a*.2,.8*e,l*.2]),le([a*1.3,2*e,l*1.3])]);o.push(se(new ri(h,5,c,6),"#7d6a52"))}return[r,qe(o)]},Xm=i=>{let t=[],e=[],n=[],s=[],o=le([.5,6.6,.1]),a=17;for(let x=0;x<a;x++){let m=x/a*6.283*2+i()*.3,p=.95-x/a*1.25,v=2.7+i()*.5,w=5,M=o.clone(),b=le([Math.cos(m)*Math.cos(p),Math.sin(p),Math.sin(m)*Math.cos(p)]),y=le([-Math.sin(m),0,Math.cos(m)]),_=[M.clone()];for(let S=0;S<w;S++)M=M.clone().addScaledVector(b,v/w),_.push(M),b=b.clone(),b.y-=.36,b.normalize();for(let S=0;S<w;S++){let E=(L,N)=>{let C=_[L].clone().addScaledVector(y,N*.62);return C.y-=.12,C};for(let[L,N]of[[S,-1],[S+1,-1],[S+1,1],[S,-1],[S+1,1],[S,1]]){let C=E(L,N);t.push(C.x,C.y,C.z),e.push(Math.cos(m)*.3,1,Math.sin(m)*.3),n.push(L/w,N*.5+.5);let D=.5+.5*(p+.3)/1.25*1+.1;s.push(D,D,D)}}}let l=new fe;for(let[x,m,p]of[["position",t,3],["normal",e,3],["uv",n,2],["color",s,3]])l.setAttribute(x,new Lt(m,p));let c=new Yn([le([0,-.5,0]),le([.05,2.2,0]),le([.25,4.6,.05]),o]),h=new ri(c,16,.19,8),u=h.attributes.position,d=h.attributes.uv;for(let x=0;x<u.count;x++){let m=Math.floor(x/9);if(m%2){let p=c.getPointAt(Math.min(1,m/16));u.setXYZ(x,p.x+(u.getX(x)-p.x)*1.22,u.getY(x),p.z+(u.getZ(x)-p.z)*1.22)}}h.computeVertexNormals();let f=se(h,"#9a7c56",(x,m)=>.75+.25*Math.sin(m*9)),g=[];for(let x=0;x<5;x++)g.push(se(new sn(.16,5,3).translate(o.x+Math.cos(x*1.3)*.25,6.6-.25,o.z+Math.sin(x*1.3)*.25),"#b2702c"));return[l,qe([f,...g])]},jy=()=>qe([se(new nn(.17,.24,.5,10).translate(0,.25,0),"#23262b"),se(new nn(.055,.08,4.2,8).translate(0,2.3,0),"#23262b"),se(new Dn(.1,.03,5,10).rotateX(1.57).translate(0,1.3,0),"#c9973a"),se(new nn(.3,.1,.14,8).translate(0,4.42,0),"#23262b"),se(new si(.34,.26,8).translate(0,5.05,0),"#23262b")]),tM=()=>se(new nn(.24,.15,.46,8).translate(0,4.7,0),"#ffd99a");function Of(i,t,e){let{inst:n,mat:s,own:r,G:o,q:a}=i;n(jy(),s({vertexColors:!0,roughness:.5,metalness:.4}),t);let l=r(new Ge({vertexColors:!0,color:e?"#ffffff":"#c9b48a"}));if(n(tM(),l,t,{cast:!1,recv:!1}),!e)return;let c=r(ao(2.6)),h=new fe;h.setAttribute("position",new Lt(t.flatMap(p=>[p[0],p[1]+4.7,p[2]]),3)),r(h);let u=r(new Bs({map:c,color:"#ffb05a",size:4.6,transparent:!0,blending:Nn,depthWrite:!1,opacity:.75})),d=new Gr(h,u);o.add(d);let f=new Ue(1,1).rotateX(-Math.PI/2),g=r(new Ge({map:c,color:"#ff9d45",transparent:!0,blending:Nn,depthWrite:!1,opacity:.42,polygonOffset:!0,polygonOffsetFactor:-3})),x=t.map(p=>[p[0]+(p[6]?.[0]||0),p[1]+.05,p[2]+(p[6]?.[1]||0),0,17]),m=n(f,g,x,{cast:!1,recv:!1});m&&(m.renderOrder=2)}function eM(i){let{T:t,r:e,mat:n,own:s,add:r,inst:o,leafM:a,dens:l,dist:c,stone:h,q:u}=i,d=h({seed:11}),f=h({seed:5,rows:6,cols:["#cbb488","#bda276","#d5c096","#ab9166"],mortar:"#8a7653"}),g=70,x=20,m=(O,Y)=>{let[at,lt]=c(O,Y),G=Math.max(0,at-t.lim-1),tt=t.y[lt]-.45,Ot=hh(O/70+4,Y/70+9,2,4)*26-9+(Math.hypot(O-g,Y-x)<120?4:0),Pt=G<=0?tt-(at<t.hw+1?.5:.1):jn(tt,Math.max(tt-9,tt*.75+Ot),Qn(0,75,G))+Qn(0,7,G)*.5,Gt=Kn(O/11,Y/11,3),jt=.75+Gt*.4,rt=Kn(O/40,Y/40,7);return[Pt,[jt*jn(.62,.93,rt),jt*jn(.68,.83,rt),jt*jn(.42,.6,rt)]]};Uf(i,m,n({map:s(is(["#b9ab7d","#8f9a58","#a89a6c","#7d8a4a","#c9b88a","#6f7d44"])),vertexColors:!0,roughness:1})),Ff(i,n({map:s(wa("#c4ad82","#b59c70",5)),roughness:.95}),.5),Hm(i,[[0,-.6],[0,.86],[-.05,.86],[-.05,1],[.55,1],[.55,.86],[.5,.86],[.5,-2.5]],n({map:f.map,normalMap:f.nor,roughness:.95}));let p=[],v=Lf(5),w=[[8,7,3.4,{dome:1}],[7,7,6.4,{shut:"#3f6f97"}],[9,7,6.3,{up:1,shut:"#567a4a"}],[7,8,3.5,{up:1}],[8,8,6.4,{roof:"hip",shut:"#8c4634"}],[10,8,6.5,{shut:"#3f7f8c",awn:"#b8573a"}]],M=n({map:d.map,normalMap:d.nor,vertexColors:!0,roughness:.95}),b=n({vertexColors:!0,roughness:.8});for(let[O,Y,at,lt]of w)p.push({R:Math.hypot(O,Y)/2,g:Om(v,{w:O,d:Y,h:at,...lt}),f:Om(v,{w:O,d:Y,h:at,...lt,lo:1})});let y=Wm(i,{rows:u?[[2.8,14.5],[16,15],[30,18]]:[[2.8,17],[17,21]],pick:O=>p[O()*p.length|0],y:(O,Y,at,lt)=>lt<8?at-.35:m(O,Y)[0]-.2}),_=["#fff6e2","#f4e6c8","#ffeccf","#efe0c4","#fff1dc"];p.forEach((O,Y)=>{let at=y.filter(tt=>tt[6]===O),lt=at.filter(tt=>tt[7]),G=at.filter(tt=>!tt[7]);o(O.g[0],M,lt,{tint:tt=>_[(tt*3+Y)%5]}),o(O.g[1],b,lt,{cast:u>1}),o(O.f[0],M,G,{cast:!1,tint:tt=>_[(tt*3+Y)%5]}),o(O.f[1],b,G,{cast:!1})}),i.houses=y;let S=(O,Y,at)=>y.every(lt=>Math.hypot(lt[0]-O,lt[2]-Y)>lt[6].R*.86+at),R=[],E=[],L=[],N=[],C=[],D=[];for(let O=0;O<t.n;O+=2)for(let Y of[1,-1]){let at=e(),lt=t.lim+1.6+e()*2.4,G=Oe(t,O,Y*lt,-.4),tt=S(G[0],G[2],.6)&&c(G[0],G[2])[0]>t.lim+1.2;if(at<.4*l&&tt?R.push([G[0],G[1],G[2],e()*6,.8+e()*.5,.9+e()*.35]):at<.62*l&&tt&&S(G[0],G[2],1.5)&&E.push([G[0],G[1],G[2],e()*6,.9+e()*.35]),e()<.34*l){let Ot=Oe(t,O,Y*(t.lim+.28),.86);L.push([...Ot,Math.atan2(-t.tz[O]*Y,t.tx[O]*Y),.85+e()*.6])}else if(e()<.1){let Ot=Oe(t,O,Y*(t.lim+.25),1);D.push([...Ot,0,.8+e()*.4])}O%14===0&&Y===(O%28?1:-1)&&tt&&C.push([...Oe(t,O,Y*(t.lim+1),0),0,1])}let F=[],I=[];for(let O=0;O<560*l;O++){let Y=e()*t.n|0,at=e()<.5?1:-1,lt=t.lim+8+e()*e()*110,G=Oe(t,Y,at*lt,0),[tt]=c(G[0],G[2]);if(tt<t.lim+5||!S(G[0],G[2],1))continue;let Ot=m(G[0],G[2])[0]-.3;(e()<.42?F:e()<.75?I:N).push([G[0],Ot,G[2],e()*6,.85+e()*.7])}for(let O of y)if(O[6]&&e()<.6*l){let Y=O[3],at=O[6].R*.62;L.push([O[0]+Math.cos(Y)*at*(e()<.5?1:-1)*.6+Math.sin(Y)*at*.9,O[1]+2.6+e(),O[2]-Math.sin(Y)*at*.3+Math.cos(Y)*at*.9,Y,1.5+e()*.7])}let U=n({vertexColors:!0}),X=a("cypress","#5f7f47"),W=a("olive","#a9b284"),q={tint:O=>["#ffffff","#e6f0d2","#d8e6c6"][O%3]},k={tint:O=>["#ffffff","#e8eed8","#f0ecc8"][O%3]};{let O=Bm(e,u?130:80),Y=zm(e,u?130:80),at=Bm(e,42,1.7),lt=zm(e,42,1,1.6);o(O[0],X,R,q),o(O[1],U,R,{cast:!1}),o(Y[0],W,E,k),o(Y[1],U,E,{cast:!1}),o(at[0],X,F,{cast:!1,...q}),o(lt[0],W,I,{cast:!1,...k})}let $=bs(u?105:55,(O,Y)=>{let at=(Y()+Y()-1)*2.3,lt=1-(at/2.4)**2,G=Y(),tt=(.55-G*1.25)*lt,Ot=-.3+(G<.45?G*1.3:.58-(G-.45)*.12)*lt+Y()*.16;return[at,tt,Ot,at*.25,.55+tt*.6,G<.3?.2:1,ie(.55+tt*.6,0,1)]},.62,e,.34);o($,a("flower","#ffffff"),L,{tint:O=>["#ffffff","#ffd9f2","#ffe6d8","#ffffff"][O%4]});let et=bs(40,(O,Y)=>{let at=Y()*6.283,lt=Y()*1.4;return[Math.cos(at)*Math.cos(lt)*.7,.35+Math.sin(lt)*.6,Math.sin(at)*Math.cos(lt)*.7,Math.cos(at),1,Math.sin(at),.4+Math.sin(lt)*.6]},.7,e);o(et,a("bush","#8c9a56"),N),o(qe([se(new _i([[.13,0],[.2,.16],[.23,.34],[.19,.36],[.17,.3],[.001,.28]].map(O=>new ct(...O)),10),"#b4633c")]),b,D),o(bs(14,(O,Y)=>[(Y()-.5)*.2,.5+Y()*.25,(Y()-.5)*.2,Y()-.5,1,Y()-.5,.6+Y()*.4],.42,e),a("flower","#ffffff"),D),Of(i,C,!1),i.hf=m}function nM(i){let{T:t,r:e,mat:n,own:s,add:r,inst:o,leafM:a,dens:l,dist:c,stone:h,q:u}=i,d=t.n,f=(C,D)=>{let F=Kn(C*t.ds/46+(D>0?0:50),D*3+9,1);return Qn(.6,.7,F)},g=(C,D)=>{let F=C/d,I=U=>{let X=C%d*t.ds;return jn(Kn(X/U,D*7,4),Kn((X-t.len)/U,D*7,4),Qn(.9,1,F))};return jn(5+I(38)*13+I(14)*3,.5,f(C%d,D)*(1-Qn(.93,.99,F))*Qn(0,.04,F))},x={};for(let C of[1,-1]){let D=Array.from({length:d},(F,I)=>g(I,C));for(let F=0;F<4;F++)D=D.map((I,U)=>(D[(U+d-1)%d]+I*2+D[(U+1)%d])/4);x[C]=D}let m=C=>{let D=Kn(C*.62,2,3),F=Kn(C*2.4,8,1),I=[[.86,.6,.46],[.97,.8,.64],[.74,.47,.36],[1,.9,.76]],U=D*3.999|0,X=D*4-U,W=I[U],q=I[Math.min(3,U+1)];return W.map((k,$)=>jn(k,q[$],X*.6)*(.84+F*.3))},p=If();s(p.map),s(p.nor);let v=p.map,w=n({map:v,normalMap:p.nor,vertexColors:!0,roughness:.96});for(let C of[1,-1]){let D=u?11:7,F=[],I=[],U=[],X=[];for(let $=0;$<=d;$++){let et=$%d,O=x[C][et];for(let Y=0;Y<=D;Y++){let at=Y/D,lt,G;if(Y===D)lt=O+.4,G=12.4;else{let Gt=at*D/(D-1);lt=-1+Gt*(O+1);let jt=t.x[et],rt=t.z[et],gt=hh(jt/9+C*30,rt/9,lt/5,3)-.45,pt=Math.floor(lt/2.6)*.42;G=.35+Math.max(0,pt)*.55+Math.max(0,gt)*3.4*Math.min(1,lt/2.5+.15)+Gt*Gt*1.4}let tt=Oe(t,et,C*(t.lim+G),lt);F.push(...tt),I.push($*t.ds/t.len*Math.round(t.len/19),(lt+t.y[et]*.6)/11);let Ot=m(lt*.6+t.y[et]*.6+Kn($/20,3,C)*1.6),Pt=.58+.42*Qn(-.2,2.6,lt);U.push(...Ot.map(Gt=>Gt*Pt))}}let W=D+1;for(let $=0;$<d;$++)for(let et=0;et<D;et++){let O=$*W+et,Y=O+1,at=O+W,lt=at+1;C<0?X.push(O,Y,at,Y,lt,at):X.push(O,at,Y,Y,at,lt)}let q=new fe;q.setAttribute("position",new Lt(F,3)),q.setAttribute("uv",new Lt(I,2)),q.setAttribute("color",new Lt(U,3)),q.setIndex(X),q=q.toNonIndexed(),q.computeVertexNormals();let k=q.attributes.normal;r(q,w,{cast:u>0})}let M=(C,D)=>{let[F,I]=c(C,D),U={},X=(C-t.x[I])*t.tz[I]-(D-t.z[I])*t.tx[I]>0?1:-1,W=F-t.lim,q=x[X][I],k=t.y[I]+q+.2+(hh(C/46,D/46,1,4)-.45)*Qn(8,60,W)*30-Qn(40,150,W)*4,$=W<7.9?t.y[I]-(F<t.hw+1?.9:.6):k,et=.86+Kn(C/9,D/9,4)*.3,O=Qn(0,14,Math.abs($%7));return[$,[et*jn(.9,.98,O),et*jn(.7,.8,O),et*jn(.5,.6,O)]]};Uf(i,M,n({map:s(is(["#e6c79c","#d6ad7c","#f0d9b4","#c79a6a","#dbb888"])),vertexColors:!0,roughness:1}),{pad:230}),Ff(i,n({map:s(is(["#d9b184","#c99c6c","#e6c79c","#b98a5c"],4)),roughness:1}),1.2);let b=new ta(1,u>1?2:1);{let C=b.attributes.position;for(let D=0;D<C.count;D++){let F=C.getX(D),I=C.getY(D),U=C.getZ(D),X=.72+hh(F*1.3+5,I*1.3+5,U*1.3+5,3)*.62;C.setXYZ(D,F*X*1.15,I*X*.78,U*X)}b.computeVertexNormals()}se(b,"#c98a5e",(C,D)=>.8+.3*Kn(D*4+9,1,1)),b.setAttribute("color",se(b,"#f3d9c0",(C,D)=>.8+.3*Kn(D*4+9,1,1)).attributes.color);let y=[],_=[],S=[];for(let C=0;C<d;C++)for(let D of[1,-1]){let F=x[D][C]<2.4;if(e()<(F?.62:.13)*(.4+l*.6)){let I=.45+e()*(F?1.1:.55),U=Oe(t,C,D*(t.lim+.35+I*.8),0);y.push([U[0],U[1]+I*.18,U[2],e()*6,I])}if(e()<.1*l&&_.push([...Oe(t,C,D*(t.lim+.1+e()*.4),0),e()*6,.5+e()*.4]),C%5===0&&e()<.5*l){let I=Oe(t,C,D*(t.lim+10+e()*26),0),U=M(I[0],I[2])[0];c(I[0],I[2])[0]>t.lim+10&&(e()<.45?S:_).push([I[0],U-.2,I[2],e()*6,.9+e()*.8])}}for(let C=0;C<170*l;C++){let D=e()*d|0,F=e()<.5?1:-1,I=Oe(t,D,F*(t.lim+11+e()*90),0);if(c(I[0],I[2])[0]<t.lim+10)continue;let U=.6+e()*e()*3.4;S.every(X=>Math.hypot(X[0]-I[0],X[2]-I[2])>U*1.4+2)&&y.push([I[0],M(I[0],I[2])[0]+U*.15,I[2],e()*6,U])}o(b,n({map:v,vertexColors:!0,roughness:.96}),y,{tint:C=>["#ffffff","#f2ddc6","#ffe8cf"][C%3]});let R=[bs(u?90:50,(C,D)=>{let F=D()*6.283,I=Math.sqrt(D())*2.3;return[Math.cos(F)*I+.3,2.9+.35*(1-I/2.3)+D()*.25,Math.sin(F)*I,Math.cos(F)*.3,1,Math.sin(F)*.3,.45+D()*.55]},1.05,e,.35),qe([[.3,0],[1.3,.5],[-.9,-.6]].map(([C,D])=>se(new ri(new Yn([le([0,-.3,0]),le([.1,1.2,0]),le([C,2.9,D])]),5,.11,5),"#6f5641")))];o(R[0],a("olive","#8f9a58"),S),o(R[1],n({vertexColors:!0}),S),o(bs(26,(C,D)=>{let F=D()*6.283,I=D()*1.4;return[Math.cos(F)*Math.cos(I)*.6,.25+Math.sin(I)*.5,Math.sin(F)*Math.cos(I)*.6,Math.cos(F),1,Math.sin(F),.4+Math.sin(I)*.6]},.6,e),a("olive","#b0a870"),_);let E=iM(),L=[],N=0;for(let C=20;C<d&&L.length<11;C+=3)for(let D of[1,-1])if(x[D][C]<1.3&&C-N>12){N=C;let F=24+e()*18;for(let I=0;I<3;I++){let U=Oe(t,(C+I*3)%d,D*(t.lim+F+I*2.4),0);c(U[0],U[2])[0]>t.lim+13&&L.push([U[0],M(U[0],U[2])[0]-.05,U[2],Math.atan2(t.tx[C],t.tz[C])+(e()-.5)*.7,I===2?.75:1])}}o(E,n({vertexColors:!0,roughness:.95}),L),i.camels=L.length}function iM(){let i="#b98d5c",t=[],e=(r,o,a,l,c,h,u=0,d=i)=>{let f=new sn(1,10,7);f.scale(l,c,h),u&&f.rotateX(u),t.push(se(f.translate(r,o,a),d,(g,x)=>.72+.28*Qn(1,2.4,x)))};e(0,1.72,0,.4,.44,.88),e(0,2.18,-.05,.24,.38,.42),e(0,1.8,.62,.3,.34,.4),e(0,1.78,-.62,.32,.36,.4);let n=new Yn([le([0,1.75,.85]),le([0,1.62,1.28]),le([0,1.95,1.58]),le([0,2.45,1.66])]),s=new ri(n,12,.16,9);t.push(se(s,i)),e(0,2.55,1.8,.13,.15,.27,.12),e(0,2.48,2.02,.09,.1,.14,.1,"#a57c4e");for(let r of[1,-1])e(r*.1,2.7,1.66,.03,.08,.04);for(let r of[1,-1])for(let[o,a]of[[.6,.05],[-.62,-.08]]){let l=new Yn([le([r*.2,1.6,o]),le([r*.21,.95,o+a]),le([r*.21,.45,o-a*.6]),le([r*.21,.03,o])]);t.push(se(new ri(l,8,.075,7),i)),e(r*.21,.95,o+a,.1,.11,.1),e(r*.21,.05,o+.04,.11,.06,.14,0,"#8f6a42")}return t.push(se(new ri(new Yn([le([0,1.85,-.98]),le([0,1.5,-1.12]),le([0,1.15,-1.08])]),6,.03,5),i)),t.push(Ht(.84,.05,.62,0,2.02,-.05,"#8e2f3c",{})),t.push(se(new sn(1,12,6,0,6.3,0,1.5).scale(.42,.2,.5).translate(0,1.98,-.05),"#a83f48")),qe(t.map(r=>(r=r.index?r.toNonIndexed():r,r.deleteAttribute("uv"),r)))}function qm(i,t,e,n,s,r){let{K:o,own:a,add:l,time:c,q:h}=i,u=a(new Cn({uniforms:{t:c,n:{value:a(Cf())},sun:{value:le(o.sun).normalize()},sc:{value:new kt(o.sunC).multiplyScalar(o.night?1.3:1.5)},deep:{value:o.night?new kt(.006,.013,.03):new kt(.03,.1,.14)},hor:{value:le(o.hor).multiplyScalar(o.night?.55:.72)},mid:{value:le(o.mid)},fc:{value:new kt(o.fog[0])},fd:{value:o.fog[1]}},vertexShader:"varying vec3 p;void main(){vec4 w=modelMatrix*vec4(position,1.);p=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:`varying vec3 p;uniform float t,fd;uniform sampler2D n;uniform vec3 sun,sc,deep,hor,mid,fc;void main(){vec3 v=normalize(cameraPosition-p);float D=distance(cameraPosition,p);vec2 a=texture2D(n,p.xz*.045+vec2(t*.012,t*.018)).xy-.5,b=texture2D(n,p.xz*.013-vec2(t*.009,-t*.006)).xy-.5;float fl=1./(1.+D*.012);vec3 N=normalize(vec3((a.x+b.x)*.75*fl,1.,(a.y+b.y)*.75*fl));float f=.04+.96*pow(1.-max(dot(N,v),0.),5.);vec3 r=reflect(-v,N);vec3 s=mix(hor,mid,smoothstep(0.,.35,r.y));vec3 c=mix(deep,s,f);float sp=max(dot(normalize(r),sun),0.);c+=sc*(pow(sp,240.)*5.+pow(sp,24.)*.22);float fo=1.-exp(-fd*fd*D*D*.35);c=mix(c,hor*.95,fo);gl_FragColor=vec4(c,1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
 }`})),d=new Ue(n,s).rotateX(-Math.PI/2).translate(t,r,e);return l(d,u,{recv:!1})}function km(i,t){let e=[],n=[],s=[],{w:r,d:o,h:a}=t,l=Math.round(a/3),c=t.col;if(e.push(Ht(r,a+1,o,0,a/2-.5,0,c)),t.curve){let u=new nn(o/2,o/2,a+1,18).translate(r/2,a/2-.5,0);Gm(u,4),e.push(se(u,c))}for(let u=0;u<l;u++){let d=u*3+.9;n.push(Ht(r+(t.curve?0:.3),.14,.5,0,u*3+2.72,o/2+.2,"#d9d5c9"));let f=Math.floor(r/2.3);for(let g=0;g<f;g++){let x=(g+.5)/f*r-r/2,m=i()<.5,p=new Ue(1.35,1.35).translate(x,d+.7,o/2+.02);(m?s:n).push(se(p,m?["#ffc67a","#ffe2b0","#ffab58","#bcd4ff"][i()*3.3|0]:"#1c2430")),t.lo||n.push(se(new Ue(.06,1.35).translate(x,d+.7,o/2+.04),"#c9c5b8"))}if(u>0&&t.balc){let g=(u%2?1:-1)*r*.2;n.push(Ht(r*.5,.14,1.4,g,u*3+.05,o/2+.7,"#e6e2d6"),Ht(r*.5,.75,.08,g,u*3+.45,o/2+1.38,"#e6e2d6"))}for(let g of[1,-1])for(let x=0;x<Math.floor(o/2.6);x++){let m=(x+.5)*2.6-o/2;if(g>0&&t.curve)continue;let p=i()<.4,v=new Ue(1.1,1.2).rotateY(g*Math.PI/2).translate(g*(r/2+.02),d+.7,m);(p?s:n).push(se(v,p?"#ffbd70":"#1c2430"))}}e.push(Ht(r+.2,.5,.2,0,a+.2,o/2,c),Ht(r+.2,.5,.2,0,a+.2,-o/2,c),Ht(.2,.5,o,r/2,a+.2,0,c),Ht(.2,.5,o,-r/2,a+.2,0,c));for(let u=0;u<(t.lo?0:3);u++){let d=(i()-.5)*r*.7,f=(i()-.5)*o*.6;n.push(Aa(.45,.45,1.1,10,d,a+1,f,"#dcdad2"),Ht(1.5,.06,1,d+.9,a+.75,f,"#20303f",{rx:-.5}))}if(t.shop){s.push(se(new Ue(r*.82,1.9).translate(0,1.25,o/2+.03),"#ffcf8a"));for(let u=0;u<5;u++)n.push(Ht(.08,1.95,.08,(u/4-.5)*r*.82,1.25,o/2+.06,"#23262b"));n.push(Ht(r*.9,.08,1.7,0,2.55,o/2+.8,t.shop,{rx:.2}))}let h=u=>qe(u);return[h(e),h(n),h(s)]}function sM(i){let{T:t,r:e,mat:n,own:s,add:r,inst:o,leafM:a,dens:l,dist:c,q:h,G:u}=i,d=s(wa("#8d8575","#6f6a60",3)),f=k=>k<-t.lim+1;Uf(i,(k,$)=>{let[et]=c(k,$),O=k<-13.5?-3.2:et<t.lim+1?-.35:-.06,Y=.75+Kn(k/12,$/12,1)*.35;return[O,[Y,Y,Y]]},n({map:s(is(["#6d6a63","#7a766b","#5f5c57","#837d70"])),vertexColors:!0,roughness:.95}),{pad:150}),Ff(i,n({map:d,roughness:.7,envMapIntensity:.8}),.8);{let k=new Ue(6.4,660,1,1).rotateX(-Math.PI/2).translate(-11.6,.045,0),$=k.attributes.uv;for(let et=0;et<$.count;et++)$.setXY(et,$.getX(et)*2,$.getY(et)*206);r(k,n({map:d,roughness:.7})),r(Ht(1.2,3.6,660,-14.9,-1.7,0,"#9b907c"),n({vertexColors:!0}))}{let k=[],$=new Ue(26,660,14,120).rotateX(-Math.PI/2).translate(-28,0,0),et=$.attributes.position;for(let O=0;O<et.count;O++){let Y=et.getX(O),at=et.getZ(O);et.setY(O,jn(-1.7,-3.1,Qn(-16,-40,Y)*1)-(-Y-15)*.05+Kn(Y/3,at/3,2)*.18)}$.computeVertexNormals(),r($,n({map:s(is(["#b79f78","#a78f68","#c4ae88","#98815c"],6)),roughness:1}))}qm(i,-440,0,820,1700,-2.85),Hm(i,[[0,-.4],[0,.72],[-.05,.72],[-.05,.86],[.42,.86],[.42,.72],[.38,.72],[.38,-1.2]],n({color:"#d2c8b2",roughness:.8}));let x=[];for(let k=-326;k<326;k+=2.2)x.push([-14.6,0,k]);o(qe([se(new _i([[.13,0],[.13,.08],[.07,.16],[.12,.42],[.07,.72],[.12,.84],[.12,.9]].map(k=>new ct(...k)),5),"#cfc6b2"),Ht(.24,.1,2.2,0,.95,0,"#d8cfba"),se(new _i([[.09,0],[.06,.16],[.1,.42],[.06,.9]].map(k=>new ct(...k)),5).translate(0,0,.73),"#cfc6b2"),se(new _i([[.09,0],[.06,.16],[.1,.42],[.06,.9]].map(k=>new ct(...k)),5).translate(0,0,-.73),"#cfc6b2")].map(k=>k.index?k.toNonIndexed():k)),n({vertexColors:!0,roughness:.7}),x);let m=[],p=Lf(8),v=[[13,9,12,{balc:1,col:"#d8d2c4",shop:"#7d2f35"}],[11,9,9,{balc:1,curve:1,col:"#cfc4b0"}],[12,9,15,{balc:1,col:"#c6c4c0",shop:"#2d5a66"}],[10,8,6,{col:"#d6c3a2",shop:"#a8622f"}],[14,10,18,{balc:1,curve:1,col:"#d3cfc6"}]];for(let[k,$,et,O]of v)m.push({R:Math.hypot(k,$)/2,g:km(p,{w:k,d:$,h:et,...O}),f:km(p,{w:k,d:$,h:et,...O,lo:1})});let w=Wm(i,{rows:h?[[3.4,15.5],[21,21]]:[[3.4,18]],pick:k=>m[k()*m.length|0],ok:k=>k[0]>-2,y:(k,$,et)=>0});for(let k=-300;k<300;k+=24)for(let $ of[-0])if(Math.abs(k)>200){let et=m[e()*5|0];w.push([6+et.R,0,k,-Math.PI/2,1,1,et,!1])}let M=n({map:s(is(["#ffffff","#faf8f2","#f2efe6","#fdfbf6"],7)),vertexColors:!0,roughness:.85}),b=n({vertexColors:!0,roughness:.7});for(let k of[M,b])k.onBeforeCompile=$=>{$.vertexShader=`varying float vWy;
`+$.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vWy=position.y;`),$.fragmentShader=`varying float vWy;
`+$.fragmentShader.replace("#include <emissivemap_fragment>","totalEmissiveRadiance+=vec3(.50,.27,.10)*exp(-max(vWy,0.)*.30)*diffuseColor.rgb;")};let y=s(new Ge({vertexColors:!0}));m.forEach(k=>{let $=w.filter(Y=>Y[6]===k),et=$.filter(Y=>Y[7]),O=$.filter(Y=>!Y[7]);o(k.g[0],M,et),o(k.g[1],b,et,{cast:!1}),o(k.g[2],y,et,{cast:!1,recv:!1}),o(k.f[0],M,O,{cast:!1}),o(k.f[1],b,O,{cast:!1}),o(k.f[2],y,O,{cast:!1,recv:!1})});let _=(k,$,et)=>w.every(O=>Math.hypot(O[0]-k,O[2]-$)>O[6].R*.8+et),S=[],R=[],E=[],L=[];for(let k=-318;k<318;k+=11)S.push([-12.9+(e()-.5)*.4,0,k+e()*2,e()*6,.95+e()*.35]),(h||k%2)&&R.push([-10.4,0,k+5.5,0,1,1,[3.4,0]]),e()<.6&&L.push([-13.6,.05,k+3,Math.PI/2,1]);for(let k=0;k<t.n;k+=5)for(let $ of[1,-1]){let et=Oe(t,k,$*(t.lim+1.5),0);et[0]<2||!_(et[0],et[2],.3)||c(et[0],et[2])[0]<t.lim+1.2||((k/5|0)%2?R.push([et[0],0,et[2],0,1,1,[-t.tz[k]*$*4,t.tx[k]*$*4]]):e()<.7?S.push([et[0]+t.tz[k]*$*.8,0,et[2]-t.tx[k]*$*.8,e()*6,.8+e()*.3]):E.push([et[0],0,et[2],e()*6,1]))}let N=Xm(e),C=s(new Vs({map:s(lh()),color:"#7d9a55",alphaTest:.4,vertexColors:!0,side:ln,emissive:"#5a3d14",emissiveIntensity:.22}));o(N[0],C,S),o(N[1],n({vertexColors:!0}),S),Of(i,R,!0),o(bs(44,(k,$)=>{let et=$()*6.283,O=$()*1.4;return[Math.cos(et)*Math.cos(O)*.7,.5+Math.sin(O)*.6,Math.sin(et)*Math.cos(O)*.7,Math.cos(et),1,Math.sin(et),.4+Math.sin(O)*.6]},.66,e),a("flower","#c9a9c4"),E),o(qe([Ht(1.8,.07,.16,0,.46,-.17,"#8a5c36"),Ht(1.8,.07,.16,0,.46,.02,"#8a5c36"),Ht(1.8,.07,.16,0,.46,.21,"#8a5c36"),Ht(1.8,.16,.06,0,.7,-.32,"#8a5c36",{rx:-.15}),Ht(1.8,.16,.06,0,.92,-.36,"#8a5c36",{rx:-.15}),Ht(.08,.46,.5,.7,.23,0,"#23262b"),Ht(.08,.46,.5,-.7,.23,0,"#23262b")]),b,L);let D=[];for(let k=0;k<60*l;k++)D.push([-18-e()*9,-2-e()*.3,(e()-.5)*560,e()*6,1]);let F=new si(1.25,.55,8,1,!0);o(qe([se(F.translate(0,2.1,0),"#c5533f",(k,$,et)=>Math.floor((Math.atan2(et,k)+7)/.7854)%2?1:2),Aa(.03,.03,2.2,6,0,1.1,0,"#e6e0d0")].map(k=>k.index?k.toNonIndexed():k)),n({vertexColors:!0,side:ln}),D);let I=new sn(1,16,8,0,6.3,Math.PI/2,Math.PI/2);I.scale(1,1,3);let U=qe([se(I,"#e8e4da"),Ht(1.7,.08,4.6,0,0,0,"#a37a4c"),Ht(1,.6,1.5,0,.3,-.2,"#f1eee6"),Aa(.05,.05,7.5,6,0,3.7,.5,"#d9d6cc"),Ht(.08,.08,2.8,0,1.1,-1,"#d9d6cc")].map(k=>k.index?k.toNonIndexed():k)),X=[];for(let k=0;k<16;k++)X.push([-52-e()*70,-2.55,(k-8)*30+e()*14,e()*6,1+e()*.5]);let W=o(U,b,X,{cast:!1}),q=s(new fe);q.setAttribute("position",new Lt(X.flatMap(k=>[k[0],k[1]+7.5*k[4],k[2]]),3)),u.add(new Gr(q,s(new Bs({map:s(ao(2.5)),color:"#ffe2ad",size:2.2,transparent:!0,blending:Nn,depthWrite:!1})))),i.palms=S.length}function rM(i){let{T:t,r:e,mat:n,own:s,add:r,inst:o,G:a,q:l,dens:c}=i,h=t.w,u=t.h,d=s(ah("park")),f=new xi,g=6,x=h+g,m=u+g,p=t.rc+g;f.moveTo(-x+p,-m),f.lineTo(x-p,-m),f.absarc(x-p,-m+p,p,-Math.PI/2,0),f.lineTo(x,m-p),f.absarc(x-p,m-p,p,0,Math.PI/2),f.lineTo(-x+p,m),f.absarc(-x+p,m-p,p,Math.PI/2,Math.PI),f.lineTo(-x,-m+p),f.absarc(-x+p,-m+p,p,Math.PI,Math.PI*1.5);let v=new Ue(360,360).rotateX(-Math.PI/2),w=v.attributes.uv;for(let G=0;G<w.count;G++)w.setXY(G,w.getX(G)*30,w.getY(G)*18);v.translate(0,0,360/2-u-22),r(v,n({map:d,roughness:.82}));let M=document.createElement("canvas");M.width=2048,M.height=1536;let b=M.getContext("2d"),y=G=>1024+G*2048/(h*2+4),_=G=>768+G*1536/(u*2+4),S=2048/(h*2+4);b.lineWidth=5,b.strokeStyle="rgba(236,226,200,.8)";for(let G of t.isl)b.beginPath(),b.arc(y(G[0]),_(G[1]),(G[2]+5)*S,0,7),b.setLineDash([22,18]),b.stroke();b.setLineDash([]),b.strokeStyle="rgba(224,170,70,.85)",b.beginPath(),b.arc(y(0),_(0),19*S,0,7),b.stroke();for(let G=0;G<9;G++)for(let tt of[1,-1])b.save(),b.translate(y(-32+G*8),_(tt*(u-5))),b.rotate(.5),b.fillStyle="rgba(236,226,200,.7)",b.fillRect(-2.5,-32,5,64),b.restore();for(let G=0;G<60;G++){b.strokeStyle="rgba(18,16,16,.20)",b.lineWidth=5,b.beginPath();let tt=e()*6,Ot=(e()-.5)*h*1.6,Pt=(e()-.5)*u*1.6,Gt=8+e()*22;b.arc(y(Ot),_(Pt),Gt*S,tt,tt+.6+e()*1.8),b.stroke(),b.beginPath(),b.arc(y(Ot),_(Pt),(Gt+1.5)*S,tt,tt+.6+e()*1.6),b.stroke()}let R=s(Ln(M,{rep:!1,an:8})),E=new Ue(h*2+4,u*2+4).rotateX(-Math.PI/2).translate(0,.02,0);r(E,n({map:R,transparent:!0,roughness:.85,polygonOffset:!0,polygonOffsetFactor:-1})),qm(i,0,-u-22-300,1400,600,-1.8),r(Ht(360,3,1.6,0,-1.35,-u-22,"#a79f8f"),n({vertexColors:!0}));let L=[],N=[],C=(G,tt,Ot)=>N.push([G,0,tt,Ot]),D=2.05;for(let G=-h+t.rc;G<=h-t.rc;G+=D)for(let tt of[1,-1])C(G,tt*(u+.45),0);for(let G=-u+t.rc;G<=u-t.rc;G+=D)for(let tt of[1,-1])C(tt*(h+.45),G,Math.PI/2);for(let[G,tt,Ot]of[[1,1,0],[-1,1,Math.PI/2],[-1,-1,Math.PI],[1,-1,Math.PI*1.5]]){let Pt=t.rc+.45,Gt=Math.round(Pt*Math.PI/2/D);for(let jt=0;jt<Gt;jt++){let rt=Ot+(jt+.5)/Gt*Math.PI/2;C(G*(h-t.rc)+Math.cos(rt)*Pt,tt*(u-t.rc)+Math.sin(rt)*Pt,-rt+Math.PI/2)}}let F=new Gs(new xi([[-.36,0],[.36,0],[.3,.22],[.14,.38],[.11,.86],[-.11,.86],[-.14,.38],[-.3,.22]].map(G=>new ct(...G))),{depth:1.98,bevelEnabled:!1}).translate(0,0,-.99).rotateY(Math.PI/2);o(se(F,"#ffffff",(G,tt)=>.8+.2*Qn(0,.8,tt)),n({vertexColors:!0,roughness:.8}),N,{tint:G=>G%6<3?"#b5502f":"#e6dcc6"});let I=[],U=[];for(let G of t.isl){let tt=Math.max(8,Math.round(G[2]*6.283/.95));for(let Ot=0;Ot<tt;Ot++)for(let Pt=0;Pt<2;Pt++)I.push([G[0]+Math.cos(Ot/tt*6.283)*(G[2]-.42),.16+Pt*.28,G[1]+Math.sin(Ot/tt*6.283)*(G[2]-.42),0,1,1,Ot]);U.push(G)}o(new Dn(.33,.145,6,11).rotateX(Math.PI/2),n({roughness:.8}),I,{tint:(G,tt)=>tt[6]%4<2?"#e4dac4":tt[6]%4===2?"#b5502f":"#1e1f22"}),o(new nn(1,1,.34,28).translate(0,.17,0),n({map:s(is(["#8d8a52","#a59a62","#6f7a40","#b8a873"])),roughness:1}),t.isl.map(G=>[G[0],0,G[1],0,G[2]-.8,1/(G[2]-.8)]));let X=Xm(e),W=[];for(let G of t.isl)if(G[2]>5)for(let tt=0;tt<3;tt++)W.push([G[0]+Math.cos(tt*2.1)*2.6,.2,G[1]+Math.sin(tt*2.1)*2.6,tt*2,1.1+tt*.12]);else W.push([G[0],.2,G[1],e()*6,.95]);for(let G=-150;G<150;G+=15)W.push([G,0,u+16,e()*6,1.2+e()*.3]);o(X[0],s(new Vs({map:s(lh()),color:"#93a85a",alphaTest:.4,vertexColors:!0,side:ln})),W),o(X[1],n({vertexColors:!0}),W);let q=[Ht(2.44,2.5,6.06,0,1.3,0,"#ffffff")];for(let G=0;G<10;G++)for(let tt of[1,-1])q.push(Ht(.06,2.2,.26,tt*1.23,1.3,-2.75+G*.61,"#d4d4d4"));for(let G of[1,-1])for(let tt of[3,-3])q.push(Ht(.18,2.6,.14,G*1.17,1.3,tt,"#bdbdbd"));q.push(Ht(.06,2.2,.06,.35,1.3,3.06,"#8a8a8a"),Ht(.06,2.2,.06,-.35,1.3,3.06,"#8a8a8a"));let k=[],$=(G,tt,Ot,Pt)=>{for(let Gt=0;Gt<Pt;Gt++)k.push([G+(e()-.5)*.2,Gt*2.6,tt+(e()-.5)*.2,Ot+(e()-.5)*.02,1])};for(let G=-u-10;G<u+12;G+=6.6)for(let tt of[1,-1])for(let Ot=0;Ot<3;Ot++)e()<.86&&$(tt*(h+9+Ot*3),G,0,1+(e()*(2.2+Ot)|0));for(let G=-h+8;G<h;G+=6.7)for(let tt=0;tt<2;tt++)Math.abs(G)>20&&e()<.8&&$(G,u+8+tt*3,Math.PI/2,1+(e()*2.4|0));o(qe(q),n({vertexColors:!0,roughness:.62,metalness:.15}),k,{tint:G=>["#a8472f","#2f6673","#c79a45","#6d7a3f","#3d4f6b","#d2c5a8","#8c3b3f"][G*5%7]});let et=[],O="#c07a35";for(let G of[1,-1])for(let tt of[-5,5])et.push(Ht(1,26,1,G*8,13,tt,O),Ht(16,.8,.8,0,8,tt,O));et.push(Ht(17,1.2,1.2,0,26,5,O),Ht(17,1.2,1.2,0,26,-5,O),Ht(2.2,1.6,58,0,27.4,-14,O),Ht(1,14,1,0,34,-2,O),Ht(3.4,2.6,4,0,25,-22,"#e6dcc6"),Ht(6,3,5,0,29.6,8,"#e6dcc6"));for(let[G,tt,Ot,Pt]of[[34,40,-2,-40],[34,34,-2,12]]){let Gt=new nn(.12,.12,Math.hypot(tt-28+0,Pt-Ot)*1,5)}o(qe(et),n({vertexColors:!0,roughness:.6}),[[-46,-2,-u-20,0,1],[36,-2,-u-20,0,1],[112,-2,-u-20,0,1]]);let Y=[];for(let G of[-60,0,60]){let tt=new nn(11,11,46,20,1,!1,-Math.PI/2,Math.PI).rotateX(Math.PI/2).rotateY(Math.PI/2).translate(G,5,u+42);Y.push(se(tt,"#a9a498",(Ot,Pt)=>.7+.3*Math.sin(Ot*3)*.4+.1),Ht(46,5.2,22,G,2.6,u+42,"#c9b48e"),Ht(8,4.4,.3,G-10,2.2,u+30.9,"#3f5a63"),Ht(8,4.4,.3,G+10,2.2,u+30.9,"#3f5a63"))}r(qe(Y.map(G=>G.index?G.toNonIndexed():G)),n({vertexColors:!0,roughness:.8,side:ln}),{cast:l>0});let at=[];for(let G=-60;G<=60;G+=30)for(let tt of[1,-1])at.push([G,0,tt*(u+3),0,1.6]);Of(i,at,!1);let lt=qe([se(new si(.17,.62,12).translate(0,.34,0),"#d9632b",(G,tt)=>tt>.28&&tt<.44?2:1),Ht(.44,.05,.44,0,.03,0,"#d9632b")].map(G=>G.index?G.toNonIndexed():G));i.cone=lt}var dh=class{constructor(t,e){this.max=t,this.n=0,this.i=0;let n=new aa;n.setAttribute("position",new Lt([-.5,-.5,0,.5,-.5,0,.5,.5,0,-.5,.5,0],3)),n.setIndex([0,1,2,0,2,3]),this.a=new $i(new Float32Array(t*4),4),this.b=new $i(new Float32Array(t*4),4),this.a.setUsage(Jr),this.b.setUsage(Jr),n.setAttribute("a",this.a),n.setAttribute("b",this.b),n.instanceCount=0,this.tx=Ef(),this.m=new Cn({transparent:!0,depthWrite:!1,uniforms:{m:{value:this.tx},l:{value:new kt(e)}},vertexShader:"attribute vec4 a,b;varying vec2 u;varying vec4 c;void main(){u=position.xy+.5;float s=sin(b.x),k=cos(b.x);vec2 q=mat2(k,s,-s,k)*position.xy*a.w;vec4 p=viewMatrix*vec4(a.x,a.y+(b.z<1.5?a.w*.30:0.),a.z,1.);p.xy+=q;c=vec4(b.y,b.z,b.w,1.);gl_Position=projectionMatrix*p;}",fragmentShader:`uniform sampler2D m;uniform vec3 l;varying vec2 u;varying vec4 c;void main(){vec4 t=texture2D(m,u);vec3 k=c.y<.5?vec3(.93,.92,.90):c.y<1.5?vec3(.80,.62,.43):vec3(3.2,1.7,.5);float f=c.y>1.5?1.:t.r;gl_FragColor=vec4(k*f*(c.y>1.5?vec3(1.):l),t.a*c.x);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}),this.mesh=new ae(n,this.m),this.mesh.frustumCulled=!1,this.mesh.renderOrder=5,this.p=[];for(let s=0;s<t;s++)this.p.push({t:9,L:1})}add(t,e,n,s,r,o,a,l,c,h,u){let d=this.p[this.i=(this.i+1)%this.max];Object.assign(d,{x:t,y:e,z:n,vx:s,vy:r,vz:o,s0:a,s1:l,L:c,al:h,kind:u,t:0,r:Math.random()*6.28,w:(Math.random()-.5)*1.6})}step(t,e){let n=this.a.array,s=this.b.array,r=0;for(let a of this.p){if(a.t>=a.L||(a.t+=t,a.t>=a.L))continue;let l=a.t/a.L,c=a.kind===2?.4:2.4;a.vx-=a.vx*c*t,a.vz-=a.vz*c*t,a.kind===2?a.vy-=14*t:a.vy-=a.vy*1.2*t,a.x+=a.vx*t,a.y+=a.vy*t,a.z+=a.vz*t,a.y<.04&&a.kind===2&&(a.y=.04,a.vy*=-.4),a.r+=a.w*t,a.d=(a.x-e.x)**2+(a.z-e.z)**2}let o=this.p.filter(a=>a.t<a.L);o.sort((a,l)=>l.d-a.d);for(let a of o){let l=a.t/a.L,c=r*4;n[c]=a.x,n[c+1]=a.y,n[c+2]=a.z,n[c+3]=a.s0+(a.s1-a.s0)*Math.sqrt(l),s[c]=a.r;let h=Math.min(1,Math.max(0,(Math.sqrt(a.d)-1.6)/2.6));s[c+1]=a.al*Math.min(1,l*9)*(1-l)*(a.kind===2?1:h),s[c+2]=a.kind,r++}this.mesh.geometry.instanceCount=r,this.a.needsUpdate=this.b.needsUpdate=!0}free(){this.mesh.geometry.dispose(),this.m.dispose(),this.tx.dispose()}},ph=class{constructor(t){this.max=t,this.i=0;let e=new fe;this.p=new Xe(new Float32Array(t*12),3),this.c=new Xe(new Float32Array(t*16),4),this.p.setUsage(Jr),this.c.setUsage(Jr),e.setAttribute("position",this.p),e.setAttribute("color",this.c);let n=new Uint32Array(t*6);for(let s=0;s<t;s++)n.set([s*4,s*4+1,s*4+2,s*4+1,s*4+3,s*4+2],s*6);e.setIndex(new Xe(n,1)),this.m=new Ge({vertexColors:!0,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4,side:2}),this.mesh=new ae(e,this.m),this.mesh.frustumCulled=!1,this.mesh.renderOrder=1,this.w=new Map}lay(t,e,n,s,r,o,a){let l=this.w.get(t);if(a<=0){l&&(l.on=!1);return}if(l||(l={},this.w.set(t,l)),!l.on){Object.assign(l,{on:!0,x:e,y:n,z:s,nx:r,nz:o,al:0});return}if((e-l.x)**2+(s-l.z)**2<.2)return;let c=.115,h=this.i,u=this.p.array,d=this.c.array;this.i=(h+1)%this.max,u.set([l.x+l.nx*c,l.y,l.z+l.nz*c,l.x-l.nx*c,l.y,l.z-l.nz*c,e+r*c,n,s+o*c,e-r*c,n,s-o*c],h*12);for(let f=0;f<4;f++)d.set([.025,.022,.02,f<2?l.al:a],h*16+f*4);Object.assign(l,{x:e,y:n,z:s,nx:r,nz:o,al:a}),this.p.clearUpdateRanges?.(),this.p.needsUpdate=this.c.needsUpdate=!0}free(){this.mesh.geometry.dispose(),this.m.dispose()}},Bf,fh;function Ym(i){Bf??(Bf=ao(1.6)),fh??(fh=(()=>{let r=new si(.115,1,10,1,!0);return r.rotateX(-Math.PI/2),r.translate(0,0,-.5),r})());let t=new Ze,e=new Ge({color:"#3f8dff",transparent:!0,opacity:.75,blending:Nn,depthWrite:!1,side:2}),n=new Ge({color:"#cfe6ff",transparent:!0,opacity:.95,blending:Nn,depthWrite:!1,side:2});for(let r of[.34,-.34]){let o=new ae(fh,e),a=new ae(fh,n);a.scale.set(.55,.55,.55),o.position.set(r,.3,-i/2),a.position.copy(o.position),t.add(o,a)}let s=new zo(new kr({map:Bf,color:"#5a9dff",blending:Nn,transparent:!0,depthWrite:!1,opacity:.6}));return s.position.set(0,.35,-i/2-.3),s.scale.set(2.4,1.6,1),t.add(s),t.visible=!1,t}function Zm(){let i=document.createElement("canvas");i.width=i.height=64;let t=i.getContext("2d"),e=t.createRadialGradient(32,32,6,32,32,31);e.addColorStop(0,"rgba(0,0,0,.62)"),e.addColorStop(.6,"rgba(0,0,0,.36)"),e.addColorStop(1,"rgba(0,0,0,0)"),t.fillStyle=e,t.fillRect(0,0,64,64);let n=new Ge({map:new Ki(i),transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-5});return()=>{let s=new ae(new Ue(2.5,4.4).rotateX(-Math.PI/2),n);return s.position.y=.03,s.renderOrder=2,s}}function Jm(){let i=document.createElement("canvas");i.width=128,i.height=256;let t=i.getContext("2d"),e=t.createImageData(128,256);for(let n=0;n<256;n++)for(let s=0;s<128;s++){let r=(255-n)/255,o=(s-64)/64,a=0;for(let c of[-.16,.16]){let h=.1+r*.62,u=(o-c*(1-r*.2))/h;a+=Math.exp(-u*u*2.6)}a*=Math.pow(1-r,.9)*Math.min(1,r*9)*.62;let l=(n*128+s)*4;e.data[l]=e.data[l+1]=e.data[l+2]=255,e.data[l+3]=Math.min(255,a*255)}return t.putImageData(e,0,0),new Ge({map:new Ki(i),color:"#ffdfa6",transparent:!0,opacity:.5,blending:Nn,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-6})}function $m(i){let t=new Ue(11,18).rotateX(-Math.PI/2).rotateY(Math.PI).translate(0,.05,10.2),e=t.attributes.uv,n=new ae(t,i);return n.renderOrder=3,n}function Km(i){let t=new Ze,e=new je({color:"#25282e",roughness:.5,metalness:.4}),n=new Ge({color:"#ffb43c"}),s=new Ge({color:"#ffb43c",transparent:!0,opacity:.13,depthWrite:!1,side:2,blending:Nn});for(let l of[1,-1]){let c=new ae(new Ve(.7,5.2,.7),e);c.position.set(l*i,2.6,0);let h=new ae(new Ve(.12,4.6,.76),n);h.position.set(l*(i-.32),2.5,0),t.add(c,h)}let r=new ae(new Ve(i*2+.7,.7,.7),e);r.position.y=5.4;let o=new ae(new Ve(i*2-.6,.12,.78),n);o.position.y=5.02;let a=new ae(new Ue(i*2-.8,5),s);return a.position.y=2.5,t.add(r,o,a),t.userData.L=n,t.userData.S=s,t}function zf(i){let t=new Ze,e=new je({vertexColors:!0,roughness:.7});for(let c of[1,-1])for(let h=0;h<3;h++){let u=new ae(i,e);u.position.set(c*(5.4+h*.1),0,(h-1)*1.1),u.castShadow=!0,t.add(u)}let n=document.createElement("canvas");n.width=256,n.height=128;let s=n.getContext("2d");s.strokeStyle="#fff",s.lineWidth=16;for(let c=0;c<3;c++)s.beginPath(),s.moveTo(40,96-c*0+0-c*30+20),s.lineTo(128,60-c*30+20),s.lineTo(216,96-c*30+20),s.stroke();let r=new Ge({map:new Ki(n),color:"#ffc14a",transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-6,side:2}),o=new ae(new Ue(9.6,4.8).rotateX(-Math.PI/2).rotateY(Math.PI),r);o.position.y=.05,o.renderOrder=2;let a=new Ge({color:"#ffc14a",transparent:!0,opacity:.16,depthWrite:!1,side:2,blending:Nn}),l=new ae(new Ue(10.4,2.6),a);return l.position.y=1.3,t.add(o,l),t.userData={m:r,wm:a},t}function Qm(){let i=new xi;i.moveTo(0,.62),i.lineTo(.46,-.3),i.lineTo(0,-.08),i.lineTo(-.46,-.3);let t=new Gs(i,{depth:.12,bevelEnabled:!0,bevelSize:.03,bevelThickness:.03,bevelSegments:1}).rotateX(Math.PI/2);return new ae(t,new je({color:"#e9ae3f",roughness:.35,metalness:.4,emissive:"#7a5210"}))}var mh=class{constructor(){this.on=!1}start(){if(!this.c){let t=window.AudioContext||window.webkitAudioContext;if(!t)return!1;let e=this.c=new t,n=(h,u)=>{let d=e.createGain();return d.gain.value=h,d.connect(u),d},s=e.createDynamicsCompressor();s.connect(e.destination),this.m=n(0,s),this.ef=e.createBiquadFilter(),this.ef.type="lowpass",this.ef.Q.value=1.1,this.eg=n(0,this.m);let r=e.createWaveShaper(),o=new Float32Array(257);for(let h=0;h<257;h++){let u=h/128-1;o[h]=Math.tanh(u*2.4)}r.curve=o,this.ef.connect(r),r.connect(this.eg),this.o=[["sawtooth",1,.34],["square",.5,.26],["sawtooth",1.503,.12],["triangle",.25,.42]].map(([h,u,d])=>{let f=e.createOscillator();return f.type=h,f.connect(n(d,this.ef)),f.start(),[f,u]});let a=e.createBuffer(1,e.sampleRate*2,e.sampleRate),l=a.getChannelData(0);for(let h=0;h<l.length;h++)l[h]=Math.random()*2-1;this.nb=a;let c=(h,u,d,f)=>{let g=e.createBufferSource();g.buffer=a,g.loop=!0;let x=e.createBiquadFilter();x.type=h,x.frequency.value=u,x.Q.value=d;let m=n(0,f);return g.connect(x),x.connect(m),g.start(0,Math.random()),[x,m]};this.ty=c("bandpass",1050,5,this.m),this.ty2=c("bandpass",640,3,this.m),this.wi=c("lowpass",520,.4,this.m),this.bo=c("bandpass",420,.8,this.m),this.gr=c("lowpass",260,.7,this.m)}return this.c.resume(),this.on=!0,this.m.gain.setTargetAtTime(.55,this.c.currentTime,.08),!0}stop(){this.on=!1,this.c&&this.m.gain.setTargetAtTime(0,this.c.currentTime,.05)}hush(t){this.c&&this.on&&this.m.gain.setTargetAtTime(t?0:.55,this.c.currentTime,.08)}drive(t){if(!this.on)return;let e=this.c.currentTime,n=(u,d,f=.05)=>u.setTargetAtTime(d,e,f),s=Math.abs(t.v),r=s<8?0:s<15?1:s<22?2:3,o=[0,6.5,12.5,18.5][r],a=[9,16.5,23.5,38][r],l=t.rev!==void 0?t.rev:Math.min(1.1,(s-o)/(a-o)*.72+.3+(t.slide?.1:0)+(t.burn?.12:0)),c=48+l*118;for(let[u,d]of this.o)n(u.frequency,c*d*2*.5+0,.035);n(this.ef.frequency,260+l*1500+(t.burn?900:0)),n(this.eg.gain,t.off?0:.15+.11*t.gas*l,.06);let h=t.air||t.dirt?0:Math.min(1,Math.max(0,Math.abs(t.b)-.12)/.5)*Math.min(1,s/14);n(this.ty[1].gain,h*.34),n(this.ty[0].frequency,900+Math.abs(t.b)*520+s*7),n(this.ty2[1].gain,h*.26),n(this.wi[1].gain,Math.min(.16,(s/36)**2*.16)),n(this.bo[1].gain,t.burn?.34:0,.06),n(this.bo[0].frequency,t.burn?900:380,.25),n(this.gr[1].gain,t.dirt?Math.min(.5,s/30):0)}quiet(){this.on&&this.drive({v:0,b:0,gas:0,off:1})}tone(t,e=.16,n="triangle",s=.3,r){if(!this.on)return;let o=this.c,a=o.createOscillator(),l=o.createGain(),c=o.currentTime;a.type=n,a.frequency.setValueAtTime(t,c),r&&a.frequency.exponentialRampToValueAtTime(r,c+e),l.gain.setValueAtTime(0,c),l.gain.linearRampToValueAtTime(s,c+.01),l.gain.exponentialRampToValueAtTime(.001,c+e),a.connect(l),l.connect(this.m),a.start(),a.stop(c+e+.02)}hit(t){if(!this.on)return;let e=this.c,n=e.createBufferSource(),s=e.createBiquadFilter(),r=e.createGain(),o=e.currentTime;n.buffer=this.nb,s.type="lowpass",s.frequency.value=700+t*500,r.gain.setValueAtTime(Math.min(.8,.2+t*.6),o),r.gain.exponentialRampToValueAtTime(.001,o+.26),n.connect(s),s.connect(r),r.connect(this.m),n.start(0,Math.random()),n.stop(o+.3),this.tone(120,.18,"sine",.5*t,48)}chord(t,e=.09){t.forEach((n,s)=>setTimeout(()=>this.tone(n,.34,"triangle",.26),s*e*1e3))}};var Yt=(i,t=document)=>t.querySelector(i),or=(i,t=document)=>[...t.querySelectorAll(i)],Mi=window.el,Th=window.store,jm={race:["מירוץ","שבעה יריבים, שלוש הקפות"],gates:["השער האחרון","מי שעובר אחרון בשער, יוצא"],time:["נגד השעון","חמש הקפות מול הצל שלכם"],skill:["מסלול מיומנות","להחליק דרך השערים, 75 שניות"],park:["חניון החלקות","בלי שעון ובלי יריבים"]},Sh=["זהב","כסף","ארד"],t0=[110,70,40],As=[[60,"p",3],[140,"w",3],[230,"c",3],[330,"p",5],[430,"w",2],[550,"c",4],[690,"p",6],[840,"c",5],[1e3,"w",4],[1170,"p",7],[1360,"c",6],[1570,"p",8],[1800,"p",9],[2050,"c",7],[2350,"p",10],[2700,"w",5],[3e3,"p",11]],oM={p:[0,1,2,4],w:[0,1],c:[0,1,2]},aM={pts:0,car:0,paint:0,wheel:1,mode:"race",track:"town",level:0,best:{},med:{},wins:0,races:0,help:!0,snd:!1,q:null,left:!1,tip:0},St=Object.assign({},aM,Th.get("drift",{})),Es=()=>Th.set("drift",St),gh=(i,t)=>oM[i].includes(t)||As.some(e=>e[1]===i&&e[2]===t&&St.pts>=e[0]),xh=(i,t)=>(As.find(e=>e[1]===i&&e[2]===t)||[0])[0],wh=i=>i[1]==="c"?"המכונית "+Bi[i[2]].name:i[1]==="p"?"צבע "+ro[i[2]][0]:"גלגלי "+rh[i[2]],Vn=i=>{if(!i)return"";let t=Math.floor(i/60),e=i-t*60;return t+":"+(e<10?"0":"")+e.toFixed(2)},Hn=i=>Math.round(i).toLocaleString("he-IL"),tn=Yt("#dr"),ar=Yt("#dr-cv"),Ra=matchMedia("(prefers-reduced-motion:reduce)"),ho=matchMedia("(pointer:coarse)"),Ee=new mh,Be=null,Le=null,Hf="",be,xe,Cs,j=null,de="home",Ts=0,Si=[],yn,bi,s0,r0,li,hr,rr,uo,rs,ir=0,Ia=0;var Wf=[2,1.5,1.2,.95,.75],Ss=0,co=!0,Gn=1,lo=0,Pa=0,nr=0,Ta=0,Ea=60,lM=new z,ki=0,e0=0,ws=null,_h=0,cM=!1;function o0(){if(Be)return!0;let i=null;try{i=ar.getContext("webgl2",{antialias:!0,powerPreference:"high-performance",alpha:!1})}catch{}if(!i||window.DRIFT_NOGL)return!1;try{Be=new Zc({canvas:ar,context:i,antialias:!0})}catch{return!1}Be.toneMapping=la,Be.shadowMap.type=Xs;let t=navigator.hardwareConcurrency||4,e=navigator.deviceMemory||4;return Gn=St.q!==null?St.q:ho.matches?t<=4||e<=2?0:1:t>=8?2:1,Ss=Gn===0?2:ho.matches?1:0,Be.shadowMap.enabled=Gn>0,co=Gn>0,ar.addEventListener("webglcontextlost",n=>{n.preventDefault(),cancelAnimationFrame(Ts),Ts=0,Mn("nogl")}),be=new Os,xe=new An(60,1,.25,1700),Cs=Dm(Gn>1),s0=Zm(),r0=Jm(),Na(),!0}function Na(){if(!Be)return;let i=tn.clientWidth,t=tn.clientHeight,e=Math.min(window.devicePixelRatio||1,Wf[Ss]);Be.setPixelRatio(e),Be.setSize(i,t,!1),xe.aspect=i/t,xe.updateProjectionMatrix()}new ResizeObserver(()=>{Na(),Be&&!Ts&&(de==="garage"||j)&&mo(performance.now(),!0)}).observe(tn);var a0=()=>new Promise(i=>setTimeout(i,30));async function hM(i){if(Hf===i&&Le)return;Fa(!0),await a0(),Le&&(be.remove(Le.G),Le.free(),Le=null),yn&&(be.remove(yn.mesh),yn.free(),be.remove(bi.mesh),bi.free()),Le=Vm(i,nh(i),Be,Gn),Hf=i,be.add(Le.G),be.environment=Le.env,be.environmentIntensity=Le.K.env,be.fog=Le.fog,Be.toneMappingExposure=Le.K.exp,Le.sun.castShadow=co;let t=!!Le.K.night;Cs.gf.emissiveIntensity=t?1.7:.12,yn=new dh([70,170,260][Gn],t?"#9fb0d2":i==="park"?"#f3dccb":"#ffffff"),bi=new ph([700,1400,2200][Gn]),be.add(yn.mesh,bi.mesh),vM(i)}function Jf(){for(let i of Si)be.remove(i.g),i.g.userData.mp.dispose(),i.g.userData.m2.dispose(),i.g.userData.gr.dispose();Si=[];for(let i of[rs,li,hr,rr,uo])i&&be.remove(i);rs=li=hr=rr=uo=null}function uM(i,t,e,n){let s=oh(i.spec.id,t,e,Cs,Gn>0,n),r=Ym(s.userData.len);s.userData.body.add(r);let o=s0();o.visible=!0,Gn>0&&o.scale.setScalar(.82),s.add(o),Le.K.night&&s.add($m(r0)),be.add(s);let a={c:i,g:s,fl:r,x:i.x,y:i.y,z:i.z,th:i.th,roll:0,pit:0,sus:0,sv:0,spin:0,st:0,pv:0,px:i.x,py:i.y,pz:i.z,pth:i.th,em:0};return Si.push(a),a}var fM=[4,3,7,1,6,9,5,8,2,10];async function l0(i){if(!o0()){Mn("nogl");return}Ee.quiet(),Object.assign(St,{mode:i.mode,track:i.mode==="skill"||i.mode==="park"?St.track:i.track,level:i.level}),Es();let t=i.mode==="skill"||i.mode==="park"?"park":i.track;x0(!0),Mn("play"),Fa(!0),await hM(t),Jf(),bi.i=0,bi.c.array.fill(0),bi.c.needsUpdate=!0,bi.w.clear(),j=new eh({mode:i.mode,track:t,level:i.level,car:St.car,help:St.help,seed:Math.random()*1e9|0,best:St.best[t]||0,ghost:Th.get("drift.g."+t,null)}),j.level=i.level;let e=0,n=fM.filter(r=>r!==St.paint);for(let r of j.cars)uM(r,r.me?St.paint:n[e%n.length],r.me?St.wheel:(e*2+1)%5,!r.me&&Gn<2),r.me||e++;if(j.mode==="time"&&(rs=pM(),rs.visible=!1,be.add(rs)),j.mode==="gates"&&(li=Km(j.T.lim+.6),be.add(li),c0()),j.mode==="skill"){let r=dM();hr=zf(r),rr=zf(r),rr.userData.m.opacity=.28,rr.userData.wm.opacity=.05,uo=Qm(),be.add(hr,rr,uo),h0()}let s=j.me;Ta=s.th,nr=s.y,lM.set(s.x-Math.sin(s.th)*8,s.y+4,s.z-Math.cos(s.th)*8),ki=0,Ea=60,_M(),Le.update(0,xe,s.x,s.y,s.z),Eh(0,1),Ch(0,!0),Be.compile(be,xe),Be.render(be,xe),await a0(),Fa(!1),de="play",ir=0,Ia=0,lo=0,Pa=0,cM=!1,Ye.reset(),tn.dataset.mode=j.mode,window.DRIFT_MANUAL||$f(),AM()}var kf=null;function dM(){if(kf)return kf;let i=new si(.17,.62,12).translate(0,.34,0).toNonIndexed(),t=i.attributes.position.count,e=new Float32Array(t*3),n=i.attributes.position;for(let s=0;s<t;s++){let r=n.getY(s)>.26&&n.getY(s)<.46;e.set(r?[.9,.85,.75]:[.7,.13,.03],s*3)}return i.setAttribute("color",new Xe(e,3)),kf=i}function pM(){let i=oh(Bi[St.car].id,St.paint,St.wheel,Cs,!1,!0),t=new Ge({color:"#ffe2a0",transparent:!0,opacity:.26,depthWrite:!1});return i.traverse(e=>{e.isMesh&&(e.material=t,e.castShadow=!1)}),i}function c0(){let i=j.T,t=(j.next%i.len+i.len)%i.len,e=Math.floor(t/i.ds)%i.n;li.position.set(i.x[e],i.y[e],i.z[e]),li.rotation.y=Math.atan2(i.tx[e],i.tz[e])}function h0(){for(let[i,t]of[[hr,0],[rr,1]]){let e=yi[(j.gi+t)%yi.length];i.position.set(e[0],0,e[1]),i.rotation.y=e[2]}}function $f(){Ts||(Ia=0,Ts=requestAnimationFrame(mo))}function fo(){cancelAnimationFrame(Ts),Ts=0}function mo(i,t){t||(Ts=requestAnimationFrame(mo));let e=Ia?Math.min(.1,(i-Ia)/1e3):1/60;if(Ia=i,de==="garage"){CM(e);return}if(!(!j||!Le)){if(de==="play"||de==="end"){ir+=e;let n=0,s=Ye.read();for(;ir>=Jn&&n<14;){for(let r of Si)r.px=r.c.x,r.py=r.c.y,r.pz=r.c.z,r.pth=r.c.th;if(j.step(s),ir-=Jn,n++,d0(),u0(Jn),!j)return}n>=14&&(ir=0)}Eh(e,ie(ir/Jn,0,1)),Ch(e),yn.step(de==="pause"?0:e,xe.position),Le.update(i/1e3,xe,j.me.x,j.me.y,j.me.z),Be.render(be,xe),t||(Kf(e),MM(),f0(e))}}function mM(i){for(let t=0;t<i&&j;t++){for(let e of Si)e.px=e.c.x,e.py=e.c.y,e.pz=e.c.z,e.pth=e.c.th;j.step(Ye.read()),d0(),t%4===0&&j&&(u0(Jn*4),Eh(Jn*4,1),Ch(Jn*4),yn.step(Jn*4,xe.position))}}function Eh(i,t){let e=Le.K.night;for(let n of Si){let s=n.c,r=n.g.userData;if(n.g.visible=!s.out,s.out)continue;let o=n.px+(s.x-n.px)*t,a=n.py+(s.y-n.py)*t,l=n.pz+(s.z-n.pz)*t,c=n.pth+_e(s.th-n.pth)*t;n.x=o,n.y=a,n.z=l,n.th=c;let h=s.v,u=i?(h-n.pv)/i:0;n.pv=h;let d=ie((s.w||0)*h,-24,24),f=i?1-Math.exp(-i*9):1;n.roll+=(ie(d*.0062+s.b*.05,-.17,.17)-n.roll)*f,n.pit+=(ie(-u*.0045,-.06,.07)-n.pit)*f;let g=s.L.tx!==void 0&&!j.T.open?_e(c-Math.atan2(s.L.tx,s.L.tz)):0,x=j.T.open?0:s.L.sl,m=s.air>.1;n.sp=(n.sp||0)+((m?-0:-Math.atan(x*Math.cos(g)))-(n.sp||0))*(i?1-Math.exp(-i*(m?1.5:14)):1);let p=m?0:Math.atan(x*Math.sin(g));s.ev.includes("land")&&(n.sv-=1.8),n.sv+=(-n.sus*160-n.sv*14)*i,n.sus=ie(n.sus+n.sv*i,-.12,.1),s.off&&h>5&&(n.sus+=(Math.random()-.5)*.012),n.g.position.set(o,a,l),n.g.rotation.set(n.sp,c,-p,"YXZ"),r.body.rotation.set(n.pit,0,n.roll,"YXZ"),r.body.position.y=n.sus+(j.count>0?Math.sin(performance.now()*.05+o)*.004:0);let v=ie((s.dir?-s.b*.85:0)+s.st*(s.dir?.22:.42),-.62,.62);n.st+=(v-n.st)*f,n.spin+=h*i/.345;for(let M=0;M<4;M++){let b=r.w[M];M<2&&(b.st.rotation.y=n.st),b.sp.rotation.x=(n.spin+(M>1&&s.dir?n.spin*.25:0))%6.283,b.st.position.y=.345-r.body.position.y*0+(M%2?-1:1)*n.roll*-.12}if(n.fl.visible=s.burn,s.burn){let M=.75+Math.random()*.6;n.fl.scale.set(1,1,1);for(let b=0;b<4;b++)n.fl.children[b].scale.z=(b%2?.55:1.05)*M}let w=(s.me?Ye.brake||Ye.lift:s.D?.inp.brake)||s.v<1;r.gr.color.setScalar(w?e?2.6:1.9:e?1.25:.62),e&&(Cs.gf.emissiveIntensity=1.7)}if(rs){let n=j.ghostAt(j.lapT);rs.visible=!!n,n&&(rs.position.set(n.x,n.y,n.z),rs.rotation.y=n.th)}if(hr){let n=.75+.25*Math.sin(performance.now()*.006);hr.userData.m.opacity=.55+.4*n;let s=yi[j.gi%yi.length],r=j.me;uo.position.set(Si[0].x,2.55,Si[0].z),uo.rotation.y=Math.atan2(s[0]-r.x,s[1]-r.z)}if(li){let n=.5+.5*Math.sin(performance.now()*.007);li.userData.S.opacity=.07+.1*n}}function u0(i){let t=j.T;for(let e of Si){let n=e.c;if(n.out)continue;let s=n.x-xe.position.x,r=n.z-xe.position.z;if(s*s+r*r>(n.me?1e9:4200))continue;let a=Math.sin(n.th),l=Math.cos(n.th),c=Math.abs(n.b),h=n.air>.08?0:ie((c-.1)/.45,0,1)*ie(n.v/12,0,1);for(let u of[1,-1]){let d=n.x+l*.78*u-a*1,f=n.z-a*.78*u-l*1,g=n.y;if(!t.open&&!n.off&&n.L.sl&&(g=n.y-n.L.sl*1*Math.cos(_e(n.th-Math.atan2(n.L.tx,n.L.tz)))),bi.lay(n.grid!==void 0?n.grid*2+u:"m"+u,d,g+.028,f,l,-a,n.off?0:h>.05?.12+h*.38:Ye.brake&&n.me&&n.v>8?.3:0),e.em+=i*(h*(n.me?52:18)+(n.off&&n.v>5?12:0))*.5,e.em>1&&n.v>3){e.em-=1;let x=n.off?1:0,m=.8+h;yn.add(d,n.y+.22,f,n.vx*.22+(Math.random()-.5)*1.4+l*u*.5,.5+Math.random()*.8,n.vz*.22+(Math.random()-.5)*1.4-a*u*.5,.55,(x?2.2:2.5+Math.random()*1.4)*(.7+m*.3),.75+Math.random()*.6,x?.42:.3+h*.34,x)}}for(let u of n.ev){if(u==="wall"){let d=n.L.d>0?1:-1;for(let f=0;f<(n.me?16:6);f++)yn.add(n.x+(t.open?0:n.L.tz*d*1.1),n.y+.4,n.z-(t.open?0:n.L.tx*d*1.1),n.vx*.4+(Math.random()-.5)*7,1+Math.random()*3.6,n.vz*.4+(Math.random()-.5)*7,.09,.03,.4+Math.random()*.4,1,2);n.me&&(ki=Math.min(.5,(n.hitV||4)*.028),Ee.hit((n.hitV||4)/18))}if(u==="land"){for(let d=0;d<8;d++)yn.add(n.x+(Math.random()-.5)*2,n.y+.1,n.z+(Math.random()-.5)*2,(Math.random()-.5)*5,.6,(Math.random()-.5)*5,.5,2,.6,.3,Hf==="canyon"?1:0);n.me&&(ki=.16,Ee.hit(.35))}n.me&&u==="out"&&(sr("יציאה נקייה"),Ee.tone(420,.16,"triangle",.16,640))}}}var er={i:0,s:0,d:0,tx:0,tz:1,y:0,sl:0},Gf=new z,Vf=new z;function Ch(i,t){let e=Si.find(m=>m.c.me),n=e;if(j.mode==="gates"&&j.me.out){let m=j.rank[0];n=Si.find(p=>p.c===m)||e}let s=n.c,r=xe.aspect<.85,o=m=>t?1:1-Math.exp(-i*m),a=s.v>3?_e(s.phi+_e(s.th-s.phi)*.38):s.th;s.v<0&&(a=s.th),de==="end"&&s.me&&(a+=0),Ta=_e(Ta+_e(a-Ta)*o(5.2));let l=j.count>0?Math.max(0,j.count-.6)/2.6:0,c=Ta+(Ra.matches?0:l*l*1.7),h=(r?7.1:5.9)+Math.max(0,s.v)*.03+(s.burn?.5:0)+l*2,u=(r?3.35:2.35)+l*1.2;nr+=(n.y-nr)*o(9);let d=n.x-Math.sin(c)*h,f=n.z-Math.cos(c)*h;if(!j.T.open){Qs(j.T,d,f,s.L.i,er);let m=j.T.lim-.1;if(Math.abs(er.d)>m){let p=Math.abs(er.d)-m,v=Math.sign(er.d);d-=er.tz*v*p,f+=er.tx*v*p}nr=Math.max(nr,er.y-.6)}xe.position.set(d,nr+u,f),Ra.matches||(ki>0&&(ki=Math.max(0,ki-i*1.4),xe.position.x+=(Math.random()-.5)*ki,xe.position.y+=(Math.random()-.5)*ki),s.burn&&s.me&&(xe.position.y+=(Math.random()-.5)*.025));let g=r?5:6.5;Gf.set(n.x+Math.sin(c)*g,nr+(r?.7:.95)+(j.T.open?0:s.L.sl*Math.cos(_e(s.th-Math.atan2(s.L.tx,s.L.tz)))*g*.8),n.z+Math.cos(c)*g),t?Vf.copy(Gf):Vf.lerp(Gf,1-Math.exp(-i*16)),xe.lookAt(Vf);let x=(r?72:58)+(Ra.matches?0:Math.max(0,s.v)*.26+(s.burn?8:0));Ea+=(x-Ea)*o(4),Math.abs(xe.fov-Ea)>.02&&(xe.fov=Ea,xe.updateProjectionMatrix())}function f0(i){de==="play"&&(Pa++,!(Pa<50)&&(lo=lo*.97+(i>.027?1:0)*.03,lo>.55&&(lo=0,Pa=0,Ss<Wf.length-1&&!(Ss>=2&&co)?(Ss++,Na()):co?(co=!1,Le.sun.castShadow=!1):Ss<Wf.length-1?(Ss++,Na()):yn.max>60&&(yn.max=60),St.q===null&&Ss>=3&&(St.q=0,Es()))))}var Ye={k:{},steer:0,tid:null,drift:!1,boost:!1,brake:!1,lift:!1,o:{},reset(){this.k={},this.steer=0,this.tid=null,this.tb=this.td=!1,or(".dr-b").forEach(i=>i.classList.remove("on")),Rh(0,!1)},read(){if(this.test)return this.test(j);let i=this.k,t=(i.ArrowLeft||i.KeyA?1:0)-(i.ArrowRight||i.KeyD?1:0),e=!!(i.Space||this.td),n=!!(i.ShiftLeft||i.ShiftRight||i.KeyX||this.tb),s=!!(i.ArrowDown||i.KeyS);this.tid!==null&&(t=this.steer);let r=gM();r&&(Math.abs(r.x)>.12&&!t&&(t=-Math.sign(r.x)*Math.pow((Math.abs(r.x)-.12)/.88,1.25)),e=e||r.d,n=n||r.b,s=s||r.br),this.brake=s;let o=this.o;return o.st=t,o.drift=e,o.boost=n,o.brake=s,o.gas=1,o}},n0=!1;function gM(){let i=navigator.getGamepads?navigator.getGamepads():[];for(let t of i)if(t&&t.connected&&t.buttons.length>5){let e=r=>t.buttons[r]&&t.buttons[r].pressed,n=e(9);n&&!n0&&(de==="play"||de==="pause")&&(de==="play"?ur():Oa()),n0=n;let s=t.axes[0]||0;return e(14)&&(s=-1),e(15)&&(s=1),{x:s,d:e(0)||e(5),b:e(1)||e(2)||e(7),br:e(6)}}return null}addEventListener("keydown",i=>{if(!(de!=="play"&&de!=="pause")){if(i.code==="Escape"||i.code==="KeyP"){i.preventDefault(),de==="play"?ur():Oa();return}de==="play"&&(/^(Arrow|Space|Shift|KeyX)/.test(i.code)&&i.preventDefault(),i.code==="KeyR"&&!i.repeat&&j&&j.reset(j.me),Ye.k[i.code]=!0)}});addEventListener("keyup",i=>{Ye.k[i.code]=!1,de==="play"&&i.code==="Space"&&i.preventDefault()});addEventListener("blur",()=>{Ye.k={},de==="play"&&j&&!window.DRIFT_MANUAL&&ur()});document.addEventListener("visibilitychange",()=>{document.hidden&&de==="play"&&ur()});var Ah=Yt("#dr-zone"),xM=Yt("#dr-knob"),vh=0;function Rh(i,t){xM.style.transform=`translateX(${i*52}px)`,Yt("#dr-stick").classList.toggle("on",!!t)}Ah.addEventListener("pointerdown",i=>{Ye.tid===null&&(i.preventDefault(),Ye.tid=i.pointerId,vh=i.clientX,Ah.setPointerCapture(i.pointerId),Ye.steer=0,Rh(0,!0))});Ah.addEventListener("pointermove",i=>{if(i.pointerId!==Ye.tid)return;let t=(i.clientX-vh)/58;t>1.15&&(vh=i.clientX-58*1.15),t<-1.15&&(vh=i.clientX+58*1.15),t=ie(t,-1,1);let e=Math.abs(t);Ye.steer=-Math.sign(t)*(e<.06?0:Math.pow((e-.06)/.94,1.15)),Rh(t,!0)});for(let i of["pointerup","pointercancel","lostpointercapture"])Ah.addEventListener(i,t=>{t.pointerId===Ye.tid&&(Ye.tid=null,Ye.steer=0,Rh(0,!1))});for(let[i,t]of[["#dr-bd","td"],["#dr-bb","tb"]]){let e=Yt(i),n=null;e.addEventListener("pointerdown",s=>{s.preventDefault(),n=s.pointerId,e.setPointerCapture(n),Ye[t]=!0,e.classList.add("on"),navigator.vibrate&&t==="td"&&navigator.vibrate(8)});for(let s of["pointerup","pointercancel","lostpointercapture"])e.addEventListener(s,r=>{r.pointerId===n&&(n=null,Ye[t]=!1,e.classList.remove("on"))});e.addEventListener("contextmenu",s=>s.preventDefault())}tn.addEventListener("touchmove",i=>{de==="play"&&i.preventDefault()},{passive:!1});var Ae={pos:Yt("#dr-pos"),lap:Yt("#dr-lap"),time:Yt("#dr-time"),sp:Yt("#dr-sp"),bo:Yt("#dr-bo"),big:Yt("#dr-big"),toast:Yt("#dr-toast"),live:Yt("#dr-live"),list:Yt("#dr-list"),sub:Yt("#dr-sub")},hn=(i,t)=>{i.textContent!==t&&(i.textContent=t)};function Ca(i,t=900,e=""){Ae.big.textContent=i,Ae.big.className="dr-big "+e,Ae.big.offsetWidth,Ae.big.classList.add("in"),clearTimeout(e0),e0=setTimeout(()=>{Ae.big.classList.remove("in")},t)}var i0=0;function sr(i,t=1500){Ae.toast.textContent=i,Ae.toast.classList.add("in"),clearTimeout(i0),i0=setTimeout(()=>Ae.toast.classList.remove("in"),t)}var La=i=>{Ae.live.textContent=i};function _M(){if(tn.dataset.mode=j.mode,Ae.list.textContent="",j.cars.length>1)for(let i=0;i<8;i++)Ae.list.append(Mi("li",{},[Mi("b"),Mi("span")]));hn(Ae.sub,""),Yt("#dr-tip").hidden=!0,Ae.toast.classList.remove("in"),Ae.big.classList.remove("in"),Kf(1)}function Kf(i){let t=j.me;if(Ae.bo.style.transform=`scaleX(${t.boost.toFixed(3)})`,tn.classList.toggle("full",t.boost>.35),tn.classList.toggle("burn",t.burn),_h-=i,_h>0)return;_h=.1,hn(Ae.sp,String(Math.round(Math.abs(t.v)*4.2)));let e=j.mode;if(e==="race")hn(Ae.pos,t.pos+""),hn(Ae.lap,"הקפה "+Math.min(j.laps,Math.max(1,t.lap+1))+" מתוך "+j.laps),hn(Ae.time,Vn(t.fin||j.t)||"0:00.00");else if(e==="gates"){let n=j.cars.filter(r=>!r.out).length;hn(Ae.pos,t.pos+""),hn(Ae.lap,"נשארו "+n);let s=j.next-t.prog;hn(Ae.time,t.out?"":"השער בעוד "+Math.max(0,Math.round(s))+" מ'")}else if(e==="time")hn(Ae.lap,"הקפה "+Math.min(5,j.laps+1)+" מתוך 5"),hn(Ae.time,j.started?Vn(j.lapT):"0:00.00"),hn(Ae.sub,j.best?"השיא שלי "+Vn(j.best):"עוד אין שיא");else{let n=j.bank;hn(Ae.pos,Hn(n)),hn(Ae.lap,e==="skill"?"שערים "+j.passed:"נקודות החלקה"),hn(Ae.time,e==="skill"?Math.ceil(j.left)+" שניות":""),hn(Ae.sub,j.combo>40?"+"+Hn(j.combo)+(j.mult>1?"  כפול "+j.mult:""):"")}if(j.cars.length>1){let n=Ae.list.children;j.rank.forEach((s,r)=>{let o=n[r];hn(o.firstChild,r+1+""),hn(o.lastChild,s.me?"אני":s.name),o.className=(s.me?"me":"")+(s.out?" out":"")})}yM()}function vM(i){let t=nh(i),e=Yt("#dr-map"),n=e.width;ws=null;let s=t.open?[-t.w,t.w]:[Math.min(...t.x),Math.max(...t.x)],r=t.open?[-t.h,t.h]:[Math.min(...t.z),Math.max(...t.z)],o=(n-28)/Math.max(s[1]-s[0],r[1]-r[0]),a=(s[0]+s[1])/2,l=(r[0]+r[1])/2,c=(d,f)=>[n/2-(d-a)*o,n/2-(f-l)*o],h=document.createElement("canvas");h.width=h.height=n;let u=h.getContext("2d");if(u.lineJoin="round",u.beginPath(),t.open){u.roundRect(...c(t.w,t.h),t.w*2*o,t.h*2*o,t.rc*o);for(let d of t.isl){let f=c(d[0],d[1]);u.moveTo(f[0]+d[2]*o,f[1]),u.arc(f[0],f[1],d[2]*o,0,7)}}else for(let d=0;d<=t.n;d++){let f=c(t.x[d%t.n],t.z[d%t.n]);d?u.lineTo(...f):u.moveTo(...f)}if(u.strokeStyle="rgba(8,9,12,.75)",u.lineWidth=t.open?6:13,u.stroke(),u.strokeStyle="#e9e2d2",u.lineWidth=t.open?2.5:7,u.stroke(),!t.open){let d=c(t.x[0],t.z[0]);u.fillStyle="#e3b255",u.fillRect(d[0]-7,d[1]-2,14,4)}ws={b:h,f:c,c:e,g:e.getContext("2d"),n}}function yM(){if(!ws)return;let i=ws.g;i.clearRect(0,0,ws.n,ws.n),i.drawImage(ws.b,0,0);let t=(e,n,s,r)=>{let o=ws.f(e,n);i.beginPath(),i.arc(o[0],o[1],s,0,7),i.fillStyle="#0b0c10",i.fill(),i.beginPath(),i.arc(o[0],o[1],s-2,0,7),i.fillStyle=r,i.fill()};if(j.mode==="gates"&&!j.over&&t(li.position.x,li.position.z,8,"#ffb43c"),j.mode==="skill"){let e=yi[j.gi%yi.length];t(e[0],e[1],8,"#ffb43c")}for(let e of j.cars)!e.out&&!e.me&&t(e.x,e.z,6.5,"#8fa0b5");t(j.me.x,j.me.z,9,"#e3b255")}function MM(){let i=j.me,t=j.count>0;Ee.drive({v:i.v,b:i.dir||Math.abs(i.b)>.2?i.b:0,gas:1,burn:i.burn,slide:!!i.dir,air:i.air>.1,dirt:i.off,rev:t?.35+.22*Math.abs(Math.sin(j.t*3+performance.now()*.004)):void 0,off:de==="pause"||j.done&&i.v<2})}var Da=8;function d0(){let i=j.me;for(let[t,e]of j.ev)t==="count"&&(Ca(String(e),700,"num"),Ee.tone(392,.2,"triangle",.4),La(String(e))),t==="go"&&(Ca("צאו!",800,"go"),Ee.tone(784,.45,"triangle",.45),La("צאו")),t==="lap"&&(e===j.laps-1?(Ca("הקפה אחרונה",1300),La("הקפה אחרונה")):sr("הקפה "+(e+1)),Ee.chord([523,659])),t==="bump"&&(Ee.hit(e/22),e>5&&(ki=Math.max(ki,.14))),t==="start"&&Ee.tone(660,.2),t==="gate"&&(e.me?Ca("יצאתם במקום "+e.pos,1600):sr(e.name+" בחוץ"),c0(),Ee.chord(e.me?[330,262]:[523,784]),j.over&&li&&(li.visible=!1)),t==="laptime"&&SM(e),t==="bank"&&e>=250&&(sr(Hn(e)+" נקודות"),Ee.chord([587,784],.06)),t==="lost"&&e>200&&sr("הפגיעה מחקה "+Hn(e)),t==="mult"&&Ee.tone(500+e*70,.12,"triangle",.18),t==="pass"&&(h0(),sr(e.slide?"שער בהחלקה":"עברתם, אבל בלי החלקה",900),Ee.tone(e.slide?880:440,.18,"triangle",.25)),t==="finish"&&Ih();j&&j.cars.length>1&&j.count<=0&&!j.done&&i.pos!==Da&&(i.pos<Da&&j.t>4&&Ee.tone(620,.1,"triangle",.14),Da=i.pos)}var bM=(i,t)=>{let e=ih[i];return t<=e[0]?0:t<=e[1]?1:t<=e[2]?2:-1};function p0(i,t){let e=St.med[i]??-1;return t<0||e>=0&&e<=t?0:(St.med[i]=t,t0[t]-(e>=0?t0[e]:0))}var Ua=0,lr=-1,cr=[];function SM({t:i,best:t,rec:e}){cr.push(i);let n=j.o.track,s=bM(n,i);t&&(St.best[n]=i,Th.set("drift.g."+n,e));let r=p0(n,s);r&&(Ua+=r,St.pts+=r),s>=0&&(lr<0||s<lr)&&(lr=s),Es(),Ca(Vn(i),1500,"num"),sr(r?"מדליית "+Sh[s]+"!":t?"שיא חדש שלי":"עוד הקפה",1900),La("הקפה "+Vn(i)),Ee.chord(t?[523,659,784]:[523,587]),j.laps>=5&&(j.done=!0,Ih())}function Ih(){let i=j.mode,t=j.me;de="end",Ye.reset();let e=St.pts,n="",s="",r=[];if(i==="race"||i==="gates"){let f=[1,1.3,1.6][j.level],g=Math.round(Im[t.pos-1]*f);St.pts+=g,St.races++,t.pos===1&&St.wins++,n=t.pos===1?"ניצחון!":"מקום "+t.pos,s=i==="race"?"זמן "+Vn(t.fin)+", רמה "+th[j.level][0]:t.pos===1?"נשארתם אחרונים על המסלול":"שרדתם "+j.gate+(j.gate===1?" שער":" שערים"),Ee.chord(t.pos<=3?[523,659,784,1047]:[440,392])}else if(i==="time")n=Vn(Math.min(...cr)),s="ההקפה הטובה שלי בסבב הזה. "+(lr>=0?"מדליית "+Sh[lr]:"לארד צריך "+Vn(ih[j.o.track][2]));else if(i==="skill"){let f=j.bank,g=f>=es.medals[0]?0:f>=es.medals[1]?1:f>=es.medals[2]?2:-1;f>(St.best.skill||0)&&(St.best.skill=f);let x=p0("skill",g);St.pts+=x+Math.min(30,Math.round(f/500)),n=Hn(f)+" נקודות",s=g>=0?"מדליית "+Sh[g]+", "+j.passed+" שערים":"לארד צריך "+Hn(es.medals[2])+" נקודות",Ee.chord(g>=0?[523,659,784]:[440,392])}else{let f=Math.min(40,Math.round(j.bank/150));St.pts+=f,j.bank>(St.best.park||0)&&(St.best.park=Math.round(j.bank)),n=Hn(j.bank)+" נקודות",s="החלקות חופשיות ברחבת הנמל"}Es();let o=St.pts-e+(i==="time"?Ua:0);Yt("#dr-et").textContent=n,Yt("#dr-el").textContent=s,La(n+". "+s);let a=Yt("#dr-er");a.textContent="",i==="time"?cr.forEach((f,g)=>a.append(m0("הקפה "+(g+1),Vn(f),f===Math.min(...cr)))):(i==="race"||i==="gates")&&Qf();let l=As.filter(f=>St.pts>=f[0]&&St.pts-o<f[0]);Yt("#dr-ep").textContent=o?"+"+o+" נקודות":"";let c=As.find(f=>St.pts<f[0]),h=c&&As[As.indexOf(c)-1]?.[0]||0;Yt("#dr-en").textContent=l.length?"נפתח: "+l.map(wh).join(", "):c?"עוד "+(c[0]-St.pts)+" נקודות: "+wh(c):"כל הפרסים נפתחו",Yt("#dr-eb").style.transform=`scaleX(${c?ie((St.pts-h)/(c[0]-h),0,1):1})`,Yt("#dr-eg").hidden=!l.length;let u=Yt("#dr-enx");u.hidden=i==="skill"||i==="park",Ua=0;let d=i==="race"||i==="gates"&&t.pos===1||i==="gates"?1500:900;clearTimeout(po),po=setTimeout(()=>{de==="end"&&Mn("end")},window.DRIFT_MANUAL?0:d)}var po=0,m0=(i,t,e)=>Mi("div",{class:e?"me":""},[Mi("span",{text:i}),Mi("b",{text:t,dir:"ltr"})]);function Qf(){let i=Yt("#dr-er");!j||!i||j.mode==="time"||(i.textContent="",j.rank.forEach((t,e)=>i.append(m0(e+1+". "+(t.me?"אני":t.name)+", "+t.spec.name,j.mode==="race"?t.fin?Vn(t.fin):"בדרך":t.out?"יצא בשער "+(8-e):j.over?"ניצחון":"במסלול",t.me))),!j.over&&de==="end"&&!window.DRIFT_MANUAL&&setTimeout(()=>{de==="end"&&Qf()},1e3))}var yh=i=>Yt("#dr-s-"+i),g0="home";function Mn(i){g0=i;for(let t of or(".dr-s",tn))t.hidden=t.id!=="dr-s-"+i;if(tn.classList.toggle("playing",i==="play"),tn.classList.toggle("dim",i==="end"||i==="pause"),tn.classList.toggle("pic",i==="home"||i==="set"||i==="nogl"),i==="set"&&bh(),i!=="play"){let t=yh(i)?.querySelector("[data-first]");t&&i!=="home"?t.focus({preventScroll:!0}):i==="home"&&(document.activeElement,document.body)}}function Fa(i){Yt("#dr-load").hidden=!i}function x0(i){tn.classList.toggle("fix",i),document.documentElement.classList.toggle("dr-lock",i),i&&ho.matches&&tn.requestFullscreen&&!document.fullscreenElement&&!window.DRIFT_MANUAL&&tn.requestFullscreen({navigationUI:"hide"}).catch(()=>{}),!i&&document.fullscreenElement&&document.exitFullscreen().catch(()=>{}),Na()}function ur(){de==="play"&&(de="pause",fo(),Ee.quiet(),Ye.reset(),td(),Yt("#dr-pend").hidden=j.mode!=="park"&&!(j.mode==="time"&&j.laps>0),Mn("pause"))}function Oa(){de==="pause"&&(de="play",Mn("play"),tn.classList.remove("dim"),ir=0,window.DRIFT_MANUAL||$f())}function Xf(){de="home",fo(),Ee.quiet(),clearTimeout(po),j=null,cr=[],Be&&Jf(),x0(!1),Mn("home"),jf()}function wM(){let i={mode:j.mode,track:j.o.track==="park"?St.track:j.o.track,level:j.level??St.level};clearTimeout(po),fo(),cr=[],Ua=0,lr=-1,Da=8,l0(i)}function Mh(i){cr=[],Ua=0,lr=-1,Da=8,l0(i)}function jf(){let i=Object.keys(jm);Yt("#dr-hl").textContent=St.races||St.pts?jm[St.mode][0]+(St.mode==="skill"||St.mode==="park"?"":", "+to.find(e=>e.id===St.track).name)+", עם "+Bi[St.car].name:"מירוץ ראשון בעיר האבן, נגד שבעה יריבים";let t=As.find(e=>St.pts<e[0]);Yt("#dr-hp").textContent=St.pts?Hn(St.pts)+" נקודות. "+(t?"הפרס הבא: "+wh(t)+", ב"+t[0]:"כל הפרסים נפתחו"):""}var Je={};function bh(){Object.assign(Je,{mode:Je.mode||St.mode,track:Je.track||St.track,level:Je.level??St.level});let i=Je.mode==="skill"||Je.mode==="park";or("[data-m]",yh("set")).forEach(e=>e.setAttribute("aria-pressed",e.dataset.m===Je.mode)),or("[data-t]",yh("set")).forEach(e=>{e.setAttribute("aria-pressed",e.dataset.t===Je.track);let n=e.dataset.t,s=St.med[n],r=e.querySelector("small");r.textContent=St.best[n]?"שיא "+Vn(St.best[n])+(s!==void 0?", "+Sh[s]:""):"עוד אין שיא"}),Yt("#dr-trk").hidden=i,Yt("#dr-yard").hidden=!i,Yt("#dr-yb").textContent=Je.mode==="skill"?(St.best.skill?"השיא שלי "+Hn(St.best.skill)+" נקודות. ":"")+"ארד "+Hn(es.medals[2])+", כסף "+Hn(es.medals[1])+", זהב "+Hn(es.medals[0])+".":"אפשר לסיים מתי שרוצים, דרך כפתור העצירה.",Yt("#dr-lev").hidden=!(Je.mode==="race"||Je.mode==="gates"),or("[data-l]",yh("set")).forEach(e=>e.setAttribute("aria-pressed",+e.dataset.l===Je.level));let t=ih[Je.track];Yt("#dr-md").hidden=Je.mode!=="time",Yt("#dr-md").textContent="זהב "+Vn(t[0])+", כסף "+Vn(t[1])+", ארד "+Vn(t[2]),Yt("#dr-cn").textContent=Bi[St.car].name}function td(){for(let t of or("[data-o]",tn)){let e=t.dataset.o;t.setAttribute("aria-pressed",!!St[e]),e==="snd"&&t.setAttribute("aria-pressed",Ee.on)}tn.classList.toggle("left",St.left);let i=Yt("#dr-snd");i.setAttribute("aria-pressed",Ee.on),i.setAttribute("aria-label",Ee.on?"לכבות צליל":"להפעיל צליל"),i.textContent=Ee.on?"צליל פועל":"צליל כבוי"}tn.addEventListener("click",i=>{let t=i.target.closest("button");if(!t)return;let e=t.dataset.a;if(t.dataset.m&&(Je.mode=t.dataset.m,bh()),t.dataset.t&&(Je.track=t.dataset.t,bh()),t.dataset.l&&(Je.level=+t.dataset.l,bh()),t.dataset.o){let n=t.dataset.o;n==="snd"?(Ee.on?Ee.stop():Ee.start(),St.snd=Ee.on):St[n]=!St[n],n==="help"&&j&&(j.asst=St.help&&!j.T.open?jc(j.T,j.me.spec):null),Es(),td()}if(e==="quick"&&(Je.mode=null,Mh({mode:St.mode,track:St.track,level:St.level})),e==="set"&&Mn("set"),e==="home"&&Xf(),e==="go"&&Mh({mode:Je.mode,track:Je.track,level:Je.level}),e==="garage"&&TM(),e==="pause"&&ur(),e==="resume"&&Oa(),e==="again"&&wM(),e==="back"&&(j&&j.reset(j.me),Oa()),e==="menu"&&(Xf(),Mn("set")),e==="done"&&(j.mode==="time"||j.cash(),j.done=!0,fo(),Ih(),clearTimeout(po),Mn("end")),e==="next"){let n=to.findIndex(r=>r.id===j.o.track),s={mode:j.mode,track:to[(n+1)%3].id,level:j.level};fo(),clearTimeout(po),Mh(s)}if(e==="gdone"&&(RM(),_0==="set"?Mn("set"):(Mn("home"),jf())),e==="prizes"){let n=Yt("#dr-pl");n.hidden=!n.hidden,t.setAttribute("aria-expanded",!n.hidden)}});document.addEventListener("fullscreenchange",()=>{!document.fullscreenElement&&de==="play"&&ho.matches&&ur()});function AM(){if(St.tip>=3||j.mode==="park"&&St.tip>1)return;let i=ho.matches,t=Yt("#dr-tip"),e=[[i?"האגודל בצד שמאל מכוון. הגז אוטומטי.":"החצים מכוונים. הגז אוטומטי.",3],[i?"לפני פנייה: מטים, ולוחצים על החלקה.":"לפני פנייה: חץ לצד ורווח להחלקה.",9],[i?"המד התמלא? דחיפה בישורת.":"המד התמלא? שיפט נותן דחיפה בישורת.",18]],n=j,s=0;St.tip++,Es();let r=setInterval(()=>{if(j!==n||s>=e.length&&j.t>25||j.done){t.hidden=!0,clearInterval(r);return}if(de==="play"&&s<e.length&&j.t+3-j.count*0>=e[s][1]){t.textContent=St.left&&i&&!s?e[0][0].replace("שמאל","ימין"):e[s][0],t.hidden=!1,s++;let o=s;setTimeout(()=>{s===o&&(t.hidden=!0)},5200)}},250)}var Gi=null,ss=null,_0="home",qf=.7,Ph=!1,Yf=0,kn={c:0,p:0,w:0};function TM(){if(_0=g0,!o0()){Mn("nogl");return}Fa(!0),setTimeout(()=>{if(de="garage",j=null,Jf(),Le&&(Le.G.visible=!1),yn&&(yn.mesh.visible=bi.mesh.visible=!1),!Gi){let i={...Df.park,hills:0,cloud:.4,sun:[.5,.62,.55]},t=Nf(Be,i,0),e=new Ze,n=new ae(new nn(3.1,3.2,.22,64),new je({color:"#b9a883",roughness:.72}));n.position.y=-.11,n.receiveShadow=!0;let s=new ae(new Dn(3.12,.025,8,90).rotateX(Math.PI/2),new je({color:"#e3b255",metalness:.8,roughness:.3})),r=new ae(new zs(40,48).rotateX(-Math.PI/2),new je({color:"#191a1f",roughness:.55,metalness:.1}));r.position.y=-.22,r.receiveShadow=!0;let o=new ms("#fff0d8",2.8);o.position.set(4,7,5),o.castShadow=Gn>0,o.shadow.mapSize.set(1024,1024),Object.assign(o.shadow.camera,{left:-4,right:4,top:4,bottom:-4,far:20}),o.shadow.normalBias=.03;let a=new ms("#8fb4ff",1.6);a.position.set(-5,3,-6),e.add(n,s,r,o,a,new Hs("#ccd6ea","#5a4a38",.7)),Gi={g:e,env:t.env},be.add(e)}Gi.g.visible=!0,Gi.keep=[be.environment,be.fog,be.environmentIntensity,Be.toneMappingExposure],be.environment=Gi.env,be.environmentIntensity=.75,be.fog=new Oo("#101115",9,26),be.background=new kt("#101115"),Be.toneMappingExposure=1,Cs.gf.emissiveIntensity=.35,kn={c:St.car,p:St.paint,w:St.wheel},Mn("garage"),v0(),Fa(!1),window.DRIFT_MANUAL?mo(0,!0):$f()},30)}function EM(){ss&&(Gi.g.remove(ss),ss.userData.mp.dispose(),ss.userData.m2.dispose()),ss=oh(Bi[kn.c].id,kn.p,kn.w,Cs,Gn>0,!1),ss.userData.w[0].st.rotation.y=ss.userData.w[1].st.rotation.y=.38,Gi.g.add(ss)}function CM(i){!Ph&&!Ra.matches&&(qf+=i*.32),ss.rotation.y=qf;let t=xe.aspect,e=t<.85;xe.fov=e?46:32;let n=!e&&t>1.2;xe.position.set(0,2.35,e?8.6:9.2),xe.lookAt(0,e?-.55:.62,0),n?xe.setViewOffset(1e3*t,1e3,-1e3*t*-.17,0,1e3*t,1e3):xe.clearViewOffset(),xe.updateProjectionMatrix(),Be.render(be,xe)}function RM(){fo(),Gi&&(Gi.g.visible=!1,be.background=null,[be.environment,be.fog,be.environmentIntensity,Be.toneMappingExposure]=Gi.keep,Le&&(Le.G.visible=!0),yn&&(yn.mesh.visible=bi.mesh.visible=!0),xe.clearViewOffset(),xe.fov=60,Le&&(Cs.gf.emissiveIntensity=Le.K.night?1.7:.12),de="home")}var IM=[["מהירות",i=>(i.top-29.5)/3.4],["יציאה",i=>(i.acc-9)/2.1],["אחיזה",i=>(i.grip-12.6)/2.2],["החלקה",i=>(i.slide-19.2)/1.8]];function v0(){let i=Bi[kn.c],t=gh("c",kn.c);Yt("#dr-gn").textContent=i.name,Yt("#dr-gt").textContent=t?i.line:"נפתחת ב "+xh("c",kn.c)+" נקודות. יש לכם "+Hn(St.pts),IM.forEach(([r,o],a)=>{or("#dr-gb i u")[a].style.transform=`scaleX(${ie(.18+o(i)*.8,.1,1)})`});let e=Yt("#dr-gp"),n=Yt("#dr-gw");e.textContent="",ro.forEach((r,o)=>{let a=gh("p",o);e.append(Mi("button",{type:"button",class:"dr-sw"+(a?"":" lk"),style:"--c:"+r[1],"aria-pressed":kn.p===o,"aria-label":"צבע "+r[0]+(a?"":", נפתח ב "+xh("p",o)+" נקודות"),onclick:()=>{kn.p=o,Zf("p",o)}}))}),n.textContent="",rh.forEach((r,o)=>{let a=gh("w",o);n.append(Mi("button",{type:"button",class:"dr-o"+(a?"":" lk"),"aria-pressed":kn.w===o,text:r+(a?"":" ("+xh("w",o)+")"),onclick:()=>{kn.w=o,Zf("w",o)}}))}),EM();let s=Yt("#dr-pl");s.textContent="";for(let r of As)s.append(Mi("li",{class:St.pts>=r[0]?"has":""},[Mi("span",{text:wh(r)}),Mi("b",{text:St.pts>=r[0]?"נפתח":Hn(r[0])})]))}function Zf(i,t){let e=document.activeElement,n=e&&e.parentElement&&e.parentElement.id,s=e?[...e.parentElement.children].indexOf(e):0,r=gh(i,t);r&&(i==="c"&&(St.car=t),i==="p"&&(St.paint=t),i==="w"&&(St.wheel=t),Es()),v0(),!r&&i!=="c"&&(Yt("#dr-gt").textContent=(i==="p"?"צבע "+ro[t][0]:"גלגלי "+rh[t])+" ייפתחו ב "+xh(i,t)+" נקודות. בינתיים אפשר להסתכל."),(n==="dr-gp"||n==="dr-gw")&&Yt("#"+n).children[s]?.focus(),window.DRIFT_MANUAL&&mo(0,!0)}for(let[i,t]of[["#dr-gprev",-1],["#dr-gnext",1]])Yt(i).addEventListener("click",()=>{kn.c=(kn.c+t+8)%8,Zf("c",kn.c)});ar.addEventListener("pointerdown",i=>{de==="garage"&&(Ph=!0,Yf=i.clientX,ar.setPointerCapture(i.pointerId))});ar.addEventListener("pointermove",i=>{Ph&&de==="garage"&&(qf+=(i.clientX-Yf)*.011,Yf=i.clientX,(Ra.matches||window.DRIFT_MANUAL)&&mo(0,!0))});for(let i of["pointerup","pointercancel"])ar.addEventListener(i,()=>{Ph=!1});tn.classList.toggle("touch",ho.matches||"ontouchstart"in window);td();jf();Mn("home");{let i=!1;try{i=!!document.createElement("canvas").getContext("webgl2")}catch{}(!i||window.DRIFT_NOGL)&&Mn("nogl")}window.DRIFT={S:St,save:Es,start:Mh,step:mM,inp:Ye,frame(){Eh(1/60,1),Ch(1/60),Le.update(j.t,xe,j.me.x,j.me.y,j.me.z),_h=0,Kf(1),Be.render(be,xe)},game:()=>j,state:()=>de,home:Xf,pause:ur,resume:Oa,fin:Ih,table:Qf,info:()=>Be&&{...Be.info.render,pr:Be.getPixelRatio(),shOn:co,wq:Gn},slow(){lo=1,Pa=99,de==="play"&&f0(1)},view(i){Object.assign(xe.position,i)},cam:()=>xe};})();
