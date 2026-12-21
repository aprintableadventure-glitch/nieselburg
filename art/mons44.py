"""V3 Hofamstadt (R3 part 3, 21.12.2026): the factions' second areas (24x24, Classic look).
The Old High Street (Pub Regulars): shops that never changed and now refuse to. Phase One Lofts (Riverside Lofts): the finished building and
its amenities, which have never been used and are looking for somebody to use them on."""
from px import *
Y='#f2c14e';R='#c8323b';W='#f4efe6';STEEL='#9aa3ad';WOOD='#b58a62';TEAL='#2db3a6';GRN='#2e7a3e';BD='#474d58'
def gummachine():
    # a red gumball machine on its iron foot, the glass globe full of old gumballs, the coin slot as a tight mouth
    c=C(24,24);c.rect(10,18,13,21,BD);c.rect(6,21,17,22,BD);c.rect(6,12,17,18,R);c.shade(cols={R,BD});c.ell(12,6,7,6,'#a8d6ff')
    for i,(x,y) in enumerate(((8,9),(11,10),(14,9),(16,7),(7,6),(10,7),(13,7),(12,4),(15,4),(9,4))):c.rect(x,y,x+1,y+1,(Y,R,'#52a84a','#3b6fd1','#ee7ab4')[i%5])
    c.rect(8,0,15,1,R);c.px(7,3,W);c.px(8,2,W)
    c.rect(8,13,9,14,W);c.rect(14,13,15,14,W);c.px(9,14,K);c.px(14,14,K);c.line(7,12,10,13,K);c.line(13,13,16,12,K);c.rect(9,16,14,17,K);c.rect(11,16,12,16,Y);c.outline();return c
def shopdummy():
    # a tailor's dummy from the window of the closed outfitter: no head to speak of, a price tag for an eye, still in the 1974 suit
    c=C(24,24);c.rect(11,17,12,21,WOOD);c.line(7,22,11,20,WOOD);c.line(16,22,12,20,WOOD);c.ell(12,4,3,3,'#e8c088');c.poly([(6,8),(18,8),(16,18),(8,18)],'#8a6142');c.shade()
    c.poly([(10,8),(14,8),(12,13)],W);c.line(12,8,12,12,R);c.line(5,9,1,14,'#8a6142');c.line(5,10,1,15,'#8a6142');c.line(19,9,22,4,'#8a6142');c.line(19,10,22,5,'#8a6142')
    c.px(11,4,K);c.px(13,4,K);c.line(10,2,11,3,K);c.line(14,2,13,3,K);c.line(11,6,13,6,K);c.rect(14,14,17,16,Y);c.px(15,15,R);c.outline();return c
def breadoven():
    # the old baker's brick oven, open door for a mouth with the fire inside, two loaves on top, steam
    c=C(24,24);c.rect(2,6,21,22,'#a85a3a');c.shade(cols={'#a85a3a'})
    for y in(9,13,17,21):c.line(3,y,20,y,'#8a3d16')
    c.rect(5,12,18,19,K);c.rect(6,16,17,19,'#cc6526')
    for x,h in((7,3),(10,5),(13,4),(16,3)):c.line(x,19,x,19-h,'#f09440');c.line(x,19,x,20-h,Y)
    c.rect(5,8,8,10,Y);c.rect(15,8,18,10,Y);c.px(7,10,K);c.px(16,10,K);c.line(4,6,9,8,K);c.line(19,6,14,8,K)
    c.ell(7,4,3,1,'#cc9450');c.ell(16,4,3,1,'#cc9450');c.px(11,2,W);c.px(12,0,W);c.outline();return c
def closingsale():
    # a shopfront under a red banner: EVERYTHING MUST GO, for the fortieth year; icicles hang from the awning
    c=C(24,24);c.rect(2,7,21,22,'#4a7ea6');c.shade(cols={'#4a7ea6'});c.rect(0,1,23,6,R)
    for x in(2,5,8,11,14,17,20):c.rect(x,3,x+1,4,W)
    for x in range(2,22,4):c.rect(x,7,x+1,8,W);c.px(x,9,'#a8d6ff');c.px(x,10,'#a8d6ff')
    c.rect(4,11,9,15,Y);c.rect(14,11,19,15,Y);c.rect(6,12,7,14,K);c.rect(15,12,16,14,K);c.line(3,10,9,11,K);c.line(20,10,14,11,K)
    c.rect(7,18,16,22,K);c.rect(9,18,10,19,W);c.rect(13,18,14,19,W);c.outline();return c
