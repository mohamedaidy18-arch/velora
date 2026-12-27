import {onRequestPost as createProject} from './functions/api/projects.js';
import {onRequestGet as projectStatus} from './functions/api/project-status.js';
import {maintenanceMode,maintenancePage} from './maintenance.js';

export default {
 async fetch(request,env){
  if(maintenanceMode)return maintenancePage();
  const path=new URL(request.url).pathname;
  if(path==='/api/projects'&&request.method==='POST')return createProject({request,env});
  if(path==='/api/project-status'&&request.method==='GET')return projectStatus({request,env});
  if(path.startsWith('/api/'))return Response.json({error:'Not found'},{status:404});
  return env.ASSETS.fetch(request);
 }
};
