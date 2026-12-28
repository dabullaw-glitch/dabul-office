// magazine: choice of subject, share, and a contents list that starts closed on phones
(function(){
var g=$('#arg');
if(g){var B=$$('#arc .chip'),C=$$('.card',g),F=$('.ar-f'),ad=$('.ar-w');
 var show=function(v,keep){if(!B.some(function(b){return b.dataset.v===v;}))v='';var n=0;B.forEach(function(b){b.setAttribute('aria-pressed',b.dataset.v===v);});C.forEach(function(c){var on=v?c.dataset.s===v:!c.hasAttribute('data-l');c.hidden=!on;if(on)n++;});F.hidden=!!v;if(ad)ad.hidden=!!v;$('#arn').textContent=n===1?'כתבה אחת':n+' כתבות';if(!keep)history.replaceState(null,'',v?'#'+v:location.pathname);};
 B.forEach(function(b){b.onclick=function(){show(b.dataset.v);};});show(location.hash.slice(1),true);addEventListener('hashchange',function(){show(location.hash.slice(1),true);});}
var t=$('.ar-toc');if(t&&matchMedia('(max-width:760px)').matches)t.open=false;
var s=$('#arsh');if(s)s.onclick=function(){var u=location.href.split('#')[0],h=$('h1').textContent;
 function copy(){if(!navigator.clipboard)return window.prompt('להעתיק מכאן:',u);navigator.clipboard.writeText(h+'\n'+u).then(function(){T('הקישור הועתק');},function(){window.prompt('להעתיק מכאן:',u);});}
 if(navigator.share)navigator.share({title:h,url:u}).catch(function(e){if(!e||e.name!=='AbortError')copy();});else copy();};
})();
