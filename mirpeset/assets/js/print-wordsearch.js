/* word search. Easy = only from right to left and down. Every word is in the grid exactly once */
(function(){'use strict';
var W=window.WORDS,HE='אאבבגדההוווזחטייייכללממנססעפצקררששתת',FIN='ךםןףץ',EN='AAABCDEEEFGHIIJKLMNNOOPQRRSSTTUUVWXYZ';
var BAD=['הנוז','ארח','ןיז','ןויז','הטומרש','קאינמ','סקס','יצאנ','קומש','חצר','תוומ','רגפמ','טמוטמ','סוכ'].map(function(x){return x.split('').reverse().join('');});/* never by chance in the filling */
var ALL=[[-1,0],[0,1],[-1,1],[1,1],[1,0],[0,-1],[1,-1],[-1,-1]];
var PRW=window.PRW={
 clean:function(w){return w.replace(/[\u0591-\u05C7]/g,'').replace(/[^א-תa-zA-Z0-9]/g,'').toUpperCase();},
 /* all the places of a word in a grid, each set of squares once */
 find:function(g,w){var n=g.length,r={},a=Array.from(w);for(var y=0;y<n;y++)for(var x=0;x<n;x++)if(g[y][x]===a[0])ALL.forEach(function(d){var c=[];for(var i=0;i<a.length;i++){var X=x+d[0]*i,Y=y+d[1]*i;if(!g[Y]||g[Y][X]!==a[i])return;c.push(Y*n+X);}r[c.slice().sort(function(p,q){return p-q;}).join()]=c;});return Object.values(r);},
 /* words: clean words. returns {g, at:{word:[squares]}, out:[words with no place]} */
 make:function(words,n,level,R){var lat=words.length&&words.every(function(w){return/^[A-Z0-9]+$/.test(w);}),dirs=lat?[[1,0],[0,1]]:[[-1,0],[0,1]];if(level>1)dirs=dirs.concat([[-1,1],[1,1]]);if(level>2)dirs=ALL;var pool=Array.from(lat?EN:HE),best=null;
  for(var tr=0;tr<60;tr++){var g=[],at={},out=[],y,x;for(y=0;y<n;y++)g.push(new Array(n).fill(''));
   R.sh(words).sort(function(a,b){return b.length-a.length;}).forEach(function(w){var a=Array.from(w),L=a.length,o=[];if(L>n){out.push(w);return;}
    for(var k=0;k<220;k++){var d=dirs[R.i(dirs.length)],X=R.i(n),Y=R.i(n),ex=X+d[0]*(L-1),ey=Y+d[1]*(L-1);if(ex<0||ey<0||ex>=n||ey>=n)continue;var ok=true,cr=0,c=[];for(var i=0;i<L;i++){var q=g[Y+d[1]*i][X+d[0]*i];if(q&&q!==a[i]){ok=false;break;}if(q)cr++;c.push((Y+d[1]*i)*n+X+d[0]*i);}if(ok&&cr<L)o.push([cr+R()*1.6,c]);if(o.length>14)break;}
    if(!o.length){out.push(w);return;}o.sort(function(p,q){return q[0]-p[0];});at[w]=o[0][1];o[0][1].forEach(function(s,i){g[Math.floor(s/n)][s%n]=a[i];});});
   if(best&&out.length>=best.out.length&&best.good)continue;
   var use=Object.keys(at);var no=BAD.filter(function(b){var c=b.split('').reverse().join('');return!use.some(function(w){return w.indexOf(b)>=0||w.indexOf(c)>=0;});});if(use.some(function(w){return PRW.find(g,w).length!==1;}))continue;
   for(var f=0;f<40;f++){var h=g.map(function(r){return r.map(function(c){return c||(!lat&&R()<.035?FIN[R.i(5)]:pool[R.i(pool.length)]);});});
    var ok2=use.every(function(w){return PRW.find(h,w).length===1;})&&!no.some(function(w){return PRW.find(h,w).length;});
    if(ok2){best={g:h,at:at,out:out,good:true,lat:lat};break;}}
   if(best&&best.good&&!best.out.length)break;}
  return best;}
};
if(!window.PR||!document.getElementById('prs'))return;
var S=PR.S;
function sheet(r,n,title,list,ans,big){var s=PR.sheet({title:ans?title+', תשובות':title,name:!ans,sub:ans?'':(r.level===1?'המילים כתובות מימין לשמאל או מלמעלה למטה':r.level===2?'המילים כתובות לרוחב, לאורך או באלכסון':'המילים יכולות להסתתר בכל כיוון, גם הפוך').replace('מימין לשמאל',r.lat?'משמאל לימין':'מימין לשמאל'),foot:ans?'דף תשובות':'תפזורת'});
 var w=Math.min(172,list.length>18?150:172),x0=(210-w)/2,y0=ans?34:38,q=w/n,g=S('g',{});
 if(ans)Object.keys(r.at).forEach(function(k){var a=r.at[k],p=function(c){return[x0+(c%n+.5)*q,y0+(Math.floor(c/n)+.5)*q];},b=p(a[0]),e=p(a[a.length-1]),same=a.length<2;g.append(S('line',{x1:b[0],y1:b[1],x2:e[0]+(same?.01:0),y2:e[1],stroke:'#14171F','stroke-width':q*.86,'stroke-linecap':'round'}),S('line',{x1:b[0],y1:b[1],x2:e[0]+(same?.01:0),y2:e[1],stroke:'#E4E7EC','stroke-width':q*.86-.9,'stroke-linecap':'round'}));});
 // letters of the words over all the lines
 var on={};if(ans)Object.keys(r.at).forEach(function(k){r.at[k].forEach(function(c){on[c]=1;});});
 r.g.forEach(function(row,y){row.forEach(function(c,x){g.append(PR.text(x0+(x+.5)*q,y0+(y+.5)*q+q*.21,c,{size:q*.6,weight:ans&&!on[y*n+x]?400:600,fill:ans&&!on[y*n+x]?'#9AA0A9':undefined}));});});
 g.append(S('rect',{x:x0-1.5,y:y0-1.5,width:w+3,height:w+3,rx:2.5,fill:'none',stroke:'#14171F','stroke-width':.5}));s.append(g);
 var top=y0+w+12,room=279-top,cols=list.length>16?5:4,rows=Math.ceil(list.length/cols),lh=Math.min(12,room/rows),cw=180/cols;
 list.forEach(function(t,i){var c=i%cols,ro=Math.floor(i/cols),x=195-c*cw,y=top+ro*lh,z=PR.fit(t,Math.min(6.4,lh*.72),cw-8,500);s.append(S('rect',{x:x-3.4,y:y-3,width:3.2,height:3.2,rx:.5,fill:'none',stroke:'#14171F','stroke-width':.35}),PR.text(x-5.4,y,t,{size:z,weight:500,anchor:'start',style:'font-weight:500'}));});return s;}
PR.start({key:'wordsearch',ctl:[
 {k:'theme',t:'נושא',d:'animals',cls:'sm',v:Object.keys(W).map(function(k){return[k,W[k][0]];}).concat([['own','מילים שלי']])},
 {k:'title',t:'כותרת לדף',type:'text',d:'',ph:'למשל: מילות ההכתבה שלנו',max:40,when:function(s){return s.theme==='own';}},
 {k:'own',t:'המילים, כל אחת בשורה',type:'area',d:'',ph:'שולחן\nמחברת\nחברים',max:500,help:'עד 24 מילים, בעברית או באנגלית.',when:function(s){return s.theme==='own';}},
 {k:'n',t:'גודל',d:10,v:[[8,'קטן, 8'],[10,'בינוני, 10'],[12,'גדול, 12'],[15,'ענק, 15']]},
 {k:'level',t:'רמה',d:1,v:[[1,'קל'],[2,'רגיל'],[3,'קשה']]},
 {k:'ans',t:'דף תשובות',d:1,v:[[1,'כן'],[0,'לא']]}],
 make:function(s,R){var show={},note='',list,title,n=s.n;
  if(s.theme==='own'){title=(s.title||'').trim()||'תפזורת';list=s.own.split(/[\n,;]+/).map(function(x){return x.trim().replace(/\s+/g,' ').slice(0,20);}).filter(Boolean);if(!list.length){list=['שולחן','מחברת','חברים','הפסקה'];note='אלה מילים לדוגמה. כותבים למעלה מילים שלכם והדף מתעדכן.';}}
  else{title='תפזורת: '+W[s.theme][0];var m=W[s.theme].slice(1).filter(function(w){return w.length<=n&&w.length>2;});list=R.sh(m).slice(0,{8:7,10:10,12:13,15:18}[n]);}
  list.forEach(function(t){var c=PRW.clean(t);if(c.length>1&&!show[c])show[c]=t;});var words=Object.keys(show).slice(0,24);
  // a word inside another word would be found twice
  var inside=words.filter(function(w){return words.some(function(v){return v!==w&&(v.indexOf(w)>=0||Array.from(v).reverse().join('').indexOf(w)>=0);});});if(inside.length){words=words.filter(function(w){return inside.indexOf(w)<0;});if(s.theme==='own')note='לא נכנסו, כי הן חלק ממילה אחרת ברשימה: '+inside.map(function(w){return show[w];}).join(', ');}
  if(!words.length)return{pages:[],note:'צריך לפחות מילה אחת של שתי אותיות'};
  var long=Math.max.apply(0,words.map(function(w){return w.length;})),r=null;if(s.theme==='own')while(n<20&&(long>n||words.join('').length>n*n*.55))n++;
  for(;n<=22;n++){r=PRW.make(words,n,s.level,R);if(r&&!r.out.length)break;if(s.theme!=='own'&&r){break;}}
  if(!r)return{pages:[],note:'המילים לא נכנסו. כדאי לנסות פחות מילים'};if(r.out.length)words=words.filter(function(w){return r.out.indexOf(w)<0;});
  if(n!==s.n&&s.theme==='own'&&!note)note='הלוח גדל ל-'+n+' כדי שכל המילים ייכנסו.';
  r.level=s.level;PR.data={r:r,words:words,n:n};var l=words.map(function(w){return show[w];}),p=[sheet(r,n,title,l,false)];if(s.ans)p.push(sheet(r,n,title,l,true));return{pages:p,note:note};}
});
})();
