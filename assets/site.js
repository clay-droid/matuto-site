(function(){
var calm=matchMedia('(prefers-reduced-motion: reduce)').matches,live=null;
function stop(){if(live){live.f.remove();live.s.classList.remove('on');live=null}}
// a still becomes the player only when it is pressed
document.querySelectorAll('a.screen').forEach(function(s){s.addEventListener('click',function(e){
  if(e.metaKey||e.ctrlKey)return;e.preventDefault();stop();
  document.querySelectorAll('audio').forEach(function(a){a.pause()});
  var v=s.querySelector('video');if(v)v.pause();
  var h=s.parentNode.querySelector('.hold');if(h)h.remove();
  var f=document.createElement('iframe');f.allow='autoplay; encrypted-media; fullscreen; picture-in-picture';f.allowFullscreen=true;f.referrerPolicy='strict-origin-when-cross-origin';
  f.title=s.dataset.title;f.src='https://www.youtube-nocookie.com/embed/'+s.dataset.yt+'?autoplay=1&rel=0&playsinline=1';
  s.appendChild(f);s.classList.add('on');live={f:f,s:s};f.focus()})});
// lines open like bellows
document.querySelectorAll('details.line').forEach(function(d){
  var p=d.querySelector('.panel'),sum=d.querySelector('summary'),an=null;
  function run(open){
    if(an)an.cancel();
    if(open){stop();d.open=true}else if(live&&d.contains(live.s))stop();
    if(calm||!p.animate){d.open=open;return}
    var h=p.scrollHeight,st=p.querySelector('.screen');
    an=p.animate({height:open?['0px',h+'px']:[h+'px','0px']},{duration:open?560:260,easing:'cubic-bezier(.2,.8,.2,1)'});
    if(open&&st)st.animate({opacity:[0,0,1]},{duration:620,easing:'ease-out'});
    d.dataset.to=open?'1':'';an.onfinish=function(){an=null;if(!open)d.open=false}
  }
  sum.addEventListener('click',function(e){e.preventDefault();run(!(d.open&&d.dataset.to!==''))});
});
function hash(){var t=location.hash.length>1&&document.getElementById(decodeURIComponent(location.hash.slice(1)));if(t&&t.matches('details')&&!t.open){t.open=true;t.dataset.to='1';t.scrollIntoView()}}
hash();addEventListener('hashchange',hash);
// opening loop: plays unless the visitor prefers stillness, with a pause button
var v=document.querySelector('video.loop');
if(v){var b=document.querySelector('.hold');
  var lab=function(){b.textContent=v.paused?'Play loop':'Pause loop'};
  if(!calm)v.play().catch(function(){});
  v.addEventListener('play',lab);v.addEventListener('pause',lab);b.hidden=false;lab();
  b.addEventListener('click',function(){v.paused?v.play():v.pause()});}
document.querySelectorAll('button[data-album]').forEach(function(b){b.hidden=false;b.addEventListener('click',function(){
  var f=document.createElement('iframe');f.title=b.dataset.name+' on Bandcamp';f.src='https://bandcamp.com/EmbeddedPlayer/album='+b.dataset.album+'/size=large/bgcol=ebe8d0/linkcol=541e0f/tracklist=false/artwork=none/';
  stop();b.closest('.rec').querySelector('.slot').replaceChildren(f);b.remove()})});
var au=[].slice.call(document.querySelectorAll('audio'));au.forEach(function(a){a.addEventListener('play',function(){stop();au.forEach(function(o){if(o!==a)o.pause()})})});
})();
