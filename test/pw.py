"""Shared helpers for the Playwright tests."""
def clear(pg):
    """Close cutscenes, story windows and first-time hints."""
    empty=0
    for _ in range(40):
        hit=False
        for sel in ['#cut button:has-text("Skip")','#cut button','#modal button']:
            L=pg.locator(sel)
            if L.count() and L.first.is_visible():
                try:L.first.click(timeout=800);hit=True;pg.wait_for_timeout(120);break
                except Exception:pass
        if hit:empty=0
        else:
            empty+=1
            if empty>=3:return
            pg.wait_for_timeout(200)
def start(pg,url):
    """Open the game, press start and close everything in the way."""
    pg.goto(url);pg.wait_for_timeout(800);pg.keyboard.press('Enter');pg.wait_for_timeout(300);clear(pg)
def fight(pg):
    pg.locator('#nav [data-a="tab"][data-v="adventure"]').click();clear(pg);pg.locator('#main [data-a="enter"]').first.click();pg.wait_for_timeout(1200);clear(pg)
