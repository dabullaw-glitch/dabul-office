// Kingdom stage: one canvas on the whole screen, one loop, pictures, movement helpers, particles, touch, sound. A place is an object {enter,leave,draw(dt),tap(x,y),drag(dx,dy),zoom(k,x,y)}
(function(){
var calm=matchMedia('(prefers-reduced-motion: reduce)').matches,cv=$('#kv'),cx=cv.getContext('2d',{alpha:false});
var G=window.G={cv:cv,cx:cx,W:0,H:0,dpr:1,t:0,slow:1,place:null,calm:calm,paused:false,P:[],tws:[],sh:0,night:0,IMG:BASE+'img/'};
// ---- pictures
var I={};
G.img=function(n){var o=I[n];if(o)return o;o=I[n]=new Image();o.decoding='async';o.src=G.IMG+n;o.p=new Promise(function(r){o.onload=function(){(o.decode?o.decode():Promise.resolve()).catch(function(){}).then(function(){o.ok=1;r(o);});};o.onerror=function(){r(o);};});return o;};
G.load=function(l,f){var n=0;return Promise.all(l.map(function(x){return G.img(x).p.then(function(){n++;if(f)f(n/l.length);});}));};
// a pose of a character. o:{sc,flip,rot,al,look,white} x,y = feet
var tint={};
function tinted(sp,look){var k=sp+look;if(tint[k])return tint[k];var im=G.img(sp+'.webp');if(!im.ok)return im;var c=document.createElement('canvas');c.width=im.naturalWidth;c.height=im.naturalHeight;var x=c.getContext('2d');x.drawImage(im,0,0);x.globalCompositeOperation='source-atop';
if(look==='flash'){x.fillStyle='#fff';x.fillRect(0,0,c.width,c.height);}
else if(look==='white'){x.globalCompositeOperation='saturation';x.fillStyle='#888';x.fillRect(0,0,c.width,c.height);x.globalCompositeOperation='soft-light';x.fillStyle='#fff';x.fillRect(0,0,c.width,c.height);x.fillRect(0,0,c.width,c.height);x.globalCompositeOperation='screen';x.fillStyle='#39434d';x.fillRect(0,0,c.width,c.height);x.globalCompositeOperation='destination-in';x.drawImage(im,0,0);}
else if(look==='gold'){x.globalCompositeOperation='color';x.fillStyle='#D08A28';x.fillRect(0,0,c.width,c.height);x.globalCompositeOperation='overlay';x.fillStyle='rgba(255,226,160,.75)';x.fillRect(0,0,c.width,c.height);x.globalCompositeOperation='screen';x.fillStyle='#3A2308';x.fillRect(0,0,c.width,c.height);x.globalCompositeOperation='destination-in';x.drawImage(im,0,0);}
else if(look==='dark'){x.globalCompositeOperation='multiply';x.fillStyle='#8a6a78';x.fillRect(0,0,c.width,c.height);x.globalCompositeOperation='destination-in';x.drawImage(im,0,0);}
return tint[k]=c;}
G.pose=function(sp,p,x,y,o){o=o||{};var a=KWA[sp][p]||KWA[sp].idle;if(!a)return;var im=o.look?tinted(sp,o.look):G.img(sp+'.webp');if(im.ok===undefined&&im.tagName==='IMG')return;var s=o.sc||1;cx.save();cx.translate(x,y);if(o.rot)cx.rotate(o.rot);cx.scale((o.flip?-1:1)*s*(o.sx||1),s*(o.sy||1));if(o.al!==undefined)cx.globalAlpha*=o.al;cx.drawImage(im,a[0],a[1],a[2],a[3],-a[4],-a[5],a[2],a[3]);if(o.white>0){cx.globalAlpha*=o.white;cx.drawImage(tinted(sp,'flash'),a[0],a[1],a[2],a[3],-a[4],-a[5],a[2],a[3]);}cx.restore();};
G.shadow=function(x,y,w,al){cx.save();cx.translate(x,y);cx.scale(1,.2);var g=cx.createRadialGradient(0,0,0,0,0,w);g.addColorStop(0,'rgba(0,0,0,'+(al||.5)+')');g.addColorStop(1,'rgba(0,0,0,0)');cx.fillStyle=g;cx.fillRect(-w,-w,w*2,w*2);cx.restore();};
var glows={};
G.glow=function(x,y,r,col,al){var k=col,c=glows[k];if(!c){c=glows[k]=document.createElement('canvas');c.width=c.height=128;var q=c.getContext('2d'),g=q.createRadialGradient(64,64,0,64,64,64);g.addColorStop(0,'rgba('+col+',1)');g.addColorStop(.35,'rgba('+col+',.42)');g.addColorStop(1,'rgba('+col+',0)');q.fillStyle=g;q.fillRect(0,0,128,128);}cx.save();cx.globalCompositeOperation='lighter';cx.globalAlpha=al;cx.drawImage(c,x-r,y-r,r*2,r*2);cx.restore();};
// ---- movement over time. all of it stops when the game is paused
var E=G.E={o:function(t){return 1-Math.pow(1-t,3);},i:function(t){return t*t*t;},io:function(t){return t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;},l:function(t){return t;},b:function(t){var c=1.70158;return 1+(c+1)*Math.pow(t-1,3)+c*Math.pow(t-1,2);}};
G.tw=function(ms,f,e){return new Promise(function(r){G.tws.push({t:0,d:Math.max(1,ms),f:f,e:e||E.io,r:r,s:G.place});});};
G.to=function(o,v,ms,e){var a={};for(var k in v)a[k]=o[k]||0;return G.tw(ms,function(p){for(var k in v)o[k]=a[k]+(v[k]-a[k])*p;},e);};
G.wait=function(ms){return G.tw(ms,function(){},E.l);};
// ---- particles. screen units
G.spark=function(x,y,n,col,o){o=o||{};if(calm)n=Math.min(n,6);for(var i=0;i<n;i++){var a=o.a===undefined?Math.random()*6.283:o.a+(Math.random()-.5)*(o.w||1),v=(o.v||300)*(.3+Math.random());G.P.push({x:x+(Math.random()-.5)*(o.r||0),y:y+(Math.random()-.5)*(o.r||0),vx:Math.cos(a)*v,vy:Math.sin(a)*v-(o.up||60),l:1,d:1/((o.life||.6)*(.6+Math.random()*.8)),c:col[i%col.length],g:o.g===undefined?700:o.g,s:(o.s||3)*(.5+Math.random()),k:o.k||0,add:o.add});}if(G.P.length>420)G.P.splice(0,G.P.length-420);};
G.fx=function(o){o.l=1;G.P.push(o);};
function parts(dt){var A=[];for(var i=0;i<G.P.length;i++){var p=G.P[i];p.l-=p.d*dt;if(p.l<=0)continue;A.push(p);p.vy=(p.vy||0)+(p.g||0)*dt;p.x+=(p.vx||0)*dt;p.y+=(p.vy||0)*dt;
if(p.k==='slash'){var t=1-p.l;cx.save();cx.globalCompositeOperation='lighter';cx.translate(p.x,p.y);cx.rotate(p.rot);cx.scale(p.dir,1);cx.lineCap='round';for(var j=0;j<3;j++){cx.globalAlpha=p.l*(1-j*.25);cx.strokeStyle=j?p.c:'#fff';cx.lineWidth=(j?p.r*.2*j:p.r*.07)*p.l;cx.beginPath();cx.ellipse(0,0,p.r*(1+j*.05),p.r*.62,0,-2.2+t*1.1,-1.4+t*2.7);cx.stroke();}cx.restore();}
else if(p.k==='ring'){cx.save();cx.globalCompositeOperation='lighter';cx.globalAlpha=p.l;cx.strokeStyle=p.c;cx.lineWidth=p.w*p.l;cx.beginPath();cx.ellipse(p.x,p.y,p.r*(1-p.l*p.l)+4,(p.r*(1-p.l*p.l)+4)*(p.fl||1),0,0,6.283);cx.stroke();cx.restore();}
else if(p.k==='puff'){cx.globalAlpha=p.l*p.al;var r=p.r*(1.6-p.l*.9);cx.fillStyle=p.c;cx.beginPath();cx.arc(p.x,p.y,r,0,6.283);cx.fill();}
else if(p.k==='txt'){var q=Math.min(1,(1-p.l)*9),z=p.s*(1+.5*(1-q)*(p.big?1:.5));cx.globalAlpha=Math.min(1,p.l*2.4);cx.font='800 '+z+'px '+G.font;cx.textAlign='center';cx.direction='rtl';cx.lineJoin='round';if(!p.hw)p.hw=cx.measureText(p.t).width/2+z*.15;p.x=Math.max(p.hw+4,Math.min(G.W-p.hw-4,p.x));cx.lineWidth=z*.2;cx.strokeStyle='rgba(20,10,6,.92)';cx.strokeText(p.t,p.x,p.y);cx.fillStyle=p.c;cx.fillText(p.t,p.x,p.y);}
else{cx.globalAlpha=Math.min(1,p.l*1.6);cx.strokeStyle=p.c;cx.lineWidth=p.s;cx.lineCap='round';if(p.add)cx.globalCompositeOperation='lighter';cx.beginPath();cx.moveTo(p.x,p.y);cx.lineTo(p.x-p.vx*.022-.1,p.y-p.vy*.022);cx.stroke();cx.globalCompositeOperation='source-over';}cx.globalAlpha=1;}G.P=A;}
G.text=function(x,y,t,c,s,big){G.fx({k:'txt',x:x,y:y,t:String(t),c:c||'#fff',s:s||30,big:big,vy:-70,g:60,d:big?.85:1.05});};
G.shake=function(v){if(!calm)G.sh=Math.max(G.sh,v);};
// ---- weather in front of a scene
G.weather=function(kind,dt,N){if(calm)return;var w=G.we;if(!w||w.k!==kind||w.W!==G.W){w=G.we={k:kind,W:G.W,a:[]};for(var i=0;i<N;i++)w.a.push({x:Math.random(),y:Math.random(),z:.4+Math.random()*.9,p:Math.random()*9});}
w.a.forEach(function(p){if(kind==='snow'){p.y+=dt*.09*p.z;p.x-=dt*.05*p.z;cx.globalAlpha=.75*p.z;cx.fillStyle='#fff';cx.beginPath();cx.arc(((p.x%1+1)%1)*G.W+Math.sin(G.t+p.p)*8,(p.y%1)*G.H,p.z*2.3,0,6.283);cx.fill();}
else if(kind==='sand'){p.x+=dt*.32*p.z;cx.globalAlpha=.3*p.z;cx.strokeStyle='#F4C58A';cx.lineWidth=p.z*1.4;var X=(p.x%1)*G.W*1.2-G.W*.1,Y=(.35+p.y*.65)*G.H+Math.sin(G.t*2+p.p)*6;cx.beginPath();cx.moveTo(X,Y);cx.lineTo(X-26*p.z,Y-2);cx.stroke();}
else if(kind==='fire'){p.x+=Math.sin(G.t*.5+p.p)*dt*.02;p.y+=Math.cos(G.t*.4+p.p*2)*dt*.016;var a=.5+.5*Math.sin(G.t*2.2+p.p*3);G.glow(((p.x%1+1)%1)*G.W,((p.y%1+1)%1)*G.H*.85,9*p.z,'255,214,120',a*.9);}
else if(kind==='ember'){p.y-=dt*.07*p.z;p.x+=Math.sin(G.t+p.p)*dt*.02;var b=((p.y%1)+1)%1;G.glow(((p.x%1+1)%1)*G.W,b*G.H,5*p.z,'255,150,60',.8*b);}
else if(kind==='leaf'||kind==='petal'||kind==='conf'){p.y+=dt*.05*p.z;p.x-=dt*.045;cx.save();cx.translate(((p.x%1+1)%1)*G.W,(p.y%1)*G.H);cx.rotate(G.t*p.z+p.p);cx.globalAlpha=.8;cx.fillStyle=(kind==='petal'?['#F6C9D2','#FBE6EA','#E9A5B6']:kind==='conf'?['#E3B255','#C0492E','#6FA8D8','#8FC98A','#B48AE0']:['#B5702A','#8E3B22','#C9963A'])[Math.floor(p.p)%(kind==='conf'?5:3)];cx.beginPath();cx.ellipse(0,0,5*p.z,2.2*p.z,0,0,6.283);cx.fill();cx.restore();}});cx.globalAlpha=1;};
// ---- the loop
function size(){var r=cv.getBoundingClientRect();G.W=Math.round(r.width);G.H=Math.round(r.height);G.dpr=Math.min(G.low?1:2,window.devicePixelRatio||1);if(G.W*G.H*G.dpr*G.dpr>3.4e6)G.dpr=Math.max(1,Math.sqrt(3.4e6/(G.W*G.H)));cv.width=Math.round(G.W*G.dpr);cv.height=Math.round(G.H*G.dpr);G.up=G.H>G.W*1.05;if(G.place&&G.place.size)G.place.size();}
addEventListener('resize',function(){setTimeout(size,30);});
var last=0,slowN=0;
G.step=function(dt){G.t+=dt;for(var i=0,L=G.tws.slice();i<L.length;i++){var w=L[i];w.t+=dt*1000;var p=Math.min(1,w.t/w.d);w.f(w.e(p),p);if(p>=1){G.tws.splice(G.tws.indexOf(w),1);w.r();}}
cx.setTransform(G.dpr,0,0,G.dpr,0,0);cx.globalAlpha=1;var s=G.sh;if(s>.4){cx.fillStyle='#0B0A09';cx.fillRect(0,0,G.W,G.H);cx.translate((Math.random()-.5)*s,(Math.random()-.5)*s);G.sh*=Math.pow(.0025,dt);}else G.sh=0;
if(G.place)G.place.draw(dt);parts(dt);if(G.place&&G.place.over)G.place.over(dt);};
function loop(n){requestAnimationFrame(loop);var raw=(n-last)/1000;last=n;if(G.paused||G.manual||document.hidden)return;var dt=Math.min(.05,raw)*G.slow;G.step(dt);if(raw>.045&&raw<.5){if(++slowN>90&&!G.low){G.low=1;size();}}else if(slowN>0)slowN-=.25;}
G.start=function(){G.font=getComputedStyle(document.body).fontFamily;size();requestAnimationFrame(loop);};
// ---- touch: tap, drag, two finger or wheel zoom
var pts={},moved=0,lastD=0,down=0;
function at(e){var r=cv.getBoundingClientRect();return{x:e.clientX-r.left,y:e.clientY-r.top};}
cv.addEventListener('pointerdown',function(e){pts[e.pointerId]=at(e);moved=0;down=performance.now();lastD=0;try{cv.setPointerCapture(e.pointerId);}catch(x){}if(G.place&&G.place.press)G.place.press(at(e).x,at(e).y);});
cv.addEventListener('pointermove',function(e){var a=pts[e.pointerId];if(!a)return;var b=at(e),k=Object.keys(pts);if(k.length>1){var o=pts[k[0]===String(e.pointerId)?k[1]:k[0]],d=Math.hypot(b.x-o.x,b.y-o.y);if(lastD&&G.place&&G.place.zoom)G.place.zoom(d/lastD,(b.x+o.x)/2,(b.y+o.y)/2);lastD=d;moved=99;}else{moved+=Math.abs(b.x-a.x)+Math.abs(b.y-a.y);if(moved>9&&G.place&&G.place.drag)G.place.drag(b.x-a.x,b.y-a.y);}pts[e.pointerId]=b;});
function up(e){var a=pts[e.pointerId];delete pts[e.pointerId];lastD=0;if(G.place&&G.place.up)G.place.up();if(!a||e.type==='pointercancel')return;if(moved<=9&&G.place&&G.place.tap)G.place.tap(a.x,a.y);else if(G.place&&G.place.drop)G.place.drop();}
cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);
cv.addEventListener('wheel',function(e){if(G.place&&G.place.zoom){e.preventDefault();var p=at(e);G.place.zoom(Math.pow(1.0014,-e.deltaY),p.x,p.y);}},{passive:false});
// ---- going from place to place: dark curtain that opens like an eye
G.go=function(p,o){if(G.going)return Promise.resolve();G.going=1;if(window.KW)KW.busy=0;o=o||{};G.tws=G.tws.filter(function(w){return w.keep;});var c=$('#kc');c.textContent='';if(o.title){c.append(el('b',{class:'gt',text:o.title}));if(o.sub)c.append(el('span',{text:o.sub}));}c.hidden=false;void c.offsetWidth;c.classList.add('on');
return new Promise(function(r){setTimeout(function(){var old=G.place;if(old&&old.leave)old.leave();G.P=[];G.we=null;G.slow=1;G.sh=0;Promise.resolve(p.ready?p.ready():0).then(function(){G.place=p;document.body.dataset.place=p.id;if(p.size)p.size();if(p.enter)p.enter();setTimeout(function(){c.classList.remove('on');G.going=0;setTimeout(function(){if(!c.classList.contains('on'))c.hidden=true;r();if(p.opened)p.opened();},calm?0:430);},o.title&&!calm?760:80);});},calm?0:400);});};
// ---- sound, made on the spot
var A=null,M=null,noiseB=null;
function ac(){if(!A){A=new(window.AudioContext||window.webkitAudioContext)();M=A.createGain();M.gain.value=.55;var c=A.createDynamicsCompressor();M.connect(c);c.connect(A.destination);noiseB=A.createBuffer(1,A.sampleRate,A.sampleRate);var d=noiseB.getChannelData(0);for(var i=0;i<d.length;i++)d[i]=Math.random()*2-1;}if(A.state==='suspended')A.resume();return A;}
function tone(f,at,len,v,ty,to){var t=A.currentTime+.005+at,o=A.createOscillator(),g=A.createGain();o.type=ty||'sine';o.frequency.setValueAtTime(f,t);if(to)o.frequency.exponentialRampToValueAtTime(to,t+len);g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(v,t+.008);g.gain.exponentialRampToValueAtTime(.0001,t+len);o.connect(g);g.connect(M);o.start(t);o.stop(t+len+.05);}
function noise(at,len,v,ty,fr,q,to){var t=A.currentTime+.005+at,o=A.createBufferSource(),f=A.createBiquadFilter(),g=A.createGain();o.buffer=noiseB;f.type=ty;f.frequency.setValueAtTime(fr,t);if(to)f.frequency.exponentialRampToValueAtTime(to,t+len);f.Q.value=q||.8;g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0001,t+len);o.connect(f);f.connect(g);g.connect(M);o.start(t,Math.random()*.4,len+.05);}
var S={swing:function(){noise(0,.24,.5,'bandpass',500,1.1,1700);},hit:function(){noise(0,.17,.9,'lowpass',800);tone(150,0,.2,.7,'sine',46);noise(.01,.07,.3,'highpass',2600);},
crit:function(){noise(0,.3,1,'lowpass',1000);tone(115,0,.42,.9,'sine',32);[1830,2740,4120].forEach(function(f,i){tone(f,.01,.45-i*.08,.1,'triangle');});},
block:function(){[1240,1963,2871,4310].forEach(function(f,i){tone(f*(1+Math.random()*.02),0,.55-i*.1,.15-i*.025,'triangle');});noise(0,.05,.6,'highpass',3000);},
perfect:function(){[1568,2093,3136].forEach(function(f,i){tone(f,i*.03,.8,.13,'triangle');});noise(0,.06,.7,'highpass',2500);tone(90,0,.25,.6,'sine',40);},
miss:function(){noise(0,.26,.32,'bandpass',700,2,300);},roar:function(){noise(0,.9,.6,'lowpass',420,2,120);tone(95,0,.9,.4,'sawtooth',48);tone(61,.05,.95,.35,'square',38);},warn:function(){tone(220,0,.13,.2,'square');tone(220,.17,.13,.2,'square');},
arrow:function(){noise(0,.14,.4,'bandpass',2600,3,900);tone(170,.13,.12,.5,'sine',70);},heal:function(){[392,494,587,784].forEach(function(f,i){tone(f,i*.07,.5,.13);});},coin:function(){[1568,2093,2637].forEach(function(f,i){tone(f,i*.06,.3,.11,'triangle');});},
up:function(){[392,494,587,784,988].forEach(function(f,i){tone(f,i*.09,.7,.13,'triangle');tone(f/2,i*.09,.6,.08);});},win:function(){[294,370,440,587,740,880].forEach(function(f,i){tone(f,i*.13,1.1,.14,'triangle');tone(f/2,i*.13,1,.07);});},lose:function(){[294,277,233,196].forEach(function(f,i){tone(f,i*.24,.8,.15,'triangle');});},
tick:function(){tone(880,0,.05,.09,'triangle');},open:function(){noise(0,.35,.25,'lowpass',500);tone(180,0,.3,.14,'sine',120);},hoof:function(){noise(0,.05,.28,'lowpass',420+Math.random()*160,1);},stone:function(){noise(0,.3,.8,'lowpass',500,1,120);},bell:function(){[523,659,1046,1568].forEach(function(f,i){tone(f,0,2.2-i*.3,.12-i*.02);});},ice:function(){noise(0,1.7,.5,'highpass',1800,1,5200);},boom:function(){tone(60,0,.7,.9,'sine',26);noise(0,.6,.8,'lowpass',300);}};
G.pluck=function(f){if(!Shell.sound||G.manual)return;try{ac();tone(f,0,.9,.22,'triangle');tone(f*2,0,.5,.07,'sine');tone(f*3,.005,.25,.03,'sine');}catch(e){}};
G.snd=function(k){if(!Shell.sound||G.manual)return;try{ac();S[k]&&S[k]();}catch(e){}};
Shell.on('pause',function(){G.paused=true;});Shell.on('resume',function(){if(!document.hidden)G.paused=false;});
})();
