// Gym area: shared pieces of the screens (dialogs, big plus and minus, exercise picker, line chart, sound)
window.GU=(function(){
'use strict';
var EQ={bb:'מוט ומשקולות',db:'משקולות יד',mach:'מכונה',cable:'כבלים',bw:'משקל גוף',bar:'מתח',st:'מקבילים'},NS='http://www.w3.org/2000/svg';
var MO=['ינואר','פברואר','מרץ','אפריל','מאי','יוני','יולי','אוגוסט','ספטמבר','אוקטובר','נובמבר','דצמבר'],WD=['ראשון','שני','שלישי','רביעי','חמישי','שישי','שבת'];
function svg(t,a,k){var n=document.createElementNS(NS,t);for(var p in a||{})n.setAttribute(p,a[p]);(k||[]).forEach(function(c){n.append(c);});return n;}
function btn(t,on,c,a){return el('button',Object.assign({type:'button',class:'btn '+(c||''),text:t,onclick:on},a||{}));}
function txtb(t,on,a){return el('button',Object.assign({type:'button',class:'gy-tb',text:t,onclick:on},a||{}));}
function href(id){return BASE+'gym/exercises/'+id+'/';}
/** picture of an exercise. own exercises have none, so they get a quiet plate with their name */
function pic(id,c,big){var e=GC.get(id);if(e.own)return el('span',{class:'gy-np '+(c||''),'aria-hidden':'true',text:e.n.slice(0,1)});return el('img',{src:BASE+'img/gym_x_'+id+'.jpg',alt:big?e.n:'',class:c||'',decoding:'async',loading:big?'eager':'lazy'});}
function date(k,s){var d=new Date(GC.dms(k)),t=GC.today();if(s!=='full'){if(k===t)return'היום';if(k===GC.addDays(t,-1))return'אתמול';}var y=d.getUTCFullYear()===+t.slice(0,4)?'':' '+d.getUTCFullYear();return(s==='short'?'':'יום '+WD[d.getUTCDay()]+', ')+d.getUTCDate()+' ב'+MO[d.getUTCMonth()]+y;}
function mins(m){return m===60?'שעה':m>=60?Math.floor(m/60)+':'+('0'+m%60).slice(-2)+' שעות':m===1?'דקה':m+' דקות';}
function rest(s){return s%60?GC.clock(s)+' דק\'':s===60?'דקה':s===120?'2 דק\'':s/60+' דק\'';}
function range(x){var e=GC.get(x.id);return(x.s===1?'סט אחד':x.s+' סטים')+' של '+x.lo+' עד '+x.hi+(e.t==='sec'?' שניות':' חזרות')+(e.side?' לכל צד':'');}
function setT(e,s){var w=GC.fmt(s.w);if(e.t==='sec')return(s.w?w+' ק"ג, ':'')+s.r+' שנ\'';if(!GC.loaded(e)&&!s.w)return s.r+' חזרות';return w+' ק"ג × '+s.r;}
/** list of sets in short, "60 ק"ג × 8, 8, 7" */
function setsT(e,l){if(!l.length)return'';var g=[];l.forEach(function(s){var q=g[g.length-1];if(q&&q.w===s.w)q.r.push(s.r);else g.push({w:s.w,r:[s.r]});});return g.map(function(q){return(q.w||GC.loaded(e)?GC.fmt(q.w)+' ק"ג × ':'')+q.r.join(', ');}).join(' · ')+(e.t==='sec'?' שניות':GC.loaded(e)?'':' חזרות');}
var KG='ק"ג';
/* ---------- dialog ---------- */
function dlg(o){var d=el('dialog',{class:'gy-dlg'+(o.wide?' wide':''),'aria-label':o.t}),b=el('div',{class:'gy-db'}),foot=el('div',{class:'gy-df'});
 function close(){d.close();}
 d.append(el('div',{class:'gy-dh'},[el('h2',{text:o.t,tabindex:'-1'}),el('button',{type:'button',class:'ib','aria-label':'לסגור',onclick:close},[x()])]),b);
 (o.body||[]).forEach(function(n){b.append(n);});if(o.act){o.act.forEach(function(a){foot.append(btn(a[0],function(){if(a[1]&&a[1](close)===false)return;close();},a[2]||''));});d.append(foot);}
 d.addEventListener('close',function(){d.remove();if(o.end)o.end();});d.addEventListener('click',function(e){if(e.target===d)close();});document.body.append(d);d.showModal();var f=d.querySelector('[data-f]');if(f)f.focus();else d.querySelector('.gy-dh h2').focus();return{d:d,b:b,close:close};}
function x(){return svg('svg',{width:22,height:22,viewBox:'0 0 24 24',fill:'none',stroke:'currentColor','stroke-width':1.7,'stroke-linecap':'round','aria-hidden':'true'},[svg('path',{d:'M6 6l12 12M18 6L6 18'})]);}
function ask(t,p,yes,on,o){o=o||{};return dlg({t:t,body:p?[el('p',{text:p})]:[],act:[[yes,on,o.kind||''],[o.no||'לא עכשיו',o.onno||null,'line']]});}
/* ---------- big plus and minus ---------- */
function sign(p){return svg('svg',{width:26,height:26,viewBox:'0 0 24 24',fill:'none',stroke:'currentColor','stroke-width':2.2,'stroke-linecap':'round','aria-hidden':'true'},[svg('path',{d:p?'M12 5v14M5 12h14':'M5 12h14'})]);}
/** o: l label, u unit, v value, st step, min, max, on(value), c class */
function step(o){var v=o.v,i=el('input',{type:'text',inputmode:o.st%1?'decimal':'numeric',value:GC.fmt(v),'aria-label':o.l+(o.u?', '+o.u:''),autocomplete:'off',maxlength:'7'});
 function put(n,q){n=GC.num(n,o.min===undefined?0:o.min,o.max||2000,v);if(n!==v){v=n;o.on(v);}if(!q)i.value=GC.fmt(v);}
 function move(s){var g=Math.round((v+s*o.st)*100)/100;put(g);}
 function b(s){var t,r,n=el('button',{type:'button','aria-label':(s>0?'יותר ':'פחות ')+o.l},[sign(s>0)]);
  function stop(){clearTimeout(t);clearInterval(r);}
  n.addEventListener('click',function(){if(n.dataset.h){delete n.dataset.h;return;}move(s);});
  n.addEventListener('pointerdown',function(){stop();t=setTimeout(function(){n.dataset.h=1;r=setInterval(function(){move(s);},110);},450);});['pointerup','pointerleave','pointercancel'].forEach(function(e){n.addEventListener(e,function(){stop();if(e!=='pointerup')delete n.dataset.h;});});n.addEventListener('contextmenu',function(e){e.preventDefault();});return n;}
 i.addEventListener('focus',function(){i.select();});i.addEventListener('input',function(){if(/^\d+([.,]\d+)?$/.test(i.value))put(i.value,true);});i.addEventListener('blur',function(){i.value=GC.fmt(v);});i.addEventListener('keydown',function(e){if(e.key==='ArrowUp'){e.preventDefault();move(1);}else if(e.key==='ArrowDown'){e.preventDefault();move(-1);}});
 var n=el('div',{class:'gy-st '+(o.c||''),role:'group','aria-label':o.l},[el('span',{class:'gy-sl',text:o.l+(o.u?' ('+o.u+')':'')}),el('div',{class:'gy-sr'},[b(1),i,b(-1)])]);n.set=function(q){v=q;i.value=GC.fmt(v);};return n;}
/* ---------- choice of one ---------- */
function pickOne(l,cur,on,label){var g=el('div',{class:'chips',role:'group','aria-label':label||''});l.forEach(function(q){g.append(el('button',{type:'button',class:'chip',text:q[1],'aria-pressed':String(q[0]===cur),onclick:function(){$$('.chip',g).forEach(function(c){c.setAttribute('aria-pressed','false');});this.setAttribute('aria-pressed','true');on(q[0]);}}));});return g;}
function check(t,v,on,sub){var i=el('input',{type:'checkbox'});i.checked=!!v;i.addEventListener('change',function(){on(i.checked?1:0);});return el('label',{class:'gy-ck'},[i,el('span',{},[el('b',{text:t})].concat(sub?[el('small',{text:sub})]:[]))]);}
/* ---------- exercise picker ---------- */
function row(e,on,sub){return el('button',{type:'button',class:'gy-pk',onclick:on},[pic(e.id),el('span',{},[el('b',{text:e.n}),el('small',{text:sub||GC.MUS[e.m]+', '+(EQ[e.e]||'')})])]);}
/** o: t title, first [ids] suggested, not [ids], on(id) */
function picker(o){var p=GC.S.p||GC.P0,q='',m='',D,list=el('div',{class:'gy-pl'}),inp=el('input',{type:'search',class:'in',placeholder:'חיפוש תרגיל','aria-label':'חיפוש תרגיל'}),mine=el('div');
 function draw(){list.replaceChildren();var l=(q||m||!o.first?GC.all():o.first.map(GC.get)).filter(function(e){return(o.not||[]).indexOf(e.id)<0&&(!m||e.m===m)&&(!q||(e.n+' '+e.a+' '+GC.MUS[e.m]).toLowerCase().indexOf(q)>=0);});
  if(!o.first||q||m)l.sort(function(a,b){return(GC.can(b,p)||!!b.own)-(GC.can(a,p)||!!a.own);});
  l.forEach(function(e){var s=[GC.MUS[e.m],EQ[e.e]];if(!e.own&&!GC.can(e,p))s.push('לא בציוד שסימנת');if(!GC.safe(e,p))s.push('אזור שסימנת לזהירות');list.append(row(e,function(){D.close();o.on(e.id);},s.join(', ')));});
  if(!l.length)list.append(el('p',{class:'muted',text:'לא נמצא תרגיל. אפשר ליצור אחד משלך.'}));}
 inp.addEventListener('input',function(){q=inp.value.trim().toLowerCase();draw();});
 var sel=el('select',{class:'in','aria-label':'שריר'},[el('option',{value:'',text:o.first?'מתאימים':'כל השרירים'})].concat(Object.keys(GC.MUS).map(function(k){return el('option',{value:k,text:GC.MUS[k]});})));sel.addEventListener('change',function(){m=sel.value;draw();});
 D=dlg({t:o.t,wide:1,body:[el('div',{class:'gy-pf'},[inp,sel]),list,el('div',{class:'gy-pn'},[txtb('ליצור תרגיל משלי',function(){D.close();ownForm(o.on);})])]});draw();return D;}
function ownForm(on,ed){var o=ed?Object.assign({},ed):{id:'o'+GC.uid().slice(-9),n:'',m:'chest',e:'bw',u:'rep'},er=el('p',{class:'gy-er',role:'alert'}),n=el('input',{class:'in',id:'gyon',maxlength:'50',value:o.n,'data-f':''});
 function s(l,k,opts){var id='gyo'+k,z=el('select',{class:'in',id:id},opts.map(function(q){var p=el('option',{value:q[0],text:q[1]});if(o[k]===q[0])p.selected=true;return p;}));z.addEventListener('change',function(){o[k]=z.value;});return el('div',{class:'gy-fl'},[el('label',{for:id,text:l}),z]);}
 dlg({t:ed?'עריכת תרגיל':'תרגיל משלי',body:[el('div',{class:'gy-fl'},[el('label',{for:'gyon',text:'שם התרגיל'}),n]),s('השריר העיקרי','m',Object.keys(GC.MUS).map(function(k){return[k,GC.MUS[k]];})),s('ציוד','e',['bw','db','bb','mach','cable'].map(function(k){return[k,EQ[k]];})),s('איך מודדים','u',[['rep','חזרות'],['sec','שניות']]),er],act:[['לשמור',function(){o.n=n.value.trim();if(!o.n){er.textContent='צריך לתת שם לתרגיל.';n.focus();return false;}var S=GC.S,i=S.own.findIndex(function(q){return q.id===o.id;});if(i<0){if(S.own.length>=60){er.textContent='אפשר לשמור עד 60 תרגילים.';return false;}S.own.push(o);}else S.own[i]=o;GC.save();on(o.id);}]]});}
/* ---------- line chart of one thing over time ---------- */
/** pts [{d,v,t}] oldest first. o: u unit, name, lower (smaller is better, only for the words) */
function chart(pts,o){var W=720,HH=300,L=52,R=18,T0=22,B=34,box=el('div',{class:'gy-ch'}),tip=el('div',{class:'gy-ctip',hidden:''});if(!pts.length)return box;
 var vs=pts.map(function(p){return p.v;}),lo=Math.min.apply(0,vs),hi=Math.max.apply(0,vs),sp=hi-lo||Math.max(1,hi*.1),raw=sp/3,mag=Math.pow(10,Math.floor(Math.log10(raw))),nice=[1,2,2.5,5,10].map(function(q){return q*mag;}).filter(function(q){return q>=raw;})[0];lo=Math.max(0,Math.floor((lo-sp*.15)/nice)*nice);hi=Math.ceil((hi+sp*.1)/nice)*nice;if(hi===lo)hi=lo+nice;
 var a=GC.dms(pts[0].d),z=GC.dms(pts[pts.length-1].d),X=function(p,i){return z===a?(W-R+L)/2:L+(GC.dms(p.d)-a)/(z-a)*(W-L-R-8)+4;},Y=function(v){return T0+(hi-v)/(hi-lo)*(HH-T0-B);};
 var s=svg('svg',{viewBox:'0 0 '+W+' '+HH,role:'img','aria-label':o.name+': '+pts.length+' מדידות, מ-'+GC.fmt(pts[0].v)+' עד '+GC.fmt(pts[pts.length-1].v)+' '+o.u});
 for(var g=lo;g<=hi+1e-9;g+=nice){s.append(svg('line',{x1:L,x2:W-R,y1:Y(g),y2:Y(g),class:'gd'}));var tx=svg('text',{x:L-8,y:Y(g)+5,'text-anchor':'end'});tx.textContent=GC.big(g)===String(g)||g>=1000?GC.big(g):GC.fmt(g);s.append(tx);}
 [0,pts.length>2?Math.floor(pts.length/2):-1,pts.length-1].filter(function(i,j,q){return i>=0&&q.indexOf(i)===j;}).forEach(function(i){var t=svg('text',{x:X(pts[i]),y:HH-8,'text-anchor':z===a?'middle':i===0?'start':i===pts.length-1?'end':'middle'});var p=pts[i].d.split('-');t.textContent=+p[2]+'.'+ +p[1];s.append(t);});
 if(pts.length>1)s.append(svg('polyline',{class:'ln',points:pts.map(function(p){return X(p).toFixed(1)+','+Y(p.v).toFixed(1);}).join(' ')}));
 var dots=pts.map(function(p,i){var c=svg('circle',{cx:X(p),cy:Y(p.v),r:pts.length>40?3:5,class:'dt'});s.append(c);return c;});
 var last=pts[pts.length-1],lt=svg('text',{x:Math.min(W-R,X(last)+4),y:Math.max(15,Y(last.v)-12),'text-anchor':'end',class:'lb'});lt.textContent=GC.fmt(Math.round(last.v*10)/10);s.append(lt);
 function show(cx){var r=s.getBoundingClientRect(),q=(cx-r.left)/r.width*W,b=0;pts.forEach(function(p,i){if(Math.abs(X(p)-q)<Math.abs(X(pts[b])-q))b=i;});dots.forEach(function(c,i){c.classList.toggle('on',i===b);});tip.hidden=false;tip.replaceChildren(el('b',{text:GC.fmt(Math.round(pts[b].v*10)/10)+' '+o.u}),el('span',{text:date(pts[b].d,'short')+(pts[b].t?', '+pts[b].t:'')}));var px=X(pts[b])/W*r.width,half=tip.offsetWidth/2;tip.style.left=Math.max(4,Math.min(r.width-half*2-4,px-half))+'px';tip.style.top=Math.max(0,Y(pts[b].v)/HH*r.height-tip.offsetHeight-14)+'px';}
 function hide(){tip.hidden=true;dots.forEach(function(c){c.classList.remove('on');});}
 s.addEventListener('pointermove',function(e){show(e.clientX);});s.addEventListener('pointerdown',function(e){show(e.clientX);});s.addEventListener('pointerleave',function(e){if(e.pointerType==='mouse')hide();});
 box.append(s,tip);return box;}
/** the same numbers as a table */
function table(cap,head,rows){return el('div',{class:'gy-tw',tabindex:'0',role:'region','aria-label':cap},[el('table',{class:'gy-ta'},[el('caption',{class:'sr',text:cap}),el('thead',{},[el('tr',{},head.map(function(h){return el('th',{scope:'col',text:h});}))]),el('tbody',{},rows.map(function(r){return el('tr',{},r.map(function(c,i){return el(i?'td':'th',i?{text:c}:{scope:'row',text:c});}));}))])]);}
/** muscle bars, one colour, number at the end */
function bars(m){var k=Object.keys(GC.MUS).filter(function(q){return m[q]>0;}).sort(function(a,b){return m[b]-m[a];}),mx=Math.max.apply(0,k.map(function(q){return m[q];}).concat([1]));return el('ul',{class:'gy-bars'},k.map(function(q){var i=el('i');i.style.width=(m[q]/mx*100).toFixed(1)+'%';return el('li',{},[el('span',{text:GC.MUS[q]}),el('span',{class:'t','aria-hidden':'true'},[i]),el('b',{text:GC.fmt(m[q])})]);}));}
/* ---------- sound ---------- */
var ac=null,plan=[];
function audio(){if(!GC.S.set.snd)return null;try{ac=ac||new(window.AudioContext||window.webkitAudioContext)();if(ac.state==='suspended')ac.resume();}catch(e){ac=null;}return ac;}
function tone(at,f,d){var o=ac.createOscillator(),g=ac.createGain();o.type='sine';o.frequency.value=f;g.gain.setValueAtTime(0,at);g.gain.linearRampToValueAtTime(.32,at+.015);g.gain.exponentialRampToValueAtTime(.001,at+d);o.connect(g);g.connect(ac.destination);o.start(at);o.stop(at+d+.05);return o;}
function bell(at){[[0,784],[.2,988],[.4,1319]].forEach(function(q){plan.push(tone(at+q[0],q[1],.38));});}
/** the end sound is written into the sound clock in advance, so a slow or sleeping page timer cannot delay it */
function ringIn(sec){quiet();if(!audio())return;bell(ac.currentTime+Math.max(0,sec));if(sec>4)[3,2,1].forEach(function(q){plan.push(tone(ac.currentTime+sec-q,523,.09));});}
function quiet(){plan.forEach(function(o){try{o.stop();}catch(e){}});plan=[];}
function ringNow(){quiet();if(audio())bell(ac.currentTime+.02);}
function buzz(p){if(GC.S.set.vib&&navigator.vibrate)try{navigator.vibrate(p);}catch(e){}}
/* ---------- a newer save came from another tab or from the account ---------- */
function watch(draw){function look(){if(GC.newer()){GC.load();draw();}}window.addEventListener('storage',function(e){if(!e.key||e.key.indexOf('mrp.gym')===0)look();});document.addEventListener('visibilitychange',function(){if(!document.hidden)look();});window.addEventListener('pageshow',function(e){if(e.persisted)look();});}
function full(){T('הזיכרון בדפדפן מלא, השמירה נכשלה. כדאי להוריד גיבוי.');}
function saved(ok,t){if(!ok)full();else if(t)T(t);return ok;}
function download(name,text){var u=URL.createObjectURL(new Blob([text],{type:'application/json'})),a=el('a',{href:u,download:name});document.body.append(a);a.click();a.remove();setTimeout(function(){URL.revokeObjectURL(u);},4000);}
/** backup box, on the home and on the plan pages */
function backup(box,draw){if(!box)return;var f=el('input',{type:'file',accept:'.json,application/json',class:'sr',id:'gyfile',tabindex:'-1','aria-label':'קובץ גיבוי'});
 f.addEventListener('change',function(){var x=f.files[0];if(!x)return;if(x.size>8e6){T('הקובץ גדול מדי');return;}x.text().then(function(t){f.value='';var b=GC.read(t);if(b.err){dlg({t:'לא הצלחנו לשחזר',body:[el('p',{text:b.err})],act:[['הבנתי',null,'line']]});return;}
  ask('לשחזר את הגיבוי?','בקובץ'+(b.made?' מ-'+date(b.made,'short'):'')+' יש '+(b.h.length===1?'אימון אחד':b.h.length+' אימונים')+' ו-'+(b.s.plans.length===1?'תוכנית אחת':b.s.plans.length+' תוכניות')+'. הם יחליפו את מה ששמור עכשיו בדפדפן הזה'+(GC.H.length?' ('+GC.H.length+' אימונים)':'')+'.','לשחזר',function(){if(saved(GC.restore(b),'הגיבוי שוחזר'))draw();});});});
 box.replaceChildren(btn('להוריד גיבוי',function(){download('gym-backup-'+GC.today()+'.json',GC.dump());},'line'),btn('לשחזר מקובץ',function(){f.click();},'line'),txtb('למחוק הכול',function(){ask('למחוק את כל נתוני האימונים?','התוכניות, האימונים, המבדקים והמדידות יימחקו מהדפדפן הזה. אי אפשר לבטל, אלא אם הורדת גיבוי.','למחוק הכול',function(){if(saved(GC.wipe(),'הכול נמחק'))draw();},{kind:'ink'});}),f);}
return{EQ:EQ,KG:KG,svg:svg,btn:btn,tb:txtb,href:href,pic:pic,date:date,mins:mins,rest:rest,range:range,setT:setT,setsT:setsT,dlg:dlg,ask:ask,step:step,one:pickOne,check:check,row:row,picker:picker,ownForm:ownForm,chart:chart,table:table,bars:bars,audio:audio,ringIn:ringIn,ringNow:ringNow,quiet:quiet,buzz:buzz,watch:watch,saved:saved,backup:backup,WD:WD,MO:MO,x:x};
})();
