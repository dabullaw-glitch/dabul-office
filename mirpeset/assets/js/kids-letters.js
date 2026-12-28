(function(){
var L=DATA.l,ln=$('#ln'),tr=$('#tr'),cv=$('#cv'),c=cv.getContext('2d'),wd=$('#wd'),back=$('#kdBack'),cur=-1,S=[],si=0,done=false,scale=1,ox=0,oy=0,raf=0,down=false,off=0,demo=null,scroll=0;
var INK=['#C2452D','#2F6FB0','#4F8A3C','#8A5AA8','#B9721A'];
function did(){return store.get('kids.letters',[]);}
function marks(){var d=did();$$('.kdcl').forEach(function(b,i){var h=d.indexOf(i)>=0;b.classList.toggle('did',h);var w=$('.w',b);if(h&&!w)b.firstElementChild.append(el('img',{class:'w',src:KD.pic(L[i][2]),alt:''}));});}
// every stroke becomes points, two units apart
function points(d){var p=document.createElementNS('http://www.w3.org/2000/svg','path');p.setAttribute('d',d);var n=p.getTotalLength(),k=Math.max(2,Math.round(n/2)),a=[];for(var i=0;i<=k;i++){var q=p.getPointAtLength(n*i/k);a.push([q.x,q.y]);}return a;}
function size(){var b=$('.kdcloth').getBoundingClientRect(),w=$('#cw'),r=352/411,hh=Math.min(b.height,b.width/r);w.style.height=hh+'px';$('.kdcloth').style.setProperty('--rope',hh*.095+'px');var d=Math.min(2.5,devicePixelRatio||1),q=w.getBoundingClientRect();cv.width=Math.round(q.width*d);cv.height=Math.round(q.height*d);scale=Math.min(cv.width*.72/100,cv.height*.70/128);ox=(cv.width-100*scale)/2;oy=cv.height*.225;}
function open(i){cancelAnimationFrame(raf);if(cur<0)scroll=ln.scrollTop;cur=(i+22)%22;var l=L[cur];ln.hidden=true;tr.hidden=false;$('#ci').src=$$('.kdcl img:not(.w)')[cur].getAttribute('src');$('#nm').textContent=l[1];cv.setAttribute('aria-label','האות '+l[1]+', עוברים עליה באצבע');history.replaceState(null,'','#'+(cur+1));reset();size();loop(0);say();}
function say(f){KD.say(L[cur][1]+'. '+L[cur][1]+' של '+KD.W[L[cur][2]][0],f);}
function reset(){S=L[cur][3].map(function(d){return{p:points(d),i:0};});si=0;done=false;demo=null;off=0;wd.className='kdword';wd.textContent='';}
function close(){cancelAnimationFrame(raf);cur=-1;tr.hidden=true;ln.hidden=false;marks();ln.scrollTop=scroll;history.replaceState(null,'',location.pathname);}
function path(a,n){c.beginPath();c.moveTo(ox+a[0][0]*scale,oy+a[0][1]*scale);for(var k=1;k<=n;k++)c.lineTo(ox+a[k][0]*scale,oy+a[k][1]*scale);if(!n)c.lineTo(ox+a[0][0]*scale+.1,oy+a[0][1]*scale);c.stroke();}
function loop(t){raf=requestAnimationFrame(loop);c.clearRect(0,0,cv.width,cv.height);c.lineCap=c.lineJoin='round';c.strokeStyle='#FFFDF6';c.lineWidth=17.5*scale;S.forEach(function(s){path(s.p,s.p.length-1);});c.strokeStyle='#E6DBC3';c.lineWidth=15*scale;c.globalAlpha=1;S.forEach(function(s){path(s.p,s.p.length-1);});
var col=INK[cur%5];
if(demo){demo.k+=KD.calm?1000:.75;var s=S[demo.s];s.i=Math.min(s.p.length-1,Math.floor(demo.k));if(s.i===s.p.length-1){if(demo.k>s.p.length+12){demo.s++;demo.k=0;if(demo.s>=S.length){demo=null;S.forEach(function(x){x.i=0;});si=0;}}}}
S.forEach(function(s,k){var live=demo?k<=demo.s:k<=si;if(!live||(!s.i&&k>=si&&!demo))return;c.strokeStyle=col;c.lineWidth=14.5*scale;path(s.p,s.i);c.strokeStyle='rgba(255,255,255,.22)';c.lineWidth=5*scale;c.save();c.translate(-2.6*scale,-2.6*scale);path(s.p,s.i);c.restore();});
if(done)return;var s=S[demo?demo.s:si];if(!s)return;
// small white dots run ahead and show the way
if(!demo&&!KD.calm)for(var j=0;j<4;j++){var f=((t/1700+j/4)%1),q=s.i+f*Math.min(26,s.p.length-1-s.i),a=s.p[Math.floor(q)];if(!a||s.p.length-1-s.i<5)continue;c.globalAlpha=Math.sin(f*Math.PI);c.fillStyle='#8A5A14';c.beginPath();c.arc(ox+a[0]*scale,oy+a[1]*scale,2.1*scale,0,7);c.fill();c.globalAlpha=1;}
var h=s.p[s.i],r=(7.6+(KD.calm?0:Math.sin(t/260)*(off>12?2.4:.9)))*scale;c.fillStyle='#fff';c.beginPath();c.arc(ox+h[0]*scale,oy+h[1]*scale,r+1.6*scale,0,7);c.fill();c.fillStyle='#D98E1F';c.beginPath();c.arc(ox+h[0]*scale,oy+h[1]*scale,r,0,7);c.fill();
if(S.length>1&&!s.i&&!demo){c.fillStyle='#22180A';c.font='800 '+9.5*scale+'px Heebo,sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText(si+1,ox+h[0]*scale,oy+h[1]*scale+.6*scale);}}
function at(e){var b=cv.getBoundingClientRect(),k=cv.width/b.width;return[((e.clientX-b.left)*k-ox)/scale,((e.clientY-b.top)*k-oy)/scale];}
function go(q){if(done||demo)return;var s=S[si],T=18,best=-1,bd=1e9;for(var j=s.i;j<=Math.min(s.p.length-1,s.i+13);j++){var d=Math.hypot(q[0]-s.p[j][0],q[1]-s.p[j][1]);if(d<bd){bd=d;best=j;}}
if(bd<T){off=0;if(best>s.i){if(Math.floor(best/9)>Math.floor(s.i/9))KD.fx('tap');s.i=best;}if(s.i>=s.p.length-4){s.i=s.p.length-1;next();}}else if(bd>27){off++;if(off===14){$('#nm').textContent='חוזרים לנקודה הכתומה';KD.say('חוזרים לנקודה');}}}
function next(){var s=S[si],p=s.p[s.p.length-1],b=cv.getBoundingClientRect(),k=b.width/cv.width;KD.burst(b.left+(ox+p[0]*scale)*k,b.top+(oy+p[1]*scale)*k);si++;$('#nm').textContent=L[cur][1];down=false;if(si<S.length){KD.fx('good');return;}
done=true;var l=L[cur],w=KD.W[l[2]][0],d=did(),first=d.indexOf(cur)<0;if(first){d.push(cur);store.set('kids.letters',d);}
wd.textContent='';wd.append(el('img',{src:KD.pic(l[2]),alt:''}),el('b',{},[el('i',{text:w[0]}),w.slice(1)]));wd.classList.add('kdin');KD.fx('win');
setTimeout(function(){KD.say(['יופי!','כל הכבוד!','איזה יופי!'][KD.rnd(3)]+' '+l[1]+' של '+w);},650);if(first)setTimeout(function(){KD.sticker(l[2]);},1700);$('#nx').focus({preventScroll:true});}
cv.addEventListener('pointerdown',function(e){demo=null;if(!done&&S[si]&&S[si].i&&S.some(function(s,k){return k>si&&s.i;}))reset();down=true;try{cv.setPointerCapture(e.pointerId);}catch(x){}go(at(e));e.preventDefault();});
cv.addEventListener('pointermove',function(e){if(!down)return;var l=e.getCoalescedEvents?e.getCoalescedEvents():[];(l.length?l:[e]).forEach(function(z){if(down)go(at(z));});});
['pointerup','pointercancel'].forEach(function(n){cv.addEventListener(n,function(){down=false;});});cv.addEventListener('touchstart',function(e){e.preventDefault();},{passive:false});
$$('.kdcl').forEach(function(b,i){b.onclick=function(){KD.fx('pop',i%8);open(i);};});
$('#nx').onclick=function(){open(cur+1);};$('#pv').onclick=function(){open(cur-1);};$('#hr').onclick=function(){say(true);};$('#ag').onclick=function(){reset();KD.fx('tap');};
$('#sh').onclick=function(){reset();demo={s:0,k:0};KD.fx('tap');};
back.addEventListener('click',function(e){if(cur>=0){e.preventDefault();close();}});addEventListener('keydown',function(e){if(e.key==='Escape'&&cur>=0)close();});
addEventListener('resize',function(){if(cur>=0)size();});marks();window.LT={state:function(){return{cur:cur,si:si,done:done,s:S.map(function(x){return[x.i,x.p.length];})};},toScreen:function(k){var b=cv.getBoundingClientRect(),z=b.width/cv.width;return S[k].p.map(function(p){return[b.left+(ox+p[0]*scale)*z,b.top+(oy+p[1]*scale)*z];});}};
KD.gate(function(){var h=parseInt(location.hash.slice(1),10);if(h>=1&&h<=22)open(h-1);else KD.say('בוחרים אות');});
})();
