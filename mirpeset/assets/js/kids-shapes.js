(function(){
var SH={circle:['עיגול','עיגולים'],square:['ריבוע','ריבועים'],triangle:['משולש','משולשים'],star:['כוכב','כוכבים'],heart:['לב','לבבות'],diamond:['מעוין','מעוינים']},CO={red:['אדום','אדומים','#CD3E30'],blue:['כחול','כחולים','#3E7ABE'],yellow:['צהוב','צהובים','#F4BE34'],green:['ירוק','ירוקים','#62A04A'],orange:['כתום','כתומים','#EE862C'],purple:['סגול','סגולים','#8660B2']};
var sk=Object.keys(SH),ck=Object.keys(CO),bd=$('#bd'),bk=$('#bk'),q=$('#q'),pg=$('#pg'),round=store.get('kids.shr',0),B=[],left=0,sel=null,stars=0,t1=0;
// what sorts: colour, shape or both. baskets, pieces
var R=[['c',2,6],['s',2,6],['c',3,7],['s',3,8],['b',3,9]];for(var i=0;i<3;i++)pg.append(el('i'));
function src(s,c){return BASE+'img/kids_s_'+s+'_'+c+'.webp';}
function name(p){return SH[p.s][0]+' '+CO[p.c][0];}
function start(){clearTimeout(t1);$$('i',pg).forEach(function(x,i){x.classList.toggle('on',i<stars);});var r=round<R.length?R[round]:R[2+KD.rnd(3)];bd.textContent=bk.textContent='';sel=null;var P=[],s=KD.mix(sk),c=KD.mix(ck),m=r[0];B=[];
for(var i=0;i<r[1];i++)B.push(m==='c'?{c:c[i]}:m==='s'?{s:s[i]}:i===0?{s:s[0],c:c[0]}:i===1?{s:s[0],c:c[1]}:{s:s[1],c:c[0]});
for(i=0;i<r[2];i++){var b=B[i%B.length];P.push({b:i%B.length,s:b.s||sk[KD.rnd(6)],c:b.c||ck[KD.rnd(6)]});}left=P.length;
q.textContent=m==='c'?'כל צבע לסל שלו':m==='s'?'כל צורה לסל שלה':'גם הצורה וגם הצבע';KD.say(q.textContent);
B.forEach(function(b){var t=b.s&&b.c?name(b):b.c?CO[b.c][1]:SH[b.s][1],tag=el('span',{class:'tag'+(b.s?'':' c'),style:b.s?'':'--c:'+CO[b.c][2]},b.s?[el('img',{src:b.c?src(b.s,b.c):BASE+'img/kids_'+b.s+'.webp',alt:'',style:b.c?'':'filter:brightness(.72) sepia(.35)'})]:[]);b.el=el('button',{type:'button','aria-label':'סל: '+t},[el('img',{src:BASE+'img/kids_basket.webp',alt:''}),tag]);b.t=t;b.el.onclick=function(){if(sel)put(sel,b);else{KD.fx('tap');KD.say(t);}};bk.append(b.el);});
requestAnimationFrame(function(){var w=bd.clientWidth-24,h=bd.clientHeight-24,n=P.length,cols=KD.cols(n,w,h),rows=Math.ceil(n/cols),cw=w/cols,ch=h/rows,z=Math.min(cw,ch)*.8;z=Math.min(z,165);KD.mix(P).forEach(function(p,i){var r=Math.floor(i/cols),inr=r===rows-1?n-r*cols:cols,x=12+(w-inr*cw)/2+(i-r*cols+.5)*cw+(Math.random()-.5)*(cw-z)*.7,y=12+(r+.5)*ch+(Math.random()-.5)*(ch-z)*.7,b=el('button',{type:'button',class:'kdthing','aria-label':name(p),'data-b':p.b},[el('img',{src:src(p.s,p.c),alt:''})]);b.style.cssText='left:'+(x-z/2)+'px;top:'+(y-z/2)+'px;width:'+z+'px;height:'+z+'px;';b.p=p;
KD.drag(b,{targets:function(){return B.map(function(v){return v.el;});},drop:function(b,t){if(!t){KD.back(b);return;}put(b,B.filter(function(v){return v.el===t;})[0]);},tap:function(b){if(b.dataset.in)return;if(sel)sel.classList.remove('sel');sel=sel===b?null:b;if(sel){sel.classList.add('sel');KD.fx('tap');KD.say(name(b.p));}}});bd.append(b);});});}
function put(b,k){if(b.dataset.in)return;b.classList.remove('sel');sel=null;if(B[b.p.b]===k){b.dataset.in=1;left--;KD.fly(b,k.el,function(){b.remove();KD.fx('pop',7-left%8);var m=KD.mid(k.el);KD.burst(m[0],m[1],[CO[b.p.c][2],'#F4BE34','#fff']);KD.say(name(b.p));if(!left)win();},.45);}
else{KD.back(b);KD.fx('soft');q.textContent='זה '+name(b.p)+'. איפה הסל שלו?';KD.say(q.textContent);var g=B[b.p.b].el;setTimeout(function(){g.classList.add('over');},400);setTimeout(function(){g.classList.remove('over');},1100);}}
function win(){round++;store.set('kids.shr',Math.min(round,R.length));stars++;$$('i',pg).forEach(function(x,i){x.classList.toggle('on',i<stars);});q.textContent='הכול במקום!';t1=setTimeout(function(){KD.fx('win');KD.say('יופי! הכול במקום');if(stars>=3){stars=0;KD.sticker();t1=setTimeout(start,2900);}else t1=setTimeout(start,1700);},700);}
window.SP={left:function(){return left;},round:function(){return round;}};KD.gate(start);
})();
