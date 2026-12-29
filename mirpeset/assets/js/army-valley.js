// "Rock and fire": the valley. A painted map that is alive: fires, smoke, mist, scouts, expeditions, armies that walk on the roads. Valley({s:fn, pick:fn, home:fn}) is a place for the view
(function(){
var W=1920,Hh=1088,calm=AV.calm,E=window.AE,B=AV.B,IM=AV.IM;
var HOME=[[858,1096],[812,985],[742,905],[640,805]],HUB=[[698,692],[838,642],[905,600]];
var P=[[[560,775],[508,822],[440,918]],HUB,HUB.concat([[985,690],[1070,722],[1190,762]]),HUB.slice(0,2).concat([[700,592],[545,580],[440,602]]),HUB.slice(0,2).concat([[700,592],[545,580],[522,482],[385,392],[300,336]]),HUB.concat([[1040,586],[1185,580],[1440,588]]),HUB.concat([[1200,560],[1490,430],[1525,356],[1440,302],[1522,246],[1742,290]]),HUB.concat([[962,480],[1030,352],[960,308],[1172,248],[1108,208]]),[[560,775],[508,822],[420,850],[330,800],[215,765]]].map(function(l){return HOME.concat(l);});
var FIRES=[[337,888,.7],[905,562,1.2],[1382,788,1],[435,578,1],[262,268,.9],[1610,548,1],[1668,546,.9],[1705,546,1],[1742,278,.8],[1078,96,2],[1160,92,1.500],[1120,184,1]],SMOKE=[[1630,466,1],[1716,462,1.100],[1076,80,1.700],[1160,88,1.200],[905,548,.7],[1382,772,.6],[1742,262,.6]];
function at(l,p){var t=0,i,s=[];for(i=1;i<l.length;i++){s.push(Math.hypot(l[i][0]-l[i-1][0],l[i][1]-l[i-1][1]));t+=s[i-1];}var d=Math.max(0,Math.min(1,p))*t;for(i=0;i<s.length;i++){if(d<=s[i]||i===s.length-1){var q=Math.min(1,d/s[i]);return[l[i][0]+(l[i+1][0]-l[i][0])*q,l[i][1]+(l[i+1][1]-l[i][1])*q,l[i+1][0]-l[i][0]];}d-=s[i];}}

var GATE=[838,1062],BOSS=[165,742];
window.Valley=function(o){var x=null,T=0,air=AV.Air(260),go=null,V=null,pins=[],mk={},heads={},api;
/** a column of small figures on a road. p 0 = our camp, 1 = the other camp. sd 1: ours. back: they walk home */
function column(id,l,p,n,sd,kinds,back,size){var z=sd?'us':'foe',m=IM['a_set_'+z+'.webp'],i,h=null;if(!m)return null;var q0=at(l,p),H0=(34+q0[1]/Hh*30)*(size||1)*(V.w<700?1.15:1);x.globalCompositeOperation='lighter';x.globalAlpha=.6;x.drawImage(B.glow,q0[0]-80,q0[1]-70,160,120);x.globalCompositeOperation='source-over';x.globalAlpha=1;var L=0;for(i=1;i<l.length;i++)L+=Math.hypot(l[i][0]-l[i-1][0],l[i][1]-l[i-1][1]);var gap=H0*.42/L,fig=[];for(i=0;i<n;i++){var row=i%2,c=Math.floor(i/2),q=at(l,p+(back?1:-1)*c*gap*1.25);fig.push([q[0]+(row?H0*.16:-H0*.1),q[1]+(row?H0*.17:0),back?-q[2]:q[2],kinds[c%kinds.length],i]);}
fig.sort(function(a,b){return a[1]-b[1];});fig.forEach(function(f){var F=AT[z][f[3]-1][Math.floor(T*4.4+f[4]*.7)%2+1],H=(34+f[1]/Hh*30)*(size||1)*(V.w<700?1.15:1),s=H/213,up=Math.abs(Math.sin(T*6.9+f[4]))*1.6;x.globalAlpha=1;x.drawImage(B.shade,f[0]-H*.3,f[1]-H*.08,H*.6,H*.17);x.save();x.translate(f[0],f[1]-up);if(sd?f[2]>0:f[2]<0)x.scale(-1,1);x.drawImage(m,F[0],F[1],F[2],F[3],-F[4]*s,-F[3]*s,F[2]*s,F[3]*s);x.restore();if(Math.random()<.035)air.dust(f[0],f[1],1,.5);});
var a=at(l,p);AV.flag(x,z,a[0]+(a[2]>0!==!!back?6:-6),a[1]+2,H0*1.75,T,n,(a[2]>0)!==!!back?-1:1,H0*.95);heads[id]=[a[0],a[1]-H0*1.9];return a;}
function kinds(n){return[3,1,4,2].filter(function(u){return n[u]>0;});}
function draw(c,dt){x=c;var s=o.s(),n=Date.now(),im=IM['a_valley.jpg'];if(im)x.drawImage(im,0,0,W,Hh);heads={};
for(var i=0;i<5;i++){x.globalAlpha=.42;var X=(T*(7+i*3)+i*640)%2700-420;x.drawImage(B.mist,X,[250,640,930,840,420][i],660,130);}x.globalAlpha=1;
// our own gate, at the foot of the picture
var g=IM['a_c_wall_'+CampScene.stage(Math.max(1,s.b.wall))+'.webp'];if(g){var w=300,h=w*g.height/g.width;x.save();x.globalAlpha=1;x.drawImage(B.shade,GATE[0]-190,GATE[1]-60,380,110);x.filter='none';if(!g.t)g.t=AV.tint(g,[196,150,150]);x.drawImage(g.t,GATE[0]-w/2,GATE[1]-h,w,h);x.restore();AV.flag(x,'us',GATE[0]-104,GATE[1]-20,120,T,1,1,76);}
var bz=E.bossNow(s,n),bi=bz&&IM['a_bs'+(bz.i+1)+'_'+(bz.dead?3:1)+'.webp'];if(bz&&!bi&&!IM['q'+bz.i+bz.dead]){IM['q'+bz.i+bz.dead]=1;AV.load('a_bs'+(bz.i+1)+'_'+(bz.dead?3:1)+'.webp');}if(bi){var bh=bz.dead?62:112,bw=bi.width/bi.height*bh,bb=1+(bz.dead?0:Math.sin(T*1.6)*.015);x.drawImage(B.shade,BOSS[0]-bw*.6,BOSS[1]-20,bw*1.2,40);if(!bz.dead){x.globalCompositeOperation='lighter';x.globalAlpha=.4+.12*Math.sin(T*3);x.drawImage(B.glow,BOSS[0]-110,BOSS[1]-140,220,200);x.globalCompositeOperation='source-over';x.globalAlpha=1;}x.drawImage(bi,BOSS[0]-bw/2,BOSS[1]-bh*bb,bw,bh*bb);}
if(s.scout){var sc=s.scout,q=1-(sc.end-n)/sc.dur;column('scout',P[sc.r],q<.5?q*2:2-q*2,2,1,[2],q>=.5,.86);}
if(s.trip){var t=1-(s.trip.end-n)/s.trip.dur;column('trip',P[3],.15+.45*(t<.5?t*2:2-t*2),6,1,kinds(s.trip.n),t>=.5,.9);}
if(s.inc){var d=Math.max(0,Math.min(1,(s.inc.at-n)/(180*6e4)));column('inc',P[s.inc.r],.07+d*.9,Math.min(16,6+Math.floor(E.sum(s.inc.army)/8)),0,kinds(s.inc.army),true);}
if(go){var a=column('go',P[go.i],Math.min(1,go.t)*.95,go.n,1,go.k,false,1.12);if(a&&V)V.follow({x:a[0],y:a[1]-30,z:V.minZ()*1.7},dt,go.t<.12?5:2.6);}
x.globalCompositeOperation='lighter';FIRES.forEach(function(f,i){var a=.85+.15*Math.sin(T*10+i*2.3)+.08*Math.sin(T*23+i),R=(f[1]<300?38:52)*f[2]*a;x.globalAlpha=.75;x.drawImage(B.glow,f[0]-R,f[1]-R,R*2,R*2);if(Math.random()<dt*7)air.flame(f[0],f[1]+3,f[1]<300?.3*f[2]:.5*f[2]);});x.globalCompositeOperation='source-over';x.globalAlpha=1;
SMOKE.forEach(function(f){if(Math.random()<dt*1.9)air.smoke(f[0],f[1],.6*f[2]);});air.draw(x,.9,16/V.z);
Object.keys(mk).forEach(function(k){var h=heads[k],m=mk[k];if(h){m.x=h[0];m.y=h[1];V.touch();}});}
function update(dt){T+=dt;air.step(dt);if(go){go.t+=dt/go.l;if(go.t>=1&&go.f){var f=go.f;go.f=null;f();}}}
api={BOSS:BOSS,W:W,H:Hh,max:1.9,P:P,GATE:GATE,ready:function(){var s=o.s();return Promise.all(['a_valley.jpg','a_set_us.webp','a_set_foe.webp','a_flag_us.jpg','a_flag_foe.jpg','a_c_wall_'+CampScene.stage(Math.max(1,s.b.wall))+'.webp'].map(AV.load));},
enter:function(v){V=v;go=null;if(o.enter)o.enter(v);},draw:draw,update:update,tap:function(X,Y){if(o.tap)o.tap(X,Y);},pos:function(i){return[E.RIV[i].pos[0]/100*W,E.RIV[i].pos[1]/100*Hh];},
/** small signs that walk with the columns: {inc:tag, scout:tag, trip:tag} */
signs:function(m){mk=m;},where:function(){var s=o.s(),d=Math.max(0,Math.min(1,(s.inc.at-Date.now())/(180*6e4)));return at(P[s.inc.r],.07+d*.9);},has:function(k){return!!heads[k];},
/** the army leaves for camp i. a touch jumps to the end */
march:function(i,n){return new Promise(function(ok){go={i:i,t:0,l:calm?.6:3.2+(i>7?2:E.RIV[i].dist)*.25,n:Math.max(4,Math.min(26,Math.ceil(E.sum(n)/2.5)+2)),k:kinds(n),f:ok};AS.march();AS.march(1.5);AS.march(3);AS.drum();});},skip:function(){if(go&&go.f)go.t=Math.max(go.t,.93);}};return api;};
window.Valley.P=P;window.Valley.at=at;
})();
