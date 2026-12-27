const words={
 ar:{subtitle:'إدارة أعمال الاستوديو',overview:'نظرة عامة',projects:'المشاريع',team_members:'الموظفون والمكاتب',team_tasks:'المهام',payment_methods:'طرق الدفع',refresh:'تحديث',add:'إضافة',edit:'تعديل',save:'حفظ',cancel:'إلغاء',empty:'لا توجد سجلات بعد',loading:'جارٍ تحميل البيانات…',done:'تم حفظ التغييرات',error:'تعذر تحميل البيانات',name:'الاسم',role:'الدور',office:'المكتب',stage:'المرحلة',progress:'نسبة الإنجاز',public_update:'تحديث يظهر للعميل',target_date:'التاريخ المستهدف',member_id:'الموظف',title:'عنوان المهمة',status:'الحالة',due:'الموعد',kind:'النوع',label:'التسمية',holder:'صاحب الحساب',account:'بيانات الدفع',active:'نشط',reference:'رقم المتابعة',interest:'الخدمة',budget:'الميزانية',details:'التفاصيل',new:'إضافة سجل',yes:'نعم',no:'لا'},
 en:{subtitle:'Studio operations',overview:'Overview',projects:'Projects',team_members:'People & offices',team_tasks:'Tasks',payment_methods:'Payment methods',refresh:'Refresh',add:'Add',edit:'Edit',save:'Save',cancel:'Cancel',empty:'No records yet',loading:'Loading data…',done:'Changes saved',error:'Could not load data',name:'Name',role:'Role',office:'Office',stage:'Stage',progress:'Progress',public_update:'Client update',target_date:'Target date',member_id:'Team member',title:'Task title',status:'Status',due:'Due date',kind:'Type',label:'Label',holder:'Account holder',account:'Payment details',active:'Active',reference:'Reference',interest:'Service',budget:'Budget',details:'Details',new:'Add record',yes:'Yes',no:'No'}
};
const fields={projects:['stage','progress','public_update','target_date'],team_members:['name','role','office'],team_tasks:['project_id','member_id','title','status','due'],payment_methods:['kind','label','holder','account','active']};
Object.assign(words.ar,{starter:'إضافة الفريق المقترح وتوزيع المهام',starterDone:'تمت مراجعة الأدوار والمهام',toDo:'لم تبدأ',inProgress:'قيد التنفيذ',doneStatus:'مكتملة'});
Object.assign(words.en,{starter:'Add proposed team and assign tasks',starterDone:'Team roles and tasks prepared',toDo:'To do',inProgress:'In progress',doneStatus:'Done'});
Object.assign(words.ar,{calendar:'تقويم المهام',project_id:'المشروع',all:'الكل',resetFilters:'إلغاء التصفية',previousMonth:'الشهر السابق',nextMonth:'الشهر التالي',addTask:'إضافة مهمة',undated:'مهام بلا موعد'});
Object.assign(words.en,{calendar:'Task calendar',project_id:'Project',all:'All',resetFilters:'Reset filters',previousMonth:'Previous month',nextMonth:'Next month',addTask:'Add task',undated:'Undated tasks'});
const statuses=[['To do','toDo'],['In progress','inProgress'],['Done','doneStatus']];
let lang='ar',section='overview',data={},editing=null;
const $=id=>document.getElementById(id), t=k=>words[lang][k]||k;
function element(tag,text,cls){const e=document.createElement(tag);if(text!==undefined)e.textContent=text;if(cls)e.className=cls;return e}
function button(label,action){const b=element('button',label);b.type='button';b.onclick=action;return b}
function render(){
 document.documentElement.lang=lang;document.documentElement.dir=lang==='ar'?'rtl':'ltr';
 $('subtitle').textContent=t('subtitle');$('language').textContent=lang==='ar'?'English':'العربية';
 $('refresh').textContent=t('refresh');$('title').textContent=t(section);$('nav').replaceChildren();
 for(const key of ['overview','calendar',...Object.keys(fields)]){const b=button(t(key),()=>{section=key;render()});if(key===section)b.className='active';$('nav').append(b)}
 const root=$('content');root.replaceChildren();
 if(section==='calendar'){renderCalendar(root);return}
 if(section==='overview'){
  const cards=element('div',undefined,'cards');
  for(const key of Object.keys(fields)){const card=element('div',undefined,'card');card.append(element('p',t(key)),element('div',String((data[key]||[]).length),'number'),button(t('edit'),()=>{section=key;render()}));cards.append(card)}
  root.append(cards);return;
 }
 if(section!=='projects')root.append(button(t('add'),()=>openEditor(section==='team_tasks'?{project_id:taskFilters.project}:{})));
 if(section==='team_members'||section==='team_tasks'){
  const starter=button(t('starter'),async()=>{
   starter.disabled=true;
   try{const r=await fetch('/api/team-starter',{method:'POST'});const result=await r.json();if(!r.ok)throw Error(result.error);
    await load();$('notice').textContent=t('starterDone')+' · '+result.members_added+' / '+result.tasks_added;
   }catch(e){$('notice').textContent=e.message}finally{starter.disabled=false}
  });
  root.append(starter);
 }
 const list=element('div',undefined,'list');
 if(section==='team_tasks')renderTaskFilters(root);
 for(const record of section==='team_tasks'?filteredTasks():data[section]||[]){
  const item=element('article',undefined,'item'),row=element('div',undefined,'row');
  const name=record.name||record.title||record.label||record.reference;
  row.append(element('h2',name),button(t('edit'),()=>openEditor(record)));item.append(row);
  const keys=section==='projects'?['reference','interest','budget','stage','details','public_update','target_date']:fields[section].filter(k=>k!=='name'&&k!=='title'&&k!=='label');
  for(const key of keys){if(record[key]===null||record[key]===undefined||record[key]==='')continue;let value=record[key];if(key==='member_id')value=(data.team_members||[]).find(m=>m.id===value)?.name||value;if(key==='project_id')value=projectLabel(value);if(key==='active')value=t(value?'yes':'no');if(key==='status')value=t(statuses.find(([v])=>v===value)?.[1]||value);item.append(element('p',t(key)+' · '+value))}
  if(section==='projects'){const bar=element('div',undefined,'bar'),fill=element('i');fill.style.width=Math.max(0,Math.min(100,Number(record.progress)||0))+'%';bar.append(fill);item.append(element('p',t('progress')+' · '+record.progress+'%'),bar)}
  list.append(item);
 }
 if(!list.children.length)list.append(element('p',t('empty')));root.append(list);
}
function openEditor(record){
 editing=record;$('formTitle').textContent=t(record.id?'edit':'new');$('fields').replaceChildren();$('formError').textContent='';
 for(const key of fields[section]){
  const label=element('label',t(key));let input;
  if(key==='member_id'||key==='project_id'||key==='active'||key==='status'){
   input=element('select');
   const options=key==='member_id'?[['','—'],...(data.team_members||[]).map(m=>[m.id,m.name])]:key==='project_id'?[['','—'],...(data.projects||[]).map(p=>[p.id,projectLabel(p.id)])]:key==='status'?statuses.map(([v,k])=>[v,t(k)]):[[1,t('yes')],[0,t('no')]];
   for(const [value,text] of options){const opt=element('option',text);opt.value=value;input.append(opt)}
  }else if(key==='public_update'){input=element('textarea')}
  else{input=element('input');input.type=key==='progress'?'number':['due','target_date'].includes(key)?'date':'text';if(key==='progress'){input.min=0;input.max=100}}
  input.name=key;input.value=record[key]??(key==='active'?1:key==='status'?'To do':'');
  if(['name','role','office','title','label','kind','holder','account','stage','status','progress'].includes(key))input.required=true;
  label.append(input);$('fields').append(label);
 }
 $('save').textContent=t('save');$('cancel').textContent=t('cancel');$('editor').showModal();
}
async function load(){
 $('notice').textContent=t('loading');
 try{const r=await fetch('/api/overview');const result=await r.json();if(!r.ok)throw Error(result.error);data=result;$('notice').textContent='';render()}
 catch(e){$('notice').textContent=t('error')+' · '+e.message;render()}
}
$('form').onsubmit=async e=>{
 e.preventDefault();const record=Object.fromEntries(new FormData(e.target));if(editing.id)record.id=editing.id;
 $('save').disabled=true;
 try{const r=await fetch('/api/save',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({collection:section,record})});const result=await r.json();if(!r.ok)throw Error(result.error);$('editor').close();await load();$('notice').textContent=t('done')}
 catch(err){$('formError').textContent=err.message}
 finally{$('save').disabled=false}
};
$('cancel').onclick=()=>$('editor').close();$('refresh').onclick=load;
$('language').onclick=()=>{lang=lang==='ar'?'en':'ar';render()};render();load();
