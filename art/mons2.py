from px import *
from hero import base,SKIN,HAIR,TOP,TROU,SHOE,BELT
import hero as H
Y='#f2c14e';R='#c8323b';W='#f4efe6';MT='#c9ced6';MD='#7d838d'
def person(top,trou,shoe,hair=HAIR,extra=(),post=(),bald=False,skin=SKIN):
    c=C(24,24);base(c,hair=not bald)
    rep={TOP:top,TROU:trou,SHOE:shoe,HAIR:hair,SKIN:skin}
    c.g=[[rep.get(v,v) for v in r] for r in c.g]
    for f in extra:f(c)
    c.shade(cols={skin,hair},lit=True);c.shade(cols={top,trou,shoe,MT,MD,'#2f5a3a','#6b8f3a'},lit=False)
    c.rect(13,6,13,7,K);c.rect(16,6,16,7,K)
    for f in post:f(c)
    c.outline();return c.flip()
def can(c,col='#2f8a4a'):c.rect(17,14,18,17,col);c.px(17,14,MT);c.px(18,14,MT)
def lad():return person('#7d838d','#5a5f6b','#e9ecef',extra=[lambda c:can(c),lambda c:(c.ell(12,3,5,3,'#2b2f35'),c.rect(7,4,17,5,'#2b2f35'))],post=[lambda c:c.line(12,6,17,6,K)])
def smoker():return person('#6b8f3a','#3a3f47','#3a3f47',hair='#9aa3ad',extra=[lambda c:(c.rect(7,2,17,3,'#5b452c'),c.rect(15,4,19,4,'#5b452c'))],post=[lambda c:(c.rect(17,9,19,9,W),c.px(20,9,R),c.px(20,7,'#9aa3ad'),c.px(21,5,'#9aa3ad'),c.px(20,3,'#9aa3ad'))])
def kid():return person('#3b6fd1','#4a5a7a','#e9ecef',extra=[lambda c:(c.ell(11,3,5,2,R),c.rect(5,4,9,5,R)),lambda c:(c.rect(4,23,19,23,MD),c.line(19,23,20,16,MD),c.rect(19,15,21,15,MD))])
def teen():return person('#1b1f27','#3a3f47','#e9ecef',hair='#2b2420',extra=[lambda c:(c.rect(6,10,17,17,'#2b2f38'),[c.rect(6,y,17,y,'#3a3f4a') for y in(12,14,16)],c.rect(7,8,10,11,'#2b2f38'))])
def warden():return person('#2b3550','#2b3550','#1b1b22',extra=[lambda c:(c.rect(7,1,16,3,'#2b3550'),c.rect(7,4,16,4,Y),c.rect(14,5,18,5,K),c.rect(8,13,15,13,Y),c.rect(16,13,19,17,'#3a3f47'),c.px(17,14,'#9fd3ff'))])
def gaz():return person(W,'#5a5f6b','#e9ecef',bald=True,extra=[lambda c:can(c,'#c8323b'),lambda c:(c.rect(6,12,7,15,SKIN),c.rect(16,12,17,15,SKIN))],post=[lambda c:(c.line(10,11,12,13,Y),c.line(14,11,12,13,Y),c.line(12,5,16,5,K),c.px(7,13,'#3b6fd1'),c.px(7,14,'#3b6fd1'))])
def bus():
    c=C(24,24);c.rect(0,6,23,19,'#2f8a4a');c.rect(0,15,23,16,Y);c.shade(lit=False)
    for x in range(2,22,5):c.rect(x,8,x+3,12,'#9fd3ff')
    c.rect(0,4,6,6,K);c.rect(1,5,5,5,'#f2c14e');c.ell(5,20,2,2,K);c.ell(18,20,2,2,K);c.px(5,20,MD);c.px(18,20,MD);c.px(0,17,Y);c.outline();return c
def clothesbin():
    c=C(24,24);c.rect(4,3,19,21,'#2f6b4a');c.poly([(4,3),(12,0),(19,3)],'#2f6b4a');c.shade()
    c.rect(8,7,15,9,K);c.poly([(9,9),(12,9),(11,14),(8,13)],R);c.poly([(13,9),(16,9),(17,13),(14,12)],'#3b6fd1');c.rect(6,5,7,5,Y);c.rect(16,5,17,5,Y)
    c.rect(6,16,17,17,W);c.line(7,6,9,5,K);c.line(17,6,15,5,K);c.outline();return c
