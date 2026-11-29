"""32x32 busts for dialogue boxes: Dale, Sharon, Mr Vance, Gloria, Pülent."""
from px import *
SK='#e8b48c';W='#f4efe6';R='#c8323b';Y='#f2c14e';MT='#c9ced6';MD='#7d838d'
def bust(top,skin=SK,neck=True):
    c=C(32,32);c.poly([(3,31),(6,24),(12,22),(20,22),(26,24),(29,31)],top);
    if neck:c.rect(13,19,18,23,skin)
    c.ell(16,13,7,8,skin);c.ell(8,13,1,2,skin);c.ell(24,13,1,2,skin);return c
def eyes(c,y=13,lid=False,col=K):
    c.rect(12,y,13,y+1,col);c.rect(19,y,20,y+1,col)
    if lid:c.rect(12,y,13,y,dark(SK));c.rect(19,y,20,y,dark(SK))
def fin(c,shade_cols,post=()):
    c.shade(cols=shade_cols,lit=True)
    for f in post:f(c)
    c.outline();return c
def dale():
    c=bust('#9aa3ad');c.rect(13,22,18,24,SK)
    c.ell(16,7,6,2,SK);c.rect(8,8,10,13,'#6b5a48');c.rect(22,8,24,13,'#6b5a48')
    for x,y in((12,19),(14,20),(17,20),(19,19),(15,21),(11,17),(21,17)):c.px(x,y,dark(SK))
    c.rect(4,26,8,31,'#3a3f47');c.px(6,27,R)
    return fin(c,{SK,'#9aa3ad'},[lambda c:eyes(c,lid=True),lambda c:c.rect(14,18,18,18,dark(SK,.55)),lambda c:c.px(16,15,dark(SK))])
def sharon():
    c=bust('#e05a9a');c.ell(16,10,10,8,'#c98a4a');c.ell(16,14,7,7,SK);c.rect(9,13,10,20,'#c98a4a');c.rect(22,13,23,20,'#c98a4a')
    c.ell(8,17,1,1,Y);c.ell(24,17,1,1,Y);c.rect(23,23,28,29,'#d7ded9');c.rect(24,24,27,25,'#9aa3ad');c.rect(24,27,26,27,Y)
    return fin(c,{SK,'#c98a4a','#e05a9a'},[lambda c:eyes(c,y=13),lambda c:(c.px(11,12,K),c.px(21,12,K)),lambda c:c.rect(14,18,18,18,R),lambda c:c.px(16,16,dark(SK))])
def vance():
    c=bust('#4a5563');c.poly([(12,22),(16,28),(20,22)],W);c.poly([(15,23),(17,23),(17,29),(16,30),(15,29)],R)
    c.ell(16,8,7,4,'#2b2420');c.rect(9,8,10,12,'#2b2420');c.rect(22,8,23,12,'#2b2420');c.line(11,6,21,5,light('#2b2420',.3))
    c.px(6,29,Y);c.px(7,29,Y)
    return fin(c,{SK,'#4a5563','#2b2420'},[lambda c:eyes(c,y=13),lambda c:(c.line(11,11,13,12,K),c.line(19,12,21,11,K)),lambda c:(c.line(13,18,19,17,K),c.px(18,18,Y)),lambda c:c.px(16,15,dark(SK))])
def gloria():
    c=bust('#3b6fd1');c.ell(16,9,8,6,'#5a3a2a');c.ell(16,3,3,2,'#5a3a2a');c.ell(16,14,7,7,SK);c.rect(9,10,10,16,'#5a3a2a');c.rect(22,10,23,16,'#5a3a2a')
    c.rect(19,25,24,27,Y);c.rect(20,26,23,26,'#1f3a7a')
    return fin(c,{SK,'#5a3a2a','#3b6fd1'},[lambda c:(c.rect(10,12,14,15,MD),c.rect(18,12,22,15,MD),c.rect(11,13,13,14,'#9fd3ff'),c.rect(19,13,21,14,'#9fd3ff'),c.line(15,13,17,13,MD)),lambda c:(c.px(12,13,K),c.px(20,13,K)),lambda c:c.rect(14,18,18,18,dark(SK,.55))])
def pulent():
    c=bust(W);c.rect(9,0,23,6,W);c.ell(11,2,3,2,W);c.ell(16,1,3,2,W);c.ell(21,2,3,2,W);c.rect(9,6,23,7,'#d7ded9')
    c.rect(9,8,10,12,MD);c.rect(22,8,23,12,MD);[c.px(14,y,K) for y in(24,27,30)];[c.px(18,y,K) for y in(24,27,30)]
    return fin(c,{SK,W,'#d7ded9'},[lambda c:eyes(c,y=12),lambda c:(c.line(11,10,14,11,MD),c.line(18,11,21,10,MD)),lambda c:(c.ell(16,17,5,1,MD),c.px(11,18,MD),c.px(21,18,MD)),lambda c:c.px(16,14,dark(SK))])
P={'p_dale':dale(),'p_sharon':sharon(),'p_vance':vance(),'p_gloria':gloria(),'p_pulent':pulent()}
if __name__=='__main__':
    sheet([(n,c.export()) for n,c in P.items()],scale=6,cols=5,path='/tmp/portraits.png')
