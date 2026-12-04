"""Where the time goes while fighting on a slowed-down phone screen: browser trace grouped by event (paint, layout, style, script, raster)."""
import sys,os,json,collections;sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from pw import start,fight
from playwright.sync_api import sync_playwright
here=os.path.dirname(os.path.abspath(__file__));tab=sys.argv[1] if len(sys.argv)>1 else 'adventure';js=sys.argv[2] if len(sys.argv)>2 else ''
with sync_playwright() as p:
    b=p.chromium.launch();ctx=b.new_context(viewport={'width':390,'height':844},is_mobile=True,has_touch=True,device_scale_factor=3);pg=ctx.new_page();cdp=ctx.new_cdp_session(pg)
    start(pg,'file://'+os.path.abspath(os.path.join(here,'../dev/index.html')));fight(pg)
    if tab!='adventure':pg.locator(f'#nav [data-a="tab"][data-v="{tab}"]').click();pg.wait_for_timeout(800)
    if js:pg.evaluate(js)
    cdp.send('Emulation.setCPUThrottlingRate',{'rate':4})
    ev=[];cdp.on('Tracing.dataCollected',lambda d:ev.extend(d['value']));done=[]
    cdp.on('Tracing.tracingComplete',lambda d:done.append(1))
    cdp.send('Tracing.start',{'categories':'devtools.timeline,disabled-by-default-devtools.timeline','transferMode':'ReportEvents'})
    pg.wait_for_timeout(6000);cdp.send('Tracing.end')
    while not done:pg.wait_for_timeout(100)
    c=collections.Counter()
    for e in ev:
        if e.get('ph')=='X' and 'dur' in e:c[e['name']]+=e['dur']/1000
    for k,v in c.most_common(18):print(f"{v/6:7.1f} ms/s  {k}")
    b.close()
