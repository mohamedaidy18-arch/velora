import argparse
from contextlib import closing
from datetime import datetime
import json
import pathlib
import sqlite3
import subprocess
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from urllib.parse import urlparse

ROOT = pathlib.Path(__file__).resolve().parent
APP = ROOT.parent / "cloudflare-app"
SCHEMA = """
CREATE TABLE IF NOT EXISTS projects (id INTEGER PRIMARY KEY AUTOINCREMENT, reference TEXT UNIQUE NOT NULL, name TEXT NOT NULL, email TEXT NOT NULL, interest TEXT NOT NULL, budget TEXT NOT NULL, details TEXT NOT NULL, stage TEXT NOT NULL DEFAULT 'New', progress INTEGER NOT NULL DEFAULT 0, public_update TEXT NOT NULL DEFAULT '', target_date TEXT, created TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP);
CREATE TABLE IF NOT EXISTS team_members (id INTEGER PRIMARY KEY AUTOINCREMENT, name TEXT NOT NULL, role TEXT NOT NULL, office TEXT NOT NULL);
CREATE TABLE IF NOT EXISTS team_tasks (id INTEGER PRIMARY KEY AUTOINCREMENT, member_id INTEGER REFERENCES team_members(id), project_id INTEGER REFERENCES projects(id), title TEXT NOT NULL, status TEXT NOT NULL DEFAULT 'To do', due TEXT);
CREATE TABLE IF NOT EXISTS payment_methods (id INTEGER PRIMARY KEY AUTOINCREMENT, kind TEXT NOT NULL, label TEXT NOT NULL, holder TEXT NOT NULL, account TEXT NOT NULL, active INTEGER NOT NULL DEFAULT 1);
"""


def literal(value):
    if value is None:
        return "NULL"
    if isinstance(value, int):
        return str(value)
    return "CAST(X'" + str(value).encode("utf-8").hex() + "' AS TEXT)"


class Database:
    def __init__(self, local):
        self.local = local

    def run(self, sql):
        if self.local:
            with closing(sqlite3.connect(self.local)) as connection, connection:
                connection.row_factory = sqlite3.Row
                cursor = connection.execute(sql)
                return [dict(row) for row in cursor.fetchall()] if cursor.description else []
        cli = APP / "node_modules" / "wrangler" / "bin" / "wrangler.js"
        if not cli.exists():
            raise RuntimeError("Install the Cloudflare app dependencies with npm install first.")
        result = subprocess.run(
            ["node", str(cli), "d1", "execute", "velora-db", "--remote", "--json", "--command", sql],
            cwd=APP, capture_output=True, text=True, encoding="utf-8", timeout=90
        )
        if result.returncode:
            raise RuntimeError("Cloudflare D1 command failed. Check the Wrangler terminal session.")
        try:
            payload = json.loads(result.stdout)
            return payload[0].get("results", [])
        except (ValueError, IndexError, AttributeError):
            raise RuntimeError("Unexpected D1 response.")

    def initialize(self):
        for statement in SCHEMA.split(";"):
            if statement.strip():
                self.run(statement)
        columns = self.run("PRAGMA table_info(team_tasks)")
        if not any(column["name"] == "project_id" for column in columns):
            if self.local:
                stamp = datetime.now().strftime("%Y%m%d-%H%M%S-%f")
                backup = str(self.local) + ".before-planning-" + stamp + ".sqlite"
                with closing(sqlite3.connect(self.local)) as source, closing(sqlite3.connect(backup)) as target:
                    source.backup(target)
            self.run("ALTER TABLE team_tasks ADD COLUMN project_id INTEGER REFERENCES projects(id)")


def save(db, collection, data):
    fields = {
        "projects": ("stage", "progress", "public_update", "target_date"),
        "team_members": ("name", "role", "office"),
        "team_tasks": ("member_id", "project_id", "title", "status", "due"),
        "payment_methods": ("kind", "label", "holder", "account", "active"),
    }
    if collection not in fields or not isinstance(data, dict):
        raise ValueError("Invalid collection")
    values = {}
    for key in fields[collection]:
        if key not in data:
            continue
        value = data[key]
        if key in ("progress", "member_id", "project_id", "active"):
            value = None if value in ("", None) else int(value)
            if key == "progress" and (value is None or not 0 <= value <= 100):
                raise ValueError("Progress must be between 0 and 100")
            if key in ("member_id", "project_id") and value is not None:
                table = "team_members" if key == "member_id" else "projects"
                if not db.run("SELECT id FROM " + table + " WHERE id=" + str(value)):
                    raise ValueError("Selected record does not exist")
        else:
            value = str(value or "").strip()[:3000]
        values[key] = value
    if not values:
        raise ValueError("No fields supplied")
    record_id = int(data.get("id") or 0)
    if record_id:
        assignments = ", ".join(key + "=" + literal(value) for key, value in values.items())
        db.run("UPDATE " + collection + " SET " + assignments + " WHERE id=" + str(record_id))
    elif collection != "projects":
        db.run("INSERT INTO " + collection + " (" + ",".join(values) + ") VALUES (" +
               ",".join(literal(value) for value in values.values()) + ")")
    else:
        raise ValueError("A project ID is required")


