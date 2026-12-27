(() => {
 const motion=matchMedia('(prefers-reduced-motion: reduce)');
 const fine=matchMedia('(pointer: fine)');
 const selector='.card,.plan,.extra,.case-study,.team-card,.strip-card,.step,.network .diagram svg';
 let frame=0,active=null,point=null;
 function reset(node){
  if(!node)return;
  node.style.removeProperty('--depth-x');node.style.removeProperty('--depth-y');
 }
 function paint(){
  frame=0;
  if(!active||!point||motion.matches||!fine.matches)return;
  const r=active.getBoundingClientRect();
  if(!r.width||!r.height)return;
  const x=Math.max(-1,Math.min(1,(point.y-r.top)/r.height*2-1));
  const y=Math.max(-1,Math.min(1,(point.x-r.left)/r.width*2-1));
  const strength=active.closest('.diagram')?9:4;
  active.style.setProperty('--depth-x',(-x*strength).toFixed(2)+'deg');
  active.style.setProperty('--depth-y',(y*strength).toFixed(2)+'deg');
 }
 document.addEventListener('pointermove',e=>{
  if(motion.matches||!fine.matches||e.pointerType==='touch')return;
  const next=e.target.closest(selector);
  if(next!==active){reset(active);active=next}
  if(!active)return;
  point={x:e.clientX,y:e.clientY};
  if(!frame)frame=requestAnimationFrame(paint);
 },{passive:true});
 document.addEventListener('pointerout',e=>{
  if(active&&!active.contains(e.relatedTarget)){reset(active);active=null}
 },{passive:true});
 window.addEventListener('blur',()=>{reset(active);active=null});
 motion.addEventListener('change',()=>{reset(active);active=null});
})();
