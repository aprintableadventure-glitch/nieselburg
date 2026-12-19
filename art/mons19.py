"""Trade grounds (step 7, stage 2 part 2): The Depths, The Canal, the deeper fishing ground (300-360).
A lump of canal silt with ambitions, a pike that swallowed a bike lock, and the narrowboat nobody moored."""
from px import *
MUD='#5a4a32';MD2='#7a6644';W='#f4efe6';G='#9aa3ad';DG='#5a5f6b';ICE='#9fd3ff';R='#c8323b';GR='#5f8a4a';PK='#6f8a5a';Y='#e0b030'
def canalmud():
    # a lump of canal silt that wants more: a brown blob with a traffic cone stuck in its top, a wellie poking out of its side,
    # two small determined eyes, weed hanging off it, a puddle under it
    c=C(24,24)
    c.ell(12,15,10,7,MUD);c.ell(12,11,7,5,MUD);c.shade(cols={MUD})
    c.poly([(10,7),(14,7),(12,1)],'#e8762e');c.rect(10,4,14,4,W)
    c.rect(8,11,9,12,W);c.px(9,12,K);c.rect(15,11,16,12,W);c.px(15,12,K);c.line(7,10,9,10,K);c.line(17,10,15,10,K)
    c.line(9,16,15,16,K);c.px(10,15,MD2);c.px(14,15,MD2)
    c.rect(19,14,22,18,'#2f6a3a');c.rect(21,18,23,19,'#2f6a3a')
    for x in(4,7,12,17):c.line(x,18,x,21,GR)
    c.line(2,22,21,22,'#1e3a4a');c.line(4,23,19,23,'#163040')
    c.outline();return c
def lockpike():
    # a long green pike, open jaws with a yellow D-lock wedged in them, mean eye, stripy back, fins, splashes of cold water
    c=C(24,24)
    c.ell(13,13,10,4,PK);c.shade(cols={PK})
    for x in range(7,21,3):c.line(x,10,x+1,12,'#4a6a3a')
    c.poly([(22,13),(23,9),(23,17)],PK)
    c.poly([(3,11),(7,12),(7,14),(3,15),(1,13)],'#e6e0c8');c.line(2,13,7,13,K)
    c.rect(0,9,1,17,Y);c.rect(0,9,4,10,Y);c.rect(0,16,4,17,Y);c.px(1,12,DG)
    c.rect(8,11,9,12,W);c.px(8,12,R)
    c.poly([(12,17),(15,17),(13,20)],'#4a6a3a');c.poly([(14,9),(17,9),(16,6)],'#4a6a3a')
    for (x,y) in((5,5),(9,3),(19,4),(4,20),(20,21)):c.px(x,y,ICE)
    c.outline();return c
def narrowboat():
    # the narrowboat nobody moored: a long green boat with a red cabin roof, round portholes as eyes, a chimney with a puff,
    # a rope fender as a nose, silt and weed on the hull, dark water under it with frost
    c=C(24,24);hull='#2f5a3a'
    c.poly([(1,14),(22,14),(20,19),(3,19)],hull);c.shade(cols={hull})
    c.rect(4,8,19,13,'#7a2a2a');c.rect(3,7,20,7,R);c.shade(cols={'#7a2a2a'})
    c.ell(8,10,1,1,Y);c.px(8,10,K);c.ell(15,10,1,1,Y);c.px(15,10,K)
    c.rect(11,10,12,13,'#3a2418')
    c.rect(17,3,18,6,K);c.px(16,1,G);c.px(18,0,G);c.px(19,2,G)
    c.rect(0,13,1,16,'#b08a5a');c.px(0,14,'#8a6a44')
    c.line(3,16,20,16,Y)
    for x in(5,9,14,18):c.px(x,18,MUD);c.px(x+1,19,GR)
    c.line(0,21,23,21,'#1e3a4a');c.line(2,22,21,22,'#163040');c.line(0,23,23,23,'#0b1a22')
    for (x,y) in((2,20),(10,22),(21,20)):c.px(x,y,ICE)
    c.outline();return c
M20={'canalmud':canalmud(),'lockpike':lockpike(),'narrowboat':narrowboat()}
if __name__=='__main__':sheet([(n,c.export()) for n,c in M20.items()],scale=8,cols=3,path='/tmp/mons19.png')
