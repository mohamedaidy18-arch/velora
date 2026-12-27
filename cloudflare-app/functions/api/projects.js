import {initialize,json} from '../../lib/db.js';
import {projectWorkStatements} from '../../lib/workflow.js';
export async function onRequestPost({request,env}){
 let data;
 try{data=await request.json()}catch{return json({error:'Invalid request'},400)}
 if(!data||typeof data!=='object')return json({error:'Invalid request'},400);
 const limits={name:120,email:254,interest:160,budget:80,details:3000};
 const values=Object.keys(limits).map(k=>typeof data[k]==='string'?data[k].trim():'');
 if(values.some((v,i)=>!v||v.length>Object.values(limits)[i])||!values[1].includes('@'))
  return json({error:'Invalid project details'},400);
 await initialize(env.DB);
 const reference='VLR-'+crypto.randomUUID().replaceAll('-','').toUpperCase();
 await env.DB.batch([
  env.DB.prepare('INSERT INTO projects (reference,name,email,interest,budget,details) VALUES (?,?,?,?,?,?)')
   .bind(reference,...values),
  ...projectWorkStatements(env.DB,reference,values[2])
 ]);
 return json({reference},201);
}
