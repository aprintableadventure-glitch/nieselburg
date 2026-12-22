"""V3 Berggalgen (R4 part 9, 22.12.2026): the fourth grounds against the beaten faction, 400-440 (24x24, Classic look).
The Endless Plenary (Student Collective ground): a ballot box that wants a recount, a motion folded into a paper plane, a loudspeaker with feedback and the speakers' list.
The Grants Office (Lab Administration ground): a filing cabinet, a pneumatic post capsule, a shredder and the overhead projector."""
from px import *
Y='#f2c14e';R='#c8323b';W='#f4efe6';STEEL='#9aa3ad';LS='#c9ced6';BD='#474d58';OR='#f09440';BL='#3b6fd1';IC='#a8d6ff';GO='#c49a22'
def ballotbox():
    # a blue ballot box on short legs, a paper stuck in the slot, folded ballots for teeth
    c=C(24,24);c.rect(4,7,19,20,BL);c.rect(3,5,20,7,'#2c4ba6');c.rect(6,21,8,23,BD);c.rect(15,21,17,23,BD);c.shade()
    c.rect(7,5,16,5,K);c.poly([(9,5),(10,0),(15,1),(14,5)],W);c.line(11,2,13,3,R)
    c.rect(6,10,8,12,W);c.rect(15,10,17,12,W);c.px(8,12,K);c.px(15,12,K);c.line(5,9,8,10,K);c.line(18,9,15,10,K)
    c.rect(7,15,16,18,K)
    for x in(8,11,14):c.rect(x,15,x+1,16,W)
    c.rect(20,11,22,14,GO);c.line(21,9,21,10,LS)
    for x,y in((0,4),(1,17),(21,2),(21,19)):c.rect(x,y,x+1,y+1,W)
    c.outline();return c
def motionplane():
    # a paper plane coming straight in, the motion still readable on its wings
    c=C(24,24);c.poly([(1,5),(22,9),(12,14)],W);c.poly([(1,5),(12,14),(9,20)],LS);c.poly([(22,9),(12,14),(15,19)],'#d8ccbf');c.shade()
    c.line(4,6,7,7,BL);c.line(17,9,20,9,R);c.rect(9,8,11,10,Y);c.rect(14,9,16,11,Y);c.px(11,10,K);c.px(14,11,K);c.line(8,6,11,8,K);c.line(17,8,14,9,K)
    c.line(11,13,14,13,K)
    for y,w in((2,5),(13,3),(17,5),(21,4)):c.line(0,y,w,y,LS)
    c.outline();return c
def feedback():
    # a loudspeaker on a tripod, howling, the lower cone wide open
    c=C(24,24);c.rect(6,1,17,18,BD);c.shade();c.line(11,19,6,23,STEEL);c.line(12,19,17,23,STEEL);c.line(11,19,11,22,STEEL)
    c.ell(12,13,5,4,K);c.ell(12,13,3,2,'#97242c');c.px(12,13,R)
    c.rect(8,4,10,6,W);c.rect(14,4,16,6,W);c.px(10,6,K);c.px(14,6,K);c.line(7,3,10,4,R);c.line(17,3,14,4,R)
    for a,b in((4,8),(2,10)):c.line(a,b,a-1,b+4,Y);c.line(a-1,b+4,a,b+8,Y);c.line(23-a,b,24-a,b+4,Y);c.line(24-a,b+4,23-a,b+8,Y)
    c.outline();return c
def speakerslist():
    # a paper roll taller than a person, the names crossed out one by one, the end of it frozen to the floor
    c=C(24,24);c.rect(5,3,18,17,W);c.rect(3,1,20,4,'#d8ccbf');c.poly([(5,17),(18,17),(22,22),(2,22)],LS);c.shade()
    c.px(3,2,'#a0703a');c.px(20,2,'#a0703a')
    c.rect(7,7,9,9,Y);c.rect(14,7,16,9,Y);c.px(9,9,K);c.px(14,9,K);c.line(6,5,9,7,K);c.line(17,5,14,7,K)
    c.rect(8,12,15,14,K);c.px(9,12,W);c.px(12,12,W);c.px(15,12,W)
    for y in(16,18,20):c.line(7,y,16,y,BD);c.line(6,y,14,y,R)
    for x,y in((1,20),(22,19),(4,23),(19,23),(1,9),(22,10)):c.px(x,y,IC)
    c.outline();return c
