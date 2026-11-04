const projects=[
 {name:'Beyond the road',slug:'mitsubishi',category:'Brand campaign',color:'#dddccf'},
 {name:'Own your ideas',slug:'safe-creative',category:'Social & digital',color:'#c7b9ed'},
 {name:'A place to belong',slug:'culmia',category:'Digital storytelling',color:'#e9b9a0'},
 {name:'Energy in motion',slug:'repsol',category:'Content & direction',color:'#f2a959'},
 {name:'Built for the bold',slug:'godaddy',category:'Campaign storytelling',color:'#6de0d5'},
 {name:'Closer connections',slug:'olephone',category:'Social & digital',color:'#c7e671'},
 {name:'New horizons',slug:'navantia',category:'Brand stories',color:'#a9c5dd'}
];
const base=new URL(document.baseURI).pathname;
const routeUrl=path=>base+path.replace(/^\//,'');
const app=document.querySelector('#app');
let dark=localStorage.getItem('portfolio-theme')==='dark',grid=false;
let disposePointerEffects=()=>{};
function theme(){document.body.classList.toggle('dark',dark);const current=projects.find(p=>location.pathname.includes('/proyectos/'+p.slug));if(current&&!dark)document.body.style.setProperty('--paper',current.color);else document.body.style.removeProperty('--paper');document.querySelector('#theme-label').textContent=dark?'Dark':'Light';document.querySelector('#theme').setAttribute('aria-label',dark?'Cambiar a modo claro':'Cambiar a modo oscuro');}
const reducedMotion=matchMedia('(prefers-reduced-motion: reduce)');
let transitionQueue=Promise.resolve();
function animateChange(update,kind,origin){
 transitionQueue=transitionQueue.then(async()=>{
  if(!document.startViewTransition||reducedMotion.matches){update();return;}
  document.documentElement.dataset.transition=kind;
  const transition=document.startViewTransition(update);
  try{
   await transition.ready;
   if(kind==='theme'){
    const x=origin.x,y=origin.y;
    const radius=Math.hypot(Math.max(x,innerWidth-x),Math.max(y,innerHeight-y));
    document.documentElement.animate({clipPath:[`circle(0px at ${x}px ${y}px)`,`circle(${radius}px at ${x}px ${y}px)`]}, {duration:620,easing:'cubic-bezier(.22,1,.36,1)',pseudoElement:'::view-transition-new(root)'});
   }
   await transition.finished;
  }catch{await transition.finished.catch(()=>{});}
  finally{delete document.documentElement.dataset.transition;}
 });
 return transitionQueue;
}
document.querySelector('#theme').onclick=e=>{
 const rect=e.currentTarget.getBoundingClientRect();
 const origin=e.detail?{x:e.clientX,y:e.clientY}:{x:rect.left+rect.width/2,y:rect.top+rect.height/2};
 animateChange(()=>{dark=!dark;localStorage.setItem('portfolio-theme',dark?'dark':'light');theme()},'theme',origin);
};
document.querySelector('#home').onclick=()=>navigate('/');
document.querySelector('#view').onclick=()=>{if(location.pathname!==base)navigate('/');grid=!grid;document.querySelector('.project-list')?.classList.toggle('grid',grid);document.querySelector('#view').setAttribute('aria-pressed',String(grid))};
function navigate(url,push=true){
 if(!url.startsWith(base))url=routeUrl(url);
 return animateChange(()=>{
  if(push)history.pushState({},'',url);
  render();window.scrollTo({top:0,behavior:'instant'});
  const focusTarget=document.querySelector('.project-hero h1,.contact-page h1,.project-row');
  if(focusTarget){if(focusTarget.tagName==='H1')focusTarget.tabIndex=-1;focusTarget.focus({preventScroll:true});}
 },'project');
}
document.addEventListener('click',e=>{const a=e.target.closest('a');if(a&&a.origin===location.origin&&a.protocol.startsWith('http')&&!e.metaKey&&!e.ctrlKey&&!e.shiftKey&&!e.altKey&&e.button===0){e.preventDefault();navigate(a.pathname)}});
window.addEventListener('popstate',()=>navigate(location.pathname,false));
function render(){
 disposePointerEffects();
 const slug=location.pathname.split('/').filter(Boolean).at(-1),project=projects.find(p=>p.slug===slug);
 document.body.classList.toggle('project-page',!!project);document.body.style.removeProperty('--paper');
 if(project){
  if(!dark)document.body.style.setProperty('--paper',project.color);
  const index=projects.indexOf(project),next=projects[(index+1)%projects.length];
  document.title=project.name+' — Endi Jaubashi';
  const description=project.slug==='godaddy'?'El GOteam de GoDaddy es una campaña creada para ayudar a pequeños empresarios y emprendedores a digitalizar y hacer crecer sus negocios. Colaboramos con varios influencers para aumentar la visibilidad del proyecto y trabajamos en la conceptualización y redacción de los guiones, adaptando el mensaje al tono y público de la marca.':'Una selección de trabajo de '+project.name+'. El contenido completo de este proyecto está pendiente de incorporar.';
  app.innerHTML=`<section class="project-hero"><h1 style="view-transition-name:project-title-${project.slug}">${project.name}</h1></section><section class="project-info"><p class="credits">[${project.slug==='godaddy'?'Guiones Contenido RRSS':project.category}]</p><p>${description}</p></section><section class="gallery-section" aria-label="Galería del proyecto"><div class="gallery-tools"><span id="counter">[1/4]</span><div class="arrows"><button id="prev" aria-label="Imagen anterior" disabled>←</button><button id="next" aria-label="Imagen siguiente">→</button></div></div><div class="gallery">${Array.from({length:4},(_,i)=>`<figure>${project.slug==='godaddy'?`<img src="public/godaddy-campaign.jpg" alt="GoDaddy GOteam: creadores reunidos en un sofá, imagen ${i+1}" draggable="false">`:`<div class="placeholder-art ${i%2?'alternate':''}">${project.name}<br>${String(i+1).padStart(2,'0')}</div>`}<figcaption>[0${i+1}] ${project.slug==='godaddy'?'GOteam — GoDaddy':'Contenido pendiente'}</figcaption></figure>`).join('')}</div></section><a class="next-project" href="${routeUrl('/proyectos/'+next.slug+'/')}"><small>Siguiente proyecto ↗</small><span>${next.name}</span></a>`;
  setupGallery();
 }else if(slug==='contacto'){
  document.title='Let’s talk — Endi Jaubashi';
  app.innerHTML='<section class="contact-page"><h1>Let’s talk</h1><p>Ideas que conectan.<br>Palabras que hacen que las cosas pasen.</p><p>Los datos de contacto estarán disponibles próximamente.</p><a class="back-link" href="./">← Volver a proyectos</a></section>';
 }else{
  document.title='Endi Jaubashi — Creative Developer';
  app.innerHTML=`<ol class="project-list ${grid?'grid':''}" aria-label="Proyectos seleccionados">${projects.map((p,i)=>`<li><a class="project-row" href="${routeUrl('/proyectos/'+p.slug+'/')}"><span class="number">[0${i+1}]</span><span class="project-name" style="view-transition-name:project-title-${p.slug}">${p.name}</span><span class="category">[${p.category}]</span>${p.slug==='godaddy'?'<span class="previews" aria-hidden="true"><img src="public/godaddy-campaign.jpg" alt=""><img src="public/godaddy-campaign.jpg" alt=""></span>':''}</a></li>`).join('')}</ol>`;
 }
 theme();
 disposePointerEffects=setupPointerEffects();
}
function setupMagneticContact(){
 const contact=document.querySelector('.contact-link');
 const finePointer=matchMedia('(hover: hover) and (pointer: fine)');
 let rect;
 const reset=()=>{contact.style.transform='';rect=null;};
 contact.addEventListener('pointerenter',()=>{rect=contact.getBoundingClientRect();});
 contact.addEventListener('pointermove',e=>{
  if(!finePointer.matches||reducedMotion.matches||e.pointerType==='touch')return;
  rect??=contact.getBoundingClientRect();
  const x=Math.max(-10,Math.min(10,(e.clientX-rect.left-rect.width/2)*.18));
  const y=Math.max(-7,Math.min(7,(e.clientY-rect.top-rect.height/2)*.22));
  contact.style.transform=`translate3d(${x}px,${y}px,0)`;
 });
 for(const event of ['pointerleave','pointercancel','pointerdown','focus','blur'])contact.addEventListener(event,reset);
 reducedMotion.addEventListener('change',reset);finePointer.addEventListener('change',reset);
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
setupMagneticContact();
render();

function setupPointerEffects(){
 const controller=new AbortController(),options={signal:controller.signal};
 const fine=matchMedia('(hover: hover) and (pointer: fine)');
 const enabled=()=>fine.matches&&!reducedMotion.matches&&!document.hidden;
 let frame=0,disposed=false,last=0,currentTitle=null,centers=[],strength=0,targetStrength=0;
 const glyphs=[],measureTitles=[];
 const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');
 svg.setAttribute('class','liquid-filter-defs');svg.setAttribute('aria-hidden','true');
 svg.innerHTML='<defs><filter id="preview-liquid" x="-15%" y="-15%" width="130%" height="130%" color-interpolation-filters="sRGB"><feTurbulence type="fractalNoise" baseFrequency="0.014 0.028" numOctaves="2" seed="8" result="liquid-noise"/><feDisplacementMap in="SourceGraphic" in2="liquid-noise" scale="0" xChannelSelector="R" yChannelSelector="G"/></filter></defs>';
 document.body.append(svg);
 const displacement=svg.querySelector('feDisplacementMap');
 const turbulence=svg.querySelector('feTurbulence');
 for(const title of document.querySelectorAll('.project-name,.project-hero h1')){
  const text=title.textContent;title.setAttribute('aria-label',text);title.classList.add('reactive-title');
  title.textContent='';const letters=[];
  for(const word of text.split(/(\s+)/)){
   if(/^\s+$/.test(word)){title.append(document.createTextNode(word));continue;}
   const group=document.createElement('span');group.className='reactive-word';group.setAttribute('aria-hidden','true');
   for(const char of word){const span=document.createElement('span');span.className='reactive-glyph';span.textContent=char;group.append(span);const glyph={el:span,weight:400,target:400};glyphs.push(glyph);letters.push(glyph);}
   title.append(group);
  }
  const measure=()=>{for(const glyph of letters){glyph.el.style.width='';glyph.el.style.fontVariationSettings='"wght" 400';}for(const glyph of letters)glyph.el.style.width=glyph.el.getBoundingClientRect().width+'px';};
  measureTitles.push(measure);
  document.fonts.ready.then(()=>{if(!disposed)measure();});
  title.addEventListener('pointerenter',()=>{
   if(!enabled())return;currentTitle=title;centers=letters.map(g=>({glyph:g,x:g.el.getBoundingClientRect().left+g.el.getBoundingClientRect().width/2}));
  },options);
  title.addEventListener('pointermove',e=>{
   if(!enabled()||e.pointerType==='touch')return;
   if(currentTitle!==title)return;
   const radius=Math.max(65,parseFloat(getComputedStyle(title).fontSize)*1.7);
   for(const {glyph,x} of centers){const proximity=Math.max(0,1-Math.abs(x-e.clientX)/radius);glyph.target=400+220*proximity*proximity;}
   start();
  },options);
  title.addEventListener('pointerleave',()=>{for(const g of letters)g.target=400;currentTitle=null;start();},options);
 }
 for(const row of document.querySelectorAll('.project-row:has(.previews)')){
  const preview=row.querySelector('.previews');let previous=null;
  row.addEventListener('pointermove',e=>{
   if(!enabled()||e.pointerType==='touch')return;
   const now=performance.now();
   const speed=previous?Math.hypot(e.clientX-previous.x,e.clientY-previous.y)/Math.max(8,now-previous.time):.5;
   previous={x:e.clientX,y:e.clientY,time:now};
   targetStrength=Math.min(27,7+speed*12);
   const rect=row.getBoundingClientRect();const fraction=Math.max(0,Math.min(1,(e.clientX-rect.left)/rect.width));
   turbulence.setAttribute('baseFrequency',`${.012+fraction*.009} ${.024+fraction*.008}`);
   preview.classList.add('liquid-active');start();
  },options);
  row.addEventListener('pointerleave',()=>{previous=null;targetStrength=0;start();},options);
 }
 function start(){if(!frame&&!disposed){last=performance.now();frame=requestAnimationFrame(tick);}}
 function tick(time){
  frame=0;if(disposed)return;
  if(!enabled()){reset();return;}
  const dt=Math.min(3,(time-last)/16.67);last=time;
  const ease=1-Math.pow(.78,dt);let busy=false;
  for(const g of glyphs){g.weight+=(g.target-g.weight)*ease;if(Math.abs(g.target-g.weight)<.15)g.weight=g.target;else busy=true;g.el.style.fontVariationSettings=`"wght" ${g.weight.toFixed(2)}`;}
  strength+=(targetStrength-strength)*(1-Math.pow(.72,dt));targetStrength*=Math.pow(.86,dt);
  if(strength<.05&&targetStrength<.05){strength=0;targetStrength=0;document.querySelectorAll('.liquid-active').forEach(el=>el.classList.remove('liquid-active'));}else busy=true;
  displacement.setAttribute('scale',strength.toFixed(2));
  if(busy)frame=requestAnimationFrame(tick);
 }
 function reset(){
  cancelAnimationFrame(frame);frame=0;currentTitle=null;strength=targetStrength=0;
  for(const g of glyphs){g.weight=g.target=400;g.el.style.fontVariationSettings='"wght" 400';}
  displacement.setAttribute('scale','0');document.querySelectorAll('.liquid-active').forEach(el=>el.classList.remove('liquid-active'));
 }
 reducedMotion.addEventListener('change',reset,options);fine.addEventListener('change',reset,options);
 document.addEventListener('visibilitychange',reset,options);window.addEventListener('blur',reset,options);
 window.addEventListener('resize',()=>{reset();for(const measure of measureTitles)measure();},options);
 return ()=>{disposed=true;reset();controller.abort();svg.remove();};
}
