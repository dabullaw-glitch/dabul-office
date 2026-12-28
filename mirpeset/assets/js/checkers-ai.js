// the computer thinks here, away from the page, so the picture never stops
importScripts('checkers-rules.js');
onmessage=function(e){var q=e.data,r=CKR.think(q.st,q.level,q.ms);postMessage({id:q.id,r:r});};
