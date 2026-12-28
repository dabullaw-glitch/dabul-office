/* touch.js: everything that makes the site and the games feel at home on a phone. loaded by every page after site.js, look in touch.css
 1 page changes with a direction, and a card picture that opens into the page (view transitions; the first half is the inline line in the head, lib.mjs)
 2 top bar that steps aside while reading, tab again = back to top, menu and windows as sheets that a finger can pull away
 3 games: one menu button, the back button of the phone asks before a round is lost, the screen stays on, light buzz (Android) */
(function(){
var D=document,R=D.documentElement,coarse=matchMedia('(pointer:coarse)').matches,calm=matchMedia('(prefers-reduced-motion:reduce)').matches,small=matchMedia('(max-width:760px),(max-height:500px) and (pointer:coarse)'),P=window.PLAY;
if(coarse)R.classList.add('tch');
// iPhone shows :active only when somebody listens
D.addEventListener('touchstart',function(){},{passive:true});
// ---- buzz. Buzz(ms or pattern). off in the menu of a game
var bz=!!store.get('buzz',true);window.Buzz=function(p){if(bz&&coarse&&navigator.vibrate&&!calm)try{navigator.vibrate(p||8);}catch(e){}};
D.addEventListener('click',function(e){if(e.isTrusted&&e.target.closest('.btn,.w-b,.opt,.chip,.tabbar a,.arc-ib,.wt button,[data-sh]'))Buzz(7);},true);
// ---- direction of a page change
var ses={get:function(k){try{return sessionStorage.getItem(k);}catch(e){return null;}},set:function(k,v){try{v===null?sessionStorage.removeItem(k):sessionStorage.setItem(k,v);}catch(e){}}};
var tabs=$$('.tabbar a'),here=tabs.findIndex(function(a){return a.hasAttribute('aria-current');});
D.addEventListener('click',function(e){var a=e.target.closest('a[href]');if(!a||e.defaultPrevented&&!a.matches('[data-leave],[data-go]')||e.ctrlKey||e.metaKey||a.target||a.origin!==location.origin)return;
 if(a.pathname===location.pathname&&!a.hash&&a.closest('.tabbar,.hd')){e.preventDefault();scrollTo({top:0,behavior:calm?'auto':'smooth'});return;}
 var i=tabs.indexOf(a),k='in';if(i>=0&&here>=0)k=i>here?'next':'prev';else if(a.matches('[data-leave],.logo,.crumbs a'))k='out';
 var im=!calm&&k==='in'&&a.querySelector('img');if(im&&im.complete&&im.naturalWidth){var b=im.getBoundingClientRect();if(b.width>50&&b.bottom>0&&b.top<innerHeight){$$('.vtp').forEach(function(x){x.classList.remove('vtp');});im.classList.add('vtp');k='open';}}
 ses.set('mrp.nav',k);});
addEventListener('pageshow',function(e){$$('.vtp').forEach(function(x){x.classList.remove('vtp');});if(e.persisted)tabs.forEach(function(t){t.classList.remove('go');});});
tabs.forEach(function(t,i){t.addEventListener('click',function(){if(i!==here){tabs.forEach(function(x){x.classList.toggle('go',x===t);});}});});
// the next page starts coming when the finger touches the link
var got={};if(!(navigator.connection&&navigator.connection.saveData))D.addEventListener('pointerdown',function(e){var a=e.target.closest('a[href]');if(!a||a.origin!==location.origin||a.pathname===location.pathname||got[a.pathname]||/\.\w+$/.test(a.pathname))return;got[a.pathname]=1;var l=el('link',{rel:'prefetch',href:a.pathname});D.head.append(l);},{passive:true});
// ---- the top bar goes away on the way down and comes back on the way up
var hd=$('.hd'),ly=scrollY,acc=0;if(hd)addEventListener('scroll',function(){var y=Math.max(0,scrollY),d=y-ly;ly=y;if(!small.matches){R.classList.remove('hup');return;}acc=d*acc<0?d:acc+d;if(y<90)R.classList.remove('hup');else if(acc>36&&d<200)R.classList.add('hup');else if(acc<-28)R.classList.remove('hup');R.classList.toggle('scd',y>8);},{passive:true});
// typing: the row at the bottom makes place for the keyboard
D.addEventListener('focusin',function(e){if(coarse&&e.target.matches('input:not([type=checkbox]):not([type=radio]):not([type=range]):not([type=button]),textarea'))R.classList.add('typ');});D.addEventListener('focusout',function(){R.classList.remove('typ');});
// ---- footer in folds on a phone
$$('.ft h3').forEach(function(h,i){var bx=h.parentNode;bx.classList.add('fold');h.id='fh'+i;var b=el('button',{type:'button','aria-expanded':'false',text:h.textContent});h.textContent='';h.append(b);b.onclick=function(){if(!small.matches)return;var on=!bx.classList.contains('on');bx.classList.toggle('on',on);b.setAttribute('aria-expanded',on);};});
// ---- pictures come in softly
if(!calm)$$('img[loading=lazy]').forEach(function(i){if(i.complete)return;i.classList.add('ld');var f=function(){i.classList.remove('ld');};i.addEventListener('load',f);i.addEventListener('error',f);});
// ---- shelves: a row that moves with a finger. on a computer it is a usual grid
$$('.shelf').forEach(function(s){s.setAttribute('role','group');});
// ---- windows as sheets: pull down (menu: pull to its side) closes
function canPull(d){return small.matches&&d.matches('.sdlg,.drawer');}
D.addEventListener('pointerdown',function(e){var d=e.target.closest&&e.target.closest('dialog[open]');if(!d||e.pointerType==='mouse'||!canPull(d)||e.target.closest('input,textarea,select'))return;var side=d.classList.contains('drawer'),x0=e.clientX,y0=e.clientY,on=0,v=0,t0=performance.now(),sc=e.target;while(sc&&sc!==d&&!(sc.scrollHeight>sc.clientHeight+2&&/auto|scroll/.test(getComputedStyle(sc).overflowY)))sc=sc.parentElement;var top=(sc||d).scrollTop;
 function mv(ev){var dx=ev.clientX-x0,dy=ev.clientY-y0;if(!on){if(Math.abs(dx)<9&&Math.abs(dy)<9)return;on=side?(dx<0&&Math.abs(dx)>Math.abs(dy)*1.3?1:-1):(dy>0&&dy>Math.abs(dx)&&top<=0?1:-1);if(on===1)d.classList.add('drag');}if(on!==1)return;v=Math.max(0,side?-dx:dy);d.style.transform=side?'translateX('+-v+'px)':'translateY('+v+'px)';}
 function tm(ev){if(on===1&&ev.cancelable)ev.preventDefault();}
 function up(ev){removeEventListener('pointermove',mv);removeEventListener('pointerup',up);removeEventListener('pointercancel',up);d.removeEventListener('touchmove',tm);if(on!==1)return;d.classList.remove('drag');var fast=v>40&&v/(performance.now()-t0)>.45;if(ev.type==='pointerup'&&(v>110||fast)){d.style.setProperty('--from',v+'px');d.style.transform='';d.close();}else d.style.transform='';var eat=function(c){c.stopPropagation();c.preventDefault();};D.addEventListener('click',eat,true);setTimeout(function(){D.removeEventListener('click',eat,true);},60);}
 addEventListener('pointermove',mv);addEventListener('pointerup',up);addEventListener('pointercancel',up);d.addEventListener('touchmove',tm,{passive:false});});
// ---- games
if(!P||!window.Shell)return;var S=Shell;
// the screen stays on while playing
var lk=null,inp=0;function awake(){if(lk||!navigator.wakeLock||D.hidden)return;navigator.wakeLock.request('screen').then(function(l){lk=l;l.addEventListener('release',function(){lk=null;});}).catch(function(){});}
// the back button of the phone: the first press asks when a round would be lost
var held=false,HS=$('#bd,.ck-game,.st-app')||$('body.st-app')?0:1; // these have their own back step
function trap(){if(held||!HS||!coarse)return;held=true;try{history.pushState({mrp:1},'');}catch(e){held=false;}}
addEventListener('popstate',function(e){if(!held||S.leaving)return;held=false;if(e.state&&e.state.mrp){held=true;return;}var w=S.busy&&S.busy();if(D.querySelector('dialog[open]')){D.querySelector('dialog[open]').close();trap();return;}if(!w){S.leaving=1;history.back();return;}trap();S.leave(($('.gx,[data-leave]')||{}).href||BASE);});
addEventListener('pointerdown',function(){inp=1;awake();trap();if(coarse&&store.get('full',false)&&!D.fullscreenElement&&R.requestFullscreen&&!D.querySelector('dialog[open]'))R.requestFullscreen({navigationUI:'hide'}).catch(function(){});},{passive:true,capture:true});
D.addEventListener('visibilitychange',function(){if(!D.hidden&&inp)awake();});
// one menu instead of a row of small signs
S.menu=function(){var d,row=function(t,sub,on,f){var b=el('button',{type:'button',class:'mrow'},[el('span',{},[el('b',{text:t}),sub?el('small',{text:sub}):'']),on===null?'':el('i',{class:'mtg','aria-hidden':'true'})]);if(on!==null)b.setAttribute('aria-pressed',on);b.onclick=function(){f(b);};return b;};
 var list=el('div',{class:'mlist'},[(P.how||[]).length?row('איך משחקים','',null,function(){d.close();setTimeout(S.how,60);}):'',D.querySelector('[data-sh=sound]')?row('צלילים','',S.sound,function(b){S.toggle('sound');b.setAttribute('aria-pressed',S.sound);}):'',navigator.vibrate&&coarse?row('רטט קל','בלחיצות ובניצחון',bz,function(b){bz=!bz;store.set('buzz',bz);b.setAttribute('aria-pressed',bz);Buzz(20);}):'',R.requestFullscreen&&D.querySelector('[data-sh=full]')?row('מסך מלא','נשמר גם לפעם הבאה',!!D.fullscreenElement,function(b){var on=!D.fullscreenElement;store.set('full',on);b.setAttribute('aria-pressed',on);S.toggle('full');}):'']);
 d=S.dialog(P.name,list,[el('button',{type:'button',class:'btn',text:'להמשיך לשחק',onclick:function(){d.close();}}),el('button',{type:'button',class:'btn line',text:'לצאת',onclick:function(){d.close();S.leave(($('.gx,[data-leave]')||{}).href||BASE);}})]);d.classList.add('mnu');};
// happy buzz for stars and wins
if(coarse&&navigator.vibrate)new MutationObserver(function(l){l.forEach(function(m){if(m.type==='attributes'){var t=m.target;if(t.matches('.arc-ms.on,.bd-ms.on')&&!t._b){t._b=1;Buzz([14,50,22]);setTimeout(function(){t._b=0;},900);}}});}).observe($('#main'),{subtree:true,attributes:true,attributeFilter:['class']});
})();
