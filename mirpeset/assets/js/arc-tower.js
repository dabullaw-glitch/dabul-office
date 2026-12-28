// Melon tower. The tower is a chain of joints: every joint feels the real weight above it, springs back, and slips when the weight passes its support
(function(){
var GR=900,KEEP=7,KIND={oval:{w:138,h:107,m:1.15},long:{w:146,h:92,m:1.05},half:{w:134,h:84,m:.7,top:.78},small:{w:86,h:92,m:.55}};
Object.keys(KIND).forEach(function(k){var d=KIND[k];d.e=d.h*(d.top||.94);});
var JUICE=['#E8344A','#F2566A','#C81F38','#FF8A93'],SEED='#1B1210',WORD=['יפה','מדויק','מושלם','איזה דיוק','בלתי נתפס'];
var S;
function fresh(){return{T:[{k:'oval',dx:0,a:0,w:0,x:0,y:0,f:0,sq:0}],free:[],drops:[],lives:3,streak:0,n:0,ph:-1.2,hang:null,fall:null,cy:null,cx:0,wind:0,windT:0,windNext:9,dying:0,slow:1,birds:0,best:0,kt:null,kn:7};}
function next(G){var r=Math.random(),n=S.n,k=r<.36?'oval':r<.66?'long':r<.86||n<6?'half':'small';if(n<2)k='oval';S.hang={k:k,in:0,flip:Math.random()<.5};}
/* positions of all melons from the table up. returns the contact point on top */
function pose(){var x=0,y=0,a=0,i,m,d;for(i=0;i<S.T.length;i++){m=S.T[i];d=KIND[m.k];var c=Math.cos(a),s=Math.sin(a);x+=m.dx*c;y+=m.dx*s;a+=m.a;m.px=x;m.py=y;m.f=a;m.x=x+Math.sin(a)*d.e/2;m.y=y-Math.cos(a)*d.e/2;x+=Math.sin(a)*d.e;y-=Math.cos(a)*d.e;}return{x:x,y:y,a:a};}
/* per joint: gravity torque + wind, against a spring and friction */
function wobble(G,dt){var T=S.T,n=T.length,b=Math.max(1,n-KEEP),M=0,MX=0,i,j,m,cut=0;
 for(i=n-1;i>=b;i--){m=T[i];M+=KIND[m.k].m;MX+=KIND[m.k].m*m.x;var I=0,Y=0;for(j=i;j<n;j++){var o=T[j],mm=KIND[o.k].m,rx=o.x-m.px,ry=o.y-m.py;I+=mm*(rx*rx+ry*ry);Y+=mm*Math.abs(ry);}
  var up=n-1-i,X=MX/M-m.px,k=GR*Y*(3.4+up*1.5),damp=I*(1.7+.12*up);
  m.w+=((GR*M*X+S.wind*M*Math.abs(Y/M)*.24-k*m.a)-damp*m.w)/I*dt;
  var half=.47*Math.min(KIND[m.k].w,KIND[T[i-1].k].w*1.05);if(Math.abs(X)>half||Math.abs(m.a)>.62)cut=i;m.load=Math.abs(X)/half;}
 for(i=b;i<n;i++)T[i].a+=T[i].w*dt;
 for(i=0;i<n;i++){m=T[i];if(m.sq)m.sq=Math.abs(m.sq)<.002&&Math.abs(m.sv)<.02?0:(m.sv+=(-420*m.sq-13*m.sv)*dt,m.sq+m.sv*dt);}
 return cut;}
function topple(G,i){var T=S.T,fell=T.splice(i);S.n=T.length-1;S.lives--;S.streak=0;S.dying=S.lives>0?1.7:2.1;S.slow=.4;S.hang=null;S.fall=null;S.windT=0;fell.forEach(function(m,j){var d=KIND[m.k],s=m.x>=(fell[0].px)?1:-1;S.free.push({k:m.k,x:m.x,y:m.y,vx:s*(50+j*34)+m.w*60,vy:-30-j*8,r:m.f,vr:s*(1.2+j*.25),flip:m.flip});});G.sfx('whoosh',.6);G.shake(6);G.say(i<3?'המגדל קורס':'החלק העליון נופל',1.4);}
function smash(G,b){var d=KIND[b.k];G.burst(b.x,b.y+d.h*.2,{n:26,color:JUICE,speed:420,size:8,life:.8,grav:900,ang:-1.57,spread:2.9,w:50});G.burst(b.x,b.y,{n:9,color:SEED,speed:330,size:4,life:.8,grav:900,ang:-1.57,spread:2.6});G.ring(b.x,b.y+d.h*.3,{r:86,color:'rgba(255,190,190,.8)',life:.35});
 for(var i=0;i<3;i++)S.free.push({k:i?'slice':'half',bit:1,x:b.x+(i-1)*24,y:b.y-6,vx:(i-1)*170+G.rnd(-60,60),vy:-G.rnd(220,420),r:G.rnd(-1,1),vr:G.rnd(-6,6),s:G.rnd(.42,.6)});
 for(i=0;i<5;i++)if(S.drops.length<26)S.drops.push({x:b.x+G.rnd(-90,90),y:G.rnd(-3,16),r:G.rnd(4,13),c:G.pick(JUICE)});
 G.sfx('break',.6);G.noise({d:.35,f:420,f2:120,v:.3,q:.6});G.shake(7);}
function half(G){return Math.min(G.w/2+200,482*sc(G));}
function sc(G){return Math.max(G.w/1088,.6);}
function base(G){return G.h>G.w?118:104;}
function place(G,f,t){var top=S.T[S.T.length-1],dx=(f.x-t.x)*Math.cos(t.a)+0,d=KIND[f.k],lim=.42*Math.min(d.w,KIND[top.k].w),perfect=Math.abs(dx)<8;
 if(Math.abs(dx)>lim)return false;
 if(perfect)dx*=.15;var m={k:f.k,dx:dx,a:f.r*.35-t.a*.25,w:0,flip:f.flip,sq:.1,sv:-1.2};S.T.push(m);pose();S.n=S.T.length-1;S.top=Math.max(S.top||0,S.n);G.reach('h',S.n);if(S.windT>0)G.count('wind');
 var n=S.T.length,b=Math.max(1,n-KEEP);for(var i=b;i<n;i++){var q=S.T[i],r=Math.max(60,Math.hypot(m.x-q.px,m.y-q.py));q.w=perfect?q.w*.35:q.w+G.clamp((m.x-q.px)/r/r*150,-.9,.9)*(1/(1+(n-1-i)*.5));if(perfect)q.a*=.8;}
 for(i=n-2;i>=0&&i>n-6;i--){S.T[i].sq=.05/(n-1-i);S.T[i].sv=0;}
 var pts=1;if(perfect){S.streak++;G.count('perfect');G.reach('streak',S.streak);if(S.streak===3||S.streak===7)G.slowmo(.35,.4);pts=1+Math.min(5,S.streak);G.ring(m.px,m.py,{r:120,color:'#F3D488',life:.5});G.burst(m.px,m.py,{n:16,color:['#F3D488','#fff'],speed:260,size:5,life:.5,kind:'spark',grav:100});G.sfx('gem',Math.pow(1.06,Math.min(9,S.streak)));if(S.streak>1)G.say(WORD[Math.min(4,S.streak-1)],.9);G.freeze(.03);}
 else{S.streak=0;G.burst(m.px,m.py,{n:7,color:['#d9c9a8','#b9a883'],speed:120,size:6,life:.4,kind:'smoke',grav:0});}
 G.sfx('land',1.1-Math.min(.35,S.n*.01));G.add(pts);G.pop(m.x+d.w*.55,m.y-20,'+'+pts,{color:perfect?'#F3D488':'#fff',size:perfect?38:30});
 if(S.n%10===0&&S.n===S.top)G.say(S.n+' אבטיחים',1.5);return true;}
function lose(G){S.lives--;S.streak=0;if(S.lives<=0){S.dying=1.3;S.hang=null;}else G.say(S.lives===1?'נשאר אחד רזרבי':'נשארו שני רזרביים',1.1);}
function drop(G){if(!S.hang||S.fall||S.dying||S.hang.in<.55)return;var h=S.hang;S.fall={k:h.k,flip:h.flip,x:h.x,y:h.y,vx:h.vx*.16,vy:40,r:h.r,vr:-h.r*1.5};S.hang=null;G.sfx('whoosh',.8);}
function hud(G){G.hud('גובה '+S.n+', רזרביים '+Math.max(0,S.lives));}
function swing(G,dt){S.ph+=dt*(1.75+Math.min(1.55,S.n*.034));var h=S.hang;if(!h)return;h.in=Math.min(1,h.in+dt*3);var A=Math.min(G.w*.5-60,120+Math.min(70,S.n*2.6)),gust=S.wind*.06,e=1-Math.pow(1-h.in,3),y=S.cy+(G.h>G.w?178:118)-(1-e)*230;h.x=S.cx+Math.sin(S.ph)*A+gust;h.y=y+Math.cos(S.ph*2)*6;h.vx=Math.cos(S.ph)*A*1.9;h.r=-Math.sin(S.ph)*.16;}
function camera(G,dt,snap){var t=pose(),low=-(G.h-base(G)),y=Math.min(low,t.y-G.h*(G.h>G.w?.56:.62));if(G.state==='ready')y=low;if(S.dying&&S.free.length&&S.lives<=0)y=Math.min(low,Math.max(y,(S.free[0].y||0)-G.h*.6));if(S.cy===null||snap)S.cy=y;S.cy=G.damp(S.cy,y,S.dying?4.5:3.4,dt);S.cx=G.damp(S.cx,G.clamp(t.x*.75,-400,400),2,dt);G.cam.y=S.cy;G.cam.x=S.cx-G.w/2;}
function world(G,dt0){var dt=dt0*S.slow,i,b,cut;S.slow=G.damp(S.slow,1,1.4,dt0);pose();
 if(!S.dying){cut=wobble(G,dt);var t=pose();if(cut&&G.state==='play')topple(G,cut);
 var f=S.fall;if(f){f.vy+=1900*dt;f.x+=f.vx*dt;f.y+=f.vy*dt;f.r+=f.vr*dt;var d=KIND[f.k];if(!f.miss&&f.y+d.h/2>=t.y-2){if(place(G,f,t)){S.fall=null;next(G);}else{f.miss=1;var top=KIND[S.T[S.T.length-1].k],s=f.x>t.x?1:-1;if(Math.abs(f.x-t.x)<(d.w+top.w)*.46){f.vx=s*190;f.vy*=.25;f.vr=s*4;S.T[S.T.length-1].w-=s*.25;G.sfx('land',.8);G.burst(f.x-s*40,t.y,{n:8,color:JUICE,speed:180,size:5});}G.sfx('hit',.7);}}
  if(f.miss&&(f.y+d.h*.4>0||f.y>S.cy+G.h+260)){if(f.y+d.h*.4>0)smash(G,f);S.fall=null;lose(G);if(!S.dying)next(G);}}}
 else{wobble(G,dt);S.dying-=dt0;if(S.dying<=0&&S.lives>0){S.dying=0;S.T.forEach(function(m){m.w=0;});next(G);G.say(S.lives===1?'נשאר אחד רזרבי':'ממשיכים מכאן',1.1);}else if(S.dying<=0&&G.state==='play'){S.dying=0;G.over({title:S.top>=25?'איזה מגדל':'המגדל נגמר',line:S.top===1?'הגעתם לגובה של אבטיח אחד.':'הגעתם לגובה של '+(S.top||0)+' אבטיחים.',win:S.top>=25,wait:.2,share:'בניתי מגדל של '+(S.top||0)+' אבטיחים. מי עולה יותר גבוה?'});}}
 for(i=S.free.length-1;i>=0;i--){b=S.free[i];b.vy+=1150*dt;b.x+=b.vx*dt;b.y+=b.vy*dt;b.r+=b.vr*dt;if(b.bit){if(b.y>-14&&b.vy>0&&Math.abs(b.x)<half(G)){b.y=-14;b.vy*=-.3;b.vx*=.6;b.vr*=.4;if(Math.abs(b.vy)<40)b.vy=0;}if(b.y>400)S.free.splice(i,1);}else if(b.y+KIND[b.k].h*.4>0&&Math.abs(b.x)<half(G)+60){S.free.splice(i,1);smash(G,b);}else if(b.y>420)S.free.splice(i,1);}}
function wind(G,dt){if(S.n<9||S.dying){S.wind=G.damp(S.wind,0,2,dt);return;}S.windNext-=dt;if(S.windNext<0){S.windT=2.6;S.dir=Math.random()<.5?-1:1;S.windNext=G.rnd(8,13);G.say(S.dir>0?'רוח ימינה':'רוח שמאלה',1.1);G.sfx('whoosh',.45);}
 S.windT-=dt;var p=S.windT>0?S.dir*Math.sin(Math.PI*(1-S.windT/2.6))*Math.min(330,150+S.n*5):0;S.wind=G.damp(S.wind,p,5,dt);if(S.windT>0&&Math.random()<dt*22)G.burst(S.cx-S.dir*G.w*.5,S.cy+G.rnd(0,G.h),{n:1,kind:'leaf',color:['#7C9A3C','#A9B94E','#C9A24A'],speed:20,vx:S.dir*430,size:9,life:2.2,grav:30});}
/* a kite crosses under the rope: a melon that touches it on the way down is pushed aside */
function kite(G,dt){var k=S.kt;if(!k){if(S.n<5||S.dying)return;S.kn-=dt;if(S.kn>0)return;S.kn=G.rnd(9,14);var d=Math.random()<.5?-1:1;S.kt={d:d,x:-d*(G.w/2+90),h:G.h>G.w?G.rnd(330,400):G.rnd(210,250),t:0,v:G.rnd(105,140)+Math.min(60,S.n*2),r:0,vr:0,hit:0};G.sfx('whoosh',1.3);if(!S.ks){S.ks=1;G.say('עפיפון בדרך',1.2);}return;}
 k.t+=dt;k.x+=k.d*k.v*dt*(k.hit?2.6:1);k.r+=k.vr*dt;if(k.hit)k.h-=170*dt;k.wx=S.cx+k.x;k.wy=S.cy+k.h+Math.sin(k.t*2.4)*22;var f=S.fall;if(f&&!k.hit&&!f.miss&&Math.abs(f.x-k.wx)<78&&Math.abs(f.y-k.wy)<64){k.hit=1;k.vr=k.d*7;f.vx+=k.d*165;f.vr+=k.d*1.6;f.vy*=.8;G.sfx('bounce',1.4);G.shake(4);G.burst(k.wx,k.wy,{n:12,kind:'leaf',color:['#C9342E','#F3E3C0','#8E1F1B'],speed:260,size:8,life:.9,grav:200});}
 if(Math.abs(k.x)>G.w/2+150)S.kt=null;}
function kiteDraw(G,c){var k=S.kt;if(!k||k.wx===undefined)return;c.save();c.strokeStyle='rgba(255,250,235,.6)';c.lineWidth=1.4;c.beginPath();c.moveTo(k.wx,k.wy+10);c.quadraticCurveTo(k.wx-k.d*90,k.wy+190,k.wx-k.d*240,k.wy+G.h);c.stroke();c.restore();G.sprite(c,'kite','k',k.wx,k.wy+56,{h:112,rot:k.r+Math.sin(k.t*2.4)*.16-k.d*.12,flip:k.d<0});}
/* drawing */
/* paint something heavy once, at the exact size of the screen */
var BAKE=null,BKEY='';
function bake(G,w,h,fn){var k=G.canvas.width/G.w,W=Math.ceil(w*k),H=Math.ceil(h*k),key=W+'x'+H+'x'+G.w.toFixed(1);if(key!==BKEY){BKEY=key;BAKE=document.createElement('canvas');BAKE.width=W;BAKE.height=H;var c=BAKE.getContext('2d',{alpha:false});c.imageSmoothingQuality='high';c.scale(k,k);fn(c);}return BAKE;}
var CL=[];for(var i=0;i<16;i++)CL.push({x:((i*577)%1000)/1000,y:760+i*330+(i*271)%150,f:['a','b','c'][i%3],s:.7+((i*37)%10)/14,v:6+(i*13)%11});
function mix(a,b,t){return'rgb('+a.map(function(v,i){return Math.round(v+(b[i]-v)*t);}).join(',')+')';}
var SKY=[[0,[54,105,188]],[1700,[33,70,150]],[3400,[70,54,122]],[5000,[24,26,62]],[8000,[8,10,28]]];
function sky(h){for(var i=1;i<SKY.length;i++)if(h<SKY[i][0])return mix(SKY[i-1][1],SKY[i][1],(h-SKY[i-1][0])/(SKY[i][0]-SKY[i-1][0]));return mix(SKY[4][1],SKY[4][1],0);}
function back(G,c){var s=sc(G),low=-(G.h-base(G)),up=Math.max(0,low-S.cy),lim=230,lift=up<lim?up:lim+(up-lim)*.62,y=G.h-base(G)-1712*s+lift,iw=1088*s,x=G.w/2-538*s-S.cx*(up<lim?1:Math.max(.25,1-(up-lim)/600)),hh=Math.max(0,-y);
 x=G.clamp(x,G.w-iw,0);
 if(y>-2){var g=c.createLinearGradient(0,0,0,Math.max(1,Math.min(G.h,y)));g.addColorStop(0,sky(y));g.addColorStop(1,sky(Math.max(0,y-G.h)));c.fillStyle=g;c.fillRect(0,0,G.w,Math.min(G.h,y)+1);
  if(y>2600){c.fillStyle='#fff';for(var i=0;i<60;i++){var sy=((i*197.3+up*.12)%G.h),a=Math.min(1,(y-2600)/2600)*(.35+.6*Math.abs(Math.sin(i*7+G.t*(.5+i%3*.3))));c.globalAlpha=a;c.fillRect((i*331.7)%G.w,sy,1.6+i%3*.7,1.6+i%3*.7);}c.globalAlpha=1;}}
 if(y<G.h){var bk=bake(G,iw,1920*s,function(q){q.drawImage(G.img.bg,0,0,iw,1920*s);});var dk=G.canvas.width/G.w;c.drawImage(bk,Math.round(x*dk)/dk,Math.round(y*dk)/dk,bk.width/dk,bk.height/dk);if(y>-300){var b=c.createLinearGradient(0,y,0,y+300);b.addColorStop(0,'rgb(54,105,188)');b.addColorStop(1,'rgba(54,105,188,0)');c.fillStyle=b;c.fillRect(0,y-1,G.w,301);}}
 CL.forEach(function(q){var yy=G.h-q.y+up*.8;if(yy<-260||yy>G.h+260)return;var w=G.w+700,xx=((q.x*w+(G.t+20)*q.v)%w)-400;c.globalAlpha=.85;var r=G.frames.cl[q.f];c.drawImage(G.img.cl,r[0],r[1],r[2],r[3],xx,yy,r[2]*q.s,r[3]*q.s);c.globalAlpha=1;});}
function melon(G,c,k,x,y,r,o){o=o||{};var d=KIND[k],s=o.s||1;G.sprite(c,'m',k,x,y,{w:(d?d.w:120)*s,rot:r,flip:o.flip,sx:1+(o.sq||0)*.6,sy:1-(o.sq||0)});}
function draw(G,c){back(G,c);G.world(c,function(){var i,m,d;
 S.drops.forEach(function(p){c.fillStyle=p.c;c.globalAlpha=.75;c.beginPath();c.ellipse(p.x,p.y,p.r*1.5,p.r*.45,0,0,6.3);c.fill();});c.globalAlpha=1;
 var g=S.T[0];if(g&&S.cy>-G.h-200){d=KIND[g.k];var sh=c.createRadialGradient(0,0,8,0,0,d.w*.62);sh.addColorStop(0,'rgba(20,8,2,.62)');sh.addColorStop(1,'rgba(20,8,2,0)');c.save();c.translate(10,2);c.scale(1,.2);c.fillStyle=sh;c.beginPath();c.arc(0,0,d.w*.62,0,6.3);c.fill();c.restore();}
 for(i=0;i<S.T.length;i++){m=S.T[i];if(m.py<S.cy-60||m.y>S.cy+G.h+140)continue;d=KIND[m.k];melon(G,c,m.k,m.px-Math.sin(m.f)*4,m.py+Math.cos(m.f)*4,m.f,{flip:m.flip,sq:m.sq});
  if(i<S.T.length-1){c.save();c.translate(m.px,m.py);c.rotate(m.f);c.globalAlpha=.34;c.fillStyle='#0b0f06';c.beginPath();var n=S.T[i+1];c.ellipse(n.dx,-d.e+(d.top?1:5),KIND[n.k].w*.25,d.top?7:6,0,0,6.3);c.fill();c.restore();}}
 S.free.forEach(function(b){d=KIND[b.k]||{h:72};c.save();c.translate(b.x,b.y);c.rotate(b.r);melon(G,c,b.k,0,(b.bit?34*b.s:d.h/2),0,{s:b.s,flip:b.flip});c.restore();});
 kiteDraw(G,c);
 var f=S.fall;if(f){d=KIND[f.k];var st=Math.min(.09,f.vy/14000);c.save();c.translate(f.x,f.y);c.rotate(f.r);melon(G,c,f.k,0,d.h/2,0,{flip:f.flip,sq:-st});c.restore();}
 var h=S.hang;if(h&&h.x!==undefined&&G.state!=='ready'){d=KIND[h.k];var ax=S.cx,ay=S.cy-260,kx=h.x,ky=h.y-d.h/2-26;
  [[7,'#3b2614'],[4.6,'#a9814c'],[1.6,'#dcb97e']].forEach(function(q){c.lineWidth=q[0];c.strokeStyle=q[1];c.beginPath();c.moveTo(ax,ay);c.lineTo(kx,ky);c.stroke();});
  c.save();c.translate(h.x,h.y);c.rotate(h.r);var w=d.w*.33,tp=-d.h/2;[[6,'#3b2614'],[3.8,'#a9814c'],[1.2,'#dcb97e']].forEach(function(q){c.lineWidth=q[0];c.strokeStyle=q[1];c.lineJoin='round';c.beginPath();c.moveTo(-w,tp+d.h*.22);c.quadraticCurveTo(-w*.7,tp-10,0,tp-28);c.quadraticCurveTo(w*.7,tp-10,w,tp+d.h*.22);c.stroke();});
  melon(G,c,h.k,0,d.h/2,0,{flip:h.flip});
  [[6,'#3b2614'],[3.8,'#a9814c'],[1.2,'#dcb97e']].forEach(function(q){c.lineWidth=q[0];c.strokeStyle=q[1];c.beginPath();c.moveTo(-w,tp+d.h*.22);c.quadraticCurveTo(-w*1.12,0,-w*.55,d.h*.47);c.moveTo(w,tp+d.h*.22);c.quadraticCurveTo(w*1.12,0,w*.55,d.h*.47);c.stroke();});
  c.fillStyle='#3b2614';c.beginPath();c.arc(0,tp-28,8,0,6.3);c.fill();c.fillStyle='#b98f58';c.beginPath();c.arc(-1,tp-29,5.4,0,6.3);c.fill();c.restore();
  if(S.n<4&&!f){var t=S.T[S.T.length-1];c.setLineDash([3,11]);c.lineCap='round';c.lineWidth=3;c.strokeStyle='rgba(255,255,255,.75)';c.beginPath();c.moveTo(h.x,h.y+d.h/2+12);c.lineTo(h.x,t.y-KIND[t.k].h*.55);c.stroke();c.setLineDash([]);c.lineCap='butt';}}
 });
 if(G.state==='play'&&G.t<8&&S.n<2&&!S.dying){var ha=Math.min(1,(8-G.t))*Math.min(1,G.t*3),hy=G.h-(G.h>900?70:40);c.globalAlpha=ha;c.fillStyle='rgba(12,13,18,.74)';c.fillRect(G.w/2-132,hy-22,264,44);c.strokeStyle='rgba(255,255,255,.4)';c.lineWidth=1.2;c.strokeRect(G.w/2-132,hy-22,264,44);G.text(c,'נוגעים כדי לשחרר',G.w/2,hy+1,{size:21,weight:700});c.globalAlpha=1;}}
var GAME=Arc.game({key:'tower',title:'מגדל אבטיחים',line:'נגיעה אחת מפילה אבטיח. בונים גבוה ולא נותנים למגדל ליפול.',fit:[400,720],
 panel:'top',road:[['h',4,28,'','להגיע לגובה # אבטיחים','streak',2,6,'','# הנחות מדויקות ברצף'],['perfect',2,12,'','# הנחות מדויקות','h',8,20,'','גובה # אבטיחים'],['streak',2,7,'','# הנחות מדויקות ברצף','h',7,18,'','גובה # אבטיחים'],['score',10,130,'','לצבור # נקודות','perfect',2,9,'','# הנחות מדויקות'],['wind',1,4,'להניח אבטיח בזמן רוח','להניח # אבטיחים בזמן רוח','h',9,24,'','גובה # אבטיחים']],goals:[['h',8,'להגיע לגובה 8 אבטיחים'],['streak',3,'3 הנחות מדויקות ברצף'],['score',25,'לצבור 25 נקודות'],['h',18,'להגיע לגובה 18 אבטיחים'],['perfect',12,'12 הנחות מדויקות בסיבוב'],['wind',4,'להניח 4 אבטיחים בזמן רוח'],['h',30,'להגיע לגובה 30 אבטיחים'],['streak',7,'7 הנחות מדויקות ברצף'],['score',150,'לצבור 150 נקודות']],
 images:{bg:'ab_square.jpg',kite:{src:'arq_kite.webp',frames:{k:[0,0,324,260]}},cl:{src:'ab_clouds.webp',frames:{a:[2,2,490,270],b:[2,276,353,135],c:[2,414,270,100]}},m:{src:'ab_melons.webp',frames:{oval:[2,2,410,319],long:[416,2,416,262],half:[2,325,321,202],small:[327,325,197,210],slice:[528,325,318,192]}}},
 music:{bpm:92,root:196,lead:[0,null,4,7,null,9,7,null,5,null,4,2,null,4,null,null],bass:[0,null,null,null,-5,null,null,null,5,null,null,null,-5,null,null,null]},
 start:function(G){S=G.st=fresh();if(G.el.classList.contains('arc-on')){next(G);hud(G);}else{[['long',9],['half',-14],['oval',12],['small',-6]].forEach(function(q){S.T.push({k:q[0],dx:q[1],a:0,w:0,f:0,sq:0});});}camera(G,0,true);},
 idle:function(G,dt){G.t+=dt;for(var i=0;i<2;i++){pose();wobble(G,dt/2);}S.T[2].w+=Math.sin(G.t*1.7)*.35*dt;camera(G,dt);},
 update:function(G,dt){wind(G,dt);kite(G,dt*S.slow);swing(G,dt);world(G,dt);camera(G,dt);if(G.state==='play')hud(G);},
 resize:function(G){camera(G,0,true);},
 draw:draw,down:function(G){drop(G);}});
if(GAME)GAME.cfg.keys=function(G,k,on){if(on&&(k==='space'||k==='down'||k==='enter')){drop(G);return true;}};
})();
