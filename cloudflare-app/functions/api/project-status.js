import {initialize,json} from '../../lib/db.js';
export async function onRequestGet({request,env}){
 const reference=(new URL(request.url).searchParams.get('reference')||'').trim().toUpperCase();
 await initialize(env.DB);
 const project=await env.DB.prepare(`SELECT reference,stage,progress,public_update,target_date,
  (SELECT COUNT(*) FROM team_tasks WHERE project_id=projects.id) AS planned_tasks,
  (SELECT COUNT(*) FROM team_tasks WHERE project_id=projects.id AND status='Done') AS completed_tasks
  FROM projects WHERE reference=?`)
  .bind(reference).first();
 return project?json(project):json({error:'Project not found'},404);
}
