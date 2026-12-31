/* one page that mixes subjects, with a page of answers. The sums, mazes and word searches come from print-math.js (MT), print-maze.js (MZ) and print-wordsearch.js (PRW): they are loaded before print-core.js, so their own workshops do not start here */
(function(){'use strict';
/* words of the teacher stay in this browser: a key with "_" is never copied to an account */
var st0=window.store;window.store={get:function(k,d){return st0.get(k==='print.sheet'?'_tc.sheet':k,d);},set:function(k,v){return st0.set(k==='print.sheet'?'_tc.sheet':k,v);}};
var S=PR.S,W=window.WORDS,RID=DATA.riddles,SUB=[['math','חשבון'],['words','מילים'],['maze','מבוך'],['search','תפזורת'],['riddle','חידה']];
var LV={1:{n:'כיתה א',m:{op:'pm',max:10},mz:8,ws:[8,1,5],len:[3,4],r:0},2:{n:'כיתה ב',m:{op:'pm',max:100,easy:1},mz:10,ws:[8,1,6],len:[3,5],r:0},3:{n:'כיתה ג',m:{op:'md'},mz:13,ws:[10,2,6],len:[4,6],r:1},4:{n:'כיתה ד',m:{op:'md'},mz:15,ws:[10,2,8],len:[4,7],r:1},5:{n:'כיתות ה ו-ו',m:{op:'mix'},mz:19,ws:[12,3,9],len:[5,9],r:2}};
var on=st0.get('_tc.sheetsub',null);if(!Array.isArray(on)||!on.length||!on.every(function(k){return SUB.some(function(s){return s[0]===k;});}))on=['math','search','riddle'];
var q=(new URLSearchParams(location.search).get('s')||'').split(',').filter(function(k){return SUB.some(function(s){return s[0]===k;});});if(q.length)on=q;
var SG={'+':'+','-':'−','x':'×',':':':'},LINE='#8A92A0';
/* never by chance when the letters are mixed */
var BAD=/זונ|זין|כוס|תחת|מת|מוות|הרג|חרא|מניאק|מפגר|סקס|נאצי|טמטום|שרמ/;
function sums(L,s,n,R){var o=Object.assign({easy:0,tab:0,top:10,max:100},L.m);if(s.op!=='auto'){o.op=s.op;if(!L.m.max)o.max=s.level==='4'||s.level===4?1000:100;if(L.m.op==='mix')o.max=1000;}if(s.max)o.max=s.max;if(s.max&&s.max!==L.m.max)o.easy=0;
 if(o.op==='mix'){var a=MT.make({op:'pm',max:o.max===100&&!s.max?1000:o.max,easy:0,num:Math.ceil(n/2)},R),b=MT.make({op:'md',tab:0,top:10,num:Math.floor(n/2)},R);return R.sh(a.concat(b));}o.num=n;return MT.make(o,R);}
function mixed(w,R){var a=Array.from(w),b='',i=0;do{b=R.sh(a).join('');i++;}while(i<60&&(b===w||BAD.test(b)||BAD.test(a.slice().reverse().join(''))&&i<2));return b===w?null:Array.from(b);}
function words(s){if(s.theme!=='own')return W[s.theme].slice(1);var seen={},l=s.own.split(/[\n,;]+/).map(function(x){return x.trim().replace(/\s+/g,' ').slice(0,18);}).filter(function(x){var c=PRW.clean(x);if(c.length<2||seen[c])return false;return seen[c]=1;});return l.slice(0,30);}
/* sizes of the parts in millimetres. rows = least, most */
var P={math:{h:10,min:4,max:10,per:3},words:{h:11.5,min:2,max:7,per:2},riddle:{h:16,min:2,max:4,per:1}},HEAD=9.5,TOP=36,END=278;
function plan(pool){var st=['math','words','riddle'].filter(function(k){return on.indexOf(k)>=0;}),sq=['maze','search'].filter(function(k){return on.indexOf(k)>=0;}),rows={},H=END-TOP,size=0,extra=16,lim={};
 st.forEach(function(k){lim[k]=k==='words'?Math.min(P[k].max,Math.ceil(pool/2)):P[k].max;rows[k]=Math.min(P[k].min,lim[k]);});
 function used(){var u=0;st.forEach(function(k){u+=HEAD+rows[k]*P[k].h;});if(sq.length)u+=HEAD+size+extra;return u+(st.length+(sq.length?1:0)-1)*5;}
 if(sq.length===2)size=84;else if(sq.length)size=Math.max(84,Math.min(st.length?140:158,H-(used()+0)));
 for(var ch=true;ch;){ch=false;st.forEach(function(k){if(rows[k]<lim[k]&&used()+P[k].h<=H){rows[k]++;ch=true;}});}
 var left=H-used(),sh=0;st.forEach(function(k){sh+=rows[k]*P[k].h;});var f=sh?Math.min(1.45,1+left/sh):1;left-=sh*(f-1);var n=st.length+(sq.length?1:0);
 return{st:st,sq:sq,rows:rows,size:size,f:f,gap:5+(n>1?Math.min(8,left/(n-1)):0)};}
function head(v,y,t,sub){v.append(PR.text(195,y+4.6,t,{size:5.6,weight:800,anchor:'start'}));var w=PR.width(t,5.6,800);v.append(PR.text(195-w-3,y+4.6,sub,{size:4.2,anchor:'start',fill:'#3A414D'}),PR.line(15,y+7,195,y+7,.3));}
var DRAW={
 math:function(v,y,d,h,ans){head(v,y,'חשבון','פותרים וכותבים את התשובה');d.forEach(function(e,i){var x=15+(2-i%3)*62,yy=y+HEAD+Math.floor(i/3)*h+h*.66,z=5.8;v.append(PR.text(x+33,yy,e.a+' '+SG[e.op]+' '+e.b+' =',{size:z,weight:500,anchor:'end',dir:'ltr'}),PR.line(x+35.5,yy+1,x+52,yy+1,.3));if(ans)v.append(PR.text(x+43.7,yy,e.r,{size:z,weight:800,dir:'ltr'}));});},
 words:function(v,y,d,h,ans){head(v,y,'מילים','האותיות התבלבלו. מסדרים אותן וכותבים את המילה');d.forEach(function(o,i){var lat=/[A-Z]/.test(o.m[0]),q=6.6,X=195-(i%2)*92,yy=y+HEAD+Math.floor(i/2)*h+(h-q)/2;o.m.forEach(function(c,k){var x=lat?X-(o.m.length-k)*q:X-(k+1)*q;v.append(S('rect',{x:x,y:yy,width:q,height:q,fill:'none',stroke:'#14171F','stroke-width':.3}),PR.text(x+q/2,yy+q*.73,c,{size:4.9,weight:600}));});var a=X-o.m.length*q-3,b=X-88;v.append(PR.line(b,yy+q,a,yy+q,.3));if(ans)v.append(PR.text((a+b)/2,yy+q*.73,o.w,{size:PR.fit(o.w,5.2,a-b,800),weight:800}));});},
 riddle:function(v,y,d,h,ans){head(v,y,d.length>1?'חידות':'חידה','קוראים, חושבים וכותבים את התשובה');d.forEach(function(r,i){var yy=y+HEAD+i*h,t=(d.length>1?(i+1)+'. ':'')+r[0]+(/[?.!]$/.test(r[0])?'':'.');v.append(PR.text(195,yy+5,t,{size:PR.fit(t,5,180,500),weight:500,anchor:'start'}),PR.text(195,yy+12.6,'התשובה:',{size:4.4,anchor:'start',fill:'#3A414D'}),PR.line(98,yy+13.4,176,yy+13.4,.3));if(ans)v.append(PR.text(175,yy+12.4,r[1],{size:5,weight:800,anchor:'start'}));});},
 maze:function(v,y,m,x,w,ans){var top=y+HEAD+8,k=w/m.box[2],g=S('g',{transform:'translate('+(x-m.box[0]*k)+' '+(top-m.box[1]*k)+') scale('+k+')'}),d='',f=function(u){return u.toFixed(2);},T='M'+f(m.cells[m.s].x-m.q/2)+' '+f(m.box[1])+'H',B='M'+f(m.cells[m.e].x-m.q/2)+' '+f(m.box[1]+m.box[3])+'H',doors=0;
  m.walls.forEach(function(q,i){if(m.open[i])return;if(q.b<0&&((q.a===m.s&&q.d.indexOf(T)===0)||(q.a===m.e&&q.d.indexOf(B)===0))){doors++;return;}d+=q.d;});m.doors=doors;
  if(ans)g.append(S('path',{d:m.way.map(function(c,i){return(i?'L':'M')+f(m.cells[c].x)+' '+f(m.cells[c].y);}).join(''),fill:'none',stroke:'#B9C0CB','stroke-width':m.q*.36,'stroke-linecap':'round','stroke-linejoin':'round'}));
  g.append(S('path',{d:d,fill:'none',stroke:'#14171F','stroke-width':Math.max(.5,Math.min(1.1,m.q*.1)),'stroke-linecap':'round'}));v.append(g);
  function arrow(X,Y){return S('path',{d:'M'+X+' '+(Y-6)+'V'+Y+'M'+(X-2)+' '+(Y-2.4)+'L'+X+' '+Y+'L'+(X+2)+' '+(Y-2.4),fill:'none',stroke:'#14171F','stroke-width':.8,'stroke-linecap':'round','stroke-linejoin':'round'});}
  v.append(arrow(x+(m.cells[m.s].x-m.box[0])*k,top-1),arrow(x+(m.cells[m.e].x-m.box[0])*k,top+m.box[3]*k+7.5));},
 search:function(v,y,o,x,w,ans,side){var r=o.r,n=o.n,q=w/n,y0=y+HEAD+3,on={};
  if(ans)Object.keys(r.at).forEach(function(k){var a=r.at[k],p=function(c){return[x+(c%n+.5)*q,y0+(Math.floor(c/n)+.5)*q];},b=p(a[0]),e=p(a[a.length-1]);a.forEach(function(c){on[c]=1;});v.append(S('line',{x1:b[0],y1:b[1],x2:e[0],y2:e[1],stroke:'#14171F','stroke-width':q*.86,'stroke-linecap':'round'}),S('line',{x1:b[0],y1:b[1],x2:e[0],y2:e[1],stroke:'#E4E7EC','stroke-width':q*.86-.7,'stroke-linecap':'round'}));});
  r.g.forEach(function(row,Y){row.forEach(function(c,X){var h=on[Y*n+X];v.append(PR.text(x+(X+.5)*q,y0+(Y+.5)*q+q*.21,c,{size:q*.6,weight:ans&&!h?400:600,fill:ans&&!h?'#9AA0A9':undefined}));});});v.append(S('rect',{x:x,y:y0,width:w,height:w,fill:'none',stroke:'#14171F','stroke-width':.45}));
  o.show.forEach(function(t,i){var X,Y,m;if(side){X=195;Y=y0+5+i*Math.min(10,(w-6)/o.show.length);m=195-x-w-9;}else{X=x+w-(i%3)*w/3;Y=y0+w+6+Math.floor(i/3)*5.6;m=w/3-5;}v.append(S('rect',{x:X-2.8,y:Y-2.7,width:2.8,height:2.8,fill:'none',stroke:'#14171F','stroke-width':.3}),PR.text(X-4.2,Y,t,{size:PR.fit(t,side?5:4.4,m,500),weight:500,anchor:'start'}));});}
};
function data(s,R,ver,rid){var L=LV[s.level],l=words(s),fit=s.theme==='own'?l:l.filter(function(w){return w.length>=L.len[0]&&w.length<=L.len[1];}),d={};if(fit.length<8){fit=l.filter(function(w){return w.length>2;});if(s.theme!=='own')fit=fit.sort(function(a,b){return s.level>2?b.length-a.length:a.length-b.length;}).slice(0,12);}
 var scr=R.sh(fit).map(function(w){return PRW.clean(w)===w.toUpperCase()&&w.length>2?w:null;}).filter(Boolean),pl=plan(on.indexOf('words')>=0?Math.max(1,Math.min(scr.length,14)):0);d.plan=pl;
 if(on.indexOf('math')>=0)d.math=sums(L,s,pl.rows.math*3,R);
 if(on.indexOf('words')>=0){d.words=[];scr.forEach(function(w){if(d.words.length>=pl.rows.words*2)return;var c=PRW.clean(w),m=mixed(c,R);if(m)d.words.push({w:w,m:m});});if(!d.words.length)delete d.words;}
 if(on.indexOf('riddle')>=0){d.riddle=[];for(var i=0;i<pl.rows.riddle;i++)d.riddle.push(rid[(ver*pl.rows.riddle+i)%rid.length]);}
 if(on.indexOf('maze')>=0){var n=pl.sq.length===2?L.mz:Math.round(L.mz*Math.max(1,pl.size/84*.85)),best=null;for(var t=0;t<10;t++){var x=MZ.square(n,n,100,100);MZ.carve(x,R,.03);x.way=MZ.solve(x);if(x.way&&(!best||x.way.length>best.way.length))best=x;}d.maze=best;}
 if(on.indexOf('search')>=0){var N=L.ws[0],k=pl.sq.length===2?Math.min(6,L.ws[2]):L.ws[2],show={},use=d.words?d.words.map(function(w){return w.w;}):[],src=R.sh(s.theme==='own'?l:l.filter(function(w){return w.length>2&&w.length<=N;})).sort(function(a,b){return use.indexOf(a)>=0?1:use.indexOf(b)>=0?-1:0;});
  src.forEach(function(t){var c=PRW.clean(t);if(c.length>1&&!show[c]&&Object.keys(show).length<k&&!Object.keys(show).some(function(o){var r=Array.from(o).reverse().join(''),e=Array.from(c).reverse().join('');return o.indexOf(c)>=0||c.indexOf(o)>=0||r.indexOf(c)>=0||e.indexOf(o)>=0;}))show[c]=t;});
  var ws=Object.keys(show),r=null,long=ws.length?Math.max.apply(0,ws.map(function(w){return w.length;})):0;if(s.theme==='own')while(N<16&&(long>N||ws.join('').length>N*N*.5))N++;for(;ws.length&&N<=17;N++){r=PRW.make(ws,N,L.ws[1],R);if(r&&!r.out.length)break;}if(r){ws=ws.filter(function(w){return r.out.indexOf(w)<0;});d.search={r:r,n:N,ws:ws,show:ws.map(function(w){return show[w];})};}}
 return d;}
function sheet(s,d,ver,tot,ans){var L=LV[s.level],t=(s.title||'').trim()||(on.length===1?SUB.find(function(x){return x[0]===on[0];})[1]:'קצת מכל דבר')+', '+L.n,no=tot>1?'דף '+(ver+1):'',v=PR.sheet({title:ans?'תשובות'+(no?', '+no:'')+': '+t:t,name:!ans,foot:(ans?'דף תשובות למורה':'דף עבודה, '+L.n)+(no?', '+no:'')}),pl=d.plan,y=TOP;
 function strip(k){if(!d[k])return;DRAW[k](v,y,d[k],P[k].h*pl.f,ans);y+=HEAD+pl.rows[k]*P[k].h*pl.f+pl.gap;}
 if(pl.st[0])strip(pl.st[0]);
 if(pl.sq.length===2){var one=S('g',{});head(one,y,'מבוך ותפזורת','נכנסים בחץ ומוצאים את היציאה. בתפזורת מקיפים כל מילה');v.append(one);DRAW.maze(v,y,d.maze,111,84,ans);if(d.search)DRAW.search(v,y,d.search,15,84,ans);y+=HEAD+pl.size+16+pl.gap;}
 else if(pl.sq.length){var z=pl.size;if(d.maze){head(v,y,'מבוך','נכנסים בחץ ומוצאים את הדרך ליציאה');DRAW.maze(v,y,d.maze,(210-z)/2,z,ans);}else if(d.search){head(v,y,'תפזורת','מחפשים את המילים ומקיפים אותן');DRAW.search(v,y,d.search,15,Math.min(z,142),ans,true);}y+=HEAD+z+16+pl.gap;}
 pl.st.slice(1).forEach(strip);return v;}
/* subjects: several at once, so this row is ours */
var row=el('div',{class:'chips',role:'group','aria-label':'מה יהיה בדף'});SUB.forEach(function(x){row.append(el('button',{type:'button',class:'chip','data-k':x[0],'aria-pressed':String(on.indexOf(x[0])>=0),text:x[1],onclick:function(){var i=on.indexOf(x[0]);if(i>=0&&on.length===1)return T('צריך לפחות נושא אחד');if(i<0)on.push(x[0]);else on.splice(i,1);this.setAttribute('aria-pressed',String(i<0));st0.set('_tc.sheetsub',on);vis();PR.draw(0);}}));});
$('#prc').append(el('div',{class:'pr-f'},[el('div',{class:'pr-l',text:'מה יהיה בדף, אפשר כמה'}),row]));
var isPM=function(s){return s.op==='+'||s.op==='-'||s.op==='pm'||s.op==='auto'&&(s.level<3||s.level===5);};
PR.start({key:'sheet',ctl:[
 {k:'level',t:'לאיזו כיתה',d:2,v:[[1,'א'],[2,'ב'],[3,'ג'],[4,'ד'],[5,'ה ו-ו']]},
 {k:'theme',t:'המילים בתפזורת ובמילים',d:'animals',cls:'sm',v:Object.keys(W).map(function(k){return[k,W[k][0]];}).concat([['own','מילים שלי']])},
 {k:'own',t:'המילים, כל אחת בשורה',type:'area',d:'',ph:'שולחן\nמחברת\nחברים',max:500,help:'למשל מילות ההכתבה. בעברית או באנגלית, עד 30. הן נשארות בדפדפן הזה.',when:function(s){return s.theme==='own';}},
 {k:'op',t:'בחשבון מתרגלים',d:'auto',cls:'sm',v:[['auto','לפי הכיתה'],['+','חיבור'],['-','חיסור'],['pm','חיבור וחיסור'],['x','לוח הכפל'],[':','חילוק']]},
 {k:'max',t:'עד כמה',d:0,cls:'sm',v:[[0,'לפי הכיתה'],[10,'10'],[20,'20'],[100,'100'],[1000,'1000']],when:isPM},
 {k:'num',t:'כמה דפים שונים',d:1,v:[[1,'1'],[2,'2'],[3,'3'],[4,'4']]},
 {k:'title',t:'כותרת לדף',type:'text',d:'',ph:'אפשר להשאיר ריק',max:40},
 {k:'ans',t:'דף תשובות למורה',d:1,v:[[1,'כן'],[0,'לא']]}],
 make:function(s,R){vis();var p=[],a=[],note='',rid=R.sh(RID[LV[s.level].r]),nw=s.theme==='own'?words(s).length:99,ws=on.indexOf('words')>=0||on.indexOf('search')>=0,q=s;
  if(ws&&!nw){q=Object.assign({},s,{own:'שולחן\nמחברת\nחברים\nהפסקה\nעיפרון\nילקוט'});note='אלה מילים לדוגמה. כותבים את המילים שלכם והדף מתעדכן.';}
  PR.data=[];for(var i=0;i<s.num;i++){var d=data(q,R,i,rid);PR.data.push(d);p.push(sheet(q,d,i,s.num,false));if(s.ans)a.push(sheet(q,d,i,s.num,true));}
  if(!note&&s.theme==='own'&&d.search&&d.search.show.length<nw&&nw)note='בתפזורת נכנסו '+d.search.show.length+' מתוך '+nw+' המילים. בדף חדש ייבחרו אחרות.';
  return{pages:p.concat(a),note:note};}});
/* only the questions that belong to the chosen subjects */
function vis(){var w=on.indexOf('words')>=0||on.indexOf('search')>=0,m=on.indexOf('math')>=0;$('#prc').classList.toggle('no-w',!w);$('#prc').classList.toggle('no-m',!m);}
['theme','own'].forEach(function(k){var e=k==='own'?$('#pr-own'):null;var b=e?e.closest('.pr-f'):$$('.pr-f').find(function(f){var l=$('.pr-l',f);return l&&l.textContent.indexOf('המילים בתפזורת')===0;});if(b)b.classList.add('f-w');});
$$('.pr-f').forEach(function(f){var l=$('.pr-l',f);if(l&&(l.textContent==='בחשבון מתרגלים'||l.textContent==='עד כמה'))f.classList.add('f-m');});vis();
})();
