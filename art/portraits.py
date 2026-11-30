"""32x32 busts for dialogue boxes, each in four moods: n neutral, h happy/smug, a annoyed, s surprised."""
from px import *
SK='#e8b48c';W='#f4efe6';R='#c8323b';Y='#f2c14e';MT='#c9ced6';MD='#7d838d'
def bust(top,skin=SK):
    c=C(32,32);c.poly([(3,31),(6,24),(12,22),(20,22),(26,24),(29,31)],top);c.rect(13,19,18,23,skin)
    c.ell(16,13,7,8,skin);c.ell(8,13,1,2,skin);c.ell(24,13,1,2,skin);return c
def face(c,mood,ey=13,my=18,skin=SK,brow=K,mouth=True):
    L,Rr=(12,13),(19,20)
    if mood=='h':
        for a,b in(L,Rr):c.px(a,ey+1,K);c.px(b,ey,K);c.px(b+1 if b==20 else a-1,ey+1,None) if False else None
        c.px(11,ey+1,K) if False else None
        for x0 in(11,18):c.px(x0+1,ey,K);c.px(x0,ey+1,K);c.px(x0+2,ey+1,K)
        if mouth:c.px(13,my-1,K);c.rect(14,my,18,my,K);c.px(19,my-1,K)
    elif mood=='a':
        c.rect(12,ey+1,13,ey+1,K);c.rect(19,ey+1,20,ey+1,K)
        c.line(11,ey-2,14,ey-1,brow);c.line(18,ey-1,21,ey-2,brow)
        if mouth:c.px(13,my+1,K);c.rect(14,my,18,my,K);c.px(19,my+1,K)
    elif mood=='s':
        c.rect(12,ey,13,ey+1,K);c.rect(19,ey,20,ey+1,K);c.px(12,ey,W);c.px(19,ey,W)
        c.line(11,ey-3,14,ey-3,brow);c.line(18,ey-3,21,ey-3,brow)
        if mouth:c.ell(16,my,1,1,K)
    else:
        c.rect(12,ey,13,ey+1,K);c.rect(19,ey,20,ey+1,K)
        if mouth:c.rect(14,my,18,my,dark(skin,.55))
    c.px(16,ey+3,dark(skin))
def make(draw,shade,post=None):
    out={}
    for m in 'nhas':
        c=draw();c.shade(cols=shade,lit=True);post(c,m);c.outline();out[m]=c
    return out
def dale():
    def d():
        c=bust('#9aa3ad');c.ell(16,7,6,2,SK);c.rect(8,8,10,13,'#6b5a48');c.rect(22,8,24,13,'#6b5a48');c.rect(4,26,8,31,'#3a3f47');c.px(6,27,R);return c
    def p(c,m):
        face(c,m,my=19)
        for x,y in((12,20),(14,21),(17,21),(20,20),(11,17),(21,17)):c.px(x,y,dark(SK))
        if m=='n':c.rect(12,13,13,13,dark(SK));c.rect(19,13,20,13,dark(SK))
    return make(d,{SK,'#9aa3ad'},p)
def sharon():
    def d():
        c=bust('#e05a9a');c.ell(16,10,10,8,'#c98a4a');c.ell(16,14,7,7,SK);c.rect(9,13,10,20,'#c98a4a');c.rect(22,13,23,20,'#c98a4a')
        c.ell(8,17,1,1,Y);c.ell(24,17,1,1,Y);c.rect(23,23,28,29,'#d7ded9');c.rect(24,24,27,25,'#9aa3ad');c.rect(24,27,26,27,Y);return c
    def p(c,m):
        face(c,m,mouth=False);c.px(11,12,K);c.px(21,12,K)
        {'n':lambda:c.rect(14,18,18,18,R),'h':lambda:(c.px(13,17,R),c.rect(14,18,18,18,R),c.px(19,17,R)),'a':lambda:(c.rect(14,18,18,18,R),c.px(13,19,R),c.px(19,19,R)),'s':lambda:c.ell(16,18,1,1,R)}[m]()
    return make(d,{SK,'#c98a4a','#e05a9a'},p)
