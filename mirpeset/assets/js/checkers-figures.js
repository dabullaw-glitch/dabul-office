// the guardians: unpacks checkers-figures.bin (made by src/checkers/figures.mjs) and gives them bones and movement
(function(){
'use strict';
var load=null;
// {name:{geo:[high,mid,low],bones}}. rejects when the browser cannot unpack, then the game uses the plain board
window.CKFig={load:function(url){return load||(load=fetch(url).then(function(r){if(!r.ok)throw new Error('figures '+r.status);return new Response(r.body.pipeThrough(new DecompressionStream('deflate-raw'))).arrayBuffer();}).then(read).catch(function(e){load=null;throw e;}));}};
function read(buf){var B=new Uint8Array(buf),n=new DataView(buf).getUint32(0,true),H=JSON.parse(new TextDecoder().decode(B.subarray(4,4+n))),o=4+n,out={j:H.j,yb:H.yb,f:{}};
 function zig(k){var A=B.subarray(o,o+k),C=B.subarray(o+k,o+2*k),p=0,v=new Uint16Array(k);o+=2*k;for(var i=0;i<k;i++){var d=A[i]|C[i]<<8;p=(p+((d>>>1)^-(d&1)))&65535;v[i]=p;}return v;}
 function tri(m){var T=m/3,q=new Uint16Array(m);for(var c=0;c<3;c++){var A=B.subarray(o,o+T),C=B.subarray(o+T,o+2*T),p=0;o+=2*T;for(var i=0;i<T;i++){var d=A[i]|C[i]<<8;d=(d>>>1)^-(d&1);p=((c?q[i*3]:p)+d)&65535;q[i*3+c]=p;}}return q;}
 function run(k){var v=new Uint8Array(k),p=0;for(var i=0;i<k;i++){p=(p+B[o+i])&255;v[i]=p;}o+=k;return v;}
 H.f.forEach(function(f){var k=f.k,P=new Float32Array(k*3),N=new Float32Array(k*3),C=new Float32Array(k*3),M=new Float32Array(k*2),I=new Uint8Array(k*4),W=new Float32Array(k*4),U=new Float32Array(k*2),i,c,v;
  for(c=0;c<3;c++){v=zig(k);for(i=0;i<k;i++)P[i*3+c]=f.lo[c]+v[i]*f.q;}
  var a=run(k),b=run(k);for(i=0;i<k;i++){var x=(a[i]<<24>>24)/127,y=(b[i]<<24>>24)/127,z=1-Math.abs(x)-Math.abs(y);if(z<0){var t=(1-Math.abs(y))*(x<0?-1:1);y=(1-Math.abs(x))*(y<0?-1:1);x=t;}var l=Math.hypot(x,y,z)||1;N[i*3]=x/l;N[i*3+1]=y/l;N[i*3+2]=z/l;}
  for(c=0;c<3;c++){v=run(k);for(i=0;i<k;i++)C[i*3+c]=Math.pow(v[i]/255,2.2);}
  for(c=0;c<2;c++){v=run(k);for(i=0;i<k;i++)M[i*2+c]=v[i]/255;}
  a=run(k);b=run(k);v=run(k);for(i=0;i<k;i++){I[i*4]=a[i];I[i*4+1]=b[i];W[i*4]=v[i]/255;W[i*4+1]=1-v[i]/255;}
  var ix=f.l.map(tri),X=THREE,at={position:new X.BufferAttribute(P,3),normal:new X.BufferAttribute(N,3),color:new X.BufferAttribute(C,3),mr:new X.BufferAttribute(M,2),skinIndex:new X.BufferAttribute(I,4),skinWeight:new X.BufferAttribute(W,4)};
  out.f[f.name]={geo:ix.map(function(q){var g=new X.BufferGeometry();for(var n in at)g.setAttribute(n,at[n]);g.setIndex(new X.BufferAttribute(q,1));g.computeBoundingSphere();g.boundingSphere.radius*=1.6;return g;})};});
 return out;}
})();
// bones and movement of one guardian. All numbers of a pose live in fig.s and are turned into bones once per picture
(function(){
'use strict';
var N=['base','hips','chest','head','ar','fr','al','fl','tl','sl','tr','sr','c1','c2'],UP=[-1,-1,1,2,2,4,2,6,1,8,1,10,2,12],cl=function(x){return x<0?0:x>1?1:x;};
CKFig.make=function(set,p,lod,mat){var X=THREE,k=Math.abs(p)===2?1.17:1,yb=set.yb[Math.abs(p)],root=new X.Group(),b=[],F={p:p,root:root,b:b,k:k,yb:yb*k};
 N.forEach(function(n,i){var q=set.j[i],o=new X.Bone();o.name=n;o.userData.w=[q[0]*k,i?(q[1]+yb)*k:0,q[2]*k];var u=UP[i]<0?[0,0,0]:b[UP[i]].userData.w;o.position.set(o.userData.w[0]-u[0],o.userData.w[1]-u[1],o.userData.w[2]-u[2]);o.userData.r=o.position.clone();(UP[i]<0?root:b[UP[i]]).add(o);b.push(o);});
 root.updateMatrixWorld(true);var m=F.mesh=new X.SkinnedMesh(set.f[p].geo[lod],mat);m.frustumCulled=false;m.castShadow=m.receiveShadow=true;root.add(m);m.bind(new X.Skeleton(b),new X.Matrix4());
 // ready: weapon up, w: walking, ph: phase of the steps, wind: arm drawn back, hit: blow, low: knees bent, fly: legs in the air, flow: cloak blown back, sink: the plinth goes into the floor
 F.s={ready:0,w:0,ph:0,wind:0,hit:0,low:0,fly:0,flow:0,sink:0,look:0,guard:0};F.t=Math.random()*9;return F;};
CKFig.pose=function(F,t,calm){var s=F.s,b=F.b,T=t+F.t,S=Math.sin(s.ph),C=Math.cos(s.ph),br=calm?0:Math.sin(T*1.3),sw=calm?0:Math.sin(T*.9)+.5*Math.sin(T*2.1),w=s.w,lo=s.low,g=Math.max(s.guard,s.ready*.6);
 b[0].position.y=-s.sink*(F.yb+.05)-(F.air||0);var h=b[1],r=h.userData.r;h.position.set(r.x,r.y-s.sink*F.yb-lo*.12*F.k-w*.012+w*Math.abs(C)*.03,r.z);h.rotation.set(lo*.12+w*.08-s.fly*.1,w*S*.1,0);
 b[2].rotation.set(br*.012+lo*.1+s.hit*.42-s.wind*.24,-w*S*.12+s.wind*-.3+s.hit*.25,0);b[3].rotation.set(-br*.01-s.wind*.1+s.hit*.1-lo*.1,s.look+(calm?0:.1*Math.sin(T*.37)),0);
 b[4].rotation.set(-s.ready*.55-w*(.16+S*.22)-s.wind*2.35+s.hit*.25,0,-s.wind*.12);b[5].rotation.set(s.ready*.25-s.wind*.15+s.hit*1.25-w*.12,0,0);
 b[6].rotation.set(-g*.42+w*S*.18-s.fly*.3,-g*.1,g*.1+s.fly*.25);b[7].rotation.set(-g*.28,g*.12,0);
 b[8].rotation.set(-w*S*.62-lo*.72-s.fly*.95,0,0);b[9].rotation.set(w*Math.max(0,C)*.95+lo*1.25+s.fly*1.25,0,0);b[10].rotation.set(w*S*.62-lo*.5+s.fly*.35,0,0);b[11].rotation.set(w*Math.max(0,-C)*.95+lo*1.05+s.fly*.7,0,0);
 b[12].rotation.set(cl(s.flow)*.62+sw*.022+lo*.12-h.rotation.x-b[2].rotation.x*.6,sw*.02,0);b[13].rotation.set(cl(s.flow)*.42+(calm?0:Math.sin(T*1.7-1))*.03+w*.08*S,0,0);};
// a figure that falls apart: every triangle belongs to one part only
var GR=[0,1,2,3,4,5,6,7,8,9,10,11,2,2],broken={};
CKFig.shatter=function(set,p){if(broken[p])return broken[p];var g=set.f[p].geo[1]||set.f[p].geo[0],ix=g.index.array,n=ix.length,X=THREE,o=new X.BufferGeometry(),a=g.attributes,cp=function(k,z,T){var v=new(T||Float32Array)(n*z),q=a[k].array;for(var i=0;i<n;i++)for(var c=0;c<z;c++)v[i*z+c]=q[ix[i]*z+c];return v;};
 [['position',3],['normal',3],['color',3],['mr',2]].forEach(function(e){o.setAttribute(e[0],new X.BufferAttribute(cp(e[0],e[1]),e[1]));});
 var I=new Uint8Array(n*4),W=new Float32Array(n*4),si=a.skinIndex.array,sw=a.skinWeight.array;for(var i=0;i<n;i+=3){var m={},bb=0,bw=-1;for(var j=0;j<3;j++)for(var c=0;c<2;c++){var q=GR[si[ix[i+j]*4+c]],v=m[q]=(m[q]||0)+sw[ix[i+j]*4+c];if(v>bw){bw=v;bb=q;}}for(j=0;j<3;j++){I[(i+j)*4]=bb;W[(i+j)*4]=1;}}
 o.setAttribute('skinIndex',new X.BufferAttribute(I,4));o.setAttribute('skinWeight',new X.BufferAttribute(W,4));return broken[p]=o;};
CKFig.forget=function(){for(var k in broken)broken[k].dispose();broken={};};
})();
