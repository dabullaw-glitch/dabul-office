// Courtyard basket. The ball lives in real space (x side, y up, z away): rim, board, wall and floor are true surfaces
(function(){
var SHB=null,F=2314,DZ=5.71,ZH=2,RM=.25,RB=.132,ZB=2.36,ZW=2.55,GV=7,T0=.95,S,mode='time';
function sc(z){return F/(z+DZ);}
function lay(G){var tall=G.h>G.w;S.hy=G.h*(tall?.345:.36);S.sy=G.h-(tall?128:96);S.hz=S.hy-180;S.Y=(S.sy-S.hy+18)/405;S.cam=S.Y+.6;S.B=.165;S.tall=tall;}
function px(x,z){return S.w/2+x*sc(z);}
function py(y,z){return S.hz+(S.cam-y)*sc(z);}
function hoopPos(t){var l=S.lvl,a=l<1?0:Math.min(S.tall?.3:.75,.14+l*.08),w=.7+Math.min(1,l*.09);return{x:Math.sin(t*w)*a,y:S.Y+(l>=4?Math.sin(t*w*.63+1)*Math.min(.13,.03+l*.012):0)};}
function newNet(){var n=[],i,j;for(j=0;j<6;j++){n.push([]);for(i=0;i<12;i++)n[j].push({x:0,y:0,vx:0,vy:0});}return n;}
/* rest place of a net knot, in units round the middle of the ring */
function knot(i,j){var a=i/12*Math.PI*2+(j%2?Math.PI/12:0),r=[72,63,53,45,41,43][j],k=S.net[j][i];return{x:Math.cos(a)*r+k.x,y:Math.sin(a)*r*.225+j*17+(j?6:3)+k.y,back:Math.sin(a)<0};}
function ready(G){var l=S.lvl,m=S.tall?.3:.7;S.held={x:l<1?0:G.rnd(-m,m)*Math.min(1,.35+l*.1),t:0};S.ax=0;}
function fresh(){return{balls:[],held:null,net:newNet(),h:{x:0,y:1},made:0,lvl:0,run:0,time:60,lives:3,wind:0,ws:0,windT:0,slow:1,w:400,ph:0,trail:[],hot:0,swish:0,shots:0,sz:0,fin:0,aim:0,kb:0,mg:null,mn:6};}
/* flick to speed. direction goes where the finger points, strength forgives the middle range */
function throwBall(G,sx,sy,sp){var b=S.held;if(!b||b.t<.12||S.fin)return;var X0=px(b.x,0),Y0=S.sy,k=(S.hy-Y0)/sy,X=X0+sx*k,h=hoopPos(S.ph+T0/S.slow),tx=(X-S.w/2)/sc(ZH),dz=ZH,p=sp/1000,f=p<.62?Math.max(.8,.8+(p-.2)*.47):p>1.9?Math.min(1.13,1+(p-1.9)*.09):1;
 var help=S.made<6?.42:S.made<15?.26:.14;if(Math.abs(tx-h.x)<.34)tx+=(h.x-tx)*help;
 var vy=(S.Y+.03-S.B+.5*GV*T0*T0)/T0;S.balls.push({x:b.x,y:S.B,z:0,vx:(tx-b.x)/T0,vy:vy*(1+(f-1)*.55),vz:dz/T0*f,r:0,vr:-7-sx/sp*4,t:0,touch:0,done:0,hot:S.run>=3,tr:[]});S.shots++;S.held=null;S.kb=0;G.sfx('whoosh',.9);G.after(S.mode==='time'?.42:.6,function(){if(!S.fin)ready(G);});}
function hitNet(vx,p){S.net.forEach(function(r,j){r.forEach(function(k,i){var a=i/12*6.283;k.vx+=(Math.cos(a)*90+vx*70)*p*(j/3);k.vy+=(j*38)*p*(1+Math.random()*.3);});});}
function score(G,b){if(G.state!=='play'){b.done=1;hitNet(b.vx,1.3);return;}var clean=!b.touch,pt=clean?3:2,m=S.run>=3?2:1;S.run++;S.made++;G.count('made');G.reach('run',S.run);if(clean)G.count('clean');else if(b.board)G.count('board');b.done=1;pt*=m;G.add(pt);var X=px(S.h.x,ZH),Y=py(S.h.y,ZH);G.pop(X+(S.tall?60:120),Y-30,(clean?'נקי ':b.board?'מהקרש ':'')+'+'+pt,{size:clean?38:32,color:clean?'#F3D488':'#fff',life:1});hitNet(b.vx,clean?1.5:1.1);
 G.noise({d:.26,f:2600,f2:900,q:1.2,v:clean?.26:.18});G.sfx('pick',1+Math.min(.8,S.run*.07));
 if(clean){S.slow=.3;G.burst(X,Y+60,{n:14,kind:'spark',color:['#F3D488','#fff'],speed:260,size:4,life:.5,grav:260,ang:1.57,spread:2.4});if(S.run===6||S.run===10)G.say(S.run+' ברצף, איזו יד',1.1);}
 if(S.run===3){G.say('שלוש ברצף, נקודות כפולות',1.3);G.sfx('gem');}
 if(S.mode==='time'&&S.run%5===0){S.time=Math.min(60,S.time+4);G.pop(G.w/2,G.h*.6,'+4 שניות',{size:32,life:1.2});}
 if(S.mode!=='time'&&S.run%5===0&&S.lives<3){S.lives++;G.pop(G.w/2,G.h*.6,'חזר ניסיון',{size:32,life:1.2});}
 var l=S.lvl;S.lvl=S.made<4?0:1+Math.floor((S.made-4)/3);if(S.lvl!==l&&l===0)G.say('הסל מתחיל לזוז',1.3);if(S.lvl===3&&l===2)G.say('יש רוח',1.2);
 if(S.lvl>=3&&S.lvl!==l){S.ws=G.pick([-1,1])*Math.min(.85,.25+S.lvl*.05)*G.rnd(.6,1);G.sfx('whoosh',.5);}}
function missed(G,b){if(b.done||G.state!=='play')return;b.done=2;S.run=0;if(S.mode!=='time'){S.lives--;G.pop(px(b.x,b.z),py(b.y,b.z)-50,'פספוס',{size:28,color:'#fff'});if(S.lives<=0&&!S.fin)S.fin=.9;}}
function bounce(b,nx,ny,nz,e){var d=b.vx*nx+b.vy*ny+b.vz*nz;if(d>=0)return 0;b.vx-=(1+e)*d*nx;b.vy-=(1+e)*d*ny;b.vz-=(1+e)*d*nz;return -d;}
/* a magnet beside the hoop pulls the ball to its side. the finger has to aim a little to the other side */
function magnet(G,dt){var m=S.mg;if(!m){if(S.made<7||S.fin||S.lvl<1)return;S.mn-=dt;if(S.mn>0)return;S.mn=G.rnd(9,14);var d=Math.random()<.5?-1:1;S.mg={d:d,t:0,life:9};G.sfx('gem',.6);if(!S.ms){S.ms=1;G.say('מגנט, מכוונים לצד השני',1.7);}return;}m.t+=dt;m.a=Math.min(1,m.t*2.5)*Math.min(1,Math.max(0,(m.life-m.t)*2));m.x=S.h.x+m.d*(S.tall?.47:.66);m.y=S.h.y-.2+Math.sin(m.t*2)*.05;if(m.t>m.life)S.mg=null;}
function pull(b,dt){var m=S.mg;if(!m||b.done||m.x===undefined||b.t<.12)return;b.vx+=m.d*.62*m.a*dt*Math.min(1,b.z/1.2);m.on=b.z>.5?1:0;}
function magDraw(G,c){var m=S.mg;if(!m||m.x===undefined)return;var X=G.clamp(px(m.x,ZH),52,G.w-52),Y=py(m.y,ZH),s=sc(ZH)*.0052,i;c.save();c.globalAlpha=m.a;for(i=0;i<3;i++){var u=(m.t*.9+i/3)%1;c.strokeStyle='rgba(255,226,150,'+(.55*u)+')';c.lineWidth=3;c.beginPath();c.arc(X-m.d*20,Y,30+(1-u)*92,m.d>0?2.5:-.65,m.d>0?3.8:.65);c.stroke();}c.restore();G.sprite(c,'mag','m',X,Y+44,{h:92*Math.max(.8,Math.min(1.25,s*1.6)),rot:m.d>0?1.35:-1.9,alpha:m.a});}
function fly(G,b,dt){var H=S.h,oy=b.y,p;b.t+=dt;b.vy-=GV*dt;pull(b,dt);if(b.y>.2&&!b.done)b.vx+=S.wind*dt;b.x+=b.vx*dt;b.y+=b.vy*dt;b.z+=b.vz*dt;b.r+=b.vr*dt;
 if(b.t>.05){/* board */var bb=H.y-.07,bt=H.y+.55,hw=.47;if(b.z>ZB-RB&&b.z<ZB+.1&&b.y>bb&&b.y<bt&&Math.abs(b.x-H.x)<hw+.04&&b.vz>0){b.z=ZB-RB;p=bounce(b,0,0,-1,.52);if(p>.2){b.board=1;b.touch=b.touch||1;S.bs=Math.min(1,p*.4);G.sfx('land',.75);G.noise({d:.09,f:300,v:.26,q:.6});}}
  /* wall and floor */if(b.z>ZW-RB&&b.vz>0){b.z=ZW-RB;if(bounce(b,0,0,-1,.45)>.3)G.sfx('land',.6);}
  if(b.y<RB&&b.vy<0){b.y=RB;p=bounce(b,0,1,0,.62);b.vx*=.86;b.vz*=.86;b.vr*=-.5;if(p>.5){G.sfx('land',1);G.burst(px(b.x,b.z),py(0,b.z),{n:4,kind:'smoke',color:'#E6D3B0',speed:70,size:9,life:.4,grav:-20});}missed(G,b);b.fl=(b.fl||0)+1;}
  /* rim */var dx=b.x-H.x,dz=b.z-ZH,dh=Math.hypot(dx,dz)||1e-4,ex=dx-dx/dh*RM,ey=b.y-H.y,ez=dz-dz/dh*RM,d=Math.hypot(ex,ey,ez),m=RB+.013;if(d<m){ex/=d;ey/=d;ez/=d;b.x+=ex*(m-d);b.y+=ey*(m-d);b.z+=ez*(m-d);p=bounce(b,ex,ey,ez,.5);if(p>.25){b.touch=1;S.rs=Math.min(1,p*.45);G.tone({f:236,f2:210,d:.35,v:Math.min(.16,p*.06),type:'triangle'});G.tone({f:611,d:.2,v:Math.min(.07,p*.03),type:'sine'});}}
  /* through the ring */if(!b.done&&oy>=H.y&&b.y<H.y&&dh<RM-.02&&b.vy<0){score(G,b);b.inn=.42;}
  if(b.inn>0){b.inn-=dt;var k=1-Math.exp(-9*dt);b.vx-=(b.x-H.x)*k*7+b.vx*k*.6;b.vz-=(b.z-ZH)*k*7+b.vz*k*.6;b.vy=Math.max(b.vy,-2.3);if(b.y<H.y-.42)b.inn=0;}}
 if(b.hot&&!b.done){b.tr.push(b.x,b.y,b.z);if(b.tr.length>36)b.tr.splice(0,3);}else if(b.tr.length)b.tr.splice(0,3);
 /* slow motion just before a clean one */
 if(!b.done&&!b.touch&&b.vy<0&&!b.sm&&b.y-H.y<.34&&b.y>H.y){var t=(b.y-H.y)/-b.vy,fx=b.x+b.vx*t-H.x,fz=b.z+b.vz*t-ZH;if(Math.hypot(fx,fz)<RM-RB){b.sm=1;S.slow=.42;}}
 return b.t>4.2||(b.fl||0)>3||Math.abs(px(b.x,b.z)-S.w/2)>S.w/2+140;}
function netStep(dt){S.net.forEach(function(r,j){r.forEach(function(k,i){if(!j)return;var u=S.net[j-1][i],o=S.net[j][(i+1)%12],q=S.net[j][(i+11)%12];k.vx+=(-210*k.x+150*(u.x-k.x)+60*(o.x+q.x-2*k.x)-7*k.vx+S.wind*70*j)*dt;k.vy+=(-190*k.y+120*(u.y-k.y)+40*(o.y+q.y-2*k.y)-7*k.vy)*dt;k.x+=k.vx*dt;k.y+=k.vy*dt;});});}
function update(G,dt0){var dt,i,b;S.w=G.w;S.slow=G.damp(S.slow,1,2.6,dt0);dt=dt0*S.slow;S.ph+=dt;var h=hoopPos(S.ph);S.mx=G.damp(S.mx||0,1,1.2,dt);S.h.vx=(h.x-S.h.x)/Math.max(dt,1e-4);S.h.x=G.damp(S.h.x,h.x,9,dt);S.h.y=G.damp(S.h.y,h.y,9,dt);S.rs=(S.rs||0)*Math.exp(-7*dt);S.bs=(S.bs||0)*Math.exp(-8*dt);
 magnet(G,dt);S.wind=G.damp(S.wind,S.ws,1.5,dt);if(S.wind&&Math.random()<dt*Math.abs(S.wind)*16)G.burst(S.wind>0?-10:G.w+10,G.rnd(G.h*.08,G.h*.7),{n:1,kind:'leaf',color:['#7C9A3C','#D65C93','#A9B94E'],speed:15,vx:S.wind*430,size:9,life:2.6,grav:22});
 if(S.held){S.held.t+=dt0;if(G.keys.left||G.keys.right){S.kb=1;S.aim=G.clamp(S.aim+(G.keys.right?1:-1)*dt0*.75,-.9,.9);}}
 for(i=S.balls.length-1;i>=0;i--)if(fly(G,S.balls[i],dt))S.balls.splice(i,1);
 netStep(dt);
 if(G.state!=='play')return;
 if(S.mode==='time'){var o=S.time;if(S.shots)S.time-=dt0;if(S.time<10&&Math.ceil(S.time)!==Math.ceil(o)&&S.time>0)G.tone({f:880,d:.06,v:.1});if(S.time<=0&&!S.fin)S.fin=S.balls.some(function(q){return!q.done;})?1.2:.4;G.hud(Math.max(0,Math.ceil(S.time))+' שניות'+(S.run>=3?', כפול':''));}
 else G.hud((S.lives===1?'ניסיון אחרון':'ניסיונות '+Math.max(0,S.lives))+(S.run>=3?', כפול':''));
 if(S.fin){S.fin-=dt0;if(S.fin<=0)finish(G);}}
function finish(G){S.fin=9e9;var o={title:S.mode==='time'?'נגמר הזמן':'נגמרו הניסיונות',line:!S.made?'הפעם בלי קליעות. מכוונים לטבעת ומחליקים חזק יותר.':S.made===1?'קליעה אחת.':S.made+' קליעות מתוך '+S.shots+' זריקות.',win:G.score>=40,wait:.3,share:'קלעתי '+S.made+' סלים בחצר, '+G.score+' נקודות. מי קולע יותר?'};
 G.over(o);}
/* ---------- drawing ---------- */
/* paint something heavy once, at the exact size of the screen */
var BAKE=null,BKEY='';
function bake(G,w,h,fn){var k=G.canvas.width/G.w,W=Math.ceil(w*k),H=Math.ceil(h*k),key=W+'x'+H+'x'+G.w.toFixed(1)+court(G);if(key!==BKEY){BKEY=key;BAKE=document.createElement('canvas');BAKE.width=W;BAKE.height=H;var c=BAKE.getContext('2d',{alpha:false});c.imageSmoothingQuality='high';c.scale(k,k);fn(c);}return BAKE;}
/* the free game is played in the evening */
function court(G){return mode!=='time'&&G.img.bg2?'bg2':'bg';}
function shade(c,x,y,r,k,a){c.save();c.translate(x,y);c.scale(1,k);var g=c.createRadialGradient(0,0,r*.1,0,0,r);g.addColorStop(0,'rgba(40,20,6,'+a+')');g.addColorStop(1,'rgba(40,20,6,0)');c.fillStyle=g;c.beginPath();c.arc(0,0,r,0,6.3);c.fill();c.restore();}
function rope(c,x,y,back){var i,j,a,b,e;c.lineCap='round';[[back?3.6:4.6,'rgba(70,48,28,.55)'],[back?2.2:3,back?'#cdbfa6':'#f6eedd']].forEach(function(st){c.lineWidth=st[0];c.strokeStyle=st[1];c.beginPath();for(j=0;j<5;j++)for(i=0;i<12;i++){a=knot(i,j);b=knot(j%2?(i+1)%12:i,j+1);e=knot(j%2?i:(i+11)%12,j+1);if(a.back===back){c.moveTo(x+a.x,y+a.y);c.lineTo(x+b.x,y+b.y);c.moveTo(x+a.x,y+a.y);c.lineTo(x+e.x,y+e.y);}}c.stroke();});if(!back){c.fillStyle='#fffaf0';for(j=1;j<6;j++)for(i=0;i<12;i++){a=knot(i,j);if(!a.back){c.beginPath();c.arc(x+a.x,y+a.y,2.5,0,6.3);c.fill();}}}}
function ballAt(G,c,x,y,z,r,o){var s=sc(z),X=px(x,z),Y=py(y,z),d=RB*2*s,f=G.frames.s.ball;c.save();c.translate(X,Y);if(o)c.scale(o,2-o);c.rotate(r);c.drawImage(G.img.s,f[0],f[1],f[2],f[3],-d/2,-d/2,d,d);c.restore();
 /* light stays in its place while the ball turns */var g=c.createRadialGradient(X-d*.2,Y-d*.22,d*.05,X,Y,d*.52);g.addColorStop(0,'rgba(255,236,190,.38)');g.addColorStop(.45,'rgba(255,220,160,0)');g.addColorStop(1,'rgba(40,10,0,.5)');c.fillStyle=g;c.beginPath();c.arc(X,Y,d*.495,0,6.3);c.fill();}
function draw(G,c){S.w=G.w;var s=Math.max(G.w/1088,G.h/1920),fy=S.hz+S.cam*sc(ZW+.05),y0=G.clamp(fy-(court(G)==='bg2'?1355:1385)*s,G.h-1920*s,0),f=G.frames.s,h=S.h,X=px(h.x,ZH),Y=py(h.y,ZH);
 c.drawImage(bake(G,G.w,G.h,function(q){q.drawImage(G.img[court(G)],(G.w-1088*s)/2,y0,1088*s,1920*s);}),0,0,G.w,G.h);
 var bz=sc(ZB),bw=.96*bz,bh=bw*f.board[3]/f.board[2],BX=px(h.x,ZB),BY=py(h.y-.075,ZB),sh=Math.sin(G.t*60)*(S.bs||0)*3;
 /* soft shadow of the board on the wall, painted once */if(!SHB){SHB=document.createElement('canvas');SHB.width=220;SHB.height=150;var q=SHB.getContext('2d');q.shadowColor='rgba(58,26,8,.95)';q.shadowBlur=13;q.shadowOffsetX=400;q.fillStyle='#000';q.fillRect(-375,25,170,100);}c.globalAlpha=.62;c.drawImage(SHB,BX-bw/2+24-bw*25/170,BY-bh+24-bh*.25,bw*220/170,bh*1.5);c.globalAlpha=1;
 S.balls.forEach(function(b){var hh=Math.max(0,b.y);shade(c,px(b.x,b.z),py(0,b.z),RB*sc(b.z)*(1.15+hh*.35),.26,Math.max(.08,.5-hh*.26));});
 if(S.held)shade(c,px(S.held.x,0),py(0,0)-6,66,.24,.55);
 function layer(n){S.balls.forEach(function(b){var over=b.y>h.y+.02,near=Math.hypot(b.x-h.x,b.z-ZH)<RM+.06,l=b.z>ZB-RB*.2?0:(b.inn>0||near&&b.y>h.y-.44&&!over)?2:over&&b.z>ZH-.5?3:b.z>ZH&&!over?1:3;if(l!==n)return;for(var i=0;i<b.tr.length;i+=3){var u=i/b.tr.length;c.globalAlpha=u*.34;c.fillStyle=u>.6?'#FFC24D':'#F06A1E';c.beginPath();c.arc(px(b.tr[i],b.tr[i+2]),py(b.tr[i+1],b.tr[i+2]),RB*sc(b.tr[i+2])*(.35+u*.6),0,6.3);c.fill();}c.globalAlpha=1;ballAt(G,c,b.x,b.y,b.z,b.r);});}
 layer(0);
 c.save();c.translate(sh,0);c.drawImage(G.img.s,f.board[0],f.board[1],f.board[2],f.board[3],BX-bw/2,BY-bh,bw,bh);c.restore();
 layer(1);
 var rw=2*(RM+.018)*sc(ZH),k=rw/564,ry=Y+Math.sin(G.t*70)*(S.rs||0)*4,rx=X;
 /* arm between the board and the ring */var g=c.createLinearGradient(0,Y-34,0,Y-8);g.addColorStop(0,'#6b2a12');g.addColorStop(.5,'#d4562a');g.addColorStop(1,'#5c210d');c.fillStyle=g;c.beginPath();c.moveTo(BX-17,BY-22);c.lineTo(BX+17,BY-22);c.lineTo(rx+13,ry-13);c.lineTo(rx-13,ry-13);c.closePath();c.fill();
 c.drawImage(G.img.s,f.back[0],f.back[1],f.back[2],f.back[3],rx-rw/2,ry-71*k,rw,71*k);rope(c,rx,ry,true);
 layer(2);
 rope(c,rx,ry,false);c.drawImage(G.img.s,f.front[0],f.front[1],f.front[2],f.front[3],rx-rw/2,ry,rw,95*k);
 layer(3);magDraw(G,c);
 var b=S.held;if(b){var e=Math.min(1,b.t*5),q=1-Math.pow(1-e,3),by=S.B+(1-q)*.0,drag=S.pull||0;ballAt(G,c,b.x,by-(1-q)*.35-drag,0,b.x*3,1);
  if(S.kb||G.state==='play'&&!S.shots){var tx=S.kb?px(S.aim,ZH):X,x0=px(b.x,0),i;c.fillStyle='#fff';for(i=1;i<9;i++){var u=i/9,m=(u+G.t*.35)%1;c.globalAlpha=.85*(1-m)*Math.min(1,m*6);c.beginPath();c.arc(x0+(tx-x0)*m,S.sy-70+(S.hy+90-S.sy+70)*m,4.4-m*1.8,0,6.3);c.fill();}c.globalAlpha=1;}}
 if(S.wind&&Math.abs(S.wind)>.06){var ww=Math.abs(S.wind)*70,wx=G.w/2,wy=S.tall?S.hy+250:34,d=S.wind>0?1:-1;c.lineWidth=5;c.lineCap='round';[['rgba(20,12,6,.55)',7],['#fff',3]].forEach(function(p){c.strokeStyle=p[0];c.lineWidth=p[1];c.beginPath();c.moveTo(wx-d*ww,wy);c.lineTo(wx+d*ww,wy);c.moveTo(wx+d*(ww-9),wy-8);c.lineTo(wx+d*ww,wy);c.lineTo(wx+d*(ww-9),wy+8);c.stroke();});G.text(c,'רוח',wx,wy+20,{size:16,weight:600,stroke:1});}}
/* ---------- input ---------- */
var tr=[];
function down(G,p){tr=[{x:p.x,y:p.y,t:G.t}];}
function move(G,p){if(!p.down)return;tr.push({x:p.x,y:p.y,t:G.t});while(tr.length>2&&G.t-tr[0].t>.16)tr.shift();S.pull=0;var a=tr[0],dy=a.y-p.y,dt=Math.max(.012,G.t-a.t);if(S.held&&dy>150&&dy/dt>700){throwBall(G,p.x-a.x,-(dy),Math.hypot(p.x-a.x,dy)/dt);tr=[];}}
function up(G,p){if(!tr.length)return;var a=tr[0],dx=p.x-a.x,dy=p.y-a.y,dt=Math.max(.016,G.t-a.t);tr=[];if(dy>-26||Math.abs(dx)>-dy*2.2){if(Math.hypot(p.dx,p.dy)<12&&!S.shots)G.say('מחליקים למעלה, אל הסל',1.4);return;}throwBall(G,dx,dy,Math.hypot(dx,dy)/dt);}
function menu(G){var d=el('div',{class:'arc-menu'}),l=[['time','60 שניות'],['free','חופשי, 3 פספוסים']],bs=l.map(function(o){return el('button',{type:'button','aria-pressed':mode===o[0]?'true':'false',text:o[1],onclick:function(){mode=o[0];G.save.mode=mode;G.keep();G.rebest();bs.forEach(function(b,i){b.setAttribute('aria-pressed',l[i][0]===mode?'true':'false');});}});});bs.forEach(function(b){d.append(b);});return d;}
var GAME=Arc.game({key:'basket',title:'קליעה לסל',line:'מחליקים את הכדור למעלה, ישר אל הסל.',fit:[400,720],
 daily:function(){mode='time';},road:[['made',4,20,'','לקלוע # סלים','clean',1,8,'קליעה נקייה אחת','# קליעות נקיות'],['run',2,8,'','לקלוע # סלים ברצף','clean',1,5,'קליעה נקייה אחת','# קליעות נקיות'],['clean',2,11,'','לקלוע # קליעות נקיות','run',2,6,'','# סלים ברצף'],['board',1,4,'לקלוע סל מהקרש','לקלוע # סלים מהקרש','made',4,14,'','# סלים'],['score',15,105,'','לצבור # נקודות','run',2,7,'','# סלים ברצף']],goals:[['made',6,'לקלוע 6 סלים'],['clean',3,'3 קליעות נקיות'],['run',3,'3 קליעות ברצף'],['board',2,'לקלוע פעמיים מהקרש'],['run',7,'7 קליעות ברצף'],['score',50,'לצבור 50 נקודות'],['made',20,'לקלוע 20 סלים'],['clean',12,'12 קליעות נקיות'],['score',110,'לצבור 110 נקודות']],menu:menu,
 later:{bg2:'ab_court2.jpg'},images:{bg:'ab_court.jpg',mag:{src:'arq_magnet.webp',frames:{m:[0,0,294,260]}},s:{src:'ab_hoop.webp',frames:{board:[2,2,784,501],ball:[2,507,320,320],back:[326,507,564,71],front:[2,831,564,95]}}},
 music:{bpm:104,root:196,lead:[0,null,null,3,5,null,7,null,null,5,null,3,null,0,null,null],bass:[0,null,0,null,null,null,-5,null,-2,null,-2,null,null,null,-5,null]},
 say:'56%',slot:function(){return mode==='time'?'best':'free';},synced:function(G){mode=G.save.mode==='free'?'free':'time';G.rebest();},
 start:function(G){S=G.st=fresh();S.w=G.w;S.mode=mode;lay(G);S.h={x:0,y:S.Y};ready(G);if(G.el.classList.contains('arc-on'))G.say(mode==='time'?'60 שניות':'משחק חופשי',1);},
 idle:function(G,dt){G.t+=dt;S.idle=(S.idle||0)+dt;if(S.idle>1.5&&S.held){S.idle=0;throwBall(G,px(0,ZH)-px(S.held.x,0),S.hy-S.sy,1200);}else if(S.idle>.9&&!S.held)ready(G);S.lvl=0;S.ws=0;update(G,dt);},
 resize:function(G){S.w=G.w;lay(G);},update:update,draw:draw,down:down,move:move,up:up});
if(GAME)GAME.cfg.keys=function(G,k,on){if(!on)return false;if((k==='space'||k==='up'||k==='enter')&&S.held){var tx=S.kb?S.aim:0;throwBall(G,px(tx,ZH)-px(S.held.x,0),S.hy-S.sy,1200);return true;}return k==='left'||k==='right';};
})();
