const appScriptUrl=document.currentScript.src;
const plans = [
 {name:'Starter',egp:7500,usd:180,items:[['8 تصاميم منشورات شهريًا','8 designed posts monthly'],['نصوص للمنشورات','Post captions'],['خطة محتوى لمنصة واحدة','Content plan for one platform'],['جولة تعديل واحدة','One revision round']]},
 {name:'Pro',egp:14500,usd:350,featured:true,items:[['12 منشورًا و4 قصص','12 posts and 4 stories'],['منصتان وخطة نشر','Two platforms and publishing plan'],['تقرير أداء شهري','Monthly performance report'],['جولتا تعديل','Two revision rounds']]},
 {name:'Business',egp:25000,usd:650,items:[['16 منشورًا و4 فيديوهات قصيرة','16 posts and 4 short videos'],['حتى 3 منصات','Up to 3 platforms'],['تخطيط حملة إعلانية','One campaign plan'],['تقرير واجتماع شهريان','Monthly report and review call']]},
 {name:'Enterprise',egp:45000,usd:1200,from:true,items:[['نطاق إنتاج حسب الاتفاق','Production scoped to your needs'],['استراتيجية متعددة القنوات','Multichannel strategy'],['إدارة حملات حسب الاتفاق','Campaign management as agreed'],['مدير حساب ومراجعات دورية','Account lead and regular reviews']]}
];
const services=[
 [['الهوية البصرية','Brand identity'],['شعارات ونظم ألوان وخطوط متناسقة.','Logos, colors and typography that work together.']],
 [['تصميم السوشيال','Social design'],['منشورات وقصص تناسب جمهورك.','Posts and stories tailored to your audience.']],
 [['الإعلانات الرقمية','Digital ads'],['تصاميم ورسائل للحملات الإعلانية.','Creative and copy for advertising campaigns.']],
 [['المطبوعات','Print design'],['بروشورات وكتالوجات جاهزة للطباعة.','Brochures and catalogs prepared for print.']],
 [['صناعة المحتوى','Content production'],['نصوص وأفكار وفيديوهات قصيرة.','Copy, concepts and short videos.']],
 [['استراتيجية التسويق','Marketing strategy'],['تحديد الجمهور والقنوات وخطة التنفيذ.','Audience, channels and an action plan.']]
];
const extras=[
 [['شعار مستقل','Logo design'],2500,70],
 [['هوية بصرية أساسية','Basic brand identity'],12500,300],
 [['تصميم منشور إضافي','Additional post'],600,20],
 [['مونتاج فيديو قصير من مواد العميل','Short video from client footage'],1500,45],
 [['بروشور حتى 4 صفحات','Brochure up to 4 pages'],3500,100],
 [['خطة تسويق أولية','Initial marketing plan'],5000,130]
];
const t={
 ar:{services:'الخدمات',plans:'الباقات',work:'المعرض',about:'من نحن',request:'اطلب خدمة',studio:'استوديو إبداعي رقمي',headline:'علامتك تستحق',accent:'حضورًا مميزًا.',intro:'نساعد علامتك على الظهور بثقة عبر الهوية البصرية والمحتوى والتسويق، بمزيج من الإبداع وأدوات الذكاء الاصطناعي ومراجعة بشرية.',viewPlans:'استعرض الباقات',review:'مراجعة بشرية للجودة',bilingual:'عربي وإنجليزي',serviceIntro:'خدمات مرنة للشركات الناشئة والعلامات التي تسعى للنمو.',priceNote:'أسعار افتتاحية مقترحة شهريًا، ويُحدد السعر النهائي في عرض المشروع.',exclusions:'ميزانية الإعلان والتصوير الميداني والطباعة والاشتراكات غير مشمولة. الفيديو من مواد يوفرها العميل. النطاق النهائي يثبت في العرض.',extras:'خدمات منفردة',concept:'مفاهيم تصميمية توضيحية للمعرض، تمثل اتجاهات إبداعية مقترحة.',aboutText:'ARABESQUE استوديو رقمي يجمع التصميم والمحتوى والتسويق. نبدأ بفهم أهدافك، ونراجع كل مخرج قبل التسليم.',contact:'ابدأ مشروعك',contactNote:'اختر اهتمامك وأرسل تفاصيل المشروع إلى سجل الطلبات المحلي للمراجعة.',name:'الاسم',email:'البريد الإلكتروني',interest:'الخدمة أو الباقة',budget:'الميزانية التقريبية',details:'تفاصيل المشروع',submit:'تسجيل الطلب محليًا',footer:'استوديو إبداعي من مصر',operations:'مساحة التشغيل المحلية',choose:'اختر هذه الباقة',popular:'خيار متوازن',from:'من',month:'شهريًا',success:'تم تسجيل الطلب محليًا للمراجعة.',error:'تعذر تسجيل الطلب. شغّل الخادم المحلي أولًا.',steps:[['01 · اكتشاف','نحدد أهدافك وجمهورك.'],['02 · تصميم','نطور الاتجاه الإبداعي والمحتوى.'],['03 · مراجعة','نراجع معك المخرجات ونسلمها.']]},
 en:{services:'Services',plans:'Packages',work:'Portfolio',about:'About',request:'Request a service',studio:'Digital creative studio',headline:'Your brand deserves',accent:'a distinct presence.',intro:'We help your brand show up with confidence through identity, content and marketing, combining creativity, AI tools and human review.',viewPlans:'Explore packages',review:'Human quality review',bilingual:'Arabic and English',serviceIntro:'Flexible creative services for startups and growing brands.',priceNote:'Proposed monthly launch prices. Final pricing is confirmed in the project proposal.',exclusions:'Ad spend, location shoots, printing and subscriptions are excluded. Videos use client supplied footage. Final scope is agreed in the proposal.',extras:'Standalone services',concept:'Illustrative design concepts showing proposed creative directions.',aboutText:'ARABESQUE is a digital studio bringing design, content and marketing together. We start with your goals and review each deliverable before handover.',contact:'Start your project',contactNote:'Choose your interest and save your project details to the local review queue.',name:'Name',email:'Email',interest:'Service or package',budget:'Estimated budget',details:'Project details',submit:'Save local request',footer:'Creative studio from Egypt',operations:'Local operations workspace',choose:'Choose this package',popular:'Balanced choice',from:'From',month:'per month',success:'Request saved locally for review.',error:'Could not save. Start the local server first.',steps:[['01 · Discover','We identify your goals and audience.'],['02 · Create','We develop the creative direction and content.'],['03 · Review','We review and deliver the work.']]}
};
Object.assign(t.ar,{register:'تسجيل العميل',founder:'مؤسس الشركة ومطور الموقع',admin:'لوحة الإدارة',advisor:'مستشار الباقات',advisorNote:'حدد هدفك وميزانيتك لتحصل على اقتراح فوري.',goal:'هدفك الرئيسي',recommend:'اقترح باقة',registerNote:'سجّل بيانات التواصل ليتابع فريق ARABESQUE اهتمامك. لا ينشئ هذا حساب دخول.',company:'اسم الشركة (اختياري)',registerConsent:'أوافق على حفظ اسمي وبريدي وشركتي وعنوان IP وتوقيت التسجيل لغرض المتابعة.',registerSubmit:'تسجيل بياناتي',privacyNote:'هل توافق على تسجيل زيارة هذا المتصفح مع عنوان IP ووقت الزيارة لتحليل استخدام الموقع؟ يمكنك الرفض والمتابعة.',allow:'أوافق',decline:'متابعة دون تسجيل',registered:'تم حفظ التسجيل محليًا.',previewOnly:'هذه معاينة فقط. شغّل الخادم لتسجيل البيانات.',visitError:'تعذر تسجيل الزيارة.'});
Object.assign(t.en,{register:'Client registration',founder:'Company founder and website developer',admin:'Admin dashboard',advisor:'Package advisor',advisorNote:'Choose your goal and budget for an instant suggestion.',goal:'Primary goal',recommend:'Recommend a package',registerNote:'Register your contact details for ARABESQUE to follow up. This does not create a login account.',company:'Company name (optional)',registerConsent:'I agree to save my name, email, company, IP address and registration time for follow-up.',registerSubmit:'Register details',privacyNote:'May we record this browser visit, IP address and time to understand site usage? You can decline and continue.',allow:'Accept',decline:'Continue without recording',registered:'Registration saved locally.',previewOnly:'Preview only. Start the server to save data.',visitError:'Could not record the visit.'});
Object.assign(t.ar,{privacySettings:'تفضيلات الخصوصية',tracking:'متابعة مشروعي',studio:'أرابيسك · استوديو إبداعي رقمي',payments:'طرق الدفع'});
Object.assign(t.en,{privacySettings:'Privacy preferences',tracking:'Track my project',payments:'Payment options'});
let lang=document.documentElement.lang==='en'?'en':'ar',currency='EGP';
const el=id=>document.getElementById(id);
function element(tag,cls,text){const n=document.createElement(tag);if(cls)n.className=cls;if(text!==undefined)n.textContent=text;return n}
function price(n){return n.toLocaleString('en-US')+' '+currency}
Object.assign(t.ar,{headline:'نصمم حضور علامتك',accent:'ليُرى ويُتذكر.',intro:'أرابيسك استوديو للهوية البصرية والمحتوى والتسويق. استكشف الخدمات والباقات وجهّز ملخص مشروعك.',studio:'أرابيسك · استوديو إبداعي'});
Object.assign(t.en,{headline:'A brand worth',accent:'remembering.',intro:'Arabesque is a creative studio for brand identity, content and marketing. Explore services and packages and prepare your project brief.',studio:'Arabesque Creative Studio'});
function render(){
 const ar=lang==='ar',d=t[lang],i=ar?0:1;
 d.faq=ar?'أسئلة شائعة':'Frequently asked questions';
 document.documentElement.lang=lang;document.documentElement.dir=ar?'rtl':'ltr';
 document.querySelectorAll('[data-t]').forEach(n=>n.textContent=d[n.dataset.t]);
 el('language').textContent=ar?'EN':'عربي';
 ['egp','usd'].forEach(k=>el(k).classList.toggle('active',k===currency.toLowerCase()));
 el('serviceGrid').replaceChildren(...services.map((s,j)=>{
  const c=element('article','card reveal');const icon=element('span','service-icon');
  const paths=['M12 2 22 8 12 14 2 8Z M2 12l10 6 10-6 M2 16l10 6 10-6','M3 4h18v13H9l-5 4v-4H3Z M7 9h10 M7 12h7','M3 10v4h4l11 5V5L7 10Z M8 14l2 6h3l-2-5','M5 2h11l4 4v16H5Z M9 10h7 M9 14h7 M9 18h5','M4 4h16v16H4Z M8 8h8 M8 12h8 M8 16h5','M3 20h18 M6 17v-5 M11 17V8 M16 17V4 M20 17V7'];
  const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');svg.setAttribute('viewBox','0 0 24 24');svg.setAttribute('aria-hidden','true');
  const path=document.createElementNS('http://www.w3.org/2000/svg','path');path.setAttribute('d',paths[j]);svg.append(path);icon.append(svg);
  c.append(icon,element('h3','',s[0][i]),element('p','',s[1][i]));return c;
 }));
 el('planGrid').replaceChildren(...plans.map(p=>{
  const c=element('article','plan'+(p.featured?' featured':''));
  if(p.featured)c.append(element('span','badge',d.popular));
  c.append(element('h3','',p.name),element('div','price',(p.from?d.from+' ':'')+price(p[currency.toLowerCase()])),element('p','',d.month));
  const ul=element('ul');p.items.forEach(item=>ul.append(element('li','',item[i])));c.append(ul);
  const a=element('a',p.featured?'cta':'ghost',d.choose);a.href='#contact';a.onclick=()=>{el('interest').value=p.name};c.append(a);return c;
 }));
 el('extrasGrid').replaceChildren(...extras.map(x=>{const c=element('article','extra');c.append(element('strong','',x[0][i]),element('span','',d.from+' '+price(x[currency==='EGP'?1:2])));return c}));
 el('steps').replaceChildren(...d.steps.map(s=>{const c=element('article','step');c.append(element('h3','',s[0]),element('p','',s[1]));return c}));
 const faq=ar?[['هل تشمل الأسعار ميزانية الإعلان؟','ميزانية المنصات تدفع بشكل منفصل، ويحدد عرض السعر أتعاب الإدارة.'],['هل يمكن تعديل الباقة؟','نعم، اختر استشارة لتحديد نطاق يناسب احتياجاتك.'],['كيف تتم المراجعة؟','نحدد جولات التعديل في الباقة ونراجع المخرجات قبل التسليم.']]:[['Is ad spend included?','Platform spend is separate. The proposal specifies management fees.'],['Can I customize a package?','Yes. Request a consultation to scope your needs.'],['How do revisions work?','Revision rounds are specified in the package and work is reviewed before delivery.']];
 el('faqList').replaceChildren(...faq.map(([q,a])=>{const box=element('details','faq-item');box.append(element('summary','',q),element('p','',a));return box}));
 const interest=el('interest'),old=interest.value;
 interest.replaceChildren(...plans.map(p=>new Option(p.name,p.name)),...services.map((s,j)=>new Option(s[0][i],'service-'+j)),new Option(ar?'استشارة':'Consultation','consultation'));
 if([...interest.options].some(o=>o.value===old))interest.value=old;
 const budget=el('budget'),prev=budget.value;
 budget.replaceChildren(...['unspecified','under-10k','10k-25k','25k-plus'].map((v,j)=>new Option((ar?['يحدد لاحقًا','أقل من 10,000 EGP','10,000–25,000 EGP','أكثر من 25,000 EGP']:['To be decided','Under 10,000 EGP','10,000–25,000 EGP','Over 25,000 EGP'])[j],v)));
 if(prev)budget.value=prev;
 const goal=el('goal'),gb=goal.value;
 goal.replaceChildren(...(ar?['بدء الحضور الرقمي','زيادة المحتوى والتفاعل','إدارة حملات متعددة']:['Start a digital presence','Grow content and engagement','Manage multiple campaigns']).map((v,j)=>new Option(v,String(j))));
 if(gb)goal.value=gb;
 const ab=el('advisorBudget'),av=ab.value;
 ab.replaceChildren(...plans.map((p,j)=>new Option(p.name+' · '+price(p[currency.toLowerCase()]),String(j))));
 if(av)ab.value=av;
 document.dispatchEvent(new CustomEvent('nexora-language',{detail:lang}));
 observeReveals();
}
el('language').onclick=()=>{
 const next=lang==='ar'?'en':'ar';
 if(location.protocol!=='file:'){
  const siteRoot=new URL('.',appScriptUrl);
  const destination=new URL(next+'/',siteRoot);
  destination.hash=location.hash;location.href=destination.href;return
 }
 lang=next;render()
};
['egp','usd'].forEach(k=>el(k).onclick=()=>{currency=k.toUpperCase();render()});
el('menu').onclick=()=>el('nav').classList.toggle('open');
el('nav').onclick=()=>el('nav').classList.remove('open');
el('recommend').onclick=()=>{
 const goal=Number(el('goal').value),limit=Number(el('advisorBudget').value);
 const recommended=plans[Math.min(goal===0?0:goal===1?1:3,limit)];
 el('recommendation').textContent=(lang==='ar'?'الاقتراح المناسب ضمن ميزانيتك · ':'Suggested within your budget · ')+recommended.name+' · '+price(recommended[currency.toLowerCase()]);
 el('interest').value=recommended.name;
};
const palette=el('palette');
palette.value=localStorage.getItem('nexoraPalette')||'cobalt';
if(!palette.value)palette.value='cobalt';
document.documentElement.dataset.palette=palette.value;
palette.onchange=()=>{document.documentElement.dataset.palette=palette.value;localStorage.setItem('nexoraPalette',palette.value)};
let mode=localStorage.getItem('nexoraMode')||'dark';
document.documentElement.dataset.mode=mode;
el('mode').onclick=()=>{mode=mode==='light'?'dark':'light';document.documentElement.dataset.mode=mode;localStorage.setItem('nexoraMode',mode);el('mode').setAttribute('aria-pressed',String(mode==='dark'))};
const observer='IntersectionObserver' in window?new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in-view');observer.unobserve(e.target)}}),{threshold:0.12}):null;
function observeReveals(){if(observer&&!matchMedia('(prefers-reduced-motion: reduce)').matches)document.querySelectorAll('.reveal').forEach(n=>{n.classList.add('reveal-ready');observer.observe(n)})}
let pending=false;
function animateScroll(){if(pending)return;pending=true;requestAnimationFrame(()=>{
 document.querySelectorAll('.service-icon').forEach(icon=>{const r=icon.getBoundingClientRect();const shift=Math.max(-12,Math.min(12,(window.innerHeight/2-r.top)*0.035));icon.style.setProperty('--scroll-shift',shift+'px')});pending=false
 document.querySelectorAll('.floating-icon').forEach((icon,i)=>icon.style.setProperty('--float-shift',Math.sin(window.scrollY/160+i)*12+'px'));
})}
if(!matchMedia('(prefers-reduced-motion: reduce)').matches)window.addEventListener('scroll',animateScroll,{passive:true});
if(!window.VELORA_PUBLIC){
el('registerForm').onsubmit=async e=>{
 e.preventDefault();const form=e.currentTarget, data=Object.fromEntries(new FormData(form));data.consent=form.elements.consent.checked;
 if(location.protocol==='file:'){el('registerResult').textContent=t[lang].previewOnly;return}
 try{const r=await fetch('/api/register',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data)});if(!r.ok)throw Error();el('registerResult').textContent=t[lang].registered;form.reset()}catch{el('registerResult').textContent=t[lang].error}
};
async function recordVisit(){
 if(location.protocol==='file:'||sessionStorage.getItem('nexoraVisit'))return;
 try{const r=await fetch('/api/visit',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({consent:true})});if(r.ok)sessionStorage.setItem('nexoraVisit','1')}catch{}
}
function privacyChoice(choice){localStorage.setItem('nexoraAnalytics',choice);el('privacyBanner').hidden=true;if(choice==='yes')recordVisit()}
el('allowVisits').onclick=()=>privacyChoice('yes');
el('declineVisits').onclick=()=>privacyChoice('no');
el('privacySettings').onclick=()=>{if(location.protocol!=='file:')el('privacyBanner').hidden=false};
if(location.protocol!=='file:'){
 const choice=localStorage.getItem('nexoraAnalytics');
 if(choice==='yes')recordVisit();else if(!choice)el('privacyBanner').hidden=false;
}
}
el('requestForm').onsubmit=async e=>{
 e.preventDefault();const form=e.currentTarget,data=Object.fromEntries(new FormData(form));
 if(window.VELORA_PUBLIC){
  const labels=lang==='ar'?['الاسم','البريد','الخدمة','الميزانية','التفاصيل']:['Name','Email','Service','Budget','Details'];
  const values=[data.name,data.email,data.interest,data.budget,data.details];
  const blob=new Blob([labels.map((v,i)=>v+': '+values[i]).join('\n')],{type:'text/plain;charset=utf-8'});
  const url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download='ARABESQUE-project-brief.txt';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);
  el('result').textContent=lang==='ar'?'تم تنزيل ملخص الطلب على جهازك.':'Your project brief has been downloaded.';return
 }
 if(location.protocol==='file:'){el('result').textContent=lang==='ar'?'هذه معاينة فقط. شغّل الخادم المحلي لتسجيل الطلب.':'Preview only. Start the local server to save requests.';return}
 try{const r=await fetch('/api/requests',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data)});if(!r.ok)throw Error();const receipt=await r.json();el('result').textContent=t[lang].success+' '+(lang==='ar'?'رقم المتابعة ':'Reference ')+receipt.reference;form.reset()}catch{el('result').textContent=t[lang].error}
};
if(window.VELORA_PUBLIC){
 Object.assign(t.ar,{contactNote:'املأ البيانات لتنزيل ملخص مشروعك والاحتفاظ به للمشاركة مع فريق أرابيسك.',submit:'تنزيل ملخص المشروع'});
 Object.assign(t.en,{contactNote:'Complete the form to download a project brief to share with the Arabesque team.',submit:'Download project brief'});
}
render();

