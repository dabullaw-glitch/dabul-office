// painting engine for free drawing and for colouring pages. One canvas under the black lines
// new Paint({canvas,w,h,lines:url|null,change:fn}). Tools: fill, crayon, brush, water, marker, eraser, stamp
(function(){
function mk(w,h){var c=document.createElement('canvas');c.width=w;c.height=h;return c;}
function rgb(h){return[parseInt(h.slice(1,3),16),parseInt(h.slice(3,5),16),parseInt(h.slice(5,7),16)];}
function shade(c,k){return'rgb('+c.map(function(v){return Math.max(0,Math.min(255,Math.round(k>0?v+(255-v)*k:v*(1+k))));}).join(',')+')';}
// paper grain, always at the same place on the page, so crayon looks like crayon on real paper
var grains={};function noise(n){var a=new Float32Array(n*n),i;for(i=0;i<a.length;i++)a[i]=Math.random();for(var z=0;z<2;z++)a=soft(a,n);var lo=1,hi=0;for(i=0;i<a.length;i++){lo=Math.min(lo,a[i]);hi=Math.max(hi,a[i]);}for(i=0;i<a.length;i++)a[i]=(a[i]-lo)/(hi-lo);return a;}
function soft(a,n){var out=new Float32Array(n*n);for(var y=0;y<n;y++)for(var x=0;x<n;x++){var s=0;for(var j=-1;j<=1;j++)for(var k=-1;k<=1;k++)s+=a[((y+j+n)%n)*n+(x+k+n)%n]*(j||k?1:2);out[y*n+x]=s/10;}return out;}
var N=192,G1,G2;function grain(ctx,hex,dense){var key=hex+dense;if(!grains[key]){if(!G1){G1=noise(N);G2=noise(N);}var c=mk(N,N),x=c.getContext('2d'),d=x.createImageData(N,N),q=rgb(hex),t=dense?.33:.41;for(var i=0;i<N*N;i++){var g=G1[i],l=(G2[i]-.5)*46;d.data[i*4]=q[0]+l;d.data[i*4+1]=q[1]+l;d.data[i*4+2]=q[2]+l;d.data[i*4+3]=Math.max(0,Math.min(1,(g-t)*7+.5))*(dense?215:235);}x.putImageData(d,0,0);grains[key]=c;}return ctx.createPattern(grains[key],'repeat');}
window.Paint=function(o){var P=this,W=o.w,H=o.h,cv=o.canvas;cv.width=W;cv.height=H;var c=cv.getContext('2d'),old=mk(W,H),oc=old.getContext('2d'),sc=mk(220,220),sx=sc.getContext('2d'),mask=null,mb=null,lab=null,hist=[],D=null,st=null,anim=null;
P.tool=o.tool||'crayon';P.color='#E4572E';P.size=o.size||34;P.inside=true;P.stamp=null;P.dirty=false;
c.fillStyle='#fff';c.fillRect(0,0,W,H);oc.drawImage(cv,0,0);
function grow(x,y,r){r+=3;if(!D)D=[x-r,y-r,x+r,y+r];else{D[0]=Math.min(D[0],x-r);D[1]=Math.min(D[1],y-r);D[2]=Math.max(D[2],x+r);D[3]=Math.max(D[3],y+r);}}
function commit(){if(!D)return;var x=Math.max(0,Math.floor(D[0])),y=Math.max(0,Math.floor(D[1])),w=Math.min(W,Math.ceil(D[2]))-x,h=Math.min(H,Math.ceil(D[3]))-y;D=null;if(w<1||h<1)return;hist.push([x,y,oc.getImageData(x,y,w,h)]);var sum=0;for(var i=hist.length-1;i>=0;i--){sum+=hist[i][2].width*hist[i][2].height*4;if(sum>9e7&&i<hist.length-1){hist.splice(0,i+1);break;}}if(hist.length>40)hist.shift();oc.drawImage(cv,x,y,w,h,x,y,w,h);P.dirty=true;if(o.change)o.change(P);}
P.canUndo=function(){return hist.length>0;};
P.undo=function(){finish();var h=hist.pop();if(!h)return;c.putImageData(h[2],h[0],h[1]);oc.putImageData(h[2],h[0],h[1]);P.dirty=true;if(o.change)o.change(P);};
P.clear=function(){finish();c.globalAlpha=1;c.globalCompositeOperation='source-over';c.fillStyle='#fff';c.fillRect(0,0,W,H);D=[0,0,W,H];commit();};
P.load=function(url){return new Promise(function(r){var i=new Image();i.onload=function(){c.drawImage(i,0,0,W,H);oc.drawImage(cv,0,0);if(o.change)o.change(P);r(true);};i.onerror=function(){r(false);};i.src=url;});};
// ---- areas between the lines
P.lines=null;P.ready=!o.lines?Promise.resolve():new Promise(function(res,rej){var i=new Image();i.onload=function(){P.lines=i;areas(i);res();};i.onerror=rej;i.src=o.lines;});
function areas(img){var t=mk(W,H),x=t.getContext('2d',{willReadFrequently:true});x.drawImage(img,0,0,W,H);var d=x.getImageData(0,0,W,H).data,n=W*H,L=new Int32Array(n),q=new Int32Array(n),k=0,i;for(i=0;i<n;i++)if(d[i*4+3]>110)L[i]=-1;P.areas=[null];
for(i=0;i<n;i++){if(L[i])continue;k++;var a=0,b=0,x0=W,y0=H,x1=0,y1=0;q[b++]=i;L[i]=k;while(a<b){var p=q[a++],px=p%W,py=(p-px)/W;if(px<x0)x0=px;if(px>x1)x1=px;if(py<y0)y0=py;if(py>y1)y1=py;if(px&&!L[p-1]){L[p-1]=k;q[b++]=p-1;}if(px<W-1&&!L[p+1]){L[p+1]=k;q[b++]=p+1;}if(py&&!L[p-W]){L[p-W]=k;q[b++]=p-W;}if(py<H-1&&!L[p+W]){L[p+W]=k;q[b++]=p+W;}}P.areas.push([x0,y0,x1,y1,b]);}
// colour also goes under the black lines, so no white edge is left
var f=[];for(i=0;i<n;i++)if(L[i]===-1){var m=i%W;if((m&&L[i-1]>0)||(m<W-1&&L[i+1]>0)||(i>=W&&L[i-W]>0)||(i<n-W&&L[i+W]>0))f.push(i);}
for(var s=0;s<9&&f.length;s++){var g=[],set=[];f.forEach(function(p){if(L[p]!==-1)return;var m=p%W,v=(m&&L[p-1]>0&&L[p-1])||(m<W-1&&L[p+1]>0&&L[p+1])||(p>=W&&L[p-W]>0&&L[p-W])||(p<n-W&&L[p+W]>0&&L[p+W])||0;if(v)set.push(p,v);});for(i=0;i<set.length;i+=2)L[set[i]]=set[i+1];for(i=0;i<set.length;i+=2){var p2=set[i],m2=p2%W;if(m2&&L[p2-1]===-1)g.push(p2-1);if(m2<W-1&&L[p2+1]===-1)g.push(p2+1);if(p2>=W&&L[p2-W]===-1)g.push(p2-W);if(p2<n-W&&L[p2+W]===-1)g.push(p2+W);}f=g;}
lab=L;}
P.areaAt=function(x,y){if(!lab)return 0;x=Math.round(x);y=Math.round(y);for(var r=0;r<26;r+=2)for(var a=0;a<(r?16:1);a++){var u=Math.round(x+Math.cos(a*.3927)*r),v=Math.round(y+Math.sin(a*.3927)*r);if(u>=0&&v>=0&&u<W&&v<H&&lab[v*W+u]>0)return lab[v*W+u];}return 0;};
var lastK=0,lastC='';function cut(k,hex){if(lastK===k&&lastC===hex&&mask)return;lastK=k;lastC=hex;var b=P.areas[k],x=Math.max(0,b[0]-10),y=Math.max(0,b[1]-10),w=Math.min(W,b[2]+11)-x,h=Math.min(H,b[3]+11)-y,d=new ImageData(w,h),u=new Uint32Array(d.data.buffer),q=rgb(hex),v=(255<<24|q[2]<<16|q[1]<<8|q[0])>>>0;for(var j=0;j<h;j++)for(var i=0,s=(y+j)*W+x,t=j*w;i<w;i++)if(lab[s+i]===k)u[t+i]=v;mask=mk(w,h);mask.getContext('2d').putImageData(d,0,0);mb=[x,y,w,h];}
// fill one area. The colour runs out from the finger
P.fill=function(x,y,hex,fast){finish();var k=P.areaAt(x,y);if(!k)return 0;cut(k,hex);var b=mb,m=mask,R=Math.hypot(Math.max(x-b[0],b[0]+b[2]-x),Math.max(y-b[1],b[1]+b[3]-y))+4;D=[b[0],b[1],b[0]+b[2],b[1]+b[3]];
function full(){c.globalAlpha=1;c.globalCompositeOperation='source-over';c.drawImage(m,b[0],b[1]);commit();}
if(fast||matchMedia('(prefers-reduced-motion:reduce)').matches){full();return k;}
var t0=performance.now(),T=Math.min(420,160+R*.35);anim={end:full};(function step(t){if(!anim||anim.end!==full)return;var e=Math.min(1,(t-t0)/T);if(e>=1){anim=null;full();return;}e=1-(1-e)*(1-e);c.save();c.globalAlpha=1;c.globalCompositeOperation='source-over';c.beginPath();c.arc(x,y,Math.max(0,R*e),0,7);c.clip();c.drawImage(m,b[0],b[1]);c.restore();anim.r=requestAnimationFrame(step);})(t0);return k;};
function finish(){if(anim){var a=anim;anim=null;cancelAnimationFrame(a.r);a.end();}if(st)P.up();}
// ---- brushes. t = where to draw
function seg(t,l){var w=st.w,a=l[0],b=l[l.length-1];t.lineCap='round';t.lineJoin='round';function line(){t.beginPath();t.moveTo(a[0],a[1]);for(var i=1;i<l.length;i++)t.lineTo(l[i][0]+.01,l[i][1]);t.stroke();}
if(st.tool==='crayon'){t.globalAlpha=1;t.strokeStyle=st.g1;t.lineWidth=w;line();t.strokeStyle=st.g2;t.lineWidth=w*.55;line();}
else if(st.tool==='marker'||st.tool==='eraser'){t.globalAlpha=1;t.strokeStyle=st.tool==='eraser'?'#fff':st.hex;t.lineWidth=st.tool==='eraser'?w*1.3:w;line();}
else if(st.tool==='water'){t.globalAlpha=.055;var L=Math.hypot(b[0]-a[0],b[1]-a[1]),n=Math.max(1,Math.round(L/(w*.1)));for(var i=1;i<=n;i++){var x=a[0]+(b[0]-a[0])*i/n,y=a[1]+(b[1]-a[1])*i/n,r=w*(.72+Math.random()*.16);t.drawImage(st.tip,x-r,y-r,2*r,2*r);}t.globalAlpha=1;}
else{var nx=-Math.sin(st.ang),ny=Math.cos(st.ang);t.globalAlpha=.9;st.hair.forEach(function(h){var k=h[0]*w*.5*st.pr,px=h[3]===undefined?a[0]+nx*k:h[3],py=h[3]===undefined?a[1]+ny*k:h[4],ex=b[0]+nx*k,ey=b[1]+ny*k;t.strokeStyle=h[2];t.lineWidth=h[1]*w;t.beginPath();t.moveTo(px,py);t.lineTo(ex+.01,ey);t.stroke();h[3]=ex;h[4]=ey;});t.globalAlpha=1;}}
function put(l){var r=st.w*.95+2,x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;l.forEach(function(p){grow(p[0],p[1],r);x0=Math.min(x0,p[0]);y0=Math.min(y0,p[1]);x1=Math.max(x1,p[0]);y1=Math.max(y1,p[1]);});
// lines and dots go in one stroke, water and hairs piece by piece
function all(t){if(st.tool==='water'||st.tool==='brush')for(var i=1;i<l.length;i++)seg(t,[l[i-1],l[i]]);else seg(t,l);}
if(!st.area){all(c);return;}
// inside one area: paint on a side sheet, cut by the shape of the area, then lay it down
var x=Math.max(mb[0],Math.floor(x0-r)),y=Math.max(mb[1],Math.floor(y0-r)),w=Math.min(mb[0]+mb[2],Math.ceil(x1+r))-x,h=Math.min(mb[1]+mb[3],Math.ceil(y1+r))-y;if(w<1||h<1){if(st.tool==='brush')all(sx);return;}
if(sc.width<w||sc.height<h){sc.width=Math.max(sc.width,w+40);sc.height=Math.max(sc.height,h+40);}
sx.setTransform(1,0,0,1,0,0);sx.globalAlpha=1;sx.globalCompositeOperation='source-over';sx.clearRect(0,0,sc.width,sc.height);sx.setTransform(1,0,0,1,-x,-y);all(sx);sx.setTransform(1,0,0,1,0,0);sx.globalAlpha=1;sx.globalCompositeOperation='destination-in';sx.drawImage(mask,x-mb[0],y-mb[1],w,h,0,0,w,h);sx.globalCompositeOperation='source-over';c.drawImage(sc,0,0,w,h,x,y,w,h);}
P.down=function(x,y,pr){finish();if(P.tool==='fill')return P.fill(x,y,P.color);if(P.tool==='stamp'){if(!P.stamp)return;var i=P.stamp,s=P.size*6.2/Math.max(i.naturalWidth,i.naturalHeight),w=i.naturalWidth*s,h=i.naturalHeight*s;c.save();c.translate(x,y);c.rotate((Math.random()-.5)*.24);c.drawImage(i,-w/2,-h/2,w,h);c.restore();grow(x,y,Math.hypot(w,h)/2);commit();return 1;}
var q=rgb(P.color);st={tool:P.tool,hex:P.color,q:q,w:P.size,pr:1,ang:-.7,p:[x,y],m:[x,y],n:0,area:0};
if(st.tool==='crayon'){st.g1=grain(c,P.color,0);st.g2=grain(c,P.color,1);}
if(st.tool==='brush'){st.hair=[];var n=Math.max(7,Math.round(P.size/3.1));for(var j=0;j<n;j++){var u=n>1?j/(n-1)*2-1:0;st.hair.push([u*.92+(Math.random()-.5)*.06,(1.5+Math.random()*.9)/n,shade(q,(Math.random()-.5)*.26+(u<-.55?.12:u>.6?-.1:0))]);}}
if(st.tool==='water'){var t=st.tip=mk(96,96),z=t.getContext('2d'),g=z.createRadialGradient(48,48,6,48,48,47),k=q.join(',');g.addColorStop(0,'rgba('+k+',.75)');g.addColorStop(.72,'rgba('+k+',.85)');g.addColorStop(.88,'rgba('+k+',1)');g.addColorStop(1,'rgba('+k+',0)');z.fillStyle=g;z.fillRect(0,0,96,96);}
if(lab&&P.inside&&st.tool!=='eraser'){var ar=P.areaAt(x,y);if(ar){cut(ar,'#000000');st.area=ar;}}
if(st.tool!=='brush')put([[x,y],[x+.1,y+.1]]);return 1;};
P.move=function(x,y){if(!st)return;var d=Math.hypot(x-st.p[0],y-st.p[1]);if(d<1.5)return;var a=Math.atan2(y-st.p[1],x-st.p[0]);if(!st.n)st.ang=a;else{var f=Math.atan2(Math.sin(a-st.ang),Math.cos(a-st.ang));if(Math.abs(f)>1.9)f=Math.atan2(Math.sin(a+Math.PI-st.ang),Math.cos(a+Math.PI-st.ang));st.ang+=f*Math.min(.55,d/60);}st.n++;st.pr+=(Math.max(.72,1.12-d/260)-st.pr)*.25;
var m=[(st.p[0]+x)/2,(st.p[1]+y)/2],s=st.m,cx=st.p,L=Math.hypot(m[0]-s[0],m[1]-s[1]),n=Math.max(1,Math.min(14,Math.round(L/7))),l=[s];for(var i=1;i<=n;i++){var t=i/n,u=1-t,e=[u*u*s[0]+2*u*t*cx[0]+t*t*m[0],u*u*s[1]+2*u*t*cx[1]+t*t*m[1]];l.push(e);}put(l);st.m=m;st.p=[x,y];};
P.up=function(){if(!st)return;if(st.tool==='brush'&&!st.n){st.ang=0;put([[st.p[0]-st.w*.2,st.p[1]],[st.p[0]+st.w*.2,st.p[1]]]);}else if(st.n)put([st.m,st.p]);st=null;commit();};
P.busy=function(){return!!st||!!anim;};P.flush=finish;
// picture with lines, with a white margin
P.picture=function(pad){finish();pad=pad||0;var t=mk(W+pad*2,H+pad*2),x=t.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,t.width,t.height);x.drawImage(cv,pad,pad);if(P.lines)x.drawImage(P.lines,pad,pad,W,H);return t;};
P.paintOnly=function(){finish();return cv.toDataURL('image/jpeg',.86);};
// finger and mouse
var id=null;function at(e){var b=cv.getBoundingClientRect();return[(e.clientX-b.left)*W/b.width,(e.clientY-b.top)*H/b.height];}
cv.addEventListener('pointerdown',function(e){if(id!==null||e.button)return;id=e.pointerId;try{cv.setPointerCapture(id);}catch(x){}var p=at(e);P.down(p[0],p[1]);if(o.start)o.start(p);e.preventDefault();});
cv.addEventListener('pointermove',function(e){if(e.pointerId!==id)return;var l=e.getCoalescedEvents?e.getCoalescedEvents():[];(l.length?l:[e]).forEach(function(z){var p=at(z);P.move(p[0],p[1]);});});
function end(e){if(e.pointerId!==id)return;id=null;P.up();}cv.addEventListener('pointerup',end);cv.addEventListener('pointercancel',end);
cv.addEventListener('touchstart',function(e){e.preventDefault();},{passive:false});
};
// saves a canvas as a picture on the device. On iPhone and iPad the share sheet has "save image"
window.savePicture=function(canvas,name){return new Promise(function(res){canvas.toBlob(function(b){if(!b){res(false);return;}var ios=/iP(hone|ad|od)/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1),f=null;try{f=new File([b],name,{type:'image/png'});}catch(e){}
if(ios&&f&&navigator.canShare&&navigator.canShare({files:[f]})){navigator.share({files:[f]}).then(function(){res(true);},function(){res(null);});return;}
var u=URL.createObjectURL(b),a=el('a',{href:u,download:name});document.body.append(a);a.click();a.remove();setTimeout(function(){URL.revokeObjectURL(u);},20000);res(true);},'image/png');});};
})();
