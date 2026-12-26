#!/bin/bash
# Double-click this, then type the address it shows into your phone. The phone must be on the same Wi-Fi.
# It shares only the game page, and only while this window is open.
cd "$(dirname "$0")"
python3 - <<'P'
import http.server,socket
page='as-you-wish.html'
class H(http.server.BaseHTTPRequestHandler):
    def do_GET(self):
        if self.path.split('?')[0]!='/': self.send_error(404); return
        b=open(page,'rb').read(); self.send_response(200); self.send_header('Content-Type','text/html; charset=utf-8'); self.send_header('Content-Length',str(len(b))); self.send_header('Cache-Control','no-store'); self.end_headers(); self.wfile.write(b)
    def log_message(self,*a): pass
s=socket.socket(socket.AF_INET,socket.SOCK_DGRAM)
try: s.connect(('10.255.255.255',1)); ip=s.getsockname()[0]
except OSError: ip='127.0.0.1'
s.close()
for port in range(8010,8030):
    try: srv=http.server.ThreadingHTTPServer(('',port),H); break
    except OSError: pass
print('\n  On your phone, open:\n\n      http://%s:%d\n\n  Close this window when you have finished.\n'%(ip,port),flush=True)
try: srv.serve_forever()
except KeyboardInterrupt: pass
P
