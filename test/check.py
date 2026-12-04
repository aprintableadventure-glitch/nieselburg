"""Smoke test: open the built game (dist/index.html) and the bot build, report page errors. Run after `npm run build`."""
import os
from playwright.sync_api import sync_playwright
here=os.path.dirname(os.path.abspath(__file__))
with sync_playwright() as p:
    b=p.chromium.launch()
    for f in ['../dist/index.html','../dev/index.html','sim.html']:
        pg=b.new_page();errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
        pg.goto('file://'+os.path.abspath(os.path.join(here,f)));pg.wait_for_timeout(800)
        print(f,errs);pg.close()
    b.close()
