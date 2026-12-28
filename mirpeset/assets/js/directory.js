// instant search, field and first letter for service/ and offices/
(function(){
var q=$('#drq'),sel=$('#drs'),L=$$('.dr-let button'),st=$('#drst'),rows={},cur='';
// one form for all kinds of quotes, final letters stay, no dashes
function norm(s){return String(s).toLowerCase().replace(/["'׳״`]/g,'').replace(/[-.,()]/g,' ').replace(/\s+/g,' ').trim();}
var I=DATA.l.map(function(x){return{s:x[0],f:x[2],l:x[3],t:' '+norm(x[4]),d:x[4].replace(/[^\d* ]/g,'')};});
$$('.dr-r').forEach(function(r){rows[r.dataset.s]=r;});
// every typed word must start a word in the text (a first letter like ה or ל is forgiven)
function hit(x,w){if(/^[\d*]+$/.test(w)){return x.d.indexOf(w.replace(/^0(?=\d{8})/,''))>=0;}return x.t.indexOf(' '+w)>=0||(w.length>2&&x.t.indexOf(w)>=0)||(w.length>3&&/^[הלבמו]/.test(w)&&x.t.indexOf(' '+w.slice(1))>=0);}
function run(){var raw=q.value.trim(),phone=/^[\d\s*+-]+$/.test(raw)&&/\d/.test(raw);var w=phone?[raw.replace(/[^\d*]/g,'')]:norm(raw).split(' ').filter(Boolean),on=!!(w.length||sel.value||cur),n=0;
I.forEach(function(x){var ok=(!sel.value||x.f===sel.value)&&(!cur||x.l===cur)&&w.every(function(y){return hit(x,y);});rows[x.s].hidden=!ok;if(ok)n++;});
$$('.dr-g').forEach(function(g){var v=$$('.dr-r',g).filter(function(r){r.classList.remove('last');return!r.hidden;});g.hidden=!v.length;if(v.length)v[v.length-1].classList.add('last');});
$('#drhot').hidden=on;$('#drad').hidden=on;st.hidden=!on;$('#drnone').hidden=n>0;
st.textContent=!on?'':n===0?'אין תוצאות':n===1?'נמצאה תוצאה אחת':'נמצאו '+n+' '+DATA.n;
$('#drother').href=BASE+$('#drother').getAttribute('href').replace(/^(\.\.\/)+/,'').split('?')[0]+(raw?'?q='+encodeURIComponent(raw):'');}
function setL(c){cur=c;L.forEach(function(b){b.setAttribute('aria-pressed',b.dataset.l===c);});}
q.addEventListener('input',run);sel.addEventListener('change',run);
L.forEach(function(b){b.addEventListener('click',function(){setL(cur===b.dataset.l?'':b.dataset.l);run();});});
$('#drf').addEventListener('submit',function(e){e.preventDefault();var v=$$('.dr-r').filter(function(r){return!r.hidden;});if(q.value.trim()&&v.length===1)location.href=$('.dr-n',v[0]).href;else q.blur();});
$('#drclr').addEventListener('click',function(){q.value='';sel.value='';setL('');run();q.focus();});
try{var u=new URLSearchParams(location.search).get('q');if(u)q.value=u.slice(0,60);}catch(e){}
run();
})();
