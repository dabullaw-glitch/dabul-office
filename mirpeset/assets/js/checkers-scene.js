// קרב דמקה: the 3D courtyard. Everything here is built by code, only the arcade behind the board is a painting.
// window.CKScene(host,{pic,quality,still}) -> object used by checkers.js. Needs checkers-three.js and checkers-rules.js
(function(){
'use strict';
var PI=Math.PI,sin=Math.sin,cos=Math.cos,abs=Math.abs,max=Math.max,min=Math.min;
var cl=function(x,a,b){return x<a?a:x>b?b:x;},mix=function(a,b,t){return a+(b-a)*t;},ss=function(a,b,x){x=cl((x-a)/(b-a),0,1);return x*x*(3-2*x);};
var io=function(t){return t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;},out=function(t){return 1-Math.pow(1-t,3);};
var Q={high:{dpr:2,sh:2048,seg:1,aa:true,pt:1,fps:30},mid:{dpr:1.4,sh:1024,seg:.72,aa:true,pt:.7,fps:24},low:{dpr:1,sh:0,seg:.5,aa:false,pt:.4,fps:0}};

/* ---------- stone and metal surfaces ---------- */
function noise(seed){var P=new Float32Array(65536),s=seed||7;for(var i=0;i<65536;i++){s=(s*16807)%2147483647;P[i]=s/2147483647;}
 // tiles after per cells
 var n=function(x,y,per){var xi=Math.floor(x),yi=Math.floor(y),fx=x-xi,fy=y-yi;fx=fx*fx*(3-2*fx);fy=fy*fy*(3-2*fy);var g=function(a,b){a=((a%per)+per)%per;b=((b%per)+per)%per;return P[(a+b*157+per*31)&65535];};return mix(mix(g(xi,yi),g(xi+1,yi),fx),mix(g(xi,yi+1),g(xi+1,yi+1),fx),fy);};
 return function(u,v,f,o){var a=0,w=.5,t=0;for(var i=0;i<o;i++){a+=n(u*f,v*f,f)*w;t+=w;w*=.52;f*=2;}return a/t;};}
var fbm=noise(11),NM=null;
// ready made noise pictures (tile without a seam), read many times. Much faster on phones
function grain(u,v,f,big){if(!NM)NM=[0,1].map(function(k){var a=new Float32Array(65536);for(var y=0;y<256;y++)for(var x=0;x<256;x++)a[y*256+x]=fbm(x/256+k*.37,y/256,k?16:4,k?4:6);return a;});
 var a=NM[big?0:1],x=u*f*256,y=v*f*256,i=Math.floor(x),j=Math.floor(y),fx=x-i,fy=y-j;i&=255;j&=255;var i2=(i+1)&255,j2=(j+1)&255;return(a[j*256+i]*(1-fx)+a[j*256+i2]*fx)*(1-fy)+(a[j2*256+i]*(1-fx)+a[j2*256+i2]*fx)*fy;}
function canvas(w,h,draw){var c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d',{willReadFrequently:true}),w,h);return c;}
function heightOf(c){var w=c.width,h=c.height,d=c.getContext('2d',{willReadFrequently:true}).getImageData(0,0,w,h).data,o=new Float32Array(w*h);for(var i=0;i<o.length;i++)o[i]=d[i*4]/255;
 // soft edges for the carving
 for(var k=0,n=w>600?2:1;k<n;k++){var p=o.slice();for(var y=0;y<h;y++)for(var x=0,l=((y+h-1)%h)*w,q=y*w,b=((y+1)%h)*w;x<w;x++){var a=(x+w-1)%w,z=(x+1)%w;o[q+x]=(p[l+a]+p[l+z]+p[b+a]+p[b+z]+2*(p[l+x]+p[b+x]+p[q+a]+p[q+z])+4*p[q+x])/16;}}return o;}
function normalTex(H,w,h,k){var d=new Uint8Array(w*h*4);for(var y=0;y<h;y++)for(var x=0;x<w;x++){var l=H[y*w+(x+w-1)%w],r=H[y*w+(x+1)%w],u=H[((y+h-1)%h)*w+x],b=H[((y+1)%h)*w+x],nx=(l-r)*k,ny=(u-b)*k,q=1/Math.sqrt(nx*nx+ny*ny+1),i=(y*w+x)*4;d[i]=(nx*q*.5+.5)*255;d[i+1]=(-ny*q*.5+.5)*255;d[i+2]=(q*.5+.5)*255;d[i+3]=255;}
 var t=new THREE.DataTexture(d,w,h);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.generateMipmaps=true;t.minFilter=THREE.LinearMipmapLinearFilter;t.magFilter=1006;t.anisotropy=8;t.flipY=true;t.needsUpdate=true;return t;}
function colorTex(w,h,f){var c=canvas(w,h,function(g){var im=g.createImageData(w,h),d=im.data;for(var y=0;y<h;y++)for(var x=0;x<w;x++){var p=f(x/w,y/h,y*w+x),i=(y*w+x)*4;d[i]=p[0];d[i+1]=p[1];d[i+2]=p[2];d[i+3]=255;}g.putImageData(im,0,0);});
 var t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.wrapS=t.wrapT=THREE.RepeatWrapping;t.anisotropy=8;return t;}
// carving drawn in grey: white is high, black is deep. Then weathered
function surface(w,h,draw,o){var c=canvas(w,h,function(g){g.fillStyle='#c0c0c0';g.fillRect(0,0,w,h);if(draw)draw(g,w,h);}),H=heightOf(c),A=new Float32Array(H.length),f=o.f||6;
 var ar=h/w,F=o.f||1;for(var y=0;y<h;y++)for(var x=0;x<w;x++){var i=y*w+x,u=x/w,v=y/w,n=grain(u,v,F,1),m=grain(u+.11,v+.31,F,0),m2=grain(u+.5,v+.2,F*2,0),pit=ss(.6,.72,m2)*.6,vein=ss(.022,0,abs(grain(u+.3,v+.7,F,1)-.5))*(o.vein||0);A[i]=H[i];H[i]=H[i]+(n-.5)*(o.r||.35)+(m-.5)*.34*(o.g||1)+(m2-.5)*.2*(o.g||1)-pit*.22-vein*.3;A[i]=cl((A[i]-.75)*(o.dirt||1)+.75+(H[i]-A[i])*.9,0,1.25);}
 var a=o.a,b=o.b;return{n:normalTex(H,w,h,o.k||3),c:colorTex(w,h,function(u,v,i){var t=cl(A[i]*1.05-.05,0,1),n=grain(u+.5,v*ar+.4,F,1),s=.86+n*.3;return[mix(b[0],a[0],t)*s,mix(b[1],a[1],t)*s*(1+(n-.5)*.07),mix(b[2],a[2],t)*s*(1-(n-.5)*.12)];})};}

/* ---------- figures ---------- */
function Build(seg){var parts=[],self={};
 self.S=function(n){return max(5,Math.round(n*seg));};
 // o: c colour, m metal 0..1, p position, r rotation, s scale
 self.add=function(g,o){var e=o.r||[0,0,0],p=o.p||[0,0,0],s=o.s||1;if(typeof s==='number')s=[s,s,s];
  var M=new THREE.Matrix4().compose(new THREE.Vector3(p[0],p[1],p[2]),new THREE.Quaternion().setFromEuler(new THREE.Euler(e[0],e[1],e[2])),new THREE.Vector3(s[0],s[1],s[2]));
  g=g.index?g.toNonIndexed():g;g.applyMatrix4(M);if(self.xf)g.applyMatrix4(self.xf);parts.push({g:g,c:o.hdr?new THREE.Color().setRGB(o.hdr[0],o.hdr[1],o.hdr[2]):new THREE.Color(o.c),m:o.m||0,v:o.v||0});return self;};
 self.lathe=function(pts,n,o,mod){var g=new THREE.LatheGeometry(pts.map(function(p){return new THREE.Vector2(max(p[0],.0001),p[1]);}),self.S(n),0,PI*2);
  if(mod){var P=g.attributes.position;for(var i=0;i<P.count;i++){var x=P.getX(i),y=P.getY(i),z=P.getZ(i),r=Math.sqrt(x*x+z*z),a=Math.atan2(x,z),k=mod(a,y,r)/max(r,.0001);P.setXYZ(i,x*k,y,z*k);}g.computeVertexNormals();
   // close the seam
   var N=g.attributes.normal,rows=pts.length,L=(P.count/rows-1)*rows;for(i=0;i<rows;i++){var q=new THREE.Vector3(N.getX(i)+N.getX(L+i),N.getY(i)+N.getY(L+i),N.getZ(i)+N.getZ(L+i)).normalize();N.setXYZ(i,q.x,q.y,q.z);N.setXYZ(L+i,q.x,q.y,q.z);}}
  return self.add(g,o);};
 self.limb=function(a,b,r,o){var A=new THREE.Vector3(a[0],a[1],a[2]),B=new THREE.Vector3(b[0],b[1],b[2]),d=B.clone().sub(A),L=d.length(),g=new THREE.CapsuleGeometry(r,L,4,self.S(12));g.applyMatrix4(new THREE.Matrix4().compose(A.add(B).multiplyScalar(.5),new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0,1,0),d.normalize()),new THREE.Vector3(1,1,1)));return self.add(g,o);};
 // everything added after this call is enlarged around a point (used for the heads)
 self.zoom=function(y,k){self.xf=k?new THREE.Matrix4().makeTranslation(0,y,0).multiply(new THREE.Matrix4().makeScale(k,k,k)).multiply(new THREE.Matrix4().makeTranslation(0,-y,0)):null;return self;};
 self.done=function(){var n=0;parts.forEach(function(p){n+=p.g.attributes.position.count;});
  var P=new Float32Array(n*3),N=new Float32Array(n*3),U=new Float32Array(n*2),C=new Float32Array(n*3),M=new Float32Array(n),k=0;
  parts.forEach(function(p){var a=p.g.attributes.position,b=p.g.attributes.normal,i,j;P.set(a.array.subarray(0,a.count*3),k*3);N.set(b.array.subarray(0,a.count*3),k*3);
   for(i=0;i<a.count;i+=3){var nx=0,ny=0,nz=0;for(j=0;j<3;j++){nx+=abs(b.getX(i+j));ny+=abs(b.getY(i+j));nz+=abs(b.getZ(i+j));}
    for(j=0;j<3;j++){var x=a.getX(i+j),y=a.getY(i+j),z=a.getZ(i+j),q=k+i+j,u,v;if(nx>=ny&&nx>=nz){u=z;v=y;}else if(ny>=nz){u=x;v=z;}else{u=x;v=y;}U[q*2]=u*1.7;U[q*2+1]=v*1.7;C[q*3]=p.c.r;C[q*3+1]=p.c.g;C[q*3+2]=p.c.b;M[q]=p.m;}}
   k+=a.count;p.g.dispose();});
  shade(P,N,C,M);var g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(P,3));g.setAttribute('normal',new THREE.BufferAttribute(N,3));g.setAttribute('uv',new THREE.BufferAttribute(U,2));g.setAttribute('color',new THREE.BufferAttribute(C,3));g.setAttribute('mt',new THREE.BufferAttribute(M,1));g.computeBoundingSphere();return g;};
 return self;}
