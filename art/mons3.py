from px import *
from mons import cat
from mons2 import person,P,SKIN,OLD,MT,MD,Y,R,W
# 0.83: a second common foe for every area
def roach():
    c=C(24,24);b='#6b4226'
    for x0,x1 in((8,4),(12,10),(16,18)):c.line(x0,17,x1,22,'#3a2414')
    c.ell(13,15,8,4,b);c.ell(5,14,3,3,b);c.shade()
    c.line(11,12,11,18,dark(b,.6));c.rect(3,11,7,11,R);c.px(8,10,R);c.px(9,9,R)
    c.line(3,12,0,7,'#3a2414');c.line(4,12,2,6,'#3a2414');c.px(3,14,W);c.outline();return c
def goose():
    c=C(24,24);c.poly([(16,13),(23,10),(22,16),(17,18)],W);c.ell(13,16,7,5,W);c.rect(5,5,7,14,W);c.ell(6,5,3,3,W);c.shade()
    c.poly([(0,6),(3,4),(3,7)],'#f08a4b');c.px(5,4,K);c.line(4,3,6,4,K)
    c.line(11,21,11,23,'#f08a4b');c.line(15,21,15,23,'#f08a4b');c.rect(10,23,12,23,'#f08a4b');c.rect(14,23,16,23,'#f08a4b');c.outline();return c
def toad():
    c=C(24,24);b='#5a7a3a';c.ell(12,16,9,5,b);c.ell(7,11,3,3,b);c.ell(15,11,3,3,b);c.rect(3,19,6,21,b);c.rect(17,19,20,21,b);c.shade()
    c.rect(6,10,8,11,Y);c.px(7,11,K);c.rect(14,10,16,11,Y);c.px(15,11,K);c.line(6,16,17,16,dark(b,.5))
    c.px(10,18,'#8aa85a');c.px(15,19,'#8aa85a');c.px(12,14,'#8aa85a');c.outline();return c
def kitten():return cat('#e9d8b4','#7be08a','#c9a070')
def leglad():return person('#c8323b','#3a3f47','#e9ecef',extra=[lambda c:(c.rect(4,10,6,16,SKIN),c.rect(17,10,19,16,SKIN),c.rect(2,16,8,17,MD),c.rect(1,15,1,18,K),c.rect(9,15,9,18,K))],post=[lambda c:c.line(12,9,16,9,K)])
def footy():return person('#5aa845','#3a3f47','#e9ecef',hair='#8a4a1f',extra=[lambda c:(c.ell(19,20,3,3,W),c.px(19,20,K),c.px(18,19,K),c.px(20,21,K))])
def alarm():
    c=C(24,24);b='#3b6fd1';c.rect(1,12,22,18,b);c.poly([(5,12),(8,7),(16,7),(19,12)],b);c.shade(lit=False)
    c.rect(8,8,11,11,'#9fd3ff');c.rect(13,8,16,11,'#9fd3ff');c.ell(6,19,2,2,K);c.ell(17,19,2,2,K);c.px(6,19,MD);c.px(17,19,MD)
    c.rect(0,13,1,14,'#f08a4b');c.rect(22,13,23,14,'#f08a4b');c.rect(11,4,12,6,R);c.px(9,3,Y);c.px(14,3,Y);c.px(8,5,Y);c.px(15,5,Y);c.outline();return c
def rollman():return person('#7d838d','#5a5f6b','#3a3f47',hair='#5b3d22',extra=[lambda c:[c.rect(16,y,20,y+2,W) for y in(8,11,14,17)]+[c.px(18,y+1,MT) for y in(8,11,14,17)]],post=[lambda c:c.line(12,9,15,9,K)])
def refill():return person('#f2c14e','#4a5a7a','#e9ecef',hair='#2b2420',extra=[lambda c:(c.rect(16,9,19,17,R),c.rect(16,9,19,10,W),c.line(18,4,18,8,W))])
def toddler():
    c=C(24,24);c.ell(12,8,4,4,SKIN);c.ell(12,5,4,2,'#d9a24b');c.rect(8,12,15,18,'#e05a9a');c.rect(9,19,11,21,'#3b6fd1');c.rect(13,19,15,21,'#3b6fd1')
    c.rect(6,13,7,16,SKIN);c.rect(16,13,17,16,SKIN);c.rect(9,22,11,22,W);c.rect(13,22,15,22,W);c.shade(cols={SKIN,'#e05a9a','#3b6fd1'},lit=True)
    c.px(10,8,K);c.px(14,8,K);c.rect(11,10,13,10,R);c.line(17,12,21,4,Y);c.px(21,3,R);c.outline();return c.flip()
