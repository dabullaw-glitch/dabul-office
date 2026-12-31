/* Share.open({title,day,big,line,cta,url,pic,rows,dots,shape,best}): a result as a picture and as text.
 rows of codes, never answers: 1 lit, 2 moon, 0 shut, A B C D tables. dots = own text line. shape 'sq' = squares. pic = name in img/ or address. After dor-common.js it replaces shareText */
(function(){'use strict';
var S=window.Share={},PIC=S.PIC={dor:'d_dor.jpg',timeline:'d_time.jpg',map:'d_map.jpg',crossword:'d_cross.jpg',word:'d_word.jpg',groups:'d_groups.jpg',sudoku:'d_sudoku.jpg',challenge:'home_house_night.jpg'};
var COL={A:'#E8C75F',B:'#7FAFC6',C:'#D98A5F',D:'#B07A97'},FR='"Frank Ruhl Libre",serif',HE='Heebo,Arial,sans-serif',N=1080,NIGHT='14,16,22';
var CSS='.shr{border:1px solid rgba(217,164,65,.5);background:#14110E;color:#F2EADA;padding:16px;width:min(420px,calc(100vw - 24px));max-height:calc(100dvh - 16px);overflow:auto}.shr::backdrop{background:rgba(8,8,8,.78)}.shr[open]{animation:dp .22s ease-out}.shr h2{font:700 24px/1.2 '+FR+';color:#F3D488;outline:0}.shr .hd_{display:flex;align-items:center;justify-content:space-between;margin-bottom:10px}.shr .x_{width:44px;height:44px;margin:-6px 0 -6px -10px;background:none;border:0;color:#F2EADA;font-size:28px;line-height:1;cursor:pointer}.shr img{display:block;width:100%;aspect-ratio:1;max-height:58dvh;object-fit:contain;background:#0E1016}.shr .b_{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:14px}.shr .btn{padding:0 8px}.shr .w_{grid-column:1/-1}';
function css(){if(!$('#shrcss'))document.head.append(el('style',{id:'shrcss',text:CSS}));}
function dot(c){return c==='1'||COL[c]?'●':c==='2'?'◐':'○';}
S.text=function(o){var d=o.dots!==undefined?o.dots:(o.rows||[]).map(function(r){return r.map(dot).join('');}).join('\n');
 return[o.title+(o.day?(/[?!]$/.test(o.title)?'':',')+' יום '+o.day:''),o.big+(o.line?', '+o.line:'')].concat(d?d.split('\n').map(function(x){return'\u200f'+x;}):[],o.cta||[]).join('\n');};
function pic(u){return new Promise(function(r){if(!u)return r(null);var i=new Image();i.onload=function(){r(i);};i.onerror=function(){r(null);};i.src=/^(https?:|\/|blob:|data:)/.test(u)?u:BASE+'img/'+u;setTimeout(function(){r(i.naturalWidth?i:null);},5000);});}
function fonts(){var f=document.fonts;if(!f)return Promise.resolve();return Promise.race([Promise.all([f.load('900 90px "Frank Ruhl Libre"','אב'),f.load('800 90px Heebo','אב12'),f.load('600 40px Heebo','אב12'),f.load('500 40px Heebo','אב12')]).catch(function(){}),new Promise(function(r){setTimeout(r,2500);})]);}
function arch(g,x,y,w,h){g.beginPath();g.moveTo(x,y+h);g.lineTo(x,y+w/2);g.arc(x+w/2,y+w/2,w/2,Math.PI,0);g.lineTo(x+w,y+h);g.closePath();}
function gold(g,y,h){var q=g.createLinearGradient(0,y-h*.8,0,y+h*.1);['#FBE9B8','#E3B255','#C08A32'].forEach(function(c,i){q.addColorStop(i/2,c);});return q;}
function txt(g,t,x,y,size,o){o=o||{};g.save();g.direction='rtl';g.textAlign=o.al||'center';g.textBaseline='alphabetic';var f=function(){g.font=(o.w||600)+' '+size+'px '+(o.f||HE);};f();while(size>24&&g.measureText(t).width>(o.max||960)){size-=2;f();}g.fillStyle=o.c||'#fff';if(o.gold)g.fillStyle=gold(g,y,size);g.fillText(t,x,y);g.restore();return size;}
function cell(g,c,x,y,w,h,sq){g.save();if(sq){g.fillStyle=c==='1'?'#E3B255':'rgba(255,255,255,.1)';g.fillRect(x,y,w,h);g.restore();return;}
 arch(g,x,y,w,h);if(c==='1'){g.shadowColor='rgba(243,190,90,.75)';g.shadowBlur=w*.5;var q=g.createRadialGradient(x+w/2,y+h*.6,1,x+w/2,y+h*.6,h*.7);q.addColorStop(0,'#FFE9A8');q.addColorStop(1,'#E2A53C');g.fillStyle=q;g.fill();}
 else if(c==='2'){g.fillStyle='#5C8DBB';g.fill();g.clip();g.fillStyle='rgba(255,255,255,.55)';g.beginPath();g.arc(x+w/2,y+w*.42,w*.2,0,7);g.fill();}
 else if(COL[c]){g.fillStyle=COL[c];g.fill();}
 else{g.fillStyle='#262A34';g.fill();g.lineWidth=2.5;g.strokeStyle='#59606E';g.stroke();}g.restore();}
function pattern(g,rows,cx,cy,mw,mh,sq){var n=rows.length,m=Math.max.apply(null,rows.map(function(r){return r.length;})),k=sq?1:1.22,gx=sq?.1:.26,gy=sq?.1:.2,w=Math.min(mw/(m*(1+gx)-gx),mh/((n*(1+gy)-gy)*k),n===1?74:60),h=w*k,H=n*h*(1+gy)-h*gy;
 rows.forEach(function(r,j){var W=r.length*w*(1+gx)-w*gx;r.forEach(function(c,i){cell(g,String(c),cx+W/2-w-i*w*(1+gx),cy-H/2+j*h*(1+gy),w,h,sq);});});return H;}
S.draw=function(o){return Promise.all([pic(o.pic),fonts()]).then(function(a){var im=a[0],c=el('canvas',{width:N,height:N}),g=c.getContext('2d');g.fillStyle='rgb('+NIGHT+')';g.fillRect(0,0,N,N);
 var ph=620;if(im){var z=Math.max(N/im.width,ph/im.height),w=im.width*z,h=im.height*z;g.save();g.beginPath();g.rect(0,0,N,ph);g.clip();g.drawImage(im,(N-w)/2,(ph-h)*.4,w,h);g.restore();}
 var q=g.createLinearGradient(0,0,0,ph+2);[[0,.1],[.42,.14],[.72,.78],[1,1]].forEach(function(x){q.addColorStop(x[0],'rgba('+NIGHT+','+x[1]+')');});g.fillStyle=q;g.fillRect(0,0,N,ph+2);
 g.save();g.shadowColor='rgba(0,0,0,.7)';g.shadowBlur=30;txt(g,o.title,N/2,536,124,{w:900,f:FR,gold:1,max:980});g.restore();
 var run=o.run!==undefined?o.run:window.DAY&&DAY.run&&!o.best?DAY.run():0,sub=[o.day?'יום '+o.day:'',run>1?run+' ימים ברצף':''].filter(Boolean).join(', ');if(sub)txt(g,sub,N/2,596,38,{c:'#D5D9E1',w:500});
 var R=o.rows||[],side=R.length>2;
 if(side){pattern(g,R,282,768,430,290,o.shape==='sq');txt(g,o.big,770,o.line?774:800,104,{w:800,max:500});if(o.line)txt(g,o.line,770,842,40,{c:'#D5D9E1',w:500,max:500});}
 else{var y=R.length?724:o.line?770:800;txt(g,o.big,N/2,y,R.length?98:128,{w:800,max:940});if(o.line)txt(g,o.line,N/2,y+58,40,{c:'#D5D9E1',w:500,max:940});if(R.length)pattern(g,R,N/2,o.line?860:834,900,o.line?92:110);}
 g.fillStyle='rgba(217,164,65,.5)';g.fillRect(60,948,N-120,2);
 g.fillStyle='#fff';arch(g,970,982,50,56);g.fill();g.fillStyle='#D9A441';arch(g,983,1000,24,38);g.fill();txt(g,'מרפסת',952,1034,56,{w:800,al:'right'});
 if(o.cta)txt(g,o.cta,60,1030,42,{w:700,c:'#F3D488',al:'left',max:600});
 return c;});};
function copy(t){function old(){var a=el('textarea',{readonly:'','aria-hidden':'true',style:'position:fixed;top:0;opacity:0'});a.value=t;($('dialog[open]')||document.body).append(a);a.select();var k=false;try{k=document.execCommand('copy');}catch(e){}a.remove();return k;}
 return(navigator.clipboard&&window.isSecureContext?navigator.clipboard.writeText(t).then(function(){return true;},old):Promise.resolve(old()));}
S.open=function(o){css();var url=o.url||location.href.split('#')[0].split('?')[0],text=S.text(o),all=text+'\n'+url,file=null,blob=null,back=document.activeElement;
 var im=el('img',{alt:'תמונת התוצאה: '+text.split('\n').slice(0,2).join(', '),src:'data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw=='}),h=el('h2',{tabindex:'-1',text:'לשתף את התוצאה'});
 var save=el('button',{type:'button',class:'btn night',text:'לשמור תמונה',disabled:'',onclick:function(){if(!blob)return;var a=el('a',{href:im.src,download:'mirpeset.jpg'});d.append(a);a.click();a.remove();}});
 var cp=el('button',{type:'button',class:'btn night',text:'להעתיק',onclick:function(){copy(all).then(function(k){cp.textContent=k?'הועתק':'לא הצליח';setTimeout(function(){cp.textContent='להעתיק';},1800);});}});
 var wa=el('a',{class:'btn'+(navigator.share?' night':''),href:'https://wa.me/?text='+encodeURIComponent(all),target:'_blank',rel:'noopener',text:'וואטסאפ'});
 var go=navigator.share?el('button',{type:'button',class:'btn w_',text:'לשלוח',onclick:function(){var x={text:all};if(file&&navigator.canShare&&navigator.canShare({files:[file]}))x.files=[file];navigator.share(x).catch(function(e){if(e&&e.name!=='AbortError')copy(all).then(function(k){T(k?'הועתק. אפשר להדביק בהודעה':'לא הצליח');});});}}):null;
 if(!go)wa.classList.add('w_');
 var d=el('dialog',{class:'shr','aria-label':'שיתוף התוצאה'},[el('div',{class:'hd_'},[h,el('button',{type:'button',class:'x_','aria-label':'לסגור',text:'×',onclick:function(){d.close();}})]),im,el('div',{class:'b_'},[go||'',wa,cp,save])]);
 d.addEventListener('click',function(e){if(e.target===d)d.close();});d.addEventListener('close',function(){if(blob)URL.revokeObjectURL(im.src);d.remove();if(back&&back.isConnected)back.focus({preventScroll:true});});
 document.body.append(d);d.showModal();h.focus({preventScroll:true});
 return S.draw(o).then(function(c){return new Promise(function(r){c.toBlob(function(b){if(b&&d.isConnected){blob=b;try{file=new File([b],'mirpeset.jpg',{type:'image/jpeg'});}catch(e){}im.src=URL.createObjectURL(b);save.disabled=false;}r(b);},'image/jpeg',.9);});}).catch(function(){im.hidden=true;});};
if(window.shareText)window.shareText=function(t,url){var l=t.split('\n'),m=/^(.*?),?\s+יום (\d+)/.exec(l[0]),k=/games\/(\w+)/.exec(location.pathname),o={title:m?m[1]:l[0],day:m?+m[2]:0,url:url,pic:PIC[k&&k[1]]||'home_family.jpg',line:''},b=(l[1]||'').split(', '),pr=[];o.big=b[0];if(b[1])pr.push(b.slice(1).join(', '));
 l.slice(2).forEach(function(x){if(/^[●○◐]+$/.test(x))o.rows=[x.split('').map(function(c){return c==='●'?'1':c==='◐'?'2':'0';})];else if(/\?$/.test(x))o.cta=x;else pr.push(x);});if(/ניצחו|תיקו/.test(pr[pr.length-1]||'')){o.big=pr.pop();o.line=l[1];}else o.line=pr.join(', ');return S.open(o);};
})();
