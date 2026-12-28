(function(){
var set=function(i,v){$('#'+i).textContent=v;},x=' × ',r=$('#s-r'),phone=Math.min(screen.width,screen.height)<600,mm=phone?53.98:85.6;
// a bank card is 85.60 by 53.98 millimeters. a phone is too narrow for the long side
if(phone){$('#s-side').textContent='את הצד הקצר';}
function info(){var d=window.devicePixelRatio||1;set('s-px',Math.round(screen.width*d)+x+Math.round(screen.height*d));set('s-css',screen.width+x+screen.height);set('s-win',innerWidth+x+innerHeight);set('s-or',innerWidth>innerHeight?'לרוחב':'לאורך');set('s-dpr',String(Math.round(d*100)/100));set('s-col',screen.colorDepth+' סיביות');var h=$('.nt-hold').clientWidth;r.max=Math.max(200,Math.min(700,h));calc();}
function calc(){var w=+r.value,k=mm/w;$('#s-card').style.width=w+'px';var diag=Math.hypot(screen.width,screen.height)*k;set('s-in',(diag/25.4).toFixed(1));set('s-cm',(diag/10).toFixed(0)+' סנטימטר באלכסון. רוחב '+(screen.width*k/10).toFixed(1)+' וגובה '+(screen.height*k/10).toFixed(1)+' סנטימטר.');}
r.value=store.get('info.card',324);r.addEventListener('input',function(){calc();store.set('info.card',+r.value);});addEventListener('resize',info);info();
})();
