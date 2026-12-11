(function(){
var b=document.querySelector('.burger'),n=document.getElementById('nav');
if(b&&n)b.addEventListener('click',function(){var o=n.classList.toggle('open');b.setAttribute('aria-expanded',o?'true':'false');b.setAttribute('aria-label',o?'Close menu':'Open menu');});
function $(i){return document.getElementById(i);}
var f=$('cform');
if(f)f.addEventListener('submit',function(e){e.preventDefault();var fm=$('fm');
 if($('website').value)return;
 if(!f.checkValidity()){fm.hidden=false;fm.textContent='Please add your name, a valid email address and a message, and tick the agreement box.';return;}
 var body='Name: '+$('name').value+'\nEmail: '+$('email').value+'\nTopic: '+$('topic').value+'\n\n'+$('message').value;
 location.href='mailto:'+f.getAttribute('data-to')+'?subject='+encodeURIComponent(f.getAttribute('data-brand')+': '+$('topic').value)+'&body='+encodeURIComponent(body);
 fm.hidden=false;fm.textContent='Your email app should open with the message ready to send. If nothing happens, write to us directly at '+f.getAttribute('data-to')+'.';});
var c=$('cookie'),k=null;try{k=localStorage.getItem('ck_'+location.hostname);}catch(e){}
if(c&&!k)c.classList.add('show');
if(c)c.querySelectorAll('button').forEach(function(bt){bt.addEventListener('click',function(){try{localStorage.setItem('ck_'+location.hostname,bt.getAttribute('data-cookie'));}catch(e){}c.classList.remove('show');});});
var y=$('year');if(y)y.textContent=new Date().getFullYear();
})();
(function(){var d=document.documentElement,rm=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
[].forEach.call(document.querySelectorAll('.stg'),function(g){[].forEach.call(g.children,function(c,i){c.style.transitionDelay=(i*110)+'ms';});});
function cnt(el){var to=parseFloat(el.getAttribute('data-count')),dec=(el.getAttribute('data-count').split('.')[1]||'').length,t0=null,dur=1600;if(rm){el.textContent=to.toFixed(dec);return;}function f(t){if(!t0)t0=t;var p=Math.min(1,(t-t0)/dur),e=1-Math.pow(1-p,3);el.textContent=(to*e).toFixed(dec);if(p<1)requestAnimationFrame(f);}requestAnimationFrame(f);}
var els=[].slice.call(document.querySelectorAll('.rv,[data-count]'));
if(rm||!('IntersectionObserver' in window)){els.forEach(function(e){e.classList.add('in');if(e.hasAttribute('data-count'))e.textContent=e.getAttribute('data-count');});}
else{var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){var ts=(e.target.__rv||[]).concat(els.indexOf(e.target)>-1?[e.target]:[]);ts.forEach(function(t){t.classList.add('in');if(t.hasAttribute('data-count'))cnt(t);});io.unobserve(e.target);}});},{rootMargin:'0px 0px -6% 0px',threshold:.01});
 els.forEach(function(e){var o=e;if(e.classList.contains('rv-c')||e.classList.contains('rv-w')){o=e.parentElement;}if(o!==e){(o.__rv=o.__rv||[]).push(e);}io.observe(o);});
 setTimeout(function(){els.forEach(function(e){var r=e.getBoundingClientRect();if(r.top<innerHeight&&r.bottom>0)e.classList.add('in');});},1200);}
var px=[].slice.call(document.querySelectorAll('[data-px]')),pr=document.getElementById('prog'),tk=false;
function upd(){var h=innerHeight;if(!rm)px.forEach(function(el){var r=el.parentElement.getBoundingClientRect();if(r.bottom<0||r.top>h)return;var s=+el.getAttribute('data-px');el.style.transform='translate3d(0,'+((r.top+r.height/2-h/2)*s).toFixed(1)+'px,0) scale(1.14)';});
 if(pr){var m=d.scrollHeight-h;pr.style.width=(m>0?scrollY/m*100:0)+'%';}d.classList.toggle('scd',scrollY>60);tk=false;}
