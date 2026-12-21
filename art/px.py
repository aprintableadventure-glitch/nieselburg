"""Tiny pixel-art helper: draw shapes on a grid of hex colours, then shade (light from top-left) and outline."""
import math
K='#1b1b22'
def hx(h):h=h.lstrip('#');return [int(h[i:i+2],16) for i in (0,2,4)]
def hs(c):return '#%02x%02x%02x'%tuple(max(0,min(255,round(v))) for v in c)
def dark(h,f=.72):return hs([v*f for v in hx(h)])
def light(h,f=.3):return hs([v+(255-v)*f for v in hx(h)])

# ---- G0 palette (Paket 5, 21.12.2026): one fixed palette, ramps dark -> light. All scripts draw with it:
# export() snaps every colour to the nearest ramp tone (CIELAB), keeping distinct colours of one sprite apart.
# Loosely: punchy, slightly pastel areas with cheeky contrasts, warm sun-and-sea colours (lots of turquoise,
# orange, green). Own palette, not read from any game.
RAMPS={
 'ink':   ['#1b1b22'],
 'steel': ['#2b2f36','#474d58','#6c7380','#9aa3ad','#c9ced6'],
 'stone': ['#4f463e','#7d7267','#a99b8b','#d8ccbf','#f4efe6','#fbf7ee'],
 'wood':  ['#3e2a1f','#5e3f28','#8a6142','#b58a62'],
 'tan':   ['#6e4a24','#a0703a','#cc9450','#e8c088'],
 'skin':  ['#6e4632','#9a6a4c','#c4926a','#e8b48c','#f6d8bc'],
 'red':   ['#5c1a24','#97242c','#c8323b','#e8636d','#f6a5a8'],
 'orange':['#8a3d16','#cc6526','#f09440','#f9c486'],
 'yellow':['#806418','#c49a22','#f2c14e','#faea9c'],
 'green': ['#1d4a30','#2e7a3e','#52a84a','#94d26a','#d2efa6'],
 'teal':  ['#0e4650','#177d7d','#2db3a6','#70dcc9','#bdf2e6'],
 'blue':  ['#1b2550','#2c4ba6','#3b6fd1','#6fa0f0','#a8d6ff'],
 'purple':['#38215a','#673c92','#9a6dcf','#cdb2f0'],
 'pink':  ['#771e52','#bf3f85','#ee7ab4','#f9c2dc'],
 # 21.12.2026 (maps on the palette): night slate for asphalt and dark walls, muted sea blue and moss green for water and parks
 'slate': ['#191c20','#262a30','#34373c','#454b54'],
 'sea':   ['#1f3a52','#2f5a7a','#4a7ea6','#7fb0d0'],
 'moss':  ['#26331f','#2e4a2b','#3d6b34','#5a8a44'],
}
PAL=[c for r in RAMPS.values() for c in r]
def _lab(h):
    def f(v):v/=255;return ((v+.055)/1.055)**2.4 if v>.04045 else v/12.92
    r,g,b=(f(v) for v in hx(h))
    X=(r*.4124+g*.3576+b*.1805)/.95047;Y=r*.2126+g*.7152+b*.0722;Z=(r*.0193+g*.1192+b*.9505)/1.08883
    t=lambda v:v**(1/3) if v>.008856 else 7.787*v+16/116
    fx,fy,fz=t(X),t(Y),t(Z);return (116*fy-16,500*(fx-fy),200*(fy-fz))
_LAB={}
def lab(h):
    h=h.lower()
    if h not in _LAB:_LAB[h]=_lab(h)
    return _LAB[h]
def de(a,b):
    A,B=lab(a),lab(b);return ((A[0]-B[0])**2+(A[1]-B[1])**2+(A[2]-B[2])**2)**.5
def snap(h):
    """nearest palette colour"""
    return min(PAL,key=lambda p:de(h,p))
def snap_pal(cols,keep=K,near=6,slack=14):
    """cols: list of hex colours of ONE sprite (most used first). Returns {old: new}. Two colours that were clearly
    different (> near apart) never end on the same palette tone if another tone within +slack is free."""
    out={};used={}
    for c in cols:
        c=c.lower()
        if c in out:continue
        if c==keep.lower():out[c]=keep;used[keep]=[c];continue
        cand=sorted(PAL,key=lambda p:de(c,p));best=cand[0];d0=de(c,best);pick=best
        for p in cand:
            if de(c,p)>d0+slack:break
            if all(de(c,o)<=near for o in used.get(p,[])):pick=p;break
        out[c]=pick;used.setdefault(pick,[]).append(c)
    return out
class C:
    def __init__(s,w,h):s.w,s.h=w,h;s.g=[[None]*w for _ in range(h)];s.noshade=set();s.snap=True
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
        if s.snap:
            n={}
            for r in rows:
                for ch in r:n[ch]=n.get(ch,0)+1
            m=snap_pal(sorted({c.lower() for c in P.values()},key=lambda c:(-sum(n.get(k,0) for k,v in P.items() if v.lower()==c),c)))  # tie-break by colour: set order changes with the hash seed
            P={k:m[v.lower()] for k,v in P.items()}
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

def write_ts(path=None):
    """copy RAMPS into src/game/01a-palette.ts (between the RAMPS markers), so the game snaps run-time colours to the same palette"""
    import json,os
    path=path or os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','src','game','01a-palette.ts')
    t=open(path).read();a,b,c=t.split('/*RAMPS*/');t=a+'/*RAMPS*/'+json.dumps(RAMPS,separators=(',',':'))+'/*RAMPS*/'+c
    open(path,'w').write(t);return path
if __name__=='__main__':
    import sys
    if '--ts' in sys.argv:print('wrote',write_ts())
