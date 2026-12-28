(function(){
var P=new Paint({canvas:$('#cv'),w:1200,h:1200,lines:BASE+'img/col_'+DATA.n+'.svg',tool:'fill',size:34,change:changed}),key='col.'+DATA.n,tm;window.CP=P;
P.color='#E4572E';
function changed(){$('#un').disabled=!P.canUndo();clearTimeout(tm);tm=setTimeout(function(){if(!P.busy())store.set(key,P.paintOnly());},800);}
function one(q,b){$$(q).forEach(function(x){x.setAttribute('aria-pressed',x===b);});}
function sizes(){$('#sz').hidden=P.tool==='fill';}
$$('#to button').forEach(function(b){b.onclick=function(){P.flush();P.tool=b.dataset.t;one('#to button',b);sizes();KD.fx('tap');};});
$$('#co button').forEach(function(b){b.onclick=function(){P.color=b.dataset.c;one('#co button',b);if(P.tool==='eraser')$('#to [data-t=fill]').click();KD.fx('tap');};});
$$('#sz button').forEach(function(b){b.onclick=function(){P.size=+b.dataset.v*1.15;one('#sz button',b);KD.fx('tap');};});
$('#cv').addEventListener('pointerdown',function(){if(P.tool==='fill')KD.fx('pop',KD.rnd(8));});
$('#un').onclick=function(){P.undo();KD.fx('tap');};
$('#nw').onclick=function(){P.clear();T('דף נקי. אפשר לחזור לציור עם כפתור הביטול');};
$('#sv').onclick=function(){P.ready.then(function(){return savePicture(P.picture(60),DATA.t+'.png');}).then(function(r){if(r){KD.fx('good');T('הציור נשמר');}else if(r===false)T('השמירה לא הצליחה. אפשר לצלם את המסך');});};
// print: an empty sheet, or the sheet with the colours of this page
function print(full){var i=$('#pc');if(!full){i.hidden=true;i.removeAttribute('src');window.print();return;}P.flush();i.hidden=false;i.src=P.paintOnly();(i.decode?i.decode():Promise.resolve()).catch(function(){}).then(function(){window.print();});}
$$('[data-print]').forEach(function(b){b.onclick=function(){print(b.dataset.print==='mine');};});
P.ready.then(function(){var o=store.get(key,null);if(o)P.load(o);}).catch(function(){T('התמונה לא נטענה. כדאי לרענן את הדף');});sizes();
})();
