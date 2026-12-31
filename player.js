document.addEventListener('DOMContentLoaded',function(){
[].forEach.call(document.querySelectorAll('.mplayer'),function(box){
 var au=box.querySelector('audio'),li=[].slice.call(box.querySelectorAll('li')),cur=0;
 function show(i){cur=i;li.forEach(function(l,n){l.className=n===i?'on':''})}
 function go(i){show(i);au.src=li[i].querySelector('a').href;au.play()}
 show(0);
 li.forEach(function(l,i){l.querySelector('a').addEventListener('click',function(e){e.preventDefault();go(i)})});
 au.addEventListener('ended',function(){if(cur+1<li.length)go(cur+1)});
});});
