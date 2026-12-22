"""V3 Berggalgen (R4 part 1, 22.12.2026): foes of the arrival area in front of the university, where the 6 stops (24x24, Classic look)."""
from px import *
Y='#f2c14e';R='#c8323b';W='#f4efe6';STEEL='#9aa3ad';INK='#3b6fd1';GO='#cc6526';BRZ='#177d7d';VER='#2db3a6'
def exampapers():
    # a swarm of exam papers: loose sheets in a whirl, the one in front has a face and a very red mark
    c=C(24,24)
    c.poly([(1,3),(8,1),(10,8),(3,10)],'#d8ccbf');c.poly([(14,1),(21,3),(19,10),(12,8)],W);c.poly([(16,13),(23,12),(23,20),(17,20)],'#d8ccbf');c.poly([(0,14),(5,13),(6,20),(1,21)],W)
    for x,y in((4,4),(4,6),(15,4),(15,6),(19,15),(19,17),(2,16),(2,18)):c.line(x,y,x+3,y,STEEL)
    c.rect(6,8,17,22,'#fbf7ee');c.outline()
    c.rect(8,11,9,13,K);c.rect(13,11,14,13,K);c.line(7,9,10,10,K);c.line(12,10,15,9,K);c.line(9,16,14,16,K);c.px(8,17,K);c.px(15,17,K)
    c.rect(12,18,12,21,R);c.line(12,18,15,18,R);c.line(12,19,14,19,R);c.line(7,19,10,19,INK);c.line(7,21,10,21,INK);return c
def oldbackpack():
    # a rucksack that has been a student for longer than most professors: zip mouth, strap arms, a rolled mat on top
    c=C(24,24);B='#2c4ba6'
    c.rect(4,1,19,4,VER);c.rect(4,2,5,3,'#70dcc9');c.rect(18,2,19,3,'#177d7d')
    c.rect(4,6,19,20,B);c.rect(5,5,18,5,B);c.shade(cols={B});c.rect(5,14,18,20,'#1b2550')
    c.rect(7,8,9,10,W);c.rect(14,8,16,10,W);c.px(8,10,K);c.px(15,10,K);c.line(6,7,9,7,K);c.line(14,7,17,7,K)
    for x in range(6,18):c.px(x,14,Y if x%2 else K)
    c.rect(8,16,12,18,R);c.px(15,17,W);c.px(16,18,Y)
    c.rect(1,8,2,15,'#1b2550');c.rect(21,8,22,15,'#1b2550');c.rect(0,15,2,16,STEEL);c.rect(21,15,23,16,STEEL)
    c.rect(6,21,9,22,'#5e3f28');c.rect(14,21,17,22,'#5e3f28');c.outline();return c
def goulash():
    # the canteen pot from before the last reform: the goulash inside has grown a face, an arm and an opinion
    c=C(24,24)
    c.rect(3,12,20,21,STEEL);c.shade(cols={STEEL});c.rect(0,14,2,16,'#474d58');c.rect(21,14,23,16,'#474d58')
    c.ell(11,9,9,5,GO);c.ell(8,6,4,3,GO);c.ell(16,7,3,3,GO);c.rect(5,12,6,17,GO);c.rect(15,12,17,15,GO)
    c.rect(6,5,8,7,W);c.px(6,7,K);c.px(7,7,K);c.rect(14,6,16,8,W);c.px(14,8,K);c.px(15,8,K);c.line(7,11,16,11,K);c.px(9,12,W);c.px(13,12,W)
    c.px(11,5,'#8a3d16');c.px(18,10,'#8a3d16');c.px(4,9,'#f09440');c.px(11,8,'#f09440')
    c.line(20,3,22,9,'#c9ced6');c.rect(18,1,21,3,'#c9ced6');c.px(3,2,W);c.px(4,1,W);c.px(11,1,W);c.outline();return c
def facultyowl():
    # the bronze owl from the plinth, green with age, on its ninth energy drink: mortarboard, wide lamps for eyes, sparks
    c=C(24,24)
    c.ell(11,14,7,8,BRZ);c.rect(4,5,18,12,BRZ);c.shade(cols={BRZ});c.ell(11,17,4,4,VER)
    c.rect(2,3,20,4,'#2b2f36');c.rect(6,1,16,2,'#2b2f36');c.line(20,4,20,8,Y)
    c.ell(7,9,3,3,Y);c.ell(15,9,3,3,Y);c.rect(6,8,7,9,K);c.rect(15,8,16,9,K);c.poly([(10,11),(13,11),(11,14)],'#f09440')
    c.rect(2,13,3,19,'#0e4650');c.rect(19,12,20,15,'#0e4650');c.rect(19,16,22,21,R);c.rect(19,18,22,19,W)
    c.rect(7,22,9,23,Y);c.rect(13,22,15,23,Y);c.outline()
    for x,y in((1,8),(0,9),(1,10),(22,2),(23,3),(22,5)):c.px(x,y,'#faea9c')
    return c
M52={'exampapers':exampapers(),'oldbackpack':oldbackpack(),'goulash':goulash(),'facultyowl':facultyowl()}
if __name__=='__main__':sheet([(n,c.export()) for n,c in M52.items()],scale=8,cols=4,path='/tmp/mons51.png')
