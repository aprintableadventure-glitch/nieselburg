"""V3 Hafenost (F1/R1 part 2): the two factions' first areas and their leaders.
Night Shift Union: the canteen yard behind Hall A. Logistics Management: the car park in front of the glass office."""
from px import *
Y='#f2c14e';R='#c8323b';W='#f4efe6';G='#9aa3ad';DG='#5a5f6b';STEEL='#c9ced6';OR='#e08a2a';BL='#3b6fd1'
def clockin():
    # a grey clocking-in machine on a post, a card stuck in its mouth, a red LED eye that has seen every shift
    c=C(24,24);c.rect(5,3,18,15,G);c.rect(7,5,16,8,'#2b3440');c.line(8,6,11,6,'#5fb86c');c.line(13,6,15,6,'#5fb86c')
    c.shade(cols={G});c.rect(9,10,14,10,K);c.rect(10,8,13,13,W);c.line(10,12,13,12,R)
    c.px(7,11,R);c.px(16,11,R);c.rect(11,16,12,21,DG);c.rect(8,21,15,22,DG)
    c.outline();return c
def locker():
    # a tall dented locker with a name sticker, a padlock for a nose and a door that bangs open like a mouth
    c=C(24,24);col='#5a7a9a';c.rect(6,1,17,22,col);c.shade(cols={col})
    for y in(3,5,7):c.line(8,y,15,y,dark(col,.75))
    c.rect(8,9,15,10,W);c.line(9,9,13,9,K)
    c.rect(9,12,10,13,Y);c.rect(13,12,14,13,Y);c.px(10,13,K);c.px(14,13,K)
    c.rect(11,15,12,17,Y);c.px(11,14,DG);c.px(12,14,DG)
    c.line(8,19,15,19,K);c.px(9,20,W);c.px(11,20,W);c.px(13,20,W)
    c.px(16,6,dark(col,.6));c.px(15,7,dark(col,.6));c.outline();return c
def urn():
    # a big steel tea urn on stubby legs, steam from the lid, a tap like a tongue and angry little eyes
    c=C(24,24);c.ell(12,13,7,8,STEEL);c.rect(7,4,16,6,G);c.rect(10,2,13,3,DG);c.shade(cols={STEEL})
    c.px(9,11,K);c.px(14,11,K);c.line(8,10,10,9,K);c.line(13,9,15,10,K)
    c.rect(18,14,21,15,DG);c.px(21,16,'#b07a3a');c.px(21,18,'#b07a3a')
    c.line(9,16,14,16,dark(STEEL,.6));c.rect(7,21,8,22,DG);c.rect(15,21,16,22,DG)
    for x,y in((9,0),(12,1),(15,0)):c.px(x,y,'#d7ded9')
    c.outline();return c
def pie():
    # the canteen pie nobody ordered: a huge pie with a crust lid, steam vents, a gravy grin and a little fork stuck in it
    c=C(24,24);crust='#d9a24b';c.ell(12,15,10,6,crust);c.ell(12,12,9,5,light(crust,.15));c.shade(cols={crust})
    for x in range(4,21,3):c.px(x,18,dark(crust,.7))
    c.line(9,11,10,11,'#7a4a2a');c.line(14,11,15,11,'#7a4a2a');c.px(9,12,K);c.px(15,12,K)
    c.line(9,15,15,15,'#6a3a1a');c.px(8,14,'#6a3a1a');c.px(16,14,'#6a3a1a')
    c.line(18,4,16,9,STEEL);c.line(19,4,19,6,STEEL);c.line(17,4,17,6,STEEL)
    c.px(7,6,'#e8643a');c.px(6,5,Y);c.px(12,5,'#e8643a');c.px(12,4,Y)
    c.outline();return c
def poster():
    # a motivational poster that peeled off the office wall: a sunrise, the word SYNERGY, two staring eyes
    c=C(24,24);c.rect(4,2,19,21,W);c.rect(5,3,18,12,'#f08a4b');c.ell(11,12,4,3,Y);c.rect(5,12,18,13,BL)
    c.rect(6,15,17,15,K);c.line(6,17,15,17,DG);c.line(6,19,13,19,DG)
    c.rect(8,7,9,8,W);c.px(9,8,K);c.rect(14,7,15,8,W);c.px(15,8,K)
    c.px(19,2,G);c.px(18,1,G);c.poly([(16,21),(19,18),(19,21)],'#d7ded9')
    c.outline();return c
