// opening: the first friend, then the camp
(function(){
var C=window.CR,s=C.s,W=window.KW,cx=G.cx,F=[1,3,20],P={id:'create',i:1,t:0};
P.ready=function(){return G.load(['wo_valley.jpg'].concat(F.map(function(i){return W.sp(i)+'.webp';})));};
P.enter=function(){W.noq=true;var tx={1:['מהירה ונועזת','מכות זריזות של שמש'],3:['חזק וסבלני','מגן טוב, אבן'],20:['זריזה, עוזרת לכולם','מרפאת את החבורה, עלה']},c=W.sheet({t:'מי הולך איתכם ראשון?',sub:'חיות הפלא לא נתפסות. הן מצטרפות למי שיודע להקשיב, לחכות ולתת.',lock:1,quiet:1,cls:'low make',body:[]}),d;
P.pick=function(i){if(i===P.i&&d)return;P.i=i;P.pop=1;G.to(P,{pop:0},420,G.E.o);G.snd('swing');draw();};
function draw(){d=1;c.b.textContent='';var id=F[P.i],a=C.an(id);c.b.append(el('div',{class:'w-tabs',role:'group','aria-label':'בחירת חיה'},F.map(function(q,i){return el('button',{type:'button','aria-pressed':String(i===P.i),text:C.an(q).name,onclick:function(){P.pick(i);}});})),el('div',{class:'wo-line'},[C.tag(a.el),el('span',{text:tx[id][0]+'. '+tx[id][1]+'.'})]),el('p',{text:a.story}),W.btn('לבחור '.concat(C.g(id,'אותו','אותה')),function(){C.join(id);s.car=Math.max(20,s.car);C.save();G.snd('win');W.shut(1);T(a.name+' '+C.g(id,'הצטרף','הצטרפה')+' אליכם');W.toCamp({title:'המחנה',sub:'הבית של כל החיות שלכם'});},{cls:'gold big',id:'wopick'}));}draw();};
function xs(){var w=G.up?G.W:G.W-(G.W>900?430:G.W*.5),x0=G.up?0:0;return[x0+w*.8,x0+w*.5,x0+w*.2];}
P.tap=function(x,y){var X=xs(),b=0;X.forEach(function(q,i){if(Math.abs(q-x)<Math.abs(X[b]-x))b=i;});P.pick(b);};
P.draw=function(dt){P.t+=dt;var im=G.img('wo_valley.jpg'),k=Math.max(G.W/1680,G.H/952)*(1.05+Math.sin(P.t*.15)*.02);cx.fillStyle='#16210F';cx.fillRect(0,0,G.W,G.H);var gy=G.up?G.H*.44:G.H*.78,oy=Math.min(0,Math.max(G.H-952*k,gy-952*.8*k));if(im.ok)cx.drawImage(im,G.W/2-840*k,oy,1680*k,952*k);var X=xs(),S=G.up?G.W/900:Math.min(G.H/900,(G.W-430)/1300);S=Math.max(.3,S);F.forEach(function(id,i){var on=i===P.i,x=X[i],y=gy+(on?14:-10),z=S*(on?1.15+.06*(P.pop||0):.8)*Math.sqrt(W.SZ[id]);if(on)G.glow(x,y-90*z,300*z,W.rgb[C.an(id).el],.55);G.shadow(x,y,120*z,.5);W.beast(id,1,on&&P.pop>.3?'atk':'idle',x,y-(on?Math.abs(Math.sin(P.t*2.2))*6:0),z,{flip:i===0,white:on?(P.pop||0)*.5:0,al:on?1:.8});});G.weather('petal',dt,12);};
W.create=P;
$('#wq').onclick=function(){W.goal();};$('#wme').onclick=function(){W.toCampOr(function(){W.care(W.lead());});};$('#wmn').onclick=function(){W.menu();};
$$('.w-nav [data-n]').forEach(function(b){b.onclick=function(){var n=b.dataset.n,p=document.body.dataset.place;G.snd('tick');if(n==='town')p==='town'?W.shut():W.toCamp();else if(n==='map')p==='map'?W.shut():W.toMap();else if(n==='bag')W.team();else W.book();};});
setInterval(function(){if(!document.hidden&&document.body.dataset.place!=='battle')W.hud();},15000);
G.start();W.hud();var first=C.count()?W.camp:P;
G.load(first===P?['wo_valley.jpg']:['wo_camp.jpg','wo_things.webp'],function(v){Shell.progress(v);}).then(function(){return first.ready();}).then(function(){G.place=first;document.body.dataset.place=first.id;if(first.size)first.size();first.enter();Shell.ready();setTimeout(function(){if(first.opened)first.opened();},900);});
document.documentElement.classList.add('kwl');
})();
