# small file server for this Mac only: serve.py FOLDER PORT
import sys
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer


class Files(SimpleHTTPRequestHandler):
    extensions_map = {**SimpleHTTPRequestHandler.extensions_map, '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css',
                      '.json': 'application/json', '.avif': 'image/avif', '.webp': 'image/webp', '.woff2': 'font/woff2', '.wasm': 'application/wasm',
                      '.gz': 'application/octet-stream', '.exr': 'application/octet-stream', '.bin': 'application/octet-stream'}

    def end_headers(self):
        self.send_header('cache-control', 'no-cache')
        super().end_headers()

    def log_message(self, *a):
        pass


ThreadingHTTPServer(('127.0.0.1', int(sys.argv[2])), partial(Files, directory=sys.argv[1])).serve_forever()
