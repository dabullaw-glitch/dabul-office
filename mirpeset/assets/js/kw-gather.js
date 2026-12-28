// fishing, mining and gathering: three small games of touch on one stage. what is caught goes to the store of the workshop
(function(){
var W=KW,K=window.K,s=K.s,D=K.D,cx=G.cx,IW=1920,IH=1088;
var IC={fish:'M3 12c4-6 10-6 14-1l4-4v10l-4-4c-4 5-10 5-14-1zM8 11h.01',mine:'M4 9c5-5 11-5 16 0M12 6v15',herb:'M12 21V10M12 13C7 13 5 9 5 5c5 0 7 3 7 8zM12 11c0-5 3-7 7-7 0 5-3 7-7 7z'};
for(var ik in IC)W.IC['g_'+ik]=IC[ik];
var LAND={kw_g_glade:['kw_g_glade.jpg',900],kw_g_fish:['kw_g_fish.jpg',980],kw_g_mine:['kw_g_mine.jpg',960]};
// ---- the way in: buttons on the sheet of a place, a ride if needed
W.gatherBtns=function(id){var g=D.GP[id];if(!g||s.lvl<2&&s.c.wins<2)return null;return el('div',{class:'w-two'},Object.keys(g).map(function(t){var a=K.sup(id,t),q=D.TR[t],b=W.btn(q.v,function(){goto(id,t);},{sub:a.n?(a.n===1?'נשארה פעם אחת':'נשארו '+a.n+' פעמים'):'עוד '+(a.t<=1?'דקה':a.t+' דקות'),dis:!a.n,id:'wg_'+t});b.classList.add('gt');b.prepend(W.ico('g_'+t,26));return b;}));};
async function goto(id,t){W.shut(1);if(W.map.byId[id].isl===2){if(s.un.at!==id)await W.unGo(id);W.gather(id,t);return;}if(W.map.byId[id].isl){if(s.is.at!==id&&W.isGo)await W.isGo(id);W.gather(id,t);return;}var M=W.map,p=M.byId[id],f=M.byId[s.at]||M.byId.city;if(s.at!==id){var P=M.route(f,p);s.at=id;K.save();if(P&&P.len>30)await M.go(P);}W.gather(id,t);}
W.gather=function(id,t){if(!K.supUse(id,t))return W.map.byId[id].isl===2?W.toUnder(id):W.map.byId[id].isl?W.toIsles(id):W.toMap(id);var p=W.map.byId[id];return G.go(A.init(id,t,p),{title:D.TR[t].n,sub:p.n});};
// ---- the stage they share
var A={id:'gather'},g,H;
A.init=function(id,t,p){A.live=0;A.pid=id;A.t=t;A.p=p;A.q=D.GP[id][t];A.got={};A.end=0;A.on=0;A.x2=0;A.tl=s.tl[D.TR[t].tl];A.bg={fish:'kw_g_fish',mine:'kw_g_mine',herb:'kw_g_glade'}[t];g=GAME[t];return A;};
A.ready=function(){var f=D.TR[A.t].f,l=[LAND[A.bg][0]];for(var i=1;i<=4;i++)l.push('kwy_'+f+i+'.webp');l.push('kwy_x3.webp','kwy_bad.webp');return G.load(l);};
A.size=function(){var up=G.up;A.k=Math.max(G.W/IW,G.H/IH);A.ox=Math.min(0,Math.max(G.W-IW*A.k,G.W/2-LAND[A.bg][1]*A.k));A.oy=(G.H-IH*A.k)/2;if(A.live&&g.size)g.size();};
A.enter=function(){A.end=0;A.on=0;A.got={};A.fl=[];A.best='';W.noq=true;W.hud();H=el('div',{id:'wgt'},[el('div',{class:'w-gtop'},[el('button',{type:'button',class:'w-bk',id:'wgx',onclick:function(){finish(1);}},[W.ico('back',18),'לסיים']),el('b',{id:'wgn'}),el('div',{class:'w-gc',id:'wgc'})]),el('p',{id:'wgm',role:'status'}),el('div',{class:'w-gl',id:'wgl'}),el('div',{id:'wgb'})]);$('#kw').append(H);A.size();g.enter();A.live=1;list();};
A.opened=async function(){var k='t_'+A.t+(A.t==='fish'?2:'');if(!s[k]){s[k]=1;K.save();for(var i=0;i<g.teach.length;i++)await teach(g.teach[i][0],g.teach[i][1]);}A.on=1;g.start();};
A.leave=function(){A.on=0;A.live=0;A.end=1;W.noq=false;if(H)H.remove();H=null;if(A.r)A.r=null;};
function teach(a,b){return new Promise(function(r){var n=el('div',{class:'w-teach'},[el('b',{text:a}),el('p',{text:b}),W.btn('הבנתי',function(){n.remove();r();},{cls:'gold',id:'wgot'})]);H.append(n);});}
function msg(t,c){var m=$('#wgm');if(m){m.textContent=t||'';m.className=c||'';}}
function cnt(t){var n=$('#wgn');if(n)n.textContent=t;}
function add(id,n){A.got[id]=(A.got[id]||0)+(n||1);list(id);}
function list(hot){var l=$('#wgl');if(!l)return;l.textContent='';Object.keys(A.got).sort().forEach(function(k){var m=W.mat(k,A.got[k]);if(k===hot)m.classList.add('hot');l.append(m);});}
// what was caught flies to the list
function fly(id,x,y,z){var im=G.img('kwy_'+id+'.webp');A.fl=A.fl||[];A.fl.push({id:id,x:x,y:y,x0:x,y0:y,t:0,z:z||70});}
function flies(dt){if(!A.fl)return;A.fl=A.fl.filter(function(f){f.t+=dt*1.7;if(f.t>=1){add(f.id,f.n||1);G.snd('coin');return false;}var e=f.t*f.t*(3-2*f.t),tx=G.W/2,ty=G.H-60,x=f.x0+(tx-f.x0)*e,y=f.y0+(ty-f.y0)*e-Math.sin(e*3.14)*90;spr(f.id,x,y,f.z*(1-.45*e),0);return true;});}
function spr(id,x,y,h,rot,al,fx){var im=G.img('kwy_'+id+'.webp');if(!im.ok)return;var k=h/Math.max(im.naturalHeight,im.naturalWidth*.62),w=im.naturalWidth*k,hh=im.naturalHeight*k;cx.save();cx.translate(x,y);if(rot)cx.rotate(rot);if(fx)cx.scale(fx,1);if(al!==undefined)cx.globalAlpha*=al;cx.drawImage(im,-w/2,-hh/2,w,hh);cx.restore();}
function finish(q){if(A.end)return;A.end=1;A.on=0;msg('');var l=Object.keys(A.got).sort().map(function(k){return[k,A.got[k]];});(A.fl||[]).forEach(function(f){var e=l.filter(function(z){return z[0]===f.id;})[0];if(e)e[1]++;else l.push([f.id,1]);});A.fl=[];if(g.stop)g.stop();$('#wgl').textContent='';$('#wgx').hidden=true;cnt('');
// a little more from the way
if(l.length){if(A.t==='herb'){l.push(['x1',1+K.rnd(2)]);}if(Math.random()<.07+.02*A.q){var am=l.filter(function(z){return z[0]==='x3';})[0];if(am)am[1]++;else l.push(['x3',1]);}}
var r=K.gather(A.t,l),lv=K.plv(A.t),a=K.sup(A.pid,A.t),up=0;if(l.length)up=K.gain(Math.round(K.xunit()*.25*Math.min(5,r.x/4)),0);W.hud();if(r.up||up)G.snd('up');else G.snd(l.length?'win':'tick');
W.sheet({t:l.length?'זה מה שהבאת':'הפעם בידיים ריקות',sub:A.p.n,lock:1,quiet:1,cls:'low end gth',body:[l.length?W.gotm(l):el('p',{text:'קורה גם לטובים. המקום לא בורח.'}),el('div',{class:'w-tool'},[el('div',{class:'w-hd'},[el('b',{text:D.TR[A.t].n+', דרגה '+lv.l}),r.up?el('em',{text:'עלית דרגה!'}):el('small',{text:lv.l<20?lv.x+' מתוך '+lv.n:''})]),el('i',{class:'w-bar'},[el('u',{style:'width:'+(lv.l<20?lv.x/lv.n*100:100)+'%'})])]),A.best?el('p',{class:'w-mem',text:A.best}):'',UI.level(up)],
foot:[W.btn(a.n?'עוד פעם':'המקום נח, עוד '+(a.t<=1?'דקה':a.t+' דקות'),function(){W.shut(1);W.gather(A.pid,A.t);},{cls:'gold',dis:!a.n,sub:a.n?(a.n===1?'נשארה פעם אחת':'נשארו '+a.n+' פעמים'):null,id:'wagain'}),el('div',{class:'w-two'},[W.btn('למפה',function(){W.shut(1);A.p.isl===2?W.toUnder():A.p.isl?W.toIsles():W.toMap();},{id:'wend'}),W.btn('לסדנה',function(){W.shut(1);W.room('work');})])]});A.best='';}
A.finish=finish;
A.draw=function(dt){var im=G.img(LAND[A.bg][0]);cx.fillStyle='#0E0B09';cx.fillRect(0,0,G.W,G.H);if(im.ok)cx.drawImage(im,A.ox,A.oy,IW*A.k,IH*A.k);if(!A.live)return;g.draw(dt);flies(dt);
var t=cx.createLinearGradient(0,0,0,150);t.addColorStop(0,'rgba(10,8,6,.8)');t.addColorStop(1,'rgba(10,8,6,0)');cx.fillStyle=t;cx.fillRect(0,0,G.W,150);t=cx.createLinearGradient(0,G.H-150,0,G.H);t.addColorStop(0,'rgba(10,8,6,0)');t.addColorStop(1,'rgba(10,8,6,.85)');cx.fillStyle=t;cx.fillRect(0,G.H-150,G.W,150);};
A.over=function(dt){if(A.live&&g.over)g.over(dt);};
A.press=function(x,y){if(A.on&&g.press)g.press(x,y);};A.up=function(){if(g&&g.up)g.up();};A.tap=function(x,y){if(A.on&&g.tap)g.tap(x,y);};
function pt(x,y){return{x:A.ox+x*A.k,y:A.oy+y*A.k};}
var GAME={};
// ==================== fishing
(function(){
var F,WT={f1:[90,620],f2:[500,4200],f3:[1200,9800],f4:[300,2400]};
function water(){return{y0:A.oy+400*A.k,y1:G.H-(G.up?150:110)};}
function newFish(far){var id=K.gpick('fish',A.q),r=+id[1],w=water(),d=.12+Math.random()*.8;return{id:id,r:r,x:far?(Math.random()<.5?-80:G.W+80):Math.random()*G.W,y:w.y0+(w.y1-w.y0)*d,d:Math.random()<.5?-1:1,v:18+Math.random()*22+r*4,sz:[0,34,46,60,50][r]*(.85+Math.random()*.35),p:Math.random()*9,al:far?0:1,h:0};}
GAME.fish={teach:[['נוגעים במים','הפיתיון נוחת שם, והדגים הקרובים מתקרבים. צל גדול הוא דג גדול'],['כשמופיע סימן קריאה, נוגעים','המצוף שוקע והדג על הקרס. יש זמן, לא צריך למהר'],['מחזיקים את האצבע כדי למשוך','כתוב "למשוך"? מחזיקים. כתוב "להרפות"? מרימים את האצבע, ואז מחזיקים שוב']],
enter:function(){F={b:4+(A.tl>=3?1:0)+(A.tl>=5?1:0),ph:'aim',fish:[],t:0,ten:0,dist:1};for(var i=0;i<6;i++)F.fish.push(newFish());GAME.fish.F=F;cnt('פיתיונות: '+F.b);msg('');
var b=$('#wgb');b.append(el('button',{type:'button',class:'w-pull',id:'wpull',hidden:''},[el('b',{text:'למשוך'}),el('small',{text:'לוחצים ומחזיקים'})]));b=$('#wpull');b.addEventListener('pointerdown',function(e){e.preventDefault();try{b.setPointerCapture(e.pointerId);}catch(x){}F.hold=1;});['pointerup','pointercancel'].forEach(function(n){b.addEventListener(n,function(){F.hold=0;});});
// a long press on a phone must not open the menu of the browser and drop the line
['touchstart','touchmove','contextmenu','selectstart'].forEach(function(n){b.addEventListener(n,function(e){e.preventDefault();},{passive:false});});},
start:function(){msg('איפה לזרוק?');},
press:function(x,y){if(F.ph==='reel')F.hold=1;else if(F.ph==='bite')hook();else if(F.ph==='nib'){if(F.t<F.nt*.98)msg('עוד רגע... מחכים לסימן');}},
up:function(){if(F)F.hold=0;},stop:function(){F.ph='';$('#wpull').hidden=true;},
tap:function(x,y){if(F.ph!=='aim')return;var w=water();y=Math.max(w.y0+14,Math.min(w.y1,y));F.ph='fly';F.bx=x;F.by=y;F.t=0;msg('');G.snd('swing');},
draw:function(dt){F.t+=dt;var w=water(),t=G.t,i;
// the light on the water
for(i=0;i<22;i++){var a=Math.sin(t*(1.1+i*.11)+i*1.9);if(a<.3)continue;G.glow((i*167%1000)/1000*G.W,w.y0+((i*311%1000)/1000)*(w.y1-w.y0)*.8,10+i%5*4,'255,205,140',(a-.3)*.5);}
F.fish.forEach(function(f){var T=null;if(F.f===f&&F.ph!=='reel'){T={x:F.bx+f.d*-14,y:F.by+16};}
if(T){var dx=T.x-f.x,dy=T.y-f.y,dd=Math.hypot(dx,dy),v=F.ph==='bite'?0:Math.min(dd*1.7,46+f.r*12);if(dd>4){f.x+=dx/dd*v*dt;f.y+=dy/dd*v*dt;if(Math.abs(dx)>6)f.d=dx<0?-1:1;}}
else if(f.run){f.x+=f.d*260*dt;f.al-=dt*1.2;}
else if(F.f!==f){f.x+=f.d*f.v*dt;f.y+=Math.sin(t*.7+f.p)*5*dt;if(f.x<-90)f.d=1;if(f.x>G.W+90)f.d=-1;if(Math.random()<dt*.06)f.d*=-1;f.al=Math.min(1,f.al+dt*.7);}
if(F.f===f&&F.ph==='reel')return;var z=(f.y-w.y0)/(w.y1-w.y0),h=f.sz*(.62+.55*z);shade(f,h);});
F.fish=F.fish.filter(function(f){return f.al>-.1;});while(F.fish.length<6)F.fish.push(newFish(1));
if(F.ph==='fly'){var u=Math.min(1,F.t/.55),o=rod();F.cx=o.x+(F.bx-o.x)*u;F.cy=o.y+(F.by-o.y)*u-Math.sin(u*3.14)*170;if(u>=1){F.ph='wait';F.t=0;plop(F.bx,F.by,1);G.snd('miss');msg('מחכים...');F.f=null;F.w=.5+Math.random()*.5;}}
else if(F.ph==='wait'){F.cx=F.bx;F.cy=F.by+Math.sin(t*2)*2;if(!F.f&&F.t>F.w){var b=null,bd=1e9;F.fish.forEach(function(f){if(f.run||f.x<20||f.x>G.W-20)return;var d=Math.hypot(f.x-F.bx,(f.y-F.by)*1.5)*(1+f.r*.08);if(d<bd){bd=d;b=f;}});if(b&&(bd<(G.up?150:220)||F.t>3)){F.f=b;}}
if(F.f&&Math.hypot(F.f.x-F.bx,F.f.y-F.by)<34){F.ph='nib';F.t=0;F.n=1+K.rnd(3);F.nt=.5+Math.random()*.7;}}
else if(F.ph==='nib'){F.cx=F.bx;F.dip=Math.max(0,(F.dip||0)-dt*5);F.cy=F.by+Math.sin(t*2)*2+F.dip*9;if(F.t>F.nt){F.t=0;if(F.n-->0){F.dip=1;plop(F.bx,F.by,.35);G.snd('tick');F.nt=.45+Math.random()*.9;}else{F.ph='bite';F.win=[0,2.6,2.4,2.1,1.9][F.f.r];plop(F.bx,F.by,1.3);G.snd('warn');msg('עכשיו! לגעת במסך','red');G.shake(5);}}}
else if(F.ph==='bite'){F.cx=F.bx+Math.sin(t*30)*2;F.cy=F.by+20;if(F.t>F.win){lost('הוא ברח. נוגעים כשמופיע סימן הקריאה');}}
else if(F.ph==='reel')reel(dt,w);
else if(F.ph==='show'){}
line();
if(F.ph==='bite'){var bs=1+.12*Math.sin(t*14),bx=Math.max(50,Math.min(G.W-50,F.bx)),by=Math.max(210,F.by-78);G.glow(bx,by,90,'255,190,90',.8);cx.save();cx.translate(bx,by);cx.scale(bs,bs);cx.fillStyle='#D8341E';cx.strokeStyle='#FFE9B0';cx.lineWidth=4;cx.beginPath();cx.arc(0,0,34,0,6.283);cx.fill();cx.stroke();cx.fillStyle='#FFF4D6';cx.fillRect(-4,-19,8,24);cx.beginPath();cx.arc(0,14,5,0,6.283);cx.fill();cx.restore();}
if(F.ph==='show'){var c=F.c,q=Math.min(1,F.t/.5),e=G.E.o(q);G.glow(G.W/2,G.H*.42,230*e,c.r===4?'150,190,255':c.r===3?'255,200,110':'255,240,210',.5*e);var fy=G.H*.42+(1-e)*(F.by-G.H*.42),fx=G.W/2+(1-e)*(F.bx-G.W/2);spr(c.id,fx,fy+Math.sin(t*2)*5,Math.min(210,G.W*.42)*e,Math.sin(t*9)*.05*(F.t<1.2?1:0),1);}},
over:function(){if(F.ph!=='reel')return;var w=Math.min(420,G.W-40),x=(G.W-w)/2,y=G.up?150:112;bar(x,y,w,18,F.ten);cx.globalAlpha=.95;cx.fillStyle='rgba(12,9,8,.75)';cx.fillRect(x,y+30,w,9);cx.fillStyle='#8FE0C8';var d=1-Math.min(1,F.dist);cx.fillRect(x+w-w*d,y+30,w*d,9);cx.globalAlpha=1;cx.save();cx.font='700 14px '+(G.font||'sans-serif');cx.textAlign='right';cx.direction='rtl';cx.textBaseline='alphabetic';cx.shadowColor='#000';cx.shadowBlur=5;cx.fillStyle='#F6E7C4';cx.fillText('המתח של החוט',x+w,y-9);cx.fillText('הדג מתקרב',x+w,y+56);cx.restore();}};
function bar(x,y,w,h,v){cx.fillStyle='rgba(12,9,8,.8)';cx.fillRect(x-3,y-3,w+6,h+6);var l=cx.createLinearGradient(x+w,0,x,0);l.addColorStop(0,'#5E9A5A');l.addColorStop(.5,'#E3C15A');l.addColorStop(.78,'#E8803A');l.addColorStop(1,'#D8341E');cx.fillStyle=l;cx.globalAlpha=.35;cx.fillRect(x,y,w,h);cx.globalAlpha=1;var q=Math.min(1,v)*w;cx.fillRect(x+w-q,y,q,h);cx.fillStyle='#fff';cx.fillRect(x+w-q-2,y-5,4,h+10);cx.strokeStyle=v>.8&&Math.sin(G.t*24)>0?'#FF6A4A':'rgba(243,212,136,.7)';cx.lineWidth=2;cx.strokeRect(x-3,y-3,w+6,h+6);}
function shade(f,h){var im=G.img('kwy_'+f.id+'.webp');if(!im.ok)return;var c=dark(f.id),k=h/c.height*(f.id==='f1'||f.id==='f3'?.8:1),a=Math.max(0,f.al)*(.42+.12*Math.sin(G.t*1.3+f.p));cx.save();cx.translate(f.x,f.y);cx.scale(f.d<0?1:-1,.62);cx.rotate(Math.sin(G.t*3+f.p)*.05);cx.globalAlpha=a;cx.drawImage(c,-c.width*k/2,-c.height*k/2,c.width*k,c.height*k);cx.restore();if(f.r===4)G.glow(f.x,f.y,h*.8,'150,190,255',.3*Math.max(0,f.al));}
var DK={};function dark(id){if(DK[id])return DK[id];var im=G.img('kwy_'+id+'.webp'),c=document.createElement('canvas');c.width=im.naturalWidth+16;c.height=im.naturalHeight+16;var x=c.getContext('2d');x.filter='blur(3px)';x.drawImage(im,8,8);x.filter='none';x.globalCompositeOperation='source-in';x.fillStyle='#04161C';x.fillRect(0,0,c.width,c.height);return DK[id]=c;}
function rod(){var x=G.up?G.W*.9:G.W*.74,y=G.H-(G.up?150:120),bend=F.ph==='reel'?F.ten:0;return{x:x-80*A.k*2-(bend*46),y:y-190*A.k*1.5+bend*70,bx:x+70,by:G.H+20};}
function line(){var o=rod(),c=cx;c.save();c.lineCap='round';c.strokeStyle='#2A1A0E';c.lineWidth=9;c.beginPath();c.moveTo(o.bx,o.by);c.quadraticCurveTo(o.bx-20,o.y+120,o.x,o.y);c.stroke();c.strokeStyle=['','#C9A664','#A9743A','#D08A55','#D5DDE6','#A9C8FF'][A.tl];c.lineWidth=5;c.beginPath();c.moveTo(o.bx,o.by);c.quadraticCurveTo(o.bx-20,o.y+120,o.x,o.y);c.stroke();c.fillStyle='#E3B255';c.beginPath();c.arc(o.x,o.y,4,0,6.283);c.fill();
if(['fly','wait','nib','bite','reel'].indexOf(F.ph)>=0){var sag=F.ph==='reel'?6*(1-F.ten):60;c.strokeStyle=F.ph==='reel'&&F.ten>.8?'rgba(255,130,100,.95)':'rgba(255,250,235,.75)';c.lineWidth=1.6;c.beginPath();c.moveTo(o.x,o.y);c.quadraticCurveTo((o.x+F.cx)/2,(o.y+F.cy)/2+sag,F.cx,F.cy);c.stroke();if(F.ph!=='reel'){c.save();c.beginPath();c.rect(0,0,G.W,F.ph==='bite'?F.by-2:F.by+3+(F.ph==='fly'?999:0));c.clip();c.fillStyle='#F2EADA';c.beginPath();c.ellipse(F.cx,F.cy-6,7,10,0,0,6.283);c.fill();c.fillStyle='#C0392B';c.beginPath();c.ellipse(F.cx,F.cy-10,7,7,0,3.14,6.283);c.fill();c.fillRect(F.cx-1,F.cy-24,2,10);c.restore();}}c.restore();}
function plop(x,y,k){G.fx({k:'ring',x:x,y:y,r:70*k,w:4,c:'#EAF7F4',d:1.2,fl:.36});G.fx({k:'ring',x:x,y:y,r:36*k,w:3,c:'#EAF7F4',d:1.7,fl:.36});if(k>.5)G.spark(x,y,12*k,['#fff','#BFE6EE'],{v:220*k,a:-1.57,w:1.6,s:2.4,g:900});}
function used(){F.b--;cnt('פיתיונות: '+F.b);if(F.b<=0){F.ph='rest';setTimeout(function(){finish();},900);}else{F.ph='rest';setTimeout(function(){if(A.end)return;F.ph='aim';msg('איפה לזרוק?');},700);}}
function lost(t){msg(t);G.snd('miss');if(F.f){F.f.run=1;F.f.al=1;}F.f=null;$('#wpull').hidden=true;used();}
function hook(){F.ph='reel';F.t=0;F.ten=.3;F.dist=1;F.hold=0;F.sg=0;F.st=1.3+Math.random();F.ov=0;F.gr=0;say(0);G.snd('perfect');plop(F.bx,F.by,1.4);$('#wpull').hidden=false;F.f.h=1;}
function say(g){msg(g?'להרפות!':'למשוך!',g?'red':'gold');var b=$('#wpull');b.classList.toggle('no',!!g);$('b',b).textContent=g?'להרפות!':'למשוך';$('small',b).textContent=g?'להרים את האצבע':'לוחצים ומחזיקים';}
// the rule is exactly what is written: hold on "pull", lift on "let go". pulling at a quiet time never breaks the line, and there is half a second to react
function reel(dt,w){var f=F.f,easy=.08*(A.tl-1);F.st-=dt;if(F.st<0){F.sg=!F.sg;F.gr=.55;F.st=F.sg?.9+Math.random()*(.3+f.r*.12):1.5+Math.random()*1.4;say(F.sg);if(F.sg)G.snd('warn');}
F.gr=Math.max(0,F.gr-dt);
if(F.hold){if(F.sg){if(!F.gr)F.ten+=([0,.55,.7,.85,1][f.r]-easy)*dt;F.dist-=.04*dt;}else{F.ten+=(.55-F.ten)*Math.min(1,dt*2.2);F.dist-=([0,.42,.37,.32,.28][f.r]+.02*(A.tl-1))*dt;}}else{F.ten-=.9*dt;F.dist=Math.min(1,F.dist+(F.sg?.03:.015)*dt);}
F.ten=Math.max(0,F.ten);var o=rod(),d=Math.max(0,F.dist);F.cx=o.x+(F.bx-o.x)*Math.min(1.1,.25+d*.75)+Math.sin(G.t*(F.sg?9:2.4))*(F.sg?34:12);F.cy=Math.min(w.y1,w.y0+(Math.max(F.by,w.y0+60)-w.y0)*(.4+.6*d)+(1-d)*(w.y1-w.y0)*.5);
if(Math.random()<dt*(F.sg?16:4))G.spark(F.cx,F.cy,F.sg?6:3,['#fff','#BFE6EE'],{v:F.sg?260:140,a:-1.57,w:2,s:2.2,g:900});if(Math.random()<dt*3)G.fx({k:'ring',x:F.cx,y:F.cy,r:44,w:3,c:'#EAF7F4',d:1.4,fl:.36});
f.x=F.cx;f.y=F.cy+12;f.d=Math.sin(G.t*(F.sg?9:2.4)+1.5)>0?-1:1;shade(f,f.sz);
if(F.ten>=1){F.ov+=dt;G.shake(3);if(F.ov>.5){G.snd('crit');lost('החוט נקרע. כשכתוב להרפות, מרימים את האצבע');return;}}else F.ov=0;if(F.dist<=0)land(f);}
function land(f){F.ph='show';F.t=0;F.bx=F.cx;F.by=F.cy;F.c=f;$('#wpull').hidden=true;plop(F.cx,F.cy,1.8);G.snd('up');F.fish.splice(F.fish.indexOf(f),1);F.f=null;var r=WT[f.id],g=Math.round(r[0]+(r[1]-r[0])*Math.pow(Math.random(),1.8)),rec=!s.rec[f.id]||g>s.rec[f.id];if(rec){if(s.rec[f.id])A.best='שיא חדש: '+D.MT[f.id][0]+', '+W.kg(g);s.rec[f.id]=g;}
msg(D.MT[f.id][0]+', '+W.kg(g)+(rec?'. שיא!':''),f.r>2?'red gold':'gold');setTimeout(function(){if(A.end){return;}fly(f.id,G.W/2,G.H*.42,Math.min(210,G.W*.42));used();},1500);}
})();
// ==================== mining
(function(){
var M;
function area(){return{x0:Math.max(30,A.ox+190*A.k),x1:Math.min(G.W-30,A.ox+1730*A.k),y0:Math.max(140,A.oy+150*A.k),y1:Math.min(G.H-190,A.oy+920*A.k)};}
function lay(){var a=area(),n=M.N.length,cols=G.up?2:3,rows=Math.ceil(n/cols),w=(a.x1-a.x0)/cols,h=(a.y1-a.y0)/rows;M.N.forEach(function(o,i){var c=i%cols,r=Math.floor(i/cols);o.r=Math.min(w,h)*.36*o.z;o.x=a.x0+w*(c+.5)+o.jx*w*.16;o.y=a.y0+h*(r+.5)+o.jy*h*.14;});}
GAME.mine={teach:[['מחפשים את הנצנוץ','מכה בדיוק עליו שווה שלוש מכות רגילות, והוא זז לגוש אחר'],['מספר המכות מוגבל','גושים נדירים קשים יותר. בוחרים על מה לעבוד']],
enter:function(){M={h:14+2*(A.tl-1),N:[],cb:0,dust:0};for(var i=0;i<8;i++){var id=K.gpick('mine',A.q),r=+id[1];M.N.push({id:id,r:r,q:r,hp:[0,4,6,9,13][r],mx:[0,4,6,9,13][r],z:.86+Math.random()*.3,jx:Math.random()*2-1,jy:Math.random()*2-1,rot:Math.random()*1.2-.6,ck:[],hit:0});}M.N.forEach(function(o){o.rk=o.r;});GAME.mine.M=M;lay();cnt('מכות: '+M.h);},
size:lay,start:function(){msg('איפה הנצנוץ?');shine();},stop:function(){M.g=null;},
tap:function(x,y){if(M.h<=0||M.wait)return;M.h--;cnt('מכות: '+M.h);var o=null;M.N.forEach(function(n){if(n.hp>0&&Math.hypot(n.x-x,n.y-y)<n.r*1.12)o=n;});var good=M.g&&M.g.o===o&&o&&Math.hypot(M.g.x-x,M.g.y-y)<(G.up?36:40);
M.pk={x:x,y:y,t:0,s:good};if(!o){G.snd('stone');M.cb=0;G.spark(x,y,10,['#8A4A34','#5E2E22','#C97F5A'],{v:220,s:3});G.shake(3);msg('זה רק סלע');}
else{M.cb=good?M.cb+1:0;var d=good?3+Math.floor((A.tl-1)/2)+(M.cb>=3?1:0):1;o.hp-=d;o.hit=1;o.ck.push({a:Math.random()*6.283,l:.5+Math.random()*.5,b:Math.random()*1.4-.7});if(good)o.ck.push({a:Math.random()*6.283,l:.9,b:.4});G.snd(good?'crit':'block');G.shake(good?9:4);G.spark(x,y,good?30:12,good?['#fff','#FFE9A8','#FFB54A']:['#D9A06A','#C9B48A','#8A4A34'],{v:good?460:260,s:good?3.4:2.6,add:good});G.text(x,y-30,d,good?'#FFD27A':'#F2EADA',good?38:26,good);if(good&&M.cb>=3)G.text(x,y-74,M.cb+' ברצף!','#8FE0C8',24);msg('');
if(o.hp<=0)brk(o);if(good)shine(o);}
if(M.h<=0||M.N.every(function(n){return n.hp<=0;})){M.wait=1;M.g=null;var all=M.N.every(function(n){return n.hp<=0;});if(all){msg('כל הקיר נקי!','gold');G.snd('up');setTimeout(function(){if(!A.end)fly('x3',G.W/2,G.H*.4,80);},300);}setTimeout(function(){finish();},all?1700:1200);}},
draw:function(dt){if(M.g&&A.on){M.g.t+=dt;if(M.g.t>M.g.l)shine(M.g.o);}
for(var j=0;j<2;j++){var L=pt([160,1770][j],[340,350][j]);G.glow(L.x,L.y,210*A.k*(1+.07*Math.sin(G.t*9+j*2)),'255,170,80',.42);}
M.N.forEach(function(o){if(o.hp<=0){var e=o.r;cx.save();cx.translate(o.x,o.y);var h=cx.createRadialGradient(0,0,0,0,0,e);h.addColorStop(0,'rgba(16,6,4,.88)');h.addColorStop(.7,'rgba(24,9,6,.6)');h.addColorStop(1,'rgba(24,9,6,0)');cx.fillStyle=h;cx.fillRect(-e,-e,e*2,e*2);cx.restore();return;}
o.hit=Math.max(0,o.hit-dt*6);var q=o.r;cx.save();cx.translate(o.x+Math.sin(G.t*70)*o.hit*3,o.y);var g2=cx.createRadialGradient(0,0,q*.5,0,0,q*1.35);g2.addColorStop(0,'rgba(18,6,4,.85)');g2.addColorStop(1,'rgba(18,6,4,0)');cx.fillStyle=g2;cx.fillRect(-q*1.4,-q*1.4,q*2.8,q*2.8);cx.restore();spr(o.id,o.x+Math.sin(G.t*70)*o.hit*3,o.y,q*1.75,o.rot*.4,1);
cx.save();cx.translate(o.x,o.y);cx.lineCap='round';o.ck.forEach(function(c){cx.strokeStyle='rgba(8,4,3,.85)';cx.lineWidth=3;cx.beginPath();cx.moveTo(0,0);var x1=Math.cos(c.a)*q*c.l*.5,y1=Math.sin(c.a)*q*c.l*.5;cx.lineTo(x1,y1);cx.lineTo(x1+Math.cos(c.a+c.b)*q*c.l*.4,y1+Math.sin(c.a+c.b)*q*c.l*.4);cx.stroke();cx.strokeStyle='rgba(255,210,150,.25)';cx.lineWidth=1;cx.stroke();});cx.restore();
if(o.ck.length){var w=q*1.1;cx.fillStyle='rgba(12,9,8,.8)';cx.fillRect(o.x-w/2-1,o.y+q*.92-1,w+2,7);cx.fillStyle=D.MC[+o.id[1]];cx.fillRect(o.x+w/2-w*o.hp/o.mx,o.y+q*.92,w*o.hp/o.mx,5);}
if(o.id==='o4')G.glow(o.x,o.y,q*1.1,'110,140,255',.25+.1*Math.sin(G.t*2));});
if(M.g){var a=M.g,u=a.t/a.l,al=Math.min(1,a.t*8)*(u>.75?(1-u)*4:1),R=15+4*Math.sin(G.t*9);G.glow(a.x,a.y,46,'255,235,170',.75*al);cx.save();cx.translate(a.x,a.y);cx.rotate(G.t*1.2);cx.globalAlpha=al;cx.fillStyle='#fff';for(var i=0;i<4;i++){cx.rotate(1.5708);cx.beginPath();cx.moveTo(0,-R*1.7);cx.lineTo(3.2,-3.2);cx.lineTo(-3.2,-3.2);cx.fill();}cx.beginPath();cx.arc(0,0,4,0,6.283);cx.fill();cx.restore();cx.globalAlpha=1;}
if(M.pk){M.pk.t+=dt*5;if(M.pk.t<1)pick(M.pk);}
if(!G.calm&&Math.random()<dt*2)G.fx({k:'puff',x:Math.random()*G.W,y:G.H*.2,r:3,al:.25,c:'#D9A06A',d:.3,vy:26});}};
function pick(p){var a=-1.1+Math.min(1,p.t*1.6)*1.1,k=G.up?.8:1;cx.save();cx.translate(p.x,p.y);cx.scale(k,k);cx.rotate(a);cx.globalAlpha=1-Math.max(0,p.t-.6)*2.5;cx.lineCap='round';cx.strokeStyle='#3A2413';cx.lineWidth=12;cx.beginPath();cx.moveTo(26,-10);cx.lineTo(140,62);cx.stroke();cx.strokeStyle='#8A5A2E';cx.lineWidth=8;cx.stroke();cx.fillStyle=['','#8D8A85','#A7ADB5','#C6CED8','#E9EEF5','#A9C8FF'][A.tl];cx.strokeStyle='#23262B';cx.lineWidth=2;cx.beginPath();cx.moveTo(-6,4);cx.quadraticCurveTo(12,-34,52,-52);cx.quadraticCurveTo(34,-22,36,2);cx.quadraticCurveTo(26,-10,-6,4);cx.closePath();cx.fill();cx.stroke();cx.restore();}
function shine(not){var l=M.N.filter(function(n){return n.hp>0&&n!==not;});if(!l.length)l=M.N.filter(function(n){return n.hp>0;});if(!l.length){M.g=null;return;}var o=l[K.rnd(l.length)],a=Math.random()*6.283,d=o.r*.5*Math.random();M.g={o:o,x:o.x+Math.cos(a)*d,y:o.y+Math.sin(a)*d,t:0,l:1.5-.05*A.q};}
function brk(o){G.snd('stone');G.shake(14);var c={1:['#D08A55','#8FB0A0','#7A4028'],2:['#A7ADB5','#6A5A50','#D5DDE6'],3:['#E9EEF5','#AEB7C2','#fff'],4:['#5A7BFF','#A9C8FF','#fff']}[+o.id[1]];G.spark(o.x,o.y,46,c,{v:520,s:5});G.fx({k:'ring',x:o.x,y:o.y,r:o.r*2,w:9,c:'#FFD27A',d:1.7});for(var i=0;i<5;i++)G.fx({k:'puff',x:o.x+(Math.random()-.5)*o.r,y:o.y+(Math.random()-.5)*o.r,r:22,al:.4,c:'#8A5A44',d:1.2,vy:-20});var n=+o.id[1]<3?2:1;for(i=0;i<n;i++)(function(i){setTimeout(function(){if(!A.end)fly(o.id,o.x,o.y,64);else add(o.id);},i*160);})(i);}
})();
// ==================== gathering
(function(){
var E,ND=[0,4,4,3,2];function tx(x,y,s,c,z,b){G.text(Math.max(86,Math.min(G.W-86,x)),y,s,c,z,b);}
function spots(){var c=G.up?3:6,r=G.up?4:3,y0=G.H*(G.up?.36:.42),y1=G.H-(G.up?175:130),l=[];for(var i=0;i<r;i++)for(var j=0;j<c;j++)l.push({x:G.W*(j+.5)/c+((i%2?1:-1)*G.W/c*.12),y:y0+(y1-y0)*(i+.6)/r,z:.72+.4*(i/(r-1))});E.S=l;E.P.forEach(function(p){var q=l[p.i%l.length];p.x=q.x;p.y=q.y;p.z=q.z;});}
GAME.herb={teach:[['נוגעים בצמחים לפני שהם נובלים','כמה צמחים מאותו סוג הם צרור אחד. שלושה זהים ברצף נותנים צרור במתנה'],['בקוצים לא נוגעים','הם עולים בזמן']],
enter:function(){E={t:21+3*A.tl,P:[],n:0,sp:.3,part:{},last:'',row:0};spots();GAME.herb.E=E;cnt('');},size:spots,
start:function(){msg('ללקט!','gold');setTimeout(function(){if(!A.end)msg('');},900);},stop:function(){E.P=[];E.last='';E.row=0;},
tap:function(x,y){var b=null,bd=G.up?52:58;E.P.forEach(function(p){if(p.out||p.a<.15)return;var d=Math.hypot(p.x-x,p.y-28*p.z-y);if(d<bd){bd=d;b=p;}});if(!b)return;b.out=1;
if(b.id==='bad'){E.t=Math.max(.5,E.t-3);E.row=0;E.last='';G.snd('hit');G.shake(12);tx(b.x,b.y-60,'3- שניות','#FF9A84',28,1);G.spark(b.x,b.y-20,18,['#B23A2C','#6A2A1E'],{v:260});return;}
var r=+b.id[1];G.snd('tick');G.spark(b.x,b.y-24,14,[D.MC[r],'#BFE8A8','#fff'],{v:220,up:120,s:2.6});E.part[b.id]=(E.part[b.id]||0)+1;if(E.last===b.id)E.row++;else{E.row=1;E.last=b.id;}
if(E.part[b.id]>=ND[r]){E.part[b.id]=0;fly(b.id,b.x,b.y-30,76);tx(b.x,b.y-74,D.MT[b.id][0],D.MC[r],22);}else tx(b.x,b.y-60,E.part[b.id]+'/'+ND[r],'#F2EADA',22);
if(E.row===3){E.row=0;E.last='';G.snd('perfect');G.fx({k:'ring',x:b.x,y:b.y-24,r:110,w:8,c:'#8FE0C8',d:1.7});tx(b.x,b.y-108,'שלושה ברצף!','#8FE0C8',28,1);fly(b.id,b.x,b.y-60,76);}},
draw:function(dt){if(A.on&&!A.end){E.t-=dt;cnt('זמן: '+Math.max(0,Math.ceil(E.t)));if(E.t<=0){finish();return;}E.sp-=dt;var full=E.P.filter(function(p){return!p.out;}).length;if(E.sp<=0&&full<(G.up?6:8)){E.sp=.34+Math.random()*.3;var fr=E.S.map(function(q,i){return i;}).filter(function(i){return!E.P.some(function(p){return p.i===i;});});if(fr.length){var i=fr[K.rnd(fr.length)],q=E.S[i],id=Math.random()<.17?'bad':Math.random()<.4&&E.last?E.last:K.gpick('herb',A.q);E.P.push({i:i,x:q.x,y:q.y,z:q.z,id:id,a:0,t:0,l:(id==='h4'?1.25:id==='h3'?1.6:2.1)+Math.random()*.6,p:Math.random()*6});}}}
G.weather('fire',dt,16);
E.P=E.P.filter(function(p){p.t+=dt;p.a=p.out?p.a-dt*7:p.t<.28?G.E.b(p.t/.28):p.t>p.l?1-(p.t-p.l)*3.5:1;return!(p.a<=0&&p.t>.1);});
E.P.slice().sort(function(a,b){return a.y-b.y;}).forEach(function(p){var h=(G.up?84:100)*p.z,a=Math.max(0,p.a);G.shadow(p.x,p.y,h*.6,.55*Math.min(1,a));cx.save();cx.translate(p.x,p.y);cx.rotate(Math.sin(G.t*2.4+p.p)*.05);cx.scale(a,a);{if(p.id==='h4'||p.id==='h3')G.glow(0,-h*.45,h*.8,p.id==='h4'?'170,110,255':'255,245,210',.4);var im=G.img('kwy_'+p.id+'.webp'),k=h/im.naturalHeight;if(im.ok)cx.drawImage(im,-im.naturalWidth*k/2,-h+4,im.naturalWidth*k,h);}cx.restore();});
if(E.last&&E.row){var nx=E.last;cx.globalAlpha=.95;for(var u=0;u<3;u++){cx.fillStyle=u<E.row?'#8FE0C8':'rgba(12,9,8,.7)';cx.strokeStyle='#F3D488';cx.lineWidth=1.5;cx.beginPath();cx.arc(G.W/2+(1-u)*22+26,G.up?146:112,7,0,6.283);cx.fill();cx.stroke();}cx.globalAlpha=1;spr(nx,G.W/2-34,G.up?146:112,34,0);}}};
})();
W.gatherP=A;W.GAME=GAME;
})();
