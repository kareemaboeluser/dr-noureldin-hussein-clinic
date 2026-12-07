(function(){
  /* the name arrives word by word, once, on entry. Arabic words stay whole so the
     joined script is never broken apart. */
  var h=document.getElementById('reveal');
  if(!h) return;
  var reduce=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var words=h.textContent.trim().split(/\s+/);
  h.textContent='';
  var spans=words.map(function(w,i){
    var s=document.createElement('span');
    s.className='w';
    s.textContent=w;
    s.style.animationDelay=(i*140)+'ms';
    h.appendChild(s);
    if(i<words.length-1) h.appendChild(document.createTextNode(' '));
    return s;
  });
  if(reduce){ spans.forEach(function(s){s.style.animation='none';s.style.opacity='1';s.style.transform='none';}); }
})();