addEventListener('scroll',function(){if(!tk){requestAnimationFrame(upd);tk=true;}},{passive:true});addEventListener('resize',upd);upd();
[].forEach.call(document.querySelectorAll('.hs'),function(s){var down=false,x0=0,s0=0,mv=0;s.addEventListener('pointerdown',function(e){if(e.pointerType!=='mouse')return;down=true;mv=0;x0=e.clientX;s0=s.scrollLeft;s.classList.add('drag');});addEventListener('pointerup',function(){down=false;s.classList.remove('drag');});s.addEventListener('pointermove',function(e){if(!down)return;mv=Math.abs(e.clientX-x0);s.scrollLeft=s0-(e.clientX-x0);});s.addEventListener('click',function(e){if(mv>6){e.preventDefault();e.stopPropagation();}},true);});
})();
(function(){function $(i){return document.getElementById(i);}
var G=0,O=0;var NM=[['Mini','Above the knee','Just below the knee','Midi, mid calf','Tea length','Maxi'],[]];
function hf(){var h=+$('hf-h').value;$('hf-hv').textContent=h+' cm';var s=h/165;var waist=h*.38,knee=h*.27,calf=h*.18,ankle=h*.06;
 var pts=[['Mini',knee+12],['Above knee',knee+5],['Below knee',knee-3],['Midi',calf+2],['Tea length',ankle+8],['Maxi',2]];var best=G===2?(O===2?[3,4]:[2,3]):O===0?[1,2]:O===1?[2,3]:[3,5];if(G===0&&O===0&&h<158)best=[1,2];if(h>178&&O===2)best=[4,5];
 var Y=function(fromFloor){return 400-fromFloor/h*380;};var g='<line x1="10" y1="400" x2="210" y2="400" stroke="#141414" stroke-width="2"/><circle cx="110" cy="'+(Y(h)+14)+'" r="13" fill="#141414"/>';
 g+='<path d="M96 '+(Y(h)+30)+'h28l8 '+(Y(waist)-Y(h)-30)+'h-44z" fill="#141414"/><path d="M98 '+Y(waist)+'v'+(400-Y(waist))+'M122 '+Y(waist)+'v'+(400-Y(waist))+'" stroke="#141414" stroke-width="6"/>';
 var hem=pts[best[0]][1];g+='<path d="M86 '+Y(waist)+'h48l'+(14+(waist-hem)/h*30)+' '+(Y(hem)-Y(waist))+'H'+(72-(waist-hem)/h*30)+'z" fill="#C8102E" opacity=".92"/>';
 pts.forEach(function(p,i){var on=best.indexOf(i)>=0,y=Y(p[1]);g+='<line x1="150" y1="'+y+'" x2="'+(on?200:172)+'" y2="'+y+'" stroke="'+(on?'#C8102E':'#9A8F8C')+'" stroke-width="'+(on?3:1.5)+'"/><text x="208" y="'+(y+4)+'" font-size="11" text-anchor="end" fill="'+(on?'#C8102E':'#9A8F8C')+'" font-family="sans-serif">'+(on?'★':'')+'</text>';});
 $('hf-svg').innerHTML=g;var nm=['Mini','Just above the knee','Just below the knee','Midi at the slim calf','Tea length','Maxi'];$('hf-n').textContent=nm[best[0]];
 $('hf-t').textContent=['A skirt','A dress','A coat'][G]+' for '+['everyday','the office','an evening out'][O]+' looks most balanced here, with '+nm[best[1]].toLowerCase()+' as a second option.';
 $('hf-l').innerHTML=best.map(function(b){return '<li><span>'+nm[b]+'</span><b>'+Math.round(waist-pts[b][1])+' cm from waist</b></li>';}).join('')+'<li><span>Your natural waist</span><b>about '+Math.round(waist)+' cm from floor</b></li>';}
function grp(id,fn,cb){[].slice.call(document.querySelectorAll('#'+id+' button')).forEach(function(x){x.addEventListener('click',function(){fn(x.dataset.v);[].slice.call(document.querySelectorAll('#'+id+' button')).forEach(function(y){y.classList.toggle('on',y===x);});cb();});});}
if($('hf-h')){$('hf-h').addEventListener('input',hf);grp('hf-g',function(v){G=+v;},hf);grp('hf-o',function(v){O=+v;},hf);hf();}
var T=1,W=0,SH=1;function pc(){var top=[.30,.34,.42,.52][T]+[-.03,0,.04][W]*(T===1?1:.4)-[0,.01,.025][SH];top=Math.max(.24,Math.min(.6,top));var r=top/(1-top);
 $('pc-a').style.flex=top;$('pc-b').style.flex=1-top;var a=Math.round(top*100),b=100-a;$('pc-r').textContent=a+' : '+b;var d=Math.abs(top-1/3);
 $('pc-n').textContent=d<.04?'Golden balance':Math.abs(top-.5)<.05?'Even split':top<1/3?'Long legs, short torso':'Long torso';
 $('pc-x').textContent=d<.04?'A classic one third to two thirds split that lengthens the leg.':Math.abs(top-.5)<.05?'An even half and half split can look boxy. Try tucking the top or choosing a higher rise.':top>.45?'The top is doing a lot of work. A half tuck or a belt would raise the waistline.':'A cropped look with plenty of leg. Balance it with a little coverage or volume on top.';}
if($('pc-a')){grp('pc-t',function(v){T=+v;},pc);grp('pc-w',function(v){W=+v;},pc);grp('pc-s',function(v){SH=+v;},pc);pc();}
})();
