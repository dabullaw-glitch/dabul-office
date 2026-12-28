// a house of your own, and the one who waits there: an egg, a cub, a companion that eats, plays, learns and fights beside you
(function(){
var W=KW,K=window.K,s=K.s,D=K.D,cx=G.cx,day=function(){return ilToday().key;};
// ---------- lists
D.PET={fox:{n:'שועל הגחלים',d:'גוף של לילה וזנב של אש',def:'רמץ',sp:'kw_pet_fox',eat:['f1','f2','f3','f4','x2'],fav:'f2',pw:'המכה שלו מדליקה את היריב לשני תורות',c:['#FF9A3D','#FFD27A','#C9502A'],sc:.62},
owl:{n:'חתול הכנף',d:'שקט של ינשוף, קפיצה של חתול',def:'נוצה',sp:'kw_pet_owl',eat:['f1','f2','f3','f4','h2'],fav:'f1',pw:'רואה את החולשות של היריב: יותר מכות קריטיות, וקל יותר להתחמק',c:['#F2E3C0','#C9A66B','#fff'],sc:.52},
ibex:{n:'יעל האבן',d:'לאט, בטוח, ועם קרניים מסלע',def:'גרניט',sp:'kw_pet_ibex',eat:['h1','h2','h3','h4'],fav:'h2',pw:'נעמד לפניך ובולם מכה אחת בכל כמה תורות',c:['#8FC7FF','#C3CBD6','#fff'],sc:.5}};
D.PTR={a:['נשיכה','עוד 12% לנזק'],b:['זריזות','סיכוי לתקוף גם מחוץ לתור'],c:['קשר','הכוח המיוחד מתחזק']};
D.FR={bed:['מיטה אמיתית',400,{x1:6,x2:2},'לישון בבית בחינם, וכל החיים חוזרים'],fire:['אש באח',300,{x1:8},'החיים חוזרים לבד מהר פי שניים'],chest:['תיבה גדולה',500,{x1:5,o2:8},'עוד 20 מקומות בתיק'],dummy:['בובת אימון',700,{x1:5,x2:5},'אימון אחד בכל יום נותן ניסיון'],rug:['שטיח ארוג',900,{x2:5,h2:12},'החיה שלך נקשרת אליך מהר פי שניים'],cup:['גביע',1500,{o3:8,x3:1},'5% יותר זהב מקרבות']};
D.HL=[null,['חדר עם נוף','קטן, קצת סדוק, ושלך.'],['בית טוב','הקירות ישרים, והמדרגה כבר לא חורקת.'],['היכל קטן','אנשים מתחילים להוריד את הקול כשהם נכנסים.']];
D.HC=[null,null,[1200,{x1:10,o1:14}],[8000,{x1:18,o3:12,x3:5}]];
D.TIPS.push('חיה שאכלה ארוחה טובה נלחמת בכל הכוח. רעבה, היא נלחמת בחצי.','ליטוף אחד ביום עושה יותר משלושה דגים.');
// ---------- state
s.hm=s.hm||{l:1};s.pets=s.pets||{};if(s.po===undefined)s.po=null;if(s.egg===undefined)s.egg=null;s.pd=s.pd||{d:'',n:0,p:0,t:0};
function dd(){if(s.pd.d!==day())s.pd={d:day(),n:0,p:0,t:0};return s.pd;}
var P=function(){return s.po?s.pets[s.po]:null;};
D.ACH.push(['pt1','מישהו מחכה בבית','לגדל חיה עד רמה 5','petl',5,150],['pt2','לא רואים אותם בנפרד','לגדל חיה עד רמה 12','petl',12,500],['hm1','קורת גג','להכניס הביתה שלושה דברים','furn',3,200]);
var cnt=K.count;K.count=function(k){if(k==='petl')return Object.keys(s.pets).reduce(function(a,p){return Math.max(a,K.petLv(s.pets[p]).l);},0);if(k==='furn')return Object.keys(D.FR).filter(function(f){return s.hm[f];}).length;return cnt(k);};
// ---------- rules of the companion
K.pet=P;
K.petLv=function(p){var x=p.x,l=1;while(l<30&&x>=8+l*5){x-=8+l*5;l++;}return{l:l,x:x,n:8+l*5};};
K.petSt=function(l){return l<5?'cub':l<12?'young':'adult';};
K.petFood=function(p){return Math.max(0,Math.min(100,p.fd-(Date.now()-p.ft)/864e5*100));};
K.petFree=function(p){var l=K.petLv(p).l;return Math.floor(l/2)-(p.tr.a+p.tr.b+p.tr.c);};
K.petDmg=function(p){p=p||P();var l=K.petLv(p).l;return Math.round((5+l*2.1+s.lvl*1.5)*(1+.12*p.tr.a)*(K.petFood(p)<15?.5:1));};
K.petGet=function(k){s.egg={k:k,n:3};K.save();};
K.petHatch=function(nm){var k=s.egg.k;s.pets[k]={n:(nm||'').trim().slice(0,10)||D.PET[k].def,x:0,fd:60,ft:Date.now(),bd:0,tr:{a:0,b:0,c:0},g:Date.now()};s.po=k;s.egg=null;K.save();};
function grow(p,x){var a=K.petLv(p).l;p.x+=x;var b=K.petLv(p).l;return b>a?{l:b,st:K.petSt(a)!==K.petSt(b)}:null;}
K.petFeed=function(id){var p=P(),q=D.PET[s.po],f=K.petFood(p);if(q.eat.indexOf(id)<0||K.mats(id)<1||f>=96)return null;K.mats(id,-1);var r=D.MT[id][3],fv=q.fav===id;p.fd=Math.min(100,f+[0,18,26,40,70][r]+(fv?10:0));p.ft=Date.now();bond(p,fv?3:1);var u=grow(p,r*3+(fv?3:0));K.save();return{fav:fv,up:u};};
function bond(p,n){p.bd=Math.min(100,p.bd+n*(s.hm.rug?2:1));}
K.petWin=function(b){var e=s.egg,p=P(),t='';if(e&&e.n>0){e.n--;t=e.n?'הביצה התחממה. עוד '+(e.n===1?'קרב אחד':e.n+' קרבות')+' והיא נפתחת.':'משהו זז בתוך הביצה! כדאי לחזור הביתה.';}if(p){bond(p,.5);var u=grow(p,b?8:3);if(u)t=p.n+(u.st?' גדל וכבר נראה אחרת! רמה ':' עלה לרמה ')+u.l+'.';}return t;};
K.petGift=function(){var p=P();if(!p||Date.now()-p.g<6*36e5)return null;var l=K.petLv(p).l,a=[['h1',2],['x1',1],['h2',1],['x2',1],['f1',1],['o1',2]],r=[];r.push(a[K.rnd(a.length)]);if(l>4)r.push([['h3','o3','f3','x2'][K.rnd(4)],1]);if(l>11&&Math.random()<.4)r.push([['x3','o4','f4','h4'][K.rnd(4)],1]);p.g=Date.now();r.forEach(function(g){K.mats(g[0],g[1]);});K.save();return r;};
K.mods.push(function(o){var p=P();if(s.hm.l>1)o.enx+=s.hm.l===2?3:6;if(p&&s.po==='owl'){o.crx+=4+2*p.tr.c;o.dgx+=3+p.tr.c;}});
W.petName=function(){return P().n;};
// ---------- in the fight
var ps={x:0,y:0,pose:null,rot:0,white:0,al:1,g:0};
W.petPic=function(){ps={x:0,y:0,pose:null,rot:0,white:0,al:1,g:0};return s.po?[D.PET[s.po].sp+'.webp']:[];};
function spr(){var q=D.PET[s.po],st=K.petSt(K.petLv(P()).l);return{q:q,st:st,k:q.sc*(st==='adult'?1:1.05)};}
function hx(c){return c.H.hx+(G.up?66:118)*c.B.S*1.5;}
W.petDraw=function(c,dt,gy){var p=P();if(!p||c.H.x===undefined)return;var a=spr(),x=hx(c)+(c.H.x-c.H.hx)*.25+ps.x,y=gy+30*c.B.S*1.5+ps.y,S=c.B.S*1.25*a.k;G.shadow(x,gy+30*c.B.S*1.5,110*S,.5);G.pose(a.q.sp,ps.pose||a.st,x,y,{sc:S,sy:ps.pose?1:1+Math.sin(G.t*2.6)*.014,rot:ps.rot,white:ps.white,al:ps.al});};
W.petTurn=async function(c){var p=P();if(!p)return false;var B=c.B,F=c.F,E=c.E;if(!(B.turn%3===2||Math.random()<.07*p.tr.b))return false;var a=spr(),q=a.q,z=c.zone(1),x0=ps.x,tx=(z.x+60*B.S)-hx(c),d=K.petDmg(p)+K.rnd(4);G.snd('swing');ps.pose=a.st==='adult'?'atk':null;
await G.tw(260,function(e,l){ps.x=x0+(tx-x0)*e;ps.y=-Math.sin(l*3.14)*120*B.S-60*B.S*e;ps.rot=a.st==='adult'?0:-.25*Math.sin(l*3.14);},G.E.l);
F.hp=Math.max(0,F.hp-d);E.pose='hit';E.white=.9;G.snd('hit');G.fx({k:'slash',x:z.x,y:z.y,r:90*B.S*1.6,rot:.7,dir:-1,c:q.c[0],d:4});G.spark(z.x,z.y,20,q.c,{v:380,s:3,add:s.po==='fox'});G.text(z.x+20,z.y-48,d,q.c[1],38);G.shake(5);if(s.po==='fox'&&F.hp>0){B.burn=Math.max(B.burn||0,2+(p.tr.c>1?1:0));}c.plates();await G.wait(110);E.white=0;
G.tw(260,function(e){ps.x=tx*(1-e);ps.y=-60*B.S*(1-e);ps.rot=0;},G.E.o).then(function(){ps.pose=null;ps.x=ps.y=0;});await G.wait(150);if(F.hp>0)E.pose='idle';return F.hp<=0;};
W.petGuard=function(c){var p=P();if(!p||s.po!=='ibex')return false;if(c.B.turn<(ps.g||2))return false;ps.g=c.B.turn+6-Math.min(3,p.tr.c);var x0=ps.x;G.tw(420,function(e,l){ps.x=-(hx(c)-c.H.hx+70*c.B.S)*Math.sin(l*3.14);},G.E.l).then(function(){ps.x=0;});return true;};
// ---------- the house, drawn over the painting
var H=W.RM.home,pt={x:760,d:-1,t:0,m:'idle',y:0,heart:0},IT={bed:[1392,812,330],fire:[158,690,0],chest:[1130,742,138],dummy:[430,775,280],rug:[800,872,170],cup:[652,488,92]};
H.pre=function(){H.bg='kw_home'+s.hm.l+'.jpg';H.fl=s.hm.l===1?[[1206,452,70,'255,190,100']]:s.hm.l===2?[[1126,120,60,'255,200,120'],[1415,120,60,'255,200,120']]:[[365,420,90,'255,205,120'],[1245,420,90,'255,205,120']];if(s.hm.fire)H.fl.push([158,630,230,'255,130,45']);H.em=s.hm.fire?[158,650]:null;H.pics=[];for(var k in IT)if(s.hm[k]&&k!=='fire')H.pics.push('kwy_'+k+'.webp');if(s.po)H.pics.push(D.PET[s.po].sp+'.webp');if(s.egg)H.pics.push('kwy_egg_'+s.egg.k+'.webp');};
function obj(n,g,sx,x,y,h,al){var im=G.img('kwy_'+n+'.webp');if(!im.ok)return;var k=h/im.naturalHeight*g.k,w=im.naturalWidth*k,X=g.x+sx+x*g.k,Y=g.y+y*g.k;G.shadow(X,Y-3,w*.56,.5);if(al!==undefined)cx.globalAlpha=al;cx.drawImage(im,X-w/2,Y-h*g.k,w,h*g.k);cx.globalAlpha=1;}
H.draw=function(g,sx,dt){var t=G.t;H.g=g;if(s.hm.fire)for(var i=0;i<4;i++)W.flame(g.x+sx+(128+i*20)*g.k,g.y+(672+(i%2)*5)*g.k,(20+(i%2)*8)*g.k,i+3);
['cup','rug','bed','chest','dummy'].forEach(function(k){if(s.hm[k])obj(k,g,sx,IT[k][0],IT[k][1]+(k==='dummy'&&H.hit?Math.sin(t*30)*H.hit*3:0),IT[k][2]);});if(H.hit)H.hit=Math.max(0,H.hit-dt*2);
if(s.egg){var e=s.egg,w=e.n?Math.max(0,Math.sin(t*1.3)-.9)*10:Math.max(0,Math.sin(t*2.6));obj('egg_'+e.k,g,sx+Math.sin(t*26)*w*3,790,812,190);G.glow(g.x+sx+790*g.k,g.y+730*g.k,(150+30*Math.sin(t*2))*g.k,e.k==='ibex'?'110,180,255':e.k==='owl'?'255,240,200':'255,140,60',e.n?.25:.6);}
var p=P();if(!p)return;var q=D.PET[s.po],st=K.petSt(K.petLv(p).l),hr=(new Date()).getHours(),sleep=(hr>=22||hr<6)&&!H.awake&&st==='adult';pt.t-=dt;
if(H.game){play(g,sx,dt);return;}
if(sleep)pt.m='sleep';else if(pt.t<0){if(pt.m!=='walk'&&Math.random()<.6){pt.m='walk';pt.to=(s.hm.rug?560:480)+Math.random()*560;pt.d=pt.to<pt.x?-1:1;pt.t=9;}else{pt.m='idle';pt.t=1.6+Math.random()*3;}}
if(pt.m==='walk'){pt.x+=pt.d*62*dt;if(Math.abs(pt.x-pt.to)<4)pt.t=-1;}pt.y=Math.max(0,(pt.y||0)-dt*2.6);
var X=g.x+sx+pt.x*g.k,Y=g.y+838*g.k,S=g.k*q.sc*(st==='adult'?1.25:st==='young'?1.25:1.15),hop=Math.abs(Math.sin(t*(pt.m==='walk'?7:0)))*7*g.k+Math.sin(Math.min(1,pt.y)*3.14)*70*g.k;G.shadow(X,Y,130*S,.55);G.pose(q.sp,sleep?'sleep':st,X,Y-hop,{sc:S,flip:pt.d>0,sy:1+Math.sin(t*(sleep?1.2:2.4))*.013});H.px2=X;H.py2=Y-120*S;H.pr=170*S;
if(sleep&&Math.random()<dt*.7)G.text(X-40*S,Y-240*S,'ז','#CFE0F5',20);};
var wr=W.R_().R;wr.drag=function(dx){if(W.RM.home!==W.R_().room||!G.up)return;var k=wr.geo().k;wr.fx=Math.max(300,Math.min(1300,(wr.fx||800)-dx/k));};
H.tap=function(x,y,g){if(H.game){H.game.tap=1;return;}var p=P();if(p&&Math.hypot(x-H.px2,y-H.py2)<Math.max(60,H.pr)){H.awake=1;pt.y=1;pt.m='idle';pt.t=2;G.snd('heal');for(var i=0;i<7;i++)G.fx({k:'txt',x:H.px2+(Math.random()-.5)*90,y:H.py2-20-Math.random()*40,t:'♥',c:['#FF8A7A','#FFC0A8','#FFD27A'][i%3],s:16+Math.random()*14,vy:-60-Math.random()*50,g:20,d:.8});if(!dd().p){dd().p=1;bond(p,5);p.x+=4;K.save();T(p.n+' נצמד אליך');}if(H.redraw)H.redraw();}
else if(s.egg&&!s.egg.n&&Math.hypot(x-(g.x+790*g.k),y-(g.y+730*g.k))<110)hatch();
else if(s.hm.dummy&&Math.hypot(x-(g.x+430*g.k),y-(g.y+640*g.k))<90)train();};
function train(){var q=dd();H.hit=1;G.snd('hit');var g=wr.geo();G.spark(g.x+430*g.k,g.y+630*g.k,16,['#E9D8B0','#C9A66B'],{v:240});if(q.t){T('האימון של היום כבר מאחוריך');return;}q.t=1;var x=Math.round(K.xunit()*4),up=K.gain(x,0);T('אימון טוב. +'+x+' ניסיון');if(up)W.ban('עלית לרמה '+s.lvl,'כל הכבוד','');W.hud();if(H.redraw)H.redraw();}
// ---------- play: throw, wait, call at the right moment
function start(){dd().n++;K.save();W.shut(1);H.awake=1;H.full=1;H.game={i:0,ok:0,t:-.8,fl:1.25,x0:0,done:0};pt.x=800;pt.y=0;wr.fx=800;var n=el('div',{id:'wgt',class:'pl'},[el('p',{id:'wgm',class:'gold',text:'נוגעים כשהכדור בתוך הטבעת'})]);$('#kw').append(n);}
function play(g,sx,dt){var m=H.game,q=D.PET[s.po],st=K.petSt(K.petLv(P()).l),S=g.k*q.sc*1.3,X=g.x+sx+800*g.k,Y=g.y+838*g.k,ty=Y-(st==='adult'?370:st==='young'?300:210)*g.k,t;m.t+=dt;var u=m.t/m.fl;
if(m.jump>0)m.jump-=dt*2;var j=Math.max(0,m.jump||0);G.shadow(X,Y,130*S,.55);G.pose(q.sp,j&&st==='adult'?'atk':st,X,Y-Math.sin(Math.min(1,j)*3.14)*(st==='adult'?110:130)*g.k,{sc:S,rot:j&&st!=='adult'?-.25:0});
cx.strokeStyle='rgba(255,226,160,.95)';cx.lineWidth=4;cx.beginPath();cx.arc(X-(st==='adult'?140:40)*g.k,ty,34,0,6.283);cx.stroke();var bx=X-(st==='adult'?140:40)*g.k;
if(u>=0&&!m.hit){var x=bx+(1-u)*(m.i%2?-1:1)*340*g.k,y=ty-Math.sin(Math.min(1.4,u)*1.57)*0-(1-Math.pow(2*Math.min(1.3,u)-1,2))*180*g.k+(u>1?(u-1)*500*g.k:0),d=Math.hypot(x-bx,y-ty);cx.save();cx.translate(x,y);cx.rotate(m.t*8);var gr=cx.createRadialGradient(-4,-5,2,0,0,15);gr.addColorStop(0,'#FFD9B0');gr.addColorStop(.5,'#C9502A');gr.addColorStop(1,'#6A2414');cx.fillStyle=gr;cx.beginPath();cx.arc(0,0,14,0,6.283);cx.fill();cx.strokeStyle='rgba(255,235,200,.8)';cx.lineWidth=2;cx.beginPath();cx.arc(0,0,14,.6,2.4);cx.stroke();cx.restore();
if(m.tap&&u>.3){m.hit=1;m.r=0;if(d<38){m.ok++;m.jump=1;G.snd('perfect');G.spark(bx,ty,24,q.c,{v:320,add:1});G.text(bx,ty-60,d<14?'בדיוק!':'תפס!','#FFD27A',30,1);}else{G.snd('miss');G.text(bx,ty-60,u<1?'מוקדם':'מאוחר','#F2EADA',24);m.jump=1;}}
else if(u>1.35){m.hit=1;m.r=0;G.snd('miss');G.text(bx,ty-60,'ברח','#F2EADA',24);}}
m.tap=0;if(m.hit){m.r+=dt;if(m.r>.75){m.i++;m.hit=0;m.t=-.35;m.fl=Math.max(.62,1.25-m.i*.12);if(m.i>=6)over();}}}
function over(){var m=H.game,p=P();H.game=null;H.full=0;var n=$('#wgt');if(n)n.remove();bond(p,1+m.ok*.7);var u=grow(p,2+m.ok*2);K.save();G.snd('win');ui();T(p.n+' תפס '+m.ok+' מתוך 6'+(u?'. רמה '+u.l+'!':''));}
var lv=wr.leave;wr.leave=function(){H.game=null;H.full=0;var n=$('#wgt.pl');if(n)n.remove();wr.fx=0;H.redraw=null;lv();};
// ---------- the sheets
var ST={tab:'pet'};
function tabs(l,v,f){return el('div',{class:'w-tabs',role:'group'},l.map(function(x){return el('button',{type:'button','aria-pressed':String(x[0]===v),text:x[1],onclick:function(){G.snd('tick');f(x[0]);}});}));}
W.more.home=ui;
function ui(){var o=W.R_(),c=o.sheet({t:D.HL[s.hm.l][0],sub:D.HL[s.hm.l][1],cls:'home',body:[],foot:[o.back()]});H.redraw=draw;
function draw(){if(!c.b.isConnected)return;K.sync();var b=c.b,y=b.scrollTop;b.textContent='';b.append(tabs([['pet','החיה שלי'],['hs','הבית']],ST.tab,function(t){ST.tab=t;draw();b.scrollTop=0;}));ST.tab==='pet'?pet(b):house(b);b.scrollTop=y;}
function pet(b){var p=P(),q;if(s.egg){q=D.PET[s.egg.k];b.append(el('p',{class:'big',text:s.egg.n?'הביצה ליד הלב שלך. עוד '+(s.egg.n===1?'ניצחון אחד':s.egg.n+' ניצחונות')+' והיא תיפתח.':'יש סדק. ועוד אחד.'}));if(!s.egg.n)b.append(W.btn('לעזור לה להיפתח',hatch,{cls:'gold big',id:'whatch'}));else b.append(W.btn('לחצר הקרב',function(){W.room('arena');},{cls:'gold'}));if(!p)return;}
if(!p){if(s.lvl<3){b.append(el('p',{class:'big',text:'הסל ליד האח ריק. מרמה 3 מישהו ישאיר בו משהו.'}));return;}choose(b);return;}
q=D.PET[s.po];var l=K.petLv(p),f=K.petFood(p),fr=K.petFree(p),st=K.petSt(l.l);
b.append(el('div',{class:'w-ph'},[el('div',{},[el('b',{text:p.n}),el('small',{text:q.n+', רמה '+l.l+', '+{cub:'גור',young:'צעיר',adult:'בוגר'}[st]})]),el('button',{type:'button',class:'w-sw1',text:'שם אחר',onclick:function(){name(p.n,function(v){p.n=v;K.save();draw();});}})]),
el('div',{class:'w-bars'},[['ניסיון',l.x/l.n*100,'#8FE0C8',l.l>=30?'הכול':l.x+'/'+l.n],['שובע',f,'#C98F2E',Math.round(f)+'%'],['קשר',p.bd,'#E0694A',Math.floor(p.bd)+'%']].map(function(x){return el('div',{},[el('span',{text:x[0]}),el('i',{},[el('u',{style:'width:'+Math.min(100,x[1])+'%;background:'+x[2]})]),el('em',{dir:'ltr',text:x[3]})]);})));
var gf=Date.now()-p.g>=6*36e5;if(gf)b.append(W.row('חזרה עם משהו בפה','כל שש שעות '+p.n+' יוצא לסיבוב ומביא מתנה',W.btn('לקחת',function(){var r=K.petGift();if(!r)return;G.snd('up');UI.dlg('מתנה',[el('h2',{text:'תראו מה '+p.n+' מצא'}),W.gotm(r),el('div',{class:'k-btns'},[UI.b('תודה!','',function(e){e.target.closest('dialog').close();draw();})])]);},{cls:'gold s',id:'wpgift'})));
var n=3-dd().n;b.append(el('div',{class:'w-two'},[W.btn('להאכיל',feed,{cls:f<60?'gold':'',dis:f>=96,sub:f>=96?'אין רעב':f<15?'רעב מאוד':'מהמחסן'}),W.btn('לשחק',start,{dis:n<1,sub:n<1?'מחר שוב':n===1?'נשארה פעם אחת':'נשארו '+n+' פעמים',id:'wplay'})]));
if(!dd().p)b.append(el('p',{class:'w-m',text:'אפשר גם ללטף. פשוט לגעת.'}));
b.append(el('p',{class:'w-mem',text:q.pw+'. נזק: '+K.petDmg(p)+' בכל שלושה תורות.'+(f<15?' כרגע בחצי כוח, מרעב.':'')}));
b.append(W.sec(fr>0?(fr===1?'נקודת לימוד אחת':fr+' נקודות לימוד'):'מה כבר יודעים',Object.keys(D.PTR).map(function(k){return W.row(D.PTR[k][0]+(p.tr[k]?', '+p.tr[k]:''),D.PTR[k][1],fr>0?W.btn('ללמד',function(){if(K.petFree(p)<1)return;p.tr[k]++;K.save();G.snd('up');draw();W.hud();},{cls:'gold s'}):null);}).concat(fr>0?[]:[el('p',{class:'w-m',text:'נקודה חדשה בכל שתי רמות.'})])));
var ow=Object.keys(s.pets);if(ow.length>1)b.append(W.sec('מי יוצא איתך',ow.map(function(k){return W.row(s.pets[k].n,D.PET[k].n+', רמה '+K.petLv(s.pets[k]).l,W.btn(k===s.po?'איתך':'לקחת',function(){s.po=k;K.save();G.snd('heal');G.img(D.PET[k].sp+'.webp').p.then(draw);W.hud();},{cls:'s',dis:k===s.po}));})));
if(!s.egg&&ow.length<3){var mx=Math.max.apply(0,ow.map(function(k){return K.petLv(s.pets[k]).l;}));if(mx>=[0,8,14][ow.length])choose(b,1);else b.append(el('p',{class:'w-m',text:'כשאחת החיות תגיע לרמה '+[0,8,14][ow.length]+', יופיע כאן עוד סל.'}));}}
function choose(b,more){b.append(el('p',{class:'big',text:more?'שוב מישהו השאיר סל ליד הדלת.':'מישהו השאיר סל ליד הדלת, ובו פתק: "רק אחת. הן יודעות למי הן מתאימות."'}));Object.keys(D.PET).forEach(function(k){if(s.pets[k])return;var q=D.PET[k];b.append(el('div',{class:'w-rc egg'},[el('img',{src:G.IMG+'kwy_egg_'+k+'.webp',alt:''}),el('div',{},[el('b',{text:q.n}),el('small',{text:q.d}),el('small',{class:'fx',text:q.pw})]),W.btn('לבחור',function(){K.petGet(k);G.snd('heal');G.img('kwy_egg_'+k+'.webp').p.then(draw);},{cls:'gold s','data-egg':k})]));});}
function feed(){var p=P(),q=D.PET[s.po],l=q.eat.filter(function(k){return K.mats(k)>0;});var d=UI.dlg('להאכיל',[el('h2',{text:'מה '+p.n+' אוכל היום?'}),l.length?el('div',{class:'w-store'},l.map(function(k){return el('button',{type:'button',class:'m'+D.MT[k][3],onclick:function(){var r=K.petFeed(k);d.close();if(!r)return;G.snd('heal');H.awake=1;pt.y=1;T(r.fav?'זה האהוב עליו!':'נגמר בשנייה');if(r.up)W.ban('רמה '+r.up.l,p.n,r.up.st?'כבר נראה אחרת':'');draw();}},[el('img',{src:G.IMG+'kwx_'+k+'.webp',alt:''}),el('b',{text:K.mats(k)}),el('span',{text:D.MT[k][0]+(q.fav===k?', האהוב עליו':'')})]);})):el('p',{text:'המחסן ריק מאוכל שמתאים: '+q.eat.slice(0,4).map(function(k){return D.MT[k][0];}).join(', ')+'. אפשר '+(s.po==='ibex'?'ללקט בכפר השיזף':'לדוג במזח הישן')+'.'}),el('div',{class:'k-btns'},[l.length?'':UI.b('למפה','',function(){d.close();W.toMap(s.po==='ibex'?'shezif':'mezah');}),UI.b('לסגור','night',function(){d.close();})])]);}
function house(b){var h=s.hm.l+1,cst=D.HC[h];if(s.hm.bed)b.append(W.btn('לישון',function(){K.sync();var m=K.stats().maxHp;if(s.hp>=m-1){T('אין צורך. כל החיים מלאים');return;}s.hp=m;K.save();G.snd('heal');W.ban('בוקר טוב','כל החיים חזרו','');W.hud();},{cls:'gold',sub:'כל החיים חוזרים, בחינם'}));
if(s.hm.dummy)b.append(W.btn(dd().t?'האימון של היום מאחוריך':'להתאמן על הבובה',function(){train();draw();},{dis:!!dd().t}));
b.append(W.sec('מה אפשר להכניס',Object.keys(D.FR).map(function(k){var q=D.FR[k],has=s.hm[k],ok=K.can(q[2])&&s.gold>=q[1];return el('div',{class:'w-rc'+(has?' has':'')},[el('img',{src:G.IMG+'kwy_'+k+'.webp',alt:''}),el('div',{},[el('b',{text:q[0]}),el('small',{text:q[3]}),has?'':W.need(q[2])]),has?el('em',{class:'k-up',text:'בבית'}):W.btn(q[1].toLocaleString('en')+' זהב',function(){if(!K.can(q[2])||s.gold<q[1])return;K.pay(q[2]);s.gold-=q[1];s.hm[k]=1;K.save();G.snd('up');G.img('kwy_'+k+'.webp').p.then(function(){H.pre();});var g=wr.geo(),i=IT[k];G.spark(g.x+i[0]*g.k,g.y+(i[1]-60)*g.k,40,['#FFE9A8','#FF9A3D'],{v:300,add:1,up:140});draw();W.check();W.hud();},{cls:ok?'gold s':'s',dis:!ok})]);})));
if(cst){var ok=K.can(cst[1])&&s.gold>=cst[0];b.append(W.sec('השלב הבא: '+D.HL[h][0],[el('p',{class:'w-m',text:h===2?'הקירות מתוקנים, וגם 3 כוח נוספים לדרכים.':'עמודים, פסיפס וחלון צבעוני. ובסך הכול 6 כוח נוספים לדרכים.'}),W.need(cst[1]),W.btn('לשפץ',function(){if(!K.can(cst[1])||s.gold<cst[0])return;K.pay(cst[1]);s.gold-=cst[0];s.hm.l=h;K.save();G.snd('win');W.room('home').then(function(){W.ban('הבית השתנה',D.HL[h][0],D.HL[h][1]);});},{cls:ok?'gold':'',dis:!ok,sub:cst[0].toLocaleString('en')+' זהב',id:'whup'})]));}else b.append(el('p',{class:'w-m',text:'אין בעיר בית יפה מזה. שאלנו.'}));}
draw();}
function name(v,f){var i=el('input',{class:'in k-in',id:'wpn',maxlength:'10',autocomplete:'off',value:v||''}),d=UI.dlg('שם',[el('h2',{text:'איך קוראים?'}),el('form',{onsubmit:function(e){e.preventDefault();var t=i.value.replace(/\s+/g,' ').trim().slice(0,10);d.close();f(t||v);}},[i,el('div',{class:'k-btns'},[UI.b('זה השם','',null,{type:'submit'})])])]);}
function hatch(){if(!s.egg||s.egg.n)return;var k=s.egg.k,q=D.PET[k];W.shut(1);G.snd('stone');G.shake(10);var g=wr.geo();for(var i=0;i<3;i++)setTimeout(function(){var x=g.x+790*g.k,y=g.y+730*g.k;G.spark(x,y,50,q.c,{v:460,s:4,add:1,up:160,life:1.1});G.fx({k:'ring',x:x,y:y,r:240,w:12,c:q.c[1],d:1.2});G.snd('crit');},i*420);G.img(q.sp+'.webp').p.then(function(){setTimeout(function(){K.petHatch('');H.pre();pt.x=790;pt.t=3;pt.m='idle';G.snd('win');ST.tab='pet';ui();name(q.def,function(v){P().n=v;K.save();W.ban('ברוכים הבאים',v,q.n);if(H.redraw)H.redraw();});},1400);});}
W.homeUI=ui;
W.homeHint=function(){if(s.hmh||s.lvl<3)return false;s.hmh=1;K.save();W.sheet({t:'משהו מחכה בבית',cls:'low',body:[el('p',{class:'big',text:'קיבלת חדר ליד השער, עם חלון על כל העיר. מישהו השאיר שם סל, ומשהו זז בתוכו.'}),el('div',{class:'w-mts big'},['fox','owl','ibex'].map(function(k){return el('span',{class:'w-egg'},[el('img',{src:G.IMG+'kwy_egg_'+k+'.webp',alt:''})]);}))],foot:[W.btn('לבית',function(){W.shut(1);W.room('home');},{cls:'gold',id:'wtohome'})]});return true;};
})();
