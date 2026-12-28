/* arc-core.js: small canvas engine for the quick games. HOW TO USE
 1  Page: in src/yours.mjs  import {gamePage} from './arcade-core.mjs';  gamePage({slug:'tower',js:['arc-tower.js'],how:['line','line'],desc:'...'})
 2  It puts <div class="arc" id="arc"> on the page, loads this file and yours. Start screen, score, best, pause, sound, full screen, end and share are done here.
 3  Your file:  Arc.game({key:'tower', title:'מגדל אבטיחים', line:'one short line on the start screen', fit:[560,720],
 4    images:{sky:'tw_sky.jpg', hero:{src:'tw_hero.webp', frames:{run1:[x,y,w,h], jump:[x,y,w,h,ax,ay]}}},   // files of art/, ax ay = foot point 0..1 (default .5,1)
 5    init(G){},            // once, pictures are ready
 6    start(G){},           // every new round: reset YOUR state here
 7    update(G,dt){},       // fixed step 1/120 second, only while playing
 8    idle(G,dt){},         // optional, moves the picture behind the start screen
 9    draw(G,c){},          // c = 2d context, units are yours: the rectangle fit is always fully seen
 10   down(G,p){}, move(G,p){}, up(G,p){},   // p={x,y,id,dx,dy,t} finger or mouse, dx dy from the press point, t seconds held
 11   key(G,name,isDown){}, // 'left' 'right' 'up' 'down' 'space' 'enter' or the letter. Return true if you used it
 12   resize(G){} })        // optional
 13 fit:[w,h] : G.scale is chosen so w x h fits. G.w G.h are the real visible size (never smaller than fit). Anchor things to G.w/2, G.h.
 14 Score: G.score=n or G.add(n). G.best is saved for you. low:true = lower is better. unit:'שניות' = word after the score. noScore:true for board games.
 15 End of round: G.over({title:'נגמר',line:'text',win:true}). It stops the game and shows the end screen with again and share.
 16 HUD: G.hud('text') = small extra text at the top (lives, turn, time). G.say('text',sec) = short big message on the picture.
 17 Pictures: G.sprite(c,'hero','run1',x,y,{h:120,rot:0,sx:1,sy:1,flip:false,alpha:1})  x,y = foot point. G.img.sky = the raw Image. G.tile(c,'sky',scrollX,y,h) endless strip.
 18 Camera: G.cam.x G.cam.y. Inside draw use G.world(c,()=>{...}) to draw moved by the camera. Effects are drawn by the engine over your draw, in world units.
 19 Effects: G.burst(x,y,{n:14,color:['#fff','#D9A441'],speed:220,size:5,life:.6,grav:600,ang:-1.57,spread:3.14,kind:'dot'|'spark'|'smoke'|'leaf'|'chip'})
 20   G.ring(x,y,{r:60,color:'#fff',life:.4})  G.pop(x,y,'+5',{color:'#F3D488',size:34})  G.shake(8)  G.flash('#fff',.15)  G.freeze(.06) = stop for a hit
 21 Tween: G.tween(obj,{x:10,y:20},.3,'out',done)   eases: lin in out io back bounce elastic. G.after(sec,fn). Both run on game time and are cleared on a new round.
 22 Sound (off until the player turns it on): G.sfx('jump'|'land'|'pick'|'gem'|'hit'|'break'|'over'|'win'|'click'|'whoosh'|'bounce'|'place', pitch=1)
 23   G.tone({f:440,f2:880,d:.2,type:'triangle',v:.2,at:0})  G.noise({d:.2,f:800,f2:200,q:1,v:.2})  loop: var n=G.hum({f:80}); n.set(f,volume); n.stop()
 24   later:{name:'file'} = pictures that load after the start screen, loaded(G,name){} tells when.  music:{bpm:96,lead:[0,4,7,null,...],bass:[0,null,-5,...],root:220} in the game settings = soft endless tune, half tones from root
 25 Help: G.rnd(a,b) G.int(a,b) G.pick(list) G.clamp(v,a,b) G.lerp(a,b,t) G.damp(a,b,speed,dt) G.calm (person asked for less motion)
 26 Input state: G.keys.left ... and G.ptr {down,x,y}. G.state: 'load' 'ready' 'play' 'pause' 'over'. G.t = game seconds.
 27 Tests: Arc.cur is the running game, Arc.cur.begin() starts, Arc.cur.run(10) plays 10 seconds at once with no drawing.
 28 Board games: set scroll:true to keep the page scrolling on a phone instead of filling the screen when play starts.
 29 Never put text a person typed in with innerHTML. Hebrew text on canvas: G.text(c,'text',x,y,{size:30,color:'#fff',align:'center',weight:800}).
 30 Everything is plain script, no modules. Uses store, el, $ and T from site.js. */
