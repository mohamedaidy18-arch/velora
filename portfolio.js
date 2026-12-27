// Original concept artwork. Replace these entries with approved client work when available.
(() => {
 const base=new URL('.',document.currentScript.src);
 const works=[
  {file:'portfolio-forma.svg',name:'FORMA',ar:'هوية بصرية',en:'Brand identity',descAr:'هوية هندسية لعلامة منتجات بتطبيقات مطبوعة وبطاقات.',descEn:'A geometric identity for a product brand, shown on packaging and cards.'},
  {file:'portfolio-maison.svg',name:'MAISON',ar:'حملة محتوى',en:'Content campaign',descAr:'اتجاه بصري دافئ لحملة اجتماعية بتكوينات مستوحاة من العمارة.',descEn:'A warm social campaign direction inspired by architectural forms.'},
  {file:'portfolio-volt.svg',name:'VOLT',ar:'إعلان رقمي',en:'Digital advertising',descAr:'مفهوم إعلان رقمي ديناميكي لمنتج تقني.',descEn:'A dynamic digital advertising concept for a technology product.'}
 ];
 function render(){
  const grid=document.querySelector('#work .portfolio');
  if(!grid)return;
  grid.classList.add('case-grid');
  grid.replaceChildren(...works.map(w=>{
   const article=document.createElement('article');article.className='case-study';
   const img=document.createElement('img');img.src=new URL(w.file,base).href;img.alt=w.name;img.loading='lazy';img.width=640;img.height=420;
   const body=document.createElement('div');body.className='case-body';
   const tag=document.createElement('span');tag.className='case-tag';
   const title=document.createElement('h3');title.textContent=w.name;
   const desc=document.createElement('p');
   for(const [language,category,description] of [['ar',w.ar,w.descAr],['en',w.en,w.descEn]]){
    const label=document.createElement('span');label.className='case-'+language;label.textContent=category;tag.append(label);
    const text=document.createElement('span');text.className='case-'+language;text.textContent=description;desc.append(text);
   }
   body.append(tag,title,desc);article.append(img,body);return article;
  }));
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',render);else render();
})();
