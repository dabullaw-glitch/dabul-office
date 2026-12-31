// Wonders world on the whole screen: what stands over the picture. top line, step line, sheets, banners, shared drawing of the animals
(function(){
var C=window.CR,s=C.s,cx=G.cx,W=window.KW={s:s};
// new saved fields. an old save opens with sensible values
s.food=s.food||{leaves:2,bugs:2,flowers:1};s.mix=s.mix||0;s.care=s.care||{};s.j=s.j||{};s.mq=s.mq||0;s.trip=s.trip||[];s.lg=s.lg||0;s.gf=s.gf||Date.now()-4*36e5;s.gr=s.gr||{};
C.TASKS.push(['care',3,'לטפל בשלוש חיות',15]);
W.day=function(){var d=ilToday().key;if(s.q.d!==d){s.q={d:d,meet:0,win:0,train:0,care:0,got:{}};s.care={};C.save();}s.q.care=s.q.care||0;if(s.cd!==d){s.cd=d;s.care={};}return d;};W.day();
W.IC={pod:'M4.500 19.500C3 11 10 3.500 19.500 4.500 20.500 14 13 21 4.500 19.500zM7.500 16.500l9-9M10 11l3 3',paw:'M12 12.500c2.800 0 5 2.400 5 4.700 0 1.900-1.400 2.700-2.900 2.300a8 8 0 0 0-4.200 0C8.400 19.900 7 19.100 7 17.200c0-2.300 2.200-4.700 5-4.700zM5 13.500c-1 0-1.700-1-1.700-2.200S4 9 5 9s1.700 1 1.700 2.300S6 13.500 5 13.500zM19 13.500c-1 0-1.700-1-1.700-2.200S18 9 19 9s1.700 1 1.700 2.300-.7 2.200-1.700 2.200zM9 9c-1 0-1.800-1-1.800-2.400S8 4 9 4s1.800 1.200 1.800 2.600S10 9 9 9zM15 9c-1 0-1.800-1-1.800-2.400S14 4 15 4s1.800 1.200 1.800 2.600S16 9 15 9z',camp:'M3 20 12 4l9 16zM12 20v-6l-3.500 6M12 14l3.500 6M10.500 2.500 12 4l1.500-1.500',map:'M3 6.500 9 4l6 2.500L21 4v13.500L15 20l-6-2.500L3 20zM9 4v13.500M15 6.500V20',team:'M8 11a3.500 3.500 0 1 0 0-7 3.500 3.500 0 0 0 0 7zM2 20c0-4 2.700-6.500 6-6.500s6 2.500 6 6.500zM16 11.500a3 3 0 1 0-1-5.800M17 14c3 .4 5 2.700 5 6h-4',book:'M4 5c3-1 6-.6 8 1 2-1.600 5-2 8-1v14c-3-1-6-.6-8 1-2-1.600-5-2-8-1zM12 6v14',more:'M5 7h14M5 12h14M5 17h14',x:'M6 6l12 12M18 6 6 18',heart:'M12 20C5 15 3 11.500 3 8.500A4.500 4.500 0 0 1 12 7a4.500 4.500 0 0 1 9 1.500C21 11.500 19 15 12 20z'};
W.ico=function(p,z){var N='http://www.w3.org/2000/svg',v=document.createElementNS(N,'svg');v.setAttribute('viewBox','0 0 24 24');v.setAttribute('width',z||22);v.setAttribute('height',z||22);v.setAttribute('aria-hidden','true');v.setAttribute('class','w-i');var q=document.createElementNS(N,'path');q.setAttribute('d',W.IC[p]||p);v.append(q);return v;};
W.btn=function(t,f,o){o=o||{};var b=el('button',{type:'button',class:'w-b '+(o.cls||''),onclick:f},[]);if(o.dis)b.disabled=true;if(o.id)b.id=o.id;b.append(el('span',{text:t}));if(o.sub)b.append(el('small',{text:o.sub}));return b;};
W.sec=function(t,k){return el('section',{class:'w-sec'},[t?el('h3',{text:t}):''].concat(k));};
W.row=function(t,sub,b,pre){return el('div',{class:'w-row'},[pre||'',el('div',{style:'flex:1'},[el('b',{text:t}),sub?el('small',{text:sub}):'']),b||'']);};
W.pic=function(id,o){o=o||{};var i=el('img',{class:'wo-pic e-'+C.an(id).el+' s'+(s.own[id]?s.own[id].st:o.st||0)+(o.cls?' '+o.cls:''),src:C.src(id,o.big),alt:'',decoding:'async'});return i;};
W.food=function(f){return f==='mix'?el('i',{class:'wo-bowl'}):el('img',{src:BASE+'img/cf_'+C.FOOD[f][1]+'.webp',alt:'',decoding:'async'});};
// what this animal eats from my basket. hunters and scavengers eat from the keepers' bowl
W.eats=function(id){var l=C.an(id).food.filter(function(f){return C.FOOD[f][1];});return l.length?l:['mix'];};
W.foodName=function(f){return f==='mix'?'קערת השומרים':C.FOOD[f][0];};
W.have=function(f){return f==='mix'?s.mix:s.food[f]||0;};
W.addFood=function(f,n){if(f==='mix')s.mix+=n;else s.food[f]=(s.food[f]||0)+n;};
W.away=function(id){return s.trip.some(function(t){return t.id===+id;});};
W.lead=function(){return s.team[0]||1;};
// ---- top line
W.hud=function(){W.day();s.snd=Shell.sound?1:0;var id=W.lead(),o=s.own[id];if(!o)return;var im=$('#wf'),src=C.src(id);if(im.getAttribute('src')!==src)im.src=src;$('#wn').textContent=C.an(id).name;$('#wl').textContent=o.l;$('#wxp').style.width=(o.l>=C.MAXL?100:o.x/C.need(o.l)*100)+'%';$('#wg').textContent=s.car;$('#we').textContent=C.count()+'/'+C.A.length;
var q=W.step();$('#wq').hidden=!q||!!W.noq;if(q){$('#wqt').textContent=q.t;$('#wqd').textContent=q.d;}
$('#wdot').hidden=!Object.keys(s.own).some(function(i){return C.canGrow(+i)&&s.car>=C.GCOST[s.own[i].st];});$('#wdot2').hidden=!C.TASKS.some(function(t){return s.q[t[0]]>=t[1]&&!s.q.got[t[0]];})&&!s.trip.some(function(t){return t.end<=Date.now();});};
// ---- banners, one after the other
var BQ=[],bon=0;W.ban=function(a,b,c){BQ.push([a,b,c]);if(BQ.length>3)BQ.splice(1,1);if(!bon){bon=1;setTimeout(nextb,80);}};function nextb(){if(BQ.length&&(W.cur||G.going)){bon=1;setTimeout(nextb,400);return;}var x=BQ.shift();if(!x){bon=0;return;}bon=1;var n=el('div',{class:'w-ban',role:'status'},[el('small',{text:x[0]}),el('b',{class:'gt',text:x[1]}),x[2]?el('span',{text:x[2]}):'']);$('#kw').append(n);G.snd('up');setTimeout(function(){n.classList.add('off');setTimeout(function(){n.remove();nextb();},450);},BQ.length?1500:2500);}
// ---- a sheet: from below on a phone, from the side on a computer
// a sheet that opens over a room or over a question keeps it below, and closing the upper one brings it back
function low(c){c.n.style.display='none';c.n.inert=true;W.cur=null;return c;}
function drop(c){if(c){c.n.remove();if(c.o.leave)c.o.leave();}}
function lift(c){c.n.style.display='';c.n.inert=false;W.cur=c;document.body.classList.add('w-open');}
W.sheet=function(o){var up=W.cur,bs=null;if(up){if(up.o.lock&&!o.lock)bs=low(up);else if(up.bs){if(o.lock)drop(up.bs);else bs=up.bs;up.bs=null;}}W.shut(1);var h=el('h2',{class:'gt',text:o.t,tabindex:'-1'}),b=el('div',{class:'w-sb'}),n=el('section',{class:'w-sheet '+(o.cls||''),'aria-label':o.t},[el('header',{},[el('div',{},[h,o.sub?el('p',{text:o.sub}):'']),o.lock?'':el('button',{type:'button',class:'w-x','aria-label':'לסגור',onclick:function(){W.shut();}},[W.ico('x')])]),b]);
(o.body||[]).forEach(function(x){if(x)b.append(x);});if(o.foot&&o.foot.length)n.append(el('footer',{},o.foot));$('#kw').append(n);document.body.classList.add('w-open');void n.offsetWidth;n.classList.add('on');W.cur={n:n,b:b,o:o,bs:bs};if(!o.quiet)G.snd('open');setTimeout(function(){h.focus({preventScroll:true});},60);return W.cur;};
W.shut=function(q){var c=W.cur;if(!c)return;W.cur=null;document.body.classList.remove('w-open');c.n.classList.remove('on');c.n.inert=true;setTimeout(function(){c.n.remove();},q?0:320);if(c.o.leave)c.o.leave();if(c.o.close&&!q)c.o.close();W.hud();if(c.bs)again(c);};
function again(c){var b=c.bs,pl=G.place;c.bs=null;setTimeout(function(){if(W.cur||G.going||G.place!==pl||!b.n.isConnected)drop(b);else lift(b);},0);}
addEventListener('keydown',function(e){if(e.key==='Escape'&&W.cur&&!W.cur.o.lock&&!document.querySelector('dialog[open]'))W.shut();});
// ---- drawing of one animal. st 0 is drawn as a cub, st 2 glows. size of the kind is kept in SZ
var SZ=W.SZ={1:.74,2:1.12,3:.8,4:.98,5:.72,6:1,7:.7,8:.82,9:.74,10:.88,11:.72,12:1.06,13:.62,14:.88,15:.7,16:.6,17:1.08,18:1.18,19:.66,20:.76,21:1,22:1,23:.82,24:.7,25:.96,26:.66,27:.86,28:1.08,29:.6,30:1.16,101:1.12,102:1.1,103:1.12,104:1.24,105:1.1,106:1.04,107:.98,108:1.06};
W.sp=function(id){return id>100?'wo_g'+(id-100):'wo_'+(id<10?'0':'')+id;};
W.rgb={water:'111,183,198',sun:'237,176,74',night:'169,162,224',wind:'198,211,216',leaf:'147,187,108',stone:'194,174,146'};
W.EC={water:['#6FB7C6','#CFF3FF','#2F86A8'],sun:['#FFD27A','#FFF3C4','#F08A2C'],night:['#A9A2E0','#E8E3FF','#5B4FB0'],wind:['#E6F1F4','#FFFFFF','#9FC1CC'],leaf:['#93BB6C','#D7F0A8','#4E8A3A'],stone:['#C2AE92','#E9DCC6','#8A6F50']};
W.beast=function(id,st,p,x,y,k,o){o=o||{};var n=W.sp(id),m=1,q=p;if(!st){if(p==='idle')q='baby',m=o.big||1;else m=.52*(o.big||1);}if(st===2)G.glow(x,y-110*k,(210+Math.sin(G.t*2+id)*14)*k,W.rgb[C.an(id).el],.34*(o.al===undefined?1:o.al));var z={};for(var i in o)z[i]=o[i];z.sc=k*m;G.pose(n,q,x,y,z);};
W.half=function(id,st,k,big){var a=KWA[W.sp(id)][st?'idle':'baby'];return[a[2]*k*(st?1:big||1),a[3]*k*(st?1:big||1)];};
W.thing=function(n,x,y,k,o){o=o||{};o.sc=k;G.pose('wo_things',n,x,y,o);};
// ---- a wide picture that fills the screen, with a camera
W.scene=function(pic,w,h){var S={w:w,h:h,cx:w/2,cy:h/2,z:1,lift:0,vx:0};
S.k=function(){return Math.max(G.W/w,G.H/h)*S.z;};
S.fit=function(){var k=S.k(),a=G.W/2/k,b=G.H/2/k;S.cx=Math.max(a,Math.min(w-a,S.cx));S.cy=Math.max(b,Math.min(h-b+(S.lift?G.H*.55/k:0),S.cy));};
S.p=function(x,y){var k=S.k();return[(x-S.cx)*k+G.W/2,(y-S.cy)*k+G.H/2];};S.q=function(x,y){var k=S.k();return[(x-G.W/2)/k+S.cx,(y-G.H/2)/k+S.cy];};
S.back=function(){S.fit();var im=G.img(typeof pic==='function'?pic():pic),k=S.k(),o=S.p(0,0);cx.fillStyle='#16210F';cx.fillRect(0,0,G.W,G.H);if(im.ok)cx.drawImage(im,o[0],o[1],w*k,h*k);};
S.drag=function(dx,dy){var k=S.k();S.cx-=dx/k;S.cy-=dy/k;S.vx=-dx/k;S.fit();};S.glide=function(dt){if(Math.abs(S.vx)>.3&&!S.hold){S.cx+=S.vx;S.vx*=Math.pow(.02,dt);S.fit();}};
S.look=function(x,y,z,ms){S.vx=0;return G.to(S,{cx:x,cy:y,z:z},ms||600);};return S;};
// names over the picture. l: [{x,y,n}] in world units
W.labels=function(l){var b=$('#wlab');b.textContent='';W.LB=l||[];W.LB.forEach(function(q){b.append(q.n);});};
W.place=function(S){(W.LB||[]).forEach(function(q){var p=q.at?q.at():S.p(q.x,q.y),w=q.w||(q.w=q.n.offsetWidth/2),x=p[0],off=x<-w||x>G.W+w||q.hide&&q.hide();if(!off)x=Math.max(w+4,Math.min(G.W-w-4,x));if(!q.h)q.h=q.n.offsetHeight;q.n.style.transform='translate('+x.toFixed(1)+'px,'+Math.max(p[1],(G.H<560?66:80)+q.h).toFixed(1)+'px) translate(-50%,-100%)';if(q.off!==!!off){q.off=!!off;q.n.classList.toggle('off',!!off);q.n.tabIndex=off?-1:0;}});};
// light of the hour over a picture
W.light=function(ph,o){o=o||{};if(ph==='night'){cx.save();cx.globalCompositeOperation='multiply';cx.fillStyle=o.soft?'rgb(120,130,186)':'rgb(84,96,164)';cx.fillRect(0,0,G.W,G.H);cx.restore();}else if(ph==='dusk'||ph==='dawn'){cx.save();cx.globalCompositeOperation='soft-light';cx.fillStyle=ph==='dusk'?'rgba(255,140,60,.35)':'rgba(255,196,150,.3)';cx.fillRect(0,0,G.W,G.H);cx.restore();}};
// ---- small menu
W.wheel=function(){W.sheet({t:'גלגל היסודות',sub:'מהלך חזק פוגע פי אחת וחצי. מהלך חלש פוגע פחות.',body:C.WHEEL.map(function(e){var b=C.beats(e);return el('div',{class:'w-row'},[el('div',{style:'flex:1'},[el('b',{},[C.tag(e),' חזק מול ',C.tag(b)]),el('small',{text:C.EL[e][2]})])]);})});};
W.menu=function(){W.sheet({t:'תפריט',cls:'small',body:[W.btn(Shell.sound?'להשתיק צלילים':'להפעיל צלילים',function(){$('[data-sh=sound]').click();W.shut();}),W.btn(s.easy?'מצב קל פועל':'מצב קל כבוי',function(){s.easy=s.easy?0:1;C.save();W.menu();},{sub:'יותר זמן בפגישות ובתחרויות'}),W.btn('גלגל היסודות',W.wheel),document.documentElement.requestFullscreen?W.btn('מסך מלא',function(){W.shut(1);var d=document;d.fullscreenElement?d.exitFullscreen():d.documentElement.requestFullscreen().catch(function(){});}):null,W.btn('איך משחקים',function(){W.shut(1);Shell.how();}),W.btn('לצאת לאתר',function(){Shell.leave(BASE+'worlds/');})]});};
// after a change in the group: experience, with a line about a new level
W.xp=function(id,x){var u=C.gain(id,x);if(u)W.ban('עלייה ברמה',C.an(id).name,'רמה '+s.own[id].l);return u;};
// closeness grows with care. every heart needs a little more
W.close=function(id,n){var o=s.own[id];if(o.cl>=5)return 0;o.p=(o.p||0)+n;var need=2+o.cl;if(o.p>=need){o.p-=need;o.cl++;return 1;}return 0;};
})();
