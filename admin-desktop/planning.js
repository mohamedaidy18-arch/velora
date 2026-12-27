const taskFilters={project:'',member:'',status:''};
const today=new Date();
let calendarMonth=new Date(today.getFullYear(),today.getMonth(),1);

function projectLabel(id){
 const project=(data.projects||[]).find(p=>String(p.id)===String(id));
 return project?[project.reference,project.name].filter(Boolean).join(' · '):String(id);
}
function filteredTasks(){
 return (data.team_tasks||[]).filter(task=>
  (!taskFilters.project||String(task.project_id)===taskFilters.project)&&
  (!taskFilters.member||String(task.member_id)===taskFilters.member)&&
  (!taskFilters.status||task.status===taskFilters.status));
}
function renderTaskFilters(root){
 const bar=element('div',undefined,'task-filters');
 const choices=[
  ['project','project_id',(data.projects||[]).map(p=>[p.id,projectLabel(p.id)])],
  ['member','member_id',(data.team_members||[]).map(m=>[m.id,m.name])],
  ['status','status',statuses.map(([value,key])=>[value,t(key)])]
 ];
 for(const [key,label,options] of choices){
  const wrap=element('label',t(label)),select=element('select');
  for(const [value,text] of [['',t('all')],...options]){
   const opt=element('option',text);opt.value=value;select.append(opt);
  }
  select.value=taskFilters[key];
  select.onchange=()=>{taskFilters[key]=select.value;render()};
  wrap.append(select);bar.append(wrap);
 }
 bar.append(button(t('resetFilters'),()=>{Object.keys(taskFilters).forEach(k=>taskFilters[k]='');render()}));
 root.append(bar);
}
function dateKey(year,month,day){
 return year+'-'+String(month+1).padStart(2,'0')+'-'+String(day).padStart(2,'0');
}
function openCalendarTask(task){
 section='team_tasks';render();openEditor(task);
}
function renderCalendar(root){
 const year=calendarMonth.getFullYear(),month=calendarMonth.getMonth();
 const locale=lang==='ar'?'ar-EG':'en-GB';
 const toolbar=element('div',undefined,'calendar-toolbar');
 const shift=amount=>{calendarMonth=new Date(year,month+amount,1);render()};
 toolbar.append(button(t('previousMonth'),()=>shift(-1)),
  element('h2',new Intl.DateTimeFormat(locale,{month:'long',year:'numeric',calendar:'gregory'}).format(calendarMonth)),
  button(t('nextMonth'),()=>shift(1)));
 root.append(toolbar);
 const grid=element('div',undefined,'calendar-grid');
 const weekday=new Intl.DateTimeFormat(locale,{weekday:'short'});
 for(let i=0;i<7;i++)grid.append(element('div',weekday.format(new Date(2024,5,1+i)),'weekday'));
 const offset=(calendarMonth.getDay()+1)%7;
 for(let i=0;i<offset;i++)grid.append(element('div',undefined,'calendar-empty'));
 const days=new Date(year,month+1,0).getDate();
 for(let day=1;day<=days;day++){
  const key=dateKey(year,month,day),cell=element('div',undefined,'calendar-day');
  if(year===today.getFullYear()&&month===today.getMonth()&&day===today.getDate())cell.classList.add('today');
  const head=element('div',undefined,'row');
  const add=button('+',()=>openCalendarTask({due:key}));add.setAttribute('aria-label',t('addTask')+' '+key);
  head.append(element('strong',new Intl.NumberFormat(locale).format(day)),add);cell.append(head);
  for(const task of (data.team_tasks||[]).filter(x=>(x.due||'').slice(0,10)===key)){
   const entry=button(task.title,()=>openCalendarTask(task));entry.className='calendar-task';
   entry.title=(data.team_members||[]).find(m=>String(m.id)===String(task.member_id))?.name||'';
   cell.append(entry);
  }
  grid.append(cell);
 }
 root.append(grid);
 const undated=(data.team_tasks||[]).filter(task=>!task.due);
 if(undated.length){
  root.append(element('h2',t('undated')));
  const list=element('div',undefined,'list');
  for(const task of undated)list.append(button(task.title,()=>openCalendarTask(task)));
  root.append(list);
 }
}
