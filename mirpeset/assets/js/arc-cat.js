// חתול על הגג: hold to load a leap, let go to fly. Clothes lines throw you up, pigeons and fish give points. Engine: arc-core.js
(function(){
var A=window.ATLAS,GR=1950,V0=330,V1=590,K=.45,S,pre={sky:[],sil:[]};
/* one night on the roofs: sunset, moon, sunrise, and again. every hour has its own light on the far houses and in the streets below */
var HOUR=[{img:'sky',sil:'92,48,92',deep:'60,32,72',fog:'70,34,72',fog2:'52,26,62',low:'38,18,48',low2:'28,14,40'},{img:'sky2',say:'הלילה יורד',sil:'34,54,98',deep:'17,32,68',fog:'22,42,86',fog2:'12,24,56',low:'10,18,48',low2:'7,12,34',over:'14,20,70',oa:.3},{img:'sky3',say:'הבוקר עולה',sil:'204,146,126',deep:'172,120,112',fog:'238,186,146',fog2:'196,134,112',low:'112,62,56',low2:'78,42,44',over:'255,206,150',oa:.09}],LEN=36;
var CLOTH=['shirt','towel','dress'];
function base(G){return G.h>900?G.h*.66:G.h*.69;}
function catX(G){return G.w*(G.w>900?.27:.24);}
function pow(p){return{vy:-(500+660*p),k:1.04+.5*p};}
function range(p,v,dy){var j=pow(p),q=j.vy*j.vy+2*GR*dy;return q<0?0:(-j.vy+Math.sqrt(q))/GR*v*j.k;}
function hours(G,dt){S.ht=(S.ht||0)+dt;var n=(S.hr+1)%3;if(S.hm>0){S.hm+=dt/5;if(S.hm>=1){S.hm=0;S.hr=n;S.ht=0;}}else if(S.ht>LEN&&pre.sky[n]){S.hm=.001;G.say(HOUR[n].say||'שוב שקיעה',1.5);}}
/* sky, far houses and mist of one hour */
function far(G,c,i,a,sh,cy){var h=HOUR[i],p=pre.sky[i],sl=pre.sil[i];c.globalAlpha=a;G.tile(c,p,G.cam.x*.045+250,-G.h*.02-G.clamp(cy*.05,-10,10),sh);
 var st=470,px=G.cam.x*.36,b=Math.floor(px/st)-1,yy=-G.cam.y+70-cy*.35;for(;b*st-px<G.w+100;b++){var r=Math.abs(Math.sin(b*53.1)),t=r<.3?'r1':r<.65?'r2':'r3',im=sl[t],w=im.width*.86,bx=b*st-px+r*90,bt=yy+r*70-20,o=(G.frames.roofs[t+'w'][6]||0)*.43;c.drawImage(im,bx,bt,w,im.height*.86);c.fillStyle='rgb('+h.deep+')';c.fillRect(bx+o,bt+im.height*.86-3,w-o*2,G.h);}
 var g=c.createLinearGradient(0,yy,0,G.h);g.addColorStop(0,'rgba('+h.fog+',0)');g.addColorStop(1,'rgba('+h.fog2+',.75)');c.fillStyle=g;c.fillRect(0,yy,G.w,G.h-yy);c.globalAlpha=1;}
function near(G,c,i,a){var h=HOUR[i],g=c.createLinearGradient(0,-G.cam.y+110,0,Math.max(-G.cam.y+330,G.h));g.addColorStop(0,'rgba('+h.low+',0)');g.addColorStop(1,'rgba('+h.low2+',.92)');c.globalAlpha=a;c.fillStyle=g;c.fillRect(0,-G.cam.y+110,G.w,G.h);if(h.over){c.globalAlpha=a*h.oa;c.fillStyle='rgb('+h.over+')';c.fillRect(0,0,G.w,G.h);}c.globalAlpha=1;}
/* a sky that repeats with no seam, and the far houses in the colours of its hour */
function prep(G,i){var h=HOUR[i],im=G.img[h.img],o=300,k=document.createElement('canvas');k.width=im.width-o;k.height=im.height;var c=k.getContext('2d');c.drawImage(im,0,0);var m=document.createElement('canvas');m.width=o;m.height=im.height;var d=m.getContext('2d');d.drawImage(im,k.width,0,o,im.height,0,0,o,im.height);d.globalCompositeOperation='destination-in';var g=d.createLinearGradient(0,0,o,0);g.addColorStop(0,'#000');g.addColorStop(1,'transparent');d.fillStyle=g;d.fillRect(0,0,o,im.height);c.drawImage(m,0,0);
 pre.sil[i]={};['r1','r2','r3'].forEach(function(t){var r=G.frames.roofs[t],w=G.frames.roofs[t+'w'],s=.5,q=document.createElement('canvas');q.width=Math.round(r[2]*s);q.height=Math.round((r[3]+w[3]*2)*s);var c=q.getContext('2d');c.drawImage(G.img.roofs,w[0],w[1],w[2],w[3],(w[6]||0)*s,r[3]*s-6,w[2]*s,w[3]*s);c.drawImage(G.img.roofs,w[0],w[1],w[2],w[3],(w[6]||0)*s,(r[3]+w[3])*s-7,w[2]*s,w[3]*s);c.drawImage(G.img.roofs,r[0],r[1],r[2],r[3],0,0,r[2]*s,r[3]*s);c.globalCompositeOperation='source-atop';c.fillStyle='rgba('+h.sil+',.62)';c.fillRect(0,0,q.width,q.height);var g=c.createLinearGradient(0,0,0,q.height);g.addColorStop(.1,'rgba('+h.deep+',0)');g.addColorStop(.7,'rgba('+h.deep+',1)');c.fillStyle=g;c.fillRect(0,0,q.width,q.height);pre.sil[i][t]=q;});pre.sky[i]=k;}
function roofW(G,t,k){return G.frames.roofs[t][2]*k;}
function addRoof(G,t,x,y,k,o){var r=Object.assign({t:t,x:x,w:roofW(G,t,k),y:y,k:k,obj:[]},o||{});S.roofs.push(r);S.end=r.x+r.w;S.ly=y;S.n++;return r;}
function deco(G,r,lv){if(r.plain)return;var w=r.w,q=Math.random();
 if(w>300&&S.n>7&&q<.3+lv*.1){r.obj.push({t:Math.random()<.5?'chimney':'pot',x:r.x+w*G.rnd(.46,.6)});S.ext=true;}
 else if(q<.86){var n=G.int(1,w>300?3:2);for(var i=0;i<n;i++)S.birds.push({x:r.x+w*.55+i*42+G.rnd(-8,8),y:r.y,st:0,ph:Math.random()*6,s:G.rnd(.9,1.08)});}}
function next(G){var lv=S.lv,k=G.rnd(.6,.7)*(lv<1?1.12:1),t=lv<1?G.pick(['r3','r3','r2']):lv<2?G.pick(['r3','r2','r2']):G.pick(['r3','r2','r1','r2']),w=roofW(G,t,k),v=S.v+12;
 if(S.n>4&&S.sinceLine>4&&Math.random()<.34){S.sinceLine=0;var gap=G.rnd(560,700)+lv*40,y0=S.ly,x0=S.end;var r=addRoof(G,'r3',x0+gap,G.clamp(y0+G.rnd(-40,40),-130,110),.66,{plain:true});var ln={x0:x0-14,x1:r.x+14,y0:y0-92,y1:r.y-92,sag:118,v:0,o:0,c:[]};var m=Math.floor(gap/118);for(var i=0;i<m;i++)ln.c.push({u:(i+.75)/(m+.5),t:CLOTH[(i+S.n)%3],on:true,a:Math.random()*6});S.lines.push(ln);for(i=0;i<4;i++)S.fish.push({x:x0+gap*(.42+i*.12),y:Math.min(y0,r.y)-215-Math.sin((i+.5)/4*Math.PI)*60,b:i});return;}
 S.sinceLine++;var p=G.rnd(.08+lv*.05,.42+lv*.13),dy=G.clamp(S.ly+G.rnd(-70-lv*14,80+lv*10),-150,130)-S.ly;if(dy<-60)p=Math.max(p,.35);p=Math.min(p,S.pm||1);if(dy<-60&&p<.35)dy=-60;var R=range(p,v,dy),gp=Math.max(95,R-w*.36),x1=S.end+gp,ry=S.ly+dy,sx=S.end-24,sy=S.ly,rr=addRoof(G,t,x1,ry,k);deco(G,rr,lv);if(S.ext){S.ext=false;addRoof(G,'r2',S.end-9,ry,k,{plain:true});}S.pm=rr.obj.length?.5:rr.w<260?.46:1;
 if(Math.random()<.6){var j=pow(p),vx=v*j.k,T=R/vx;for(i=1;i<=4;i++){var tt=T*i/5;S.fish.push({x:sx+vx*tt,y:sy+j.vy*tt+.5*GR*tt*tt-46,b:i});}}
 if(lv>0&&Math.random()<.3+lv*.05){var ja=pow(p),ta=-ja.vy/GR;S.lan.push({x:sx+S.v*ja.k*ta,y:sy-ja.vy*ja.vy/(2*GR)-172,a:Math.random()*6,g:0});}
 if(lv<1&&t==='r3'&&Math.random()<.35)addRoof(G,'r2',S.end-9,ry,k,{plain:true});}
function reset(G){S=G.s={x:120,y:0,vx:0,vy:0,v:V0,air:false,ch:-1,hold:false,ph:0,sq:0,sqv:0,rot:0,lives:3,inv:0,roofs:[],birds:[],lines:[],lan:[],fish:[],n:0,sinceLine:0,lv:0,pts:0,cat:0,coy:0,chain:0,cur:null,dead:false,fly:[],bits:[],maxch:0,wind:0,land:0,tr:[],hr:0,hm:0};
 addRoof(G,'r3',-260,0,.72,{plain:true});addRoof(G,'r3',S.end-10,0,.72,{plain:true});S.birds.push({x:S.end-210,y:0,st:0,ph:1,s:1},{x:S.end-165,y:0,st:0,ph:3,s:.94});while(S.end<G.w+900)next(G);}
function leap(G,p){var j=pow(p);S.vy=j.vy;S.vx=S.v*j.k;S.air=true;S.ch=-1;S.coy=0;S.chain=0;S.sqv=5;S.p=p;G.sfx('jump',1.15-p*.35);if(p>.5)G.sfx('whoosh',.9+p*.3);G.burst(S.x-24,S.y-2,{n:5+Math.round(p*9),color:['#E8B08A','#B77E68'],kind:'smoke',size:12,speed:170,ang:-2.7,spread:1.2,grav:-30,life:.5});
 if(p>.55)S.roofs.forEach(function(r){if(r===S.cur)tiles(G,S.x-10,r.y,5);});}
function tiles(G,x,y,n){G.burst(x,y,{n:n,color:['#C4623E','#E08A5C','#8E3F28'],kind:'chip',speed:260,ang:-1.9,spread:1.5,size:6,grav:1300,life:.8});}
function lose(G){S.lives--;if(S.lives<=0)G.slowmo(.3,.5);G.sfx('hit');G.shake(14);if(S.lives<=0){S.dead=true;G.after(.8,function(){G.over({title:'החתול הלך לישון',line:'עברתם '+S.done+' גגות ותפסתם '+S.cat+' דברים באוויר.',wait:.1});});return false;}return true;}
function lineY(l,x){var u=(x-l.x0)/(l.x1-l.x0);return l.y0+(l.y1-l.y0)*u+Math.sin(u*Math.PI)*(l.sag*.42+l.o)+92*(1-Math.sin(u*Math.PI))*.0;}
function got(G,x,y,n,c){S.chain++;S.cat++;G.count(n===10?'birds':'fish');G.reach('chain',S.chain);if(S.chain===3||n===10&&S.chain>1)G.slowmo(.34,.45);var v=n*S.chain;S.pts+=v;G.pop(x,y-20,'+'+v,{size:28+Math.min(14,S.chain*3),color:c});G.sfx('pick',Math.min(2,.95+S.chain*.13));}
function step(G,dt){var i,r,o;
 S.sqv+=(-S.sq*250-S.sqv*16)*dt;S.sq+=S.sqv*dt;S.inv-=dt;S.coy-=dt;S.land-=dt;S.wind+=dt;hours(G,dt);
 S.lv=Math.min(4,Math.floor(G.t/17));S.v=G.damp(S.v,G.lerp(V0,V1,1-Math.exp(-G.t/90)),1.5,dt);
 if(!S.air){var cr=S.ch>=0,sp=S.v*(cr?.62:1);S.vx=G.damp(S.vx,sp,cr?7:9,dt);S.x+=S.vx*dt;S.ph+=dt*S.vx/178;if(S.hold&&S.ch<0)S.ch=0;if(S.ch>=0)S.ch=Math.min(1,S.ch+dt/.62);
  if((S.st=(S.st||0)+dt*S.vx)>89){S.st=0;G.noise({d:.03,f:1500,v:.025});}
  r=S.cur;if(!r||S.x>r.x+r.w-4||S.x<r.x){var f=null;S.roofs.forEach(function(q){if(S.x>=q.x-6&&S.x<=q.x+q.w-4&&Math.abs(q.y-S.y)<14)f=q;});if(f){S.cur=f;S.y=f.y;}else if(S.ch>=0)leap(G,S.ch);else{S.air=true;S.vy=0;S.coy=.11;S.cur=null;S.vx=S.v;S.fell=true;}}
  if(S.cur&&S.air===false)for(i=0;S.cur&&i<S.cur.obj.length;i++){o=S.cur.obj[i];if(o.gone)continue;if(S.x+24>o.x-20&&S.x-10<o.x+20)bump(G,o,S.cur);}}
 else{var py=S.y;if(S.hold&&S.vy>0)S.pre=Math.min(.6,(S.pre||0)+dt/.62);S.vy+=GR*(S.vy>0?1.06:1)*dt;S.x+=S.vx*dt;S.y+=S.vy*dt;S.rot=G.damp(S.rot,G.clamp(S.vy/2600,-.3,.36),9,dt);
  if(S.hold&&S.coy>0&&S.fell){S.fell=false;}
  for(i=0;i<S.roofs.length&&!S.dead;i++){r=S.roofs[i];if(S.x+16<r.x||S.x-16>r.x+r.w)continue;
   if(S.vy>0&&py<=r.y+3&&S.y>=r.y){touch(G,r);break;}
   if(!S.out&&S.y>r.y+3&&S.y<r.y+84&&S.x<r.x+20&&S.vy>-300){S.y=r.y+20;S.vy=-560;S.vx=S.v*.62;S.x=Math.max(S.x,r.x+2);S.ledge=.3;G.sfx('land',1.4);tiles(G,r.x+6,r.y,7);S.sqv=3;G.pop(S.x,r.y-110,'כמעט',{size:26,color:'#FFE3C4'});break;}
   if(!S.out&&S.y>=r.y+84&&S.x<r.x+20){S.vx=0;S.out=true;}
   for(var k=0;k<r.obj.length;k++){o=r.obj[k];if(o.gone)continue;var top=r.y-(o.t==='pot'?50:74);if(S.x+12>o.x-20&&S.x-12<o.x+20&&S.y>top){if(S.vy>0&&py<=top+16){S.vy=-640;S.vx=S.v*1.25;S.sqv=4;G.sfx('bounce',1.2);S.pts+=3;G.pop(o.x,top-30,'+3',{size:26});}else bump(G,o,r);}}}
  for(i=0;i<S.lines.length&&S.air;i++){var l=S.lines[i];if(S.x>l.x0+20&&S.x<l.x1-20&&S.vy>0){var ly=lineY(l,S.x);if(py<=ly+6&&S.y>=ly){S.y=ly;G.count('line');S.vy=-1010;S.vx=S.v*1.32;l.v=760;S.sqv=7;S.chain=0;G.sfx('bounce',G.rnd(.92,1.08));G.shake(4);l.c.forEach(function(c){var cx=l.x0+(l.x1-l.x0)*c.u;c.k=1;if(c.on&&Math.abs(cx-S.x)<58){c.on=false;S.bits.push({t:c.t,x:cx,y:ly+20,vx:S.vx*.7+G.rnd(-60,60),vy:-G.rnd(380,560),r:0,vr:G.rnd(-3,3),a:0});}});}}}
  if(S.y>330+Math.max(S.ly,0)&&!S.dead){if(lose(G)){r=null;for(i=0;i<S.roofs.length;i++)if(S.roofs[i].x>S.x-60&&(!r||S.roofs[i].x<r.x))r=S.roofs[i];r.obj.length=0;S.x=r.x+44;S.y=r.y-330;S.vy=0;S.vx=S.v*.4;S.inv=2;S.out=false;S.ch=-1;S.hold=false;G.ring(S.x,S.y-30,{r:90,color:'#FFE9C9'});G.say(S.lives===1?'נשמה אחרונה':'עוד '+S.lives+' נשמות',1.2);}}}
 for(i=S.birds.length-1;i>=0;i--){var b=S.birds[i];if(b.x<S.x-700||b.y<-1100){S.birds.splice(i,1);continue;}if(!b.st){if(b.x-S.x<(S.air&&!S.fell?165:205+S.v*.12)){b.st=1;b.vx=S.v*(S.air?G.rnd(.62,.76):G.rnd(.8,.95));b.vy=-(S.air?G.rnd(110,150):G.rnd(165,220));b.t=0;if(!S.flap||G.t-S.flap>.2){S.flap=G.t;[0,.07,.14].forEach(function(a){G.noise({d:.05,f:1300,v:.07,at:a});});}}}
  else{b.t+=dt;b.x+=b.vx*dt;b.y+=b.vy*dt*(b.t<.25?b.t*4:1);if(b.st===2){b.vx+=500*dt;b.vy-=360*dt;}}
  if(b.st<2&&S.air&&!S.dead){var dx=b.x-S.x-14,dy=b.y-26-(S.y-44);if(dx*dx+dy*dy<58*58){b.st=2;b.vx=S.vx+160;b.vy=-330;got(G,b.x,b.y-40,10,'#FFE0B0');G.freeze(.03);G.burst(b.x,b.y-24,{n:16,color:['#C9C3CF','#8E8898','#F0EBF2'],kind:'leaf',speed:300,size:9,grav:120,life:1.1});}}}
 for(i=S.fish.length-1;i>=0;i--){var f=S.fish[i];if(f.x<S.x-500){S.fish.splice(i,1);continue;}var ex=f.x-S.x-10,ey=f.y-(S.y-46);if(ex*ex+ey*ey<58*58&&!S.dead){S.fish.splice(i,1);got(G,f.x,f.y-10,2,'#D9ECF7');G.burst(f.x,f.y,{n:8,color:['#fff','#BFE0F2'],kind:'spark',speed:240,size:6,life:.35});}}
 for(i=S.lines.length-1;i>=0;i--){l=S.lines[i];l.v+=(-l.o*190-l.v*4.2)*dt;l.o+=l.v*dt;l.c.forEach(function(c){c.k=(c.k||0)*(1-2.2*dt);});if(l.x1<S.x-900)S.lines.splice(i,1);}
 lanterns(G,dt);
 for(i=S.bits.length-1;i>=0;i--){var q=S.bits[i];q.a+=dt;q.vy+=520*dt;q.vx*=1-.6*dt;q.x+=q.vx*dt;q.y+=q.vy*dt;q.r+=q.vr*dt;if(q.a>3)S.bits.splice(i,1);}
 S.done=S.done||0;while(S.roofs.length&&S.roofs[0].x+S.roofs[0].w<S.x-900)S.roofs.shift();S.roofs.forEach(function(r){if(!r.p&&S.x>r.x+r.w){r.p=true;S.done++;G.reach('roofs',S.done);if(S.lives===3)G.reach('clean',S.done);}});
 while(S.end<S.x+G.w+700)next(G);
 var lead=S.air?40:0;S.cl=G.damp(S.cl||0,lead,2,dt);G.cam.x=S.x-catX(G)+S.cl*.5;var ty=(S.cur?S.cur.y*.75:(S.y<0?S.y*.5:Math.min(S.y,60)*.4))-base(G);if(S.y<-300)ty+=(S.y+300)*.45;G.cam.y=G.damp(G.cam.y,ty,S.air?3.2:4.5,dt);
 G.score=Math.floor((S.x-120)/50)+S.pts;G.hud('נשמות: '+S.lives);}
function bump(G,o,r){if(S.inv>0||S.dead)return;o.gone=true;G.freeze(.07);G.burst(o.x,r.y-50,{n:24,color:['#B4573A','#D98A64','#7D3A28','#CDB7A0'],kind:'chip',speed:460,ang:-.7,spread:2,size:9,grav:1400,life:.8});G.sfx('break');S.inv=1.5;S.vx=S.v*.4;S.ch=-1;S.sqv=-6;if(!S.air){S.vy=-380;S.air=true;S.cur=null;}if(lose(G))G.pop(S.x,S.y-120,'אאוץ',{size:32,color:'#FFC2AE'});}
/* a paper lantern swings over the gap. a leap that is too strong is cut short by it */
function lanAt(l){var r=Math.sin(G0.t*1.9+l.a)*.34+l.g;return{x:l.x-Math.sin(r)*150,y:l.y-150+Math.cos(r)*150,r:r};}var G0={t:0};
function lanterns(G,dt){G0.t=G.t;for(var i=S.lan.length-1;i>=0;i--){var l=S.lan[i];if(l.x<S.x-900){S.lan.splice(i,1);continue;}l.g*=1-1.6*dt;if(l.off)continue;var p=lanAt(l),dx=p.x-S.x-6,dy=p.y-(S.y-46);if(S.air&&!S.dead&&S.inv<=0&&dx*dx+dy*dy<66*66){l.off=1;l.g=.7;S.vy=Math.max(S.vy,120);S.vx*=.72;S.sqv=-5;G.sfx('hit',1.3);G.shake(7);G.freeze(.04);G.burst(p.x,p.y,{n:18,kind:'spark',color:['#FFE2A0','#FF9A4A','#fff'],speed:340,size:6,life:.6,grav:500});G.pop(S.x,S.y-130,'גבוה מדי',{size:28,color:'#FFE3C4'});}}}
function lanDraw(G,c){S.lan.forEach(function(l){if(l.x<G.cam.x-200||l.x>G.cam.x+G.w+200)return;var p=lanAt(l);c.strokeStyle='#3b2a26';c.lineWidth=2.4;c.beginPath();c.moveTo(l.x,l.y-1100);c.lineTo(l.x,l.y-150);c.lineTo(p.x,p.y-50);c.stroke();var g=c.createRadialGradient(p.x,p.y,8,p.x,p.y,110);g.addColorStop(0,'rgba(255,200,110,.5)');g.addColorStop(1,'rgba(255,170,80,0)');c.fillStyle=g;c.beginPath();c.arc(p.x,p.y,110,0,7);c.fill();G.sprite(c,'lan','l',p.x,p.y+74,{h:148,rot:p.r*.6});});}
function touch(G,r){S.air=false;S.y=r.y;S.cur=r;S.rot=0;S.land=.12;S.out=false;S.sqv=-Math.min(7.5,S.vy/170);var hard=S.vy>900;S.vy=0;S.chain=0;S.fell=false;G.sfx('land',hard?.8:1.1);tiles(G,S.x+10,r.y,hard?7:3);if(hard)G.shake(4);if(S.x<r.x+46&&!r.plain&&S.p>.3){G.count('edge');S.pts+=5;G.pop(S.x,r.y-120,'על הקצה +5',{size:26});}if(S.hold)S.ch=S.pre||0;S.pre=0;}
function wall(G,c,r){var f=G.frames.roofs,w=f[r.t+'w'],h=w[3]*r.k,y=r.y+f[r.t][3]*r.k-8,ww=w[2]*r.k,x=r.x+(w[6]||0)*r.k,b=G.cam.y+G.h;for(var i=0;y<b&&i<4;i++){c.drawImage(G.img.roofs,w[0],w[1],w[2],w[3],x,y,ww,h+1);y+=h;}}
function roof(G,c,r){wall(G,c,r);G.sprite(c,'roofs',r.t,r.x+r.w/2,r.y-3+G.frames.roofs[r.t][3]*r.k,{h:G.frames.roofs[r.t][3]*r.k});}
function obj(G,c,r){r.obj.forEach(function(o){if(!o.gone)G.sprite(c,'roofs',o.t,o.x,r.y+7,{h:o.t==='pot'?64:98});});}
function cloth(G,c,l){var n=26,i;c.lineCap='round';c.strokeStyle='#3b2a26';c.lineWidth=3.4;c.beginPath();for(i=0;i<=n;i++){var x=l.x0+(l.x1-l.x0)*i/n;c[i?'lineTo':'moveTo'](x,lineY(l,x));}c.stroke();c.strokeStyle='#E9CFA6';c.lineWidth=1.6;c.stroke();
 l.c.forEach(function(q){if(!q.on)return;var x=l.x0+(l.x1-l.x0)*q.u,y=lineY(l,x);G.sprite(c,'roofs',q.t,x,y,{h:q.t==='dress'?112:96,rot:Math.sin(S.wind*1.8+q.a)*.06+(q.k||0)*Math.sin(S.wind*22+q.a)*.25});});
 [[l.x0,l.y0,1],[l.x1,l.y1,-1]].forEach(function(p){G.sprite(c,'roofs','post',p[0]-p[2]*4,p[1]+100,{h:112});});}
function cat(G,c){if(S.inv>0&&!S.dead&&Math.sin(G.t*32)>.4)return;var f,o={},sq=G.clamp(S.sq,-.3,.3),y=S.y,fr=G.frames.cat;
 if(!S.air){c.fillStyle='rgba(30,10,25,.35)';c.beginPath();c.ellipse(S.x,S.y+1,66,6,0,0,7);c.fill();}
 c.save();c.translate(S.x,y);
 if(S.dead||S.out){f='tumble';c.translate(0,-44);c.rotate(G.t*2.4%6.28);}
 else if(S.air){f=S.vy<-140?'leap':S.vy<230?'run3':'dive';c.translate(0,-44);if(f==='run3')c.translate(0,34);c.rotate(f==='leap'?S.rot+.22:f==='dive'?S.rot-.2:S.rot*.6);}
 else if(S.ch>=0||S.land>0){f='crouch';var q=S.ch>=0?S.ch:.1;c.translate(S.ch>=.98?Math.sin(G.t*70)*1.6:0,0);c.scale(1+q*.05,1-q*.13);}
 else{var u=S.ph%1;f='run'+(1+Math.floor(u*4));c.translate(0,-Math.abs(Math.sin(u*Math.PI))*7);c.rotate(Math.sin(u*Math.PI*2+.6)*.05);}
 c.scale(1-sq*.7,1+sq);G.sprite(c,'cat',f,0,3,{h:fr[f][3]*K});c.restore();}
function aim(G,c){if(S.ch<0||S.air)return;var j=pow(S.ch),vx=S.v*j.k,n=S.lv<2?15:S.lv<4?10:7;for(var i=1;i<=n;i++){var t=i*.075,x=S.x+vx*t,y=S.y+j.vy*t+.5*GR*t*t-20;if(y>S.y+240)break;c.globalAlpha=.95-i/n*.6;c.fillStyle=S.ch>=.98?'#FFC46B':'#FFF3DC';c.beginPath();c.arc(x,y,5.4-i*.18,0,7);c.fill();}c.globalAlpha=1;
 var w=96,x0=S.x-w/2,y0=S.y+20;c.fillStyle='rgba(20,10,24,.75)';c.fillRect(x0-3,y0-3,w+6,14);c.fillStyle=S.ch>=.98?'#F4A63C':'#FFE7BD';c.fillRect(x0,y0,w*S.ch,8);}
Arc.game({key:'cat',title:'חתול על הגג',line:'לוחצים ומחזיקים כדי לצבור כוח, משחררים כדי לזנק.',fit:[600,720],
panel:'top',fog:true,eye:function(G){return[catX(G)+G.w*.12,base(G)-60];},road:[['roofs',6,34,'','לעבור # גגות','fish',3,12,'דג אחד','# דגים'],['fish',3,14,'','לתפוס # דגים','edge',1,4,'נחיתה אחת על הקצה','# נחיתות על הקצה'],['birds',1,6,'להפתיע יונה באוויר','להפתיע # יונים באוויר','roofs',8,24,'','# גגות'],['line',1,4,'לקפוץ מחבל כביסה','לקפוץ מ־# חבלי כביסה','fish',3,11,'דג אחד','# דגים'],['edge',1,6,'לנחות על הקצה','לנחות # פעמים על הקצה','fish',3,11,'דג אחד','# דגים']],goals:[['roofs',12,'לעבור 12 גגות'],['fish',8,'לתפוס 8 דגים'],['birds',4,'להפתיע 4 יונים באוויר'],['line',2,'לקפוץ מ-2 חבלי כביסה'],['chain',4,'לתפוס 4 דברים בקפיצה אחת'],['roofs',30,'לעבור 30 גגות'],['edge',5,'לנחות 5 פעמים על הקצה'],['clean',25,'לעבור 25 גגות בלי לאבד נשמה'],['score',1500,'לצבור 1,500 נקודות']],
images:{cat:A.cat,lan:{src:'arq_lantern.webp',frames:{l:[0,0,173,260]}},roofs:A.roofs,sky:'arc_sky.webp'},later:{sky2:'arc_sky2.jpg',sky3:'arc_sky3.jpg'},loaded:function(G,k){prep(G,k==='sky2'?1:2);},
music:{bpm:88,root:174.6,lead:[0,null,3,null,7,null,10,null,8,null,7,null,3,null,null,null,-2,null,2,null,5,null,8,null,7,null,3,null,2,null,null,null],bass:[0,null,null,7,null,null,3,null,-4,null,null,3,null,null,-2,null]},
init:function(G){prep(G,0);},
start:function(G){reset(G);G.cam.x=S.x-catX(G);G.cam.y=-base(G);},resize:function(G){G.cam.y=-base(G);G.cam.x=S.x-catX(G);},
idle:function(G,dt){G.t+=dt;S.wind+=dt;S.ph+=dt*1.2;S.x+=150*dt;if(S.x>420)S.x=-160;G.cam.x=60-catX(G);},
update:step,
draw:function(G,c){var sk=pre.sky[0],sh=Math.max(G.h*1.02,G.w/(sk.width/sk.height)*1.02),cy=G.cam.y+base(G),n=(S.hr+1)%3;
 far(G,c,S.hr,1,sh,cy);if(S.hm>0)far(G,c,n,S.hm,sh,cy);
 G.world(c,function(){if(S.dead||S.out)cat(G,c);S.roofs.forEach(function(r){if(r.x<G.cam.x+G.w+40&&r.x+r.w>G.cam.x-40)roof(G,c,r);});});
 near(G,c,S.hr,1-S.hm);if(S.hm>0)near(G,c,n,S.hm);
 G.world(c,function(){S.roofs.forEach(function(r){if(r.x<G.cam.x+G.w+40&&r.x+r.w>G.cam.x-40)obj(G,c,r);});lanDraw(G,c);S.lines.forEach(function(l){if(l.x0<G.cam.x+G.w+80&&l.x1>G.cam.x-80)cloth(G,c,l);});
  S.fish.forEach(function(f){if(f.x>G.cam.x+G.w+60)return;G.sprite(c,'roofs','fish',f.x,f.y+Math.sin(G.t*3.4+f.b)*5+11,{h:23,flip:true,rot:Math.sin(G.t*3+f.b)*.16-.1});});
  S.birds.forEach(function(b){if(b.x>G.cam.x+G.w+80)return;if(!b.st)G.sprite(c,'roofs','bird',b.x,b.y+2+Math.max(0,Math.sin(G.t*5+b.ph)-.7)*5,{h:54*b.s});else{var up=Math.sin(b.t*30+b.ph)>0;G.sprite(c,'roofs',up?'birdup':'birddn',b.x,b.y+6,{h:(up?72:46)*b.s,rot:-.12});}});
  aim(G,c);if(!S.dead&&!S.out)cat(G,c);S.bits.forEach(function(q){c.save();c.translate(q.x,q.y);c.rotate(q.r);G.sprite(c,'roofs',q.t,0,-20,{h:96,sx:.7+.3*Math.sin(q.a*7),alpha:Math.min(1,(3-q.a)*2)});c.restore();});});
 if(G.state==='play'&&G.t<7){var a=Math.min(1,(7-G.t))*Math.min(1,G.t*2),y=G.h-(G.h>900?110:46);c.globalAlpha=a;c.fillStyle='rgba(12,13,18,.7)';c.fillRect(G.w/2-190,y-28,380,56);c.strokeStyle='rgba(255,255,255,.4)';c.lineWidth=1.5;c.strokeRect(G.w/2-190,y-28,380,56);G.text(c,S.hold?'עכשיו לשחרר':'לוחצים ומחזיקים',G.w/2,y+1,{size:27,weight:700});c.globalAlpha=1;}},
blur:function(){S.hold=false;S.ch=-1;S.pre=0;},down:function(G){press(G);},up:function(G){free(G);},
keys:function(G,k,d){if(k==='space'||k==='up'){if(d)press(G);else free(G);return true;}}});
function press(G){if(S.dead)return;S.hold=true;if(!S.air)S.ch=0;else if(S.coy>0&&S.fell){S.fell=false;S.air=false;leap(G,.25);S.hold=false;}}
function free(G){if(!S.hold)return;S.hold=false;S.pre=0;if(S.ch>=0&&!S.air)leap(G,S.ch);}
})();
