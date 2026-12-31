/* who is next, and groups from a list of names. GR = the sums alone, tested by themselves. Names stay in this browser (see teach-core.js) */
(function(){'use strict';
var GR=window.GR={
 /* text to names: a line or a comma for each. The same name twice becomes "name 2" */
 names:function(t){var seen={},o=[];t.split(/[\n,;\t]+/).forEach(function(x){x=x.replace(/^\s*\d+\s*[.)\-]\s*/,'').replace(/\s+/g,' ').trim().slice(0,24);if(!x)return;var k=x,n=2;while(seen[k])k=x+' '+n++;seen[k]=1;o.push(k);});return o.slice(0,60);},
 /* sizes as equal as can be. by 'n' = number of groups, 'k' = how many in a group (nobody stays alone when it can be helped) */
 sizes:function(N,by,v){if(!N)return[];var g=by==='n'?Math.min(v,N):Math.max(1,Math.round(N/v));if(by==='k'&&v>1&&N/g<2&&N>1)g=Math.max(1,Math.floor(N/2));if(by==='k'&&g===1&&N>v&&N>3)g=2;var o=[];for(var i=0;i<g;i++)o.push(Math.floor(N/g)+(i<N%g?1:0));return o;},
 /* names, pairs [[a,b]] that must not meet, sizes. gives {g:[[names]], bad:[pairs that stayed together], sure:true when it is proven that there is no better way to part all} */
 split:function(names,pairs,sizes,mix){var N=names.length,G=sizes.length,ix={},no=names.map(function(){return[];});mix=mix||TC.mix;names.forEach(function(n,i){ix[n]=i;});pairs=pairs.filter(function(p){return p[0]in ix&&p[1]in ix&&p[0]!==p[1];});pairs.forEach(function(p){var a=ix[p[0]],b=ix[p[1]];if(no[a].indexOf(b)<0){no[a].push(b);no[b].push(a);}});
  var cap=mix(sizes),ord=mix(names.map(function(_,i){return i;})).sort(function(a,b){return no[b].length-no[a].length;}),at=new Array(N).fill(-1),fill=new Array(G).fill(0),steps=0,out=null;
  function put(k){if(k===N){out=at.slice();return true;}if(++steps>60000)return true;var p=ord[k],tried={};var gs=mix(cap.map(function(_,i){return i;})).sort(function(a,b){return fill[a]/cap[a]-fill[b]/cap[b];});
   for(var i=0;i<G;i++){var g=gs[i];if(fill[g]>=cap[g]||no[p].some(function(x){return at[x]===g;}))continue;if(!fill[g]){if(tried[cap[g]])continue;tried[cap[g]]=1;}at[p]=g;fill[g]++;if(put(k+1))return true;at[p]=-1;fill[g]--;}return false;}
  put(0);var sure=!out&&steps<=60000,best=out,bb=out?0:1e9;
  function cost(a){var c=0;for(var i=0;i<N;i++)no[i].forEach(function(j){if(j>i&&a[i]===a[j])c++;});return c;}
  if(!out)for(var t=0;t<40&&bb>0;t++){var sl=[];cap.forEach(function(c,g){for(var i=0;i<c;i++)sl.push(g);});var a=mix(sl),c=cost(a);for(var z=0,idle=0;z<60&&!idle&&c;z++){idle=1;for(var i=0;i<N;i++)if(no[i].length)for(var j=0;j<N;j++)if(a[i]!==a[j]){var x=a[i];a[i]=a[j];a[j]=x;var d=cost(a);if(d<c){c=d;idle=0;}else{a[j]=a[i];a[i]=x;}}}if(c<bb){bb=c;best=a.slice();}}
  var g=cap.map(function(){return[];});mix(names.map(function(_,i){return i;})).forEach(function(i){g[best[i]].push(names[i]);});
  return{g:g,bad:pairs.filter(function(p){return best[ix[p[0]]]===best[ix[p[1]]];}),sure:sure};}
};
if(!document.getElementById('gr'))return;
var R=$('#gr'),ST=$('#grs'),L=$('#grl'),day=ilToday().key,A=TC.get('lists',null);
if(!A||!A.l||!A.l.length)A={c:0,l:[blank('הכיתה שלי')],by:'n',v:4,tab:'p'};
function blank(n){return{n:n,t:'',no:[],got:[],off:[],day:day};}
function cur(){var c=A.l[A.c]||A.l[0];if(c.day!==day){c.day=day;c.off=[];}return c;}
function save(){if(!TC.set('lists',A))warn();}var told=0;function warn(){if(told++)return;T('הדפדפן לא שומר נתונים. הרשימה תישאר רק עד שסוגרים את העמוד');}
function all(){return GR.names(cur().t);}function here(){var o=cur().off;return all().filter(function(n){return o.indexOf(n)<0;});}
function many(n){return n===0?'עוד אין שמות':n===1?'שם אחד':n+' שמות';}
/* ---- the list, on the white side ---- */
var sel=el('select',{class:'in',id:'grc',onchange:function(){A.c=+sel.value;save();fillList();stage();}}),nm=el('input',{class:'in',id:'grn',maxlength:'30',autocomplete:'off',oninput:function(){cur().n=nm.value.trim()||'כיתה';save();opts();}}),ta=el('textarea',{class:'in',id:'grt',rows:'9',spellcheck:'false',autocomplete:'off',placeholder:'שם בכל שורה.\nאפשר להדביק טור שלם מגיליון.',oninput:function(){cur().t=ta.value;save();parts();stage();}}),cnt=el('p',{class:'gr-n',role:'status'}),offBox=el('div',{class:'gr-off',role:'group','aria-label':'מי לא נמצא היום'}),pa=el('select',{class:'in','aria-label':'השם הראשון בזוג'}),pb=el('select',{class:'in','aria-label':'השם השני בזוג'}),pl=el('ul',{class:'gr-pl'}),del=el('button',{type:'button',class:'gr-x',text:'למחוק את הרשימה',onclick:function(){if(!confirm('למחוק את הרשימה "'+cur().n+'" מהדפדפן הזה?'))return;A.l.splice(A.c,1);if(!A.l.length)A.l.push(blank('הכיתה שלי'));A.c=0;save();fillList();stage();}});
function opts(){sel.textContent='';A.l.forEach(function(c,i){sel.append(el('option',{value:i,text:c.n}));});sel.value=A.c;}
function fillList(){opts();nm.value=cur().n;ta.value=cur().t;parts();}
function parts(){var l=all(),c=cur(),was=pa.value,wb=pb.value;cnt.textContent=many(l.length)+(l.length===60?', וזה המספר הגדול ביותר':'');
 c.off=c.off.filter(function(n){return l.indexOf(n)>=0;});offBox.textContent='';l.forEach(function(n){offBox.append(el('button',{type:'button',class:'chip','aria-pressed':String(c.off.indexOf(n)>=0),text:n,onclick:function(){var i=c.off.indexOf(n);if(i<0)c.off.push(n);else c.off.splice(i,1);this.setAttribute('aria-pressed',String(i<0));save();offT();stage();}}));});offT();
 [pa,pb].forEach(function(s,k){s.textContent='';s.append(el('option',{value:'',text:k?'ולא עם':'בוחרים שם'}));l.forEach(function(n){s.append(el('option',{value:n,text:n}));});s.value=l.indexOf(k?wb:was)>=0?(k?wb:was):'';});pairs();}
function offT(){var n=cur().off.length;$('#grot').textContent='מי לא נמצא היום'+(n?' ('+n+')':'');}
function pairs(){var l=all(),c=cur();pl.textContent='';c.no.forEach(function(p,i){var gone=l.indexOf(p[0])<0||l.indexOf(p[1])<0;pl.append(el('li',{},[el('span',{text:p[0]+' ו'+(/^[א-ת]/.test(p[1])?'':'-')+p[1]+(gone?' (לא ברשימה)':'')}),el('button',{type:'button',class:'gr-x','aria-label':'לבטל את הזוג '+p[0]+', '+p[1],text:'לבטל',onclick:function(){c.no.splice(i,1);save();pairs();stage();}})]));});$('#grpt').textContent='לא באותה קבוצה'+(c.no.length?' ('+c.no.length+')':'');}
var add=el('button',{type:'button',class:'btn line',text:'להוסיף זוג',onclick:function(){var a=pa.value,b=pb.value,c=cur();if(!a||!b)return T('בוחרים שני שמות');if(a===b)return T('אלה אותו שם פעמיים');if(c.no.some(function(p){return p.indexOf(a)>=0&&p.indexOf(b)>=0;}))return T('הזוג הזה כבר ברשימה');c.no.push([a,b]);pa.value=pb.value='';save();pairs();stage();}});
L.append(el('div',{class:'gr-f gr-two'},[el('div',{},[el('label',{for:'grc',text:'הרשימות שלי'}),sel]),el('button',{type:'button',class:'btn line',text:'רשימה חדשה',onclick:function(){A.l.push(blank('כיתה '+(A.l.length+1)));A.c=A.l.length-1;save();fillList();stage();ta.focus();}})]),
 el('div',{class:'gr-f'},[el('label',{for:'grn',text:'שם הרשימה'}),nm]),el('div',{class:'gr-f'},[el('label',{for:'grt',text:'השמות'}),ta,cnt]),
 el('details',{class:'gr-d'},[el('summary',{id:'grot'}),offBox]),el('details',{class:'gr-d'},[el('summary',{id:'grpt'}),el('div',{class:'gr-pp'},[pa,pb,add]),pl]),del);
/* ---- the stage ---- */
var res=null,sig='',timer=0;
function stage(){clearInterval(timer);var h=here(),s=JSON.stringify([A.c,h,cur().no,A.by,A.v]);if(s!==sig){res=null;sig=s;}ST.textContent='';
 var tabs=el('div',{class:'gr-tb',role:'group','aria-label':'מה עושים'},[['p','לבחור תלמיד'],['g','לחלק לקבוצות']].map(function(x){return el('button',{type:'button','aria-pressed':String(A.tab===x[0]),text:x[1],onclick:function(){A.tab=x[0];save();stage();$('.gr-tb [aria-pressed=true]').focus();}});}));
 ST.append(el('div',{class:'gr-hd'},[tabs,el('div',{class:'tt-r'},[TC.full(R),TC.sndBtn()])]));
 if(!h.length){ST.append(el('div',{class:'gr-e'},[el('strong',{text:all().length?'כולם מסומנים כחסרים':'מתחילים ברשימת שמות'}),el('p',{text:all().length?'מסירים את הסימון ממי שהגיע, והבחירה חוזרת.':'כותבים או מדביקים את השמות ברשימה שליד, שם בכל שורה. הם נשמרים רק בדפדפן הזה.'}),all().length?'':TC.b('להתנסות עם שמות לדוגמה',function(){cur().t='אלון\nברק\nגלי\nדניאל\nהילה\nורד\nזיו\nחן\nטל\nיעל\nכרמל\nליאור';save();fillList();stage();})]));return;}
 A.tab==='p'?pick(h):groups(h);}
/* one name. Nobody comes twice before everybody came once */
function pick(h){var c=cur();c.got=c.got.filter(function(n){return all().indexOf(n)>=0;});var last=c.got[c.got.length-1],big=el('div',{class:'gr-big','aria-live':'polite'}),info=el('p',{class:'gr-i'}),go=TC.b('מי הבא?',next,'y big',{id:'grgo'}),not=TC.b('לא כאן, לבחור אחר',function(){c.off.push(c.got.pop());save();parts();var l=here();if(l.length){pickNow();}else{stage();}}),un=TC.b('לבטל את הבחירה',function(){c.got.pop();save();stage();$('#grgo').focus();}),re=TC.b('סבב חדש',function(){c.got=[];save();stage();$('#grgo').focus();}),done=el('p',{class:'gr-was'});
 function rest(){return h.filter(function(n){return c.got.indexOf(n)<0;});}
 function show(n){big.textContent=n||'?';fit(big);}
 function info_(){var r=rest().length,g=h.length-r;info.textContent=!g?many(h.length)+' מחכים לתור':r?'נבחרו '+g+' מתוך '+h.length:'כל '+h.length+' השמות כבר נבחרו. הבחירה הבאה פותחת סבב חדש.';if(h.length===1)info.textContent='יש רק שם אחד ברשימה';var on=!!c.got.length;not.disabled=un.disabled=re.disabled=!on;done.textContent=c.got.length>1?'כבר נבחרו: '+c.got.slice(0,-1).reverse().join(', '):'';}
 function next(){var r=rest();if(!r.length){c.got=[];r=h.length>1?h.filter(function(n){return n!==last;}):h;}var w=r[TC.rnd(r.length)];c.got.push(w);last=w;save();var k=0,slow=matchMedia('(prefers-reduced-motion:reduce)').matches||h.length<3;if(slow)return end();[go,not,un,re].forEach(function(b){b.disabled=true;});big.removeAttribute('aria-live');big.classList.add('roll');clearInterval(timer);timer=setInterval(function(){show(h[k++%h.length]);TC.tone(520,.05,0,.05);if(k>13){clearInterval(timer);end();}},85);
  function end(){go.disabled=false;big.classList.remove('roll');big.setAttribute('aria-live','polite');show(w);TC.good();info_();go.focus({preventScroll:true});}}
 ST.append(el('div',{class:'gr-p'},[info,big,el('div',{class:'tt-r'},[go,not,un,re]),done]));show(last);info_();}
function pickNow(){stage();$('#grgo').click();}
/* the name as big as the place allows */
function fit(b){var z=Math.min(190,innerHeight*.24);b.style.fontSize=z+'px';var w=b.clientWidth;if(b.scrollWidth>w)b.style.fontSize=Math.max(34,z*w/b.scrollWidth*.97)+'px';}
addEventListener('resize',function(){var b=$('.gr-big');if(b)fit(b);});
function groups(h){var num=el('b',{class:'gr-num','aria-live':'polite'}),what=el('span',{class:'gr-i'}),box=el('div',{class:'gr-g'}),msg=el('p',{class:'gr-m',role:'status'}),r2=el('div',{class:'tt-r'});
 function sizes(){return GR.sizes(h.length,A.by,A.v);}
 function say(){num.textContent=A.v;var s=sizes(),a=s[0],b=s[s.length-1],G=s.length;function big_(n){return n===1?'תלמיד אחד':n+' תלמידים';}what.textContent=many(h.length)+': '+(G===1?'קבוצה אחת של '+big_(a):G+' קבוצות, '+(a===1?'תלמיד אחד בכל קבוצה':a===b?a+' בכל קבוצה':(b===1?'אחד':b)+' או '+a+' בקבוצה'));}
 function step(d){A.v=Math.max(A.by==='n'?1:2,Math.min(A.by==='n'?20:12,A.v+d));save();sig='';res=null;say();draw();}
 function go(){res=GR.split(h,cur().no,sizes());sig=JSON.stringify([A.c,h,cur().no,A.by,A.v]);TC.good();draw();}
 function draw(){box.textContent='';msg.textContent='';msg.className='gr-m';r2.hidden=!res;gb.textContent=res?'לערבב שוב':'לחלק';if(!res)return;box.className='gr-g'+(res.g.length>6?' many':'');var G=res.g.length;box.style.setProperty('--n',G<4?G:G===4?4:G<7?3:G<9?4:G<11?5:G<13?4:5);
  res.g.forEach(function(g,i){box.append(el('section',{'aria-label':'קבוצה '+(i+1)},[el('h3',{text:'קבוצה '+(i+1)}),el('ul',{},g.map(function(n){return el('li',{text:n});}))]));});
  var act=cur().no.filter(function(p){return h.indexOf(p[0])>=0&&h.indexOf(p[1])>=0;}).length;
  if(res.bad.length){msg.className='gr-m bad';msg.textContent=(res.sure?'בחלוקה הזאת אי אפשר להפריד את כל הזוגות. ':'לא מצאנו חלוקה שמפרידה את כולם. ')+'נשארו יחד: '+res.bad.map(function(p){return p.join(' ו-');}).join(', ')+'. '+(sizes().length<h.length?'אפשר לנסות יותר קבוצות, או לוותר על אחד הזוגות.':'');}
  else if(act)msg.textContent=act===1?'הזוג שביקשתם להפריד נמצא בקבוצות שונות.':'כל '+act+' הזוגות שביקשתם להפריד נמצאים בקבוצות שונות.';}
 var gb=TC.b('לחלק',go,'y big',{id:'grsp'});
 r2.append(TC.b('להעתיק',function(){TC.copy(res.g.map(function(g,i){return'קבוצה '+(i+1)+': '+g.join(', ');}).join('\n'),'הקבוצות הועתקו');}),TC.b('להדפיס',function(){window.print();}));
 ST.append(el('div',{class:'gr-q'},[TC.pick('איך מחלקים',[['n','לפי מספר הקבוצות'],['k','לפי כמה בקבוצה']],A.by,function(v){if(v===A.by)return;A.by=v;A.v=v==='n'?4:3;step(0);},false),el('div',{class:'gr-st'},[TC.b('פחות',function(){step(-1);}),num,TC.b('יותר',function(){step(1);})]),gb,r2]),what,msg,box);say();draw();}
fillList();stage();
/* on a phone the list closes when there are names */
var D=$('#grd');if(matchMedia('(max-width:900px)').matches&&all().length)D.open=false;
document.addEventListener('keydown',function(e){if(TC.typing(e))return;if((e.key===' '||e.key==='Enter')&&!(e.target.closest&&e.target.closest('button,a,summary'))){var b=$('#grgo')||$('#grsp');if(b&&!b.disabled){e.preventDefault();b.click();}}});
})();
