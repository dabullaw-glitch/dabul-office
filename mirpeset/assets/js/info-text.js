(function(){
var t=$('#tx'),f=function(n){return n.toLocaleString('he-IL');};
function run(){var v=t.value,p=v.replace(/[\u0591-\u05BD\u05BF\u05C1\u05C2\u05C4\u05C5\u05C7]/g,''),ch;
 if(window.Intl&&Intl.Segmenter)ch=Array.from(new Intl.Segmenter('he',{granularity:'grapheme'}).segment(p),function(x){return x.segment;});else ch=Array.from(p);
 var w=p.split(/\s+/).filter(function(x){return/[\p{L}\p{N}]/u.test(x);}).length,s=p.split(/[.!?…]+(?=\s|$)|\n+/).filter(function(x){return/[\p{L}\p{N}]/u.test(x);}).length,sec=Math.round(w/200*60);
 $('#t-w').textContent=f(w);$('#t-c').textContent=f(ch.length);$('#t-n').textContent=f(ch.filter(function(x){return/\S/.test(x);}).length);$('#t-l').textContent=f(v?v.split('\n').length:0);$('#t-s').textContent=f(s);
 $('#t-r').textContent=!w?'0':sec<60?'פחות מדקה':sec<90?'דקה':f(Math.round(sec/60))+' דקות';}
t.addEventListener('input',run);$('#txx').onclick=function(){t.value='';run();t.focus();};
$('#txc').onclick=function(){if(!t.value){T('אין עדיין טקסט');return;}navigator.clipboard.writeText(t.value).then(function(){T('הטקסט הועתק');}).catch(function(){t.select();T('ההעתקה לא הצליחה. הטקסט מסומן, אפשר להעתיק ידנית');});};run();
})();