(function(){
var CALM=matchMedia('(prefers-reduced-motion: reduce)').matches,STEP=1/120,TAU=Math.PI*2;
var EASE={lin:function(t){return t;},in:function(t){return t*t*t;},out:function(t){return 1-Math.pow(1-t,3);},io:function(t){return t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;},back:function(t){var c=1.70158;return 1+(c+1)*Math.pow(t-1,3)+c*Math.pow(t-1,2);},
bounce:function(t){var n=7.5625,d=2.75;if(t<1/d)return n*t*t;if(t<2/d)return n*(t-=1.5/d)*t+.75;if(t<2.5/d)return n*(t-=2.25/d)*t+.9375;return n*(t-=2.625/d)*t+.984375;},elastic:function(t){return t===0||t===1?t:Math.pow(2,-10*t)*Math.sin((t*10-.75)*TAU/3)+1;}};
var KEYS={ArrowLeft:'left',ArrowRight:'right',ArrowUp:'up',ArrowDown:'down',' ':'space',Spacebar:'space',Enter:'enter'};
var IC={pause:'M8 5v14M16 5v14',play:'M8 5l11 7-11 7z',on:'M4 9v6h4l5 4V5L8 9zM16.500 8.500a5 5 0 0 1 0 7M19 6a8.500 8.500 0 0 1 0 12',off:'M4 9v6h4l5 4V5L8 9zM17 9.500l5 5M22 9.500l-5 5',full:'M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5',exit:'M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5'};
function svg(n){var s=document.createElementNS('http://www.w3.org/2000/svg','svg'),p=document.createElementNS(s.namespaceURI,'path');s.setAttribute('viewBox','0 0 24 24');s.setAttribute('width','22');s.setAttribute('height','22');s.setAttribute('aria-hidden','true');p.setAttribute('d',IC[n]);p.setAttribute('fill','none');p.setAttribute('stroke','currentColor');p.setAttribute('stroke-width','1.900');p.setAttribute('stroke-linecap','round');p.setAttribute('stroke-linejoin','round');s.append(p);return s;}
/* ---------- sound ---------- */
var AC=null,MAIN=null,NB=null,sound=!!store.get('arc.sound',false);
function wake(){if(!sound)return null;try{if(!AC){AC=new (window.AudioContext||window.webkitAudioContext)();var comp=AC.createDynamicsCompressor();MAIN=AC.createGain();MAIN.gain.value=.7;MAIN.connect(comp);comp.connect(AC.destination);NB=AC.createBuffer(1,AC.sampleRate,AC.sampleRate);var d=NB.getChannelData(0);for(var i=0;i<d.length;i++)d[i]=Math.random()*2-1;}if(AC.state==='suspended')AC.resume();}catch(e){AC=null;}return AC;}
function tone(o){if(!sound||!wake())return;var t=AC.currentTime+(o.at||0),d=o.d||.15,g=AC.createGain(),s=AC.createOscillator(),v=o.v===undefined?.18:o.v;s.type=o.type||'triangle';s.frequency.setValueAtTime(Math.max(20,o.f),t);if(o.f2)s.frequency.exponentialRampToValueAtTime(Math.max(20,o.f2),t+d);g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(v,t+Math.min(.012,d/4));g.gain.exponentialRampToValueAtTime(.0001,t+d);s.connect(g);g.connect(MAIN);s.start(t);s.stop(t+d+.02);}
function noise(o){if(!sound||!wake())return;var t=AC.currentTime+(o.at||0),d=o.d||.2,g=AC.createGain(),s=AC.createBufferSource(),f=AC.createBiquadFilter();s.buffer=NB;s.loop=true;f.type=o.type||'bandpass';f.Q.value=o.q||.8;f.frequency.setValueAtTime(o.f||900,t);if(o.f2)f.frequency.exponentialRampToValueAtTime(o.f2,t+d);g.gain.setValueAtTime(o.v===undefined?.2:o.v,t);g.gain.exponentialRampToValueAtTime(.0001,t+d);s.connect(f);f.connect(g);g.connect(MAIN);s.start(t,Math.random()*.5);s.stop(t+d+.02);}
function hum(o){var n={set:function(){},stop:function(){}};if(!sound||!wake())return n;var g=AC.createGain(),s=o.noise?AC.createBufferSource():AC.createOscillator(),f=AC.createBiquadFilter();f.type='lowpass';f.frequency.value=o.cut||500;g.gain.value=0;if(o.noise){s.buffer=NB;s.loop=true;}else{s.type=o.type||'sawtooth';s.frequency.value=o.f||80;}s.connect(f);f.connect(g);g.connect(MAIN);s.start();n.set=function(fr,v){var t=AC.currentTime;if(o.noise)f.frequency.setTargetAtTime(fr,t,.06);else s.frequency.setTargetAtTime(fr,t,.06);g.gain.setTargetAtTime(v,t,.08);};n.stop=function(){try{g.gain.setTargetAtTime(0,AC.currentTime,.05);s.stop(AC.currentTime+.3);}catch(e){}};return n;}
var SFX={jump:function(p){tone({f:300*p,f2:620*p,d:.17,v:.15});noise({d:.1,f:1800,v:.04});},land:function(p){tone({f:150*p,f2:70,d:.1,type:'sine',v:.24});noise({d:.08,f:500,v:.08});},pick:function(p){tone({f:880*p,d:.07,v:.13});tone({f:1320*p,d:.13,v:.13,at:.055});},gem:function(p){[0,4,7,12].forEach(function(n,i){tone({f:660*p*Math.pow(2,n/12),d:.2,v:.12,at:i*.055});});},hit:function(p){tone({f:200*p,f2:55,d:.25,type:'sawtooth',v:.18});noise({d:.2,f:700,f2:150,v:.28});},break:function(p){noise({d:.24,f:2400*p,f2:500,v:.28,q:.5});tone({f:240*p,f2:90,d:.14,type:'square',v:.07});},over:function(){[7,3,0,-5].forEach(function(n,i){tone({f:330*Math.pow(2,n/12),d:.34,v:.15,at:i*.16});});},win:function(){[0,4,7,12,7,12,16].forEach(function(n,i){tone({f:440*Math.pow(2,n/12),d:.3,v:.15,at:i*.1});});},click:function(){tone({f:520,d:.05,v:.1});},whoosh:function(p){noise({d:.3,f:500*p,f2:2200*p,v:.13,q:1.4});},bounce:function(p){tone({f:210*p,f2:720*p,d:.26,type:'sine',v:.24});},place:function(p){tone({f:420*p,f2:240*p,d:.07,type:'sine',v:.26});noise({d:.04,f:2600,v:.12});}};
/* ---------- game ---------- */
window.Arc={cur:null,game:function(cfg){
var root=$('#'+(cfg.el||'arc'));if(!root)return null;
var bk='arc.'+cfg.key,cv=el('canvas',{class:'arc-cv',tabindex:'0',role:'application','aria-label':cfg.title}),c=cv.getContext('2d',{alpha:false});
var scoreEl=el('b',{class:'arc-sc'}),hudEl=el('span',{class:'arc-ht'}),bestEl=el('span',{class:'arc-bs'}),say=el('div',{class:'arc-say','aria-live':'polite'});
function ibtn(n,l,f){var b=el('button',{type:'button',class:'arc-ib','aria-label':l,onclick:function(e){e.stopPropagation();f();}});b.append(svg(n));return b;}
function swap(b,n,l){b.textContent='';b.append(svg(n));b.setAttribute('aria-label',l);}
var bPause=ibtn('pause','הפסקה',function(){G.state==='pause'?resume():pause();}),bSnd=ibtn(sound?'on':'off',sound?'לכבות צליל':'להדליק צליל',function(){sound=!sound;store.set('arc.sound',sound);swap(bSnd,sound?'on':'off',sound?'לכבות צליל':'להדליק צליל');if(sound){wake();SFX.pick(1);if(G.state==='play')musicOn();}else{musicOff();if(cfg.mute)cfg.mute(G);}}),bFull=ibtn('full','מסך מלא',function(){fill(!root.classList.contains('arc-full'));});
var hud=el('div',{class:'arc-hud'},[el('div',{class:'arc-nums'},[scoreEl,bestEl,hudEl]),el('div',{class:'arc-bts'},[bPause,bSnd,bFull])]);
var ov=el('div',{class:'arc-ov'});root.textContent='';root.append(cv,hud,say,ov);
var G=Arc.cur={cfg:cfg,state:'load',w:cfg.fit[0],h:cfg.fit[1],scale:1,t:0,score:0,best:store.get(bk,null),cam:{x:0,y:0},img:{},frames:{},keys:{},ptr:{down:false,x:0,y:0},calm:CALM,el:root,canvas:cv};
var P=[],TW=[],AF=[],shk=0,fl=null,hold=0,dpr=1,W=0,H=0,last=0,acc=0,slow=0,frames=0,q=1,ptrs={};
G.rnd=function(a,b){return a+Math.random()*(b-a);};G.int=function(a,b){return Math.floor(a+Math.random()*(b-a+1));};G.pick=function(l){return l[Math.floor(Math.random()*l.length)];};G.clamp=function(v,a,b){return v<a?a:v>b?b:v;};G.lerp=function(a,b,t){return a+(b-a)*t;};G.damp=function(a,b,s,dt){return a+(b-a)*(1-Math.exp(-s*dt));};
G.add=function(n){G.score+=n;};G.hud=function(t){if(hudEl.textContent!==t)hudEl.textContent=t;};
var sayT;G.say=function(t,s){say.textContent=t;say.classList.remove('on');say.classList.toggle('num',t.length<3);void say.offsetWidth;say.classList.add('on');clearTimeout(sayT);sayT=setTimeout(function(){say.classList.remove('on');},(s||1.4)*1000);};
G.tone=tone;G.noise=noise;G.hum=hum;G.sfx=function(n,p){if(sound&&SFX[n])SFX[n](p||1);};G.soundOn=function(){return sound;};
G.shake=function(n){if(!CALM)shk=Math.max(shk,n);};G.flash=function(col,s){if(!CALM)fl={c:col||'#fff',t:s||.15,d:s||.15};};G.freeze=function(s){hold=Math.max(hold,s);};
G.tween=function(o,to,d,e,done){var f={};for(var k in to)f[k]=o[k];var w={o:o,f:f,to:to,d:d||.3,t:0,e:EASE[e||'out']||EASE.out,done:done};TW.push(w);return w;};G.after=function(s,fn){AF.push({t:s,fn:fn});};
function put(p){if(P.length<420)P.push(p);}
G.burst=function(x,y,o){o=o||{};var n=o.n||12;if(CALM)n=Math.ceil(n/3);var cl=[].concat(o.color||'#fff'),sp=o.spread===undefined?TAU:o.spread,a0=o.ang===undefined?0:o.ang;for(var i=0;i<n;i++){var a=a0+(Math.random()-.5)*sp,v=(o.speed||200)*(.35+Math.random()*.65);put({k:o.kind||'dot',x:x+(Math.random()-.5)*(o.w||0),y:y+(Math.random()-.5)*(o.hh||0),vx:Math.cos(a)*v+(o.vx||0),vy:Math.sin(a)*v+(o.vy||0),g:o.grav===undefined?500:o.grav,s:(o.size||5)*(.5+Math.random()*.7),c:cl[i%cl.length],t:0,d:(o.life||.6)*(.6+Math.random()*.6),r:Math.random()*TAU,vr:(Math.random()-.5)*9});}};
G.ring=function(x,y,o){o=o||{};put({k:'ring',x:x,y:y,vx:0,vy:0,g:0,s:o.r||60,c:o.color||'#fff',t:0,d:o.life||.4,r:0,vr:0});};
G.pop=function(x,y,t,o){o=o||{};put({k:'text',x:x,y:y,vx:0,vy:-90,g:60,s:o.size||34,c:o.color||'#F3D488',t:0,d:o.life||.9,r:0,vr:0,txt:String(t)});};
G.clear=function(){P.length=0;TW.length=0;AF.length=0;shk=0;fl=null;hold=0;};
function fx(c,dt){var i,p;for(i=P.length-1;i>=0;i--){p=P[i];p.t+=dt;if(p.t>=p.d){P[i]=P[P.length-1];P.pop();continue;}p.vy+=p.g*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.r+=p.vr*dt;var u=1-p.t/p.d;c.globalAlpha=Math.min(1,u*1.8);c.fillStyle=c.strokeStyle=p.c;
if(p.k==='dot'){c.beginPath();c.arc(p.x,p.y,p.s*(.4+.6*u),0,TAU);c.fill();}else if(p.k==='spark'){c.lineWidth=p.s*.5*u+.5;c.beginPath();c.moveTo(p.x,p.y);c.lineTo(p.x-p.vx*.045,p.y-p.vy*.045);c.stroke();}else if(p.k==='smoke'){c.globalAlpha=u*.34;c.beginPath();c.arc(p.x,p.y,p.s*(2.2-u*1.4),0,TAU);c.fill();}else if(p.k==='leaf'){c.save();c.translate(p.x,p.y);c.rotate(p.r);c.scale(1,.35+.3*Math.sin(p.r*2));c.beginPath();c.ellipse(0,0,p.s,p.s*.55,0,0,TAU);c.fill();c.restore();}
else if(p.k==='chip'){c.save();c.translate(p.x,p.y);c.rotate(p.r);c.fillRect(-p.s,-p.s*.5,p.s*2,p.s);c.globalAlpha*=.3;c.fillStyle='#000';c.fillRect(-p.s,p.s*.1,p.s*2,p.s*.4);c.restore();}
else if(p.k==='ring'){c.lineWidth=7*u+.5;c.beginPath();c.arc(p.x,p.y,p.s*(1-u*u),0,TAU);c.stroke();}else if(p.k==='text')G.text(c,p.txt,p.x,p.y,{size:p.s*(p.t<.12?.6+p.t/.12*.5:1.1-Math.min(.1,p.t-.12)),color:p.c,stroke:1});}c.globalAlpha=1;}
G.text=function(c,t,x,y,o){o=o||{};c.font=(o.weight||800)+' '+(o.size||28)+'px '+(o.font||"Heebo,'Noto Sans Hebrew',Arial,sans-serif");c.textAlign=o.align||'center';c.textBaseline=o.base||'middle';c.direction=/[֐-׿]/.test(t)?'rtl':'ltr';if(o.stroke){c.lineJoin='round';c.lineWidth=(o.size||28)*.17;c.strokeStyle='rgba(16,12,8,.75)';c.strokeText(t,x,y);}c.fillStyle=o.color||'#fff';c.fillText(t,x,y);};
G.world=function(c,fn){c.save();c.translate(-G.cam.x,-G.cam.y);fn();c.restore();};
G.sprite=function(c,n,f,x,y,o){o=o||{};var im=G.img[n];if(!im)return;var r=G.frames[n]&&G.frames[n][f]||[0,0,im.width,im.height],h=o.h||(o.w?o.w*r[3]/r[2]:r[3]),k=h/r[3],w=r[2]*k,ax=r[4]===undefined?.5:r[4],ay=r[5]===undefined?1:r[5];c.save();c.translate(x,y);if(o.rot)c.rotate(o.rot);c.scale((o.sx||1)*(o.flip?-1:1),o.sy||1);if(o.alpha!==undefined)c.globalAlpha*=o.alpha;c.drawImage(im,r[0],r[1],r[2],r[3],-w*ax,-h*ay,w,h);c.restore();};
G.tile=function(c,n,sx,y,h,f){var im=typeof n==='string'?G.img[n]:n;if(!im)return;var r=f&&G.frames[n]&&G.frames[n][f]||[0,0,im.width,im.height],w=r[2]*h/r[3],x=-(((sx%w)+w)%w);for(;x<G.w;x+=w)c.drawImage(im,r[0],r[1],r[2],r[3],x,y,w+.6,h);};
/* music */
var mt=null,mi=0,mn=0;function musicOff(){clearInterval(mt);mt=null;}
function musicOn(){if(!cfg.music||mt||!sound||!wake())return;var m=cfg.music,s=60/m.bpm/2;mi=0;mn=AC.currentTime+.1;mt=setInterval(function(){if(!AC)return;if(mn<AC.currentTime-.5)mn=AC.currentTime+.05;while(mn<AC.currentTime+.25){var at=mn-AC.currentTime,l=m.lead&&m.lead[mi%m.lead.length],b=m.bass&&m.bass[mi%m.bass.length],r=m.root||220;if(l!==null&&l!==undefined)tone({f:r*2*Math.pow(2,l/12),d:s*2.4,v:.045,type:'triangle',at:at});if(b!==null&&b!==undefined)tone({f:r/2*Math.pow(2,b/12),d:s*2.8,v:.09,type:'sine',at:at});mi++;mn+=s;}},90);}
/* size */
function size(){var b=root.getBoundingClientRect();if(!b.width||!b.height)return;W=b.width;H=b.height;dpr=Math.min(2,window.devicePixelRatio||1)*q;cv.width=Math.round(W*dpr);cv.height=Math.round(H*dpr);var f=cfg.fit;G.scale=Math.min(W/f[0],H/f[1]);G.w=W/G.scale;G.h=H/G.scale;if(cfg.resize&&G.state!=='load')cfg.resize(G);if(G.state!=='load')render(0);}
G.size=size;G.q=1;if(window.ResizeObserver)new ResizeObserver(size).observe(root);else addEventListener('resize',size);
var phone=function(){return matchMedia('(max-width:760px),(max-height:500px)').matches;};
function fill(on,quiet){root.classList.toggle('arc-full',on);document.documentElement.classList.toggle('arc-lock',on);swap(bFull,on?'exit':'full',on?'לצאת ממסך מלא':'מסך מלא');try{if(on&&!quiet&&!phone()&&document.documentElement.requestFullscreen)document.documentElement.requestFullscreen().catch(function(){});if(!on&&document.fullscreenElement)document.exitFullscreen().catch(function(){});}catch(e){}size();}
document.addEventListener('fullscreenchange',function(){if(!document.fullscreenElement&&!phone()&&root.classList.contains('arc-full'))fill(false,true);});
/* loop */
function sim(dt){G.t+=dt;var i,w;for(i=TW.length-1;i>=0;i--){w=TW[i];w.t+=dt;var u=Math.min(1,w.t/w.d),e=w.e(u);for(var k in w.to)w.o[k]=w.f[k]+(w.to[k]-w.f[k])*e;if(u>=1){TW.splice(i,1);if(w.done)w.done();}}for(i=AF.length-1;i>=0;i--){AF[i].t-=dt;if(AF[i].t<=0){var fn=AF[i].fn;AF.splice(i,1);fn();}}cfg.update(G,dt);}
var shown=null;function nums(){if(cfg.noScore)return;var s=Math.floor(G.score);if(s!==shown){shown=s;scoreEl.textContent=s.toLocaleString('he-IL');}}
function render(dt){var k=G.scale*dpr;c.setTransform(k,0,0,k,0,0);c.globalAlpha=1;if(shk>.2){c.translate((Math.random()-.5)*shk,(Math.random()-.5)*shk);}cfg.draw(G,c,dt);c.save();c.translate(-G.cam.x,-G.cam.y);fx(c,dt);c.restore();if(fl){fl.t-=dt;if(fl.t<=0)fl=null;else{c.globalAlpha=fl.t/fl.d*.34;c.fillStyle=fl.c;c.fillRect(-20,-20,G.w+40,G.h+40);c.globalAlpha=1;}}nums();}
function loop(ts){requestAnimationFrame(loop);if(G.state==='load')return;var d=Math.min(.1,(ts-last)/1000);last=ts;if(document.hidden)return;if(d<=0)return;
[1/60,1/120,1/90,1/30].forEach(function(s){if(Math.abs(d-s)<.0016)d=s;});
if(G.state==='play'){if(d>.024)slow++;if(++frames>=40){if(slow>26&&q>.45){q-=.2;G.q=q;size();}slow=frames=0;}}
shk*=Math.exp(-9*d);
if(G.state==='play'){if(hold>0)hold-=d;else{acc+=d;var n=0;while(acc>=STEP-1e-6&&n<12){sim(STEP);acc-=STEP;n++;if(G.state!=='play'||hold>0){acc=0;break;}}if(n>=12)acc=0;}render(d);}
else if(G.state==='over')render(d);else if(G.state==='ready'&&!CALM&&cfg.idle){cfg.idle(G,d);render(d);}}
G.run=function(s){for(var i=0;i<s*120&&G.state==='play';i++)sim(STEP);render(0);return G.state;};
G.stepOnce=function(){if(G.state==='play')sim(STEP);};
/* screens */
function bests(){var b=G.best;bestEl.textContent=b===null||cfg.noScore?'':'שיא '+b.toLocaleString('he-IL');}
function screen(cls,kids){ov.className='arc-ov on '+cls;ov.textContent='';ov.append(el('div',{class:'arc-pn'},kids));}
function gbtn(t,f,k){return el('button',{type:'button',class:'btn big '+(k||''),text:t,onclick:function(e){e.stopPropagation();wake();G.sfx('click');f();}});}
function ready(){G.state='ready';root.classList.remove('arc-on');if(cfg.start)cfg.start(G);bests();var b=gbtn('לשחק',begin);var k=[el('h2',{text:cfg.title}),el('p',{text:cfg.line||''})];if(cfg.menu)k.push(cfg.menu(G));k.push(b);if(G.best!==null&&!cfg.noScore)k.push(el('small',{text:'השיא שלך: '+G.best.toLocaleString('he-IL')+(cfg.unit?' '+cfg.unit:'')}));screen('arc-st',k);size();render(0);}
function begin(){G.clear();G.t=0;G.score=0;G.keys={};G.ptr.down=false;ptrs={};G.cam.x=G.cam.y=0;acc=0;shown=null;say.classList.remove('on');G.hud('');ov.className='arc-ov';ov.textContent='';root.classList.add('arc-on');if(phone()&&!cfg.scroll)fill(true,true);size();G.state='play';if(cfg.start)cfg.start(G);swap(bPause,'pause','הפסקה');musicOn();cv.focus({preventScroll:true});}
G.begin=begin;
function pause(){if(G.state!=='play')return;G.state='pause';musicOff();if(cfg.mute)cfg.mute(G);swap(bPause,'play','להמשיך');var b=gbtn('להמשיך',resume);screen('arc-ps',[el('h2',{text:'הפסקה'}),b,gbtn('להתחיל מחדש',begin,'night')]);b.focus({preventScroll:true});}
function resume(){if(G.state!=='pause')return;ov.className='arc-ov';ov.textContent='';G.state='play';acc=0;swap(bPause,'pause','הפסקה');musicOn();cv.focus({preventScroll:true});}
G.pause=pause;G.resume=resume;
G.over=function(o){if(G.state!=='play')return;o=o||{};G.state='over';musicOff();if(cfg.mute)cfg.mute(G);var s=Math.floor(G.score),neu=!cfg.noScore&&o.save!==false&&(G.best===null?s>0:cfg.low?s<G.best:s>G.best);if(neu){G.best=s;store.set(bk,s);}G.sfx(o.win||neu?'win':'over');
setTimeout(function(){if(G.state!=='over')return;bests();root.classList.remove('arc-on');var k=[el('h2',{text:o.title||(o.win?'ניצחון':'נגמר הסיבוב')})];if(!cfg.noScore)k.push(el('div',{class:'arc-big'},[el('b',{text:s.toLocaleString('he-IL')}),el('span',{text:cfg.unit||'נקודות'})]));if(o.line)k.push(el('p',{text:o.line}));if(!cfg.noScore)k.push(el('small',{text:neu?'שיא חדש שלך':G.best===null?'':'השיא שלך: '+G.best.toLocaleString('he-IL')}));
var b=gbtn('עוד סיבוב',begin);k.push(b,gbtn('לשתף תוצאה',function(){share(s,o);},'night'));if(root.classList.contains('arc-full')&&phone())k.push(el('button',{type:'button',class:'arc-lk',text:'חזרה לעמוד',onclick:function(){fill(false,true);}}));screen('arc-en',k);b.focus({preventScroll:true});},o.wait===undefined?650:o.wait*1000);};
function share(s,o){var t=o.share||(cfg.noScore?'שיחקתי ב'+cfg.title+' במרפסת. בואו לנסות':'עשיתי '+s.toLocaleString('he-IL')+' '+(cfg.unit||'נקודות')+' ב'+cfg.title+'. מי עושה יותר?'),u=location.href.split('#')[0].split('?')[0];if(navigator.share)navigator.share({text:t,url:u}).catch(function(){});else if(navigator.clipboard)navigator.clipboard.writeText(t+' '+u).then(function(){T('הועתק. אפשר להדביק בהודעה');}).catch(function(){T('לא הצלחנו להעתיק');});else T(t);}
/* input */
function pos(e){var b=cv.getBoundingClientRect();return{x:(e.clientX-b.left)/G.scale,y:(e.clientY-b.top)/G.scale};}
cv.addEventListener('pointerdown',function(e){if(G.state!=='play'||e.button>0)return;e.preventDefault();wake();try{cv.setPointerCapture(e.pointerId);}catch(x){}var p=pos(e);ptrs[e.pointerId]={x0:p.x,y0:p.y,t0:G.t};G.ptr.down=true;G.ptr.x=p.x;G.ptr.y=p.y;if(cfg.down)cfg.down(G,{x:p.x,y:p.y,id:e.pointerId,dx:0,dy:0,t:0});});
cv.addEventListener('pointermove',function(e){var p=pos(e),s=ptrs[e.pointerId];G.ptr.x=p.x;G.ptr.y=p.y;if(G.state==='play'&&cfg.move&&(s||e.pointerType==='mouse'))cfg.move(G,{x:p.x,y:p.y,id:e.pointerId,dx:s?p.x-s.x0:0,dy:s?p.y-s.y0:0,t:s?G.t-s.t0:0,down:!!s});});
function up(e){var s=ptrs[e.pointerId];if(!s)return;delete ptrs[e.pointerId];G.ptr.down=Object.keys(ptrs).length>0;var p=pos(e);if(G.state==='play'&&cfg.up)cfg.up(G,{x:p.x,y:p.y,id:e.pointerId,dx:p.x-s.x0,dy:p.y-s.y0,t:G.t-s.t0});}
cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);cv.addEventListener('contextmenu',function(e){e.preventDefault();});
function name(e){return KEYS[e.key]||(e.key||'').toLowerCase();}
addEventListener('keydown',function(e){if(e.ctrlKey||e.metaKey||e.altKey)return;var k=name(e),inB=e.target!==cv&&/^(BUTTON|A|INPUT|SELECT|TEXTAREA)$/.test(e.target.tagName);if(k==='escape'&&G.state!=='play'&&root.classList.contains('arc-full')){fill(false);return;}if(k==='p'||k==='escape'){if(G.state==='play')pause();else if(G.state==='pause')resume();return;}if(G.state!=='play'||inB)return;var r=e.repeat;G.keys[k]=true;var used=KEYS[e.key]&&k!=='enter';if(!r&&cfg.key)used=cfg.key(G,k,true)||used;if(used)e.preventDefault();});
addEventListener('keyup',function(e){var k=name(e);if(!G.keys[k])return;G.keys[k]=false;if(G.state==='play'&&cfg.key)cfg.key(G,k,false);});
document.addEventListener('visibilitychange',function(){if(document.hidden)pause();});addEventListener('blur',function(){if(G.state==='play'&&!cfg.scroll)pause();});
/* load */
bests();screen('arc-st',[el('h2',{text:cfg.title}),el('p',{text:'טוען'})]);var list=Object.keys(cfg.images||{});
Promise.all(list.map(function(k){return new Promise(function(ok){var v=cfg.images[k],im=new Image();im.decoding='async';im.onload=function(){G.img[k]=im;if(v.frames)G.frames[k]=v.frames;ok();};im.onerror=function(){ok();};im.src=(window.BASE||'./')+'img/'+(v.src||v);});}).concat([document.fonts&&document.fonts.ready])).then(function(){if(Object.keys(G.img).length<list.length){screen('arc-st',[el('h2',{text:cfg.title}),el('p',{text:'חלק מהתמונות לא נטענו.'}),gbtn('לנסות שוב',function(){location.reload();})]);return;}size();if(cfg.init)cfg.init(G);ready();requestAnimationFrame(function(t){last=t;loop(t);});Object.keys(cfg.later||{}).forEach(function(k){var im=new Image();im.onload=function(){G.img[k]=im;if(cfg.loaded)cfg.loaded(G,k);};im.src=(window.BASE||'./')+'img/'+cfg.later[k];});});
return G;}};
})();
