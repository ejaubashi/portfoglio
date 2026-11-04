const projects=[
 {name:'Mitsubishi',slug:'mitsubishi',category:'Campaña 360º',color:'#dddccf'},
 {name:'Safe Creative',slug:'safe-creative',category:'Social Ads',color:'#c7b9ed'},
 {name:'Culmia',slug:'culmia',category:'Inbound Marketing',color:'#e9b9a0'},
 {name:'Repsol',slug:'repsol',category:'Creación de contenido',color:'#f2a959'},
 {name:'GoDaddy',slug:'godaddy',category:'Guionización',color:'#6de0d5'},
 {name:'Olephone',slug:'olephone',category:'Social Ads',color:'#c7e671'},
 {name:'Navantia',slug:'navantia',category:'Branded Content',color:'#a9c5dd'}
];
const base=new URL(document.baseURI).pathname;
const routeUrl=path=>base+path.replace(/^\//,'');
const app=document.querySelector('#app');
let dark=localStorage.getItem('portfolio-theme')==='dark',grid=false;
function theme(){document.body.classList.toggle('dark',dark);const current=projects.find(p=>location.pathname.includes('/proyectos/'+p.slug));if(current&&!dark)document.body.style.setProperty('--paper',current.color);else document.body.style.removeProperty('--paper');document.querySelector('#theme-label').textContent=dark?'Dark':'Light';document.querySelector('#theme').setAttribute('aria-label',dark?'Cambiar a modo claro':'Cambiar a modo oscuro');}
document.querySelector('#theme').onclick=()=>{dark=!dark;localStorage.setItem('portfolio-theme',dark?'dark':'light');theme()};
document.querySelector('#home').onclick=()=>navigate('/');
document.querySelector('#view').onclick=()=>{if(location.pathname!==base)navigate('/');grid=!grid;document.querySelector('.project-list')?.classList.toggle('grid',grid);document.querySelector('#view').setAttribute('aria-pressed',String(grid))};
function navigate(url){if(!url.startsWith(base))url=routeUrl(url);history.pushState({},'',url);render();window.scrollTo({top:0,behavior:'instant'})}
document.addEventListener('click',e=>{const a=e.target.closest('a');if(a&&a.origin===location.origin&&!e.metaKey&&!e.ctrlKey){e.preventDefault();navigate(a.pathname)}});
window.addEventListener('popstate',render);
function render(){
 const slug=location.pathname.split('/').filter(Boolean).at(-1),project=projects.find(p=>p.slug===slug);
 document.body.classList.toggle('project-page',!!project);document.body.style.removeProperty('--paper');
 if(project){
  if(!dark)document.body.style.setProperty('--paper',project.color);
  const index=projects.indexOf(project),next=projects[(index+1)%projects.length];
  document.title=project.name+' — Adrián';
  const description=project.slug==='godaddy'?'El GOteam de GoDaddy es una campaña creada para ayudar a pequeños empresarios y emprendedores a digitalizar y hacer crecer sus negocios. Colaboramos con varios influencers para aumentar la visibilidad del proyecto y trabajamos en la conceptualización y redacción de los guiones, adaptando el mensaje al tono y público de la marca.':'Una selección de trabajo de '+project.name+'. El contenido completo de este proyecto está pendiente de incorporar.';
  app.innerHTML=`<section class="project-hero"><h1>${project.name}</h1></section><section class="project-info"><p class="credits">[${project.slug==='godaddy'?'Guiones Contenido RRSS':project.category}]</p><p>${description}</p></section><section class="gallery-section" aria-label="Galería del proyecto"><div class="gallery-tools"><span id="counter">[1/4]</span><div class="arrows"><button id="prev" aria-label="Imagen anterior" disabled>←</button><button id="next" aria-label="Imagen siguiente">→</button></div></div><div class="gallery">${Array.from({length:4},(_,i)=>`<figure>${project.slug==='godaddy'?`<img src="public/godaddy-campaign.jpg" alt="GoDaddy GOteam: creadores reunidos en un sofá, imagen ${i+1}" draggable="false">`:`<div class="placeholder-art ${i%2?'alternate':''}">${project.name}<br>${String(i+1).padStart(2,'0')}</div>`}<figcaption>[0${i+1}] ${project.slug==='godaddy'?'GOteam — GoDaddy':'Contenido pendiente'}</figcaption></figure>`).join('')}</div></section><a class="next-project" href="${routeUrl('/proyectos/'+next.slug+'/')}"><small>Siguiente proyecto ↗</small><span>${next.name}</span></a>`;
  setupGallery();
 }else if(slug==='contacto'){
  document.title='Contacto — Adrián';
  app.innerHTML='<section class="contact-page"><h1>¿Hablamos?</h1><p>Ideas que conectan.<br>Palabras que hacen que las cosas pasen.</p><p>Los datos de contacto estarán disponibles próximamente.</p><a class="back-link" href="./">← Volver a proyectos</a></section>';
 }else{
  document.title='Adrián · Copywriter';
  app.innerHTML=`<ol class="project-list ${grid?'grid':''}" aria-label="Proyectos seleccionados">${projects.map((p,i)=>`<li><a class="project-row" href="${routeUrl('/proyectos/'+p.slug+'/')}"><span class="number">[0${i+1}]</span><span class="project-name">${p.name}</span><span class="category">[${p.category}]</span>${p.slug==='godaddy'?'<span class="previews" aria-hidden="true"><img src="public/godaddy-campaign.jpg" alt=""><img src="public/godaddy-campaign.jpg" alt=""></span>':''}</a></li>`).join('')}</ol>`;
 }
 theme();
}
function setupGallery(){
 const gallery=document.querySelector('.gallery'),prev=document.querySelector('#prev'),next=document.querySelector('#next');
 const step=()=>gallery.querySelector('figure').getBoundingClientRect().width+parseFloat(getComputedStyle(gallery).gap);
 const update=()=>{const i=Math.round(gallery.scrollLeft/step());document.querySelector('#counter').textContent=`[${Math.min(i+1,4)}/4]`;prev.disabled=gallery.scrollLeft<5;next.disabled=gallery.scrollLeft>=gallery.scrollWidth-gallery.clientWidth-5};
 prev.onclick=()=>gallery.scrollBy({left:-step(),behavior:'smooth'});next.onclick=()=>gallery.scrollBy({left:step(),behavior:'smooth'});gallery.addEventListener('scroll',update,{passive:true});
 gallery.tabIndex=0;gallery.setAttribute('aria-label','Imágenes del proyecto; usa las flechas para navegar');gallery.onkeydown=e=>{if(e.key==='ArrowRight'){e.preventDefault();next.click()}if(e.key==='ArrowLeft'){e.preventDefault();prev.click()}};
 let start=0,left=0,drag=false;
 gallery.addEventListener('pointerdown',e=>{if(e.pointerType==='touch')return;drag=true;start=e.clientX;left=gallery.scrollLeft;gallery.classList.add('dragging');gallery.setPointerCapture(e.pointerId)});
 gallery.addEventListener('pointermove',e=>{if(drag)gallery.scrollLeft=left+start-e.clientX});
 const end=()=>{drag=false;gallery.classList.remove('dragging')};gallery.addEventListener('pointerup',end);gallery.addEventListener('pointercancel',end);
}
render();
