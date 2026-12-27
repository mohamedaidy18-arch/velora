const tables=[
 `CREATE TABLE IF NOT EXISTS projects (
  id INTEGER PRIMARY KEY AUTOINCREMENT, reference TEXT UNIQUE NOT NULL,
  name TEXT NOT NULL, email TEXT NOT NULL, interest TEXT NOT NULL,
  budget TEXT NOT NULL, details TEXT NOT NULL, stage TEXT NOT NULL DEFAULT 'New',
  progress INTEGER NOT NULL DEFAULT 0, public_update TEXT NOT NULL DEFAULT '',
  target_date TEXT, created TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP)`,
 `CREATE TABLE IF NOT EXISTS project_events (
  id INTEGER PRIMARY KEY AUTOINCREMENT, project_id INTEGER NOT NULL REFERENCES projects(id),
  message TEXT NOT NULL, created TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP)`,
 `CREATE TABLE IF NOT EXISTS team_members (
  id INTEGER PRIMARY KEY AUTOINCREMENT, name TEXT NOT NULL, role TEXT NOT NULL, office TEXT NOT NULL)`,
 `CREATE TABLE IF NOT EXISTS team_tasks (
  id INTEGER PRIMARY KEY AUTOINCREMENT, member_id INTEGER REFERENCES team_members(id),
  title TEXT NOT NULL, status TEXT NOT NULL DEFAULT 'To do', due TEXT)`,
 `CREATE TABLE IF NOT EXISTS payment_methods (
  id INTEGER PRIMARY KEY AUTOINCREMENT, kind TEXT NOT NULL, label TEXT NOT NULL,
  holder TEXT NOT NULL, account TEXT NOT NULL, active INTEGER NOT NULL DEFAULT 1)`
];
let ready;
export async function initialize(db){
 if(!ready) ready=db.batch(tables.map(sql=>db.prepare(sql))).catch(err=>{ready=undefined;throw err});
 await ready;
}
export const json=(data,status=200)=>Response.json(data,{status});
