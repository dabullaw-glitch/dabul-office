// year pages: marks the next holiday, counts the days, prints
(function(){'use strict';var t=ilToday().key,D=function(a){return Math.round((Date.parse(a)-Date.parse(t))/864e5);},say=function(n){return n===0?'היום':n===1?'מחר':n===2?'בעוד יומיים':'בעוד '+n+' ימים';};
var R=$$('.yr-t tr[data-s]'),nx=null;R.forEach(function(r){if(r.dataset.e<t)r.classList.add('past');else if(!nx)nx=r;});
var b=$('#yn');if(b&&nx){nx.classList.add('next');var n=D(nx.dataset.s);$('span',b).textContent='המועד הבא';$('b',b).textContent=nx.dataset.n+(n>0?', '+say(n):', עכשיו');$('i',b).textContent=nx.children[1].textContent;b.hidden=false;}
$$('.yr-c>div').forEach(function(c){var n=D(c.dataset.s);$('i',c).textContent=n<0?'כבר עבר השנה':n===0?'הלילה':say(n);});
var p=$('#yp');if(p)p.onclick=function(){window.print();};})();
