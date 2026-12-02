(function(){try{
var ua=navigator.userAgent;if(/bot|crawl|spider|lighthouse|headless|preview/i.test(ua))return;
var p=location.pathname,k='cnv:'+p;try{if(sessionStorage.getItem(k))return;sessionStorage.setItem(k,'1')}catch(e){}
var src=((new URLSearchParams(location.search)).get('src')||'direct').replace(/[^a-z0-9-]/gi,'').slice(0,30)||'direct';
var r='-';try{if(document.referrer){var h=new URL(document.referrer).hostname;if(h&&h!==location.hostname)r=h}}catch(e){}
var go=function(){var b=new URLSearchParams();b.set('entry.1853538946',['visit',p,'src:'+src,'ref:'+r].join(' | '));
fetch('https://docs.google.com/forms/d/e/1FAIpQLSdZiK9CAU7Dh1t3-4dRr_enIpDoTC9w0iYGZ4svOQ6EkngS7w/formResponse',{method:'POST',mode:'no-cors',body:b,keepalive:true}).catch(function(){})};
if('requestIdleCallback'in window)requestIdleCallback(go,{timeout:4000});else setTimeout(go,1500);
}catch(e){}})();
