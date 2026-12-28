// all recipes: time, kind, free search and what is in the fridge
(function(){
var L=DATA.l,g=$('#rcg'),cards={},ad=$('.rc-ad',g),F=store.get('rc.filter',{}),f={t:0,k:'',q:'',have:(F.have||[]).filter(function(k){return DATA.keys[k];})};
$$('.card',g).forEach(function(c){cards[c.dataset.s]=c;var s=$('span',c);c.dataset.sub=s.textContent;});
var norm=function(s){return s.replace(/["'׳״,]/g,'').replace(/\s+/g,' ').trim();};
function sticks(id,key){$$('#'+id+' .chip').forEach(function(b){b.onclick=function(){f[key]=key==='t'?+b.dataset.v:b.dataset.v;$$('#'+id+' .chip').forEach(function(x){x.setAttribute('aria-pressed',x===b);});draw();};});}
sticks('ft','t');sticks('fk','k');$('#fq').oninput=function(){f.q=norm(this.value);draw();};
$$('#ff .chip').forEach(function(b){b.setAttribute('aria-pressed',f.have.indexOf(b.dataset.v)>=0);b.onclick=function(){var k=b.dataset.v,on=f.have.indexOf(k)<0;f.have=f.have.filter(function(x){return x!==k;});if(on)f.have.push(k);b.setAttribute('aria-pressed',on);store.set('rc.filter',{have:f.have});draw();};});
$('#ffgo').onclick=function(){$('#ff').open=false;$('.rc-c').scrollIntoView({block:'start'});$('#fc').setAttribute('tabindex','-1');$('#fc').focus({preventScroll:true});};
$('#fclr').onclick=function(){f={t:0,k:'',q:'',have:[]};$('#fq').value='';$$('#ff .chip').forEach(function(b){b.setAttribute('aria-pressed',false);});$$('#ft .chip,#fk .chip').forEach(function(b){b.setAttribute('aria-pressed',b.dataset.v==='0'||b.dataset.v==='');});store.set('rc.filter',{have:[]});draw();};
function draw(){var words=f.q.split(' ').filter(Boolean),r=L.filter(function(x){return(!f.t||x.t<=f.t)&&(!f.k||x.k===f.k)&&words.every(function(w){return x.q.indexOf(w)>=0;});}).map(function(x){return{x:x,miss:x.need.filter(function(k){return f.have.indexOf(k)<0;}),got:x.need.filter(function(k){return f.have.indexOf(k)>=0;}).length};});
 if(f.have.length)r=r.filter(function(o){return o.got;}).sort(function(a,b){return a.miss.length-b.miss.length||b.got-a.got;});
 L.forEach(function(x){cards[x.s].remove();});if(ad)ad.remove();
 r.forEach(function(o,i){var c=cards[o.x.s],s=$('span',c);s.textContent=!f.have.length?c.dataset.sub:!o.miss.length?'יש לך הכול':'חסר: '+o.miss.slice(0,3).map(function(k){return DATA.keys[k];}).join(', ')+(o.miss.length>3?' ועוד '+(o.miss.length-3):'');g.append(c);if(i===11&&ad)g.append(ad);});if(ad&&r.length<12&&r.length)g.append(ad);
 var any=f.t||f.k||f.q||f.have.length;$('#fc').textContent=!r.length?'לא נמצא מתכון מתאים. אפשר להוריד סינון אחד.':r.length===1?'מתכון אחד':r.length+' מתכונים';$('#fclr').hidden=!any;$('#ffn').textContent=f.have.length?'סימנת '+f.have.length:'';}
draw();
})();
