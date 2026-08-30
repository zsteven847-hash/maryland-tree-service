#!/usr/bin/env python3
"""
Lightweight HTTP Server for Maryland Tree Service website.
Run locally with: python3 serve.py
"""
import http.server
import socketserver
import os
import sys

PORT = 8000
DIRECTORY = os.path.dirname(os.path.abspath(__file__))

class Handler(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=DIRECTORY, **kwargs)

    def end_headers(self):
        # Enable CORS and disable cache during development
        self.send_header('Access-Control-Allow-Origin', '*')
        self.send_header('Cache-Control', 'no-cache, no-store, must-revalidate')
        self.send_header('Pragma', 'no-cache')
        self.send_header('Expires', '0')
        super().end_headers()

def run_server(port=PORT):
    for p in range(port, port + 20):
        try:
            with socketserver.TCPServer(("", p), Handler) as httpd:
                print(f"==================================================")
                print(f"🌲 Maryland Tree Service Website Running!")
                print(f"👉 Local URL: http://localhost:{p}")
                print(f"📁 Serving: {DIRECTORY}")
                print(f"==================================================")
                sys.stdout.flush()
                httpd.serve_forever()
        except OSError as e:
            if "Address already in use" in str(e):
                continue
            else:
                print(f"Server error: {e}")
                break

if __name__ == "__main__":
    run_server()