// soft shade in corners and folds, moss on stone, green patina on bronze. Rays walk through a small voxel copy of the figure
function shade(P,N,C,M){var G=52,sz=1.7/G,V=new Uint8Array(G*G*G),n=P.length/3,i,j,k;
 var at=function(x,y,z){var a=Math.floor((x+.85)/sz),b=Math.floor(y/sz),c=Math.floor((z+.85)/sz);return a<0||b<0||c<0||a>=G||b>=G||c>=G?-1:a+G*(b+G*c);};
 for(i=0;i<n;i+=3){var A=i*3,L=0;for(j=0;j<3;j++)L=max(L,abs(P[A+j]-P[A+3+j]),abs(P[A+j]-P[A+6+j]));var st=min(14,max(1,Math.ceil(L/sz*1.4)));for(j=0;j<=st;j++)for(k=0;k<=st-j;k++){var u=j/st,v=k/st,w=1-u-v,q=at(P[A]*w+P[A+3]*u+P[A+6]*v,P[A+1]*w+P[A+4]*u+P[A+7]*v,P[A+2]*w+P[A+5]*u+P[A+8]*v);if(q>=0)V[q]=1;}}
 var D=[];for(i=0;i<18;i++){var y=1-(i+.5)/18*2,r=Math.sqrt(1-y*y),a=i*2.39996;D.push([cos(a)*r,y,sin(a)*r]);}
 var memo={};
 for(i=0;i<n;i++){var o=i*3,key=(P[o]*500|0)+','+(P[o+1]*500|0)+','+(P[o+2]*500|0)+','+(N[o]*6|0)+(N[o+1]*6|0)+(N[o+2]*6|0),e=memo[key];
  if(e===undefined){var hit=0,tot=0;for(j=0;j<18;j++){var d=D[j],dt=d[0]*N[o]+d[1]*N[o+1]+d[2]*N[o+2];if(dt<.12)continue;tot+=dt;for(k=2;k<13;k++){var s=k*sz*1.05,py=P[o+1]+N[o+1]*sz*.9+d[1]*s;if(py<0){hit+=dt*.75;break;}q=at(P[o]+N[o]*sz*.9+d[0]*s,py,P[o+2]+N[o+2]*sz*.9+d[2]*s);if(q>=0&&V[q]){hit+=dt*(1-k/16);break;}}}
   e=memo[key]=1-hit/max(tot,.001);}
  var ao=Math.pow(cl(e*1.12,0,1),1.25),x=P[o],yy=P[o+1],z=P[o+2],f=fbm(x*.9+z*.31+.5,yy*.8+.3,5,4),m=M[i],t,mul=mix(.2,1.08,ao)*(.86+f*.28);
  if(m>.5&&m<.9){t=ss(.62,.18,ao)*ss(.38,.62,f+.12)*.85+ss(.56,.72,f)*.2;t=cl(t,0,.85);C[o]=mix(C[o],.09,t);C[o+1]=mix(C[o+1],.27,t);C[o+2]=mix(C[o+2],.21,t);M[i]=mix(m,.12,t);mul=mix(mul,max(mul,.6),t);}
  else if(m<.03&&C[o]<1){t=ss(.55,.2,ao)*ss(.45,.62,f)*.55*ss(1,.2,yy);C[o]=mix(C[o],.17,t);C[o+1]=mix(C[o+1],.2,t);C[o+2]=mix(C[o+2],.07,t);}
  C[o]*=mul;C[o+1]*=mul*mix(.95,1,ao);C[o+2]*=mul*mix(.88,1,ao);}}

var STONE='#e6d0a6',STONE2='#d2b888',BRONZE='#b9803f',BRONZE2='#8f5f2e',GOLD='#eebb55',RED='#9c2a1f';
var hood=function(a){return ss(1.75,2.05,abs(a));}; // 1 on the back side, where the cloak is
function arch(w,h,b){var s=new THREE.Shape();s.moveTo(-w,0);s.lineTo(w,0);s.lineTo(w,h);s.absarc(0,h,w,0,PI,false);s.lineTo(-w,0);return s;}
function ext(s,d,b,n){return new THREE.ExtrudeGeometry(s,{depth:d,bevelEnabled:b>0,bevelThickness:b,bevelSize:b,bevelSegments:2,curveSegments:n||10});}
function plinth(B,king,c,m){var g=GOLD;
 if(king){B.lathe([[0,0],[.4,0],[.415,.015],[.415,.06],[.4,.075],[.372,.08],[.372,.1],[.38,.108],[.38,.13],[.36,.15],[.33,.155],[0,.155]],44,{c:c,m:m});B.lathe([[.41,.022],[.424,.03],[.424,.048],[.41,.056]],44,{c:g,m:1});B.lathe([[.376,.112],[.388,.116],[.388,.124],[.376,.128]],44,{c:g,m:1});return .155;}
 B.lathe([[0,0],[.365,0],[.38,.015],[.38,.05],[.362,.066],[.345,.07],[.345,.082],[.352,.09],[.342,.106],[.31,.11],[0,.11]],40,{c:c,m:m});return .11;}
// a cloak: an open sheet behind the figure with folds, outside and inside
function cloak(B,Y,y,h,pts,c1,c2,n,deep){var S=B.S,g=new THREE.LatheGeometry(pts.map(function(p){return new THREE.Vector2(p[0],Y(p[1]));}),S(56),PI*.55,PI*.9),P=g.attributes.position,i;
 for(i=0;i<P.count;i++){var x=P.getX(i),z=P.getZ(i),a=Math.atan2(x,z),t=(P.getY(i)-y)/h,k=1+deep*cos(a*n+sin(a*3)*.8)*ss(.62,.2,t)+deep*.4*cos(a*n*2.1)*ss(.4,.05,t);P.setXYZ(i,x*k,P.getY(i),z*k-.012);}
 g.computeVertexNormals();var q=g.clone(),ix=q.index.array;for(i=0;i<ix.length;i+=3){var w=ix[i];ix[i]=ix[i+1];ix[i+1]=w;}q.computeVertexNormals();q.scale(.955,1,.955);B.add(g,{c:c1,m:0}).add(q,{c:c2,m:0});}
