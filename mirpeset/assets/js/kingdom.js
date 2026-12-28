// Kingdom: one hero, saved in this browser. K.s = state, K.save(), K.stats(), K.sync() (life and power refill by time)
(function(){
var SLOTS={head:['קסדת הזקיף','k_item_03.jpg','הגנה',5,3],body:['שריון שרשראות','k_item_04.jpg','הגנה',9,5],weapon:['חרב המעבר','k_item_01.jpg','התקפה',14,6],shield:['מגן אלון','k_item_02.jpg','הגנה',7,4],boots:['מגפי דרך','k_item_05.jpg','זריזות',3,2],amulet:['קמע האודם','k_item_06.jpg','מזל',2,1]};
var d=ilToday().key;
var s=store.get('kingdom',null)||{v:1,name:'מאיה',lvl:1,xp:0,hp:100,en:20,gold:120,pot:2,gear:{head:1,body:1,weapon:1,shield:1,boots:1,amulet:1},t:Date.now(),wins:0,losses:0,q:null,places:{}};
if(!s.q||s.q.d!==d)s.q={d:d,win:0,up:0,visit:0,got:{}};
var K=window.K={s:s,SLOTS:SLOTS,save:function(){store.set('kingdom',s);K.head();},
val:function(k,l){var x=SLOTS[k];return x[3]+x[4]*((l||s.gear[k])-1);},
stats:function(){var g=s.gear;return{maxHp:100+(s.lvl-1)*12,maxEn:20,need:60+s.lvl*s.lvl*30,atk:12+s.lvl*2+K.val('weapon'),def:K.val('head')+K.val('body')+K.val('shield'),agi:K.val('boots'),luck:K.val('amulet')};},
sync:function(){var n=Date.now(),st=K.stats(),dt=Math.max(0,n-s.t);s.hp=Math.min(st.maxHp,s.hp+dt/6000);s.en=Math.min(st.maxEn,s.en+dt/180000);s.t=n;},
cost:function(k){return 30+s.gear[k]*s.gear[k]*20;},chance:function(k){return Math.max(40,100-(s.gear[k]-1)*6);},
upgrade:function(k){var c=K.cost(k);if(s.gear[k]>=10)return'max';if(s.gold<c)return'gold';s.gold-=c;var ok=Math.random()*100<K.chance(k);if(ok){s.gear[k]++;s.q.up++;}K.save();return ok?'ok':'fail';},
gain:function(x,g){s.xp+=x;s.gold+=g;var up=0;while(s.xp>=K.stats().need){s.xp-=K.stats().need;s.lvl++;up++;s.hp=K.stats().maxHp;}K.save();return up;},
QUESTS:[['win',2,'לנצח בשני קרבות',60],['up',1,'לשדרג פריט אחד',40],['visit',1,'לבקר במקום אחד במפה',40]],
claim:function(i){var q=K.QUESTS[i];if(s.q[q[0]]>=q[1]&&!s.q.got[q[0]]){s.q.got[q[0]]=1;s.gold+=q[3];K.save();return true;}return false;},
head:function(){$$('[data-gold]').forEach(function(e){e.textContent=Math.floor(s.gold).toLocaleString('en');});},
// attackers. [name, line, picture, life factor, attack factor, reward factor, habit: chance to strike each zone]
ENEMIES:window.DATA&&DATA.enemies||[]};
K.sync();K.save();
})();
