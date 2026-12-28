// QR code maker, own code. bytes in UTF-8, correction level M, versions 1 to 20
(function(){
var EC=[0,10,16,26,18,24,16,18,22,22,26,30,22,22,24,24,28,28,26,26,26],BL=[0,1,1,1,2,2,4,4,4,5,5,5,8,9,9,10,10,11,13,14,16],MAXV=20;
var EXP=[],LOG=[];(function(){var x=1;for(var i=0;i<255;i++){EXP[i]=x;LOG[x]=i;x<<=1;if(x&256)x^=0x11d;}for(i=255;i<512;i++)EXP[i]=EXP[i-255];})();
var mul=function(a,b){return a&&b?EXP[LOG[a]+LOG[b]]:0;};
function gen(n){var g=[1];for(var i=0;i<n;i++){var r=new Array(g.length+1).fill(0);for(var j=0;j<g.length;j++){r[j]^=g[j];r[j+1]^=mul(g[j],EXP[i]);}g=r;}return g;}
function rem(d,g){var r=d.concat(new Array(g.length-1).fill(0));for(var i=0;i<d.length;i++){var f=r[i];if(f)for(var j=0;j<g.length;j++)r[i+j]^=mul(g[j],f);}return r.slice(d.length);}
function raw(v){var r=(16*v+128)*v+64;if(v>=2){var n=Math.floor(v/7)+2;r-=(25*n-10)*n-55;if(v>=7)r-=36;}return r;}
function cap(v){return Math.floor(raw(v)/8)-EC[v]*BL[v];}
function align(v){if(v===1)return[];var n=Math.floor(v/7)+2,size=v*4+17,st=Math.ceil((size-13)/(n*2-2))*2,r=[6];for(var p=size-7;r.length<n;p-=st)r.splice(1,0,p);return r;}
window.qrMake=function(text){var b=Array.prototype.slice.call(new TextEncoder().encode(text)),v=1;while(v<=MAXV&&b.length*8+4+(v<10?8:16)>cap(v)*8)v++;if(v>MAXV)return null;
 var bits=[],put=function(x,n){for(var i=n-1;i>=0;i--)bits.push(x>>>i&1);};put(4,4);put(b.length,v<10?8:16);b.forEach(function(x){put(x,8);});var C=cap(v)*8;put(0,Math.min(4,C-bits.length));while(bits.length%8)bits.push(0);for(var pd=0xEC;bits.length<C;pd^=0xEC^0x11)put(pd,8);
 var d=[];for(var i=0;i<bits.length;i+=8)d.push(parseInt(bits.slice(i,i+8).join(''),2));
 // blocks
 var nb=BL[v],total=Math.floor(raw(v)/8),short=nb-total%nb,sl=Math.floor(total/nb),g=gen(EC[v]),B=[],E=[],k=0;for(i=0;i<nb;i++){var l=sl-EC[v]+(i<short?0:1),x=d.slice(k,k+l);k+=l;B.push(x);E.push(rem(x,g));}
 var out=[];for(i=0;i<=sl-EC[v];i++)B.forEach(function(x){if(i<x.length)out.push(x[i]);});for(i=0;i<EC[v];i++)E.forEach(function(x){out.push(x[i]);});
 var n=v*4+17,M=[],F=[];for(i=0;i<n;i++){M.push(new Uint8Array(n));F.push(new Uint8Array(n));}
 var set=function(r,c,x){M[r][c]=x?1:0;F[r][c]=1;};
 for(i=0;i<n;i++){set(6,i,i%2===0);set(i,6,i%2===0);}
 [[3,3],[3,n-4],[n-4,3]].forEach(function(p){for(var a=-4;a<=4;a++)for(var c=-4;c<=4;c++){var y=p[0]+a,z=p[1]+c,q=Math.max(Math.abs(a),Math.abs(c));if(y>=0&&y<n&&z>=0&&z<n)set(y,z,q!==2&&q!==4);}});
 var al=align(v),L=al.length;al.forEach(function(r,a){al.forEach(function(c,e){if((a===0&&e===0)||(a===0&&e===L-1)||(a===L-1&&e===0))return;for(var y=-2;y<=2;y++)for(var z=-2;z<=2;z++)set(r+y,c+z,Math.max(Math.abs(y),Math.abs(z))!==1);});});
 var fmt=function(m){var x=m,r=x;for(var i=0;i<10;i++)r=(r<<1)^((r>>>9)*0x537);var f=(x<<10|r)^0x5412,b=function(i){return f>>>i&1;};for(i=0;i<=5;i++)set(i,8,b(i));set(7,8,b(6));set(8,8,b(7));set(8,7,b(8));for(i=9;i<15;i++)set(8,14-i,b(i));for(i=0;i<8;i++)set(8,n-1-i,b(i));for(i=8;i<15;i++)set(n-15+i,8,b(i));set(n-8,8,1);};fmt(0);
 if(v>=7){var r=v;for(i=0;i<12;i++)r=(r<<1)^((r>>>11)*0x1F25);var vb=v<<12|r;for(i=0;i<18;i++){var a=n-11+i%3,e=Math.floor(i/3);set(e,a,vb>>>i&1);set(a,e,vb>>>i&1);}}
 // data in zigzag
 var t=0;for(var R=n-1;R>=1;R-=2){if(R===6)R=5;for(var y=0;y<n;y++)for(var j=0;j<2;j++){var c=R-j,up=((R+1)&2)===0,w=up?n-1-y:y;if(!F[w][c]&&t<out.length*8){M[w][c]=out[t>>>3]>>>(7-(t&7))&1;t++;}}}
 var MK=[function(r,c){return(r+c)%2===0;},function(r){return r%2===0;},function(r,c){return c%3===0;},function(r,c){return(r+c)%3===0;},function(r,c){return(Math.floor(r/2)+Math.floor(c/3))%2===0;},function(r,c){return r*c%2+r*c%3===0;},function(r,c){return(r*c%2+r*c%3)%2===0;},function(r,c){return((r+c)%2+r*c%3)%2===0;}];
 var flip=function(m){for(var r=0;r<n;r++)for(var c=0;c<n;c++)if(!F[r][c]&&MK[m](r,c))M[r][c]^=1;};
 var score=function(){var s=0,dark=0;for(var o=0;o<2;o++)for(var r=0;r<n;r++){var run=0,last=-1,str='';for(var c=0;c<n;c++){var x=o?M[c][r]:M[r][c];str+=x;if(x===last){run++;if(run===5)s+=3;else if(run>5)s++;}else{run=1;last=x;}}for(var q=0;q<=n-11;q++){var u=str.substr(q,11);if(u==='10111010000'||u==='00001011101')s+=40;}}
  for(r=0;r<n;r++)for(c=0;c<n;c++){dark+=M[r][c];if(r<n-1&&c<n-1&&M[r][c]===M[r+1][c]&&M[r][c]===M[r][c+1]&&M[r][c]===M[r+1][c+1])s+=3;}return s+Math.floor(Math.abs(dark*20-n*n*10)/(n*n))*10;};
 var best=0,bs=1e9;for(var m=0;m<8;m++){fmt(m);flip(m);var s=score();if(s<bs){bs=s;best=m;}flip(m);}fmt(best);flip(best);return{n:n,v:v,m:M};};
if(!$('#qc'))return;
var kind='t',cv=$('#qc'),cx=cv.getContext('2d'),good=false;
var esc=function(s){return s.replace(/([\\;,:"])/g,'\\$1');};
function draw(){var t=kind==='t'?$('#qt').value.trim():$('#qs').value?'WIFI:T:'+($('#qp').value?'WPA':'nopass')+';S:'+esc($('#qs').value)+';'+($('#qp').value?'P:'+esc($('#qp').value)+';':'')+';':'';
 var q=t?qrMake(t):null;good=!!q;$('#qd').disabled=!good;cx.fillStyle='#fff';cx.fillRect(0,0,cv.width,cv.height);
 $('#qm').textContent=!t?(kind==='t'?'הקוד יופיע כאן אחרי שתכתבו משהו.':'כתבו את שם הרשת.'):q?'הקוד מוכן.':'הטקסט ארוך מדי לקוד אחד. קצרו אותו.';cv.setAttribute('aria-label',q?'קוד QR של: '+(kind==='t'?t.slice(0,80):'רשת '+$('#qs').value):'אין עדיין קוד');
 if(!q)return;var s=Math.max(4,Math.floor(1024/(q.n+8))),z=s*(q.n+8);cv.width=cv.height=z;cx.fillStyle='#fff';cx.fillRect(0,0,z,z);cx.fillStyle='#000';for(var r=0;r<q.n;r++)for(var c=0;c<q.n;c++)if(q.m[r][c])cx.fillRect((c+4)*s,(r+4)*s,s,s);}
['#qt','#qs','#qp'].forEach(function(q){$(q).addEventListener('input',draw);});
$$('.chip[data-k]').forEach(function(b){b.onclick=function(){kind=b.dataset.k;$$('.chip[data-k]').forEach(function(x){x.setAttribute('aria-pressed',x===b);});$('#q-t').hidden=kind!=='t';$('#q-w').hidden=kind!=='w';draw();};});
$('#qd').onclick=function(){if(!good)return;cv.toBlob(function(b){var a=el('a',{href:URL.createObjectURL(b),download:'qr.png'});document.body.append(a);a.click();a.remove();setTimeout(function(){URL.revokeObjectURL(a.href);},2000);},'image/png');};draw();
})();
