document.addEventListener('DOMContentLoaded',()=>{
 const ar=document.documentElement.lang!=='en';
 const by=id=>document.getElementById(id);
 by('cloudNav').textContent=by('cloudTitle').textContent=ar?'متابعة المشروع':'Track your project';
 by('cloudRefLabel').textContent=ar?'رقم المتابعة':'Tracking reference';
 by('cloudTrackButton').textContent=ar?'عرض التقدم':'View progress';
 by('cloudTrackForm').addEventListener('submit',async e=>{
  e.preventDefault();
  const ref=new FormData(e.currentTarget).get('reference');
  const status=by('cloudStatus');
  try{
   const r=await fetch('/api/project-status?reference='+encodeURIComponent(ref));
   if(!r.ok)throw Error();
   const p=await r.json();
   const stages={'New':'جديد','Qualified':'تمت المراجعة','Proposal review':'مراجعة العرض','In production':'قيد التنفيذ','Quality review':'مراجعة الجودة','Delivered':'تم التسليم','Closed':'مغلق'};
   const plan=Number.isFinite(p.planned_tasks)?' · '+(ar?'المهام المخططة ':'Planned tasks: ')+p.planned_tasks+' / '+(ar?'مكتملة ':'completed ')+p.completed_tasks:'';
   status.textContent=(ar?'المرحلة: ':'Stage: ')+(ar?(stages[p.stage]||p.stage):p.stage)+' · '+p.progress+'%'+plan+(p.public_update?' · '+p.public_update:'');
  }catch{status.textContent=ar?'لم نتمكن من العثور على المشروع. راجع الرقم وحاول مجددًا.':'Project not found. Check the reference and try again.'}
 });
});
