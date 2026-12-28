// the bridge between the site's shell and the unicorn game in the frame
(function(){var f=document.getElementById('un'),g=function(){try{return f.contentWindow.UNICORN||null;}catch(e){return null;}};
function paint(v){Shell.sound=v;document.querySelectorAll('[data-sh=sound]').forEach(function(b){b.setAttribute('aria-pressed',v);b.setAttribute('aria-label',v?'להשתיק':'להפעיל צלילים');});}
paint(false);
window.Unicorn={ready:function(){Shell.ready();try{if(!document.querySelector('dialog[open]'))f.contentWindow.focus({preventScroll:true});}catch(e){}},sound:paint};
Shell.busy=function(){var c=g();if(c){c.save();c.pause(true);}return null;};
Shell.on('sound',function(v){var c=g();if(c)c.sound(v);});
Shell.on('pause',function(){var c=g();if(c)c.pause(true);});Shell.on('resume',function(){var c=g();if(c&&!document.hidden)c.pause(false);});
f.addEventListener('load',function(){if(!g())setTimeout(Shell.ready,300);});
f.src=f.dataset.src;})();