def stan():return person('#9a6a3a','#5a5f6b','#3a3f47',hair=OLD,extra=[lambda c:(c.rect(5,11,18,18,'#9a6a3a'),c.rect(15,14,21,14,W),c.ell(18,13,2,1,'#c47a3a'),c.px(17,12,'#5aa845'))])
def cleaner():return person('#2f8a7a','#2f8a7a','#3a3f47',hair='#2b2420',extra=[lambda c:(c.line(18,8,18,19,MD),c.ell(18,21,4,1,'#c9ced6'),c.rect(15,20,21,20,'#7d838d'))])
def spotter():return person('#8a6a44','#5a5f6b','#3a3f47',hair=OLD,extra=[lambda c:(c.rect(14,4,15,5,'#9fd3ff'),c.rect(17,4,18,5,'#9fd3ff'))],post=[lambda c:(c.rect(11,6,13,8,K),c.rect(14,6,16,8,K),c.px(12,7,'#6fb7ff'),c.px(15,7,'#6fb7ff'))])
# 0.85: the courtyard in front of the old fight club: former members of the club
def glove(c,col=R):c.ell(5,15,2,2,col);c.ell(18,15,2,2,col);c.px(5,14,W);c.px(18,14,W)
def ropekid():return person('#e9ecef','#c8323b','#e9ecef',hair='#5b3d22',extra=[lambda c:(c.line(5,15,2,6,'#c9a070'),c.line(2,6,12,0,'#c9a070'),c.line(12,0,21,6,'#c9a070'),c.line(21,6,18,15,'#c9a070'),c.rect(4,14,6,16,R),c.rect(17,14,19,16,R))])
def twolessons():return person('#4a5a7a','#5a5f6b','#e9ecef',hair='#d9a24b',extra=[lambda c:(c.rect(7,1,16,3,'#4a5a7a'),glove(c))],post=[lambda c:c.line(12,9,15,9,K)])
def champ():return person('#8a2a2a','#2b3550','#1b1b22',hair='#2b2420',extra=[lambda c:(c.rect(6,15,17,16,Y),c.rect(10,14,13,17,'#f2e6a0'),c.px(11,15,R),glove(c,'#3b6fd1'))],post=[lambda c:(c.line(12,9,16,9,K))])
def favourite():return person('#c8323b','#3b6fd1','#e9ecef',hair='#2b2420',extra=[lambda c:(c.rect(7,1,16,2,'#3b6fd1'),c.rect(6,3,8,8,'#3b6fd1'),c.rect(15,3,17,8,'#3b6fd1'),glove(c,'#f2c14e'),c.rect(8,17,15,18,'#5b7fe0'))],post=[lambda c:(c.line(12,9,15,9,K),c.px(20,2,Y),c.px(21,4,Y),c.px(3,3,Y))])
M4={'roach':roach(),'goose':goose(),'toad':toad(),'kitten':kitten(),'leglad':leglad(),'footy':footy(),'alarm':alarm(),
 'rollman':rollman(),'refill':refill(),'toddler':toddler(),'stan':stan(),'cleaner':cleaner(),'spotter':spotter(),'ropekid':ropekid(),'twolessons':twolessons(),'champ':champ(),'favourite':favourite()}
if __name__=='__main__':sheet([(n,c.export()) for n,c in M4.items()],scale=6,cols=7,path='/tmp/mons3.png')
