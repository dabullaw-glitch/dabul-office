// "Rock and fire": the living camp. Buildings by their real level, workers who carry what is really gathered, soldiers who guard, rest and train, light by the real clock.
// CampScene({s}) is a place for the view (army-view.js); army-game.js and army-win.js decide what the player can do in it
(function(){
var W=1920,Hh=1088,E=window.AE,calm=AV.calm,IM=AV.IM,load=AV.load,rnd=AV.rnd,GLOW=AV.B.glow,SHADE=AV.B.shade,CLOUD=AV.B.cloud,DUST=AV.B.dust;
// where every building stands: x,y of its foot, width of the picture for the three stages
var AT_={wood:[372,585,[235,280,335]],stone:[575,395,[235,275,315]],gold:[1105,388,[235,280,320]],homes:[182,905,[200,265,330]],hq:[895,592,[225,300,370]],lab:[1352,592,[190,250,310]],store:[552,768,[190,250,305]],train:[1235,822,[215,320,370]],heal:[905,812,[185,250,285]],food:[1618,872,[240,280,300]],tower:[1448,452,[104,122,176]],wall:[1628,612,[300,330,360]]};
// road of the carriers, from the work place to the storehouse
var ROAD={wood:[[420,592],[455,640],[500,712]],stone:[[640,402],[690,470],[668,600],[606,700]],gold:[[1080,398],[1095,520],[1075,642],[860,660],[660,712]],food:[[1500,868],[1330,852],[1060,842],[780,830],[650,770]]};
var FIRE0=[1052,722],WALK=[[1570,676],[1400,650],[1205,642],[1040,634],[985,700]],REST=[[-74,16,0],[70,12,1],[-46,44,0],[52,46,1],[6,58,0]];
var FIND=[[760,470],[1090,900],[1440,760],[300,690],[1180,480]];
// fire, smoke and lamps, as parts of the picture of each stage
var FIRE={lab:[[[.62,.74,1]],[[.62,.73,1.2]],[[.4,.62,1],[.585,.655,1]]],homes:[[[.665,.87,.7]],[],[]],tower:[[],[],[[.285,.665,1.2]]]},
SMOKE={lab:[[.62,.68,.6],[.765,.03,.9],[.565,.02,1.3]],homes:[[.665,.74,.5],[.3,.55,.4],[.34,.2,.5]]},
LAMP={hq:[[[.5,.75,1]],[[.52,.72,1.3]],[[.355,.55,.9],[.715,.55,.9],[.52,.6,1.4]]],homes:[[[.4,.7,.9]],[[.3,.6,.8],[.65,.75,.8]],[[.55,.75,1],[.2,.6,.8],[.6,.2,.7]]],heal:[[[.4,.7,.9]],[[.6,.75,1.1]],[[.37,.45,.8],[.69,.42,.8],[.52,.6,1.2]]],store:[[[.5,.6,.7]],[[.4,.65,1]],[[.4,.75,1]]],wood:[[],[],[[.6,.62,1]]],stone:[[],[],[[.5,.7,.8]]],gold:[[[.5,.5,.9]],[[.55,.6,1.1]],[[.3,.5,1],[.6,.52,1]]],food:[[],[],[[.6,.2,.8]]],train:[[],[[.3,.2,.8]],[[.35,.2,.8],[.7,.3,.7]]],tower:[[],[[.5,.18,1]],[[.5,.2,1]]],wall:[[],[[.47,.5,.8]],[[.3,.35,.8],[.72,.25,.8]]],lab:[[],[],[]]};
function stage(l){return l>=6?3:l>=3?2:1;}
function mix(a,b,t){return a.map(function(x,i){return x+(b[i]-x)*t;});}
/** light of this hour in Israel: colour to multiply with, night 0..1 */
function light(d){var c=CITIES['תל אביב'],t=ilToday(d),ss=sunset(t.y,t.m,t.d,c[0],c[1],.833),mid=new Date(d);mid.setHours(0,0,0,0);var h=d.getHours()+d.getMinutes()/60,s=new Date(ss),S=s.getHours()+s.getMinutes()/60,R=23.4-S,N=[82,94,158],K=[[0,N,1],[R-1.2,N,1],[R-.2,[190,150,170],.65],[R+.8,[255,214,188],.1],[R+2.500,[255,250,244],0],[S-2.500,[255,248,236],0],[S-.7,[255,206,152],.12],[S+.2,[214,142,140],.5],[S+1.300,[104,104,164],.95],[24,N,1]],i=1;
while(i<K.length-1&&K[i][0]<h)i++;var a=K[i-1],b=K[i],q=Math.max(0,Math.min(1,(h-a[0])/(b[0]-a[0])));return{m:mix(a[1],b[1],q).map(Math.round),n:a[2]+(b[2]-a[2])*q};}

window.CampScene=function(o){var x=null,air=AV.Air(260),L=light(new Date()),lk='',T=0,lit0={},people=[],float={},pop={},sel='',s=o.s,WL=0,zoom=1,api;
for(var wi=1;wi<WALK.length;wi++)WL+=Math.hypot(WALK[wi][0]-WALK[wi-1][0],WALK[wi][1]-WALK[wi-1][1]);
function lkey(){return L.m.map(function(c){return c>>2;}).join();}
/** a picture painted once with the light of the hour */
function lit(n){if(lit0[n])return lit0[n];var im=IM[n];return im?(lit0[n]=AV.tint(im,L.m)):null;}
function relight(){L=light(o.now?o.now():new Date());var q=lkey();if(q!==lk){lk=q;lit0={};}}
/** a building: stage, size and place now */
function geo(b){var l=Math.max(1,s.b[b]),st=stage(l),z=AT.b[b][st-1],a=AT_[b],from=st===3?6:st===2?3:1,to=st===3?10:st===2?5:2,w=a[2][st-1]*(.93+.07*(l-from)/(to-from||1)),h=w*z[1]/z[0];return{x:a[0],y:a[1],w:w,h:h,st:st,l:s.b[b],busy:s.build.some(function(q){return q.k===b;})};}
function fig(sheet,row,col,X,Y,H,flip,al){var f=AT[sheet][row][col],c=lit('a_set_'+sheet+'.webp');if(!c)return;var z=H/(sheet==='work'?141:f[3]);if(sheet==='work')z=H/141;x.globalAlpha=al==null?1:al;x.drawImage(SHADE,X-H*.3,Y-H*.09,H*.6,H*.18);x.save();x.translate(X,Y);if(flip)x.scale(-1,1);x.drawImage(c,f[0],f[1],f[2],f[3],-f[4]*z,-f[3]*z,f[2]*z,f[3]*z);x.restore();x.globalAlpha=1;}
/* the people */
function crew(){var P=[];E.RES.forEach(function(q){var n=s.work[q],full=s.res[q]>=E.cap(s),road=ROAD[q],len=0;for(var i=1;i<road.length;i++)len+=Math.hypot(road[i][0]-road[i-1][0],road[i][1]-road[i-1][1]);var c=full||!n?0:Math.min(5,Math.max(1,Math.ceil(n/2)));for(i=0;i<c;i++)P.push({t:'c',q:q,p:(i+.35*Math.random())/c,len:len,road:road,v:rnd(33,41),ph:Math.random()*4});var G=AT_[q],m=Math.min(3,Math.max(0,n-c));for(i=0;i<m;i++)P.push({t:'w',q:q,x:G[0]+[-62,56,2][i],y:G[1]+[6,2,20][i],f:i===1,ph:Math.random()*2});});
s.build.forEach(function(b){var G=geo(b.k);[[-.42,4],[.42,10]].forEach(function(d,i){P.push({t:'b',k:b.k,x:G.x+G.w*d[0],y:G.y+d[1],f:!i,ph:i*.4});});});
if(s.train.length){var t=AT_.train;for(var i=0;i<Math.min(3,s.train[0].n);i++)P.push({t:'t',u:s.train[0].u,x:t[0]-62+i*62,y:t[1]-54+(i%2)*26,f:i%2,ph:i*.5});}
// the army stands by the gate, in the same mix as the real one
var tot=E.sum(s.army),walk=calm?0:Math.min(3,Math.floor(tot/4)),rest=Math.min(5,Math.floor(tot/6)),us=[1,2,3,4].filter(function(u){return s.army[u]>0;});for(i=0;i<walk;i++)P.push({t:'p',u:us[i%us.length],p:i/3*1.7,ph:i});for(i=0;i<rest;i++)P.push({t:'r',u:us[(i+1)%us.length],x:FIRE0[0]+REST[i][0],y:FIRE0[1]+REST[i][1],f:REST[i][2],ph:i});
var cap=22,l=[];if(tot){var share=tot<=cap?1:cap/tot;[3,1,4,2].forEach(function(u){for(var i=0;i<Math.max(s.army[u]?1:0,Math.round(s.army[u]*share));i++)l.push(u);});}l.slice(0,cap+2).forEach(function(u,i){var row=i%4,c=Math.floor(i/4);P.push({t:'s',u:u,x:1592-c*33-row*9,y:668+row*25,ph:Math.random()*6});});
return P;}
var csig='';
function recrew(){var q=JSON.stringify([s.work,s.army,s.build.map(function(b){return b.k;}),s.train[0]&&[s.train[0].u,Math.min(3,s.train[0].n)],E.RES.map(function(r){return s.res[r]>=E.cap(s);})]);if(q===csig)return;csig=q;people=crew();}
function along(a,p){var d=p*a.len,R=a.road;for(var i=1;i<R.length;i++){var z=Math.hypot(R[i][0]-R[i-1][0],R[i][1]-R[i-1][1]);if(d<=z||i===R.length-1){var q=Math.min(1,d/z);return[R[i-1][0]+(R[i][0]-R[i-1][0])*q,R[i-1][1]+(R[i][1]-R[i-1][1])*q,R[i][0]-R[i-1][0]];}d-=z;}}
var PH=60;
function person(a,dt){var row=a.q?E.RES.indexOf(a.q):0;if(a.t==='c'){a.p+=a.v*dt/a.len;if(a.p>=1){a.p-=1;if(!document.hidden)arrive(a);}var p=along(a,a.p),al=Math.min(1,a.p*14,(1-a.p)*14),fr=Math.floor((T*5.200+a.ph)%4);return{y:p[1],d:function(){fig('work',row,fr,p[0],p[1],PH*(.86+p[1]/Hh*.24),p[2]>0,al);}};}
if(a.t==='w'||a.t==='b'){var c=(T*.95+a.ph)%1.300,up=c<.75,hit=a.c&&!up&&a.up;a.up=up;a.c=1;if(hit){air.dust(a.x+(a.f?26:-26),a.y,2,.6);if(a.t==='b'||a.q==='stone'||a.q==='gold')for(var i=0;i<3;i++)air.add({k:'s',x:a.x+(a.f?28:-28),y:a.y-6,vx:rnd(-90,90),vy:rnd(-120,-30),g:300,r:1.3,l:.35});}var rw=a.t==='b'?1:row,col=a.q==='food'?(up?5:4):(up?4:5);return{y:a.y,d:function(){fig('work',rw,col,a.x,a.y,PH*(.9+a.y/Hh*.2)*(up&&a.q!=='food'?1.1:a.q==='food'&&!up?.82:.86)*(col===4&&a.q!=='food'?1:1),a.f);}};}
if(a.t==='p'){a.p=(a.p+dt*.035)%2;var g=a.p<1?a.p:2-a.p,q=along({len:WL,road:WALK},g),bk=a.p>=1;return{y:q[1],d:function(){fig('us',a.u-1,Math.floor(T*3.2+a.ph)%2+1,q[0],q[1],62,(q[2]>0)!==bk);}};}
if(a.t==='r')return{y:a.y,d:function(){fig('us',a.u-1,4,a.x,a.y,62*AT.us[a.u-1][4][3]/213*(1+Math.sin(T*1.4+a.ph)*.008),!a.f);}};
if(a.t==='t'){var z=(T*.8+a.ph)%1.600;return{y:a.y,d:function(){fig('us',a.u-1,z<.9?0:3,a.x,a.y,(z<.9?1:AT.us[a.u-1][3][3]/AT.us[a.u-1][0][3])*62,a.f);}};}
return{y:a.y,d:function(){fig('us',a.u-1,0,a.x+Math.sin(T*.7+a.ph)*.8,a.y,62*AT.us[a.u-1][0][3]/213*(1+Math.sin(T*1.700+a.ph)*.006),true);}};}
/** a carrier reached the storehouse: show what was really gathered since the last time */
function arrive(a){var n=Date.now(),f=float[a.q]||(float[a.q]={t:n-4000}),got=E.rate(s,a.q)*(n-f.t)/36e5,e=a.road[a.road.length-1];air.dust(e[0],e[1],2,.6);if(got<1||s.res[a.q]>=E.cap(s))return;f.t=n;air.text(AT_.store[0]+{wood:-60,stone:-20,food:60,gold:20}[a.q],AT_.store[1]-130,'+'+Math.floor(got),{wood:'#F1C38B',stone:'#EADCCB',food:'#F6DB78',gold:'#FFC93C'}[a.q],24);if(o.onget)o.onget(a.q);}
/* drawing */
function building(b,G){if(!G.l&&!G.busy){x.globalAlpha=.32;}var c=lit('a_c_'+b+'_'+G.st+'.webp');if(!c){x.globalAlpha=1;return;}var p=pop[b]||0,z=1+Math.sin(Math.min(1,p)*Math.PI)*.07,w=G.w*z,h=G.h*z;x.save();if(G.busy)x.globalAlpha=G.l?.93:.55;var sw=G.w*1.040;x.drawImage(SHADE,G.x-sw*.47,G.y-G.h*.26,sw,G.h*.36);x.drawImage(c,G.x-w/2,G.y-h,w,h);if(sel===b||p>0){x.globalCompositeOperation='lighter';x.globalAlpha=p>0?p*.6:.14+Math.sin(T*3)*.05;x.drawImage(c,G.x-w/2,G.y-h,w,h);}x.restore();x.globalAlpha=1;
if(G.busy){// poles, planks and ropes around the work
var X0=G.x-G.w*.47,X1=G.x+G.w*.47,Y0=G.y-4,hh=Math.max(G.h*.8,70),C=function(a){return'rgb('+L.m.map(function(m,i){return Math.round(a[i]*m/255);}).join()+')';},bar=function(ax,ay,bx,by,w){[[w,C([70,42,22]),0],[w*.6,C([150,100,58]),-w*.12],[w*.2,C([206,156,102]),-w*.3]].forEach(function(l){x.lineWidth=l[0];x.strokeStyle=l[1];x.beginPath();x.moveTo(ax+l[2],ay+l[2]);x.lineTo(bx+l[2],by+l[2]);x.stroke();});};x.lineCap='round';
bar(X0,Y0,G.x-G.w*.17,Y0-hh*.62,3);bar(X1,Y0,G.x+G.w*.17,Y0-hh*.62,3);[X0,G.x-G.w*.16,G.x+G.w*.16,X1].forEach(function(X,i){var o=i%3?9:0;bar(X+(i%2?1:-1),Y0+o,X,Y0-hh-(i%2?10:0),4.4);});[.38,.76].forEach(function(p,r){bar(X0-9,Y0-hh*p+2,X1+9,Y0-hh*p-2,5.5);x.fillStyle=C([188,150,98]);[X0,G.x-G.w*.16,G.x+G.w*.16,X1].forEach(function(X){x.fillRect(X-4,Y0-hh*p-5,8,3);x.fillRect(X-4,Y0-hh*p+1,8,2.4);});});x.lineCap='butt';}}
/** torches: one more for every level, so that each upgrade is seen */
function torches(b,G){if(!G.l||b==='wall'||b==='tower')return[];var n=Math.min(6,G.l-1),l=[];for(var i=0;i<n;i++){var a=(i%2?1:-1)*(.36+.1*Math.floor(i/2)),d=Math.floor(i/2);l.push([G.x+G.w*a*1.120,G.y+8-d*17]);}return l;}
function torch(p){x.strokeStyle='rgb('+L.m.map(function(m,i){return Math.round([84,52,28][i]*m/255);}).join()+')';x.lineWidth=3.500;x.beginPath();x.moveTo(p[0],p[1]);x.lineTo(p[0],p[1]-30);x.stroke();}
function glow(X,Y,R,a){if(a<=.01)return;x.globalAlpha=a;x.drawImage(GLOW,X-R,Y-R,R*2,R*2);}
var GL=[[300,858],[420,846],[540,868],[640,888],[760,908],[880,932],[960,950],[1080,972],[1190,985],[1330,1002],[1480,1022],[1590,1036]],gl=GL.map(function(){return Math.random()*6;});
function update(dt){T+=dt;E.BK.forEach(function(b){pop[b]=Math.max(0,(pop[b]||0)-dt*.8);});air.step(dt);}
function paint(c,dt,V){x=c;zoom=V.z;var gr=lit('a_ground.webp');if(!gr)return;x.drawImage(gr,0,0,W,Hh);var G={},l=[];E.BK.forEach(function(b){G[b]=geo(b);});
if(L.n>.55){var R=E.rng(7);x.fillStyle='#fff';for(var i=0;i<46;i++){var tw=(L.n-.5)*1.5*(.35+R()*.6)*(.8+.2*Math.sin(T*2+i));x.globalAlpha=Math.min(.9,tw);var px=1395+R()*520,py=R()*62,z=R()<.2?2:1.2;x.fillRect(px,py,z,z);}x.globalAlpha=1;}
x.globalCompositeOperation='lighter';GL.forEach(function(p,i){for(var j=0;j<3;j++){var a=Math.sin(T*(1.3+j*.5)+gl[i]+j*2.1);if(a<.2)continue;x.globalAlpha=(a-.2)*(.5-.28*L.n);x.fillStyle=L.n>.5?'#8FB0E8':'#EAF6FF';x.beginPath();x.ellipse(p[0]+j*31+Math.sin(T*.6+i)*7,p[1]+j*13+Math.sin(i*3+j)*7,15*a,1.7,.13,0,7);x.fill();}});
// the big fire in the middle
var bf=.88+.12*Math.sin(T*10)+.06*Math.sin(T*23);glow(FIRE0[0],FIRE0[1]-8,(120+L.n*150)*bf,.3+.42*L.n);x.globalCompositeOperation='source-over';
if(L.n<.6&&!calm){for(var c2=0;c2<2;c2++){x.globalAlpha=.2*(1-L.n);var cx=(T*(11+c2*4)+c2*1150)%2900-500;x.drawImage(CLOUD,cx,330+c2*260,760,300);}}
x.globalAlpha=1;
E.BK.forEach(function(b){var q=G[b];l.push({y:q.y-(b==='train'?q.h*.5:q.h*.12),d:function(){building(b,q);}});torches(b,q).forEach(function(p){l.push({y:p[1],d:function(){torch(p);}});});});
// a flag for every two levels of the main tent
var fl=[[1500,640],[1690,520],[686,612],[1040,540],[470,560]];for(i=0;i<Math.min(5,Math.ceil(s.b.hq/2));i++)(function(p,i){l.push({y:p[1],d:function(){AV.flag(x,'us',p[0],p[1],108,T,i*1.7,1,64);if(L.n>.1){}}});})(fl[i],i);
l.push({y:FIRE0[1],d:function(){x.drawImage(SHADE,FIRE0[0]-44,FIRE0[1]-14,88,30);x.fillStyle='rgb('+L.m.map(function(m,i){return Math.round([146,116,92][i]*m/255);}).join()+')';for(var i=0;i<9;i++){var a=i/9*6.283;x.beginPath();x.ellipse(FIRE0[0]+Math.cos(a)*25,FIRE0[1]+Math.sin(a)*9,6.5,5,0,0,7);x.fill();}x.strokeStyle='#2A160B';x.lineWidth=6;x.beginPath();x.moveTo(FIRE0[0]-15,FIRE0[1]+3);x.lineTo(FIRE0[0]+13,FIRE0[1]-9);x.moveTo(FIRE0[0]+15,FIRE0[1]+3);x.lineTo(FIRE0[0]-13,FIRE0[1]-9);x.stroke();}});
people.forEach(function(a){l.push(person(a,dt));});l.sort(function(a,b){return a.y-b.y;});l.forEach(function(a){a.d();});
var f=o.find&&o.find();if(f){var P=FIND[f.p];x.globalAlpha=1;x.drawImage(SHADE,P[0]-28,P[1]-10,56,20);var im=IM['a_ico.webp'];if(im)x.drawImage(im,160,320,160,160,P[0]-26,P[1]-42,52,52);x.globalCompositeOperation='lighter';glow(P[0],P[1]-14,56,.32+.2*Math.sin(T*3.5));x.globalCompositeOperation='source-over';}
if(!calm){var B0=dt*14;if(Math.random()<B0){air.flame(FIRE0[0],FIRE0[1]-6,1.5);}if(Math.random()<B0)air.flame(FIRE0[0],FIRE0[1]-10,1.2);if(Math.random()<dt*2.5)air.smoke(FIRE0[0],FIRE0[1]-46,.7);}
if(s.inc&&!calm&&Math.random()<dt*7)air.add({k:'d',x:rnd(1690,1880),y:rnd(280,330),vx:rnd(-10,4),vy:rnd(-26,-12),r:rnd(16,30),l:rnd(2,3.5),q:.55});
x.globalCompositeOperation='lighter';E.BK.forEach(function(b){var q=G[b];if(!q.l)return;var X0=q.x-q.w/2,Y0=q.y-q.h;((FIRE[b]||[])[q.st-1]||[]).forEach(function(z,i){var X=X0+q.w*z[0],Y=Y0+q.h*z[1],n=.86+.14*Math.sin(T*11+i*3+q.x)+.06*Math.sin(T*23);glow(X,Y,70*z[2]*n,.35+.5*L.n);if(Math.random()<dt*13)air.flame(X,Y+4,z[2]*.7);});
((LAMP[b]||[])[q.st-1]||[]).forEach(function(z,i){glow(X0+q.w*z[0],Y0+q.h*z[1],62*z[2]*(.95+.05*Math.sin(T*4+i+q.x)),L.n*.72);});
torches(b,q).forEach(function(p,i){glow(p[0],p[1]-32,30+L.n*36*(.92+.08*Math.sin(T*9+i*2+q.x)),.3+.5*L.n);if(Math.random()<dt*8)air.flame(p[0],p[1]-31,.42);});
var m=SMOKE[b]&&SMOKE[b][q.st-1];if(m&&Math.random()<dt*2.6)air.smoke(X0+q.w*m[0],Y0+q.h*m[1],m[2]);
if(q.busy&&Math.random()<dt*2)air.dust(q.x+rnd(-.4,.4)*q.w,q.y,1,1);});
if(s.inc)glow(1790,322,150,.28+.18*Math.sin(T*2.4));x.globalCompositeOperation='source-over';x.globalAlpha=1;
air.draw(x,1-L.n*.45,17/zoom);}
function need(){return E.BK.map(function(b){return'a_c_'+b+'_'+stage(Math.max(1,s.b[b]))+'.webp';});}
relight();setInterval(relight,3e4);
api={W:W,H:Hh,max:1.75,FIND:FIND,AT:AT_,
ready:function(){return Promise.all(['a_ground.webp','a_set_us.webp','a_set_work.webp','a_flag_us.jpg','a_ico.webp'].concat(need()).map(load)).then(function(){recrew();});},
enter:function(){if(o.enter)o.enter();},update:update,draw:paint,tap:function(X,Y){if(o.tap)o.tap(X,Y);},
geo:geo,select:function(b){sel=b;},
/** new state: other people, other pictures */
state:function(ns){s=ns;recrew();need().forEach(load);},
done:function(b){pop[b]=1;var G=geo(b);air.dust(G.x,G.y,16,1.6);for(var i=0;i<34;i++)air.add({k:'s',x:G.x+rnd(-.4,.4)*G.w,y:G.y-G.h*rnd(.2,.9),vx:rnd(-110,110),vy:rnd(-190,-30),g:260,r:2.4,l:rnd(.6,1.3)});air.text(G.x,G.y-G.h-6,'רמה '+s.b[b],'#FFE2A0',30,2.8);},
puff:function(b){var G=geo(b);air.dust(G.x,G.y,12,1.4);},num:function(X,Y,t){air.text(X,Y,t,'#FFE2A0',28);},relight:function(d){o.now=function(){return d;};relight();},light:function(){return L;}};return api;};
window.CampScene.light=light;window.CampScene.stage=stage;
})();
