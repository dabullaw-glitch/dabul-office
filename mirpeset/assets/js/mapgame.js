/* "איפה זה בארץ?" five clues a day on a relief map. Data comes from mapgame-data.js: MG={p:[[name,lat,lon,radius,area,clue,clue,fact]],d:[[place,clue,...x5]]} */
(function(){
var K=.8535507972753275,P=MG.p.concat(MG.xp||[]),ROUNDS=5,RM=matchMedia('(prefers-reduced-motion:reduce)').matches;
var root=$('#mg'),cv=$('#mgc'),g=cv.getContext('2d'),panel=$('#mgp'),foot=$('#mgf');
var LAND={src:'map_land.webp',b:[33.1,33.75,37.0,29.1]},DET={src:'map_detail.webp',b:[34.1,33.45,36.0,29.4]};
var t0=ilToday(),day=Math.floor((Date.UTC(t0.y,t0.m-1,t0.d)-Date.UTC(2026,11,28))/864e5);
var N=MG.d.length,today=MG.x&&MG.x[day]||MG.d[((day%N)+N)%N];
var free=false,S,cur,phase,pin=null,hint=false,anim=null,fx=[],W=0,H=0,D=1,V={x:35*K,y:31.4,z:100},minZ=60,maxZ=900;
function load(o){var i=new Image();i.decoding='async';i.onload=function(){o.i=i;kick();if(o===LAND)root.classList.add('on');};i.src=BASE+'img/'+o.src;}
load(LAND);
/* ---- numbers ---- */
function km(a,b,c,d){var r=Math.PI/180,h=Math.pow(Math.sin((c-a)*r/2),2)+Math.cos(a*r)*Math.cos(c*r)*Math.pow(Math.sin((d-b)*r/2),2);return 12742*Math.asin(Math.sqrt(h));}
function points(k){return k<=5?100:Math.max(0,Math.round(100*Math.exp(-(k-5)/70)));}
window.MGT={km:km,points:points};
/* ---- sound, off until turned on ---- */
var snd=store.get('sound',false),AC=null;
function tone(f,t,d,v,type){if(!snd)return;try{AC=AC||new(window.AudioContext||window.webkitAudioContext)();if(AC.state==='suspended')AC.resume();var o=AC.createOscillator(),q=AC.createGain(),n=AC.currentTime+t;o.type=type||'sine';o.frequency.setValueAtTime(f,n);q.gain.setValueAtTime(0,n);q.gain.linearRampToValueAtTime(v,n+.012);q.gain.exponentialRampToValueAtTime(.0004,n+d);o.connect(q).connect(AC.destination);o.start(n);o.stop(n+d+.05);}catch(e){}}
var SFX={pin:function(){tone(520,0,.09,.16,'triangle');tone(180,.02,.12,.18);},go:function(){for(var i=0;i<6;i++)tone(300+i*40,i*.1,.09,.05);},good:function(){[523,659,784,1047].forEach(function(f,i){tone(f,i*.09,.5,.12);});},mid:function(){tone(440,0,.35,.12);tone(554,.1,.4,.1);},far:function(){tone(294,0,.35,.12);tone(247,.14,.5,.1);}};
var sb=$('#mgs');function sbtn(){sb.setAttribute('aria-pressed',snd);sb.setAttribute('aria-label',snd?'לכבות צלילים':'להפעיל צלילים');}sbtn();
sb.onclick=function(){snd=!snd;store.set('sound',snd);sbtn();SFX.pin();};
/* ---- view ---- */
function wide(){return (W>900)||matchMedia('(max-height:500px) and (pointer:coarse) and (orientation:landscape)').matches;}
function inset(){if(wide()){var r=panel.getBoundingClientRect(),c=cv.getBoundingClientRect();return{l:24,r:c.right-r.left+16,t:28,b:28};}
 return{l:14,r:14,t:panel.offsetHeight+10,b:foot.offsetHeight+18};}
function size(){var r=cv.getBoundingClientRect();W=r.width;H=r.height;D=Math.min(3,window.devicePixelRatio||1);cv.width=Math.round(W*D);cv.height=Math.round(H*D);var f=fit([[33.36,34.2],[29.47,35.9]]);minZ=f.z*.86;maxZ=Math.max(760,f.z*7);}
function fit(l,most,up){var a=inset();a.t+=up||0;var x0=1e9,x1=-1e9,y0=1e9,y1=-1e9;l.forEach(function(p){var x=p[1]*K,y=p[0];x0=Math.min(x0,x);x1=Math.max(x1,x);y0=Math.min(y0,y);y1=Math.max(y1,y);});
 var w=Math.max(60,W-a.l-a.r),h=Math.max(60,H-a.t-a.b),z=Math.min(w/Math.max(.02,x1-x0),h/Math.max(.02,y1-y0));if(most)z=Math.min(z,most);
 return{x:(x0+x1)/2-(a.l+w/2-W/2)/z,y:(y0+y1)/2+(a.t+h/2-H/2)/z,z:z};}
function home(){return fit([[33.36,34.2],[29.47,35.9]]);}
function sx(lo){return(lo*K-V.x)*V.z+W/2;}function sy(la){return(V.y-la)*V.z+H/2;}
function geo(x,y){return{lo:((x-W/2)/V.z+V.x)/K,la:V.y-(y-H/2)/V.z};}
function clamp(){V.z=Math.max(minZ,Math.min(maxZ,V.z));V.x=Math.max(34*K,Math.min(36.1*K,V.x));V.y=Math.max(29.3,Math.min(33.5,V.y));}
function free_clamp(v){v.z=Math.max(minZ*.8,Math.min(maxZ,v.z));return v;}
function fly(to,ms,then){free_clamp(to);if(RM||!ms){V.x=to.x;V.y=to.y;V.z=to.z;anim=null;kick();if(then)then();return;}
 anim={a:{x:V.x,y:V.y,z:V.z},b:to,s:performance.now(),d:ms,then:then};kick();}
function zoomAt(f,x,y,ms){var z=Math.max(minZ,Math.min(maxZ,V.z*f)),q=geo(x,y),to={x:q.lo*K-(x-W/2)/z,y:q.la+(y-H/2)/z,z:z};if(ms)fly(to,ms);else{V.x=to.x;V.y=to.y;V.z=to.z;clamp();kick();}}
/* ---- drawing ---- */
function pinDraw(x,y,c,s,drop){var h=30*s,r=8.5*s,k=drop===undefined?1:drop,yy=y-(1-k)*60;g.save();
 g.globalAlpha=.42*k;g.fillStyle='#000';g.beginPath();g.ellipse(x+7*s,y+1,10*s,3.2*s,-.18,0,7);g.fill();g.globalAlpha=Math.min(1,k*1.6);
 var n=g.createLinearGradient(x-1.4*s,0,x+1.4*s,0);n.addColorStop(0,'#fff');n.addColorStop(.5,'#c9ced6');n.addColorStop(1,'#59606b');g.fillStyle=n;g.beginPath();g.moveTo(x-1.5*s,yy-h);g.lineTo(x+1.5*s,yy-h);g.lineTo(x+.3*s,yy);g.lineTo(x-.3*s,yy);g.fill();
 var q=g.createRadialGradient(x-3*s,yy-h-4*s,1*s,x,yy-h,r*1.15);c.forEach(function(v,i){q.addColorStop(i/(c.length-1),v);});g.fillStyle=q;g.beginPath();g.arc(x,yy-h,r,0,7);g.fill();g.lineWidth=.8*s;g.strokeStyle='rgba(0,0,0,.35)';g.stroke();g.restore();}
var GOLD=['#fff6d8','#f0c96a','#c98f2c','#7a4e10'],RED=['#ffe3da','#e8604a','#b8291c','#5e0f0a'];
function plate(x,y,t,o){o=o||{};var f=o.f||15;g.save();g.font='700 '+f+'px Heebo,Arial,sans-serif';g.direction='rtl';g.textAlign='center';g.textBaseline='middle';var w=g.measureText(t).width+20,h=f+14;x=Math.max(w/2+6,Math.min(W-w/2-6,x));y=Math.max(h/2+4,y);g.fillStyle=o.bg||'rgba(11,16,22,.9)';g.beginPath();g.roundRect?g.roundRect(x-w/2,y-h/2,w,h,4):g.rect(x-w/2,y-h/2,w,h);g.fill();g.strokeStyle=o.bd||'rgba(255,255,255,.22)';g.lineWidth=1;g.stroke();g.fillStyle=o.c||'#fff';g.fillText(t,x,y+1);g.restore();}
function draw(now){g.setTransform(D,0,0,D,0,0);g.fillStyle='#0D1B24';g.fillRect(0,0,W,H);g.imageSmoothingQuality='high';
 [LAND,DET].forEach(function(o){if(!o.i||(o===DET&&V.z*D<430))return;var x=sx(o.b[0]),y=sy(o.b[1]);g.drawImage(o.i,x,y,sx(o.b[2])-x,sy(o.b[3])-y);});
 if(V.z*D>430&&!DET.q){DET.q=1;load(DET);}
 var more=false;
 if(phase==='end'){S.g.forEach(function(r,i){var p=P[S.q[i*2]];g.save();g.setLineDash([5,5]);g.lineWidth=1.5;g.strokeStyle='rgba(255,255,255,.7)';g.beginPath();g.moveTo(sx(r.lo),sy(r.la));g.lineTo(sx(p[2]),sy(p[1]));g.stroke();g.restore();pinDraw(sx(r.lo),sy(r.la),GOLD,.62);pinDraw(sx(p[2]),sy(p[1]),RED,.74);});
  if(cur>=0&&cur<ROUNDS&&S.look!==undefined){var q=P[S.q[S.look*2]];plate(sx(q[2]),sy(q[1])-52,q[0]);}}
 else if(phase==='show'){var p=P[S.q[cur*2]],r=S.g[cur],e=RM?1:Math.min(1,Math.max(0,(now-show0-350)/900)),k=1-Math.pow(1-e,3),ax=sx(r.lo),ay=sy(r.la),bx=sx(p[2]),by=sy(p[1]),x=ax+(bx-ax)*k,y=ay+(by-ay)*k;
  if(p[3]>2){g.save();g.beginPath();g.arc(bx,by,p[3]/111.2*V.z*k,0,7);g.fillStyle='rgba(255,255,255,.12)';g.fill();g.strokeStyle='rgba(255,255,255,.5)';g.lineWidth=1;g.stroke();g.restore();}
  g.save();g.lineCap='round';g.strokeStyle='rgba(0,0,0,.45)';g.lineWidth=5;g.beginPath();g.moveTo(ax,ay);g.lineTo(x,y);g.stroke();g.setLineDash([1,8]);g.strokeStyle='#F6E3B0';g.lineWidth=3.4;g.beginPath();g.moveTo(ax,ay);g.lineTo(x,y);g.stroke();g.restore();
  pinDraw(ax,ay,GOLD,1);if(e>=1){var d=RM?1:Math.min(1,(now-show0-1250)/260);pinDraw(bx,by,RED,1.12,Math.max(0,d));if(d>=1){plate(bx,by-(Math.abs(ax-bx)<70&&ay<by&&by-ay<70?-24:58),p[0],{f:16});if(!burst){burst=true;landed(bx,by,r);}}}
  if(Math.hypot(bx-ax,by-ay)>120&&e>.05){var m=Math.round(r.raw*k);plate((ax+x)/2,(ay+y)/2,m+' ק"מ',{f:14,bg:'rgba(246,227,176,.95)',c:'#1B1408',bd:'rgba(0,0,0,.3)'});}
  if(e<1||!burst)more=true;}
 else if(pin){var dd=RM?1:Math.min(1,(now-pin.t)/220);pinDraw(sx(pin.lo),sy(pin.la),GOLD,1.08,1-Math.pow(1-dd,3));if(dd<1)more=true;}
 if(key&&phase==='play'){var kx=W/2,ky=H/2;g.save();g.strokeStyle='#fff';g.lineWidth=2;g.beginPath();g.arc(sx(key.lo),sy(key.la),12,0,7);g.moveTo(sx(key.lo)-20,sy(key.la));g.lineTo(sx(key.lo)+20,sy(key.la));g.moveTo(sx(key.lo),sy(key.la)-20);g.lineTo(sx(key.lo),sy(key.la)+20);g.stroke();g.restore();}
 fx=fx.filter(function(f){var a=(now-f.t)/f.d;if(a<0)return true;if(a>=1)return false;g.save();if(f.k==='ring'){g.globalAlpha=(1-a)*.8;g.strokeStyle=f.c;g.lineWidth=2.5*(1-a)+.5;g.beginPath();g.ellipse(sx(f.lo),sy(f.la),f.r*a,f.r*a*.62,0,0,7);g.stroke();}else{var X=sx(f.lo)+f.vx*a,Y=sy(f.la)-30+f.vy*a+170*a*a;g.globalAlpha=1-a*a;g.fillStyle=f.c;g.translate(X,Y);g.rotate(f.w*a);g.fillRect(-f.s/2,-f.s/2,f.s,f.s*.6);}g.restore();return true;});
 return more||fx.length>0;}
var raf=0;function kick(){if(!raf)raf=requestAnimationFrame(tick);}
function tick(now){raf=0;var go=false;if(anim){var a=Math.min(1,(now-anim.s)/anim.d),e=a<.5?4*a*a*a:1-Math.pow(-2*a+2,3)/2,A=anim.a,B=anim.b;V.z=A.z*Math.pow(B.z/A.z,e);V.x=A.x+(B.x-A.x)*e;V.y=A.y+(B.y-A.y)*e;if(a>=1){var th=anim.then;anim=null;if(th)th();}else go=true;}
 if(draw(now))go=true;if(go)kick();}
var show0=0,burst=false,key=null;
function landed(x,y,r){var p=P[S.q[cur*2]],n=performance.now();if(!RM){for(var i=0;i<3;i++)fx.push({k:'ring',la:p[1],lo:p[2],t:n+i*160,d:900,r:60+i*16,c:r.pts>=80?'#F6D98A':'#fff'});if(r.pts>=80)for(i=0;i<34;i++){var a=Math.random()*6.283,s=40+Math.random()*110;fx.push({k:'bit',la:p[1],lo:p[2],t:n,d:900+Math.random()*700,vx:Math.cos(a)*s,vy:Math.sin(a)*s-60,s:3+Math.random()*4,w:Math.random()*12-6,c:['#F6D98A','#E3B255','#fff6dc','#C98F2C'][i%4]});}}
 (r.pts>=80?SFX.good:r.pts>=45?SFX.mid:SFX.far)();count();}
/* ---- fingers, mouse, keys ---- */
var pt={},mv=0,last=0,pin2=null,t1=0,tx=0,ty=0;
function pos(e){var r=cv.getBoundingClientRect();return{x:e.clientX-r.left,y:e.clientY-r.top};}
cv.addEventListener('pointerdown',function(e){if(e.button)return;cv.setPointerCapture(e.pointerId);var p=pos(e);pt[e.pointerId]=p;anim=null;var k=Object.keys(pt);if(k.length===1){mv=0;last=performance.now();tx=p.x;ty=p.y;}else{mv=99;pin2=null;}});
cv.addEventListener('pointermove',function(e){var o=pt[e.pointerId];if(!o)return;var p=pos(e),k=Object.keys(pt);
 if(k.length===1){mv=Math.max(mv,Math.hypot(p.x-tx,p.y-ty));if(mv>7){V.x-=(p.x-o.x)/V.z;V.y+=(p.y-o.y)/V.z;clamp();kick();}pt[e.pointerId]=p;}
 else if(k.length===2){pt[e.pointerId]=p;var a=pt[k[0]],b=pt[k[1]],d=Math.hypot(a.x-b.x,a.y-b.y),mx=(a.x+b.x)/2,my=(a.y+b.y)/2;if(pin2){V.x-=(mx-pin2.x)/V.z;V.y+=(my-pin2.y)/V.z;zoomAt(d/Math.max(10,pin2.d),mx,my);}pin2={d:d,x:mx,y:my};}});
function up(e){var o=pt[e.pointerId];if(!o)return;delete pt[e.pointerId];pin2=null;var n=performance.now();if(e.type==='pointerup'&&mv<=7&&n-last<600){if(n-t1<290&&Math.hypot(o.x-dx,o.y-dy)<28){t1=0;zoomAt(2.1,o.x,o.y,260);}else{t1=n;dx=o.x;dy=o.y;tap(o.x,o.y);}}}
var dx=0,dy=0;cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);
cv.addEventListener('wheel',function(e){e.preventDefault();var p=pos(e);anim=null;zoomAt(Math.exp(-e.deltaY*(e.ctrlKey?.01:.0016)),p.x,p.y);},{passive:false});
cv.addEventListener('keydown',function(e){var m={ArrowUp:[0,-1],ArrowDown:[0,1],ArrowLeft:[-1,0],ArrowRight:[1,0]}[e.key];if(m){e.preventDefault();if(phase!=='play')return;key=key||geo(W/2,H/2);var s=(e.shiftKey?40:9)/V.z;key.lo+=m[0]*s/K;key.la-=m[1]*s;key.la=Math.max(29.4,Math.min(33.4,key.la));key.lo=Math.max(34.1,Math.min(36,key.lo));kick();}
 else if(e.key==='Enter'||e.key===' '){e.preventDefault();if(phase==='play'){if(key&&!(pin&&pin.la===key.la&&pin.lo===key.lo))place(key.la,key.lo);else if(pin)guess();}else if(phase==='show')next();}
 else if(e.key==='+'||e.key==='=')zoomAt(1.4,W/2,H/2,180);else if(e.key==='-')zoomAt(.7,W/2,H/2,180);});
cv.addEventListener('blur',function(){key=null;kick();});
$('#mgi').onclick=function(){zoomAt(1.7,W/2,H/2,220);};$('#mgo').onclick=function(){var h=home();if(V.z/1.7<=h.z*1.05)fly(h,240);else zoomAt(1/1.7,W/2,H/2,220);};
function tap(x,y){if(phase!=='play')return;var q=geo(x,y);place(q.la,q.lo);}
function place(la,lo){pin={la:la,lo:lo,t:performance.now()};SFX.pin();kick();var b=$('#mgb');b.disabled=false;b.textContent='זה המקום';root.classList.add('has');}
/* ---- the game ---- */
var el1=$('#mgq'),live=$('#mgl');
function qs(){return free?S.q:today;}
function start(f){free=!!f;if(f){var u={},q=[];today.forEach(function(v,i){if(i%2===0)u[v]=1;});while(q.length<10){var r=Math.floor(Math.random()*MG.p.length);if(!u[r]){u[r]=1;q.push(r,Math.random()<.5?0:1);}}S={q:q,g:[]};}
 else{var o=store.get('map.today',null);S=o&&o.day===day&&o.g?{q:today,g:o.g,day:day}:{q:today,g:[],day:day};}
 fx=[];if(S.g.length>=ROUNDS){cur=0;end(true);}else round(S.g.length);}
function save(){if(!free)store.set('map.today',{day:day,g:S.g});}
function total(){return S.g.reduce(function(a,r){return a+r.pts;},0);}
function head(){$('#mgr').textContent=phase==='end'?(free?'משחק חופשי':'היום'):'סיבוב '+(cur+1)+' מתוך '+ROUNDS;$('#mgt').textContent=total();$$('#mgd i').forEach(function(d,i){var r=S.g[i];d.className=r?(r.pts>=80?'a':r.pts>=45?'b':'c'):i===cur&&phase!=='end'?'n':'';});}
function set(l){el1.replaceChildren.apply(el1,l.filter(Boolean));}
function round(i){cur=i;phase='play';pin=null;key=null;hint=false;burst=false;root.className='mg on';var p=P[S.q[i*2]],c=p[5+S.q[i*2+1]];
 set([el('p',{class:'mg-c',text:c}),el('button',{type:'button',class:'mg-h',id:'mgh',text:'רמז, פחות 20 נקודות',onclick:function(){hint=true;this.replaceWith(el('p',{class:'mg-a',text:'האזור: '+p[4]}));after();}})]);
 var b=$('#mgb');b.disabled=true;b.textContent='נוגעים במפה ומסמנים';b.onclick=guess;$('#mg2').hidden=true;head();live.textContent='סיבוב '+(i+1)+'. '+c;after();fly(home(),i?650:0);}
function after(){if(!wide()){size();}kick();}
function guess(){if(!pin||phase!=='play')return;var p=P[S.q[cur*2]],raw=km(pin.la,pin.lo,p[1],p[2]),k=Math.max(0,raw-p[3]),pts=Math.max(0,points(k)-(hint?20:0));
 S.g.push({la:+pin.la.toFixed(4),lo:+pin.lo.toFixed(4),raw:+raw.toFixed(1),km:Math.round(k),pts:pts,h:hint?1:0});save();phase='show';burst=false;SFX.go();
 root.className='mg on res';var r=S.g[cur];
 set([el('div',{class:'mg-n'},[el('b',{text:p[0]}),el('span',{class:'mg-s'},[el('strong',{id:'mgn',text:'0'}),' נקודות'])]),el('p',{class:'mg-k',text:say(r)}),el('p',{class:'mg-f',text:p[7]})]);
 var b=$('#mgb');b.textContent=cur<ROUNDS-1?'לחידה הבאה':'לתוצאה';b.disabled=false;b.onclick=next;live.textContent=p[0]+'. '+say(r)+' '+r.pts+' נקודות. '+p[7];
 after();show0=performance.now();fly(fit([[pin.la,pin.lo],[p[1],p[2]],[Math.max(pin.la,p[1])+.18,p[2]],[Math.min(pin.la,p[1])-.05,p[2]]],Math.max(minZ*2.6,300),wide()?60:64),700);head();b.focus({preventScroll:true});}
function say(r){return(r.raw<1?'פחות מקילומטר מהמקום.':r.km===0?'בדיוק באזור הנכון.':Math.round(r.raw)+' ק"מ מהמקום.')+(r.h?' הרמז הוריד 20 נקודות.':'');}
function count(){var n=$('#mgn'),v=S.g[cur].pts;if(!n)return;if(RM){n.textContent=v;return;}var s=performance.now();(function f(){var a=Math.min(1,(performance.now()-s)/600);n.textContent=Math.round(v*(1-Math.pow(1-a,3)));if(a<1&&n.isConnected)requestAnimationFrame(f);})();}
function next(){if(phase!=='show')return;if(cur<ROUNDS-1)round(cur+1);else end(false);}
function verdict(t){return t>=460?'מכירים כאן כל אבן.':t>=380?'עין של מטיילים.':t>=280?'יפה. עוד טיול או שניים.':t>=160?'הכיוון נכון, המרחק עוד לא.':'מחר יש מפה חדשה, ועוד הזדמנות.';}
function stats(){var s=store.get('map.stats',{n:0,best:0,run:0,last:null}),t=total();if(s.last!==day){s.run=s.last===day-1?s.run+1:1;s.n++;s.last=day;s.best=Math.max(s.best,t);store.set('map.stats',s);}if(window.DAY)DAY.save('map',day+8,{s:Math.round(t/50),m:S.g.map(function(r){return r.pts>=80?1:r.pts>=45?2:0;}).join(''),t:t});return s;}
function end(back){phase='end';S.look=undefined;root.className='mg on fin';var t=total(),s=free?null:stats();
 set([el('div',{class:'mg-n'},[el('b',{text:verdict(t)}),el('span',{class:'mg-s'},[el('strong',{text:t}),' מתוך 500'])]),
 el('ol',{class:'mg-l'},S.g.map(function(r,i){var p=P[S.q[i*2]];return el('li',{},[el('button',{type:'button',onclick:function(){S.look=i;fly(fit([[p[1]+.2,p[2]],[p[1]-.1,p[2]],[r.la,r.lo]],420),600);$$('.mg-l button').forEach(function(b,j){b.setAttribute('aria-pressed',i===j);});}},[el('span',{text:p[0]}),el('small',{text:Math.round(r.raw)+' ק"מ'}),el('b',{text:r.pts})])]);})),
 s?el('p',{class:'mg-f',text:(s.run>1?s.run+' ימים ברצף. ':'')+'השיא שלכם: '+s.best+'. חמש חידות חדשות מחר.'}):el('p',{class:'mg-f',text:'משחק חופשי לא נכנס לשיא.'})]);
 var b=$('#mgb');b.disabled=false;b.textContent='לשתף תוצאה';b.onclick=share;var f=$('#mg2');f.hidden=false;f.textContent='משחק חופשי';f.onclick=function(){start(true);};head();live.textContent='סך הכול '+t+' מתוך 500. '+verdict(t);after();fly(home(),back?0:800);if(!back&&t>=280)SFX.good();after_();}
function share(){Share.open({title:'איפה זה בארץ?',day:free?0:day+8,big:total()+' מתוך 500',line:free?'משחק חופשי':'הסיבובים: '+S.g.map(function(r){return r.pts;}).join(' | '),pic:Share.PIC.map,rows:[S.g.map(function(r){return r.pts>=80?'1':r.pts>=45?'2':'0';})],cta:'אפשר לנצח אותי?'});}
/* the run and the next games, under the map */
function after_(){var b=$('#mge');if(!b||free)return;b.hidden=false;b.querySelector('.in_').replaceChildren(dayEnd('map'));}
var rz;addEventListener('resize',function(){clearTimeout(rz);rz=setTimeout(function(){size();if(phase==='play'&&!pin||phase==='end')fly(home(),0);else kick();},120);});
size();V=home();start(false);if(document.fonts)document.fonts.ready.then(function(){size();if(phase!=='show'&&!pin){V=home();}kick();});
/* for the test script */
MGT.state=function(){return{phase:phase,cur:cur,total:total(),g:S.g,q:S.q,free:free,z:V.z,pin:pin};};MGT.at=function(la,lo){var r=cv.getBoundingClientRect();return{x:r.left+sx(lo),y:r.top+sy(la)};};
})();
