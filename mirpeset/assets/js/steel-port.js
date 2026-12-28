// the harbour: the player drives the crane over the ship. hold and drag to move, let go to lower the load
(function(){
var A=Stage,R=Math.random,root=$('#v-port'),say=$('.say',root),dots=$('.dots',root),act=$('.act',root),s=function(){return S.s;};
var Z=.66,WL=928,DK=862,sx=760,st='dock',sv=0,tm=0,mode='idle',job=null,cr={x:1500,v:0,th:0,w:0,y:330,key:0},hold=false,hp=0,aim=null,cargo=[],good=store.get('steelgood','steel'),win=null,first=true;
var SL=[390,555,720,885,1050];
function pic(g){return A.im(g==='steel'?'s_x_bars.webp':g==='parts'?'s_x_box.webp':'s_x_crate.webp');}
function bob(){return A.calm?0:Math.sin(A.T*1.05)*4;}function drift(){return sx-760+(A.calm?0:Math.sin(A.T*.6)*7);}
// ---- a shipment
function load(j){if(!S.canShip()||mode!=='idle')return;close();if(st!=='dock'){sx=760;st='dock';}job={g:j.g,n:j.n,deal:j.deal||0,res:[],i:0};cargo=[];var l=[0,1,2,3,4];job.sl=[];while(job.sl.length<4)job.sl.push(l.splice(Math.floor(R()*l.length),1)[0]);job.sl.sort(function(a,b){return b-a;});root.classList.add('work');say.textContent=s().n.ship<2?'מחזיקים ומושכים כדי להזיז את המנוף. עוזבים, והמטען יורד. חכו שהנדנוד יירגע.':'';next();act.focus({preventScroll:true});}
function next(){mode='lift';tm=0;cr.y=700;cr.x=Math.max(cr.x,1460);cr.v=0;cr.th=0;cr.w=0;aim=null;hold=false;paint();U.snd('cmd');}
function paint(){dots.textContent='';if(job)for(var i=0;i<4;i++)dots.append(el('i',{class:job.res[i]===undefined?'':job.res[i]===2?'best':job.res[i]===1?'ok':'no'}));}
function lower(){if(mode==='drive'){mode='down';tm=0;hold=false;aim=null;U.snd('cmd');}}
function start(){var n=S.shipN(good);if(n>0&&S.canShip())load({g:good,n:n});}
act.onclick=function(){if(mode==='idle')start();else lower();};
function loadX(){return cr.x+Math.sin(cr.th)*(cr.y-150)*.9;}
function land(){var x=loadX(),t=SL[job.sl[job.i]]+drift(),d=Math.abs(x-t),dk=[309+drift()-20,1137+drift()+20];if(x>1330){mode='drive';cr.y=330;return;}
if(x<dk[0]||x>dk[1]){mode='sink';tm=0;job.sink={x:x,y:WL+6,v:380};job.res.push(-1);U.snd('splash');A.steam(x,WL,26,{w:90,vy:-260,s:170,z:16,l:.9,k:.9});for(var i=0;i<3;i++)A.ring(x,WL+6,110+i*80,'190,220,235');A.num(x,WL-150,'למים!','#9FD4F2',1.2);A.kick(8);}
else{var r=d<18?2:d<42?1:0;job.res.push(r);cargo.push({g:job.g,x:SL[job.sl[job.i]],o:x-t,r:r?0:(x>t?1:-1)*.05,a:0});mode='set';tm=0;sv=9;U.snd(r===2?'clang':r?'bang':'thud');A.kick(r===2?12:8);A.spark(t,DK-6,r===2?34:14,r===2?.9:.6,{a:-1.57,w:3});A.steam(t,DK,8,{w:140,s:160,vy:-24,z:16});if(r===2){A.flash=.4;A.ring(t,DK,150);if(navigator.vibrate)navigator.vibrate(25);}A.num(t,DK-170,r===2?'מדויק!':r?'טוב':'עקום',r===2?'#FFE3A8':r?'#FFB765':'#B9C4CC',1.15,r===2?'עוד 8%':r?'עוד 4%':'');}paint();}
function done(){var k=S.shipK(job.res),c,d=job.deal&&s().deals.filter(function(q){return q.id===job.deal;})[0];if(job.deal){var r=d&&S.give(d.id,null,k);c=r&&r.c;if(r&&r.c)say.textContent='החוזה הושלם. '+(k>1?'ההעמסה הוסיפה '+Math.round((k-1)*100)+'%.':'');else say.textContent='החוזה כבר נסגר בלי ההעמסה.';}else{var q=S.shipIt(job.g,job.n,job.res);c=q.c;say.textContent=k>1?'הספינה יוצאת. ההעמסה הוסיפה '+Math.round((k-1)*100)+'% למחיר.':'הספינה יוצאת. מטען ישר שווה יותר.';}
if(c){A.num(drift()+760,DK-260,'+'+S.fmt(c),'#FFE3A8',1.7,'מטבעות');U.snd('sell');}if(job.res.every(function(r){return r===2;})){U.snd('win');A.flash=.9;}U.snd('horn');mode='sail';st='out';sv=0;tm=0;job=null;root.classList.remove('work');U.act();}
// ---- every frame
function tick(dt){tm+=dt;if(R()<dt*(st==='out'?16:4))A.steam(sx+430*1.0,WL-245,1,{dark:1,vx:st==='out'?70:20,vy:-46,z:13,l:2.4,k:.8});
if(st==='out'){sv=Math.min(230,sv+dt*46);sx-=sv*dt;if(R()<dt*20)A.steam(sx-560,WL,1,{vx:-60,vy:-16,z:9,k:.6});if(sx<-900){st='away';}}else if(st==='away'){if(((s().ship||0)-S.now())/1000<7){st='in';sx=-820;cargo=[];}}else if(st==='in'){sx+=(760-sx)*Math.min(1,dt*.75);if(760-sx<2){sx=760;st='dock';}}
if(mode==='sail'){var c0=A.cam;A.look(Math.max(500,sx),640);if(tm>3.2){mode='idle';paint();cam();}}
cargo.forEach(function(c){c.a+=dt;c.o*=Math.pow(.01,dt);});
if(!job)return;var wind=job.i>1&&!A.calm?Math.sin(A.T*.9)*.55*(job.i-1):0;
if(mode==='lift'){cr.y+=(330-cr.y)*Math.min(1,dt*3.4);if(cr.y<345){mode='drive';tm=0;}}
if(mode==='drive'){var want=0;if(hold){aim=A.to(hp,0)[0];want=Math.max(-1,Math.min(1,(aim-cr.x)/110))*560;}if(cr.key)want=cr.key*430;var av=(want-cr.v)*Math.min(1,dt*3.6);cr.v+=av;cr.x=Math.max(230,Math.min(1640,cr.x+cr.v*dt));if(cr.x===230||cr.x===1640)cr.v=0;swing(dt,av/dt+wind*90);if(Math.abs(cr.v)>60&&R()<dt*9)A.spark(cr.x+(cr.v>0?-50:50),150,2,.4);}
else{cr.v*=Math.pow(.01,dt);cr.x+=cr.v*dt;swing(dt,wind*60);}
if(mode==='down'){cr.y+=(300+tm*420)*dt;var lx=loadX(),bt=lx>1330?690:lx<290+drift()||lx>1157+drift()?WL+30:DK+bob()-46;if(cr.y>=bt)land();}
if(mode==='set'||mode==='sink'){if(mode==='set')cr.y+=(330-cr.y)*Math.min(1,dt*3);else{job.sink.y+=job.sink.v*dt;job.sink.v*=.9;}if(tm>(mode==='sink'?1.1:.8)){job.i++;if(job.i>=4)done();else next();}}
if(job&&mode!=='sail')cam();}
function swing(dt,ax){var L=Math.max(180,cr.y-150);cr.w+=(-(1900/L)*cr.th-ax/L*.34-cr.w*1.5)*dt;cr.th+=cr.w*dt;cr.th=Math.max(-.6,Math.min(.6,cr.th));}
function cam(){var p=A.H>A.W;if(job){var t=SL[job.sl[Math.min(3,job.i)]],x=p?loadX()*.72+t*.28:Math.max(700,Math.min(1010,(cr.x+t)/2));A.look(x,A.H<520?520:640,1.02);}else A.look(p?700:820,640,1.02);}
function draw(g){var bg=A.im('s_quay.jpg');if(A.ok(bg)){g.drawImage(bg,0,0,1920,1088);
// the water breathes
for(var y=790;y<1088;y+=7){var d=(y-780)/300;g.drawImage(bg,6,y,1376,7,6+Math.sin(A.T*1.2+y*.09)*4*d,y,1376,7.5);}}
[[108,160],[536,160],[1018,160],[1410,160],[1812,160],[1785,450]].forEach(function(p){A.light(p[0],p[1],120,.4,0,1.7);});A.light(1442,578,150,.35+.3*Math.max(0,Math.sin(A.T*.8)),0,.4);
var b=A.im('s_x_barge.webp'),bx=sx-611+(st==='dock'?drift()-(sx-760):0),by=WL-245+bob()+(sv>0&&st==='dock'?0:0);
if(A.ok(b)&&st!=='away'){g.globalAlpha=.32;g.save();g.translate(0,2*WL-8);g.scale(1,-1);g.drawImage(b,0,230,1852,141,bx,WL-93,1222,93*.8);g.restore();g.globalAlpha=1;
if(job&&(mode==='drive'||mode==='down'||mode==='lift')){var tx=SL[job.sl[job.i]]+drift(),nr=Math.abs(loadX()-tx),c=nr<18?'#FFF3CF':'#FFC25E';A.light(tx,DK-30,150,nr<42?.8:.45,0,4);g.strokeStyle=c;g.lineWidth=4;var h=26;[[tx-84,DK-100,1,1],[tx+84,DK-100,-1,1],[tx-84,DK+bob(),1,-1],[tx+84,DK+bob(),-1,-1]].forEach(function(q){g.beginPath();g.moveTo(q[0]+q[2]*h,q[1]);g.lineTo(q[0],q[1]);g.lineTo(q[0],q[1]+q[3]*h);g.stroke();});if(mode==='drive'&&nr<60){g.globalAlpha=1-nr/60;g.setLineDash([12,10]);g.beginPath();g.moveTo(loadX(),cr.y+80);g.lineTo(loadX(),DK-60);g.stroke();g.setLineDash([]);g.globalAlpha=1;}}
cargo.forEach(function(q){var i=pic(q.g),w=q.g==='steel'?150:q.g==='parts'?138:112,h2=A.ok(i)?w*i.naturalHeight/i.naturalWidth:80,xx=q.x+(sx-760)+(st==='dock'?drift()-(sx-760):0)+q.o,k=q.a<.2?1-.12*Math.sin(q.a/.2*3.14):1;if(A.ok(i)){g.save();g.translate(xx,DK+6+bob());g.rotate(q.r);g.drawImage(i,-w/2,-h2*k,w,h2*k);g.restore();}});
g.drawImage(b,bx,by,1222,245);A.light(bx+1118,by+110,90,.6,0,2);}
if(job&&job.sink&&mode==='sink'){var i0=pic(job.g);g.save();g.beginPath();g.rect(0,0,1920,WL+4);g.clip();g.translate(job.sink.x,job.sink.y);g.rotate(tm*.7);if(A.ok(i0))g.drawImage(i0,-75,-50,150,100);g.restore();}
A.rain(0,170,1390,1060,A.W<800?46:110,.34);crane(g);}
function crane(g){var x=cr.x,has=job&&(mode==='lift'||mode==='drive'||mode==='down'),L=cr.y-150,hx=x+Math.sin(cr.th)*L*.9,hy=150+Math.cos(cr.th)*L-20,hk=A.im('s_x_hook.webp');if(!job){hx=x+Math.sin(A.T)*4;hy=300;}
g.strokeStyle='#14110f';g.lineWidth=5;g.beginPath();[-16,-6,6,16].forEach(function(o){g.moveTo(x+o,150);g.lineTo(hx+o*.6,hy-66);});g.stroke();
g.fillStyle='#241d18';g.fillRect(x-74,104,148,56);g.fillStyle='#3a2f26';g.fillRect(x-74,104,148,8);g.fillStyle='#7c6033';g.fillRect(x-74,154,148,5);[-46,46].forEach(function(o){g.save();g.translate(x+o,158);g.rotate(x*.04);g.fillStyle='#100d0b';g.beginPath();g.arc(0,0,17,0,6.29);g.fill();g.strokeStyle='#8a6b3a';g.lineWidth=4;g.beginPath();g.arc(0,0,11,0,6.29);g.moveTo(-11,0);g.lineTo(11,0);g.moveTo(0,-11);g.lineTo(0,11);g.stroke();g.restore();});A.light(x,176,80,.5,0,6);
if(A.ok(hk)){g.save();g.translate(hx,hy);g.rotate(-cr.th);if(has){var i=pic(job.g),w=job.g==='steel'?150:job.g==='parts'?138:112,h=A.ok(i)?w*i.naturalHeight/i.naturalWidth:80;if(A.ok(i))g.drawImage(i,-w/2,34,w,h);}g.drawImage(hk,-62,-94,124,178);g.restore();}}
var view={tick:tick,draw:draw,ease:.02,down:function(p){if(mode==='drive'){hold=true;hp=p.px;}},move:function(p){if(hold)hp=p.px;},up:function(){if(hold&&mode==='drive'){hold=false;aim=null;if(Math.abs(cr.x-1500)>20)lower();}},resize:function(){cam();}};
root.addEventListener('keydown',function(e){if(mode==='drive'&&(e.key==='ArrowLeft'||e.key==='ArrowRight')){e.preventDefault();cr.key=e.key==='ArrowLeft'?-1:1;}});root.addEventListener('keyup',function(e){if(/^Arrow/.test(e.key))cr.key=0;});
$$('[data-dr]',root).forEach(function(b){b.addEventListener('pointerdown',function(e){e.preventDefault();if(mode==='drive')cr.key=+b.dataset.dr;});['pointerup','pointerleave','pointercancel'].forEach(function(n){b.addEventListener(n,function(){cr.key=0;});});b.addEventListener('contextmenu',function(e){e.preventDefault();});});
// ---- windows and the row of buttons
var W=$('#wport');function open(k){win=k;W.hidden=false;$$('.tab',W).forEach(function(x){x.hidden=x.dataset.tab!==k;});U.set($('#wpt'),{deals:'חוזים',market:'השוק',trade:'הסוחרים'}[k]);$$('[data-win]',root).forEach(function(b){b.setAttribute('aria-pressed',b.dataset.win===k?'true':'false');});W.scrollTop=0;PL.port.mdraw();$('#wpx').focus({preventScroll:true});}
function close(){if(!win)return;win=null;W.hidden=true;$$('[data-win]',root).forEach(function(b){b.setAttribute('aria-pressed','false');});}
$('#wpx').onclick=close;$$('[data-win]',root).forEach(function(b){b.onclick=function(){win===b.dataset.win?close():open(b.dataset.win);};});
$$('[data-good]',root).forEach(function(b){b.onclick=function(){good=b.dataset.good;store.set('steelgood',good);live();U.snd('step');};});
function live(){var x=s(),n=S.shipN(good),w=((x.ship||0)-S.now())/1000;$('#pshut').hidden=!!x.lv.port;root.classList.toggle('shut',!x.lv.port);$$('[data-good]',root).forEach(function(b){b.setAttribute('aria-pressed',b.dataset.good===good?'true':'false');});
if(mode==='idle'||mode==='sail'){U.set(act,w>0?'הספינה הבאה בעוד '+Math.ceil(w):n<1?'אין '+(good==='steel'?'פלדה':'חלקים')+' להעמסה':'להעמיס '+S.fmt(n)+', שווה '+S.fmt(n*S.price(good)*S.sellk()));U.dis(act,w>0||n<1||mode==='sail'||!x.lv.port);}else{U.set(act,'להוריד');U.dis(act,mode!=='drive');}
var dot=x.deals.some(function(d){return d.g==='mach'?x.mach.some(function(m){return m.k===d.m&&!S.busy(m.id);}):x.res[d.g]>=d.n-d.done;})||x.lv.port&&!x.deals.length;$('[data-win=deals]',root).classList.toggle('dot',!!dot);if(win)PL.port.mlive();}
window.PL.port={root:root,name:'הנמל',from:'port',url:'steel/market/',pics:['s_quay.jpg','s_x_barge.webp','s_x_hook.webp'],load:load,win:open,close:close,enter:function(h){mode='idle';job=null;cr.x=1500;cr.y=330;cr.th=0;cargo=[];sv=0;st=S.canShip()||!s().lv.port?'dock':'away';sx=760;root.classList.remove('work');dots.textContent='';say.textContent='';['s_x_bars.webp','s_x_box.webp','s_x_crate.webp'].forEach(A.im);A.show(view);A.look(760,600,1.4,true);cam();close();live();if(h==='#offers')open('deals');},leave:function(){close();mode='idle';job=null;},draw:function(){if(win)PL.port.mdraw();live();},live:live,esc:function(){if(win){close();return true;}},busy:function(){return job?'ההעמסה באמצע. הסחורה תישאר במחסן.':null;},dbg:function(){return{mode:mode,job:job,cr:cr,x:job&&loadX(),t:job&&job.sl[job.i]!==undefined?SL[job.sl[job.i]]+drift():null,st:st};}};
})();