def seed_team(db):
    roles = json.loads((ROOT.parent / "team-roles.json").read_text(encoding="utf-8"))
    members_added = tasks_added = 0
    for role in roles:
        name = role["name"] + " (دور مقترح)"
        matches = db.run("SELECT id FROM team_members WHERE role=" + literal(role["name"]) +
                         " AND office=" + literal(role["office"]) + " ORDER BY id LIMIT 1")
        if matches:
            member_id = matches[0]["id"]
        else:
            save(db, "team_members", {"name": name, "role": role["name"], "office": role["office"]})
            member_id = db.run("SELECT id FROM team_members WHERE name=" + literal(name) +
                               " AND role=" + literal(role["name"]) + " ORDER BY id DESC LIMIT 1")[0]["id"]
            members_added += 1
        for title in role["tasks"]:
            exists = db.run("SELECT id FROM team_tasks WHERE member_id=" + str(int(member_id)) +
                            " AND title=" + literal(title) + " LIMIT 1")
            if not exists:
                save(db, "team_tasks", {"member_id": member_id, "title": title, "status": "To do"})
                tasks_added += 1
    return {"members_added": members_added, "tasks_added": tasks_added}


class Handler(BaseHTTPRequestHandler):
    def reply(self, status, body, content_type="application/json; charset=utf-8"):
        raw = body if isinstance(body, bytes) else json.dumps(body, ensure_ascii=False).encode()
        self.send_response(status)
        self.send_header("Content-Type", content_type)
        self.send_header("Content-Length", str(len(raw)))
        self.end_headers()
        self.wfile.write(raw)

    def do_GET(self):
        path = urlparse(self.path).path
        if path == "/api/overview":
            try:
                tables = ("projects", "team_members", "team_tasks", "payment_methods")
                self.reply(200, {table: self.server.db.run("SELECT * FROM " + table + " ORDER BY id DESC") for table in tables})
            except Exception as exc:
                self.reply(503, {"error": str(exc)})
            return
        files = {"/": ("index.html", "text/html"), "/app.js": ("app.js", "text/javascript"),
                 "/planning.js": ("planning.js", "text/javascript"), "/dashboard.js": ("dashboard.js", "text/javascript"),
                 "/dashboard.css": ("dashboard.css", "text/css"), "/style.css": ("style.css", "text/css")}
        if path not in files:
            self.reply(404, {"error": "Not found"})
            return
        name, mime = files[path]
        self.reply(200, (ROOT / name).read_bytes(), mime + "; charset=utf-8")

    def do_POST(self):
        if urlparse(self.path).path == "/api/team-starter":
            try:
                self.reply(200, seed_team(self.server.db))
            except Exception as exc:
                self.reply(503, {"error": str(exc)})
            return
        if urlparse(self.path).path != "/api/save":
            self.reply(404, {"error": "Not found"})
            return
        try:
            size = int(self.headers.get("Content-Length", "0"))
            if not 0 < size <= 20000:
                raise ValueError("Invalid request size")
            data = json.loads(self.rfile.read(size))
            save(self.server.db, data["collection"], data["record"])
            self.reply(200, {"ok": True})
        except (ValueError, KeyError, TypeError) as exc:
            self.reply(400, {"error": str(exc)})
        except Exception as exc:
            self.reply(503, {"error": str(exc)})


if __name__ == "__main__":
    parser = argparse.ArgumentParser()
    parser.add_argument("--local", help="Use a local SQLite file for development")
    parser.add_argument("--initialize", action="store_true", help="Create missing business tables")
    parser.add_argument("--port", type=int, default=8765)
    args = parser.parse_args()
    db = Database(args.local)
    if args.initialize or args.local:
        db.initialize()
    server = ThreadingHTTPServer(("127.0.0.1", args.port), Handler)
    server.db = db
    print(f"VELORA workspace: http://127.0.0.1:{args.port}", flush=True)
    server.serve_forever()
