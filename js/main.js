var $=function(s){return document.querySelector(s)},$$=function(s){return [].slice.call(document.querySelectorAll(s))};
$('#bg').onclick=function(){$('#nav').classList.toggle('open')};
$$('#nav a').forEach(function(a){a.onclick=function(){$('#nav').classList.remove('open')}});
var w=['ریاضی','فیزیک','استاتیک','مقاومت مصالح','ETABS','SAFE','IDEA StatiCa','SAP2000','C','C++','متوسطه اول','متوسطه دوم'],h='';
for(var k=0;k<3;k++)w.forEach(function(x){h+='<span>'+x+'</span><span><i>•</i></span>'});
$('#mq').innerHTML=h;
$$('.tab').forEach(function(t){t.onclick=function(){$$('.tab').forEach(function(x){x.classList.remove('on')});$$('.panel').forEach(function(x){x.classList.remove('on')});t.classList.add('on');$('#'+t.dataset.t).classList.add('on')}});
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.1});
$$('.rv,.card,.show,.cta').forEach(function(e){e.classList.add('rv');io.observe(e)});
var fa='۰۱۲۳۴۵۶۷۸۹';
var so=new IntersectionObserver(function(es){es.forEach(function(e){if(!e.isIntersecting)return;var el=e.target,n=+el.dataset.n,i=0;var t=setInterval(function(){i++;el.textContent=String(i).replace(/\d/g,function(d){return fa[d]});if(i>=n)clearInterval(t)},160);so.unobserve(el)})});
$$('[data-n]').forEach(function(e){so.observe(e)});
$$('.card').forEach(function(c){c.addEventListener('mousemove',function(e){var r=c.getBoundingClientRect();c.style.setProperty('--x',(e.clientX-r.left)+'px');c.style.setProperty('--y',(e.clientY-r.top)+'px')})});
window.addEventListener('scroll',function(){var d=document.documentElement;$('#pg').style.width=(d.scrollTop/(d.scrollHeight-d.clientHeight)*100)+'%'});
$('#send').onclick=function(){
 var m='سلام، من '+($('#nm').value||'...')+' هستم.\nمقطع: '+$('#lv').value+'\nموضوع: '+$('#cs').value+'\n'+$('#ms').value;
 window.open('https://t.me/Soheilshiravi?text='+encodeURIComponent(m),'_blank');
};
