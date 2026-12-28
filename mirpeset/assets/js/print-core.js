/* printables: everything the six workshops share. A sheet is one SVG of 210 x 297 (millimetres). Nothing here uses innerHTML: names and words are typed by people.
 PR.start({key, ctl:[...], make:function(s,R){return {pages:[svg,...], note:'', ready:Promise}}})
 ctl: {k,t,d,v:[[value,label],...],when:fn(s)}  or {k,t,d,type:'text'|'area',ph,max,when}. s = the choices. R = random numbers of this sheet (R() 0..1, R.i(n), R.sh(list)) */
(function(){'use strict';
var NS='http://www.w3.org/2000/svg',PR=window.PR={W:210,H:297,INK:'#14171F'};
PR.S=function(t,a,k){var n=document.createElementNS(NS,t);for(var p in a||{})if(a[p]!==undefined&&a[p]!==null)n.setAttribute(p,a[p]);if(typeof k==='string'||typeof k==='number')n.textContent=k;else(k||[]).forEach(function(c){if(c)n.append(c);});return n;};
var S=PR.S;
PR.rnd=function(seed){var h=seed>>>0;function r(){h=h+0x6D2B79F5|0;var t=Math.imul(h^h>>>15,1|h);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;}
 r.i=function(n){return Math.floor(r()*n);};r.sh=function(l){l=l.slice();for(var i=l.length-1;i>0;i--){var j=r.i(i+1),x=l[i];l[i]=l[j];l[j]=x;}return l;};return r;};
/* text. o: size, weight, anchor (start = right side in Hebrew), fill, dir */
PR.text=function(x,y,t,o){o=o||{};return S('text',{x:x,y:y,'font-size':o.size||5,'font-weight':o.weight||400,'text-anchor':o.anchor||'middle',fill:o.fill||PR.INK,direction:o.dir||'rtl','unicode-bidi':o.dir?'isolate':undefined,style:o.style},String(t));};
PR.line=function(a,b,c,d,w,col){return S('line',{x1:a,y1:b,x2:c,y2:d,stroke:col||PR.INK,'stroke-width':w||.3});};
var cv;/* width of a text in the units of the sheet */
PR.width=function(t,size,weight){cv=cv||document.createElement('canvas').getContext('2d');cv.font=(weight||400)+" 100px Heebo, Arial, sans-serif";return cv.measureText(t).width*size/100;};
PR.fit=function(t,size,max,weight){var w=PR.width(t,size,weight);return w>max?size*max/w:size;};
/* empty sheet: title, name and date, small mark at the foot. o: title, sub, name:false, foot (words at the foot, on the other side) */
PR.sheet=function(o){var s=S('svg',{viewBox:'0 0 210 297',role:'img','aria-label':o.title||'דף להדפסה'}),y=22;
 s.append(S('rect',{width:210,height:297,fill:'#fff'}));
 if(o.title)s.append(PR.text(195,y,o.title,{size:PR.fit(o.title,8.4,o.name===false?180:108,800),weight:800,anchor:'start'}));
 if(o.name!==false){s.append(PR.text(80,y-.4,'שם',{size:4,anchor:'start'}),PR.line(48,y+.6,72,y+.6),PR.text(44,y-.4,'תאריך',{size:4,anchor:'start'}),PR.line(15,y+.6,32,y+.6));}
 if(o.sub)s.append(PR.text(195,y+8,o.sub,{size:PR.fit(o.sub,4.6,180),anchor:'start',fill:'#3A414D'}));
 var g=S('g',{transform:'translate(15 283.400) scale(.24)'});g.append(S('path',{d:'M3 21V11a9 9 0 0 1 18 0v10z',fill:'#14171F'}),S('path',{d:'M7.500 21V11.500a4.500 4.500 0 0 1 9 0V21z',fill:'#fff'}));
 s.append(g,PR.text(21.500,288.300,'מרפסת',{size:3.8,weight:700,anchor:'end'}));if(o.foot)s.append(PR.text(195,288.300,o.foot,{size:3.6,anchor:'start',fill:'#565E6C'}));return s;};
PR.img=function(n,x,y,w,h){return S('image',{href:BASE+'img/'+n,x:x,y:y,width:w,height:h,preserveAspectRatio:'xMidYMid meet'});};
/* ---- the workshop ---- */
PR.start=function(o){var K='print.'+o.key,box=$('#prs'),ctl=$('#prc'),saved=store.get(K,{})||{},st={},seed=0,cur=0,n=0,tm=0,rows=[];
 var ctls=o.ctl;ctls.forEach(function(c){var v=saved[c.k],ok=c.type?typeof v==='string':c.v.some(function(x){return x[0]===v;});st[c.k]=ok?v:c.d;});
 PR.state=st;function save(){store.set(K,Object.assign({t:Date.now()},st));}
 function newSeed(){var a=new Uint32Array(1);crypto.getRandomValues(a);seed=a[0];}
 ctls.forEach(function(c){var id='pr-'+c.k,g;if(c.type){var f=el(c.type==='area'?'textarea':'input',{class:'in',id:id,placeholder:c.ph||'',maxlength:c.max||400,rows:c.type==='area'?6:null,autocomplete:'off',spellcheck:'false'});f.value=st[c.k];f.addEventListener('input',function(){st[c.k]=f.value;save();clearTimeout(tm);tm=setTimeout(function(){draw(0);},350);});g=el('div',{class:'pr-f'},[el('label',{for:id,text:c.t}),f]);if(c.help)g.append(el('p',{class:'pr-h',text:c.help}));}
  else{var ch=el('div',{class:'chips'+(c.cls?' '+c.cls:''),role:'group','aria-label':c.t});c.v.forEach(function(x){ch.append(el('button',{type:'button',class:'chip','aria-pressed':String(st[c.k]===x[0]),text:x[1],onclick:function(){st[c.k]=x[0];$$('.chip',ch).forEach(function(b){b.setAttribute('aria-pressed',b===this);},this);save();vis();draw(0);}}));});g=el('div',{class:'pr-f'},[el('div',{class:'pr-l',text:c.t}),ch]);}
  rows.push([c,g]);ctl.append(g);});
 function vis(){rows.forEach(function(r){r[1].hidden=!!r[0].when&&!r[0].when(st);});}
 function show(i){cur=(i+n)%n;$$('.prp',box).forEach(function(p,j){p.classList.toggle('on',j===cur);});$('#prn').textContent=n>1?'דף '+(cur+1)+' מתוך '+n:'דף אחד';$('#prv').disabled=$('#prx').disabled=n<2;}
 var ready=Promise.resolve();
 function draw(fresh){if(fresh)newSeed();var r;try{r=o.make(st,PR.rnd(seed));}catch(e){console.error(e);r={pages:[],note:'משהו השתבש. כדאי לנסות דף חדש'};}
  $('#prm').textContent=r.note||'';$('#prm').hidden=!r.note;if(!r.pages.length)return;PR.last=r;box.textContent='';n=r.pages.length;r.pages.forEach(function(p){box.append(el('div',{class:'prp'},[p]));});show(Math.min(cur,n-1));
  ready=Promise.all($$('image',box).map(function(x){var i=new Image();i.src=x.getAttribute('href');return i.decode().catch(function(){});}));}
 PR.draw=draw;PR.show=show;PR.setSeed=function(x){seed=x;draw(0);};
 $('#prw').onclick=function(){cur=0;draw(1);};$('#prv').onclick=function(){show(cur-1);};$('#prx').onclick=function(){show(cur+1);};
 $('#prp').onclick=function(){clearTimeout(tm);Promise.all([ready,document.fonts?document.fonts.ready:0]).then(function(){window.print();});};
 if(/iPhone|iPad|iPod/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1))$('#pri').hidden=false;
 vis();newSeed();function go(){draw(0);box.classList.add('ok');PR.ready=true;}
 // the letters are measured, so the font comes first
 var F=document.fonts;if(F&&F.load)Promise.race([Promise.all([F.load('400 20px Heebo','אב12'),F.load('700 20px Heebo','אב12'),F.load('800 20px Heebo','אב12')]),new Promise(function(r){setTimeout(r,2500);})]).then(go,go);else go();
};
})();
