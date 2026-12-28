// the workshop: a steam hammer worked by hand. the ram rides up and down, and a tap at the golden mark is an exact blow
(function(){
var A=Stage,R=Math.random,root=$('#v-forge'),say=$('.say',root),dots=$('.dots',root),act=$('.act',root);
var MID=572,AMP=104,TOP=762,CX=955,yb=470,ph=0,mode='rest',tm=0,n=0,mark=0,res=[],heat=1,gear=null,vel=0,done=null;
function start(){if(!S.canForge()){mode='rest';paint();return;}res=[];n=0;heat=1;gear=null;next();mode='in';tm=0;A.steam(CX,TOP-20,6,{w:160});}
function next(){mark=MID-AMP*([.82,.62,.46,.3][n]+(R()-.5)*.1);mode='ride';tm=0;paint();}
function paint(){dots.textContent='';for(var i=0;i<4;i++)dots.append(el('i',{class:res[i]===undefined?'':res[i]===2?'best':res[i]===1?'ok':'no'}));status();}
function status(){if(mode==='rest'){var w=((S.s.fheat||0)-S.now())/1000;U.set(act,w>0?'הפטיש צובר קיטור, '+Math.ceil(w):'לחשל גלגל שיניים');U.dis(act,w>0);}else{U.set(act,'להכות');U.dis(act,mode==='quench'||mode==='show');}}
function hit(){if(mode==='rest'){if(S.canForge()){say.textContent='';start();}return;}if(mode!=='ride')return;var d=Math.abs(yb-mark);done=d<15?2:d<36?1:0;if(done===2&&heat<.2)done=1;mode='fall';tm=0;vel=yb;}
act.onclick=hit;
function bang(){var r=done,p=[.45,.8,1.25][r];res.push(r);n++;U.snd(r===2?'clang':r?'bang':'thud');A.kick(8+r*7);A.ring(CX,TOP-10,240+r*90,r===2?'255,240,200':'255,170,90');A.glow(CX,TOP-60,220+r*120,.28);for(var s=-1;s<2;s+=2)A.spark(CX+s*70,TOP-34,14+r*22,.7+p,{a:s<0?3.5:-.36,w:1.1,floor:948});if(r===2){A.flash=.8;A.hold=.09;if(navigator.vibrate)navigator.vibrate(30);}
A.num(CX,TOP-330,r===2?'מדויק!':r?'טוב':'רך מדי',r===2?'#FFE3A8':r?'#FFB765':'#B9C4CC',1.25);A.steam(CX-120,350,5,{vx:-160,vy:20,z:18});A.steam(CX+120,350,5,{vx:160,vy:20,z:18});paint();mode='up';tm=0;}
function finish(){mode='quench';tm=0;status();A.steam(CX,TOP-30,26,{w:220,z:30,s:220,vy:-120,l:1.8,k:.8});U.snd('steam');}
function pay(){var x=S.forge(res);gear={a:0,x:CX,y:TOP-70};A.num(CX,TOP-240,'+'+S.fmt(x.n),'#FFE3A8',1.5,x.n===1?'חלק אחד':'חלקים');U.snd('sell');var b=res.filter(function(r){return r===2;}).length;say.textContent=x.full?'המחסן מלא. שווה להגדיל אותו.':b===4?'ארבע מכות מדויקות. גלגל מושלם.':b?b+' מכות מדויקות מתוך 4.':'מכים ברגע שתחתית הפטיש נוגעת בקו הזהוב.';if(b===4){U.snd('win');A.flash=1;}mode='show';tm=0;U.act();}
function tick(dt){tm+=dt;
if(mode==='in'||mode==='ride'||mode==='rest'){var sp=mode==='rest'?.5:1+n*.13;ph+=dt*3.05*sp;var y=MID-Math.cos(ph)*AMP*(mode==='rest'?.35:1)-(mode==='rest'?70:0);yb+=(y-yb)*Math.min(1,dt*(mode==='ride'&&tm>.25?60:9));if(mode==='in'&&tm>.6)next();}
if(mode==='ride'){heat=Math.max(0,heat-dt/15);if(R()<dt*5)A.ember(CX+(R()-.5)*130,TOP-50);}
if(mode==='fall'){var k=Math.min(1,tm/.085),b=[TOP-104,TOP-72,TOP-60,TOP-52][n];yb=vel+(b-vel)*k*k;if(k>=1)bang();}
if(mode==='up'){if(tm>.14)yb+=(MID-AMP-yb)*Math.min(1,dt*7);ph=0;if(tm>.6){if(n>=4)finish();else next();}}
if(mode==='quench'){if(R()<dt*26)A.steam(CX,TOP-30,1,{w:200,z:26,s:120,vy:-90,k:.6});yb+=(MID-AMP-yb)*Math.min(1,dt*4);if(tm>.95)pay();}
if(gear){gear.a+=dt;if(gear.a>1.1){var q=Math.min(1,(gear.a-1.1)/.8);gear.x=CX+(1770-CX)*q;gear.y=TOP-70-Math.sin(q*3.14)*250-q*180;if(q>=1){gear=null;A.spark(1770,520,16,.5);}}}
if(mode==='show'&&tm>2){mode='rest';paint();}if(mode==='rest')status();
if(R()<dt*8)A.ember(120+R()*180,690);if(R()<dt*.8)A.steam(1300,60,3,{vx:60,z:14});}
var ST=[[1,.62],[2,.62],[3,.7],[4,.72],[5,.72]];
function draw(g){var bg=A.im('s_forge.jpg');if(A.ok(bg))g.drawImage(bg,0,0,1920,1088);A.light(190,690,330,.75,0,3);A.light(1700,260,300,.22,1,.6);
var an=A.im('s_f_anvil.webp'),ram=A.im('s_f_ram.webp');A.shadow(CX,952,620,90,.9);if(A.ok(an))g.drawImage(an,CX-227,TOP-20,455,219);
// the metal
var hot=mode!=='rest'&&mode!=='show'&&mode!=='quench';if(hot||mode==='quench'){var st=ST[Math.min(3,n)],i=A.im('s_f_'+st[0]+'.webp');if(A.ok(i)){var w=i.naturalWidth*st[1],h=i.naturalHeight*st[1],y=TOP+20-h,sl=mode==='in'?(1-Math.min(1,tm/.45))*-420:0,sq=mode==='up'&&tm<.16?1-.16*Math.sin(tm/.16*3.14):1;A.light(CX+sl,y+h*.5,230,.55*heat+.2,0,7);g.save();g.translate(CX+sl,y+h);g.scale(2-sq,sq);g.drawImage(i,-w/2,-h,w,h);if(heat<.75){g.globalAlpha=(.75-heat)*.55;g.globalCompositeOperation='source-over';}g.restore();g.globalAlpha=1;
if(mode==='quench'){var f=A.im('s_f_5.webp');g.globalAlpha=Math.min(1,tm/.7);if(A.ok(f))g.drawImage(f,CX-102,TOP+20-157,204,157);g.globalAlpha=1;}}}
if(gear){var f2=A.im('s_f_5.webp'),z=.72*(gear.a<1.1?1+.12*Math.sin(Math.min(1,gear.a*3)*3.14):1-Math.min(1,(gear.a-1.1)/.8)*.55);if(A.ok(f2)){A.light(gear.x,gear.y,190,.5);g.save();g.translate(gear.x,gear.y);if(gear.a>1.1)g.rotate((gear.a-1.1)*5);g.drawImage(f2,-142*z,-109*z,283*z,218*z);g.restore();}}
// the ram slides out of the cylinder
if(A.ok(ram)){g.save();g.beginPath();g.rect(700,336,520,700);g.clip();g.drawImage(ram,CX-126,yb-441,252,441);var lg=g.createLinearGradient(0,336,0,440);lg.addColorStop(0,'rgba(6,5,5,.85)');lg.addColorStop(1,'rgba(6,5,5,0)');g.fillStyle=lg;g.fillRect(CX-130,336,260,104);if(hot){g.globalCompositeOperation='lighter';g.globalAlpha=Math.max(0,.36-(TOP-yb)*.0011)*heat;g.drawImage(A.SP.warm,CX-190,yb-120,380,230);}g.restore();g.globalAlpha=1;}
// the golden mark
if(mode==='ride'||mode==='fall'){var near=Math.abs(yb-mark)<15,c=near?'#FFF3CF':'#FFD27A';g.globalCompositeOperation='lighter';g.globalAlpha=near?.8:.32;g.drawImage(A.SP.warm,CX-250,mark-34,500,68);g.globalCompositeOperation='source-over';g.globalAlpha=1;g.strokeStyle='rgba(8,6,5,.8)';g.lineWidth=7;line(g);g.strokeStyle=c;g.lineWidth=3.4;line(g);g.fillStyle=c;[[CX-206,-1],[CX+206,1]].forEach(function(p){g.beginPath();g.moveTo(p[0],mark);g.lineTo(p[0]+p[1]*26,mark-15);g.lineTo(p[0]+p[1]*26,mark+15);g.fill();});}}
function line(g){g.beginPath();g.moveTo(CX-200,mark);g.lineTo(CX-134,mark);g.moveTo(CX+134,mark);g.lineTo(CX+200,mark);g.stroke();}
var view={tick:tick,draw:draw,down:function(){hit();},resize:function(){A.look(CX,A.H>A.W?590:610,A.H>A.W?1.02:1.12);}};
PL.forge={root:root,name:'בית המלאכה',from:'parts',pics:['s_forge.jpg','s_f_anvil.webp','s_f_ram.webp','s_f_1.webp','s_f_2.webp'],enter:function(){A.show(view);A.look(CX,590,1.4,true);view.resize();[3,4,5].forEach(function(i){A.im('s_f_'+i+'.webp');});mode='rest';gear=null;say.textContent=S.s.n.forge<2?'הפטיש עולה ויורד. מכים כשתחתית הפטיש נוגעת בקו הזהוב.':'';if(S.canForge())start();else paint();act.focus({preventScroll:true});},leave:function(){mode='rest';},dbg:function(){return{mode:mode,yb:yb,mark:mark,n:n,res:res};}};
})();
