// a rare guest: one of eight, every week another. two short meetings, a souvenir for the camp. it never joins the group, it goes on its way on Saturday night
(function(){
var C=window.CR,s=C.s,W=window.KW;
s.gu=s.gu||{};
// name, real animal, gender, element, places by order, first and second game, food, what it leaves, story, true fact
[['פלמינגו השחר','פלמינגו מצוי','m','sun',['lake','coast'],'song','still',['snails'],'נוצת השחר','כשהשמש עולה הנוצות שלו נדלקות ראשונות, והאגם נעשה ורוד.','הצבע הוורוד של הפלמינגו בא מהאוכל שלו: סרטנים זעירים ואצות. הגוזלים שלו אפורים.'],
['ראם הכסף','ראם לבן','m','wind',['desert'],'still','hide',['leaves'],'קרני האור','הקרניים שלו מצלצלות ברוח, וכך השיירות ידעו את הדרך.','הראם הלבן נעלם מהטבע בשנות השבעים. בישראל גידלו אותו בחי־בר יטבתה, והחזירו אותו לערבה.'],
['כלבת הפנינים','כלבת ים נזירית','f','water',['coast'],'still','food',['fish'],'צדף הפנינה','על הפרווה שלה נשארות טיפות שהפכו לפנינים.','כלב הים הנזירי הוא מהיונקים הנדירים בעולם. במאי 2023 נחה על החוף ביפו כלבת ים אחת, וקראו לה יוליה.'],
['דוב הדבש','דוב סורי','m','leaf',['grove','cliffs'],'food','hide',['figs','roots','flowers'],'כד הדבש','הדבורים מכירות אותו, ומשאירות לו כד מלא ליד העץ.','הדוב הסורי חי פעם בגליל ובחרמון, ונעלם מהארץ לפני כמאה שנה. הפרווה שלו בהירה יותר משל רוב הדובים החומים.'],
['נמרת הכוכבים','נמר','f','night',['desert','cliffs'],'still','song',['meat'],'פנס הכוכבים','הכתמים שלה הם מפה של השמיים, ומי שקורא אותה לא הולך לאיבוד.','נמרים חיו במדבר יהודה ובנגב. כל נמר נולד עם סידור כתמים משלו, כמו טביעת אצבע.'],
['פרא הלהבה','פרא','m','sun',['desert','valley'],'song','hide',['leaves'],'מעגל האבנים','הרעמה שלו דולקת כשהוא רץ, ונכבית כשהוא נח.','הפראים נעלמו מהאזור, גודלו בחי־בר יטבתה, ומשנות השמונים משחררים אותם בנגב. היום חיים שם מאות.'],
['עיטם השלג','עיטם לבן זנב','m','wind',['lake','cliffs'],'song','food',['fish'],'ענף הקן','הזנב שלו לבן כמו פסגת החרמון, ומשם הוא רואה את כל העמק.','העיטם קינן בעמק החולה עד שייבשו את האגם. מאז שנות התשעים מחזירים עיטמים לטבע בישראל.'],
['תנין הירקן','תנין היאור','m','stone',['lake','coast'],'still','food',['fish','snails'],'מזרקת הירקן','הוא כל כך ותיק, שהקשקשים שלו נעשו אבן ירוקה.','עד תחילת המאה העשרים חיו תנינים בנחל התנינים שליד קיסריה. מהם בא השם של הנחל.']
].forEach(function(r,i){C.RARE.push({id:101+i,name:r[0],real:r[1],g:r[2],el:r[3],hab:r[4],game:r[5],game2:r[6],food:r[7],gift:r[8],story:r[9],fact:r[10],trace:'אורח נדיר',s:[10,10,10,8]});});
var sp=W.sp,src=C.src;function pic(id){return[2,3,1,4,5,6,7,8][id-101];}
W.sp=function(id){return id>100?'wo_g'+pic(id):sp(id);};C.src=function(id,big){return id>100?BASE+'img/'+(big?'wo_g':'cs_g')+pic(id)+'.webp':src(id,big);};
var sz=[1.1,1.12,1.12,1.24,1.1,1.04,.98,1.06];sz.forEach(function(v,i){W.SZ[101+i]=v;});
// ---- which week it is. weeks begin on Sunday, the first is 27.12.2026
var DAY=864e5,W0=Date.UTC(2026,11,27);
function dn(){var t=ilToday();return Math.floor((Date.UTC(t.y,t.m-1,t.d)-W0)/DAY);}
W.week=function(){return Math.floor(dn()/7)+(W.wk||0);};
W.rareId=function(){return 101+((W.week()%8)+8)%8;};
W.rareAt=function(id){if(!C.count())return'';var a=C.an(id||W.rareId()),h=a.hab.filter(function(k){return C.open(C.HAB.filter(function(x){return x.id===k;})[0]);})[0];return h||'valley';};
W.rareMet=function(){return s.gw===W.week();};
W.rareN=function(){return Object.keys(s.gu).length;};
function hn(k){return C.HAB.filter(function(x){return x.id===k;})[0].name;}
function left(){return 7-((dn()%7)+7)%7;}
function until(){var l=left();return l===1?'היום יום אחרון':l===2?'עוד יומיים':'עוד '+l+' ימים';}
function when(id){var k=((id-101-W.week())%8+8)%8;if(!k)return'כאן השבוע';if(k===1)return'מגיע'.concat(C.g(id,'','ה'))+' בשבוע הבא';var d=new Date(W0+(W.week()-(W.wk||0)+k)*7*DAY);return C.g(id,'מגיע','מגיעה')+' ב־'+d.getUTCDate()+'.'+(d.getUTCMonth()+1);}
// ---- the end of a good meeting
W.rareDone=function(id,pn,end){var a=C.an(id),n=(s.gu[id]||0)+1,first=n===1,car=first?60:40;if(W.rareMet()){end('again');return;}s.gu[id]=n;s.gw=W.week();s.car+=car;s.meets++;s.q.meet++;s.team.forEach(function(t){W.xp(t,first?30:20);});['leaves','fish','figs'].forEach(function(f){W.addFood(f,1);});C.save();W.hud();pn.textContent='';
W.sheet({t:a.name,sub:first?C.g(id,'הוא השאיר','היא השאירה')+' לכם מזכרת':'נפגשתם '+(n===2?'פעמיים':n+' פעמים'),cls:'end',lock:1,quiet:1,body:[first?el('div',{class:'wo-gift'},[el('img',{src:BASE+'img/wo_s'+pic(id)+'.webp',alt:''}),el('div',{},[el('b',{text:a.gift}),el('small',{text:'עומד עכשיו במחנה שלכם'})])]):null,el('p',{class:'big',text:a.story}),el('p',{},[el('b',{text:'באמת: '}),a.fact]),el('p',{class:'w-m',text:'קיבלתם '+car+' חרובים, שלושה סוגי אוכל וניסיון לכל החבורה.'})],foot:[W.btn('להמשיך',function(){W.shut(1);end('rare');},{cls:'gold big',id:'womok'})]});};
W.rareCard=function(id){var a=C.an(id),n=s.gu[id]||0,now=W.rareId()===id;W.sheet({t:n?a.name:'אורח נדיר',sub:n?a.real:C.EL[a.el][0],cls:'wide',body:[el('img',{class:'wo-pic xl e-'+a.el+(n?'':' dark'),src:C.src(id,1),alt:''}),n?el('p',{class:'big',text:a.story}):el('p',{class:'big',text:'עוד לא נפגשתם. '+C.g(id,'הוא בא','היא באה')+' לשבוע אחד בכל פעם, ומשאיר'+C.g(id,'','ה')+' מזכרת למי ש'+C.g(id,'פוגש אותו','פוגש אותה')+'.'}),n?el('p',{},[el('b',{text:'באמת: '}),a.fact]):null,W.row('מתי',now?'השבוע, '+until():when(id)),now?W.row('איפה',hn(W.rareAt())):null,n?W.row('מזכרת',a.gift,null,el('img',{class:'wo-sv',src:BASE+'img/wo_s'+pic(id)+'.webp',alt:''})):null,n?W.row('נפגשתם',n===1?'פעם אחת':n===2?'פעמיים':n+' פעמים'):null],foot:[now&&!W.rareMet()?W.btn('לשם',function(){W.shut(1);W.goHab(W.rareAt());},{cls:'gold big'}):W.btn('לאלבום',W.album)]});};
W.rareRow=function(){var id=W.rareId(),a=C.an(id),k=s.gu[id],met=W.rareMet();return W.sec('אורח נדיר השבוע',[W.row(k||met?a.name:'מישהו שלא רואים כאן כל יום',hn(W.rareAt())+', '+(met?'כבר נפגשתם':until()),met?W.btn('לכרטיס',function(){W.rareCard(id);},{cls:'s'}):W.btn('לשם',function(){W.shut(1);W.goHab(W.rareAt());},{cls:'gold s'}),k?el('img',{class:'wo-sv',src:C.src(id),alt:''}):null)]);};
W.rareAlbum=function(){return W.sec('אורחים נדירים, '+W.rareN()+' מתוך 8',[el('p',{class:'w-m',text:'בכל שבוע מגיע אורח אחר. כל אחד משאיר מזכרת במחנה.'}),el('div',{class:'wo-al'},C.RARE.map(function(a){var n=s.gu[a.id];return el('button',{type:'button',class:n?'':'no',onclick:function(){W.rareCard(a.id);}},[el('img',{class:'wo-pic e-'+a.el,src:C.src(a.id),alt:'',loading:'lazy'}),el('b',{text:n?a.name:'?'}),el('small',{text:when(a.id)})]);}))]);};
// ---- souvenirs stand in the camp. x, y, size, and height of a light if it has one
var AT=[[655,560,.42],[770,545,.40,1],[1420,700,.5],[330,668,.44],[545,585,.4,1],[205,800,.62,1],[1235,560,.5],[1690,790,.5]],SO=null;
W.souv=function(){var r=[];AT.forEach(function(p,i){var id=101+i;if(!s.gu[id])return;var a=KWA.wo_souv['s'+pic(id)];r.push({sv:id,x:p[0],y:p[1],z:p[2],w:a[2],h:a[3],lit:p[3]?a[3]*(i===1?.95:i===4?.35:.5):0});});return r;};
W.beastSouv=function(id,x,y,z){G.pose('wo_souv','s'+pic(id),x,y,{sc:z});};
var rd=W.camp.ready,op=W.camp.opened;W.camp.ready=function(){return Promise.all([rd(),W.rareN()?G.load(['wo_souv.webp']):0]);};
W.camp.opened=function(){op();if(C.count()>=3&&s.gn!==W.week()&&!W.rareMet()&&!W.cur){s.gn=W.week();C.save();W.ban('אורח נדיר בעמק','מישהו מיוחד הגיע',hn(W.rareAt())+', '+until());}};
})();
