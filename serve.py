#!/usr/bin/env python3
"""Live preview server for the website. No installs needed.

    python3 serve.py          # then open http://localhost:8000

Whenever any file in this folder changes, every open browser tab
reloads by itself. Press Ctrl+C to stop.
"""
import http.server
import os
import socketserver
import sys
import time

ROOT = os.path.dirname(os.path.abspath(__file__))
PORT = int(sys.argv[1]) if len(sys.argv) > 1 else 8000
WATCH = (".html", ".css", ".js", ".pdf", ".png", ".jpg", ".jpeg", ".svg", ".webp")

RELOAD_SNIPPET = b"""
<script>
(function () {
  var es = new EventSource("/__livereload");
  es.onmessage = function (e) { if (e.data === "reload") location.reload(); };
})();
</script>
"""


def snapshot():
    state = {}
    for dirpath, dirnames, filenames in os.walk(ROOT):
        dirnames[:] = [d for d in dirnames if not d.startswith(".")]
        for f in filenames:
            if f.lower().endswith(WATCH):
                p = os.path.join(dirpath, f)
                try:
                    state[p] = os.stat(p).st_mtime
                except OSError:
                    pass
    return state


class Handler(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *a, **kw):
        super().__init__(*a, directory=ROOT, **kw)

    def end_headers(self):
        self.send_header("Cache-Control", "no-store")
        super().end_headers()

    def log_message(self, *args):
        pass  # keep the terminal quiet

    def do_GET(self):
        if self.path == "/__livereload":
            return self.stream_changes()
        path = self.translate_path(self.path)
        if os.path.isdir(path):
            path = os.path.join(path, "index.html")
        if path.endswith(".html") and os.path.isfile(path):
            with open(path, "rb") as fh:
                body = fh.read()
            body = body.replace(b"</body>", RELOAD_SNIPPET + b"</body>", 1)
            self.send_response(200)
            self.send_header("Content-Type", "text/html; charset=utf-8")
            self.send_header("Content-Length", str(len(body)))
            self.end_headers()
            self.wfile.write(body)
            return
        super().do_GET()

    def stream_changes(self):
        self.send_response(200)
        self.send_header("Content-Type", "text/event-stream")
        self.end_headers()
        last = snapshot()
        try:
            while True:
                time.sleep(0.5)
                now = snapshot()
                if now != last:
                    last = now
                    time.sleep(0.2)  # let multi-file edits finish
                    self.wfile.write(b"data: reload\n\n")
                    self.wfile.flush()
                else:
                    self.wfile.write(b": ping\n\n")
                    self.wfile.flush()
        except (BrokenPipeError, ConnectionResetError):
            pass


class Server(socketserver.ThreadingMixIn, http.server.HTTPServer):
    daemon_threads = True
    allow_reuse_address = True


if __name__ == "__main__":
    with Server(("127.0.0.1", PORT), Handler) as httpd:
        print(f"Live preview: http://localhost:{PORT}  (auto-reloads on save, Ctrl+C to stop)")
        try:
            httpd.serve_forever()
        except KeyboardInterrupt:
            print("\nStopped.")
