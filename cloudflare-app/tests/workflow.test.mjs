import test from 'node:test';
import assert from 'node:assert/strict';
import {DatabaseSync} from 'node:sqlite';
import {initialize} from '../lib/db.js';
import {planRoles,projectWorkStatements} from '../lib/workflow.js';

class LocalD1{
 constructor(){this.db=new DatabaseSync(':memory:')}
 prepare(sql){
  const statement=this.db.prepare(sql);
  const wrap=(args=[])=>({
   bind:(...values)=>wrap(values),
   run:async()=>statement.run(...args),
   all:async()=>({results:statement.all(...args)})
  });
  return wrap();
 }
 async batch(statements){
  this.db.exec('BEGIN');
  try{
   const results=[];
   for(const statement of statements)results.push(await statement.run());
   this.db.exec('COMMIT');return results;
  }catch(error){this.db.exec('ROLLBACK');throw error}
 }
}
test('service plans select relevant specialist roles',()=>{
 const keys=planRoles('service-3').map(role=>role.key);
 assert.ok(keys.includes('print'));
 assert.ok(keys.includes('project'));
 assert.ok(keys.includes('quality'));
 assert.ok(!keys.includes('video'));
});
test('a request creates linked, scheduled tasks and reuses proposed roles',async()=>{
 const db=new LocalD1();
 await initialize(db);
 for(const ref of ['FIRST','SECOND']){
  await db.batch([
   db.prepare('INSERT INTO projects (reference,name,email,interest,budget,details) VALUES (?,?,?,?,?,?)')
    .bind(ref,'Example','example@example.com','service-3','Budget','Brief'),
   ...projectWorkStatements(db,ref,'service-3')
  ]);
 }
 const tasks=db.db.prepare('SELECT * FROM team_tasks').all();
 const roles=planRoles('service-3');
 assert.equal(tasks.length,roles.reduce((n,r)=>n+r.tasks.length,0)*2);
 assert.equal(db.db.prepare('SELECT COUNT(*) AS n FROM team_members').get().n,roles.length);
 assert.ok(tasks.every(task=>task.project_id&&task.member_id&&task.due&&task.status==='To do'));
 assert.equal(db.db.prepare('SELECT COUNT(*) AS n FROM project_events').get().n,2);
 db.db.close();
});
