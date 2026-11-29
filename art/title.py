"""Title screen (240x135, shown 4x) and the NIESELBURG logo, drawn with an own 5x7 pixel alphabet."""
import random,json
from px import *
from maps import img,uri
from hero import hero,FIX
from PIL import Image
G={'N':["1...1","11..1","11..1","1.1.1","1..11","1..11","1...1"],'I':["11111","..1..","..1..","..1..","..1..","..1..","11111"],
 'E':["11111","1....","1....","1111.","1....","1....","11111"],'S':[".1111","1....","1....",".111.","....1","....1","1111."],
 'L':["1....","1....","1....","1....","1....","1....","11111"],'B':["1111.","1...1","1...1","1111.","1...1","1...1","1111."],
 'U':["1...1"]*6+[".111."],'R':["1111.","1...1","1...1","1111.","1.1..","1..1.","1...1"],'G':[".111.","1...1","1....","1.111","1...1","1...1",".111."]}
def logo(word='NIESELBURG',s=2):
    w=len(word)*(5*s+s)+4;h=7*s+6;c=C(w,h)
    for i,ch in enumerate(word):
        for y,row in enumerate(G[ch]):
            for x,v in enumerate(row):
                if v=='1':
                    for dy in range(s):
                        for dx in range(s):
                            yy=y*s+dy;col='#fff1b0' if yy<2 else '#ffe6a0' if yy<7 else '#f2c14e' if yy<10 else '#d9a24b'
                            c.px(2+i*(6*s)+x*s+dx,2+yy,col)
    # drop shadow then outline
    g=[r[:] for r in c.g]
    for y in range(h):
        for x in range(w):
            if g[y][x] and y+2<h and x+1<w and not g[y+2][x+1]:c.px(x+1,y+2,'#5b3d22')
    c.outline();return c
def title():
    W,H=240,135;rnd=random.Random(3);c=C(W,H)
    sky=['#141827','#181d30','#1e2238','#262842','#2f2c4a','#3a3050','#463554','#523a58','#5e405c','#6a4660','#764c62']
    for i,col in enumerate(sky):c.rect(0,i*10,W-1,i*10+9,col)
    for _ in range(60):c.px(rnd.randrange(W),rnd.randrange(55),rnd.choice(['#e9ecef','#9aa3ad','#ffe6a0']))
    c.ell(200,22,6,6,'#e9e3c8');c.ell(202,20,5,5,'#2f2c4a')
    x=0
    while x<W:
        bw=rnd.randrange(14,30);bh=rnd.randrange(30,70);col=rnd.choice(['#1b1f2a','#20242f','#191c26']);c.rect(x,H-30-bh,x+bw,H-30,col)
        for wy in range(H-28-bh,H-34,5):
            for wx in range(x+2,x+bw-2,4):
                if rnd.random()<.25:c.rect(wx,wy,wx+1,wy+2,rnd.choice(['#c9a94a','#f2e6a0','#9fb8c2']))
        x+=bw+rnd.randrange(0,4)
    c.rect(0,H-30,W-1,H-1,'#24282e');c.rect(0,H-30,W-1,H-29,'#3a3f47')
    for x in range(0,W,10):c.line(x,H-14,x+5,H-14,'#c9b27a')
    for _ in range(40):x=rnd.randrange(W);y=rnd.randrange(H-28,H);c.line(x,y,x+2,y,'#2f343c')
    # street lamp with a cone of light
    c.line(64,H-30,64,H-78,'#5a5f6b');c.line(64,H-78,72,H-80,'#5a5f6b');c.rect(70,H-80,75,H-78,'#f2e6a0')
    for y in range(H-77,H-30):
        sp=(y-(H-77))//2
        for x in range(73-sp,74+sp):
            if (x+y)%2==0 and c.get(x,y)not in('#f2e6a0',):c.px(x,y,'#3a3a40' if y>H-30 else light(c.get(x,y) or '#24282e',.12))
    # rain
    for _ in range(140):x=rnd.randrange(W);y=rnd.randrange(H);c.line(x,y,x-1,y+3,'#5a6a80')
    # the hero in the light, a pigeon on the kerb
    h=hero();rows,pal=h.export(FIX)
    for y,r in enumerate(rows):
        for x,ch in enumerate(r):
            if ch!='.':c.px(62+x,H-54+y,pal[ch])
    c.ell(120,H-32,2,1,'#7d8aa0');c.ell(118,H-33,1,1,'#7d8aa0');c.px(117,H-33,'#c9a0a0')
    L=logo('NIESELBURG',2)
    for y in range(L.h):
        for x in range(L.w):
            if L.g[y][x]:c.px((W-L.w)//2+x,14+y,L.g[y][x])
    return c
out={'title':uri(img(title())),'logo':uri(img(logo('NIESELBURG',1)))}
json.dump(out,open('/home/claude/art/title.json','w'))
if __name__=='__main__':
    Image.open(__import__('io').BytesIO(__import__('base64').b64decode(out['title'].split(',')[1]))).resize((960,540),0).save('/tmp/title.png');print({k:len(v) for k,v in out.items()})
