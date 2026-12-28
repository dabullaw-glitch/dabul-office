// קיפוד בדרך: runs, jumps, rolls, carries fruit on the spines and unloads it at the garden gate. Engine: arc-core.js
(function(){
var A=window.ATLAS,V0=390,V1=900,GR=2700,HOGH=96;
var LAND=[{key:'garden',name:'הגן',gy:.804,below:'#3a2c1c',tint:null,fly:['#F6C3CF','#FCE4EA','#EFA7BC'],plant:'lavender',fruits:['apple','pear','orange']},
{key:'orchard',name:'הפרדס',gy:.722,below:'#55301c',tint:null,fly:['#E9C46A','#F1DCA0','#C98B3A'],plant:'lavender',fruits:['orange','apple','grapes']},
{key:'forest',name:'היער בלילה',gy:.727,below:'#0b1512',tint:'rgba(8,38,62,.34)',fly:['#D8F28A','#F3F7B0'],plant:'bramble',fruits:['fig','grapes','pear']}];
var OB={boulder:{h:84,hit:[.34,.8]},log:{h:58,hit:[.4,.82]},pots:{h:92,hit:[.36,.92],soft:1},cactus:{h:110,hit:[.3,.86]},mushroom:{h:84,hit:[.36,.8],cap:1},bramble:{h:88,hit:[.36,.72]},branch:{h:96,hang:66},bee:{h:56,air:1},goose:{h:96,w:118,hit:[.27,.74]}};
var S,L=[],pre={};
function strip(im,y0,y1,feather){ // cuts a band and blends its ends so that it repeats
 var o=230,w=im.width-o,h=Math.round((y1-y0)*im.height),sy=Math.round(y0*im.height),k=document.createElement('canvas');k.width=w;k.height=h;var c=k.getContext('2d');c.drawImage(im,0,sy,im.width,h,0,0,im.width,h);
 var m=document.createElement('canvas');m.width=o;m.height=h;var d=m.getContext('2d');d.drawImage(im,w,sy,o,h,0,0,o,h);d.globalCompositeOperation='destination-in';var g=d.createLinearGradient(0,0,o,0);g.addColorStop(0,'#000');g.addColorStop(1,'transparent');d.fillStyle=g;d.fillRect(0,0,o,h);c.drawImage(m,0,0);
 if(feather){c.globalCompositeOperation='destination-in';g=c.createLinearGradient(0,0,0,feather);g.addColorStop(0,'transparent');g.addColorStop(1,'#000');c.fillStyle=g;c.fillRect(0,0,w,h);}return k;}
function soft(G,f,dark){var r=G.frames.props[f],a=document.createElement('canvas');a.width=Math.ceil(r[2]/7);a.height=Math.ceil(r[3]/7);var c=a.getContext('2d');c.imageSmoothingQuality='high';c.drawImage(G.img.props,r[0],r[1],r[2],r[3],1,1,a.width-2,a.height-2);if(dark){c.globalCompositeOperation='source-atop';c.fillStyle='rgba(10,14,10,.45)';c.fillRect(0,0,a.width,a.height);}return a;}
function ground(G){return G.h>900?G.h*.74:G.h*.785;}
function hogX(G){return G.w*(G.w>900?.24:.23);}
function reset(G){S=G.s={x:0,v:V0,y:0,vy:0,air:false,coy:0,buf:0,held:false,jumps:0,roll:0,rollHeld:false,ang:0,ph:0,sq:0,sqv:0,inv:0,carry:0,bank:0,total:0,obs:[],fru:[],gate:0,nextX:900,land:0,prev:-1,fade:1,fly:[],hurt:false,dead:false,dust:0,seen:{},last:'',level:0,tip:0,mul:1,close:0};S.gate=V0*24;L=[];
 for(var i=0;i<16;i++)S.fly.push({x:Math.random(),y:Math.random(),s:.5+Math.random(),r:Math.random()*6});}
function ob(t,x,o){S.obs.push(Object.assign({t:t,x:x,off:Math.random()*6},o||{}));}
function fr(x,y,k){S.fru.push({x:x,y:y,k:k||0,b:Math.random()*6});}
function arc(x,n,w,h,y0){for(var i=0;i<n;i++){var u=n<2?.5:i/(n-1);fr(x+(u-.5)*w,-(y0||60)-Math.sin(u*Math.PI)*h);}}
function line(x,n,d,y){for(var i=0;i<n;i++)fr(x+i*d,-(y||44));}
// every pattern gets a start x and the speed, returns how far it reaches
var PAT=[[0,'one',function(G,x,v){ob(G.pick(['boulder','log']),x);arc(x,5,v*.7,130,80);return 0;}],
[0,'branch',function(G,x,v){ob('branch',x);line(x-90,5,46,34);return 60;}],
[0,'line',function(G,x){line(x-120,6,56,46);return 160;}],
[0,'pots',function(G,x){ob('pots',x);ob('pots',x+72);line(x+150,4,50,42);return 260;}],
[1,'shroom',function(G,x,v){ob('mushroom',x);arc(x+v*.55,6,v*.8,120,240);fr(x+v*.55,-392,1);return v*.5;}],
[1,'two',function(G,x,v){ob('log',x);ob(G.pick(['boulder','cactus']),x+v*1.05);arc(x,3,v*.4,90,110);arc(x+v*1.05,3,v*.4,90,120);return v*1.05;}],
[1,'bee',function(G,x){ob('bee',x,{y:-120});line(x-160,4,50,38);return 60;}],
[2,'goose',function(G,x,v){ob('goose',x+v*.55);arc(x+v*.28,5,v*.66,140,110);return v*.5;}],
[2,'mix',function(G,x,v){ob('branch',x);ob(G.pick(['boulder','cactus']),x+v*1.1);line(x-60,3,56,34);arc(x+v*1.1,4,v*.5,110,100);return v*1.1;}],
[2,'long',function(G,x,v){ob('bramble',x);ob('bramble',x+108);arc(x+54,5,v*.66,120,110);return 110;}],
[2,'potbranch',function(G,x,v){ob('pots',x);ob('branch',x+150);line(x+90,4,56,34);return 200;}],
[3,'swarm',function(G,x,v){ob('bee',x,{y:-84});ob('bee',x+v*.85,{y:-200});ob('log',x+v*.85);return v*.9;}],
[3,'three',function(G,x,v){ob('boulder',x);ob('branch',x+v*.95);ob('cactus',x+v*1.95);line(x+v*.95-50,3,52,34);return v*1.95;}],
[3,'hop',function(G,x,v){ob('mushroom',x);ob('bramble',x+v*.45);ob('cactus',x+v*.45+116);ob('bramble',x+v*.45+220);arc(x+v*.6,6,v*.8,90,250);fr(x+v*.6,-380,1);return v*.45+240;}],
[3,'geese',function(G,x,v){ob('goose',x+v*.5);ob('goose',x+v*1.95);line(x+v*.6,4,52,40);arc(x+v*1.3,3,v*.4,120,110);return v*2;}],
[4,'rush',function(G,x,v){ob('log',x);ob('branch',x+v*.8);ob('boulder',x+v*1.6);ob('pots',x+v*2.3);arc(x,3,v*.4,90,110);line(x+v*.8-50,3,52,34);return v*2.3;}],
[4,'beeline',function(G,x,v){ob('bee',x,{y:-84});ob('branch',x+v*.9);ob('bee',x+v*1.9,{y:-110});line(x+v*.9-50,3,52,34);arc(x+v*1.9,4,v*.5,110,150);return v*1.9;}]];
function spawn(G){var far=S.x+G.w+500;while(S.nextX<far){var past=S.gate+S.v*1.3;if(S.nextX>S.gate-520&&S.nextX<past){S.nextX=past;if(S.nextX>=far)break;}
 var lv=S.level,l=PAT.filter(function(p){return p[0]<=lv&&p[1]!==S.last;});var p=G.t<1&&!S.seen.first?PAT[2]:!S.seen.j?PAT[0]:!S.seen.r?PAT[1]:!S.seen.p?PAT[3]:G.pick(l);if(p===PAT[2])S.seen.first=1;else if(p===PAT[0])S.seen.j=1;else if(p===PAT[1])S.seen.r=1;else if(p===PAT[3])S.seen.p=1;
 S.last=p[1];var end=p[2](G,S.nextX,S.v);S.nextX+=end+S.v*G.clamp(1.62-S.level*.13-G.t*.0024,Math.max(.68,.86-Math.max(0,G.t-100)*.0008),1.7);}}
function jump(G){if(S.dead)return;if(!S.air||S.coy>0){S.vy=-1085;S.air=true;S.coy=0;S.jumps=1;S.roll=0;S.held=true;S.sqv=4.4;G.sfx('jump');G.burst(S.x-20,-4,{n:8,color:['#D9C7A3','#BFA77C'],kind:'smoke',size:11,speed:130,ang:-2.6,spread:1.4,grav:-60,life:.5});}
 else if(S.jumps<2){S.vy=-880;S.jumps=2;S.held=true;S.roll=0;S.spin=.42;S.sqv=3;G.sfx('jump',1.28);G.ring(S.x,S.y-45,{r:62,color:'rgba(255,240,205,.8)',life:.3});}
 else S.buf=.13;}
function roll(G){if(S.dead)return;S.rollHeld=true;if(S.air){S.vy=Math.max(S.vy,1250);S.dive=true;G.sfx('whoosh');}if(S.roll<=0&&!S.air){G.sfx('whoosh',.8);S.sqv=-2.5;}S.roll=.62;S.used2=1;}
function land(G,v){S.air=false;S.y=0;S.vy=0;S.jumps=0;S.spin=0;S.sqv=-Math.min(7,v/210);G.sfx('land',G.rnd(.9,1.1));G.burst(S.x,-2,{n:S.dive?16:7,color:['#D9C7A3','#BFA77C'],kind:'smoke',size:S.dive?18:11,speed:S.dive?260:150,ang:-1.57,spread:2.9,grav:-40,life:.5});if(S.dive){G.shake(7);S.dive=false;S.roll=Math.max(S.roll,.5);}if(S.buf>0){S.buf=0;jump(G);}}
/* fruit on the back is also a shield. every new land asks for a little more of it */
var NEED=[1,3,5,7,9];function need(){return NEED[Math.min(4,S.gates||0)];}
function hurt(G,o){if(S.inv>0||S.dead)return;G.sfx('hit');G.shake(16);G.freeze(.09);G.flash('#ffe2c4',.16);
 if(S.carry>=need()){var n=Math.min(12,S.carry);for(var i=0;i<n;i++)L.push({x:S.x,y:S.y-60,vx:G.rnd(-260,520),vy:G.rnd(-820,-380),r:0,vr:G.rnd(-8,8),k:G.pick(LAND[S.land].fruits),t:0});S.carry=0;S.inv=1.7;S.v=Math.max(V0*.8,S.v*.72);S.sqv=-6;G.pop(S.x,S.y-150,'הפרי נפל',{color:'#FFD2BE',size:32,life:1.2});if(o)o.gone=true,L.push({x:o.x,y:-30,vx:420,vy:-560,r:0,vr:7,k:o.t,h:OB[o.t].h,t:0});}
 else{S.dead=true;G.slowmo(.3,.4);S.vy=-780;S.air=true;S.roll=0;S.ang=0;G.after(.95,function(){G.over({title:'אוי, נתקעתם',line:(S.carry?'היה על הגב פחות מדי פרי כדי להגן. ':'')+'רצתם '+Math.floor(S.x/50)+' מטר והבאתם '+S.bank+' פירות לסל.',wait:.1});});}}
function score(G){G.score=Math.floor(S.x/50)+S.total;}
function step(G,dt){
 S.sqv+=(-S.sq*260-S.sqv*17)*dt;S.sq+=S.sqv*dt;
 for(var i=L.length-1;i>=0;i--){var q=L[i];q.t+=dt;q.vy+=2300*dt;q.x+=q.vx*dt;q.y+=q.vy*dt;q.r+=q.vr*dt;if(q.y>-14&&q.vy>0){q.y=-14;q.vy*=-.45;q.vx*=.7;}if(q.t>1.5)L.splice(i,1);}
 if(S.dead){S.vy+=2300*dt;S.y=Math.min(0,S.y+S.vy*dt);S.v=G.damp(S.v,S.y<0?160:0,3,dt);S.x+=S.v*dt;S.ang+=dt*(S.y<0?7:0);return;}
 S.level=Math.min(4,Math.floor(G.t/15));var tv=G.lerp(V0,V1,1-Math.exp(-G.t/78));S.v=G.damp(S.v,tv*(S.roll>0?1.14:1),2.4,dt);S.x+=S.v*dt;S.inv-=dt;S.coy-=dt;S.buf-=dt;
 if(S.roll>0){if(!S.air)S.roll-=dt;if(S.rollHeld&&S.roll<.12&&!S.air&&(S.rt=(S.rt||0)+dt)<.75)S.roll=.12;if(S.roll<=0){S.sqv=3;S.rt=0;}}
 if(S.air){var g=S.vy<0?(S.held?GR:GR*2.3):GR*1.28;if(Math.abs(S.vy)<120)g*=.6;S.vy+=g*dt;S.y+=S.vy*dt;S.spin=Math.max(0,(S.spin||0)-dt);if(S.y>=0&&S.vy>0)land(G,S.vy);}
 else{S.ph+=dt*S.v/(150+S.v*.16);if((S.step=(S.step||0)+dt*S.v)>150){S.step=0;if(S.roll<=0){G.noise({d:.035,f:900,v:.035});G.burst(S.x-34,-3,{n:2,color:'#CDB993',kind:'smoke',size:7,speed:70,ang:-2.7,spread:.8,grav:-30,life:.4});}else G.burst(S.x-20,-3,{n:3,color:['#CDB993','#A98F66'],kind:'smoke',size:12,speed:150,ang:-2.7,spread:.7,grav:-30,life:.45});}}
 S.ang+=dt*S.v/46;
 var ball=S.roll>0||S.spin>0,top=S.y-(ball?56:84),bot=S.y-4,l=S.x-(ball?24:34),r=S.x+(ball?26:40);
 for(i=S.obs.length-1;i>=0;i--){var o=S.obs[i],d=OB[o.t],w=o.w||(o.w=d.w||d.h*G.frames.props[o.t][2]/G.frames.props[o.t][3]);
  if(o.t==='bee')o.x-=(130+S.level*22)*dt;if(o.t==='goose'&&o.x<S.x+G.w){o.x-=(150+S.level*24)*dt;if(!o.hs&&o.x<S.x+G.w*.8){o.hs=1;G.tone({f:420,f2:300,d:.16,v:.12,type:'sawtooth'});G.tone({f:470,f2:320,d:.2,v:.1,type:'sawtooth',at:.18});}}if(o.x<S.x-900){S.obs.splice(i,1);continue;}if(o.gone||Math.abs(o.x-S.x)>260)continue;
  if(d.hang){if(r>o.x-w*.44&&l<o.x+w*.44&&top<-d.hang&&bot>-d.hang-46){hurt(G,null);if(S.inv>0)o.gone=true,L.push({x:o.x,y:-100,vx:300,vy:-500,r:0,vr:5,k:'branch',h:96,t:0});}continue;}
  if(d.air){var by=o.y+Math.sin(G.t*5+o.off)*22;if(r>o.x-22&&l<o.x+22&&top<by+16&&bot>by-16){if(S.vy>200&&S.y<by+30){o.gone=true;S.vy=-820;S.jumps=1;S.air=true;G.sfx('bounce',1.3);pts(G,o.x,by,5);}else hurt(G,o);}continue;}
  var hw=w*d.hit[0],ht=d.h*d.hit[1];if(r>o.x-hw&&l<o.x+hw&&bot>-ht){
   if(d.cap&&S.air&&S.vy>0&&bot<-ht*.45){G.count('shroom');S.vy=-1420;S.held=true;S.jumps=1;S.sqv=6;o.sq=1;G.sfx('bounce');G.burst(o.x,-ht,{n:12,color:['#F3E3C0','#C5523A'],speed:240,ang:-1.57,spread:2.4,size:5});G.tween(o,{sq:0},.6,'elastic');continue;}
   if((d.soft||d.cap)&&(S.roll>0||S.dive)){o.gone=true;if(d.soft)G.count('smash');G.sfx('break');G.shake(8);G.freeze(.045);G.burst(o.x,-ht*.5,{n:22,color:d.soft?['#B9623C','#D98A5E','#8A4327']:['#C5523A','#F3E3C0'],kind:'chip',speed:430,ang:-.8,spread:2,size:9,grav:1300,life:.7});pts(G,o.x,-ht,5);continue;}
   if(d.soft&&S.air&&S.vy>0&&bot<-ht*.7){S.y=-ht-2;continue;}hurt(G,o);}
  else if(!o.near&&o.x<S.x-20&&S.y<-ht&&S.y>-ht-26&&!d.soft&&!d.cap){o.near=true;G.count('near');pts(G,S.x,S.y-110,3,'צמוד');}}
 for(i=S.fru.length-1;i>=0;i--){var f=S.fru[i];if(f.x<S.x-400){S.fru.splice(i,1);continue;}var dx=S.x+6-f.x,dy=S.y-46-f.y,m=dx*dx+dy*dy;if(m<130*130){f.x+=dx*dt*9;f.y+=dy*dt*9;}if(m<56*56){S.fru.splice(i,1);var add=f.k?5:1;S.carry+=add;G.count('fruit',add);if(f.k)G.slowmo(.38,.42);S.chain=(S.ct>0?S.chain||0:0)+1;S.ct=.6;G.sfx(f.k?'gem':'pick',Math.min(1.9,.9+S.chain*.07));G.burst(f.x,f.y,{n:f.k?20:7,color:['#FFF1C9','#F3B63F','#fff'],kind:'spark',speed:f.k?380:230,size:6,grav:300,life:.4});if(f.k)G.pop(f.x,f.y-30,'+5');}}
 S.ct=(S.ct||0)-dt;
 if(S.x>S.gate){var n=S.carry;S.gateX=S.gate;S.bank+=n;G.count('gate');G.reach('bank',S.bank);G.slowmo(.32,.55);G.ring(S.x,S.y-60,{r:170,color:'#FFE9B0',life:.6});var gain=n*10+50;for(i=0;i<Math.min(14,n);i++)(function(i){G.after(i*.045,function(){S.send=S.send||[];S.send.push({t:0,k:G.pick(LAND[S.prev<0?0:S.prev].fruits)});G.sfx('pick',1+i*.06);});})(i);
  S.total+=gain;S.gates=(S.gates||0)+1;S.carry=Math.min(need(),n);G.sfx('win');G.say(n?n+' פירות בסל, '+gain+' נקודות':'שער! 50 נקודות',1.7);G.shake(5);G.burst(S.x+60,-170,{n:34,color:LAND[S.land].fly,kind:'leaf',speed:360,size:10,grav:220,life:1.5});S.prev=S.land;do S.land=(S.land+1)%3;while(!pre[LAND[S.land].key]);S.fade=0;S.gate=S.x+S.v*25;}
 if(S.send)for(i=S.send.length-1;i>=0;i--){S.send[i].t+=dt*2.6;if(S.send[i].t>=1)S.send.splice(i,1);}
 S.fade=Math.min(1,S.fade+dt/1.1);
 G.cam.x=S.x-hogX(G)-(S.v-V0)*.05;G.cam.y=G.damp(G.cam.y,-ground(G)+Math.min(0,S.y+190)*.55,9,dt);
 spawn(G);score(G);G.reach('dist',Math.floor(S.x/50));var nd=need();G.hud(S.carry>=nd?'על הגב: '+S.carry:'להגנה: '+S.carry+' מתוך '+nd);if(S.carry>=nd&&!S.shd&&nd>1)G.ring(S.x,S.y-50,{r:80,color:'#FFE9B0',life:.35});S.shd=S.carry>=nd;}
function pts(G,x,y,n,t){S.total+=n;G.pop(x,y,(t?t+' ':'')+'+'+n,{size:28});}
function back(G,c,i,a){var l=LAND[i],p=pre[l.key],gy=-G.cam.y,H=ground(G)/l.gy,k=H/p.h;c.globalAlpha=a;var lift=(gy-ground(G))*.35;G.tile(c,p.bg,(S.x*.2)*1,Math.min(0,lift),(p.bg.height)*k+1);
 c.globalAlpha=a;var gk=G.clamp((G.h-gy+30)/p.gr.height,k,k*1.4),gh=p.gr.height*gk;G.tile(c,p.gr,S.x-hogX(G),gy-.012*p.h*gk,gh);var by=gy-.012*p.h*gk+gh-2;if(by<G.h){var g=c.createLinearGradient(0,by-gh*.55,0,by);g.addColorStop(0,l.clear);g.addColorStop(1,l.below);c.fillStyle=g;c.fillRect(0,by-gh*.55,G.w,gh*.55+1);c.fillStyle=l.below;c.fillRect(0,by,G.w,G.h-by+30);}c.globalAlpha=1;}
function obst(G,c,o){var d=OB[o.t];if(o.gone)return;if(d.hang){var s=Math.sin(G.t*1.7+o.off)*.025,y=-d.hang+6;c.strokeStyle='#5b4327';c.lineWidth=4;c.beginPath();[-.3,.3].forEach(function(u){c.moveTo(o.x+u*o.w,y-46);c.lineTo(o.x+u*o.w-s*400,-1500);});c.stroke();c.strokeStyle='rgba(214,180,120,.55)';c.lineWidth=1.3;c.stroke();G.sprite(c,'props','branch',o.x,y,{h:d.h,rot:s});return;}
 if(d.air){var by=o.y+Math.sin(G.t*5+o.off)*22;c.fillStyle='rgba(0,0,0,.18)';c.beginPath();c.ellipse(o.x,2,20,5,0,0,7);c.fill();G.sprite(c,'props','bee',o.x,by+26,{h:d.h*(1+Math.sin(G.t*60)*.03),flip:true,rot:Math.sin(G.t*7+o.off)*.12});return;}
 shadow(c,o.x,(o.w||90)*.5);if(o.t==='goose'){var gt=G.t*11+o.off;G.sprite(c,'goose','g',o.x,6-Math.abs(Math.sin(gt))*9,{h:d.h*(1+Math.sin(gt*2)*.03),rot:Math.sin(gt)*.06});return;}var q=o.sq||0;G.sprite(c,'props',o.t,o.x,5,{h:d.h,sx:1+q*.22,sy:1-q*.3});}
function shadow(c,x,w){c.fillStyle='rgba(20,12,4,.26)';c.beginPath();c.ellipse(x,3,w,7,0,0,7);c.fill();}
var SEAT=[[-26,-88,-.4],[2,-98,.1],[26,-88,.5],[-12,-112,0],[14,-114,.3]];
function hog(G,c){var y=S.y,ball=S.roll>0||S.spin>0;shadow(c,S.x,G.clamp(46+y*.1,16,46));if(S.inv>0&&!S.dead&&Math.sin(G.t*34)>.35)return;
 c.save();c.translate(S.x,y);var sq=G.clamp(S.sq,-.34,.34);
 if(S.dead){c.translate(0,-40);c.rotate(S.y<0?S.ang:-.12);G.sprite(c,'hog','hurt',0,44,{h:HOGH*1.04});c.restore();return;}
 if(ball){c.translate(0,-39*(1+sq*.5));c.scale(1-sq*.5,1+sq*.5);c.save();c.rotate(S.ang);G.sprite(c,'hog','ball',0,41,{h:82});c.restore();c.restore();return;}
 var f,rot=0,bob=0;if(S.air){f=S.vy<60?'jump':'fall';rot=S.vy<60?G.clamp((S.vy+300)/2600,-.16,.2):G.clamp(S.vy/6500,0,.2);}else{var u=S.ph%1;f='run'+(1+Math.floor(u*4));bob=-Math.abs(Math.sin(u*Math.PI))*5;rot=Math.sin(u*Math.PI*2)*.035;}
 c.scale(1-sq*.75,1+sq);c.translate(0,bob);c.rotate(rot);var n=Math.min(5,S.carry),fl=LAND[S.land].fruits;for(var i=n-1;i>=0;i--){var p=SEAT[i],jy=S.air?G.clamp(-S.vy*.006,-5,5):Math.sin(S.ph*12.6+i)*1.6;G.sprite(c,'props',fl[i%fl.length],p[0]-(f==='jump'?6:0),p[1]+16+jy+(f==='jump'?-8:0),{h:i>2?30:33,rot:p[2]});}
 G.sprite(c,'hog',f,0,5,{h:G.frames.hog[f][3]*HOGH/G.frames.hog.run1[3]});c.restore();}
function gate(G,c,x,front){var h=330,k=h/G.frames.props.gate[3];if(!front){shadow(c,x-95,40);shadow(c,x+95,40);G.sprite(c,'props','gate',x,8,{h:h});}else{shadow(c,x+235,52);G.sprite(c,'props','basket',x+235,8,{h:104});}}
function prep(G,l){var im=G.img[l.key];pre[l.key]={h:im.height,bg:strip(im,0,l.gy+.02),gr:strip(im,l.gy-.012,1,Math.round(.009*im.height))};var r=parseInt(l.below.slice(1,3),16),g=parseInt(l.below.slice(3,5),16),b=parseInt(l.below.slice(5),16);l.clear='rgba('+r+','+g+','+b+',0)';}
Arc.game({key:'hedgehog',title:'קיפוד בדרך',line:'קופצים, מתגלגלים, ומביאים כמה שיותר פרי אל השער.',fit:[560,720],
panel:'top',fog:true,eye:function(G){return[hogX(G)+G.w*.12,ground(G)-90];},road:[['dist',120,950,'','לרוץ # מטר','fruit',6,45,'פרי אחד','# פירות'],['fruit',8,55,'','לאסוף # פירות','near',2,6,'מעבר צמוד אחד','# מעברים צמודים'],['smash',1,6,'לשבור עציץ אחד','לשבור # עציצים','fruit',8,40,'פרי אחד','# פירות'],['shroom',1,6,'לקפוץ על פטרייה','לקפוץ על # פטריות','dist',200,800,'','# מטר'],['near',1,7,'לעבור מכשול אחד ממש צמוד','לעבור # מכשולים ממש צמוד','fruit',8,40,'פרי אחד','# פירות']],goals:[['gate',1,'להגיע אל השער הראשון'],['fruit',25,'לאסוף 25 פירות'],['smash',3,'לשבור 3 עציצים בגלגול'],['bank',45,'להביא 45 פירות אל הסל'],['shroom',3,'לקפוץ על 3 פטריות'],['dist',700,'לרוץ 700 מטר'],['gate',2,'להגיע אל היער'],['near',5,'לעבור 5 מכשולים ממש צמוד'],['score',2500,'לצבור 2,500 נקודות']],
images:{hog:A.hog,props:A.props,goose:{src:'arq_goose.webp',frames:{g:[0,0,321,260]}},garden:'arc_garden.webp'},later:{orchard:'arc_orchard.webp',forest:'arc_forest.webp'},loaded:function(G,k){LAND.forEach(function(l){if(l.key===k)prep(G,l);});},
music:{bpm:104,root:196,lead:[0,null,4,null,7,null,4,null,9,null,7,null,4,null,2,null,0,null,4,null,7,null,12,null,11,null,7,null,4,null,null,null],bass:[0,null,null,null,-5,null,null,null,-3,null,null,null,-7,null,null,null]},
init:function(G){prep(G,LAND[0]);pre.fg=[soft(G,'lavender',1),soft(G,'bramble',1)];},
start:function(G){reset(G);G.cam.x=-hogX(G);G.cam.y=-ground(G);if(G.state==='ready'){S.carry=5;}},
resize:function(G){G.cam.y=-ground(G);},
idle:function(G,dt){G.t+=dt;S.x+=220*dt;S.ph+=dt*1.25;G.cam.x=S.x-hogX(G);G.cam.y=-ground(G);},
update:step,
draw:function(G,c){c.imageSmoothingQuality=G.scale<1?'high':'medium';
 if(S.fade<1&&S.prev>=0){back(G,c,S.prev,1);back(G,c,S.land,S.fade);}else back(G,c,S.land,1);
 var gx=S.gate,old=S.gateX;G.world(c,function(){if(S.x+G.w>gx)gate(G,c,gx);if(old&&old>S.x-G.w)gate(G,c,old);
  S.obs.forEach(function(o){if(o.x<G.cam.x+G.w+300&&o.x>G.cam.x-300)obst(G,c,o);});});
 var t=LAND[S.land].tint,pt=S.prev>=0&&LAND[S.prev].tint;if(t||(pt&&S.fade<1)){c.globalAlpha=t?S.fade:1-S.fade;c.fillStyle=t||pt;c.fillRect(-20,-20,G.w+40,G.h+40);c.globalAlpha=1;}
 G.world(c,function(){S.fru.forEach(function(f){if(f.x>G.cam.x+G.w+60)return;var y=f.y+Math.sin(G.t*4+f.b)*5,h=f.k?58:42;if(f.k){c.fillStyle='rgba(255,214,120,.22)';c.beginPath();c.arc(f.x,y,42+Math.sin(G.t*6)*4,0,7);c.fill();}G.sprite(c,'props',f.k?'pomegranate':LAND[S.land].fruits[Math.floor(f.b*3)%3],f.x,y+h/2,{h:h,rot:Math.sin(G.t*2.4+f.b)*.12});});
  L.forEach(function(q){c.save();c.translate(q.x,q.y);c.rotate(q.r);G.sprite(c,'props',q.k,0,(q.h||36)/2,{h:q.h||36,alpha:Math.min(1,(1.5-q.t)*3)});c.restore();});
  hog(G,c);if(S.x+G.w>gx)gate(G,c,gx,1);if(old&&old>S.x-G.w)gate(G,c,old,1);
  (S.send||[]).forEach(function(q){var u=q.t,x=G.lerp(S.x,S.gateX+235,u),y=G.lerp(S.y-90,-70,u)-Math.sin(u*Math.PI)*170;G.sprite(c,'props',q.k,x,y+16,{h:34,rot:u*7});});});
 var fl=LAND[S.land].fly;S.fly.forEach(function(p,i){var px=((p.x*G.w*1.3+G.t*20*p.s-S.x*.5*p.s)%(G.w*1.3)+G.w*1.3)%(G.w*1.3)-G.w*.15,py=(p.y*G.h*.75+(S.land===2?Math.sin(G.t*p.s+p.r)*30:G.t*34*p.s))%(G.h*.76);c.fillStyle=fl[i%fl.length];if(S.land===2){c.globalAlpha=.25+.6*Math.abs(Math.sin(G.t*1.6*p.s+p.r));c.beginPath();c.arc(px,py,2.6*p.s+1,0,7);c.fill();c.globalAlpha*=.25;c.beginPath();c.arc(px,py,9*p.s,0,7);c.fill();}else{c.globalAlpha=.75;c.save();c.translate(px,py);c.rotate(G.t*1.5*p.s+p.r);c.beginPath();c.ellipse(0,0,6*p.s+2,(3*p.s+1)*Math.abs(Math.cos(G.t*2+p.r))+1,0,0,7);c.fill();c.restore();}});c.globalAlpha=1;
 var st=1500,x0=S.x*1.5,b=Math.floor(x0/st)-1;for(;b*st-x0<G.w+400;b++){var im=pre.fg[S.land===2?1:0],h=G.h>900?300:230,w=h*im.width/im.height,r=Math.abs(Math.sin(b*37.3));c.globalAlpha=.93;c.drawImage(im,b*st-x0+r*600,G.h-h*(.42+r*.12),w,h);}c.globalAlpha=1;
 if(S.v>600&&!G.calm&&G.state==='play'){c.strokeStyle='rgba(255,255,255,'+Math.min(.3,(S.v-600)/600)+')';c.lineWidth=2;c.beginPath();for(var i=0;i<7;i++){var yy=(i*173+Math.floor(G.t*9+i)*97)%(ground(G)*.9),xx=G.w-((G.t*2600+i*431)%(G.w+400));c.moveTo(xx,yy);c.lineTo(xx+150,yy);}c.stroke();}
 if(G.state==='play'&&G.t<9){var a=Math.min(1,(9-G.t)/1.5)*Math.min(1,G.t*2),yb=G.h-(G.h>900?92:44);c.globalAlpha=a;hint(G,c,G.w*.25,yb,'גלגול');hint(G,c,G.w*.72,yb,'קפיצה');c.globalAlpha=1;}},
down:function(G,p){if(p.x<G.w*.42)roll(G);else{p.id!==undefined&&(S.pid=p.id);jump(G);}},
move:function(G,p){if(p.down&&p.dy>70&&p.id===S.pid&&!S.rollHeld){S.held=false;roll(G);}},
blur:function(){S.held=S.rollHeld=false;S.rt=0;},
up:function(G){S.held=false;S.rollHeld=false;S.rt=0;S.pid=null;},
keys:function(G,k,d){if(k==='space'||k==='up'||k==='w'){if(d)jump(G);else S.held=false;return true;}if(k==='down'||k==='s'){if(d)roll(G);else{S.rollHeld=false;S.rt=0;}return true;}}});
function hint(G,c,x,y,t){c.fillStyle='rgba(12,13,18,.68)';c.fillRect(x-74,y-27,148,54);c.strokeStyle='rgba(255,255,255,.4)';c.lineWidth=1.5;c.strokeRect(x-74,y-27,148,54);G.text(c,t,x,y+1,{size:27,weight:700});}
})();
