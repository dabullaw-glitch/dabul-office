/* bingo for a whole class. No two cards hold the same set of items */
(function(){'use strict';
var W=window.WORDS,AB=Array.from('אבגדהוזחטיכלמנסעפצקרשת');
var BG=window.BG={choose:function(n,k){var r=1;for(var i=0;i<k;i++)r=r*(n-i)/(i+1);return r;},
 /* items: all the texts. k = how many on a card. every item is used about the same number of times */
 make:function(items,k,num,R){var used=items.map(function(){return 0;}),seen={},out=[],t=0;while(out.length<num&&t++<num*400){var o=R.sh(items.map(function(_,i){return i;}));if(t<num*40)o.sort(function(a,b){return used[a]-used[b]||0;});var pick=o.slice(0,k);if(t>num&&R()<.7)pick=R.sh(o).slice(0,k);var key=pick.slice().sort(function(a,b){return a-b;}).join();if(seen[key])continue;seen[key]=1;pick.forEach(function(i){used[i]++;});out.push(R.sh(pick).map(function(i){return items[i];}));}return out;}};
if(!window.PR||!document.getElementById('prs'))return;
var S=PR.S;
function card(v,c,n,x,y,w,h,free,title,no){var hd=w>100?15:11,g=S('g',{});g.append(PR.text(x+w,y+hd*.62,title,{size:PR.fit(title,hd*.6,w-22,800),weight:800,anchor:'start'}),PR.text(x,y+hd*.62,'כרטיס '+no,{size:hd*.28,anchor:'end',fill:'#565E6C'}));y+=hd;h-=hd;var q=w/n,r=h/n,z=1e9,mid=free?(n*n-1)/2:-1,k=0;c.forEach(function(t){z=Math.min(z,PR.fit(t,Math.min(r*.5,q*.5),q*.86,700));});
 for(var i=0;i<n*n;i++){var X=x+w-(i%n+1)*q,Y=y+Math.floor(i/n)*r;g.append(S('rect',{x:X,y:Y,width:q,height:r,fill:'none',stroke:'#14171F','stroke-width':.4}));if(i===mid){var cx=X+q/2,cy=Y+r/2,s=Math.min(q,r)*.3,p='';for(var j=0;j<10;j++){var a=-Math.PI/2+j*Math.PI/5,m=j%2?s*.45:s;p+=(j?'L':'M')+(cx+m*Math.cos(a)).toFixed(2)+' '+(cy+m*Math.sin(a)).toFixed(2);}g.append(S('path',{d:p+'z',fill:'#14171F'}));continue;}
  var t=c[k++];g.append(PR.text(X+q/2,Y+r/2+z*.35,t,{size:z,weight:700,dir:/^[\d]/.test(t)?'ltr':undefined}));}
 g.append(S('rect',{x:x,y:y,width:w,height:h,fill:'none',stroke:'#14171F','stroke-width':1}));v.append(g);}
function cards(l,n,per,free,title){var out=[];for(var i=0;i<l.length;i+=per){var v=S('svg',{viewBox:'0 0 210 297',role:'img','aria-label':'כרטיסי בינגו'});v.append(S('rect',{width:210,height:297,fill:'#fff'}));l.slice(i,i+per).forEach(function(c,j){if(per===1)card(v,c,n,20,30,170,210,free,title,i+1);else if(per===2)card(v,c,n,25,14+j*138,160,125,free,title,i+j+1);else card(v,c,n,j%2?13:109,12+Math.floor(j/2)*138,88,125,free,title,i+j+1);});
   if(per===2)v.append(S('line',{x1:0,y1:145,x2:210,y2:145,stroke:'#9AA3AF','stroke-width':.25,'stroke-dasharray':'2 2'}));if(per===4)v.append(S('line',{x1:0,y1:143.500,x2:210,y2:143.500,stroke:'#9AA3AF','stroke-width':.25,'stroke-dasharray':'2 2'}),S('line',{x1:105,y1:0,x2:105,y2:297,stroke:'#9AA3AF','stroke-width':.25,'stroke-dasharray':'2 2'}));
   v.append(PR.text(per===4?13:per===2?25:20,291,'מרפסת',{size:3.4,weight:700,anchor:'end'}));out.push(v);}return out;}
function caller(list,title,call){var v=PR.sheet({title:'רשימה למקריא, '+title,name:false,sub:'קוראים לפי סדר מקרי ומסמנים מה כבר נקרא. אפשר גם לגזור ולשלוף מכובע',foot:list.length+' פריטים'}),n=list.length,cols=n>60?8:n>36?6:n>16?5:4,rows=Math.ceil(n/cols),w=180/cols,h=Math.min(22,236/rows),z=1e9;list.forEach(function(t){z=Math.min(z,PR.fit(call?call(t):t,Math.min(6.5,h*.42),w*.84,600));});
 list.forEach(function(t,i){var x=195-(i%cols+1)*w,y=38+Math.floor(i/cols)*h,s=call?call(t):t;v.append(S('rect',{x:x,y:y,width:w,height:h,fill:'none',stroke:'#7B8491','stroke-width':.3}),PR.text(x+w/2,y+h/2+z*.35,s,{size:z,weight:600,dir:/^\d/.test(s)?'ltr':undefined}));});return v;}
PR.start({key:'bingo',ctl:[
 {k:'kind',t:'מה יש בכרטיסים',d:'num',v:[['num','מספרים'],['abc','אותיות'],['mul','לוח הכפל'],['words','מילים מוכנות'],['own','מילים שלי']]},
 {k:'max',t:'עד כמה',d:30,v:[[20,'20'],[30,'30'],[50,'50'],[90,'90']],when:function(s){return s.kind==='num';}},
 {k:'theme',t:'נושא',d:'fruit',cls:'sm',v:Object.keys(W).map(function(k){return[k,W[k][0]];}),when:function(s){return s.kind==='words';}},
 {k:'own',t:'המילים, כל אחת בשורה',type:'area',d:'',ph:'dog\ncat\nhouse',max:900,help:'בכל שפה. צריך כמה מילים יותר ממספר המשבצות בכרטיס.',when:function(s){return s.kind==='own';}},
 {k:'n',t:'גודל הכרטיס',d:3,v:[[3,'3 על 3'],[4,'4 על 4'],[5,'5 על 5']]},
 {k:'num',t:'כמה כרטיסים',d:12,v:[[4,'4'],[12,'12'],[24,'24'],[36,'36']]},
 {k:'per',t:'כמה בדף',d:4,v:[[1,'1'],[2,'2'],[4,'4']]}],
 make:function(s,R){var it,title='בינגו',call=null,n=s.n,note='',i,j;
  if(s.kind==='num'){it=[];for(i=1;i<=s.max;i++)it.push(String(i));title='בינגו מספרים';}
  else if(s.kind==='abc'){it=AB.slice();title='בינגו אותיות';}
  else if(s.kind==='mul'){var m={};for(i=2;i<=10;i++)for(j=i;j<=10;j++)(m[i*j]=m[i*j]||[]).push(i+' × '+j);it=Object.keys(m);call=function(t){return m[t][0]+' = '+t;};title='בינגו לוח הכפל';}
  else if(s.kind==='words'){it=W[s.theme].slice(1);title='בינגו: '+W[s.theme][0];}
  else{var seen={};it=s.own.split(/[\n,;]+/).map(function(x){return x.trim().replace(/\s+/g,' ').slice(0,18);}).filter(function(x){return x&&!seen[x]&&(seen[x]=1);}).slice(0,60);if(!it.length){it=W.fruit.slice(1);note='אלה מילים לדוגמה. כותבים למעלה מילים שלכם והדף מתעדכן.';}}
  // a card that fits the number of items: enough for every card to be different
  var fit=function(n){var k=n*n-(n===5?1:0);return it.length>=k&&BG.choose(it.length,k)>=s.num*2;};while(n>3&&!fit(n))n--;
  if(!fit(n))return{pages:[],note:'יש '+it.length+' מילים, וזה לא מספיק ל-'+s.num+' כרטיסים שונים. כדאי להוסיף עוד.'};
  if(n!==s.n)note='יש '+it.length+' פריטים, ולכן הכרטיס הוא '+n+' על '+n+'.';var l=BG.make(it,n*n-(n===5?1:0),s.num,R);PR.data={l:l,it:it,n:n};return{pages:cards(l,n,s.per,n===5,title).concat([caller(it,title,call)]),note:note};}});
})();
