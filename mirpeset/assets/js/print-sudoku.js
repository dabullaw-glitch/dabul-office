/* sudoku for paper: 4, 6 and 9. A number is taken off only when the puzzle still has one solution */
(function(){'use strict';
var SD=window.SD={BOX:{4:[2,2],6:[3,2],9:[3,3]},/* box: wide, high */
 box:function(n,r,c){var b=SD.BOX[n];return Math.floor(r/b[1])*(n/b[0])+Math.floor(c/b[0]);},
 /* how many solutions, stops at lim. g: flat list, 0 = empty. order: a function that mixes the tries */
 solve:function(n,g,lim,mix,out){var F=(1<<n)-1,R=new Array(n).fill(0),C=R.slice(),B=R.slice(),a=g.slice(),k=0;for(var i=0;i<a.length;i++)if(a[i]){var r=Math.floor(i/n),c=i%n,b=1<<a[i]-1,x=SD.box(n,r,c);if((R[r]|C[c]|B[x])&b)return 0;R[r]|=b;C[c]|=b;B[x]|=b;}
  function go(){var bi=-1,bm=0,bc=99;for(var i=0;i<a.length;i++)if(!a[i]){var r=Math.floor(i/n),c=i%n,m=F&~(R[r]|C[c]|B[SD.box(n,r,c)]),q=0,t=m;while(t){t&=t-1;q++;}if(q<bc){bc=q;bi=i;bm=m;if(q<2)break;}}
   if(bi<0){k++;if(out&&k===1)a.forEach(function(v,i){out[i]=v;});return k>=lim;}if(!bc)return false;var r2=Math.floor(bi/n),c2=bi%n,x2=SD.box(n,r2,c2),l=[];for(var v=1;v<=n;v++)if(bm&1<<v-1)l.push(v);if(mix)l=mix(l);
   for(var j=0;j<l.length;j++){var b=1<<l[j]-1;a[bi]=l[j];R[r2]|=b;C[c2]|=b;B[x2]|=b;var s=go();a[bi]=0;R[r2]&=~b;C[c2]&=~b;B[x2]&=~b;if(s)return true;}return false;}
  go();return k;},
 /* can be solved only by "one number fits here" and "one place for this number"? */
 simple:function(n,g){var a=g.slice(),U=[],i,j,r,c;for(i=0;i<n;i++){U.push([],[],[]);}for(i=0;i<n*n;i++){r=Math.floor(i/n);c=i%n;U[r*3].push(i);U[c*3+1].push(i);U[SD.box(n,r,c)*3+2].push(i);}
  var P=[];for(i=0;i<n*n;i++){r=Math.floor(i/n);c=i%n;P.push([U[r*3],U[c*3+1],U[SD.box(n,r,c)*3+2]]);}function can(i,v){return!P[i].some(function(u){return u.some(function(q){return a[q]===v;});});}
  for(var ch=true;ch;){ch=false;for(i=0;i<n*n;i++)if(!a[i]){var o=[];for(j=1;j<=n;j++)if(can(i,j))o.push(j);if(o.length===1){a[i]=o[0];ch=true;}}for(var u=0;u<U.length;u++)for(j=1;j<=n;j++){var s=U[u].filter(function(q){return!a[q]&&can(q,j);});if(s.length===1&&!U[u].some(function(q){return a[q]===j;})){a[s[0]]=j;ch=true;}}}
  return a.every(Boolean);},
 GIVE:{4:[9,7,5],6:[22,17,13],9:[40,33,27]},
 make:function(n,level,R){var full=[];SD.solve(n,new Array(n*n).fill(0),1,R.sh,full);var want=SD.GIVE[n][level-1],best=null;
  for(var t=0;t<3;t++){var g=full.slice(),left=n*n,o=R.sh(full.map(function(_,i){return i;}));for(var i=0;i<o.length&&left>want;i++){var v=g[o[i]];g[o[i]]=0;if(SD.solve(n,g,2)!==1||(level<3&&!SD.simple(n,g)))g[o[i]]=v;else left--;}if(!best||left<best.left)best={g:g,s:full,left:left,n:n};if(left<=want)break;}return best;}
};
if(!window.PR||!document.getElementById('prs'))return;
var S=PR.S,LV=['','קל','בינוני','קשה'];
function grid(v,p,x,y,w,ans,num){var n=p.n,q=w/n,b=SD.BOX[n],i,g=S('g',{});if(num)v.append(PR.text(x+w,y-2.6,'לוח '+num,{size:4.2,weight:600,anchor:'start'}));
 for(i=1;i<n;i++){if(i%b[0])g.append(PR.line(x+i*q,y,x+i*q,y+w,.22,'#5B6370'));if(i%b[1])g.append(PR.line(x,y+i*q,x+w,y+i*q,.22,'#5B6370'));}for(i=1;i<n;i++){if(!(i%b[0]))g.append(PR.line(x+i*q,y,x+i*q,y+w,.75));if(!(i%b[1]))g.append(PR.line(x,y+i*q,x+w,y+i*q,.75));}g.append(S('rect',{x:x,y:y,width:w,height:w,fill:'none',stroke:'#14171F','stroke-width':.95}));
 p.g.forEach(function(d,i){var t=d||(ans?p.s[i]:0);if(t)g.append(PR.text(x+(i%n+.5)*q,y+(Math.floor(i/n)+.5)*q+q*.21,t,{size:q*.6,weight:d?700:400,fill:d?undefined:'#5B6370',dir:'ltr'}));});v.append(g);}
function sheet(l,s,ans,from){var v=PR.sheet({title:'סודוקו '+s.n+' על '+s.n+(ans?', פתרונות':''),name:!ans,sub:ans?'':'בכל שורה, בכל טור ובכל '+(s.n===6?'מלבן':'ריבוע')+' מודגש מופיעים המספרים 1 עד '+s.n+', כל אחד פעם אחת',foot:ans?'דף תשובות':'סודוקו, רמה: '+LV[s.level]}),k=l.length;
 if(k===1)grid(v,l[0],ans?45:20,ans?50:58,ans?120:170,ans);else if(k===2){var w=112;l.forEach(function(p,i){grid(v,p,(210-w)/2,44+i*(w+12),w,ans,from+i+1);});}else l.forEach(function(p,i){grid(v,p,i%2?15:109,50+Math.floor(i/2)*106,86,ans,from+i+1);});return v;}
PR.start({key:'sudoku',ctl:[
 {k:'n',t:'גודל',d:9,v:[[4,'4 על 4'],[6,'6 על 6'],[9,'9 על 9']]},
 {k:'level',t:'רמה',d:1,v:[[1,'קל'],[2,'בינוני'],[3,'קשה']]},
 {k:'per',t:'כמה לוחות בדף',d:2,v:[[1,'1'],[2,'2'],[4,'4']]},
 {k:'pages',t:'כמה דפים',d:1,v:[[1,'1'],[2,'2'],[4,'4']]},
 {k:'ans',t:'דפי פתרונות',d:1,v:[[1,'כן'],[0,'לא']]}],
 make:function(s,R){var l=[],p=[],q=[],i;for(i=0;i<s.per*s.pages;i++)l.push(SD.make(s.n,s.level,R));PR.data=l;for(i=0;i<s.pages;i++)p.push(sheet(l.slice(i*s.per,(i+1)*s.per),s,false,i*s.per));if(s.ans){var a=s.per===1?1:4;for(i=0;i<l.length;i+=a)q.push(sheet(l.slice(i,i+a),s,true,i));}return{pages:p.concat(q)};}});
})();
