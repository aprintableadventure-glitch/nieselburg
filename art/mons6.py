"""V3 Hafenost (R1 part 2b): the two factions' second areas (270-290).
Night Shift Union: the picket line at the Hall A loading bays. Logistics Management: the automated cold store."""
from px import *
Y='#f2c14e';R='#c8323b';W='#f4efe6';G='#9aa3ad';DG='#5a5f6b';STEEL='#c9ced6';OR='#e08a2a';BL='#3b6fd1';ICE='#9fd3ff'
def flask():
    # a dented tartan thermos flask on a go-slow: cup for a hat, half-closed eyes, steam sighing out of its mouth
    c=C(24,24);col='#2f8a4a';c.rect(7,6,16,21,col);c.shade(cols={col})
    for y in(9,13,17):c.line(7,y,16,y,R)
    for x in(10,13):c.line(x,6,x,21,dark(col,.7))
    c.rect(6,2,17,5,DG);c.rect(8,0,15,1,G)
    c.line(9,10,10,10,K);c.line(13,10,14,10,K);c.px(9,11,W);c.px(14,11,W)
    c.line(10,14,13,14,K);c.px(17,14,'#d7ded9');c.px(19,13,'#d7ded9');c.px(20,11,'#d7ded9')
    c.rect(8,22,9,23,DG);c.rect(14,22,15,23,DG);c.outline();return c
def picketsign():
    # a hand-painted picket sign on a broom handle that chants back: ON STRIKE in red, an open shouting mouth
    c=C(24,24);c.rect(3,2,20,12,W);c.shade(cols={W});c.line(5,4,18,4,R);c.line(5,6,16,6,R)
    c.px(8,8,K);c.px(15,8,K);c.ell(12,10,2,1,K);c.px(12,10,'#a0503a')
    c.rect(11,13,12,22,'#b07a3a');c.rect(9,21,14,23,DG)
    c.px(1,3,Y);c.px(0,5,Y);c.px(22,3,Y);c.px(23,5,Y)
    c.outline();return c
def brazier():
    # an oil drum brazier keeping the picket warm: holes glowing orange, flames for hair, two coal eyes
    c=C(24,24);col='#4a4e54';c.rect(5,9,18,22,col);c.shade(cols={col})
    for y in(12,18):c.line(5,y,18,y,dark(col,.7))
    for x,y in((7,14),(11,15),(15,14),(9,20),(14,20)):c.px(x,y,OR)
    c.poly([(6,9),(8,2),(10,6),(12,0),(14,6),(16,3),(18,9)],'#e8643a');c.poly([(8,9),(10,5),(12,3),(14,5),(16,9)],Y)
    c.px(9,11,K);c.px(14,11,K);c.px(9,10,'#ff8a3a');c.px(14,10,'#ff8a3a')
    c.outline();return c
def rulebook():
    # the rulebook of 1974: a thick battered book, bookmarks everywhere, reading glasses, a frosty glare
    c=C(24,24);col='#7a2a2a';c.rect(4,3,19,21,col);c.rect(4,3,6,21,dark(col,.7));c.shade(cols={col})
    c.rect(19,4,20,20,W);c.line(20,5,20,19,'#d7ded9')
    c.rect(8,6,17,8,Y);c.line(9,7,16,7,dark(Y,.7))
    c.ell(10,12,2,2,ICE);c.ell(15,12,2,2,ICE);c.line(12,12,13,12,K);c.px(10,12,K);c.px(15,12,K)
    c.line(10,17,15,17,K);c.px(9,16,K);c.px(16,16,K)
    c.rect(9,0,10,3,'#5fb86c');c.rect(13,0,14,2,ICE);c.rect(16,1,17,3,OR)
    c.outline();return c
def scanback():
    # a barcode that scans you back: a white label with bars, a red laser eye sweeping, little sticky feet
    c=C(24,24);c.rect(3,4,20,18,W);c.shade(cols={W})
    for x in(5,6,8,11,12,14,17,18):c.line(x,6,x,13,K)
    c.line(5,15,18,15,DG);c.ell(12,10,2,2,R);c.px(12,10,'#ff8a8a')
    c.line(0,10,2,10,'#ff5a5a');c.line(21,10,23,10,'#ff5a5a')
    c.rect(6,19,8,21,G);c.rect(15,19,17,21,G);c.outline();return c
def picker():
    # a squat orange picking robot with targets: a lifting arm, a little screen face, a progress bar it never fills
    c=C(24,24);col=OR;c.rect(4,10,19,20,col);c.shade(cols={col})
    c.rect(7,12,16,16,'#2b3440');c.px(9,13,'#5fb86c');c.px(14,13,'#5fb86c');c.line(10,15,13,15,'#5fb86c')
    c.rect(6,18,17,18,DG);c.rect(6,18,10,18,'#5fb86c')
    c.rect(11,3,12,9,G);c.line(12,3,17,3,G);c.rect(16,4,18,5,DG)
    c.ell(7,21,2,2,'#2b2f35');c.ell(16,21,2,2,'#2b2f35');c.px(7,21,G);c.px(16,21,G)
    c.outline();return c
def conveyor():
    # a conveyor belt on the fast track: rollers, a parcel riding on top, sparks from the motor, a grin painted on
    c=C(24,24);c.rect(1,12,22,16,'#2b2f35')
    for x in range(2,22,4):c.ell(x+1,14,1,1,G)
    c.rect(1,11,22,11,DG);c.rect(3,17,4,22,DG);c.rect(19,17,20,22,DG)
    c.rect(7,4,16,10,'#c9a070');c.rect(11,4,12,10,'#d9b45a');c.px(9,6,K);c.px(14,6,K);c.line(9,8,14,8,K)
    for x,y in((0,8),(2,6),(21,6),(23,8),(22,4)):c.px(x,y,ICE)
    c.px(1,7,W);c.outline();return c
def orgchart():
    # the new org chart: a flip-chart of boxes and arrows, the top box with a cold little face, a crown of sticky notes
    c=C(24,24);c.rect(3,3,20,18,W);c.shade(cols={W})
    c.rect(9,4,14,7,BL);c.px(10,5,ICE);c.px(13,5,ICE);c.line(11,6,12,6,K)
    c.line(11,8,11,10,K);c.line(5,10,18,10,K)
    for x in(4,10,16):c.rect(x,11,x+3,13,G);c.line(x+1,13,x+1,15,K)
    c.rect(4,15,7,17,DG);c.rect(16,15,19,17,DG)
    c.line(5,19,3,23,DG);c.line(18,19,20,23,DG);c.line(11,19,11,23,DG)
    c.rect(8,0,9,2,Y);c.rect(11,0,12,2,'#5fb86c');c.rect(14,0,15,2,'#f08a4b')
    c.outline();return c
M7={'flask':flask(),'picketsign':picketsign(),'brazier':brazier(),'rulebook':rulebook(),'scanback':scanback(),'picker':picker(),'conveyor':conveyor(),'orgchart':orgchart()}
if __name__=='__main__':sheet([(n,c.export()) for n,c in M7.items()],scale=8,cols=4,path='/tmp/mons6.png')
