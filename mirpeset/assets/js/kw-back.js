// the way back, always on the screen: one button that knows where we are. used by the kingdom and by the wonders
(function(){
var W=window.KW,wo=!!window.CR,b=$('#wbk');
function at(){return document.body.dataset.place;}
function site(){Shell.leave(BASE+'worlds/');}
function home(){document.body.classList.remove('w-ride');return wo?W.toCamp():W.toTown();}
function ask(t,x,f){var d=Shell.dialog(t,x,[el('button',{type:'button',class:'btn',text:'להמשיך לשחק',onclick:function(){d.close();}}),el('button',{type:'button',class:'btn line',id:'wgo',text:'לצאת',onclick:function(){d.close();setTimeout(f,30);}})]);}
function press(id){var n=$(id);if(n&&n.offsetParent!==null&&!n.disabled){n.click();return true;}return false;}
W.back=function(){if(G.going||document.querySelector('dialog[open]'))return;var p=at(),c=W.cur;G.snd('tick');
if(c&&!c.o.lock)return W.shut();
if(p==='town'||p==='create'||!p)return site();
if(p==='battle'){if(c)return press('#wend')||home();if(wo)return ask('לצאת מהתחרות?','התחרות תיעצר כאן, בלי ניצחון ובלי הפסד.',home);if(!W.battle.live())return;return ask('לצאת מהקרב?','הקרב ייעצר כאן, בלי פרס. החיים שנשארו לך נשמרים.',function(){W.battle.flee();});}
if(p==='siege'){if(c&&press('#wend'))return;var q=W.siegeQuit||home;return c?q():ask('לרדת מהחומה?','הלילה ייעצר כאן, בלי פרס. אפשר לחזור ולהתחיל אותו שוב.',q);}
if(p==='gather')return c?(press('#wend')||home()):($('#wgx')&&!$('#wgx').hidden?$('#wgx').click():home());
if(p==='meet'||p==='run'){if(c)return home();return $('#wox').click();}
if(p==='hab')return W.toMap();
if(p==='isles'||p==='under'){document.body.classList.remove('w-ride');return W.toMap();}
if(p==='room'&&$('#wback2'))return W.room('home');
home();};
b.onclick=W.back;
})();
