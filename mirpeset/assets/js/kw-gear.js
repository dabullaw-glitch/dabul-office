// Kingdom: all the gear. 8 weapon families and 5 armour kinds, 12 tiers each. new opponents, contracts, the deep tower. Runs after kw-data.js and before kingdom.js
(function(){
var D=KD,I={},p2=function(n){return(n<10?'0':'')+n;};
// tier: name, hero level, colour of the blow, weapon power (key, text)
var T=D.TIER=[['הדרך',1,'#E9D8B0'],['הנחושת',3,'#E59A62'],['המשמר',5,'#E6ECF2'],
['היער',7,'#A9D47A','leech','מחזיר לך 6% מהנזק כחיים'],['המלח',9,'#F6B8B4','weak','פגיעה בנקודה חלשה חזקה ב־20% יותר'],['הלילה',12,'#9FB0F2','crit','6% יותר סיכוי למכה קריטית'],
['הסופה',15,'#86C6FF','chain','אחת לכמה מכות נוסף ברק'],['השמש',18,'#FFD766','fury','מד שבע הלהבות מתמלא מהר יותר'],['הקרח',21,'#C5ECFF','freeze','לפעמים מקפיא את היריב לתור'],
['הדרקון',24,'#FF7A3A','burn','שורף את היריב שלושה תורות'],['הכוכבים',27,'#C79BFF','cd','מכה קריטית חזקה בהרבה'],['שבע הלהבות',30,'#FFE28A','all','שורף, וגם ממלא את מד הלהבות']];
// families: id, one word, what it does in a fight
var F=D.FAM={sword:['חרב','כל מכה שלישית חזקה ב־40%'],axe:['גרזן','מכה בדיוק בזמן מורידה הרבה יותר'],hammer:['פטיש','עובר דרך חסימות, ומכת הכוח חוזרת מהר יותר'],spear:['חנית','המכה הראשונה בקרב כפולה, וקל יותר להתחמק'],
dagger:['פגיונות','שתי מכות מהירות בכל תור, והרבה מכות קריטיות'],bow:['קשת','שני חיצים לפני שהקרב מתחיל, ופגיעה חזקה בנקודות חלשות'],staff:['מטה','מכות מדויקות מדליקות את היריב'],flail:['כדור שרשרת','לפעמים מסחרר את היריב, והוא מפסיד תור']};
var AR=D.ARM={head:'קסדת',body:'שריון',shield:'מגן',boots:'מגפי',amulet:'קמע'};
var B={weapon:[10,4],head:[3,2.2],body:[6,3.1],shield:[4.500,2.500],boots:[2,1.100],amulet:[1,1.050]};
D.WF={};// weapon id to family
Object.keys(F).forEach(function(f){T.forEach(function(t,i){var id=f+(i+1);I[id]=['weapon',F[f][0]+' '+t[0],'kwi_'+f+'_'+p2(i+1)+'.webp',t[1],Math.round(B.weapon[0]+B.weapon[1]*t[1])];D.WF[id]=f;});});
Object.keys(AR).forEach(function(s){T.forEach(function(t,i){I[s+(i+1)]=[s,AR[s]+' '+t[0],'kwi_'+s+'_'+p2(i+1)+'.webp',t[1],Math.round(B[s][0]+B[s][1]*t[1])];});});
D.ITEMS=I;D.tier=function(id){return+/\d+$/.exec(id)[0];};D.ids=Object.keys(I);
// the old pieces of saved games
D.OLD={h1:'head1',h2:'head2',h3:'head3',h4:'head5',b1:'body1',b2:'body2',b3:'body4',b4:'body5',w1:'sword1',w2:'hammer2',w3:'axe3',w4:'sword5',s1:'shield1',s2:'shield2',s3:'shield4',s4:'shield5',f1:'boots1',f2:'boots2',f3:'boots3',f4:'boots5',a1:'amulet1',a2:'amulet3',a3:'amulet4',a4:'amulet5'};
D.SET=[0,0,0,0,.06,.06,.14];
// ---- new opponents
var N={
spider:{n:'עכביש המערות',lvl:8,h:'מהיר. שתי מכות, ואז עוד אחת',hp:.95,atk:.98,rw:1.35,z:[2,3,4,4],g:[2,3,3],sp:'kw_spider',sc:.9,wk:0,at:['d','b','f'],dust:['#C9A46B','#FFB54A','#6E6150']},
serpent:{n:'נחש הנהר',lvl:9,h:'מטעה לפני שהוא מכיש',hp:1,atk:1.03,rw:1.4,z:[4,3,3,2],g:[2,3,3],sp:'kw_serpent',sc:.98,wk:1,at:['f','b','f'],dust:['#8FB8FF','#FFFFFF','#4C6CC0']},
lioness:{n:'לביאת הגחלים',lvl:12,h:'קופצת מהר. טבעת אדומה, זזים',hp:1,atk:1.08,rw:1.5,z:[4,3,3,2],g:[3,3,2],sp:'kw_lioness',sc:.88,wk:1,at:['h','d','b'],dust:['#FF8A3D','#FFD27A','#7A2A12']},
golem:{n:'גולם הגביש',lvl:13,h:'איטי וכבד. לא חוסמים אותו, מתחמקים',hp:1.22,atk:1.06,rw:1.55,z:[4,4,2,2],g:[3,3,2],sp:'kw_golem',sc:.95,wk:0,at:['h','b','h'],dust:['#7FD0FF','#C9B48A','#8E7A55']},
bull:{n:'שור המלחמה',lvl:15,h:'אלה אחת גדולה. מחכים לה וזזים',hp:1.15,atk:1.12,rw:1.6,z:[4,4,2,2],g:[3,3,2],sp:'kw_bull',sc:.95,wk:2,at:['h','b','d'],dust:['#C93A2A','#D9A441','#7A5A3A']},
armor:{n:'השריון הריק',lvl:17,h:'אף אחד לא בפנים. המגן שלו זז מהר',hp:1.08,atk:1.1,rw:1.65,z:[3,4,3,2],g:[3,3,3],gs:1.8,sp:'kw_armor',sc:.92,wk:1,at:['b','f','d','h'],dust:['#B07CFF','#C9E6D6','#D9A441']},
hydra:{n:'ההידרה',lvl:12,boss:12,deep:1,h:'שלושה ראשים, שלוש מכות ברצף',hp:1.45,atk:1.02,rw:3.4,z:[3,4,3,2],g:[3,3,2],sp:'kw_hydra',sc:.84,wk:0,at:['d','b','d'],sx:'flurry',dust:['#C9A46B','#FFB54A','#7A8A4A']},
king:{n:'מלך המגדל העמוק',lvl:18,boss:18,deep:1,h:'כשהוא מרים את החרב, אבנים נופלות מהתקרה',hp:1.55,atk:1.08,rw:4,z:[3,4,3,2],g:[3,3,2],sp:'kw_king',sc:.92,wk:1,at:['h','f','d'],sx:'stones',dust:['#5C74D8','#D9A441','#FFFFFF']}};
Object.keys(N).forEach(function(k){D.FOES[k]=N[k];});
var add={yaar:['spider'],delta:['serpent'],migdalor:['serpent'],mikhre:['spider','golem'],mikdash:['lioness'],nomad:['lioness'],mishmar:['armor','bull'],sheleg:['bull'],melah:['golem']};
D.PLACES.forEach(function(p){(add[p.id]||[]).forEach(function(f){p.foes.push(f);});p.l0=p.lvl;});['keeper','white','mask','queen','dragon'].forEach(function(k){D.FOES[k].b0=D.FOES[k].boss;});
// who waits on which floor under the tower
D.deepFoe=function(n){if(n%10===0)return n%20===0?'king':'hydra';var l=['boar','wolf','raider','salt','bird','scorp','spider','serpent','merc','statue','lioness','golem','bull','armor'],a=Math.min(l.length,3+Math.floor(n*.6)),b=Math.max(0,a-6);return l[b+(n*7+3)%(a-b)];};
D.deepLvl=function(n){return n+1+Math.floor(n/10);};
// ---- contracts: endless small missions. k what counts, t text, n how many, w weight of the prize
D.CON=[['foe','לנצח את @ # פעמים',[3,4,5],1.3],['win','לנצח ב־# קרבות',[5,7,9],1.2],['perfect','# חסימות מושלמות',[5,8,12],1],['up','לחזק ציוד # פעמים',[3,4,6],1],['power','# מכות כוח שפוגעות',[6,8,10],1],['visit','לצאת לדרך # פעמים',[4,5,7],1],['deep','לנצח ב־# קומות במגדל העמוק',[3,5,8],1.5],['find','למצוא # פריטים',[2,3,4],1.2],['quest','# מכות בדיוק בזמן',[10,15,20],1]];
// ---- book of gear: how many kinds, prize
D.COL=[[10,{g:200,f:4}],[20,{g:400,f:8}],[35,{g:800,it:2}],[50,{g:1500,f:20}],[75,{g:3000,it:2}],[100,{g:6000,it:3}],[130,{g:10000,it:3}],[156,{g:25000,it:3}]];
D.TIPS.push('בבית הנשק של ברוך יש נשק לכל רמה. שלושה פריטים מאותו סוג אפשר למזג לאחד טוב יותר.','מתחת לאולם יש מגדל נוסף, הפוך. אף אחד לא יודע כמה קומות יש בו.','מי שלובש ארבעה פריטים מאותה סדרה מקבל תוספת לכול.','מפרקים ציוד ישן ומקבלים ברזל. בלי ברזל אין חיזוקים גבוהים.');
})();
