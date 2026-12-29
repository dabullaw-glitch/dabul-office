// the land map and the five places in it. the animals that are around now are seen standing in the picture
(function(){
var C=window.CR,s=C.s,W=window.KW,cx=G.cx,M=W.scene('wo_map.jpg',1920,1088),PT={valley:[800,690],coast:[250,640],grove:[400,320],desert:[1500,560],cliffs:[1290,250],lake:[1500,940],camp:[1130,800]},at='camp',me={x:1130,y:800,h:0},mv=0;
var P={id:'map',S:M};W.map=P;
W.toMap=function(){return G.go(P,{title:'המפה',sub:C.now().pn+', '+C.now().sn});};
P.ready=function(){return G.load(['wo_map.jpg',W.sp(W.lead())+'.webp']);};
P.size=function(){(W.LB||[]).forEach(function(q){q.w=q.h=0;});};
P.enter=function(){W.noq=false;M.cx=me.x;M.cy=me.y;mv=0;W.hud();marks();};
P.opened=function(){W.check();};P.leave=function(){W.labels([]);W.shut(1);};
function near(h){return C.A.filter(function(a){return a.hab.indexOf(h)>=0;});}
function marks(){W.labels(C.HAB.map(function(h){var A=near(h.id),n=A.filter(function(a){return s.own[a.id];}).length,o=C.open(h),p=PT[h.id];return{x:p[0],y:p[1]-(h.id==='lake'?130:20),n:el('button',{type:'button',class:'w-pl'+(o?'':' lock'),onclick:function(){go(h);}},[el('b',{text:h.name}),el('small',{text:o?W.rareAt()===h.id?'אורח נדיר כאן השבוע':n===A.length?'כולם חברים שלכם':n+' מתוך '+A.length+' חברים':h.how})])};}).concat([{x:PT.camp[0],y:PT.camp[1]-105,n:el('button',{type:'button',class:'w-pl city',onclick:function(){home();}},[el('b',{text:'המחנה'})])}]));}
function run(k,f){if(mv)return;mv=1;var q=PT[k],x=me.x,y=me.y,d=Math.hypot(q[0]-x,q[1]-y);me.fl=q[0]<x;G.snd('swing');M.look((q[0]+M.cx)/2,(q[1]+M.cy)/2,1,700);G.tw(G.calm?80:Math.min(1300,260+d*1.1),function(e,l){me.x=x+(q[0]-x)*e;me.y=y+(q[1]-y)*e;me.h=Math.abs(Math.sin(l*d/60))*16;},G.E.io).then(function(){me.h=0;at=k;f();});}
function home(){run('camp',W.toCamp);}
function go(h){if(!C.open(h)){G.snd('tick');T(h.name+': '+h.how);return;}run(h.id,function(){W.toHab(h.id);});}W.goHab=function(h){var H=C.HAB.filter(function(x){return x.id===h;})[0];if(!C.open(H))return W.toMap();if(document.body.dataset.place==='map')go(H);else W.toHab(h);};
P.draw=function(dt){M.glide(dt);M.back();var ph=C.phc&&G.t-C.pht<5?C.phc:(C.pht=G.t,C.phc=C.now().ph),k=M.k();if(ph!=='day')W.light(ph,{soft:1});
C.HAB.forEach(function(h,j){var p=M.p(PT[h.id][0],PT[h.id][1]);if(C.open(h)){G.glow(p[0],p[1],(60+Math.sin(G.t*2+j)*6)*k,'255,220,140',.5);return;}for(var i=0;i<9;i++){var a=i*.7+G.t*.04*(i%2?1:-1),r=(130+i*13)*k,x=p[0]+Math.cos(a+j)*r*.9,y=p[1]+Math.sin(a*1.3+j)*r*.42;var g=cx.createRadialGradient(x,y,0,x,y,130*k);g.addColorStop(0,'rgba(226,230,236,.42)');g.addColorStop(1,'rgba(226,230,236,0)');cx.fillStyle=g;cx.fillRect(x-130*k,y-130*k,260*k,260*k);}});
var l=W.lead(),o=s.own[l];if(o){var p=M.p(me.x,me.y),z=.34*k*W.SZ[l]/.8,q=Math.max(z,.17);G.shadow(p[0],p[1]+26*k,60*k,.5);W.beast(l,o.st,'idle',p[0],p[1]+26*k-me.h*k,q,{flip:me.fl,big:1.3});}
if(ph==='night')G.weather('fire',dt,14);W.place(M);};
P.drag=function(x,y){M.drag(x,y);M.hold=1;};P.up=function(){M.hold=0;};
P.zoom=function(k,x,y){var q=M.q(x,y);M.z=Math.max(1,Math.min(2.4,M.z*k));var r=M.q(x,y);M.cx+=q[0]-r[0];M.cy+=q[1]-r[1];M.fit();};
P.tap=function(x,y){if(W.cur){W.shut();return;}var b=null,bd=80;for(var k in PT){var p=M.p(PT[k][0],PT[k][1]),d=Math.hypot(p[0]-x,p[1]-y);if(d<bd){bd=d;b=k;}}if(b==='camp')home();else if(b)go(C.HAB.filter(function(h){return h.id===b;})[0]);};
W.setAt=function(k){at=k;me.x=PT[k][0];me.y=PT[k][1];};
// ---- a place
var SP={valley:[[25,74],[45,68],[68,78],[86,70],[56,60]],coast:[[30,70],[55,64],[78,80],[42,82],[42,36,1]],grove:[[27,80],[48,68],[70,74],[57,82],[84,56,1]],desert:[[25,74],[42,66],[62,80],[86,72],[74,57,1]],cliffs:[[30,76],[48,70],[66,80],[84,74],[20,43,1]],lake:[[30,75],[49,68],[67,80],[87,72],[13.500,56,1]]};
var Q=null,V={},H={id:'hab'},IT=[],AN=[];W.hab=H;W.bg=function(h){return h==='valley'?'wo_valley.jpg':C.HAB.filter(function(x){return x.id===h;})[0].pic;};
W.toHab=function(h){Q=C.HAB.filter(function(x){return x.id===h;})[0];s.hab=h;W.setAt(h);H.S=V[h]=V[h]||W.scene(W.bg(h),1680,952);var t=C.now();return G.go(H,{title:Q.name,sub:t.pn+', '+t.sn});};
function weigh(a,t,cave){return C.chance(a,t,cave)*(s.own[a.id]?1:2.4);}
function choose(L){var t=L.reduce(function(p,x){return p+x[1];},0),r=Math.random()*t;for(var i=0;i<L.length;i++){r-=L[i][1];if(r<=0)return L[i][0];}return L.length?L[L.length-1][0]:null;}
// who is around: four animals by the hour and the season, one more hides in the cave by day
function fill(){var t=C.now(),x=s.tr[Q.id];if(!x||x.ph!==t.ph)x=s.tr[Q.id]={ph:t.ph,l:[]};x.l=x.l.filter(function(o){return!W.away(o.id);});var used=x.l.map(function(o){return o.id;}),free=[0,1,2,3].filter(function(i){return!x.l.some(function(o){return o.p===i;});});
function put(p,cave,only){var L=C.A.filter(function(a){return a.hab.indexOf(Q.id)>=0&&used.indexOf(a.id)<0&&!W.away(a.id)&&(!(only||C.count()<3)||!s.own[a.id]);}).map(function(a){return[a.id,weigh(a,t,cave)];}).filter(function(q){return q[1]>.02;}),id=choose(L);if(id===null)return false;used.push(id);x.l.push({p:p,id:id});return true;}
if(t.ph!=='night'&&!x.l.some(function(o){return o.p===4;}))put(4,true);var fresh=x.l.some(function(o){return!s.own[o.id];});while(x.l.length<4&&free.length){var p=free.splice(Math.floor(Math.random()*free.length),1)[0];if(!put(p,false,!fresh)&&!put(p,false))break;fresh=true;}C.save();return x;}
// food on the ground grows back after a quarter of an hour
function ground(){var g=s.gr[Q.id],now=Date.now();if(!g||now-g.t>9e5)g=s.gr[Q.id]={t:now,l:W.pickFood(Q.id,3).map(function(f,i){return[f,12+i*30+Math.random()*14,73+Math.random()*8];}).concat([['pod',30+Math.random()*50,72+Math.random()*8]])};IT=g.l;}
H.ready=function(){fill();ground();var l=[W.bg(Q.id),'wo_things.webp'];s.tr[Q.id].l.forEach(function(o){l.push(W.sp(o.id)+'.webp');});if(W.rareAt()===Q.id)l.push(W.sp(W.rareId())+'.webp');IT.forEach(function(i){if(i[0]!=='pod')l.push('cf_'+C.FOOD[i[0]][1]+'.webp');});return G.load(l);};
H.size=P.size;
H.enter=function(){W.noq=false;var S=H.S;S.z=1;S.lift=0;S.cx=840;S.cy=520;AN=s.tr[Q.id].l.map(function(o){var q=SP[Q.id][o.p];return{o:o,x:q[0]*16.8,y:q[1]*9.52,cave:q[2],t:Math.random()*6,fl:Math.random()<.5,ph:Math.random()*9};});if(W.rareAt()===Q.id)AN.push({rare:1,o:{id:W.rareId(),p:9},x:195,y:830,t:3,fl:false,ph:1});W.hud();names();if(G.up){var f=AN.filter(function(a){return a.rare&&!W.rareMet();})[0]||AN.filter(function(a){return!s.own[a.o.id];})[0]||AN[0];if(f)S.cx=f.x;}S.fit();};
H.opened=function(){if(!s.j.hab){s.j.hab=1;C.save();T('נוגעים בחיה כדי להתקרב אליה');}W.check();};
H.leave=function(){W.labels([]);W.shut(1);};
function names(){W.labels(AN.map(function(a){var A=C.an(a.o.id),own=s.own[a.o.id];return{x:a.x,y:a.y-(a.cave?96:hh(a)),n:el('button',{type:'button',class:'wo-nm'+(a.rare?' new rare':own?'':' new'),'data-id':a.o.id,onclick:function(){meet(a);}},[el('b',{text:a.rare?s.gu[a.o.id]?A.name:'אורח נדיר':own?A.name:A.trace}),el('small',{text:a.rare?W.rareMet()?'נפגשתם השבוע':'רק עד שבת':own?C.g(a.o.id,'חבר שלכם','חברה שלכם'):s.seen[a.o.id]?'פגשתם פעם':'מי זה?'})])};}));}
function kk(a){return(a.cave?.26:.34+(a.y/952-.6)*.5)*W.SZ[a.o.id]*1.38;}
function st(a){if(a.rare)return 1;var o=s.own[a.o.id];return o?o.st:0;}
function hh(a){return W.half(a.o.id,st(a),kk(a),1.35)[1]+14;}
function meet(a){if(W.cur)W.shut(1);G.snd('tick');if(a.rare&&W.rareMet())return W.rareCard(a.o.id);W.meet(a.o.id,Q.id,function(r){if(r!=='closed'){s.tr[Q.id].l=s.tr[Q.id].l.filter(function(x){return x!==a.o;});C.save();}W.toHab(Q.id);});}
H.draw=function(dt){var S=H.S,k=S.k();S.glide(dt);S.back();var t=s.tr[Q.id].ph;if(t!=='day')W.light(t);
IT.forEach(function(i){var p=S.p(i[1]*16.8,i[2]*9.52),z=k*46,b=Math.sin(G.t*2+i[1])*3;G.glow(p[0],p[1],z*1.5,'255,226,150',.55);if(i[0]==='pod')W.thing('carob',p[0],p[1]+z*.5+b,k*.3);else{var im=G.img('cf_'+C.FOOD[i[0]][1]+'.webp');if(im.ok)cx.drawImage(im,p[0]-z*.75,p[1]-z*.75+b,z*1.5,z*1.5);}});
AN.slice().sort(function(a,b){return a.y-b.y;}).forEach(function(a){a.t-=dt;if(a.t<0){a.t=2+Math.random()*6;a.fl=!a.fl;}var p=S.p(a.x,a.y),z=kk(a)*k,own=s.own[a.o.id];if(!own)G.glow(p[0],p[1]-(a.rare?90:40)*k,(a.rare?290:150)*k*(1+.08*Math.sin(G.t*3+a.ph)),'255,230,160',a.rare?.6:.42);if(a.rare&&!G.calm&&Math.random()<.12)G.spark(p[0]+(Math.random()-.5)*180*k,p[1]-Math.random()*150*k,1,['#FFE9A8','#FFD27A'],{v:14,up:30,g:-20,life:1.4,s:2.4,add:1});if(!a.cave)G.shadow(p[0],p[1],W.half(a.o.id,st(a),z,1.35)[0]*.5,.45);W.beast(a.o.id,st(a),'idle',p[0],p[1],z,{flip:a.fl,big:1.35,sy:1+Math.sin(G.t*2.2+a.ph)*.016,look:a.cave?'dark':undefined});});
var se=C.sea||(C.sea=C.now().se);if(t==='night')G.weather('fire',dt,18);else if(Q.id==='desert')G.weather('sand',dt,22);else if(Q.id!=='coast')G.weather(se==='spring'?'petal':'leaf',dt,10);W.place(S);};
H.drag=function(x,y){H.S.drag(x,y);H.S.hold=1;};H.up=function(){H.S.hold=0;};
H.tap=function(x,y){if(W.cur){W.shut();return;}var S=H.S,k=S.k();for(var i=0;i<IT.length;i++){var p=S.p(IT[i][1]*16.8,IT[i][2]*9.52);if(Math.hypot(p[0]-x,p[1]-y)<Math.max(30,50*k)){var f=IT.splice(i,1)[0][0];if(f==='pod'){s.car+=5;W.pop(p[0],p[1]-20,'+5 חרובים');}else{W.addFood(f,1);W.pop(p[0],p[1]-20,W.foodName(f));}s.j.pick=(s.j.pick||0)+1;C.save();G.snd('coin');G.spark(p[0],p[1],16,['#FFD27A','#fff'],{v:200,add:1});W.hud();W.check();return;}}
var b=null,bd=1e9;AN.forEach(function(a){var p=S.p(a.x,a.y),h=W.half(a.o.id,st(a),kk(a)*k,1.35),d=Math.hypot(p[0]-x,p[1]-h[1]*.5-y);if(d<Math.max(40,h[0]*.6)&&d<bd){bd=d;b=a;}});if(b)meet(b);};
H.AN=function(){return AN;};H.IT=function(){return IT;};
})();
