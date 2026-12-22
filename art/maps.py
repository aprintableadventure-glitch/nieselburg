"""Pixel-art map backgrounds (160x110, shown 4x as 640x440) for the block, the market square and the street,
plus tiny map sprites (car, pigeon). Signs and labels stay as text on top in the game."""
import random,base64,io,json
from px import *
from PIL import Image
W,H=160,110
def img(c):
    im=Image.new('RGBA',(c.w,c.h),(0,0,0,0));p=im.load()
    for y in range(c.h):
        for x in range(c.w):
            v=c.g[y][x]
            if v:h=v.lstrip('#');p[x,y]=tuple(int(h[i:i+2],16) for i in(0,2,4))+(255,)
    return im
def uri(im):b=io.BytesIO();im.save(b,'PNG');return 'data:image/png;base64,'+base64.b64encode(b.getvalue()).decode()
rnd=random.Random(7)
# ---- depth (Paket 5, Lutz 21.12.2026 "plastischer, etwas Tiefe"): tall things are registered with a height in map pixels;
# depth() then lets them cast a shadow toward the bottom right (light from the top left), gives their top and left edge
# a lighter edge, and the whole map snaps onto the G0 palette.
TALL=[]
def tall(x0,y0,x1,y1,h):TALL.append((int(x0),int(y0),int(x1),int(y1),h))
def _step(col,d):
    # one tone along the colour's ramp (light from the top left)
    col=snap(col)
    for r in RAMPS.values():
        if col in r:i=r.index(col);return r[max(0,min(len(r)-1,i+d))]
    return col
def depth(c):
    hmap={}
    for x0,y0,x1,y1,h in TALL:
        for y in range(max(0,y0),min(c.h,y1)):
            for x in range(max(0,x0),min(c.w,x1)):hmap[(x,y)]=max(hmap.get((x,y),0),h)
    shadow=set()
    for (x,y),h in hmap.items():
        for k in range(1,h+1):
            t=(x+k,y+k)
            if hmap.get(t,0)<h-k+1 and 0<=t[0]<c.w and 0<=t[1]<c.h:shadow.add(t)
    # G0: the whole map onto the palette (nearest tone; slate, sea and moss ramps carry the muted map colours)
    g=[[snap(v) if v else v for v in r] for r in c.g]
    for (x,y) in shadow:
        if g[y][x] and (x,y) not in hmap:g[y][x]=_step(g[y][x],-1)
        elif g[y][x]:g[y][x]=_step(g[y][x],-1)
    for (x,y),h in hmap.items():
        if g[y][x] and ((x,y-1) not in hmap or (x-1,y) not in hmap) and (x,y) not in shadow:g[y][x]=_step(g[y][x],1)
    c.g=g;TALL.clear();return c
def R(c,x0,y0,x1,y1,col):c.rect(int(x0),int(y0),int(x1)-1,int(y1)-1,col)
def noise(c,x0,y0,x1,y1,cols,n):
    for _ in range(n):c.px(rnd.randrange(int(x0),int(x1)),rnd.randrange(int(y0),int(y1)),rnd.choice(cols))
