/* sudoku-gen.js: boards from a number. SUD.make(seed, 'e'|'m'|'h') = {p:81 digits (0 = empty), s:81 digits, c:how many are given, r:hardest step needed}. The same number gives the same board everywhere.
 A board is accepted only when it can be solved by reasoning alone, so it has exactly one solution. Runs in the page, in a worker (postMessage [id,seed,level]) and in node. */
(function(G){'use strict';
var U=[],PE=[],BOX=[],i,j,k;for(i=0;i<81;i++){PE[i]=[];BOX[i]=((i/27|0)*3)+((i%9)/3|0);}
for(i=0;i<9;i++){var r=[],c=[],b=[];for(j=0;j<9;j++){r.push(i*9+j);c.push(j*9+i);b.push((i/3|0)*27+(i%3)*3+(j/3|0)*9+j%3);}U[i]=r;U[9+i]=c;U[18+i]=b;}
for(i=0;i<81;i++)for(j=0;j<81;j++)if(i!==j&&((i/9|0)===(j/9|0)||i%9===j%9||BOX[i]===BOX[j]))PE[i].push(j);
var BC=[];for(i=0;i<512;i++){for(k=0,j=i;j;j&=j-1)k++;BC[i]=k;}
function rnd(s){s|=0;return function(n){s=s+0x6D2B79F5|0;var t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)%n;};}
function mix(a,R){for(var i=a.length-1;i>0;i--){var j=R(i+1),t=a[i];a[i]=a[j];a[j]=t;}return a;}
// a full board
function full(R){var g=new Array(81).fill(0),rw=new Array(9).fill(0),cl=new Array(9).fill(0),bx=new Array(9).fill(0);
 (function go(){var best=-1,m=10,ms=0;for(var i=0;i<81;i++)if(!g[i]){var a=511&~(rw[i/9|0]|cl[i%9]|bx[BOX[i]]),n=BC[a];if(n<m){m=n;best=i;ms=a;if(n<2)break;}}if(best<0)return true;if(!m)return false;
  var o=[];for(var d=0;d<9;d++)if(ms>>d&1)o.push(d);mix(o,R);for(var k=0;k<o.length;k++){var v=1<<o[k];g[best]=o[k]+1;rw[best/9|0]|=v;cl[best%9]|=v;bx[BOX[best]]|=v;if(go())return true;g[best]=0;rw[best/9|0]&=~v;cl[best%9]&=~v;bx[BOX[best]]&=~v;}return false;})();return g;}
/* solves like a person, up to step `max`. steps: 1 the only place in a box, 2 the only place in a row or column, 3 the only digit for a cell, 4 a box points at a line, 5 pairs, 6 triples, 7 a rectangle of two lines (x-wing).
 gives the hardest step used, or 0 when it is stuck. n = how many times a step of 4 or more was needed */
function solve(p,max,info){var v=p.slice(),c=new Array(81),left=0,hard=0,cnt=0,i,j,u,d,q;
 for(i=0;i<81;i++){if(v[i]){c[i]=0;continue;}left++;var m=0,P=PE[i];for(j=0;j<20;j++)if(v[P[j]])m|=1<<v[P[j]]-1;c[i]=511&~m;if(!c[i])return 0;}
 function put(i,d){v[i]=d+1;c[i]=0;left--;var P=PE[i],x=~(1<<d);for(var j=0;j<20;j++)c[P[j]]&=x;}
 function hidden(a,z){for(var u=a;u<z;u++){var one=0,two=0,L=U[u],has=0;for(var j=0;j<9;j++){var x=c[L[j]];two|=one&x;one|=x;if(v[L[j]])has|=1<<v[L[j]]-1;}if((one|has)!==511)return -1;one&=~two;if(one){var bit=one&-one;for(j=0;j<9;j++)if(c[L[j]]&bit){put(L[j],BC[bit-1]);return 1;}}}return 0;}
 function drop(cells,not,m){var ch=0;for(var j=0;j<cells.length;j++){var x=cells[j];if(not.indexOf(x)<0&&c[x]&m){c[x]&=~m;ch=1;}}return ch;}
 function locked(){for(var u=0;u<27;u++)for(var d=0;d<9;d++){var w=[];for(var j=0;j<9;j++)if(c[U[u][j]]>>d&1)w.push(U[u][j]);if(w.length<2||w.length>3)continue;
   for(var t=0;t<27;t++){if(t===u||(u<18)===(t<18))continue;if(w.every(function(x){return U[t].indexOf(x)>=0;})&&drop(U[t],w,1<<d))return 1;}}return 0;}
 function naked(n){for(var u=0;u<27;u++){var o=U[u].filter(function(x){return c[x];});if(o.length<=n)continue;
   for(var a=0;a<o.length;a++)if(BC[c[o[a]]]<=n)for(var b=a+1;b<o.length;b++){var m=c[o[a]]|c[o[b]];if(BC[m]>n)continue;if(n===2){if(drop(o,[o[a],o[b]],m))return 1;}else for(var e=b+1;e<o.length;e++){var q=m|c[o[e]];if(BC[q]<=3&&drop(o,[o[a],o[b],o[e]],q))return 1;}}
   if(n===2)for(var d=0;d<9;d++)for(var f=d+1;f<9;f++){var mk=1<<d|1<<f,w=o.filter(function(x){return c[x]&mk;});if(w.length!==2||!w.every(function(x){return(c[x]&mk)===mk;}))continue;var ch=0;w.forEach(function(x){if(c[x]&~mk){c[x]=mk;ch=1;}});if(ch)return 1;}}return 0;}
 function wing(){for(var d=0;d<9;d++)for(var s=0;s<2;s++){var L=[];for(var u=0;u<9;u++){var w=[];for(var j=0;j<9;j++)if(c[U[s*9+u][j]]>>d&1)w.push(j);if(w.length===2)L.push([u,w]);}
   for(var a=0;a<L.length;a++)for(var b=a+1;b<L.length;b++)if(L[a][1][0]===L[b][1][0]&&L[a][1][1]===L[b][1][1]){var ch=0;L[a][1].forEach(function(k){U[(1-s)*9+k].forEach(function(x){var ln=s?x%9:x/9|0;if(ln!==L[a][0]&&ln!==L[b][0]&&c[x]>>d&1){c[x]&=~(1<<d);ch=1;}});});if(ch)return 1;}}return 0;}
 while(left){q=hidden(18,27);if(q<0)return 0;if(q){hard=Math.max(hard,1);continue;}
  if(max>1){q=hidden(0,18);if(q<0)return 0;if(q){hard=Math.max(hard,2);continue;}}
  if(max>2){q=0;for(i=0;i<81;i++)if(!v[i]){if(!c[i])return 0;if(BC[c[i]]===1){put(i,BC[c[i]-1]);q=1;break;}}if(q){hard=Math.max(hard,3);continue;}}
  if(max>3&&locked()){hard=Math.max(hard,4);cnt++;continue;}if(max>4&&naked(2)){hard=Math.max(hard,5);cnt++;continue;}if(max>5&&naked(3)){hard=Math.max(hard,6);cnt++;continue;}if(max>6&&wing()){hard=7;cnt++;continue;}return 0;}
 if(info)info.n=cnt;return hard||1;}
var LV={e:{max:2,to:39,ok:function(h,c){return c<=42;}},m:{max:3,to:30,ok:function(h,c){return h===3&&c<=34;}},h:{max:7,to:22,ok:function(h,c,n){return h>=5&&n>=2&&c<=30;}}};
function make(seed,lv){var L=LV[lv],best=null;for(var t=0;t<90;t++){var R=rnd(Math.imul(seed+1,2654435761)^Math.imul(t+1,40503)^lv.charCodeAt(0)*7919),s=full(R),p=s.slice(),o=[],c=81,i;for(i=0;i<41;i++)o.push(i);mix(o,R);
  for(i=0;i<41&&c>L.to;i++){var a=o[i],b=80-a,q=p.slice();q[a]=q[b]=0;if(solve(q,L.max)){p=q;c-=a===b?1:2;}}
  var f={},h=solve(p,L.max,f),x={p:p,s:s,c:c,r:h};if(L.ok(h,c,f.n))return x;var sc=h*10+f.n-c;if(!best||sc>best.k){x.k=sc;best=x;}}
 return best;}
// how many solutions, counted by trying everything (stops at two). for the proof only
function count(p){var g=p.slice(),n=0;(function go(){if(n>1)return;var best=-1,m=10,ms=0;for(var i=0;i<81;i++)if(!g[i]){var a=511,P=PE[i];for(var j=0;j<20;j++)if(g[P[j]])a&=~(1<<g[P[j]]-1);var k=BC[a];if(k<m){m=k;best=i;ms=a;if(k<2)break;}}if(best<0){n++;return;}for(var d=0;d<9;d++)if(ms>>d&1){g[best]=d+1;go();}g[best]=0;})();return n;}
G.SUD={make:make,solve:solve,count:count,peers:PE,box:BOX};
if(typeof WorkerGlobalScope!=='undefined'&&G instanceof WorkerGlobalScope)G.onmessage=function(e){var x=make(e.data[1],e.data[2]);G.postMessage([e.data[0],x]);};
})(typeof self!=='undefined'?self:globalThis);
