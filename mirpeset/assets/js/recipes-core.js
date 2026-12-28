// amounts for any number of people. used when building the pages and in the browser (window.RC)
(function(){
var U={g:['גרם','גרם'],ml:['מ"ל','מ"ל'],tb:['כף','כפות'],ts:['כפית','כפיות'],cup:['כוס','כוסות'],cl:['שן','שיני'],can:['קופסה','קופסאות'],sl:['פרוסה','פרוסות']};
function frac(q){var w=Math.floor(q+1e-9),f=Math.round((q-w)*4);if(f===4){w++;f=0;}return(w||(!f?'0':''))+(f?['','¼','½','¾'][f]:'');}
var RC={};
// rounded amount that makes sense in a kitchen
RC.round=function(q,u,key){if(!q)return 0;if(u==='g'||u==='ml')return q<20?Math.max(1,Math.round(q)):q<250?Math.round(q/5)*5:Math.round(q/10)*10;if(key==='egg'||u==='cl'||u==='sl'||key==='pita')return Math.max(1,Math.round(q));if(u==='tb'||u==='ts'||u==='cup')return Math.max(.25,q<4?Math.round(q*4)/4:Math.round(q*2)/2);return Math.max(.5,q>6?Math.round(q):Math.round(q*2)/2);};
// [amount text, name text]
RC.line=function(i,f){var q=RC.round(i[0]*f,i[1],i[3]),n=i[2].split('|');if(!q)return['',n[0]+', לפי הטעם'];var one=q<=1,u=U[i[1]];return[i[1]==='g'||i[1]==='ml'?q+' '+u[0]:frac(q)+(u?' '+u[one?0:1]:''),one||!n[1]?n[0]:n[1]];};
RC.txt=function(i,f){var l=RC.line(i,f);return(l[0]?l[0]+' ':'')+l[1];};
RC.people=function(n){return n===1?'לאדם אחד':'ל-'+n+' אנשים';};
RC.yld=function(y,f){return y?'יוצאים בערך '+Math.max(1,Math.round(y[0]*f))+' '+y[1]:'';};
window.RC=RC;})();
