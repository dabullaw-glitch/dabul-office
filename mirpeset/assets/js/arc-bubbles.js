// Glass bubbles: a hexagonal wall of glass, a bronze cannon, matching, falling, side walls
(function(){
var R=25,D=50,RH=43.3,COLS=10,FW=525,NAME=['red','blue','gold','violet','green'],SH={red:['#FF6B6B','#C4141B','#FFD0D0'],blue:['#5AB4FF','#1656C8','#CDE8FF'],gold:['#FFC24D','#C67A0C','#FFEFC4'],violet:['#C478FF','#7422B8','#EBD2FF'],green:['#5EE88A','#0E8A3C','#D0FFE0'],hive:['#F0BE5A','#8C5414','#FFEFC4'],pearl:['#fff','#C9CED9','#F3E9D0']};
/* shapes: . empty, letters a-e are colours of the level */
var LV=[
['aaaabbbbcc','aaabbbbccc','.aabbbccc.','..abbcc...'],
['a........b','ab......ba','abc....cba','.abc..cba.','..abccba..','...abba...'],
['....aa....','...abba...','..abccba..','.abccccba.','..abccba..','...abba...','....aa....'],
['aabbccaabb','a.b.c.a.b.','aabbccaabb','.a.b.c.a.b','aabbccaabb'],
['.aaa..aaa.','aabbaabbaa','abccbccba.','aabcccbaa.','.aabcbaa..','..aabaa...','...aaa....','....a.....'],
['ddd....ddd','d.dd..dd.d','ddd.cc.ddd','...cbbc...','ddd.cc.ddd','d.dd..dd.d','ddd....ddd'],
['abcdabcdab','a........b','bcdabcdabc','.........c','cdabcdabcd','d.........','dabcdabcda'],
['...aaaa...','..abbbba..','.abccccba.','abc.dd.cba','.abc..cba.','abc.dd.cba','.ab....ba.'],
['a.b.c.d.a.','ab.bc.cd.d','a.b.c.d.a.','ab.bc.cd.d','aabbccddaa','..e.e.e...','..eeeee...'],
['eeeeeeeeee','eaa.bb.cce','ea.a.b.c.e','eddd..aaae','.d.e..e.a.','..ddeeaa..'],
['....e.....','...eae....','..eabae...','.eabcbae..','eabcdcbae.','.abc.cba..','..ab.ba...','...a.a....'],
['abcdeabcde','babcdeabcd','c.........','dcbabcdeab','.........b','abcdeabcde','e.........','edcbaedcba']];
var S,sym=false,mode='new';
function cx(r,c){return S.x0+R+c*D+((r+S.par)%2?R:0);}
function cy(r){return S.top+R+r*RH+S.off;}
function build(G,lv){var rows=[],m=LV[lv-1],i,c,cols=Math.min(5,3+Math.floor(lv/3)),perm=NAME.slice().sort(function(){return Math.random()-.5;});
 if(m)rows=m.map(function(l){return l.split('').map(function(ch){return ch==='.'?null:{k:perm[ch.charCodeAt(0)-97]};});});
 else{var kind=lv%4,n=8;for(i=0;i<n;i++){var row=[];for(c=0;c<COLS;c++){var on=kind===0?true:kind===1?Math.abs(c-4.5)+i*.55<6:kind===2?(c+i)%5!==2:Math.sin(c*.9+lv)+Math.cos(i*1.1)>-.75;row.push(on||i===0?{k:perm[Math.floor((Math.sin(c*.55+lv*3)+Math.cos(i*.8+c*.2+lv)+2)/4*5+Math.random()*.9)%5]}:null);}rows.push(row);}}
 var want=lv<3?0:Math.min(11,6+Math.floor(lv*.5));while(rows.length<want){var pr=[];for(c=0;c<COLS;c++)pr.push({k:c&&Math.random()<.38?pr[c-1].k:perm[Math.floor(Math.random()*Math.min(5,3+Math.floor(lv/3)))]});rows.unshift(pr);}
 rows=rows.map(function(r){while(r.length<COLS)r.push(null);return r;});if(lv>=3){var hv=Math.min(4,1+Math.floor((lv-3)/2)),tr=0;while(hv>0&&tr++<200){var hr=1+Math.floor(Math.random()*(rows.length-1)),hc=Math.floor(Math.random()*COLS),hb=rows[hr]&&rows[hr][hc];if(hb&&hb.k!=='hive'){hb.k='hive';hv--;}}if(!S.hs){S.hs=1;G.after(1.6,function(){G.say('כוורת: מפוצצים לידה',1.7);});}}
 S.grid=rows;S.par=0;S.off=-rows.length*RH-60;S.miss=0;S.combo=0;S.lv=lv;S.maxMiss=lv<3?6:lv<7?5:lv<10?4:lv<16?3:2;S.ready=false;G.tween(S,{off:0},.9,'out',function(){S.ready=true;});
 floating().forEach(function(p){S.grid[p[0]][p[1]]=null;});load(G);load(G);G.say('שלב '+lv,1.3);}
function colors(){var l=[],i;S.grid.forEach(function(r){r.forEach(function(b){if(b&&b.k!=='hive'&&l.indexOf(b.k)<0)l.push(b.k);});});return l.length?l:NAME.slice(0,3);}
/* the next bubble prefers colours that can still be matched low on the wall */
function choose(G){var l=colors(),low=[],c,r;for(c=0;c<COLS;c++)for(r=S.grid.length-1;r>=0;r--)if(S.grid[r][c]){if(S.grid[r][c].k!=='hive')low.push(S.grid[r][c].k);break;}return low.length&&Math.random()<(S.lv<3?.6:S.lv<6?.35:.15)?G.pick(low):G.pick(l);}
function load(G){S.cur=S.next;S.next=choose(G);S.lt=0;}
function nb(r,c){var o=(r+S.par)%2;return[[r,c-1],[r,c+1],[r-1,o?c:c-1],[r-1,o?c+1:c],[r+1,o?c:c-1],[r+1,o?c+1:c]].filter(function(p){return p[0]>=0&&p[1]>=0&&p[1]<COLS;});}
function at(r,c){return S.grid[r]&&S.grid[r][c];}
function group(r,c){var k=at(r,c).k,q=[[r,c]],seen={},o=[];seen[r+','+c]=1;while(q.length){var p=q.pop();o.push(p);nb(p[0],p[1]).forEach(function(n){var b=at(n[0],n[1]),id=n[0]+','+n[1];if(b&&b.k===k&&!seen[id]){seen[id]=1;q.push(n);}});}return o;}
function floating(){var seen={},q=[],o=[];(S.grid[0]||[]).forEach(function(b,c){if(b){q.push([0,c]);seen['0,'+c]=1;}});while(q.length){var p=q.pop();nb(p[0],p[1]).forEach(function(n){var id=n[0]+','+n[1];if(at(n[0],n[1])&&!seen[id]){seen[id]=1;q.push(n);}});}S.grid.forEach(function(r,i){r.forEach(function(b,c){if(b&&!seen[i+','+c])o.push([i,c]);});});return o;}
function muzzle(){return{x:S.px+Math.cos(S.ang)*S.len,y:S.py+Math.sin(S.ang)*S.len};}
function hits(x,y,k){if(y>cy(S.grid.length-1)+k)return false;for(var r=0;r<S.grid.length;r++){var yy=cy(r);if(Math.abs(yy-y)>D)continue;for(var c=0;c<COLS;c++)if(S.grid[r][c]){var dx=cx(r,c)-x,dy=yy-y;if(dx*dx+dy*dy<k*k)return true;}}return false;}
function cell(x,y){var best=null,bd=1e9;for(var r=0;r<=S.grid.length;r++){var yy=cy(r);if(Math.abs(yy-y)>D*1.3)continue;for(var c=0;c<COLS;c++){if(at(r,c))continue;var ok=r===0||nb(r,c).some(function(n){return at(n[0],n[1]);});if(!ok)continue;var dx=cx(r,c)-x,dy=yy-y,d=dx*dx+dy*dy;if(d<bd){bd=d;best=[r,c];}}}return best;}
/* path of a shot: list of points and the cell where it stops */
var TC=null,TK='';
function guide(){var n=0;S.grid.forEach(function(r){r.forEach(function(b){if(b)n++;});});var k=S.ang.toFixed(4)+'|'+S.off.toFixed(1)+'|'+S.par+'|'+n+'|'+S.grid.length+'|'+S.x0+'|'+S.py;if(k!==TK){TK=k;TC=trace();}return TC;}
function trace(){var m=muzzle(),x=m.x,y=m.y,vx=Math.cos(S.ang)*6,vy=Math.sin(S.ang)*6,pts=[[x,y]],i,L=S.x0+R,Q=S.x0+FW-R;for(i=0;i<900;i++){x+=vx;y+=vy;if(x<L){x=2*L-x;vx=-vx;pts.push([L,y]);}else if(x>Q){x=2*Q-x;vx=-vx;pts.push([Q,y]);}if(y<=S.top+R+S.off||hits(x,y,D*.88))break;}pts.push([x,y]);return{pts:pts,cell:cell(x,y)};}
function lay(G){S.x0=(G.w-FW)/2;S.top=G.h>G.w?104:18;S.px=G.w/2;S.py=G.h-66;S.len=88;S.dead=Math.min(G.h-196,S.top+R*2+RH*(G.h>G.w?16:14)+4);}
function aim(x,y){var a=Math.atan2(Math.min(y-S.py,-12),x-S.px);S.ang=Math.max(-Math.PI+.2,Math.min(-.2,a));S.show=1;}
function shoot(G){if(S.shot||!S.ready||S.lost||S.hold>0)return;var m=muzzle();S.shot={k:S.cur,x:m.x,y:m.y,vx:Math.cos(S.ang)*1450,vy:Math.sin(S.ang)*1450,tr:[]};S.kick=1;S.shots++;G.burst(m.x,m.y,{n:8,kind:'smoke',color:['#E9DCC3','#B8A890'],speed:120,size:12,life:.5,grav:-60});G.burst(m.x,m.y,{n:7,kind:'spark',color:SH[S.cur],speed:320,size:4,life:.25,grav:0,ang:S.ang,spread:.8});G.sfx('place',.7);G.noise({d:.14,f:500,f2:140,v:.24});load(G);}
function swap(G){if(!S.next||S.shot)return;var t=S.cur;S.cur=S.next;S.next=t;S.lt=0;G.sfx('click');}
function shard(G,x,y,k){var s=SH[k];G.burst(x,y,{n:9,color:s,speed:300,size:6,life:.5,grav:620,kind:'leaf'});G.burst(x,y,{n:5,color:'#fff',speed:260,size:3,life:.35,grav:200,kind:'spark'});G.ring(x,y,{r:40,color:s[0],life:.28});}
function chime(G,i){var sc=[0,2,4,7,9,12,14,16,19,21,24];var f=523*Math.pow(2,sc[Math.min(10,i)]/12);G.tone({f:f,d:.32,v:.1,type:'sine'});G.tone({f:f*2.76,d:.14,v:.035,type:'sine'});G.noise({d:.05,f:5200,v:.06,q:2});}
function nudge(x,y,p){S.grid.forEach(function(r,i){r.forEach(function(b,c){if(!b)return;var dx=cx(i,c)-x,dy=cy(i)-y,d=Math.hypot(dx,dy);if(d<130&&d>1){b.vx=(b.vx||0)+dx/d*(1-d/130)*p;b.vy=(b.vy||0)+dy/d*(1-d/130)*p;b.ox=b.ox||0;b.oy=b.oy||0;}});});}
function settle(G,s){var p=cell(s.x,s.y);S.shot=null;if(!p){lost(G);return;}while(S.grid.length<=p[0])S.grid.push(new Array(COLS).fill(null));var x=cx(p[0],p[1]),y=cy(p[0]),b={k:s.k,ox:s.x-x,oy:s.y-y,vx:0,vy:0};S.grid[p[0]][p[1]]=b;nudge(x,y,170);
 var g;if(s.k==='pearl'){g=[];S.grid.forEach(function(r,i){r.forEach(function(q,c){if(q&&Math.hypot(cx(i,c)-x,cy(i)-y)<D*2.15)g.push([i,c]);});});G.shake(9);G.flash('#fff',.12);G.ring(x,y,{r:150,color:'#fff',life:.5});}else g=group(p[0],p[1]);
 if(g.length>=3||s.k==='pearl')pop(G,g,x,y);else{S.combo=0;S.miss++;G.sfx('land',1.7);if(S.miss>=S.maxMiss){S.miss=0;S.hold=.75;G.after(.22,function(){press(G);});}G.after(.05,function(){check(G);});}}
/* a hive opens when something pops beside it, and its bees burst the three nearest bubbles */
function hives(G,g){var has={},out=[],q=g.slice();g.forEach(function(p){has[p[0]+','+p[1]]=1;});while(q.length){var p=q.pop();nb(p[0],p[1]).concat([p]).forEach(function(n){var b=at(n[0],n[1]),id=n[0]+','+n[1];if(!b||b.k!=='hive'||has[id]===2)return;has[id]=2;var X=cx(n[0],n[1]),Y=cy(n[0]);if(!g.some(function(z){return z[0]===n[0]&&z[1]===n[1];}))out.push(n);var L=[];S.grid.forEach(function(r,i){r.forEach(function(o,c){if(o&&o.k!=='hive'&&!has[i+','+c])L.push([i,c,Math.hypot(cx(i,c)-X,cy(i)-Y)]);});});L.sort(function(a,b){return a[2]-b[2];}).slice(0,3).forEach(function(z){has[z[0]+','+z[1]]=1;out.push([z[0],z[1]]);S.bees.push({x:X,y:Y,tx:cx(z[0],z[1]),ty:cy(z[0]),t:0});});G.count('hive');G.tone({f:190,f2:240,d:.4,v:.1,type:'sawtooth'});G.pop(X,Y-20,'זזזז',{size:26,color:'#FFD36A'});});}return out;}
function pop(G,g,x,y){g=g.concat(hives(G,g));g.sort(function(a,b){return Math.hypot(cx(a[0],a[1])-x,cy(a[0])-y)-Math.hypot(cx(b[0],b[1])-x,cy(b[0])-y);});S.combo++;G.reach('combo',S.combo);if(S.combo%3===0&&S.miss)S.miss--;S.hold=.12+g.length*.03;var mult=Math.min(5,S.combo);
 g.forEach(function(p,i){var b=S.grid[p[0]][p[1]],X=cx(p[0],p[1]),Y=cy(p[0]);S.grid[p[0]][p[1]]=null;S.ghost.push({k:b.k,x:X,y:Y,t:-i*.035,i:i});});
 var pts=g.length*10*mult,f=floating();G.reach('drop',f.length);G.add(pts);G.pop(x,y-10,'+'+pts,{size:32+Math.min(18,g.length*2)});
 f.forEach(function(p){var b=S.grid[p[0]][p[1]];S.grid[p[0]][p[1]]=null;S.fall.push({k:b.k,x:cx(p[0],p[1]),y:cy(p[0]),vx:G.rnd(-70,70),vy:-G.rnd(30,190),r:0,vr:G.rnd(-3,3),d:G.rnd(0,.1)});});
 if(f.length){var fp=f.length*20*mult;G.add(fp);G.after(.35,function(){G.pop(G.w/2,S.dead-60,'+'+fp+' נפילה',{size:40,life:1.2});});}
 if(f.length>=7){S.slow=.28;G.say('מפל זכוכית',1.3);G.shake(6);}else if(S.combo>=3)G.say(S.combo+' ברצף',.9);
 if(S.combo%5===0||f.length>=16){S.next='pearl';G.count('pearl');G.after(.5,function(){G.say('קיבלתם פנינה',1.2);G.sfx('gem');});}
 G.after(.3,function(){if(!S.grid.some(function(r){return r.some(Boolean);}))won(G);else{while(S.grid.length&&!S.grid[S.grid.length-1].some(Boolean))S.grid.pop();fix(G);}});}
/* colours that left the wall must not stay in the cannon */
function fix(G){var l=colors();if(S.cur!=='pearl'&&l.indexOf(S.cur)<0)S.cur=choose(G);if(S.next!=='pearl'&&l.indexOf(S.next)<0)S.next=choose(G);}
function press(G){S.par=1-S.par;var row=[],l=colors(),c;for(c=0;c<COLS;c++)row.push({k:c&&Math.random()<.45?row[c-1].k:G.pick(l)});S.grid.unshift(row);S.off-=RH;G.tween(S,{off:0},.35,'bounce');G.sfx('hit',.8);G.shake(4);G.after(.4,function(){check(G);});}
function check(G){if(S.lost)return;while(S.grid.length&&!S.grid[S.grid.length-1].some(Boolean))S.grid.pop();if(S.grid.length&&S.top+R+(S.grid.length-1)*RH+R>S.dead+2)lost(G);}
function won(G){G.count('lvl');G.reach('at',S.lv+1);var bonus=100*S.lv;S.ready=false;G.add(bonus);G.sfx('win');G.say('השלב נקי',1.4);G.pop(G.w/2,G.h*.42,'+'+bonus,{size:50,life:1.4});for(var i=0;i<5;i++)(function(i){G.after(i*.16,function(){shard(G,S.x0+60+Math.random()*(FW-120),S.top+80+Math.random()*200,NAME[i]);chime(G,i*2);});})(i);
 var n=S.lv+1;if(n>(G.save.lv||1)){G.save.lv=n;G.keep();}G.after(1.5,function(){build(G,n);});}
function lost(G){if(S.lost)return;S.lost=1.6;S.slow=.6;S.ready=false;G.shake(8);G.sfx('break',.6);S.grid.forEach(function(r,i){r.forEach(function(b,c){if(b)S.fall.push({k:b.k,x:cx(i,c)+(b.ox||0),y:cy(i)+(b.oy||0),vx:G.rnd(-40,40),vy:G.rnd(-60,0),r:0,vr:G.rnd(-3,3),d:(S.grid.length-i)*.05+Math.random()*.1});});});S.grid=[];}
function update(G,dt0){var dt=dt0*S.slow,i,b;for(i=S.bees.length-1;i>=0;i--){b=S.bees[i];b.t+=dt0*2.4;if(b.t>1)S.bees.splice(i,1);}S.slow=G.damp(S.slow,1,1.7,dt0);S.lt=Math.min(1,S.lt+dt0*5);S.kick=G.damp(S.kick,0,9,dt0);if(S.hold>0)S.hold-=dt0;
 if(G.keys.left||G.keys.right){S.kv=Math.min(1.5,(S.kv||.35)+dt0*1.8);S.ang=G.clamp(S.ang+(G.keys.right?1:-1)*S.kv*dt0,-Math.PI+.2,-.2);S.show=1;}else S.kv=.35;
 var s=S.shot;if(s){s.tr.push(s.x,s.y);if(s.tr.length>22)s.tr.splice(0,2);for(i=0;i<2&&S.shot;i++){s.x+=s.vx*dt/2;s.y+=s.vy*dt/2;var L=S.x0+R,Q=S.x0+FW-R;if(s.x<L||s.x>Q){s.x=s.x<L?2*L-s.x:2*Q-s.x;s.vx=-s.vx;G.sfx('bounce',1.5);G.burst(s.x<G.w/2?S.x0:S.x0+FW,s.y,{n:6,kind:'spark',color:['#F3D488','#fff'],speed:180,size:3,life:.25});}
  if(s.y<=S.top+R+S.off||hits(s.x,s.y,D*.88))settle(G,s);else if(s.y>G.h+60)S.shot=null;}}
 for(i=S.ghost.length-1;i>=0;i--){b=S.ghost[i];var o=b.t;b.t+=dt0;if(o<0&&b.t>=0||o===0&&b.i===0&&!b.z){b.z=1;}if(b.t>=.07){shard(G,b.x,b.y,b.k);chime(G,b.i);S.ghost.splice(i,1);}}
 for(i=S.fall.length-1;i>=0;i--){b=S.fall[i];if(b.d>0){b.d-=dt;continue;}b.vy+=1500*dt;b.x+=b.vx*dt;b.y+=b.vy*dt;b.r+=b.vr*dt;if(b.x<S.x0+R||b.x>S.x0+FW-R){b.vx=-b.vx*.7;b.x=G.clamp(b.x,S.x0+R,S.x0+FW-R);}if(b.y>S.floor-18){if(!b.b&&!S.lost&&Math.random()<.5){b.b=1;b.y=S.floor-18;b.vy*=-.38;chime(G,G.int(0,6));}else{shard(G,b.x,b.y,b.k);if(i%2===0)chime(G,G.int(3,10));S.fall.splice(i,1);}}}
 S.grid.forEach(function(r){r.forEach(function(q){if(!q||q.ox===undefined)return;q.vx+=(-520*q.ox-19*q.vx)*dt0;q.vy+=(-520*q.oy-19*q.vy)*dt0;q.ox+=q.vx*dt0;q.oy+=q.vy*dt0;if(Math.abs(q.ox)+Math.abs(q.oy)<.05&&Math.abs(q.vx)+Math.abs(q.vy)<2)q.ox=undefined;});});
 if(S.lost){S.lost-=dt0;if(S.lost<=0){S.lost=9e9;G.over({title:'הבועות עברו את הקו',line:'הגעתם לשלב '+S.lv+'.',win:S.lv>=6,wait:.2,share:'הגעתי לשלב '+S.lv+' בבועות עם '+G.score+' נקודות. מי עובר אותי?'});}}
 G.hud('שלב '+S.lv);}
/* paint something heavy once, at the exact size of the screen */
var BAKE=null,BKEY='';
var PREV=null,PF=0,VIEW=['bg','bg2','bg3'];function view(G){var v=VIEW[Math.floor(((S.lv||1)-1)/3)%3];return G.img[v]?v:'bg';}
function bake(G,w,h,fn){var k=G.canvas.width/G.w,W=Math.ceil(w*k),H=Math.ceil(h*k),key=W+'x'+H+'x'+G.w.toFixed(1)+view(G);if(key!==BKEY){if(BAKE&&BAKE.width===W&&BAKE.height===H&&BKEY){PREV=BAKE;PF=1;}BKEY=key;BAKE=document.createElement('canvas');BAKE.width=W;BAKE.height=H;var c=BAKE.getContext('2d',{alpha:false});c.imageSmoothingQuality='high';c.scale(k,k);fn(c);}return BAKE;}
/* drawing. glass is drawn once to a small sheet at screen size */
var CC={},CK=0;
function glass(G){var k=Math.min(3,G.scale*(window.devicePixelRatio||1)),q=Math.round(D*k);if(q===CK)return;CK=q;NAME.concat('pearl','hive').forEach(function(n,i){var v=document.createElement('canvas');v.width=v.height=q;var x=v.getContext('2d'),f=G.frames.s[n];x.imageSmoothingQuality='high';if(n==='hive'){var hg=x.createRadialGradient(q*.4,q*.35,q*.05,q/2,q/2,q*.5);hg.addColorStop(0,'rgba(255,240,190,.95)');hg.addColorStop(.7,'rgba(240,190,90,.55)');hg.addColorStop(1,'rgba(140,84,20,.75)');x.fillStyle=hg;x.beginPath();x.arc(q/2,q/2,q*.485,0,6.3);x.fill();x.drawImage(G.img.hive,70,0,220,260,q*.13,q*.06,q*.74,q*.86);CC[n]=v;return;}x.drawImage(G.img.s,f[0],f[1],f[2],f[3],0,0,q,q);if(sym&&i<5){x.save();x.translate(q/2,q*.54);x.scale(q/50,q/50);x.strokeStyle='rgba(255,255,255,.95)';x.lineWidth=3;x.lineJoin='round';x.beginPath();if(i===0)x.arc(0,0,7,0,6.3);else if(i===1)x.rect(-6.5,-6.5,13,13);else if(i===2){x.moveTo(0,-8);x.lineTo(8,6);x.lineTo(-8,6);x.closePath();}else if(i===3){x.moveTo(-7,-7);x.lineTo(7,7);x.moveTo(7,-7);x.lineTo(-7,7);}else{x.moveTo(-8,0);x.lineTo(8,0);}x.stroke();x.restore();}CC[n]=v;});}
function ball(c,k,x,y,r,a){var s=(r||R)*2;if(a!==undefined)c.globalAlpha=a;c.drawImage(CC[k],x-s/2,y-s/2,s,s);if(a!==undefined)c.globalAlpha=1;}
function draw(G,c){glass(G);var s=Math.max(G.w/1088,G.h/1920),wide=G.w>G.h,ih=1920*s,iy=wide?G.clamp(G.h*.99-1700*s,G.h-ih,0):G.h-ih,i,r,q;
 var x0=S.x0,x1=S.x0+FW;c.drawImage(bake(G,G.w,G.h,function(c){
 c.drawImage(G.img[view(G)],(G.w-1088*s)*(wide?0:.62),iy,1088*s,ih);
 var g=c.createLinearGradient(0,0,0,S.dead);g.addColorStop(0,'rgba(12,12,34,.5)');g.addColorStop(1,'rgba(12,12,34,.16)');c.fillStyle=g;c.fillRect(wide?x0:0,0,wide?FW:G.w,S.dead);
 if(wide){c.fillStyle='rgba(8,8,20,.34)';c.fillRect(0,0,x0,G.h);c.fillRect(x1,0,G.w-x1,G.h);var e=c.createLinearGradient(0,0,0,G.h);e.addColorStop(0,'#F3D488');e.addColorStop(.6,'#B98532');e.addColorStop(1,'rgba(150,100,40,0)');c.fillStyle=e;c.fillRect(x0-2,0,2,G.h);c.fillRect(x1,0,2,G.h);}
 }),0,0,G.w,G.h);
 if(PREV){PF-=.02;if(PF<=0)PREV=null;else{c.globalAlpha=PF;c.drawImage(PREV,0,0,G.w,G.h);c.globalAlpha=1;}}
 /* line of no return */
 var low=S.grid.length*RH+S.top+8,near=low>S.dead-RH*2.2;c.save();c.setLineDash([2,10]);c.lineCap='round';c.lineWidth=2.5;c.strokeStyle=near?'rgba(255,150,120,'+(.65+.35*Math.sin(G.t*7))+')':'rgba(243,212,136,.8)';c.beginPath();c.moveTo(x0+6,S.dead);c.lineTo(x1-6,S.dead);c.stroke();c.restore();
 /* beam that presses down */
 var by=S.top+S.off-6;if(G.state!=='ready'){var bg=c.createLinearGradient(0,by-14,0,by+6);bg.addColorStop(0,'#5d3c1c');bg.addColorStop(.5,'#c99a4e');bg.addColorStop(1,'#4a2d12');c.fillStyle=bg;c.fillRect(x0,by-10,FW,14);c.fillStyle='rgba(10,8,20,.35)';c.fillRect(x0,by+4,FW,5);}
 /* guide */
 if(G.state==='play'&&S.ready&&!S.shot&&!S.lost&&(S.show>0||S.lv<2)){var t=guide(),m=0,off=(G.t*46)%19;c.fillStyle=SH[S.cur][2];for(i=1;i<t.pts.length;i++){var a=t.pts[i-1],b=t.pts[i],L=Math.hypot(b[0]-a[0],b[1]-a[1]),d;for(d=(off-m%19+19)%19;d<L;d+=19){if(m+d<34)continue;c.globalAlpha=Math.max(.3,.95-(m+d)/1500);c.beginPath();c.arc(a[0]+(b[0]-a[0])*d/L,a[1]+(b[1]-a[1])*d/L,3.1,0,6.3);c.fill();}m+=L;}c.globalAlpha=1;if(t.cell&&(t.cell[0]<S.grid.length+1)){var gx=cx(t.cell[0],t.cell[1]),gy=cy(t.cell[0]);ball(c,S.cur,gx,gy,R*.96,.36);c.lineWidth=2;c.strokeStyle='rgba(255,255,255,.75)';c.beginPath();c.arc(gx,gy,R-2,0,6.3);c.stroke();}}
 for(r=0;r<S.grid.length;r++){var y=cy(r);if(y<-R)continue;for(i=0;i<COLS;i++){q=S.grid[r][i];if(q)ball(c,q.k,cx(r,i)+(q.ox||0),y+(q.oy||0));}}
 /* a slow gleam that passes over the wall */
 if(!G.calm){c.globalCompositeOperation='lighter';var gl=(G.t*150)%1500-250;for(r=0;r<S.grid.length;r++)for(i=0;i<COLS;i++)if(S.grid[r][i]){var u=1-Math.abs(cx(r,i)-x0+r*30-gl)/60;if(u>0){c.globalAlpha=u*.28;ball(c,S.grid[r][i].k,cx(r,i),cy(r));}}c.globalAlpha=1;c.globalCompositeOperation='source-over';}
 S.bees.forEach(function(b){var e=b.t*b.t*(3-2*b.t),wv=Math.sin(b.t*22)*9*(1-b.t),X=b.x+(b.tx-b.x)*e+wv,Y=b.y+(b.ty-b.y)*e-Math.sin(b.t*3.14)*22;c.fillStyle='rgba(255,255,255,.75)';c.beginPath();c.ellipse(X-2,Y-7,4,7,-.5+Math.sin(G.t*70)*.4,0,6.3);c.ellipse(X+4,Y-7,4,7,.5-Math.sin(G.t*70)*.4,0,6.3);c.fill();c.fillStyle='#F2B632';c.beginPath();c.ellipse(X,Y,9,6.5,0,0,6.3);c.fill();c.fillStyle='#2A1A08';c.fillRect(X-2,Y-6,3,12);c.fillRect(X+4,Y-5,2.5,10);});
 S.ghost.forEach(function(b){var u=Math.max(0,b.t)/.07;ball(c,b.k,b.x,b.y,R*(1+u*.22));});
 /* cannon */
 var ang=S.ang+Math.PI/2,kick=S.kick*11,hh=150,f=G.frames.s.barrel,w=f[2]*hh/f[3],cw=168,cf=G.frames.s.cart,ch=cw*cf[3]/cf[2];
 var sh=c.createRadialGradient(0,0,10,0,0,110);sh.addColorStop(0,'rgba(8,4,10,.6)');sh.addColorStop(1,'rgba(8,4,10,0)');c.save();c.translate(S.px,S.py+56);c.scale(1,.16);c.fillStyle=sh;c.beginPath();c.arc(0,0,110,0,6.3);c.fill();c.restore();
 c.save();c.translate(S.px,S.py);c.rotate(ang);c.translate(0,kick);if(S.cur&&!S.lost){var lt=S.lt;ball(c,S.cur,0,-S.len+(1-lt)*46-3,R*(.55+.45*lt));}c.drawImage(G.img.s,f[0],f[1],f[2],f[3],-w/2,-hh*.595,w,hh);c.restore();
 c.drawImage(G.img.s,cf[0],cf[1],cf[2],cf[3],S.px-cw/2,S.py-ch*.38,cw,ch);
 /* next bubble waits on the stones */
 if(S.next&&G.state!=='ready'){var nx=S.px+128,ny=S.py+34;c.save();c.translate(nx+4,ny+19);c.scale(1,.25);c.fillStyle='rgba(8,4,10,.5)';c.beginPath();c.arc(0,0,20,0,6.3);c.fill();c.restore();ball(c,S.next,nx,ny,R*.8);G.text(c,'הבאה',nx,ny-34,{size:17,weight:600,color:'#F1E3C2',stroke:1});
  var left=S.maxMiss-S.miss;G.text(c,'עד לירידה',S.px-140,ny-34,{size:17,weight:600,color:'#F1E3C2',stroke:1});for(i=0;i<S.maxMiss;i++){c.beginPath();c.arc(S.px-140+(i-(S.maxMiss-1)/2)*17,ny-10,5.6,0,6.3);c.fillStyle=i<left?(left===1?'#FF8A70':'#F3D488'):'rgba(255,255,255,.22)';c.fill();}}
 S.fall.forEach(function(b){ball(c,b.k,b.x,b.y);});
 var p=S.shot;if(p){for(i=0;i<p.tr.length;i+=2)ball(c,p.k,p.tr[i],p.tr[i+1],R*(.35+.5*i/p.tr.length),.05+.22*i/p.tr.length);var st=Math.atan2(p.vy,p.vx);c.save();c.translate(p.x,p.y);c.rotate(st);c.scale(1.1,.93);c.rotate(-st);ball(c,p.k,0,0);c.restore();}}
function menu(G){var lv=G.save.lv||1,box=el('div',{});function row(l){var d=el('div',{class:'arc-menu'});var bs=l.map(function(o){return el('button',{type:'button','aria-pressed':o[1]()?'true':'false',text:o[0],onclick:function(){o[2]();bs.forEach(function(b,i){b.setAttribute('aria-pressed',l[i][1]()?'true':'false');});}});});bs.forEach(function(b){d.append(b);});box.append(d);}
 if(lv>1){mode='go';row([['להמשיך משלב '+lv,function(){return mode==='go';},function(){mode='go';}],['מהתחלה',function(){return mode==='new';},function(){mode='new';}]]);}
 row([['סימנים על הבועות',function(){return sym;},function(){sym=!sym;G.save.sym=sym?1:0;G.keep();CK=0;Arc.cur.size();}]]);return box;}
var GAME=Arc.game({key:'bubbles',title:'בועות',line:'מכוונים, יורים ומפוצצים שלוש באותו צבע.',fit:[FW,880],
 road:[['drop',4,11,'','להפיל # בועות בבת אחת','combo',2,7,'','# פיצוצים ברצף'],['combo',2,8,'','# פיצוצים ברצף','drop',4,9,'','# בועות בבת אחת'],['pearl',1,4,'להרוויח פנינה','להרוויח # פנינים','drop',4,9,'','# בועות בבת אחת'],['lvl',1,4,'לנקות מסך שלם','לנקות # מסכים','combo',2,8,'','# פיצוצים ברצף'],['score',800,10000,'','לצבור # נקודות','pearl',1,3,'פנינה אחת','# פנינים']],goals:[['lvl',1,'לנקות שלב שלם'],['drop',6,'להפיל 6 בועות בבת אחת'],['combo',3,'3 פיצוצים ברצף'],['pearl',1,'להרוויח פנינה'],['drop',12,'להפיל 12 בועות בבת אחת'],['lvl',4,'לנקות 4 שלבים בסיבוב אחד'],['combo',9,'9 פיצוצים ברצף'],['at',10,'להגיע לשלב 10'],['score',12000,'לצבור 12,000 נקודות']],menu:menu,
 later:{bg2:'ab_terrace2.jpg',bg3:'ab_terrace3.jpg'},images:{bg:'ab_terrace.jpg',hive:{src:'arq_hive.webp',frames:{h:[0,0,357,260]}},s:{src:'ab_glass.webp',frames:{red:[2,2,160,160],blue:[166,2,160,160],gold:[330,2,160,160],violet:[494,2,160,160],green:[658,2,160,160],pearl:[822,2,160,160],barrel:[2,166,174,612],cart:[180,166,549,416]}}},
 music:{bpm:80,root:220,lead:[0,null,7,null,12,null,7,null,3,null,7,null,10,null,7,null],bass:[0,null,null,null,null,null,null,null,-4,null,null,null,-2,null,null,null]},
 synced:function(G){if(!!G.save.sym!==sym){sym=!!G.save.sym;CK=0;}},
 start:function(G){S=G.st={grid:[],par:0,off:0,ghost:[],fall:[],bees:[],shot:null,cur:null,next:null,miss:0,maxMiss:6,combo:0,lv:1,ang:-Math.PI/2+.25,show:0,slow:1,kick:0,lt:1,hold:0,shots:0,ready:false,lost:0};lay(G);S.floor=G.h-26;if(G.el.classList.contains('arc-on')){build(G,mode==='go'?G.save.lv||1:1);if(mode==='go'&&S.lv>1)mode='go';}else{S.next='gold';S.cur='red';S.grid=LV[4].map(function(l){return l.split('').map(function(ch){return ch==='.'?null:{k:NAME[ch.charCodeAt(0)-97]};});});}},
 idle:function(G,dt){G.t+=dt;S.ang=-Math.PI/2+Math.sin(G.t*.6)*.5;},
 resize:function(G){lay(G);S.floor=G.h-26;},update:update,draw:draw,
 down:function(G,p){S.tap=null;if(Math.abs(p.x-S.px)<95&&p.y>S.py-60||Math.hypot(p.x-S.px-128,p.y-S.py-34)<44){S.tap=1;return;}aim(p.x,p.y);},
 move:function(G,p){if(S.tap){if(Math.hypot(p.dx,p.dy)>26)S.tap=null;else return;}aim(p.x,p.y);},
 up:function(G,p){if(S.tap){S.tap=null;swap(G);return;}if(p.y>S.py-14)return;aim(p.x,p.y);shoot(G);}});
if(GAME)GAME.cfg.keys=function(G,k,on){if(!on)return false;if(k==='space'||k==='up'||k==='enter'){shoot(G);return true;}if(k==='down'){swap(G);return true;}return k==='left'||k==='right';};
window.ArcBub={trace:trace,at:at,group:group,nb:nb};
})();
