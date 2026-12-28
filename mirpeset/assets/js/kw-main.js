// opening: first visit chooses a hero, then straight into the first battle at the gate
(function(){
var W=KW,s=K.s,cx=G.cx;
Shell.busy=function(){var p=document.body.dataset.place;return p==='battle'&&W.battle.F&&W.battle.F.hp>0&&s.hp>0?'הקרב עוד לא נגמר. יציאה עכשיו מסיימת אותו.':null;};
var C={id:'create',h:s.hero,t:0};
C.ready=function(){return G.load(['k_key.jpg','kw_hero_f.webp','kw_hero_m.webp']);};
C.enter=function(){W.noq=true;W.hud();var inp=el('input',{class:'in k-in',id:'kname',maxlength:'12',autocomplete:'off',placeholder:C.h==='m'?'איתן':'מאיה'});
var bs=[['w','הלוחמת'],['m','הלוחם']].map(function(x){return el('button',{type:'button','aria-pressed':String(C.h===x[0]),text:x[1],onclick:function(){C.pick(x[0]);}});});C.pick=function(h){C.h=h;inp.placeholder=h==='m'?'איתן':'מאיה';bs.forEach(function(b,i){b.setAttribute('aria-pressed',String('wm'[i]===h));});G.snd('swing');C.pop=1;G.to(C,{pop:0},420,G.E.o);};
W.sheet({t:'מי יוצא לדרך?',sub:'שבעת המגדלים כבו בלילה אחד. מישהו צריך להחזיר את האור.',lock:1,quiet:1,cls:'low make',body:[el('div',{class:'w-tabs',role:'group','aria-label':'בחירת גיבור'},bs),el('form',{onsubmit:function(e){e.preventDefault();go();}},[el('label',{class:'w-lb',for:'kname',text:'השם שלי'}),inp,W.btn('לצאת מהשער',null,{cls:'gold big',id:'kgo'})])]});$('#kgo').type='submit';
function go(){s.hero=C.h;s.name=inp.value.replace(/\s+/g,' ').trim().slice(0,12);s.made=1;K.save();W.face();W.hud();W.shut(1);G.snd('bell');W.fight({foe:'boar',lvl:1,bg:'k_arena2.jpg',name:'ליד השער',back:W.toTown});}};
C.tap=function(x,y){if(y<G.H*.62)C.pick(x<(G.up?G.W/2:(G.W-430)/2)?'m':'w');};
C.draw=function(dt){C.t+=dt;var im=G.img('k_key.jpg'),w=G.up?G.W:G.W-430,k=Math.max(G.W/1330,G.H/1088)*(1.04+Math.sin(C.t*.12)*.03);cx.fillStyle='#0E0B09';cx.fillRect(0,0,G.W,G.H);if(im.ok)cx.drawImage(im,G.up?-250*k+30:-40,G.H/2-560*k,1920*k,1088*k);cx.fillStyle='rgba(10,8,8,.5)';cx.fillRect(0,0,G.W,G.H);var gy=G.up?G.H*.55:G.H*.86,S=G.up?Math.min(G.W/760,G.H/1500):Math.min(G.H/960,w/980);
[['m','kw_hero_m',.29],['w','kw_hero_f',.72]].forEach(function(h){var on=C.h===h[0],p=on?'win':'guard',x=w*h[2];if(on)G.glow(x,gy-190*S,330*S,'255,180,90',.42);G.shadow(x,gy,140*S,.7);cx.save();if(!on)cx.filter='brightness(.5)';G.pose(h[1],p,x,gy-(on?Math.sin(C.t*2)*3:0),{sc:S*(on?1.06+.05*(C.pop||0):.92),white:on?(C.pop||0)*.6:0});cx.restore();});G.weather('ember',dt,18);};
W.create=C;
G.start();W.face();W.hud();
var first=!s.made?C:s.enc||s.pend?W.map:W.town;
if(s.pend&&!s.enc)s.pend=null;
G.load(first===C?['k_key.jpg','kw_hero_f.webp','kw_hero_m.webp']:['k_key.jpg','kw_map.webp'],function(v){Shell.progress(v);}).then(function(){return first.ready();}).then(function(){G.place=first;document.body.dataset.place=first.id;if(first.size)first.size();first.enter();Shell.ready();setTimeout(function(){if(first.opened)first.opened();},900);});
document.documentElement.classList.add('kwl');
})();
