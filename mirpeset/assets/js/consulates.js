// instant search by country or city, also in English and without quote marks
(function(){
var norm=function(s){return s.toLowerCase().replace(/[\u0591-\u05C7'"׳״`.,]/g,'').replace(/-/g,' ').replace(/ך/g,'כ').replace(/ם/g,'מ').replace(/ן/g,'נ').replace(/ף/g,'פ').replace(/ץ/g,'צ').replace(/וו/g,'ו').replace(/יי/g,'י').replace(/\s+/g,' ').trim();};
var q=$('#cq'),L=$$('#cl li').map(function(li){return{li:li,t:' '+norm(li.dataset.q)};}),all=L.length;
function run(){var v=norm(q.value),n=0;L.forEach(function(x){var ok=!v||x.t.indexOf(' '+v)>=0;x.li.hidden=!ok;if(ok)n++;});$('#cn').textContent=n===1?'מדינה אחת':n+' מדינות';$('#c0').hidden=n>0;$('#cl').hidden=!n;}
q.addEventListener('input',run);q.addEventListener('keydown',function(e){if(e.key==='Enter'){var v=L.filter(function(x){return!x.li.hidden;});if(q.value.trim()&&v.length===1&&v.length<all)location.href=$('a',v[0].li).href;}});
var p=new URLSearchParams(location.search).get('q');if(p)q.value=p;run();
})();
