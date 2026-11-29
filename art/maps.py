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
    c.ell(x,y+1,r,r,'#1f3a1d');c.ell(x,y,r,r,'#2e4a2b');c.ell(x-1,y-1,r-1,r-1,'#3d6b34');c.px(x-1,y-2,'#5a8a44')
def bush(c,x,y):
    c.ell(x,y,2,1,'#2e4a2b');c.px(x-1,y-1,'#36572f');c.px(x,y,'#c8323b');c.px(x+1,y-1,'#c8323b')
# ---------------- the block ----------------
def block():
    c=C(W,H);R(c,0,0,W,H,'#191c20')
    for x0 in(0,140):brick(c,x0,0,x0+20,96,'#3a3530','#2c2824');windows(c,x0+3,3,x0+18,94,lit=.35)
    R(c,0,96,W,99,'#30353c');c.line(0,96,W-1,96,'#454b54');asphalt(c,99,110,104)
    R(c,22,1,138,96,'#25292e')
    for y in range(2,96,4):c.line(22,y,137,y,'#202428')
    for x in range(22,138,4):
        for y in range(1,96):
            if (y//4)%2==(x//4)%2:c.px(x,y,'#202428')
    for x in range(22,138,2):c.px(x,1,'#8a6a44');c.px(x,95,'#8a6a44')
    for y in range(1,96,2):c.px(22,y,'#8a6a44');c.px(137,y,'#8a6a44')
    # the old boxing club behind the block
    R(c,26,5,75,38,'#3a3f47');R(c,26,5,75,21,'#2f343b')
    for y in range(6,21,2):c.line(26,y,74,y,'#353a42')
    c.line(26,21,74,21,'#4a515b');c.line(26,22,74,22,'#4a515b')
    R(c,59,7,73,12,'#1b1f27');windows(c,29,25,72,36,w=4,h=4,gx=7,gy=6,lit=.1);R(c,46,30,52,38,'#2b2420');c.px(51,34,'#c9b27a')
    # Mrs Annen's garden
    R(c,79,5,135,50,'#2e4a2b');noise(c,79,5,135,50,['#36572f','#26401f','#3d6b34'],700)
    for x in range(79,135,2):c.px(x,5,'#8a6a44');c.px(x,49,'#8a6a44')
    for y in range(5,50,2):c.px(79,y,'#8a6a44');c.px(134,y,'#8a6a44')
    for x,y in((84,10),(130,10),(85,45),(117,46),(96,12),(110,9)):bush(c,x,y)
    R(c,98,30,118,40,'#6b5434');noise(c,98,30,118,40,['#5b452c','#7a6a4a'],60)
    R(c,122,38,131,45,'#6b5434');c.poly([(121,38),(126.5,33),(132,38)],'#8a6a44');R(c,125,41,128,45,'#2b2420')
    # bins
    R(c,57,40,73,56,'#2a2e34')
    for i,col in enumerate(('#2f6b4a','#5a5f6b','#3b6fd1')):x=59+i*5;R(c,x,44,x+4,53,col);R(c,x,43,x+4,45,dark(col));c.px(x+1,53,K);c.px(x+3,53,K)
    # the front block with the Pruitt flat, the basement and three shops
    brick(c,24,57,137,95,'#2c3138','#262a30');R(c,24,57,137,59,'#3f4650')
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
    R(c,46,16,72,18,'#7d838d');R(c,47,18,71,25,'#4f6a7d');c.line(47,18,70,18,'#9fd3ff');R(c,48,22,70,23,'#8a6a44')
    for x in(47,59,70):c.line(x,18,x,24,'#9aa3ad')
    c.line(75,16,75,25,'#9aa3ad');c.ell(75,16,1,1,'#c8323b')
    R(c,35,37,119,88,'#2a2d31');c.rect(35,37,118,37,'#45494f');c.rect(35,87,118,87,'#45494f');c.rect(35,37,35,87,'#45494f');c.rect(118,37,118,87,'#45494f')
    for i in range(9):x=39+i*9;c.line(x,39,x,46,'#b8c0bb');c.line(x,79,x,86,'#b8c0bb')
    noise(c,36,38,118,87,['#2f3237','#26292d'],500)
    c.ell(77,62,12,12,'#5a5f6b');c.ell(77,62,10,10,'#3b6fa1');c.ell(77,62,8,8,'#4a80b4');c.ell(74,59,2,1,'#9fd3ff');c.ell(77,62,2,2,'#9aa3ad');c.px(77,61,'#9fd3ff')
    for x,col in((110,'#2f6b4a'),(118,'#6b4a2a'),(127,'#d7ded9')):R(c,x,22,x+7,30,col);R(c,x,22,x+7,23,dark(col));c.ell(x+3,26,1,1,K)
    R(c,139,19,149,30,'#2f5a3a');R(c,141,21,147,23,K)
    R(c,122,53,153,73,'#3a5a5a');R(c,122,53,153,55,'#4f7a7a');R(c,131,62,137,73,'#2b3f3f');R(c,141,58,148,64,'#9fd3ff')
    R(c,37,90,123,110,'#2c3138');R(c,37,90,123,91,'#4a515b')
    for i in range(6):R(c,40+i*13,99,50+i*13,104,'#4a5a6a');c.line(40+i*13,99,49+i*13,99,'#9fd3ff')
    for x,y in((15,30),(10,62),(22,82),(150,90),(140,102),(27,50)):tree(c,x,y)
    return c
# ---------------- the street ----------------
def street():
    c=C(W,H);R(c,0,0,W,H,'#3a3d42')
    for y in range(0,H,5):c.line(0,y,W-1,y,'#34373c')
    asphalt(c,37,55,46);R(c,0,36,W,37,'#454b54');R(c,0,55,W,56,'#454b54')
    R(c,15,5,70,35,'#3a2a2a');brick(c,15,5,70,35,'#4a2e2a','#3a2420');R(c,20,7,65,13,'#2f5a3a')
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
    for x,y in((8,20),(80,20),(152,20),(152,80),(8,90)):tree(c,x,y)
    return c
def car(col):
    c=C(16,8);R(c,1,3,15,7,col);R(c,4,1,12,4,col);R(c,5,2,8,4,'#9fd3ff');R(c,9,2,11,4,'#9fd3ff');c.ell(4,7,1,1,K);c.ell(12,7,1,1,K);c.px(15,4,'#f2e6a0');c.outline();return c
def pigeon(f):
    c=C(7,6);c.ell(3,3,2,1,'#7d8aa0');c.ell(1,2,1,1,'#7d8aa0');c.px(0,2,'#c9a0a0');c.px(1,1,K)
    if f:c.px(2,5,'#c8323b');c.px(4,5,'#c8323b')
    else:c.px(3,5,'#c8323b');c.px(3,4,'#c8323b')
    return c
out={'block':uri(img(block())),'square':uri(img(square())),'street':uri(img(street())),
 'car1':uri(img(car('#3b6fd1'))),'car2':uri(img(car('#c8323b'))),'car3':uri(img(car('#e9e3c8'))),'pg0':uri(img(pigeon(0))),'pg1':uri(img(pigeon(1)))}
json.dump(out,open('/home/claude/art/maps.json','w'))
if __name__=='__main__':
    for n in('block','square','street'):
        im=Image.open(io.BytesIO(base64.b64decode(out[n].split(',')[1])));im.resize((640,440),0).save(f'/tmp/map_{n}.png')
    print({k:len(v) for k,v in out.items()})
