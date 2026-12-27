const labels={
 site:{area:'CLIENT AREA',title:['مرحبًا بك في أرابيسك','Welcome to Arabesque'],note:['معاينة تصميم بوابة الدخول للعملاء','Customer entry interface preview']},
 admin:{area:'STUDIO WORKSPACE',title:['إدارة أرابيسك','Arabesque Administration'],note:['معاينة تصميم بوابة فريق الإدارة','Administration interface preview']}
};
function setPair(id,values){
 const el=document.getElementById(id);
 ['ar','en'].forEach((lang,i)=>{el.querySelector('.'+lang).textContent=values[i]});
}
document.querySelectorAll('[data-view]').forEach(button=>button.addEventListener('click',()=>{
 const view=labels[button.dataset.view];
 document.body.dataset.area=button.dataset.view;
 document.querySelectorAll('[data-view]').forEach(b=>b.setAttribute('aria-pressed',String(b===button)));
 document.getElementById('area').textContent=view.area;
 setPair('panelTitle',view.title);setPair('panelNote',view.note);
}));
const initialView=new URLSearchParams(location.search).get('view');
document.body.dataset.area='site';
if(initialView==='admin')document.querySelector('[data-view="admin"]').click();
document.querySelectorAll('[data-form-mode]').forEach(button=>button.addEventListener('click',()=>{
 const creating=button.dataset.formMode==='create';
 document.querySelectorAll('[data-form-mode]').forEach(b=>b.setAttribute('aria-pressed',String(b===button)));
 document.querySelector('.create-field').hidden=!creating;
 setPair('previewAction',creating?['إنشاء حساب','Create account']:['تسجيل الدخول','Sign in']);
}));
document.getElementById('language').addEventListener('click',e=>{
 const root=document.documentElement,arabic=root.lang!=='ar';
 root.lang=arabic?'ar':'en';root.dir=arabic?'rtl':'ltr';e.currentTarget.textContent=arabic?'English':'العربية';
});
