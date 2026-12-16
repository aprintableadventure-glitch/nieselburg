"""Smoke test: open the built game (dist/index.html) and the bot build, report page errors and exit 1 if there are any. Run after `npm run build`."""
import os,sys
from playwright.sync_api import sync_playwright
here=os.path.dirname(os.path.abspath(__file__))
with sync_playwright() as p:
    b=p.chromium.launch(executable_path=os.environ.get('PW_CHROMIUM') or None);bad=0  # PW_CHROMIUM: local browser path, e.g. in the cloud container
    for f in ['../dist/index.html','../dev/index.html','sim.html']:
        pg=b.new_page();errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
        pg.goto('file://'+os.path.abspath(os.path.join(here,f)));pg.wait_for_timeout(800)
        print(f,errs);bad+=len(errs);pg.close()
    b.close()
sys.exit(1 if bad else 0)  # fail the CI job on any page error
