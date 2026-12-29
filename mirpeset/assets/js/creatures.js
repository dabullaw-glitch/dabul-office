// Wonders world: animals, wheel, contest engine and saved state. The first part has no page code, so it also runs in node for the balance simulation
(function(G){
var EL={water:['מים','#6FB7C6','המים מצננים את השמש'],sun:['שמש','#EDB04A','השמש מאירה את הלילה'],night:['לילה','#A9A2E0','בלילה הרוח נרגעת'],wind:['רוח','#C6D3D8','הרוח מפזרת את העלים'],leaf:['עלה','#93BB6C','השורשים מבקעים את האבן'],stone:['אבן','#C2AE92','האבן עוצרת את המים']};
var WHEEL=['water','sun','night','wind','leaf','stone'];
// every element is strong against the next one on the wheel and weak against the one before it
function beats(a){return WHEEL[(WHEEL.indexOf(a)+1)%6];}
function eff(a,b){return beats(a)===b?1.5:beats(b)===a?0.67:1;}
var FX={sun:['סנוור','המכות שלו חלשות יותר לשני סיבובים'],water:['רטוב','מאבד אנרגיה אחת ופועל אחרון'],stone:['סדוק','ההגנה שלו יורדת לשני סיבובים'],wind:['משב','מאבד אנרגיה אחת והמגן שלו עף'],leaf:['שורשים','לא יכול להתחלף ונחלש מעט בכל סיבוב'],night:['מנומנם','כל מהלך עולה לו אנרגיה אחת יותר']};
var STRIKE={sun:'קרן אור',water:'גל קצר',stone:'רעידת סלע',wind:'משב חזק',leaf:'שורש אוחז',night:'צל רך'};
var SUP={heal:['מנוחה קצרה','מחזירה כוח',2],shield:['מגן','חוצה את המכה הבאה',1],cheer:['קריאת עידוד','מחזקת את שלוש המכות הבאות',2],focus:['נשימה עמוקה','מוסיפה שלוש אנרגיות',0]};
var SIG={big:[50,'מכה גדולה מאוד'],drain:[37,'פוגעת וגם מחזירה כוח'],'double':[25,'שתי מכות ברצף'],guard:[36,'פוגעת וגם מקימה מגן'],team:[39,'פוגעת ומחזקת את כל החבורה'],first:[47,'תמיד פועלת ראשונה']};
// id, name, real animal, gender, element, [strength, attack, defence, speed], meeting game, habitats, active time, season, support, special move, its name, basic move, loved food, trace, story, true fact
var A=[
[1,'דוכיפת הגחלים','דוכיפת','f','sun',[9,11,8,12],'song',['valley','grove'],'day','','cheer','double','כתר ניצוצות','ניקור',['bugs'],'שריקה של הופ הופ','כשהיא שמחה, הכתר שלה נדלק כמו גחלים במדורה.','הדוכיפת נבחרה בשנת 2008 לציפור הלאומית של ישראל. היא תוקעת את המקור הארוך באדמה ומוציאה משם זחלים וחרקים.'],
[2,'יעל השכבות','יעל','m','stone',[12,12,10,7],'still',['desert','cliffs'],'day','','focus','big','נגיחת המצוק','נגיחה',['leaves'],'אבנים קטנות מתגלגלות','בכל שנה נוספת לקרניים שלו שכבה חדשה של אבן חול.','הקרניים של היעל הזכר יכולות להגיע לאורך של כמטר. הפרסות שלו נצמדות לסלע, ולכן הוא מטפס גם על מצוקים תלולים.'],
[3,'שפן הבזלת','שפן סלע','m','stone',[13,9,13,7],'food',['valley','cliffs'],'day','','heal','guard','שריון הבזלת','דחיפה',['leaves','flowers'],'שריקת אזהרה קצרה','הוא נרדם על סלע חם, והסלע נשאר איתו.','לפעמים שפן אחד עומד על סלע גבוה ושומר, והאחרים אוכלים. אם הוא רואה סכנה הוא משמיע קריאה, וכולם בורחים למחסה.'],
[4,'קרקל הרוחות','קרקל','m','wind',[8,13,7,12],'still',['cliffs','desert'],'dusk','','cheer','first','זינוק הרוח','טפיחה',['meat'],'שערה ארוכה על שיח','הציציות שעל האוזניים שלו מרגישות כל רוח עוד לפני שהיא נושבת.','הקרקל יכול לזנק גבוה מאוד ולתפוס ציפור באוויר. השם שלו בא מטורקית, והפירוש הוא אוזן שחורה.'],
[5,'חרדון הפסיפס','חרדון סיני','m','sun',[11,11,10,9],'still',['desert'],'day','spring','focus','drain','שיזוף ארוך','הצלפת זנב',['bugs'],'משהו כחול על סלע חם','הקשקשים שלו מסודרים כמו פסיפס עתיק, ואין שניים זהים.','בעונת הרבייה, באביב ובתחילת הקיץ, החרדון הסיני הזכר נצבע בכחול עז. אחר כך הצבע דוהה.'],
[6,'צב הגלים','צב ים ירוק','m','water',[13,10,11,5],'food',['coast'],'any','summer','heal','big','הגל הגדול','דחיפת סנפיר',['grass'],'פס רחב בחול','על הגב שלו מתגלגל גל אחד שאף פעם לא נשבר.','אצל צבי ים, חום החול סביב הביצים קובע מי יבקע: בחול חם יותר בוקעות יותר נקבות.'],
[7,'זיקית הדבש','זיקית','f','leaf',[11,10,10,9],'food',['coast','grove'],'day','','shield','drain','דבש חרובים','לשון ארוכה',['bugs'],'ענף שזז בלי רוח','בין הקשקשים שלה שמורות טיפות של דבש ואור.','כל עין של הזיקית זזה לבד, ולכן היא יכולה להסתכל לשני כיוונים באותו זמן.'],
[8,'שועל הדיונות','שועל חולות','m','wind',[9,11,8,12],'still',['desert'],'night','','focus','double','סופת חול','נשיכה קלה',['meat'],'עקבות קטנות בחול','הזנב שלו משאיר בחול ציור חדש בכל לילה.','גם הכריות שבכפות הרגליים של שועל החולות מכוסות פרווה. היא עוזרת לו ללכת על חול חם ורך.'],
[9,'תנשמת הכוכבים','תנשמת','f','night',[9,12,8,11],'song',['valley','grove'],'night','','shield','first','כנף שקטה','טופר עדין',['meat'],'נוצה לבנה ליד הסדק','מי שמסתכל בכנפיים שלה מוצא את הכוכבים של אותו לילה.','חקלאים בישראל תולים תיבות קינון לתנשמות, כי הן צדות מכרסמים בשדות. כך צריך פחות רעל.'],
[10,'דורבן הירח','דורבן','m','night',[12,9,12,7],'food',['valley','desert'],'night','','heal','guard','יער של קוצים','רשרוש קוצים',['roots','figs'],'קוץ שחור לבן על השביל','כשהירח מלא, כל קוץ שלו מאיר בקצה.','הדורבן לא יורה קוצים. הקוצים הם שערות שהתקשו, והם נושרים בקלות כשנוגעים בהם.'],
[11,'עטלף הדמדומים','עטלף פירות','m','night',[10,11,9,11],'food',['coast','grove'],'night','','cheer','team','ליל תאנים','טפיחת כנף',['figs'],'תאנה חצי אכולה','הוא מקפל את השקיעה בכנפיים שלו ופותח אותה כשמחשיך.','עטלף הפירות נוקש בלשון ומקשיב להד. כך הוא מוצא את הדרך בחושך.'],
[12,'צבועת הערפל','צבוע מפוספס','f','night',[13,12,10,7],'still',['desert','cliffs'],'night','','focus','drain','ערפל לבן','נהמה',['rest'],'ערפל נמוך ליד המערה','היא ביישנית מאוד. הערפל יוצא מהרעמה שלה כשהיא רוצה להתחבא.','הצבוע אוכל בעיקר פגרים, וכך הוא עוזר לנקות את הטבע. כשהוא נבהל הוא זוקף את הרעמה ונראה גדול יותר.'],
[13,'שלדג הטיפות','שלדג גמדי','m','water',[8,12,7,13],'song',['coast','grove'],'day','winter','focus','first','צלילה כחולה','מקור מהיר',['fish'],'הבזק כחול מעל המים','כל נוצה שלו מתחילה כטיפה.','השלדג הגמדי מגיע לישראל בחורף. הוא יושב מעל המים, צולל בבת אחת, וחוזר לענף עם דג במקור.'],
[14,'לוטרת הזרם','לוטרה','f','water',[11,10,9,10],'food',['grove'],'night','','cheer','double','מפל קטן','גלגול',['fish'],'סימני גלישה בבוץ','הנחל ממשיך לזרום על הגב שלה גם כשהיא יוצאת לגדה.','כשהלוטרה צוללת היא סוגרת את האוזניים ואת הנחיריים. בישראל היא חיה בסכנת הכחדה.'],
[15,'סלמנדרת הגשם','סלמנדרה כתומה','f','water',[11,9,10,10],'song',['grove','cliffs'],'night','winter','heal','team','גשם ראשון','התזה',['bugs'],'נצנוץ צהוב בין עלים רטובים','הנקודות על הגב שלה נדלקות עם הטיפה הראשונה של החורף.','הסלמנדרה יוצאת מהמחבוא בלילות גשומים. את הראשנים שלה היא משריצה בבריכות חורף ובמעיינות.'],
[16,'צופית הזריחה','צופית','f','sun',[9,11,8,13],'song',['valley','coast'],'day','','heal','team','זריחה','דקירת מקור',['flowers','bugs'],'רפרוף ליד פרח','היא מתעוררת ראשונה וצובעת את העמק בזהב.','הצופית שוקלת בערך שבעה גרמים. היא שותה צוף מפרחים ובונה קן תלוי שנראה כמו ארנק קטן.'],
[17,'צבי השיבולים','צבי ארץ ישראלי','m','sun',[10,11,9,10],'still',['valley','cliffs'],'dusk','','shield','first','ריצת השיבולים','קפיצה',['leaves'],'עשב כפוף, מישהו עבר כאן','איפה שהוא עובר, השדה נעשה זהוב.','הצבי הארץ ישראלי יכול לרוץ במהירות של עד 80 קילומטרים בשעה. גם לנקבות יש קרניים, אבל דקות וקצרות יותר.'],
[18,'יחמור האלון','יחמור פרסי','m','leaf',[13,11,9,7],'still',['grove'],'dusk','','cheer','big','יער מתעורר','נגיחת ענף',['leaves'],'בלוט טרי על האדמה','בסתיו נושרים לו עלים מהקרניים, ובאביב הן מלבלבות.','היחמור הפרסי נעלם מהארץ. בשנת 1996 התחילו להחזיר אותו לטבע, בנחל כזיב שבגליל.'],
[19,'קיפוד הדרדרים','קיפוד','m','leaf',[11,8,12,8],'food',['valley','coast'],'night','nowinter','focus','guard','כדור דרדרים','גלגול קוצים',['bugs','snails'],'רחרוח קטן בשיח','דבורים טועות וחושבות שהוא שיח פורח.','כשהקיפוד מפחד הוא מתגלגל לכדור, וכל הקוצים פונים החוצה. בחורף קר הוא ישן הרבה.'],
[20,'ארנבת הרקפות','ארנבת','f','leaf',[9,10,8,13],'still',['valley'],'dusk','','heal','team','פריחת הרקפות','בעיטה',['leaves','flowers'],'רקפת שזזה מהמקום','היא מתחבאת בין רקפות, ורק האף שלה זז.','ארנבות נולדות עם פרווה ועיניים פקוחות. הן לא חופרות מחילה אלא נחות בשקע קטן בקרקע.'],
[21,'נשר העננים','נשר','m','wind',[12,12,9,7],'song',['cliffs','desert'],'day','','shield','big','צל העננים','הדיפת כנף',['rest'],'צל גדול חולף על הסלע','הוא אוסף עננים קטנים בצווארון ומשחרר אותם מעל הרים.','מוטת הכנפיים של הנשר מגיעה ליותר משני מטרים וחצי. הוא דואה שעות כמעט בלי לנפנף.'],
[22,'חסידת הרוח','חסידה לבנה','f','wind',[11,10,9,11],'song',['coast','grove'],'day','migrate','heal','team','רוח של מסע','צעד ארוך',['fish','bugs'],'נקישות מקור מרחוק','היא נושאת בכנפיים רוח מכל ארץ שעברה בה.','המוני חסידות עוברות מעל ישראל באביב ובסתיו, וחלק נשארות לחורף. הן מדברות בנקישות מקור.'],
[23,'צב הגבישים','צב יבשה','m','stone',[14,8,14,4],'food',['valley','coast'],'day','nowinter','cheer','team','לב הגביש','הדיפת שריון',['leaves','flowers'],'שביל איטי בין העשבים','מתחת לשריון שלו צומחים גבישים, אחד לכל עשר שנים.','השריון של הצב הוא חלק מהשלד שלו. עמוד השדרה והצלעות מחוברים אליו, ולכן הוא לא יכול לצאת ממנו.'],
[24,'סרטן הצור','סרטן נחלים','m','stone',[11,13,12,6],'song',['grove'],'night','','shield','double','צבת הצור','צביטה',['snails','leaves'],'נקישת אבן ליד המים','הוא מלטש את הצבתות על אבני הנחל עד שהן מבריקות.','הצאצאים של סרטן הנחלים בוקעים מהביצה כסרטנים קטנים ושלמים. סרטני ים רבים בוקעים קודם כזחלים.'],
[25,'שקנאי האגם','שקנאי לבן','m','water',[12,11,9,8],'still',['lake','coast'],'day','migrate','shield','big','מפל מהמקור','טפיחת כנף',['fish'],'אדוות רחבות על המים','בכיס שמתחת למקור שלו הוא נושא אגם קטן, וכשחם הוא משקה את הפרחים.','לשקנאי יש כיס עור גדול מתחת למקור. הוא דג איתו כמו ברשת, ומרוקן את המים לפני שהוא בולע.'],
[26,'שרקרק השמש','שרקרק','m','sun',[8,12,8,13],'food',['valley','lake'],'day','summer','focus','double','צלילת זהב','ניקור מהיר',['bugs'],'שריקה מתגלגלת בשמיים','הוא אוסף קרני שמש בנוצות ומפזר אותן כשהוא צולל.','לפני שהשרקרק בולע דבורה הוא משפשף אותה בענף, וכך העוקץ יוצא. הוא מקנן במחילה שהוא חופר בקיר של אדמה.'],
[27,'חתול הקנים','חתול ביצות','m','night',[10,12,8,11],'still',['lake'],'night','','cheer','drain','צל בין הקנים','כף רכה',['meat'],'עיניים צהובות בין הקנים','בלילה הכוכבים יורדים לשתות מהאגם, וחלק מהם נשארים לו בפרווה.','חתול הביצות גר ליד מים, בין קנים וצמחים גבוהים. הוא יודע לשחות, ויש לו רגליים ארוכות וזנב קצר יחסית.'],
[28,'עגור השיירה','עגור אפור','m','wind',[11,11,9,10],'song',['lake','valley'],'day','winter','heal','first','מחול הרוח','צעד ריקוד',['roots','bugs'],'קריאת חצוצרה מהשמיים','הוא מכיר את הדרך של כל הרוחות, ורוקד עם מי שמקשיב.','עשרות אלפי עגורים חורפים בעמק החולה. הם ישנים בעמידה במים רדודים, ושם קל להם לשמוע אם מישהו מתקרב.'],
[29,'אילנית הנרקיסים','אילנית מצויה','f','leaf',[9,11,9,12],'song',['lake','grove'],'night','','focus','team','מקהלת הביצה','קפיצה ארוכה',['bugs'],'קרקור קטן מתוך עלה','על הגב שלה צומח נרקיס אחד, והוא נפתח כשהיא שרה.','לאילנית יש כריות נדבקות בקצות האצבעות, ולכן היא מטפסת על עלים וקנים. היא יכולה להחליף גוון מירוק לחום.'],
[30,'תאו הבוץ','תאו מים','m','stone',[15,10,12,4],'food',['lake'],'day','','heal','guard','שריון הבוץ','נגיחת קרן',['leaves','roots'],'טביעות פרסה עמוקות בבוץ','הבוץ התייבש עליו שכבה אחרי שכבה, והפך לשריון של אבן.','התאו אוהב לשכב במים ובבוץ. כך הוא מתקרר ונפטר מחרקים. עדר של תאואים חי בשמורת החולה.']
].map(function(r){return{id:r[0],name:r[1],real:r[2],g:r[3],el:r[4],s:r[5],game:r[6],hab:r[7],act:r[8],sea:r[9],sup:r[10],sig:r[11],sigN:r[12],bas:r[13],food:r[14],trace:r[15],story:r[16],fact:r[17]};});
var RARE=[];function an(id){return id>100?RARE[id-101]:A[id-1];}
function pic(id){return'c_'+(id<10?'0':'')+id;}
var MAXL=20,GROW=[6,13],GCOST=[40,100],STAGE=['צעיר','בוגר','זוהר'],STAGEF=['צעירה','בוגרת','זוהרת'];
function need(l){return 18+l*6;}
// numbers of one animal at a level. stage adds 8% each, closeness 1.5% each heart
function calc(id,l,st,cl){var a=an(id).s,k=(1+.08*(st||0))*(1+.015*(cl||0));return{hp:Math.round(a[0]*(7+.42*l)*Math.sqrt(k)),atk:a[1]*(1+.06*l)*k,def:a[2]*(1+.02*l),spd:a[3]*(1+.02*l)};}
function fighter(o){var c=calc(o.id,o.l,o.st,o.cl);return{id:o.id,el:an(o.id).el,l:o.l,st:o.st||0,hp:c.hp,mhp:c.hp,atk:c.atk,def:c.def,spd:c.spd,en:2,fx:{},sh:0,ch:0};}
function battle(a,b,boost){return{s:[{t:a.map(fighter),i:0,k:1},{t:b.map(fighter),i:0,k:boost||1}],n:1,over:null};}
function act(b,s){return b.s[s].t[b.s[s].i];}
function moves(f){var a=an(f.id),d=f.fx.night?1:0,S=SUP[a.sup],G2=SIG[a.sig];return[
{k:'basic',n:a.bas,c:0,p:14,d:'מוסיף אנרגיה'},{k:'strike',n:STRIKE[a.el],c:2+d,p:27,d:FX[a.el][0]+': '+FX[a.el][1]},{k:'sup',n:S[0],c:S[2]+(S[2]?d:0),p:0,d:S[1]},{k:'sig',n:a.sigN,c:4+d,p:G2[0],d:G2[1]}];}
// expected damage of one hit
function hitv(f,g,p,el){var e=el?eff(f.el,g.el):1;return p*(f.atk/10)/(g.def/10)*e*(f.ch?1.3:1)*(f.fx.sun?.75:1)*(g.fx.stone?1.28:1)*(g.sh?.5:1);}
function round(b,xa,xb,tm,rnd){rnd=rnd||Math.random;var ev=[],X=[xa,xb],ord=[0,1];
 function pr(s){var x=X[s],f=act(b,s);if(x.t==='sw')return 1e4+f.spd;var m=moves(f)[x.m];return(m.k==='sig'&&an(f.id).sig==='first'?5e3:0)+(m.k==='sup'&&an(f.id).sup==='shield'?2e3:0)+f.spd*(f.fx.water?.01:1);}
 if(pr(1)>pr(0)||(pr(1)===pr(0)&&rnd()<.5))ord=[1,0];
 var out=[false,false];
 ord.forEach(function(s){if(b.over!==null||out[s])return;var x=X[s],me=b.s[s],f=act(b,s),o=1-s,g=act(b,o);
  if(x.t==='sw'){if(f.fx.leaf||!me.t[x.i]||me.t[x.i].hp<=0||x.i===me.i)return;me.i=x.i;var nf=act(b,s);nf.sh=Math.max(nf.sh,1);ev.push({t:'sw',s:s,i:x.i});return;}
  var m=moves(f)[x.m];if(f.en<m.c)m=moves(f)[0];f.en-=m.c;var a=an(f.id),e={t:'mv',s:s,k:m.k,n:m.n,hits:[],eff:1,fx:null,sup:null,heal:0};ev.push(e);
  if(m.k==='basic')f.en=Math.min(6,f.en+1);
  if(m.k==='sup'){e.sup=a.sup;if(a.sup==='heal'){var h=Math.round(f.mhp*.26);h=Math.min(h,f.mhp-f.hp);f.hp+=h;e.heal=h;f.fx={};}if(a.sup==='shield')f.sh=2;if(a.sup==='cheer')f.ch=4;if(a.sup==='focus')f.en=Math.min(6,f.en+3);return;}
  var n=m.k==='sig'&&a.sig==='double'?2:1;
  for(var i=0;i<n&&g.hp>0;i++){var d=Math.max(1,Math.round(hitv(f,g,m.p,m.k!=='basic')*(.93+rnd()*.14)*me.k*(tm&&tm[s]||1)));if(g.sh)g.sh--;g.hp=Math.max(0,g.hp-d);e.hits.push(d);}
  if(m.k!=='basic')e.eff=eff(f.el,g.el);
  var tot=e.hits.reduce(function(p,q){return p+q;},0);
  if(m.k==='sig'){if(a.sig==='drain'){e.heal=Math.min(f.mhp-f.hp,Math.round(tot*.5));f.hp+=e.heal;}if(a.sig==='guard')f.sh=2;if(a.sig==='team'){me.t.forEach(function(q){if(q.hp>0)q.hp=Math.min(q.mhp,q.hp+Math.round(q.mhp*.09));});e.team=1;}}
  if(g.hp>0&&(m.k==='strike'||(m.k==='sig'&&(a.sig==='double'||a.sig==='big')))){var z=f.el;e.fx=z;if(z==='water'||z==='wind')g.en=Math.max(0,g.en-1);if(z==='wind'){g.sh=0;}else g.fx[z]=z==='water'?2:3;}
  if(f.ch)f.ch--;
  if(g.hp<=0){out[o]=true;ev.push({t:'out',s:o,i:b.s[o].i});if(!b.s[o].t.some(function(q){return q.hp>0;})){b.over=s;ev.push({t:'end',w:s});}}
 });
 if(b.over===null){[0,1].forEach(function(s){var f=act(b,s);if(f.hp>0&&f.fx.leaf){var d=Math.min(f.hp-1,Math.round(f.mhp*.05));if(d>0){f.hp-=d;ev.push({t:'tick',s:s,d:d});}}b.s[s].t.forEach(function(q,i){if(q.hp<=0)return;q.en=Math.min(6,q.en+1);if(i===b.s[s].i)for(var k in q.fx){q.fx[k]--;if(q.fx[k]<=0)delete q.fx[k];}else q.fx={};});});
 b.n++;if(b.n>40){var r=[0,1].map(function(s){return b.s[s].t.reduce(function(p,q){return p+q.hp/q.mhp;},0);});b.over=r[0]>=r[1]?0:1;ev.push({t:'end',w:b.over,time:1});}}
 return ev;}
function match(f,g){return eff(f.el,g.el)/eff(g.el,f.el)*Math.sqrt(f.hp/f.mhp+.15);}
function nextIn(b,s){var g=act(b,1-s),best=-1,v=-1;b.s[s].t.forEach(function(f,i){if(f.hp>0){var m=match(f,g);if(m>v){v=m;best=i;}}});return best;}
function copy(b){return{n:b.n,over:b.over,s:b.s.map(function(x){return{i:x.i,k:x.k,t:x.t.map(function(f){var c={};for(var k in f)c[k]=f[k];c.fx={};for(k in f.fx)c.fx[k]=f.fx[k];return c;})};})};}
function worth(b,s){if(b.over!==null)return b.over===s?9:-9;function side(q){return b.s[q].t.reduce(function(v,f,i){return f.hp<=0?v:v+.45+f.hp/f.mhp+f.en*.035+(i===b.s[q].i?(f.ch?.07*f.ch:0)+(f.sh?.09:0)-(f.fx.stone?.1:0)-(f.fx.sun?.1:0)-(f.fx.night?.06:0)-(f.fx.leaf?.12:0):0);},0);}var f=act(b,s),g=act(b,1-s);return side(s)-side(1-s)+(f.hp>0&&g.hp>0?.16*(Math.log(match(f,g))-Math.log(match(g,f))):0);}
function options(b,s){var f=act(b,s),L=[];moves(f).forEach(function(m,i){if(m.c<=f.en)L.push({t:'mv',m:i});});if(!f.fx.leaf)b.s[s].t.forEach(function(q,i){if(i!==b.s[s].i&&q.hp>0)L.push({t:'sw',i:i});});return L;}
function half(){return .5;}
// skill 0 (random) to 1 (plans one round ahead against every answer). style: bold, calm, change, trick
function ai(b,s,skill,style,rnd){rnd=rnd||Math.random;var me=options(b,s),him=options(b,1-s),f=act(b,s),M=moves(f),L=me.map(function(x){var v=him.map(function(y){var c=copy(b);round(c,s?y:x,s?x:y,null,half);return worth(c,s);});v.sort(function(p,q){return p-q;});var avg=v.reduce(function(p,q){return p+q;},0)/v.length,r=v[0]*.45+avg*.55;
 if(x.t==='sw')r+=style==='change'?.12:-.05;else{var k=M[x.m].k;if(style==='bold')r+=k==='sig'||k==='strike'?.08:0;if(style==='calm')r+=k==='sup'?.09:0;if(style==='trick')r+=k==='strike'||k==='sup'?.05:0;}
 return[x,r+(1-skill)*(rnd()-.5)*2.2];});L.sort(function(p,q){return q[1]-p[1];});return L[0][0];}
// ten keepers. name, place, element line, team, level, skill, style, habitat, before, win, lose
var K=[
['נועם','שומר השביל','סקרן, ותמיד שוכח להתחלף',[20,3,16],2,.25,'bold','valley','היי! גם אני התחלתי כאן. מראים אחד לשני מה למדנו?','יפה! עוד אף אחד לא ניצח אותי היום.','היה קרוב. תנסו לשים לב לגלגל היסודות.'],
['תמר','שומרת המטע','סבלנית, מחכה שתתעייפו',[19,7,18],4,.4,'calm','grove','במטע שלי שום דבר לא ממהר. גם לא אני.','כמו עץ טוב, גדלתם לאט ויפה.','רוח מפזרת עלים. זה רמז.'],
['ים','שומר החוף','מהיר ומצחיק, אוהב להפתיע',[13,14,6],5,.5,'bold','coast','מי שמגיע אחרון נרטב!','טוב, הפעם אני נרטבתי.','הגל תפס אתכם. אבן עוצרת מים, זוכרים?'],
['סבתא רחל','שומרת הגחלים','חמה ונדיבה, אבל לא מוותרת',[1,5,17],7,.58,'calm','desert','קודם תה, אחר כך תחרות. שתיתם? יאללה.','איזה יופי. קחו, זה בשבילכם.','לא נורא. מחר תבואו שוב, ואני אכין עוד תה.'],
['סלע','שומר המצוק','מדבר מעט, מגן הרבה',[23,2,24],8,.65,'calm','cliffs','מוכנים.','מכובד.','עוד פעם. לאט יותר.'],
['ליה','שומרת הרוח','לא יושבת במקום, מחליפה כל הזמן',[8,22,4],10,.72,'change','coast','תפסו אותי אם אתם יכולים!','וואו, נשארתם יציבים גם ברוח.','הייתי פה, הייתי שם. בפעם הבאה תנחשו לאן.'],
['לילך','שומרת הלילה','לוחשת, ורואה כל דבר',[9,10,12],12,.8,'trick','valley','ששש. בחושך שומעים טוב יותר.','ראיתם אור במקום שאחרים רואים רק חושך.','גם הכוכבים מפסידים לפעמים. לעננים.'],
['גיל וגל','התאומים מהנחל','אחד מתכנן והשנייה מתפרצת',[15,24,21],14,.86,'bold','grove','אנחנו תמיד מסכימים. כמעט תמיד.','גל אמרה שתנצחו. גיל אמר שלא.','הפעם גיל צדק.'],
['ד״ר מרווה','חוקרת הפלאים','מכירה כל חולשה של כל חיה',[11,23,5],16,.94,'change','desert','קראתי עליכם במחברת שלי. בואו נבדוק אם צדקתי.','אצטרך לכתוב את העמוד הזה מחדש.','בדיוק כמו שרשמתי. נסו להפתיע אותי.'],
['אביגיל','שומרת העמק','ותיקה ושקטה, חברה של כל החיות',[17,12,18],18,1,'trick','valley','חיכיתי לכם. החיות סיפרו לי עליכם דברים טובים.','העמק בידיים טובות. עכשיו גם אתם שומרים עליו.','אתם קרובים מאוד. אני אחכה.']
].map(function(k,i){return{i:i,name:k[0],role:k[1],line:k[2],team:k[3],l:k[4],skill:k[5],style:k[6],hab:k[7],hi:k[8],win:k[9],lose:k[10]};});
var HAB=[['valley','העמק','c_key.jpg','פתוח תמיד'],['coast','החוף','c_coast.webp','צריך שלושה חברים',3,0],['grove','החורש','c_grove.webp','צריך שישה חברים',6,0],['desert','המדבר','c_desert.webp','צריך תשעה חברים ושני תגים',9,2],['cliffs','המצוקים','c_cliffs.webp','צריך שלושה עשר חברים וארבעה תגים',13,4],['lake','האגם','c_lake.webp','צריך שבעה עשר חברים וחמישה תגים',17,5]].map(function(h){return{id:h[0],name:h[1],pic:h[2],how:h[3],n:h[4]||0,b:h[5]||0};});
// weight of meeting an animal now. t={ph,se}
function chance(a,t,cave){var act=a.act,p;if(cave)p=act==='night'?1.4:0;else if(act==='any')p=.8;else if(act==='night')p=t.ph==='night'?1.3:t.ph==='day'?.04:.6;else if(act==='day')p=t.ph==='day'?1:t.ph==='night'?.15:.8;else p=t.ph==='dawn'||t.ph==='dusk'?1.5:t.ph==='day'?.5:.45;
 var s=a.sea;if(s==='migrate')p*=t.se==='spring'||t.se==='autumn'?2:t.se==='winter'?.7:.35;else if(s==='nowinter')p*=t.se==='winter'?.45:1.1;else if(s)p*=s===t.se?2:.5;return p;}
G.CR={RARE:RARE,EL:EL,WHEEL:WHEEL,FX:FX,STRIKE:STRIKE,SUP:SUP,SIG:SIG,A:A,an:an,pic:pic,K:K,HAB:HAB,MAXL:MAXL,GROW:GROW,GCOST:GCOST,need:need,calc:calc,beats:beats,eff:eff,battle:battle,copy:copy,round:round,act:act,moves:moves,hitv:hitv,ai:ai,nextIn:nextIn,chance:chance,stage:function(id,st){return(an(id).g==='f'?STAGEF:STAGE)[st];}};
})(typeof window==='undefined'?globalThis:window);

