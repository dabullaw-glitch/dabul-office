// the plain board: for devices without 3D, and for anyone who prefers it. Same calls as the 3D scene
window.CKFlat=function(host,opt){var self={flat:true},box=el('div',{class:'ck-flat',dir:'ltr'}),cells={},P={},flip=false,ins={t:90,r:10,b:90,l:10},calm=opt.calm,NS='http://www.w3.org/2000/svg';host.append(box);
 for(var r=0;r<8;r++)for(var c=0;c<8;c++){var s=CKR.sq(r,c),e=s<0?el('div',{class:'ck-c'}):el('button',{type:'button',class:'ck-c','data-s':s});if(s>=0){cells[s]=e;(function(s){e.addEventListener('click',function(){opt.onsquare(s);});})(s);}e._r=r;e._c=c;box.append(e);}
 function put(e,r,c){e.style.left=(flip?7-c:c)*12.5+'%';e.style.top=(flip?r:7-r)*12.5+'%';}
 function lay(){Array.prototype.forEach.call(box.children,function(e){if(e._r!==undefined)put(e,e._r,e._c);});for(var s in P)put(P[s],CKR.R[s],CKR.C[s]);}
 function names(){for(var s in cells){var p=P[s]?P[s]._p:0;cells[s].setAttribute('aria-label',opt.name(+s,p));}}
 var wait=function(ms){return new Promise(function(ok){setTimeout(ok,(calm?20:ms)/self.speed);});};self.speed=1;
 self.sync=function(b){for(var s in P)P[s].remove();P={};b.forEach(function(p,s){if(!p)return;var m=el('div',{class:'ck-m'+(p<0?' ck-bz':'')+(Math.abs(p)===2?' ck-kg':''),'aria-hidden':'true'}),v=document.createElementNS(NS,'svg'),h=document.createElementNS(NS,'path');v.setAttribute('viewBox','0 0 24 24');h.setAttribute('d','M3.5 8l4 4L12 5.500l4.500 6.500 4-4-1.700 10.500H5.200z');h.setAttribute('fill','#F3C65A');h.setAttribute('stroke','#4A2E08');v.append(h);m.append(el('i'),v);m._p=p;P[s]=m;box.append(m);});lay();names();};
 self.walk=function(a,b){var m=P[a];delete P[a];P[b]=m;put(m,CKR.R[b],CKR.C[b]);opt.sound('step',m._p);return wait(320).then(names);};
 self.jump=function(a,b,v){var m=P[a],o=P[v];delete P[a];delete P[v];P[b]=m;put(m,CKR.R[b],CKR.C[b]);opt.sound('leap');setTimeout(function(){o.classList.add('ck-out');opt.sound('break',o._p);setTimeout(function(){o.remove();},300);},150);return wait(430).then(names);};
 self.crown=function(s){P[s]._p*=2;P[s].classList.add('ck-kg');opt.sound('crown');names();return wait(400);};
 self.marks=function(o){for(var s in cells){var c='ck-c';for(var k in o)if(k!=='cur'&&o[k].indexOf(+s)>=0)c+=' ck-m'+k;cells[s].className=c;}};
 self.flip=function(on){flip=!!on;lay();};self.turn=function(){flip=!flip;lay();};self.reset=self.flip;self.insets=function(o){ins=o;self.size();};
 self.size=function(){var w=host.clientWidth-ins.l-ins.r-24,h=host.clientHeight-ins.t-ins.b-24,n=Math.max(200,Math.floor(Math.min(w,h)/8)*8);box.style.width=box.style.height=n+'px';box.style.left=ins.l+(w+4-n)/2+'px';box.style.top=ins.t+(h+4-n)/2+'px';};
 self.nudge=self.lift=self.finale=self.quality=self.setAuto=self.stop=self.go=self.drag=self.zoom=function(){};self.intro=function(){return Promise.resolve();};self.now=function(){return'flat';};self.free=function(){box.remove();};return self;};
