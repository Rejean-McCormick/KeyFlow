"""KeyFlow local preview: loopback static server, no storage or remote publication."""
import argparse
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
import threading
import webbrowser

ROOT=Path(__file__).resolve().parent
class PreviewHandler(SimpleHTTPRequestHandler):
    extensions_map={**SimpleHTTPRequestHandler.extensions_map,'.mjs':'text/javascript; charset=utf-8','.json':'application/json; charset=utf-8'}
    def end_headers(self):
        self.send_header('Cache-Control','no-store')
        self.send_header('X-Content-Type-Options','nosniff')
        self.send_header('Content-Security-Policy',"default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; connect-src 'self'; object-src 'none'; base-uri 'none'; frame-ancestors 'none'")
        super().end_headers()
    def list_directory(self,path):
        self.send_error(404)
        return None

def main():
    parser=argparse.ArgumentParser(description='KeyFlow local draft preview')
    parser.add_argument('--port',type=int,default=8765)
    parser.add_argument('--no-browser',action='store_true')
    args=parser.parse_args()
    if not 0<=args.port<=65535:parser.error('invalid port')
    with ThreadingHTTPServer(('127.0.0.1',args.port),partial(PreviewHandler,directory=str(ROOT/'web'))) as server:
        url=f'http://127.0.0.1:{server.server_port}/'
        print(f'KeyFlow preview: {url}\nCtrl+C to stop. No official submissions.',flush=True)
        if not args.no_browser:threading.Timer(.25,lambda:webbrowser.open(url)).start()
        try:server.serve_forever()
        except KeyboardInterrupt:pass
if __name__=='__main__':main()
