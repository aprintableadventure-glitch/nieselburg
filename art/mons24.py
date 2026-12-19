"""Trade grounds (step 7, stage 3 part 2): The Depths: The Harbour Basin, where the town canal comes out into the old harbour (400-460), on the far grounds map.
A shopping trolley that learned to swim, a shoal of lost car keys, the ferry that sank in 1974, and the small end boss: Old Ironjaw, the pike under the harbour crane."""
from px import *
W='#f4efe6';G='#9aa3ad';DG='#5a5f6b';Y='#f2c14e';OR='#e08a2a';R='#c8323b';WAT='#1f4a5e';WAT2='#2e6a80';FOAM='#cfe6f7';RUST='#a0503a';PIKE='#5d7a3a';PIKE2='#8aa65a';BELLY='#d8d8b0'
def swimtrolley():
    # a supermarket trolley that learned to swim: wire basket tipped forward like a head, two wheels kicking like flippers,
    # weed hanging off the handle, a single red eye where the coin slot is, water line across the middle
    c=C(24,24)
    for x in range(5,20,2):c.line(x,6,x+2,15,G)
    for y in range(6,16,3):c.line(5,y,20,y,G)
    c.line(4,5,21,5,DG);c.line(20,5,22,2,DG);c.rect(21,1,23,2,R)
    c.px(7,9,R);c.px(7,8,K)
    c.line(21,3,21,8,'#3d8a3a');c.line(22,3,23,7,'#3d8a3a')
    c.ell(7,18,2,2,DG);c.ell(17,18,2,2,DG);c.px(7,18,G);c.px(17,18,G)
    c.line(0,16,23,16,WAT2)
    for x in range(0,24):
        if c.get(x,17) is None:c.px(x,17,WAT)
    for (x,y) in((2,15),(12,15),(19,15)):c.px(x,y,FOAM)
    c.outline();return c
def keyshoal():
    # a shoal of lost car keys swimming together in the shape of one big fish: brass and steel keys for scales,
    # a key fob for the eye blinking red, a keyring for the mouth, little bubbles in front
    c=C(24,24)
    c.ell(11,12,8,5,WAT2)
    for (x,y,col) in((5,10,Y),(8,9,G),(11,9,Y),(14,9,G),(6,13,G),(9,12,Y),(12,12,G),(15,12,Y),(8,15,Y),(11,15,G),(14,15,Y)):
        c.line(x,y,x+2,y,col);c.px(x,y-1,col)
    c.poly([(19,12),(23,7),(23,17)],G)
    c.rect(3,10,5,12,K);c.px(4,11,R)
    c.ell(2,14,1,1,Y);c.px(2,14,None)
    for (x,y) in((0,8),(1,5),(0,2)):c.px(x,y,FOAM)
    c.outline();return c
def sunkferry():
    # the ferry that sank in 1974, back up: a rusty little car ferry nose up out of the water, ramp hanging open like a jaw,
    # portholes for eyes glowing, barnacles and weed, a lifebelt still on the rail
    c=C(24,24)
    c.poly([(2,20),(4,8),(20,4),(23,14),(22,20)],RUST);c.shade(cols={RUST})
    c.rect(8,4,17,8,W);c.rect(9,5,16,7,'#cfd4da')
    c.ell(10,11,1,1,'#ffe08a');c.ell(15,10,1,1,'#ffe08a')
    c.poly([(2,20),(0,13),(4,14)],DG);c.line(1,15,3,19,'#2b2f35')
    c.ell(19,12,2,2,R);c.px(19,12,None)
    for (x,y) in((6,16),(12,17),(17,16),(20,18)):c.px(x,y,'#c9ced6')
    c.line(5,18,7,15,'#3d8a3a');c.line(14,19,15,16,'#3d8a3a')
    c.rect(0,20,23,23,WAT);c.line(0,20,23,20,WAT2)
    for x in range(1,24,5):c.px(x,21,FOAM)
    c.outline();return c
def ironjaw():
    # Old Ironjaw, the pike under the harbour crane: a huge old pike rising out of black water, long jaw full of teeth
    # and a whole tackle shop of lost hooks and lures hanging from it, one cloudy eye, a crane hook stuck in its back fin
    c=C(24,24)
    c.poly([(1,12),(8,4),(18,6),(23,14),(18,20),(6,19)],PIKE);c.shade(cols={PIKE})
    for (x,y) in((9,8),(13,9),(16,11),(11,13),(15,15),(8,15)):c.px(x,y,PIKE2)
    c.poly([(6,19),(18,20),(14,17),(8,17)],BELLY)
    c.line(1,12,8,13,K);c.line(2,12,7,12,W);c.px(3,13,W);c.px(5,13,W)
    c.ell(6,8,1,1,'#e8e4c8');c.px(6,8,'#9aa3ad')
    c.line(3,13,3,16,G);c.px(3,17,Y);c.line(6,13,7,17,G);c.px(7,18,R);c.line(5,13,5,15,G);c.px(5,16,OR)
    c.line(14,5,15,1,DG);c.line(15,1,17,1,DG);c.px(14,4,Y)
    c.rect(0,21,23,23,'#10202a');c.line(0,21,23,21,WAT2)
    for x in range(2,24,6):c.px(x,22,FOAM)
    c.outline();return c
M25={'swimtrolley':swimtrolley(),'keyshoal':keyshoal(),'sunkferry':sunkferry(),'ironjaw':ironjaw()}
if __name__=='__main__':sheet([(n,c.export()) for n,c in M25.items()],scale=8,cols=4,path='/tmp/art/mons24.png')
