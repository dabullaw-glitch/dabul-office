// instant search over assets/search.json: [address, title, description, area, extra words]
(function(){
var norm=function(s){return s.toLowerCase().replace(/[\u0591-\u05C7'"׳״`]/g,'').replace(/[.,:;!?()\/|\-]/g,' ').replace(/ך/g,'כ').replace(/ם/g,'מ').replace(/ן/g,'נ').replace(/ף/g,'פ').replace(/ץ/g,'צ').replace(/וו/g,'ו').replace(/יי/g,'י').replace(/\s+/g,' ').trim();};
var q=$('#sq'),list=null,bad=false,ul=$('#sl');
// how well one word fits: start of a word, after a one letter prefix (מתכון, המתכון), or inside
function fit(t,w){if((' '+t).indexOf(' '+w)>=0)return 3;if(w.length>1&&new RegExp('(^| )[ובהלמשכ]{1,2}'+w.replace(/[^\u0590-\u05ffa-z0-9]/g,'')).test(t))return 2;return w.length>2&&t.indexOf(w)>=0?1:0;}
function find(v){var W=norm(v).split(' ').filter(Boolean),R=[];list.forEach(function(x,i){var s=0;for(var k=0;k<W.length;k++){var w=W[k],best=0,try1=function(z){best=Math.max(best,fit(x.t,z)*10,fit(x.k,z)*6,fit(x.a,z)*4,fit(x.d,z)*3);};try1(w);if(!best&&w.length>3&&/^[ובהלמשכ]/.test(w))try1(w.slice(1));if(!best)return;s+=best;}if(x.t===norm(v))s+=50;R.push([s,i]);});return R.sort(function(a,b){return b[0]-a[0]||a[1]-b[1];}).map(function(r){return list[r[1]];});}
function run(){var v=q.value.trim();history.replaceState(null,'',v?'?q='+encodeURIComponent(v):location.pathname);
 if(!v||!norm(v)){ul.hidden=true;$('#s0').hidden=false;$('#s0h').textContent='אפשר גם להתחיל כאן';$('#sn').textContent='\u00a0';return;}
 if(!list){$('#sn').textContent=bad?'החיפוש לא זמין כרגע. אפשר להיכנס דרך הרשימה.':'טוען';return;}
 var r=find(v),n=r.length;$('#sn').textContent=n?(n===1?'תוצאה אחת':n+' תוצאות')+(n>40?', מוצגות 40':''):'לא מצאנו. נסו מילה אחרת או קצרה יותר.';ul.replaceChildren.apply(ul,r.slice(0,40).map(function(x){return el('li',{},[el('a',{href:BASE+x.u},[el('small',{text:x.area}),el('b',{text:x.title}),el('span',{text:x.desc})])]);}));ul.hidden=!n;$('#s0').hidden=n>0;}
q.addEventListener('input',run);q.addEventListener('keydown',function(e){if(e.key==='Enter'){var a=$('a',ul);if(a&&!ul.hidden)a.focus();}});
q.value=new URLSearchParams(location.search).get('q')||'';
fetch(BASE+'assets/search.json').then(function(r){if(!r.ok)throw 0;return r.json();}).then(function(d){list=d.map(function(x){return{u:x[0],title:x[1],desc:x[2],area:x[3],t:norm(x[1]),d:norm(x[2]),a:norm(x[3]),k:norm(x[4]||'')};});run();}).catch(function(){bad=true;run();});
if(q.value)run();
})();