def trolley():
    c=C(24,24);c.poly([(2,7),(20,7),(17,17),(5,17)],MT);c.shade(lit=False)
    for x in range(4,20,3):c.line(x,8,x-1 if x>11 else x,16,MD)
    for y in(10,13):c.line(3,y,19,y,MD)
    c.rect(19,4,22,5,R);c.line(20,6,20,7,MD);c.rect(5,18,17,18,MD);c.ell(6,20,1,1,K);c.ell(16,20,1,1,K);c.px(7,9,R);c.px(10,9,R);c.outline();return c
def gull():
    c=C(24,24);c.poly([(10,13),(23,9),(21,14),(14,17)],'#9aa3ad');c.ell(12,14,6,4,W);c.ell(7,9,3,3,W);c.shade()
    c.poly([(1,10),(4,9),(4,11)],Y);c.px(2,11,R);c.rect(0,8,2,8,'#f2c14e');c.px(6,8,K);c.line(5,7,7,8,K);c.line(11,18,11,21,Y);c.line(14,18,14,21,Y);c.outline();return c
def pigeon(scale=0,col='#7d8aa0'):
    c=C(24,24);c.ell(13,15,7+scale,5+scale,col);c.ell(7,9-scale,3+scale//2,3+scale//2,col);c.rect(6,11,9,14,'#5a7a6a');c.shade()
    c.rect(6,11,9,13,'#4f8a6f');c.px(7,12,'#8a5aa8');c.poly([(2,9-scale),(4,8-scale),(4,10-scale)],'#c9a0a0');c.px(6,8-scale,R)
    c.line(16,13,20,12,'#5a6478');c.line(16,15,21,15,'#5a6478');c.line(11,20,11,22,R);c.line(15,20,15,22,R)
    if scale:c.rect(4,1,10,2,Y);c.px(4,0,Y);c.px(7,0,Y);c.px(10,0,Y);c.ell(13,4,7,1,None)
    c.outline();return c
def dryer():
    c=C(24,24);c.rect(4,3,19,15,W);c.rect(9,16,14,19,MT);c.shade()
    c.rect(6,6,8,7,R);c.rect(15,6,17,7,R);c.line(6,5,9,6,K);c.line(17,5,14,6,K);c.rect(8,11,15,12,K)
    for x in(9,12,15):c.line(x,20,x-1,23,'#9fd3ff')
    c.outline();return c
def door():
    c=C(24,24);c.rect(6,0,17,22,'#2f7a7a');c.rect(8,2,15,9,'#3a9090');c.rect(8,12,15,20,'#3a9090');c.shade(lit=False)
    c.rect(15,10,18,13,Y);c.rect(16,11,17,11,K);c.rect(9,4,14,5,R);c.px(8,15,MT);c.rect(9,14,10,15,K);c.rect(13,14,14,15,K);c.line(10,18,13,18,K);c.outline();return c
M2={'lad':lad(),'smoker':smoker(),'bus':bus(),'kid':kid(),'teen':teen(),'clothesbin':clothesbin(),'trolley':trolley(),'gull':gull(),'warden':warden(),
 'pigeon':pigeon(),'dryer':dryer(),'door':door(),'gaz':gaz(),'pidge':pigeon(2,'#9aa6c0')}
if __name__=='__main__':sheet([(n,c.export()) for n,c in M2.items()],scale=6,cols=7,path='/tmp/mons2.png')
def wetrat():
    c=C(24,24);b='#5f7a8a';c.line(18,19,23,20,'#c9a0a0');c.ell(14,16,7,5,b);c.ell(7,15,4,3,b);c.poly([(0,17),(5,13),(6,17)],b);c.ell(9,10,2,2,b)
    c.shade();c.px(6,14,R);c.px(1,16,'#c9a0a0')
    for x,y in((10,8),(16,7),(20,10),(13,5)):c.px(x,y,'#9fd3ff');c.px(x,y+1,'#6fb7ff')
    c.rect(8,21,18,21,'#6fb7ff');c.outline();return c
def carp():
    c=C(24,24);o='#e8862a';c.poly([(17,13),(23,8),(23,19)],o);c.ell(11,13,8,5,o);c.poly([(9,8),(13,5),(14,9)],dark(o));c.shade()
    for x in(9,12,15):c.px(x,12,light(o,.4));c.px(x-1,14,light(o,.4))
    c.px(5,12,K);c.px(4,11,W);c.line(2,14,4,14,K);c.line(3,16,1,18,'#c9a0a0');c.outline();return c
def mergran():
    c=C(24,24);tail='#2f8a7a';c.poly([(11,15),(16,15),(21,21),(17,22),(13,19)],tail);c.poly([(19,20),(23,17),(23,23)],dark(tail,.8))
    c.rect(8,11,14,16,'#c58cf2');c.ell(11,6,4,4,'#e8b48c');c.ell(11,2,4,2,'#d7ded9');c.ell(15,2,2,2,'#d7ded9');c.rect(7,4,8,9,'#d7ded9')
    c.rect(6,12,7,15,'#e8b48c');c.rect(15,12,16,14,'#e8b48c');c.shade()
    c.rect(8,6,10,6,K);c.rect(12,6,14,6,K);c.px(11,6,K);c.px(9,7,'#9fd3ff');c.px(13,7,'#9fd3ff');c.line(10,9,12,9,dark('#e8b48c'));c.rect(15,10,17,10,YLW) if False else None
    c.rect(16,11,17,13,'#f2c14e');c.px(18,10,'#c9ced6');c.rect(0,22,23,23,'#6fb7ff');c.outline();return c
YLW='#f2c14e'
M2.update({'wetrat':wetrat(),'carp':carp(),'mergran':mergran()})
if __name__=='__main__':sheet([(n,M2[n].export()) for n in('wetrat','carp','mergran')],scale=6,cols=3,path='/tmp/fish.png')
G='#c9ced6';OLD='#d7ded9'
def P(top,trou,shoe,hair=HAIR,ex=(),post=(),bald=False):return person(top,trou,shoe,hair=hair,extra=list(ex),post=list(post),bald=bald)
def tray(c,col='#c8323b'):c.rect(15,15,21,15,col);c.rect(16,13,17,14,'#f2c14e');c.rect(19,13,20,14,'#8a5a34')
M3={
 'customer':P('#c8323b','#3a3f47','#e9ecef',ex=[lambda c:(c.ell(12,3,5,2,'#f2c14e'),c.rect(14,4,19,4,'#f2c14e'))],post=[lambda c:(c.line(12,5,14,6,K),c.line(17,5,15,6,K))]),
 'mascot':P('#f2c14e','#c8323b','#c8323b',bald=True,ex=[lambda c:(c.ell(12,5,7,5,'#d9a24b'),c.rect(5,6,19,7,'#5aa845'),c.rect(5,8,19,9,'#8a4a1f'),c.ell(12,3,6,2,'#e8b048'))],post=[lambda c:(c.px(10,4,W),c.px(14,4,W))]),
 'relative':P('#5a4a68','#3a3f47','#3a3f47',hair='#2b2420',ex=[lambda c:(c.rect(16,12,17,18,'#5a4a68'))],post=[lambda c:c.line(13,9,16,9,K)]),
 'visitor':P('#3b6fd1','#4a5a7a','#3a3f47',hair='#d9a24b',ex=[lambda c:(c.line(18,10,18,16,'#2f8a4a'),c.ell(18,8,2,2,R),c.px(19,7,'#f2c14e'))]),
 'inheritor':P('#2b2f38','#2b2f38','#1b1b22',hair='#9aa3ad',ex=[lambda c:(c.rect(11,11,12,15,W),c.rect(16,15,21,19,'#5b3d22'),c.rect(18,14,19,14,'#5b3d22'))]),
 'trayman':P('#9fb8c2','#7d838d','#5b3d22',hair=OLD,ex=[lambda c:tray(c)]),
 'dinnerlady':P('#f4efe6','#5a5f6b','#3a3f47',hair='#8a4a1f',ex=[lambda c:(c.ell(11,3,5,2,'#d7ded9'),c.line(18,6,18,16,MT),c.ell(19,5,2,1,MT))]),
 'pudding':(lambda c:(c.rect(7,8,15,10,'#f4efe6'),c.ell(11,6,3,2,'#e8b0c8'),c.px(11,3,R),c,)[-1])(trolley()),
 'temp':P('#6fb7ff','#6fb7ff','#e9ecef',hair='#5b3d22',post=[lambda c:(c.line(12,8,14,8,dark(SKIN)),c.line(15,8,17,8,dark(SKIN)))]),
 'manager':P('#3a3f47','#3a3f47','#1b1b22',bald=True,ex=[lambda c:(c.rect(7,3,16,4,'#5b3d22'),c.rect(16,11,20,17,'#8a6a44'),c.rect(17,12,19,16,W))]),
 'matron':P(W,W,W,hair='#2b2420',ex=[lambda c:(c.rect(9,1,15,2,W),c.px(12,1,R),c.rect(11,12,12,13,R))]),
 'commando':P('#5a6b3a','#4a5a2a','#2b2420',hair=OLD,ex=[lambda c:(c.ell(12,3,5,2,'#5a6b3a'),c.rect(7,4,17,4,'#3a4a20'),c.line(18,9,18,18,'#8a6a44'))]),
 'squadron':(lambda c:c)(C(24,24)),
 'whisperer':P('#8a5aa8','#5a5f6b','#3a3f47',hair=OLD,ex=[lambda c:(c.ell(19,10,2,2,'#7d8aa0'),c.px(21,10,'#c9a0a0'),c.ell(5,10,2,2,'#7d8aa0'))]),
 'eileen':P('#c58cf2','#5a4a68','#5b3d22',hair=OLD,ex=[lambda c:(c.ell(12,2,3,2,OLD),c.rect(18,8,18,20,'#5b3d22'),c.rect(17,7,19,8,'#5b3d22'))],post=[lambda c:(c.rect(12,6,14,6,K),c.rect(15,6,17,6,K),c.px(13,7,'#9fd3ff'),c.px(16,7,'#9fd3ff'),c.line(8,10,16,13,Y))]),
}
def kiosk():
    c=C(24,24);c.rect(6,1,17,21,'#d7ded9');c.rect(8,3,15,12,'#1b1f27');c.shade(lit=False);c.rect(9,4,14,5,R);c.rect(9,7,12,7,'#f2c14e');c.rect(9,9,14,9,'#7be08a');c.rect(10,15,13,16,K);c.rect(6,22,17,22,MD);c.outline();return c
def squad():
    c=C(24,24);c.rect(3,14,19,18,'#c8323b');c.rect(15,9,17,14,MD);c.rect(14,8,19,9,K);c.ell(5,20,2,2,K);c.ell(17,20,2,2,K)
    c.rect(6,7,12,13,'#5a6b3a');c.ell(9,4,3,3,SKIN);c.ell(9,2,3,1,OLD);c.shade();c.px(8,4,K);c.px(18,15,'#f2c14e');c.outline();return c.flip()
M3['kiosk']=kiosk();M3['squadron']=squad()
M2.update(M3)
if __name__=='__main__':sheet([(n,M3[n].export()) for n in M3],scale=5,cols=8,path='/tmp/m3.png')
# ---- tenants (0.65)
def tiffani():return person('#e05a9a','#2b2f38','#f4efe6',hair='#f2c14e',extra=[lambda c:(c.rect(7,1,17,4,'#f2c14e'),c.rect(16,5,18,10,'#f2c14e'),c.rect(8,12,15,12,W))],post=[lambda c:(c.rect(12,9,14,9,R),c.px(6,8,Y))])
def mo():return person('#3b6fd1','#3a3f47','#1b1b22',hair='#2b2420',extra=[lambda c:(c.rect(9,12,10,14,W),c.rect(17,14,19,18,K),c.px(18,15,'#9fd3ff'))],post=[lambda c:(c.line(11,10,15,10,'#2b2420'),c.rect(13,8,14,8,K))])
def jess():return person('#5aa845','#4a5a7a','#e9ecef',hair='#8c3a2a',extra=[lambda c:(c.rect(8,11,15,19,'#c9b29a'),c.rect(10,13,13,14,'#8c5a34'),c.rect(15,3,18,5,'#8c3a2a'))],post=[lambda c:(c.rect(11,6,17,7,'#3a3f47'),c.rect(12,6,13,6,'#9fd3ff'),c.rect(15,6,16,6,'#9fd3ff'))])
def batrick():return person('#c8323b','#5a4a3a','#5b3d22',hair='#9a6a3a',extra=[lambda c:([c.line(x,10,x,17,'#7a1f26') for x in(8,11,14)],c.line(6,13,17,13,'#7a1f26'),c.rect(7,1,9,2,Y),c.rect(16,15,19,16,'#9aa3ad'))],post=[lambda c:(c.rect(11,9,17,11,'#9a6a3a'),c.rect(13,10,15,10,K))])
def vend():
    c=C(24,24);c.rect(3,1,20,22,'#c8323b');c.shade(lit=False);c.rect(5,3,14,18,'#1b1f27')
    for y in(4,8,12):
        for i,x in enumerate((6,9,12)):c.rect(x,y,x+1,y+2,[Y,'#5aa845','#3b6fd1','#f08a4b'][(i+y)%4])
    c.rect(5,19,14,20,K);c.rect(16,4,18,6,'#9fd3ff');[c.px(16+i%3,9+i//3*2,MT) for i in range(6)];c.rect(16,14,18,15,K);c.rect(4,22,19,23,K);c.outline();return c
M2.update({'tiffani':tiffani(),'mo':mo(),'jess':jess(),'batrick':batrick(),'vend':vend()})
