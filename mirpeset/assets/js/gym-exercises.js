// Gym area: filter of the exercise list, and what this person already did on the page of one exercise
(function(){
'use strict';
var h=el,U=GU,list=$('#gyxl');
if(list){var m='',e='',q='',it=$$('a[data-m]',list),cnt=$('#gyxn');
 var draw=function(){var n=0;it.forEach(function(a){var ok=(!m||a.dataset.m===m)&&(!e||a.dataset.e===e)&&(!q||a.dataset.q.indexOf(q)>=0);a.hidden=!ok;if(ok)n++;});$$('section[data-g]',list).forEach(function(s){s.hidden=!$$('a[data-m]',s).some(function(a){return!a.hidden;});});cnt.textContent=n===it.length?n+' תרגילים':n===0?'לא נמצא תרגיל כזה':n===1?'תרגיל אחד':n+' תרגילים';};
 $('#gyxq').addEventListener('input',function(){q=this.value.trim().toLowerCase();draw();});$('#gyxm').addEventListener('change',function(){m=this.value;draw();});$('#gyxe').addEventListener('change',function(){e=this.value;draw();});
 var hm=/^#m=([a-z]+)$/.exec(location.hash);if(hm&&GC.MUS[hm[1]]){m=hm[1];$('#gyxm').value=m;}draw();return;}
var box=$('#gyme');if(!box)return;var id=box.dataset.id,x=GC.get(id);
function me(){var L=GC.past(id),P=GC.plan(),b=GC.best(x,L),k=[];
 if(L.length){var top=b.w&&(GC.loaded(x)||b.w.v)?GC.fmt(b.w.v)+' '+U.KG+' × '+b.w.r:b.r?b.r.v+(x.t==='sec'?' שניות':' חזרות'):'';k.push(h('h2',{text:'אצלך'}),h('dl',{class:'gy-dl'},[['בפעם הקודמת',U.setsT(x,L[0].s)+', '+U.date(L[0].d,'short')],['השיא',top],['בפעם הבאה',GC.target(P&&P.d.map(function(d){return d.ex.filter(function(q){return q.id===id;})[0];}).filter(Boolean)[0]||{id:id,s:3,lo:8,hi:12},0).why]].map(function(q){return h('div',{},[h('dt',{text:q[0]}),h('dd',{text:q[1]})]);})),h('a',{class:'gy-tb',href:BASE+'gym/progress/#x='+id,text:'לגרף'}));}
 if(P)k.push(U.btn('להוסיף לתוכנית',function(){var D=U.dlg({t:'לאיזה יום?',body:[h('div',{class:'gy-mn'},P.d.map(function(d){var on=d.ex.some(function(q){return q.id===id;});return U.btn(d.n+(on?' (כבר שם)':''),function(){D.close();d.ex.push(Object.assign({id:id},GC.scheme(x,d.ex.length,GC.S.p||GC.P0)));U.saved(GC.save(),'נוסף ל'+d.n);me();},'line full',on||d.ex.length>=20?{disabled:''}:{});}))]});},'line full'));
 box.hidden=!k.length;box.replaceChildren.apply(box,k);}
U.watch(me);me();
})();
