"""App icon (27.12.2026): the hero with the broom in front of the night skyline of the title screen, 64x64 pixel art.
   python3 art/appicon.py hero.png   (hero.png: the plain 96x96 hero sprite, e.g. saved from heroImg() in the running game)
   writes src/icons/icon-<size>.png; tools/build.mjs copies them next to every built index.html"""
import sys
from PIL import Image,ImageDraw
S=64
im=Image.new('RGB',(S,S));d=ImageDraw.Draw(im)
for y,c in((0,'#1b2036'),(12,'#2a2a4a'),(24,'#43325a'),(36,'#643a5e'),(48,'#8a4a5c')):d.rectangle((0,y,S,S),fill=c)
d.ellipse((46,5,56,15),fill='#f4efc8');d.ellipse((43,3,53,13),fill='#1b2036')
for x,y in((6,5),(20,9),(34,3),(60,22),(12,17)):im.putpixel((x,y),(244,239,200))
for x0,x1,y in((0,13,30),(14,22,40),(44,51,36),(52,64,24)):
    d.rectangle((x0,y,x1,S),fill='#171b26')
    for wx in range(x0+2,x1-2,5):
        for wy in range(y+3,S,7):
            if (wx*7+wy*3)%5>1:d.rectangle((wx,wy,wx+1,wy+2),fill='#f2c14e' if (wx+wy)%3 else '#9fc0c8')
h=Image.open(sys.argv[1]).convert('RGBA');h=h.crop(h.getbbox()).crop((0,0,h.width,56))
im.paste(h,((S-43)//2,S-54),h)
for n in(180,192,512):
    # whole-number scaling first, so the pixels stay square; the last step only averages
    k=-(-n//S);im.resize((S*k,S*k),Image.NEAREST).resize((n,n),Image.BOX).save(f'src/icons/icon-{n}.png')
im.resize((32,32),Image.BOX).save('src/icons/icon-32.png')
