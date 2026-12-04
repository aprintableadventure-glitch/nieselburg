"""Phone performance check: the test build on a phone-sized screen with the CPU slowed down 4x (about a mid-range phone).
Measures script, style and layout time per second and long frames (>50 ms) in a few situations."""
import os,sys,json
from playwright.sync_api import sync_playwright
here=os.path.dirname(os.path.abspath(__file__));RATE=float(sys.argv[1]) if len(sys.argv)>1 else 4
with sync_playwright() as p:
    b=p.chromium.launch();ctx=b.new_context(viewport={'width':390,'height':844},device_scale_factor=3,is_mobile=True,has_touch=True)
    pg=ctx.new_page();cdp=ctx.new_cdp_session(pg);errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
    pg.goto('file://'+os.path.abspath(os.path.join(here,'../dev/index.html')));pg.wait_for_timeout(800)
    def clear():
        for _ in range(15):
            hit=False
            for sel in ['#cut button:has-text("Skip")','#cut button','#modal button']:
                L=pg.locator(sel)
                if L.count() and L.first.is_visible():
                    try:L.first.click(timeout=800);hit=True;pg.wait_for_timeout(120);break
                    except Exception:pass
            if not hit:return
    pg.keyboard.press('Enter');pg.wait_for_timeout(300);clear()
    pg.evaluate("""()=>{window.__lt=[];new PerformanceObserver(l=>{for(const e of l.getEntries())window.__lt.push(e.duration)}).observe({type:'longtask',buffered:false})}""")
    cdp.send('Performance.enable');cdp.send('Emulation.setCPUThrottlingRate',{'rate':RATE})
    def M():return {m['name']:m['value'] for m in cdp.send('Performance.getMetrics')['metrics']}
    def measure(name,secs,act=None):
        clear();pg.evaluate("()=>{window.__lt=[]}");a=M()
        if act:act()
        pg.wait_for_timeout(int(secs*1000));z=M();lt=pg.evaluate("()=>window.__lt")
        d=lambda k:(z[k]-a[k])/secs*1000
        print(f"{name:28s} script {d('ScriptDuration'):6.0f} ms/s  style {d('RecalcStyleDuration'):5.0f}  layout {d('LayoutDuration'):5.0f}  long frames {len(lt):3d} (worst {max(lt) if lt else 0:.0f} ms)",flush=True)
    def tab(v):pg.locator(f'#nav [data-a="tab"][data-v="{v}"]').click();clear()
    measure('home idle',4)
    t=lambda:(tab('adventure'),pg.locator('#main [data-a="enter"]').first.click())
    measure('adventure: switch + fight',2,t)
    measure('adventure: fighting',8)
    measure('talents tab: open',2,lambda:tab('talents'))
    measure('talents tab: idle (fighting)',5)
    def pan():
        sv=pg.locator('#main svg').first;bb=sv.bounding_box()
        if bb:
            pg.mouse.move(bb['x']+150,bb['y']+150);pg.mouse.down()
            for i in range(20):pg.mouse.move(bb['x']+150+i*5,bb['y']+150+i*3)
            pg.mouse.up()
    measure('talents tab: pan',3,pan)
    measure('hero tab: open',2,lambda:tab('hero'))
    measure('hero tab: idle (fighting)',5)
    measure('logbook: open',2,lambda:tab('log'))
    measure('wiki: open',2,lambda:tab('wiki'))
    print('errors',errs[:3]);b.close()
