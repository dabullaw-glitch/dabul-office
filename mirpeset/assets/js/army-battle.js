// "Rock and fire": the battle. Two armies in ranks that march, shoot, clash, push and fall. What happens is decided by army-engine.js, wave by wave; here every soldier lives it
(function(){
var W=1920,Hh=1088,calm=AV.calm,IM=AV.IM,rnd=AV.rnd,B=AV.B,DX=47;
/** o: def (we defend), left/right: {1..4} them and us, wall 0..1, stone, front */
window.AB={Scene:function(o){
var def=!!o.def,stone=o.stone&&!def,name=stone?'a_war_stone':'a_war_wood',air=AV.Air(340),T=0,x=null,V=null,men=[],dead=[],shots=[],fires=[],later=[],line=def?1010:965,goal=line,phase='far',share=1,rows=[6,6],bg=null,brk=null,open=o.wall>0?0:1,opening=false,shee={},st='',ord='',cam=null,over=0,flash=0,mel=0,near0=285,api,small=false,yc=640,pop=0;
var S0=stone?{fire:[[258,650],[451,455]],gate:[372,600]}:{fire:[[238,655],[508,378]],gate:[392,590]},GX=def?W-S0.gate[0]:S0.gate[0],GY=S0.gate[1];
function mx(X){return def?W-X:X;}
function sheet(n){if(shee[n])return shee[n];var im=IM[n+'.webp'];return im?(shee[n]=AV.tint(im,stone?[255,232,206]:[255,218,200])):null;}
function ground(){if(!bg&&IM[name+'.jpg'])bg=AV.tint(IM[name+'.jpg'],null,def);if(!brk&&IM[name+'_b.jpg']){var c=AV.tint(IM[name+'_b.jpg'],null,def),q=c.getContext('2d'),g=q.createLinearGradient(def?0:c.width,0,def?170:c.width-170,0);g.addColorStop(0,'rgba(0,0,0,1)');g.addColorStop(1,'rgba(0,0,0,0)');q.globalCompositeOperation='destination-out';q.fillStyle=g;q.fillRect(0,0,c.width,c.height);brk=c;}}
/* ---------- the armies. sd 0 = them, on the left. sd 1 = us, on the right ---------- */
var KO={'':[3,1,4,2],charge:[1,3,4,2],hold:[3,1,4,2]};
function total(n){var t=0;for(var u=1;u<5;u++)t+=n[u]||0;return t;}
function make(){var cap=small?46:76,a=total(o.left),b=total(o.right);share=Math.min(1,cap/Math.max(a,b,1));[o.left,o.right].forEach(function(n,sd){var l=[],c=0;[1,2,3,4].forEach(function(u){var k=n[u]?Math.max(1,Math.round(n[u]*share)):0;for(var i=0;i<k;i++)l.push(u);c+=k;});rows[sd]=Math.max(2,Math.min(small?8:9,Math.round(Math.sqrt(c*1.15))));l.forEach(function(u,i){men.push({sd:sd,u:u,row:i%rows[sd],rk:0,x:0,y:0,hx:0,hy:0,jx:rnd(-6,6),jy:rnd(-9,9),v:rnd(.9,1.12),ph:rnd(0,6),c:rnd(0,1),mode:'',t:0,d:0,hit:0,push:0,al:1});});});
men.sort(function(p,q){return p.sd-q.sd||KO[''].indexOf(p.u)-KO[''].indexOf(q.u);});var cnt=[0,0];men.forEach(function(m){m.row=cnt[m.sd]++%rows[m.sd];});order();men.forEach(function(m){m.x=m.hx+(m.sd?1:-1)*(calm?0:m.sd?560:330);m.y=m.hy;});[0,1].forEach(function(sd){var l=mine(sd).filter(function(m){return m.u!==2;});if(!l.length)l=mine(sd);[.3,.8].forEach(function(p){var m=l[Math.floor(l.length*p)];if(m&&!(l.length<9&&p>.5))m.flag=1;});});}
function mine(sd,f){return men.filter(function(m){return m.sd===sd&&m.mode!=='flee'&&(!f||f(m));});}
/** gives every living soldier a place in the ranks. those behind step forward when somebody falls */
function order(){[0,1].forEach(function(sd){var k=sd?ord:st,ko=KO[k==='rush'?'charge':k]||KO[''],R=[],i,l=mine(sd,function(m){return!m.gate;});if(!l.length)return;if(sd&&o.front)ko=[o.front].concat(ko.filter(function(z){return z!==o.front;}));var n=rows[sd]=Math.max(l.length<3?1:2,Math.min(rows[sd],Math.ceil(Math.sqrt(l.length*1.5))));for(i=0;i<n;i++)R.push([]);l.forEach(function(m){if(m.row>=n)m.row=m.row%n;R[m.row].push(m);});
for(i=0;i<60;i++){var a=0,b=0;R.forEach(function(q,j){if(q.length>R[a].length)a=j;if(q.length<R[b].length)b=j;});if(R[a].length-R[b].length<2)break;var m=R[a].pop();m.row=b;R[b].push(m);}
var step=Math.min(78,(small?560:600)/n),d=(k==='pack'||k==='hold'?.82:1)*DX,far=phase==='far',gap=far?(k==='rush'?-50:k==='bows'?25:0)*(small?.5:1)+near0:k==='bows'?30:20,s=sd?1:-1;
R.forEach(function(q,r){q.sort(function(a,b){return ko.indexOf(a.u)-ko.indexOf(b.u)||a.rk-b.rk;});var off=(r-(n-1)/2)*step;q.forEach(function(m,c){m.rk=c;var ar=m.u===2&&c?26:0;m.hx=line+s*(gap+c*d+ar)+Math.sin(r*1.9)*13+m.jx+(c%2?s*3:0);m.hy=yc+off+m.jy+(c%2?step*.32:0)-(c%2?0:step*.1);});});});}
/* ---------- time ---------- */
function after(s,f){later.push([s,f]);}function wait(s){return new Promise(function(ok){after(s,ok);});}
function kill(m,arrow){if(m.dead)return;m.dead=1;m.t=0;men.splice(men.indexOf(m),1);dead.push(m);m.sx=m.x;m.kx=(m.sd?1:-1)*(arrow?8:24);air.dust(m.x,m.y,4,.9);air.spark(m.x,m.y-60,5);if(m.flag){var l=mine(m.sd,function(z){return!z.gate;});if(l.length)l[Math.floor(l.length/2)].flag=1;}}
function pick(sd,u,arrow){var l=mine(sd,function(m){return m.u===u;});if(!l.length)return null;return arrow?l[Math.floor(Math.random()*l.length)]:l.sort(function(a,b){return a.rk-b.rk+rnd(-.8,.8);})[0];}
/** the ranks lose exactly what the rules say. n: numbers now by kind */
function lose(sd,n,dur,arrow){for(var u=1;u<5;u++){var have=mine(sd,function(m){return m.u===u;}).length,left=n[u]>=.5?Math.max(1,Math.round(n[u]*share)):0,k=have-left;for(var i=0;i<k;i++)(function(u,i){after(dur*(i+Math.random())/k,function(){var m=pick(sd,u,arrow);if(m){m.hit=1;kill(m,arrow);if(!(i%3))AS.thud();}});})(u,i);}}
function volley(sd,fire,hold){var l=mine(sd,function(m){return m.u===2;}),t=mine(1-sd);if(!l.length||!t.length)return 0;l.forEach(function(m,i){after(rnd(0,.35),function(){m.mode='aim';m.t=0;m.al2=fire;});after(.5+rnd(0,.3)+(hold||0),function(){if(m.dead)return;m.mode='';var q=t[Math.floor(Math.random()*t.length)],s=sd?-1:1;shots.push({x0:m.x+s*40,y0:m.y-82,x1:q.x+rnd(-40,40),y1:q.y-rnd(4,50),h:rnd(130,240)*(phase==='far'?1:.75),t:0,l:rnd(.6,.8),m:q,f:fire,sd:sd});if(i<5)AS.arrow();});});return l.length;}
/* ---------- the life of one soldier ---------- */
function live(m,dt){m.hit=Math.max(0,m.hit-dt*3.2);m.push*=1-Math.min(1,dt*7);var hx=m.hx,hy=m.hy,run=138;
if(m.mode==='flee'){m.x+=(m.sd?1:-1)*m.v*290*dt;m.y+=Math.sin(m.ph)*20*dt;m.d+=290*dt;m.mv=1;m.al=Math.max(0,m.al-dt*.42);return;}
if(m.gate){var p=m.gate;hx=p[0][0];hy=p[0][1];run=270;if(p.length>1&&Math.hypot(m.x-hx,m.y-hy)<26)p.shift();}
else if(phase!=='far'){run=(m.sd?ord==='charge':st==='rush')?300:190;}if(over)run=120;
var ax=hx-m.x,ay=hy-m.y,l=Math.hypot(ax,ay),v=run*m.v*dt;m.mv=l>(m.mv?3:11)?1:0;if(m.mv){var k=Math.min(1,v/l);m.x+=ax*k;m.y+=ay*k;m.d+=Math.min(l,v);m.back=m.sd?ax>14:ax<-14;if(Math.random()<dt*1.5)air.dust(m.x,m.y,1,.5);if(m.mode!=='aim')m.mode='';return;}m.back=0;
if(over){m.mode=m.win?'cheer':'';return;}if(m.mode==='aim')return;
var fight=m.gate?m.gate.length<2:phase==='near'&&(m.rk===0||(m.rk===1&&m.u===1))&&m.u!==2&&mine0[1-m.sd]>0;if(!fight){m.mode=(phase==='near'&&m.u===3&&m.rk<2&&((m.sd&&ord==='hold')||(!m.sd&&st==='pack')))?'guard':'';return;}
var hard=m.sd?ord:st,per=(m.gate?1.05:hard==='charge'||hard==='rush'?.78:hard==='hold'||hard==='pack'?1.35:1.02)*m.v;m.c+=dt/per;var was=m.mode;if(m.c>=1){m.c=rnd(-.12,.06);}m.mode=m.c<.42?((hard==='hold'||hard==='pack')&&m.u===3?'guard':''):m.c<.72?'up':'hit';
if(m.mode==='hit'&&was!=='hit'){m.push=(m.sd?-1:1)*(m.u===4?8:16);if(m.gate){AS.thud();air.chips(GX+rnd(-20,20),GY-20,4,def?-1:1,stone?['#6E5446','#A08470']:['#7D4E2A','#C98F55']);air.dust(GX,GY,1,1);V.shake(3);}else{if(Math.random()<.5)air.spark(m.x+(m.sd?-34:34),m.y-rnd(45,85),4);if(Math.random()<.22)AS.clash();var e=near(m);if(e)e.hit=Math.max(e.hit,.6);}}}
var mine0=[0,0];function near(m){var b=null,d=95;for(var i=0;i<men.length;i++){var e=men[i];if(e.sd===m.sd)continue;var q=Math.abs(e.x-m.x)+Math.abs(e.y-m.y)*1.3;if(q<d){d=q;b=e;}}return b;}
/* ---------- drawing ---------- */
function H(y){return 84+(y-300)*.064;}
function img(c,f,h,flip,k){if(!c)return;x.save();if(flip)x.scale(-1,1);x.scale(k||1,k||1);x.drawImage(c,f[0],f[1],f[2],f[3],-f[4]*h,-f[3]*h,f[2]*h,f[3]*h);x.restore();}
function body(m){var n=m.sd?'us':'foe',F=AT[n][m.u-1],Q=APOSE[n][m.u-1],c=sheet('a_set_'+n),p=sheet('a_pose_'+n),h=H(m.y),z=h/213,f=F[0],s=c,k=1,up=0;if(m.mv){f=F[Math.floor(m.d/30)%2?2:1];up=Math.abs(Math.sin(m.d/30*Math.PI))*3.4;}
else if(m.mode==='aim'){s=p;f=Q[0];k=.97;}else if(m.mode==='up'){if(m.sd||m.u===3){s=p;f=Q[0];k=.98;}else f=F[0];}else if(m.mode==='guard'){s=p;f=Q[0];k=.96;}else if(m.mode==='hit')f=F[3];else if(m.mode==='cheer'){s=m.u===2&&!m.sd?c:p;f=s===p?Q[0]:F[0];up=calm?0:Math.abs(Math.sin(T*5.2+m.ph))*13;if(m.u===2&&m.sd){s=c;f=F[0];}}
var X=m.x+m.push,br=m.mv||m.mode?1:1+Math.sin(T*2.2+m.ph)*.008;x.globalAlpha=m.al;x.drawImage(B.shade,X-h*.34,m.y-h*.085,h*.68,h*.17);x.translate(X,m.y-up);if(br!==1)x.scale(1,br);img(s,f,z,m.back||m.mode==='flee'&&true,k);if(m.hit>.05){x.globalCompositeOperation='lighter';x.globalAlpha=m.al*Math.min(.6,m.hit*.7);img(s,f,z,m.back,k);x.globalCompositeOperation='source-over';}if(br!==1)x.scale(1,1/br);x.translate(-X,-(m.y-up));x.globalAlpha=1;
if(m.flag&&m.al>.9)AV.flag(x,n,X+(m.sd?h*.2:-h*.2),m.y-h*.1,h*1.85,T,m.ph,m.sd?1:-1,h*.92);}
function fallen(m,dt){m.t+=dt;var n=m.sd?'us':'foe',F=AT[n][m.u-1][4],Q=APOSE[n][m.u-1][1],h=H(m.y),z=h/213,p=Math.min(1,m.t/.55),X=m.sx+m.kx*(1-Math.pow(1-p,2)),a=m.t>16?Math.max(0,1-(m.t-16)/4):1;if(a<=0){m.gone=1;return;}x.globalAlpha=a*.8;x.drawImage(B.shade,X-h*.6,m.y-h*.1,h*1.2,h*.2);x.globalAlpha=a;x.save();x.translate(X,m.y);if(m.t<.26){x.rotate((m.sd?1:-1)*m.t*.9);img(sheet('a_set_'+n),F,z);}else{var d=1+Math.max(0,.5-m.t)*.3;x.scale(d,d);img(sheet('a_pose_'+n),Q,z*1.02);}x.restore();x.globalAlpha=1;}
function glow(X,Y,R,a){x.globalAlpha=a;x.drawImage(B.glow,X-R,Y-R,R*2,R*2);}
function draw(c,dt,v){x=c;V=v;ground();if(!bg)return;x.drawImage(bg,0,0,W,Hh);if(open>0&&brk){x.globalAlpha=Math.min(1,open);x.drawImage(brk,def?W-760:0,0,760,Hh);x.globalAlpha=1;}
x.globalCompositeOperation='lighter';S0.fire.forEach(function(f,i){var a=1+.12*Math.sin(T*11+i)+.07*Math.sin(T*27+i*2);glow(mx(f[0]),f[1],150*a,.4);glow(mx(f[0]),f[1]+60,260*a,.16);});fires.forEach(function(f){glow(f.x,f.y-6,60*(1-f.t/f.l*.5),.5*(1-f.t/f.l));});x.globalCompositeOperation='source-over';x.globalAlpha=1;
dead.sort(function(a,b){return a.y-b.y;}).forEach(function(m){fallen(m,dt);});dead=dead.filter(function(m){return!m.gone;});men.sort(function(a,b){return a.y-b.y;});men.forEach(body);
shots.forEach(function(a){var t=a.t,X=a.x0+(a.x1-a.x0)*t,y=a.y0+(a.y1-a.y0)*t-a.h*4*t*(1-t),an=Math.atan2(a.y1-a.y0-a.h*4*(1-2*t),a.x1-a.x0);x.save();x.translate(X,y);x.rotate(an);x.strokeStyle=a.f?'rgba(255,170,70,.5)':'rgba(255,240,214,.3)';x.lineWidth=a.f?5:3;x.beginPath();x.moveTo(-76,0);x.lineTo(-26,0);x.stroke();x.strokeStyle='#E2CBA2';x.lineWidth=2.2;x.beginPath();x.moveTo(-32,0);x.lineTo(0,0);x.stroke();x.restore();if(a.f){x.globalCompositeOperation='lighter';glow(X,y,22,.95);x.globalCompositeOperation='source-over';x.globalAlpha=1;}});
air.draw(x,1,(small?19:22)/v.z);if(flash>0){x.globalAlpha=flash*.32;x.fillStyle='#FFDCA0';x.fillRect(0,0,W,Hh);x.globalAlpha=1;}}
function update(dt,v){V=v;T+=dt;flash=Math.max(0,flash-dt*2.2);mine0=[mine(0).length,mine(1).length];var q=later;later=[];q.forEach(function(a){a[0]-=dt;if(a[0]<=0)a[1]();else later.push(a);});
line+=(goal-line)*Math.min(1,dt*1.6);if(T-mel>.14){mel=T;order();}men.forEach(function(m){live(m,dt);});men=men.filter(function(m){return m.al>0;});
shots=shots.filter(function(a){a.t+=dt/a.l;if(a.t<1)return true;if(!a.m.dead){a.m.hit=.7;}air.dust(a.x1,a.y1+30,1,.35);if(a.f)fires.push({x:a.x1,y:a.y1+36,t:0,l:rnd(2,3.4)});return false;});
fires=fires.filter(function(f){f.t+=dt;if(Math.random()<dt*11)air.flame(f.x,f.y,1.1*(1-f.t/f.l)+.3);return f.t<f.l;});
if(opening&&open<1)open=Math.min(1,open+dt*5);if(!calm){S0.fire.forEach(function(f){if(Math.random()<dt*9)air.flame(mx(f[0]),f[1]-10,1.5);});if(Math.random()<dt*2)air.add({k:'d',x:V.x+rnd(-900,900),y:rnd(320,1040),vx:rnd(30,70),vy:rnd(-10,2),r:rnd(50,100),l:rnd(2.5,4.5),q:.13});if(open>=1&&o.wall>0&&Math.random()<dt*4)air.smoke(GX+rnd(-60,60),GY-60,1.6,true);}
air.step(dt);if(cam)V.follow(cam(),dt,1.9);}
/* ---------- the camera ---------- */
function fit(){var l=men.filter(function(m){return!m.gate&&m.mode!=='flee';}),a=0,f=V.free||{l:0,r:V.w,t:0,b:V.h},w=f.r-f.l;l.forEach(function(m){a=Math.max(a,Math.abs(m.hx-line)+90);});var fh=f.b-f.t,z=Math.min(w/2/Math.max(230,Math.min(a,small?330:620)),small?9:(fh-(fh<520?70:215))/(Math.max(rows[0],rows[1])*70+120));z=AV.clamp(z,V.minZ(),small?.86:1.32);return{x:line+(small?(def?-20:20):0),y:yc-(small?60:20)+(small?0:fh<520?0:14/z),z:z};}
api={W:W,H:Hh,max:2,bare:true,locked:true,enter:function(v){V=v;var f=v.free||{l:0,r:v.w,t:0,b:v.h};small=f.r-f.l<620;if(small)near0=165;make();},update:update,draw:draw,
ready:function(){return Promise.all([name+'.jpg',name+'_b.jpg','a_set_us.webp','a_set_foe.webp','a_pose_us.webp','a_pose_foe.webp','a_flag_us.jpg','a_flag_foe.jpg'].map(AV.load));},
/** first their gate, then our ranks, then the field between them */
intro:function(v){V=v;AS.drum(.1);AS.drum(.6);AS.drum(1.1);AS.march(.2);var z0=V.minZ();V.jump({x:def?380:420,y:560,z:z0*(small?1.05:1.25)});if(calm){cam=fit;return Promise.resolve();}return V.go({x:def?700:660,y:590,z:z0*(small?1:1.15)},1100).then(function(){AS.horn();return V.go({x:line+330,y:640,z:z0*(small?1.05:1.2)},1150);}).then(function(){var f=fit();return V.go(f,750);}).then(function(){cam=fit;});},
/** what they are about to do */
stance:function(q){if(st===q)return;st=q;if(phase==='near')order();if(q==='bows')mine(0,function(m){return m.u===2;}).forEach(function(m){m.mode='aim';m.t=0;after(1.1,function(){if(m.mode==='aim')m.mode='';});});if(q==='rush'){AS.shout(.5);mine(0).forEach(function(m){if(Math.random()<.4)air.dust(m.x,m.y,1,1);});}if(q==='pack')AS.thud();},
order:function(k,good){ord=k;pop=T;if(!k)return;var c=[line+130,yc-190];if(k==='charge'){AS.horn();AS.shout(1);flash=.6;V.shake(9);mine(1).forEach(function(m){air.dust(m.x,m.y,1,1.1);});goal-=34;}if(k==='hold'){AS.drum();AS.thud();goal+=10;}if(k==='fire'){AS.drum();volley(1,true);after(.75,function(){volley(1,true);});flash=.25;}air.text(line+(small?70:190),yc-(small?230:V.h<520?90:250),{charge:'קדימה!',hold:'לעמוד!',fire:'אש!'}[k],'#FFE2A0',small?34:44,1.5);order();},
/** one wave. q: from the rules. L,R: numbers now by kind. dur: seconds */
wave:function(q,L,R,l0,r0,dur){if(q.arrows){near0=Math.max(small?60:95,near0-(small?36:66));var c=volley(0,false)+volley(1,ord==='fire');lose(0,L,dur*.9,true);lose(1,R,dur*.9,true);return wait(dur);}
if(phase==='far'){phase='near';AS.shout(1);AS.horn(.1);after(.75,function(){V.shake(13);AS.clash();AS.clash(.08);AS.clash(.2);for(var i=0;i<8;i++){air.dust(line+rnd(-60,60),yc+rnd(-260,260),2,1.3);air.spark(line+rnd(-30,30),yc+rnd(-260,200),5);}});}
lose(0,L,dur,false);lose(1,R,dur,false);if(Math.random()<.75)volley(0,false);if(Math.random()<.75||ord==='fire')volley(1,ord==='fire');if(Math.random()<.3)AS.shout(.4);
var a=total(L)/(l0||1),b=total(R)/(r0||1);goal=(def?1010:965)+Math.max(-150,Math.min(150,(a-b)*330))+(ord==='charge'?-40:ord==='hold'?12:0)+(st==='rush'&&ord!=='hold'?18:0);
if(o.wall>0&&!opening){var g=mine(def?0:1,function(m){return m.u===4;});if(!g.length)g=mine(def?0:1,function(m){return m.u!==2&&m.rk>1;}).slice(0,2);g.slice(0,9).forEach(function(m,i){if(m.gate)return;var X=GX+(def?-1:1)*(34+(i%3)*44),Y=GY+18+(i%4)*36;m.gate=[[line+(def?-220:220),1020],[GX+(def?-210:210),1010],[X,Y]];if(!def&&V)m.gate.shift();});}
if(q.fell)after(dur*.4,api.fall);return wait(dur);},
fall:function(){opening=true;AS.fall();AS.shout(1);V.shake(30);flash=.6;air.chips(GX,GY,46,def?-1:1,stone?['#6E5446','#A08470']:['#7D4E2A','#C98F55']);air.dust(GX,GY-40,26,2.6);for(var i=0;i<6;i++)air.smoke(GX+rnd(-70,70),GY-rnd(20,160),2,true);var f=cam;cam=function(){return{x:GX+(def?-1:1)*(small?190:330),y:yc-10,z:fit().z};};after(1.15,function(){cam=f||fit;men.forEach(function(m){if(m.gate)m.gate=null;});order();});},
/** win: we won. fled: we called the army back */
end:function(win,fled){over=1;st=ord='';phase='near';later=[];(win?AS.win:AS.lose)();AS.shout(1);men.forEach(function(m){m.gate=null;m.mode='';if((m.sd===1)===!win){after(rnd(0,.5),function(){m.mode='flee';m.back=1;});}else m.win=!fled;});if(win)flash=.8;var f=fit();cam=function(){return{x:line+(win?120:-120),y:yc,z:f.z*1.06};};return wait(calm?.5:2.4);},
speed:function(v){V.speed=v;},dispose:function(){later=[];men=[];dead=[];cam=null;if(V)V.speed=1;},count:function(){return[mine(0).length,mine(1).length];}};
return api;}};
})();
