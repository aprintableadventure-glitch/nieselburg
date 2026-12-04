"""Bot run per class: python3 test/runcls.py <class keys, e.g. 0,0-5,3-4> <out.jsonl> [max hours]. Needs `npm run build` first (test/sim.html)."""
import json,os,sys,time
HERE=os.path.dirname(os.path.abspath(__file__))
from playwright.sync_api import sync_playwright
classes=sys.argv[1].split(',');out=sys.argv[2];MAXH=float(sys.argv[3]) if len(sys.argv)>3 else 600
with sync_playwright() as p:
    b=p.chromium.launch();pg=b.new_page();errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
    pg.goto('file://'+os.path.join(HERE,'sim.html'));pg.wait_for_timeout(500);pg.add_script_tag(path=os.path.join(HERE,'sim2.js'))
    for k in classes:
        t0=time.time();pg.evaluate("k=>BOT2.reset(k)",k);h=0
        while h<MAXH:
            r=pg.evaluate("()=>{const B=BOT2.run(3600*5,.5);return B.end}");h+=5
            if r:break
        s=pg.evaluate("()=>BOT2.summary()");s['real_s']=round(time.time()-t0);s['errors']=errs[:3];errs.clear()
        with open(out,'a') as f:f.write(json.dumps(s)+'\n')
        print(k,s['h'],s['lvl'],s['first'],s['real_s'],flush=True)
    b.close()