def vance():
    # Mrs Birzer: landlady. Sharp platinum bob, pearl earrings, plum blazer over a white blouse, red lipstick, gold brooch
    HB='#d9d2c0'
    def d():
        c=bust('#5a2f4a');c.poly([(12,22),(16,27),(20,22)],W);c.ell(16,11,9,8,HB);c.ell(16,14,7,7,SK)
        c.rect(7,11,9,20,HB);c.rect(23,11,25,20,HB);c.line(9,7,20,5,light(HB,.4));c.rect(9,7,23,9,HB)
        c.ell(8,18,1,1,W);c.ell(24,18,1,1,W);c.ell(22,26,1,1,Y);c.px(22,26,R);return c
    def p(c,m):
        face(c,m,brow='#8a7a5a',mouth=False);c.px(11,12,K);c.px(21,12,K)
        {'n':lambda:c.rect(14,18,18,18,R),'h':lambda:(c.rect(14,18,18,18,R),c.px(19,17,R),c.px(13,18,R)),'a':lambda:(c.rect(14,18,18,18,R),c.px(13,19,R),c.px(19,19,R)),'s':lambda:c.ell(16,18,1,1,R)}[m]()
        if m=='h':c.px(18,13,Y)
    return make(d,{SK,'#5a2f4a',HB},p)
def gloria():
    def d():
        c=bust('#3b6fd1');c.ell(16,9,8,6,'#5a3a2a');c.ell(16,3,3,2,'#5a3a2a');c.ell(16,14,7,7,SK);c.rect(9,10,10,16,'#5a3a2a');c.rect(22,10,23,16,'#5a3a2a')
        c.rect(19,25,24,27,Y);c.rect(20,26,23,26,'#1f3a7a');return c
    def p(c,m):
        face(c,m,brow='#5a3a2a')
        for x in(10,18):c.rect(x,12,x+4,12,MD);c.rect(x,15,x+4,15,MD);c.px(x,13,MD);c.px(x,14,MD);c.px(x+4,13,MD);c.px(x+4,14,MD)
        c.line(15,13,17,13,MD)
    return make(d,{SK,'#5a3a2a','#3b6fd1'},p)
def pulent():
    def d():
        c=bust(W);c.rect(9,0,23,6,W);c.ell(11,2,3,2,W);c.ell(16,1,3,2,W);c.ell(21,2,3,2,W);c.rect(9,6,23,7,'#d7ded9')
        c.rect(9,8,10,12,MD);c.rect(22,8,23,12,MD);[c.px(14,y,K) for y in(24,27,30)];[c.px(18,y,K) for y in(24,27,30)];return c
    def p(c,m):
        face(c,m,ey=12,my=19,brow=MD)
        c.ell(16,17,5,1,MD);c.px(11,18,MD);c.px(21,18,MD)
        if m=='n':c.line(11,10,14,11,MD);c.line(18,11,21,10,MD)
    return make(d,{SK,W,'#d7ded9'},p)
def annen():
    def d():
        c=bust('#2f6b4a');c.ell(16,9,8,6,'#c9ced6');c.ell(16,3,3,3,'#c9ced6');c.ell(16,14,7,7,SK);c.rect(9,10,10,15,'#c9ced6');c.rect(22,10,23,15,'#c9ced6')
        [c.px(x,24,W) for x in range(12,21,2)];c.rect(14,22,18,23,'#e9e3c8');return c
    def p(c,m):face(c,m,brow=MD);c.px(11,17,dark(SK));c.px(21,17,dark(SK))
    return make(d,{SK,'#c9ced6','#2f6b4a'},p)
def gaz():
    def d():
        c=bust(W);c.rect(4,24,9,31,SK);c.rect(23,24,28,31,SK);c.line(12,22,16,27,Y);c.line(20,22,16,27,Y);c.px(16,28,Y);c.ell(16,12,8,9,SK);return c
    def p(c,m):
        face(c,m,my=19)
        for x,y in((12,20),(14,21),(16,21),(18,21),(20,20),(11,18),(21,18)):c.px(x,y,dark(SK))
        if m=='n':c.line(11,11,14,11,K);c.line(18,11,21,11,K)
    return make(d,{SK,W},p)
def eileen():
    def d():
        c=bust('#8a5ab8');c.ell(16,10,9,7,'#e9ecef');[c.ell(x,y,2,2,'#e9ecef') for x,y in((9,9),(23,9),(12,4),(20,4),(16,3))];c.ell(16,14,7,7,SK)
        c.rect(9,11,10,16,'#e9ecef');c.rect(22,11,23,16,'#e9ecef');c.ell(10,26,1,1,Y);c.px(10,26,R);return c
    def p(c,m):
        face(c,m,brow=MD)
        for x in(10,18):c.rect(x,12,x+4,12,Y);c.rect(x,15,x+4,15,Y);c.px(x,13,Y);c.px(x,14,Y);c.px(x+4,13,Y);c.px(x+4,14,Y)
        c.line(15,13,17,13,Y);c.line(10,15,7,22,Y)
    return make(d,{SK,'#e9ecef','#8a5ab8'},p)
