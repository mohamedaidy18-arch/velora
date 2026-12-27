const navPaths={
 overview:'M3 11l9-8 9 8v10h-6v-7H9v7H3z',
 calendar:'M4 6h16v15H4z M8 3v6 M16 3v6 M4 11h16',
 projects:'M3 7h7l2 3h9v10H3z M3 7V5h7l2 2h9v3',
 team_members:'M9 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8z M2 21v-2a7 7 0 0 1 14 0v2 M17 5a4 4 0 0 1 0 8 M18 15a6 6 0 0 1 4 6',
 team_tasks:'M5 4h14v17H5z M8 9l2 2 4-5 M8 16h8',
 payment_methods:'M3 6h18v13H3z M3 10h18 M7 15h4'
};
function svgNode(tag,attrs={}){
 const node=document.createElementNS('http://www.w3.org/2000/svg',tag);
 for(const [key,value] of Object.entries(attrs))node.setAttribute(key,String(value));
 return node;
}
function navIcon(key){
 const icon=svgNode('svg',{viewBox:'0 0 24 24',fill:'none',stroke:'currentColor','stroke-width':1.7,'stroke-linecap':'round','stroke-linejoin':'round','aria-hidden':'true'});
 icon.append(svgNode('path',{d:navPaths[key]||navPaths.overview}));return icon;
}
function dashboardWords(ar,en){return lang==='ar'?ar:en}
function dashboardPanel(title,subtitle){
 const panel=element('article',undefined,'console-panel');
 const heading=element('div',undefined,'panel-heading');
 heading.append(element('h2',title),element('small',subtitle));panel.append(heading);return panel;
}
function studioMap(){
 const panel=dashboardPanel(dashboardWords('شبكة فريق الاستوديو','Studio team map'),'STUDIO / TEAM');
 panel.classList.add('map-panel');
 const members=data.team_members||[];
 if(!members.length){panel.append(element('p',t('empty')));return panel}
 const visible=members.slice(0,12), map=svgNode('svg',{viewBox:'0 0 600 300',role:'img','aria-label':dashboardWords('أعضاء الفريق المسجلون','Recorded team members'),class:'studio-map'});
 const defs=svgNode('defs');
 const gradient=svgNode('radialGradient',{id:'mapGlow'});
 gradient.append(svgNode('stop',{offset:'0%','stop-color':'#164e75'}),svgNode('stop',{offset:'100%','stop-color':'#0a192c'}));defs.append(gradient);map.append(defs);
 map.append(svgNode('rect',{width:600,height:300,rx:15,fill:'url(#mapGlow)'}));
 for(let x=0;x<=600;x+=25)map.append(svgNode('path',{d:'M'+x+' 0v300',stroke:'#3b7990','stroke-opacity':.16}));
 for(let y=0;y<=300;y+=25)map.append(svgNode('path',{d:'M0 '+y+'h600',stroke:'#3b7990','stroke-opacity':.16}));
 const positions=visible.map((m,i)=>{const angle=-Math.PI/2+i*Math.PI*2/visible.length;return {m,x:300+205*Math.cos(angle),y:145+99*Math.sin(angle)}});
 for(const [i,{x,y}] of positions.entries()){
  map.append(svgNode('path',{d:'M300 145 Q'+x+' 145 '+x+' '+y,fill:'none',stroke:i%2?'#a589ff':'#36c9f5','stroke-width':1.6,'stroke-opacity':.8}));
 }
 map.append(svgNode('circle',{cx:300,cy:145,r:34,fill:'#102b46',stroke:'#52d8ff','stroke-width':2}));
 const center=svgNode('text',{x:300,y:149,'text-anchor':'middle',fill:'#c5f3ff','font-size':10,'font-weight':700});center.textContent='STUDIO';map.append(center);
 for(const [i,{m,x,y}] of positions.entries()){
  const color=i%2?'#b59aff':'#46d6ff';
  map.append(svgNode('circle',{cx:x,cy:y,r:19,fill:'#10283d',stroke:color,'stroke-width':2}));
  map.append(svgNode('circle',{cx:x,cy:y-4,r:4.5,fill:color}),svgNode('path',{d:'M'+(x-9)+' '+(y+9)+'q0 -9 9 -9t9 9z',fill:color}));
  const label=svgNode('text',{x,y:y+32,'text-anchor':'middle',fill:'#d6e9f5','font-size':10,direction:lang==='ar'?'rtl':'ltr'});
  const name=m.name.replace(/\s*\(دور مقترح\)$/,'');
  label.textContent=name.length>23?name.slice(0,21)+'…':name;map.append(label);
 }
 panel.append(map);
 if(members.length>visible.length)panel.append(element('small','+'+(members.length-visible.length)));
 panel.append(button(t('team_members'),()=>{section='team_members';render()}));return panel;
}
function renderDashboard(root){
 const tasks=data.team_tasks||[],projects=data.projects||[],members=data.team_members||[];
 const counts=statuses.map(([value,key])=>({key,count:tasks.filter(x=>x.status===value).length}));
 const metrics=[['projects',projects.length,'#51d5ff'],['team_members',members.length,'#b296ff'],['team_tasks',tasks.length,'#56e6be'],['doneStatus',counts[2].count,'#f2ca78']];
 const cards=element('div',undefined,'console-metrics');
 for(const [key,value,color] of metrics){
  const card=element('article',undefined,'metric-card');card.style.setProperty('--metric',color);
  card.append(element('p',t(key)),element('strong',new Intl.NumberFormat(lang==='ar'?'ar-EG':'en').format(value)));
  cards.append(card);
 }
 root.append(cards);
 const layout=element('div',undefined,'console-layout'),main=element('div',undefined,'console-main'),side=element('div',undefined,'console-side');
 main.append(studioMap());
 const progress=dashboardPanel(dashboardWords('تقدم المشاريع','Project progress'),'PROJECTS / DELIVERY');
 if(!projects.length)progress.append(element('p',t('empty')));
 for(const p of projects.slice(0,6)){
  const row=element('div',undefined,'progress-row'),label=element('div',undefined,'row');
  const n=Math.max(0,Math.min(100,Number(p.progress)||0));label.append(element('span',p.reference||p.name),element('b',n+'%'));
  const bar=element('div',undefined,'bar'),fill=element('i');fill.style.width=n+'%';bar.append(fill);row.append(label,bar);progress.append(row);
 }
 main.append(progress);
 const distribution=dashboardPanel(dashboardWords('توزيع المهام','Task distribution'),'TASKS / STATUS');
 const total=counts.reduce((sum,c)=>sum+c.count,0),colors=['#48cfff','#a486ff','#56e6be'];
 let start=0;const stops=counts.map((c,i)=>{const end=start+(total?c.count/total*100:0),s=colors[i]+' '+start+'% '+end+'%';start=end;return s});
 const donut=element('div',undefined,'task-donut');donut.style.background=total?'conic-gradient('+stops.join(',')+')':'#23384c';
 donut.append(element('strong',String(total)));
 const legend=element('div',undefined,'task-legend');
 counts.forEach((c,i)=>{const line=element('p');line.style.setProperty('--dot',colors[i]);line.append(element('span',t(c.key)),element('b',String(c.count)));legend.append(line)});
 distribution.append(donut,legend);side.append(distribution);
 const upcoming=dashboardPanel(dashboardWords('المهام القادمة','Upcoming tasks'),'TASKS / DUE');
 const now=dateKey(today.getFullYear(),today.getMonth(),today.getDate());
 const due=tasks.filter(x=>x.due&&x.due>=now&&x.status!=='Done').sort((a,b)=>a.due.localeCompare(b.due)).slice(0,6);
 if(!due.length)upcoming.append(element('p',dashboardWords('لا توجد مهام مؤرخة قادمة.','No dated open tasks.')));
 for(const task of due){
  const line=button(task.title,()=>{section='team_tasks';render();openEditor(task)});
  line.className='upcoming-task';line.append(element('small',task.due));upcoming.append(line);
 }
 upcoming.append(button(t('calendar'),()=>{section='calendar';render()}));side.append(upcoming);
 layout.append(main,side);root.append(layout);
}
