// קרב דמקה: rules and computer player. No page access, so the same file runs in the page, in the worker and in tests.
// board: 32 dark squares. s>>2 = row (0 is the stone home row), pieces: 1 stone, 2 stone king, -1 bronze, -2 bronze king
(function(G){
'use strict';
var NB=[],RAY=[],R=[],C=[],DR=[1,1,-1,-1],DC=[-1,1,-1,1];
function sq(r,c){return r<0||r>7||c<0||c>7||(r+c)&1?-1:r*4+(c>>1);}
for(var s=0;s<32;s++){R[s]=s>>2;C[s]=2*(s&3)+(R[s]&1);}
for(s=0;s<32;s++){NB[s]=[];RAY[s]=[];for(var d=0;d<4;d++){NB[s][d]=sq(R[s]+DR[d],C[s]+DC[d]);var y=[],r=R[s]+DR[d],c=C[s]+DC[d];while(sq(r,c)>=0){y.push(sq(r,c));r+=DR[d];c+=DC[d];}RAY[s][d]=y;}}

function start(fly){var b=new Array(32).fill(0);for(var i=0;i<12;i++){b[i]=1;b[31-i]=-1;}return{b:b,turn:1,fly:fly!==false,quiet:0,ply:0,seen:{}};}

// all capture chains of the piece on f. Every jumped figure leaves the board at once
function caps(b,f,p,fly,out){
 var side=p>0?1:-1,king=p===2||p===-2,path=[],got=[];
 b[f]=0;
 (function go(at){
  var more=false;
  for(var d=0;d<4;d++){
   if(king&&fly){
    var ray=RAY[at][d],i=0;while(i<ray.length&&b[ray[i]]===0)i++;
    if(i>=ray.length||b[ray[i]]*side>0)continue;
    var v=ray[i],pv=b[v];
    for(var j=i+1;j<ray.length&&b[ray[j]]===0;j++){more=true;b[v]=0;path.push(ray[j]);got.push(v);go(ray[j]);path.pop();got.pop();b[v]=pv;}
   }else{
    var n=NB[at][d];if(n<0||b[n]*side>=0)continue;var t=NB[n][d];if(t<0||b[t]!==0)continue;
    var pn=b[n];more=true;b[n]=0;path.push(t);got.push(n);go(t);path.pop();got.pop();b[n]=pn;
   }
  }
  if(!more&&path.length)out.push({f:f,p:path.slice(),c:got.slice()});
 })(f);
 b[f]=p;
}
function moves(st){
 var b=st.b,t=st.turn,out=[],s,p,d,n;
 for(s=0;s<32;s++)if(b[s]*t>0)caps(b,s,b[s],st.fly,out);
 if(out.length)return out;
 for(s=0;s<32;s++){p=b[s];if(p*t<=0)continue;
  if(p===t){for(d=t>0?0:2,n=d+2;d<n;d++){var q=NB[s][d];if(q>=0&&b[q]===0)out.push({f:s,p:[q],c:[]});}}
  else for(d=0;d<4;d++){var ray=RAY[s][d];for(var i=0;i<ray.length&&b[ray[i]]===0;i++){out.push({f:s,p:[ray[i]],c:[]});if(!st.fly)break;}}
 }
 return out;
}
function key(st){return st.b.join('')+(st.turn>0?'s':'z');}
// returns a new state, the old one is not touched
function play(st,m){
 var b=st.b.slice(),p=b[m.f],e=m.p[m.p.length-1],man=p===1||p===-1,n={b:b,turn:-st.turn,fly:st.fly,ply:st.ply+1,seen:{}};
 b[m.f]=0;m.c.forEach(function(x){b[x]=0;});
 n.crown=man&&R[e]===(p>0?7:0);b[e]=n.crown?p*2:p;
 n.quiet=man||m.c.length?0:st.quiet+1;
 if(n.quiet)for(var k in st.seen)n.seen[k]=st.seen[k];
 k=key(n);n.seen[k]=(n.seen[k]||0)+1;
 return n;
}
// null while the game goes on, else {win:1|-1|0, why}
var QUIET=50;
function result(st){
 var a=0;for(var s=0;s<32;s++)if(st.b[s]*st.turn>0)a++;
 if(!a)return{win:-st.turn,why:'empty'};
 if(!moves(st).length)return{win:-st.turn,why:'blocked'};
 if(st.seen[key(st)]>=3)return{win:0,why:'repeat'};
 if(st.quiet>=QUIET)return{win:0,why:'quiet'};
 return null;
}

/* ---------- computer ---------- */
var rs=987654321;function r32(){rs^=rs<<13;rs^=rs>>>17;rs^=rs<<5;return rs|0;}
var Z1=[],Z2=[];for(s=0;s<32;s++){Z1[s]=[];Z2[s]=[];for(d=0;d<5;d++){Z1[s][d]=r32();Z2[s][d]=r32();}Z1[s][2]=Z2[s][2]=0;}
var T1=r32(),T2=r32(),MASK=(1<<18)-1,tk,tv,td,tm;
function hash(b,t){var a=t>0?T1:0,c=t>0?T2:0;for(var s=0;s<32;s++){a^=Z1[s][b[s]+2];c^=Z2[s][b[s]+2];}return[a,c];}
var CEN=[];for(s=0;s<32;s++)CEN[s]=3.5-Math.max(Math.abs(R[s]-3.5),Math.abs(C[s]-3.5));
function evalB(b,fly){
 var v=0,a=0,z=0,ak=0,zk=0,KV=fly?290:150,s,p;
 for(s=0;s<32;s++){p=b[s];if(!p)continue;
  if(p===1){a++;v+=100+R[s]*3+(R[s]>4?(R[s]-4)*5:0)+CEN[s]*2;if(R[s]===0)v+=9;else{var x=NB[s][2],y=NB[s][3];if((x<0||b[x]>0)&&(y<0||b[y]>0))v+=4;}}
  else if(p===-1){z++;v-=100+(7-R[s])*3+(R[s]<3?(3-R[s])*5:0)+CEN[s]*2;if(R[s]===7)v-=9;else{var x2=NB[s][0],y2=NB[s][1];if((x2<0||b[x2]<0)&&(y2<0||b[y2]<0))v-=4;}}
  else if(p===2){ak++;v+=KV+CEN[s]*5+(fly&&R[s]===C[s]?14:0);}
  else{zk++;v-=KV+CEN[s]*5+(fly&&R[s]===C[s]?14:0);}
 }
 var n=a+z+ak+zk,diff=(a-z)+(ak-zk)*2.5;v+=diff*(24-n)*1.6;
 // a side that leads with kings walks toward the last enemies
 if(n<8&&Math.abs(diff)>=1){var lead=diff>0?1:-1,dist=0,k=0;for(s=0;s<32;s++)if(b[s]===2*lead)for(p=0;p<32;p++)if(b[p]*lead<0){dist+=Math.max(Math.abs(R[s]-R[p]),Math.abs(C[s]-C[p]));k++;}if(k)v-=lead*dist/k*4;}
 return v;
}
var STOP={},end,nodes,B,FLY,H,K,line;
function order(l,ply,best){for(var i=0;i<l.length;i++){var m=l[i],id=m.f*32+m.p[m.p.length-1];m.o=id===best?1e9:m.c.length?1e6+m.c.length*1000:K[ply]===id?9e5:H[id]||0;}l.sort(function(a,b){return b.o-a.o;});}
function doM(m){var p=B[m.f],e=m.p[m.p.length-1],u={p:p,x:[]};B[m.f]=0;for(var i=0;i<m.c.length;i++){u.x.push(B[m.c[i]]);B[m.c[i]]=0;}B[e]=p===1&&R[e]===7?2:p===-1&&R[e]===0?-2:p;return u;}
function unM(m,u){B[m.p[m.p.length-1]]=0;for(var i=0;i<m.c.length;i++)B[m.c[i]]=u.x[i];B[m.f]=u.p;}
function search(t,depth,al,be,ply,past){
 if((++nodes&1023)===0&&Date.now()>end)throw STOP;
 var h=hash(B,t),i;
 for(i=line.length-2;i>=0;i-=2)if(line[i][0]===h[0]&&line[i][1]===h[1])return 0;
 if(past&&past[h[0]+'.'+h[1]]>=1&&ply>0)return 0;
 var ix=(h[0]&MASK),hit=tk[ix*2]===h[0]&&tk[ix*2+1]===h[1],best=-1;
 if(hit){best=tm[ix];if(td[ix]>>2>=depth){var v=tv[ix],fl=td[ix]&3;if(fl===0||fl===1&&v>=be||fl===2&&v<=al)return v;}}
 var l=moves({b:B,turn:t,fly:FLY});
 if(!l.length)return-20000+ply;
 if(depth<=0&&(!l[0].c.length||ply>40))return evalB(B,FLY)*t+3;
 if(l.length===1&&ply<40)depth++;
 order(l,ply,best);
 var a0=al,bs=-1e9,bm=-1;line.push(h);
 for(i=0;i<l.length;i++){var m=l[i],u=doM(m),x;
  try{if(i&&be-al>1){x=-search(-t,depth-1,-al-1,-al,ply+1,past);if(x>al&&x<be)x=-search(-t,depth-1,-be,-al,ply+1,past);}else x=-search(-t,depth-1,-be,-al,ply+1,past);}finally{unM(m,u);}
  if(x>bs){bs=x;bm=m.f*32+m.p[m.p.length-1];}if(x>al)al=x;
  if(al>=be){if(!m.c.length){K[ply]=bm;H[bm]=(H[bm]||0)+depth*depth;}break;}}
 line.pop();
 tk[ix*2]=h[0];tk[ix*2+1]=h[1];tv[ix]=bs;tm[ix]=bm;td[ix]=(Math.min(60,Math.max(0,depth))<<2)|(bs>=be?1:bs<=a0?2:0);
 return bs;
}
// five levels: how deep it looks, how much it misjudges, how often it does not think at all
var LEVELS=[{d:1,noise:90,blind:.45},{d:2,noise:45,blind:.12},{d:4,noise:14,blind:0},{d:7,noise:3,blind:0,ms:1500},{d:40,noise:0,blind:0,ms:1500}];
function think(st,level,ms){
 var L=LEVELS[level-1],l=moves(st),rnd=Math.random;if(!l.length)return null;
 if(l.length===1)return{m:l[0],v:0,d:0,n:0};
 if(rnd()<L.blind)return{m:l[Math.floor(rnd()*l.length)],v:0,d:0,n:0};
 if(!tk){tk=new Int32Array((MASK+1)*2);tv=new Float64Array(MASK+1);td=new Int16Array(MASK+1);tm=new Int16Array(MASK+1);}
 tk.fill(0);td.fill(0);H={};K=[];nodes=0;B=st.b.slice();FLY=st.fly;
 var past={};for(var k in st.seen){var q=k.slice(0,-1),bb=[],i=0;while(i<q.length){if(q[i]==='-'){bb.push(-q[i+1]);i+=2;}else bb.push(+q[i++]);}var hh=hash(bb,k.slice(-1)==='s'?1:-1);past[hh[0]+'.'+hh[1]]=st.seen[k];}
 end=Date.now()+(ms||L.ms||4000);var best=l[0],bv=0,done=0,t=st.turn;
 l.forEach(function(m){m.n=(rnd()-.5)*2*L.noise;m.v=0;});
 for(var dep=1;dep<=L.d;dep++){
  line=[hash(B,t)];
  try{
   var al=-1e9,cur=null;
   for(i=0;i<l.length;i++){var u=doM(l[i]),v;try{v=L.noise?-search(-t,dep-1,-1e9,1e9,1,past)+l[i].n:-search(-t,dep-1,-1e9,-al,1,past);}finally{unM(l[i],u);}
    l[i].v=v;if(v>al){al=v;cur=l[i];}}
   best=cur;bv=al;done=dep;l.sort(function(a,b){return a===cur?-1:b===cur?1:b.v-a.v;});
  }catch(e){if(e!==STOP)throw e;break;}
  if(Math.abs(bv)>19000||!L.noise&&Date.now()>end-(ms||L.ms||4000)*.45)break;
 }
 return{m:{f:best.f,p:best.p,c:best.c},v:bv,d:done,n:nodes};
}
G.CKR={R:R,C:C,sq:sq,NB:NB,start:start,moves:moves,play:play,result:result,think:think,key:key,QUIET:QUIET};
if(typeof module!=='undefined')module.exports=G.CKR;
})(typeof self!=='undefined'?self:globalThis);
