(function(){var f=document.getElementById('herr'),err=document.getElementById('err'),res=document.getElementById('res'),F3='<a href="https://www.todoist.com/es/help/todoist/get-started/import-your-tasks-from-microsoft-to-do-to-todoist-X3sj3sRcO" target="_blank" rel="noopener">[F3]</a>';
f.addEventListener('submit',function(e){e.preventDefault();var a=f.elements.tot.value.trim(),b=f.elements.comp.value.trim(),t=Number(a),c=Number(b),m='',bad=null;
if(!a||!Number.isInteger(t)||t<0){m='Ingresá cuántas listas tenés (0 o más).';bad=f.elements.tot}else if(!b||!Number.isInteger(c)||c<0){m='Ingresá cuántas son compartidas (0 o más).';bad=f.elements.comp}else if(c>t){m='Las compartidas no pueden ser más que el total.';bad=f.elements.comp}
f.elements.tot.removeAttribute('aria-invalid');f.elements.comp.removeAttribute('aria-invalid');err.textContent=m;if(bad){bad.setAttribute('aria-invalid','true');bad.focus();return}
var u={};[].forEach.call(f.querySelectorAll('[name=u]:checked'),function(x){u[x.value]=1});
var A=['Los nombres de tus listas ('+t+')'],P=['Una lista de prueba antes de mover el resto'],R=[];
if(c>0){A.push('Miembros de cada lista compartida ('+c+')');R.push('Permisos y participantes de las listas compartidas')}
var names={pasos:'Pasos',notas:'Notas',fechas:'Fechas y recordatorios',rep:'Tareas repetidas',adj:'Archivos adjuntos',mail:'Correos marcados'};
['pasos','notas','rep','fechas'].forEach(function(k){if(u[k])P.push(names[k]+': comprobalos con esa lista')});
if(u.fechas)P.push('Recordatorios: revisá los límites del plan '+F3);if(u.adj){A.push('Qué tareas tienen archivos');P.push('Adjuntos: revisá los límites del plan '+F3)}
if(u.mail){A.push('Qué correos marcados querés conservar');R.push('Correos marcados: no pasan con el importador de Todoist '+F3)}
if(!R.length)R.push('Nada identificado con lo que marcaste; confirmalo al probar');
function col(h,l){return '<div class="card"><h3>'+h+'</h3><ul><li>'+l.join('</li><li>')+'</li></ul></div>'}
res.innerHTML='<div class="cols">'+col('Anotá antes',A)+col('Probá en la app nueva',P)+col('Habrá que rearmar',R)+'</div>';
document.getElementById('tit').textContent='Tu revisión';document.getElementById('estado').textContent='Revisión lista: '+t+' listas, '+c+' compartidas.';track('tool_used')});
document.getElementById('copiar').addEventListener('click',function(){var s=[].map.call(res.querySelectorAll('.card'),function(k){return k.querySelector('h3').textContent+'\n'+[].map.call(k.querySelectorAll('li'),function(l){return '- '+l.textContent}).join('\n')}).join('\n\n');copyText(s,document.getElementById('cmsg'),'Revisión copiada.','No se pudo copiar: seleccioná el texto y copialo.',document.getElementById('pre'))});
var p=document.getElementById('imprimir');if(window.top===window){p.hidden=false;p.addEventListener('click',function(){window.print()})}})();