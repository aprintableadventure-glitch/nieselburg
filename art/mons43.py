"""V3 Hofamstadt (R3 part 2, 21.12.2026): the two faction areas and their leaders (24x24, Classic look).
The Beer Garden (Pub Regulars): tables, mats and stories that have sat there too long. The Show Flat (Riverside Lofts): fittings that sell
themselves. Leaders: Head Regular Xaver and Loft Curator Clarissa."""
from px import *
Y='#f2c14e';R='#c8323b';W='#f4efe6';STEEL='#9aa3ad';WOOD='#b58a62';BEER='#c49a22';TEAL='#2db3a6';GRN='#2e7a3e'
def beermat():
    # a round beer mat rolling on its edge, tally strokes all over the rim, a wet ring from a glass and a sour face
    c=C(24,24);c.ell(12,12,9,9,'#e8d4a0');c.shade(cols={'#e8d4a0'});c.ell(12,12,7,7,W);c.ell(14,14,4,4,'#d8ccbf');c.ell(14,14,3,3,W)
    for x in(8,10,12,14):c.line(x,5,x,7,R)
    c.line(7,7,15,5,R)
    c.rect(8,10,9,11,K);c.rect(14,10,15,11,K);c.line(7,9,10,10,K);c.line(13,10,16,9,K);c.line(10,15,14,15,K);c.px(9,16,K);c.px(15,16,K)
    for x,y in((1,18),(3,21),(22,19)):c.px(x,y,Y)
    c.outline();return c
def beerbench():
    # a folding beer bench reared up on its back legs, the seat split open like a jaw with a row of bent nails
    c=C(24,24);c.poly([(2,5),(20,1),(21,5),(3,9)],'#cc9450');c.poly([(3,13),(21,11),(21,15),(3,17)],'#cc9450');c.shade(cols={'#cc9450'})
    c.rect(17,5,20,12,WOOD)
    for x in(4,7,10,13):c.px(x,10,W);c.px(x+1,12,W)
    c.line(5,17,2,23,GRN);c.line(6,17,8,23,GRN);c.line(17,15,15,23,GRN);c.line(18,15,21,23,GRN);c.line(3,21,7,21,GRN)
    c.rect(6,5,7,6,K);c.rect(12,4,13,5,K);c.line(5,3,8,4,K);c.line(11,3,14,2,K);c.outline();return c
def stickfish():
    # a grilled river fish on its stick, still glowing, still furious about it
    c=C(24,24);c.line(3,22,20,3,'#8a6142');c.line(4,22,21,3,'#8a6142')
    c.ell(12,12,7,4,'#cc6526');c.poly([(17,10),(23,6),(22,17)],'#a0703a');c.shade(cols={'#cc6526','#a0703a'})
    for x in(10,13,16):c.line(x,9,x-1,15,'#5e3f28')
    c.rect(6,10,7,11,Y);c.px(6,11,K);c.line(5,8,8,9,K);c.line(4,14,8,14,K);c.px(6,15,W)
    for x,y in((8,3),(12,2),(9,5),(2,17),(16,21),(19,20)):c.px(x,y,'#f09440');c.px(x,y+1,Y)
    c.outline();return c
def floodstory():
    # the story of the big flood, told so often that it filled a one-litre mug: a wave stands up out of the foam and points at the high-water mark
    c=C(24,24);c.rect(5,10,16,22,'#4a7ea6');c.rect(17,12,20,13,W);c.rect(20,13,21,18,W);c.rect(17,18,20,19,W);c.shade(cols={'#4a7ea6'})
    c.rect(4,8,17,10,W);c.poly([(5,9),(7,1),(14,0),(11,4),(15,9)],'#7fb0d0');c.px(14,1,W);c.px(13,0,W);c.px(8,2,W)
    c.rect(7,13,8,14,W);c.rect(13,13,14,14,W);c.px(7,14,K);c.px(13,14,K);c.rect(9,17,12,19,K);c.line(5,16,6,16,R);c.line(15,16,16,16,R)
    for x,y in((1,6),(20,4),(2,14),(22,9)):c.px(x,y,'#a8d6ff');c.px(x,y+1,'#a8d6ff')
    c.outline();return c
def paintchart():
    # a fan of paint samples in forty shades of white, spread like a peacock, very sure that you picked the wrong one
    c=C(24,24)
    for i,(x,col) in enumerate(((1,'#d8ccbf'),(5,'#e8dcc0'),(10,W),(15,'#c9ced6'),(20,'#fbf7ee'))):c.poly([(x,2+abs(2-i)*2),(x+4,2+abs(2-i)*2),(13,21),(10,21)],col);c.line(x,2+abs(2-i)*2,11,20,STEEL)
    c.ell(11,17,4,4,TEAL);c.px(9,16,K);c.px(13,16,K);c.line(9,19,13,18,K)
    c.rect(3,6,4,6,R);c.rect(11,4,12,4,R);c.rect(18,6,19,6,R);c.outline();return c
