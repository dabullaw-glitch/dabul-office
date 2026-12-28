// pure calculations for the tools and the "today" page. No screen code here, so everything can be checked by program (window.TC)
(function(){
var TC={};
/* ---------- money ---------- */
// equal monthly payment. P loan, r yearly percent, n months
TC.pay=function(P,r,n){var i=r/1200;return i===0?P/n:P*i/(1-Math.pow(1+i,-n));};
// full schedule. o.extra={m,sum,mode:'time'|'pay'} pays sum right after payment m. o.change={m,rate} new yearly percent after payment m
TC.sched=function(P,r,n,o){o=o||{};var bal=P,i=r/1200,pay=TC.pay(P,r,n),rows=[],tot=0,ti=0,m=0;
 while(bal>0.005&&m<1200){m++;var it=bal*i,pr=pay-it;if(pr>=bal-0.005||(m>=n&&!(o.extra&&o.extra.mode==='time'))){pr=bal;}var p=pr+it;bal-=pr;var ex=0;
  if(o.change&&o.change.m===m&&bal>0.005){i=o.change.rate/1200;pay=TC.pay(bal,o.change.rate,n-m);}
  if(o.extra&&o.extra.m===m&&bal>0.005){ex=Math.min(o.extra.sum,bal);bal-=ex;if(o.extra.mode==='pay'&&bal>0.005)pay=TC.pay(bal,i*1200,n-m);}
  if(bal<0.005)bal=0;tot+=p+ex;ti+=it;rows.push({m:m,pay:p,int:it,prin:pr,extra:ex,bal:bal});}
 return{rows:rows,total:tot,interest:ti,first:rows.length?rows[0].pay:0,last:pay,months:rows.length};};
// yearly real cost in percent when only `net` reaches the borrower and `pay` is paid n times
TC.realRate=function(net,pay,n){if(pay*n<=net+1e-9)return 0;var a=0,b=1;var f=function(i){return i===0?pay*n:pay*(1-Math.pow(1+i,-n))/i;};for(var k=0;k<200;k++){var c=(a+b)/2;if(f(c)>net)a=c;else b=c;}return(Math.pow(1+a,12)-1)*100;};
// savings. r yearly percent (effective), deposit at the end of every month
TC.save=function(start,dep,r,years,tax){var i=Math.pow(1+r/100,1/12)-1,b=start,put=start,rows=[];for(var m=1;m<=years*12;m++){b=b*(1+i)+dep;put+=dep;if(m%12===0)rows.push({y:m/12,put:put,bal:b});}var gain=b-put,t=Math.max(0,gain)*tax/100;return{bal:b,put:put,gain:gain,tax:t,net:b-t,rows:rows};};
TC.vatAdd=function(x,r){return{net:x,vat:x*r/100,gross:x*(1+r/100)};};
TC.vatOut=function(x,r){var n=x/(1+r/100);return{net:n,vat:x-n,gross:x};};
TC.tip=function(bill,tip,people,round){var t=bill*tip/100,all=bill+t,each=all/people;if(round)each=Math.ceil(each-1e-9);return{tip:round?each*people-bill:t,all:round?each*people:all,each:each};};
TC.fuel=function(km,kml,price,extra,people,back){var d=km*(back?2:1),l=d/kml,c=l*price;return{km:d,litres:l,fuel:c,all:c+extra,each:(c+extra)/people};};
/* ---------- units: factor to the base unit of the family ---------- */
TC.UNITS={
 length:['אורך',{km:['קילומטר',1000],m:['מטר',1],cm:['סנטימטר',.01],mm:['מילימטר',.001],mi:['מייל',1609.344],yd:['יארד',.9144],ft:['רגל',.3048],inch:['אינץ\'',.0254]},'cm','inch'],
 weight:['משקל',{t:['טונה',1e6],kg:['קילוגרם',1000],g:['גרם',1],lb:['ליברה (פאונד)',453.59237],oz:['אונקיה',28.349523125]},'kg','lb'],
 volume:['נפח ומטבח',{l:['ליטר',1000],ml:['מיליליטר',1],cup:['כוס (240 מ"ל)',240],tbsp:['כף (15 מ"ל)',15],tsp:['כפית (5 מ"ל)',5],gal:['גלון אמריקאי',3785.411784],floz:['אונקיית נוזל אמריקאית',29.5735295625],m3:['קוב (מטר מעוקב)',1e6]},'cup','ml'],
 temp:['טמפרטורה',{c:['צלזיוס'],f:['פרנהייט'],k:['קלווין']},'c','f'],
 area:['שטח',{m2:['מטר רבוע',1],dunam:['דונם',1000],ha:['הקטר',10000],acre:['אקר',4046.8564224],km2:['קילומטר רבוע',1e6],ft2:['רגל רבועה',.09290304]},'dunam','m2'],
 speed:['מהירות',{kmh:['קילומטר לשעה',1/3.6],mph:['מייל לשעה',.44704],ms:['מטר לשנייה',1],kn:['קשר',1852/3600]},'kmh','mph']};
TC.conv=function(fam,x,a,b){if(fam==='temp'){var c=a==='c'?x:a==='f'?(x-32)*5/9:x-273.15;return b==='c'?c:b==='f'?c*9/5+32:c+273.15;}var u=TC.UNITS[fam][1];return x*u[a][1]/u[b][1];};
/* ---------- days ---------- */
TC.day=function(y,m,d){var t=new Date(0);t.setUTCFullYear(y,m-1,d);return Math.round(t.getTime()/864e5);};// days since 1.1.1970
TC.ymd=function(n){var t=new Date(n*864e5);return{y:t.getUTCFullYear(),m:t.getUTCMonth()+1,d:t.getUTCDate(),wd:t.getUTCDay()};};
TC.dim=function(y,m){return new Date(Date.UTC(2000,0,1)).setUTCFullYear(y,m,0)&&new Date(new Date(0).setUTCFullYear(y,m,0)).getUTCDate();};
// whole years, months and days between two day numbers
TC.span=function(a,b){if(b<a){var t=a;a=b;b=t;}var p=TC.ymd(a),q=TC.ymd(b),mo=(q.y-p.y)*12+q.m-p.m;var at=function(k){var z=p.y*12+p.m-1+k,y=Math.floor(z/12),m=z%12+1;return TC.day(y,m,Math.min(p.d,TC.dim(y,m)));};if(at(mo)>b)mo--;return{y:Math.floor(mo/12),m:mo%12,d:b-at(mo)};};
/* ---------- Hebrew calendar (fixed arithmetic). months: 1 Nisan .. 7 Tishri .. 12 Adar, 13 Adar II ---------- */
var EP=-2092591-0;// set below so that day numbers fit 1.1.1970
TC.leap=function(y){return(7*y+1)%19<7;};
function elapsed(y){var m=Math.floor((235*y-234)/19),p=12084+13753*m,d=29*m+Math.floor(p/25920);if(3*(d+1)%7<3)d++;return d;}
function newYear(y){var a=elapsed(y-1),b=elapsed(y),c=elapsed(y+1);return b+(c-b===356?2:b-a===382?1:0);}
EP=TC.day(2026,9,12)-newYear(5787);// 1 Tishri 5787 is 12.9.2026
TC.ylen=function(y){return newYear(y+1)-newYear(y);};
TC.mlen=function(y,m){if(m===2||m===4||m===6||m===10||m===13)return 29;if(m===12&&!TC.leap(y))return 29;if(m===8&&TC.ylen(y)%10!==5)return 29;if(m===9&&TC.ylen(y)%10===3)return 29;return 30;};
TC.months=function(y){return TC.leap(y)?[7,8,9,10,11,12,13,1,2,3,4,5,6]:[7,8,9,10,11,12,1,2,3,4,5,6];};
TC.mname=function(y,m){return m===12&&TC.leap(y)?"אדר א'":m===13?"אדר ב'":['','ניסן','אייר','סיוון','תמוז','אב','אלול','תשרי','חשוון','כסלו','טבת','שבט','אדר'][m];};
TC.fromHeb=function(y,m,d){var n=EP+newYear(y)+d-1,l=TC.months(y);for(var i=0;l[i]!==m;i++)n+=TC.mlen(y,l[i]);return n;};
TC.toHeb=function(n){var y=Math.floor((n-EP)/365.2468)+1;while(EP+newYear(y+1)<=n)y++;while(EP+newYear(y)>n)y--;var r=n-EP-newYear(y),l=TC.months(y),i=0;while(r>=TC.mlen(y,l[i])){r-=TC.mlen(y,l[i]);i++;}return{y:y,m:l[i],d:r+1};};
TC.gem=function(n){var s='',r=n%1000;[[400,'ת'],[300,'ש'],[200,'ר'],[100,'ק'],[90,'צ'],[80,'פ'],[70,'ע'],[60,'ס'],[50,'נ'],[40,'מ'],[30,'ל'],[20,'כ'],[10,'י'],[9,'ט'],[8,'ח'],[7,'ז'],[6,'ו'],[5,'ה'],[4,'ד'],[3,'ג'],[2,'ב'],[1,'א']].forEach(function(x){while(r>=x[0]){s+=x[1];r-=x[0];}});s=s.replace('יה','טו').replace('יו','טז');return s.length>1?s.slice(0,-1)+'"'+s.slice(-1):s+"'";};
TC.hebText=function(h){return TC.gem(h.d)+' ב'+TC.mname(h.y,h.m)+' '+TC.gem(h.y);};
// the day a Hebrew birthday falls on in Hebrew year y. Adar of a plain year moves to Adar II in a leap year, both Adars to Adar in a plain year, a missing 30th moves to the next day
TC.hebBirthday=function(h,y){var m=h.m,d=h.d;if(m===12&&!TC.leap(h.y)&&TC.leap(y))m=13;else if(m===13&&!TC.leap(y))m=12;if(d>TC.mlen(y,m))return TC.fromHeb(y,m,TC.mlen(y,m))+1;return TC.fromHeb(y,m,d);};
/* ---------- holidays of one Hebrew year: {n,name,off(day of rest by law),fast,nat,span} ---------- */
TC.holidays=function(y){var L=[],wd=function(n){return((n+4)%7+7)%7;},A=TC.leap(y)?13:12;var add=function(n,name,o){o=o||{};o.n=n;o.name=name;L.push(o);};
 var rh=TC.fromHeb(y,7,1);add(rh-1,'ערב ראש השנה',{eve:1});add(rh,'ראש השנה',{off:1,main:1,len:2});add(rh+1,'ראש השנה, יום שני',{off:1});add(wd(rh+2)===6?rh+3:rh+2,'צום גדליה',{fast:1});
 add(rh+8,'ערב יום כיפור',{eve:1});add(rh+9,'יום כיפור',{off:1,main:1});add(rh+13,'ערב סוכות',{eve:1});add(rh+14,'סוכות',{off:1,main:1,len:7});for(var i=15;i<20;i++)add(rh+i,'חול המועד סוכות',{mid:1});add(rh+20,'הושענא רבה',{mid:1});add(rh+21,'שמחת תורה',{off:1,main:1});
 var ch=TC.fromHeb(y,9,25);for(i=0;i<8;i++)add(ch+i,i?'חנוכה, יום '+['','שני','שלישי','רביעי','חמישי','שישי','שביעי','שמיני'][i]:'חנוכה',i?{mid:1}:{main:1,len:8});
 add(TC.fromHeb(y,10,10),'צום עשרה בטבת',{fast:1});add(TC.fromHeb(y,11,15),'ט"ו בשבט',{main:1});
 var pu=TC.fromHeb(y,A,14);add(wd(pu-1)===6?pu-3:pu-1,'תענית אסתר',{fast:1});add(pu,'פורים',{main:1});add(pu+1,'שושן פורים',{});
 var pe=TC.fromHeb(y,1,15);add(pe-1,'ערב פסח',{eve:1});add(pe,'פסח',{off:1,main:1,len:7});for(i=1;i<6;i++)add(pe+i,'חול המועד פסח',{mid:1});add(pe+6,'שביעי של פסח',{off:1,main:1});
 var sh=TC.fromHeb(y,1,27);if(wd(sh)===5)sh--;else if(wd(sh)===0)sh++;add(sh,'יום השואה',{nat:1,main:1});
 var at=TC.fromHeb(y,2,5);if(wd(at)===5)at--;else if(wd(at)===6)at-=2;else if(wd(at)===1)at++;add(at-1,'יום הזיכרון',{nat:1,main:1});add(at,'יום העצמאות',{off:1,nat:1,main:1});
 add(TC.fromHeb(y,2,18),'ל"ג בעומר',{main:1});add(TC.fromHeb(y,2,28),'יום ירושלים',{nat:1,main:1});var sv=TC.fromHeb(y,3,6);add(sv-1,'ערב שבועות',{eve:1});add(sv,'שבועות',{off:1,main:1});
 var tz=TC.fromHeb(y,4,17);add(wd(tz)===6?tz+1:tz,'צום י"ז בתמוז',{fast:1});var ab=TC.fromHeb(y,5,9);add(wd(ab)===6?ab+1:ab,'תשעה באב',{fast:1,main:1});add(TC.fromHeb(y,5,15),'ט"ו באב',{main:1});
 return L.sort(function(a,b){return a.n-b.n;});};
var HC={};TC.holOn=function(n){var y=TC.toHeb(n).y;if(!HC[y]){HC[y]={};TC.holidays(y).forEach(function(h){(HC[y][h.n]=HC[y][h.n]||[]).push(h);});}return HC[y][n]||[];};
// days in [a,b] without the days the person does not count
TC.netDays=function(a,b,o){var c={all:b-a+1,fri:0,sat:0,hol:0,net:0};for(var n=a;n<=b;n++){var w=((n+4)%7+7)%7,h=TC.holOn(n).some(function(x){return x.off;});if(o.sat&&w===6)c.sat++;else if(o.fri&&w===5)c.fri++;else if(o.hol&&h)c.hol++;else c.net++;}return c;};
/* ---------- fair random ---------- */
TC.rnd=function(n){var c=window.crypto||{},a=new Uint32Array(1),lim=Math.floor(4294967296/n)*n;if(!c.getRandomValues)return Math.floor(Math.random()*n);do{c.getRandomValues(a);}while(a[0]>=lim);return a[0]%n;};
TC.shuffle=function(l){l=l.slice();for(var i=l.length-1;i>0;i--){var j=TC.rnd(i+1),t=l[i];l[i]=l[j];l[j]=t;}return l;};
/* ---------- sun. NOAA formula, times in ms UTC ---------- */
TC.sun=function(y,m,d,lat,lon,ang,rise){var r=Math.PI/180,jd=TC.day(y,m,d)+2440587.5+(rise?.16:.66);var t=(jd-2451545)/36525,L=(280.46646+t*(36000.76983+t*0.0003032))%360,M=357.52911+t*(35999.05029-0.0001537*t),e=0.016708634-t*0.000042037,C=Math.sin(M*r)*(1.914602-t*0.004817)+Math.sin(2*M*r)*0.019993+Math.sin(3*M*r)*0.000289,la=L+C-0.00569-0.00478*Math.sin((125.04-1934.136*t)*r),ob=23.4392911-t*0.0130042+0.00256*Math.cos((125.04-1934.136*t)*r),de=Math.asin(Math.sin(ob*r)*Math.sin(la*r))/r,v=Math.pow(Math.tan(ob/2*r),2),eq=4/r*(v*Math.sin(2*L*r)-2*e*Math.sin(M*r)+4*e*v*Math.sin(M*r)*Math.cos(2*L*r)-0.5*v*v*Math.sin(4*L*r)-1.25*e*e*Math.sin(2*M*r));var h=Math.acos(Math.cos((90+ang)*r)/(Math.cos(lat*r)*Math.cos(de*r))-Math.tan(lat*r)*Math.tan(de*r))/r;return TC.day(y,m,d)*864e5+(720-4*lon-eq+(rise?-4:4)*h)*6e4;};
window.TC=TC;
})();
