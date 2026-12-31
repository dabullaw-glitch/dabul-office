/* "האתגר היומי": what one day holds. No page, no storage: the same day number always gives the same five rounds. Works in the browser and in node (content-tools/check-challenge.mjs).
 CHD comes from challenge-data.js: w words with all their legal orders, p places [name,lat,lon,radius,fact], e events [year,about,text], d the plan, eight numbers of two signs for each day */
(function(){'use strict';
var D=window.CHD,AB='אבגדהוזחטיכלמנסעפצקרשת',B62='ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789',END=D.d.length/16;
/* painted things for the memory round: picture, and the name with "the" */
var THINGS=[['kids_apple','התפוח'],['kids_balloon','הבלון'],['kids_basket','הסל'],['kids_cake','העוגה'],['kids_camel','הגמל'],['kids_cat','החתול'],['kids_dog','הכלב'],['kids_elephant','הפיל'],['kids_fish','הדג'],['kids_fox','השועל'],['kids_hedgehog','הקיפוד'],['kids_hippo','ההיפופוטם'],['kids_horse','הסוס'],['kids_ladybird','החיפושית'],['kids_lamb','הטלה'],['kids_lemon','הלימון'],['kids_lion','האריה'],['kids_owl','הינשוף'],['kids_rose','הוורד'],['kids_strawberry','התות'],['kids_tortoise','הצב'],['kids_train','הרכבת'],['kids_umbrella','המטרייה'],['kids_zebra','הזברה'],['arq_kite','העפיפון'],['arq_goose','האווז']];
function rnd(seed){var s=seed|0;return function(){s=s+0x6D2B79F5|0;var t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};}
function mix(a,R){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(R()*(i+1)),t=a[i];a[i]=a[j];a[j]=t;}return a;}
function seq(n){var a=[];while(a.length<n)a.push(a.length);return a;}
function words(i){return D.w[i].split('.').map(function(w){for(var s='',k=0;k<5;k++)s+=AB[((w.charCodeAt(k)-97-i*7-k*5-3)%22+22)%22];return s;});}
/* five letters in an order that is no word and does not begin like the answer */
function letters(ok,R){var o,s,c=0;do{o=mix(seq(5),R);s=o.map(function(i){return ok[0][i];}).join('');c++;}while(c<200&&(ok.indexOf(s)>=0||s[0]===ok[0][0]||s[4]===ok[0][4]));return s;}
/* ---- candles: one in each row, column and colour, none touching. all possible boards are counted, only a board with exactly one answer is used ---- */
var N=5,PERM=(function(){var r=[];(function go(p){if(p.length===N){r.push(p);return;}for(var c=0;c<N;c++)if(p.indexOf(c)<0&&(!p.length||Math.abs(c-p[p.length-1])>1))go(p.concat(c));})([]);return r;})();
function answers(g){return PERM.filter(function(p){var m=0;p.forEach(function(c,r){m|=1<<g[r*N+c];});return m===(1<<N)-1;});}
function near(i){var r=i/N|0,c=i%N,o=[];if(r)o.push(i-N);if(r<N-1)o.push(i+N);if(c)o.push(i-1);if(c<N-1)o.push(i+1);return o;}
function board(R){for(var t=0;t<5000;t++){var s=PERM[Math.floor(R()*PERM.length)],g=seq(N*N).map(function(){return -1;}),size=[],i;s.forEach(function(c,r){g[r*N+c]=r;size[r]=1;});
  // colours grow from the answer, each to its own size, so that they do not all look alike
  var want=mix([2,3,5,7,8],R),left=N*N-N,stop=0;while(left&&stop++<900){i=Math.floor(R()*N*N);if(g[i]>=0)continue;var n=near(i).filter(function(j){return g[j]>=0;});if(!n.length)continue;var k=g[n[Math.floor(R()*n.length)]];if(size[k]>=want[k]&&stop<600)continue;g[i]=k;size[k]++;left--;}
  if(left||Math.min.apply(null,size)<2||Math.max.apply(null,size)>10)continue;if(answers(g).length===1){var co=mix(seq(N),R);return{g:g.map(function(x){return co[x];}),s:s};}}
 throw new Error('no board');}
/* ---- one day ---- */
function day(n){var i=((n-1)%END+END)%END,q=[];for(var k=0;k<8;k++)q.push(B62.indexOf(D.d[i*16+k*2])*62+B62.indexOf(D.d[i*16+k*2+1]));
 var R=rnd(n*7919+13),e=q.slice(4).map(function(x){return{y:D.e[x][0],ab:D.e[x][1],t:D.e[x][2]};}),o;
 var w=[0,1].map(function(j){var ok=words(q[j]);return{a:ok[0],ok:ok,l:letters(ok,R)};});
 // events: never shown already in order, or in the opposite order
 do{o=mix([0,1,2,3],R).map(function(x){return e[x];});var u=0;for(k=0;k<3;k++)if(o[k].y<o[k+1].y)u++;}while(u===3||u===0);
 var th=mix(seq(THINGS.length),R).slice(0,9);
 return{n:n,ix:q,w:w,p:q.slice(2,4).map(function(x){var p=D.p[x];return{n:p[0],la:p[1],lo:p[2],r:p[3],f:p[4]};}),e:o,c:board(R),m:{o:th.map(function(x){return THINGS[x];}),q:mix(seq(9),R).slice(0,4)}};}
window.CHG={day:day,answers:answers,N:N,END:END,THINGS:THINGS};
})();
