"""Trade grounds (step 7, stage 2 part 4): The Compost Heap, The Worm Tunnels, the deeper gardening ground (300-360).
An earthworm the length of a bus shelter, a mole in a builder's hard hat, and the tangle of roots that holds the allotments together."""
from px import *
SOIL='#6b4a2e';DS='#3e2a1a';PINK='#d98a8a';PK2='#f2b0a8';Y='#e0b030';Y2='#f4d36a';GR='#5a7a3a';LG='#8cc26a';W='#f4efe6';RT='#a07a4a';RT2='#c9a070'
def tunnelworm():
    # a huge pink earthworm coiled out of a tunnel mouth: ringed body in an S curve, a band (clitellum) in darker pink,
    # a blunt head with two tiny eyes, crumbs of soil on it, the dark tunnel hole at its base
    c=C(24,24)
    c.ell(12,20,9,3,DS);c.ell(12,20,6,2,'#1e140c')
    for (x,y,r) in((9,18,3),(7,15,3),(8,11,3),(12,9,3),(16,8,3),(17,5,3)):c.ell(x,y,r,r,PINK)
    c.shade(cols={PINK})
    c.line(6,12,10,10,'#b86a6a');c.line(6,13,10,11,'#b86a6a')
    for (x,y) in((8,16),(7,13),(11,9),(15,7)):c.px(x,y,PK2)
    c.px(16,4,K);c.px(19,4,K);c.px(18,6,'#8a4a4a')
    for (x,y) in((10,7),(14,10),(6,17),(19,7)):c.px(x,y,SOIL)
    c.line(2,23,21,23,DS)
    c.outline();return c
def helmetmole():
    # a stout dark mole in a yellow builder's hard hat with a lamp, big pink digging claws held up,
    # a pink star nose, tiny squinting eyes, a hi-vis stripe across its chest, a pile of soil behind
    c=C(24,24)
    c.ell(18,20,5,3,SOIL)
    c.ell(11,14,7,7,'#3a3440');c.shade(cols={'#3a3440'})
    c.ell(11,6,6,3,Y);c.rect(5,7,17,8,Y);c.px(11,4,Y2);c.ell(11,5,1,1,W)
    c.line(8,10,9,10,K);c.line(13,10,14,10,K)
    c.ell(11,12,1,1,PINK);c.px(11,12,PK2)
    c.rect(5,15,17,16,'#e8e050');c.line(5,16,17,16,'#c0c0c0')
    c.ell(4,13,2,2,PINK);c.ell(18,13,2,2,PINK)
    for (x,y) in((2,11),(3,10),(4,10),(17,10),(18,10),(20,11)):c.px(x,y,PK2)
    c.rect(7,20,9,21,'#3a3440');c.rect(13,20,15,21,'#3a3440')
    c.line(2,23,22,23,DS)
    c.outline();return c
def rootball():
    # the tangle of roots under plot 7: a knot of brown roots shaped like a fist, two glowing knothole eyes,
    # a carrot and a potato caught in it, a few leaves sprouting on top, roots spreading out into the soil
    c=C(24,24)
    c.ell(12,12,8,7,RT);c.shade(cols={RT})
    for (a,b,x,y) in((5,8,11,4),(13,4,19,9),(4,15,9,19),(15,18,20,14),(7,6,17,17),(17,6,6,17)):c.line(a,b,x,y,'#7a5634')
    c.ell(9,10,1,1,'#1e140c');c.ell(15,10,1,1,'#1e140c');c.px(9,10,Y2);c.px(15,10,Y2)
    c.line(9,15,15,15,'#1e140c')
    c.poly([(17,13),(20,12),(18,16)],'#e07a2a');c.px(20,11,LG)
    c.ell(6,14,2,1,RT2)
    for (x,y) in((10,3),(12,2),(14,3),(11,4),(13,4)):c.px(x,y,LG)
    c.px(12,3,GR)
    for (a,b,x,y) in((4,19,1,23),(9,19,8,23),(15,19,16,23),(20,17,23,22)):c.line(a,b,x,y,'#7a5634')
    c.line(0,23,23,23,DS)
    c.outline();return c
M22={'tunnelworm':tunnelworm(),'helmetmole':helmetmole(),'rootball':rootball()}
if __name__=='__main__':sheet([(n,c.export()) for n,c in M22.items()],scale=8,cols=3,path='/tmp/mons21.png')
