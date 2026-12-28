// "Rock and fire": one canvas for the whole game. Camera with drag, pinch and wheel, the drawing loop, buttons that stick to the picture, and the small things in the air
(function(){
var calm=matchMedia('(prefers-reduced-motion: reduce)').matches,IM={},P={};
function load(n){return P[n]||(P[n]=new Promise(function(ok){var i=new Image();i.onload=function(){IM[n]=i;ok(i);};i.onerror=function(){ok(null);};i.src=BASE+'img/'+n;}));}
function rnd(a,b){return a+Math.random()*(b-a);}
function clamp(v,a,b){return a>b?(a+b)/2:Math.max(a,Math.min(b,v));}
function blob(cs){var c=document.createElement('canvas');c.width=c.height=64;var q=c.getContext('2d'),g=q.createRadialGradient(32,32,0,32,32,32);cs.forEach(function(x){g.addColorStop(x[0],x[1]);});q.fillStyle=g;q.fillRect(0,0,64,64);return c;}
var B={glow:blob([[0,'rgba(255,190,96,.95)'],[.3,'rgba(255,140,50,.45)'],[1,'rgba(255,110,30,0)']]),flame:blob([[0,'#FFE2A0'],[.35,'rgba(255,160,50,.9)'],[1,'rgba(200,50,5,0)']]),smoke:blob([[0,'rgba(214,204,196,.5)'],[.6,'rgba(190,180,175,.22)'],[1,'rgba(180,170,165,0)']]),dark:blob([[0,'rgba(60,46,42,.6)'],[1,'rgba(50,40,38,0)']]),shade:blob([[0,'rgba(30,12,4,.66)'],[.55,'rgba(30,12,4,.36)'],[1,'rgba(30,12,4,0)']]),dust:blob([[0,'rgba(222,168,122,.8)'],[.5,'rgba(200,140,96,.35)'],[1,'rgba(190,130,84,0)']]),cloud:blob([[0,'rgba(40,24,30,.55)'],[.6,'rgba(40,24,30,.3)'],[1,'rgba(40,24,30,0)']]),mist:blob([[0,'rgba(170,180,215,.4)'],[1,'rgba(150,165,205,0)']])};
/** a picture multiplied by a colour, at its own size */
function tint(im,rgb,flip){var c=document.createElement('canvas');c.width=im.width;c.height=im.height;var q=c.getContext('2d');function d(){if(flip){q.save();q.translate(c.width,0);q.scale(-1,1);}q.drawImage(im,0,0);if(flip)q.restore();}d();if(rgb){q.globalCompositeOperation='multiply';q.fillStyle='rgb('+rgb.join()+')';q.fillRect(0,0,c.width,c.height);q.globalCompositeOperation='destination-in';d();}return c;}
/** cloth on a pole that moves in the wind. dir 1: flies to the right. one smooth cloth, its folds run along it */
var cl={};function cloth(n){if(cl[n])return cl[n];var im=IM['a_flag_'+n+'.jpg'];if(!im)return null;var c=document.createElement('canvas');c.width=240;c.height=100;var q=c.getContext('2d');q.translate(0,100);q.rotate(-Math.PI/2);q.drawImage(im,3,6,im.width-6,im.height-14,0,0,100,240);q.setTransform(1,0,0,1,0,0);q.globalCompositeOperation='destination-out';q.beginPath();q.moveTo(240,0);q.lineTo(240,100);q.lineTo(206,50);q.fill();return cl[n]=c;}
function flag(x,n,X,Y,L,T,ph,dir,w){w=w||126;var c=cloth(n),k=w>70?16:10,s=w/k,h=w*.44,i,pw=Math.max(2,L*.022);x.strokeStyle='#2E1D11';x.lineWidth=pw;x.beginPath();x.moveTo(X,Y);x.lineTo(X,Y-L);x.stroke();x.fillStyle='#D3A651';x.fillRect(X-pw*.9,Y-L-pw*2,pw*1.8,pw*2.4);if(!c)return;for(i=0;i<k;i++){var a=i/k,q=T*5-a*4.6+ph,v=calm?0:Math.sin(q)*(.05+a)*h*.17+a*h*.08,sh=Math.cos(q)*Math.min(1,a*3);x.save();x.translate(X+dir*i*s,Y-L+L*.02+v);if(dir<0)x.scale(-1,1);x.drawImage(c,i*240/k,0,240/k,100,0,0,s+.7,h*(1-a*.1));x.restore();}
if(!calm&&w>40){var g=x.createLinearGradient(X,0,X+dir*w,0);for(i=0;i<=6;i++){var u=Math.cos(T*5-i/6*4.6+ph);g.addColorStop(i/6,u>0?'rgba(255,232,190,'+(u*.13).toFixed(3)+')':'rgba(10,2,0,'+(-u*.3).toFixed(3)+')');}x.fillStyle=g;x.beginPath();x.moveTo(X,Y-L+L*.02);var pt=[];for(i=0;i<=k;i++){a=i/k;v=Math.sin(T*5-a*4.6+ph)*(.05+a)*h*.17+a*h*.08;pt.push([X+dir*a*w,Y-L+L*.02+v,h*(1-a*.1)]);}pt.forEach(function(r){x.lineTo(r[0],r[1]);});x.lineTo(X+dir*w*.86,pt[k][1]+h*.45);pt.reverse().forEach(function(r){x.lineTo(r[0],r[1]+r[2]);});x.fill();}}
/* small things in the air. every place has its own set */
function Air(max){var l=[],A={add:function(q){if(l.length<max){q.t=0;l.push(q);}},
dust:function(X,Y,n,z){if(calm)return;for(var i=0;i<n;i++)A.add({k:'d',x:X+rnd(-26,26)*z,y:Y+rnd(-6,6),vx:rnd(-38,38),vy:rnd(-40,-10),r:rnd(11,26)*z,l:rnd(.6,1.3)});},
spark:function(X,Y,n){for(var i=0;i<n;i++)A.add({k:'s',x:X,y:Y,vx:rnd(-260,260),vy:rnd(-340,-40),g:900,r:rnd(1.4,2.8),l:rnd(.2,.5)});},
flame:function(X,Y,z){if(calm)return;A.add({k:'f',x:X+rnd(-5,5)*z,y:Y,vx:rnd(-4,4),vy:rnd(-46,-26)*z,r:rnd(7,12)*z,l:rnd(.35,.6)});if(Math.random()<.08)A.add({k:'e',x:X,y:Y-8,vx:rnd(-6,20),vy:rnd(-70,-40),r:1.5,l:rnd(.8,1.6)});},
smoke:function(X,Y,z,dark){if(calm)return;A.add({k:dark?'M':'m',x:X,y:Y,vx:rnd(6,18),vy:rnd(-34,-22),r:14*z,l:rnd(3,4.6)});},
chips:function(X,Y,n,dir,c){for(var i=0;i<n;i++)A.add({k:'c',x:X+rnd(-30,30),y:Y-rnd(0,160),vx:dir*rnd(40,320),vy:rnd(-380,-100),g:900,r:rnd(5,15),a:rnd(0,6),c:c,l:rnd(.8,1.4)});},
text:function(X,Y,s,c,size,l){A.add({k:'n',x:X,y:Y,vx:0,vy:-26,s:s,c:c,z:size||26,l:l||2.2});},
step:function(dt){l=l.filter(function(f){f.t+=dt;if(f.t>f.l)return false;f.x+=f.vx*dt;f.y+=f.vy*dt;if(f.g)f.vy+=f.g*dt;if(f.k==='d')f.vx*=1-dt*1.5;if(f.k==='c')f.a+=dt*7;return true;});},
/** light: fire and sparks, before the smoke. soft: how strong dust and smoke are (night is softer) */
draw:function(x,soft,small){soft=soft==null?1:soft;x.globalCompositeOperation='lighter';l.forEach(function(f){var q=f.t/f.l,R;if(f.k==='f'){R=f.r*(1.2-q*.8);x.globalAlpha=(1-q)*.85;x.drawImage(B.flame,f.x-R,f.y-R*1.3,R*2,R*2.6);}else if(f.k==='e'){x.globalAlpha=1-q;x.fillStyle='#FFC56A';x.fillRect(f.x+Math.sin(f.t*3)*6,f.y,f.r*1.6,f.r*1.6);}else if(f.k==='s'){x.globalAlpha=1-q;x.strokeStyle='#FFDF9A';x.lineWidth=f.r;x.beginPath();x.moveTo(f.x,f.y);x.lineTo(f.x-f.vx*.03,f.y-f.vy*.03);x.stroke();}});x.globalCompositeOperation='source-over';
l.forEach(function(f){var q=f.t/f.l,R;if(f.k==='m'||f.k==='M'){R=f.r*(1+q*2.6);x.globalAlpha=Math.min(1,q*5)*(1-q)*.62*soft;x.drawImage(f.k==='m'?B.smoke:B.dark,f.x-R,f.y-R,R*2,R*2);}else if(f.k==='d'){R=f.r*(1+q);x.globalAlpha=(1-q)*(f.q||.44)*soft;x.drawImage(B.dust,f.x-R,f.y-R,R*2,R*2);}else if(f.k==='c'){x.globalAlpha=1-q*q;x.save();x.translate(f.x,f.y);x.rotate(f.a);x.fillStyle=f.c[0];x.fillRect(-f.r,-f.r*.35,f.r*2,f.r*.7);x.fillStyle=f.c[1];x.fillRect(-f.r,-f.r*.35,f.r*2,f.r*.22);x.restore();}});
l.forEach(function(f){if(f.k!=='n')return;var q=f.t/f.l,z=Math.max(f.z,small||0)*(q<.08?1.15:1);x.globalAlpha=q<.1?q/.1:1-Math.max(0,q-.6)/.4;x.font='800 '+Math.round(z)+'px Heebo,sans-serif';x.textAlign='center';x.direction=/[א-ת]/.test(f.s)?'rtl':'ltr';x.lineJoin='round';x.lineWidth=z*.22;x.strokeStyle='rgba(24,12,4,.85)';x.strokeText(f.s,f.x,f.y);x.fillStyle=f.c;x.fillText(f.s,f.x,f.y);});x.globalAlpha=1;}};return A;}

/** the view: box = element that fills the screen */
function View(box){var cv=el('canvas',{class:'a-cv','aria-hidden':'true'}),lay=el('div',{class:'a-lay'}),x=cv.getContext('2d',{alpha:false});box.append(cv,lay);
var V={x:960,y:544,z:1,w:0,h:0,r:1,cx:0,cy:0,free:null,scene:null,lay:lay,speed:1,hold:false},S=null,an=null,vel=null,raf=0,last=0,q=1,slow=0,cnt=0,dirty=true,sh=0,ct={x:0,y:0};
function F(){return V.free||{l:0,t:0,r:V.w,b:V.h};}
function BD(){return V.bound||{l:0,t:0,r:V.w,b:V.h};}
function minZ(){var f=BD();return S?Math.max((f.r-f.l)/S.W,(f.b-f.t)/S.H)*(S.over||1):1;}V.minZ=minZ;V.maxZ=function(){return Math.max(minZ()*1.15,S&&S.max||1.7);};
function lim(c){var f=F(),W=S?S.W:1920,H=S?S.H:1088,ax=(f.l+f.r)/2,ay=(f.t+f.b)/2;f=BD();c.z=clamp(c.z,minZ(),V.maxZ());c.x=clamp(c.x,(ax-f.l)/c.z,W-(f.r-ax)/c.z);c.y=clamp(c.y,(ay-f.t)/c.z,H-(f.b-ay)/c.z);return c;}
function centre(now){var f=F();ct.x=(f.l+f.r)/2;ct.y=(f.t+f.b)/2;if(now||calm){V.cx=ct.x;V.cy=ct.y;}}
function size(){var w=box.clientWidth,h=box.clientHeight;if(!w||!h)return;V.w=w;V.h=h;var d=Math.min(window.devicePixelRatio||1,2);V.r=Math.min(d,Math.sqrt(2.6e6/(w*h)))*q;cv.width=Math.round(w*V.r);cv.height=Math.round(h*V.r);if(V.onsize)V.onsize();centre(true);if(!an)Object.assign(V,lim({x:V.x,y:V.y,z:V.z}));dirty=true;}
V.size=size;
/** the free part of the screen, that no window covers */
V.setFree=function(f,now,bound){V.free=f;V.bound=bound===undefined?f:bound;centre(now);dirty=true;};
V.jump=function(c){an=null;vel=null;Object.assign(V,lim({x:c.x==null?V.x:c.x,y:c.y==null?V.y:c.y,z:c.z||V.z}));dirty=true;};
/** the camera travels. resolves when it is there */
V.go=function(c,ms){vel=null;var to=lim({x:c.x==null?V.x:c.x,y:c.y==null?V.y:c.y,z:c.z||V.z});if(calm||!ms){V.jump(to);return Promise.resolve();}if(an&&an.ok)an.ok();return new Promise(function(ok){an={a:{x:V.x,y:V.y,z:V.z},b:to,t:0,l:ms/1000,ok:ok};});};
V.dest=function(){return an?{x:an.b.x,y:an.b.y,z:an.b.z}:{x:V.x,y:V.y,z:V.z};};
V.follow=function(c,dt,k){an=null;var t=lim({x:c.x,y:c.y,z:c.z||V.z}),m=Math.min(1,dt*(k||2.4));V.x+=(t.x-V.x)*m;V.y+=(t.y-V.y)*m;V.z+=(t.z-V.z)*m;dirty=true;};
V.shake=function(v){if(!calm)sh=Math.max(sh,v);};
V.toWorld=function(sx,sy){return[(sx-V.cx)/V.z+V.x,(sy-V.cy)/V.z+V.y];};V.toScreen=function(X,Y){return[(X-V.x)*V.z+V.cx,(Y-V.y)*V.z+V.cy];};
/* hands */
var pt={},n=0,moved=false,p0=null,lt=0;V.dragged=function(){return moved;};
function mid(){var k=Object.keys(pt),a=pt[k[0]],b=pt[k[1]]||a;return{x:(a.x+b.x)/2,y:(a.y+b.y)/2,d:Math.hypot(a.x-b.x,a.y-b.y)};}
function at(e){var b=box.getBoundingClientRect();return{x:e.clientX-b.left,y:e.clientY-b.top};}
lay.addEventListener('pointerdown',function(e){if(e.button>0||(S&&S.locked))return;pt[e.pointerId]=at(e);n=Object.keys(pt).length;if(n===1)moved=false;p0=mid();vel=null;lt=performance.now();});
window.addEventListener('pointermove',function(e){if(!pt[e.pointerId])return;pt[e.pointerId]=at(e);var m=mid();if(!moved&&Math.hypot(m.x-p0.x,m.y-p0.y)<9&&n<2)return;moved=true;an&&an.ok&&an.ok();an=null;var W=V.toWorld(p0.x,p0.y),z=n>1&&p0.d>10?V.z*m.d/p0.d:V.z,c=lim({x:0,y:0,z:z});z=c.z;var t=lim({x:W[0]-(m.x-V.cx)/z,y:W[1]-(m.y-V.cy)/z,z:z}),now=performance.now(),dt=Math.max(8,now-lt)/1000;vel={x:(t.x-V.x)/dt,y:(t.y-V.y)/dt};lt=now;Object.assign(V,t);p0=m;dirty=true;if(V.ondrag)V.ondrag();});
function up(e){if(!pt[e.pointerId])return;delete pt[e.pointerId];n=Object.keys(pt).length;if(n)p0=mid();else{if(performance.now()-lt>90)vel=null;setTimeout(function(){moved=false;},0);}}
window.addEventListener('pointerup',up);window.addEventListener('pointercancel',up);
lay.addEventListener('click',function(e){if(moved){e.stopPropagation();e.preventDefault();return;}if(e.target===lay&&S&&S.tap){var a=at(e),w=V.toWorld(a.x,a.y);S.tap(w[0],w[1]);}},true);
lay.addEventListener('wheel',function(e){e.preventDefault();if(S&&S.locked)return;an=null;var a=at(e),W=V.toWorld(a.x,a.y),z=lim({x:0,y:0,z:V.z*Math.exp(-e.deltaY*.0014)}).z;Object.assign(V,lim({x:W[0]-(a.x-V.cx)/z,y:W[1]-(a.y-V.cy)/z,z:z}));dirty=true;},{passive:false});
document.addEventListener('keydown',function(e){if(!S||S.locked||e.target.closest('dialog,.a-win,input'))return;var k={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[e.key];if(k){e.preventDefault();V.go({x:V.x+k[0]*170/V.z,y:V.y+k[1]*170/V.z},220);}});
/* buttons on the picture: {n:element, x, y, w, h}. x,y = lower middle in the world */
var tags=[];V.tag=function(n,x,y,o){var t=Object.assign({n:n,x:x,y:y},o||{});tags.push(t);lay.append(n);dirty=true;return t;};V.clear=function(){tags=[];lay.textContent='';};V.touch=function(){dirty=true;};
function put(){tags.forEach(function(t){var p=V.toScreen(t.x,t.y);if(t.w){var w=t.w*V.z,h=t.h*V.z;t.n.style.width=w.toFixed(1)+'px';t.n.style.height=h.toFixed(1)+'px';p[0]-=w/2;p[1]-=h;}t.n.style.transform='translate('+p[0].toFixed(1)+'px,'+p[1].toFixed(1)+'px)';});}
V.set=function(s){S=V.scene=s;an=null;vel=null;V.clear();if(s&&s.enter)s.enter(V);centre(true);run();};
function frame(dt){if(an){an.t+=dt/an.l;var p=Math.min(1,an.t),e=p<.5?4*p*p*p:1-Math.pow(-2*p+2,3)/2,a=an.a,b=an.b;V.x=a.x+(b.x-a.x)*e;V.y=a.y+(b.y-a.y)*e;V.z=a.z*Math.pow(b.z/a.z,e);dirty=true;if(p>=1){var o=an.ok;an=null;o();}}
else if(vel&&!n){Object.assign(V,lim({x:V.x+vel.x*dt,y:V.y+vel.y*dt,z:V.z}));var m=Math.exp(-dt*5);vel.x*=m;vel.y*=m;if(Math.hypot(vel.x,vel.y)<8)vel=null;dirty=true;}
if(Math.abs(ct.x-V.cx)+Math.abs(ct.y-V.cy)>.5){var g=Math.min(1,dt*9);V.cx+=(ct.x-V.cx)*g;V.cy+=(ct.y-V.cy)*g;dirty=true;}
sh=Math.max(0,sh-dt*26);var s=S;if(s.update)s.update(dt*V.speed,V);x.setTransform(V.r,0,0,V.r,0,0);x.globalAlpha=1;x.globalCompositeOperation='source-over';if(V.free||s.bare){x.fillStyle='#0D0A08';x.fillRect(0,0,V.w,V.h);}
x.setTransform(V.z*V.r,0,0,V.z*V.r,(V.cx-V.x*V.z+rnd(-.5,.5)*sh)*V.r,(V.cy-V.y*V.z+rnd(-.5,.5)*sh)*V.r);s.draw(x,dt*V.speed,V);if(dirty){put();dirty=false;}}
function loop(t){raf=0;if(document.hidden||!S){last=0;return;}raf=requestAnimationFrame(loop);if(V.hold){last=t;return;}var dt=last?(t-last)/1000:.016;last=t;
if(dt<.25&&!window.AQ){slow+=dt;if(++cnt>=50){if(slow/cnt>.034&&q>.6){q*=.8;size();}cnt=0;slow=0;}}frame(Math.min(.05,dt));}
function run(){if(!raf&&S)raf=requestAnimationFrame(loop);}V.run=run;V.frame=frame;
document.addEventListener('visibilitychange',run);window.addEventListener('pageshow',run);new ResizeObserver(size).observe(box);size();return V;}
window.AV={View:View,Air:Air,load:load,IM:IM,B:B,rnd:rnd,clamp:clamp,tint:tint,flag:flag,calm:calm};
})();
