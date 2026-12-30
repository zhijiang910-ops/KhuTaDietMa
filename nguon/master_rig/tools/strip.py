import os as _o
ROOT=_o.path.dirname(_o.path.dirname(_o.path.abspath(__file__)));TMP=_o.path.join(ROOT,'out');_o.makedirs(TMP,exist_ok=True)
# Dai khung hinh de soi dong tac. Vi du: python3 tools/strip.py run_loop:8 kick:8
import http.server,threading,functools,base64,sys
from playwright.sync_api import sync_playwright
class H(http.server.SimpleHTTPRequestHandler):
    def log_message(s,*a):pass
s=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(H,directory=ROOT+'/vo-sinh'));threading.Thread(target=s.serve_forever,daemon=True).start()
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']);pg=b.new_page()
    pg.on('pageerror',lambda e:print('ERR',e));pg.goto(f'http://127.0.0.1:{s.server_port}/strip.html');pg.wait_for_function('window.ok',timeout=20000)
    for a in sys.argv[1:]:
        i,n=a.split(':');u=pg.evaluate("([i,n])=>strip(i,n,560)",[i,int(n)]);open(f'{TMP}/dai_{i}.png','wb').write(base64.b64decode(u.split(',')[1]))
