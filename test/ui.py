"""Click through the test build (dev/index.html, level 200): every tab, wiki pages, talent web and class view. Reports page errors and exits 1 if there are any."""
import os,sys
from playwright.sync_api import sync_playwright
here=os.path.dirname(os.path.abspath(__file__))
with sync_playwright() as p:
    b=p.chromium.launch(executable_path=os.environ.get('PW_CHROMIUM') or None);pg=b.new_page(viewport={'width':1280,'height':900});errs=[]
    pg.on('pageerror',lambda e:errs.append(str(e)))
    pg.goto('file://'+os.path.abspath(os.path.join(here,'../dev/index.html')));pg.wait_for_timeout(600)
    pg.keyboard.press('Enter');pg.wait_for_timeout(400)
    def clear():  # cutscenes, story windows and first-time hints
        for _ in range(15):
            hit=False
            for sel in ['#cut button:has-text("Skip")','#cut button','#modal button:has-text("Skip")','#modal button:has-text("Got it")','#modal button:has-text("Continue")','#modal button:has-text("OK")','#modal button:has-text("Close")','#modal button']:
                L=pg.locator(sel)
                if L.count() and L.first.is_visible():
                    try:L.first.click(timeout=800);hit=True;pg.wait_for_timeout(150);break
                    except Exception:pass
            if not hit:return
    clear()
    tabs=pg.locator('#nav [data-a="tab"]');n=tabs.count();seen=[]
    for i in range(n):
        t=tabs.nth(i);seen.append(t.get_attribute('data-v'));clear();t.click(timeout=3000);pg.wait_for_timeout(300);clear()
        for sub in pg.locator('#main [data-a="wtab"], #main [data-a="ttab"], #main [data-a="atab"]').all()[:12]:
            try:clear();sub.click(timeout=500);pg.wait_for_timeout(120)
            except Exception:pass
    pg.wait_for_timeout(2000)
    print('tabs',seen);print('errors',errs[:5]);b.close()
    if errs or len(seen)<3:sys.exit(1)  # fail the CI job on page errors or a broken nav
