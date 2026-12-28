// one canvas for all the places inside: the forge, the hall, the harbour, the tower.
// a place is an object {size:[w,h] or function, fx, fy, tick(dt), draw(g), over(g), down(p), move(p), up(p), free:[top,bottom]}
// Stage.show(place) Stage.hide()   everything is drawn in the units of the painting; cam looks at a point of it
(function(){
var calm=matchMedia('(prefers-reduced-motion: reduce)').matches,TAU=6.2832,R=Math.random,cv=$('#in'),g=cv.getContext('2d'),SP=Scene.SP;
var S0=window.Stage={W:0,H:0,D:1,T:0,cam:{x:0,y:0,z:1,tx:0,ty:0,tz:1,k:1},shake:0,flash:0,on:null,calm:calm,SP:SP,hold:0,slow:1},ps=[],nums=[],IM={},last=0,run=false;
S0.im=function(n){var i=IM[n];if(!i){i=IM[n]=new Image();i.decoding='async';i.src=BASE+'img/'+n;}return i;};
S0.ok=function(i){return i&&i.complete&&i.naturalWidth;};
S0.wait=function(l){return Promise.race([Promise.all(l.map(function(n){var i=S0.im(n);return i.decode?i.decode().catch(function(){}):0;})),new Promise(function(r){setTimeout(r,6000);})]);};
function dims(){var s=S0.on.size;return typeof s==='function'?s():s||[1920,1088];}
function size(){S0.W=cv.clientWidth;S0.H=cv.clientHeight;if(!S0.W||!S0.on)return;S0.D=Math.min(devicePixelRatio||1,S0.W<800?2:1.5,Math.sqrt(2400000/(S0.W*S0.H)));cv.width=Math.round(S0.W*S0.D);cv.height=Math.round(S0.H*S0.D);if(S0.on.resize)S0.on.resize();clamp();var c=S0.cam;c.x=c.tx;c.y=c.ty;c.z=c.tz;}
S0.size=size;
// the smallest zoom at which the painting still covers the screen
S0.cover=function(){var d=dims();return Math.max(S0.W/d[0],S0.H/d[1]);};
function clamp(){var d=dims(),c=S0.cam;c.tz=S0.cover()*c.k;var w=S0.W/c.tz/2,h=S0.H/c.tz/2;c.tx=Math.max(w,Math.min(d[0]-w,c.tx));c.ty=Math.max(h,Math.min(d[1]-h,c.ty));}
// look at a point, k = how much closer than the whole painting
S0.look=function(x,y,k,now){var c=S0.cam;c.tx=x;c.ty=y;c.k=k||1;clamp();if(now){c.x=c.tx;c.y=c.ty;c.z=c.tz;}};
S0.at=function(x,y){var c=S0.cam;return[S0.W/2+(x-c.x)*c.z,S0.H/2+(y-c.y)*c.z];};
S0.to=function(px,py){var c=S0.cam;return[(px-S0.W/2)/c.z+c.x,(py-S0.H/2)/c.z+c.y];};
S0.vis=function(){var c=S0.cam;return{w:S0.W/c.tz,h:S0.H/c.tz,x0:c.tx-S0.W/c.tz/2,x1:c.tx+S0.W/c.tz/2,y0:c.ty-S0.H/c.tz/2,y1:c.ty+S0.H/c.tz/2};};
// ---- small things that fly. s = size factor for places where the units are bigger or smaller
S0.spark=function(x,y,n,p,o){o=o||{};if(calm)n=Math.min(3,n);p=p||1;for(var i=0;i<n;i++){var a=o.a===undefined?R()*TAU:o.a+(R()-.5)*(o.w||1),v=(90+R()*430)*p;ps.push({t:'sp',x:x,y:y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-80*p,l:.28+R()*.62,a:0,z:(1.2+R()*2.2)*(o.z||1),c:o.c||0,f:o.floor});}};
S0.steam=function(x,y,n,o){if(calm)return;o=o||{};for(var i=0;i<n;i++)ps.push({t:'st',x:x+(R()-.5)*(o.w||20),y:y,vx:(o.vx||0)+(R()-.5)*(o.s||60),vy:(o.vy===undefined?-70:o.vy)*(.6+R()*.8),l:(o.l||1.1)*(.7+R()*.6),a:0,z:(o.z||16)*(.7+R()*.7),k:o.k||.5,dark:o.dark});};
S0.ember=function(x,y,o){if(!calm)ps.push({t:'em',x:x,y:y,vx:(R()-.3)*40,vy:-30-R()*60,l:2+R()*2.5,a:0,z:1.4+R()*2.2,c:o||0});};
S0.ring=function(x,y,r,c){ps.push({t:'ri',x:x,y:y,vx:0,vy:0,l:.45,a:0,z:r,c:c||'255,214,150'});};
S0.glow=function(x,y,r,l,c){ps.push({t:'gl',x:x,y:y,vx:0,vy:0,l:l||.3,a:0,z:r,c:c||0});};
// a real piece of a painting, flying off
S0.chunk=function(o){o.t='ch';o.a=0;o.r=o.r||0;ps.push(o);};
S0.num=function(x,y,t,c,big,sub){nums.push({x:x,y:y,t:t,c:c||'#FFE3A8',b:big||1,a:0,u:sub});if(nums.length>14)nums.shift();};
S0.clear=function(){ps=[];nums=[];S0.shake=0;S0.flash=0;};
S0.kick=function(v){S0.shake=Math.max(S0.shake,calm?0:v);};
function parts(dt,front){for(var i=ps.length-1;i>=0;i--){var p=ps[i],add=p.t!=='st'&&p.t!=='ch';if(add!==front)continue;p.a+=dt;if(p.a>=p.l){ps.splice(i,1);continue;}var k=p.a/p.l;
if(p.t==='sp'){p.vy+=760*dt;p.vx*=1-dt*1.1;p.x+=p.vx*dt;p.y+=p.vy*dt;if(p.f&&p.y>p.f&&p.vy>0){p.y=p.f;p.vy*=-.38;p.vx*=.6;}g.globalAlpha=1-k*k;g.lineCap='round';g.lineWidth=p.z*2.2;g.strokeStyle=p.c?'rgba(90,190,240,.5)':'rgba(255,120,30,.55)';g.beginPath();g.moveTo(p.x,p.y);g.lineTo(p.x-p.vx*.035,p.y-p.vy*.035);g.stroke();g.lineWidth=p.z;g.strokeStyle=p.c?'#E2F8FF':'#FFF0C8';g.stroke();}
else if(p.t==='st'){p.vx*=1-dt*1.4;p.vy*=1-dt*.7;p.x+=p.vx*dt;p.y+=p.vy*dt;var z=p.z*(1+k*3.4);g.globalAlpha=Math.min(1,k*7)*(1-k)*p.k;g.drawImage(p.dark?SP.smoke:WH,p.x-z,p.y-z,z*2,z*2);}
else if(p.t==='em'){p.x+=(p.vx+Math.sin(S0.T*2+p.z*9)*14)*dt;p.y+=p.vy*dt;g.globalAlpha=Math.sin(k*3.14)*(.6+.4*Math.sin(S0.T*13+p.z*5));g.drawImage(p.c?SP.cold:SP.hot,p.x-p.z*3,p.y-p.z*3,p.z*6,p.z*6);}
else if(p.t==='ri'){var r=p.z*(.2+k*.75);g.globalAlpha=(1-k)*.9;g.strokeStyle='rgba('+p.c+',.9)';g.lineWidth=2+(1-k)*7;g.beginPath();g.ellipse(p.x,p.y,r,r*(p.flat||.42),0,0,TAU);g.stroke();}
else if(p.t==='gl'){g.globalAlpha=(1-k);var q=p.z*(.7+k*.5);g.drawImage(p.c?SP.cold:SP.hot,p.x-q,p.y-q,q*2,q*2);}
else{p.vy+=1150*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.r+=(p.vr||0)*dt;if(p.f&&p.y>p.f&&p.vy>0){p.y=p.f;p.vy*=-.32;p.vx*=.55;p.vr*=.4;}g.globalAlpha=k>.75?(1-k)*4:1;g.save();g.translate(p.x,p.y);g.rotate(p.r);if(p.m)g.scale(-1,1);g.drawImage(p.i,p.sx,p.sy,p.sw,p.sh,-p.w/2,-p.h/2,p.w,p.h);g.restore();}}g.globalAlpha=1;}
var WH=(function(){var d=document.createElement('canvas');d.width=d.height=64;var x=d.getContext('2d'),q=x.createRadialGradient(32,32,0,32,32,32);q.addColorStop(0,'rgba(226,228,230,.62)');q.addColorStop(.4,'rgba(200,204,208,.28)');q.addColorStop(1,'rgba(180,186,192,0)');x.fillStyle=q;x.fillRect(0,0,64,64);return d;})();
function texts(dt){if(!nums.length)return;var c=S0.cam;nums=nums.filter(function(n){n.a+=dt;return n.a<1.25;});nums.forEach(function(n){var k=n.a/1.25,p=S0.at(n.x,n.y),z=(S0.W<800?24:32)*n.b*(k<.1?.5+k*6:k<.18?1.1-(k-.1)*1.2:1);g.globalAlpha=k>.6?1-(k-.6)/.4:1;g.textAlign='center';g.direction=/[\u0590-\u05ff]/.test(n.t)?'rtl':'ltr';g.font='900 '+z+'px "Frank Ruhl Libre",serif';g.lineJoin='round';g.lineWidth=z*.2;g.strokeStyle='rgba(8,6,5,.86)';var x=Math.max(z*1.2,Math.min(S0.W-z*1.2,p[0])),y=p[1]-k*46;g.strokeText(n.t,x,y);g.fillStyle=n.c;g.fillText(n.t,x,y);if(n.u){g.font='700 '+z*.55+'px Heebo,Arial';g.direction=/[\u0590-\u05ff]/.test(n.u)?'rtl':'ltr';g.strokeText(n.u,x,y+z*.72);g.fillText(n.u,x,y+z*.72);}});g.globalAlpha=1;}
// a painted light that breathes
S0.light=function(x,y,r,a,cold,f){g.globalCompositeOperation='lighter';g.globalAlpha=a*(calm?1:.82+.1*Math.sin(S0.T*(f||2.3)+x)+.08*Math.sin(S0.T*(f||2.3)*3.7+y));var i=cold?SP.cold:SP.warm;g.drawImage(i,x-r,y-r,r*2,r*2);g.globalAlpha=1;g.globalCompositeOperation='source-over';};
S0.shadow=function(x,y,w,h,a){g.globalAlpha=a||.75;g.drawImage(SP.dark,x-w/2,y-h/2,w,h);g.globalAlpha=1;};
S0.rain=function(x0,y0,x1,y1,n,a){if(calm)return;g.save();g.beginPath();g.rect(x0,y0,x1-x0,y1-y0);g.clip();g.strokeStyle='rgba(176,205,226,.55)';g.lineWidth=1.3;g.globalAlpha=a||.4;g.beginPath();for(var i=0;i<n;i++){var h=y1-y0,w=x1-x0,x=x0+(i*97.31%w),y=y0+((i*53.7+S0.T*(820+i%5*130))%(h+40))-20;g.moveTo(x,y);g.lineTo(x-4,y+22+i%4*7);}g.stroke();g.restore();g.globalAlpha=1;};
function frame(t){if(!run)return;requestAnimationFrame(frame);var v=S0.on;if(!v||document.hidden||!S0.W)return;if(t-last<(calm?60:15))return;var raw=Math.min(.05,(t-last)/1000);last=t;
if(S0.hold>0){S0.hold-=raw;raw=raw*.06;}var dt=raw*S0.slow;S0.T+=dt;if(!v.paused){v.tick(dt);}else dt=0;
var c=S0.cam,e=1-Math.pow(v.ease||.004,raw);clamp();c.x+=(c.tx-c.x)*e;c.y+=(c.ty-c.y)*e;c.z+=(c.tz-c.z)*e;S0.shake=Math.max(0,S0.shake-raw*42);S0.flash=Math.max(0,S0.flash-raw*2.6);
var z=c.z*S0.D,sx=(R()-.5)*S0.shake,sy=(R()-.5)*S0.shake;g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;g.globalCompositeOperation='source-over';g.fillStyle='#07090D';g.fillRect(0,0,cv.width,cv.height);
g.setTransform(z,0,0,z,(S0.W/2+sx)*S0.D-c.x*z,(S0.H/2+sy)*S0.D-c.y*z);v.draw(g);parts(dt,false);if(v.mid)v.mid(g);g.globalCompositeOperation='lighter';parts(dt,true);g.globalCompositeOperation='source-over';g.globalAlpha=1;
if(ps.length>420)ps.splice(0,ps.length-420);g.setTransform(S0.D,0,0,S0.D,0,0);if(S0.flash>0){g.globalCompositeOperation='lighter';g.globalAlpha=Math.min(.4,S0.flash*.28);g.fillStyle=S0.fc||'#FFCF8A';g.fillRect(0,0,S0.W,S0.H);g.globalCompositeOperation='source-over';g.globalAlpha=1;}if(v.over)v.over(g);texts(dt||raw*.2);}
S0.g=g;
S0.show=function(v){S0.clear();S0.on=v;S0.hold=0;S0.slow=1;cv.hidden=false;size();if(!run){run=true;last=performance.now();requestAnimationFrame(frame);}};
S0.hide=function(){run=false;S0.on=null;cv.hidden=true;S0.clear();};
// ---- fingers
function pt(e){var r=cv.getBoundingClientRect(),p=S0.to(e.clientX-r.left,e.clientY-r.top);return{x:p[0],y:p[1],px:e.clientX-r.left,py:e.clientY-r.top};}
var dn=null;cv.addEventListener('pointerdown',function(e){if(!S0.on)return;e.preventDefault();dn=pt(e);try{cv.setPointerCapture(e.pointerId);}catch(x){}if(S0.on.down)S0.on.down(dn);});
cv.addEventListener('pointermove',function(e){if(dn&&S0.on&&S0.on.move)S0.on.move(pt(e),dn);});
cv.addEventListener('pointerup',function(e){var d=dn;dn=null;if(d&&S0.on&&S0.on.up)S0.on.up(pt(e),d);});cv.addEventListener('pointercancel',function(e){var d=dn;dn=null;if(d&&S0.on&&S0.on.up)S0.on.up(d,d);});cv.addEventListener('contextmenu',function(e){e.preventDefault();});
if(window.ResizeObserver)new ResizeObserver(size).observe(cv);else addEventListener('resize',size);
})();