function stoneGuard(seg,king){var B=Build(seg),S=B.S,y=plinth(B,king,STONE2,0),h=king?1.1:1,Y=function(t){return y+t*h;},i,a,G=king?GOLD:STONE2,gm=king?1:0;
 // heavy legs and feet
 [-1,1].forEach(function(x){B.lathe([[0,0],[.088,0],[.094,.03],[.07,.06],[.064,.1],[.082,.15],[.08,.19],[.066,.215],[.075,.25]],16,{c:STONE,p:[x*.098,Y(0),.02+x*.025]});B.add(new THREE.SphereGeometry(.06,S(12),S(8)),{c:STONE2,p:[x*.098,Y(.026),.08+x*.025],s:[1,.75,1.6]});B.add(new THREE.TorusGeometry(.076,.012,6,S(18)),{c:G,m:gm,p:[x*.098,Y(.195),.02+x*.025],r:[PI/2,0,0]});});
 // pleated kilt, belt, broad chest
 B.lathe([[.14,.135],[.222,.135],[.232,.15],[.222,.2],[.2,.27],[.18,.33],[.176,.35]].map(function(p){return[p[0],Y(p[1])];}),88,{c:STONE},function(a,yy,r){var t=(yy-y)/h;return r*(1-.1*abs(cos(a)))+(r>.17?.016*(abs(sin(a*10))*2-1.2)*ss(.35,.24,t):0);});
 B.lathe([[.16,.33],[.196,.335],[.202,.35],[.202,.375],[.19,.385],[.18,.4],[.2,.46],[.236,.53],[.246,.58],[.222,.63],[.14,.665],[.08,.68]].map(function(p){return[p[0],Y(p[1])];}),48,{c:STONE},function(a,yy,r){var t=(yy-y)/h,f=1-ss(.6,1.3,abs(a));return r*(1-.17*abs(cos(a)))+f*(.02*ss(.46,.53,t)*ss(.65,.58,t)*(1-.9*ss(.18,0,abs(a)))+.006*cos(t*66)*ss(.39,.42,t)*ss(.5,.46,t));});
 B.add(new THREE.TorusGeometry(.194,.013,6,S(34)),{c:G,m:gm,p:[0,Y(.362),0],r:[PI/2,0,0],s:[1,.87,1]});B.add(new THREE.CylinderGeometry(.042,.042,.03,S(16)),{c:G,m:gm,p:[0,Y(.362),.172],r:[PI/2,0,0]});
 B.add(new THREE.TorusGeometry(.125,.015,6,S(28),PI),{c:G,m:gm,p:[0,Y(.62),.095],r:[-.35,0,PI]});
 cloak(B,Y,y,h,[[.11,.69],[.2,.665],[.262,.59],[.268,.46],[.28,.32],[.3,.17],[.318,.05],[.322,.01]],king?'#5f7f52':STONE2,king?'#33462c':'#a08a66',11,.085);
 B.add(new THREE.TorusGeometry(.19,.032,S(8),S(30),PI*1.15),{c:STONE2,p:[0,Y(.655),-.01],r:[PI/2+.12,0,PI*.925],s:[1,.8,1]});
 // shoulder plates: three stone leaves with a raised rim
 [-1,1].forEach(function(x){for(i=0;i<3;i++){B.add(new THREE.SphereGeometry(.122-i*.012,S(22),S(9),0,PI*2,0,PI*.5),{c:i===0?STONE:STONE2,p:[x*(.232+i*.03),Y(.615-i*.05),0],r:[0,0,-x*(.42+i*.26)],s:[1,.78,1.12]});B.add(new THREE.TorusGeometry(.12-i*.012,.0085,6,S(24)),{c:i?STONE:G,m:i?0:gm,p:[x*(.232+i*.03),Y(.615-i*.05),0],r:[PI/2,x*(.42+i*.26),0],s:[1,1.12,1]});}});
 // right arm with a stone maul, its head is a small tower
 B.limb([.27,Y(.55),.02],[.318,Y(.42),.09],.056,{c:STONE}).limb([.318,Y(.42),.09],[.285,Y(.41),.2],.046,{c:STONE});B.add(new THREE.SphereGeometry(.056,S(12),S(9)),{c:STONE,p:[.28,Y(.412),.226]});
 var top=king?Y(1.06):Y(.86);B.add(new THREE.CylinderGeometry(.018,.022,top-y,S(10)),{c:king?GOLD:'#7a5630',m:gm,p:[.28,(top+y)/2,.23]});
 B.lathe([[0,0],[.05,0],[.056,.015],[.056,.03],[.084,.042],[.09,.058],[.09,.165],[.1,.178],[.1,.198],[0,.198]],8,{c:STONE,p:[.28,top-.05,.23],r:[0,PI/8,0]});
 for(i=0;i<4;i++){a=i*PI/2+PI/4;B.add(new THREE.BoxGeometry(.045,.04,.045),{c:G,m:gm,p:[.28+sin(a)*.073,top+.166,.23+cos(a)*.073],r:[0,a,0]});}
 // left arm holds an arched shield with a carved gate at the side
 B.limb([-.27,Y(.55),.02],[-.32,Y(.4),.07],.056,{c:STONE});
 var F=new THREE.Matrix4().compose(new THREE.Vector3(-.352,Y(.01),.1),new THREE.Quaternion().setFromEuler(new THREE.Euler(0,-.98,0)),new THREE.Vector3(1,1,1)),on=function(g,z,yy,c,m){g.translate(0,yy,z);g.applyMatrix4(F);B.add(g,{c:c,m:m});};
 on(ext(arch(.168,.36),.03,.014,S(16)),0,0,STONE,0);var ring=arch(.146,.355);ring.holes.push(arch(.112,.34));on(ext(ring,.016,.007,S(16)),.036,.022,G,gm);
 var tw=new THREE.Shape();[[-.07,0],[.07,0],[.07,.2],[.092,.2],[.092,.285],[.052,.285],[.052,.25],[.022,.25],[.022,.285],[-.022,.285],[-.022,.25],[-.052,.25],[-.052,.285],[-.092,.285],[-.092,.2],[-.07,.2]].forEach(function(p,i){tw[i?'lineTo':'moveTo'](p[0],p[1]);});tw.holes.push(arch(.03,.07));on(ext(tw,.016,.005,S(8)),.036,.075,G,gm);
 // head, curled beard, helmet with a comb and olive leaves
 var hy=Y(.785);B.zoom(hy-.1,1.2);B.add(new THREE.CylinderGeometry(.066,.085,.09,S(14)),{c:STONE,p:[0,hy-.09,0]});
 B.add(new THREE.SphereGeometry(.105,S(22),S(16)),{c:STONE,p:[0,hy,.008],s:[.9,1.12,1]});B.add(new THREE.ConeGeometry(.019,.056,4),{c:STONE,p:[0,hy+.002,.114],r:[-.25,PI/4,0]});
 [-1,1].forEach(function(x){B.add(new THREE.SphereGeometry(.0125,8,6),{hdr:[3.2,1.7,.55],p:[x*.037,hy+.018,.096]});B.add(new THREE.BoxGeometry(.054,.015,.024),{c:STONE,p:[x*.037,hy+.038,.1],r:[0,x*.35,-x*.12]});
  for(i=0;i<5;i++){var la=x*(.35+i*.36);B.add(new THREE.SphereGeometry(.026,8,6),{c:king?GOLD:STONE,m:gm,p:[sin(la)*.128,hy+.083+(i%2)*.014,cos(la)*.128-.006],r:[0,la,x*(i%2?.9:.35)],s:[1.25,.5,.3]});}});
 var bn=seg>.6?40:20;for(i=0;i<bn;i++){var t=i/bn,ba=(t*7.9%1-.5)*2.6,bl=Math.floor(t*5);B.add(new THREE.SphereGeometry(.027-bl*.002,8,6),{c:STONE2,p:[sin(ba)*(.09-bl*.014),hy-.038-bl*.029,.014+cos(ba)*(.09-bl*.005)]});}
 B.lathe([[.124,-.03],[.134,-.022],[.134,.0],[.122,.008],[.121,.03],[.113,.07],[.092,.108],[.052,.134],[0,.142]],32,{c:STONE2,p:[0,hy+.04,-.006]});
 B.add(new THREE.TorusGeometry(.128,.01,6,S(30)),{c:G,m:gm,p:[0,hy+.043,-.006],r:[PI/2,0,0]});
 B.add(new THREE.SphereGeometry(.13,S(18),S(8),PI*1.02,PI*.96,PI*.44,PI*.28),{c:STONE2,p:[0,hy+.035,-.012]});
 if(!king){for(i=0;i<9;i++){a=-1.0+i/8*2.5;B.add(new THREE.BoxGeometry(.034,.062,.043),{c:STONE,p:[0,hy+.046+cos(a)*.146,-.006-sin(a)*.142],r:[-a,0,0]});}}
 else{ // tower crown
  B.lathe([[.128,0],[.142,.004],[.142,.03],[.13,.034],[.13,.074],[.15,.082],[.15,.102],[.112,.102],[.112,0]],34,{c:GOLD,m:1,p:[0,hy+.062,-.006]});
  for(i=0;i<9;i++){a=i/9*PI*2;B.add(new THREE.BoxGeometry(.05,.066,.028),{c:GOLD,m:1,p:[sin(a)*.134,hy+.19,cos(a)*.134-.006],r:[0,a,0]});B.add(new THREE.SphereGeometry(.014,8,6),{c:'#b0261d',m:.05,p:[sin(a+.35)*.138,hy+.118,cos(a+.35)*.138-.006]});}}
 return B.done();}
