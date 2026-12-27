"""Click through the test build (dev/index.html, level 200): every tab, wiki pages, talent web and class view. Reports page errors and exits 1 if there are any."""
import os,sys
from playwright.sync_api import sync_playwright,Locator
# the page joins numbers and units with no-break characters (typo() in 01-util.ts); the checks below compare with plain spaces
_it,_ih=Locator.inner_text,Locator.inner_html
_plain=lambda t:t.replace('\u00a0',' ').replace('&nbsp;',' ').replace('\u2060','')
Locator.inner_text=lambda self,**k:_plain(_it(self,**k))
Locator.inner_html=lambda self,**k:_plain(_ih(self,**k))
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
        for sub in pg.locator('#main [data-a="wtab"], #main [data-a="ttab"], #main [data-a="atab"]').all()[:16]:
            try:clear();sub.click(timeout=500);pg.wait_for_timeout(120)
            except Exception:pass
    # R1: a real 0.131 save after Big Gaz on line 5: the Hafenost map, the bus back to the city and the Gate 3 area must render without errors
    import json
    sv=json.load(open(os.path.join(here,'node/saves/0131-l215.json')));sv.setdefault('flags',{})['boss_busstop']=1;sv['region']='hafenost';sv['zone']='hafenost';sv['intro']=False;sv.setdefault('ak',{})['h_gate']=120  # F1: Gate 3 cleared, both faction areas open
    sv['fac']='union';sv['coins']=max(sv.get('coins',0),50000)  # F1 part 6: joined the union, coins for the trader
    sv['jc']={'lv':12,'xp':0,'t':0,'on':0};sv['gems']=(sv.get('gems') or [])+[{'uid':99001,'g':'catseye','t':1}];sv['grit']=max(sv.get('grit',0),50)  # jewelcraft part 2: cut by hand opens at 10
    sv['scav']=dict(sv.get('scav') or {},lv=50,xp=0);sv.setdefault('ak',{})['t_tip2']=150;sv.setdefault('mats',{}).update(wire=40,screws=40,glass=80)  # step 6: scavenging 50 opens the trade tool slot
    url=pg.url;pg.close();pg=b.new_page(viewport={'width':1280,'height':900});pg.on('pageerror',lambda e:errs.append(str(e)))
    pg.add_init_script("localStorage.setItem('nieselburg-dev2',"+json.dumps(json.dumps(sv))+")")
    pg.goto(url);pg.wait_for_timeout(600);pg.keyboard.press('Enter');pg.wait_for_timeout(1000);clear()
    for k in range(4):  # windows (away report, story, hints) can still pop up a moment after loading: clear them and try again
        try:pg.locator('#nav [data-a="tab"][data-v="adventure"]').click(timeout=1500);break
        except Exception:
            if k==3:raise
            pg.wait_for_timeout(400);clear()
    pg.wait_for_timeout(300);clear()
    z=pg.locator('[data-a="zone"][data-v="hafenost"]')
    if not z.count():errs.append('no Hafenost map button after picking line 5')
    else:
        z.first.click(timeout=2000);pg.wait_for_timeout(300);clear()
        g=pg.locator('svg.map [data-a="area"][data-v="h_gate"]')
        if not g.count():errs.append('Gate 3 Bus Loop missing on the Hafenost map')
        else:g.first.click(timeout=2000);pg.wait_for_timeout(300);clear()
        for fa in('h_canteen','h_office','h_picket','h_coldstore','h_quay','h_sort','h_ship','h_depot','h_club','h_cloud','h_unionhall','h_darkstore'):
            n=pg.locator(f'svg.map [data-a="area"][data-v="{fa}"]')
            if not n.count():errs.append(f'faction area {fa} missing on the Hafenost map')
            else:n.first.click(timeout=2000);pg.wait_for_timeout(250);clear()
        t=pg.locator('svg.map [data-a="area"][data-v="ftrade"]')  # F1 part 6: the union workshop: buy one kit step and one gadget
        if not t.count():errs.append('faction trader missing on the Hafenost map')
        else:
            t.first.click(timeout=2000);pg.wait_for_timeout(300);clear()
            pg.locator('#main [data-a="fkit"]').first.click(timeout=2000);pg.wait_for_timeout(300);clear()
            pg.locator('#main [data-a="xbuy"][data-v="cones"]').first.click(timeout=2000);pg.wait_for_timeout(300);clear()
            txt=pg.locator('#main').inner_text()
            if 'Workshop tools 1 / 5' not in txt:errs.append('kit step not bought at the union workshop')
            if '1 / 5 at home' not in txt:errs.append('traffic cones not bought at the union workshop')
        if os.environ.get('UI_SHOT'):pg.screenshot(path=os.environ['UI_SHOT'])
        pg.locator('svg.map [data-a="zone"][data-v="city"]').first.click(timeout=2000);pg.wait_for_timeout(300);clear()
        if 'portfolio in Hafenost' not in pg.locator('#main').inner_text():errs.append('Mrs Birzer’s portfolio missing on the city map')  # story of the choice
        # J1: after Big Gaz the Jeweller has moved into the empty shop on the street: her counter must render with both services
        pg.locator('[data-a="zone"][data-v="street"]').first.click(timeout=2000);pg.wait_for_timeout(300);clear()
        j=pg.locator('svg.map [data-a="area"][data-v="jeweller"]')
        if not j.count():errs.append('Jeweller missing on the street map after Big Gaz')
        else:
            for k in range(3):
                try:j.first.click(timeout=1500);break
                except Exception:pg.wait_for_timeout(400);clear()
            pg.wait_for_timeout(300);clear();txt=pg.locator('#main').inner_text()
            for want in('Krystal Clear Jewellers','Reroll affixes','Take gems out'):
                if want not in txt:errs.append(f'Jeweller counter lacks “{want}”')
            # N7: the upgrade tab lists worn gear, shows the price of the next step and upgrades it to +1
            pg.locator('#main [data-a="subtab"][data-v="jtab:upgrade"]').first.click(timeout=2000);pg.wait_for_timeout(300);clear()
            if 'Upgrade gear' not in pg.locator('#main').inner_text():errs.append('Jeweller upgrade tab missing')
            else:
                pg.locator('#main [data-a="upsel"]').first.click(timeout=2000);pg.wait_for_timeout(300);clear();txt=pg.locator('#main').inner_text()
                if 'Price:' not in txt or 'At +1:' not in txt:errs.append('upgrade price or new values not shown')
                ub=pg.locator('#main [data-a="upgr"]').first
                if ub.is_enabled():
                    ub.click(timeout=2000);pg.wait_for_timeout(300);clear()
                    if not pg.locator('#main .upT').count():errs.append('upgraded item shows no +1 tag')
                if os.environ.get('UI_SHOT_UP'):pg.screenshot(path=os.environ['UI_SHOT_UP'],full_page=True)
            # J1 part 2: her gem bench and her next level-up order
            for tab,wants in(('bench',('Jewelcraft level','Polishing wheel','Upgrade','Cut a new gem','Crack for grit','What Krystal can do')),('job',('Level 2: what Krystal needs','Find 4 gems in the city'))):
                pg.locator(f'#main [data-a="subtab"][data-v="jtab:{tab}"]').first.click(timeout=2000);pg.wait_for_timeout(300);clear();txt=pg.locator('#main').inner_text()
                for want in wants:
                    if want not in txt:errs.append(f'Jeweller {tab} tab lacks “{want}”')
                if tab=='bench':  # jewelcraft level: the polishing wheel switches on
                    pg.locator('#main [data-a="jcwheel"]').first.click(timeout=2000);pg.wait_for_timeout(300);clear()
                    if 'Stop the wheel' not in pg.locator('#main').inner_text():errs.append('polishing wheel did not start')
                    # jewelcraft part 2: cut a gem by hand: the bar runs, stopping it ends the cut
                    pg.locator('#main [data-a="jchand"]').first.click(timeout=2000);pg.wait_for_timeout(300);clear()
                    if not pg.locator('#main .jcbar .jcm').count():errs.append('cut by hand: no bar')
                    if os.environ.get('UI_SHOT_JC'):pg.locator('#main .jcbar').first.scroll_into_view_if_needed();pg.screenshot(path=os.environ['UI_SHOT_JC'])
                    pg.locator('#main [data-a="jcstop"]').first.click(timeout=2000);pg.wait_for_timeout(300);clear()
                    if 'of 1 cuts in the green' not in pg.locator('#main').inner_text():errs.append('cut by hand: no result after the stop')
                if tab=='bench' and os.environ.get('UI_SHOT_J'):pg.screenshot(path=os.environ['UI_SHOT_J'])
    # step 7 part 1: scavenging 50 opens the trade grounds map; The Tip is open and fights, a sign of a later ground shows its card
    for k in range(3):
        try:pg.locator('#nav [data-a="tab"][data-v="adventure"]').click(timeout=1500);break
        except Exception:pg.wait_for_timeout(400);clear()
    pg.wait_for_timeout(300);clear()
    tz=pg.locator('[data-a="zone"][data-v="trades"]')
    if not tz.count():errs.append('no Trade grounds map button at scavenging 50')
    else:
        tz.first.click(timeout=2000);pg.wait_for_timeout(300);clear()
        tp=pg.locator('svg.map [data-a="area"][data-v="t_tip1"]')
        if not tp.count():errs.append('The Tip missing on the trade grounds map')
        else:
            tp.first.click(timeout=2000);pg.wait_for_timeout(300);clear()
            pg.locator('#main [data-a="enter"][data-v="t_tip1"]').first.click(timeout=2000);pg.wait_for_timeout(600);clear()
            if 'Fridge Mimic' not in pg.locator('#main').inner_text():errs.append('The Tip: Fridge Mimic not listed')
            if os.environ.get('UI_SHOT_TRADES'):pg.screenshot(path=os.environ['UI_SHOT_TRADES'])
        # step 7 stage 2: The Sorting Line stands behind The Tip (scavenging 50 here, The Tip not cleared, so it is locked and names both gates)
        sl=pg.locator('svg.map [data-a="area"][data-v="t_tip2"]')
        if not sl.count():errs.append('The Sorting Line missing on the trade grounds map')
        else:
            sl.first.click(timeout=2000);pg.wait_for_timeout(300);clear()
            tx=pg.locator('#main').inner_text()
            if 'Scavenging level 60' not in tx or 'Defeat 120 foes in The Tip' not in tx:errs.append('The Sorting Line: locked text missing')
            if os.environ.get('UI_SHOT_TRADES2'):pg.screenshot(path=os.environ['UI_SHOT_TRADES2'])
        # step 7 stage 2 part 2: The Canal stands behind The Depths (fishing is low here, so it is locked and names both gates)
        cn=pg.locator('svg.map [data-a="area"][data-v="t_depths2"]')
        if not cn.count():errs.append('The Canal missing on the trade grounds map')
        else:
            cn.first.click(timeout=2000);pg.wait_for_timeout(300);clear()
            tx=pg.locator('#main').inner_text()
            if 'Fishing level 60' not in tx or 'The Old Well' not in tx:errs.append('The Canal: locked text missing')
        # step 7 stage 2 part 3: The Cold Store stands behind Back of House (cooking is low here, so it is locked and names both gates)
        cs=pg.locator('svg.map [data-a="area"][data-v="t_back2"]')
        if not cs.count():errs.append('The Cold Store missing on the trade grounds map')
        else:
            cs.first.click(timeout=2000);pg.wait_for_timeout(300);clear()
            tx=pg.locator('#main').inner_text()
            if 'Cooking level 60' not in tx or 'The Stockroom' not in tx:errs.append('The Cold Store: locked text missing')
            if os.environ.get('UI_SHOT_TRADES3'):pg.screenshot(path=os.environ['UI_SHOT_TRADES3'])
        # step 7 stage 2 part 4: The Worm Tunnels stand behind The Compost Heap (gardening is low here, so they are locked and name both gates)
        wt=pg.locator('svg.map [data-a="area"][data-v="t_heap2"]')
        if not wt.count():errs.append('The Worm Tunnels missing on the trade grounds map')
        else:
            wt.first.click(timeout=2000);pg.wait_for_timeout(300);clear()
            tx=pg.locator('#main').inner_text()
            if 'Gardening level 60' not in tx or 'The Edge of the Heap' not in tx:errs.append('The Worm Tunnels: locked text missing')
            if os.environ.get('UI_SHOT_TRADES4'):pg.screenshot(path=os.environ['UI_SHOT_TRADES4'])
        # step 7 stage 2 part 5: The Lobby stands behind The Vault (jewelcraft is low here, so it is locked and names both gates)
        bh=pg.locator('svg.map [data-a="area"][data-v="t_vault2"]')
        if not bh.count():errs.append('The Lobby missing on the trade grounds map')
        else:
            bh.first.click(timeout=2000);pg.wait_for_timeout(300);clear()
            tx=pg.locator('#main').inner_text()
            if 'Jewelcraft level 60' not in tx or 'The Back Yard' not in tx:errs.append('The Lobby: locked text missing')
            if os.environ.get('UI_SHOT_TRADES5'):pg.screenshot(path=os.environ['UI_SHOT_TRADES5'])
        # step 7 part 5: all five grounds are built, so no sign is left; The Vault stands on the map as an area (jewelcraft is low here, so it is locked and says why)
        if pg.locator('svg.map [data-a="tsign"]').count():errs.append('a trade ground is still drawn as a sign')
        vt=pg.locator('svg.map [data-a="area"][data-v="t_vault1"]')
        if not vt.count():errs.append('The Vault missing on the trade grounds map')
        else:
            vt.first.click(timeout=2000);pg.wait_for_timeout(300);clear()
            if 'Jewelcraft level 50' not in pg.locator('#main').inner_text():errs.append('The Vault: locked text missing')
        # step 7 part 2: The Depths stands on the map as an area (fishing is only 1 here, so it is locked and says why)
        dp=pg.locator('svg.map [data-a="area"][data-v="t_depths1"]')
        if not dp.count():errs.append('The Depths missing on the trade grounds map')
        else:
            dp.first.click(timeout=2000);pg.wait_for_timeout(300);clear()
            if 'Fishing level 50' not in pg.locator('#main').inner_text():errs.append('The Depths: locked text missing')
        # step 7 part 3: Back of House stands on the map as an area (cooking is low here, so it is locked and says why)
        bh=pg.locator('svg.map [data-a="area"][data-v="t_back1"]')
        if not bh.count():errs.append('Back of House missing on the trade grounds map')
        else:
            bh.first.click(timeout=2000);pg.wait_for_timeout(300);clear()
            if 'Cooking level 50' not in pg.locator('#main').inner_text():errs.append('Back of House: locked text missing')
        # step 7 part 4: The Compost Heap stands on the map as an area (gardening is low here, so it is locked and says why)
        ch=pg.locator('svg.map [data-a="area"][data-v="t_heap1"]')
        if not ch.count():errs.append('Compost Heap missing on the trade grounds map')
        else:
            ch.first.click(timeout=2000);pg.wait_for_timeout(300);clear()
            if 'Gardening level 50' not in pg.locator('#main').inner_text():errs.append('Compost Heap: locked text missing')
        # Lutz 20.12.2026: the far grounds button stays hidden until a trade reaches 75 (a cleared stage-2 ground alone is not enough)
        if pg.locator('[data-a="zone"][data-v="tfar"]').count():errs.append('Far grounds map button shown below trade level 75')
        # reload with scavenging 75 but The Sorting Line not cleared: the button appears, The Summit is locked and names the missing stage-2 ground
        sv['scav']=dict(sv['scav'],lv=75);sv['ak']=dict(sv['ak'],t_tip2=0);sv['zone']='trades'
        pg.close();pg=b.new_page(viewport={'width':1280,'height':900});pg.on('pageerror',lambda e:errs.append(str(e)))
        pg.add_init_script("localStorage.setItem('nieselburg-dev2',"+json.dumps(json.dumps(sv))+")")
        pg.goto(url);pg.wait_for_timeout(600);pg.keyboard.press('Enter');pg.wait_for_timeout(1000);clear()
        for k in range(4):
            try:pg.locator('#nav [data-a="tab"][data-v="adventure"]').click(timeout=1500);break
            except Exception:
                if k==3:raise
                pg.wait_for_timeout(400);clear()
        pg.wait_for_timeout(300);clear()
        fz=pg.locator('[data-a="zone"][data-v="tfar"]')
        if not fz.count():errs.append('no Far grounds map button at trade level 75')
        else:
            fz.first.click(timeout=2000);pg.wait_for_timeout(300);clear()
            sm=pg.locator('svg.map [data-a="area"][data-v="t_tip3"]')
            if not sm.count():errs.append('The Summit missing on the far grounds map')
            else:
                sm.first.click(timeout=2000);pg.wait_for_timeout(300);clear()
                if 'The Sorting Line' not in pg.locator('#main').inner_text():errs.append('The Summit: locked text missing')
                if os.environ.get('UI_SHOT_FAR'):pg.screenshot(path=os.environ['UI_SHOT_FAR'])
            hb=pg.locator('svg.map [data-a="area"][data-v="t_depths3"]')  # stage 3 part 2: The Harbour Basin, locked (fishing below 75)
            if not hb.count():errs.append('The Harbour Basin missing on the far grounds map')
            else:
                hb.first.click(timeout=2000);pg.wait_for_timeout(300);clear()
                if 'Fishing level 75' not in pg.locator('#main').inner_text():errs.append('The Harbour Basin: locked text missing')
            bk=pg.locator('svg.map [data-a="area"][data-v="t_back3"]')  # stage 3 part 3: The Big Kitchen, locked (cooking below 75)
            if not bk.count():errs.append('The Big Kitchen missing on the far grounds map')
            else:
                bk.first.click(timeout=2000);pg.wait_for_timeout(300);clear()
                if 'Cooking level 75' not in pg.locator('#main').inner_text():errs.append('The Big Kitchen: locked text missing')
            rp=pg.locator('svg.map [data-a="area"][data-v="t_heap3"]')  # stage 3 part 4: The Rotting Pit, locked (gardening below 75)
            if not rp.count():errs.append('The Rotting Pit missing on the far grounds map')
            else:
                rp.first.click(timeout=2000);pg.wait_for_timeout(300);clear()
                if 'Gardening level 75' not in pg.locator('#main').inner_text():errs.append('The Rotting Pit: locked text missing')
            sr=pg.locator('svg.map [data-a="area"][data-v="t_vault3"]')  # stage 3 part 5: The Strongroom, locked (jewelcraft below 75)
            if not sr.count():errs.append('The Strongroom missing on the far grounds map')
            else:
                sr.first.click(timeout=2000);pg.wait_for_timeout(300);clear()
                if 'Jewelcraft level 75' not in pg.locator('#main').inner_text():errs.append('The Strongroom: locked text missing')
            if pg.locator('svg.map [data-a="tsign"]').count()!=0:errs.append('far grounds: all five grounds are built, no sign expected')
            pg.locator('svg.map [data-a="zone"][data-v="trades"]').first.click(timeout=2000);pg.wait_for_timeout(300);clear()
            if not pg.locator('svg.map [data-a="area"][data-v="t_tip1"]').count():errs.append('far grounds: way back to the trade grounds broken')
    # step 6: trade tools. Make the Litter Picker Charm on the Home tab; it is worn at once and shows under Equipment on the Hero tab
    for k in range(3):
        try:pg.locator('#nav [data-a="tab"][data-v="home"]').click(timeout=1500);break
        except Exception:pg.wait_for_timeout(400);clear()
    pg.wait_for_timeout(300);clear()
    m=pg.locator('#main [data-a="toolmake"][data-v="scav"]')
    if not m.count():errs.append('trade tools: no make button for the Litter Picker Charm')
    else:
        m.first.click(timeout=2000);pg.wait_for_timeout(300);clear()
        if os.environ.get('UI_SHOT_TOOL'):pg.locator('#main [data-a="toolwear"], #main .slot:has-text("Litter Picker Charm")').first.scroll_into_view_if_needed();pg.screenshot(path=os.environ['UI_SHOT_TOOL'])
        pg.locator('#nav [data-a="tab"][data-v="hero"]').click(timeout=2000);pg.wait_for_timeout(300);clear()
        txt=pg.locator('#main').inner_text()
        if 'Trade tool' not in txt or 'Litter Picker Charm' not in txt:errs.append('trade tools: worn tool missing under Equipment')
    # W2: the local paper. A lodger who moved in while you were away makes the Gazette headline; the block map shows him at his window
    import time
    sv=json.load(open(os.path.join(here,'node/saves/0131-l215.json')));sv['intro']=False;sv['zone']='block'
    sv['lodg']={'pick':{'block':'guenther'},'offer':{}};sv['coins']=max(sv.get('coins',0),5000)  # H1: coins to build in the flat
    sv['paper']={'done':['bunker','toilet','roof','busstop']};sv['t']=int(time.time()*1000)-3600*1000
    pg.close();pg=b.new_page(viewport={'width':1280,'height':900});pg.on('pageerror',lambda e:errs.append(str(e)))
    pg.add_init_script("localStorage.setItem('nieselburg-dev2',"+json.dumps(json.dumps(sv))+")")
    pg.goto(url);pg.wait_for_timeout(600);pg.keyboard.press('Enter');gz=''
    for k in range(20):
        g=pg.locator('#modal .gazette')
        if g.count():gz=g.inner_text();break
        L=pg.locator('#cut button:has-text("Skip"), #cut button, #modal button')
        if L.count() and L.first.is_visible():
            try:L.first.click(timeout=800)
            except Exception:pass
        pg.wait_for_timeout(250)
    if 'New tenant on the ground floor: Günther' not in gz:errs.append('lodger article missing from the morning Gazette')
    clear()
    for k in range(4):
        try:pg.locator('#nav [data-a="tab"][data-v="home"]').click(timeout=1500);break
        except Exception:pg.wait_for_timeout(400);clear()
    pg.wait_for_timeout(300);clear()
    if 'On the fridge' not in pg.locator('#main').inner_text():errs.append('Gazette cutting missing on the Home tab')
    # H1: do up the flat: pick the gym for the box room, build it, then ask to tear it out
    try:
        pg.locator('#main [data-a="flsel"][data-v="box:gym"]').first.click(timeout=2000);pg.wait_for_timeout(200);clear()
        pg.locator('#main [data-a="flbuild"][data-v="box:gym"]').first.click(timeout=2000);pg.wait_for_timeout(300);clear()
        pg.locator('#main [data-a="flask"][data-v="box"]').first.click(timeout=2000);pg.wait_for_timeout(200);clear()
        txt=pg.locator('#main').inner_text()
        if 'Fitness Corner' not in txt or 'step 1 / 5' not in txt:errs.append('flat: gym not built in the box room')
        if 'Tear it out?' not in txt:errs.append('flat: tear-out question missing')
    except Exception as e:errs.append('flat: '+str(e)[:120])
    pg.locator('#nav [data-a="tab"][data-v="adventure"]').click(timeout=2000);pg.wait_for_timeout(300);clear()
    zb=pg.locator('[data-a="zone"][data-v="block"]')
    if zb.count():zb.first.click(timeout=2000);pg.wait_for_timeout(300);clear()
    mp=pg.locator('#main svg.map').first.inner_html() if pg.locator('#main svg.map').count() else ''
    if 'Günther' not in mp or 'SOLD' not in mp:errs.append('block map lacks the lodger window or the SOLD board')
    # M3: bingo at Sunny Days (the save is past Chair Eileen): node on the street map, a game starts and the card fills in
    try:
        pg.locator('[data-a="zone"][data-v="street"]').first.click(timeout=2000);pg.wait_for_timeout(300);clear()
        pg.locator('svg.map [data-a="area"][data-v="bingo"]').first.click(timeout=2000);pg.wait_for_timeout(300);clear()
        pg.locator('#main [data-a="bingostart"]').first.click(timeout=2000);pg.wait_for_timeout(1800);clear()
        if pg.locator('#main .bcard .bcell').count()!=9:errs.append('bingo: no 3x3 card after taking a seat')
        if 'Call ' not in pg.locator('#main').inner_text():errs.append('bingo: no call shown')
    except Exception as e:errs.append('bingo: '+str(e)[:120])
    # P1 part 2: rummage by hand on the Home tab: start a bin, use all five grabs, the result shows
    try:
        pg.locator('#nav [data-a="tab"][data-v="home"]').click(timeout=2000);pg.wait_for_timeout(300);clear()
        pg.locator('#main [data-a="scavhand"]').first.click(timeout=2000);pg.wait_for_timeout(200);clear()
        if pg.locator('#main .sgrid .scell').count()!=16:errs.append('rummage: no 4x4 grid')
        for _ in range(5):
            pg.locator('#main [data-a="scavgrab"]').first.click(timeout=2000);pg.wait_for_timeout(120);clear()
        if 'Last bin:' not in pg.locator('#main').inner_text():errs.append('rummage: no result after five grabs')
        if os.environ.get('SHOT'):pg.locator('#main .sgrid').first.scroll_into_view_if_needed();pg.screenshot(path=os.environ['SHOT'])
    except Exception as e:errs.append('rummage: '+str(e)[:120])
    # P1 part 3: the bin-duty notebook sits on the bin-duty card; learn the first page if there is a point
    try:
        if 'Bin-duty notebook' not in pg.locator('#main').inner_text():errs.append('notebook: card missing')
        free=pg.locator('#main [data-a="stlearn"][data-v="q1"]:not([disabled])')
        if free.count():
            free.first.click(timeout=2000);pg.wait_for_timeout(200);clear()
            if '✓ Bin Gloves' not in pg.locator('#main').inner_text():errs.append('notebook: Bin Gloves not learnt')
    except Exception as e:errs.append('notebook: '+str(e)[:120])
    pg.wait_for_timeout(2000)
    # R2 part 3: Stadtalt after both faction first areas: the Stone Bridge and the Old Market Hall are on the map and their stages render
    sv=json.load(open(os.path.join(here,'node/saves/0131-l215.json')));sv.setdefault('flags',{})['boss_busstop']=1;sv['region']='stadtalt';sv['zone']='stadtalt';sv['intro']=False
    sv.setdefault('ak',{}).update(s_dom=120,s_museum=130,s_keybox=130,s_bridge=140,s_markthall=140,s_saltstore=150,s_tower=160,s_lodge=170);sv['csq']=[]  # R2 part 6: salt store cleared; part 8: tower cleared; part 9: lodge cleared
    sv['flags'].update(boss_s_bridge=1,chairwoman=1,boss_s_tower=1,inspector=1);sv['fac']='syndicate'  # R2 part 5: beat Adelheid, joined the Syndicate; part 8: beat the inspector
    pg.close();pg=b.new_page(viewport={'width':1280,'height':900});pg.on('pageerror',lambda e:errs.append(str(e)))
    pg.add_init_script("localStorage.setItem('nieselburg-dev2',"+json.dumps(json.dumps(sv))+")")
    pg.goto(url);pg.wait_for_timeout(600);pg.keyboard.press('Enter');pg.wait_for_timeout(800);clear()
    try:
        for k in range(4):  # windows can still pop up a moment after loading
            try:pg.locator('#nav [data-a="tab"][data-v="adventure"]').click(timeout=1500);break
            except Exception:
                if k==3:raise
                pg.wait_for_timeout(400);clear()
        pg.wait_for_timeout(300);clear()
        pg.locator('[data-a="zone"][data-v="stadtalt"]').first.click(timeout=2000);pg.wait_for_timeout(300);clear()
        for a in('s_dom','s_museum','s_keybox','s_bridge','s_markthall','s_saltstore','s_tower','s_lodge','s_crypt'):
            n=pg.locator(f'svg.map [data-a="area"][data-v="{a}"]')
            if not n.count():errs.append(f'Stadtalt area {a} missing on the map')
            else:n.first.click(timeout=2000);pg.wait_for_timeout(250);clear()
        if 'Tomb Lid' not in pg.locator('#main').inner_text():errs.append('Founder’s Crypt foes not listed')
        pg.locator('#main [data-a="subtab"][data-v="atab:boss"]').first.click(timeout=2000);pg.wait_for_timeout(250);clear()  # R2 part 10: the end boss waits in the crypt
        if 'Town Founder' not in pg.locator('#main').inner_text():errs.append('Founder’s Statue (R2 part 10) not shown in the crypt')
        pg.locator('#main [data-a="subtab"][data-v="atab:foes"]').first.click(timeout=2000);pg.wait_for_timeout(250);clear()
        pg.locator('svg.map [data-a="area"][data-v="s_lodge"]').first.click(timeout=2000);pg.wait_for_timeout(250);clear()
        if 'Scaffolding Up' not in pg.locator('#main').inner_text():errs.append('Masons’ Lodge foes not listed')
        pg.locator('svg.map [data-a="area"][data-v="s_tower"]').first.click(timeout=2000);pg.wait_for_timeout(250);clear()
        if 'Spiral Staircase' not in pg.locator('#main').inner_text():errs.append('Patrician Tower foes not listed')
        pg.locator('svg.map [data-a="area"][data-v="s_saltstore"]').first.click(timeout=2000);pg.wait_for_timeout(250);clear()
        if 'Salt Sack' not in pg.locator('#main').inner_text():errs.append('Old Salt Store foes not listed')
        pg.locator('svg.map [data-a="area"][data-v="s_markthall"]').first.click(timeout=2000);pg.wait_for_timeout(250);clear()
        if 'Pop-Up Stall' not in pg.locator('#main').inner_text():errs.append('Old Market Hall foes not listed')
        pg.locator('svg.map [data-a="area"][data-v="ftrade"]').first.dispatch_event('click');pg.wait_for_timeout(250);clear()  # R2 part 11: the Syndicate's trader and its gadgets
        t=pg.locator('#main').inner_text()
        if 'Key Box Supplier' not in t or 'Pre-Approved Planning Permit' not in t:errs.append('Key Box Supplier (R2 part 11) not shown')
    except Exception as e:errs.append('stadtalt: '+str(e)[:120])
    # R4 part 1: Berggalgen, the 6 stops at the campus hill; its map and area card show
    sh=json.load(open(os.path.join(here,'node/saves/0131-l215.json')));sh.setdefault('flags',{})['boss_busstop']=1;sh['region']='berggalgen';sh['zone']='berggalgen';sh['intro']=False;sh['csq']=[];sh.setdefault('ak',{}).update(b_campus=120,b_kitchen=130,b_lab=130)  # R4 parts 2 and 3: forecourt and both first faction areas cleared, the second ones open
    pg.close();pg=b.new_page(viewport={'width':1280,'height':900});pg.on('pageerror',lambda e:errs.append(str(e)))
    pg.add_init_script("localStorage.setItem('nieselburg-dev2',"+json.dumps(json.dumps(sh))+")")
    pg.goto(url);pg.wait_for_timeout(600);pg.keyboard.press('Enter');pg.wait_for_timeout(800);clear()
    try:
        for k in range(4):
            try:pg.locator('#nav [data-a="tab"][data-v="adventure"]').click(timeout=1500);break
            except Exception:
                if k==3:raise
                pg.wait_for_timeout(400);clear()
        pg.wait_for_timeout(300);clear()
        pg.locator('[data-a="zone"][data-v="city"]').first.dispatch_event('click');pg.wait_for_timeout(300);clear()
        if 'Still being built' in pg.locator('#main').inner_text():errs.append('Berggalgen: still marked as being built')  # R4 part 10: the end bosses are in
        pg.locator('[data-a="zone"][data-v="berggalgen"]').first.dispatch_event('click');pg.wait_for_timeout(300);clear()
        pg.locator('svg.map [data-a="area"][data-v="b_campus"]').first.click(timeout=2000);pg.wait_for_timeout(250);clear()
        if 'Exam Paper Swarm' not in pg.locator('#main').inner_text():errs.append('Campus Hill foes not listed')
        D=pg.locator('#main details.foef')  # the foe list starts folded; a click opens the numbers and they stay open when the panel is redrawn
        if not D.count() or pg.locator('#main details.foef[open]').count():errs.append('foe list does not start folded')
        else:
            D.first.locator('summary').click(timeout=2000);pg.wait_for_timeout(200)
            for v in('mastery','foes'):pg.locator(f'#main [data-a="subtab"][data-v="atab:{v}"]').first.click(timeout=2000);pg.wait_for_timeout(250);clear()
            if 'You hit' not in D.first.inner_text():errs.append('opened foe closes again on redraw')
        for v,foe in(('b_kitchen','Communal Yoghurt'),('b_lab','Lab Rat With a PhD'),('b_lecture','Folding Seat'),('b_glass','Cactus With Tenure')):  # R4 parts 2 and 3
            pg.locator('svg.map [data-a="area"][data-v="'+v+'"]').first.click(timeout=2000);pg.wait_for_timeout(250);clear()
            if foe not in pg.locator('#main').inner_text():errs.append(v+' foes not listed')
        for v,boss in(('b_lecture','Floor Speaker Malte'),('b_glass','Professor Edeltraud')):  # R4 part 4: the first minibosses
            pg.locator(f'svg.map [data-a="area"][data-v="{v}"]').first.click(timeout=2000);pg.wait_for_timeout(250);clear()
            pg.locator('#main [data-a="subtab"][data-v="atab:boss"]').first.click(timeout=2000);pg.wait_for_timeout(250);clear()
            if boss not in pg.locator('#main').inner_text():errs.append(f'{boss} not shown in {v}')
            pg.locator('#main [data-a="subtab"][data-v="atab:foes"]').first.click(timeout=2000);pg.wait_for_timeout(250);clear()
        # R4 parts 5, 6, 8 and 9: with either first miniboss beaten, the grounds of the beaten side are open and list their foes
        for done,fac,first,v,foe in(('b_lecture','labadmin',None,'b_hill','Hammock That Has'),('b_glass','collective',None,'b_clean','Clean-Room Suit'),('b_lecture','labadmin','b_hill','b_canteen','Tray Tower'),('b_glass','collective','b_clean','b_pit','Barrier Tape'),('b_lecture','labadmin','b_canteen','b_party','Bean Bag'),('b_glass','collective','b_pit','b_library','Rolling Shelf'),('b_lecture','labadmin','b_party','b_plenary','Ballot Box'),('b_glass','collective','b_library','b_grants','Filing Cabinet')):  # part 8: the third grounds, behind the second minibosses; part 9: the fourth ones behind them
            s5=json.loads(json.dumps(sh));s5['ak'].update(b_lecture=140,b_glass=140);s5['flags']['boss_'+done]=1;s5['fac']=fac
            if first:s5['ak'][first]=170;s5['flags']['boss_'+first]=1
            pg.close();pg=b.new_page(viewport={'width':1280,'height':900});pg.on('pageerror',lambda e:errs.append(str(e)))
            pg.add_init_script("localStorage.setItem('nieselburg-dev2',"+json.dumps(json.dumps(s5))+")")
            pg.goto(url);pg.wait_for_timeout(600);pg.keyboard.press('Enter');pg.wait_for_timeout(800);clear()
            for k in range(4):
                try:pg.locator('#nav [data-a="tab"][data-v="adventure"]').click(timeout=1500);break
                except Exception:
                    if k==3:raise
                    pg.wait_for_timeout(400);clear()
            pg.wait_for_timeout(300);clear()
            pg.locator(f'svg.map [data-a="area"][data-v="{v}"]').first.click(timeout=2000);pg.wait_for_timeout(250);clear()
            if foe not in pg.locator('#main').inner_text():errs.append(f'{v} foes not listed')
            boss={'b_canteen':'The Washing-Up Rota','b_pit':'Reviewer Number Two','b_plenary':'The Shared Fridge','b_grants':'The Grant That Applied for Itself'}.get(v)  # R4 parts 7 and 10: second minibosses and end bosses
            if boss:
                pg.locator('#main [data-a="subtab"][data-v="atab:boss"]').first.click(timeout=2000);pg.wait_for_timeout(250);clear()
                if boss not in pg.locator('#main').inner_text():errs.append(f'{boss} not shown in {v}')
            trader={'b_plenary':('Lab Stores','Speaking-Time Stopwatch'),'b_grants':('Swap Shelf','Clip-On Reading Lamp')}.get(v)  # R4 part 11: your side's trader and its gadgets
            if trader:
                pg.locator('svg.map [data-a="area"][data-v="ftrade"]').first.dispatch_event('click');pg.wait_for_timeout(250);clear()
                t=pg.locator('#main').inner_text()
                if trader[0] not in t or trader[1] not in t:errs.append(f'{trader[0]} (R4 part 11) not shown')
    except Exception as e:errs.append('berggalgen: '+str(e)[:120])
    # R5 part 1: Weinburging, the 11 turns round on the new estate; its map and area card show
    sh=json.load(open(os.path.join(here,'node/saves/0131-l215.json')));sh.setdefault('flags',{})['boss_busstop']=1;sh['region']='weinburging';sh['zone']='weinburging';sh['intro']=False;sh['csq']=[];sh.setdefault('ak',{}).update(w_turf=120,w_hedge=130,w_show=130)  # R5 parts 2 and 3: square and both first faction areas cleared, the second ones open
    pg.close();pg=b.new_page(viewport={'width':1280,'height':900});pg.on('pageerror',lambda e:errs.append(str(e)))
    pg.add_init_script("localStorage.setItem('nieselburg-dev2',"+json.dumps(json.dumps(sh))+")")
    pg.goto(url);pg.wait_for_timeout(600);pg.keyboard.press('Enter');pg.wait_for_timeout(800);clear()
    try:
        for k in range(4):
            try:pg.locator('#nav [data-a="tab"][data-v="adventure"]').click(timeout=1500);break
            except Exception:
                if k==3:raise
                pg.wait_for_timeout(400);clear()
        pg.wait_for_timeout(300);clear()
        pg.locator('[data-a="zone"][data-v="city"]').first.dispatch_event('click');pg.wait_for_timeout(300);clear()
        if 'Still being built' in pg.locator('#main').inner_text():errs.append('Weinburging: still marked as being built')  # R5 part 10: the end bosses are in
        pg.locator('[data-a="zone"][data-v="weinburging"]').first.dispatch_event('click');pg.wait_for_timeout(300);clear()
        pg.locator('svg.map [data-a="area"][data-v="w_turf"]').first.click(timeout=2000);pg.wait_for_timeout(250);clear()
        if 'Cargo Bike Phalanx' not in pg.locator('#main').inner_text():errs.append('Fresh Turf foes not listed')
        for v,foe in(('w_hedge','Ride-On Mower'),('w_show','Show Home Family'),('w_bins','Wheelie Bin'),('w_shell','Site Mixer')):  # R5 parts 2 and 3
            pg.locator('svg.map [data-a="area"][data-v="'+v+'"]').first.click(timeout=2000);pg.wait_for_timeout(250);clear()
            if foe not in pg.locator('#main').inner_text():errs.append(v+' foes not listed')
        for v,boss in(('w_bins','Hedge Warden Roswitha'),('w_shell','Sales Director Torsten')):  # R5 part 4: the first minibosses
            pg.locator(f'svg.map [data-a="area"][data-v="{v}"]').first.click(timeout=2000);pg.wait_for_timeout(250);clear()
            pg.locator('#main [data-a="subtab"][data-v="atab:boss"]').first.click(timeout=2000);pg.wait_for_timeout(250);clear()
            if boss not in pg.locator('#main').inner_text():errs.append(f'{boss} not shown in {v}')
            pg.locator('#main [data-a="subtab"][data-v="atab:foes"]').first.click(timeout=2000);pg.wait_for_timeout(250);clear()
        # R5 parts 5, 6, 8 and 9: with either first miniboss beaten, the grounds of the beaten side are open and list their foes
        for done,fac,first,v,foe in(('w_bins','developers',None,'w_play','Trampoline on Its Final Warning'),('w_shell','residents',None,'w_plots','Boundary Stone That Moves'),('w_bins','developers','w_play','w_room','Marble Cake Nobody'),('w_shell','residents','w_plots','w_sign','Small Print Running'),('w_bins','developers','w_room','w_watch','Garden Shed With a View'),('w_shell','residents','w_sign','w_roof','Roof Truss Delivered'),('w_bins','developers','w_watch','w_green','Sign That Forbids'),('w_shell','residents','w_roof','w_field','Hay Bale Sold')):
            s5=json.loads(json.dumps(sh));s5['ak'].update(w_bins=140,w_shell=140);s5['flags']['boss_'+done]=1;s5['fac']=fac
            if first:s5['ak'][first]=170;s5['flags']['boss_'+first]=1
            pg.close();pg=b.new_page(viewport={'width':1280,'height':900});pg.on('pageerror',lambda e:errs.append(str(e)))
            pg.add_init_script("localStorage.setItem('nieselburg-dev2',"+json.dumps(json.dumps(s5))+")")
            pg.goto(url);pg.wait_for_timeout(600);pg.keyboard.press('Enter');pg.wait_for_timeout(800);clear()
            for k in range(4):
                try:pg.locator('#nav [data-a="tab"][data-v="adventure"]').click(timeout=1500);break
                except Exception:
                    if k==3:raise
                    pg.wait_for_timeout(400);clear()
            pg.wait_for_timeout(300);clear()
            pg.locator(f'svg.map [data-a="area"][data-v="{v}"]').first.click(timeout=2000);pg.wait_for_timeout(250);clear()
            if foe not in pg.locator('#main').inner_text():errs.append(f'{v} foes not listed')
            boss={'w_room':'The Extraordinary General Meeting','w_sign':'The Thirty-Five-Year Repayment Plan','w_green':'The House Rules, Fourteenth Edition','w_field':'The Crane That Wants One More Floor'}.get(v)  # R5 parts 7 and 10: second minibosses and end bosses
            if boss:
                pg.locator('#main [data-a="subtab"][data-v="atab:boss"]').first.click(timeout=2000);pg.wait_for_timeout(250);clear()
                if boss not in pg.locator('#main').inner_text():errs.append(f'{boss} not shown in {v}')
            trader={'w_green':('Extras Desk','Bottle of Correction Fluid'),'w_field':('Garden Shed','String of Solar Lights')}.get(v)  # R5 part 11: your side's trader and its gadgets
            if trader:
                pg.locator('svg.map [data-a="area"][data-v="ftrade"]').first.dispatch_event('click');pg.wait_for_timeout(250);clear()
                t=pg.locator('#main').inner_text()
                if trader[0] not in t or trader[1] not in t:errs.append(f'{trader[0]} (R5 part 11) not shown')
    except Exception as e:errs.append('weinburging: '+str(e)[:120])
    # R3 part 1: Hofamstadt, the 12 stops at the swan meadow; its map and area card show
    sh=json.load(open(os.path.join(here,'node/saves/0131-l215.json')));sh.setdefault('flags',{})['boss_busstop']=1;sh['region']='hofamstadt';sh['zone']='hofamstadt';sh['intro']=False;sh['csq']=[];sh.setdefault('ak',{}).update(o_swan=120,o_beer=130,o_flat=130)  # R3 parts 2 and 3: meadow and both first faction areas cleared, the second ones open
    pg.close();pg=b.new_page(viewport={'width':1280,'height':900});pg.on('pageerror',lambda e:errs.append(str(e)))
    pg.add_init_script("localStorage.setItem('nieselburg-dev2',"+json.dumps(json.dumps(sh))+")")
    pg.goto(url);pg.wait_for_timeout(600);pg.keyboard.press('Enter');pg.wait_for_timeout(800);clear()
    try:
        for k in range(4):
            try:pg.locator('#nav [data-a="tab"][data-v="adventure"]').click(timeout=1500);break
            except Exception:
                if k==3:raise
                pg.wait_for_timeout(400);clear()
        pg.wait_for_timeout(300);clear()
        pg.locator('[data-a="zone"][data-v="city"]').first.dispatch_event('click');pg.wait_for_timeout(300);clear()
        if 'Still being built' in pg.locator('#main').inner_text():errs.append('Hofamstadt: still marked as being built')  # R3 part 10: the end bosses are in
        pg.locator('[data-a="zone"][data-v="hofamstadt"]').first.dispatch_event('click');pg.wait_for_timeout(300);clear()
        pg.locator('svg.map [data-a="area"][data-v="o_swan"]').first.click(timeout=2000);pg.wait_for_timeout(250);clear()
        if 'Swan With a Grudge' not in pg.locator('#main').inner_text():errs.append('Swan Meadow foes not listed')
        for v,foe in(('o_beer','Beer Mat With Your Tab'),('o_flat','Paint Chart in Forty Whites'),('o_street','Gumball Machine'),('o_phase','Video Doorbell')):  # R3 parts 2 and 3
            pg.locator(f'svg.map [data-a="area"][data-v="{v}"]').first.click(timeout=2000);pg.wait_for_timeout(250);clear()
            if foe not in pg.locator('#main').inner_text():errs.append(f'{v} foes not listed')
        for v,boss in(('o_street','Head Regular Xaver'),('o_phase','Loft Curator Clarissa')):  # R3 part 4: the first minibosses
            pg.locator(f'svg.map [data-a="area"][data-v="{v}"]').first.click(timeout=2000);pg.wait_for_timeout(250);clear()
            pg.locator('#main [data-a="subtab"][data-v="atab:boss"]').first.click(timeout=2000);pg.wait_for_timeout(250);clear()
            if boss not in pg.locator('#main').inner_text():errs.append(f'{boss} not shown in {v}')
            pg.locator('#main [data-a="subtab"][data-v="atab:foes"]').first.click(timeout=2000);pg.wait_for_timeout(250);clear()
        # R3 parts 5 and 6: with either first miniboss beaten, the grounds of the beaten side are open and list their foes
        for done,fac,first,v,foe in(('o_street','lofts',None,'o_boat','Outboard Motor'),('o_phase','regulars',None,'o_pool','Sun Lounger'),('o_street','lofts','o_boat','o_brew','Beer Barrel'),('o_phase','regulars','o_pool','o_lounge','White Noise Machine'),('o_street','lofts','o_brew','o_plots','Rain Barrel'),('o_phase','regulars','o_lounge','o_gallery','Kinetic Sculpture'),('o_street','lofts','o_plots','o_pump','Sandbag Nobody'),('o_phase','regulars','o_gallery','o_pent','Front Door That Holds')):  # part 8: the third grounds, behind the second minibosses; part 9: the fourth
            s5=json.loads(json.dumps(sh));s5['ak'].update(o_street=140,o_phase=140);s5['flags']['boss_'+done]=1;s5['fac']=fac
            if first:s5['ak'][first]=170;s5['flags']['boss_'+first]=1
            pg.close();pg=b.new_page(viewport={'width':1280,'height':900});pg.on('pageerror',lambda e:errs.append(str(e)))
            pg.add_init_script("localStorage.setItem('nieselburg-dev2',"+json.dumps(json.dumps(s5))+")")
            pg.goto(url);pg.wait_for_timeout(600);pg.keyboard.press('Enter');pg.wait_for_timeout(800);clear()
            for k in range(4):
                try:pg.locator('#nav [data-a="tab"][data-v="adventure"]').click(timeout=1500);break
                except Exception:
                    if k==3:raise
                    pg.wait_for_timeout(400);clear()
            pg.wait_for_timeout(300);clear()
            pg.locator(f'svg.map [data-a="area"][data-v="{v}"]').first.click(timeout=2000);pg.wait_for_timeout(250);clear()
            if foe not in pg.locator('#main').inner_text():errs.append(f'{v} foes not listed')
            boss={'o_brew':'The Last-Orders Bell','o_lounge':'The Noise Complaint','o_pump':'The High-Water Mark','o_pent':'The Show Home of the Future'}.get(v)  # R3 parts 7 and 10: second minibosses and end bosses
            if boss:
                pg.locator('#main [data-a="subtab"][data-v="atab:boss"]').first.click(timeout=2000);pg.wait_for_timeout(250);clear()
                if boss not in pg.locator('#main').inner_text():errs.append(f'{boss} not shown in {v}')
            trader={'o_pump':('Sample Room','Walk-In Shower Drain'),'o_pent':('Fishing Shed','Beer Garden Lantern')}.get(v)  # R3 part 11: your side's trader and its gadgets
            if trader:
                pg.locator('svg.map [data-a="area"][data-v="ftrade"]').first.dispatch_event('click');pg.wait_for_timeout(250);clear()
                t=pg.locator('#main').inner_text()
                if trader[0] not in t or trader[1] not in t:errs.append(f'{trader[0]} (R3 part 11) not shown')
    except Exception as e:errs.append('hofamstadt: '+str(e)[:120])
    # W1 for districts (R2 part 13): Stadtalt is finished, a flat is free there; pick a lodger, his window is on the district map
    sv['flags'].update(boss_s_crypt=1,founder=1,rclear_stadtalt=1);sv['ak']['s_crypt']=180;sv['lodg']={'pick':{'block':'uwe','square':'bodo','street':'gernot'},'offer':{'stadtalt':['traugott','rosi','ottilie']}}
    pg.close();pg=b.new_page(viewport={'width':1280,'height':900});pg.on('pageerror',lambda e:errs.append(str(e)))
    pg.add_init_script("localStorage.setItem('nieselburg-dev2',"+json.dumps(json.dumps(sv))+")")
    pg.goto(url);pg.wait_for_timeout(600);pg.keyboard.press('Enter');pg.wait_for_timeout(800);clear()
    try:
        for k in range(4):
            try:pg.locator('#nav [data-a="tab"][data-v="home"]').click(timeout=1500);break
            except Exception:
                if k==3:raise
                pg.wait_for_timeout(400);clear()
        pg.wait_for_timeout(300);clear()
        pg.locator('#main [data-a="lsel"][data-v="stadtalt:rosi"]').first.click(timeout=2000);pg.wait_for_timeout(200)
        pg.locator('#main [data-a="lodge"][data-v="stadtalt:rosi"]').first.click(timeout=2000);pg.wait_for_timeout(300);clear()
        t=pg.locator('#main').inner_text()
        if 'A flat is free' in t or 'Rosi Rollkoffer' not in t:errs.append('district lodger did not move in')
        pg.locator('#nav [data-a="tab"][data-v="adventure"]').click(timeout=2000);pg.wait_for_timeout(300);clear()
        pg.locator('[data-a="zone"][data-v="stadtalt"]').first.click(timeout=2000);pg.wait_for_timeout(300);clear()
        if 'Rosi' not in pg.locator('#main svg.map').first.inner_html():errs.append('Stadtalt map lacks the lodger window')
    except Exception as e:errs.append('district lodger: '+str(e)[:120])
    # the same for Hofamstadt (R3 part 13): the lodger lives by the old bridge
    sv['region']='hofamstadt';sv['flags'].update(boss_o_pump=1,highwater=1,rclear_hofamstadt=1);sv['ak']['o_pump']=180;sv['lodg']={'pick':{'block':'uwe','square':'bodo','street':'gernot','hofamstadt':'schorsch'},'offer':{}}
    pg.close();pg=b.new_page(viewport={'width':1280,'height':900});pg.on('pageerror',lambda e:errs.append(str(e)))
    pg.add_init_script("localStorage.setItem('nieselburg-dev2',"+json.dumps(json.dumps(sv))+")")
    pg.goto(url);pg.wait_for_timeout(600);pg.keyboard.press('Enter');pg.wait_for_timeout(800);clear()
    try:
        for k in range(4):
            try:pg.locator('#nav [data-a="tab"][data-v="adventure"]').click(timeout=1500);break
            except Exception:
                if k==3:raise
                pg.wait_for_timeout(400);clear()
        pg.wait_for_timeout(300);clear()
        pg.locator('[data-a="zone"][data-v="hofamstadt"]').first.click(timeout=2000);pg.wait_for_timeout(300);clear()
        if 'Schorsch' not in pg.locator('#main svg.map').first.inner_html():errs.append('Hofamstadt map lacks the lodger window')
    except Exception as e:errs.append('Hofamstadt lodger: '+str(e)[:120])
    # the same for Berggalgen (R4 part 13): the lodger lives in the student dorms
    sv['region']='berggalgen';sv['flags'].update(boss_b_plenary=1,sharedfridge=1,rclear_berggalgen=1);sv['ak']['b_plenary']=180;sv['lodg']={'pick':{'block':'uwe','square':'bodo','street':'gernot','berggalgen':'ludger'},'offer':{}}
    pg.close();pg=b.new_page(viewport={'width':1280,'height':900});pg.on('pageerror',lambda e:errs.append(str(e)))
    pg.add_init_script("localStorage.setItem('nieselburg-dev2',"+json.dumps(json.dumps(sv))+")")
    pg.goto(url);pg.wait_for_timeout(600);pg.keyboard.press('Enter');pg.wait_for_timeout(800);clear()
    try:
        for k in range(4):
            try:pg.locator('#nav [data-a="tab"][data-v="adventure"]').click(timeout=1500);break
            except Exception:
                if k==3:raise
                pg.wait_for_timeout(400);clear()
        pg.wait_for_timeout(300);clear()
        pg.locator('[data-a="zone"][data-v="berggalgen"]').first.click(timeout=2000);pg.wait_for_timeout(300);clear()
        if 'Ludger' not in pg.locator('#main svg.map').first.inner_html():errs.append('Berggalgen map lacks the lodger window')
    except Exception as e:errs.append('Berggalgen lodger: '+str(e)[:120])
    # the same for Weinburging (R5 part 13): the lodger lives in the old show home
    sv['region']='weinburging';sv['flags'].update(boss_w_green=1,houserules=1,rclear_weinburging=1);sv['ak']['w_green']=180;sv['lodg']={'pick':{'block':'uwe','square':'bodo','street':'gernot','weinburging':'carsten'},'offer':{}}
    pg.close();pg=b.new_page(viewport={'width':1280,'height':900});pg.on('pageerror',lambda e:errs.append(str(e)))
    pg.add_init_script("localStorage.setItem('nieselburg-dev2',"+json.dumps(json.dumps(sv))+")")
    pg.goto(url);pg.wait_for_timeout(600);pg.keyboard.press('Enter');pg.wait_for_timeout(800);clear()
    try:
        for k in range(4):
            try:pg.locator('#nav [data-a="tab"][data-v="adventure"]').click(timeout=1500);break
            except Exception:
                if k==3:raise
                pg.wait_for_timeout(400);clear()
        pg.wait_for_timeout(300);clear()
        pg.locator('[data-a="zone"][data-v="weinburging"]').first.click(timeout=2000);pg.wait_for_timeout(300);clear()
        if 'Carsten' not in pg.locator('#main svg.map').first.inner_html():errs.append('Weinburging map lacks the lodger window')
        if os.environ.get('UI_SHOT'):pg.locator('#main svg.map').first.screenshot(path=os.environ['UI_SHOT'])
    except Exception as e:errs.append('Weinburging lodger: '+str(e)[:120])
    # every shop on the block's ground floor: the block map draws all three signs and each counter opens (Glück's Grill once took the whole map down)
    for trio in(('zomaco','phone','laser'),('batrick','vend','second'),('spoke','display','copy'),('zomaco','phone','grill')):
        sv=json.load(open(os.path.join(here,'node/saves/0131-l215.json')));sv.setdefault('flags',{})['boss_busstop']=1;sv['region']='hafenost';sv['zone']='block';sv['intro']=False;sv['csq']=[]
        sv['ten']={'slots':list(trio),'t':{k:{'lv':8,'dl':{},'q0':0} for k in trio}}
        pg.close();pg=b.new_page(viewport={'width':1280,'height':900});pg.on('pageerror',lambda e:errs.append(str(e)))
        pg.add_init_script("localStorage.setItem('nieselburg-dev2',"+json.dumps(json.dumps(sv))+")")
        pg.goto(url);pg.wait_for_timeout(600);pg.keyboard.press('Enter');pg.wait_for_timeout(800);clear()
        try:
            for k in range(4):
                try:pg.locator('#nav [data-a="tab"][data-v="adventure"]').click(timeout=1500);break
                except Exception:
                    if k==3:raise
                    pg.wait_for_timeout(400);clear()
            pg.wait_for_timeout(300);clear()
            z=pg.locator('[data-a="zone"][data-v="block"]')
            if z.count():z.first.dispatch_event('click');pg.wait_for_timeout(300);clear()
            for i,k in enumerate(trio):
                n=pg.locator(f'svg.map [data-a="area"][data-v="unit{i}"]')
                if not n.count():errs.append(f'block map lacks the shop {k}');continue
                n.first.dispatch_event('click');pg.wait_for_timeout(250);clear()
                if 'level 8' not in pg.locator('#main').inner_text().lower():errs.append(f'counter of {k} did not open')
            if os.environ.get('UI_SHOT_SHOPS') and trio[2]=='grill':pg.screenshot(path=os.environ['UI_SHOT_SHOPS'])
        except Exception as e:errs.append('shops '+','.join(trio)+': '+str(e)[:120])
    # saves: a second tab puts the first one to sleep, and the first one can take the game back; a save that cannot be read is kept
    try:
        cx=b.new_context();t1=cx.new_page();t1.goto(url);t1.wait_for_timeout(400);t2=cx.new_page();t2.on('pageerror',lambda e:errs.append(str(e)));t2.goto(url);t2.wait_for_timeout(500)
        if t1.locator('#asleep').count()!=1 or t2.locator('#asleep').count():errs.append('two tabs: the older one should sleep, the newer one should not')
        t1.locator('#asleep button').click(timeout=2000);t1.wait_for_timeout(700)
        if t1.locator('#asleep').count() or t2.locator('#asleep').count()!=1:errs.append('two tabs: "Play here instead" does not take the game back')
        cx.close();cx=b.new_context();t1=cx.new_page();t1.on('pageerror',lambda e:errs.append(str(e)))
        t1.add_init_script("if(!localStorage.getItem('nieselburg-dev2-bad'))localStorage.setItem('nieselburg-dev2','{\"lvl\":139,broken')")
        t1.goto(url);t1.wait_for_timeout(500);t1.keyboard.press('Enter');t1.wait_for_timeout(900)
        if not t1.locator('#modal [data-a="baddl"]').count():errs.append('unreadable save: no message with the download')
        if t1.evaluate("localStorage.getItem('nieselburg-dev2-bad')")!='{"lvl":139,broken':errs.append('unreadable save was not kept')
        cx.close()
    except Exception as e:errs.append('saves: '+str(e)[:160])
    # keyboard: the focus survives a rebuild, map and talents can be used without a mouse, a window keeps the focus inside, the mouse changes nothing
    try:
        kx=b.new_context(viewport={'width':1280,'height':900});k=kx.new_page();k.on('pageerror',lambda e:errs.append(str(e)))
        ks=json.load(open(os.path.join(here,'node/saves/0131-l139.json')));ks['intro']=False;ks['tab']='adventure'
        k.add_init_script("localStorage.setItem('nieselburg-dev2',"+json.dumps(json.dumps(ks))+")")
        k.goto(url);k.wait_for_timeout(500);k.keyboard.press('Enter');k.wait_for_timeout(900)
        now=lambda:k.evaluate("(()=>{const e=document.activeElement;return e?[e.id||e.tagName,e.dataset.a||'',e.dataset.v||'']:['','','']})()")
        def shut():  # windows that pop up on their own: walk through them with the keyboard as well
            for _ in range(25):
                if not k.locator('#cut button,#modal button').count():return
                k.keyboard.press('Escape');k.wait_for_timeout(120)
                if k.locator('#cut button,#modal button').count():k.keyboard.press('Tab');k.keyboard.press('Enter');k.wait_for_timeout(120)
            errs.append('keyboard: a window could not be closed with the keys')
        def tab_to(want,most=150):
            for _ in range(most):
                if now()[1:]==want:return True
                k.keyboard.press('Tab')
            errs.append(f'keyboard: Tab never reaches {want}');return False
        shut();tab_to(['tab','adventure']);k.keyboard.press('Enter');k.wait_for_timeout(300);shut()
        if now()[1:]!=['tab','adventure']:errs.append(f'keyboard: focus lost after a tab change: {now()}')
        for _ in range(150):
            if now()[1]=='area':break
            k.keyboard.press('Tab')
        a0=now();k.keyboard.press('ArrowRight');a1=now()
        if a1==a0:k.keyboard.press('ArrowLeft');a1=now()
        if a0[1]!='area' or a1==a0:errs.append(f'keyboard: arrow keys do not walk over the map: {a0} {a1}')
        k.keyboard.press('Enter');k.wait_for_timeout(500);shut()
        if now()!=a1:errs.append(f'keyboard: focus lost after picking a place: {a1} {now()}')
        if not k.evaluate("document.activeElement.getAttribute('aria-label')"):errs.append('keyboard: a place on the map has no name')
        k.locator('#nav [data-a="tab"][data-v="talents"]').focus();k.keyboard.press('Enter');k.wait_for_timeout(500);shut()
        if tab_to(['sel',k.evaluate("document.querySelector('svg.tree g.node[tabindex=\"0\"]').dataset.v")]):
            t0=now()
            for d in ('ArrowRight','ArrowUp','ArrowLeft','ArrowDown'):
                k.keyboard.press(d);k.wait_for_timeout(250)
            if now()[1]!='sel' or not k.locator('.tinfo').count():errs.append(f'keyboard: arrow keys do not walk through the talents: {t0} {now()}')
        k.locator('[data-a="opts"]').first.focus();k.keyboard.press('Enter');k.wait_for_timeout(300)
        for _ in range(40):
            k.keyboard.press('Tab')
            if not k.evaluate("!!document.activeElement.closest('#modal')"):errs.append('keyboard: Tab leaves the open window');break
        k.keyboard.press('Escape');k.wait_for_timeout(300)
        if k.locator('#modal button').count():errs.append('keyboard: Escape does not close the settings')
        if now()[1]!='opts':errs.append(f'keyboard: focus does not return after closing the settings: {now()}')
        k.locator('#nav [data-a="tab"][data-v="hero"]').click();k.wait_for_timeout(500);k.mouse.click(5,450);k.wait_for_timeout(500)
        if now()[1]:errs.append(f'mouse: the page took the focus on its own: {now()}')
        kx.close()
    except Exception as e:errs.append('keyboard: '+str(e)[:200])
    # 24.12.2026: on phones the map is larger than its frame, keeps its place through rebuilds and can be shown whole
    try:
        mx=b.new_context(viewport={'width':390,'height':844},has_touch=True);m=mx.new_page();m.on('pageerror',lambda e:errs.append('phone map: '+str(e)))
        m.goto(url);m.wait_for_timeout(500);m.keyboard.press('Enter');m.wait_for_timeout(500)
        m.add_style_tag(content='#modal,#cut,#title{display:none!important}')
        size=lambda:m.evaluate("(()=>{const e=document.querySelector('.mapscr');return [e.scrollWidth-e.clientWidth,Math.round(e.scrollLeft),document.documentElement.scrollWidth]})()")
        press=lambda s:m.evaluate("s=>document.querySelector(s).dispatchEvent(new MouseEvent('click',{bubbles:true}))",s)
        press('[data-a="tab"][data-v="adventure"]');m.wait_for_timeout(500)
        if size()[0]<100 or size()[2]>390:errs.append(f'phone map: not zoomed or the page got too wide: {size()}')
        m.evaluate("document.querySelector('.mapscr').scrollLeft=90");m.wait_for_timeout(500);press('[data-a="area"][data-v="hall"]');m.wait_for_timeout(600)
        if size()[1]!=90:errs.append(f'phone map: a rebuild moved the map: {size()}')
        press('[data-a="mapfit"]');m.wait_for_timeout(500)
        if size()[0]>1:errs.append(f'phone map: "Show whole map" does not fit: {size()}')
        # anything that sticks out to the side must not widen the page on a phone, or the bottom nav jumps off the screen (a real phone: is_mobile)
        ph=b.new_context(viewport={'width':390,'height':844},has_touch=True,is_mobile=True);q=ph.new_page();q.on('pageerror',lambda e:errs.append('phone width: '+str(e)))
        q.goto(m.url);q.wait_for_timeout(500)
        q.evaluate("""()=>{const d=document.createElement('div');d.style.cssText='position:relative;height:30px';d.innerHTML='<span class="stampslam" style="animation:none;transform:rotate(-8deg) scale(3)">+1 STAMPED</span>';document.querySelector('#main').prepend(d)}""")
        q.wait_for_timeout(200);w=q.evaluate("[innerWidth,Math.round(document.querySelector('#nav').getBoundingClientRect().bottom)]")
        if w!=[390,844]:errs.append(f'phone width: the logbook stamp widens the page or moves the bottom nav: {w}')
        ph.close()
        mx.close()
    except Exception as e:errs.append('phone map: '+str(e)[:200])
    print('tabs',seen);print('errors',errs[:20]);b.close()
    if errs or len(seen)<3:sys.exit(1)  # fail the CI job on page errors or a broken nav
