const labels={
 site:{eyebrow:'CLIENT AREA',title:['مرحبًا بك في أرابيسك','Welcome to Arabesque'],note:['تصميم مقترح لواجهة دخول العملاء.','Proposed customer entry interface.']},
 admin:{eyebrow:'STUDIO WORKSPACE',title:['إدارة أرابيسك','Arabesque Administration'],note:['تصميم مقترح لواجهة دخول فريق الإدارة.','Proposed administration entry interface.']}
};
function setPair(id,values){
 const el=document.getElementById(id);
 for(const [i,lang] of ['ar','en'].entries()){const span=el.querySelector('.'+lang);span.textContent=values[i]}
}
document.querySelectorAll('[data-view]').forEach(button=>button.addEventListener('click',()=>{
 const view=labels[button.dataset.view];
 document.querySelectorAll('[data-view]').forEach(b=>b.setAttribute('aria-pressed',String(b===button)));
 document.getElementById('eyebrow').textContent=view.eyebrow;
 setPair('panelTitle',view.title);setPair('panelNote',view.note);
}));
document.getElementById('language').addEventListener('click',e=>{
 const root=document.documentElement,arabic=root.lang!=='ar';
 root.lang=arabic?'ar':'en';root.dir=arabic?'rtl':'ltr';e.currentTarget.textContent=arabic?'English':'العربية';
});
