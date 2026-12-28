/* pages of sums. Every answer is computed from the same numbers that are printed */
(function(){'use strict';
var MT=window.MT={
 /* list of exercises {a,op,b,r}. op: + - x : */
 make:function(s,R){var out=[],pool=[],a,b,ops=s.op==='pm'?['+','-']:s.op==='md'?['x',':']:[s.op];
  ops.forEach(function(op){var p=[];if(op==='+'||op==='-'){var m=s.max;if(m<=20){for(a=0;a<=m;a++)for(b=0;b<=m;b++){if(op==='+'&&a+b<=m&&a+b>1)p.push([a,b]);if(op==='-'&&b<=a&&a>1)p.push([a,b]);}
     p=p.filter(function(x){return(x[0]&&x[1])||R()<.12;});}
    else for(var k=0;k<4000;k++){a=R.i(m+1);b=R.i(m+1);if(op==='+'){if(a+b>m){a=m-a;b=m-b;}if(a<2||b<2||a+b<m*.12)continue;}else{if(b>a){var t=a;a=b;b=t;}if(b<2||a-b<1)continue;}p.push([a,b]);}
    if(s.easy&&m>10)p=p.filter(function(x){var u=x[0],v=x[1];while(u||v){if(op==='+'?u%10+v%10>9:u%10<v%10)return false;u=Math.floor(u/10);v=Math.floor(v/10);}return true;});
    p=p.map(function(x){return{a:x[0],b:x[1],op:op,r:op==='+'?x[0]+x[1]:x[0]-x[1]};});}
   else{var A=s.tab?[s.tab]:null,top=s.tab?10:s.top;for(a=1;a<=top;a++)for(b=1;b<=10;b++){if(A&&a!==s.tab)continue;if(!A&&(a===1||b===1)&&R()>.25)continue;if(op==='x'){p.push({a:a,b:b,op:'x',r:a*b});if(A&&a!==b)p.push({a:b,b:a,op:'x',r:a*b});}else p.push({a:a*b,b:a,op:':',r:b});}}
   var seen={};p=R.sh(p).filter(function(x){var k=x.a+x.op+x.b;return seen[k]?false:(seen[k]=1);});pool.push(p);});
  for(var i=0;out.length<s.num&&i<5000;i++){var l=pool[i%pool.length],z=l[Math.floor(i/pool.length)%l.length];if(z)out.push(z);}return R.sh(out);},
 ok:function(e){return e.op==='+'?e.a+e.b===e.r:e.op==='-'?e.a-e.b===e.r:e.op==='x'?e.a*e.b===e.r:e.b*e.r===e.a;}
};
if(!window.PR||!document.getElementById('prs'))return;
var S=PR.S,SG={'+':'+','-':'−','x':'×',':':':'},NM={'+':'חיבור','-':'חיסור',pm:'חיבור וחיסור',x:'לוח הכפל',':':'חילוק',md:'כפל וחילוק'};
function sheet(l,s,ans,hide){var pm=s.op==='+'||s.op==='-'||s.op==='pm',v=PR.sheet({title:NM[s.op]+(pm?' עד '+s.max:s.tab?', המספר '+s.tab:'')+(ans?', תשובות':''),name:!ans,sub:ans?'':s.form==='col'&&pm?'פותרים במאונך':s.form==='gap'?'משלימים את המספר החסר':'פותרים וכותבים את התשובה',foot:ans?'דף תשובות':'דף חשבון'});
 var col=s.form==='col'&&pm,n=l.length,big=pm&&s.max>=1000,cols=col?(n>20?5:n>12?4:3):n>30?(big?2:4):n>20?(big?2:3):2;var rows=Math.ceil(n/cols),y0=44,H=236,lh=Math.min(col?46:23,H/rows),cw=180/cols,z=col?Math.min(8,lh*.24,cw*.2):Math.min(7.4,lh*.52,cw*(big?.1:.125));
 l.forEach(function(e,i){var c=i%cols,r=Math.floor(i/cols),xR=195-c*cw,cx=xR-cw/2,y=y0+r*lh;
  if(col){var x=cx+z*1.3,o={size:z,weight:500,anchor:'end',dir:'ltr'};v.append(PR.text(x,y+z,e.a,o),PR.text(x,y+z*2.25,e.b,o),PR.text(x-z*(String(Math.max(e.a,e.b)).length*.6+1),y+z*2.25,SG[e.op],{size:z,weight:500,dir:'ltr'}),PR.line(x-z*(String(Math.max(e.a,e.b)).length*.6+1.7),y+z*2.7,x+z*.4,y+z*2.7,.45));if(ans)v.append(PR.text(x,y+z*3.8,e.r,{size:z,weight:800,anchor:'end',dir:'ltr'}));return;}
  // left to right: a op b = r, each in its own place
  var d=z*.58,w=function(t){return Math.max(1,String(t).length)*d;},gp=z*.42,bl=Math.max(w(big?1000:100),z*1.8),gap=s.form==='gap'?hide[i]:2,parts=[e.a,e.b,e.r],W=function(k){return k===gap?bl:w(parts[k]);},x0=0,yy=y+lh*.62;
  // the equals signs of a column stand one under the other
  x0=cx+cw*.06-(W(0)+d+W(1)+3*gp);
  [0,'o',1,'=',2].forEach(function(k){if(k==='o'||k==='='){v.append(PR.text(x0+d/2,yy,k==='='?'=':SG[e.op],{size:z,weight:500,dir:'ltr'}));x0+=d+gp;return;}
   if(k===gap){v.append(PR.line(x0,yy+z*.14,x0+bl,yy+z*.14,.35));if(ans)v.append(PR.text(x0+bl/2,yy,parts[k],{size:z,weight:800,dir:'ltr'}));x0+=bl+gp;}
   else{v.append(PR.text(x0+W(k)/2,yy,parts[k],{size:z,weight:500,dir:'ltr'}));x0+=W(k)+gp;}});});
 return v;}
var isPM=function(s){return s.op==='+'||s.op==='-'||s.op==='pm';};
PR.start({key:'math',ctl:[
 {k:'op',t:'מה מתרגלים',d:'+',v:[['+','חיבור'],['-','חיסור'],['pm','חיבור וחיסור'],['x','לוח הכפל'],[':','חילוק'],['md','כפל וחילוק']]},
 {k:'max',t:'עד כמה',d:20,v:[[10,'10'],[20,'20'],[100,'100'],[1000,'1000']],when:isPM},
 {k:'easy',t:'מעבר עשרת',d:0,v:[[0,'גם עם'],[1,'רק בלי']],when:function(s){return isPM(s)&&s.max>10;}},
 {k:'tab',t:'איזה מספר',d:0,cls:'sm',v:[[0,'מעורב']].concat([2,3,4,5,6,7,8,9,10].map(function(n){return[n,String(n)];})),when:function(s){return!isPM(s);}},
 {k:'top',t:'עד איזה כפולה',d:10,v:[[5,'עד 5'],[10,'עד 10']],when:function(s){return!isPM(s)&&!s.tab;}},
 {k:'form',t:'איך זה כתוב',d:'row',v:[['row','בשורה'],['col','במאונך'],['gap','מספר חסר']],when:isPM},
 {k:'num',t:'כמה תרגילים',d:20,v:[[12,'12'],[20,'20'],[30,'30'],[40,'40']]},
 {k:'ans',t:'דף תשובות',d:1,v:[[1,'כן'],[0,'לא']]}],
 make:function(s,R){var q=Object.assign({},s);if(!isPM(s)&&q.form!=='row')q.form='row';if(s.tab)q.top=10;if(q.form==='col'&&q.num>30)q.num=30;var l=MT.make(q,R),h=l.map(function(){return R.i(2);});PR.data=l;var p=[sheet(l,q,false,h)];if(s.ans)p.push(sheet(l,q,true,h));return{pages:p,note:s.form==='col'&&isPM(s)&&s.num>30?'במאונך נכנסים עד 30 תרגילים בדף.':''};}});
})();
