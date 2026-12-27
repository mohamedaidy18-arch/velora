"""Open the local Arabesque business workspace."""
import os
import pathlib
import subprocess
import sys
import time
import urllib.request
import webbrowser

root = pathlib.Path(__file__).resolve().parent
data = pathlib.Path(os.environ.get("LOCALAPPDATA", pathlib.Path.home())) / "Arabesque"
data.mkdir(parents=True, exist_ok=True)
port = 8767
url = f"http://127.0.0.1:{port}/"

def running():
    try:
        with urllib.request.urlopen(url, timeout=1) as response:
            page = response.read()
            return b"VELORA" in page or b"ARABESQUE" in page
    except OSError:
        return False

if not running():
    executable = pathlib.Path(sys.executable).with_name("python.exe")
    flags = subprocess.CREATE_NO_WINDOW if os.name == "nt" else 0
    subprocess.Popen(
        [str(executable), str(root / "server.py"), "--local", str(data / "workspace.sqlite"), "--port", str(port)],
        cwd=root, creationflags=flags, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL
    )
    for _ in range(30):
        if running():
            break
        time.sleep(.2)
webbrowser.open(url)
