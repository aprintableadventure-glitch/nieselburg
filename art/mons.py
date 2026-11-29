from px import *
PINK='#e8a0a8';Y='#f2c14e';R='#c8323b';W='#f4efe6'
def mouse():
    c=C(24,24);c.line(19,18,23,13,PINK);c.ell(14,17,6,4,'#9aa0aa');c.ell(7,16,4,3,'#9aa0aa');c.ell(3,17,2,1,'#9aa0aa')
    c.ell(9,12,2,2,'#9aa0aa');c.ell(12,12,2,2,'#9aa0aa');c.rect(9,21,10,21,'#7d838d');c.rect(17,21,18,21,'#7d838d')
    c.shade();c.px(9,12,PINK);c.px(12,12,PINK);c.px(6,15,K);c.px(1,17,PINK);c.px(5,15,W);c.outline();return c
def rat():
    c=C(24,24);b='#7d7468';c.line(18,19,23,20,PINK);c.line(23,20,23,22,PINK)
    c.ell(14,16,7,5,b);c.ell(7,15,4,3,b);c.poly([(0,17),(5,13),(6,17)],b);c.ell(9,10,2,2,b)
    c.rect(8,20,9,21,'#5e564c');c.rect(17,20,18,21,'#5e564c');c.shade()
    c.px(9,10,PINK);c.px(6,14,R);c.px(1,16,PINK)
    c.rect(5,8,9,8,K);c.rect(6,5,8,7,K);c.px(6,6,'#3a414b');c.rect(6,7,8,7,R)   # a small bowler hat: a rat of some standing
    c.outline();return c
def roomba():
    c=C(24,24);c.ell(12,17,10,4,'#7d838d');c.ell(12,16,9,3,'#a7adb6');c.noshade.add('#2b2f35');c.rect(3,19,21,20,'#3a3f47')
    c.shade();c.ell(12,15,2,1,Y);c.px(17,16,R);c.px(6,16,'#cfd4da');c.px(7,16,'#cfd4da');c.outline();return c
def hen(body=W,comb=R,tail=None,big=0):
    c=C(24,24);t=tail or body
    c.poly([(16,14),(22,5-big),(23,9),(20,16)],t)
    if big:c.poly([(17,14),(21,3),(23,5),(20,15)],dark(t,.6))
    c.ell(13,15,6,5,body);c.ell(8,9,3,3,body);c.rect(7,10,10,13,body)
    c.shade();c.rect(7,5-big,9,6,comb);c.px(8,4-big,comb);c.poly([(3,9),(5,8),(5,10)],Y);c.rect(5,11,6,12,comb)
    c.px(7,8,K);c.line(6,7,8,7,K)
    c.line(11,20,11,22,Y);c.line(15,20,15,22,Y);c.px(10,22,Y);c.px(14,22,Y);c.outline();return c
def rabbit():
    c=C(24,24);b='#b8a998';c.ell(20,15,2,2,W);c.ell(14,16,6,5,b);c.ell(8,12,4,3,b);c.ell(8,5,1,4,b);c.ell(11,5,1,4,b)
    c.ell(7,20,2,1,b);c.shade();c.line(8,3,8,7,PINK);c.line(11,3,11,7,PINK);c.px(6,11,K);c.line(5,10,7,11,K);c.px(4,13,PINK);c.px(4,14,W);c.outline();return c
def spider(body='#4a4f5a',eye=R,mark=None,big=0):
    c=C(24,24);L=light(body,.35)
    for i,(kx,ky,fx) in enumerate([(4,10,1),(6,8,3),(17,7,20),(20,9,23)]):
        bx=9+i*2;c.line(bx,14,kx,ky,L);c.line(kx,ky,fx,21,L);c.line(kx+1,ky,fx+(1 if fx>kx else -1)*0,21,L)
    c.ell(14,13,6+big,5+big,body);c.ell(8,15,3,3,body)
    c.shade()
    if mark:c.poly([(12,10),(17,10),(14.5,13)],mark);c.poly([(12,16.5),(17,16.5),(14.5,13)],mark)
    c.px(6,14,eye);c.px(7,13,eye);c.px(6,16,eye);c.px(8,14,eye);c.outline();return c
def marten():
    c=C(24,24);b='#8c5a34';c.ell(20,11,2,5,dark(b,.8));c.ell(14,16,7,4,b);c.ell(6,14,3,3,b);c.ell(3,15,2,1,b);c.ell(6,10,1,1,b)
    c.rect(9,18,10,21,b);c.rect(17,18,18,21,b);c.shade();c.rect(5,16,8,17,'#e9e3c8');c.px(5,13,K);c.px(1,15,K);c.line(4,12,6,13,K);c.outline();return c
def cat(body='#8a8f9c',eye=Y,stripe=None,patch=0,torn=0,brow=1):
    c=C(24,24);c.line(19,19,22,13,body);c.line(22,13,21,10,body);c.ell(13,16,6,5,body);c.ell(9,9,4,4,body)
    c.poly([(5,7),(6,2),(9,6)],body)
    if not torn:c.poly([(10,6),(12,2),(13,7)],body)
    else:c.poly([(10,6),(11,4),(13,7)],body)
    c.rect(8,19,9,21,body);c.rect(15,19,16,21,body);c.shade()
    if stripe:
        for x in (12,15,18):c.line(x,12,x-1,15,stripe)
        c.line(9,6,9,7,stripe)
    c.px(6,4,PINK);c.rect(6,8,7,9,eye);c.px(7,9,K);c.rect(10,8,11,9,eye);c.px(10,9,K);c.px(8,11,PINK)
    if brow:c.line(5,7,7,8,K);c.line(12,7,10,8,K)
    if patch:c.rect(9,7,12,9,K);c.line(5,6,13,7,K)
    c.outline();return c
M={'mouse':mouse(),'rat':rat(),'roomba':roomba(),'hen':hen(),'rooster':hen('#d9a24b',R,'#2f5a3a',2),'rabbit':rabbit(),
 'spider':spider(),'matriarch':spider('#5b3d22',Y,R,1),'marten':marten(),'cat':cat(),'tomcat':cat('#c47a3a','#9fd3ff','#8a4a1f',torn=1),
 'enforcer':cat('#646b77',Y,patch=1),'bigred':cat('#c8323b','#f2c14e','#8a1f26',torn=1)}
if __name__=='__main__':
    sheet([(n,c.export()) for n,c in M.items()],scale=6,cols=7,path='/tmp/mons.png')