// ---- page part: saved state, clock, sound, small shared pieces
(function(){
if(typeof window==='undefined')return;
var C=window.CR,day=ilToday().key;
var s=store.get('creatures',null);if(!s||s.v!==1)s={v:1,own:{},team:[],car:20,bad:[],star:[],wins:0,losses:0,meets:0,hab:'valley',tr:{},snd:0,easy:0,guest:'',seen:{},q:null};
if(!s.q||s.q.d!==day)s.q={d:day,meet:0,win:0,train:0,got:{}};
C.s=s;C.FOOD={leaves:['עלים ועשב',1],figs:['תאנים',2],roots:['פקעות ושורשים',3],bugs:['חרקים',4],fish:['דגים קטנים',5],flowers:['פרחים וצוף',6],snails:['חלזונות',7],grass:['עשב ים',8],meat:['בעלי חיים קטנים',0],rest:['פגרים',0]};
C.save=function(){store.set('creatures',s);C.head();};
C.count=function(){return Object.keys(s.own).length;};
C.head=function(){$$('[data-car]').forEach(function(e){e.textContent=s.car;});$$('[data-friends]').forEach(function(e){e.textContent=C.count()+'/'+C.A.length;});};
C.avg=function(){var t=s.team;return t.length?t.reduce(function(a,i){return a+s.own[i].l;},0)/t.length:1;};
C.mine=function(id){var o=s.own[id];return{id:+id,l:o.l,st:o.st,cl:o.cl};};
C.open=function(h){return C.count()>=h.n&&s.bad.length>=h.b;};
C.g=function(id,m,f){return C.an(id).g==='f'?f:m;};
// clock of the valley: real sunrise and sunset in Israel
C.now=function(){var d=new Date(),t=ilToday(d),c=CITIES['תל אביב'],n=Math.floor((Date.UTC(t.y,t.m-1,t.d)-Date.UTC(t.y,0,0))/864e5),B=2*Math.PI*(n-81)/364,eq=9.87*Math.sin(2*B)-7.53*Math.cos(B)-1.5*Math.sin(B),noon=Date.UTC(t.y,t.m-1,t.d)+(720-4*c[1]-eq)*6e4,ss=sunset(t.y,t.m,t.d,c[0],c[1],.833),sr=2*noon-ss,x=+d,ph=x<sr-30*6e4||x>ss+45*6e4?'night':x<sr+75*6e4?'dawn':x>ss-60*6e4?'dusk':'day',se=t.m<3||t.m===12?'winter':t.m<6?'spring':t.m<9?'summer':'autumn';
 return{ph:ph,se:se,sr:sr,ss:ss,pn:{night:'לילה',dawn:'זריחה',day:'יום',dusk:'שקיעה'}[ph],sn:{winter:'חורף',spring:'אביב',summer:'קיץ',autumn:'סתיו'}[se]};};
C.ACT={day:'ביום',night:'בלילה',dusk:'בזריחה ובשקיעה',any:'בכל שעה'};
C.SEA={winter:'בעיקר בחורף',spring:'בעיקר באביב',summer:'בעיקר בקיץ',migrate:'בעיקר באביב ובסתיו',nowinter:'פחות בחורף'};
// experience. returns number of levels gained
C.gain=function(id,x){var o=s.own[id],up=0;if(!o)return 0;if(o.l>=C.MAXL){o.x=0;return 0;}o.x+=Math.round(x);while(o.l<C.MAXL&&o.x>=C.need(o.l)){o.x-=C.need(o.l);o.l++;up++;}if(o.l>=C.MAXL)o.x=0;return up;};
C.canGrow=function(id){var o=s.own[id];return o&&o.st<2&&o.l>=C.GROW[o.st];};
C.grow=function(id){var o=s.own[id];if(!C.canGrow(id)||s.car<C.GCOST[o.st])return false;s.car-=C.GCOST[o.st];o.st++;C.save();return true;};
C.join=function(id){var n=!s.own[id];s.seen[id]=1;if(n){s.own[id]={l:Math.max(1,Math.round(C.avg())-(s.team.length>2?1:0)),x:0,st:0,cl:0};var o=s.own[id];if(s.team.length<3)s.team.push(id);}return n;};
C.TASKS=[['meet',2,'לפגוש שתי חיות',20],['win',1,'לנצח בתחרות אחת',25],['train',1,'להתאמן פעם אחת',10]];
C.claim=function(i){var q=C.TASKS[i];if(s.q[q[0]]>=q[1]&&!s.q.got[q[0]]){s.q.got[q[0]]=1;s.car+=q[3];C.save();return true;}return false;};
C.src=function(id,big){var n=(id<10?'0':'')+id;if(id>100)return BASE+'img/'+(big?'wo_g'+(id-100):'cs_g'+(id-100))+'.webp';return BASE+'img/'+(big?'cr_':'cs_')+n+'.webp';};
C.dir=function(id){return[4,5,8].indexOf(id)>=0?-1:1;};
// framed picture. frame and glow show the stage
C.por=function(id,st,o){o=o||{};var i=el('img',{src:C.src(id,o.big),alt:o.alt===undefined?C.an(id).name:o.alt,loading:o.eager?null:'lazy',decoding:'async'});return el('span',{class:'cr-por e-'+C.an(id).el+' st'+(st||0)+(o.cls?' '+o.cls:''),},[i]);};
C.tag=function(e){return el('span',{class:'cr-el e-'+e,text:C.EL[e][0]});};
C.hearts=function(n){return el('span',{class:'cr-hearts',role:'img','aria-label':'קרבה '+n+' מתוך 5'},[0,1,2,3,4].map(function(i){return el('i',{class:i<n?'on':''});}));};
// sound made in the browser, silent until turned on
var ac;C.tone=function(f,t,d,ty,v){if(!s.snd)return;try{ac=ac||new(window.AudioContext||window.webkitAudioContext)();if(ac.state==='suspended')ac.resume();var o=ac.createOscillator(),g=ac.createGain(),n=ac.currentTime+(t||0);o.type=ty||'triangle';o.frequency.setValueAtTime(f,n);g.gain.setValueAtTime(.0001,n);g.gain.exponentialRampToValueAtTime(v||.16,n+.015);g.gain.exponentialRampToValueAtTime(.0001,n+(d||.35));o.connect(g).connect(ac.destination);o.start(n);o.stop(n+(d||.35)+.03);}catch(e){}};
C.noise=function(d,f,v){if(!s.snd)return;try{ac=ac||new(window.AudioContext||window.webkitAudioContext)();var n=ac.sampleRate*d,b=ac.createBuffer(1,n,ac.sampleRate),x=b.getChannelData(0);for(var i=0;i<n;i++)x[i]=(Math.random()*2-1)*Math.pow(1-i/n,2);var q=ac.createBufferSource(),l=ac.createBiquadFilter(),g=ac.createGain();q.buffer=b;l.type='lowpass';l.frequency.value=f;g.gain.value=v||.3;q.connect(l).connect(g).connect(ac.destination);q.start();}catch(e){}};
C.SC=[392,440,523.25,587.33,659.25,783.99,880,1046.5];
C.fx=function(k){var S=C.SC;if(k==='win')[2,4,5,7].forEach(function(n,i){C.tone(S[n],i*.12,.5);});else if(k==='lose')[4,2,0].forEach(function(n,i){C.tone(S[n]/2,i*.17,.5);});else if(k==='heal')[0,2,4].forEach(function(n,i){C.tone(S[n],i*.07,.3,'sine');});else if(k==='hit'){C.noise(.18,900,.35);C.tone(120,0,.16,'sine',.25);}else if(k==='tap')C.tone(S[3],0,.12,'sine',.1);else if(k==='bad')C.tone(150,0,.25,'sawtooth',.05);else if(k==='grow')[0,2,3,4,5,7].forEach(function(n,i){C.tone(S[n],i*.1,.8,'sine');});};
C.quiet=window.matchMedia&&matchMedia('(prefers-reduced-motion:reduce)').matches;
function set(){$$('[data-snd]').forEach(function(b){b.setAttribute('aria-pressed',!!s.snd);b.textContent=s.snd?'צליל פועל':'צליל כבוי';});$$('[data-easy]').forEach(function(b){b.setAttribute('aria-pressed',!!s.easy);b.textContent=s.easy?'מצב קל פועל':'מצב קל כבוי';});}
document.addEventListener('click',function(e){var a=e.target.closest('[data-snd]'),b=e.target.closest('[data-easy]');if(a){s.snd=s.snd?0:1;C.save();set();C.fx('win');}if(b){s.easy=s.easy?0:1;C.save();set();}});
// light particles on a canvas over the picture. kinds by element
C.canvas=function(cv){var x=cv.getContext('2d'),P=[],W,H,R=1,run=false,amb=null,draw=null,last=0;function size(){var r=cv.getBoundingClientRect();R=Math.min(2,window.devicePixelRatio||1);W=r.width;H=r.height;cv.width=W*R;cv.height=H*R;}size();addEventListener('resize',size);
 var glow={};function dot(c){if(glow[c])return glow[c];var g=document.createElement('canvas');g.width=g.height=64;var q=g.getContext('2d'),r=q.createRadialGradient(32,32,0,32,32,32);r.addColorStop(0,'#fff');r.addColorStop(.18,c);r.addColorStop(.5,c+'55');r.addColorStop(1,c+'00');q.fillStyle=r;q.fillRect(0,0,64,64);return glow[c]=g;}
 function loop(t){if(!run)return;var d=Math.min(.05,(t-last)/1000||.016);last=t;x.setTransform(R,0,0,R,0,0);x.clearRect(0,0,W,H);if(amb)amb(d);if(draw)draw(x,W,H,t/1000,dot);x.globalCompositeOperation='lighter';for(var i=P.length-1;i>=0;i--){var p=P[i];p.a+=d;if(p.a>=p.l){P.splice(i,1);continue;}if(p.a<0)continue;p.vy+=p.g*d;p.vx*=1-p.f*d;p.vy*=1-p.f*d;p.x+=p.vx*d+(p.w?Math.sin((p.a+p.w)*3)*p.w*d*6:0);p.y+=p.vy*d;var k=p.a/p.l,o=k<.15?k/.15:1-(k-.15)/.85;x.globalAlpha=o*p.o;var z=p.s*(1+k*p.q);
  if(p.t==='line'){x.strokeStyle=p.c;x.lineWidth=p.s*.12;x.beginPath();x.moveTo(p.x,p.y);x.lineTo(p.x-p.vx*.07,p.y-p.vy*.07);x.stroke();}else if(p.t==='shard'){x.globalCompositeOperation='source-over';x.save();x.translate(p.x,p.y);x.rotate(p.r+p.a*p.w*2);x.fillStyle=p.c;x.beginPath();x.moveTo(-z*.4,-z*.2);x.lineTo(z*.1,-z*.42);x.lineTo(z*.42,z*.1);x.lineTo(-z*.1,z*.34);x.fill();x.restore();x.globalCompositeOperation='lighter';}else if(p.t==='leaf'){x.globalCompositeOperation='source-over';x.save();x.translate(p.x,p.y);x.rotate(p.r+Math.sin(p.a*4+p.w)*1.1);x.fillStyle=p.c;x.beginPath();x.moveTo(-z*.5,0);x.quadraticCurveTo(0,-z*.42,z*.5,0);x.quadraticCurveTo(0,z*.42,-z*.5,0);x.fill();x.restore();x.globalCompositeOperation='lighter';}else x.drawImage(dot(p.c),p.x-z/2,p.y-z/2,z,z);}
  x.globalAlpha=1;x.globalCompositeOperation='source-over';requestAnimationFrame(loop);}
 function add(o){P.push(Object.assign({x:0,y:0,vx:0,vy:0,g:0,f:.6,a:0,l:1,s:14,q:0,c:'#F3D488',o:.9,w:0,r:Math.random()*6},o));}
 function ambient(ph){if(C.quiet){amb=null;return;}var n=0,cols={night:'#F2D27A',dusk:'#F0B070',dawn:'#F6D6B0',day:'#FFF3CF'};amb=function(d){n+=d*(ph==='night'?5:3);while(n>1){n--;add({x:Math.random()*W,y:H*(.35+Math.random()*.6),vx:(Math.random()-.5)*14,vy:-6-Math.random()*10,l:4+Math.random()*3,s:ph==='night'?10+Math.random()*12:5+Math.random()*6,c:cols[ph],o:ph==='night'?.8:.35,w:Math.random()*3,f:0});}};}
 function burst(el,px,py,n,dir){if(C.quiet)n=Math.min(n,6);for(var i=0;i<n;i++){var a=Math.random()*6.28,v=60+Math.random()*190,o={x:px+(Math.random()-.5)*30,y:py+(Math.random()-.5)*30,vx:Math.cos(a)*v+(dir||0)*60,vy:Math.sin(a)*v,f:2.2,l:.5+Math.random()*.6};
  if(el==='sun')Object.assign(o,{c:Math.random()<.5?'#FFB53A':'#FF7A2E',g:-90,s:16+Math.random()*22});if(el==='water')Object.assign(o,{c:Math.random()<.5?'#7FD3E6':'#CFF3FA',g:520,f:.4,s:9+Math.random()*13,vy:o.vy-110});if(el==='stone')Object.assign(o,{t:'shard',c:['#B9A78C','#8D7F6C','#6D6358'][i%3],g:620,f:.3,s:9+Math.random()*13,vy:o.vy-120,w:3});if(el==='wind')Object.assign(o,{t:'line',c:'#E6F1F4',vx:(dir||1)*(180+Math.random()*320),vy:(Math.random()-.5)*90,s:14,o:.7});if(el==='leaf')Object.assign(o,{t:'leaf',c:['#8DBB5E','#5F8F42','#C6D08A'][i%3],g:90,s:12+Math.random()*12,w:Math.random()*5});if(el==='night')Object.assign(o,{c:Math.random()<.6?'#9C92F2':'#E9E4FF',s:10+Math.random()*18,g:-20});if(el==='gold')Object.assign(o,{c:'#F3D488',g:-40,s:10+Math.random()*16});add(o);}}
 function shoot(el,x0,y0,x1,y1){if(C.quiet)return;for(var i=0;i<16;i++){var k=i/16;add({x:x0,y:y0+(Math.random()-.5)*18,vx:(x1-x0)/.34,vy:(y1-y0)/.34,f:0,a:-k*.12,l:.34,s:20-k*8,c:{sun:'#FF9A34',water:'#8ADBEB',stone:'#C9B79A',wind:'#E6F1F4',leaf:'#A5CF72',night:'#A79DF5'}[el]});}}
 return{start:function(){if(run)return;run=true;last=performance.now();size();requestAnimationFrame(loop);},stop:function(){run=false;P=[];},size:size,ambient:ambient,burst:burst,shoot:shoot,add:add,draw:function(f){draw=f;},dim:function(){return[W,H];}};};
C.wait=function(ms){return new Promise(function(r){setTimeout(r,ms);});};
document.addEventListener('DOMContentLoaded',function(){set();C.head();});set();C.save();
})();
