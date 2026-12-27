import roles from '../team-roles.json' with {type:'json'};

// Suggested work packages. Dates are planning estimates measured from receipt.
const serviceRoles=[
 ['brand','art','research'],
 ['social','copy','art'],
 ['ads','social','copy','analytics'],
 ['print','brand','art'],
 ['copy','social','video','motion'],
 ['marketing','research','analytics']
];
const packageRoles={
 Starter:['social','copy'],
 Pro:['social','copy','marketing','analytics'],
 Business:['social','copy','marketing','ads','video','analytics'],
 Enterprise:['brand','art','social','copy','marketing','ads','video','motion','research','analytics']
};
export function planRoles(interest){
 const service=/^service-(\d+)$/.exec(interest);
 const keys=service?serviceRoles[Number(service[1])]:packageRoles[interest];
 const selected=new Set(['project','account',...(keys||['research','art']),'quality']);
 return [...selected].map(key=>roles.find(role=>role.key===key)).filter(Boolean);
}
export function projectWorkStatements(db,reference,interest){
 const statements=[];
 for(const [index,role] of planRoles(interest).entries()){
  statements.push(db.prepare(
   'INSERT INTO team_members (name,role,office) SELECT ?,?,? WHERE NOT EXISTS (SELECT 1 FROM team_members WHERE role=? AND office=?)'
  ).bind(role.name+' (دور مقترح)',role.name,role.office,role.name,role.office));
  for(const [step,title] of role.tasks.entries()){
   const days=1+index+step;
   statements.push(db.prepare(
    "INSERT INTO team_tasks (member_id,project_id,title,status,due) SELECT m.id,p.id,?,'To do',date('now',?) FROM team_members m CROSS JOIN projects p WHERE m.role=? AND m.office=? AND p.reference=? ORDER BY m.id LIMIT 1"
   ).bind(title,'+'+days+' days',role.name,role.office,reference));
  }
 }
 statements.push(db.prepare(
  'INSERT INTO project_events (project_id,message) SELECT id,? FROM projects WHERE reference=?'
 ).bind('Initial work plan generated from the request.',reference));
 return statements;
}