def lawnbot():
    # a robot lawnmower on artificial grass, a tuft of green plastic behind it, a red light for an eye
    c=C(24,24);c.ell(12,13,10,6,'#474d58');c.rect(2,14,22,18,'#2b2f36');c.shade(cols={'#474d58','#2b2f36'});c.ell(14,10,5,2,TEAL)
    c.rect(4,12,8,14,K);c.rect(5,13,6,13,R);c.ell(6,19,2,2,K);c.ell(18,19,3,3,K);c.px(18,19,STEEL)
    c.line(1,17,1,20,'#c9ced6');c.line(3,17,2,20,'#c9ced6')
    for x in(0,4,9,13,22):c.line(x,23,x+1,21,'#52a84a')
    for x,y in((21,5),(23,8),(19,3)):c.px(x,y,'#94d26a')
    c.outline();return c
def moodshower():
    # a rain shower as wide as an umbrella, glowing in changing colours, sparks between the drops
    c=C(24,24);c.rect(17,2,19,22,STEEL);c.rect(8,2,18,3,STEEL);c.rect(2,4,15,7,'#c9ced6');c.shade(cols={STEEL,'#c9ced6'})
    for x,col in((2,'#ee7ab4'),(5,'#9a6dcf'),(8,TEAL),(11,Y),(14,'#ee7ab4')):c.rect(x,8,x+1,8,col)
    c.px(5,5,K);c.px(6,5,K);c.px(11,5,K);c.px(12,5,K);c.line(7,7,10,7,K)
    for x,y in((3,11),(6,14),(9,11),(12,15),(4,18),(8,19),(13,20)):c.px(x,y,'#7fb0d0');c.px(x,y+1,'#4a7ea6')
    c.line(10,13,8,16,Y);c.line(8,16,11,17,Y);c.line(11,17,9,21,Y);c.rect(15,12,21,15,'#2b2f36');c.px(17,13,TEAL);c.px(19,13,R);c.outline();return c
def archmodel():
    # the architect's white model of the whole riverbank on its board, tiny trees, tiny perfect people, and it looks down on you
    c=C(24,24);c.rect(1,18,22,21,WOOD);c.rect(3,6,9,17,W);c.rect(11,2,17,17,'#fbf7ee');c.rect(18,10,21,17,W);c.shade(cols={WOOD,W,'#fbf7ee'})
    for y in(9,12,15):c.line(4,y,8,y,'#a8d6ff')
    for y in(10,13,16):c.line(12,y,16,y,'#a8d6ff')
    c.rect(12,5,13,6,K);c.rect(15,5,16,6,K);c.line(11,4,13,4,K);c.line(15,3,17,3,K);c.line(13,8,16,8,K)
    c.ell(10,17,1,1,'#52a84a');c.ell(20,8,1,1,'#52a84a');c.px(19,17,R);c.px(5,18,TEAL)
    for x,y in((1,3),(21,2),(0,10)):c.px(x,y,'#a8d6ff')
    c.outline();return c
def xaver():
    # Head Regular Xaver: big old man with a white moustache, a green felt hat with a feather, a grey waistcoat full of badges, a mug
    c=C(24,24);skin='#e8b48c';c.ell(12,7,4,4,skin);c.rect(7,3,17,4,GRN);c.rect(9,0,15,3,GRN);c.line(15,2,18,0,W);c.px(10,6,K);c.px(14,6,K);c.rect(9,9,15,9,W);c.px(12,8,R)
    c.rect(6,11,17,19,'#6c7380');c.rect(11,11,12,19,W);c.shade(cols={'#6c7380'});c.px(8,13,Y);c.px(8,15,R);c.px(15,13,Y);c.px(15,15,W)
    c.rect(4,12,5,17,W);c.rect(18,12,19,15,W);c.rect(18,14,22,19,Y);c.rect(18,13,22,14,W)
    c.rect(8,20,11,22,'#5e3f28');c.rect(13,20,16,22,'#5e3f28');c.outline();return c
def clarissa():
    # Loft Curator Clarissa: white blazer, teal scarf, a blonde bob, a rolled-up plan under her arm and spotless trainers
    c=C(24,24);skin='#e8c4a0';c.ell(12,6,4,4,skin);c.ell(12,3,5,2,Y);c.rect(7,3,8,9,Y);c.rect(16,3,17,9,Y);c.px(10,6,K);c.px(14,6,K);c.line(11,8,13,8,R)
    c.rect(7,11,16,19,'#fbf7ee');c.shade(cols={'#fbf7ee'});c.rect(9,10,15,11,TEAL);c.rect(14,12,15,15,TEAL)
    c.rect(5,12,6,17,'#fbf7ee');c.rect(17,12,18,15,'#fbf7ee');c.line(1,18,8,14,'#7fb0d0');c.line(1,17,8,13,'#a8d6ff')
    c.rect(8,20,11,21,'#474d58');c.rect(13,20,16,21,'#474d58');c.rect(7,22,11,22,W);c.rect(13,22,17,22,W);c.outline();return c
M44={'beermat':beermat(),'beerbench':beerbench(),'stickfish':stickfish(),'floodstory':floodstory(),'paintchart':paintchart(),'lawnbot':lawnbot(),
     'moodshower':moodshower(),'archmodel':archmodel(),'xaver':xaver(),'clarissa':clarissa()}
if __name__=='__main__':sheet([(n,c.export()) for n,c in M44.items()],scale=8,cols=5,path='/tmp/mons43.png')
