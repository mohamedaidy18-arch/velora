// Pointer-driven perspective for the rosette and service icons.
(() => {
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 function attach(){
  if(reduced.matches)return;
  const art=document.querySelector('.hero-art');
  if(art){
   art.addEventListener('pointermove',e=>{
    if(e.pointerType==='touch')return;
    const r=art.getBoundingClientRect();
    art.style.setProperty('--art-x',((.5-(e.clientY-r.top)/r.height)*13)+'deg');
    art.style.setProperty('--art-y',(((e.clientX-r.left)/r.width-.5)*17)+'deg');
   });
   art.addEventListener('pointerleave',()=>{art.style.removeProperty('--art-x');art.style.removeProperty('--art-y')});
  }
  document.addEventListener('pointermove',e=>{
   if(e.pointerType==='touch')return;
   const card=e.target.closest('.card');
   if(!card)return;
   const r=card.getBoundingClientRect(),icon=card.querySelector('.service-icon');
   if(!icon)return;
   icon.style.setProperty('--tilt-x',((.5-(e.clientY-r.top)/r.height)*30)+'deg');
   icon.style.setProperty('--tilt-y',(((e.clientX-r.left)/r.width-.5)*36)+'deg');
  },{passive:true});
  document.addEventListener('pointerout',e=>{
   const card=e.target.closest('.card');
   if(!card||card.contains(e.relatedTarget))return;
   const icon=card.querySelector('.service-icon');
   if(icon){icon.style.removeProperty('--tilt-x');icon.style.removeProperty('--tilt-y')}
  });
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',attach);else attach();
})();
