(() => {
 const base=new URL('.',document.currentScript.src);
 const make=(tag,cls)=>{const node=document.createElement(tag);node.className=cls||'';return node};
 function label(parent,ar,en){
  for(const [lang,value] of [['ar',ar],['en',en]]){const text=make('span','console-'+lang);text.textContent=value;parent.append(text)}
 }
 async function render(){
  const hero=document.querySelector('.hero');if(!hero)return;
  const strip=make('section','studio-strip');
  const heading=make('div','strip-heading'),small=make('small');small.textContent='ARABESQUE / STUDIO OVERVIEW';
  const title=make('h2');label(title,'نظرة على الاستوديو','Studio overview');heading.append(small,title);
  const grid=make('div','strip-grid');
  const entries=[
   ['#services','الخدمات','Services',document.querySelectorAll('#serviceGrid .card').length],
   ['#plans','الباقات','Packages',document.querySelectorAll('#planGrid .plan').length],
   ['#team','أدوار الفريق المقترحة','Proposed team roles',null]
  ];
  const numbers=[];
  for(const [href,ar,en,count] of entries){
   const link=make('a','strip-card');link.href=href;
   const number=make('strong');number.textContent=count===null?'—':String(count);numbers.push(number);
   const text=make('span','strip-label');label(text,ar,en);link.append(number,text);grid.append(link);
  }
  strip.append(heading,grid);hero.after(strip);
  try{const response=await fetch(new URL('team-roles.json',base));if(response.ok)numbers[2].textContent=String((await response.json()).length)}catch{}
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',render);else render();
})();
