// one quiet line, from the third day of visits: put the site on the home screen of the phone. Closed = not again for 60 days. Only on the home page and the games page
(function(){'use strict';
var K='_home',DAY=864e5,s=store.get(K,null),k=ilToday().key,ask=null,box=null,main=$('#main');
if(!s||typeof s!=='object')s={n:0,d:'',off:0};
if(s.d!==k){s.n=(s.n||0)+1;s.d=k;store.set(K,s);}
var ios=/iPhone|iPad|iPod/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1),inside=matchMedia('(display-mode: standalone)').matches||navigator.standalone===true;
function close(days){s.off=Date.now()+days*DAY;store.set(K,s);if(box){box.remove();box=null;}}
function show(){if(box||inside||s.n<3||Date.now()<(s.off||0)||!main)return;
 var t=el('div',{class:'inst-t'},[el('b',{text:'לשים את מרפסת על מסך הבית'})]),x=el('button',{type:'button',class:'ib','aria-label':'לסגור',onclick:function(){close(60);}});
 x.innerHTML='<svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.700" stroke-linecap="round"><path d="M6 6l12 12M18 6 6 18"/></svg>';
 var r=[t];
 if(ask)r.push(el('button',{type:'button',class:'btn line',text:'להוסיף',onclick:function(){var a=ask;ask=null;a.prompt();Promise.resolve(a.userChoice).then(function(c){close(c&&c.outcome==='accepted'?3650:60);},function(){close(60);});}}));
 else t.append(el('span',{text:'בדפדפן: כפתור השיתוף (ריבוע עם חץ), ואז "הוספה למסך הבית".'}));
 r.push(x);box=el('div',{class:'wrap inst',role:'region','aria-label':'הוספה למסך הבית'},[el('div',{},r)]);
 var at=$('#days')||$('.top',main);if(at)at.after(box);else main.prepend(box);}
addEventListener('beforeinstallprompt',function(e){e.preventDefault();ask=e;show();});
addEventListener('appinstalled',function(){close(3650);});
if(ios)show();
})();