function bronzeGuard(seg,king){var B=Build(seg),S=B.S,y=plinth(B,king,BRONZE2,.8),h=king?1.12:1.04,Y=function(t){return y+t*h;},i,a;
 for(i=0;i<16;i++){a=i/16*PI*2;B.add(new THREE.SphereGeometry(.014,8,6),{c:GOLD,m:1,p:[sin(a)*(king?.394:.363),king?.066:.064,cos(a)*(king?.394:.363)]});}
 // greaves and boots
 [-1,1].forEach(function(x){B.lathe([[0,0],[.07,0],[.074,.02],[.05,.05],[.047,.09],[.066,.15],[.068,.2],[.055,.235],[.06,.25]],14,{c:BRONZE,m:.8,p:[x*.085,Y(0),.02+x*.03]});B.add(new THREE.SphereGeometry(.05,S(12),S(8)),{c:BRONZE2,m:.8,p:[x*.085,Y(.02),.07+x*.03],s:[.95,.7,1.7]});});
 // strips of the war skirt
 for(var row=0;row<2;row++)for(i=0;i<14;i++){a=(i+row*.5)/14*PI*2;var rad=.166+row*.02,yy=Y(.29-row*.012);B.add(new THREE.BoxGeometry(.062,.15-row*.05,.014),{c:row?BRONZE:RED,m:row?.8:.2,p:[sin(a)*(rad+.014),yy-(.0-row*.03),cos(a)*(rad*.9+.014)],r:[-.2*cos(a),a,.2*sin(a)*0]});if(row)B.add(new THREE.SphereGeometry(.012,6,5),{c:GOLD,m:1,p:[sin(a)*(rad+.034),yy-.012,cos(a)*(rad*.9+.034)]});}
 // cuirass
 B.lathe([[.12,.3],[.17,.31],[.176,.335],[.165,.35],[.158,.39],[.176,.45],[.205,.52],[.212,.57],[.19,.62],[.12,.655],[.07,.672]].map(function(p){return[p[0],Y(p[1])];}),44,{c:BRONZE,m:.8},function(a,yy,r){var t=(yy-y)/h,f=1-ss(.6,1.3,abs(a));return r*(1-.18*abs(cos(a)))+f*(.018*ss(.44,.52,t)*ss(.64,.56,t)*(1-.8*ss(.2,0,abs(a)))+.006*cos(t*70)*ss(.36,.4,t)*ss(.5,.45,t));});
 B.add(new THREE.TorusGeometry(.17,.015,S(8),S(30)),{c:GOLD,m:1,p:[0,Y(.335),0],r:[PI/2,0,0],s:[1,.88,1]});
 [-1,1].forEach(function(x){B.add(new THREE.SphereGeometry(.088,S(18),S(9),0,PI*2,0,PI*.55),{c:BRONZE,m:.8,p:[x*.205,Y(.6),0],r:[0,0,-x*.5],s:[1,.85,1.1]});B.add(new THREE.TorusGeometry(.086,.009,6,S(22)),{c:GOLD,m:1,p:[x*.212,Y(.585),0],r:[PI/2,x*.5,0],s:[1,1.1,1]});});
 // cloak of dark red cloth, open in front
 cloak(B,Y,y,h,[[.1,.67],[.19,.65],[.228,.56],[.236,.45],[.254,.32],[.285,.18],[.31,.06],[.318,.02]],king?'#7a3a86':RED,king?'#3d1c45':'#5e1712',14,.075);
 // spear
 B.limb([.235,Y(.55),.0],[.295,Y(.43),.08],.043,{c:BRONZE,m:.8}).limb([.295,Y(.43),.08],[.268,Y(.47),.19],.036,{c:BRONZE,m:.8});B.add(new THREE.SphereGeometry(.045,S(12),S(9)),{c:BRONZE,m:.8,p:[.266,Y(.475),.212]});
 var top=king?Y(1.12):Y(.97);B.add(new THREE.CylinderGeometry(.0125,.0145,top-y,8),{c:king?GOLD:'#4a3220',m:king?1:.05,p:[.266,(top+y)/2,.216]});
 B.lathe([[0,0],[.022,.0],[.022,.03],[.014,.04],[.04,.085],[.03,.13],[0,.205]],8,{c:GOLD,m:1,p:[.266,top-.02,.216],s:[1,1,.45],r:[0,.5,0]});
 if(king)for(i=0;i<8;i++){a=i/8*PI*2;B.add(new THREE.ConeGeometry(.012,.06,5),{c:GOLD,m:1,p:[.266+cos(a)*.052,top-.02+sin(a)*.052,.216],r:[0,0,a-PI/2]});}
 // round shield with a sun
 B.limb([-.235,Y(.55),.0],[-.29,Y(.42),.1],.043,{c:BRONZE,m:.8});
 var c0=[-.262,Y(.39),.17],sr=[PI/2-.08,0,.5],sg=new THREE.Group();sg.position.set(c0[0],c0[1],c0[2]);sg.rotation.set(.0,-.5,0);sg.updateMatrixWorld();
 var on=function(g,o){g=g.index?g.toNonIndexed():g;if(o.q)g.applyMatrix4(o.q);g.applyMatrix4(sg.matrixWorld);B.add(g,{c:o.c,m:o.m});};
 var disc=new THREE.LatheGeometry([[.001,.062],[.05,.06],[.11,.046],[.158,.022],[.168,.014],[.172,.026],[.186,.03],[.198,.02],[.198,.004],[.186,-.006],[.1,.012],[.001,.03]].map(function(p){return new THREE.Vector2(p[0],p[1]);}),S(40));disc.rotateX(PI/2);on(disc,{c:BRONZE,m:.8});
 var boss=new THREE.SphereGeometry(.04,S(14),S(8),0,PI*2,0,PI/2);boss.rotateX(PI/2);boss.translate(0,0,.055);on(boss,{c:GOLD,m:1});
 for(i=0;i<12;i++){a=i/12*PI*2;var ray=new THREE.ConeGeometry(.014,i%2?.07:.095,4);ray.scale(1,1,.5);ray.translate(0,i%2?.083:.096,0);ray.rotateX(.2);ray.translate(0,0,.056);ray.rotateZ(a);on(ray,{c:GOLD,m:1});}
 // head, tall pointed helmet, cheek plates
 var hy=Y(.785);B.zoom(hy-.1,1.18);B.add(new THREE.CylinderGeometry(.055,.075,.1,S(14)),{c:BRONZE,m:.8,p:[0,hy-.09,0]});B.add(new THREE.SphereGeometry(.098,S(22),S(16)),{c:BRONZE,m:.8,p:[0,hy,.006],s:[.88,1.15,1]});
 B.add(new THREE.ConeGeometry(.015,.05,4),{c:BRONZE,m:.8,p:[0,hy+.0,.105],r:[-.25,PI/4,0]});
 [-1,1].forEach(function(x){B.add(new THREE.SphereGeometry(.0125,8,6),{hdr:[3.4,.75,.16],p:[x*.035,hy+.018,.086]});
  var ck=new THREE.Shape();ck.moveTo(-.035,.06);ck.lineTo(.04,.06);ck.lineTo(.045,-.02);ck.lineTo(.012,-.1);ck.lineTo(-.03,-.05);ck.lineTo(-.035,.06);B.add(ext(ck,.01,.004,4),{c:BRONZE2,m:.8,p:[x*.092,hy-.006,.03],r:[0,x>0?PI/2-.35:-PI/2+.35,0],s:[x>0?-1:1,1,1]});});
 B.lathe([[.112,-.03],[.12,-.026],[.12,.012],[.112,.016],[.108,.05],[.09,.105],[.062,.155],[.036,.205],[.016,.255],[0,.275]],30,{c:BRONZE,m:.8,p:[0,hy+.042,-.004]});
 B.add(new THREE.TorusGeometry(.119,.009,6,S(30)),{c:GOLD,m:1,p:[0,hy+.052,-.004],r:[PI/2,0,0]});
 B.add(new THREE.SphereGeometry(.116,S(16),S(8),PI*1.02,PI*.96,PI*.42,PI*.27),{c:BRONZE2,m:.8,p:[0,hy+.03,-.01]});
 if(king){ // sun crown
  B.lathe([[.116,0],[.13,.004],[.134,.02],[.13,.036],[.116,.04]],30,{c:GOLD,m:1,p:[0,hy+.05,-.004]});
  for(i=0;i<13;i++){a=i/13*PI*2;var L=i%2?.115:.165;B.add(new THREE.ConeGeometry(.015,L,5),{c:GOLD,m:1,p:[sin(a)*(.124+L*.33),hy+.09+L*.32,cos(a)*(.124+L*.33)-.004],r:[.8*cos(a),0,-.8*sin(a)]});}
  B.add(new THREE.SphereGeometry(.024,S(12),8),{c:GOLD,m:1,p:[0,hy+.325,-.004]});}
 return B.done();}

