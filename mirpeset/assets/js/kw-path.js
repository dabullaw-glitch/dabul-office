// the way of the hero: fighter, hunter or mage. each plays differently, with skills of its own in the fight
(function(){
var W=KW,K=window.K,s=K.s,D=K.D;
// id: name, active (turns between uses) or 0, does it take the turn, what it says for ranks 1 to 3, needs (points already spent on the way)
D.SKP={w:{n:'לוחם',d:'קרוב, חזק, ולא זז אחורה.',l:['w1','w2','w3','w4'],c:'#FF9A5A'},r:{n:'צייד',d:'רואה את החולשה לפני שהיריב יודע שיש לו.',l:['r1','r3','r4','r2'],c:'#C9DB6A'},m:{n:'קוסם',d:'אש, קרח וברק. וסבלנות.',l:['m1','m2','m3','m4'],c:'#A9A0FF'}};
D.SK={
w1:['מכה אדירה',4,1,['מכה אחת חזקה פי 2','פי 2.4','פי 2.8, וגם דרך המגן של היריב'],0],
w2:['חומת מגן',6,0,['שתי המכות הבאות שלו נחלשות ב־60%, וחלק חוזר אליו','ב־70%','ב־80%'],2],
w3:['קריאת קרב',6,0,['ממלאת 30% ממד הלהבות, ומחזקת מכות ב־20% לשלושה תורות','40% ו־25%','50% ו־30%'],4],
w4:['שתי חרבות',0,0,['12% סיכוי למכה נוספת','20%','28%'],1],
r1:['חץ נוקב',3,1,['פגיעה בנקודה החלשה, גם אם היא מוגנת. חזקה פי 1.4','פי 1.7','פי 2'],0],
r3:['צעד רוח',5,0,['מתחמקים בטוח מהמכה הבאה, ומחזירים מכה','המכה החוזרת חזקה יותר','חזקה עוד יותר'],2],
r4:['קריאת הלהקה',5,0,['החיה שלך תוקפת מיד. בלי חיה, בא זאב','חזק ב־30%','חזק ב־60%'],4],
r2:['עין הנץ',0,0,['קל יותר לפגוע בדיוק בזמן, ו־3% יותר מכות קריטיות','עוד יותר, ו־6%','עוד יותר, ו־9%'],1],
m1:['כדור אש',3,1,['פגיעה חזקה פי 1.4, והיריב נשרף שלושה תורות','פי 1.7','פי 2'],0],
m2:['רסיס קרח',5,1,['פוגע ומקפיא. יריב גדול קופא בחצי מהפעמים','פי 1.2','פי 1.5'],2],
m3:['ברק',6,1,['הברק חזק פי 2.4','פי 2.9','פי 3.4'],4],
m4:['ספר הלחשים',0,0,['הלחשים חזקים ב־10%','ב־20%, וחוזרים תור אחד מהר יותר','ב־30%'],1],
a1:['לב חזק',0,0,['6% יותר חיים','12%','18%'],0],a2:['שעון החול',0,0,['10% יותר ניסיון','20%','30%'],0],a3:['יד של זהב',0,0,['6% יותר זהב מקרבות','12%','18%'],0],a4:['נוצת הפניקס',0,0,['פעם אחת בקרב קמים אחרי נפילה, עם 25% מהחיים','40%','55%'],5]};
s.sk=s.sk||{p:null,r:{}};
var R=function(id){return s.sk.r[id]||0;};K.skv=R;
K.skFree=function(){var n=0;for(var k in s.sk.r)n+=s.sk.r[k];return Math.max(0,s.lvl-3)-n;};
K.skSpent=function(){var n=0;for(var k in s.sk.r)n+=s.sk.r[k];return n;};
K.skUp=function(id){if(K.skFree()<1||R(id)>=3||K.skSpent()<D.SK[id][4])return false;s.sk.r[id]=R(id)+1;K.save();return true;};
K.skPick=function(p){s.sk={p:p,r:{}};s.sk.r[D.SKP[p].l[0]]=1;K.save();};
K.skCost=function(){return s.lvl*40;};
K.skReset=function(){if(s.gold<K.skCost())return false;s.gold-=K.skCost();s.sk={p:null,r:{}};K.save();return true;};
K.mods.push(function(o){o.hpm*=1+.06*R('a1');o.crx+=3*R('r2');});
D.ACH.push(['sk1','מצאת את הדרך','לבחור לוחם, צייד או קוסם','path',1,150],['sk2','מאסטר','ללמוד כישור אחד עד הסוף','skm',1,300]);
var cnt=K.count;K.count=function(k){return k==='path'?(s.sk.p?1:0):k==='skm'?Object.keys(s.sk.r).filter(function(i){return s.sk.r[i]>=3;}).length:cnt(k);};
D.TIPS.push('מכה אדירה, חץ נוקב וכדור אש תופסים את התור. מגן, צעד רוח וקריאה לא.','מי שבחר דרך יכול להתחרט. באולם המגדל כבר ראו הכול.');
// ---------- choosing and learning, in the hall
W.pathIn=function(b,draw){var p=s.sk.p,f=K.skFree();if(s.lvl<4){b.append(el('p',{class:'big',text:'ברמה 4 בוחרים דרך: לוחם, צייד או קוסם. לכל אחד כישורים אחרים בקרב.'}));return;}
if(!p){b.append(el('p',{class:'big',text:'איך נלחמים מכאן? אפשר לשנות אחר כך, תמורת זהב.'}));Object.keys(D.SKP).forEach(function(k){var q=D.SKP[k];b.append(el('article',{class:'w-way'},[el('div',{class:'im'},q.l.slice(0,3).map(function(i){return el('img',{src:G.IMG+'kws_'+i+'.webp',alt:''});})),el('div',{class:'tx'},[el('b',{text:q.n,style:'color:'+q.c}),el('p',{text:q.d}),el('small',{text:q.l.slice(0,3).map(function(i){return D.SK[i][0];}).join(', ')})]),W.btn('לבחור ב'+q.n,function(){K.skPick(k);G.snd('bell');W.ban('הדרך שלך',q.n,'הכישור הראשון כבר אצלך');draw();W.check();},{cls:'gold','data-way':k})]));});return;}
var q=D.SKP[p];b.append(el('div',{class:'w-ph'},[el('div',{},[el('b',{text:'דרך ה'+q.n,style:'color:'+q.c}),el('small',{text:f>0?(f===1?'נקודה אחת ללמידה':f+' נקודות ללמידה'):'נקודה חדשה בכל רמה'})])]));
function row(i){var x=D.SK[i],r=R(i),lk=K.skSpent()<x[4],mx=r>=3;return el('div',{class:'w-sr'+(r?'':' off')},[el('div',{class:'ic'},[el('img',{src:G.IMG+'kws_'+i+'.webp',alt:''}),el('i',{},[0,1,2].map(function(n){return el('u',{class:n<r?'on':''});}))]),el('div',{},[el('b',{text:x[0]}),el('small',{text:(r?x[3][r-1]:x[3][0])+'.'}),r&&!mx?el('small',{class:'fx',text:'הבא: '+x[3][r]+'.'}):'',x[1]?el('small',{text:'חוזר אחרי '+(x[1]-(R('m4')>1&&p==='m'?1:0))+' תורות'+(x[2]?'':', ולא תופס את התור')}):'']),mx?el('em',{class:'k-up',text:'הכול'}):lk?el('em',{text:'אחרי '+x[4]+' נקודות'}):W.btn(r?'לחזק':'ללמוד',function(){if(K.skUp(i)){G.snd('up');draw();W.check();}},{cls:f>0?'gold s':'s',dis:f<1})]);}
b.append(W.sec('כישורי הדרך',q.l.map(row)),W.sec('לכל דרך',['a1','a2','a3','a4'].map(row)),W.row('לבחור דרך אחרת','כל הנקודות חוזרות אליך',W.btn(K.skCost().toLocaleString('en')+' זהב',function(){var d=UI.dlg('דרך אחרת',[el('h2',{text:'להתחיל דרך אחרת?'}),el('p',{text:'הנקודות חוזרות, והזהב נשאר באולם.'}),el('div',{class:'k-btns'},[UI.b('כן, מתחילים','',function(){d.close();if(K.skReset()){G.snd('bell');draw();W.hud();}}),UI.b('להישאר','night',function(){d.close();})])]);},{cls:'s',dis:s.gold<K.skCost()})));};
W.pathHint=function(){if(s.skh||s.lvl<4)return false;s.skh=1;K.save();W.sheet({t:'הגיע הזמן לבחור דרך',cls:'low',body:[el('p',{class:'big',text:'המפקד אורן מחכה באולם. לוחם, צייד או קוסם: כל אחד מקבל כישורים אחרים בקרב.'}),el('div',{class:'w-mts big'},['w1','r1','m1'].map(function(k){return el('span',{class:'w-mt sk'},[el('img',{src:G.IMG+'kws_'+k+'.webp',alt:''})]);}))],foot:[W.btn('לאולם',function(){W.shut(1);W.room('hall','path');},{cls:'gold',id:'wtoway'})]});return true;};
// ---------- in the fight
var X={cd:{}};function act(){return s.sk.p?D.SKP[s.sk.p].l.filter(function(i){return D.SK[i][1]&&R(i);}):[];}
W.skIn=function(B){X={cd:{},wall:0,cry:0,step:0,rev:R('a4')?1:0};B.win=.16+.035*R('r2');var n=$('#wsk');n.textContent='';act().forEach(function(i){var b=el('button',{type:'button','data-sk':i,'aria-label':D.SK[i][0],onclick:function(){press(B,i);}},[el('img',{src:G.IMG+'kws_'+i+'.webp',alt:''}),el('i')]);n.append(b);});};
W.skBar=function(B){$$('#wsk button').forEach(function(b){var c=X.cd[b.dataset.sk]||0;b.disabled=c>0;$('i',b).textContent=c||'';});};
function cd(i){X.cd[i]=D.SK[i][1]+(D.SK[i][2]?0:1)-(R('m4')>1?1:0);}
function press(B,i){if(B.ph!=='me'||!B.pick||X.cd[i])return;if(D.SK[i][2]){B.pick({k:'sk',id:i});return;}cd(i);free(i,B);}
window.SK=function(){var B=W.battle;if(B.ph!=='me'||!B.pick)return false;var l=act().filter(function(i){return!X.cd[i];});if(!l.length)return false;press(B,l[0]);return true;};
W.skMul=function(c){var m=1;if(X.cry>0)m*=1.15+.05*R('w3');return m;};
W.skTurn=async function(c){for(var k in X.cd)if(X.cd[k]>0)X.cd[k]--;if(X.cry>0)X.cry--;if(X.call){var n=X.call;X.call=0;return await call(c,n);}return false;};
// blows that wait for nobody
function at(c){return c.P(c.H.hx,c.B.gy-190*c.B.S);}
function free(i,B){var c=W._cx,q;if(!c)return;q=at(c);if(i==='w2'){X.wall=2;G.snd('block');G.fx({k:'ring',x:q.x,y:q.y,r:170,w:12,c:'#FFD27A',d:1.1});G.text(q.x,q.y-90,'חומת מגן','#FFD27A',28,1);}
if(i==='w3'){X.cry=3;B.fury=Math.min(100,B.fury+20+10*R('w3'));G.snd('roar');G.shake(12);G.fx({k:'ring',x:q.x,y:q.y+80,r:360,w:16,c:'#FF7A4A',d:1.1,fl:.4});G.text(q.x,q.y-90,'קריאת קרב!','#FF9A5A',32,1);}
if(i==='r3'){X.step=1;G.snd('miss');G.spark(q.x,q.y+60,30,['#C9DB6A','#EFFFE2','#C9963A'],{v:260,g:-60,life:1});G.text(q.x,q.y-90,'צעד רוח','#C9DB6A',28,1);}
if(i==='r4'){X.call=R('r4');G.snd('roar');G.text(q.x,q.y-90,'הלהקה בדרך','#C9DB6A',28,1);}c.plates();}
async function call(c,n){var B=c.B,F=c.F,E=c.E,z=c.zone(1),mul=1+.3*(n-1);if(W.petTurn&&K.pet&&K.pet()){var od=K.petDmg;K.petDmg=function(p){return Math.round(od(p)*1.2*mul);};var t=B.turn,tr=0;B.turn=2;try{tr=await W.petTurn(c);}finally{B.turn=t;K.petDmg=od;}return tr;}
var st={x:G.W+120,y:B.gy};await G.img('kw_thorn.webp').p;X.wf=st;await G.tw(420,function(e){st.x=G.W+120+(z.x+40-G.W-120)*e;},G.E.i);var d=Math.round(K.stats().atk*.62*mul);F.hp=Math.max(0,F.hp-d);E.pose='hit';E.white=.9;G.snd('hit');G.spark(z.x,z.y,22,['#C9DB6A','#8B6A44'],{v:380});G.text(z.x,z.y-50,d,'#C9DB6A',40);c.plates();await G.wait(120);E.white=0;await G.tw(320,function(e){st.x=z.x+40+(G.W+160-z.x-40)*e;});X.wf=null;if(F.hp>0)E.pose='idle';return F.hp<=0;}
var pd=W.petDraw;W.petDraw=function(c,dt,gy){W._cx=c;if(pd)pd(c,dt,gy);if(X.wall>0){var q=at(c);G.glow(q.x-30*c.B.S,q.y+50,150*c.B.S*1.4,'255,210,120',.3+.08*Math.sin(G.t*5));}if(X.cry>0){var u=c.P(c.H.x,gy);G.glow(u.x,u.y-90*c.B.S,190*c.B.S*1.3,'255,90,40',.28+.1*Math.sin(G.t*9));}if(X.wf)G.pose('kw_thorn',Math.floor(G.t*9)%2?'atk':'idle',X.wf.x,gy+10,{sc:c.B.S*.8,flip:true,look:'white'});if(X.pj){var p=X.pj;p.d(p);}};
// a strike with a skill: the hero moves, something flies
W.skUse=async function(c,i){cd(i);var B=c.B,F=c.F,E=c.E,H=c.H,r=R(i),t=K.stats(),bk=1+(s.sk.p==='m'?.1*R('m4'):0),wk=c.f.wk,z=c.zone(i==='r1'||i==='m3'?wk:1),base=(t.atk*.55+Math.random()*8)*W.skMul(c),d;
if(i==='w1'){H.pose='wind';await G.to(H,{x:H.hx+22,sy:.95},260);G.snd('swing');H.pose='leap';var x0=H.x,tx=E.x+(KWA[B.hs].slash[4]*.62+90)*B.S;await G.tw(340,function(e,l){H.x=x0+(Math.min(H.hx-20,tx)-x0)*e;H.y=-Math.sin(l*3.14)*230*B.S;H.sy=1;},G.E.l);H.y=0;H.pose='slash';d=base*[2,2.4,2.8][r-1];if(B.gz===1&&r<3)d*=.75;blow(c,z,d,'#FF9A5A',1);G.fx({k:'ring',x:z.x,y:c.P(0,B.gy).y,r:320,w:16,c:'#FFB14A',d:1.2,fl:.3});await G.wait(300);H.pose='guard';await G.to(H,{x:H.hx},240,G.E.o);}
else if(i==='r1'){H.pose='wind';await G.to(H,{x:H.hx+10},240);H.pose='thrust';G.snd('arrow');var a=at(c);await fly(210,a,z,function(x,y,an){var q=G.cx;G.glow(x,y,34,'200,230,120',.7);q.save();q.translate(x,y);q.rotate(an);q.fillStyle='#E9F2C0';q.fillRect(-70,-2,70,4);q.beginPath();q.moveTo(14,0);q.lineTo(-8,-8);q.lineTo(-8,8);q.fill();q.restore();});d=base*[1.4,1.7,2][r-1]*1.25;blow(c,z,d,'#C9DB6A',1);await G.wait(220);H.pose='guard';}
else if(i==='m1'){H.pose='win';G.snd('bell');await G.wait(260);H.pose='thrust';G.snd('swing');await fly(330,at(c),z,function(x,y){G.glow(x,y,90,'255,120,40',.9);G.glow(x,y,38,'255,240,190',1);if(Math.random()<.7)G.spark(x,y,2,['#FF9A3D','#FFD27A'],{v:90,add:1,life:.6});});d=base*[1.4,1.7,2][r-1]*bk;blow(c,z,d,'#FF9A3D',1);G.snd('boom');if(F.hp>0)B.burn=3;await G.wait(240);H.pose='guard';}
else if(i==='m2'){H.pose='win';G.snd('ice');await G.wait(240);H.pose='thrust';await fly(260,at(c),z,function(x,y,an){var q=G.cx;G.glow(x,y,60,'130,210,255',.8);q.save();q.translate(x,y);q.rotate(an);q.fillStyle='rgba(215,242,255,.95)';q.beginPath();q.moveTo(34,0);q.lineTo(0,-11);q.lineTo(-30,0);q.lineTo(0,11);q.fill();q.restore();});d=base*[1,1.2,1.5][r-1]*bk;blow(c,z,d,'#A9DDFF',1);if(F.hp>0&&(!c.f.boss||Math.random()<.5))c.hold('קיפאון','#C5ECFF',z);await G.wait(240);H.pose='guard';}
else if(i==='m3'){H.pose='win';B.dark=.6;G.snd('warn');await G.wait(420);for(var n=0;n<3;n++){B.bo=.26;B.bx=c.zone(n);G.snd(n===2?'crit':'hit');G.shake(10+n*5);G.spark(B.bx.x,B.bx.y,24,['#fff','#A9A0FF','#86C6FF'],{v:520,add:1});if(n<2){E.white=.8;await G.wait(130);E.white=0;}}B.dark=0;d=base*[2.4,2.9,3.4][r-1]*bk;blow(c,z,d,'#C9C2FF',1);G.snd('boom');await G.wait(320);H.pose='guard';}
if(F.hp>0)E.pose='idle';};
function fly(ms,a,z,f){X.pj={x:a.x,y:a.y,d:function(p){f(p.x,p.y,Math.atan2(z.y-a.y,z.x-a.x));}};return G.tw(ms,function(e,l){X.pj.x=a.x+(z.x-a.x)*l;X.pj.y=a.y+(z.y-a.y)*l-Math.sin(l*3.14)*26;},G.E.l).then(function(){X.pj=null;});}
function blow(c,z,d,col,big){d=Math.max(1,Math.round(d));var F=c.F,E=c.E;F.hp=Math.max(0,F.hp-d);E.pose='hit';E.white=1;G.snd('crit');G.fx({k:'slash',x:z.x,y:z.y,r:130*c.B.S*1.6,rot:-.3,dir:1,c:col,d:3.2});G.spark(z.x,z.y,40,[col,'#fff','#FFE9A8'],{v:560,s:4,up:140,add:1});G.text(z.x,z.y-54,d,col,54,1);G.shake(15);c.B.cam.z=1.12;G.to(c.B.cam,{z:1},420);c.B.fury=Math.min(100,c.B.fury+12);c.plates();G.wait(150).then(function(){E.white=0;});}
W.skAfter=async function(c,p,d){if(s.sk.p!=='w'||!R('w4')||c.F.hp<=0||Math.random()>[0,.12,.2,.28][R('w4')])return;await G.wait(90);var x=Math.max(1,Math.round(d*.6));c.F.hp=Math.max(0,c.F.hp-x);G.snd('hit');G.fx({k:'slash',x:p.x-12,y:p.y+14,r:100*c.B.S*1.6,rot:.9,dir:-1,c:'#FF9A5A',d:4});G.text(p.x-34,p.y-24,x,'#FF9A5A',34);c.plates();await G.wait(80);};
W.skHurt=function(c,d){if(X.wall>0){X.wall--;var k=[0,.6,.7,.8][R('w2')],x=Math.max(1,Math.round(d*.5+K.stats().atk*.15)),z=c.zone(1);d=Math.max(1,Math.round(d*(1-k)));c.F.hp=Math.max(1,c.F.hp-x);G.text(z.x,z.y-40,x,'#FFD27A',30);G.snd('block');}return d;};
W.skDodge=function(c){c.B.stp=0;if(!X.step)return false;X.step=0;c.B.stp=1;c.B.stag=0;var z=c.zone(c.f.wk),d=Math.round(K.stats().atk*[0,.45,.6,.8][R('r3')]);c.F.hp=Math.max(1,c.F.hp-d);G.fx({k:'slash',x:z.x,y:z.y,r:110*c.B.S*1.6,rot:.4,dir:1,c:'#C9DB6A',d:3.6});G.text(z.x,z.y-50,d,'#C9DB6A',38);return true;};
W.skRev=async function(c){if(!X.rev)return;X.rev=0;var q=at(c),m=K.stats().maxHp;G.slow=.5;G.snd('bell');await G.wait(300);G.slow=1;s.hp=Math.round(m*[0,.25,.4,.55][R('a4')]);G.snd('up');for(var i=0;i<3;i++)G.fx({k:'ring',x:q.x,y:q.y+60,r:200+i*90,w:12,c:i%2?'#FF7A3A':'#FFD27A',d:1.1-i*.2});G.spark(q.x,q.y+40,70,['#FF7A3A','#FFD27A','#fff'],{v:420,g:-120,up:200,add:1,life:1.2,s:4});G.text(q.x,q.y-90,'הנוצה בערה','#FFB054',34,1);c.H.pose='win';c.plates();await G.wait(900);c.H.pose='guard';};
})();
