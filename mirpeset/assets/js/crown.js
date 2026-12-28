// the bridge between the site's shell and the game in the frame
(function(){var f=document.getElementById('cn'),g=function(){try{return f.contentWindow.CROWN||null;}catch(e){return null;}};
window.Crown={sound:function(){return Shell.sound;},on:function(k,v){if(k==='ready'){Shell.ready();try{if(!document.querySelector('dialog[open]'))f.contentWindow.focus({preventScroll:true});}catch(e){}}
 else if(k==='sound'&&Shell.sound!==v){Shell.sound=v;store.set('sound',v);document.querySelectorAll('[data-sh=sound]').forEach(function(b){b.setAttribute('aria-pressed',v);b.setAttribute('aria-label',v?'להשתיק':'להפעיל צלילים');});}}};
Shell.busy=function(){var c=g();if(c)c.save();return c?c.busy():null;};
Shell.on('sound',function(v){var c=g();if(c)c.sound(v);});
Shell.on('pause',function(){var c=g();if(c)c.pause(true);});Shell.on('resume',function(){var c=g();if(c&&!document.hidden)c.pause(false);});
f.addEventListener('load',function(){if(!g())setTimeout(Shell.ready,300);});
Shell.on('open',function(){scrollTo(0,0);});
f.src=f.dataset.src;})();
