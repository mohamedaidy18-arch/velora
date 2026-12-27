import {initialize,json} from '../../lib/db.js';
export async function onRequestGet({request,env}){
 const reference=(new URL(request.url).searchParams.get('reference')||'').trim().toUpperCase();
 await initialize(env.DB);
 const project=await env.DB.prepare('SELECT reference,stage,progress,public_update,target_date FROM projects WHERE reference=?')
  .bind(reference).first();
 return project?json(project):json({error:'Project not found'},404);
}
