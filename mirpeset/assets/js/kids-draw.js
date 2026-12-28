(function(){
var cv=$('#cv'),box=cv.parentNode,P,stamps={},drawn=0;
function make(){var b=box.getBoundingClientRect(),d=Math.min(2,Math.max(1.5,devicePixelRatio||1)),k=Math.min(1,1800/(Math.max(b.width,b.height)*d));P=new Paint({canvas:cv,w:Math.round(b.width*d*k),h:Math.round(b.height*d*k),tool:'crayon',change:changed});P.unit=d*k;size(34);P.color='#E4572E';window.DR=P;}
var saveT;function changed(){$('#un').disabled=!P.canUndo();clearTimeout(saveT);saveT=setTimeout(function(){if(!P.busy())store.set('kids.drawing',P.paintOnly());},900);}
function size(v){P.base=v;P.size=v*P.unit*.62;}
function one(l,b){l.forEach(function(x){x.setAttribute('aria-pressed',x===b);});}
$$('#to button').forEach(function(b){b.onclick=function(){P.flush();P.tool=b.dataset.t;one($$('#to button'),b);$('#sp').hidden=P.tool!=='stamp';KD.fx('tap');if(P.tool==='stamp'&&!P.stamp)$('#sp button').click();};});
$$('#co button').forEach(function(b){b.onclick=function(){P.color=b.dataset.c;one($$('#co button'),b);if(P.tool==='eraser'||P.tool==='stamp')$('#to [data-t=crayon]').click();KD.fx('tap');KD.say(b.getAttribute('aria-label'));};});
$$('#sz button').forEach(function(b){b.onclick=function(){size(+b.dataset.v);one($$('#sz button'),b);KD.fx('tap');};});
$$('#sp button').forEach(function(b){var k=b.dataset.k;b.setAttribute('aria-label',KD.W[k][0]);b.onclick=function(){one($$('#sp button'),b);KD.say(KD.W[k][0]);if(stamps[k]){P.stamp=stamps[k];return;}var i=new Image();i.onload=function(){stamps[k]=i;if(b.getAttribute('aria-pressed')==='true')P.stamp=i;};i.src=KD.pic(k);};});
cv.addEventListener('pointerdown',function(){if(P.tool==='stamp')KD.fx('pop',KD.rnd(8));});
$('#un').onclick=function(){P.undo();KD.fx('tap');};$('#nw').onclick=function(){P.clear();KD.fx('flip');T('דף חדש. אפשר לחזור לציור עם כפתור הביטול');};
$('#sv').onclick=function(){savePicture(P.picture(24),'הציור שלי.png').then(function(r){if(r){KD.fx('good');T('הציור נשמר');if(!drawn){drawn=1;setTimeout(function(){KD.sticker();},900);}}else if(r===false)T('השמירה לא הצליחה. אפשר לצלם את המסך');});};
KD.gate(function(){});requestAnimationFrame(function(){make();var o=store.get('kids.drawing',null);if(o){var i=new Image();i.onload=function(){if(Math.abs(i.width/i.height-cv.width/cv.height)<.12)P.load(o);};i.src=o;}});
})();
