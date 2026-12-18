"""V3 Hafenost (R1 part 3): the areas against the beaten faction (290-320).
Berth 4 Night Quay: the Night Shift Union's quay, for heroes who beat Brunhilde and work for management now.
Hall B Sorting Centre: Logistics Management's sorting hall, for heroes who beat Kevin and stand with the union."""
from px import *
Y='#f2c14e';R='#c8323b';W='#f4efe6';G='#9aa3ad';DG='#5a5f6b';STEEL='#c9ced6';OR='#e08a2a';BL='#3b6fd1';ICE='#9fd3ff';SEA='#2a5a8a'
def cranehook():
    # a heavy crane hook with opinions: yellow-and-black striped block, the hook below, one raised steel eyebrow
    c=C(24,24);c.rect(10,0,13,3,DG);c.rect(6,3,17,11,Y);c.shade(cols={Y})
    for x in(6,10,14):c.line(x,11,x+3,3,K)
    c.rect(8,5,10,6,W);c.rect(13,5,15,6,W);c.px(9,6,K);c.px(14,6,K);c.line(12,3,16,4,K)
    c.rect(11,12,12,15,STEEL);c.ell(12,19,5,4,STEEL);c.rect(12,15,17,18,None)
    c.ell(12,19,2,1,None);c.px(7,21,STEEL)
    c.outline();return c
def lashing():
    # a ratchet lashing strap on overtime: orange webbing coiled like a spring, a steel ratchet for a face, a tired sweat drop
    c=C(24,24);col=OR
    for i,y in enumerate((4,9,14,19)):c.rect(3+i%2*2,y,19-i%2*2,y+2,col)
    c.shade(cols={col});c.line(4,6,18,6,dark(col,.7));c.line(6,11,16,11,dark(col,.7))
    c.rect(8,8,15,14,STEEL);c.rect(9,9,14,13,G);c.px(10,10,K);c.px(13,10,K);c.line(10,12,13,12,K)
    c.px(17,8,ICE);c.px(18,9,ICE);c.outline();return c
def foghorn():
    # a quayside foghorn that calls a meeting: a red horn on a post, a big round mouth, sound rings, sparks of static
    c=C(24,24);c.poly([(3,6),(13,9),(13,15),(3,18)],R);c.shade(cols={R});c.ell(3,12,2,6,dark(R,.6))
    c.rect(13,10,16,14,DG);c.rect(16,11,17,22,G);c.rect(13,21,20,23,DG)
    c.px(8,10,W);c.px(8,13,K);c.px(10,12,K)
    for x,y in((0,4),(1,2),(0,20),(1,22)):c.px(x,y,Y)
    c.px(19,6,ICE);c.px(21,4,ICE);c.px(20,8,W)
    c.outline();return c
def minutes():
    # the minutes of the last meeting: a stapled stack of paper, smouldering at one corner, an indignant underlined face
    c=C(24,24);c.rect(4,3,19,21,W);c.rect(6,1,21,19,'#e8e2d4');c.shade(cols={W,'#e8e2d4'})
    for y in(5,8,14,17):c.line(8,y,19,y,G)
    c.px(10,10,K);c.px(16,10,K);c.line(11,12,15,12,K);c.line(8,13,19,13,R)
    c.rect(7,1,8,3,DG);c.poly([(17,19),(21,15),(21,19)],'#e8643a');c.px(20,17,Y);c.px(22,13,'#8a8a8a');c.px(23,11,'#8a8a8a')
    c.outline();return c
def sorterarm():
    # a sorting arm that never blinks: a blue robot arm on a steel base, a gripper and one unblinking camera eye
    c=C(24,24);col=BL;c.rect(5,19,14,23,DG);c.rect(8,13,11,19,col);c.line(10,13,16,6,col);c.line(11,13,17,6,col)
    c.rect(15,4,20,8,col);c.shade(cols={col});c.ell(9,16,3,3,STEEL);c.ell(9,16,1,1,R);c.px(9,16,'#ff8a8a')
    c.line(20,8,22,11,STEEL);c.line(18,8,18,11,STEEL);c.px(17,5,W)
    c.outline();return c
def tapegun():
    # a parcel tape gun on commission: a red grip, a roll of brown tape, a toothy cutting edge for a grin
    c=C(24,24);c.ell(12,8,6,6,'#c9a070');c.ell(12,8,2,2,DG);c.shade(cols={'#c9a070'})
    c.rect(5,13,19,15,R);c.rect(13,15,17,22,R);c.shade(cols={R})
    for x in range(5,19,2):c.px(x,16,STEEL)
    c.px(9,7,K);c.px(15,7,K);c.px(9,6,W);c.px(15,6,W)
    c.line(19,10,21,8,'#c9a070');c.outline();return c
def shrinkwrap():
    # a shrink-wrap tunnel running hot: a steel tunnel with orange glow inside, a parcel half wrapped, heat shimmer above
    c=C(24,24);c.rect(2,8,21,20,STEEL);c.shade(cols={STEEL});c.rect(5,11,18,20,'#2b2f35');c.rect(6,12,17,19,'#e8643a');c.rect(8,14,15,19,Y)
    c.rect(9,15,14,19,'#c9a070');c.px(10,16,K);c.px(13,16,K);c.line(10,18,13,18,K)
    for x in(6,11,16):c.px(x,5,'#e8643a');c.px(x+1,3,Y)
    c.rect(1,20,22,22,DG);c.outline();return c
def dashboard():
    # the live performance dashboard: a wall screen of red and green graphs, a smug little face in the corner, lightning in the cables
    c=C(24,24);c.rect(1,3,22,17,'#2b3440');c.shade(cols={'#2b3440'});c.rect(2,4,21,16,'#1a1f2a')
    c.line(3,14,7,10,'#5fb86c');c.line(7,10,10,12,'#5fb86c');c.line(10,12,14,6,'#5fb86c');c.line(14,6,20,14,R)
    c.rect(16,4,20,7,BL);c.px(17,5,W);c.px(19,5,W);c.line(17,6,19,6,K)
    c.rect(10,18,13,21,DG);c.rect(7,21,16,22,DG);c.px(4,19,ICE);c.px(5,21,ICE);c.px(19,19,ICE);c.px(20,21,W)
    c.outline();return c
M8={'cranehook':cranehook(),'lashing':lashing(),'foghorn':foghorn(),'minutes':minutes(),'sorterarm':sorterarm(),'tapegun':tapegun(),'shrinkwrap':shrinkwrap(),'dashboard':dashboard()}
if __name__=='__main__':sheet([(n,c.export()) for n,c in M8.items()],scale=8,cols=4,path='/tmp/mons7.png')
