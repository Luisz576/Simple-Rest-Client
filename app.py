# Simple REST Client - static file server
# Serves the project folder on http://localhost:8080/index.html
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
import os

PORT = 8080
BASE_DIR = os.path.dirname(os.path.abspath(__file__))

class AppHandler(SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=BASE_DIR, **kwargs)

    def log_message(self, format, *args):
        pass

def main():
    server = ThreadingHTTPServer(("127.0.0.1", PORT), AppHandler)
    print(f"Simple REST Client running at http://localhost:{PORT}/index.html")
    server.serve_forever()

if __name__ == "__main__":
    main()
