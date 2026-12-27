// Display the proposed studio roles and their responsibilities.
(() => {
 const base=new URL('.',document.currentScript.src);
 const make=(tag,cls)=>{const e=document.createElement(tag);if(cls)e.className=cls;return e};
 function bilingual(parent,ar,en){
  for(const [lang,text] of [['ar',ar],['en',en]]){const s=make('span','team-'+lang);s.textContent=text;parent.append(s)}
 }
 async function render(){
  const anchor=document.querySelector('#about');if(!anchor)return;
  const section=make('section','section team-section');section.id='team';
  const label=make('small');label.textContent='05 / STUDIO TEAM';
  const heading=make('h2');bilingual(heading,'فريق العمل المقترح','Proposed studio team');
  const intro=make('p','subtle');bilingual(intro,'أدوار تخصصية مقترحة. عند إرسال طلب تُنشأ مهام مناسبة للخدمة وتُربط بالأدوار مع مواعيد تخطيطية.','Proposed specialist roles. A submitted request creates service-specific tasks linked to roles with estimated dates.');
  const grid=make('div','team-grid');section.append(label,heading,intro,grid);anchor.before(section);
  const nav=document.querySelector('#nav');
  if(nav){const link=make('a');link.href='#team';bilingual(link,'الفريق','Team');nav.append(link)}
  try{
   const response=await fetch(new URL('team-roles.json',base));if(!response.ok)throw Error();
   const roles=await response.json();
   for(const [i,role] of roles.entries()){
    const card=make('article','team-card'),number=make('span','team-number');number.textContent=String(i+1).padStart(2,'0');
    const title=make('h3');bilingual(title,role.name,role.nameEn);
    const office=make('p','team-office');bilingual(office,role.office,role.officeEn);
    const list=make('ul');
    role.tasks.forEach((task,j)=>{const item=make('li');bilingual(item,task,role.tasksEn[j]);list.append(item)});
    card.append(number,title,office,list);grid.append(card);
   }
  }catch{section.remove();if(nav)nav.querySelector('a[href="#team"]')?.remove()}
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',render);else render();
})();
