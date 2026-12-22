"""V3 Weinburging (R5 part 9, 22.12.2026): the fourth grounds against the beaten faction (24x24, Classic look).
Keep-Off Green (Residents' Association ground): what guards a lawn nobody has ever stepped on. The Last Field (Show Home Developers ground): what the last farm's field has been turned into for one weekend."""
from px import *
Y='#f2c14e';R='#c8323b';W='#f4efe6';WH='#fbf7ee';ST='#9aa3ad';LT='#c9ced6';INK='#2b2f36';IR='#474d58';G='#2e7a3e';G2='#52a84a';OR='#f09440';B='#3b6fd1';B2='#2c4ba6';GL='#a8d6ff';WD='#8a6142';CH='#5e3f28';PL='#9a6dcf'
def nogames():
    # a post with one big forbidding sign and two smaller ones that it has just forbidden
    c=C(24,24);c.rect(10,14,13,22,ST);c.ell(11,8,8,7,R);c.shade(cols={R,ST});c.rect(0,16,8,21,WH);c.rect(15,15,23,20,WH);c.outline()
    c.ell(11,8,6,5,WH);c.rect(6,6,9,9,Y);c.rect(13,6,16,9,Y);c.px(9,8,K);c.px(9,7,K);c.px(13,8,K);c.px(13,7,K);c.line(5,5,9,6,K);c.line(13,6,17,5,K)
    c.rect(8,11,14,12,K);c.px(9,11,WH);c.px(11,11,WH);c.px(13,11,WH)
    c.line(1,17,7,20,R);c.line(1,20,7,17,R);c.line(16,16,22,19,R);c.line(16,19,22,16,R);c.rect(9,22,14,23,G2);return c
def warnedball():
    # a football in mid-air with three yellow slips on it
    c=C(24,24);c.ell(13,12,9,9,WH);c.shade(cols={WH});c.outline()
    c.poly([(11,1),(16,1),(17,5),(10,5)],IR);c.poly([(3,11),(6,13),(6,18),(4,17)],IR);c.poly([(20,12),(23,11),(22,17),(19,17)],IR)
    c.rect(8,8,11,11,GL);c.rect(15,8,18,11,GL);c.px(11,9,K);c.px(11,10,K);c.px(15,9,K);c.px(15,10,K);c.line(7,6,11,8,K);c.line(15,8,19,6,K);c.rect(10,14,16,15,K);c.px(11,14,WH);c.px(13,14,WH);c.px(15,14,WH)
    for x,y in((4,5),(10,18),(18,17)):c.rect(x,y,x+3,y+4,Y);c.line(x+1,y+1,x+2,y+1,R);c.px(x+1,y+3,IR)
    for y in(9,13,17):c.line(0,y,2,y,LT)
    return c
def sensorlamp():
    # a wall lamp with a motion sensor, the beam already on you
    c=C(24,24);c.poly([(5,13),(18,13),(23,23),(0,23)],'#faea9c');c.rect(3,3,20,12,IR);c.rect(9,0,14,3,ST);c.shade(cols={IR,ST});c.outline()
    c.rect(5,5,18,11,WH);c.rect(6,6,9,9,Y);c.rect(14,6,17,9,Y);c.px(9,7,K);c.px(9,8,K);c.px(14,7,K);c.px(14,8,K);c.line(5,5,9,6,K);c.line(14,6,18,5,K);c.line(10,10,13,10,K)
    c.ell(11,14,3,2,WH);c.ell(11,14,1,1,R);c.px(10,13,GL)
    for a,b in(((0,4),(2,6)),((23,4),(21,6)),((0,10),(2,9)),((23,10),(21,9))):c.line(*a,*b,Y)
    c.line(8,20,15,20,Y);c.line(6,22,17,22,Y);return c
def nightsprinkler():
    # a brass lawn sprinkler on a spike, arms of cold water, a night cap and a watch that says three
    c=C(24,24);c.ell(11,13,6,5,Y);c.rect(10,18,12,22,ST);c.rect(3,11,19,13,'#c49a22');c.shade(cols={Y,ST,'#c49a22'});c.poly([(6,8),(16,8),(18,3),(20,5),(13,1)],B2);c.outline()
    c.rect(6,8,16,9,WH);c.ell(20,6,1,1,WH)
    c.rect(7,11,9,13,GL);c.rect(13,11,15,13,GL);c.px(9,12,K);c.px(13,12,K);c.line(6,10,9,11,K);c.line(13,11,16,10,K);c.rect(9,15,13,16,K);c.px(10,15,GL);c.px(12,15,GL)
    for x,y in((1,10),(0,7),(1,4),(3,2),(22,10),(23,13),(22,16),(21,19),(1,14),(2,17),(0,20)):c.px(x,y,GL);c.px(x,y+1,WH)
    c.ell(18,19,3,3,WH);c.line(18,17,18,19,K);c.line(18,19,20,19,R);c.line(7,23,15,23,G2);return c
