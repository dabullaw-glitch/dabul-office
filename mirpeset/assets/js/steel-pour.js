// pouring steel by hand: hold to tilt the ladle, let go when the metal reaches the golden line. three moulds in every heat
// PourView(root, {done:fn}) .open() .close()
(function(){
var calm=matchMedia('(prefers-reduced-motion: reduce)').matches,R=Math.random,TAU=6.2832;
window.PourView=function(root,o){
var cv=$('canvas',root),g=cv.getContext('2d'),hold=$('#hold',root),say=$('#psay',root),dots=$('#pdots',root),SP=Scene.SP,W=0,H=0,D=1,I={},on=false,T=0,last=0;
function im(n){var i=new Image();i.decoding='async';i.src=BASE+'img/'+n;return i;}function ok(i){return i&&i.complete&&i.naturalWidth;}
var m={},th=0,press=false,mode='rest',tm=0,res=[],ps=[],shake=0,flash=0,flow=0,big=null,old=[];
function size(){W=cv.clientWidth;H=cv.clientHeight;if(!W)return;D=Math.min(devicePixelRatio||1,W<800?2:1.5);cv.width=W*D;cv.height=H*D;}
function geo(){var r=Math.max(W/1920,H/1088),bx=(W-1920*r)*.5,by=(H-1088*r)*.8,ms=Math.min(H*.33,W*.56)/472,ry=Math.min(by+946*r,H-(W<800?118:128));if(ry!==by+946*r)by=ry-946*r;var y=ry-472*ms;return{r:r,bx:bx,by:Math.min(0,by),ms:ms,cx:W*.5,ry:ry,my:y,wx:90*ms,wy:84*ms,ww:292*ms,wh:330*ms,ls:ms*1.02,py:Math.max(H*.2,y-236*ms)};}
function next(){m=S.mold();if(!m){mode='rest';tm=0;return;}m.level=0;m.x=1;mode='in';tm=0;th=0;}
function status(){var l=S.s.left||0;dots.textContent='';for(var i=0;i<3;i++)dots.append(el('i',{class:res[i]===undefined?'':res[i]===2?'best':res[i]===1?'ok':'no'}));if(mode==='rest'){var w=(S.s.heat-S.now())/1000;U.set(hold,w>0&&!l?'הכבשן מתחמם, '+Math.ceil(w):'עוד יציקה');U.dis(hold,w>0&&!l);}else{U.set(hold,'להחזיק כדי לצקת');U.dis(hold,false);}}
function down(){if(!on)return;if(mode==='rest'){if(S.ready()){res=[];say.textContent='';next();}return;}if(mode==='aim'){press=true;mode='pour';U.hum(true);}}
function up(){if(!press)return;press=false;}
function judge(){var x=S.pour(m.level);if(!x)return;var g0=geo();mode='judge';tm=0;U.hum(false);res.push(x.r);var c=[g0.cx,g0.my+g0.wy+g0.wh*(1-Math.min(1,m.level))];
big={t:x.r===2?'מדויק!':x.r===1?'טוב':m.level>1?'גלש':m.level>x.b?'יותר מדי':'חסר',n:x.n?'+'+x.n:'',a:0,c:x.r===2?'#FFE3A8':x.r===1?'#FFB765':'#B9C4CC'};
say.textContent=(x.r===2?'יציקה מדויקת'+(S.s.streak>1?', רצף '+S.s.streak:''):x.r===1?'יציקה טובה':m.level>x.b?'הפלדה עברה את הקו':'הפלדה לא הגיעה לקו')+(x.n?'. '+x.n+' פלדה':'')+(x.full?'. המחסן מלא':'');
U.snd(x.r===2?'best':x.r?'pour':'miss');if(x.r===2){flash=1;for(var i=0;i<70;i++)sp(c[0],c[1],1.5);for(i=0;i<9;i++)st(c[0]+(R()-.5)*g0.ww,g0.my);if(navigator.vibrate)navigator.vibrate(25);}else if(m.level>1){shake=10;for(i=0;i<60;i++)sp(g0.cx+(R()<.5?-1:1)*g0.ww*.7,g0.my+8,1.1);}
status();if(o.done)o.done(x);}
function sp(x,y,p){if(calm&&R()<.8)return;var a=-Math.PI*R(),v=(70+R()*330)*p;ps.push({k:0,x:x,y:y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,l:.35+R()*.7,a:0,z:2+R()*4});}
function st(x,y){if(!calm)ps.push({k:1,x:x,y:y,vx:(R()-.5)*30,vy:-60-R()*60,l:1.2+R(),a:0,z:18+R()*24});}
function mould(G,x,lv,cool){var s=G.ms,l=x-236*s,y=G.my;g.fillStyle='#080605';g.fillRect(l+G.wx-3,y+40*s,G.ww+6,G.wh+46*s);
if(lv>0){var h=G.wh*Math.min(1.03,lv),top=y+G.wy+G.wh-h,q=g.createLinearGradient(0,top,0,top+h),c=1-cool*.75;q.addColorStop(0,'rgb(255,'+Math.round(236*c)+','+Math.round(168*c*c)+')');q.addColorStop(.25,'rgb('+Math.round(255-60*cool)+','+Math.round(160*c)+','+Math.round(52*c)+')');q.addColorStop(1,'rgb('+Math.round(214-110*cool)+','+Math.round(82*c)+',18)');g.fillStyle=q;g.beginPath();g.moveTo(l+G.wx-2,top+h+4);for(var i=0;i<=12;i++)g.lineTo(l+G.wx-2+(G.ww+4)*i/12,top+(calm?0:Math.sin(T*9+i*1.4)*2.4*Math.min(1,flow*2+.15)*(1-cool)));g.lineTo(l+G.wx+G.ww+2,top+h+4);g.fill();
g.globalCompositeOperation='lighter';g.globalAlpha=(1-cool)*.85;g.drawImage(SP.warm,x-G.ww*1.25,top-G.wh*.7,G.ww*2.5,G.wh*1.5);g.globalAlpha=1;g.globalCompositeOperation='source-over';}
if(ok(I.mould)){g.drawImage(I.mould,l,y,472*s,472*s);if(lv>0){g.globalCompositeOperation='lighter';g.globalAlpha=(1-cool)*.32*Math.min(1,lv+.2);g.drawImage(I.mould,l,y,472*s,472*s);g.globalCompositeOperation='source-over';g.globalAlpha=1;}}
}
function ladle(G){var s=G.ls,vx=-324*s,vy=-116*s,ct=Math.cos(th),sn=Math.sin(th),lx=vx*ct+vy*sn,ly=-vx*sn+vy*ct,px=G.cx-lx,py=G.py+116*s-ly*.35+(calm?0:Math.sin(T*1.3)*3);
g.strokeStyle='#2a221d';g.lineWidth=7*s*2;var top=G.by+214*G.r;g.setLineDash([16*s,7*s]);g.beginPath();g.moveTo(px,Math.min(top,py-300*s));g.lineTo(px,py-250*s);g.stroke();g.setLineDash([]);
g.save();g.translate(px,py);g.rotate(-th);if(ok(I.ladle)){g.drawImage(I.ladle,-329*s,-188*s,545*s,390*s);g.globalCompositeOperation='lighter';g.globalAlpha=.35+.12*Math.sin(T*6);g.drawImage(SP.warm,-330*s,-300*s,560*s,250*s);g.globalCompositeOperation='source-over';g.globalAlpha=1;}g.restore();
if(ok(I.yoke)){g.drawImage(I.yoke,180,0,152,250,px-62*s,py-330*s,124*s,204*s);g.drawImage(I.yoke,0,250,64,259,px-28*s,py-190*s,56*s,226*s);}
return[px+lx,py+ly];}
function frame(t){if(!on)return;requestAnimationFrame(frame);if(document.hidden||!W)return;var dt=Math.min(.04,(t-last)/1000||0);last=t;T+=dt;tm+=dt;var G=geo();
// the hand
var tg=press?.78:0;th+=(tg>th?1:-1)*Math.min(Math.abs(tg-th),dt*(press?2.7:4.6));flow=Math.max(0,Math.min(1,(th-.3)/.36));if(mode==='pour'){m.level+=flow*m.v*dt;U.hum(true,flow,m.level);if(m.level>1.05){press=false;m.level=1.06;judge();}else if(!press&&flow<=0){if(m.level<.07){mode='aim';U.hum(false);}else judge();}}
if(mode==='in'){m.x=Math.max(0,1-tm/.55);if(m.x<=0){mode='aim';status();}}
if(mode==='judge'&&tm>(res.length>=3?1.25:.95)){old.push({lv:Math.min(1,m.level),x:0,c:.35});if(S.s.left>0)next();else{mode='rest';m={};var b=res.filter(function(r){return r===2;}).length;say.textContent=b===3?'שלוש מתוך שלוש. מלאכת מחשבת.':b?b+' מדויקות מתוך 3.':'בפעם הבאה: לעזוב רגע לפני הקו.';}status();}
if(mode==='rest')status();
shake=Math.max(0,shake-dt*26);flash=Math.max(0,flash-dt*2.2);g.setTransform(D,0,0,D,(R()-.5)*shake*D,(R()-.5)*shake*D);g.globalAlpha=1;g.globalCompositeOperation='source-over';g.fillStyle='#0a0807';g.fillRect(-20,-20,W+40,H+40);if(ok(I.bg))g.drawImage(I.bg,G.bx,G.by,1920*G.r,1088*G.r);
g.globalCompositeOperation='lighter';var br=.5+.5*Math.sin(T*1.6);g.globalAlpha=.35+.2*br;var fx=G.bx+312*G.r,fy=G.by+690*G.r,fr=330*G.r;g.drawImage(SP.warm,fx-fr,fy-fr,fr*2,fr*2);g.globalCompositeOperation='source-over';g.globalAlpha=1;if(!calm&&R()<dt*14)ps.push({k:0,x:fx+(R()-.5)*120*G.r,y:fy,vx:20+R()*50,vy:-60-R()*70,l:2.2,a:0,z:1.6+R()*2,f:1});
// rail in front of nothing: moulds that are done roll away to cool
old=old.filter(function(q){q.x+=dt*(q.x<.2?.5:.75);q.c=Math.min(1,q.c+dt*.4);var x=G.cx-q.x*(W*.5+300*G.ms);if(q.x>1.2)return false;mould(G,x,q.lv,q.c);return true;});
if(mode!=='rest'){var x=G.cx+m.x*(W*.5+300*G.ms);mould(G,x,m.level||0,0);}
var lip=ladle(G);
if(flow>0&&mode!=='rest'&&mode!=='in'){var lv=Math.min(1,m.level),ty=G.my+G.wy+G.wh*(1-lv),w=(5+13*flow)*G.ms*1.9,cx=G.cx;g.save();g.beginPath();g.rect(0,0,W,G.my+44*G.ms);g.rect(cx-G.ww/2,G.my+G.wy,G.ww,G.wh);g.clip();[['rgba(255,120,30,.5)',2.5],['#FF9A35',1.5],['#FFF0C4',.8]].forEach(function(c){g.strokeStyle=c[0];g.lineWidth=w*c[1];g.lineCap='round';g.beginPath();g.moveTo(lip[0],lip[1]);g.quadraticCurveTo(lip[0]-10*G.ms,lip[1]+20*G.ms,cx+(calm?0:Math.sin(T*22)*1.6),ty);g.stroke();});g.restore();
g.globalCompositeOperation='lighter';g.globalAlpha=.75*flow;var z=150*G.ms;g.drawImage(SP.hot,cx-z,ty-z,z*2,z*2);g.globalAlpha=.42*flow;g.drawImage(SP.warm,cx-H*.6,G.ry-H*.72,H*1.2,H*1.1);g.globalCompositeOperation='source-over';g.globalAlpha=1;for(var i=0;i<(calm?0:4);i++)if(R()<flow)sp(cx+(R()-.5)*w*2,R()<.45?G.my+30*G.ms:ty,.55+flow*.35);if(R()<.2)st(cx+(R()-.5)*60*G.ms,G.my);}
if(mode==='aim'||mode==='pour'||mode==='judge')band(G); // the line stays on top of the metal
if(flash>0){g.globalCompositeOperation='lighter';g.globalAlpha=flash*.5;g.drawImage(SP.warm,G.cx-H*.8,G.ry-H,H*1.6,H*1.4);g.globalCompositeOperation='source-over';g.globalAlpha=1;}
for(i=ps.length-1;i>=0;i--){var p=ps[i];p.a+=dt;if(p.a>=p.l){ps.splice(i,1);continue;}var k=p.a/p.l;p.x+=p.vx*dt;p.y+=p.vy*dt;if(p.k){var q=p.z*(1+k*2.4);g.globalAlpha=(1-k)*.55;g.drawImage(SP.smoke,p.x-q,p.y-q,q*2,q*2);}else{if(!p.f)p.vy+=620*dt;if(p.y>G.ry+6&&p.vy>0&&!p.f){p.vy*=-.35;p.vx*=.6;p.y=G.ry+6;}g.globalCompositeOperation='lighter';g.globalAlpha=1-k;g.drawImage(SP.hot,p.x-p.z*1.8,p.y-p.z*1.8,p.z*3.6,p.z*3.6);g.globalCompositeOperation='source-over';}}g.globalAlpha=1;if(ps.length>300)ps.splice(0,ps.length-300);
if(big){big.a+=dt;if(big.a>1.2)big=null;else{k=big.a/1.2;var fs=Math.min(64,W*.13)*(k<.14?.5+k*3.6:1);g.globalAlpha=k>.6?1-(k-.6)/.4:1;g.textAlign='center';g.direction='rtl';g.font='900 '+fs+'px "Frank Ruhl Libre",serif';g.lineWidth=7;g.strokeStyle='rgba(10,6,4,.85)';var by=G.my-24-k*26;g.strokeText(big.t,G.cx,by);g.fillStyle=big.c;g.fillText(big.t,G.cx,by);if(big.n){g.font='700 '+fs*.5+'px Heebo,Arial';g.direction='ltr';g.strokeText(big.n,G.cx,by+fs*.6);g.fillText(big.n,G.cx,by+fs*.6);}g.globalAlpha=1;}}}
function band(G){var s=G.ms,x0=G.cx-236*s+G.wx,x1=x0+G.ww,Y=function(v){return G.my+G.wy+G.wh*(1-v);};g.fillStyle='rgba(240,145,47,.3)';g.fillRect(x0,Y(m.b),G.ww,Y(m.a)-Y(m.b));g.fillStyle='rgba(255,236,190,.42)';g.fillRect(x0,Y(m.pb),G.ww,Y(m.pa)-Y(m.pb));g.strokeStyle='#FFE9BE';g.lineWidth=2;g.beginPath();[m.pa,m.pb].forEach(function(v){g.moveTo(x0-20*s,Y(v));g.lineTo(x1+20*s,Y(v));});g.stroke();g.fillStyle='#FFE3A8';var ym=(Y(m.pa)+Y(m.pb))/2;[[x0-22*s,-1],[x1+22*s,1]].forEach(function(p){g.beginPath();g.moveTo(p[0],ym);g.lineTo(p[0]+p[1]*24*s,ym-15*s);g.lineTo(p[0]+p[1]*24*s,ym+15*s);g.fill();});}
hold.addEventListener('pointerdown',function(e){e.preventDefault();hold.focus({preventScroll:true});down();});cv.addEventListener('pointerdown',function(){if(mode!=='rest')down();});addEventListener('pointerup',up);addEventListener('pointercancel',up);hold.addEventListener('contextmenu',function(e){e.preventDefault();});
// keyboard: hold space. enter starts and stops, for whoever cannot hold
hold.addEventListener('keydown',function(e){if(e.repeat)return;if(e.key===' '){e.preventDefault();down();}else if(e.key==='Enter'){e.preventDefault();if(press)up();else down();}});hold.addEventListener('keyup',function(e){if(e.key===' '){e.preventDefault();up();}});
if(window.ResizeObserver)new ResizeObserver(size).observe(cv);Shell.on('pause',up);
return{open:function(){if(on)return;root.hidden=false;I.bg=I.bg||im('s_cast.jpg');I.mould=I.mould||im('s_x_mould.webp');I.ladle=I.ladle||im('s_x_ladle.webp');I.yoke=I.yoke||im('s_x_yoke.webp');on=true;size();res=[];old=[];ps=[];big=null;say.textContent=S.s.n.pour<3?'מחזיקים, הפלדה נשפכת. עוזבים כשהיא מגיעה לקו הזהוב.':'';if(S.ready())next();else mode='rest';status();last=performance.now();requestAnimationFrame(frame);hold.focus({preventScroll:true});},close:function(){on=false;press=false;U.hum(false);root.hidden=true;},isOpen:function(){return on;},dbg:function(){return{mode:mode,m:m,th:th,res:res,flow:flow};}};};
})();
