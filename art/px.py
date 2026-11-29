"""Tiny pixel-art helper: draw shapes on a grid of hex colours, then shade (light from top-left) and outline."""
import math
K='#1b1b22'
def hx(h):h=h.lstrip('#');return [int(h[i:i+2],16) for i in (0,2,4)]
def hs(c):return '#%02x%02x%02x'%tuple(max(0,min(255,round(v))) for v in c)
def dark(h,f=.72):return hs([v*f for v in hx(h)])
def light(h,f=.3):return hs([v+(255-v)*f for v in hx(h)])
class C:
    def __init__(s,w,h):s.w,s.h=w,h;s.g=[[None]*w for _ in range(h)];s.noshade=set()
    def px(s,x,y,c):
        x,y=int(round(x)),int(round(y))
        if 0<=x<s.w and 0<=y<s.h:s.g[y][x]=c
    def get(s,x,y):return s.g[y][x] if 0<=x<s.w and 0<=y<s.h else None
    def rect(s,x0,y0,x1,y1,c):
        for y in range(y0,y1+1):
            for x in range(x0,x1+1):s.px(x,y,c)
    def ell(s,cx,cy,rx,ry,c):
        for y in range(s.h):
            for x in range(s.w):
                if ((x-cx)/(rx+.5))**2+((y-cy)/(ry+.5))**2<=1:s.px(x,y,c)
    def line(s,x0,y0,x1,y1,c):
        n=int(max(abs(x1-x0),abs(y1-y0)))+1
        for i in range(n):t=i/max(1,n-1);s.px(x0+(x1-x0)*t,y0+(y1-y0)*t,c)
    def poly(s,pts,c):
        for y in range(s.h):
            for x in range(s.w):
                px,py=x+.0,y+.0;ins=False;j=len(pts)-1
                for i in range(len(pts)):
                    xi,yi=pts[i];xj,yj=pts[j]
                    if (yi>py)!=(yj>py) and px<(xj-xi)*(py-yi)/(yj-yi+1e-9)+xi:ins=not ins
                    j=i
                if ins:s.px(x,y,c)
    def shade(s,cols=None,lit=True):
        g=[r[:] for r in s.g]
        for y in range(s.h):
            for x in range(s.w):
                c=s.g[y][x]
                if c is None or c==K or c in s.noshade or (cols and c not in cols):continue
                if s.get(x,y+1) is None or s.get(x+1,y) is None:g[y][x]=dark(c)
                elif lit and (s.get(x,y-1) is None or s.get(x-1,y) is None):g[y][x]=light(c,.22)
        s.g=g
    def outline(s,c=K):
        g=[r[:] for r in s.g]
        for y in range(s.h):
            for x in range(s.w):
                if s.g[y][x] is None and any(s.get(x+dx,y+dy) not in (None,) for dx,dy in((1,0),(-1,0),(0,1),(0,-1))):g[y][x]=c
        s.g=g
    def flip(s):s.g=[r[::-1] for r in s.g];return s
    def export(s,fixed=None):
        """-> (rows, palette); fixed: dict letter->colour that keep their letters"""
        fixed=dict(fixed or {});fixed.setdefault('k',K);inv={v:k for k,v in fixed.items()}
        pool=[ch for ch in 'abcdefghijlmnopqrstuvxyzABCDEFGHIJLMNPRSTUVXZ0123456789' if ch not in fixed]
        pal={};rows=[]
        for r in s.g:
            o=''
            for c in r:
                if c is None:o+='.';continue
                if c in inv:o+=inv[c];continue
                if c not in pal:pal[c]=pool.pop(0)
                o+=pal[c]
            rows.append(o)
        P={v:k for k,v in pal.items()};P.update({k:v for k,v in fixed.items() if any(k in r for r in rows)})
        return rows,P
def render(rows,pal,scale=6):
    from PIL import Image
    h,w=len(rows),len(rows[0]);im=Image.new('RGBA',(w*scale,h*scale),(40,44,52,255))
    for y,r in enumerate(rows):
        for x,ch in enumerate(r):
            if ch=='.':continue
            c=tuple(hx(pal.get(ch,'#ff00ff')))+(255,)
            for i in range(scale):
                for j in range(scale):im.putpixel((x*scale+i,y*scale+j),c)
    return im
def sheet(items,scale=6,cols=6,path='/tmp/sheet.png'):
    from PIL import Image,ImageDraw
    ims=[(n,render(r,p,scale)) for n,(r,p) in items];w=max(i.size[0] for _,i in ims)+8;h=max(i.size[1] for _,i in ims)+20
    S=Image.new('RGBA',(w*min(cols,len(ims)),h*((len(ims)+cols-1)//cols)),(25,28,33,255));d=ImageDraw.Draw(S)
    for i,(n,im) in enumerate(ims):x,y=(i%cols)*w,(i//cols)*h;S.paste(im,(x+4,y+16));d.text((x+4,y+2),n,fill=(220,220,220,255))
    S.save(path);return path
