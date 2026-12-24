"""VELORA hosted website and PostgreSQL project records."""
import os
import uuid
from pathlib import Path

import click
import psycopg
from flask import Flask, jsonify, request, send_from_directory
from psycopg.rows import dict_row

ROOT = Path(__file__).resolve().parent
app = Flask(__name__)
app.config["MAX_CONTENT_LENGTH"] = 20000
STAGES = ("New", "Qualified", "Proposal review", "In production", "Quality review", "Delivered", "Closed")


def database():
    return psycopg.connect(os.environ["DATABASE_URL"], row_factory=dict_row)


@app.cli.command("init-db")
def init_db():
    with database() as db:
        db.execute("""
            CREATE TABLE IF NOT EXISTS projects (
                id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
                reference TEXT UNIQUE NOT NULL,
                name TEXT NOT NULL, email TEXT NOT NULL,
                interest TEXT NOT NULL, budget TEXT NOT NULL, details TEXT NOT NULL,
                stage TEXT NOT NULL DEFAULT 'New',
                progress INTEGER NOT NULL DEFAULT 0,
                public_update TEXT NOT NULL DEFAULT '',
                target_date DATE,
                created TIMESTAMPTZ NOT NULL DEFAULT now()
            )
        """)
        db.execute("""
            CREATE TABLE IF NOT EXISTS project_events (
                id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
                project_id BIGINT NOT NULL REFERENCES projects(id),
                message TEXT NOT NULL, created TIMESTAMPTZ NOT NULL DEFAULT now()
            )
        """)
        db.execute("""
            CREATE TABLE IF NOT EXISTS team_members (
                id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
                name TEXT NOT NULL, role TEXT NOT NULL, office TEXT NOT NULL
            )
        """)
        db.execute("""
            CREATE TABLE IF NOT EXISTS team_tasks (
                id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
                member_id BIGINT REFERENCES team_members(id),
                title TEXT NOT NULL, status TEXT NOT NULL DEFAULT 'To do', due DATE
            )
        """)
        db.execute("""
            CREATE TABLE IF NOT EXISTS payment_methods (
                id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
                kind TEXT NOT NULL, label TEXT NOT NULL, holder TEXT NOT NULL,
                account TEXT NOT NULL, active BOOLEAN NOT NULL DEFAULT true
            )
        """)
    click.echo("Database tables ready.")


@app.get("/")
def home():
    return send_from_directory(ROOT, "index.html")


@app.get("/ar/")
@app.get("/en/")
def language_page():
    return send_from_directory(ROOT / request.path.strip("/"), "index.html")


@app.get("/<asset>")
def asset_file(asset):
    allowed = {"app.js", "cloud.js", "style.css", "theme.css", "signature.css",
               "logo.svg", "robots.txt", "sitemap.xml"}
    if asset not in allowed:
        return "", 404
    return send_from_directory(ROOT, asset)


@app.post("/api/projects")
def create_project():
    data = request.get_json(silent=True) or {}
    if not isinstance(data, dict):
        return jsonify(error="Invalid request"), 400
    limits = {"name": 120, "email": 254, "interest": 160, "budget": 80, "details": 3000}
    values = {key: str(data.get(key, "")).strip() for key in limits}
    if any(not values[k] or len(values[k]) > n for k, n in limits.items()) or "@" not in values["email"]:
        return jsonify(error="Invalid project details"), 400
    reference = "VLR-" + uuid.uuid4().hex.upper()
    with database() as db:
        db.execute("""INSERT INTO projects (reference,name,email,interest,budget,details)
                      VALUES (%s,%s,%s,%s,%s,%s)""",
                   (reference, *(values[k] for k in limits)))
    return jsonify(reference=reference), 201


@app.get("/api/project-status")
def project_status():
    reference = request.args.get("reference", "").strip().upper()
    with database() as db:
        row = db.execute("""SELECT id, reference, stage, progress, public_update, target_date
                            FROM projects WHERE reference=%s""", (reference,)).fetchone()
        if not row:
            return jsonify(error="Project not found"), 404
        events = db.execute("""SELECT message, created FROM project_events
                               WHERE project_id=%s ORDER BY id DESC""", (row.pop("id"),)).fetchall()
    return jsonify(**row, events=events)


@app.cli.command("list-projects")
def list_projects():
    with database() as db:
        for row in db.execute("SELECT reference,name,email,stage,progress,created FROM projects ORDER BY id DESC"):
            click.echo(dict(row))


@app.cli.command("update-project")
@click.argument("reference")
@click.option("--stage", type=click.Choice(STAGES), required=True)
@click.option("--progress", type=click.IntRange(0, 100), required=True)
@click.option("--message", default="")
def update_project(reference, stage, progress, message):
    with database() as db:
        row = db.execute("""UPDATE projects SET stage=%s, progress=%s, public_update=%s
                            WHERE reference=%s RETURNING id""",
                         (stage, progress, message, reference.upper())).fetchone()
        if not row:
            raise click.ClickException("Project not found")
        if message:
            db.execute("INSERT INTO project_events (project_id,message) VALUES (%s,%s)", (row["id"], message))
    click.echo("Project updated.")