def drone():
    # a delivery drone with four rotors, a parcel on a hook and one camera eye looking for someone to sign
    c=C(24,24);c.rect(8,8,15,12,'#2b2f35');c.rect(9,9,14,11,DG)
    for x0 in(2,16):c.line(x0,5,x0+5,5,G);c.line(x0+2,6,x0+3,6,K)
    c.line(7,6,9,8,K);c.line(16,6,14,8,K)
    c.ell(12,10,1,1,R);c.px(12,10,W);c.line(12,13,12,15,G)
    c.rect(9,16,15,21,'#c9a070');c.rect(11,16,13,21,'#d9b45a')
    c.outline();return c
def checkout():
    # a self-checkout machine that rose up: screen with an angry face, a scanner glowing red, a bagging area that bites
    c=C(24,24);col='#d7ded9';c.rect(6,4,17,10,'#2b2f35');c.rect(7,5,16,9,'#6fb7ff');c.px(9,6,K);c.px(14,6,K);c.line(10,8,13,8,K);c.line(8,5,10,6,K);c.line(13,6,15,5,K)
    c.rect(4,11,19,21,col);c.shade(cols={col});c.rect(6,12,12,13,R);c.line(7,12,11,12,'#ff8a8a')
    c.rect(14,13,18,15,G);c.line(14,16,18,16,K);for_x=[14,16,18]
    for x in for_x:c.px(x,17,W)
    c.rect(5,21,7,22,DG);c.rect(16,21,18,22,DG);c.outline();return c
def report():
    # the quarterly report: a fat ring binder with a chart going down, sticky notes like feathers and a cold stare
    c=C(24,24);col='#8a5aa8';c.rect(4,3,19,21,col);c.rect(4,3,6,21,dark(col,.7));c.shade(cols={col})
    for y in(6,12,18):c.px(5,y,STEEL)
    c.rect(9,5,17,12,W);c.line(10,6,12,8,R);c.line(12,8,14,7,R);c.line(14,7,16,11,R)
    c.px(11,15,'#9fd3ff');c.px(15,15,'#9fd3ff');c.line(10,14,12,14,K);c.line(14,14,16,14,K);c.line(11,18,15,18,K)
    c.rect(19,6,21,7,Y);c.rect(19,10,21,11,'#5fb86c');c.rect(19,14,21,15,'#f08a4b')
    c.outline();return c
def brunhilde():
    # Shop Steward Brunhilde: big woman in a union fleece and hi-vis, grey bun, clipboard, megaphone on her belt
    c=C(24,24);skin='#e0b48a';c.ell(12,6,3,3,skin);c.ell(12,2,3,2,'#9aa3ad');c.px(11,6,K);c.px(13,6,K);c.line(11,8,13,8,'#a0503a')
    c.rect(6,10,17,19,'#c8323b');c.rect(9,10,14,19,OR);c.line(9,14,14,14,'#d7ded9');c.shade(cols={'#c8323b'})
    c.rect(4,11,5,17,'#c8323b');c.rect(18,11,19,15,'#c8323b');c.rect(18,13,21,17,'#c9a070');c.line(19,14,20,14,K);c.line(19,16,20,16,K)
    c.rect(4,18,5,18,skin);c.rect(7,20,11,22,'#2b3440');c.rect(13,20,17,22,'#2b3440');c.rect(5,17,7,19,Y)
    c.outline();return c
def kevin():
    # Synergy Coach Kevin: slim suit, headset, very white teeth, a tablet held up like a sermon
    c=C(24,24);skin='#e8c4a0';c.ell(12,6,3,3,skin);c.rect(9,2,15,3,'#b07a3a');c.px(11,6,K);c.px(13,6,K);c.line(11,8,13,8,W)
    c.line(8,5,8,8,K);c.px(9,8,K);suit='#2b3440';c.rect(7,10,16,19,suit);c.poly([(11,10),(13,10),(12,15)],W);c.line(12,11,12,15,BL)
    c.rect(5,11,6,17,suit);c.rect(17,10,18,13,suit);c.rect(17,6,21,11,'#2b2f35');c.rect(18,7,20,10,'#6fb7ff')
    c.rect(8,20,11,22,suit);c.rect(13,20,16,22,suit);c.shade(cols={suit},lit=False)
    c.outline();return c
M6={'clockin':clockin(),'locker':locker(),'urn':urn(),'pie':pie(),'poster':poster(),'drone':drone(),'checkout':checkout(),'report':report(),'brunhilde':brunhilde(),'kevin':kevin()}
if __name__=='__main__':sheet([(n,c.export()) for n,c in M6.items()],scale=8,cols=5,path='/tmp/mons5.png')
