/* shell.js: one way in and out of every game and world. HOW TO USE
 1 In your page: page({... , play:{name:'שחמט', pic:'ar_12.jpg', back:'arcade/', how:['line','line'], bar:['how','full','sound']}})  worlds: play:{..., world:true}
   It gives: an opening curtain with your picture (seen at once, no white flash), a slim top bar with a clear exit, how to play, full screen, sound.
 2 The curtain opens by itself when the page has loaded. For heavy games put wait:true in play and call Shell.ready() when the first picture is truly on the screen, and Shell.progress(0..1) on the way.
 3 Shell.busy=function(){return 'הקרב עוד לא נגמר';}  return a line when leaving now would lose something (null = free to leave). The player is asked once.
 4 Shell.go(url)  leave to another page of the game with the curtain. Links with data-go do the same. Normal links inside a world get a soft page change by the browser.
 5 Shell.on('pause',fn) Shell.on('resume',fn): the how window, the exit question or a hidden tab. Shell.sound (true or false) and Shell.on('sound',fn).
 6 Shell.scene(fn, {title, sub, pic})  change of place INSIDE a page: the picture closes to dark with the place's name, fn() runs, and it opens again. Use it between places, battles and results. */
(function(){
var S=window.Shell={busy:null,sound:!!store.get('sound',false)},H={},P=window.PLAY||{},calm=matchMedia('(prefers-reduced-motion: reduce)').matches,t0=performance.now(),open=false;
S.on=function(n,f){(H[n]=H[n]||[]).push(f);};S.fire=function(n,v){(H[n]||[]).forEach(function(f){try{f(v);}catch(e){console.error(e);}});};
// the last game or world, for the button on the home page
if(P.name&&P.path)store.set('last',{u:P.path,n:P.name,p:P.pic||'',t:Date.now()});
var cu=$('#curt'),ln=cu&&cu.querySelector('u');
S.progress=function(v){if(ln)ln.style.transform='scaleX('+Math.max(.04,Math.min(1,v))+')';};
S.ready=function(){if(open||!cu)return;open=true;S.progress(1);var seen=false;try{seen=sessionStorage.getItem('seen.'+P.key);sessionStorage.setItem('seen.'+P.key,'1');}catch(e){}
 setTimeout(function(){cu.classList.add('go');setTimeout(function(){cu.hidden=true;S.fire('open');},calm?0:480);},calm?0:Math.max(0,(seen?120:750)-(performance.now()-t0)));};
if(cu){try{if(sessionStorage.getItem('seen.'+P.key))cu.classList.add('fast');}catch(e){}
 if(!P.wait){if(document.readyState==='complete')S.ready();else addEventListener('load',S.ready);}else{var p=.05,iv=setInterval(function(){if(open)return clearInterval(iv);p+=(.9-p)*.06;S.progress(p);},120);}
 setTimeout(S.ready,P.wait?15000:5000);}
addEventListener('pageshow',function(e){if(e.persisted&&cu){cu.hidden=true;}});
function dark(cb){if(!cu||calm){cb();return;}cu.hidden=false;cu.classList.add('go','out');void cu.offsetWidth;cu.classList.remove('go');setTimeout(cb,300);}
S.go=function(u){S.leaving=1;setTimeout(function(){S.leaving=0;},3000);dark(function(){if(history.state&&history.state.mrp)location.replace(u);else location.href=u;});};
function dlg(t,x,btns){var d=el('dialog',{class:'sdlg'},[el('h2',{text:t}),x?(typeof x==='string'?el('p',{text:x}):x):'',el('div',{class:'sb'},btns)]);d.addEventListener('close',function(){d.remove();S.fire('resume');});d.addEventListener('click',function(e){if(e.target===d)d.close();});document.body.append(d);S.fire('pause');d.showModal();return d;}
S.dialog=dlg;
S.leave=function(u){var w=S.busy&&S.busy();if(!w){S.go(u);return;}var d=dlg('לצאת מהמשחק?',w,[el('button',{type:'button',class:'btn',text:'להמשיך לשחק',onclick:function(){d.close();}}),el('button',{type:'button',class:'btn line',text:'לצאת',onclick:function(){S.busy=null;d.close();S.go(u);}})]);};
S.how=function(){var l=el('ul',{},(P.how||[]).map(function(t){return el('li',{text:t});})),d=dlg('איך משחקים',l,[el('button',{type:'button',class:'btn',text:'הבנתי',onclick:function(){d.close();}})]);};
S.scene=function(fn,o){o=o||{};var n=el('div',{class:'scn','aria-hidden':'true'},[o.pic?el('img',{src:BASE+'img/'+o.pic,alt:''}):'',o.title?el('b',{class:'gt',text:o.title}):'',o.sub?el('span',{text:o.sub}):'']);if(calm){fn();return Promise.resolve();}document.body.append(n);void n.offsetWidth;n.classList.add('on');return new Promise(function(r){setTimeout(function(){Promise.resolve(fn()).then(function(){setTimeout(function(){n.classList.remove('on');setTimeout(function(){n.remove();r();},420);},o.title?620:60);});},420);});};
document.addEventListener('click',function(e){var a=e.target.closest('a[data-leave],a[data-go]');if(a){if(e.ctrlKey||e.metaKey||e.shiftKey)return;e.preventDefault();a.dataset.leave!==undefined?S.leave(a.href):S.go(a.href);return;}
 var b=e.target.closest('[data-sh]');if(b)S.toggle(b.dataset.sh);});
S.toggle=function(k){if(k==='how')S.how();else if(k==='menu'){if(S.menu)S.menu();else S.how();}else if(k==='sound'){S.sound=!S.sound;store.set('sound',S.sound);paint();S.fire('sound',S.sound);}else if(k==='full'){var d=document,r=d.documentElement;if(d.fullscreenElement)d.exitFullscreen();else if(r.requestFullscreen)r.requestFullscreen().catch(function(){});}};
function paint(){$$('[data-sh=sound]').forEach(function(b){b.setAttribute('aria-pressed',S.sound);b.setAttribute('aria-label',S.sound?'להשתיק':'להפעיל צלילים');});}paint();
if(!document.documentElement.requestFullscreen)$$('[data-sh=full]').forEach(function(b){b.hidden=true;});
document.addEventListener('visibilitychange',function(){S.fire(document.hidden?'pause':'resume');});
})();