def brick(c,x0,y0,x1,y1,base,mort):
    R(c,x0,y0,x1,y1,base)
    for y in range(int(y0),int(y1),3):
        c.line(int(x0),y,int(x1)-1,y,mort)
        for x in range(int(x0)+(0 if (y//3)%2 else 3),int(x1),6):c.px(x,y+1,mort);c.px(x,y+2,mort)
def windows(c,x0,y0,x1,y1,w=3,h=4,gx=5,gy=6,lit=.3,frame='#1b1f27'):
    for y in range(int(y0),int(y1)-h+1,gy):
        for x in range(int(x0),int(x1)-w+1,gx):
            R(c,x-1,y-1,x+w+1,y+h+1,frame);R(c,x,y,x+w,y+h,'#c9a94a' if rnd.random()<lit else '#2b3440')
            if rnd.random()<lit*.5:c.px(x,y,'#f2e6a0')
def asphalt(c,y0,y1,dash_y):
    R(c,0,y0,W,y1,'#2b2f35');noise(c,0,y0,W,y1,['#30353b','#262a30'],int(W*(y1-y0)*.12))
    for x in range(0,W,7):c.line(x,dash_y,x+3,dash_y,'#c9b27a')
def tree(c,x,y,r=3):
    tall(x-r,y-r,x+r,y+r,max(2,r))
    c.ell(x,y+1,r,r,'#1f3a1d');c.ell(x,y,r,r,'#2e4a2b');c.ell(x-1,y-1,r-1,r-1,'#3d6b34');c.px(x-1,y-2,'#5a8a44')
def bush(c,x,y):
    c.ell(x,y,2,1,'#2e4a2b');c.px(x-1,y-1,'#36572f');c.px(x,y,'#c8323b');c.px(x+1,y-1,'#c8323b')
# ---------------- the block ----------------
def block():
    c=C(W,H);R(c,0,0,W,H,'#191c20')
    for x0 in(0,140):brick(c,x0,0,x0+20,96,'#3a3530','#2c2824');windows(c,x0+3,3,x0+18,94,lit=.35);tall(x0,0,x0+20,96,6)
    R(c,0,96,W,99,'#30353c');c.line(0,96,W-1,96,'#454b54');asphalt(c,99,110,104)
    R(c,22,1,138,96,'#25292e')
    for y in range(2,96,4):c.line(22,y,137,y,'#202428')
    for x in range(22,138,4):
        for y in range(1,96):
            if (y//4)%2==(x//4)%2:c.px(x,y,'#202428')
    for x in range(22,138,2):c.px(x,1,'#8a6a44');c.px(x,95,'#8a6a44')
    for y in range(1,96,2):c.px(22,y,'#8a6a44');c.px(137,y,'#8a6a44')
    # the old boxing club behind the block
    R(c,26,5,75,38,'#3a3f47');R(c,26,5,75,21,'#2f343b');tall(26,5,75,38,4)
    for y in range(6,21,2):c.line(26,y,74,y,'#353a42')
    c.line(26,21,74,21,'#4a515b');c.line(26,22,74,22,'#4a515b')
    R(c,59,7,73,12,'#1b1f27');windows(c,29,25,72,36,w=4,h=4,gx=7,gy=6,lit=.1);R(c,46,30,52,38,'#2b2420');c.px(51,34,'#c9b27a')
    # Mrs Annen's garden
    R(c,79,5,135,50,'#2e4a2b');noise(c,79,5,135,50,['#36572f','#26401f','#3d6b34'],700)
    for x in range(79,135,2):c.px(x,5,'#8a6a44');c.px(x,49,'#8a6a44')
    for y in range(5,50,2):c.px(79,y,'#8a6a44');c.px(134,y,'#8a6a44')
    for x,y in((84,10),(130,10),(85,45),(117,46),(96,12),(110,9)):bush(c,x,y)
    R(c,98,30,118,40,'#6b5434');noise(c,98,30,118,40,['#5b452c','#7a6a4a'],60)
    R(c,122,38,131,45,'#6b5434');tall(121,34,132,45,3);c.poly([(121,38),(126.5,33),(132,38)],'#8a6a44');R(c,125,41,128,45,'#2b2420')
    # bins
    R(c,57,40,73,56,'#2a2e34');tall(59,43,74,54,2)
    for i,col in enumerate(('#2f6b4a','#5a5f6b','#3b6fd1')):x=59+i*5;R(c,x,44,x+4,53,col);R(c,x,43,x+4,45,dark(col));c.px(x+1,53,K);c.px(x+3,53,K)
    # the front block with the Pruitt flat, the basement and three shops
    brick(c,24,57,137,95,'#2c3138','#262a30');R(c,24,57,137,59,'#3f4650');tall(24,57,137,96,5)
    windows(c,27,60,135,72,w=3,h=4,gx=6,gy=6,lit=.3)
    R(c,75,62,135,85,'#15181c');R(c,75,62,135,63,'#5c6155')
    for i in range(6):R(c,78+i*3,80-i*3,82+i*3,81-i*3,'#3a3f47')
    R(c,124,70,131,82,'#3b4238');c.rect(125,71,130,72,'#7d4a2a')
    R(c,24,84,137,95,'#24282d')
    return c
# ---------------- the market square ----------------
def square():
    c=C(W,H);R(c,0,0,W,H,'#3a3d42')
    for y in range(18,H,6):c.line(0,y,W-1,y,'#34373c')
    for x in range(0,W,8):
        for y in range(16,H):
            if (y//6)%2==0:c.px(x,y,'#34373c')
            else:c.px(x+4 if x+4<W else x,y,'#34373c')
    asphalt(c,0,15,7);R(c,0,15,W,16,'#454b54')
    R(c,15,2,27,8,'#5b3d22');R(c,16,3,26,7,'#6b4a2a')
    R(c,46,16,72,18,'#7d838d');tall(46,16,72,25,2);R(c,47,18,71,25,'#4f6a7d');c.line(47,18,70,18,'#9fd3ff');R(c,48,22,70,23,'#8a6a44')
    for x in(47,59,70):c.line(x,18,x,24,'#9aa3ad')
    c.line(75,16,75,25,'#9aa3ad');c.ell(75,16,1,1,'#c8323b')
    R(c,35,37,119,88,'#2a2d31');c.rect(35,37,118,37,'#45494f');c.rect(35,87,118,87,'#45494f');c.rect(35,37,35,87,'#45494f');c.rect(118,37,118,87,'#45494f')
    for i in range(9):x=39+i*9;c.line(x,39,x,46,'#b8c0bb');c.line(x,79,x,86,'#b8c0bb')
    noise(c,36,38,118,87,['#2f3237','#26292d'],500)
    c.ell(77,62,12,12,'#5a5f6b');c.ell(77,62,10,10,'#3b6fa1');c.ell(77,62,8,8,'#4a80b4');c.ell(74,59,2,1,'#9fd3ff');c.ell(77,62,2,2,'#9aa3ad');c.px(77,61,'#9fd3ff')
    for x,col in((110,'#2f6b4a'),(118,'#6b4a2a'),(127,'#d7ded9')):R(c,x,22,x+7,30,col);tall(x,22,x+7,30,3);R(c,x,22,x+7,23,dark(col));c.ell(x+3,26,1,1,K)
    R(c,139,19,149,30,'#2f5a3a');tall(139,19,149,30,3);R(c,141,21,147,23,K)
    R(c,122,53,153,73,'#3a5a5a');tall(122,53,153,73,4);R(c,122,53,153,55,'#4f7a7a');R(c,131,62,137,73,'#2b3f3f');R(c,141,58,148,64,'#9fd3ff')
    R(c,37,90,123,110,'#2c3138');tall(37,90,123,110,4);R(c,37,90,123,91,'#4a515b')
    for i in range(6):R(c,40+i*13,99,50+i*13,104,'#4a5a6a');c.line(40+i*13,99,49+i*13,99,'#9fd3ff')
    for x,y in((15,30),(10,62),(22,82),(150,90),(140,102),(27,50)):tree(c,x,y)
    return c
# ---------------- the street ----------------
def street():
    c=C(W,H);R(c,0,0,W,H,'#3a3d42')
    for y in range(0,H,5):c.line(0,y,W-1,y,'#34373c')
    asphalt(c,37,55,46);R(c,0,36,W,37,'#454b54');R(c,0,55,W,56,'#454b54')
    R(c,15,5,70,35,'#3a2a2a');tall(15,5,70,35,5);tall(73,7,88,35,5);tall(90,5,148,35,5);tall(20,57,145,108,5);tall(5,56,15,64,2);brick(c,15,5,70,35,'#4a2e2a','#3a2420');R(c,20,7,65,13,'#2f5a3a')
    for x in range(15,70,4):R(c,x,13,x+2,15,'#c8323b');R(c,x+2,13,x+4,15,'#f4efe6')
    for i in range(3):R(c,21+i*15,17,31+i*15,25,'#f2c14e');c.line(21+i*15,17,30+i*15,17,'#fff1b0')
    R(c,40,27,46,35,'#2b2420')
    R(c,90,5,148,35,'#c8323b')
    for x in range(90,148,5):c.line(x,5,x,34,'#b82a33')
    R(c,95,7,118,14,'#f2c14e')
    for i in range(3):R(c,95+i*16,18,107+i*16,27,'#f4efe6');c.line(95+i*16,18,106+i*16,18,'#ffffff')
    R(c,125,27,132,35,'#7a1f26')
    R(c,5,56,15,64,'#5a5f6b')
    R(c,20,57,145,108,'#c9b29a');R(c,20,57,145,60,'#7a4a3a')
    for y in(70,83,96):c.line(20,y,144,y,'#8a6a44')
    for f in range(4):
        for i in range(6):x=25+i*20;y=62+f*12;R(c,x,y,x+8,y+6,'#4a5a6a' if rnd.random()>.3 else '#c9a94a');c.line(x,y,x+7,y,'#9fb8c2')
    R(c,62,58,103,64,'#f4efe6');R(c,76,100,90,108,'#5b3d22')
    for x,y in((8,20),(152,20),(152,80),(8,90)):tree(c,x,y)
    # J1: the empty shop between the Walentino and MKD: boarded windows, a blank sign board (the Jeweller moves in after Big Gaz; sign and light are drawn on top in streetDecor)
    R(c,73,7,88,35,'#5a5450');c.line(73,7,87,7,'#6e6862')
    for y in range(11,35,4):c.line(73,y,87,y,'#524c48')
    R(c,74,9,87,13,'#2e2b2a');c.line(74,9,86,9,'#3e3a38')
    for x0 in(75,82):
        R(c,x0,16,x0+5,23,'#1e1c1b');R(c,x0,17,x0+5,18,'#8a6a44');R(c,x0,20,x0+5,21,'#7a5a3a');c.px(x0+1,17,'#c9a070');c.px(x0+4,20,'#a08050')
    R(c,78,26,83,35,'#3a2e24');c.line(77,28,83,32,'#8a6a44');c.line(77,32,83,28,'#7a5a3a')
    return c
# ---------------- the city (V3): Kumpfmuehl in the south-west, the river along the top, five regions ----------------
def roofs(c,x0,y0,x1,y1,cols,n,w=(3,5),h=(2,4)):
    for _ in range(n):
        x=rnd.randrange(int(x0),int(x1));y=rnd.randrange(int(y0),int(y1));ww=rnd.randint(*w);hh=rnd.randint(*h);col=rnd.choice(cols)
        R(c,x,y,min(x+ww,x1),min(y+hh,y1),col);c.line(x,y,min(x+ww,x1)-1,y,light(col,.25));tall(x,y,min(x+ww,x1),min(y+hh,y1),1)
def city():
    c=C(W,H);R(c,0,0,W,H,'#2c3a2a');noise(c,0,0,W,H,['#304030','#283626','#34472f'],2600)
    # fields in the south and east
    for x0,y0,x1,y1,col in((96,100,128,110,'#4a4a2a'),(0,100,10,110,'#3e4a2a'),(140,64,160,76,'#4a4a2a'),(60,96,92,110,'#3e4a2a')):
        R(c,x0,y0,x1,y1,col)
        for y in range(y0,y1,2):c.line(x0,y,x1-1,y,dark(col,.86))
    # the river, west to east, with the side river coming in from the north and two islands
    for x in range(W):
        yc=30+round(3*__import__('math').sin(x/22))
        R(c,x,yc-5,x+1,yc+6,'#2f5a7a');c.px(x,yc-6,'#4a6a5a');c.px(x,yc+6,'#4a6a5a')
        if x%5==0:c.px(x,yc-1+(x//5)%3,'#5f8fb0')
    R(c,82,0,88,26,'#2f5a7a');c.line(81,0,81,25,'#4a6a5a');c.line(88,0,88,25,'#4a6a5a')
    for cx,cy,rx in((62,29,9),(96,31,7)):c.ell(cx,cy,rx,2,'#3d5a32');noise(c,cx-rx,cy-2,cx+rx,cy+3,['#4a6b3a','#2e4a2b'],12)
    # Hofamstadt: north bank, small old houses, beer garden trees
    roofs(c,50,8,80,22,['#8a4a3a','#9a5a3a','#7a3a30','#a0704a'],46)
    for x,y in((54,6),(60,5),(73,7),(92,10),(98,14)):tree(c,x,y,2)
    # the stone bridge to the old town
    R(c,69,22,72,40,'#8a8070');c.line(69,22,69,39,'#a09888');c.line(71,22,71,39,'#6a6050')
    # Stadtalt: south bank, dense red roofs, the cathedral with two spires
    roofs(c,48,40,104,62,['#9a4a32','#a85a3a','#8a3a2a','#b06a44','#7a3a2a'],150)
    R(c,74,44,84,56,'#8a8a92');tall(74,44,84,56,3);tall(75,38,83,44,4);R(c,74,44,84,46,'#a0a0aa');R(c,75,38,78,44,'#9a9aa2');R(c,80,38,83,44,'#9a9aa2');c.px(76,37,'#c0c0c8');c.px(81,37,'#c0c0c8');c.line(76,36,76,36,'#d0d0d8');c.line(81,36,81,36,'#d0d0d8')
    # Hafenost: east, harbour basins cut into the bank, warehouses, cranes, containers
    R(c,112,36,160,62,'#4a4e54');noise(c,112,36,160,62,['#44484e','#50545a'],200)
    for x0,x1 in((118,124),(132,138),(146,152)):R(c,x0,36,x1,52,'#2f5a7a');c.line(x0,52,x1-1,52,'#24485f')
    for x0 in(112,126,140,154):R(c,x0,40,x0+5,50,'#6a6e74');tall(x0,40,x0+5,50,2);c.line(x0,40,x0+4,40,'#8a8e94')
    for x0 in(114,128,142):c.line(x0+6,33,x0+6,42,'#f2c14e');c.line(x0+3,33,x0+11,33,'#f2c14e');c.px(x0+10,34,'#f2c14e')
    for i in range(14):R(c,112+i*3,55,114+i*3,58,rnd.choice(['#c8323b','#3b6fd1','#2f8a4a','#e08a2a','#9aa3ad']))
    R(c,112,58,160,62,'#5a5e64')
    # Berggalgen: south-east hill with the university blocks and the canteen
    c.ell(122,82,22,11,'#3d5a32');c.ell(122,82,18,9,'#45663a');c.ell(122,82,12,6,'#4e7040')
    for x0,y0 in((108,76),(116,74),(126,76),(134,80),(118,84)):R(c,x0,y0,x0+7,y0+4,'#9aa0a6');tall(x0,y0,x0+7,y0+4,1);c.line(x0,y0,x0+6,y0,'#c0c6cc');c.line(x0+1,y0+2,x0+5,y0+2,'#5a6a7a')
    # Weinburging: far south-east, rows of the same little house with the same red roof, a crane for the next ones
    for y0 in(90,96,102):
        for x0 in range(132,158,5):R(c,x0,y0,x0+3,y0+3,'#d7d0c0');tall(x0,y0,x0+3,y0+3,1);R(c,x0,y0,x0+3,y0+1,'#c8323b');c.px(x0+3,y0+2,'#6aa04a')
    c.line(156,84,156,92,'#f2c14e');c.line(150,84,158,84,'#f2c14e')
    # Kumpfmuehl: south-west, the block, the market square, the street
    for x0,y0 in((10,72),(18,70),(28,74),(12,82),(36,80),(22,88),(40,90)):R(c,x0,y0,x0+6,y0+7,'#5a5048');tall(x0,y0,x0+6,y0+7,2);windows(c,x0+1,y0+1,x0+6,y0+7,w=1,h=1,gx=2,gy=2,lit=.35)
    R(c,26,80,34,86,'#6a6a6a');c.ell(30,83,1,1,'#3b6fa1')
    # main roads: Kumpfmuehl to each region (the bus lines are drawn on top in the game)
    for pts in(((30,84),(50,70),(70,60)),((70,60),(70,40)),((30,84),(70,78),(110,62),(130,50)),((70,78),(104,82)),((104,82),(140,96))):
        for a,b in zip(pts,pts[1:]):c.line(a[0],a[1],b[0],b[1],'#7a7a72')
    # the railway along the south of the old town
    for x in range(0,W,2):c.px(x,66+(x>100)*(-2),'#6a5a4a')
    return c
def hafenost():
    """Hafenost (V3, R1): the harbour basin at the top, warehouses and container stacks, the parcel hub's fence with Gate 3,
    and the loop at the bottom left where the 5 turns round. Later areas go up towards the quay."""
    c=C(W,H);R(c,0,0,W,H,'#3e4248');noise(c,0,0,W,H,['#43474d','#393d43','#474b51'],2400)
    # the harbour basin across the top, with a second basin cut into the quay
    R(c,0,0,W,20,'#2f5a7a');R(c,96,0,124,46,'#2f5a7a')
    for x in range(0,W,4):c.px(x,6+(x//4)%3*4,'#5f8fb0')
    for y in range(22,44,5):c.px(104+(y//5)%3*5,y,'#5f8fb0')
    c.line(0,20,95,20,'#8a8e94');c.line(124,20,W-1,20,'#8a8e94');c.line(95,20,95,46,'#8a8e94');c.line(124,20,124,46,'#8a8e94');c.line(95,46,124,46,'#8a8e94')
    # bollards and cranes on the quay edge
    for x in range(4,92,9):c.px(x,22,'#f2c14e')
    for x0 in(20,58,134):
        R(c,x0,10,x0+2,30,'#f2c14e');c.line(x0-6,10,x0+14,10,'#f2c14e');c.line(x0-6,9,x0+14,9,'#c99a2e');R(c,x0-1,30,x0+3,32,'#c99a2e');c.line(x0+12,11,x0+12,16,'#9aa3ad');R(c,x0+10,16,x0+14,18,'#3b6fd1')
    # warehouses with corrugated roofs and loading doors
    for x0,y0,x1,y1,col in((4,28,46,52,'#6a7a8a'),(128,26,158,58,'#7a6a5a'),(52,30,88,44,'#5a6a7a')):
        R(c,x0,y0,x1,y1,col);tall(x0,y0,x1,y1,4)
        for x in range(x0,x1,2):c.line(x,y0,x,y1-1,dark(col,.88))
        c.line(x0,y0,x1-1,y0,light(col,.3))
        for dx in range(x0+3,x1-6,9):R(c,dx,y1-6,dx+6,y1,'#2b2f35');c.line(dx,y1-6,dx+5,y1-6,'#f2c14e')
    # container stacks in the yard
    for i in range(10):
        for j in range(3):
            if (i*7+j*3)%5==0:continue
            x0=52+i*7;y0=50+j*4;col=rnd.choice(['#c8323b','#3b6fd1','#2f8a4a','#e08a2a','#9aa3ad','#8a5aa8'])
            R(c,x0,y0,x0+6,y0+3,col);c.line(x0,y0,x0+5,y0,light(col,.3));tall(x0,y0,x0+6,y0+3,2);c.px(x0+5,y0+2,dark(col,.6))
    # the parcel hub's fence with Gate 3 and a barrier
    for x in range(0,W,2):c.px(x,68,'#9aa3ad')
    for x in range(0,W,6):c.line(x,66,x,68,'#7d838d')
    R(c,64,66,76,69,'#3e4248');c.line(64,67,75,67,'#c8323b');c.px(66,67,'#f4efe6');c.px(70,67,'#f4efe6');c.px(74,67,'#f4efe6')
    R(c,78,62,84,68,'#d7ded9');tall(78,62,84,68,3);c.px(80,64,'#2b3440');c.px(82,64,'#2b3440')
    # the road along the fence and the bus loop at the bottom left
    asphalt(c,74,84,79)
    c.ell(22,94,14,10,'#2b2f35');c.ell(22,94,7,4,'#4a6a3a');noise(c,16,91,28,97,['#3d5a32','#5a8a44'],10)
    R(c,30,84,40,90,'#2b2f35')
    R(c,36,98,48,100,'#7d838d');c.line(36,98,36,104,'#7d838d');c.line(47,98,47,104,'#7d838d');R(c,38,101,46,102,'#8a6a44')
    c.line(52,96,52,106,'#9aa3ad');c.ell(52,95,2,2,'#e08a2a');c.px(52,95,'#f4efe6')
    # pallets, parcels and a stray trolley on the yard side
    for x0,y0 in((92,86),(100,90),(112,88),(124,92),(140,86),(146,96),(104,100)):R(c,x0,y0,x0+5,y0+3,'#b08a5a');c.line(x0,y0+1,x0+4,y0+1,'#8a6a44')
    for x0,y0 in((94,84),(113,86),(141,84),(147,94)):R(c,x0+1,y0-1,x0+4,y0+1,'#c9a070');c.px(x0+2,y0-1,'#8a6a44')
    return c
def trades():
    """Trade grounds (step 7): the edge of town behind the market square. Five grounds, one per trade: an old well shaft (top left),
    a closed bank's back yard (top middle), the loading bay behind the big kitchens (top right), the allotments' compost heap (bottom left),
    the council tip with its hill of bulky waste (right). A lane comes in from the square at the bottom."""
    c=C(W,H);R(c,0,0,W,H,'#3a4636');noise(c,0,0,W,H,['#3e4a38','#36422f','#43503c'],2400)
    # lanes: from the square at the bottom up to a crossing, then out to every ground
    for (x0,y0,x1,y1) in((79,110,79,74),(79,74,32,30),(79,74,75,24),(79,74,132,28),(79,74,34,74),(79,74,106,64)):
        for t in range(0,101):
            x=x0+(x1-x0)*t/100;y=y0+(y1-y0)*t/100;R(c,x-2,y-2,x+2,y+2,'#5a5446')
    noise(c,0,0,W,H,['#4a4438'],0)
    # the old well shaft: a round brick wall, a broken winch, a dark hole, nettles
    c.ell(28,26,9,7,'#6a5a4a');c.ell(28,26,6,4,'#11161f');c.ell(27,25,3,2,'#1b2430')
    for a in range(0,360,40):
        import math;x=28+round(9*math.cos(math.radians(a)));y=26+round(7*math.sin(math.radians(a)));c.px(x,y,'#8a7a64')
    c.line(19,14,19,24,'#5b3d22');c.line(37,14,37,24,'#5b3d22');c.line(19,14,37,14,'#5b3d22');c.ell(28,14,1,1,'#7d838d')
    for x,y in((14,30),(16,34),(40,32),(42,20),(12,22)):tree(c,x,y,2)
    # the bank's back yard: a grey building with bars on the windows, a big round vault door, bins
    R(c,58,2,92,18,'#7d838d');R(c,58,2,92,4,'#5a5f6b')
    for x in range(61,90,6):R(c,x,7,x+3,11,'#2b3440');c.line(x+1,7,x+1,10,'#9aa3ad')
    c.ell(75,14,3,3,'#c9ced6');c.ell(75,14,2,2,'#9aa3ad');c.px(75,14,'#f2c14e')
    R(c,62,20,88,28,'#5a5446');R(c,64,21,68,25,'#2f8a4a');R(c,82,21,86,25,'#2f8a4a')
    # the loading bay behind the big kitchens: back walls, roller doors, a delivery van, crates and an extractor fan
    R(c,112,2,158,16,'#8a5a44');brick(c,112,2,158,16,'#8a5a44','#6b4434')
    for x in range(115,155,10):R(c,x,9,x+7,16,'#9aa3ad');[c.line(x,y,x+6,y,'#7d838d') for y in range(10,16,2)]
    c.ell(150,5,2,2,'#5a5f6b');c.px(150,5,'#c9ced6')
    R(c,120,20,136,27,'#e9e3c8');R(c,134,21,139,27,'#e9e3c8');R(c,135,22,138,24,'#9fd3ff');c.ell(123,27,1,1,'#1b1b22');c.ell(135,27,1,1,'#1b1b22')
    for x,y in((142,22),(146,24),(150,21)):R(c,x,y,x+3,y+3,'#b08a5a');c.line(x,y+1,x+3,y+1,'#8a6a44')
    # the allotments: beds in rows, two sheds, and the compost heap steaming in the corner
    for i,(x0,y0) in enumerate(((4,58),(16,58),(4,68),(16,68),(4,80),(16,80))):
        R(c,x0,y0,x0+10,y0+8,'#5a4a32')
        for y in range(y0+1,y0+8,2):c.line(x0+1,y,x0+9,y,['#3d6b34','#5a8a44','#7a5a2e'][i%3])
    R(c,40,86,48,94,'#7a5a3a');c.line(40,86,48,86,'#5b3d22');R(c,43,90,45,94,'#3a2a1a')
    c.ell(34,74,8,5,'#4a3a22');c.ell(34,73,6,4,'#6b5a34');noise(c,28,70,40,77,['#7a6a3a','#3d6b34','#8a5a34'],30)
    for x,y in((31,66),(35,64),(38,67)):c.px(x,y,'#d7ded9')
    # the council tip: a fenced yard, a hill of bulky waste, skips, the weighbridge hut, a crane grab
    for x in range(88,160,2):c.px(x,46,'#9aa3ad')
    for y in range(46,104,2):c.px(88,y,'#9aa3ad')
    R(c,89,47,160,104,'#6b685f');noise(c,89,47,160,104,['#77736a','#5f5c54'],400)
    c.ell(122,68,26,10,'#4a4438');R(c,94,68,151,72,'#6b685f')
    for i in range(420):
        x=rnd.randrange(98,147);h=max(0,11-abs(x-122)*.42);y=rnd.randrange(int(69-h),69) if h>0 else 69
        if h>0:R(c,x,y,x+2,y+1,rnd.choice(['#e8eef0','#8a5aa8','#7d838d','#5b3d22','#b08a5a','#4a5240','#c8323b']))
    for x0,col in((94,'#e0b030'),(140,'#2f8a4a'),(150,'#e0b030')):R(c,x0,84,x0+8,90,col);c.line(x0-1,84,x0+8,84,'#3e4248')
    R(c,98,94,110,102,'#5a6a7a');R(c,100,96,104,99,'#9fd3ff');R(c,96,92,112,94,'#3e4248')
    R(c,114,98,136,100,'#3e4248');c.line(114,98,136,98,'#c9b27a')
    c.line(146,52,146,74,'#f2c14e');c.line(146,52,134,52,'#f2c14e');c.line(134,52,134,56,'#9aa3ad');R(c,132,56,136,58,'#5a5f6b')
    # the lane from the square comes in at the bottom
    R(c,74,104,84,110,'#5a5446')
    return c
def far():
    """Far grounds (step 7, stage 3): further out behind the trade grounds, where each trade's ground ends.
    The big kitchen (top left), the bank's strongroom (top middle), the summit of the landfill (right), the harbour basin (bottom left),
    the rotting pit behind the allotments (bottom middle). The lane back to the trade grounds comes in at the bottom right."""
    import math
    c=C(W,H);R(c,0,0,W,H,'#343c34');noise(c,0,0,W,H,['#394238','#30382f','#3e463a'],2400)
    for (x0,y0,x1,y1) in((140,110,140,103),(140,103,30,26),(140,103,80,20),(140,103,124,32),(140,103,38,76),(140,103,96,72)):
        for t in range(0,101):
            x=x0+(x1-x0)*t/100;y=y0+(y1-y0)*t/100;R(c,x-2,y-2,x+2,y+2,'#55503f')
    # the big kitchen: a long roof with chimneys and steam, a row of lit windows, bins and a grease trap
    R(c,4,6,56,22,'#6b4434');brick(c,4,10,56,22,'#7a4e3c','#5e3a2c');R(c,2,6,58,10,'#4a4f58')
    for x in(12,28,44):R(c,x,1,x+3,6,'#5a5f6b')
    for x,y in((13,0),(29,0),(45,0),(14,-1)):c.px(x,max(0,y),'#d7ded9')
    windows(c,7,13,54,20,lit=.7)
    for x in(8,14):R(c,x,24,x+4,29,'#2f6a4a')
    # the strongroom: the bank's back building, steps down and the big round vault door standing open, a glow inside
    R(c,64,2,98,22,'#6d737d');R(c,64,2,98,4,'#4e535c')
    c.ell(81,13,7,7,'#c9ced6');c.ell(81,13,5,5,'#2a2a30');c.ell(81,13,3,3,'#f2c14e');c.ell(81,13,1,1,'#ffe08a')
    for a in range(0,360,45):x=81+round(7*math.cos(math.radians(a)));y=13+round(7*math.sin(math.radians(a)));c.px(x,y,'#7d838d')
    R(c,74,22,88,26,'#5a5f6b');c.line(74,24,88,24,'#7d838d')
    # the summit of the landfill: a tall grey-brown hill of rubbish, a gas flare chimney, gulls circling, a flag on top
    for y in range(16,80):
        h=(y-16);x0=124-h*.55;x1=124+h*.55
        R(c,max(100,x0),y,min(160,x1),y+1,'#5a5446')
    for i in range(500):
        x=rnd.randrange(100,160);y=rnd.randrange(18,80)
        if abs(x-124)<(y-16)*.55:c.px(x,y,rnd.choice(['#e8eef0','#8a5aa8','#7d838d','#5b3d22','#b08a5a','#2a2d33','#c8323b','#3d6b34']))
    c.line(124,10,124,18,'#9aa3ad');R(c,125,10,130,13,'#c8323b')
    c.line(150,40,150,60,'#7d838d');c.px(150,39,'#f2c14e');c.px(150,38,'#e08a2a')
    for x,y in((112,8),(118,5),(136,7),(142,12)):c.px(x,y,'#f4efe6');c.px(x-1,y-1,'#f4efe6');c.px(x+1,y-1,'#f4efe6')
    # the harbour basin: dark water with a quay edge, bollards, a moored tug and a crane
    R(c,0,64,48,110,'#1d3a52');noise(c,0,66,48,110,['#24486a','#18324a'],200)
    R(c,0,62,52,66,'#7d838d');R(c,48,62,52,110,'#7d838d')
    for x in(8,22,36):R(c,x,60,x+2,62,'#2a2d33')
    R(c,12,80,32,86,'#c8323b');R(c,18,74,26,80,'#e8eef0');R(c,20,70,22,74,'#2a2d33')
    c.line(44,40,44,62,'#e0b030');c.line(44,40,30,40,'#e0b030');c.line(32,40,32,50,'#9aa3ad')
    # the rotting pit: a sunken dark pit behind a fence, bubbling, flies, a warning sign
    c.ell(96,72,12,7,'#2a2418');c.ell(96,72,10,5,'#3e3020');noise(c,86,68,106,77,['#5a4a2a','#4a5a2a','#6b4a2a'],60)
    for x,y in((92,70),(99,73),(95,75)):c.px(x,y,'#8a9a4a')
    for x in range(82,112,3):c.px(x,64,'#9aa3ad')
    R(c,108,62,113,66,'#e0b030');c.px(110,63,'#1b1b22');c.px(110,65,'#1b1b22')
    # the lane back to the trade grounds at the bottom right
    R(c,136,100,146,110,'#55503f')
    return c
def stadtalt():
    """Stadtalt (V3, R2): the old town. The river along the top with the stone bridge, the cathedral with its two spires in the middle,
    dense red roofs and narrow lanes around it, the market hall on the right and the bus stop of the 1 at the bottom left.
    Later areas go up toward the bridge and the river."""
    import math
    c=C(W,H);R(c,0,0,W,H,'#6a6258');noise(c,0,0,W,H,['#71695e','#635b52','#7a7266'],2600)
    # the river across the top, with a little island and the stone bridge
    for x in range(W):
        yc=8+round(2*math.sin(x/18))
        R(c,x,0,x+1,yc+5,'#2f5a7a');c.px(x,yc+5,'#4a6a5a')
        if x%6==0:c.px(x,yc-1+(x//6)%3,'#5f8fb0')
    c.ell(130,6,10,2,'#3d5a32');noise(c,120,4,140,8,['#4a6b3a','#2e4a2b'],14)
    R(c,76,0,88,14,'#8a8070');tall(76,0,88,14,2)
    for y in range(1,13,3):c.line(76,y,87,y,'#a09888')
    for y in(3,9):R(c,74,y,76,y+2,'#8a8070');R(c,88,y,90,y+2,'#8a8070')
    # dense blocks of old houses with red roofs, cut by lanes
    for x0,y0,x1,y1 in((2,18,40,44),(44,18,70,30),(96,18,150,32),(2,50,30,70),(112,40,128,56),(4,76,24,86),(118,66,158,84),(36,88,72,104),(100,90,158,106)):
        roofs(c,x0,y0,x1,y1,['#9a4a32','#a85a3a','#8a3a2a','#b06a44','#7a3a2a','#c07a4a'],int((x1-x0)*(y1-y0)/8))
    # the cathedral: long nave, the two spires at the west front (left), a little square in front
    R(c,64,34,104,48,'#8a8a92');tall(64,34,104,48,4);R(c,64,34,104,36,'#a0a0aa')
    for x in range(68,102,4):c.px(x,41,'#5a5a62')
    R(c,56,30,64,40,'#9a9aa2');R(c,56,42,64,52,'#9a9aa2');tall(56,30,64,40,7);tall(56,42,64,52,7);c.px(59,29,'#c0c0c8');c.px(59,41,'#c0c0c8')
    R(c,98,32,108,50,'#8a8a92');tall(98,32,108,50,3)
    # the square in front of the cathedral, cobbled lighter, with the souvenir stand
    R(c,40,46,56,72,'#8e8378');noise(c,40,46,56,72,['#a99b8b','#7d7267'],60);R(c,44,60,50,63,'#c8323b');c.line(44,60,49,60,'#f4efe6')
    # the market hall on the right: a long hall with a glass roof
    R(c,130,40,156,60,'#7d6a5a');tall(130,40,156,60,3);R(c,132,42,154,46,'#9fd3ff');c.line(132,44,153,44,'#5f8fb0')
    # lanes: the bus street along the bottom, lanes up to the square and to the bridge
    for (x0,y0,x1,y1) in((0,96,96,96),(24,96,48,72),(48,72,48,46),(48,46,82,16),(48,60,112,60),(112,60,130,50),(96,96,112,60)):
        for t in range(0,101):
            x=x0+(x1-x0)*t/100;y=y0+(y1-y0)*t/100;R(c,x-1,y-1,x+2,y+2,'#b0a493')
    # the bus stop of the 1 at the bottom left: a shelter and a red sign
    R(c,12,92,24,95,'#34373c');R(c,13,93,23,94,'#9fd3ff');c.line(26,88,26,96,'#9aa3ad');R(c,25,86,28,88,'#c8323b')
    # trees on the little squares
    for x,y in((34,52),(110,70),(90,84),(150,92),(6,46)):tree(c,x,y,2)
    return c
def hofamstadt():
    """Hofamstadt (V3, R3): across the stone bridge. The main river along the bottom with the bridge from the old town, the island with the
    swan meadow, the riverside road and the building site of the lofts in the middle, the narrow north arm with a footbridge and a weir,
    and the old high street with its beer garden on the north bank. Later areas go up from the meadow into the north bank."""
    import math
    c=C(W,H);R(c,0,0,W,H,'#3d5a32');noise(c,0,0,W,H,['#45663a','#36502c','#4a6b3a'],2600)
    # north bank: the old quarter, paved, with the high street across it and lanes down to the water
    R(c,30,4,122,46,'#6a6258');noise(c,30,4,122,46,['#71695e','#635b52','#7a7266'],700)
    cols=['#9a4a32','#a85a3a','#8a3a2a','#b06a44','#7a3a2a','#c07a4a']
    for x0,y0,x1,y1 in((32,5,70,18),(78,5,120,18),(32,27,68,40),(80,27,104,40)):roofs(c,x0,y0,x1,y1,cols,int((x1-x0)*(y1-y0)/8))
    R(c,22,20,138,25,'#b0a493');noise(c,22,20,138,25,['#bfb3a2','#a2967f'],90)
    for x0,y0,x1,y1 in((71,0,76,46),(106,24,110,46)):R(c,x0,y0,x1,y1,'#b0a493')
    # a little church at the end of the high street
    R(c,112,30,122,38,'#d8ccbf');tall(112,30,122,38,3);R(c,112,30,122,32,'#8a3a2a');R(c,108,28,112,34,'#f4efe6');tall(108,28,112,34,6);c.px(109,29,'#2db3a6')
    # the beer garden on the left: gravel, chestnut trees in rows, long tables, a string of lamps
    R(c,2,12,28,42,'#a2967f');noise(c,2,12,28,42,['#b0a493','#8e8378'],120)
    for y in(20,28,36):
        for x in(6,14,22):R(c,x-2,y+2,x+3,y+3,'#8a6142')
    for y in(15,24,33):
        for x in(5,14,23):tree(c,x,y,2)
    # the lofts on the right of the north bank: two white cubes with glass fronts, a third still in scaffolding
    for x0,y0 in((126,8),(142,14)):R(c,x0,y0,x0+13,y0+12,'#d8ccbf');tall(x0,y0,x0+13,y0+12,5);R(c,x0+1,y0+2,x0+12,y0+10,'#7fb0d0');c.line(x0+1,y0+6,x0+11,y0+6,'#d8ccbf');c.line(x0+6,y0+2,x0+6,y0+9,'#d8ccbf')
    R(c,130,30,152,42,'#8a8070');noise(c,130,30,152,42,['#7a7060','#9a9080'],60)
    for x in range(131,152,4):c.line(x,31,x,41,'#c49a22')
    for y in(31,36,41):c.line(130,y,151,y,'#c49a22')
    # the north arm of the river, with the weir and the footbridge
    for x in range(W):
        yc=52+round(2*math.sin(x/20))
        R(c,x,yc-5,x+1,yc+5,'#2f5a7a');c.px(x,yc-6,'#4a6a5a');c.px(x,yc+5,'#4a6a5a')
        if x%6==0:c.px(x,yc-2+(x//6)%4,'#5f8fb0')
    for y in range(46,58):c.px(120,y,'#8a8070');c.px(121,y,'#f4efe6');c.px(122,y,'#a8d6ff' if y%2 else '#7fb0d0')
    R(c,72,44,76,60,'#8a6142');tall(72,44,76,60,1)
    for y in range(44,60,2):c.line(72,y,75,y,'#5e3f28')
    # the island: the swan meadow (lighter grass, a pond, swans), paths, the riverside road where the cars drive
    R(c,28,60,68,73,'#52803e');noise(c,28,60,68,73,['#5a8a44','#4a7438','#6a9a50'],160)
    c.ell(36,66,5,2,'#2f5a7a');c.px(35,66,'#f4efe6');c.px(38,65,'#f4efe6');c.px(50,63,'#f4efe6');c.px(62,69,'#f4efe6')
    R(c,0,75,W,84,'#34373c');noise(c,0,75,W,84,['#3a3e44','#2f3237'],220)
    for x in range(0,W,7):c.line(x,79,x+3,79,'#c9b27a')
    R(c,0,74,W,75,'#a2967f');R(c,0,84,W,85,'#a2967f');R(c,72,59,76,75,'#b0a493')
    # the boathouse and its slipway, allotments on the south side of the road
    R(c,92,62,108,71,'#8a6142');tall(92,62,108,71,3);R(c,92,62,108,64,'#5e3f28');R(c,95,57,99,62,'#a99b8b');c.line(101,58,106,58,'#c8323b')
    for i,x0 in enumerate((52,64,76,88)):
        R(c,x0,87,x0+10,95,['#4a4a2a','#3e4a2a'][i%2]);R(c,x0+1,88,x0+4,91,cols[i]);tall(x0+1,88,x0+4,91,1)
        for y in(89,91,93):c.line(x0+5,y,x0+8,y,'#5a8a44')
    # part 6: on the south bank the old brewery (red brick, a round chimney, barrels in the yard) and the lofts' quiet lounge (a glass pavilion)
    R(c,97,88,113,97,'#9a4a32');tall(97,88,113,97,4);R(c,97,88,113,90,'#7a3a2a');R(c,99,82,102,90,'#8a3a2a');tall(99,82,102,90,5);c.px(100,81,'#c9ced6');c.px(101,80,'#c9ced6')
    for x in(104,107,110):R(c,x,92,x+1,94,'#f2c14e')
    R(c,132,88,147,97,'#c9ced6');tall(132,88,147,97,3);R(c,133,90,146,96,'#7fb0d0')
    for x in(136,140,143):c.line(x,90,x,95,'#d8ccbf')
    # part 8: a greenhouse and the locked standpipe between the plots, and in the old quarter the gallery (a white cube with one red dot)
    R(c,79,88,86,95,'#bdf2e6');tall(79,88,86,95,2);c.line(82,88,82,94,'#f4efe6');c.line(79,91,85,91,'#f4efe6');c.line(74,86,74,89,'#9aa3ad');c.px(75,86,'#c8323b')
    R(c,95,5,112,18,'#f4efe6');tall(95,5,112,18,4);R(c,95,5,112,7,'#d8ccbf');R(c,97,10,101,16,'#7fb0d0');R(c,107,10,110,13,'#c8323b')
    # part 9: the pump house at the tip of the island (brick, a round chimney, a pipe into the north arm, a blue flood mark along the wall) and the penthouse, a glass box on the old roofs
    R(c,5,57,22,69,'#97242c');tall(5,57,22,69,4);R(c,5,57,22,59,'#5c1a24');R(c,18,52,21,59,'#8a3a2a');tall(18,52,21,59,5);R(c,7,53,9,58,'#9aa3ad');R(c,5,61,22,62,'#6fa0f0')
    for x in(7,12,17):R(c,x,64,x+3,68,'#a8d6ff')
    R(c,36,4,56,18,'#c9ced6');tall(36,4,56,18,6);R(c,37,5,55,17,'#7fb0d0')
    for x in(41,46,51):c.line(x,5,x,16,'#f4efe6')
    c.line(37,11,54,11,'#f4efe6');R(c,52,13,55,16,'#2db3a6')
    # the next building site on the right of the island: a pit, a crane, a very big sign
    R(c,118,62,154,73,'#7a6a4a');noise(c,118,62,154,73,['#6a5a3e','#8a7a56'],90);R(c,122,64,138,71,'#4f463e')
    c.line(144,60,144,72,'#f2c14e');c.line(134,60,152,60,'#f2c14e');c.line(136,60,136,65,'#9aa3ad');R(c,146,66,153,70,'#f4efe6')
    # the main river along the bottom and the stone bridge from the old town
    for x in range(W):
        yb=99+round(1.5*math.sin(x/15+1))
        R(c,x,yb,x+1,H,'#2f5a7a');c.px(x,yb-1,'#4a6a5a')
        if x%5==0:c.px(x,yb+3+(x//5)%5,'#5f8fb0')
    R(c,36,84,46,H,'#8a8070');tall(36,96,46,H,2)
    for y in range(85,H,3):c.line(36,y,45,y,'#a09888')
    # the bus stop of the 12 at the bottom left: a shelter and a blue sign
    R(c,14,88,28,96,'#a2967f');R(c,15,92,27,95,'#34373c');R(c,16,93,26,94,'#9fd3ff');c.line(29,88,29,96,'#9aa3ad');R(c,28,86,31,88,'#3b6fd1')
    for x,y in((23,63),(84,66),(112,68),(6,92),(118,93),(126,91),(152,93),(126,4),(4,5)):tree(c,x,y,2)
    return c
def berggalgen():
    """Berggalgen (V3, R4): the university on the hill. The road and the bus loop of the 6 at the bottom with the canteen and the car park,
    the forecourt with the bronze owl above the road, the concrete forum with the lecture hall and the library in the middle, the student
    dorms on the west slope and the labs with the botanical garden on the east slope. Later areas climb the hill on both sides."""
    c=C(W,H);R(c,0,0,W,H,'#3d5a32');noise(c,0,0,W,H,['#45663a','#36502c','#4a6b3a'],2400)
    # the hill: three grass terraces, lighter toward the top, each with a shaded lower edge
    for cx,cy,rx,ry,col,ed in((80,40,86,34,'#3d6b34','#2e4a2b'),(80,30,66,27,'#5a8a44','#3d6b34'),(80,18,44,18,'#5a8a44','#3d6b34')):
        c.ell(cx,cy+1,rx,ry,ed);c.ell(cx,cy,rx,ry,col)
    for _ in range(260):
        x,y=rnd.randrange(W),rnd.randrange(72)
        c.px(x,y,rnd.choice(['#52803e','#4a7438','#6a9a50']))
    # paths: from the forecourt up to the forum, and out to the dorms and the labs
    def way(pts,col='#b0a493'):
        for a,b in zip(pts,pts[1:]):
            for d in(0,1,2):c.line(a[0]+d,a[1],b[0]+d,b[1],col);c.line(a[0],a[1]+d,b[0],b[1]+d,col)
    way(((48,74),(48,60),(66,52),(79,42),(79,20)));way(((66,52),(40,44),(24,36),(20,16)));way(((86,44),(112,46),(132,38),(136,14)));way(((112,46),(118,60),(118,74)))
    # the forum: a concrete deck with slabs, a round fountain, the lecture hall (a tilted concrete box) and the library tower
    R(c,58,16,104,42,'#a99b8b');noise(c,58,16,104,42,['#b5a898','#9d9080'],150);tall(58,16,104,42,1)
    for x in range(58,104,8):c.line(x,16,x,41,'#7d7267')
    for y in(24,33,41):c.line(58,y,103,y,'#7d7267')
    c.ell(80,34,5,4,'#d8ccbf');c.ell(80,34,4,3,'#2f5a7a');c.px(80,33,'#a8d6ff');c.px(80,32,'#a8d6ff')
    R(c,60,14,77,28,'#9aa3ad');tall(60,14,77,28,5);R(c,60,14,77,17,'#c9ced6');R(c,62,20,75,22,'#2b2f36');R(c,62,24,75,25,'#2b2f36');R(c,66,25,71,28,'#454b54')
    R(c,88,6,101,29,'#9aa3ad');tall(88,6,101,29,8)
    for y in range(8,27,4):R(c,89,y,100,y+2,'#7fb0d0');c.px(92+y%5,y,'#f2c14e')
    R(c,88,6,101,7,'#c9ced6')
    # the three old gallows pillars the hill is named after; somebody has hung a hammock between them
    for x in(70,76,82):R(c,x,3,x+2,9,'#d8ccbf');tall(x,3,x+2,9,3)
    c.line(72,6,75,6,'#c8323b');c.line(78,7,81,7,'#f2c14e')
    # the student dorms on the west slope: slab towers with a balcony for every colour of towel, washing lines, a barbecue
    cols=['#c8323b','#f2c14e','#3b6fd1','#2db3a6','#ee7ab4','#f09440']
    for x0,y0,h in((4,6,20),(28,4,18),(6,34,18),(30,48,12)):
        R(c,x0,y0,x0+14,y0+h,'#d8ccbf');tall(x0,y0,x0+14,y0+h,6);R(c,x0,y0,x0+14,y0+2,'#f4efe6')
        for y in range(y0+3,y0+h-1,4):
            for x in range(x0+1,x0+13,4):R(c,x,y,x+3,y+2,'#2c4ba6' if rnd.random()<.6 else '#f2c14e');c.line(x,y+2,x+2,y+2,rnd.choice(cols))
    for x0,y0 in((20,29),(4,58)):
        c.line(x0,y0,x0+10,y0,'#f4efe6')
        for i in range(3):c.px(x0+2+i*3,y0+1,cols[i]);c.px(x0+2+i*3,y0+2,cols[i])
    c.ell(24,64,2,1,'#2b2f36');c.px(24,63,'#f09440');c.px(25,61,'#c9ced6');c.px(24,59,'#c9ced6')
    # the labs on the east slope: white blocks, silver ducts on the roof, a chimney with green smoke, a glass dome
    for x0,y0,x1,y1 in((112,6,130,20),(140,4,156,18),(140,28,156,42)):
        R(c,x0,y0,x1,y1,'#f4efe6');tall(x0,y0,x1,y1,5);R(c,x0,y0,x1,y0+2,'#c9ced6')
        for y in range(y0+4,y1-1,4):R(c,x0+2,y,x1-2,y+2,'#2db3a6');c.px(x0+4+y%7,y,'#d2efa6')
        c.line(x0+2,y0+1,x1-3,y0+1,'#6c7380')
    R(c,132,8,135,20,'#9aa3ad');tall(132,8,135,20,7);R(c,132,8,135,10,'#c8323b')
    for x,y in((133,6),(135,5),(134,3),(137,3),(136,1),(139,1)):c.px(x,y,'#94d26a')
    c.ell(118,33,8,7,'#c9ced6');c.ell(118,33,7,6,'#7fb0d0');tall(111,28,126,40,3);c.line(118,27,118,39,'#c9ced6');c.line(111,33,125,33,'#c9ced6');c.px(114,30,'#f4efe6');c.px(115,36,'#52a84a');c.px(121,36,'#52a84a');c.px(122,30,'#2e7a3e')
    # the botanical garden below: beds in rows with labels, a pond
    for i,x0 in enumerate((126,134,142,150)):
        R(c,x0,50,x0+6,57,'#4a4a2a')
        for y in(51,53,55):
            for x in(x0+1,x0+3):c.px(x,y,['#ee7ab4','#f2c14e','#9a6dcf','#f4efe6'][i]);c.px(x+1,y,'#52a84a')
    c.ell(142,65,8,3,'#2f5a7a');c.px(139,65,'#94d26a');c.px(145,64,'#94d26a');c.px(146,66,'#f9c2dc')
    # part 3: the long glasshouse over the pond, white ribs, green behind the panes, a purple glow at one end
    R(c,134,58,152,70,'#7fb0d0');tall(134,58,152,70,4);R(c,134,58,152,60,'#a8d6ff');R(c,134,64,152,65,'#fbf7ee')
    for x in range(134,153,4):c.line(x,58,x,69,'#fbf7ee')
    for i,x in enumerate((136,139,143,148,151)):c.px(x,62,'#52a84a');c.px(x,67,['#2e7a3e','#ee7ab4'][i%2]);c.px(x-1,68,'#2e7a3e')
    R(c,149,66,151,69,'#cdb2f0')
    # the forecourt above the road: a paved square with the empty plinth of the owl, notice boards and far too many bicycles
    R(c,52,56,96,73,'#a99b8b');noise(c,52,56,96,73,['#b5a898','#9d9080'],140)
    for x in range(52,96,6):c.line(x,56,x,72,'#8e8378')
    for y in(61,67):c.line(52,y,95,y,'#8e8378')
    R(c,72,60,78,66,'#d8ccbf');tall(72,60,78,66,3);R(c,73,57,77,61,'#177d7d');c.px(74,58,'#f2c14e');c.px(76,58,'#f2c14e')
    for x in range(82,95,3):c.line(x,69,x,71,'#2b2f36');c.px(x+1,69,cols[x%6])
    R(c,86,58,93,62,'#8a6142');R(c,87,59,89,61,'#f4efe6');R(c,90,59,92,61,'#faea9c')
    # the road
    R(c,0,75,W,84,'#34373c');noise(c,0,75,W,84,['#3a3e44','#2f3237'],220)
    for x in range(0,W,7):c.line(x,79,x+3,79,'#c9b27a')
    R(c,0,74,W,75,'#a2967f');R(c,0,84,W,85,'#a2967f')
    # south of the road: the canteen with its queue all round the building
    R(c,56,88,88,102,'#cc9450');tall(56,88,88,102,4);R(c,56,88,88,91,'#8a3d16')
    for x in range(58,86,5):R(c,x,93,x+3,96,'#faea9c')
    R(c,70,97,75,102,'#2b2f36');R(c,82,86,85,90,'#6c7380');R(c,82,86,85,87,'#c9ced6')
    for i in range(17):c.px(52+i*2,104,cols[i%6]);c.px(52+i*2,105,'#2b2f36')
    for i in range(7):c.px(52,90+i*2,cols[(i+2)%6]);c.px(52,91+i*2,'#2b2f36')
    # the car park, full since seven, and the pit for the micro-apartments
    R(c,98,88,128,108,'#454b54')
    for y in(90,97,104):
        for x in range(100,127,5):c.line(x-1,y-1,x-1,y+3,'#c9ced6');R(c,x,y,x+3,y+4,rnd.choice(['#c8323b','#3b6fd1','#f4efe6','#2db3a6','#6c7380']));c.px(x+1,y+1,'#a8d6ff')
    R(c,132,88,158,106,'#8a6142');noise(c,132,88,158,106,['#7a5638','#9a7050'],80);R(c,135,91,148,103,'#4f463e')
    for x in range(136,148,3):c.line(x,92,x,102,'#c49a22')
    c.line(153,86,153,104,'#f2c14e');c.line(141,86,157,86,'#f2c14e');c.line(144,87,144,92,'#9aa3ad');R(c,150,98,157,103,'#f4efe6')
    # the bus loop of the 6 at the bottom left
    c.ell(21,97,15,9,'#34373c');c.ell(21,98,8,4,'#3d6b34');R(c,14,88,28,96,'#a2967f');R(c,15,92,27,95,'#34373c');R(c,16,93,26,94,'#9fd3ff');c.line(29,88,29,96,'#9aa3ad');R(c,28,86,31,88,'#2e7a3e')
    for x,y in((2,28),(23,4),(46,8),(50,24),(20,48),(50,38),(107,8),(108,24),(134,46),(158,24),(110,54),(104,64),(122,66),(4,70),(40,68),(44,92),(46,104),(94,92),(94,104),(4,106),(156,70),(130,108)):tree(c,x,y,2)
    # part 5: the protest camp next to the pillars (two tents and a fire) and the clean room, white containers on the car park
    for x,y,a,b in((56,3,'#f09440','#cc6526'),(64,6,'#3b6fd1','#2c4ba6')):
        for k in range(5):c.line(x-k,y+k,x,y+k,a);c.line(x+1,y+k,x+k,y+k,b)
        c.px(x,y+4,'#1b1b22')
    c.px(60,11,'#f09440');c.px(60,10,'#f2c14e');c.px(59,12,'#9aa3ad');c.px(61,12,'#9aa3ad')
    for x0,y0 in((101,90),(113,90),(101,99),(113,99)):
        R(c,x0,y0,x0+11,y0+7,'#f4efe6');tall(x0,y0,x0+11,y0+7,3);R(c,x0,y0,x0+11,y0+1,'#c9ced6')
        for x in(x0+2,x0+6):R(c,x,y0+3,x+3,y0+5,'#faea9c')
    c.line(104,89,122,89,'#9aa3ad');R(c,111,86,114,90,'#6c7380')
    # part 6: the canteen's washing-up stacked by the door with a banner on the roof, and the pit gets a yellow digger, a mixer and a ribbon
    R(c,59,85,78,88,'#f4efe6');tall(59,85,78,88,1);R(c,61,86,64,87,'#c8323b');R(c,66,86,71,87,'#cc6526');R(c,73,86,76,87,'#c8323b')
    for x,h in((77,4),(80,6),(83,3)):
        for k in range(h):c.line(x,101-k,x+1,101-k,'#f4efe6' if k%2 else '#9aa3ad')
    R(c,137,95,144,99,'#f2c14e');tall(137,95,144,99,2);R(c,138,96,140,97,'#a8d6ff');R(c,136,100,145,101,'#1b1b22');c.line(145,95,149,92,'#c49a22');c.line(149,92,150,96,'#c49a22')
    c.ell(153,92,2,2,'#f09440');c.px(153,95,'#474d58')
    for x in range(133,157,2):c.px(x,107,'#c8323b');c.px(x+1,107,'#f4efe6')
    # part 8: the common room of House 4 with party lights over its door, and the library gets stacks of books on the steps and a chain across the entrance
    R(c,4,60,27,71,'#cc9450');tall(4,60,27,71,3);R(c,4,60,27,62,'#8a3d16');R(c,7,65,11,68,'#ee7ab4');R(c,13,65,17,68,'#2db3a6');R(c,20,65,24,71,'#38215a')
    for i,x in enumerate(range(4,28,3)):c.px(x,63,['#f2c14e','#c8323b','#70dcc9','#ee7ab4'][i%4]);c.px(x+1,64-i%2,'#1b1b22')
    R(c,30,66,33,69,'#c8323b');c.px(35,70,'#c8323b');c.px(37,68,'#f4efe6')
    R(c,92,24,97,29,'#2b2f36');c.line(91,26,98,26,'#f2c14e')
    for x,h in((89,3),(100,4),(103,2)):
        for k in range(h):c.line(x,32-k,x+2,32-k,['#c8323b','#3b6fd1','#f2c14e','#2e7a3e'][k%4])
    # part 9: the marquee of the endless plenary on the lawn next to the forecourt, and the grants office in the top lab: a gold sign on the roof and a glass post tube over from the next block
    R(c,87,60,107,70,'#f4efe6');tall(87,60,107,70,4)
    for k in range(6):c.line(87+k,60-k,107-k,60-k,'#fbf7ee' if k%2 else '#f4efe6')
    for x in range(87,107,6):R(c,x,60,x+3,70,'#cc6526');c.line(x+1,59,x+3,56,'#cc6526')
    c.line(97,51,97,54,'#474d58');R(c,98,51,102,53,'#c8323b');R(c,95,65,99,70,'#1b1b22');c.px(96,68,'#a8d6ff');c.px(97,69,'#a8d6ff')
    for x,y in((84,69),(85,72),(109,66),(110,70),(108,72)):c.px(x,y,cols[x%6]);c.px(x,y+1,'#2b2f36')
    R(c,143,2,153,5,'#c49a22');R(c,144,3,152,4,'#f2c14e');c.line(131,9,140,9,'#a8d6ff');c.line(131,10,140,10,'#7fb0d0');R(c,135,9,137,11,'#97242c')
    for x,y in((140,17),(142,19),(145,18),(157,15),(158,18)):c.px(x,y,'#fbf7ee');c.px(x+1,y,'#d8ccbf')
    return c
def weinburging():
    """Weinburging (V3, R5): the new estate at the end of the line. The road and the turning loop of the 11 at the bottom, a square with
    fresh turf still in rolls above the road, the finished rows of the Residents' Association in the north-west, the show home park and the
    building site of the developers in the north-east, the last farm between them, the bin shed, the playground and empty plots in the south."""
    c=C(W,H);R(c,0,0,W,H,'#5a8a44');noise(c,0,0,W,H,['#52803e','#649650','#4a7438'],1500)
    PATH='#d8ccbf';JOINT='#a99b8b'
    def lane(x0,y0,x1,y1):
        R(c,x0,y0,x1,y1,PATH)
        for k in range(0,max(x1-x0,y1-y0),4):
            if x1-x0>y1-y0:c.px(x0+k,y0+(k//4)%max(1,y1-y0),JOINT)
            else:c.px(x0+(k//4)%max(1,x1-x0),y0+k,JOINT)
    # the west: three rows of the same little house, one hedge height, one lawn, a trampoline in every garden but one
    R(c,0,0,70,72,'#5a8a44');noise(c,0,0,70,72,['#52803e','#649650'],260)
    lane(0,20,70,24);lane(0,46,70,50);lane(66,0,70,74);lane(30,46,34,75)
    def house(x,y,roof='#c8323b',wall='#f4efe6'):
        R(c,x,y,x+11,y+10,wall);R(c,x-1,y,x+12,y+6,roof);tall(x-1,y,x+12,y+10,4);c.line(x-1,y+2,x+11,y+2,dark(roof,.8));c.line(x-1,y+4,x+11,y+4,dark(roof,.8))
        R(c,x+1,y+7,x+3,y+9,'#a8d6ff');R(c,x+7,y+7,x+9,y+9,'#a8d6ff');R(c,x+4,y+7,x+6,y+10,'#5e3f28')
    n=0
    for y0 in(9,35,60):
        for x0 in(3,19,35,51):
            if y0==60 and x0>=35:continue   # the square and the path to it are here
            house(x0,y0-(0 if y0<60 else 1));gy=y0-7
            R(c,x0-2,gy,x0-1,gy+6,'#2e4a2b');R(c,x0-2,gy-1,x0+13,gy,'#2e4a2b');R(c,x0+12,gy,x0+13,gy+6,'#2e4a2b')
            n+=1
            if n!=6:c.ell(x0+3,gy+3,2,1,'#2c4ba6');c.px(x0+3,gy+3,'#6fa0f0')
            else:R(c,x0+1,gy+2,x0+6,gy+5,'#8a6142');c.px(x0+2,gy+2,'#c8323b');c.px(x0+4,gy+3,'#94d26a')   # the one vegetable patch, under discussion
            R(c,x0+8,gy+2,x0+10,gy+4,'#a0703a')
    # the middle: the last farm, which has not sold: a brown roof, a silo, a field in stripes, the pond of the drainage plan
    R(c,73,2,97,30,'#c49a22')
    for y in range(3,30,3):c.line(73,y,96,y,'#806418')
    for y in range(4,30,3):
        for x in range(74,96,3):c.px(x+y%2,y,'#faea9c')
    R(c,76,36,92,46,'#d8ccbf');R(c,75,35,93,42,'#5e3f28');tall(75,35,93,46,5);R(c,83,42,87,46,'#3e2a1f');c.line(75,38,92,38,'#3e2a1f')
    c.ell(96,42,2,3,'#9aa3ad');tall(94,38,99,46,7);R(c,74,48,78,51,'#2e7a3e');c.px(74,51,K);c.px(77,51,K);c.px(79,50,'#c8323b')
    # the east: the show home park, five houses for five different lives, flags, a red carpet, a car park without a car
    R(c,100,0,160,34,'#94d26a');noise(c,100,0,160,34,['#8ac45f','#a4dc7a'],120)
    lane(100,20,160,24);lane(100,0,103,74)
    for x,y,roof,wall in((106,6,'#2b2f36','#fbf7ee'),(120,6,'#2c4ba6','#faea9c'),(134,6,'#f09440','#f4efe6'),(147,6,'#2e7a3e','#f9c2dc')):
        house(x,y,roof,wall);R(c,x+4,y+10,x+6,20,'#c8323b')
        c.line(x-2,y+4,x-2,y+13,'#9aa3ad');R(c,x-1,y+4,x+1,y+6,['#c8323b','#f2c14e','#3b6fd1','#ee7ab4'][x%4])
    R(c,107,26,121,33,'#fbf7ee');tall(107,26,121,33,4);R(c,107,26,121,28,'#9a6dcf');R(c,109,29,119,32,'#a8d6ff')   # the sales office
    # below it the building site: brown ground, shells without roofs, scaffolding, a crane, the earth heap
    R(c,104,37,160,73,'#8a6142');noise(c,104,37,160,73,['#7a5638','#9a7050','#6e4a24'],260)
    for x,y in((108,42),(126,42),(108,58)):
        R(c,x,y,x+13,y+11,'#cc9450');tall(x,y,x+13,y+11,3);R(c,x+2,y+2,x+11,y+9,'#4f463e');c.line(x+6,y+2,x+6,y+8,'#cc9450')
        for k in range(0,14,3):c.line(x+k,y-1,x+k,y+11,'#c9ced6')
        c.line(x,y+4,x+12,y+4,'#c9ced6')
    c.ell(148,64,9,6,'#6e4a24');c.ell(147,62,6,4,'#8a6142');c.px(147,58,'#c8323b');c.px(147,59,'#9aa3ad')
    R(c,146,38,149,56,'#f2c14e');tall(146,38,149,56,6);R(c,126,38,158,40,'#f2c14e');c.line(130,40,130,46,'#2b2f36');R(c,128,46,133,48,'#c8323b')
    R(c,127,60,136,66,'#f2c14e');R(c,130,57,134,60,'#a8d6ff');c.line(136,61,139,57,'#c49a22');c.px(140,59,'#2b2f36');R(c,126,66,137,68,'#2b2f36')      # the digger
    # the square by the stop: pale slabs, turf half rolled out, saplings tied to three posts each
    R(c,34,64,50,68,PATH);R(c,50,56,96,73,PATH);noise(c,50,56,96,73,['#c9bcae','#e6dcd0'],110)
    for x in range(50,96,6):c.line(x,56,x,72,JOINT)
    for y in(62,68):c.line(50,y,95,y,JOINT)
    for i,x in enumerate((74,79,84,89)):
        R(c,x,58,x+4,62+i,'#52a84a');c.ell(x+1,63+i,1,1,'#2e7a3e');c.px(x+2,63+i,'#6e4a24')
    for x in(53,69,93):c.line(x,58,x,63,'#a0703a');c.px(x-1,57,'#94d26a');c.px(x,56,'#94d26a');c.px(x+1,57,'#94d26a');c.px(x-1,63,'#a0703a');c.px(x+1,63,'#a0703a')
    # the road
    R(c,0,75,W,84,'#34373c');noise(c,0,75,W,84,['#3a3e44','#2f3237'],220)
    for x in range(0,W,7):c.line(x,79,x+3,79,'#c9b27a')
    R(c,0,74,W,75,JOINT);R(c,0,84,W,85,JOINT)
    # south: the bin shed, the best building of the estate; every bin has a number and every number has a neighbour
    R(c,50,88,82,98,'#a0703a');tall(50,88,82,98,4);R(c,49,87,83,90,'#2f5a7a')
    for i,x in enumerate(range(52,81,4)):R(c,x,92,x+3,97,['#2e7a3e','#3b6fd1','#c49a22','#474d58'][i%4]);c.px(x+1,93,'#f4efe6')
    R(c,48,98,84,107,PATH);R(c,58,101,60,103,'#f4efe6');R(c,63,101,65,103,'#f4efe6');R(c,68,101,70,103,'#f4efe6')     # chairs for the meeting about it
    # the playground, open from three to five
    R(c,90,88,114,106,'#e8c088');noise(c,90,88,114,106,['#dcb47a','#f0cc98'],70)
    c.line(93,92,101,92,'#c8323b');c.line(93,92,93,98,'#c8323b');c.line(101,92,101,98,'#c8323b');c.px(96,95,'#2b2f36');c.px(98,95,'#2b2f36')
    c.line(105,92,110,99,'#f2c14e');c.line(105,91,110,98,'#f2c14e');c.line(105,92,105,99,'#3b6fd1');c.ell(97,102,3,1,'#c49a22');R(c,108,101,112,104,'#f4efe6')
    for x in range(89,116,3):c.line(x,86,x,87,'#c9ced6')
    # plots 41 to 96: pegs, string and signs that say SOLD
    R(c,120,88,160,110,'#8a6142');noise(c,120,88,160,110,['#7a5638','#9a7050','#5a8a44'],170)
    for x in(120,133,146,159):c.line(x,88,x,109,'#f4efe6')
    for y in(88,98,109):c.line(120,y,159,y,'#f4efe6')
    for x in(125,138,151):
        for y in(92,102):R(c,x,y,x+4,y+2,'#c8323b');c.px(x+1,y+2,'#5e3f28')
    # part 8: the watch shed of the back row with its screens and cameras along the lanes, and the topping-out wreath on the hook of the crane
    R(c,38,14,49,22,'#8a6142');tall(38,14,49,22,4);R(c,37,12,50,15,'#1d4a30');R(c,40,17,47,20,'#1b1b22')
    for x in(41,43,45):c.px(x,18,'#a8d6ff');c.px(x+1,19,'#a8d6ff')
    for x,y in((17,25),(33,25),(63,25),(17,51),(49,51)):c.line(x,y-6,x,y,'#c9ced6');R(c,x-1,y-7,x+1,y-6,'#f4efe6');c.px(x+1,y-6,'#c8323b')
    for x in(108,113,118):c.line(x,48,x+3,42,'#e8c088');c.line(x+3,42,x+6,48,'#cc9450')
    c.line(110,41,120,41,'#a0703a')
    c.ell(130,50,4,3,'#2e7a3e');c.ell(130,50,2,1,'#4f463e');c.px(127,49,'#c8323b');c.px(133,51,'#c8323b');c.line(128,54,128,57,'#f2c14e');c.line(132,54,132,57,'#ee7ab4')
    # part 9: the communal lawn with its signs, its chain and the square prints that stop in the middle; the lounge, the kite and the glass lift in the last field
    R(c,37,52,48,62,'#52a84a')
    for y in range(52,63,2):c.line(37,y,48,y,'#94d26a')
    for x in range(36,50,3):c.px(x,51,'#f4efe6');c.px(x,63,'#f4efe6')
    for y in(54,57,60):c.px(36,y,'#f4efe6');c.px(49,y,'#f4efe6')
    for x,y in((38,53),(46,53),(38,60),(46,60)):R(c,x,y-1,x+1,y,'#c8323b');c.px(x,y+1,'#474d58')
    for x,y in((41,52),(42,54),(41,56)):R(c,x,y,x+1,y,'#1d4a30')
    R(c,41,58,44,60,'#1d4a30');R(c,42,59,43,59,'#26331f')
    R(c,84,6,88,13,'#9aa3ad');R(c,85,7,87,12,'#a8d6ff');c.line(86,7,86,12,'#2b2f36');c.line(86,2,86,5,'#474d58');c.px(86,3,'#f2c14e')
    for x,k in((76,'#ee7ab4'),(80,'#2db3a6'),(91,'#9a6dcf')):c.ell(x+1,25,2,1,'#c49a22');R(c,x,23,x+2,24,k)
    c.poly([(77,5),(80,8),(77,12),(74,8)],'#3b6fd1');c.line(77,12,81,17,'#f4efe6');c.px(76,8,'#f2c14e');c.px(78,8,'#f2c14e')
    for x in(74,79,84,89,94):c.px(x,28,'#c8323b');c.px(x+1,28,'#fbf7ee')
    # the turning loop of the 11 at the bottom left; the bus stop is finished, the shelter is on order
    c.ell(21,97,15,9,'#34373c');c.ell(21,98,8,4,'#52a84a');R(c,14,88,28,96,'#a2967f');R(c,15,92,27,95,'#34373c');R(c,16,93,26,94,'#9fd3ff');c.line(29,88,29,96,'#9aa3ad');R(c,28,86,31,88,'#9a6dcf')
    for x,y in((2,90),(4,104),(40,90),(42,104),(86,92),(86,104),(71,8),(71,26),(98,52),(99,10),(156,30),(140,30),(128,30),(74,54)):tree(c,x,y,1 if y<60 else 2)
    return c
def car(col):
    c=C(16,8);R(c,1,3,15,7,col);R(c,4,1,12,4,col);R(c,5,2,8,4,'#9fd3ff');R(c,9,2,11,4,'#9fd3ff');c.ell(4,7,1,1,K);c.ell(12,7,1,1,K);c.px(15,4,'#f2e6a0');c.outline();return c
def pigeon(f):
    c=C(7,6);c.ell(3,3,2,1,'#7d8aa0');c.ell(1,2,1,1,'#7d8aa0');c.px(0,2,'#c9a0a0');c.px(1,1,K)
    if f:c.px(2,5,'#c8323b');c.px(4,5,'#c8323b')
    else:c.px(3,5,'#c8323b');c.px(3,4,'#c8323b')
    return c
out={'block':uri(img(depth(block()))),'square':uri(img(depth(square()))),'street':uri(img(depth(street()))),
 'car1':uri(img(depth(car('#3b6fd1')))),'car2':uri(img(depth(car('#c8323b')))),'car3':uri(img(depth(car('#e9e3c8')))),'pg0':uri(img(depth(pigeon(0)))),'pg1':uri(img(depth(pigeon(1)))),'city':uri(img(depth(city()))),'hafenost':uri(img(depth(hafenost()))),'trades':uri(img(depth(trades()))),'tfar':uri(img(depth(far()))),'stadtalt':uri(img(depth(stadtalt()))),'hofamstadt':uri(img(depth(hofamstadt()))),'berggalgen':uri(img(depth(berggalgen()))),'weinburging':uri(img(depth(weinburging())))}
import os
json.dump(out,open(os.environ.get('MAPS_OUT','/home/claude/art/maps.json'),'w'))
if __name__=='__main__':
    for n in('block','square','street','city','hafenost','trades','tfar','stadtalt','hofamstadt','berggalgen','weinburging'):
        im=Image.open(io.BytesIO(base64.b64decode(out[n].split(',')[1])));im.resize((640,440),0).save(f'/tmp/map_{n}.png')
    print({k:len(v) for k,v in out.items()})
