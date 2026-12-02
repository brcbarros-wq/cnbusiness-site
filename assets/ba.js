document.querySelectorAll('.ba').forEach(function(el){var i=el.querySelector('input');var set=function(v){el.style.setProperty('--x',v+'%')};
i.addEventListener('input',function(){set(i.value)});set(i.value);
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting&&!el.dataset.t){el.dataset.t=1;var t0=null,from=12,to=(innerWidth<600?68:55);
var step=function(ts){if(!t0)t0=ts;var k=Math.min(1,(ts-t0)/1400);k=1-Math.pow(1-k,3);var v=from+(to-from)*k;i.value=v;set(v);if(k<1)requestAnimationFrame(step)};
if(!matchMedia('(prefers-reduced-motion: reduce)').matches)requestAnimationFrame(step)}})},{threshold:.5});io.observe(el)});
