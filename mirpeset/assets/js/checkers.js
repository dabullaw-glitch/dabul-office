// קרב דמקה: the game itself. Rules in checkers-rules.js, picture in checkers-scene.js or checkers-flat.js
(function(){
'use strict';
var G=$('#ck-game'),V=$('#ck-view'),D=window.DATA,cfg=Object.assign({level:2,side:1,fly:1,spin:1,q:'auto',mk:1},store.get('ck.cfg',{})),stats=store.get('ck.stats',{}),mode='ai',view=null,st,hist=[],log=[],last=[],busy=true,sel=-1,step=0,cand=[],legal=[],tok=0,over=null,open=false,cur=-1,curOn=false,worker=null,waiting={},qid=0,t0=0,hints=0;
var from=null;
var calm=matchMedia('(prefers-reduced-motion: reduce)').matches,coarse=matchMedia('(pointer: coarse)').matches;
var NAME={'1':'שומרי האבן','-1':'שומרי הברונזה'},NOTE=['לומד את המשחק, ולפעמים זז בלי לחשוב.','רואה את המהלך הבא, ועדיין מפספס.','מתכנן כמה צעדים קדימה ולא משאיר שומרים חשופים.','מחשב הרבה צעדים קדימה ומנצל כל טעות.','משתמש בכל זמן המחשבה שלו בכל תור.'];
var save=function(){cfg.t=Date.now();store.set('ck.cfg',cfg);};
var saved=function(){var g=store.get('ck.game',null);return g&&g.log&&g.from?g:null;};
var name=function(s,p){return'שורה '+(CKR.R[s]+1)+', טור '+(CKR.C[s]+1)+': '+(!p?'ריק':(Math.abs(p)===2?'מלך ':'שומר ')+(p>0?'אבן':'ברונזה'));};
var say=function(t){$('#ck-say').textContent=t;};
var human=function(t){return mode==='two'||t===cfg.side;};

/* ---------- choices ---------- */
function group(id,key,f){var b=$$('#'+id+' button');function d(){b.forEach(function(x){x.setAttribute('aria-pressed',String(cfg[key])===x.dataset.v);});}b.forEach(function(x){x.addEventListener('click',function(){cfg[key]=isNaN(+x.dataset.v)?x.dataset.v:+x.dataset.v;save();groups.forEach(function(g){g();});if(f)f();});});groups.push(d);d();}
var groups=[];group('ck-lv','level',note);group('ck-side','side');group('ck-fly','fly');group('ck-spin','spin');group('ck-spin2','spin',function(){if(open&&!over)face();});group('ck-mk','mk',function(){if(open&&!busy)marks();});group('ck-q','q',function(){if(open)build().then(function(){ready(true);});});
function note(){var w=stats[cfg.level]||{w:0,l:0,d:0};$('#ck-ln').textContent=NOTE[cfg.level-1]+(w.w+w.l+w.d?' ניצחונות שלך ברמה הזאת: '+w.w+'.':'');}
function setup(m){CKSound.play('tap');mode=m;$('#ck-pick').hidden=true;$('#ck-set').hidden=false;$('#ck-only').hidden=m!=='ai';$('#ck-tw').hidden=m!=='two';$('#ck-st').textContent=m==='ai'?'נגד המחשב':'שני שחקנים';note();$('#ck-set .btn').focus({preventScroll:true});}
function menu(){$('#ck-pick').hidden=false;$('#ck-set').hidden=true;$('#ck-res').hidden=!saved();note();}
$('#ck-ai').onclick=function(){setup('ai');};$('#ck-two').onclick=function(){setup('two');};$('#ck-bk').onclick=menu;
$('#ck-set').addEventListener('submit',function(e){e.preventDefault();begin();});
$('#ck-res').onclick=function(){var g=saved();if(!g){menu();return;}mode=g.mode;cfg.level=g.level;cfg.side=g.side;cfg.fly=g.from.fly?1:0;groups.forEach(function(f){f();});start(g);};
menu();

/* ---------- loading ---------- */
var tooSlow=false,sink=false,vq='',got={};function script(n){return got[n]||(got[n]=new Promise(function(ok,no){var s=el('script',{src:BASE+'assets/js/'+n});s.onload=ok;s.onerror=function(){delete got[n];no(new Error(n));};document.head.append(s);}));}
var webgl=(function(){try{var c=document.createElement('canvas'),g=c.getContext('webgl2');if(!g)return'';var x=g.getExtension('WEBGL_debug_renderer_info'),n=x?String(g.getParameter(x.UNMASKED_RENDERER_WEBGL)):'gl';var l=g.getExtension('WEBGL_lose_context');if(l)l.loseContext();return n;}catch(e){return'';}})();
var FIG=BASE+'assets/js/checkers-figures.bin',soft=/swiftshader|llvmpipe|software|basic render/i.test(webgl);
// everything the 3D needs. on(0..1) tells how far it is
function kit(on){on=on||function(){};return script('checkers-three.js').then(function(){on(.4);return Promise.all([script('checkers-figures.js'),script('checkers-scene.js')]);}).then(function(){on(.5);return CKFig.load(FIG);}).then(function(f){on(.7);return f;});}
function guess(){var k=store.get('ck.autoq',null);if(k)return k;if(soft)return'low';var c=navigator.hardwareConcurrency||4,m=navigator.deviceMemory||4;return coarse?(c<=2||m<=2?'low':'mid'):(c<=2||m<=2?'mid':'high');}
function qnote(){$('#ck-qn').textContent=!webgl?'המכשיר הזה לא מציג תלת ממד, לכן מופיע לוח שטוח.':cfg.q==='auto'&&view&&!view.flat?'עכשיו: '+{high:'גבוהה',mid:'בינונית',low:'נמוכה'}[view.now()]+'. אם המשחק נעשה איטי, האיכות יורדת לבד.':'';}
function build(on){var my=++tok,flat=!webgl||cfg.q==='flat'||cfg.q==='auto'&&tooSlow;busy=true;$('#ck-load').classList.remove('ck-gone');
 var base={pic:BASE+'img/ck_court.jpg',calm:calm,onpic:function(){pic=true;if(attr&&view&&!alive())view.shot(.001);if(picF)picF();},sound:CKSound.play,name:name,onsquare:function(s){tap(s);},onlost:function(){if(open){T('עברנו ללוח שטוח');cfg.q='flat';groups.forEach(function(f){f();});build().then(function(){ready(true);});}},onslow:function(){if(!tooSlow){tooSlow=true;sink=true;}},onquality:function(n){store.set('ck.autoq',n);T('איכות התמונה ירדה כדי שהמשחק ירוץ חלק');qnote();}};
 return(flat?Promise.resolve():kit(on)).then(function(f){base.fig=f;return new Promise(function(ok){setTimeout(ok,60);});}).then(function(){if(my!==tok)throw 0;if(view){view.free();view=null;}V.textContent='';
  if(!flat){base.auto=cfg.q==='auto';base.soft=soft;base.small=coarse;base.quality=cfg.q==='auto'?guess():cfg.q;try{view=CKScene(V,base);}catch(e){console.warn(e);view=null;}}
  if(!view){V.textContent='';view=CKFlat(V,base);}
  view.sync(st.b);layout();view.flip(flipped(),true);vq=cfg.q;$('#ck-load').classList.add('ck-gone');qnote();}).catch(function(e){if(e===0)return new Promise(function(){});console.warn(e);if(view)view.free();V.textContent='';view=CKFlat(V,base);view.sync(st.b);layout();view.flip(flipped(),true);$('#ck-load').classList.add('ck-gone');});}
function layout(){if(!view)return;var w=innerWidth,h=innerHeight,side=h<=520&&w>h,p=w<=760;view.size();view.insets(side?{t:18,b:12,l:166,r:166}:p?{t:176,b:78,l:4,r:4}:{t:w<1200||w/h<1.45?158:88,b:74,l:20,r:20});}
addEventListener('resize',function(){if(open)layout();else if(attr&&view){view.size();if(!alive())view.shot(.001);}});
// the opening screen stands in the real courtyard
var attr=false,seen=true,pic=false,picF=null;function alive(){return!soft&&!calm&&seen&&!document.hidden;}
function attract(){if(open||!view||view.flat){G.hidden=true;attr=false;$('.ck-open').classList.remove('ck-live');return;}attr=true;G.classList.add('ck-att');G.hidden=false;G.inert=true;view.sync(CKR.start(true).b);view.marks({});view.flip(false,true);view.size();view.attract(true);$('.ck-open').classList.add('ck-live');view.stop();if(alive())view.go();else view.shot(.001);}
if('IntersectionObserver'in window)new IntersectionObserver(function(l){seen=l[l.length-1].isIntersecting;if(attr&&view){if(alive())view.go();else if(!seen)view.stop();}}).observe($('.ck-open'));

/* ---------- a game ---------- */
function flipped(){return mode==='ai'?cfg.side<0:cfg.spin?st.turn<0:false;}
function face(){if(view)view.flip(flipped());}
function begin(){store.set('ck.game',null);return start({from:CKR.start(!!cfg.fly),log:[],mode:mode,level:cfg.level,side:cfg.side,hints:0});}
// a saved game is its moves only, so it stays small. They are played again here
function replay(g){var s=g.from;s.seen=s.seen||{};var h=[],la=[];(g.log||[]).some(function(c){var m=CKR.moves(s).filter(function(x){return x.f===c[0]&&x.p.join()===c.slice(1).join();})[0];if(!m)return true;h.push({st:s,last:la});s=CKR.play(s,m);la=[m.f,m.p[m.p.length-1]];});return{st:s,hist:h,last:la,log:g.log.slice(0,h.length)};}
function start(g){var r=replay(g),again=open;return Shell.scene(function(){
  from=g.from;st=r.st;hist=r.hist;log=r.log;last=r.last;hints=g.hints||0;over=null;sel=-1;step=0;busy=true;$('#ck-end').hidden=true;G.classList.remove('ck-over');G.classList.toggle('ck-swap',mode==='ai'&&cfg.side<0);$('#ck-tw2').hidden=mode!=='two';
  [['s',1],['b',-1]].forEach(function(x){var ai=mode==='ai'&&x[1]!==cfg.side;$('#ck-p-'+x[0]+' b').textContent=mode==='ai'?(ai?'המחשב':'אני'):x[1]>0?'האבן':'הברונזה';$('#ck-p-'+x[0]+' small').textContent=ai?'רמה '+cfg.level+', '+D.lev[cfg.level-1]:'';});
  if(!open){open=true;if(attr){attr=false;view.attract(false);}G.inert=false;G.classList.remove('ck-pre','ck-att');G.hidden=false;document.documentElement.classList.add('ck-lock');$('.gb .wrap').insertBefore($('#ck-ics'),$('.gb [data-sh]'));$('#ck-ics').hidden=false;$('.ck-open').inert=true;$('.ft').inert=true;$$('main > *').forEach(function(n){if(n!==G&&n.localName!=='dialog')n.inert=true;});history.pushState({ck:1},'');}
  $('#ck-turn b').textContent=$('#ck-turn span').textContent='';count();buttons();
  if(view&&vq===cfg.q){tok++;view.reset(flipped());view.sync(st.b);view.marks({last:last});layout();view.flip(flipped(),true);view.dusk&&view.dusk();if(view.go)view.go();return new Promise(function(ok){setTimeout(ok,30);});}
  return build();},mode==='ai'?{title:D.lev[cfg.level-1],sub:'רמה '+cfg.level,pic:'ck_'+(cfg.side>0?'bronze':'stone')+'.jpg'}:{title:'האבן מול הברונזה',sub:'שני שחקנים',pic:'ck_court.jpg'}).then(function(){if(!open)return;var my=tok;V.focus({preventScroll:true});CKSound.play('horn');return view.intro().then(function(){if(my===tok)ready();});});}
function leave(){if(!open)return;Shell.scene(function(){open=false;tok++;G.hidden=true;document.documentElement.classList.remove('ck-lock');$('#ck-ics').hidden=true;$$('main [inert],.ft').forEach(function(n){n.inert=false;});if(view&&view.stop)view.stop();$('#ck-end').hidden=true;G.classList.remove('ck-over');attract();$$('dialog[open]').forEach(function(d){d.close();});menu();scrollTo(0,0);$('#ck-ai').focus({preventScroll:true});});}
addEventListener('popstate',leave);$('#ck-tomenu').onclick=$('#ck-menu').onclick=function(){history.back();};$('#ck-new').onclick=function(){$('#ck-dlg').close();begin();};
Shell.busy=function(){return open&&!over&&hist.length?'המשחק נשמר. אפשר להמשיך אותו בפעם הבאה מאותו מקום.':null;};
function count(){[['s',1],['b',-1]].forEach(function(x){var n=0,k=0;st.b.forEach(function(p){if(p===x[1])n++;if(p===2*x[1]){n++;k++;}});var e=$('#ck-p-'+x[0]);$('[data-n]',e).textContent=n;$('[data-k]',e).textContent=k;e.classList.toggle('ck-on',!over&&st.turn===x[1]);});}
function head(a,b,fresh){var h=$('#ck-turn');if($('b',h).textContent!==a||fresh){$('b',h).textContent=a;h.classList.remove('ck-new');void h.offsetWidth;h.classList.add('ck-new');}$('span',h).textContent=b;}
function keep(){store.set('ck.game',over||!log.length?null:{from:from,log:log,mode:mode,level:cfg.level,side:cfg.side,hints:hints,t:Date.now()});}
function buttons(){$('#ck-undo').disabled=!canUndo();$('#ck-hint').disabled=busy||!!over||!human(st.turn)||step>0;}
// whose turn, what may be done
function ready(quiet){if(!open||!view)return;if(sink&&!over){sink=false;T('עברנו ללוח שטוח כדי שהמשחק ירוץ חלק');build().then(function(){ready(quiet);});return;}count();if(over){busy=true;buttons();return;}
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
function done(m){var my=tok,e=m.p[m.p.length-1];hist.push({st:st,last:last});log.push([m.f].concat(m.p));var was=st.turn;st=CKR.play(st,m);last=[m.f,e];count();
 (st.crown?view.crown(e):Promise.resolve()).then(function(){if(my!==tok)return;over=CKR.result(st);keep();if(!human(was))say('המחשב זז אל '+name(e,st.b[e])+(m.c.length?'. נתפסו '+m.c.length:''));if(over)finish();else ready();});}

/* ---------- computer ---------- */
try{worker=new Worker(BASE+'assets/js/checkers-ai.js');worker.onmessage=function(e){var f=waiting[e.data.id];delete waiting[e.data.id];if(f)f(e.data.r);};worker.onerror=function(){worker=null;for(var k in waiting)waiting[k](null);waiting={};};}catch(e){worker=null;}
function think(s,level,ms){return new Promise(function(ok){var here=function(){setTimeout(function(){ok(CKR.think(s,level,Math.min(ms||600,600)));},30);};if(!worker){here();return;}var id=++qid;waiting[id]=function(r){r?ok(r):here();};worker.postMessage({id:id,st:s,level:level,ms:ms});});}
function computer(){var my=tok,t=Date.now();think(st,cfg.level).then(function(r){setTimeout(function(){if(my!==tok||!open)return;var m=r.m;cand=[m];step=0;sel=m.f;head('תור המחשב',m.c.length?'תופס':'זז');(function one(){var a=step?m.p[step-1]:m.f;(m.c.length?view.jump(a,m.p[step],m.c[step]):view.walk(a,m.p[step])).then(function(){if(my!==tok)return;step++;if(step<m.p.length)one();else done(m);});})();},Math.max(0,(window.CKFAST?0:650)-(Date.now()-t)));});}

/* ---------- buttons ---------- */
function canUndo(){if(over||step>0||!hist.length)return false;if(mode==='two')return!busy;return human(st.turn)?!busy&&hist.some(function(h){return h.st.turn===cfg.side;}):busy&&sel<0&&hist.some(function(h){return h.st.turn===cfg.side;});}
$('#ck-undo').onclick=function(){if(!canUndo())return;tok++;var h;do{h=hist.pop();log.pop();}while(hist.length&&mode==='ai'&&h.st.turn!==cfg.side);st=h.st;last=h.last;view.sync(st.b);keep();CKSound.play('tap');ready(true);};
$('#ck-hint').onclick=function(){if(busy||over)return;var my=tok,at=st;$('#ck-hint').disabled=true;head($('#ck-turn b').textContent,'מחפשים מהלך טוב');think(st,5,900).then(function(r){if(my!==tok||busy||st!==at)return;hints++;var m=r.m;sel=-1;cand=[];view.lift(-1);marks([m.f].concat(m.p));head($('#ck-turn b').textContent,'רמז: מהשומר המסומן אל המשבצת המסומנת');say('רמז: '+name(m.f,st.b[m.f])+' אל שורה '+(CKR.R[m.p[m.p.length-1]]+1)+', טור '+(CKR.C[m.p[m.p.length-1]]+1));$('#ck-hint').disabled=false;});};
$('#ck-rot').onclick=function(){if(view)view.turn();};$('#ck-cam').onclick=function(){if(view)view.reset(flipped());};

$('#ck-cfg').addEventListener('click',qnote);
$$('.ck-d').forEach(function(d){d.addEventListener('click',function(e){if(e.target===d)d.close();});});
CKSound.set(Shell.sound);Shell.on('sound',function(v){CKSound.set(v);CKSound.play('crown');});

/* ---------- the end ---------- */
function finish(){var my=tok,w=over.win,me=mode==='ai'?w*cfg.side:0,mv=Math.ceil(st.ply/2);busy=true;count();buttons();marks();head(!w?'תיקו':NAME[w]+' ניצחו','');
 if(mode==='ai'){var s=stats[cfg.level]||(stats[cfg.level]={w:0,l:0,d:0});s[me>0?'w':me<0?'l':'d']++;if(me>0&&!hints&&(!s.best||mv<s.best)){s.best=mv;s.nw=true;}else s.nw=false;stats.t=Date.now();store.set('ck.stats',stats);}
 CKSound.play(!w?'draw':me<0?'lose':'win');view.finale(w);
 setTimeout(function(){if(my!==tok||!open)return;var s=stats[cfg.level]||{};
  $('#ck-end img').src=BASE+'img/ck_'+(w<0||!w&&cfg.side<0?'bronze':'stone')+'.jpg';$('#ck-et').textContent=!w?'תיקו':mode==='two'?(w>0?'האבן ניצחה':'הברונזה ניצחה'):me>0?'ניצחון':'המחשב ניצח';
  $('#ck-ew').textContent={empty:'כל השומרים של '+(w>0?'הברונזה':'האבן')+' נתפסו.',blocked:'ל'+(w>0?'ברונזה':'אבן')+' לא נשאר לאן לזוז.',repeat:'אותה עמדה חזרה שלוש פעמים.',quiet:'עברו 25 מהלכים של כל צד בלי תפיסה ובלי תזוזה של שומר רגיל.'}[over.why];
  $('#ck-es').textContent='המשחק נמשך '+mv+' מהלכים.'+(mode==='ai'?(s.nw?' זה הניצחון המהיר שלך ברמה הזאת.':'')+'\nברמה '+cfg.level+' עד עכשיו: ניצחונות '+s.w+', הפסדים '+s.l+', תיקו '+s.d+'.':'');
  var up=mode==='ai'&&me>0&&cfg.level<5;$('#ck-up').hidden=!up;$('#ck-again').classList.toggle('night',up);G.classList.add('ck-over');$('#ck-end').hidden=false;$('#ck-et').focus({preventScroll:true});if(!view.flat){var eh=$('#ck-end').offsetHeight,sd=innerHeight<=520&&innerWidth>innerHeight;view.insets(sd?{t:18,b:60,l:166,r:166}:{t:innerWidth<=760?130:88,b:eh+30,l:20,r:20});}},calm||window.CKFAST?200:2300);}
$('#ck-again').onclick=begin;$('#ck-up').onclick=function(){cfg.level++;save();groups.forEach(function(f){f();});note();begin();};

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
window.CK={get v(){return view;},get st(){return st;},get busy(){return busy;},get over(){return over;},get hist(){return hist;},tap:tap,moves:function(){return legal;},cfg:cfg,put:function(s,m){st=s;from=s;log=[];hist=[];last=[];over=null;tok++;view.sync(st.b);ready(true);},targets:targets,get sel(){return sel;}};
/* ---------- the curtain: the courtyard is built behind it, and it opens on a finished picture ---------- */
function warm(){st=CKR.start(true);if(!webgl||cfg.q==='flat'){Shell.ready();return;}G.classList.add('ck-pre');G.hidden=false;build(Shell.progress).then(function(){if(view.shot){view.shot(.001);view.stop();}G.classList.remove('ck-pre');if(!open)attract();var go=function(){picF=null;requestAnimationFrame(function(){requestAnimationFrame(Shell.ready);});};if(pic||!attr)go();else{picF=go;setTimeout(function(){if(picF)go();},2500);}});}
if(document.readyState==='complete')warm();else addEventListener('load',warm);
// another tab or the account may have brought a newer game
addEventListener('storage',function(){if(!open){stats=store.get('ck.stats',stats);menu();}});document.addEventListener('visibilitychange',function(){if(!document.hidden&&!open&&!$('#ck-pick').hidden){stats=store.get('ck.stats',stats);menu();}});
})();
