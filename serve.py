"""Run the sites on this computer: python3 serve.py [port], then open http://localhost:4173

Same as python3 -m http.server, but with room for more simultaneous requests.
The built-in one can drop files here, because the pages load many at once.
"""
import functools, http.server, pathlib, sys

class Server(http.server.ThreadingHTTPServer):
    request_queue_size = 128

port = int(sys.argv[1]) if len(sys.argv) > 1 else 4173
docs = pathlib.Path(__file__).resolve().parent / "docs"
handler = functools.partial(http.server.SimpleHTTPRequestHandler, directory=str(docs))
print(f"Open http://localhost:{port} (Ctrl+C stops it)", flush=True)
try:
    Server(("127.0.0.1", port), handler).serve_forever()
except KeyboardInterrupt:
    pass
