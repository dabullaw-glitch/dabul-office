// קרב דמקה: the game itself. Rules in checkers-rules.js, picture in checkers-scene.js or checkers-flat.js
(function(){
'use strict';
var G=$('#ck-game'),V=$('#ck-view'),D=window.DATA,cfg=Object.assign({level:2,side:1,fly:1,spin:1,q:'auto',mk:1,snd:0},store.get('ck.cfg',{})),stats=store.get('ck.stats',{}),mode='ai',view=null,st,hist=[],last=[],busy=true,sel=-1,step=0,cand=[],legal=[],tok=0,over=null,open=false,cur=-1,curOn=false,worker=null,waiting={},qid=0,t0=0,hints=0;
var calm=matchMedia('(prefers-reduced-motion: reduce)').matches,coarse=matchMedia('(pointer: coarse)').matches;
var NAME={'1':'שומרי האבן','-1':'שומרי הברונזה'},NOTE=['לומד את המשחק, ולפעמים זז בלי לחשוב.','רואה את המהלך הבא, ועדיין מפספס.','מתכנן כמה צעדים קדימה ולא משאיר שומרים חשופים.','מחשב הרבה צעדים קדימה ומנצל כל טעות.','משתמש בכל זמן המחשבה שלו בכל תור.'];
var save=function(){store.set('ck.cfg',cfg);};
var name=function(s,p){return'שורה '+(CKR.R[s]+1)+', טור '+(CKR.C[s]+1)+': '+(!p?'ריק':(Math.abs(p)===2?'מלך ':'שומר ')+(p>0?'אבן':'ברונזה'));};
var say=function(t){$('#ck-say').textContent=t;};
var human=function(t){return mode==='two'||t===cfg.side;};

/* ---------- choices ---------- */
function group(id,key,f){var b=$$('#'+id+' button');function d(){b.forEach(function(x){x.setAttribute('aria-pressed',String(cfg[key])===x.dataset.v);});}b.forEach(function(x){x.addEventListener('click',function(){cfg[key]=isNaN(+x.dataset.v)?x.dataset.v:+x.dataset.v;save();groups.forEach(function(g){g();});if(f)f();});});groups.push(d);d();}
var groups=[];group('ck-lv','level',note);group('ck-side','side');group('ck-fly','fly');group('ck-spin','spin');group('ck-spin2','spin',function(){if(open&&!over)face();});group('ck-mk','mk',function(){if(open&&!busy)marks();});group('ck-q','q',function(){if(open)build().then(function(){ready(true);});});
function note(){var w=stats[cfg.level]||{w:0,l:0,d:0};$('#ck-ln').textContent=NOTE[cfg.level-1]+(w.w+w.l+w.d?' ניצחונות שלך ברמה הזאת: '+w.w+'.':'');}
function setup(m){mode=m;$('#ck-pick').hidden=true;$('#ck-set').hidden=false;$('#ck-only').hidden=m!=='ai';$('#ck-tw').hidden=m!=='two';$('#ck-st').textContent=m==='ai'?'נגד המחשב':'שני שחקנים';note();preload();$('#ck-set .btn').focus({preventScroll:true});}
function menu(){$('#ck-pick').hidden=false;$('#ck-set').hidden=true;$('#ck-res').hidden=!store.get('ck.game',null);}
$('#ck-ai').onclick=function(){setup('ai');};$('#ck-two').onclick=function(){setup('two');};$('#ck-bk').onclick=menu;
$('#ck-set').addEventListener('submit',function(e){e.preventDefault();begin();});
$('#ck-res').onclick=function(){var g=store.get('ck.game',null);if(!g){menu();return;}mode=g.mode;cfg.level=g.level;cfg.side=g.side;cfg.fly=g.st.fly?1:0;groups.forEach(function(f){f();});start(g);};
menu();

/* ---------- loading ---------- */
var got={};function script(n){return got[n]||(got[n]=new Promise(function(ok,no){var s=el('script',{src:BASE+'assets/js/'+n});s.onload=ok;s.onerror=function(){delete got[n];no(new Error(n));};document.head.append(s);}));}
var webgl=(function(){try{var c=document.createElement('canvas'),g=c.getContext('webgl2');if(!g)return'';var x=g.getExtension('WEBGL_debug_renderer_info'),n=x?String(g.getParameter(x.UNMASKED_RENDERER_WEBGL)):'gl';var l=g.getExtension('WEBGL_lose_context');if(l)l.loseContext();return n;}catch(e){return'';}})();
function preload(){if(webgl&&cfg.q!=='flat')script('checkers-three.js').then(function(){return script('checkers-scene.js');}).catch(function(){});}
function guess(){var k=store.get('ck.autoq',null);if(k)return k;if(/swiftshader|llvmpipe|software/i.test(webgl))return'low';var c=navigator.hardwareConcurrency||4,m=navigator.deviceMemory||4;return coarse?(c<=4||m<=3?'low':'mid'):(c<=2||m<=2?'mid':'high');}
function qnote(){$('#ck-qn').textContent=!webgl?'המכשיר הזה לא מציג תלת ממד, לכן מופיע לוח שטוח.':cfg.q==='auto'&&view&&!view.flat?'עכשיו: '+{high:'גבוהה',mid:'בינונית',low:'נמוכה'}[view.now()]+'. אם המשחק נעשה איטי, האיכות יורדת לבד.':'';}
function build(){var my=++tok,flat=!webgl||cfg.q==='flat';busy=true;$('#ck-load').classList.remove('ck-gone');
 var base={pic:BASE+'img/ck_court.jpg',calm:calm,sound:CKSound.play,name:name,onsquare:function(s){tap(s);},onlost:function(){if(open){T('עברנו ללוח שטוח');cfg.q='flat';groups.forEach(function(f){f();});build().then(function(){ready(true);});}},onquality:function(n){store.set('ck.autoq',n);T('איכות התמונה ירדה כדי שהמשחק ירוץ חלק');qnote();}};
 return(flat?Promise.resolve():script('checkers-three.js').then(function(){return script('checkers-scene.js');})).then(function(){return new Promise(function(ok){setTimeout(ok,60);});}).then(function(){if(my!==tok||!open)throw 0;if(view){view.free();view=null;}V.textContent='';
  if(!flat){base.auto=cfg.q==='auto';base.quality=cfg.q==='auto'?guess():cfg.q;try{view=CKScene(V,base);}catch(e){console.warn(e);view=null;}}
  if(!view){V.textContent='';view=CKFlat(V,base);}
  view.sync(st.b);layout();view.flip(flipped(),true);$('#ck-load').classList.add('ck-gone');qnote();}).catch(function(e){if(e===0)return new Promise(function(){});V.textContent='';view=CKFlat(V,base);view.sync(st.b);layout();view.flip(flipped(),true);$('#ck-load').classList.add('ck-gone');});}
function layout(){if(!view)return;var w=innerWidth,h=innerHeight,side=h<=520&&w>h,p=w<=760;view.size();view.insets(side?{t:14,b:14,l:166,r:166}:p?{t:196,b:78,l:6,r:6}:{t:96,b:78,l:24,r:24});}
addEventListener('resize',function(){if(open)layout();});

/* ---------- a game ---------- */
function flipped(){return mode==='ai'?cfg.side<0:cfg.spin?st.turn<0:false;}
function face(){if(view)view.flip(flipped());}
function begin(){store.set('ck.game',null);start({st:CKR.start(!!cfg.fly),hist:[],mode:mode,level:cfg.level,side:cfg.side,last:[],hints:0});}
function start(g){st=g.st;hist=g.hist;last=g.last||[];hints=g.hints||0;over=null;sel=-1;step=0;t0=Date.now();$('#ck-end').hidden=true;G.classList.toggle('ck-swap',mode==='ai'&&cfg.side<0);$('#ck-mode').textContent=mode==='ai'?'רמה '+cfg.level+', '+D.lev[cfg.level-1]:'שני שחקנים';$('#ck-tw2').hidden=mode!=='two';
 [['s',1],['b',-1]].forEach(function(x){$('#ck-p-'+x[0]+' b').textContent=mode==='ai'?(x[1]===cfg.side?'אני':'המחשב'):x[1]>0?'האבן':'הברונזה';});
 if(!open){open=true;G.hidden=false;document.documentElement.classList.add('ck-lock');$$('body > *').forEach(function(n){if(!n.contains(G)&&n.localName!=='script'&&n.localName!=='dialog')n.inert=true;});$$('main > *').forEach(function(n){if(n!==G&&n.localName!=='dialog')n.inert=true;});history.pushState({ck:1},'');}
 $('#ck-turn b').textContent=$('#ck-turn span').textContent='';count();
 build().then(function(){V.focus({preventScroll:true});return view.intro();}).then(function(){ready();});}
function leave(){if(!open)return;open=false;tok++;G.hidden=true;document.documentElement.classList.remove('ck-lock');$$('[inert]').forEach(function(n){n.inert=false;});if(document.fullscreenElement)document.exitFullscreen();if(view){view.free();view=null;}menu();$('#ck-ai').focus({preventScroll:true});scrollTo(0,0);}
addEventListener('popstate',leave);$('#ck-x').onclick=$('#ck-menu').onclick=function(){history.back();};
function count(){[['s',1],['b',-1]].forEach(function(x){var n=0,k=0;st.b.forEach(function(p){if(p===x[1])n++;if(p===2*x[1]){n++;k++;}});var e=$('#ck-p-'+x[0]);$('[data-n]',e).textContent=n;$('[data-k]',e).textContent=k;e.classList.toggle('ck-on',!over&&st.turn===x[1]);});}
function head(a,b,fresh){var h=$('#ck-turn');if($('b',h).textContent!==a||fresh){$('b',h).textContent=a;h.classList.remove('ck-new');void h.offsetWidth;h.classList.add('ck-new');}$('span',h).textContent=b;}
function keep(){store.set('ck.game',over?null:{st:st,hist:hist.slice(-60),mode:mode,level:cfg.level,side:cfg.side,last:last,hints:hints});}
function buttons(){$('#ck-undo').disabled=!canUndo();$('#ck-hint').disabled=busy||!!over||!human(st.turn)||step>0;}
// whose turn, what may be done
function ready(quiet){if(!open||!view)return;count();if(over){busy=true;buttons();return;}
 legal=CKR.moves(st);sel=-1;step=0;cand=[];face();
 if(human(st.turn)){busy=false;var must=legal[0].c.length>0;head(mode==='ai'?'תורך':st.turn>0?'תור האבן':'תור הברונזה',must?'חובה לתפוס':'בחרו שומר');if(!quiet&&hist.length)CKSound.play('turn');marks();buttons();say(must?'חובה לתפוס':'תורך');}
 else{busy=true;marks();buttons();head('תור המחשב','חושב');computer();}}
function own(){var o=[];legal.forEach(function(m){if(o.indexOf(m.f)<0)o.push(m.f);});return o;}
// next landings, and the far end of a chain when only one road leads there
function targets(){var o=[],e={};cand.forEach(function(m){if(o.indexOf(m.p[step])<0)o.push(m.p[step]);var z=m.p[m.p.length-1];e[z]=(e[z]||0)+1;});for(var z in e)if(e[z]===1&&o.indexOf(+z)<0)o.push(+z);return o;}
function marks(x){if(!view)return;var o={last:last};if(!busy){if(sel>=0){o.sel=[step?at():sel];if(cfg.mk){o.to=targets();o.hit=[];cand.forEach(function(m){if(m.c.length>step)o.hit.push(m.c[step]);});}}else if(cfg.mk)o.can=own();}if(x)o.hint=x;if(curOn&&cur>=0)o.cur=[cur];view.marks(o);}
function at(){return cand[0].p[step-1];}
function tap(s){if(busy||over||s<0)return;var tg=sel>=0?targets():[];
 if(tg.indexOf(s)>=0){go(s);return;}
 if(step)return;
 if(s===sel){sel=-1;cand=[];view.lift(-1);marks();return;}
 if(own().indexOf(s)>=0){sel=s;step=0;cand=legal.filter(function(m){return m.f===s;});CKSound.play('tap');view.lift(s);marks();head($('#ck-turn b').textContent,cand[0].c.length?'בחרו לאן לדלג':'בחרו לאן לזוז');say('נבחר '+name(s,st.b[s]));return;}
 if(st.b[s]*st.turn>0){view.nudge(s);CKSound.play('no');head($('#ck-turn b').textContent,legal[0].c.length?'חובה לתפוס עם שומר אחר':'השומר הזה חסום');say($('#ck-turn span').textContent);}
 else if(sel>=0){sel=-1;cand=[];view.lift(-1);marks();}}
// one tap plays one jump. When only one way goes on, the figure goes on by itself
function go(s){var my=tok,next=cand.filter(function(m){return m.p[step]===s;});if(!next.length)next=cand.filter(function(m){return m.p[m.p.length-1]===s;}).slice(0,1);cand=next;busy=true;buttons();view.lift(-1);marks();
 (function one(){var m=cand[0],a=step?m.p[step-1]:m.f,b=m.p[step];(m.c.length?view.jump(a,b,m.c[step]):view.walk(a,b)).then(function(){if(my!==tok)return;step++;
  if(cand.length===1&&step===m.p.length){done(m);return;}
  if(cand.every(function(x){return x.p[step]===m.p[step];})){one();return;}
  busy=false;marks();head($('#ck-turn b').textContent,'להמשיך לתפוס');say('אפשר להמשיך לתפוס. בחרו לאן לדלג');});})();}
function done(m){var my=tok,e=m.p[m.p.length-1];hist.push({st:st,last:last});if(hist.length>200)hist.shift();var was=st.turn;st=CKR.play(st,m);last=[m.f,e];count();
 (st.crown?view.crown(e):Promise.resolve()).then(function(){if(my!==tok)return;over=CKR.result(st);keep();if(!human(was))say('המחשב זז אל '+name(e,st.b[e])+(m.c.length?'. נתפסו '+m.c.length:''));if(over)finish();else ready();});}

/* ---------- computer ---------- */
try{worker=new Worker(BASE+'assets/js/checkers-ai.js');worker.onmessage=function(e){var f=waiting[e.data.id];delete waiting[e.data.id];if(f)f(e.data.r);};worker.onerror=function(){worker=null;for(var k in waiting)waiting[k](null);waiting={};};}catch(e){worker=null;}
function think(s,level,ms){return new Promise(function(ok){var here=function(){setTimeout(function(){ok(CKR.think(s,level,Math.min(ms||600,600)));},30);};if(!worker){here();return;}var id=++qid;waiting[id]=function(r){r?ok(r):here();};worker.postMessage({id:id,st:s,level:level,ms:ms});});}
function computer(){var my=tok,t=Date.now();think(st,cfg.level).then(function(r){setTimeout(function(){if(my!==tok||!open)return;var m=r.m;cand=[m];step=0;sel=m.f;head('תור המחשב',m.c.length?'תופס':'זז');(function one(){var a=step?m.p[step-1]:m.f;(m.c.length?view.jump(a,m.p[step],m.c[step]):view.walk(a,m.p[step])).then(function(){if(my!==tok)return;step++;if(step<m.p.length)one();else done(m);});})();},Math.max(0,(window.CKFAST?0:650)-(Date.now()-t)));});}

/* ---------- buttons ---------- */
function canUndo(){if(over||step>0||!hist.length)return false;if(mode==='two')return!busy;return human(st.turn)?!busy&&hist.length>1-(cfg.side<0?0:0)&&hist.some(function(h){return h.st.turn===cfg.side;}):busy&&sel<0&&hist.some(function(h){return h.st.turn===cfg.side;});}
$('#ck-undo').onclick=function(){if(!canUndo())return;tok++;var h;do{h=hist.pop();}while(hist.length&&mode==='ai'&&h.st.turn!==cfg.side);st=h.st;last=h.last;view.sync(st.b);keep();CKSound.play('tap');ready(true);};
$('#ck-hint').onclick=function(){if(busy||over)return;var my=tok,at=st;$('#ck-hint').disabled=true;head($('#ck-turn b').textContent,'מחפשים מהלך טוב');think(st,5,900).then(function(r){if(my!==tok||busy||st!==at)return;hints++;var m=r.m;sel=-1;cand=[];view.lift(-1);marks([m.f].concat(m.p));head($('#ck-turn b').textContent,'רמז: מהשומר המסומן אל המשבצת המסומנת');say('רמז: '+name(m.f,st.b[m.f])+' אל שורה '+(CKR.R[m.p[m.p.length-1]]+1)+', טור '+(CKR.C[m.p[m.p.length-1]]+1));$('#ck-hint').disabled=false;});};
$('#ck-rot').onclick=function(){if(view)view.turn();};$('#ck-cam').onclick=function(){if(view)view.reset(flipped());};
$('#ck-fs').onclick=function(){if(document.fullscreenElement)document.exitFullscreen();else if(G.requestFullscreen)G.requestFullscreen().catch(function(){});};if(!document.documentElement.requestFullscreen)$('#ck-fs').hidden=true;
// a window opened from full screen must sit inside it
$$('.ck-d').forEach(function(d){G.append(d);});$('#ck-rules').addEventListener('close',function(){if(!open)$('main').append($('#ck-rules'));});
$$('[data-open=ck-rules]').forEach(function(b){b.addEventListener('click',function(){if(!open)$('main').append($('#ck-rules'));else G.append($('#ck-rules'));},true);});$('main').append($('#ck-rules'));$('#ck-cfg').addEventListener('click',qnote);
$$('.ck-d').forEach(function(d){d.addEventListener('click',function(e){if(e.target===d)d.close();});});
function sound(v){cfg.snd=v?1:0;save();CKSound.set(!!v);var b=$('#ck-snd');b.setAttribute('aria-pressed',!!v);b.setAttribute('aria-label',v?'לכבות צלילים':'להדליק צלילים');b.title=b.getAttribute('aria-label');$('path',b).setAttribute('d',v?D.on:D.off);}
$('#ck-snd').onclick=function(){sound(!cfg.snd);CKSound.play('crown');};if(cfg.snd){sound(1);}

/* ---------- the end ---------- */
function finish(){var my=tok,w=over.win,me=mode==='ai'?w*cfg.side:0,mv=Math.ceil(st.ply/2);busy=true;count();buttons();marks();head(!w?'תיקו':NAME[w]+' ניצחו','');
 if(mode==='ai'){var s=stats[cfg.level]||(stats[cfg.level]={w:0,l:0,d:0});s[me>0?'w':me<0?'l':'d']++;if(me>0&&!hints&&(!s.best||mv<s.best)){s.best=mv;s.nw=true;}else s.nw=false;store.set('ck.stats',stats);}
 CKSound.play(!w?'draw':me<0?'lose':'win');view.finale(w);
 setTimeout(function(){if(my!==tok||!open)return;var s=stats[cfg.level]||{};
  $('#ck-end img').src=BASE+'img/ck_'+(w<0||!w&&cfg.side<0?'bronze':'stone')+'.jpg';$('#ck-et').textContent=!w?'תיקו':mode==='two'?(w>0?'האבן ניצחה':'הברונזה ניצחה'):me>0?'ניצחון':'המחשב ניצח';
  $('#ck-ew').textContent={empty:'כל השומרים של '+(w>0?'הברונזה':'האבן')+' נתפסו.',blocked:'ל'+(w>0?'ברונזה':'אבן')+' לא נשאר לאן לזוז.',repeat:'אותה עמדה חזרה שלוש פעמים.',quiet:'עברו 25 מהלכים של כל צד בלי תפיסה ובלי תזוזה של שומר רגיל.'}[over.why];
  $('#ck-es').textContent='המשחק נמשך '+mv+' מהלכים.'+(mode==='ai'?(s.nw?' זה הניצחון המהיר שלך ברמה הזאת.':'')+' ברמה '+cfg.level+' עד עכשיו: ניצחונות '+s.w+', הפסדים '+s.l+', תיקו '+s.d+'.':'');
  $('#ck-up').hidden=!(mode==='ai'&&me>0&&cfg.level<5);$('#ck-end').hidden=false;$('#ck-et').focus();},calm||window.CKFAST?200:2300);}
$('#ck-again').onclick=begin;$('#ck-up').onclick=function(){cfg.level++;save();groups.forEach(function(f){f();});begin();};

/* ---------- hand and keyboard ---------- */
var ptr={},moved=false,pin=0;
V.addEventListener('pointerdown',function(e){if(!view||view.flat)return;ptr[e.pointerId]={x:e.clientX,y:e.clientY,x0:e.clientX,y0:e.clientY};if(Object.keys(ptr).length===1)moved=false;pin=0;try{V.setPointerCapture(e.pointerId);}catch(x){}});
V.addEventListener('pointermove',function(e){if(!view||view.flat)return;var p=ptr[e.pointerId];if(!p){if(e.pointerType==='mouse'&&!busy){var s=pick(e);V.classList.toggle('ck-hand',s>=0&&(targets().indexOf(s)>=0||own().indexOf(s)>=0));}return;}
 var k=Object.keys(ptr);if(k.length===2){p.x=e.clientX;p.y=e.clientY;var d=Math.hypot(ptr[k[0]].x-ptr[k[1]].x,ptr[k[0]].y-ptr[k[1]].y);if(pin)view.zoom(d/pin);pin=d;moved=true;return;}
 if(!moved&&Math.hypot(e.clientX-p.x0,e.clientY-p.y0)>9)moved=true;if(moved)view.drag(e.clientX-p.x,e.clientY-p.y);p.x=e.clientX;p.y=e.clientY;});
function pick(e){var r=V.getBoundingClientRect();return view.pick(e.clientX-r.left,e.clientY-r.top,sel>=0?targets():[],own());}
V.addEventListener('pointerup',function(e){if(!ptr[e.pointerId])return;delete ptr[e.pointerId];if(moved||!view||view.flat)return;curOn=false;tap(pick(e));});V.addEventListener('pointercancel',function(e){delete ptr[e.pointerId];});
V.addEventListener('wheel',function(e){if(view&&!view.flat){e.preventDefault();view.zoom(e.deltaY<0?1.07:.935);}},{passive:false});
V.addEventListener('keydown',function(e){if(!view)return;var a={ArrowUp:[1,0],ArrowDown:[-1,0],ArrowLeft:[0,-1],ArrowRight:[0,1]}[e.key];
 if(a){e.preventDefault();var f=flipped()?-1:1,c0=cur<0?own()[0]:cur;if(c0===undefined)c0=0;var r=CKR.R[c0]+a[0]*f,c=CKR.C[c0]+a[1]*f*2;if(a[0])c=CKR.C[c0]+(CKR.R[c0]%2?-1:1);if(cur>=0&&CKR.sq(r,c)>=0)cur=CKR.sq(r,c);else if(cur<0)cur=c0;curOn=!view.flat;marks();say(name(cur,st.b[cur])+(sel>=0&&targets().indexOf(cur)>=0?', אפשר לזוז לכאן':''));if(view.flat){var b=$('.ck-c[data-s="'+cur+'"]',V);if(b)b.focus();}}
 else if((e.key==='Enter'||e.key===' ')&&e.target===V){e.preventDefault();if(cur>=0)tap(cur);}
 else if(e.key==='Escape'&&sel>=0&&!step){sel=-1;cand=[];view.lift(-1);marks();}});
// for the tests only
window.CK={get v(){return view;},get st(){return st;},get busy(){return busy;},get over(){return over;},get hist(){return hist;},tap:tap,moves:function(){return legal;},cfg:cfg,put:function(s,m){st=s;hist=[];last=[];over=null;tok++;view.sync(st.b);ready(true);},targets:targets,get sel(){return sel;}};
})();