def videobell():
    # a video doorbell on its bracket, one huge lens, a teal ring that lights up before you arrive
    c=C(24,24);c.rect(6,1,17,22,BD);c.shade(cols={BD});c.rect(7,2,16,14,'#2b2f36');c.ell(12,8,4,4,W);c.ell(11,8,2,2,TEAL);c.rect(11,8,11,9,K);c.px(10,6,W);c.line(7,3,11,4,K);c.line(16,3,13,4,K)
    c.ell(12,18,3,3,TEAL);c.ell(12,18,1,1,W)
    for x,y in((2,6),(1,8),(2,10),(21,6),(22,8),(21,10)):c.px(x,y,'#70dcc9')
    c.outline();return c
def rowerg():
    # a rowing machine reared up like a mantis, flywheel for a head, the handle on its chain ready to swing
    c=C(24,24);c.poly([(2,18),(22,14),(22,16),(2,20)],STEEL);c.ell(7,9,6,6,BD);c.shade(cols={STEEL,BD});c.ell(7,9,4,4,'#2b2f36')
    c.rect(4,7,5,9,TEAL);c.rect(9,7,10,9,TEAL);c.px(5,8,K);c.px(9,8,K);c.line(3,5,6,7,K);c.line(11,5,8,7,K);c.line(5,12,9,12,W)
    c.rect(14,12,19,14,R);c.line(13,8,20,3,'#c9ced6');c.line(20,1,22,5,WOOD);c.line(21,1,23,5,WOOD);c.line(3,20,2,23,BD);c.line(20,17,21,23,BD);c.outline();return c
def outdoorkitchen():
    # an outdoor kitchen in steel, the hood up like an open mouth, blue-white sparks instead of flames, the price sticker still on
    c=C(24,24);c.rect(2,12,21,20,'#c9ced6');c.poly([(3,9),(6,2),(18,2),(21,9)],STEEL);c.shade(cols={'#c9ced6',STEEL});c.rect(4,9,20,11,K)
    for x in(6,10,14,18):c.px(x,10,Y);c.px(x+1,9,'#a8d6ff')
    c.rect(7,4,9,6,W);c.rect(14,4,16,6,W);c.px(8,6,K);c.px(15,6,K);c.line(6,3,10,4,K);c.line(17,3,13,4,K)
    for x in(4,8,12):c.ell(x+1,14,1,1,BD)
    c.rect(16,14,20,17,Y);c.line(17,15,19,16,R);c.rect(3,21,5,22,K);c.rect(18,21,20,22,K);c.line(0,8,1,5,Y);c.line(1,5,0,3,Y);c.line(23,7,22,5,Y);c.outline();return c
def concierge():
    # a marble reception desk with a brass bell for a nose, a headset, and other people's parcels stacked behind it
    c=C(24,24);c.rect(13,1,20,6,WOOD);c.rect(4,3,12,8,'#cc9450');c.shade(cols={WOOD,'#cc9450'});c.rect(16,1,17,6,Y);c.rect(7,3,8,8,W)
    c.rect(1,9,22,11,W);c.rect(2,12,21,22,'#c9ced6');c.shade(cols={'#c9ced6'});c.line(4,21,9,13,STEEL);c.line(15,22,20,14,STEEL)
    c.rect(6,13,8,15,W);c.rect(14,13,16,15,W);c.px(7,15,K);c.px(15,15,K);c.line(5,12,9,13,K);c.line(17,12,13,13,K);c.line(8,19,14,19,K);c.px(15,18,K)
    c.ell(18,8,2,1,Y);c.px(18,6,Y);c.outline();return c
M45={'gummachine':gummachine(),'shopdummy':shopdummy(),'breadoven':breadoven(),'closingsale':closingsale(),'videobell':videobell(),'rowerg':rowerg(),
     'outdoorkitchen':outdoorkitchen(),'concierge':concierge()}
if __name__=='__main__':sheet([(n,c.export()) for n,c in M45.items()],scale=8,cols=4,path='/tmp/mons44.png')
