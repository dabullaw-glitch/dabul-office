// קרב דמקה: the 3D courtyard. Everything here is built by code, only the arcade behind the board is a painting.
// window.CKScene(host,{pic,quality,fig,still}) -> object used by checkers.js. Needs checkers-three.js, checkers-rules.js and checkers-figures.js
(function(){
'use strict';
var PI=Math.PI,sin=Math.sin,cos=Math.cos,abs=Math.abs,max=Math.max,min=Math.min;
var cl=function(x,a,b){return x<a?a:x>b?b:x;},mix=function(a,b,t){return a+(b-a)*t;},ss=function(a,b,x){x=cl((x-a)/(b-a),0,1);return x*x*(3-2*x);};
var io=function(t){return t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;},out=function(t){return 1-Math.pow(1-t,3);};
var Q={high:{dpr:2,sh:2048,lod:0,aa:true,pt:1,fps:30},mid:{dpr:1.75,sh:1024,lod:1,aa:true,pt:.7,fps:24},low:{dpr:1,sh:0,lod:1,aa:false,pt:.4,fps:15}};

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
var TX=1;
function surface(w0,h0,draw,o){var w=w0*TX,h=h0*TX,c=canvas(w,h,function(g){g.scale(TX,TX);g.fillStyle='#c0c0c0';g.fillRect(0,0,w0,h0);if(draw)draw(g,w0,h0);}),H=heightOf(c),A=new Float32Array(H.length),f=o.f||6;
 var ar=h/w,F=o.f||1;for(var y=0;y<h;y++)for(var x=0;x<w;x++){var i=y*w+x,u=x/w,v=y/w,n=grain(u,v,F,1),m=grain(u+.11,v+.31,F,0),m2=grain(u+.5,v+.2,F*2,0),pit=ss(.6,.72,m2)*.6,vein=ss(.022,0,abs(grain(u+.3,v+.7,F,1)-.5))*(o.vein||0);A[i]=H[i];H[i]=H[i]+(n-.5)*(o.r||.35)+(m-.5)*.34*(o.g||1)+(m2-.5)*.2*(o.g||1)-pit*.22-vein*.3;A[i]=cl((A[i]-.75)*(o.dirt||1)+.75+(H[i]-A[i])*.9,0,1.25);}
 var a=o.a,b=o.b;return{n:normalTex(H,w,h,o.k||3),c:colorTex(w,h,function(u,v,i){var t=cl(A[i]*1.05-.05,0,1),n=grain(u+.5,v*ar+.4,F,1),s=.86+n*.3;return[mix(b[0],a[0],t)*s,mix(b[1],a[1],t)*s*(1+(n-.5)*.07),mix(b[2],a[2],t)*s*(1-(n-.5)*.12)];})};}

/* ---------- the scene ---------- */
window.CKScene=function(host,opt){
 var X=THREE,self={},R,scene=new X.Scene(),cam=new X.PerspectiveCamera(30,1,1,120),board=new X.Group(),world=new X.Group(),q=Q[opt.quality]||Q.mid,qn=opt.quality in Q?opt.quality:'mid',auto=!!opt.auto,pieces={},tw=[],W=1,H=1,ins={t:90,r:10,b:90,l:10},dead=false,low=!!opt.calm;
 try{R=new X.WebGLRenderer({antialias:q.aa,alpha:false,powerPreference:'high-performance',failIfMajorPerformanceCaveat:false});}catch(e){return null;}
 if(!R.getContext())return null;
 R.toneMapping=X.ACESFilmicToneMapping;R.toneMappingExposure=1.02;R.shadowMap.enabled=true;R.shadowMap.type=X.PCFShadowMap;host.appendChild(R.domElement);
 R.domElement.addEventListener('webglcontextlost',function(e){e.preventDefault();dead=true;opt.onlost&&opt.onlost();});
 scene.background=new X.Color('#171019');scene.fog=new X.Fog('#1a1416',17,34);scene.add(world);world.add(board);

 // light around: dusk sky, low sun, torches. Used for reflections on bronze
 (function(){var s=new X.Scene(),dome=new X.Mesh(new X.SphereGeometry(20,32,20),new X.ShaderMaterial({side:X.BackSide,vertexShader:'varying vec3 p;void main(){p=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying vec3 p;void main(){float h=p.y;vec3 c=mix(vec3(.9,.42,.2),vec3(.3,.22,.38),smoothstep(0.,.5,h));c=mix(c,vec3(.12,.12,.24),smoothstep(.4,1.,h));vec2 d=normalize(p.xz);float s=max(0.,dot(d,normalize(vec2(.62,-.78))));c+=vec3(3.4,1.7,.7)*pow(s,14.)*smoothstep(.42,.05,abs(h-.12));c*=mix(.5,1.,smoothstep(-.9,.6,s-p.z*.3));float f=smoothstep(.02,-.12,h);c=mix(c,vec3(.07,.05,.045),f);gl_FragColor=vec4(c,1.);}'}));s.add(dome);
  [[-7,3.5,-6,9],[8,3.5,6,5],[-8,6,8,5]].forEach(function(l){var m=new X.Mesh(new X.SphereGeometry(1.1,10,8),new X.MeshBasicMaterial({color:new X.Color(l[3]*1.6,l[3]*.95,l[3]*.45)}));m.position.set(l[0],l[1],l[2]);s.add(m);});
  var g=new X.PMREMGenerator(R);scene.environment=g.fromScene(s,.03).texture;scene.environmentIntensity=.68;g.dispose();})();
 var sun=new X.DirectionalLight('#ffc48c',3.4);sun.position.set(7.5,10,-6.5);sun.castShadow=true;var sc=sun.shadow.camera;sc.left=-7.6;sc.right=7.6;sc.top=7.6;sc.bottom=-7.6;sc.near=2;sc.far=26;sun.shadow.bias=-.0006;sun.shadow.normalBias=.022;sun.shadow.radius=3.2;scene.add(sun);
 var fill=new X.DirectionalLight('#fff0de',2.5);fill.position.set(-5,6.5,11);scene.add(fill);scene.add(new X.HemisphereLight('#8794d6','#4a3a36',.8));
 var fires=[-1,1].map(function(s){var l=new X.PointLight('#ff8a3c',26,9,2);l.position.set(s*6,2.2,-5.6);scene.add(l);return l;});

 var Tx={};TX=opt.small||qn==='low'?.5:1;
 (function(){
  Tx.light=surface(512,512,function(g,w){g.strokeStyle='#8e8e8e';g.lineWidth=4;g.strokeRect(30,30,w-60,w-60);},{a:[186,178,166],b:[88,78,68],r:.3,k:2.6,vein:.7,f:1});
  Tx.dark=surface(512,512,function(g,w){var c=w/2;g.strokeStyle='#5c5c5c';g.lineWidth=8;g.strokeRect(38,38,w-76,w-76);g.lineWidth=4;g.strokeRect(56,56,w-112,w-112);g.lineWidth=6;g.beginPath();g.arc(c,c,150,0,7);g.stroke();g.lineWidth=4;g.beginPath();g.arc(c,c,136,0,7);g.stroke();
   for(var i=0;i<8;i++){g.save();g.translate(c,c);g.rotate(i*PI/4);g.beginPath();g.moveTo(0,-26);g.quadraticCurveTo(34,-80,0,-128);g.quadraticCurveTo(-34,-80,0,-26);g.stroke();g.restore();}g.beginPath();g.arc(c,c,18,0,7);g.stroke();
   [[1,1],[1,-1],[-1,1],[-1,-1]].forEach(function(d){g.beginPath();g.arc(c+d[0]*166,c+d[1]*166,14,0,7);g.stroke();});},{a:[66,64,74],b:[12,11,16],r:.26,k:2.8,vein:.5,f:1,dirt:1.2});
  Tx.stone=surface(512,512,null,{a:[240,230,212],b:[128,110,86],r:.5,k:3.4,vein:.6,f:1,g:1.3});
  // carved band of the frame: a small running key between two lines
  Tx.key=surface(1024,128,function(g,w,h){g.strokeStyle='#5e5e5e';g.lineWidth=5;g.beginPath();g.moveTo(0,12);g.lineTo(w,12);g.moveTo(0,h-12);g.lineTo(w,h-12);g.stroke();g.lineWidth=7;var n=11,u=w/n,a=32,b=h-32,l=(b-a)/3;for(var i=-1;i<=n;i++){var x=i*u;g.beginPath();g.moveTo(x,b);g.lineTo(x,a);g.lineTo(x+u*.74,a);g.lineTo(x+u*.74,b-l);g.lineTo(x+u*.3,b-l);g.lineTo(x+u*.3,a+l);g.lineTo(x+u*.5,a+l);g.stroke();g.beginPath();g.moveTo(x-3,b);g.lineTo(x+u,b);g.stroke();}},{a:[58,54,60],b:[134,96,54],r:.2,k:3,vein:.3,f:2,dirt:1});
  Tx.floor=surface(1024,1024,function(g,w){g.fillStyle='#bdbdbd';g.fillRect(0,0,w,w);g.strokeStyle='#4a4a4a';g.lineWidth=7;var y=0,k=0,rows=[150,120,170,130,160,140,154];rows.forEach(function(h){g.beginPath();g.moveTo(0,y);g.lineTo(w,y);g.stroke();var x=(k*137)%190,j=0;while(x<w){g.fillStyle='rgba('+((k*7+j*5)%3?'255,255,255':'0,0,0')+','+(.03+((k*3+j*7)%5)*.03)+')';var L=170+((k*53+j*89)%130);g.fillRect(x+4,y+4,L-8,h-8);g.beginPath();g.moveTo(x,y);g.lineTo(x,y+h);g.stroke();x+=L;j++;}y+=h;k++;});},{a:[74,74,92],b:[13,12,18],r:.36,k:3.2,vein:.5,f:2,dirt:1});
  // the round dais: rings of wedge stones
  Tx.dais=surface(1024,1024,function(g,w){var c=w/2,R0=[512,466,412,330];g.strokeStyle='#4c4c4c';g.lineWidth=6;R0.forEach(function(r,k){g.beginPath();g.arc(c,c,r-3,0,7);g.stroke();var n=[56,1,34,26][k],i;if(n>1)for(i=0;i<n;i++){var a=(i+k*.3)/n*PI*2,b=(R0[k+1]||230);g.fillStyle='rgba('+((i*7+k)%3?'255,255,255':'0,0,0')+','+(.02+(i*5%4)*.035)+')';g.beginPath();g.arc(c,c,r-6,a,a+PI*2/n);g.arc(c,c,b+3,a+PI*2/n,a,true);g.fill();g.beginPath();g.moveTo(c+cos(a)*r,c+sin(a)*r);g.lineTo(c+cos(a)*b,c+sin(a)*b);g.stroke();}});},{a:[104,102,116],b:[22,20,28],r:.4,k:3.2,vein:.6,f:2,dirt:1});
 })();
 var std=function(o){return new X.MeshStandardMaterial(o);};
 // one material for all figures. colour, metal and roughness come with each point, the grain of the stone is laid from three sides so that it never stretches
 var grainOn={value:1},figMat=std({vertexColors:true,metalness:1,roughness:1});
 figMat.onBeforeCompile=function(s){s.uniforms.gr={value:Tx.stone.c};s.uniforms.gk=grainOn;
  s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nattribute vec2 mr;varying vec2 vM;varying vec3 vP,vN;').replace('#include <begin_vertex>','#include <begin_vertex>\nvM=mr;vP=position;vN=normal;');
  s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nuniform sampler2D gr;uniform float gk;varying vec2 vM;varying vec3 vP,vN;float gH;')
   .replace('#include <map_fragment>','vec3 gw=pow(abs(vN),vec3(4.));gw/=gw.x+gw.y+gw.z;vec3 gp=vP*1.9;gH=dot(vec3(texture2D(gr,gp.zy).g,texture2D(gr,gp.xz).g,texture2D(gr,gp.xy).g),gw);float gs=mix(1.,clamp(gH*1.05+.36,.6,1.2),gk*mix(1.,.6,vM.x));diffuseColor.rgb*=gs;')
   .replace('#include <roughnessmap_fragment>','float roughnessFactor=clamp(vM.y-(gH-.5)*.25*gk,.12,1.);').replace('#include <metalnessmap_fragment>','float metalnessFactor=vM.x;')
   .replace('#include <normal_fragment_maps>','#include <normal_fragment_maps>\n{vec3 sx=dFdx(-vViewPosition),sy=dFdy(-vViewPosition),r1=cross(sy,normal),r2=cross(normal,sx);float dt=dot(sx,r1);vec2 dh=vec2(dFdx(gH),dFdy(gH))*gk*mix(.022,.012,vM.x);vec3 gg=sign(dt)*(dh.x*r1+dh.y*r2);normal=normalize(abs(dt)*normal-gg*.9);}')
   .replace('#include <emissivemap_fragment>','if(vM.y>.965)totalEmissiveRadiance+=vColor.rgb*3.2;{float ndv=clamp(dot(normalize(vViewPosition),normal),0.,1.);totalEmissiveRadiance+=vec3(.2,.27,.5)*pow(1.-ndv,3.)*(.35+.65*clamp(normal.y,0.,1.))*.55;}');};
 var matStone=std({map:Tx.stone.c,normalMap:Tx.stone.n,roughness:.86,color:'#6d6668'}),matDais=std({map:Tx.dais.c,normalMap:Tx.dais.n,roughness:.72,color:'#8f8c96'}),matBr=std({color:'#c08a45',metalness:1,roughness:.34,normalMap:Tx.stone.n}),matKey=std({map:Tx.key.c,normalMap:Tx.key.n,roughness:.84});matBr.normalScale.set(.4,.4);

 /* board: rows run from the camera (stone home) to the back */
 var bx=function(s){return CKR.C[s]-3.5;},bz=function(s){return 3.5-CKR.R[s];};
 function boxUV(g,k){g=g.index?g.toNonIndexed():g;var P=g.attributes.position,N=g.attributes.normal,U=new Float32Array(P.count*2);for(var i=0;i<P.count;i+=3){var a=0,b=0,c=0,j;for(j=0;j<3;j++){a+=abs(N.getX(i+j));b+=abs(N.getY(i+j));c+=abs(N.getZ(i+j));}for(j=0;j<3;j++){var x=P.getX(i+j),y=P.getY(i+j),z=P.getZ(i+j);U[(i+j)*2]=(a>=b&&a>=c?z:x)*k;U[(i+j)*2+1]=(b>=a&&b>=c?z:y)*k;}}g.setAttribute('uv',new X.BufferAttribute(U,2));return g;}
 function add(g,m,o){o=o||{};var e=new X.Mesh(g,m);if(o.p)e.position.set(o.p[0],o.p[1],o.p[2]);e.castShadow=!!o.cast;e.receiveShadow=o.rec!==false;(o.to||board).add(e);return e;}
 (function(){
  // a square tile with a worn, bevelled edge
  var h=.485,b=.03,v=[],u=[],quad=function(a,b2,c,d){[a,b2,c,a,c,d].forEach(function(p){v.push(p[0],p[1],p[2]);u.push(p[0]+.5,p[2]+.5);});},t=h-b,A=[[-t,0,t],[t,0,t],[t,0,-t],[-t,0,-t]],B=[[-h,-b,h],[h,-b,h],[h,-b,-h],[-h,-b,-h]],D=B.map(function(p){return[p[0],-.14,p[2]];});quad(A[0],A[1],A[2],A[3]);for(var i=0;i<4;i++){var j=(i+1)%4;quad(B[i],B[j],A[j],A[i]);quad(D[i],D[j],B[j],B[i]);}
  var tile=new X.BufferGeometry();tile.setAttribute('position',new X.Float32BufferAttribute(v,3));tile.setAttribute('uv',new X.Float32BufferAttribute(u,2));tile.computeVertexNormals();
  [0,1].forEach(function(k){var T=k?Tx.dark:Tx.light,m=std({map:T.c,normalMap:T.n,roughness:k?.5:.72,metalness:0});m.normalScale.set(.9,.9);var im=new X.InstancedMesh(tile,m,32),n=0,M=new X.Matrix4(),c=new X.Color();for(var r=0;r<8;r++)for(var q2=0;q2<8;q2++)if(((r+q2)%2===0)===!!k){var s=(r*31+q2*17)%7/7;M.makeRotationY(((r*3+q2*5)%4)*PI/2);M.setPosition(q2-3.5,(s-.5)*.012,3.5-r);im.setMatrixAt(n,M);c.setScalar(k?.95+s*.2:.72+s*.16);im.setColorAt(n++,c);}im.receiveShadow=true;board.add(im);});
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
  MT.can=mk(tex(function(g){var a=g.createRadialGradient(128,128,88,128,128,128);a.addColorStop(0,'rgba(255,214,120,.9)');a.addColorStop(.35,'rgba(255,196,90,.55)');a.addColorStop(1,'rgba(255,180,70,0)');g.fillStyle=a;g.fillRect(0,0,256,256);ring('#ffe3a0',106,7,14)(g);}));MT.sel=mk(tex(function(g){ring('#ffd984',110,11,22)(g);var a=g.createRadialGradient(128,128,40,128,128,108);a.addColorStop(0,'rgba(255,205,110,0)');a.addColorStop(1,'rgba(255,205,110,.55)');g.fillStyle=a;g.beginPath();g.arc(128,128,108,0,7);g.fill();}));
  MT.to=mk(tex(function(g){var a=g.createRadialGradient(128,128,0,128,128,64);a.addColorStop(0,'rgba(255,246,214,1)');a.addColorStop(.45,'rgba(255,206,104,1)');a.addColorStop(1,'rgba(255,190,84,0)');g.fillStyle=a;g.fillRect(0,0,256,256);ring('#ffe29a',90,11,22)(g);}));
  MT.hit=mk(tex(ring('#ff6a4d',112,12,22)));MT.last=mk(tex(function(g){var a=g.createRadialGradient(128,128,30,128,128,150);a.addColorStop(0,'rgba(255,214,140,.05)');a.addColorStop(1,'rgba(255,214,140,.6)');g.fillStyle=a;g.fillRect(8,8,240,240);}),.5);
  MT.hint=mk(tex(ring('#dff0ff',100,13,26)));MT.cur=mk(tex(function(g){g.strokeStyle='#ffffff';g.shadowColor='#000';g.shadowBlur=6;g.lineWidth=9;g.strokeRect(16,16,224,224);}));
  MT.can.blending=MT.sel.blending=MT.to.blending=X.AdditiveBlending;
  MT.crack=mk(tex(function(g){var a=g.createRadialGradient(128,128,4,128,128,120);a.addColorStop(0,'rgba(8,5,4,.5)');a.addColorStop(.3,'rgba(16,10,8,.2)');a.addColorStop(1,'rgba(16,10,8,0)');g.fillStyle=a;g.fillRect(0,0,256,256);var sd=5,rn=function(){sd=(sd*16807)%2147483647;return sd/2147483647;},ln=function(x,y,d,l,w){for(var i=0;i<l;i++){var nx=x+cos(d)*11,ny=y+sin(d)*11;g.lineWidth=w*(1-i/l)+.5;g.strokeStyle='rgba(6,4,3,.9)';g.beginPath();g.moveTo(x,y);g.lineTo(nx,ny);g.stroke();g.lineWidth=w*.5*(1-i/l)+.9;g.strokeStyle='rgba(214,190,170,.62)';g.beginPath();g.moveTo(x+2.6,y+2.6);g.lineTo(nx+2.6,ny+2.6);g.stroke();x=nx;y=ny;d+=(rn()-.5)*1.1;if(w>2&&rn()<.24)ln(x,y,d+(rn()<.5?.9:-.9),Math.ceil(l*.45),w*.55);}};for(var i=0;i<7;i++)ln(128+rn()*8-4,128+rn()*8-4,i/7*PI*2+rn()*.6,6+Math.floor(rn()*4),5);}),.9);
  MT.wave=mk(tex(ring('#ffd9a0',104,8,20)));MT.wave.blending=X.AdditiveBlending;MT.flash=mk(tex(function(g){var a=g.createRadialGradient(128,128,0,128,128,128);a.addColorStop(0,'rgba(255,250,230,1)');a.addColorStop(.18,'rgba(255,214,130,.85)');a.addColorStop(.5,'rgba(255,140,50,.28)');a.addColorStop(1,'rgba(255,110,30,0)');g.fillStyle=a;g.fillRect(0,0,256,256);g.translate(128,128);g.fillStyle='rgba(255,236,190,.75)';for(var i=0;i<9;i++){g.rotate(PI*2/9);g.beginPath();g.moveTo(-5,0);g.lineTo(0,-(70+(i*37)%52));g.lineTo(5,0);g.fill();}}));MT.flash.blending=X.AdditiveBlending;MT.flash.depthTest=false;
  // the floor sun under a king
  [['1','255,226,160'],['-1','255,150,70']].forEach(function(c){var m=mk(tex(function(g){g.translate(128,128);for(var i=0;i<16;i++){g.save();g.rotate(i*PI/8);var L=i%2?104:126,a=g.createLinearGradient(0,-60,0,-L);a.addColorStop(0,'rgba('+c[1]+',1)');a.addColorStop(1,'rgba('+c[1]+',0)');g.fillStyle=a;g.beginPath();g.moveTo(-15,-62);g.lineTo(0,-L);g.lineTo(15,-62);g.fill();g.restore();}var b=g.createRadialGradient(0,0,60,0,0,112);b.addColorStop(0,'rgba('+c[1]+',.75)');b.addColorStop(1,'rgba('+c[1]+',0)');g.fillStyle=b;g.fillRect(-128,-128,256,256);}));m.blending=X.AdditiveBlending;MT['king'+c[0]]=m;});
  MT.foot=mk(tex(function(g){var a=g.createRadialGradient(128,128,58,128,128,128);a.addColorStop(0,'rgba(0,0,0,.78)');a.addColorStop(.55,'rgba(0,0,0,.4)');a.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=a;g.fillRect(0,0,256,256);}));
 })();
 var flat=new X.PlaneGeometry(1,1);flat.rotateX(-PI/2);var pool=[],LV={last:.013,can:.016,hit:.018,sel:.02,to:.022,hint:.024,cur:.026},SC={hit:1.12,to:.96,last:.96,cur:.98,hint:1.06,sel:1.14,can:1.14};
 self.marks=function(o){var n=0;for(var k in LV)(o[k]||[]).forEach(function(s){var m=pool[n];if(!m){m=pool[n]=new X.Mesh(flat,MT.can);m.renderOrder=2;board.add(m);}m.material=MT[k];m.userData.k=k;m.userData.b=SC[k];m.scale.setScalar(SC[k]);m.position.set(bx(s),LV[k],bz(s));m.visible=true;n++;});for(;n<pool.length;n++)pool[n].visible=false;kick();};

 /* dust, sparks and stone chips */
 var MAX=520,pp=new Float32Array(MAX*3),pc=new Float32Array(MAX*4),pz=new Float32Array(MAX),pv=[],pg=new X.BufferGeometry(),pn=0;[['position',pp,3],['pc',pc,4],['pz',pz,1]].forEach(function(a){var b=new X.BufferAttribute(a[1],a[2]);b.usage=X.DynamicDrawUsage;pg.setAttribute(a[0],b);});
 for(var i0=0;i0<MAX;i0++)pv.push({l:0});
 var pm=new X.ShaderMaterial({transparent:true,depthWrite:false,blending:X.CustomBlending,blendSrc:X.OneFactor,blendDst:X.OneMinusSrcAlphaFactor,uniforms:{h:{value:800}},vertexShader:'attribute vec4 pc;attribute float pz;varying vec4 c;uniform float h;void main(){c=pc;vec4 p=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*p;gl_PointSize=pz*h/-p.z;}',fragmentShader:'varying vec4 c;void main(){float d=length(gl_PointCoord-.5)*2.;float a=smoothstep(1.,0.,d);a*=a;gl_FragColor=vec4(c.rgb*a,c.a*a);}'}),pts=new X.Points(pg,pm);pts.frustumCulled=false;pts.renderOrder=5;world.add(pts);
 // kind 0 dust, 1 spark, 2 slow gold mote
 function emit(p,n,kind,o){o=o||{};n=Math.ceil(n*q.pt);for(var i=0;i<n;i++){var e=pv[pn];pn=(pn+1)%MAX;var a=Math.random()*PI*2,r=Math.random(),sp=o.v||1;e.k=kind;e.x=p.x+cos(a)*r*(o.r||.25);e.z=p.z+sin(a)*r*(o.r||.25);e.y=p.y+(o.h||.1)*Math.random();
   if(kind===0){e.vx=cos(a)*(.3+r)*sp;e.vz=sin(a)*(.3+r)*sp;e.vy=(.15+Math.random()*.5)*sp;e.s=(.26+Math.random()*.46)*(o.s||1);e.l=e.L=.7+Math.random()*.9;e.a=min(1,(o.a||.4)*1.5);}
   else if(kind===1){e.vx=cos(a)*(.6+r*2.6)*sp;e.vz=sin(a)*(.6+r*2.6)*sp;e.vy=(1.2+Math.random()*3)*sp;e.s=.045+Math.random()*.07;e.l=e.L=.4+Math.random()*.75;e.a=0;}
   else{e.vx=cos(a)*.12;e.vz=sin(a)*.12;e.vy=.5+Math.random()*.9;e.s=.05+Math.random()*.05;e.l=e.L=.8+Math.random()*.9;e.a=0;}}kick();}
 function stepP(dt){var on=false;for(var i=0;i<MAX;i++){var e=pv[i];if(e.l<=0){pz[i]=0;continue;}on=true;e.l-=dt;var t=max(0,e.l/e.L);e.x+=e.vx*dt;e.y+=e.vy*dt;e.z+=e.vz*dt;if(e.k===1){e.vy-=7*dt;if(e.y<.02){e.y=.02;e.vy*=-.35;}}else if(e.k===0){e.vx*=1-2.4*dt;e.vz*=1-2.4*dt;e.vy*=1-1.6*dt;}
   pp[i*3]=e.x;pp[i*3+1]=e.y;pp[i*3+2]=e.z;if(e.k===0){var f=t*t*e.a;pz[i]=e.s*(2-t);pc[i*4]=.8*f;pc[i*4+1]=.69*f;pc[i*4+2]=.58*f;pc[i*4+3]=f;}else{pz[i]=e.s;pc[i*4]=2.2*t;pc[i*4+1]=1.25*t*t;pc[i*4+2]=.42*t*t;pc[i*4+3]=0;}}
  pg.attributes.position.needsUpdate=pg.attributes.pc.needsUpdate=pg.attributes.pz.needsUpdate=true;return on;}
 var chipM={},chips=[];[['1',std({color:'#d2bd96',roughness:.9,map:Tx.stone.c})],['-1',std({color:'#b27a3a',metalness:.85,roughness:.38})]].forEach(function(a){var m=new X.InstancedMesh(new X.IcosahedronGeometry(1,0),a[1],48);m.castShadow=true;m.frustumCulled=false;m.visible=false;world.add(m);chipM[a[0]]=m;});
 function burst(p,side){var n=min(48,Math.round(42*q.pt)+6),l=[];for(var i=0;i<n;i++){var a=Math.random()*PI*2,v=.5+Math.random()*2.2;l.push({x:p.x+cos(a)*.12,y:.15+Math.random()*.8,z:p.z+sin(a)*.12,vx:cos(a)*v,vy:1+Math.random()*2.8,vz:sin(a)*v,s:.01+Math.pow(Math.random(),2.2)*.05,r:Math.random()*6,w:(Math.random()-.5)*16,q:Math.random()});}chips.push({m:chipM[side],l:l,t:0});chipM[side].visible=true;}
 var tM=new X.Matrix4(),tQ=new X.Quaternion(),tE=new X.Euler(),tV=new X.Vector3(),tS=new X.Vector3();
 function stepC(dt){for(var i=chips.length-1;i>=0;i--){var c=chips[i];c.t+=dt;var last=true;for(var j=i+1;j<chips.length;j++)if(chips[j].m===c.m)last=false;for(j=0;j<c.l.length;j++){var e=c.l[j];e.vy-=9*dt;e.x+=e.vx*dt;e.y+=e.vy*dt;e.z+=e.vz*dt;e.r+=e.w*dt;if(e.y<e.s*.6){e.y=e.s*.6;e.vy*=-.32;e.vx*=.6;e.vz*=.6;e.w*=.5;}if(last){var s=e.s*(1-ss(.9,1.5,c.t));tM.compose(tV.set(e.x,e.y,e.z),tQ.setFromEuler(tE.set(e.r,e.r*.7,e.q*6)),tS.set(s*(.7+e.q*.8),s*(.4+e.q*.4),s*(1.5-e.q*.7)));c.m.setMatrixAt(j,tM);}}
   if(last){c.m.count=c.l.length;c.m.instanceMatrix.needsUpdate=true;}if(c.t>1.5){chips.splice(i,1);if(last)c.m.visible=false;}}return chips.length>0;}

 /* clock and moves in time */
 self.speed=1;
 function run(d,f,ease){return new Promise(function(ok){if(low&&d>.05)d=min(d,.18);tw.push({t:0,d:max(.001,d),f:f,e:ease,ok:ok});kick();});}
 var wait=function(d){return run(d,function(){});};
 function stepT(dt){for(var i=0;i<tw.length;i++){var a=tw[i];a.t+=dt;var k=min(1,a.t/a.d);a.f(a.e?a.e(k):k,k);if(k>=1){tw.splice(i--,1);a.ok();}}return tw.length>0;}

 /* figures on the board */
 var figs=opt.fig,ALLF=[],BIG=1.15;
 // near figures show their shield side, far figures look at the player
 var turned=0,pose=function(p){return p>0?(turned?-.4:-1.18):(turned?-1.18:-.4);};
 function make(p,s){var g=new X.Group(),F=CKFig.make(figs,p,q.lod,figMat);F.root.scale.setScalar(BIG);var f=new X.Mesh(flat,MT.foot);f.position.y=.009;f.scale.setScalar(1.2);f.renderOrder=1;var j=((s*37)%11/11-.5)*.22;F.j=j;F.y=pose(p)+j+(turned?PI:0);F.root.rotation.y=F.y;g.add(F.root,f);g.userData={p:p,F:F,f:f};if(abs(p)===2){var au=new X.Mesh(flat,MT['king'+(p>0?1:-1)]);au.position.y=.028;au.scale.setScalar(1.62);au.renderOrder=3;g.add(au);g.userData.au=au;}g.position.set(bx(s),0,bz(s));board.add(g);ALLF.push(F);return g;}
 function drop(g){board.remove(g);var F=g.userData.F,i=ALLF.indexOf(F);if(i>=0)ALLF.splice(i,1);F.mesh.skeleton.dispose();}
 self.sync=function(b){clean();for(var s in pieces)drop(pieces[s]);pieces={};b.forEach(function(p,i){if(p)pieces[i]=make(p,i);});kick();};
 var wp=function(o){return o.getWorldPosition(new X.Vector3());},home=function(v){return world.worldToLocal(v);},near=function(a){return((a+PI)%(PI*2)+PI*2)%(PI*2)-PI;};
 function to(o,k,v){var a={};Object.keys(v).forEach(function(n){a[n]=o[n];});return function(t){for(var n in v)o[n]=mix(a[n],v[n],t);};}
 var both=function(){var l=arguments;return function(t,k){for(var i=0;i<l.length;i++)l[i](t,k);};};
 var spin=function(F,y){var a=F.root.rotation.y,d=near(y-a);return function(t){F.root.rotation.y=a+d*t;};};
 function fast(k){return self.speed>1||low?0:k;}
 // steps down from the plinth, walks on its own legs, and the plinth rises again under it
 self.walk=function(a,b){var g=pieces[a],F=g.userData.F,S=F.s,x0=g.position.x,z0=g.position.z,x1=bx(b),z1=bz(b),L=Math.hypot(x1-x0,z1-z0),n=max(1,Math.round(L*.95)),last=-1,dir=Math.atan2(x1-x0,z1-z0);delete pieces[a];pieces[b]=g;
  opt.sound&&opt.sound('grind');emit(home(wp(g)),6,0,{a:.2,v:.6,r:.36});
  return run(.2,both(spin(F,dir),to(S,0,{sink:1,ready:.55,w:.5})),io).then(function(){return run(.24+L*.3,function(t,k){g.position.x=mix(x0,x1,t);g.position.z=mix(z0,z1,t);S.ph=k*n*PI*2;S.w=ss(0,.12,k)*ss(1,.86,k);S.flow=S.w*.55;var st=Math.floor(k*n*2);if(st>last&&k<.99){last=st;emit(home(wp(g)),4,0,{a:.2,v:.45,r:.16});opt.sound&&opt.sound('step',g.userData.p);}},function(t){return t<.5?1.7*t*t+.15*t:1-(1.7*(1-t)*(1-t)+.15*(1-t));});})
   .then(function(){S.w=0;S.ph=0;emit(home(wp(g)),8,0,{a:.24,v:.7,r:.4});return run(.26,both(spin(F,F.y),to(S,0,{sink:0,ready:0,flow:0})),io);});};
 // one leap over the enemy with a blow from above. first and last tell whether the chain goes on
 self.jump=function(a,b,v){var g=pieces[a],F=g.userData.F,S=F.s,o=pieces[v],O=o.userData.F,x0=g.position.x,z0=g.position.z,x1=bx(b),z1=bz(b),L=Math.hypot(x1-x0,z1-z0),done=false,dir=Math.atan2(x1-x0,z1-z0);delete pieces[a];delete pieces[v];pieces[b]=g;
  var dv=Math.hypot(bx(v)-x0,bz(v)-z0)/L,dx=(x1-x0)/L,dz=(z1-z0)/L,run0=max(0,L*dv-1.45),xs=x0+dx*run0,zs=z0+dz*run0,Lj=L-run0,hit=(L*dv-run0)/Lj;look(home(wp(o)),1);
  opt.sound&&opt.sound('grind');run(.3,both(spin(O,dir+PI),to(O.s,0,{guard:1,low:.35,ready:.4})),io);
  var go=run(.22,both(spin(F,dir),to(S,0,{sink:1,low:run0?.1:.75,ready:.5,wind:.35})),io);
  // a king that strikes from afar runs first
  if(run0)go=go.then(function(){var n=max(1,Math.round(run0*.8)),last=-1;return run(.1+run0*.17,function(k){g.position.x=mix(x0,xs,k);g.position.z=mix(z0,zs,k);S.ph=k*n*PI*2;S.w=ss(0,.1,k);S.flow=S.w;S.low=.1+.6*ss(.8,1,k);var st=Math.floor(k*n*2);if(st>last){last=st;emit(home(wp(g)),4,0,{a:.24,v:.5,r:.16});opt.sound&&opt.sound('step',g.userData.p);}});});
  return go.then(function(){S.w=0;opt.sound&&opt.sound('leap');emit(home(wp(g)),10,0,{a:.32,v:.8});
   return run(.52+Lj*.055,function(k){g.position.set(mix(xs,x1,k),sin(k*PI)*(1.02+Lj*.05),mix(zs,z1,k));F.air=g.position.y/BIG;S.low=.75*ss(.14,0,k)+.7*ss(.86,1,k);S.fly=ss(.02,.25,k)*ss(.95,.72,k);S.wind=mix(.35,1,ss(0,hit*.55,k))*ss(hit+.02,hit*.72,k);S.hit=ss(hit*.72,hit+.02,k)*ss(1,.8,k);S.flow=ss(0,.2,k)*mix(1,.4,k);g.userData.f.position.y=.009-g.position.y;g.userData.f.scale.setScalar(max(.2,1.2-g.position.y*.9));if(g.userData.au)g.userData.au.position.y=.028-g.position.y;g.userData.f.material=MT.foot;
    if(!done&&k>=hit*.97){done=true;var p=home(wp(o));burst(p,o.userData.p>0?'1':'-1');emit(p.clone().setY(.1),34,0,{a:.6,v:1.9,h:.5,s:1.15});emit(p.clone().setY(.75),o.userData.p<0?90:46,1,{v:1.35});strike(p,o.position,o.userData.p);opt.sound&&opt.sound('break',o.userData.p);shake=.17;slow=low?0:.2;fall(o,dx,dz);}});
  }).then(function(){g.position.set(x1,0,z1);F.air=0;g.userData.f.position.y=.009;g.userData.f.scale.setScalar(1.2);if(g.userData.au)g.userData.au.position.y=.028;emit(home(wp(g)),16,0,{a:.42,v:1.1,r:.36});opt.sound&&opt.sound('land',g.userData.p);shake=max(shake,.07);return run(.13,to(S,0,{low:.85,flow:0,fly:0,wind:0,hit:0}),out);}).then(function(){return run(.3,both(spin(F,F.y),to(S,0,{low:0,sink:0,ready:0})),io);});};
 // light of the blow, a ring that runs on the floor, and cracks that stay until the next game
 var cracks=[];function clean(){cracks.forEach(function(c){board.remove(c);});cracks=[];}
 function strike(p,at,side){var fl=new X.Mesh(new X.PlaneGeometry(1,1),MT.flash.clone()),w=new X.Mesh(flat,MT.wave.clone()),c=new X.Mesh(flat,MT.crack);fl.position.set(p.x,.85,p.z);fl.renderOrder=6;fl.quaternion.copy(cam.quaternion);fl.rotateZ(Math.random()*3);world.add(fl);w.position.set(at.x,.03,at.z);w.renderOrder=3;board.add(w);c.position.set(at.x,.0125,at.z);c.rotation.y=Math.floor(Math.random()*8)*PI/4;c.renderOrder=1;c.scale.setScalar(.94);board.add(c);cracks.push(c);if(cracks.length>12)board.remove(cracks.shift());
  if(low){fl.visible=false;w.visible=false;}run(.26,function(t){fl.scale.setScalar(.7+2.1*Math.sqrt(t));fl.material.opacity=1-t*t;}).then(function(){world.remove(fl);fl.geometry.dispose();fl.material.dispose();});run(.5,function(t){w.scale.setScalar(.6+2.5*t);w.material.opacity=.85*(1-t);},out).then(function(){board.remove(w);w.material.dispose();});}
 // the beaten figure falls apart into its real parts
 var falls=[];
 function fall(g,dx,dz){var F=g.userData.F,m=F.mesh;m.geometry=CKFig.shatter(figs,F.p);var i=ALLF.indexOf(F);if(i>=0)ALLF.splice(i,1);F.root.updateMatrixWorld(true);var a=F.root.rotation.y,c=cos(a),s=sin(a),lx=dx*c-dz*s,lz=dx*s+dz*c,l=[];g.userData.f.visible=false;if(g.userData.au)g.userData.au.visible=false;
  F.b.forEach(function(b,i){if(i<12)F.root.attach(b);});F.b.forEach(function(b,i){if(i>11)return;var v=.5+Math.random()*1.3,h=b.position.y;l.push({b:b,x:lx*v+(Math.random()-.5)*1.5,z:lz*v+(Math.random()-.5)*1.5,y:i?.4+h*1.6+Math.random()*1.2:0,rx:(Math.random()-.5)*11,rz:(Math.random()-.5)*11,i:i,f:i===2||i===1?.1:.05});});falls.push({g:g,l:l,t:0});}
 function stepF(dt){for(var i=falls.length-1;i>=0;i--){var f=falls[i];f.t+=dt;f.l.forEach(function(e){if(!e.i){e.b.position.y-=dt*.35;return;}e.y-=8.5*dt;e.b.position.x+=e.x*dt;e.b.position.y+=e.y*dt;e.b.position.z+=e.z*dt;e.b.rotation.x+=e.rx*dt;e.b.rotation.z+=e.rz*dt;if(f.t<.95&&e.b.position.y<e.f){e.b.position.y=e.f;e.y=abs(e.y)>1?-e.y*.3:0;e.x*=.5;e.z*=.5;e.rx*=.4;e.rz*=.4;}
    if(f.t>.95){e.y=min(0,e.y)-dt*.5;}});if(f.t>1.9){falls.splice(i,1);drop(f.g);}}return falls.length>0;}
 self.crown=function(s){var g=pieces[s],p=g.userData.p*2,at=home(wp(g)),F=g.userData.F,beam=new X.Mesh(new X.CylinderGeometry(.42,.52,5,28,1,true),new X.ShaderMaterial({transparent:true,depthWrite:false,side:X.DoubleSide,blending:X.AdditiveBlending,uniforms:{o:{value:0}},vertexShader:'varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'uniform float o;varying vec2 u;void main(){float a=pow(1.-u.y,1.6)*o*(.75+.25*sin(u.x*50.));gl_FragColor=vec4(vec3(1.,.72,.32)*a,1.);}'}));beam.position.set(g.position.x,2.5,g.position.z);board.add(beam);opt.sound&&opt.sound('crown');look(at,1);
  var pw=to(F.s,0,{low:.6,ready:.3});return run(.42,function(t){beam.material.uniforms.o.value=t*.85;pw(t);},io).then(function(){var y=F.root.rotation.y;drop(g);g=pieces[s]=make(p,s);F=g.userData.F;F.root.rotation.y=y;F.s.low=.6;F.s.ready=.3;emit(at.clone().setY(.2),50,2,{h:1.2,r:.5});emit(at.clone().setY(1.2),30,1,{v:.7});shake=low?0:.05;
   return run(.5,to(F.s,0,{low:0,ready:0,wind:.92,guard:.6}),out);}).then(function(){return run(.35,function(t){beam.material.uniforms.o.value=.85-t*.35;});}).then(function(){var a=to(F.s,0,{wind:0,guard:0});return run(.4,function(t){beam.material.uniforms.o.value=.5*(1-t);a(t);},io);}).then(function(){board.remove(beam);beam.geometry.dispose();beam.material.dispose();});};
 self.nudge=function(s){var g=pieces[s];if(!g)return;var F=g.userData.F;run(.4,function(t){F.s.look=sin(t*PI*4)*.5*(1-t);});};
 // the chosen guardian raises its weapon and turns to the enemy
 self.lift=function(s){for(var k in pieces)(function(F,on){if(!!F.on===on)return;F.on=on;run(.26,both(to(F.s,0,{ready:on?1:0,guard:on?.5:0,low:on?.16:0}),spin(F,on?mix(F.y,F.y+near((F.p>0?PI:0)-F.y),.45):F.y)),io);})(pieces[k].userData.F,+k===s);};

 /* camera: always frames the whole board between the panels, whatever the screen */
 var view={yaw:0,yawTo:0,tilt:0,zoom:1,lx:0,lz:0,lw:0,in:0,orbit:0},shake=0,base={d:20,p:.8,ox:0,oy:0};
 function place(){var port=W/H<.8,p=cl((port?.93:.575)+view.tilt,.3,1.35);cam.fov=port?30:38;cam.clearViewOffset();cam.aspect=W/H;cam.updateProjectionMatrix();
  var cor=[],a,b;for(a=-1;a<2;a+=2)for(b=-1;b<2;b+=2){cor.push([a*(port?4.12:4.6),0,b*(port?4.6:4.5)]);cor.push([a*(port?3.7:3.9),1.35,b*3.9]);}
  var w=max(60,W-ins.l-ins.r),h=max(60,H-ins.t-ins.b),lo=6,hi=70,bb;
  for(var i=0;i<22;i++){var d=(lo+hi)/2;cam.position.set(0,sin(p)*d,cos(p)*d);cam.lookAt(0,0,0);cam.updateMatrixWorld();bb=[9,-9,9,-9];cor.forEach(function(c){tV.set(c[0],c[1],c[2]).project(cam);bb[0]=min(bb[0],tV.x);bb[1]=max(bb[1],tV.x);bb[2]=min(bb[2],tV.y);bb[3]=max(bb[3],tV.y);});if((bb[1]-bb[0])/2*W>w||(bb[3]-bb[2])/2*H>h)lo=d;else hi=d;}
  base={d:hi/view.zoom,p:p,ox:(bb[0]+bb[1])/4*W-(ins.l-ins.r)/2,oy:-(bb[2]+bb[3])/4*H-(ins.t-ins.b)/2};
  scene.fog.near=base.d+4;scene.fog.far=base.d+27;
  var fx=port?4.4:5.3;flames.forEach(function(f,i){f.g.position.x=(i?1:-1)*fx;fires[i].position.x=(i?1:-1)*fx;});}
 function look(p,k){if(low)return;view.lx=p.x*.13;view.lz=p.z*.1;view.lt=clock;view.lk=k;}
 var cu=null,snap=true;
 function aim(dt,t){if(att){board.rotation.y=view.yaw=view.yawTo;show(t);if((attT-=dt)<0){attT=2.4;var pk=Object.keys(pieces);self.lift(+pk[Math.floor(Math.random()*pk.length)]);}return false;}var k=1-Math.exp(-dt*4);view.yaw+=(view.yawTo-view.yaw)*(1-Math.exp(-dt*6));if(abs(view.yawTo-view.yaw)<.0004)view.yaw=view.yawTo;board.rotation.y=view.yaw;
  var ez=false;if(!cu||snap){cu=Object.assign({},base);snap=false;}else for(var n in base){cu[n]+=(base[n]-cu[n])*k;if(abs(base[n]-cu[n])>.004)ez=true;}
  var on=view.lk&&t-view.lt<1.1?1:0;view.lw+=(on-view.lw)*k;var i=view.in,p=mix(cu.p,.2,i),d=cu.d*mix(1,.62,i)*(1-view.lw*.09),yw=i*.75+view.orbit;
  cam.position.set(sin(yw)*cos(p)*d+view.lx*view.lw,sin(p)*d+i*.4,cos(yw)*cos(p)*d+view.lz*view.lw);if(shake>.002){cam.position.x+=(Math.random()-.5)*shake*.5;cam.position.y+=(Math.random()-.5)*shake*.5;shake*=Math.exp(-dt*9);}else shake=0;
  cam.lookAt(view.lx*view.lw,i*.8,view.lz*view.lw);cam.setViewOffset(W,H,cu.ox*(1-i),cu.oy*(1-i),W,H);
  return ez||view.lw>.004||shake||view.yaw!==view.yawTo;}
 // the opening screen: a slow walk of the camera between the guardians. side 0..1 is how far the picture is pushed aside for the buttons
 var att=0,attT=0;self.attract=function(on){att=on?1:0;attT=1.5;if(!on)for(var k in pieces)self.lift(-1);kick();};
 function show(t){var port=W/H<.8,a=(port?-.42:-.36)+.16*sin(t*.09),d=port?10.8:9.4,y=port?3.9:2.5+.35*sin(t*.11);cam.fov=port?40:34;cam.aspect=W/H;cam.position.set(sin(a)*d,y,cos(a)*d);cam.lookAt(0,port?.3:.55,0);cam.setViewOffset(W,H,port?0:W*.17,port?H*.06:-H*.03,W,H);}
 self.intro=function(){if(low||opt.still||opt.soft)return Promise.resolve();view.in=1;return run(2.3,function(t){view.in=1-t;},io);};
 self.finale=function(w){if(low)return;emit(new X.Vector3(0,.5,0),70,2,{r:4,h:2});run(16,function(t){view.orbit=sin(t*PI*2)*(W<H?.17:.35);});if(w)Object.keys(pieces).forEach(function(k,i){var F=pieces[k].userData.F;if(F.p*w<0)return;var up=function(n){wait(n?.25:.15+(i%5)*.13).then(function(){if(!pieces[k]||pieces[k].userData.F!==F)return;run(.32,to(F.s,0,{wind:.95,guard:.4}),out).then(function(){run(.36,to(F.s,0,{wind:.1,guard:0}),io).then(function(){if(n<3)up(n+1);else run(.4,to(F.s,0,{wind:0}));});});});};up(0);});};
 self.flip=function(on,fast){var a=on?PI:0,n=Math.round((view.yawTo-a)/(PI*2))*PI*2+a;view.yawTo=n;if(fast)view.yaw=n;if(turned!==(on?1:0)){turned=on?1:0;for(var k in pieces)(function(F){F.y=pose(F.p)+F.j+(turned?PI:0);if(fast)F.root.rotation.y=F.y;else run(.7,spin(F,F.y),io);})(pieces[k].userData.F);}kick();};
 self.turn=function(){view.yawTo=Math.round(view.yawTo/(PI/2))*PI/2+PI/2;kick();};
 self.drag=function(dx,dy){view.yawTo+=dx*.008;view.yaw=view.yawTo;view.tilt=cl(view.tilt+dy*.004,-.34,.5);place();kick();};
 self.zoom=function(k){view.zoom=cl(view.zoom*k,.8,1.9);place();kick();};
 self.reset=function(on){view.tilt=0;view.zoom=1;view.orbit=0;place();self.flip(on);};
 self.insets=function(o){ins=o;place();kick();};
 self.size=function(){snap=true;W=max(1,host.clientWidth);H=max(1,host.clientHeight);R.setPixelRatio(min(q.dpr,window.devicePixelRatio||1)*(tiny?.72:1));R.setSize(W,H);pm.uniforms.h.value=H*R.getPixelRatio()*1.9;place();kick();};
 // which square was touched. targets win over figures, then the nearest figure that may be chosen, then the bare square
 var ray=new X.Raycaster();
 self.pick=function(px,py,targets,own){ray.setFromCamera(new X.Vector2(px/W*2-1,1-py/H*2),cam);var o=board.worldToLocal(ray.ray.origin.clone()),e=board.worldToLocal(ray.ray.origin.clone().add(ray.ray.direction)).sub(o).normalize(),t=-o.y/e.y,x=o.x+e.x*t,z=o.z+e.z*t,s=CKR.sq(Math.floor(4-z),Math.floor(x+4));if(targets.indexOf(s)>=0)return s;
  var best=-1,bd=1e9;for(var k in pieces){var P=pieces[k].position;for(var y=.1;y<1.2;y+=.18){t=(y-o.y)/e.y;var dx=o.x+e.x*t-P.x,dz=o.z+e.z*t-P.z,d=dx*dx+dz*dz;if(d<.15){var w=t-(own.indexOf(+k)>=0?100:0);if(w<bd){bd=w;best=+k;}}}}
  return best>=0?best:s;};
 self.where=function(s,y){tV.set(bx(s),y||0,bz(s));board.localToWorld(tV);tV.project(cam);return{x:(tV.x+1)/2*W,y:(1-tV.y)/2*H};};

 /* quality */
 self.quality=function(n,keep){var old=q;qn=n;q=tiny?q:Q[n];sun.castShadow=q.sh>0;if(q.sh){sun.shadow.mapSize.set(q.sh,q.sh);if(sun.shadow.map){sun.shadow.map.dispose();sun.shadow.map=null;}}grainOn.value=q.lod===2?.6:1;for(var k in pieces){var F=pieces[k].userData.F;F.mesh.geometry=figs.f[F.p].geo[q.lod];}self.size();if(old!==q&&!keep&&opt.onquality)opt.onquality(n);};
 self.setAuto=function(a){auto=a;slowQ=0;cnt=0;};self.now=function(){return qn;};
 var tiny=false,crawl=0,ember=0,clock=0,prev=0,rq=0,want=0,slow=0,slowQ=0,cnt=0,lastDraw=0;
 function FPS(){return opt.soft?0:q.fps;}
 function kick(){want=2;if(!rq&&!dead&&!opt.still)rq=requestAnimationFrame(tick);}
 function frame(dt){dt*=self.speed;if(slow>0){slow-=dt;dt*=.38;}clock+=dt;var a=stepT(dt),b=stepP(min(dt,.05)),c=stepC(min(dt,.05)),e0=stepF(min(dt,.05)),d=aim(min(dt,.1),clock),t=clock;ALLF.forEach(function(F){CKFig.pose(F,t,low);});
  if(!low&&!opt.soft&&(ember-=dt)<0){ember=.16/q.pt;flames.forEach(function(f){emit(f.g.position.clone().setY(.75),1,2,{r:.3,h:.5});});}
  flames.forEach(function(f,i){f.f.material.uniforms.t.value=t;fires[i].intensity=24+4*sin(t*9+i*2)+3*sin(t*23+i);});
  var pu=low?1:.5+.5*sin(t*4.2);MT.to.opacity=.78+.22*pu;MT.can.opacity=.55+.45*pu;MT.king1.opacity=.62+.14*sin(t*1.7);MT['king-1'].opacity=.72+.14*sin(t*1.7+1);for(var ks in pieces){var au=pieces[ks].userData.au;if(au&&!low)au.rotation.y=t*.22;}MT.hit.opacity=.6+.4*pu;MT.hint.opacity=.55+.45*pu;
  return a||b||c||d||e0;}
 function tick(now){rq=0;if(dead)return;var raw=prev?(now-prev)/1000:.016;var busy=tw.length||chips.length||falls.length||view.lw>.004||shake||view.yaw!==view.yawTo;
  if(!busy&&want<=0&&FPS()&&now-lastDraw<1000/FPS()-4){rq=requestAnimationFrame(tick);return;}
  prev=now;lastDraw=now;var on=frame(min(raw,opt.soft?.45:.25));R.render(scene,cam);if(want>0)want--;
  if(auto&&busy&&raw<1){cnt++;slowQ+=raw;if(cnt>=40){var av=slowQ/cnt;cnt=0;slowQ=0;if(av>.034&&qn!=='low')self.quality(qn==='high'?'mid':'low');else if(av>.045&&!opt.soft&&!tiny){tiny=true;q=Object.assign({},q,{lod:2});self.quality(qn,true);}}}else if(!busy){cnt=0;slowQ=0;}
  if(auto&&busy&&qn==='low'&&!att){if(raw!==.016)crawl=raw>.2?crawl+min(raw,1):max(0,crawl-.4);if(crawl>=5){crawl=0;opt.onslow&&opt.onslow();}}
  if(on||want>0||FPS()&&!low)rq=requestAnimationFrame(tick);else prev=0;}
 self.kick=kick;
 // used by the tests: moves time by hand and draws one picture
 self.shot=function(dt){frame(dt||.001);R.render(scene,cam);};self.advance=function(dt){frame(dt);};
 self.info=function(){return{tris:R.info.render.triangles,calls:R.info.render.calls,q:qn,left:Object.keys(pieces).length,lod:q.lod};};
 self.stop=function(){if(rq)cancelAnimationFrame(rq);rq=0;opt.still=true;};self.go=function(){opt.still=false;prev=0;kick();};
 self.cam=cam;self.r=R;self.scene=scene;self.view=view;self.place=place;
 self.free=function(){dead=true;if(rq)cancelAnimationFrame(rq);for(var k in pieces)drop(pieces[k]);CKFig.forget();for(k in figs.f)figs.f[k].geo.forEach(function(g){g.dispose();});R.dispose();R.domElement.remove();};
 self.quality(qn,true);
 return self;};
})();
