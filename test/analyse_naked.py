import json,sys,statistics as S
R=[json.loads(l) for l in open(sys.argv[1])]
N={'0':'Slugger','1':'Sharpshooter','2':'Runner','4':'Doorman','5':'Survivor','0-1':'Big Hitter','0-2':'Brawler','0-4':'Bulldozer','0-5':'Prizefighter','1-2':'Skirmisher','1-4':'Sentry','1-5':'Watchman','2-4':'Bodyguard','2-5':'Courier','4-5':'Juggernaut'}
def lvat(r,h):
  for x in r['hours']:
    if x['h']>=h-0.01:return x['l']
  return r['lvl']
for r in sorted(R,key=lambda r:(r['cls'],r['seed'])):
  f=r['first'];b=lambda n:(f"{f[n]['lvl']}/{f[n]['h']:.0f}h" if n in f else '-')
  print(f"{N[r['cls']]:12} s{r['seed']} L@100 {lvat(r,100):>3} @200 {lvat(r,200):>3} @300 {lvat(r,300):>3} @450 {r['lvl']:>3} KO {r['ko']:>5} | BR {b('Big Red'):>9} P {b('Saint Pidge'):>9} E {b('Chair Eileen'):>9} G {b('Big Gaz'):>9} | tries BR{r['tries'].get('Big Red',0)} P{r['tries'].get('Saint Pidge',0)} E{r['tries'].get('Chair Eileen',0)} G{r['tries'].get('Big Gaz',0)}")
med=lambda a:S.median(a) if a else None
for n in ['Big Red','Saint Pidge','Chair Eileen','Big Gaz']:
  w=[r['first'][n] for r in R if n in r['first']];print(n,len(w),'/',len(R),'median lvl',med([x['lvl'] for x in w]),'h',med([x['h'] for x in w]))
print('median L@100/200/300/450',[med([lvat(r,h) for r in R]) for h in (100,200,300,450)])