def haylounge():
    # a round hay bale with cushions, sunglasses and a price tag
    c=C(24,24);c.ell(11,13,10,9,Y);c.shade(cols={Y});c.outline()
    for r in(7,5):
        for a in range(0,360,12):c.px(11+math.cos(math.radians(a))*r,14+math.sin(math.radians(a))*r*.9,'#c49a22')
    c.rect(1,17,21,20,PL);c.line(1,17,21,17,'#cdb2f0');c.rect(3,2,9,6,'#ee7ab4');c.rect(12,2,18,6,'#2db3a6')
    c.rect(5,9,10,12,K);c.rect(13,9,18,12,K);c.line(10,10,13,10,K);c.px(6,10,WH);c.px(14,10,WH);c.line(9,15,15,15,K);c.px(8,14,K)
    c.poly([(18,13),(23,15),(22,20),(17,18)],WH);c.line(19,15,21,16,R);c.line(19,17,20,17,IR);c.rect(3,21,5,23,CH);c.rect(17,21,19,23,CH);return c
def viewkite():
    # a diamond kite with a floor plan on it, tail of price tags, two greedy eyes
    c=C(24,24);c.poly([(14,0),(23,8),(12,18),(5,6)],B);c.shade(cols={B});c.outline()
    c.line(14,1,12,17,WH);c.line(6,6,22,8,WH);c.line(9,11,18,12,GL);c.line(17,3,17,7,GL)
    c.rect(8,6,11,9,Y);c.rect(15,7,18,10,Y);c.px(10,8,K);c.px(11,8,K);c.px(15,9,K);c.px(16,9,K);c.line(8,5,12,7,K);c.line(15,7,19,6,K);c.rect(11,13,15,14,K);c.px(12,13,WH);c.px(14,13,WH)
    for a,b in(((11,18),(8,19)),((8,19),(9,22)),((9,22),(4,21)),((4,21),(1,23))):c.line(*a,*b,K)
    for x,y,k in((7,18,R),(8,21,Y),(3,20,'#ee7ab4')):c.rect(x-1,y,x+1,y+1,k)
    c.line(0,5,3,5,LT);c.line(0,9,3,9,LT);return c
def leftoverrockets():
    # a crate of firework rockets, one fuse already burning
    c=C(24,24);c.rect(2,12,20,22,WD);c.shade(cols={WD})
    for x,h,k in((3,6,R),(8,3,B),(13,5,G2),(17,8,PL)):c.rect(x,h,x+3,12,k);c.poly([(x,h),(x+4,h),(x+2,h-4)],Y)
    c.outline()
    for x,h in((3,6),(8,3),(13,5)):c.line(x,h+2,x+3,h+2,WH)
    c.line(2,17,20,17,CH);c.rect(5,13,8,16,WH);c.rect(13,13,16,16,WH);c.px(8,14,K);c.px(8,15,K);c.px(13,14,K);c.px(13,15,K);c.line(4,12,8,13,K);c.line(13,13,17,12,K)
    c.rect(7,18,15,20,K)
    for x in(8,10,12,14):c.px(x,18,WH)
    c.line(20,14,22,10,IR);c.rect(21,8,23,10,OR);c.px(22,9,'#faea9c');c.px(22,6,Y);c.px(20,7,Y);c.px(23,5,OR);c.px(19,9,OR);return c
def uplift():
    # a glass lift with nothing around it, doors a little open, the arrow lit
    c=C(24,24);c.rect(4,3,19,20,ST);c.rect(10,0,13,3,IR);c.shade(cols={ST});c.outline()
    c.rect(6,5,11,18,GL);c.rect(12,5,17,18,GL);c.rect(11,5,12,18,K);c.line(6,8,8,5,WH);c.line(14,18,17,14,WH)
    c.rect(6,8,9,10,Y);c.rect(14,8,17,10,Y);c.px(9,9,K);c.px(14,9,K);c.line(5,6,9,8,K);c.line(14,8,18,6,K);c.rect(9,13,14,16,K);c.px(10,13,WH);c.px(13,13,WH);c.px(11,16,WH);c.px(12,16,WH)
    c.rect(9,2,14,4,K);c.px(11,2,G2);c.px(12,2,G2);c.line(10,3,13,3,G2)
    c.poly([(1,10),(3,14),(-1,14)],Y);c.poly([(22,10),(24,14),(20,14)],Y);c.rect(5,21,18,21,'#faea9c');c.rect(7,22,16,22,Y);c.rect(9,23,14,23,OR);return c
M68={f.__name__:f() for f in(nogames,warnedball,sensorlamp,nightsprinkler,haylounge,viewkite,leftoverrockets,uplift)}
if __name__=='__main__':sheet([(n,c.export()) for n,c in M68.items()],scale=8,cols=4,path='/tmp/mons67.png')
