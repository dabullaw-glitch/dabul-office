// the living city: one canvas in world units, 1920 x 1088. City page and harbour page use the same one.
// var c = Scene.make(canvas, {onpick:fn(key), port:true})   c.look(key) c.free(left,bottom) c.up(key,grew) c.burst(key,n) c.ship('go') c.at(el,x,y)
(function(){
var VW=1920,VH=1088,calm=matchMedia('(prefers-reduced-motion: reduce)').matches,TAU=6.2832;
var P=function(n){return BASE+'img/'+n;},R=Math.random;
function im(n){var i=new Image();i.decoding='async';i.src=P(n);return i;}
function ok(i){return i&&i.complete&&i.naturalWidth;}
// where every building stands: middle, ground line, size for each of its three pictures
var B={coal:[325,522,[.80,.84,.90]],ore:[735,522,[.76,.80,.88]],parts:[1255,522,[.84,.88,.92]],works:[1655,522,[.80,.84,.92]],store:[330,772,[.70,.72,.78]],steel:[968,774,[.90,.98,.98]],port:[1560,856,[.80,.80,.80]]};
var ROW=['coal','ore','parts','works','store','steel'];
// chimneys and the furnace mouth, as parts of the picture
var CH={steel:[[[.80,.03],[.34,.16]],[[.47,.03],[.84,.25]],[[.45,.03],[.86,.06]]],coal:[[[.875,.2]],[[.85,.14]],[[.81,.05]]],ore:[[[.88,.02]],[[.87,.03]],[[.9,.02]]],parts:[[[.35,.02]],[[.77,.05]],[[.80,.02]]],works:[[[.88,.06]],[[.83,.03]],[[.885,.05]]]};
var MOUTH=[[.30,.82],[.44,.79],[.42,.78]];
var LAMP=[[54,400,1],[515,399,1],[1001,400,1],[1438,397,1],[1876,398,1],[479,560,.8],[655,560,.8],[1288,560,.8],[1466,560,.8],[156,319,.6],[347,319,.6],[540,319,.6],[722,319,.6],[933,319,.6],[1134,319,.6],[1308,319,.6],[1480,319,.6],[1658,319,.6],[1826,319,.6]];
function hash(n){n=Math.imul(n^n>>>15,2246822519);n=Math.imul(n^n>>>13,3266489917);return((n^n>>>16)>>>0)/4294967296;}
function dot(a,b,c){var d=document.createElement('canvas');d.width=d.height=64;var x=d.getContext('2d'),g=x.createRadialGradient(32,32,0,32,32,32);g.addColorStop(0,a);g.addColorStop(.35,b);g.addColorStop(1,c);x.fillStyle=g;x.fillRect(0,0,64,64);return d;}
var SP={hot:dot('rgba(255,214,140,1)','rgba(255,140,50,.5)','rgba(255,100,20,0)'),warm:dot('rgba(255,190,110,.9)','rgba(255,150,70,.32)','rgba(255,120,40,0)'),cold:dot('rgba(220,245,255,1)','rgba(110,190,240,.45)','rgba(80,160,230,0)'),smoke:dot('rgba(130,124,122,.55)','rgba(110,106,106,.3)','rgba(90,88,90,0)'),dust:dot('rgba(176,150,122,.6)','rgba(150,128,104,.3)','rgba(130,110,90,0)'),dark:dot('rgba(0,0,0,.8)','rgba(0,0,0,.45)','rgba(0,0,0,0)')};
// how light it is outside, by the clock in Israel. 0 night, 1 day
function light(h){function s(a,b){var k=Math.max(0,Math.min(1,(h-a)/(b-a)));return k*k*(3-2*k);}return s(5.4,7.6)*(1-s(16.6,18.6));}
function hour(){if(typeof window.SCH==='number')return window.SCH;try{var p=new Intl.DateTimeFormat('en-GB',{timeZone:'Asia/Jerusalem',hour:'2-digit',minute:'2-digit',hour12:false}).format(new Date()).split(':');return +p[0]%24+p[1]/60;}catch(e){return new Date().getHours();}}
window.Scene={B:B,light:light,hour:hour,SP:SP,make:function(cv,o){
o=o||{};var g=cv.getContext('2d'),W=0,H=0,D=1,C={x:960,y:560,z:0,tx:960,ty:560,tz:0,vx:0},free=[0,0],s=function(){return S.s;};
var I={night:im('s_night.jpg'),day:null,loco:im('s_x_loco.webp'),wcoal:im('s_x_wcoal.webp'),wore:im('s_x_wore.webp'),wsteel:im('s_x_wsteel.webp'),ship:im('s_x_ship.webp'),crane:im('s_x_crane.webp'),jib:im('s_x_jib.webp')},BI={},GH={};
function pic(k,t){var n=k+t;return BI[n]||(BI[n]=im('s_c_'+(k==='parts'?'gears':k)+'_'+t+'.webp'));}
var L=0,plate=document.createElement('canvas'),pl='';plate.width=VW;plate.height=VH;
function mix(){L=light(hour());if(L>0&&!I.day)I.day=im('s_day.jpg');var k=(ok(I.night)?1:0)+'|'+(ok(I.day)?1:0)+'|'+L.toFixed(2);if(k===pl)return;pl=k;var x=plate.getContext('2d');x.globalAlpha=1;if(ok(I.night)&&!(L===1&&ok(I.day)))x.drawImage(I.night,0,0,VW,VH);if(L>0&&ok(I.day)){x.globalAlpha=L;x.drawImage(I.day,0,0,VW,VH);}}
var wet=0;function sky(){var h=Math.floor(Date.now()/5400000);wet=typeof window.SCW==='number'?window.SCW:L<.5?(hash(h)<.75?1:.35):hash(h+9)<.35?.7:0;}
// ---- camera
function size(){W=cv.clientWidth;H=cv.clientHeight;if(!W||!H)return;D=Math.min(devicePixelRatio||1,W<800?2:1.6,Math.sqrt(2600000/(W*H)));cv.width=Math.round(W*D);cv.height=Math.round(H*D);if(!C.z){home();C.x=C.tx;C.y=C.ty;C.z=C.tz;}else clamp();}
function minz(){return Math.max((W-free[0])/VW,(H-free[1])/VH);}
function base(){return Math.max(minz(),W<800?Math.max(.6,H/VH):W/VW);}
function clamp(){C.tz=Math.max(minz(),C.tz);var fw=(W-free[0])/C.tz,fh=(H-free[1])/C.tz;C.tx=Math.max(fw/2,Math.min(VW-fw/2,C.tx));C.ty=Math.max(fh/2,Math.min(VH-fh/2,C.ty));}
function home(){C.tz=base();C.tx=W<800?968:960;C.ty=o.port?860:VH*.5;if(o.port){C.tz=Math.max(minz(),W<800?.62:.86);C.tx=1300;}clamp();}
var api={home:home,free:function(l,b){free=[l,b];clamp();},cam:C,
look:function(k){if(k==='tower'){C.tz=base()*1.25;C.tx=1660;C.ty=250;clamp();return;}var b=B[k];if(!b)return;C.tz=Math.max(base()*(W<800?1.08:1.22),minz());C.tx=k==='port'?1430:b[0];C.ty=k==='port'?850:b[1]-(W<800?190:120);clamp();},
// the camera runs into a building before its inside opens
dive:function(k){var b=k==='tower'?[1720,120]:B[k];if(!b)return;C.fast=1;C.tz=base()*3.4;C.tx=b[0]+(k==='steel'?-40:0);C.ty=b[1]-(k==='tower'?0:80);clamp();setTimeout(function(){C.fast=0;},900);},
nudge:function(dx){C.tx-=dx/C.z;C.x=C.tx;clamp();C.x=C.tx;},
at:function(x,y){return[free[0]+(W-free[0])/2+(x-C.x)*C.z,(H-free[1])/2+(y-C.y)*C.z];}};
function world(px,py){return[(px-free[0]-(W-free[0])/2)/C.z+C.x,(py-(H-free[1])/2)/C.z+C.y];}
api.world=world;
// ---- buildings and what happens to them
var st={};ROW.concat('port').forEach(function(k){st[k]={pop:0,grow:0,old:0,num:R()*4,acc:0};});
function dims(k,t,l){var b=B[k],i=pic(k,t);if(!ok(i))return null;var q=b[2][t-1]*(1+Math.min(.07,(t===1?l:t===2?l-5:l-15)*.012));return{i:i,w:i.naturalWidth*q,h:i.naturalHeight*q};}
function ghost(k){if(GH[k])return GH[k];var i=pic(k,1);if(!ok(i))return null;var c=document.createElement('canvas');c.width=i.naturalWidth;c.height=i.naturalHeight;var x=c.getContext('2d');x.drawImage(i,0,0);x.globalCompositeOperation='source-atop';x.fillStyle='rgba(120,176,212,.82)';x.fillRect(0,0,c.width,c.height);return GH[k]=c;}
api.up=function(k,grew,old){var b=st[k];if(!b)return;b.pop=1;if(grew&&!calm){b.grow=.001;b.old=old;}api.burst(k,grew?3:1);dust(k,grew?26:12);if(grew)shake=9;};
api.burst=function(k,n){if(calm||!B[k])return;var b=B[k],p=k==='steel'?mouth():[b[0],b[1]-90];for(var i=0;i<14+n*16;i++)spark(p[0],p[1],1+n*.25);};
function dust(k,n){if(calm)return;var b=B[k];for(var i=0;i<n;i++)ps.push({s:'dust',x:b[0]+(R()-.5)*340,y:b[1]-R()*16,vx:(R()-.5)*90,vy:-12-R()*26,l:1.1+R(),a:0,z:26+R()*30});}
function spark(x,y,p){var a=R()*TAU,v=40+R()*170*p;ps.push({s:'spark',x:x,y:y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-90*p,l:.5+R()*.8,a:0,z:2.4+R()*3});}
function mouth(){var t=S.tier('steel'),d=dims('steel',t,s().lv.steel),m=MOUTH[t-1],b=B.steel;return d?[b[0]-d.w/2+d.w*m[0],b[1]-d.h+d.h*m[1]]:[b[0],b[1]-60];}
var ps=[],nums=[],shake=0,T=0;
function smoke(x,y,z,k){ps.push({s:'smoke',x:x,y:y,vx:9+R()*12,vy:-20-R()*14,l:3.4+R()*1.6,a:0,z:z||9,k:k||1});}
function house(k){var b=B[k],l=s().lv[k],q=st[k],t=S.tier(k),d;
if(!l){var gh=ghost(k);if(!gh)return;var w=gh.width*b[2][0],h=gh.height*b[2][0];g.globalAlpha=.22+.05*Math.sin(T*1.6+b[0]);g.drawImage(gh,b[0]-w/2,b[1]-h,w,h);g.globalAlpha=.5;g.strokeStyle='#8FC1DE';g.lineWidth=1.6;g.setLineDash([10,8]);g.beginPath();g.ellipse(b[0],b[1]-10,w*.56,26,0,0,TAU);g.stroke();g.setLineDash([]);g.globalAlpha=1;return;}
d=dims(k,t,l);if(!d)return;q.d=d;
g.globalAlpha=.8-L*.25;g.drawImage(SP.dark,b[0]-d.w*.62,b[1]-34,d.w*1.24,62);g.globalAlpha=1;
var sy=1,sx=1;if(q.pop>0){var e=Math.sin(q.pop*15)*q.pop*.05;sy=1+e;sx=1-e*.6;}
if(q.grow){var ed=q.grow,od=dims(k,q.old,l),yy=b[1]-d.h*ed;if(od){g.save();g.beginPath();g.rect(b[0]-400,b[1]-900,800,900-d.h*ed);g.clip();g.globalAlpha=1-ed;g.drawImage(od.i,b[0]-od.w/2,b[1]-od.h,od.w,od.h);g.restore();}
g.save();g.beginPath();g.rect(b[0]-400,yy,800,d.h*ed+4);g.clip();g.drawImage(d.i,b[0]-d.w/2,b[1]-d.h,d.w,d.h);g.restore();g.globalCompositeOperation='lighter';g.globalAlpha=.9;g.drawImage(SP.hot,b[0]-d.w*.6,yy-16,d.w*1.2,32);g.globalCompositeOperation='source-over';g.globalAlpha=1;for(var i=0;i<3;i++)spark(b[0]+(R()-.5)*d.w*.8,yy,.7);return;}
var on=api.sel===k;g.drawImage(d.i,b[0]-d.w/2*sx,b[1]-d.h*sy,d.w*sx,d.h*sy);
if(on){g.globalCompositeOperation='lighter';g.globalAlpha=.1+.05*Math.sin(T*3);g.drawImage(d.i,b[0]-d.w/2,b[1]-d.h,d.w,d.h);g.globalCompositeOperation='source-over';g.globalAlpha=1;}
if(k==='works'&&s().jobs.length&&!calm&&Math.sin(T*23)+Math.sin(T*7.3)>.7){g.globalCompositeOperation='lighter';g.globalAlpha=.8;g.drawImage(SP.cold,b[0]-d.w*.1-60,b[1]-d.h*.28-60,120,120);g.globalCompositeOperation='source-over';g.globalAlpha=1;if(R()<.5)spark(b[0]-d.w*.1,b[1]-d.h*.28,.5);}
if(k==='parts'&&!calm){var pu=Math.max(0,Math.sin(T*2.6));g.globalCompositeOperation='lighter';g.globalAlpha=pu*.35;g.drawImage(SP.hot,b[0]-d.w*.42,b[1]-d.h*.42,d.w*.42,d.h*.3);g.globalCompositeOperation='source-over';g.globalAlpha=1;}}
function fire(){if(!st.steel.d||st.steel.grow)return;var m=mouth(),l=s().lv.steel,br=.5+.5*Math.sin(T*1.5),fl=.5+.5*Math.sin(T*11+Math.sin(T*7)*2),r=(150+Math.min(170,l*7))*(1+br*.13),hot=S.ready()?1:.55;g.globalCompositeOperation='lighter';g.globalAlpha=(.42+.2*br+.07*fl)*hot;g.drawImage(SP.warm,m[0]-r,m[1]-r,r*2,r*2);g.globalAlpha=(.55+.25*fl)*hot;g.drawImage(SP.hot,m[0]-46,m[1]-46,92,92);g.globalAlpha=(.2+.12*br)*hot*(1-L*.5);g.drawImage(SP.warm,m[0]-r*1.5,B.steel[1]-26,r*3,70);g.globalCompositeOperation='source-over';g.globalAlpha=1;if(!calm&&R()<.10+Math.min(.3,l*.012))spark(m[0]+(R()-.5)*18,m[1],.45);}
// ---- trains. long goods train on the viaduct, small wagons on the quay
var tr={x:2100,v:0,on:true,wait:0},cart=[{x:300,d:1,k:'wcoal'},{x:1500,d:-1,k:'wsteel'}];
function train(dt){var n=1+Math.min(3,Math.floor((s().lv.coal+s().lv.ore)/8)),len=240+n*2*112;if(tr.on){tr.v+=(150-tr.v)*dt*.6;tr.x-=tr.v*dt;if(tr.x<-len-80){tr.on=false;tr.wait=9+R()*14;}}else{tr.wait-=dt;if(tr.wait<=0){tr.on=true;tr.x=VW+60;tr.v=150;if(o.sound)o.sound('whistle');}return;}
if(!ok(I.loco)||!ok(I.wcoal))return;var y=264,b=Math.sin(tr.x*.09)*.7;for(var i=0;i<n*2;i++){var w=i<n?I.wcoal:I.wore;if(ok(w))g.drawImage(w,tr.x+240+i*112,y-60.5+Math.sin(tr.x*.09+i)*.6,112,60.5);}
if(L<.7){g.globalCompositeOperation='lighter';g.globalAlpha=.5*(1-L);var q=g.createLinearGradient(tr.x+20,0,tr.x-330,0);q.addColorStop(0,'rgba(255,214,150,.75)');q.addColorStop(1,'rgba(255,214,150,0)');g.fillStyle=q;g.beginPath();g.moveTo(tr.x+22,y-52);g.lineTo(tr.x-330,y-104);g.lineTo(tr.x-330,y+2);g.lineTo(tr.x+22,y-44);g.fill();g.globalCompositeOperation='source-over';g.globalAlpha=1;}
g.drawImage(I.loco,tr.x,y-75+b,240,75);if(!calm&&R()<dt*16)smoke(tr.x+43,y-76,8,1.2);}
function carts(dt){cart.forEach(function(c,i){c.x+=c.d*dt*(calm?0:46);if(c.x>1700){c.d=-1;c.k=i?'wore':'wsteel';}if(c.x<150){c.d=1;c.k=i?'wsteel':'wcoal';}var w=I[c.k];if(!ok(w))return;var h=94*w.naturalHeight/w.naturalWidth;g.globalAlpha=.6;g.drawImage(SP.dark,c.x-52,786,104,16);g.globalAlpha=1;g.drawImage(w,c.x-47,794-h+Math.sin(c.x*.3)*.5,94,h);if(c.k==='wsteel'){g.globalCompositeOperation='lighter';g.globalAlpha=.35;g.drawImage(SP.warm,c.x-60,740,120,80);g.globalCompositeOperation='source-over';g.globalAlpha=1;}});}
// ---- harbour: cranes, crates and the ship
var sh={x:2400,st:'away',t:4,load:0};
api.ship=function(){if(sh.st==='dock'||sh.st==='in'){sh.st='out';sh.t=0;sh.v=0;if(o.sound)o.sound('horn');}};
function ship(dt){if(!s().lv.port)return;var dock=1240;sh.t+=dt;if(sh.st==='away'){if(sh.t>9){sh.st='in';sh.x=2300;sh.t=0;sh.load=0;}}else if(sh.st==='in'){sh.x+=(dock-sh.x)*Math.min(1,dt*.42);if(sh.x-dock<3){sh.st='dock';sh.t=0;}}else if(sh.st==='dock'){if(sh.t>70)api.ship();}else{sh.v=Math.min(130,(sh.v||0)+dt*34);sh.x-=sh.v*dt;if(sh.x<-400){sh.st='away';sh.t=0;}}
if(sh.st==='away'||!ok(I.ship))return;var w=560,h=193,b=calm?0:Math.sin(T*.9)*2.4,y=1052+b;g.save();g.translate(sh.x,y);g.rotate(calm?0:Math.sin(T*.7)*.004);g.globalAlpha=.2;g.scale(1,-1);g.drawImage(I.ship,-w/2,-h+26,w,h);g.scale(1,-1);g.globalAlpha=1;for(var i=0;i<Math.min(6,sh.load);i++)crate(-w*.19+(i%3)*42+(i>2?20:0),-h*.38-(i>2?26:0),40);g.drawImage(I.ship,-w/2,-h,w,h);g.restore();
g.globalCompositeOperation='lighter';g.globalAlpha=.24*(1-L*.8);for(i=0;i<5;i++)g.drawImage(SP.warm,sh.x-230+i*110,1040+Math.sin(T*2+i)*3,60,50);g.globalCompositeOperation='source-over';g.globalAlpha=1;if(!calm&&R()<dt*(sh.st==='dock'?3:9))smoke(sh.x+w*.245,y-h*.86,10);
if(sh.st!=='dock'){g.globalAlpha=.3;g.strokeStyle='#DCE8EE';g.lineWidth=2;g.beginPath();g.moveTo(sh.x-w/2+14,1056);g.quadraticCurveTo(sh.x-w/2-30,1060,sh.x-w/2-60,1070);g.stroke();g.globalAlpha=1;}}
function crate(x,y,w){var i=pic('store',1);if(ok(i))g.drawImage(i,268,192,54,37,x-w/2,y-w*.69,w,w*.69);}
var hook=[0,0];api.hook=function(){return hook;};
function crane(cx,ph,main){if(!ok(I.crane)||!ok(I.jib))return;var gy=856,k=.8,w=261*k,h=399*k,p=calm?.1:((T+ph)%16)/16,E=function(a,b){var q=Math.max(0,Math.min(1,(p-a)/(b-a)));return q*q*(3-2*q);};
// rest, down to the quay, up with a crate, turn to the ship, down, up, back
var ang=-.10+.20*(E(.34,.5)-E(.82,.98)),ro=70+150*(E(.02,.16)-E(.2,.32))+190*(E(.52,.64)-E(.7,.8)),has=p>.18&&p<.66,atShip=sh.st==='dock';if(main&&has&&p>.5&&!atShip)ro=90;
g.globalAlpha=.7;g.drawImage(SP.dark,cx-w*.66,gy-20,w*1.32,40);g.globalAlpha=1;var jl=540*k,px=cx-6,py=gy-h+92;
g.save();g.translate(px,py);g.rotate(ang);g.drawImage(I.jib,-jl+26,-52*k-14,jl,113*k);g.restore();
var tx=px+Math.cos(ang)*(-jl+40),ty=py+Math.sin(ang)*(-jl+40)+4,sw=calm?0:Math.sin(T*1.4+ph)*7;if(main){hook[0]=tx+sw;hook[1]=ty+ro;}
g.strokeStyle='rgba(20,18,18,.95)';g.lineWidth=2.4;g.beginPath();g.moveTo(tx-3,ty);g.lineTo(tx+sw-3,ty+ro);g.moveTo(tx+3,ty);g.lineTo(tx+sw+3,ty+ro);g.stroke();g.fillStyle='#3a3029';g.fillRect(tx+sw-7,ty+ro-3,14,11);
if(main&&api.gift){g.globalCompositeOperation='lighter';g.globalAlpha=.6+.3*Math.sin(T*4);g.drawImage(SP.hot,tx+sw-70,ty+ro-32,140,140);g.globalCompositeOperation='source-over';g.globalAlpha=1;crate(tx+sw,ty+ro+48,62);hook[1]+=26;}else if(has)crate(tx+sw,ty+ro+38,46);
if(main&&atShip&&p>.655&&sh.lp<=.655)sh.load++;if(main)sh.lp=p;
g.drawImage(I.crane,cx-w/2,gy-h,w,h);if(L<.8){g.globalCompositeOperation='lighter';g.globalAlpha=(1-L)*.5;g.drawImage(SP.warm,cx-70,gy-h-10,140,140);g.globalCompositeOperation='source-over';g.globalAlpha=1;}}
function port(){var l=s().lv.port;if(!l){g.globalAlpha=.3+.06*Math.sin(T*1.6);if(ok(I.crane)){var h=GH.crane;if(!h){h=GH.crane=document.createElement('canvas');h.width=261;h.height=399;var x=h.getContext('2d');x.drawImage(I.crane,0,0,261,399);x.globalCompositeOperation='source-atop';x.fillStyle='rgba(120,176,212,.82)';x.fillRect(0,0,261,399);}g.drawImage(h,1660-104,856-319,209,319);}g.globalAlpha=1;return;}
if(l>=8)crane(655,9,false);if(l>=3)crane(1860,5,false);crane(1660,0,true);}
// ---- weather and light
var spl=[],fl=0,nf=30,wv=[];
function water(){for(var y=946;y<VH;y+=6){var d=(y-940)/148,x=Math.sin(T*1.3+y*.11)*3.4*d+Math.sin(T*.7+y*.05)*2;g.drawImage(plate,8,y,VW-16,6,x-2,y,VW+4,6.6);}
g.globalCompositeOperation='lighter';for(var i=0;i<26;i++){var a=(hash(i*7+3)+T*.05*(hash(i)+.4))%1,xx=hash(i*13)*VW+Math.sin(T+i)*14,yy=956+hash(i*31)*126;g.globalAlpha=Math.sin(a*3.14)*(L>.5?.16:.26);g.drawImage(L>.5?SP.cold:SP.warm,xx-34,yy-3,68,6);}g.globalCompositeOperation='source-over';g.globalAlpha=1;}
function lamps(){if(L>.95)return;g.globalCompositeOperation='lighter';LAMP.forEach(function(p,i){var r=66*p[2]*(1+.05*Math.sin(T*2.1+i*1.7)),f=hash(Math.floor(T*9)+i*57)<.012?.35:1;g.globalAlpha=(1-L)*.6*f;g.drawImage(SP.warm,p[0]-r,p[1]-r,r*2,r*2);});
for(var i=0;i<34;i++){var on=Math.sin(T*.13*(1+hash(i))+i*9);if(on<.1)continue;g.globalAlpha=(1-L)*Math.min(1,on*2)*.75;var x=hash(i*17+1)*VW,y=196+hash(i*29+5)*56;g.drawImage(SP.hot,x-4,y-4,8,8);}
var t=Math.min(1,s().tower.best/10),pu=.5+.5*Math.sin(T*1.1);g.globalAlpha=(1-L)*(.4+.3*pu);g.drawImage(SP.cold,1720-90,34-90,180,180);if(t>0){g.globalAlpha=(1-L*.6)*(.2+t*.5);g.drawImage(SP.warm,1720-80,250-t*250,160,t*290);}
g.save();g.translate(1720,30);for(i=0;i<2;i++){g.rotate(i?3.1416:Math.sin(T*.16)*.5);g.globalAlpha=(1-L)*.24;var q=g.createLinearGradient(0,0,700,0);q.addColorStop(0,'rgba(150,215,255,.8)');q.addColorStop(1,'rgba(150,215,255,0)');g.fillStyle=q;g.beginPath();g.moveTo(0,-2);g.lineTo(700,-52);g.lineTo(700,52);g.lineTo(0,2);g.fill();}g.restore();g.globalCompositeOperation='source-over';g.globalAlpha=1;}
function rain(dt){if(wet<.1||calm)return;var n=Math.round((W<800?60:150)*wet),v=[W/C.z,H/C.z],x0=C.x-(free[0]+(W-free[0])/2)/C.z,y0=C.y-(H-free[1])/2/C.z;g.strokeStyle=L>.5?'rgba(230,238,244,.5)':'rgba(170,198,220,.5)';g.lineWidth=1.1/Math.max(.6,C.z);g.globalAlpha=.45;g.beginPath();for(var i=0;i<n;i++){var sp=760+(i%5)*130,x=x0+((hash(i*3)*v[0]*1.1-T*70*(1+i%3*.2))%(v[0]*1.1)+v[0]*1.1)%(v[0]*1.1),y=y0+(hash(i*5)*v[1]+T*sp)%(v[1]*1.1)-20;g.moveTo(x,y);g.lineTo(x-3.4,y+24+i%4*6);}g.stroke();
if(R()<dt*60*wet)spl.push({x:x0+R()*v[0],y:R()<.35?380+R()*145:R()<.6?625+R()*235:960+R()*120,a:0});spl=spl.filter(function(p){p.a+=dt*2.6;if(p.a>1)return false;g.globalAlpha=(1-p.a)*.5;g.beginPath();g.ellipse(p.x,p.y,3+p.a*11,1+p.a*3.6,0,0,TAU);g.stroke();return true;});g.globalAlpha=1;
if(L<.4&&wet>.8){nf-=dt;if(nf<0){nf=34+R()*50;fl=1;if(o.sound)setTimeout(function(){o.sound('thunder');},900);}}if(fl>0){fl-=dt*1.5;g.globalCompositeOperation='lighter';g.globalAlpha=Math.max(0,fl)*.16;g.fillStyle='#A9CBE6';g.fillRect(0,0,VW,300);g.globalAlpha=Math.max(0,fl)*.07;g.fillRect(0,300,VW,800);g.globalCompositeOperation='source-over';g.globalAlpha=1;}}
var bird=[];function birds(dt){if(L<.6||calm)return;while(bird.length<5)bird.push({x:R()*VW,y:40+R()*150,v:18+R()*22,p:R()*9});g.strokeStyle='rgba(40,46,54,.7)';g.lineWidth=2;bird.forEach(function(b){b.x-=b.v*dt;if(b.x<-30){b.x=VW+30;b.y=40+R()*150;}var f=Math.sin(T*5+b.p)*4;g.beginPath();g.moveTo(b.x-9,b.y-f);g.quadraticCurveTo(b.x-4,b.y-3,b.x,b.y);g.quadraticCurveTo(b.x+4,b.y-3,b.x+9,b.y-f);g.stroke();});}
function parts(dt,kind){for(var i=ps.length-1;i>=0;i--){var p=ps[i],hot=p.s==='spark';if(hot!==kind)continue;p.a+=dt;if(p.a>=p.l){ps.splice(i,1);continue;}var k=p.a/p.l;p.x+=p.vx*dt;p.y+=p.vy*dt;if(hot){p.vy+=260*dt;g.globalAlpha=1-k;g.drawImage(SP.hot,p.x-p.z*1.7,p.y-p.z*1.7,p.z*3.4,p.z*3.4);}else{var z=p.z*(1+k*(p.s==='smoke'?4.4:1.7));g.globalAlpha=(p.s==='smoke'?(1-k)*.62*(p.k||1)*(1-L*.25):(1-k)*.8);g.drawImage(SP[p.s],p.x-z,p.y-z,z*2,z*2);}}g.globalAlpha=1;}
// what the lines made, written over the roofs
api.numbers=true;function count(dt){if(!api.numbers||o.port)return;['coal','ore','steel','parts'].forEach(function(k){var q=st[k],l=s().lv[k];if(!l||!q.d)return;var f=S.flow(),r=k==='steel'?f.made:k==='parts'?f.parts:S.rate(k);if(s().res[k]>=S.cap(k)-1&&!s().auto)return;q.acc+=r*dt;q.num-=dt;if(q.num<=0&&q.acc>=1){q.num=4.6;nums.push({x:B[k][0],y:B[k][1]-q.d.h-6,t:'+'+S.fmt(q.acc),a:0});q.acc=0;}});
g.textAlign='center';g.direction='ltr';nums=nums.filter(function(n){n.a+=dt;if(n.a>1.7)return false;var k=n.a/1.7,z=(n.big?34:22)/Math.max(.55,C.z)*.8;g.globalAlpha=k<.15?k/.15:1-(k-.15)/.85;g.font='700 '+z+'px Heebo,Arial';g.lineWidth=4;g.strokeStyle='rgba(6,8,12,.85)';g.strokeText(n.t,n.x,n.y-k*36);g.fillStyle='#FFD9A0';g.fillText(n.t,n.x,n.y-k*36);return true;});g.globalAlpha=1;}
api.say=function(k,t){var b=B[k];if(b)nums.push({x:b[0],y:b[1]-(st[k].d?st[k].d.h:200)-30,t:t,a:0,big:true});};
// ---- one frame
var last=0,seen=true,first=false,mt=0;
function frame(t){if(api.dead)return;requestAnimationFrame(frame);if(!seen||api.sleep||document.hidden||!W)return;if(t-last<(calm?200:22))return;var dt=Math.min(.06,(t-last)/1000);last=t;T+=calm?0:dt;mt-=dt;if(mt<=0){mt=first?20:.2;mix();sky();}if(!pl||pl[0]==='0'&&pl[2]==='0')return;
var e=1-Math.pow(C.fast?.00001:.0016,dt);C.x+=(C.tx-C.x)*e;C.y+=(C.ty-C.y)*e;C.z+=(C.tz-C.z)*e;shake=Math.max(0,shake-dt*16);
var z=C.z*D,ox=(free[0]+(W-free[0])/2)*D-C.x*z+(R()-.5)*shake*D,oy=(H-free[1])/2*D-C.y*z+(R()-.5)*shake*D;
g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;g.globalCompositeOperation='source-over';g.fillStyle='#07090D';g.fillRect(0,0,cv.width,cv.height);g.setTransform(z,0,0,z,ox,oy);
g.drawImage(plate,0,0,VW,VH);birds(dt);lamps();train(dt);
ROW.forEach(function(k){var q=st[k];if(q.pop>0)q.pop=Math.max(0,q.pop-dt*1.7);if(q.grow){q.grow+=dt/1.7;if(q.grow>=1){q.grow=0;q.pop=.8;dust(k,14);}}
if(k==='store'){carts0();}house(k);var l=s().lv[k];if(l&&CH[k]&&!calm&&!q.grow&&q.d)CH[k][S.tier(k)-1].forEach(function(c){if(R()<dt*(1.4+Math.min(4,l*.14)))smoke(B[k][0]-q.d.w/2+q.d.w*c[0],B[k][1]-q.d.h+q.d.h*c[1],7+Math.min(6,l*.2));});});
fire();parts(dt,false);carts(dt);water();ship(dt);port();
g.globalCompositeOperation='lighter';parts(dt,true);g.globalCompositeOperation='source-over';rain(dt);count(dt);
if(ps.length>320)ps.splice(0,ps.length-320);if(o.onframe)o.onframe(api,dt);if(!first){first=true;if(o.onfirst)o.onfirst();}}
function carts0(){}
// ---- touch: drag to look around, tap a building
var pd=null;cv.addEventListener('pointerdown',function(e){pd={x:e.clientX,y:e.clientY,l:e.clientX,m:0};});
addEventListener('pointermove',function(e){if(!pd)return;var d=e.clientX-pd.l;pd.l=e.clientX;pd.m=Math.max(pd.m,Math.abs(e.clientX-pd.x)+Math.abs(e.clientY-pd.y));if(pd.m>8){api.nudge(d);if(o.ondrag)o.ondrag();}});
addEventListener('pointerup',function(e){if(!pd)return;var q=pd;pd=null;if(q.m>8||e.target!==cv)return;var r=cv.getBoundingClientRect(),w=world(e.clientX-r.left,e.clientY-r.top),k=hit(w[0],w[1]);if(o.onpick)o.onpick(k);});addEventListener('pointercancel',function(){pd=null;});
function hit(x,y){if(api.gift&&Math.abs(x-hook[0])<60&&Math.abs(y-hook[1])<60)return'crate';if(y>830&&x>850||x>1540&&y>560)return'port';var l=['steel','store','works','parts','ore','coal'];for(var i=0;i<l.length;i++){var b=B[l[i]];if(Math.abs(x-b[0])<185&&y<b[1]+14&&y>b[1]-(i<2?310:340))return l[i];}if(x>1640&&x<1800&&y<260)return'tower';return null;}
var ro=window.ResizeObserver&&new ResizeObserver(size);if(ro)ro.observe(cv);else addEventListener('resize',size);size();
if('IntersectionObserver'in window)new IntersectionObserver(function(e){seen=e[0].isIntersecting;}).observe(cv);requestAnimationFrame(frame);
return api;}};
})();
