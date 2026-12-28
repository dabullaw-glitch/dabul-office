// Gym area home: a person with a plan sees the next workout, the week and what changes. A new person sees the page as it is
(function(){
'use strict';
var root=$('#gyh'),neu=$('#gynew'),h=el,U=GU;
function draw(){var S=GC.S,p=GC.plan(),has=!!(p||GC.H.length||S.cur);neu.hidden=has;root.hidden=!has;U.backup($('#gybk'),draw);if(!has)return;
 var t=GC.today(),wk=GC.week(t),W=GC.inWeek(wk),goal=S.p?S.p.days:3,out=[h('h1',{text:'האימונים שלי'})];
 if(S.cur){var n=0;S.cur.x.forEach(function(x){x.w.forEach(function(s){if(s.y&&!s.k)n++;});});out.push(h('section',{class:'box gy-open'},[h('div',{},[h('h2',{text:'אימון פתוח: '+S.cur.n}),h('p',{class:'muted',text:(n===1?'סט אחד סומן':n+' סטים סומנו')+'. הכול שמור.'})]),h('a',{class:'btn big',href:BASE+'gym/workout/',text:'להמשיך'})]));}
 var main=h('div',{class:'gy-mainc'}),side=h('aside',{class:'gy-side'});
 if(p&&!S.cur){var d=p.d[S.nx],did=W.filter(function(w){return w.d===t;})[0];
  main.append(h('section',{class:'box gy-nextw'},[h('p',{class:'gy-k',text:did?'האימון של היום נעשה. הבא בתור:':'האימון הבא'}),h('h2',{text:d.n}),h('p',{class:'muted',text:d.ex.length?'בערך '+U.mins(Math.round(GC.estimate(d.ex)/60))+', '+(d.ex.length===1?'תרגיל אחד':d.ex.length+' תרגילים'):'עוד אין תרגילים ביום הזה.'}),
   h('ul',{class:'gy-th'},d.ex.map(function(x){return h('li',{},[h('a',{href:GC.get(x.id).own?BASE+'gym/plan/':U.href(x.id)},[U.pic(x.id),h('span',{text:GC.get(x.id).n})])]);})),
   h('div',{class:'gy-go two'},[h('a',{class:'btn big',href:BASE+'gym/workout/',text:'להתחיל אימון'}),d.ex.length?U.btn('לסמן שנעשה',function(){var r=GC.quick(S.nx);if(U.saved(!!r)){draw();U.dlg({t:'האימון נרשם',body:[h('p',{text:'סומן כבוצע, בלי משקלים.'})],act:[['מצוין',null],['לבטל',function(){GC.S.nx=r.was;GC.delW(r.i);draw();},'line']]});}},'line big'):''])]));
  var ch=d.ex.map(function(x){return[GC.get(x.id),GC.target(x,0)];}).filter(function(q){return['up','down','back','hard'].indexOf(q[1].kind)>=0;});
  if(ch.length)main.append(h('section',{class:'box'},[h('h2',{text:'מה משתנה באימון הבא'}),h('ul',{class:'gy-next'},ch.slice(0,4).map(function(q){return h('li',{},[h('b',{text:q[0].n}),h('small',{class:'k-'+q[1].kind,text:q[1].why.replace('היום מוסיפים','מוסיפים').replace('היום פחות','פחות')})]);}))]));}
 else if(!p)main.append(h('section',{class:'box'},[h('h2',{text:'עוד אין תוכנית'}),h('p',{class:'muted',text:'כמה שאלות, ומקבלים תוכנית שמתאימה לך.'}),h('div',{class:'btns',style:'margin-top:16px'},[h('a',{class:'btn',href:BASE+'gym/plan/',text:'להתאים לי תוכנית'})])]));
 var due=GC.testDue();if(due&&(!due.first||GC.H.length>=1))main.append(h('section',{class:'box gy-due'},[h('div',{},[h('h2',{text:due.first?'מבדק ראשון':'הגיע הזמן למבדק'}),h('p',{class:'muted',text:due.first?'כמה מדידות קצרות עכשיו, ובעוד שישה שבועות משווים.':'עברו '+due.days+' ימים מהמבדק הקודם. משווים ורואים מה השתנה.'})]),h('div',{class:'btns'},[h('a',{class:'btn line',href:BASE+'gym/progress/#test',text:'למבדק'}),U.tb('בעוד שבוע',function(){S.snooze=GC.addDays(t,7);GC.save();draw();T('נזכיר בעוד שבוע, כאן בדף');})])]));
 var on={};W.forEach(function(w){on[w.d]=1;});var cnt=Object.keys(on).length;
 side.append(h('section',{class:'box'},[h('h2',{text:'השבוע'}),h('ol',{class:'gy-week'},[0,1,2,3,4,5,6].map(function(i){var k=GC.addDays(wk,i);return h('li',{class:(on[k]?'y':'')+(k===t?' t':''),'aria-label':U.date(k,'full')+(on[k]?', היה אימון':'')},[h('span',{'aria-hidden':'true',text:'אבגדהוש'[i]}),h('i',{'aria-hidden':'true',text:String(+k.slice(8))})]);})),h('p',{class:'muted small',text:(cnt===0?'עוד לא היה אימון השבוע.':cnt===1?'יום אימון אחד':cnt+' ימי אימון')+(cnt?' מתוך '+goal+' שתכננת.':' תכננת '+goal+'.')})]));
 if(W.length)side.append(h('section',{class:'box'},[h('h2',{text:'סטים לשריר השבוע'}),U.bars(GC.muscles(W)),h('a',{class:'gy-tb',href:BASE+'gym/progress/#week',text:'שבועות קודמים'})]));
 if(GC.H.length)main.append(h('section',{class:'box'},[h('h2',{text:'אימונים אחרונים'}),h('ul',{class:'gy-last'},GC.H.slice(0,4).map(function(w){return h('li',{},[h('a',{href:BASE+'gym/history/#'+w.i},[h('b',{text:w.n}),h('span',{text:U.date(w.d)+(w.q?', סומן כבוצע':', '+U.mins(w.l)+', '+GC.countSets(w)+' סטים')})])]);})),h('a',{class:'gy-tb',href:BASE+'gym/history/',text:'לכל ההיסטוריה'})]));
 out.push(h('div',{class:'gy-two'},[main,side]));root.replaceChildren.apply(root,out);}
U.watch(draw);draw();
})();