def tiffani():
    def d():
        c=bust('#e05a9a');c.ell(16,10,9,7,Y);c.rect(22,10,25,24,Y);c.rect(7,10,9,18,Y);c.ell(16,14,7,7,SK);c.ell(7,18,1,2,Y);return c
    def p(c,m):
        face(c,m,mouth=False,brow='#b08a2a');c.px(11,12,K);c.px(21,12,K)
        {'n':lambda:c.rect(14,18,18,18,R),'h':lambda:(c.px(13,17,R),c.rect(14,18,18,18,R),c.px(19,17,R)),'a':lambda:(c.rect(14,18,18,18,R),c.px(13,19,R),c.px(19,19,R)),'s':lambda:c.ell(16,18,1,1,R)}[m]()
    return make(d,{SK,Y,'#e05a9a'},p)
def mo():
    def d():
        c=bust('#3b6fd1');c.ell(16,8,8,4,'#2b2420');c.rect(8,8,9,13,'#2b2420');c.rect(23,8,24,13,'#2b2420');c.rect(9,17,23,21,'#2b2420');c.ell(16,20,6,2,'#2b2420');c.rect(14,25,17,27,W);return c
    def p(c,m):face(c,m,brow='#2b2420',my=18);c.rect(14,18,18,18,SK) if m=='n' else None;c.rect(14,18,18,18,K) if m=='n' else None
    return make(d,{SK,'#2b2420','#3b6fd1'},p)
def jess():
    def d():
        c=bust('#c9b29a');c.ell(16,9,9,6,'#8c3a2a');c.rect(7,9,9,20,'#8c3a2a');c.rect(23,9,25,20,'#8c3a2a');c.ell(16,14,7,7,SK);c.rect(9,7,23,9,'#3a3f47');c.rect(11,7,14,8,'#9fd3ff');c.rect(18,7,21,8,'#9fd3ff');c.rect(13,26,18,28,'#8c5a34');return c
    def p(c,m):face(c,m,brow='#8c3a2a');[c.px(x,16,dark(SK,.8)) for x in(11,12,20,21)]
    return make(d,{SK,'#8c3a2a','#c9b29a'},p)
def batrick():
    def d():
        c=bust('#c8323b');[c.line(x,23,x,31,'#7a1f26') for x in(9,14,19,24)];c.line(4,27,28,27,'#7a1f26')
        c.rect(8,4,24,8,'#5a4a3a');c.rect(6,8,25,9,'#5a4a3a');c.rect(9,16,23,22,'#9a6a3a');c.ell(16,21,6,3,'#9a6a3a');c.rect(24,10,25,12,Y);return c
    def p(c,m):face(c,m,brow='#9a6a3a',my=19);c.rect(14,19,18,19,K if m!='s' else '#9a6a3a');c.ell(16,19,1,1,K) if m=='s' else None
    return make(d,{SK,'#9a6a3a','#c8323b'},p)
def ray():
    def d():
        c=C(32,32);c.poly([(3,31),(6,24),(12,22),(20,22),(26,24),(29,31)],'#2b2f35');c.ell(16,13,7,8,'#1b1f27');c.rect(7,6,25,8,'#2b2f35');c.rect(10,2,22,6,'#2b2f35');return c
    def p(c,m):
        e=Y;{'n':lambda:(c.px(13,13,e),c.px(19,13,e)),'h':lambda:(c.px(13,12,e),c.px(12,13,e),c.px(19,12,e),c.px(20,13,e)),'a':lambda:(c.rect(12,13,13,13,e),c.rect(19,13,20,13,e)),'s':lambda:(c.rect(12,12,13,13,e),c.rect(19,12,20,13,e))}[m]()
    return make(d,{'#2b2f35'},p)
CH={'dale':dale,'sharon':sharon,'vance':vance,'gloria':gloria,'pulent':pulent,'annen':annen,'gaz':gaz,'eileen':eileen,'tiffani':tiffani,'mo':mo,'jess':jess,'batrick':batrick,'ray':ray}
P={}
for n,f in CH.items():
    for m,c in f().items():P[f'p_{n}_{m}']=c
if __name__=='__main__':
    sheet([(n,c.export()) for n,c in P.items()],scale=4,cols=8,path='/tmp/portraits.png')