/* ---------- the scene ---------- */
window.CKScene=function(host,opt){
 var X=THREE,self={},R,scene=new X.Scene(),cam=new X.PerspectiveCamera(30,1,1,120),board=new X.Group(),world=new X.Group(),q=Q[opt.quality]||Q.mid,qn=opt.quality in Q?opt.quality:'mid',auto=!!opt.auto,geo={},pieces={},tw=[],W=1,H=1,ins={t:90,r:10,b:90,l:10},dead=false,low=!!opt.calm;
 try{R=new X.WebGLRenderer({antialias:q.aa,alpha:false,powerPreference:'high-performance',failIfMajorPerformanceCaveat:false});}catch(e){return null;}
 if(!R.getContext())return null;
 R.toneMapping=X.ACESFilmicToneMapping;R.toneMappingExposure=1.02;R.shadowMap.enabled=true;R.shadowMap.type=X.PCFShadowMap;host.appendChild(R.domElement);
 R.domElement.addEventListener('webglcontextlost',function(e){e.preventDefault();dead=true;opt.onlost&&opt.onlost();});
 scene.background=new X.Color('#171019');scene.fog=new X.Fog('#1a1416',17,34);scene.add(world);world.add(board);

 // light around: dusk sky, low sun, torches. Used for reflections on bronze
 (function(){var s=new X.Scene(),dome=new X.Mesh(new X.SphereGeometry(20,32,20),new X.ShaderMaterial({side:X.BackSide,vertexShader:'varying vec3 p;void main(){p=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying vec3 p;void main(){float h=p.y;vec3 c=mix(vec3(.9,.42,.2),vec3(.3,.22,.38),smoothstep(0.,.5,h));c=mix(c,vec3(.12,.12,.24),smoothstep(.4,1.,h));vec2 d=normalize(p.xz);float s=max(0.,dot(d,normalize(vec2(.62,-.78))));c+=vec3(3.4,1.7,.7)*pow(s,14.)*smoothstep(.42,.05,abs(h-.12));c*=mix(.5,1.,smoothstep(-.9,.6,s-p.z*.3));float f=smoothstep(.02,-.12,h);c=mix(c,vec3(.07,.05,.045),f);gl_FragColor=vec4(c,1.);}'}));s.add(dome);
  [[-7,3.5,-6,9],[8,3.5,6,5],[-8,6,8,5]].forEach(function(l){var m=new X.Mesh(new X.SphereGeometry(1.1,10,8),new X.MeshBasicMaterial({color:new X.Color(l[3]*1.6,l[3]*.95,l[3]*.45)}));m.position.set(l[0],l[1],l[2]);s.add(m);});
  var g=new X.PMREMGenerator(R);scene.environment=g.fromScene(s,.03).texture;scene.environmentIntensity=.68;g.dispose();})();
 var sun=new X.DirectionalLight('#ffb878',3.2);sun.position.set(7.5,10,-6.5);sun.castShadow=true;var sc=sun.shadow.camera;sc.left=-7.6;sc.right=7.6;sc.top=7.6;sc.bottom=-7.6;sc.near=2;sc.far=26;sun.shadow.bias=-.0006;sun.shadow.normalBias=.022;sun.shadow.radius=3.2;scene.add(sun);
 var fill=new X.DirectionalLight('#c3b8e0',.8);fill.position.set(-5,8,10);scene.add(fill);scene.add(new X.HemisphereLight('#8f86b8','#4a3222',.32));
 var fires=[-1,1].map(function(s){var l=new X.PointLight('#ff8a3c',26,11,1.9);l.position.set(s*6,2.2,-5.6);scene.add(l);return l;});

 var Tx={};
 (function(){
  Tx.light=surface(512,512,function(g,w){g.strokeStyle='#8e8e8e';g.lineWidth=4;g.strokeRect(30,30,w-60,w-60);},{a:[212,190,152],b:[104,82,56],r:.3,k:2.6,vein:.7,f:1});
  Tx.dark=surface(512,512,function(g,w){var c=w/2;g.strokeStyle='#5c5c5c';g.lineWidth=8;g.strokeRect(38,38,w-76,w-76);g.lineWidth=4;g.strokeRect(56,56,w-112,w-112);g.lineWidth=6;g.beginPath();g.arc(c,c,150,0,7);g.stroke();g.lineWidth=4;g.beginPath();g.arc(c,c,136,0,7);g.stroke();
   for(var i=0;i<8;i++){g.save();g.translate(c,c);g.rotate(i*PI/4);g.beginPath();g.moveTo(0,-26);g.quadraticCurveTo(34,-80,0,-128);g.quadraticCurveTo(-34,-80,0,-26);g.stroke();g.restore();}g.beginPath();g.arc(c,c,18,0,7);g.stroke();
   [[1,1],[1,-1],[-1,1],[-1,-1]].forEach(function(d){g.beginPath();g.arc(c+d[0]*166,c+d[1]*166,14,0,7);g.stroke();});},{a:[88,80,80],b:[20,17,19],r:.26,k:2.8,vein:.5,f:1,dirt:1.2});
  Tx.stone=surface(512,512,null,{a:[240,230,212],b:[128,110,86],r:.5,k:3.4,vein:.6,f:1,g:1.3});
  // carved band of the frame: a small running key between two lines
  Tx.key=surface(1024,128,function(g,w,h){g.strokeStyle='#5e5e5e';g.lineWidth=5;g.beginPath();g.moveTo(0,12);g.lineTo(w,12);g.moveTo(0,h-12);g.lineTo(w,h-12);g.stroke();g.lineWidth=7;var n=11,u=w/n,a=32,b=h-32,l=(b-a)/3;for(var i=-1;i<=n;i++){var x=i*u;g.beginPath();g.moveTo(x,b);g.lineTo(x,a);g.lineTo(x+u*.74,a);g.lineTo(x+u*.74,b-l);g.lineTo(x+u*.3,b-l);g.lineTo(x+u*.3,a+l);g.lineTo(x+u*.5,a+l);g.stroke();g.beginPath();g.moveTo(x-3,b);g.lineTo(x+u,b);g.stroke();}},{a:[202,176,134],b:[74,54,34],r:.26,k:3,vein:.4,f:2,dirt:1});
  Tx.floor=surface(1024,1024,function(g,w){g.fillStyle='#bdbdbd';g.fillRect(0,0,w,w);g.strokeStyle='#4a4a4a';g.lineWidth=7;var y=0,k=0,rows=[150,120,170,130,160,140,154];rows.forEach(function(h){g.beginPath();g.moveTo(0,y);g.lineTo(w,y);g.stroke();var x=(k*137)%190,j=0;while(x<w){g.fillStyle='rgba('+((k*7+j*5)%3?'255,255,255':'0,0,0')+','+(.03+((k*3+j*7)%5)*.03)+')';var L=170+((k*53+j*89)%130);g.fillRect(x+4,y+4,L-8,h-8);g.beginPath();g.moveTo(x,y);g.lineTo(x,y+h);g.stroke();x+=L;j++;}y+=h;k++;});},{a:[98,83,77],b:[20,16,17],r:.36,k:3.2,vein:.5,f:2,dirt:1});
  // the round dais: rings of wedge stones
  Tx.dais=surface(1024,1024,function(g,w){var c=w/2,R0=[512,466,412,330];g.strokeStyle='#4c4c4c';g.lineWidth=6;R0.forEach(function(r,k){g.beginPath();g.arc(c,c,r-3,0,7);g.stroke();var n=[56,1,34,26][k],i;if(n>1)for(i=0;i<n;i++){var a=(i+k*.3)/n*PI*2,b=(R0[k+1]||230);g.fillStyle='rgba('+((i*7+k)%3?'255,255,255':'0,0,0')+','+(.02+(i*5%4)*.035)+')';g.beginPath();g.arc(c,c,r-6,a,a+PI*2/n);g.arc(c,c,b+3,a+PI*2/n,a,true);g.fill();g.beginPath();g.moveTo(c+cos(a)*r,c+sin(a)*r);g.lineTo(c+cos(a)*b,c+sin(a)*b);g.stroke();}});},{a:[172,148,114],b:[46,34,25],r:.4,k:3.2,vein:.6,f:2,dirt:1});
 })();
 var std=function(o){return new X.MeshStandardMaterial(o);};
 // one material for all figures: metal and roughness come with each point
 var figMat=std({normalMap:Tx.stone.n,map:Tx.stone.c,vertexColors:true,metalness:1,roughness:1});figMat.normalScale.set(1.25,1.25);
 figMat.onBeforeCompile=function(s){s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nattribute float mt;varying float vMt;').replace('#include <begin_vertex>','#include <begin_vertex>\nvMt=mt;');
  s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying float vMt;').replace('#include <map_fragment>','vec3 tx=texture2D(map,vMapUv).rgb;diffuseColor.rgb*=mix(min(tx*1.75-.06,vec3(1.15)),vec3(1.),smoothstep(.02,.3,vMt));').replace('#include <roughnessmap_fragment>','float roughnessFactor=mix(.86,vMt>.93?.24:.36,smoothstep(.1,.8,vMt));').replace('#include <metalnessmap_fragment>','float metalnessFactor=vMt;').replace('#include <emissivemap_fragment>','totalEmissiveRadiance+=diffuseColor.rgb*vec3(.3,.22,.12)*smoothstep(.93,1.,vMt);');};
 var matStone=std({map:Tx.stone.c,normalMap:Tx.stone.n,roughness:.86,color:'#d6c09a'}),matDais=std({map:Tx.dais.c,normalMap:Tx.dais.n,roughness:.8,color:'#a89a8c'}),matBr=std({color:'#c08a45',metalness:1,roughness:.34,normalMap:Tx.stone.n}),matKey=std({map:Tx.key.c,normalMap:Tx.key.n,roughness:.84});matBr.normalScale.set(.4,.4);

 /* board: rows run from the camera (stone home) to the back */
 var bx=function(s){return CKR.C[s]-3.5;},bz=function(s){return 3.5-CKR.R[s];};
 function boxUV(g,k){g=g.index?g.toNonIndexed():g;var P=g.attributes.position,N=g.attributes.normal,U=new Float32Array(P.count*2);for(var i=0;i<P.count;i+=3){var a=0,b=0,c=0,j;for(j=0;j<3;j++){a+=abs(N.getX(i+j));b+=abs(N.getY(i+j));c+=abs(N.getZ(i+j));}for(j=0;j<3;j++){var x=P.getX(i+j),y=P.getY(i+j),z=P.getZ(i+j);U[(i+j)*2]=(a>=b&&a>=c?z:x)*k;U[(i+j)*2+1]=(b>=a&&b>=c?z:y)*k;}}g.setAttribute('uv',new X.BufferAttribute(U,2));return g;}
 function add(g,m,o){o=o||{};var e=new X.Mesh(g,m);if(o.p)e.position.set(o.p[0],o.p[1],o.p[2]);e.castShadow=!!o.cast;e.receiveShadow=o.rec!==false;(o.to||board).add(e);return e;}
 (function(){
  // a square tile with a worn, bevelled edge
  var h=.485,b=.03,v=[],u=[],quad=function(a,b2,c,d){[a,b2,c,a,c,d].forEach(function(p){v.push(p[0],p[1],p[2]);u.push(p[0]+.5,p[2]+.5);});},t=h-b,A=[[-t,0,t],[t,0,t],[t,0,-t],[-t,0,-t]],B=[[-h,-b,h],[h,-b,h],[h,-b,-h],[-h,-b,-h]],D=B.map(function(p){return[p[0],-.14,p[2]];});quad(A[0],A[1],A[2],A[3]);for(var i=0;i<4;i++){var j=(i+1)%4;quad(B[i],B[j],A[j],A[i]);quad(D[i],D[j],B[j],B[i]);}
  var tile=new X.BufferGeometry();tile.setAttribute('position',new X.Float32BufferAttribute(v,3));tile.setAttribute('uv',new X.Float32BufferAttribute(u,2));tile.computeVertexNormals();
  [0,1].forEach(function(k){var T=k?Tx.dark:Tx.light,m=std({map:T.c,normalMap:T.n,roughness:k?.5:.72,metalness:0});m.normalScale.set(.9,.9);var im=new X.InstancedMesh(tile,m,32),n=0,M=new X.Matrix4(),c=new X.Color();for(var r=0;r<8;r++)for(var q2=0;q2<8;q2++)if(((r+q2)%2===0)===!!k){var s=(r*31+q2*17)%7/7;M.makeRotationY(((r*3+q2*5)%4)*PI/2);M.setPosition(q2-3.5,(s-.5)*.012,3.5-r);im.setMatrixAt(n,M);c.setScalar(.88+s*.2);im.setColorAt(n++,c);}im.receiveShadow=true;board.add(im);});
  add(new X.BoxGeometry(8.1,.1,8.1),std({color:'#191310',roughness:1}),{p:[0,-.12,0]});
  // frame with cut corners, made by turning a profile with four sides
  var fr=function(pts,m,k){var g=new X.LatheGeometry(pts.map(function(p){return new X.Vector2(p[0]*Math.SQRT2,p[1]);}),4,PI/4).toNonIndexed();g.computeVertexNormals();return add(boxUV(g,k||.33),m,{cast:true});};
  fr([[5.02,-.42],[5.02,-.3],[4.96,-.25],[4.96,-.02],[4.92,.03],[4.82,.045],[4.8,.02]],matStone);fr([[4.2,.02],[4.17,.045],[4.06,.045],[4.02,.01],[4.01,-.14]],matStone);
  fr([[4.965,-.19],[4.985,-.185],[4.985,-.12],[4.965,-.115]],matBr,1);fr([[4.135,.044],[4.125,.056],[4.085,.056],[4.075,.044]],matBr,1);
  for(i=0;i<4;i++){var a=4.8,c=4.2,g=new X.BufferGeometry(),L=a*2;g.setAttribute('position',new X.Float32BufferAttribute([-a,.018,a,a,.018,a,c,.018,c,-a,.018,a,c,.018,c,-c,.018,c],3));g.setAttribute('normal',new X.Float32BufferAttribute([0,1,0,0,1,0,0,1,0,0,1,0,0,1,0,0,1,0],3));g.setAttribute('uv',new X.Float32BufferAttribute([-1.5,0,1.5,0,1.5*c/a,1,-1.5,0,1.5*c/a,1,-1.5*c/a,1],2));g.rotateY(i*PI/2);add(g,matKey);
   var bo=new X.LatheGeometry([[.25,.0],[.25,.04],[.23,.06],[.2,.08],[.15,.09],[.13,.13],[.07,.165],[.0001,.17]].map(function(p){return new X.Vector2(p[0],p[1]);}),28);add(bo,matBr,{p:[i<2?-4.5:4.5,.02,i%2?-4.5:4.5],cast:true});}
  // round dais that turns with the board
  var dg=new X.LatheGeometry([[7.45,-.95],[7.45,-.75],[7.36,-.7],[7.36,-.64],[7.1,-.62],[7.06,-.6],[7.06,-.46],[6.98,-.42],[.01,-.42]].map(function(p){return new X.Vector2(p[0],p[1]);}),90);(function(){var P=dg.attributes.position,U=dg.attributes.uv,i,k;for(i=0;i<U.count;i++){k=.5/7.46*(1+(P.getY(i)<-.44?.004:0));U.setXY(i,.5+P.getX(i)*k,.5+P.getZ(i)*k);}})();add(dg,matDais,{cast:true});
  add(new X.LatheGeometry([[6.75,-.42],[6.74,-.405],[6.62,-.405],[6.61,-.42]].map(function(p){return new X.Vector2(p[0],p[1]);}),90),matBr);
  add(new X.LatheGeometry([[7.365,-.69],[7.39,-.68],[7.39,-.66],[7.365,-.65]].map(function(p){return new X.Vector2(p[0],p[1]);}),90),matBr);
 })();
 (function(){var g=new X.PlaneGeometry(64,40);g.rotateX(-PI/2);var U=g.attributes.uv;for(var i=0;i<U.count;i++)U.setXY(i,U.getX(i)*11,U.getY(i)*7);add(g,std({map:Tx.floor.c,normalMap:Tx.floor.n,roughness:.74}),{to:world,p:[0,-.95,5.2]});})();
 // painted arcade
 var wall;(function(){var g=new X.PlaneGeometry(52.4,7.6),U=g.attributes.uv,lo=1-556/1088;for(var i=0;i<U.count;i++)U.setXY(i,U.getX(i)*2-.5,lo+U.getY(i)*(1-lo));var m=new X.MeshBasicMaterial({color:'#1a1218',fog:false});wall=add(g,m,{to:world,p:[0,2.85,-10.4],rec:false});
  new X.TextureLoader().load(opt.pic,function(t){t.colorSpace=X.SRGBColorSpace;t.wrapS=1002;t.anisotropy=4;m.map=t;m.color.set('#d8cfd0');m.toneMapped=false;m.needsUpdate=true;kick();opt.onpic&&opt.onpic();});})();

 /* braziers with living fire */
 var flames=[];[-1,1].forEach(function(s,i){var G=new X.Group();G.position.set(s*6.2,-.95,-7.7);world.add(G);fires[i].position.set(s*6.2,1.5,-7.3);
  var g=new X.LatheGeometry([[.5,0],[.5,.1],[.42,.14],[.2,.2],[.13,.34],[.12,.9],[.17,.98],[.12,1.06],[.2,1.14],[.52,1.34],[.62,1.5],[.62,1.58],[.54,1.56],[.4,1.42],[.01,1.36]].map(function(p){return new X.Vector2(p[0],p[1]);}),30);add(g,matBr,{to:G,cast:true});
  var f=new X.Mesh(new X.PlaneGeometry(1.35,2.1),new X.ShaderMaterial({transparent:true,depthWrite:false,blending:X.AdditiveBlending,uniforms:{t:{value:0},k:{value:i*7.3}},vertexShader:'varying vec2 u;void main(){u=uv;vec4 p=modelViewMatrix*vec4(0.,0.,0.,1.);p.xy+=position.xy;gl_Position=projectionMatrix*p;}',fragmentShader:'uniform float t,k;varying vec2 u;float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}void main(){vec2 p=u*2.-1.;float y=u.y;float q=n(vec2(p.x*2.2+k,y*3.-t*2.1))*.6+n(vec2(p.x*5.+k,y*6.-t*3.6))*.4;float x=p.x+(q-.5)*.75*y;float w=mix(.62,.06,pow(y,.8))*smoothstep(-.02,.12,y);float a=smoothstep(w,w*.25,abs(x))*smoothstep(1.,.3,y+q*.45);vec3 c=mix(vec3(1.,.24,.04),vec3(1.,.78,.36),smoothstep(.25,.95,a*(1.15-y)));gl_FragColor=vec4(c*a*1.25,1.);}'}));f.position.y=2.35;G.add(f);flames.push({f:f,g:G});});

 /* marks on the squares */
 var MT={};(function(){var tex=function(d){var t=new X.CanvasTexture(canvas(256,256,d));t.colorSpace=X.SRGBColorSpace;return t;},ring=function(col,r,w,gl){return function(g){g.strokeStyle=col;g.shadowColor=col;g.shadowBlur=gl;g.lineWidth=w;g.beginPath();g.arc(128,128,r,0,7);g.stroke();g.stroke();};};
  var mk=function(t,o){return new X.MeshBasicMaterial({map:t,transparent:true,depthWrite:false,opacity:o||1,toneMapped:false,fog:false});};
  MT.can=mk(tex(ring('#f0c56a',108,5,8)),.62);MT.sel=mk(tex(function(g){ring('#ffd984',110,11,22)(g);var a=g.createRadialGradient(128,128,40,128,128,108);a.addColorStop(0,'rgba(255,205,110,0)');a.addColorStop(1,'rgba(255,205,110,.55)');g.fillStyle=a;g.beginPath();g.arc(128,128,108,0,7);g.fill();}));
  MT.to=mk(tex(function(g){var a=g.createRadialGradient(128,128,0,128,128,64);a.addColorStop(0,'rgba(255,226,150,1)');a.addColorStop(.5,'rgba(246,190,84,.92)');a.addColorStop(1,'rgba(246,190,84,0)');g.fillStyle=a;g.fillRect(0,0,256,256);ring('#ffd984',84,8,16)(g);}));
  MT.hit=mk(tex(ring('#ff6a4d',112,12,22)));MT.last=mk(tex(function(g){var a=g.createRadialGradient(128,128,30,128,128,150);a.addColorStop(0,'rgba(255,214,140,.05)');a.addColorStop(1,'rgba(255,214,140,.6)');g.fillStyle=a;g.fillRect(8,8,240,240);}),.5);
  MT.hint=mk(tex(ring('#dff0ff',100,13,26)));MT.cur=mk(tex(function(g){g.strokeStyle='#ffffff';g.shadowColor='#000';g.shadowBlur=6;g.lineWidth=9;g.strokeRect(16,16,224,224);}));
  MT.foot=mk(tex(function(g){var a=g.createRadialGradient(128,128,58,128,128,128);a.addColorStop(0,'rgba(0,0,0,.78)');a.addColorStop(.55,'rgba(0,0,0,.4)');a.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=a;g.fillRect(0,0,256,256);}));
 })();
 var flat=new X.PlaneGeometry(1,1);flat.rotateX(-PI/2);var pool=[],LV={last:.013,can:.016,hit:.018,sel:.02,to:.022,hint:.024,cur:.026},SC={hit:1.02,to:.92,last:.96,cur:.98,hint:1,sel:1,can:1};
 self.marks=function(o){var n=0;for(var k in LV)(o[k]||[]).forEach(function(s){var m=pool[n];if(!m){m=pool[n]=new X.Mesh(flat,MT.can);m.renderOrder=2;board.add(m);}m.material=MT[k];m.userData.k=k;m.userData.b=SC[k];m.scale.setScalar(SC[k]);m.position.set(bx(s),LV[k],bz(s));m.visible=true;n++;});for(;n<pool.length;n++)pool[n].visible=false;kick();};

 /* dust, sparks and stone chips */
 var MAX=520,pp=new Float32Array(MAX*3),pc=new Float32Array(MAX*4),pz=new Float32Array(MAX),pv=[],pg=new X.BufferGeometry(),pn=0;[['position',pp,3],['pc',pc,4],['pz',pz,1]].forEach(function(a){var b=new X.BufferAttribute(a[1],a[2]);b.usage=X.DynamicDrawUsage;pg.setAttribute(a[0],b);});
 for(var i0=0;i0<MAX;i0++)pv.push({l:0});
 var pm=new X.ShaderMaterial({transparent:true,depthWrite:false,blending:X.CustomBlending,blendSrc:X.OneFactor,blendDst:X.OneMinusSrcAlphaFactor,uniforms:{h:{value:800}},vertexShader:'attribute vec4 pc;attribute float pz;varying vec4 c;uniform float h;void main(){c=pc;vec4 p=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*p;gl_PointSize=pz*h/-p.z;}',fragmentShader:'varying vec4 c;void main(){float d=length(gl_PointCoord-.5)*2.;float a=smoothstep(1.,0.,d);a*=a;gl_FragColor=vec4(c.rgb*a,c.a*a);}'}),pts=new X.Points(pg,pm);pts.frustumCulled=false;pts.renderOrder=5;world.add(pts);
 // kind 0 dust, 1 spark, 2 slow gold mote
 function emit(p,n,kind,o){o=o||{};n=Math.ceil(n*q.pt);for(var i=0;i<n;i++){var e=pv[pn];pn=(pn+1)%MAX;var a=Math.random()*PI*2,r=Math.random(),sp=o.v||1;e.k=kind;e.x=p.x+cos(a)*r*(o.r||.25);e.z=p.z+sin(a)*r*(o.r||.25);e.y=p.y+(o.h||.1)*Math.random();
   if(kind===0){e.vx=cos(a)*(.3+r)*sp;e.vz=sin(a)*(.3+r)*sp;e.vy=(.15+Math.random()*.5)*sp;e.s=.18+Math.random()*.32;e.l=e.L=.6+Math.random()*.7;e.a=(o.a||.4);}
   else if(kind===1){e.vx=cos(a)*(.6+r*2.6)*sp;e.vz=sin(a)*(.6+r*2.6)*sp;e.vy=(1.2+Math.random()*3)*sp;e.s=.035+Math.random()*.045;e.l=e.L=.35+Math.random()*.6;e.a=0;}
   else{e.vx=cos(a)*.12;e.vz=sin(a)*.12;e.vy=.5+Math.random()*.9;e.s=.05+Math.random()*.05;e.l=e.L=.8+Math.random()*.9;e.a=0;}}kick();}
 function stepP(dt){var on=false;for(var i=0;i<MAX;i++){var e=pv[i];if(e.l<=0){pz[i]=0;continue;}on=true;e.l-=dt;var t=max(0,e.l/e.L);e.x+=e.vx*dt;e.y+=e.vy*dt;e.z+=e.vz*dt;if(e.k===1){e.vy-=7*dt;if(e.y<.02){e.y=.02;e.vy*=-.35;}}else if(e.k===0){e.vx*=1-2.4*dt;e.vz*=1-2.4*dt;e.vy*=1-1.6*dt;}
   pp[i*3]=e.x;pp[i*3+1]=e.y;pp[i*3+2]=e.z;if(e.k===0){var f=t*t*e.a;pz[i]=e.s*(2-t);pc[i*4]=.62*f;pc[i*4+1]=.5*f;pc[i*4+2]=.38*f;pc[i*4+3]=f;}else{pz[i]=e.s;pc[i*4]=2.2*t;pc[i*4+1]=1.25*t*t;pc[i*4+2]=.42*t*t;pc[i*4+3]=0;}}
  pg.attributes.position.needsUpdate=pg.attributes.pc.needsUpdate=pg.attributes.pz.needsUpdate=true;return on;}
 var chipM={},chips=[];[['1',std({color:'#d2bd96',roughness:.9,map:Tx.stone.c})],['-1',std({color:'#b27a3a',metalness:.85,roughness:.38})]].forEach(function(a){var m=new X.InstancedMesh(new X.IcosahedronGeometry(1,0),a[1],48);m.castShadow=true;m.frustumCulled=false;m.visible=false;world.add(m);chipM[a[0]]=m;});
 function burst(p,side){var n=Math.round(30*q.pt)+6,l=[];for(var i=0;i<n;i++){var a=Math.random()*PI*2,v=.5+Math.random()*2.2;l.push({x:p.x+cos(a)*.12,y:.15+Math.random()*.8,z:p.z+sin(a)*.12,vx:cos(a)*v,vy:1+Math.random()*2.8,vz:sin(a)*v,s:.025+Math.random()*.075,r:Math.random()*6,w:(Math.random()-.5)*16,q:Math.random()});}chips.push({m:chipM[side],l:l,t:0});chipM[side].visible=true;}
 var tM=new X.Matrix4(),tQ=new X.Quaternion(),tE=new X.Euler(),tV=new X.Vector3(),tS=new X.Vector3();
 function stepC(dt){for(var i=chips.length-1;i>=0;i--){var c=chips[i];c.t+=dt;var last=true;for(var j=i+1;j<chips.length;j++)if(chips[j].m===c.m)last=false;for(j=0;j<c.l.length;j++){var e=c.l[j];e.vy-=9*dt;e.x+=e.vx*dt;e.y+=e.vy*dt;e.z+=e.vz*dt;e.r+=e.w*dt;if(e.y<e.s*.6){e.y=e.s*.6;e.vy*=-.32;e.vx*=.6;e.vz*=.6;e.w*=.5;}if(last){var s=e.s*(1-ss(.9,1.5,c.t));tM.compose(tV.set(e.x,e.y,e.z),tQ.setFromEuler(tE.set(e.r,e.r*.7,e.q*6)),tS.set(s,s*(.6+e.q*.5),s));c.m.setMatrixAt(j,tM);}}
   if(last){c.m.count=c.l.length;c.m.instanceMatrix.needsUpdate=true;}if(c.t>1.5){chips.splice(i,1);if(last)c.m.visible=false;}}return chips.length>0;}

 /* clock and moves in time */
 self.speed=1;
 function run(d,f,ease){return new Promise(function(ok){if(low&&d>.05)d=min(d,.18);tw.push({t:0,d:max(.001,d),f:f,e:ease,ok:ok});kick();});}
 var wait=function(d){return run(d,function(){});};
 function stepT(dt){for(var i=0;i<tw.length;i++){var a=tw[i];a.t+=dt;var k=min(1,a.t/a.d);a.f(a.e?a.e(k):k,k);if(k>=1){tw.splice(i--,1);a.ok();}}return tw.length>0;}

 /* figures on the board */
 function figures(){for(var k in geo)geo[k].dispose();geo={'1':stoneGuard(q.seg,0),'2':stoneGuard(q.seg,1),'-1':bronzeGuard(q.seg,0),'-2':bronzeGuard(q.seg,1)};for(k in pieces)pieces[k].children[0].geometry=geo[pieces[k].userData.p];}
 // near figures show their side and shield, far figures look at the player
 var turned=0,pose=function(p){return p>0?(turned?.35-PI:1.95):(turned?.55:.35);};
 function make(p,s){var g=new X.Group(),m=new X.Mesh(geo[p],figMat),f=new X.Mesh(flat,MT.foot);m.castShadow=true;m.receiveShadow=true;f.position.y=.009;f.scale.setScalar(1.12);f.renderOrder=1;var j=((s*37)%11/11-.5)*.16;m.userData.j=j;m.rotation.y=m.userData.y=pose(p)+j;g.add(m,f);g.userData.p=p;g.position.set(bx(s),0,bz(s));board.add(g);return g;}
 self.sync=function(b){for(var s in pieces){board.remove(pieces[s]);}pieces={};b.forEach(function(p,i){if(p)pieces[i]=make(p,i);});kick();};
 var wp=function(o){return o.getWorldPosition(new X.Vector3());},home=function(v){return world.worldToLocal(v);};
 // steps: the figure rocks from side to side and kicks a little dust at every step
 self.walk=function(a,b){var g=pieces[a],m=g.children[0],x0=g.position.x,z0=g.position.z,x1=bx(b),z1=bz(b),L=Math.hypot(x1-x0,z1-z0),n=max(2,Math.round(L*1.6)),last=0;delete pieces[a];pieces[b]=g;
  var turn=Math.atan2(x1-x0,z1-z0),y0=m.userData.y,dy=((turn-y0+PI*3)%(PI*2)+PI*2)%(PI*2)-PI;
  return run(.34+L*.26,function(t,k){var w=k*n,f=w-Math.floor(w);g.position.x=mix(x0,x1,t);g.position.z=mix(z0,z1,t);g.position.y=sin(f*PI)*.055*(k<1?1:0);m.rotation.z=sin(w*PI)*.075*(1-ss(.85,1,k));m.rotation.x=.07*ss(0,.2,k)*ss(1,.8,k);m.rotation.y=y0+dy*.45*ss(0,.25,k)*ss(1,.7,k);if(Math.floor(w)>last&&k<1.01){last=Math.floor(w);emit(home(wp(g)),5,0,{a:.22,v:.5,r:.3});opt.sound&&opt.sound('step',g.userData.p);}},function(t){return t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2;}).then(function(){m.rotation.set(0,y0,0);g.position.y=0;});};
 self.jump=function(a,b,v){var g=pieces[a],m=g.children[0],o=pieces[v],om=o.children[0],x0=g.position.x,z0=g.position.z,x1=bx(b),z1=bz(b),L=Math.hypot(x1-x0,z1-z0),done=false,y0=m.userData.y;delete pieces[a];delete pieces[v];pieces[b]=g;
  var dv=Math.hypot(bx(v)-x0,bz(v)-z0)/L,dx=(x1-x0)/L,dz=(z1-z0)/L;look(home(wp(o)),1);
  return run(.16,function(t){m.scale.set(1+t*.07,1-t*.12,1+t*.07);m.rotation.x=-t*.08;},out).then(function(){opt.sound&&opt.sound('leap');emit(home(wp(g)),8,0,{a:.3,v:.7});
   return run(.5+L*.05,function(k){g.position.set(mix(x0,x1,k),sin(k*PI)*(1.25+L*.06),mix(z0,z1,k));m.scale.set(1,1+.08*sin(k*PI),1);m.rotation.x=mix(-.2,.3,k)*sin(k*PI);g.children[1].material=MT.foot;g.children[1].position.y=.009-g.position.y;
    if(!done&&k>=dv){done=true;var p=home(wp(o));burst(p,o.userData.p>0?'1':'-1');emit(p.clone().setY(.4),26,0,{a:.5,v:1.1,h:.7});emit(p.clone().setY(.6),o.userData.p<0?44:20,1,{v:1});opt.sound&&opt.sound('break',o.userData.p);shake=.16;
     run(.42,function(t){om.scale.set(1-t*.5,1-t*.9,1-t*.5);o.position.set(bx(v)+dx*t*.25,-t*.1,bz(v)+dz*t*.25);om.rotation.x=t*.5;o.children[1].scale.setScalar(1.12*(1-t));}).then(function(){board.remove(o);});}});
  }).then(function(){g.position.y=0;g.children[1].position.y=.009;emit(home(wp(g)),14,0,{a:.42,v:1,r:.36});opt.sound&&opt.sound('land',g.userData.p);shake=max(shake,.07);return run(.2,function(t){var s=sin(t*PI);m.scale.set(1+s*.08,1-s*.13,1+s*.08);m.rotation.set(0,y0,0);});}).then(function(){m.scale.set(1,1,1);});};
 self.crown=function(s){var g=pieces[s],p=g.userData.p*2,m=g.children[0],at=home(wp(g)),beam=new X.Mesh(new X.CylinderGeometry(.42,.5,5,28,1,true),new X.ShaderMaterial({transparent:true,depthWrite:false,side:X.DoubleSide,blending:X.AdditiveBlending,uniforms:{o:{value:0}},vertexShader:'varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'uniform float o;varying vec2 u;void main(){float a=pow(1.-u.y,1.6)*o*(.75+.25*sin(u.x*50.));gl_FragColor=vec4(vec3(1.,.72,.32)*a,1.);}'}));beam.position.set(g.position.x,2.5,g.position.z);board.add(beam);opt.sound&&opt.sound('crown');look(at,1);
  return run(.5,function(t){beam.material.uniforms.o.value=t*.8;m.scale.set(1-t*.2,1+t*.12,1-t*.2);m.rotation.y=m.userData.y+t*PI;},io).then(function(){g.userData.p=p;m.geometry=geo[p];emit(at.clone().setY(.2),46,2,{h:1.2,r:.5});emit(at.clone().setY(1.1),24,1,{v:.7});return run(.75,function(t){beam.material.uniforms.o.value=(1-t)*.8;var s=mix(.8,1,t);m.scale.set(s,mix(1.12,1,t),s);m.rotation.y=m.userData.y+PI+t*PI;},out);}).then(function(){m.rotation.y=m.userData.y;board.remove(beam);beam.geometry.dispose();beam.material.dispose();});};
 self.nudge=function(s){var g=pieces[s];if(!g)return;var m=g.children[0];run(.32,function(t){m.rotation.z=sin(t*PI*4)*.06*(1-t);});};
 self.lift=function(s){for(var k in pieces){(function(g,on){var y=g.children[0].position.y,to=on?.07:0;if(abs(y-to)>.001)run(.16,function(t){g.children[0].position.y=mix(y,to,t);},out);})(pieces[k],+k===s);}};

 /* camera: always frames the whole board between the panels, whatever the screen */
 var view={yaw:0,yawTo:0,tilt:0,zoom:1,lx:0,lz:0,lw:0,in:0,orbit:0},shake=0,base={d:20,p:.8,ox:0,oy:0};
 function place(){var port=W/H<.8,p=cl((port?.84:.565)+view.tilt,.3,1.35);cam.fov=port?38:38;cam.clearViewOffset();cam.aspect=W/H;cam.updateProjectionMatrix();
  var cor=[],a,b;for(a=-1;a<2;a+=2)for(b=-1;b<2;b+=2){cor.push([a*(port?4.45:4.95),0,b*4.95]);cor.push([a*3.9,1.35,b*3.9]);}
  var w=max(60,W-ins.l-ins.r),h=max(60,H-ins.t-ins.b),lo=6,hi=70,bb;
  for(var i=0;i<22;i++){var d=(lo+hi)/2;cam.position.set(0,sin(p)*d,cos(p)*d);cam.lookAt(0,0,0);cam.updateMatrixWorld();bb=[9,-9,9,-9];cor.forEach(function(c){tV.set(c[0],c[1],c[2]).project(cam);bb[0]=min(bb[0],tV.x);bb[1]=max(bb[1],tV.x);bb[2]=min(bb[2],tV.y);bb[3]=max(bb[3],tV.y);});if((bb[1]-bb[0])/2*W>w||(bb[3]-bb[2])/2*H>h)lo=d;else hi=d;}
  base={d:hi/view.zoom,p:p,ox:(bb[0]+bb[1])/4*W-(ins.l-ins.r)/2,oy:-(bb[2]+bb[3])/4*H-(ins.t-ins.b)/2};
  scene.fog.near=base.d+4;scene.fog.far=base.d+27;
  var fx=port?4.4:5.3;flames.forEach(function(f,i){f.g.position.x=(i?1:-1)*fx;fires[i].position.x=(i?1:-1)*fx;});}
 function look(p,k){if(low)return;view.lx=p.x*.13;view.lz=p.z*.1;view.lt=clock;view.lk=k;}
 function aim(dt,t){var k=1-Math.exp(-dt*4);view.yaw+=(view.yawTo-view.yaw)*(1-Math.exp(-dt*6));if(abs(view.yawTo-view.yaw)<.0004)view.yaw=view.yawTo;board.rotation.y=view.yaw;
  var on=view.lk&&t-view.lt<1.1?1:0;view.lw+=(on-view.lw)*k;var i=view.in,p=mix(base.p,.2,i),d=base.d*mix(1,.62,i)*(1-view.lw*.09),yw=i*.75+view.orbit;
  cam.position.set(sin(yw)*cos(p)*d+view.lx*view.lw,sin(p)*d+i*.4,cos(yw)*cos(p)*d+view.lz*view.lw);if(shake>.002){cam.position.x+=(Math.random()-.5)*shake*.5;cam.position.y+=(Math.random()-.5)*shake*.5;shake*=Math.exp(-dt*9);}else shake=0;
  cam.lookAt(view.lx*view.lw,i*.8,view.lz*view.lw);cam.setViewOffset(W,H,base.ox*(1-i),base.oy*(1-i),W,H);
  return view.lw>.004||shake||view.yaw!==view.yawTo;}
 self.intro=function(){if(low||opt.still)return Promise.resolve();view.in=1;return run(2.3,function(t){view.in=1-t;},io);};
 self.finale=function(){if(low)return;emit(new X.Vector3(0,.5,0),70,2,{r:4,h:2});run(16,function(t){view.orbit=sin(t*PI*2)*.35;});};
 self.flip=function(on,fast){var a=on?PI:0,n=Math.round((view.yawTo-a)/(PI*2))*PI*2+a;view.yawTo=n;if(fast)view.yaw=n;if(turned!==(on?1:0)){turned=on?1:0;for(var k in pieces)(function(m,p){var y=m.rotation.y,t=pose(p)+m.userData.j;m.userData.y=t;if(fast)m.rotation.y=t;else run(.7,function(v){m.rotation.y=mix(y,t,v);},io);})(pieces[k].children[0],pieces[k].userData.p);}kick();};
 self.turn=function(){view.yawTo=Math.round(view.yawTo/(PI/2))*PI/2+PI/2;kick();};
 self.drag=function(dx,dy){view.yawTo+=dx*.008;view.yaw=view.yawTo;view.tilt=cl(view.tilt+dy*.004,-.34,.5);place();kick();};
 self.zoom=function(k){view.zoom=cl(view.zoom*k,.8,1.9);place();kick();};
 self.reset=function(on){view.tilt=0;view.zoom=1;view.orbit=0;place();self.flip(on);};
 self.insets=function(o){ins=o;place();kick();};
 self.size=function(){W=max(1,host.clientWidth);H=max(1,host.clientHeight);R.setPixelRatio(min(q.dpr,window.devicePixelRatio||1));R.setSize(W,H);pm.uniforms.h.value=H*R.getPixelRatio()*1.9;place();kick();};
 // which square was touched. targets win over figures, then the nearest figure that may be chosen, then the bare square
 var ray=new X.Raycaster();
 self.pick=function(px,py,targets,own){ray.setFromCamera(new X.Vector2(px/W*2-1,1-py/H*2),cam);var o=board.worldToLocal(ray.ray.origin.clone()),e=board.worldToLocal(ray.ray.origin.clone().add(ray.ray.direction)).sub(o).normalize(),t=-o.y/e.y,x=o.x+e.x*t,z=o.z+e.z*t,s=CKR.sq(Math.floor(4-z),Math.floor(x+4));if(targets.indexOf(s)>=0)return s;
  var best=-1,bd=1e9;for(var k in pieces){var P=pieces[k].position;for(var y=.1;y<1.2;y+=.18){t=(y-o.y)/e.y;var dx=o.x+e.x*t-P.x,dz=o.z+e.z*t-P.z,d=dx*dx+dz*dz;if(d<.15){var w=t-(own.indexOf(+k)>=0?100:0);if(w<bd){bd=w;best=+k;}}}}
  return best>=0?best:s;};
 self.where=function(s,y){tV.set(bx(s),y||0,bz(s));board.localToWorld(tV);tV.project(cam);return{x:(tV.x+1)/2*W,y:(1-tV.y)/2*H};};

 /* quality */
 self.quality=function(n,keep){var old=q;qn=n;q=Q[n];sun.castShadow=q.sh>0;if(q.sh){sun.shadow.mapSize.set(q.sh,q.sh);if(sun.shadow.map){sun.shadow.map.dispose();sun.shadow.map=null;}}if(old.seg!==q.seg||!geo['1'])figures();self.size();if(old!==q&&!keep&&opt.onquality)opt.onquality(n);};
 self.setAuto=function(a){auto=a;slow=0;cnt=0;};self.now=function(){return qn;};
 var clock=0,prev=0,rq=0,want=0,slow=0,cnt=0,lastDraw=0;
 function kick(){want=2;if(!rq&&!dead&&!opt.still)rq=requestAnimationFrame(tick);}
 function frame(dt){dt*=self.speed;clock+=dt;var a=stepT(dt),b=stepP(min(dt,.05)),c=stepC(min(dt,.05)),d=aim(min(dt,.1),clock),t=clock;
  flames.forEach(function(f,i){f.f.material.uniforms.t.value=t;fires[i].intensity=24+4*sin(t*9+i*2)+3*sin(t*23+i);});
  var pu=low?1:.5+.5*sin(t*4.2);MT.to.opacity=.72+.28*pu;MT.hit.opacity=.6+.4*pu;MT.hint.opacity=.55+.45*pu;
  return a||b||c||d;}
 function tick(now){rq=0;if(dead)return;var raw=prev?(now-prev)/1000:.016;var busy=tw.length||chips.length||view.lw>.004||shake||view.yaw!==view.yawTo;
  if(!busy&&want<=0&&q.fps&&now-lastDraw<1000/q.fps-4){rq=requestAnimationFrame(tick);return;}
  prev=now;lastDraw=now;var on=frame(min(raw,.25));R.render(scene,cam);if(want>0)want--;
  if(auto&&busy&&raw<1){cnt++;slow+=raw;if(cnt>=40){var av=slow/cnt;cnt=0;slow=0;if(av>.034&&qn!=='low'){self.quality(qn==='high'?'mid':'low');}}}else if(!busy){cnt=0;slow=0;}
  if(on||want>0||q.fps&&!low)rq=requestAnimationFrame(tick);else prev=0;}
 self.kick=kick;
 // used by the tests: moves time by hand and draws one picture
 self.shot=function(dt){frame(dt||.001);R.render(scene,cam);};self.advance=function(dt){frame(dt);};
 self.info=function(){return{tris:R.info.render.triangles,calls:R.info.render.calls,q:qn,left:Object.keys(pieces).length,fig:[1,2,-1,-2].map(function(k){return geo[k].attributes.position.count/3;})};};
 self.stop=function(){if(rq)cancelAnimationFrame(rq);rq=0;opt.still=true;};self.go=function(){opt.still=false;prev=0;kick();};
 self.cam=cam;self.r=R;self.scene=scene;self.view=view;self.place=place;
 self.free=function(){dead=true;if(rq)cancelAnimationFrame(rq);R.dispose();R.domElement.remove();};
 self.quality(qn,true);
 return self;};
})();
