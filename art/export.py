import json
from mons import M
from mons2 import M2
from mons3 import M4
from mons4 import M5
from mons5 import M6
from mons6 import M7
from mons7 import M8
from mons8 import M9
from mons9 import M10
from mons10 import M11
from mons11 import M12
from mons12 import M13
from mons13 import M14
from mons14 import M15
from mons15 import M16
from mons16 import M17
from mons17 import M18
from mons18 import M19
from mons19 import M20
from mons20 import M21
from mons21 import M22
from mons22 import M23
from mons23 import M24
from mons24 import M25
from mons25 import M26
from mons26 import M27
from mons27 import M28
from portraits import P
from portraits2 import P2
from mons28 import M29
from pets import P as PETS
M={**M,**M2,**M4,**M5,**M6,**M7,**M8,**M9,**M10,**M11,**M12,**M13,**M14,**M15,**M16,**M17,**M18,**M19,**M20,**M21,**M22,**M23,**M24,**M25,**M26,**M27,**M28,**M29,**P,**P2,**PETS}
from looks import LO,POST,diff,BASE,FIX
from icons import D,make,IFIX
out={}
out['mon']={n:dict(zip(('rows','pal'),c.export())) for n,c in M.items()}
rb,_=BASE.export(FIX);out['hero']=rb;out['heropal']=FIX
out['looks']={n:diff(n) for n in list(LO)+['eyepatch'] if n not in('trousers','tights','tee')}
out['looks']={k:v for k,v in out['looks'].items() if v}
icons={};
for n in D:r,P,ex=make(n);assert not ex;icons[n]=r
out['icons']=icons;out['iconpal']={k:v for k,v in IFIX.items() if k not in 'abc'}
json.dump(out,open('/home/claude/art/art.json','w'),separators=(',',':'))
print(len(json.dumps(out,separators=(',',':'))),len(out['looks']),len(icons))
