(function(){
var A='abcdefghijklmnopqrstuvwxyz',U=A.toUpperCase(),N='0123456789',S='!@#$%^&*-_=+?',AMB=/[lIi1oO0]/g;
// even choice: numbers that would tilt the result are thrown away
function pick(n){var a=new Uint32Array(1),lim=Math.floor(4294967296/n)*n;do{crypto.getRandomValues(a);}while(a[0]>=lim);return a[0]%n;}
function make(){var sets=[A];if($('#p-up').checked)sets.push(U);if($('#p-num').checked)sets.push(N);if($('#p-sym').checked)sets.push(S);if($('#p-amb').checked)sets=sets.map(function(s){return s.replace(AMB,'');});
 var len=+$('#pwr').value,all=sets.join(''),c,i,ok;
 do{c=[];for(i=0;i<len;i++)c.push(all[pick(all.length)]);ok=sets.every(function(s){return c.some(function(x){return s.indexOf(x)>=0;});});}while(!ok);
 $('#pw').textContent=c.join('');$('#pwrv').textContent=len;var b=len*Math.log2(all.length);
 $('#pws').textContent=b<60?'חלשה יחסית. כדאי להאריך.':b<80?'סבירה. לחשבון חשוב כדאי להאריך.':'חזקה.';}
['#pwr','#p-up','#p-num','#p-sym','#p-amb'].forEach(function(q){$(q).addEventListener('input',make);});
$('#pwn').onclick=make;$('#pwc').onclick=function(){navigator.clipboard.writeText($('#pw').textContent).then(function(){T('הסיסמה הועתקה');}).catch(function(){T('ההעתקה לא הצליחה. אפשר לסמן ולהעתיק ידנית');});};make();
})();
