// the level of the day: one quick game, one task, three tries, the same for everybody. LEVEL.of(day) = what is played, LEVEL.mine(day) = my result. used by the page games/level/ and by arc-core.js
(function(){'use strict';
// game, name, kinds: [counter, what is asked, unit one, unit many, three numbers for the stars, seconds or 0, fast, dark]
var G={hedgehog:['קיפוד בדרך','ar_01.jpg',[['fruit','כמה פירות תאספו?','פרי אחד','פירות',[15,32,60],0,1,0],['dist','כמה רחוק תגיעו?','מטר','מטר',[250,550,950],0,1.1,0],['smash','כמה עציצים תשברו?','עציץ אחד','עציצים',[2,5,9],0,1,0],['fruit','כמה פירות תאספו בחושך?','פרי אחד','פירות',[12,26,48],0,1,1]]],
cat:['חתול על הגג','ar_03.jpg',[['roofs','כמה גגות תעברו?','גג אחד','גגות',[12,26,45],0,1,0],['fish','כמה דגים תתפסו?','דג אחד','דגים',[5,12,22],0,1,0],['roofs','כמה גגות תעברו בחושך?','גג אחד','גגות',[9,20,36],0,1,1],['birds','כמה יונים תפתיעו באוויר?','יונה אחת','יונים',[2,5,9],0,1,0]]],
snake:['נחש בשוק','ar_06.jpg',[['fruit','כמה פירות תאכלו בשתי דקות?','פרי אחד','פירות',[14,28,44],120,1,0],['score','כמה נקודות תצברו בשתי דקות?','נקודה','נקודות',[250,600,1100],120,1.1,0]]],
basket:['קליעה לסל','ar_09.jpg',[['made','כמה סלים תקלעו בדקה?','סל אחד','סלים',[6,13,22],0,1,0],['score','כמה נקודות תצברו בדקה?','נקודה','נקודות',[18,45,90],0,1,0],['clean','כמה קליעות נקיות תקלעו בדקה?','קליעה נקייה אחת','קליעות נקיות',[3,7,13],0,1,0]]],
race:['מירוץ עגלות','ar_10.jpg',[['pass','כמה עגלות תעקפו?','עגלה אחת','עגלות',[4,11,21],0,1,0],['jump','כמה פעמים תעופו מהרמפה?','פעם אחת','פעמים',[2,4,8],0,1,0],['pass','כמה עגלות תעקפו בחושך?','עגלה אחת','עגלות',[3,8,16],0,1,1]]],
bubbles:['בועות','ar_07.jpg',[['score','כמה נקודות תצברו בשתי דקות?','נקודה','נקודות',[900,2400,4800],120,1,0],['combo','כמה פיצוצים תעשו ברצף, בשתי דקות?','פיצוץ אחד','פיצוצים',[3,6,10],120,1,0]]],
tower:['מגדל אבטיחים','ar_02.jpg',[['h','לאיזה גובה תגיעו?','אבטיח אחד','אבטיחים',[9,18,30],0,1,0],['perfect','כמה הנחות מדויקות תעשו?','הנחה אחת','הנחות מדויקות',[4,10,18],0,1,0],['h','לאיזה גובה תגיעו? היום מהר יותר','אבטיח אחד','אבטיחים',[8,16,26],0,1.18,0]]]};
var OR=['hedgehog','basket','cat','bubbles','race','snake','tower'],TRY=3,EP=Date.UTC(2026,11,21);
var L=window.LEVEL={TRY:TRY,GAMES:G,
 now:function(){var k=ilToday();return Math.round((Date.UTC(k.y,k.m-1,k.d)-EP)/864e5)+1;},
 // the order changes every week, a game never comes back before five others
 of:function(n){var w=Math.floor((n-1)/7),i=OR[((n-1)*(w%2?3:1)+w)%7],k=G[i][2],t=k[(w+n)%k.length];return{n:n,g:i,name:G[i][0],pic:G[i][1],k:t[0],ask:t[1],one:t[2],many:t[3],st:t[4],sec:t[5],fast:t[6],dark:!!t[7],seed:n*7919+13};},
 say:function(o,v){return v===1&&o.one!=='מטר'&&o.one!=='נקודה'?o.one:v.toLocaleString('he-IL')+' '+o.many;},
 stars:function(o,v){return v>=o.st[2]?3:v>=o.st[1]?2:v>=o.st[0]?1:0;},
 // {v best, c tries, st stars}
 mine:function(n){var a=store.get('day.level',{});return a&&a[n]||null;},
 left:function(n){var m=L.mine(n);return Math.max(0,TRY-(m?m.c:0));},
 put:function(n,v){var o=L.of(n),a=store.get('day.level',{});if(!a||typeof a!=='object'||Array.isArray(a))a={};var m=a[n]||{v:-1,c:0};if(m.c>=TRY)return{m:m,best:false,free:true};var b=v>m.v;m.c++;if(b){m.v=v;m.st=L.stars(o,v);m.s=Math.min(10,Math.round(v/o.st[2]*10));}m.t=Date.now();a[n]=m;store.set('day.level',a);return{m:m,best:b,free:false};},
 // a friend sends his result in the link: #c=day.value.name
 link:function(n,v,name){var b='';new TextEncoder().encode((name||'').replace(/[<>~.]/g,'').slice(0,14)).forEach(function(c){b+=String.fromCharCode(c);});var u=new URL(BASE+'games/level/',location.href.split('#')[0].split('?')[0]).href.replace(/index\.html$/,'');return u+'#c='+n+'.'+v+'.'+btoa(b).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');},
 rival:function(){var m=/#c=(\d{1,5})\.(\d{1,6})\.([\w-]{0,80})/.exec(location.hash);if(!m||+m[1]<1||+m[1]>L.now())return null;var s='';try{var t=atob(m[3].replace(/-/g,'+').replace(/_/g,'/')),a=new Uint8Array(t.length);for(var i=0;i<t.length;i++)a[i]=t.charCodeAt(i);s=new TextDecoder().decode(a).replace(/[<>\u0000-\u001f\u200e-\u200f\u202a-\u202e]/g,'').slice(0,14);}catch(e){}return{n:+m[1],v:+m[2],name:s};},
 share:function(n,v){var o=L.of(n),st=L.stars(o,v),nm=store.get('myname','');return Share.open({title:'השלב היומי',day:n,big:L.say(o,v),line:o.name,rows:[[0,1,2].map(function(i){return i<st?1:0;})],dots:'★★★☆☆☆'.slice(3-st,6-st),pic:o.pic,cta:'אותו שלב לכולם, שלושה ניסיונות. מי עובר אותי?',url:L.link(n,v,nm)});}
};
})();