def formcabinet():
    # a steel filing cabinet with one drawer out, folders for teeth, red tape round the middle
    c=C(24,24);c.rect(4,1,18,21,STEEL);c.rect(5,22,7,23,K);c.rect(15,22,17,23,K);c.shade();c.rect(5,2,17,3,LS)
    c.rect(6,5,9,8,W);c.rect(13,5,16,8,W);c.px(9,8,K);c.px(13,8,K);c.line(5,4,9,5,K);c.line(17,4,13,5,K)
    c.rect(5,11,17,14,K);c.rect(2,15,20,19,LS);c.rect(9,16,13,17,W);c.line(9,18,13,18,BD)
    for i,x in enumerate(range(6,17,3)):c.rect(x,12,x+1,14,[Y,W,'#52a84a',W][i])
    c.line(4,10,18,9,R);c.rect(20,5,22,7,W);c.rect(0,8,2,10,W);c.outline();return c
def tubemail():
    # a glass post capsule at full speed, felt rings at both ends, a rolled letter inside
    c=C(24,24);c.rect(5,7,18,16,IC);c.rect(2,6,5,17,'#97242c');c.rect(18,6,21,17,'#97242c');c.shade();c.rect(6,9,17,14,W)
    c.rect(8,9,10,11,W);c.rect(14,9,16,11,W);c.px(10,11,K);c.px(14,11,K);c.line(7,8,10,9,K);c.line(17,8,14,9,K);c.line(10,14,14,14,K);c.rect(11,15,13,16,R)
    c.line(7,7,12,7,W);c.px(3,8,'#e8636d');c.px(19,8,'#e8636d')
    for y,w in((3,8),(20,9),(22,5)):c.line(0,y,w,y,LS)
    c.outline();return c
def paperjaws():
    # an office shredder that has run hot: teeth in the slot, strips below, a flame at the back
    c=C(24,24);c.poly([(5,9),(18,9),(17,19),(6,19)],BD);c.rect(3,4,20,9,'#2b2f36');c.shade();c.rect(5,5,18,7,K)
    for x in range(5,18,2):c.px(x,5,LS);c.px(x+1,7,LS)
    c.poly([(8,5),(9,0),(15,0),(15,5)],W);c.line(10,2,13,2,R)
    c.rect(7,11,9,13,Y);c.rect(14,11,16,13,Y);c.px(9,13,K);c.px(14,13,K);c.line(6,10,9,11,R);c.line(17,10,14,11,R);c.px(18,8,'#52a84a')
    for i,x in enumerate(range(6,18,2)):c.line(x,18,x+(i%3)-1,22,[W,Y,W,IC][i%4])
    c.poly([(19,4),(21,0),(22,4)],OR);c.px(21,3,Y);c.poly([(1,5),(2,1),(4,4)],OR);c.px(2,4,Y);c.outline();return c
def overheads():
    # an overhead projector: a bright glass plate, a bent arm, a head that looks at you
    c=C(24,24);c.rect(2,13,18,21,STEEL);c.rect(4,22,6,23,K);c.rect(14,22,16,23,K);c.rect(17,4,18,13,BD);c.rect(8,2,18,5,BD);c.shade()
    c.rect(4,12,15,13,'#faea9c');c.poly([(9,6),(13,6),(15,11),(5,11)],'#faea9c');c.rect(8,6,13,6,W)
    c.rect(5,15,7,17,W);c.rect(12,15,14,17,W);c.px(7,17,K);c.px(12,17,K);c.line(4,14,7,15,K);c.line(15,14,12,15,K);c.line(6,19,13,19,K);c.px(8,20,W);c.px(11,20,W)
    c.line(7,3,0,0,Y);c.line(7,4,0,6,Y);c.rect(20,8,23,12,W);c.px(20,8,R);c.px(23,12,R);c.line(20,12,23,8,R);c.outline();return c
M59={'ballotbox':ballotbox(),'motionplane':motionplane(),'feedback':feedback(),'speakerslist':speakerslist(),'formcabinet':formcabinet(),'tubemail':tubemail(),'paperjaws':paperjaws(),'overheads':overheads()}
if __name__=='__main__':sheet([(n,c.export()) for n,c in M59.items()],scale=8,cols=4,path='/tmp/mons58.png')
