// the living town: a painting that moves with the finger, seven towers that light up, names to touch, and a flight into each house
(function(){
var W=KW,s=K.s,D=K.D,cx=G.cx,IW=1920,IH=1088;
var SP=[['gate',[366,640],'שער הדרכים','אל המפה הגדולה'],['hall',[436,250],'אולם המגדל','חברים, דגל והישגים'],['market',[720,868],'השוק','פריטים ושיקויים'],['forge',[925,735],'הנפחייה','לחזק את הציוד'],['inn',[640,372],'הפונדק','לנוח ולשמוע דברים'],['arena',[965,585],'חצר הקרב','יריבים מחכים'],['armory',[672,752],'בית הנשק','נשקים לכל רמה'],['deep',[150,455],'המגדל העמוק','קומות, מפלצות ושלל'],['clan',[868,500],'בית השבטים','שבט, שוק וצ\'אט'],['home',[84,655],'הבית שלך','לנוח, לשדרג, לשחק'],['work',[235,880],'הסדנה','נשק, אוכל וכלים'],['siege',[545,640],'חומת העיר','להגן על השער']];
var TOP=[[114,172],[262,126],[436,52],[580,163],[690,218],[794,288],[185,392]];
var T=W.town={id:'town',cam:{x:560,y:560,z:1},v:0,fl:null};
T.ready=function(){return G.load(['k_key.jpg','kw_map.webp']);};
var birds=[];for(var i=0;i<7;i++)birds.push({x:Math.random(),y:.1+Math.random()*.25,z:.35+Math.random()*.5,p:Math.random()*6});
T.base=function(){return Math.max(G.W/IW,G.H/IH);};
// the city is larger than the screen: hz is the usual closeness, 1 is the whole picture
function hz(){return G.up?1.34:G.H<560?1.7:1.62;}T.hz=hz;
T.zoom=function(k,x,y){if(W.busy)return;var b=T.base(),c=T.cam,o=b*c.z,wx=c.x+(x-G.W/2)/o,wy=c.y+(y-G.H/2)/o;c.z=Math.max(1,Math.min(2.6,c.z*k));o=b*c.z;c.x=wx-(x-G.W/2)/o;c.y=wy-(y-G.H/2)/o;clamp();};
T.size=function(){clamp();};
function clamp(){var k=T.base()*T.cam.z,w=G.W/k/2,h=G.H/k/2;T.cam.x=Math.max(w,Math.min((G.up?1330:IW)-w,T.cam.x));if(T.cam.x<w)T.cam.x=w;T.cam.y=Math.max(h,Math.min(IH-h,T.cam.y));}
T.enter=function(){s.at='city';K.save();var L=$('#wlab');L.textContent='';var g0=D.MAIN[s.mq]&&D.MAIN[s.mq].go,gp=SP.filter(function(p){return p[0]===g0;})[0]||SP[0];T.cam.z=hz()*1.12;T.cam.x=G.up?gp[1][0]:Math.max(560,Math.min(760,gp[1][0]));T.cam.y=G.up?Math.max(480,gp[1][1]-60):600;L.classList.toggle('new',s.lvl<3);T.lab=SP.map(function(p){var b=el('button',{type:'button',class:'w-sp','data-sp':p[0],onclick:function(){T.into(p);}},[el('b',{text:p[2]}),el('small',{text:p[3]})]);L.append(b);return b;});T.n=D.FLAMES.filter(function(f){return f[2](s);}).length;if(s.fl===undefined)s.fl=0;T.lit=Math.min(s.fl,T.n);W.noq=false;W.hud();G.to(T.cam,{z:hz()},1500,G.E.o);};
T.opened=function(){W.check();if(T.n>T.lit)light();else if(!W.workHint()&&!W.homeHint()&&!W.pathHint())W.weekHint();};
async function light(){W.busy=1;while(T.lit<T.n){var p=TOP[T.lit];await G.to(T.cam,{x:p[0]+40,y:p[1]+140,z:hz()*1.35},1100);T.lit++;T.pop=1;G.snd('bell');var q=scr(p[0],p[1]);G.spark(q.x,q.y,60,['#FFE9A8','#FF9A3D','#FFD27A'],{v:420,up:160,s:3.4,life:1.1,add:1});G.fx({k:'ring',x:q.x,y:q.y,r:260,w:9,c:'#FFD27A',d:.8});G.shake(7);W.ban('הלהבה '+['הראשונה','השנייה','השלישית','הרביעית','החמישית','השישית','השביעית'][T.lit-1]+' דולקת',D.FLAMES.filter(function(f){return f[2](s);})[T.lit-1][0],T.lit===7?'כל העיר מוארת. בזכותך':'עוד '+(7-T.lit)+' מגדלים מחכים לאור');await G.wait(2600);}
s.fl=T.n;K.save();await G.to(T.cam,{z:hz()},900);W.busy=0;}
T.leave=function(){$('#wlab').textContent='';T.lab=null;};
T.scr=function(x,y){return scr(x,y);};
function scr(x,y){var k=T.base()*T.cam.z;return{x:G.W/2+(x-T.cam.x)*k,y:G.H/2+(y-T.cam.y)*k,k:k};}
T.drag=function(dx,dy){if(W.busy)return;T.moved=1;if(!s.twd){s.twd=1;K.save();}var k=T.base()*T.cam.z;T.cam.x-=dx/k;T.cam.y-=dy/k;T.v=-dx/k;clamp();};
T.into=async function(p){if(W.busy||G.going)return;W.shut(1);W.busy=1;G.snd('open');T.lab.forEach(function(b){b.classList.add('off');});var k=scr(0,0);await G.to(T.cam,{x:p[1][0],y:p[1][1],z:hz()*1.75},620,G.E.i);W.busy=0;if(p[0]==='siege'){W.siege();G.to(T.cam,{z:hz()},500);T.lab.forEach(function(b){b.classList.remove('off');});}else if(p[0]==='gate')W.toMap();else if(p[0]==='clan'&&s.lvl<2){window.T('בית השבטים נפתח מרמה 2');G.to(T.cam,{z:hz()},500);T.lab.forEach(function(b){b.classList.remove('off');});}else W.room(p[0]);};
T.tap=function(x,y){var b=null,bd=90;SP.forEach(function(p){var q=scr(p[1][0],p[1][1]),d=Math.hypot(q.x-x,q.y-y);if(d<bd){bd=d;b=p;}});if(b)T.into(b);};
T.draw=function(dt){clamp();if(Math.abs(T.v)>.1&&!W.busy){T.cam.x+=T.v*.4;T.v*=Math.pow(.02,dt);clamp();}
var im=G.img(T.pic||'k_key.jpg'),pt=W.part?W.part():'eve',k=T.base()*T.cam.z,c=T.cam,sw=Math.sin(G.t*.18)*4;cx.fillStyle='#14110E';cx.fillRect(0,0,G.W,G.H);if(im.ok)cx.drawImage(im,G.W/2-c.x*k,G.H/2-c.y*k,IW*k,IH*k);
// four sharp pieces over it, once they have arrived
if(T.big!==T.pic&&!(navigator.connection&&navigator.connection.saveData)){T.big=T.pic;T.tl=[0,1,2,3].map(function(n){return G.img((T.pic||'k_key.jpg').replace('.jpg','_'+n+'.jpg'));});}
(T.tl||[]).forEach(function(a,n){if(!a.ok||!a.naturalWidth)return;var ax=G.W/2+((n%2)*IW/2-c.x)*k,ay=G.H/2+((n>1?1:0)*IH/2-c.y)*k,aw=IW/2*k,ah=IH/2*k;if(ax<G.W&&ay<G.H&&ax+aw>0&&ay+ah>0)cx.drawImage(a,Math.floor(ax),Math.floor(ay),Math.ceil(aw)+1,Math.ceil(ah)+1);});
// clouds of light, sea glitter, birds
var q=pt==='night'?scr(1507,187):pt==='day'?scr(1810,410):scr(990,205);G.glow(q.x,q.y,(pt==='night'?210:330+sw*6)*q.k,pt==='night'?'170,200,255':'255,190,110',.3+.05*Math.sin(G.t*.7));if(pt==='night')for(var z=0;z<26;z++){var tw=Math.sin(G.t*(.8+z%5*.4)+z*2.3);if(tw<.2)continue;q=scr(520+(z*211)%1300,20+(z*97)%260);G.glow(q.x,q.y,5*q.k,'255,255,255',(tw-.2));}
for(var i=0;i<16;i++){var a=Math.sin(G.t*(1.2+i*.13)+i*2.1);if(a>.3){q=pt==='night'?scr(1430+(i*97%170),475+(i*53%230)):scr(1000+(i*97%330),470+(i*53%180));G.glow(q.x,q.y,9*q.k,pt==='eve'?'255,215,150':'235,245,255',(a-.3)*.8);}}
if(pt!=='day')[[285,655],[477,655],[236,380],[378,706],[420,700]].forEach(function(f,i){q=scr(f[0],f[1]);G.glow(q.x,q.y,(i<2?74:34)*q.k*(1+.12*Math.sin(G.t*9+i*3)+.07*Math.sin(G.t*23+i)),'255,150,60',.5);});
birds.forEach(function(b){b.x+=dt*.012*b.z*2;if(b.x>1.1){b.x=-.1;b.y=.08+Math.random()*.3;}q=scr(b.x*IW,b.y*IH+Math.sin(G.t+b.p)*8);var w=Math.sin(G.t*7*(.7+b.z*.4)+b.p),r=11*b.z*q.k;cx.strokeStyle='rgba(30,22,26,.8)';cx.lineWidth=Math.max(1.2,2*b.z);cx.beginPath();cx.moveTo(q.x-r,q.y-w*r*.7);cx.quadraticCurveTo(q.x-r*.4,q.y-r*.25,q.x,q.y);cx.quadraticCurveTo(q.x+r*.4,q.y-r*.25,q.x+r,q.y-w*r*.7);cx.stroke();});
// flames of the towers
for(i=0;i<7;i++){q=scr(TOP[i][0],TOP[i][1]);if(i<T.lit)flame(q.x,q.y,q.k*(i===2?34:26),i);else{cx.globalAlpha=.55;cx.fillStyle='#2a2320';cx.beginPath();cx.ellipse(q.x,q.y+3*q.k,9*q.k,3.6*q.k,0,0,6.283);cx.fill();cx.globalAlpha=1;}}
var g=cx.createLinearGradient(0,G.H*.62,0,G.H);g.addColorStop(0,'rgba(11,10,9,0)');g.addColorStop(1,'rgba(11,10,9,.8)');cx.fillStyle=g;cx.fillRect(0,G.H*.62,G.W,G.H*.38);g=cx.createLinearGradient(0,0,0,150);g.addColorStop(0,'rgba(11,10,9,.72)');g.addColorStop(1,'rgba(11,10,9,0)');cx.fillStyle=g;cx.fillRect(0,0,G.W,150);
if(T.lab){var goal=D.MAIN[s.mq]&&D.MAIN[s.mq].go,room=SP.some(function(p){return p[0]===goal;});SP.forEach(function(p,i){q=scr(p[1][0],p[1][1]);var b=T.lab[i];var gl=p[0]===(room?goal:goal==='bag'?'':'gate'),w2=b.offsetWidth/2+8,hh=b.offsetHeight,x=q.x,y=q.y,tp=G.up?96:92,bt=G.H-(G.up?160:104);if(gl&&!W.busy){x=Math.max(w2,Math.min(G.W-w2,x));y=Math.max(tp+hh,Math.min(bt,y));}b.classList.toggle('far',gl&&(Math.abs(x-q.x)>4||Math.abs(y-q.y)>4));b.style.transform='translate('+Math.round(x)+'px,'+Math.round(y)+'px) translate(-50%,-100%)';if(!W.busy)b.classList.toggle('off',!gl&&(y-hh<(G.up?76:44)||y>G.H-(G.up?152:70)));b.classList.toggle('goal',gl);});}};
function flame(x,y,r,i){G.glow(x,y,r*4.6,'255,150,60',.55+.12*Math.sin(G.t*8+i));cx.save();cx.globalCompositeOperation='lighter';for(var j=0;j<3;j++){var h=r*(2.2-j*.55)*(1+.14*Math.sin(G.t*(11+j*3)+i*2+j)),w=r*(.75-j*.2),o=Math.sin(G.t*(7+j)+i)*r*.16;cx.fillStyle=['rgba(255,96,24,.75)','rgba(255,176,60,.85)','rgba(255,244,200,.95)'][j];cx.beginPath();cx.moveTo(x-w,y);cx.bezierCurveTo(x-w*1.2,y-h*.5,x-w*.3+o,y-h*.6,x+o,y-h);cx.bezierCurveTo(x+w*.3+o,y-h*.6,x+w*1.2,y-h*.5,x+w,y);cx.closePath();cx.fill();}cx.restore();}
W.flame=flame;
// all the houses in one list, for whoever does not want to search the picture
W.places=function(){G.snd('open');W.sheet({t:'לאן הולכים?',sub:'כל המקומות בעיר',body:[el('div',{class:'w-plc'},SP.map(function(p){return el('button',{type:'button','data-go':p[0],onclick:function(){W.shut(1);T.into(p);}},[el('b',{text:p[2]}),el('small',{text:p[3]})]);}))]});};
$('#wall').onclick=function(){if(W.busy||G.going)return;if($('.w-plc'))W.shut();else W.places();};
W.toTown=function(){W.shut(1);return G.go(T,{title:'עיר שבעת המגדלים',sub:T.lit?'':''});};
})();
