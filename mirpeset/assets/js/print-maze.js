/* mazes. Squares, rings, triangles and hexagons, all the same way: cells, walls between them, and a tree of open walls. A tree has one way between any two cells, so there is one solution */
(function(){'use strict';
var MZ=window.MZ={
 /* returns {cells:[{x,y}], walls:[{a,b,d}]}. b=-1 is the outer wall. d = svg path */
 square:function(c,r,w,h){var q=Math.min(w/c,h/r),ox=(w-q*c)/2,oy=(h-q*r)/2,C=[],W=[],id=function(x,y){return y*c+x;},f=function(v){return v.toFixed(2);};for(var y=0;y<r;y++)for(var x=0;x<c;x++){C.push({x:ox+(x+.5)*q,y:oy+(y+.5)*q});var X=ox+x*q,Y=oy+y*q;
   if(x+1<c)W.push({a:id(x,y),b:id(x+1,y),d:'M'+f(X+q)+' '+f(Y)+'V'+f(Y+q)});if(y+1<r)W.push({a:id(x,y),b:id(x,y+1),d:'M'+f(X)+' '+f(Y+q)+'H'+f(X+q)});
   if(!x)W.push({a:id(x,y),b:-1,d:'M'+f(X)+' '+f(Y)+'V'+f(Y+q)});if(x===c-1)W.push({a:id(x,y),b:-1,d:'M'+f(X+q)+' '+f(Y)+'V'+f(Y+q)});if(!y)W.push({a:id(x,y),b:-1,d:'M'+f(X)+' '+f(Y)+'H'+f(X+q)});if(y===r-1)W.push({a:id(x,y),b:-1,d:'M'+f(X)+' '+f(Y+q)+'H'+f(X+q)});}
  return{cells:C,walls:W,q:q,s:id(c-1,0),e:id(0,r-1),box:[ox,oy,q*c,q*r]};},
 round:function(n,w,h){var R=Math.min(w,h)/2,cx=w/2,cy=h/2,q=R/(n+.35),C=[{x:cx,y:cy,r:0}],W=[],ring=[[0]],k=1,f=function(v){return v.toFixed(2);},P=function(r,a){return f(cx+r*Math.cos(a))+' '+f(cy+r*Math.sin(a));},core=q*1.35;
  for(var r=1;r<=n-1;r++){var rad=core+(r-1)*q,mid=rad+q/2,m=r===1?6:k*(2*Math.PI*mid/k>q*1.9?2:1);k=m;var row=[],t=2*Math.PI/m;for(var i=0;i<m;i++){row.push(C.length);C.push({x:cx+mid*Math.cos((i+.5)*t),y:cy+mid*Math.sin((i+.5)*t),r:r,p:[mid,(i+.5)*t]});}ring.push(row);
   for(i=0;i<m;i++){W.push({a:row[i],b:row[(i+1)%m],d:'M'+P(rad,(i+1)*t)+'L'+P(rad+q,(i+1)*t)});var up=r===1?0:ring[r-1][Math.floor(i*ring[r-1].length/m)];W.push({a:row[i],b:up,d:'M'+P(rad,i*t)+'A'+f(rad)+' '+f(rad)+' 0 0 1 '+P(rad,(i+1)*t)});}}
  var last=ring[n-1],L=core+(n-1)*q,T=2*Math.PI/last.length;last.forEach(function(c,i){W.push({a:c,b:-1,d:'M'+P(L,i*T)+'A'+f(L)+' '+f(L)+' 0 0 1 '+P(L,(i+1)*T)});});
  var s=last[0],b=9;last.forEach(function(c,i){var a=(i+.5)*T,v=Math.abs(a-Math.PI*1.5);if(v<b){b=v;s=c;}});return{cells:C,walls:W,q:q,s:s,e:0,box:[cx-L,cy-L,2*L,2*L],c:[cx,cy]};},
 /* any polygons: shared sides become walls */
 poly:function(list,q){var M={},C=[],W=[],f=function(v){return v.toFixed(2);};list.forEach(function(p,i){var x=0,y=0;p.forEach(function(v){x+=v[0]/p.length;y+=v[1]/p.length;});C.push({x:x,y:y});p.forEach(function(v,j){var u=p[(j+1)%p.length],k=Math.round((v[0]+u[0])*50)+','+Math.round((v[1]+u[1])*50),d='M'+f(v[0])+' '+f(v[1])+'L'+f(u[0])+' '+f(u[1]);if(M[k])M[k].b=i;else W.push(M[k]={a:i,b:-1,d:d});});});return{cells:C,walls:W,q:q};},
 tri:function(n,w,h){var a=Math.min(w,h*2/Math.sqrt(3))/n,H=a*Math.sqrt(3)/2,ox=(w-a*n)/2,oy=(h-H*n)/2,L=[],s=0,e=0;for(var r=0;r<n;r++){var x0=ox+(n-r-1)*a/2;for(var i=0;i<=r;i++){var x=x0+i*a,y=oy+r*H;L.push([[x+a/2,y],[x+a,y+H],[x,y+H]]);if(r===n-1&&!i)e=L.length-1;if(i<r)L.push([[x+a/2,y],[x+a*1.5,y],[x+a,y+H]]);}}var m=MZ.poly(L,a*.62);m.s=0;m.e=e;m.box=[ox,oy,a*n,H*n];return m;},
 hex:function(n,w,h){var N=2*n-1,s=Math.min(w/(Math.sqrt(3)*N),h/(1.5*N+.5)),L=[],cx=w/2,cy=h/2,dx=s*Math.sqrt(3),S=0,E=0;for(var r=-n+1;r<n;r++){var k=N-Math.abs(r);for(var i=0;i<k;i++){var x=cx+(i-(k-1)/2)*dx,y=cy+r*s*1.5,p=[];for(var j=0;j<6;j++){var a=Math.PI/3*j+Math.PI/6;p.push([x+s*Math.cos(a),y+s*Math.sin(a)]);}if(r===-n+1&&i===k-1)S=L.length;if(r===n-1&&!i)E=L.length;L.push(p);}}var m=MZ.poly(L,s*1.6);m.s=S;m.e=E;m.box=[cx-dx*N/2,cy-s*(1.5*N+.5)/2,dx*N,s*(1.5*N+.5)];return m;},
 /* open walls by a random walk that goes back when it is stuck */
 carve:function(m,R,wild){var nb=m.cells.map(function(){return[];});m.walls.forEach(function(w,i){if(w.b>=0){nb[w.a].push([w.b,i]);nb[w.b].push([w.a,i]);}});var seen=new Uint8Array(m.cells.length),st=[R.i(m.cells.length)],open={};seen[st[0]]=1;while(st.length){var k=R()<wild?R.i(st.length):st.length-1,c=st[k],o=nb[c].filter(function(x){return!seen[x[0]];});if(!o.length){st.splice(k,1);continue;}var p=o[R.i(o.length)];seen[p[0]]=1;open[p[1]]=1;st.push(p[0]);}m.open=open;m.nb=nb;return m;},
 solve:function(m){var from={},q=[m.s];from[m.s]=-1;while(q.length){var c=q.shift();if(c===m.e)break;m.nb[c].forEach(function(x){if(m.open[x[1]]&&!(x[0]in from)){from[x[0]]=c;q.push(x[0]);}});}if(!(m.e in from))return null;var p=[];for(var z=m.e;z!==-1;z=from[z])p.unshift(z);return p;}
};
if(!window.PR||!document.getElementById('prs'))return;
var S=PR.S,WAY={hedgehog:['הקיפוד','strawberry','לתות'],cat:['החתול','fish','לדג'],horse:['הסוס','apple','לתפוח'],tortoise:['הצב','strawberry','לתות'],elephant:['הפיל','balloon','לבלון'],camel:['הגמל','umbrella','למטרייה'],owl:['הינשוף','candle','לנר']};
var A={4:{square:[6,7],round:5,tri:7,hex:4},6:{square:[11,12],round:8,tri:12,hex:6},8:{square:[17,19],round:11,tri:17,hex:9},11:{square:[25,28],round:15,tri:25,hex:13},14:{square:[36,40],round:21,tri:36,hex:18}};
function build(s,R){var n=A[s.age][s.shape],w=176,h=196,m=s.shape==='square'?MZ.square(n[0],n[1],w,h):MZ[s.shape](n,w,h),best=null,L=0;
 for(var t=0;t<(s.age<9?14:6);t++){var x=Object.assign({},m);MZ.carve(x,R,s.age<9?.04:.02);var p=MZ.solve(x);if(p&&p.length>L){L=p.length;best=x;best.way=p;}}return best;}
function gate(m,c){/* the outer wall of a cell nearest to the side it should open to */var o=[];m.walls.forEach(function(w,i){if(w.a===c&&w.b<0)o.push(i);});return o;}
function sheet(m,s,ans,who){var pics=s.pic&&who,t=pics?'איך '+WAY[who][0]+' מגיע '+WAY[who][2]+'?':'מבוך';var v=PR.sheet({title:ans?'הפתרון':t,name:!ans,sub:ans||pics?'':'נכנסים בחץ, ומוצאים את הדרך '+(m.e===0&&s.shape==='round'?'למרכז':'ליציאה'),foot:ans?'דף תשובות':'מבוך, גיל '+{4:'4 עד 5',6:'6 עד 7',8:'8 עד 10',11:'11 ומעלה',14:'לגדולים'}[s.age]});
 var ps=pics?30:0,ox=17,oy=pics?64:52,k=Math.min(1,pics?(270-oy-(s.shape==='round'?0:24))/m.box[3]:1,(276-oy)/(m.box[3]));var g=S('g',{transform:'translate('+(105-88*k)+' '+(oy-m.box[1]*k)+') scale('+k+')'});
 var skip={},gs=gate(m,m.s),ge=gate(m,m.e),mid=function(i){var a=m.walls[i].d.match(/-?[\d.]+/g).map(Number);return m.walls[i];};
 // which outer wall is the door: the top one at the start, the bottom one at the end
 function door(l,top){var b=-1,bv=1e9;l.forEach(function(i){var e=S('path',{d:m.walls[i].d}),q=e.getPointAtLength?null:null,n=m.walls[i].d,yy,h;var c=m.cells[m.walls[i].a];var nums=n.match(/-?[\d.]+/g).map(Number);if(/H/.test(n)){yy=nums[1];}else if(/V/.test(n)){yy=(nums[1]+nums[2])/2;}else if(/A/.test(n)){yy=(nums[1]+nums[nums.length-1])/2;}else yy=(nums[1]+nums[3])/2;h=top?yy:-yy;if(h<bv){bv=h;b=i;}});return b;}
 var ds=door(gs,true),de=s.shape==='round'?-1:door(ge,false);if(ds>=0)skip[ds]=1;if(de>=0)skip[de]=1;
 var d='';m.walls.forEach(function(w,i){if(!m.open[i]&&!skip[i])d+=w.d;});
 if(ans){var pt='';m.way.forEach(function(c,i){pt+=(i?'L':'M')+m.cells[c].x.toFixed(2)+' '+m.cells[c].y.toFixed(2);});g.append(S('path',{d:pt,fill:'none',stroke:'#B9C0CB','stroke-width':Math.max(.9,m.q*.34),'stroke-linecap':'round','stroke-linejoin':'round'}));}
 g.append(S('path',{d:d,fill:'none',stroke:'#14171F','stroke-width':Math.max(.55,Math.min(1.5,m.q*.11)),'stroke-linecap':'round'}));v.append(g);
 var P=function(c){return[105-88*k+m.cells[c].x*k,oy-m.box[1]*k+m.cells[c].y*k];},a=P(m.s),b=P(m.e),top=oy-2,bot=oy+m.box[3]*k+2,arrow=function(x,y){return S('path',{d:'M'+x+' '+(y-9)+'V'+y+'M'+(x-2.6)+' '+(y-3)+'L'+x+' '+y+'L'+(x+2.6)+' '+(y-3),fill:'none',stroke:'#14171F','stroke-width':1,'stroke-linecap':'round','stroke-linejoin':'round'});};
 var X=function(x,w){return Math.max(15,Math.min(195-w,x-w/2));};
 if(pics){v.append(PR.img('kids_'+who+'.webp',X(a[0],28),top-29,28,28));if(s.shape==='round'){var z=m.q*k*1.9;v.append(PR.img('kids_'+WAY[who][1]+'.webp',b[0]-z/2,b[1]-z/2,z,z));}else v.append(PR.img('kids_'+WAY[who][1]+'.webp',X(b[0],24),Math.min(bot,252),24,24));}
 else{v.append(arrow(a[0],top));if(s.shape==='round')v.append(S('circle',{cx:b[0],cy:b[1],r:m.q*k*.35,fill:'#14171F'}));else v.append(arrow(b[0],bot+9));}
 return v;}
PR.start({key:'maze',ctl:[
 {k:'age',t:'גיל',d:6,v:[[4,'4 עד 5'],[6,'6 עד 7'],[8,'8 עד 10'],[11,'11 ומעלה'],[14,'לגדולים']]},
 {k:'shape',t:'צורה',d:'square',v:[['square','מלבן'],['round','עיגול'],['tri','משולש'],['hex','משושה']]},
 {k:'pic',t:'ציורים בהתחלה ובסוף',d:1,v:[[1,'כן'],[0,'חצים בלבד']]},
 {k:'num',t:'כמה מבוכים',d:1,v:[[1,'1'],[3,'3'],[5,'5'],[10,'10']]},
 {k:'ans',t:'דפי תשובות',d:1,v:[[1,'כן'],[0,'לא']]}],
 make:function(s,R){var p=[],q=[],who=R.sh(Object.keys(WAY));PR.data=[];for(var i=0;i<s.num;i++){var m=build(s,R),w=who[i%who.length];PR.data.push(m);p.push(sheet(m,s,false,w));if(s.ans)q.push(sheet(m,s,true,w));}return{pages:p.concat(q)};}});
})();
