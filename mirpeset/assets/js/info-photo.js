(function(){
var file=null,pic=null,max=1920,out=null,url='',job=0;
var kb=function(n){return n<1e6?Math.max(1,Math.round(n/1e3))+' קילו':(n/1e6).toFixed(1)+' מגה';},say=function(m){$('#phm').textContent=m;};
function load(f){return new Promise(function(ok,no){var i=new Image(),u=URL.createObjectURL(f);i.onload=function(){URL.revokeObjectURL(u);ok(i);};i.onerror=function(){URL.revokeObjectURL(u);no();};i.src=u;});}
function run(){if(!pic)return;var me=++job,W=pic.naturalWidth,H=pic.naturalHeight,k=max?Math.min(1,max/Math.max(W,H)):1,w=Math.max(1,Math.round(W*k)),h=Math.max(1,Math.round(H*k)),src=pic,sw=W,sh=H;
 // halving in steps keeps small text and edges clean
 while(sw/2>w){var a=document.createElement('canvas');a.width=Math.round(sw/2);a.height=Math.round(sh/2);a.getContext('2d').drawImage(src,0,0,a.width,a.height);src=a;sw=a.width;sh=a.height;}
 var c=document.createElement('canvas');c.width=w;c.height=h;var x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,w,h);x.imageSmoothingQuality='high';x.drawImage(src,0,0,w,h);
 c.toBlob(function(b){if(me!==job)return;if(!b){say('התמונה גדולה מדי למכשיר הזה. נסו גודל קטן יותר.');return;}out=b;if(url)URL.revokeObjectURL(url);url=URL.createObjectURL(b);$('#phi').src=url;$('#phw').hidden=false;$('#phb').hidden=false;
  var g=b.size<file.size;say('לפני: '+kb(file.size)+', '+W+' × '+H+'. אחרי: '+kb(b.size)+', '+w+' × '+h+'.'+(g?' קטן ב-'+Math.round((1-b.size/file.size)*100)+' אחוז.':' הקובץ לא נעשה קל יותר. נסו גודל או איכות נמוכים יותר.'));},'image/jpeg',+$('#phq').value/100);}
$('#ph').onchange=function(){var f=this.files[0];if(!f)return;say('פותח את התמונה');load(f).then(function(i){file=f;pic=i;$('#ph1').hidden=false;$('#phn').textContent='לבחור תמונה אחרת';run();}).catch(function(){pic=null;$('#ph1').hidden=true;$('#phw').hidden=true;$('#phb').hidden=true;say('הדפדפן לא מצליח לפתוח את הקובץ הזה. נסו תמונת JPG או PNG.');});};
$$('.chip[data-m]').forEach(function(b){b.onclick=function(){max=+b.dataset.m;$$('.chip[data-m]').forEach(function(x){x.setAttribute('aria-pressed',x===b);});run();};});
var tm;$('#phq').oninput=function(){$('#phqv').textContent=this.value;clearTimeout(tm);tm=setTimeout(run,150);};
$('#phd').onclick=function(){if(!out)return;var a=el('a',{href:url,download:file.name.replace(/\.[^.]*$/,'')+'-small.jpg'});document.body.append(a);a.click();a.remove();};
})();
