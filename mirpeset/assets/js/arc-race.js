// מירוץ עגלות: soap box race down a village road, seen from behind. The road is painted strip by strip from a stone picture. Engine: arc-core.js
(function(){
var A=window.ATLAS,SL=200,RW=1000,DR=105,PZ=1500,TL=760,S,V={},tex={},TOP=8800;
var STG=[{n:'רחוב הכיכר',len:1500,tint:null,town:.8,curve:2.7,ob:26},{n:'דרך הכרמים',len:1650,tint:'rgba(255,150,60,.16)',town:.3,curve:3.4,ob:22},{n:'המורד אל הים',len:1800,tint:'rgba(120,60,150,.22)',town:.55,curve:4,ob:19}];
var PTS=[300,200,120],ORD=['','ראשון','שני','שלישי','רביעי','חמישי','שישי'];
function mip(k){var l=[k];while(l.length<5&&k.width>40){var m=document.createElement('canvas');m.width=k.width>>1;m.height=k.height>>1;var c=m.getContext('2d');c.imageSmoothingQuality='high';c.drawImage(k,0,0,m.width,m.height);l.push(m);k=m;}return l;}
function textures(G){var f=G.frames.road,im=G.img.road,s=f.stones,d=f.dirt,q=288,k=document.createElement('canvas'),c,i,j,e=4;
 k.width=q*3;k.height=q*2;c=k.getContext('2d');for(i=0;i<3;i++)for(j=0;j<2;j++)c.drawImage(im,s[0]+e,s[1]+e,s[2]-2*e,s[3]-2*e,i*q,j*q,q+1,q+1);
 var g=c.createLinearGradient(0,0,k.width,0);g.addColorStop(0,'rgba(60,44,30,.5)');g.addColorStop(.13,'rgba(255,226,180,.12)');g.addColorStop(.36,'rgba(60,44,30,.16)');g.addColorStop(.5,'rgba(255,236,200,.2)');g.addColorStop(.64,'rgba(60,44,30,.16)');g.addColorStop(.87,'rgba(255,226,180,.12)');g.addColorStop(1,'rgba(60,44,30,.5)');c.fillStyle=g;c.fillRect(0,0,k.width,k.height);
 for(j=0;j<12;j++){[0,k.width-34].forEach(function(x){c.fillStyle=j%2?'#D9CDB6':'#B9AC94';c.fillRect(x,j*48+2,34,44);c.fillStyle='rgba(40,28,18,.5)';c.fillRect(x?x-3:34,j*48,3,48);c.fillRect(x,j*48+46,34,2);});}
 tex.road=mip(k);k=document.createElement('canvas');k.width=q*8;k.height=q*2;c=k.getContext('2d');for(i=0;i<8;i++)for(j=0;j<2;j++){c.save();c.translate(i*q+(i%2?q:0),j*q);c.scale(i%2?-1:1,1);c.drawImage(im,d[0]+e,d[1]+e,d[2]-2*e,d[3]-2*e,-.5,-.5,q+1,q+1);c.restore();}tex.dirt=mip(k);
 var h=G.img.hills,o=240;k=document.createElement('canvas');k.width=h.width-o;k.height=h.height;c=k.getContext('2d');c.drawImage(h,0,0);var m=document.createElement('canvas');m.width=o;m.height=h.height;var n=m.getContext('2d');n.drawImage(h,k.width,0,o,h.height,0,0,o,h.height);n.globalCompositeOperation='destination-in';g=n.createLinearGradient(0,0,o,0);g.addColorStop(0,'#000');g.addColorStop(1,'transparent');n.fillStyle=g;n.fillRect(0,0,o,h.height);c.drawImage(m,0,0);
 c.globalCompositeOperation='destination-in';g=c.createLinearGradient(0,0,0,130);g.addColorStop(0,'transparent');g.addColorStop(1,'#000');c.fillStyle=g;c.fillRect(0,0,k.width,k.height);tex.hills=k;}
function view(G){var tall=G.h>G.w;V.cx=G.w/2;V.hy=G.h*(tall?.4:.44);V.py=G.h*(tall?.79:.88);V.half=tall?G.w*.6:Math.min(G.w*.36,G.h*.66);V.f=V.half/RW*PZ;V.ch=RW*(V.py-V.hy)/V.half;}
function ez(a,b,t){return a+(b-a)*(.5-Math.cos(t*Math.PI)/2);}
function build(G,n){var g=STG[n%3],T=[],y=0,side=0,i;function add(en,ho,le,cv,hh){var y0=y,y1=y+hh*SL,t=en+ho+le;for(var i=0;i<t;i++){var c=i<en?cv*(i/en)*(i/en):i<en+ho?cv:cv*(1-ez(0,1,(i-en-ho)/le));T.push({i:T.length,y:0,c:c,s:[],o:[]});T[T.length-1].y=ez(y0,y1,i/t);}y=y1;}
 add(20,40,20,0,0);var last=0;while(T.length<g.len){var r=Math.random(),cv=(last>0?-1:1)*G.rnd(.45,1)*(g.curve+n*.25);if(Math.random()<.25)cv=-cv;var L=G.int(24,50),h=G.rnd(-16,16);if(y+h*SL>3600||y+h*SL<-3600)h=-h;if(r<.2)add(L,L,L,0,h);else if(r<.38){add(18,14,18,cv,h*.4);add(18,14,18,-cv,-h*.3);last=-cv;}else{add(L,L,L,cv,h);last=cv;}}
 S.fin=T.length;add(40,140,40,0,0);
 // what stands beside the road
 var town=true,sw=0;for(i=6;i<T.length;i++){if(i>=sw){town=Math.random()<g.town;sw=i+G.int(60,150);}
  [-1,1].forEach(function(d,k){var q=i+(k?5:0),s=T[i].s;if(town){if(q%11===0)s.push({t:Math.random()<.5?'house1':'house2',x:d*(2.05+Math.random()*.12),h:2150+Math.random()*250,fl:Math.random()<.5});else if(q%11===6)s.push({t:G.pick(['lamp','lamp','cypress']),x:d*1.27,h:0});}
   else{if(q%9===0)s.push({t:G.pick(['cypress','olive','olive']),x:d*G.rnd(1.65,3),h:0});if(q%15===4)s.push({t:'wall',x:d*1.72,h:430});if(q%23===7)s.push({t:'olive',x:d*G.rnd(3.4,6),h:0});if(q%27===9)s.push({t:'hay',x:d*G.rnd(1.6,2.6),h:420});}});
  if(town&&i%37===20)T[i].flags=true;}
 T.forEach(function(q){q.s.forEach(function(s){if(!s.h)s.h=s.t==='lamp'?1050:s.t==='cypress'?G.rnd(1500,2100):G.rnd(1100,1500);});});
 // what stands on the road
 for(i=90;i<S.fin-50;i+=Math.max(13,Math.round(G.rnd(.7,1.35)*g.ob-n*.6))){var z=Math.random(),x=G.rnd(-.75,.75);if(z<.2){T[i].o.push({t:'ramp',x:G.rnd(-.45,.45)});i+=16;}else if(z<.36){var hole=G.rnd(-.55,.55);[-.82,-.28,.28,.82].forEach(function(l){if(Math.abs(l-hole)>.34)T[i].o.push({t:'hay',x:l});});}else T[i].o.push({t:G.pick(['hay','barrel','crates']),x:x});}
 T[S.fin].arch='סיום';T[14].arch=g.n;S.T=T;}
function reset(G){S=G.s={stage:0,pts:0,passes:0,smoke:0};stage(G,0);}
function stage(G,n){S.stage=n;build(G,n);S.z=6*SL;S.x=0;S.vx=0;S.v=0;S.st=0;S.y=0;S.vy=0;S.air=false;S.boost=0;S.slip=0;S.hit=0;S.cd=3.2;S.done=false;S.t=0;S.pan=S.pan||0;S.roll=0;S.camy=S.T[13].y;S.top=TOP+n*330;S.place=6;S.spin=0;S.bits=[];
 S.riv=[0,1,2,3,4].map(function(i){return{k:['blue','green','yellow'][i%3],z:(6+PZ/SL+5+i*5)*SL,x:(i%2?.42:-.42),tx:(i%2?.42:-.42),v:0,m:[.8,.845,.875,.905,.94][i]+Math.min(.05,n*.016),p:Math.random()*6,b:0,ahead:true};});order();}
function pz(){return S.z+PZ;}
function order(){var p=1;S.riv.forEach(function(r){if(r.z>pz())p++;});S.place=p;}
function seg(z){return S.T[Math.max(0,Math.min(S.T.length-1,Math.floor(z/SL)))];}
function hy(z){var i=Math.floor(z/SL),a=S.T[Math.max(0,Math.min(S.T.length-1,i))].y,b=S.T[Math.max(0,Math.min(S.T.length-1,i+1))].y;return a+(b-a)*(z/SL-i);}
function crash(G,o,k){S.hit=.5;S.boost=0;S.v*=k;G.shake(17);G.freeze(.06);var y=V.py-60,x=V.sx||V.cx;if(o.t==='hay'){G.sfx('land',.7);G.noise({d:.35,f:2600,f2:600,v:.2});G.burst(x,y,{n:36,color:['#E3BE62','#C99A3A','#F2DB97'],kind:'spark',speed:560,size:7,grav:900,life:.8,ang:-1.57,spread:3});}else{G.sfx('break',o.t==='barrel'?.7:1);G.burst(x,y,{n:26,color:o.t==='crates'?['#C98D4E','#8F5C2C','#F08A24','#F08A24']:['#9A6436','#6D4322','#B98251'],speed:620,size:10,grav:1300,life:.9,ang:-1.57,spread:2.6});}}
function step(G,dt){var k,i,o;S.t+=dt;S.hit-=dt;S.boost-=dt;
 if(S.cd>0){var a=Math.ceil(S.cd);S.cd-=dt;var b=Math.ceil(S.cd);if(b!==a){if(b>0&&b<=3){G.say(String(b),.7);G.tone({f:440,d:.14,v:.2});}else if(b<=0){G.say('קדימה!',.8);G.tone({f:880,d:.35,v:.22});S.cd=0;}}S.riv.forEach(function(r){r.z+=0;});S.camy=G.damp(S.camy,hy(pz()),8,dt);return;}
 var K=G.keys,want=(K.right||K.d?1:0)-(K.left||K.a?1:0);if(G.ptr.down&&!want)want=G.clamp((G.ptr.x-V.cx)/(G.w*.24),-1,1);if(S.done)want=G.clamp(-S.x*2,-1,1);
 S.st=G.damp(S.st,want,S.air?3:9,dt);var sg=seg(pz()),r=S.v/S.top,off=Math.abs(S.x)>1.02&&!S.air,max=S.top*(S.boost>0?1.27:1)*(off?.5:1)*(S.done?.45:1);
 var slope=(hy(pz()+SL)-hy(pz()-SL))/(2*SL);max*=1-G.clamp(slope,-.35,.35)*.22;S.v=S.v<max?Math.min(max,S.v+(S.boost>0?9000:S.v<S.top*.6?5200:2300)*dt):G.damp(S.v,max,off?3.4:1.5,dt);
 S.x+=S.st*dt*1.95*Math.min(1,r*1.5)*(S.air?.45:1);S.x-=sg.c*r*r*dt*.215*(S.air?.3:1);
 if(Math.abs(S.x)>1.42){S.x=G.clamp(S.x,-1.42,1.42);if(S.hit<=0&&S.v>S.top*.3){crash(G,{t:'crates'},.55);}}
 S.z+=S.v*dt;S.pan+=sg.c*r*dt*46;S.roll=G.damp(S.roll,S.st*.7+sg.c*r*.09,6,dt);S.camy=G.damp(S.camy,hy(pz())+S.y*.35,14,dt);
 if(S.air){S.vy-=2700*dt;S.y+=S.vy*dt;S.at+=dt;if(S.y<=0){S.y=0;S.air=false;S.sq=-.24;G.sfx('land',.8);G.shake(9);G.burst(V.sx,V.py,{n:18,color:['#CDB48E','#A98D66'],kind:'smoke',size:22,speed:260,ang:-1.57,spread:3,grav:-60,life:.6});var g=Math.round(S.at*30);S.pts+=g;G.pop(V.sx,V.py-190,'קפיצה +'+g,{size:32});S.boost=Math.max(S.boost,.55);}}
 S.sq=G.damp(S.sq||0,0,9,dt);
 if(off&&S.v>1500){S.smoke+=dt;if(S.smoke>.03){S.smoke=0;G.burst(V.sx+G.rnd(-60,60),V.py,{n:2,color:['#CDB48E','#A98D66'],kind:'smoke',size:24,speed:200,ang:-1.57,spread:2,grav:-80,life:.5});if(!G.calm)G.shake(4);}}
 else if(Math.abs(S.st)>.75&&r>.6&&!S.air){S.smoke+=dt;if(S.smoke>.05){S.smoke=0;G.burst(V.sx-S.st*62,V.py-4,{n:2,color:'#D8C7A6',kind:'smoke',size:15,speed:130,ang:-1.57+S.st*-.8,spread:1,grav:-40,life:.45});}}
 // things on the road
 var i0=Math.floor((pz()-S.v*dt)/SL),i1=Math.floor(pz()/SL);if(!S.done)for(i=i0;i<=i1;i++){var q=S.T[i];if(!q)continue;for(k=0;k<q.o.length;k++){o=q.o[k];if(o.gone||o.hit===S.stage+1&&o.t==='ramp')continue;var hw=o.t==='ramp'?.36:o.t==='hay'?.3:o.t==='crates'?.32:.24;if(Math.abs(S.x-o.x)<hw&&i*SL>=pz()-S.v*dt-SL){if(o.t==='ramp'){if(!S.air){o.hit=S.stage+1;S.air=true;S.at=0;S.vy=620+r*560;S.y=1;G.sfx('jump',.8);G.sfx('whoosh');}}else if(S.y<210){o.gone=true;crash(G,o,o.t==='hay'?.5:.62);}}}}
 // rivals
 var near=null;S.riv.forEach(function(v){var s=seg(v.z),gap=v.z-pz(),m=S.top*v.m*(gap>9000?.93:gap<-7000?1.05:1);if(v.b>0){v.b-=dt;m*=.6;}v.v=G.damp(v.v,m*(1-Math.abs(s.c)*.006),1.1,dt);v.z+=v.v*dt;v.p+=dt;
  for(var j=2;j<16;j+=1){var a=S.T[Math.min(S.T.length-1,s.i+j)].o;for(var n=0;n<a.length;n++)if(!a[n].gone&&a[n].t!=='ramp'&&Math.abs(a[n].x-v.tx)<.36){var fr=[-.7,-.35,0,.35,.7].filter(function(l){return a.every(function(w){return w.gone||w.t==='ramp'||Math.abs(w.x-l)>.37;});});if(fr.length)v.tx=fr.sort(function(e,f){return Math.abs(e-v.x)-Math.abs(f-v.x);})[0];}}
  if(Math.random()<dt*.18)v.tx=G.rnd(-.65,.65);S.riv.forEach(function(w){if(w!==v&&Math.abs(w.z-v.z)<620&&Math.abs(w.x-v.x)<.42&&w.z>=v.z)v.tx=w.x+(v.x>w.x?.5:-.5);});v.tx=G.clamp(v.tx,-.78,.78);v.x=G.damp(v.x,v.tx,2.3,dt);
  gap=v.z-pz();if(Math.abs(gap)<330&&Math.abs(v.x-S.x)<.43&&S.y<200&&!S.done){var d=S.x>v.x?1:-1;if(gap>0&&S.v>v.v){S.v=Math.min(S.v,v.v*.93);v.v*=1.05;}S.x+=d*dt*2.6;v.tx=v.x-d*.35;v.x-=d*dt*1.5;if(!v.bt||S.t-v.bt>.5){v.bt=S.t;G.sfx('hit',1.5);G.shake(9);G.burst(V.sx-d*70,V.py-60,{n:12,color:['#FFE2A0','#fff'],kind:'spark',speed:420,size:6,life:.35});}}
  if(gap>400&&gap<3600&&Math.abs(v.x-S.x)<.3)near=v;
  if(v.ahead&&gap<-120){v.ahead=false;if(!S.done){S.passes++;S.pts+=40;G.pop(V.cx,V.py-250,'עקיפה +40',{size:32});G.sfx('pick',1.1);}}else if(!v.ahead&&gap>200)v.ahead=true;});
 if(near&&!S.done&&S.boost<=0){S.slip+=dt;if(S.slip>.75){S.slip=0;S.boost=1.5;G.sfx('whoosh',.7);G.pop(V.cx,V.py-230,'רוח גבית',{size:34,color:'#DFF1FF'});}}else S.slip=Math.max(0,S.slip-dt*1.5);
 if(!S.done){order();G.score=Math.floor(((S.base||0)+S.z/SL)/10)+S.pts;G.hud('מקום '+S.place+' מתוך 6, רחוב '+(S.stage+1));}
 for(i=S.bits.length-1;i>=0;i--)S.bits.splice(i,1);
 if(!S.done&&pz()>=S.fin*SL){S.done=true;var p=S.place,win=p<=3;G.sfx(win?'win':'over');if(win){S.pts+=PTS[p-1];S.base=(S.base||0)+S.fin;G.score=Math.floor(S.base/10)+S.pts;G.say('מקום '+ORD[p]+'! '+PTS[p-1]+' נקודות',2.2);G.burst(V.cx,G.h*.4,{n:70,color:['#B3372B','#F3E3C0','#2F5F8F','#D9A441'],kind:'leaf',speed:620,size:13,grav:420,life:2});G.after(2.6,function(){stage(G,S.stage+1);G.say('רחוב '+(S.stage+1)+': '+STG[S.stage%3].n,1.6);});}
  else{G.say('מקום '+ORD[p],1.6);G.after(1.7,function(){G.over({title:'הגעתם במקום ה'+['','ראשון','שני','שלישי','רביעי','חמישי','שישי'][p],line:'שלושת הראשונים ממשיכים לרחוב הבא. עקפתם '+S.passes+' עגלות.',wait:.1});});}}
 if(G.soundOn()){if(!S.hum)S.hum=G.hum({noise:true,cut:300});S.hum.set(180+r*760+(off?500:0),S.air?.015:.05+r*.11);}}
function P(X,Y,z){var s=V.f/z;return[V.cx+X*s,V.hy-Y*s,s];}
function strips(G,c,a,b,z1,z2,my,alt,fog){var y1=a[1],y2=b[1],yb=Math.min(y1,my,G.h+4),i1=1/z1,i2=1/z2,dy=y1-y2;if(yb<=y2)return;var y=yb;while(y>y2+.01){var h=y>V.hy+190?4:y>V.hy+70?3:1.6,n=Math.max(y2,y-h),tm=(y1-(y+n)/2)/dy,tb=(y1-y)/dy,tt=(y1-n)/dy,iz=i1+(i2-i1)*tm,zb=1/(i1+(i2-i1)*tb),zt=1/(i1+(i2-i1)*tt),x=a[0]+(b[0]-a[0])*tm,w=RW*V.f*iz,hh=y-n+.7,v=((S.z+zb)/TL)%1,dv=(zt-zb)/TL;
  var ml=tex.dirt,L=w*16>2304*.7?0:w*16>1152*.7?1:w*16>576*.7?2:w*16>288?3:4,m=ml[Math.min(L,ml.length-1)],H=m.height/2,sh=Math.max(1,Math.min(H,dv*H*.8)),sv=(1-((S.z+zb)/(TL*1.25))%1)*H;c.fillStyle='#B39A6A';if(x-w*8>0||x+w*8<G.w)c.fillRect(-60,n,G.w+120,hh);c.drawImage(m,0,sv,m.width,sh,x-w*8,n,w*16,hh);
  ml=tex.road;L=w*2>864*.7?0:w*2>432*.7?1:w*2>216*.7?2:3;m=ml[Math.min(L,ml.length-1)];H=m.height/2;c.drawImage(m,0,(1-v)*H,m.width,Math.max(1,Math.min(H,dv*H)),x-w,n,w*2,hh);y=n;}
 if(alt){c.fillStyle='rgba(50,34,18,.075)';c.fillRect(-60,y2,G.w+120,yb-y2);}if(fog>0){c.fillStyle='rgba(196,214,226,'+fog+')';c.fillRect(-60,y2,G.w+120,yb-y2+.6);}}
function spr(G,c,n,f,X,Y,z,wh,clip,o){var p=P(X,Y,z),s=p[2],h=wh*s,r=G.frames[n][f],w=r[2]/r[3]*h,x=p[0],y=p[1];if(x+w<-80||x-w>G.w+80||h<1.5)return;if(clip<y-h)return;c.save();if(clip<y){c.beginPath();c.rect(-80,-400,G.w+160,clip+400);c.clip();}G.sprite(c,n,f,x,y,Object.assign({h:h},o||{}));c.restore();}
function cart(G,c,f,x,y,h,rot,sq,sh){c.fillStyle='rgba(24,16,10,.38)';c.beginPath();c.ellipse(x,sh,h*.42,h*.07,0,0,7);c.fill();G.sprite(c,'carts',f,x,y,{h:h,rot:rot,sx:1-sq*.6,sy:1+sq});}
function drawHero(G,c){var X=(S.x-V.camx)*RW+V.hx,p=P(X,hy(pz())-S.camy-V.ch,PZ),h=(G.h>G.w?640:600)*p[2],r=S.v/S.top;V.sx=p[0];var f=S.st<-.42?'left':S.st>.42?'right':'go',b=S.air||G.state!=='play'?0:Math.sin(S.z*.021)*2.2*r+Math.sin(S.z*.049)*1.2*r,rot=S.st*.05+(S.hit>0?Math.sin(S.hit*40)*.12*S.hit:0)+(S.air?-S.st*.06+Math.sin(S.at*5)*.03:0);cart(G,c,f,p[0],p[1]+b-S.y*p[2],h,rot,S.sq||0,p[1]);}
function flags(G,c,X1,Y,z,al){var a=P(X1-1.25*RW,Y+1000,z),b=P(X1+1.25*RW,Y+1000,z),s=a[2],n=15,sag=170*s,i;if(s<.02)return;c.strokeStyle='#4a3b2c';c.lineWidth=Math.max(.6,7*s);c.beginPath();c.moveTo(a[0],a[1]);c.quadraticCurveTo((a[0]+b[0])/2,a[1]+sag*2,b[0],b[1]);c.stroke();var C=['#B3372B','#EFE2C4','#2F5F8F'];for(i=0;i<n;i++){var u=(i+.5)/n,x=a[0]+(b[0]-a[0])*u,y=a[1]+(b[1]-a[1])*u+4*sag*u*(1-u),w=62*s,h=(105+Math.sin(G.t*5+i)*9)*s;c.fillStyle=C[i%3];c.beginPath();c.moveTo(x-w,y);c.lineTo(x+w,y);c.lineTo(x+Math.sin(G.t*4+i*.8)*14*s,y+h*1.25);c.fill();c.fillStyle='rgba(0,0,0,.14)';c.beginPath();c.moveTo(x,y);c.lineTo(x+w,y);c.lineTo(x+Math.sin(G.t*4+i*.8)*14*s,y+h*1.25);c.fill();}}
function arch(G,c,q,X,Y,z,clip){[-1.2,1.2].forEach(function(d){spr(G,c,'road','lamp',X+d*RW,Y,z,1500,clip);});var a=P(X-1.17*RW,Y+1330,z),b=P(X+1.17*RW,Y+960,z),w=b[0]-a[0],h=b[1]-a[1];if(w<14)return;c.fillStyle='#7E2A20';c.fillRect(a[0],a[1],w,h);c.fillStyle='rgba(255,220,170,.14)';c.fillRect(a[0],a[1],w,h*.45);c.strokeStyle='#D9A441';c.lineWidth=Math.max(1,h*.05);c.strokeRect(a[0]+h*.09,a[1]+h*.09,w-h*.18,h-h*.18);if(h>9)G.text(c,q.arch,a[0]+w/2,a[1]+h*.53,{size:h*.58,color:'#F7E7C2',font:"'Frank Ruhl Libre',serif",weight:700});}
function draw(G,c){view(G);var r=S.v/S.top,j=G.calm?0:1,cz=S.z,bi=Math.floor(cz/SL),fr=(cz-bi*SL)/SL,camy=S.camy+V.ch,i,q,L=[],x=0,dx=-(S.T[bi].c*fr),my=G.h+4;V.camx=S.x*.8;
 c.save();if(j){c.translate(G.w/2,G.h*.6);c.rotate(-S.roll*.026);var zm=1.045+(S.boost>0?.02:0);c.scale(zm,zm);c.translate(-G.w/2,-G.h*.6);}
 var hz=tex.hills,hh=Math.max(G.h>G.w?640:560,G.w/hz.width*hz.height*1.02),top=V.hy-hh*.475-S.camy*.004,g=c.createLinearGradient(0,-40,0,top+hh*.3);g.addColorStop(0,'#2F78C9');g.addColorStop(1,'#5FA6E4');c.fillStyle=g;c.fillRect(-60,-60,G.w+120,G.h);G.tile(c,hz,S.pan*2.2+420+(-60),top,hh);
 for(i=0;i<DR;i++){q=S.T[Math.min(S.T.length-1,bi+i)];var n=S.T[Math.min(S.T.length-1,bi+i+1)],z1=(bi+i)*SL-cz,z2=z1+SL,X1=x-V.camx*RW,Y1=q.y-camy;x+=dx;dx+=q.c;var X2=x-V.camx*RW,Y2=n.y-camy,o={q:q,X1:X1,Y1:Y1,X2:X2,Y2:Y2,z1:z1,z2:z2,clip:my};if((bi+i)===Math.floor(pz()/SL))V.hx=X1+(X2-X1)*((pz()/SL)%1)+V.camx*RW;L.push(o);var nz=z1;if(z2<150){continue;}if(z1<150){var u=(150-z1)/SL;X1+=(X2-X1)*u;Y1+=(Y2-Y1)*u;nz=150;}
  var a=P(X1,Y1,nz),b=P(X2,Y2,z2);if(b[1]<my&&b[1]<a[1]){strips(G,c,a,b,nz,z2,my,Math.floor((bi+i)/3)%2,Math.max(0,(i-34)/(DR-34))*.62);if(q.arch&&q.arch==='סיום'||q.i===S.fin+1){}my=Math.min(my,b[1]);}}
 var pi=Math.floor(pz()/SL),byS={};S.riv.forEach(function(v){var k=Math.floor(v.z/SL);(byS[k]=byS[k]||[]).push(v);});var hero=false;
 for(i=L.length-1;i>=0;i--){var e=L[i],id=bi+i;q=e.q;if(id<=pi&&!hero){hero=true;drawHero(G,c);}
  if(e.z1<170)continue;
  if(q.arch&&id===q.i)arch(G,c,q,e.X1,e.Y1,e.z1,e.clip);if(q.flags)flags(G,c,e.X1,e.Y1,e.z1);
  for(k=0;k<q.s.length;k++){var s=q.s[k],al=i>DR-14?(DR-i)/14:1;spr(G,c,'road',s.t,e.X1+s.x*RW,e.Y1,e.z1,s.h,e.clip,{flip:s.fl,alpha:al});}
  for(k=0;k<q.o.length;k++){s=q.o[k];if(s.gone)continue;var H=s.t==='ramp'?330:s.t==='hay'?430:s.t==='crates'?440:390,p=P(e.X1+s.x*RW,e.Y1,e.z1);if(s.t!=='ramp'&&e.clip>=p[1]){c.fillStyle='rgba(24,16,10,.3)';c.beginPath();c.ellipse(p[0],p[1],H*.5*p[2],H*.09*p[2],0,0,7);c.fill();}if(s.t==='ramp')spr(G,c,'road','ramp',e.X1+s.x*RW,e.Y1,e.z1,H,e.clip,{sx:1.95});else spr(G,c,'road',s.t,e.X1+s.x*RW,e.Y1,e.z1,H,e.clip);}
  (byS[id]||[]).forEach(function(v){var u=v.z/SL-id,z=v.z-cz;if(z<260)return;var p=P(e.X1+(e.X2-e.X1)*u+v.x*RW,e.Y1+(e.Y2-e.Y1)*u,z),h=590*p[2];if(e.clip<p[1]-h)return;c.save();if(e.clip<p[1]){c.beginPath();c.rect(-80,-80,G.w+160,e.clip+80);c.clip();}cart(G,c,v.k,p[0],p[1]+Math.sin(v.p*24)*2*p[2]*6,h,(v.tx-v.x)*.16+Math.sin(v.p*13)*.008,0,p[1]);c.restore();});}
 if(!hero)drawHero(G,c);var tn=STG[S.stage%3].tint;if(tn){c.fillStyle=tn;c.fillRect(-80,-80,G.w+160,G.h+160);}c.restore();
 var sp=G.clamp((r-.8)*3,0,1)*(S.boost>0?1:.35);if(j&&sp>0&&G.state==='play'){c.strokeStyle='rgba(255,255,255,'+.34*sp+')';c.lineWidth=2.4;c.beginPath();for(i=0;i<16;i++){var an=i/16*6.283+Math.floor(G.t*22+i*3)*1.7,d0=Math.max(G.w,G.h)*(.42+((i*37+Math.floor(G.t*22))%10)*.02);c.moveTo(V.cx+Math.cos(an)*d0,V.hy+80+Math.sin(an)*d0*.9);c.lineTo(V.cx+Math.cos(an)*(d0+150),V.hy+80+Math.sin(an)*(d0+150)*.9);}c.stroke();}
 if(G.state==='play'&&S.stage===0&&S.t<8){var al2=Math.min(1,8-S.t)*Math.min(1,S.t*2),yb=G.h-(G.h>G.w?70:40);c.globalAlpha=al2;[[.2,'שמאלה'],[.8,'ימינה']].forEach(function(h){c.fillStyle='rgba(12,13,18,.7)';c.fillRect(G.w*h[0]-72,yb-26,144,52);c.strokeStyle='rgba(255,255,255,.4)';c.lineWidth=1.5;c.strokeRect(G.w*h[0]-72,yb-26,144,52);G.text(c,h[1],G.w*h[0],yb+1,{size:26,weight:700});});c.globalAlpha=1;}
 if(G.state==='play'&&!S.done){var bw=G.w>900?360:G.w*.5,bx=V.cx-bw/2,by=G.w>900?30:G.h>900?150:96;c.fillStyle='rgba(12,13,18,.6)';c.fillRect(bx-2,by-2,bw+4,10);c.fillStyle='rgba(255,255,255,.55)';S.riv.forEach(function(v){c.fillRect(bx+bw*G.clamp(v.z/(S.fin*SL),0,1)-2,by-3,4,12);});c.fillStyle='#E9B44C';c.fillRect(bx+bw*G.clamp(pz()/(S.fin*SL),0,1)-4,by-6,8,18);}}
Arc.game({key:'race',title:'מירוץ עגלות',line:'שישה בעגלות מעץ, רחוב אחד בירידה. שלושת הראשונים ממשיכים.',fit:[560,680],
images:{carts:A.carts,road:A.road,hills:'arc_hills.webp'},
music:{bpm:132,root:220,lead:[0,null,4,7,null,4,9,null,7,null,4,2,null,4,0,null,-3,null,0,4,null,7,5,null,4,null,2,-1,null,2,0,null],bass:[0,null,-5,null,0,null,-5,null,-3,null,-8,null,-7,null,-5,null]},
init:function(G){textures(G);},start:function(G){if(S&&S.hum)S.hum.stop();reset(G);if(G.state==='ready'){S.v=2600;S.cd=0;}},
mute:function(){if(S&&S.hum){S.hum.stop();S.hum=null;}},
idle:function(G,dt){G.t+=dt;S.v=2600;S.z+=S.v*dt;S.camy=G.damp(S.camy,hy(pz()),14,dt);var c=seg(pz()).c;S.st=G.damp(S.st,c*.12,4,dt);S.pan+=c*.3*dt*46;S.riv.forEach(function(v){v.z+=2650*dt;v.p+=dt;});if(S.z>(S.fin-200)*SL)stage(G,0);},
update:step,draw:draw,key:function(G,k){return k==='left'||k==='right'||k==='a'||k==='d';}});
})();
