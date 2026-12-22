window.dataLayer=window.dataLayer||[];
function track(e){window.dataLayer.push({event:e})}
if(window.GTM_ID){/* pendiente: pedir consentimiento antes de cargar GTM */}
document.addEventListener('click',function(e){var c=e.target.closest('[data-ev]');if(c)track(c.getAttribute('data-ev'))});
function copyText(t,msg,ok,ko,pre){function fail(){pre.hidden=false;pre.value=t;pre.focus();pre.select();msg.textContent=ko}
 if(navigator.clipboard){navigator.clipboard.writeText(t).then(function(){msg.textContent=ok},fail)}else fail()}
(function(){var f=document.getElementById('contacto');if(!f)return;var T=window.T;var b=f.querySelector('button');b.disabled=false;f.noValidate=true;
f.addEventListener('submit',function(e){e.preventDefault();var s=document.getElementById('c-msg'),n=f.elements.nombre,m=f.elements.email,x=f.elements.mensaje,bad=null,t='';
[n,m,x].forEach(function(i){i.removeAttribute('aria-invalid')});
if(!n.value.trim()){bad=n;t=T.n}else if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(m.value.trim())){bad=m;t=T.e}else if(!x.value.trim()){bad=x;t=T.m}
if(bad){bad.setAttribute('aria-invalid','true');s.className='err';s.textContent=t;bad.focus();return}
f.reset();s.className='';s.textContent=T.ok;track('form_demo_submit')})})();
