from flask import Flask, render_template, request, jsonify
from pathlib import Path
import json, re, os

app = Flask(__name__)
DATA_DIR = Path("projects")
DATA_DIR.mkdir(exist_ok=True)

def safe_name(name):
    name = re.sub(r"[^a-zA-Z0-9_-]", "_", str(name or "Untitled"))
    return name[:60] or "Untitled"

@app.get("/")
def home():
    return render_template("index.html")

@app.get("/api/projects")
def list_projects():
    result = []
    for path in sorted(DATA_DIR.glob("*.json"), key=lambda p: p.stat().st_mtime, reverse=True):
        try:
            data = json.loads(path.read_text(encoding="utf-8"))
            result.append({"name": path.stem, "updated": path.stat().st_mtime})
        except Exception:
            continue
    return jsonify(result)

@app.post("/api/projects")
def save_project():
    data = request.get_json(force=True)
    name = safe_name(data.get("name", "Untitled"))
    payload = {"name": name, "objects": data.get("objects", []), "width": data.get("width", 1080), "height": data.get("height", 1080)}
    (DATA_DIR / f"{name}.json").write_text(json.dumps(payload), encoding="utf-8")
    return jsonify({"ok": True, "name": name})

@app.get("/api/projects/<name>")
def load_project(name):
    path = DATA_DIR / f"{safe_name(name)}.json"
    if not path.exists():
        return jsonify({"error": "Project not found"}), 404
    return jsonify(json.loads(path.read_text(encoding="utf-8")))

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=int(os.environ.get("PORT", 5000)), debug=False)
