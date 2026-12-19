/* ---------- E6 part 1 (18.12.2026): sockets and stat gems (own names) ----------
   Sockets: only gear from the areas after Big Gaz (the regions) has sockets: 1 per item, body armour and real two-handers 2 (GEM_SOCK_ITEM,
   built from the region areas' foe and boss drops, their legends and the region sets). Gear from the block, the square and the street has none,
   old finds in a save included. Region gear in older saves gets its sockets too, because the number comes from the item id (sockN).
   Gems: each gives one value from the shared stat list (E0) in five tiers (GEM_TX). They drop only in the regions (GEM_CH per kill, more from rare
   foes and bosses); the tier follows the item level of the drop (GEM_IL), so night shifts drop better gems. Gems wait in a pouch (st.gems,
   up to GEM_CAP; a full pouch sells the weakest). Socketed gems sit in it.gm (one entry per socket, null = empty) and count while the item is worn
   (not in a blocked off hand). Putting a gem in is free; taking one out of an item you keep costs coins (GEM_OUT, a money sink for B7).
   Selling an item gives its gems back to the pouch for free; the buttons that sell many items at once skip items with gems.
   Skill gems (E6 part 2, below) give an extra active skill instead of a value; cracking, cutting and upgrading are at the Jeweller (J1 part 2, below). */
type GemDef={n:string,k:string,v:number,c:string,ic:string,d:string,sk?:string};
const GEMS:Dict<GemDef>={
 ringpull:{n:'Ring-Pull Ruby',k:'dmgP',v:.03,c:'#d2394a',ic:'gem',d:'A can ring-pull, polished until it believed it was precious.'},
 seaglass:{n:'Sea Glass Sapphire',k:'accP',v:.04,c:'#3f7fd8',ic:'gemround',d:'A bottle bottom the harbour spent thirty years rounding off.'},
 bubblepearl:{n:'Bubble-Wrap Pearl',k:'hpP',v:.03,c:'#e8e4da',ic:'gemround',d:'One unpopped bubble, kept for emergencies.'},
 catseye:{n:'Cat’s-Eye Reflector',k:'evaP',v:.04,c:'#f2b33d',ic:'gemround',d:'Prised out of the road. Still watching.'},
 gritbin:{n:'Grit-Bin Granite',k:'defP',v:.04,c:'#8f8a80',ic:'gem',d:'The council’s finest grit, fused into one stubborn lump.'},
 dashamber:{n:'Dashboard Amber',k:'aspd',v:.015,c:'#e0862f',ic:'gem',d:'A fly in a dashboard air freshener, forever on the go.'},
 scratchdia:{n:'Scratch-Card Diamond',k:'crit',v:.01,c:'#bfe6f2',ic:'gem',d:'The silver bit from a winning card. Nobody knows which one.'},
 kettlejade:{n:'Kettle-Scale Jade',k:'regenI',v:.06,c:'#5fae78',ic:'gemround',d:'Limescale from the canteen urn. It has healing properties, says Brunhilde.'},
 fridgegarnet:{n:'Fridge-Magnet Garnet',k:'resF',v:.04,c:'#b8323a',ic:'gemround',d:'A souvenir magnet that survived three house fires.'},
 icecube:{n:'Ice-Cube Quartz',k:'resC',v:.04,c:'#9fd6ef',ic:'gem',d:'An ice cube from the cold store that refuses to melt.'},
 fusetopaz:{n:'Fuse-Box Topaz',k:'resL',v:.04,c:'#e6cf3a',ic:'gem',d:'A ceramic fuse that blew so often it grew a thick skin.'},
 libcard:{n:'Library-Card Lapis',k:'xp',v:.02,c:'#2f4fa8',ic:'gemround',d:'An overdue library card. The fines are educational.'},
 /* E6 part 2: skill gems (sk = an id in SKILLS, defined with the class skills in 13-classes.ts) */
 hookonyx:{n:'Crane-Hook Onyx',k:'',v:0,sk:'cargohook',c:'#4a4a5e',ic:'gemsk',d:'A black bead off a crane hook’s safety catch. It swings when nobody touches it.'},
 gullagate:{n:'Seagull-Eye Agate',k:'',v:0,sk:'gullraid',c:'#c9b48a',ic:'gemsk',d:'Stolen from a gull that stole it from a tourist that stole it from a beach.'},
 hornopal:{n:'Air-Horn Opal',k:'',v:0,sk:'airhorn',c:'#b9c7d6',ic:'gemsk',d:'Hums at low tide. Ships still turn around.'},
 ballasthaem:{n:'Ballast Haematite',k:'',v:0,sk:'ballast',c:'#7a4a4a',ic:'gemsk',d:'Heavy enough to sink a mood. Brunhilde uses one as a doorstop.'},
 thermtourm:{n:'Thermos Tourmaline',k:'',v:0,sk:'thermos',c:'#9a6a3a',ic:'gemsk',d:'Brewed so often it turned to stone. Still good for one more cup.'},
 clockobsid:{n:'Clocking-In Obsidian',k:'',v:0,sk:'lasthour',c:'#5a3a6e',ic:'gemsk',d:'Cut from a broken time clock. It counts your hours while you sleep.'}};
const GEM_TX=[1,1.35,1.7,2.1,2.5],GEM_TN=['Chipped','Scuffed','Polished','Flawless','Show-Home'],GEM_IL=[0,290,360,440,560],GEM_TMAX=5;
const GEM_CH=1/400,GEM_RARE=20,GEM_BOSS=.25,GEM_CAP=30,GEM_OUT=[500,1000,2000,4000,8000],GEM_SELL=[50,100,200,400,800];
/* E6 part 2 (18.12.2026): skill gems. A skill gem in a socket of worn gear adds its skill to your class skills: it fires on its own like them
   and runs on its own resource (Nerve, Rage or Mana). If your class does not use that resource, you start filling it too (Mana over time,
   Nerve from hits and dodges, Rage from taking hits). Higher tiers make that one skill stronger (GEM_SKP, on top of skill strength).
   At most GEM_SK_MAX skill gems count (in slot order); a second gem with the same skill only counts with its better tier.
   GEM_SK_CH of all gem drops are skill gems. The Jeweller cannot cut them, but cracks and fuses them like the others. */
const GEM_SKP=[0,.15,.3,.45,.6],GEM_SK_MAX=2,GEM_SK_CH=.15;
const isSkGem=(g:Dict)=>!!(g&&GEMS[g.g]&&GEMS[g.g].sk);
/* the skill gems that count in worn gear: sk = skill id -> extra strength, on = uids of the gems that count */
function gemSkills():{sk:Dict<number>,on:Set<number>}{const sk:Dict<number>={},by:Dict<number>={},on=new Set<number>();
 for(const[,it]of gemWorn())for(const g of it.gm||[]){if(!isSkGem(g))continue;const id=GEMS[g.g].sk,p=GEM_SKP[Math.min(GEM_TMAX,g.t)-1];
  if(id in sk){if(p>sk[id]){on.delete(by[id]);sk[id]=p;by[id]=g.uid;on.add(g.uid)}continue}
  if(Object.keys(sk).length>=GEM_SK_MAX)continue;sk[id]=p;by[id]=g.uid;on.add(g.uid)}
 return{sk,on}}
/* one line for a gem: its value, or its skill */
const gemLine=(g:Dict)=>{const G=GEMS[g.g];if(!G)return '';if(!G.sk)return effL(gemE(g)).join(', ');const p=GEM_SKP[Math.min(GEM_TMAX,g.t)-1];return `Skill · ${skillDesc(G.sk)}${p?` · +${pct(p)} strength`:''}`};
const gemShortTxt=(g:Dict)=>{const G=GEMS[g.g];if(!G)return '';if(!G.sk)return effShort(G.k,gemVal(g));const p=GEM_SKP[Math.min(GEM_TMAX,g.t)-1];return `skill: ${SKILLS[G.sk].n}${p?' +'+pct(p):''}`};
/* item ids that come with sockets: everything that drops in the regions */
const GEM_SOCK_ITEM:Dict<number>={};
for(const A of AREAS){if(!A.reg)continue;for(const[m]of A.sp||[])for(const[id]of(MON[m]&&MON[m].d)||[])GEM_SOCK_ITEM[id]=1;
 if(A.boss&&MON[A.boss])for(const[id]of MON[A.boss].d||[])GEM_SOCK_ITEM[id]=1;for(const id of A.uq||[])GEM_SOCK_ITEM[id]=1}
for(const X of SETS)if(X.reg)for(const id of X.items)GEM_SOCK_ITEM[id]=1;
const sockN=(it:Dict)=>it&&ITEMS[it.id]&&GEM_SOCK_ITEM[it.id]?(ITEMS[it.id].sl==='body'||isTh(it)?2:1):0;
const gemBag=():Dict[]=>st.gems||(st.gems=[]);
const gemVal=(g:Dict)=>{const G=GEMS[g.g];return G?Math.round(G.v*GEM_TX[Math.min(GEM_TMAX,g.t)-1]*1e4)/1e4:0};
const gemE=(g:Dict):Dict=>{const G=GEMS[g.g];return G?{[G.k]:gemVal(g)}:{}};
const gemName=(g:Dict)=>GEMS[g.g]?`${GEM_TN[g.t-1]} ${GEMS[g.g].n}`:'?';
const gemTier=(il:number)=>{let t=0;for(const x of GEM_IL)if(il>=x)t++;return Math.max(1,Math.min(GEM_TMAX,t))};
/* the sockets of an item as an array (null = empty); grows it.gm if needed */
function gemSocks(it:Dict):Dict[]{const n=sockN(it);if(!n)return[];const g=it.gm||[];while(g.length<n)g.push(null);if(g.length>n)g.length=n;it.gm=g;return g}
const hasGems=(it:Dict)=>!!(it&&it.gm&&it.gm.some(Boolean));
/* add a gem to the pouch; a full pouch sells the weakest gem (the new one included) */
function gemAdd(g:Dict):string{const P=gemBag();P.push(g);if(P.length<=GEM_CAP)return '';let w=0;P.forEach((x,i)=>{if(x.t<P[w].t)w=i});const x=P.splice(w,1)[0],c=GEM_SELL[x.t-1];st.coins=r2(st.coins+c);return ` (pouch full, sold ${gemName(x)} for ${fmt(c)} coins)`}
/* a gem drops: random kind, tier from the drop's item level */
function dropGem(il:number):string{const sk=R()<GEM_SK_CH,ks=Object.keys(GEMS).filter(k=>!!GEMS[k].sk===sk),g={uid:st.nid++,g:ks[fl(R()*ks.length)],t:gemTier(il)};st.cnt.gem=(st.cnt.gem||0)+1;(st.gemSeen||(st.gemSeen={}))[g.g]=1;const x=gemAdd(g);hint('gems');if(sk)hint('gemsk');return gemName(g)+x}
/* worn items with sockets, in slot order */
const gemWorn=()=>Object.entries(st.eq).filter(([sl,it])=>it&&sockN(it)&&!(sl==='off'&&thMain()));
/* put pouch gem uid into socket i of the worn item in slot sl (only into an empty socket) */
function gemPut(uid:number,sl:string,i:number):boolean{const it=st.eq[sl],P=gemBag(),j=P.findIndex(g=>g.uid===uid);if(!it||j<0)return false;const S=gemSocks(it);if(i<0||i>=S.length||S[i])return false;S[i]=P.splice(j,1)[0];SC=null;return true}
const gemOutCost=(g:Dict)=>GEM_OUT[Math.min(GEM_TMAX,g.t)-1];
/* take the gem out of socket i of the worn item in slot sl, for coins */
function gemTake(sl:string,i:number):boolean{const it=st.eq[sl];if(!it)return false;const S=gemSocks(it),g=S[i];if(!g)return false;const c=gemOutCost(g);if(st.coins<c||gemBag().length>=GEM_CAP)return false;
 st.coins=r2(st.coins-c);st.gemSpent=r2((st.gemSpent||0)+c);S[i]=null;gemBag().push(g);SC=null;return true}
/* an item leaves the inventory (sold): its gems go back to the pouch */
function gemsBack(it:Dict):number{if(!hasGems(it))return 0;let n=0;for(const g of it.gm)if(g){gemAdd(g);n++}it.gm=[];return n}
function gemSell(uid:number):boolean{const P=gemBag(),j=P.findIndex(g=>g.uid===uid);if(j<0)return false;const c=GEM_SELL[P[j].t-1];P.splice(j,1);st.coins=r2(st.coins+c);return true}
/* the values of all gems in worn items (used by stats()) */
function gemStats(it:Dict):Dict|null{if(!hasGems(it))return null;const t:Dict={};for(const g of it.gm)if(g)for(const[k,v]of Object.entries(gemE(g)))t[k]=(t[k]||0)+(v as number);return t}
/* J1 (18.12.2026): the Jeweller. The empty shop between the Walentino and MKD on the street map stays boarded up until Big Gaz is beaten;
   then Krystal moves in (scene 'jeweller', Gazette). Her shop is a pseudo-area like Morna ('jeweller'). Part 1: rerolling (E3) and taking gems
   out of sockets moved here from the bag and the Hero tab; putting gems in stays free under Equipment. Part 2: her gem bench and 10 shop levels (below). */
const JEWEL:Dict={n:'Krystal Clear Jewellers',full:'Krystal Clear Jewellers',who:'Krystal',pid:'krystal',x:320,y:96,c:'#7ad1d9',
 d:'Gems cut, set and unset. Rerolls while you wait. Cash only, receipts on request, requests discouraged.',
 shut:'An empty shop with boarded-up windows and a blank sign. Mrs Birzer calls it “a creative retail opportunity”.',
 top:'Krystal has hung her loupe on a hook by the till. “Nothing left to teach you. Everything left to sell you.”',
 /* J1 part 2: her 10 shop levels. q[i] = the order for moving up to level i+2 (same kinds as the tenants' jobs, plus 'gem' = gems found
    anywhere since the order began); cost[i] = coins to move up to level i (dearer than the tenants: this is the city's money sink, B7) */
 cost:[0,0,2000,4000,7000,11000,16000,23000,32000,45000,60000],
 q:[{k:'gem',n:4,m:{board:20,battery:15},t:'Bring me four gems from the docks. I need to see what the river does to quartz.'},
  {k:'craft',n:3,m:{cable:30,board:25},t:'Use the bench. Crack something, cut something. A shop where nothing happens is a museum.'},
  {k:'kill',n:2500,m:{battery:40,cable:35,rags:30},t:'The polishing wheel runs on car batteries. Swollen ones are fine. Swollen ones are better, actually.'},
  {k:'boss',n:12,m:{board:50,plank:40},t:'I want a display case nobody can lift. Boss fights shake loose the right sort of scrap.'},
  {k:'gem',n:12,m:{battery:60,cable:50,can:40},t:'Twelve more stones. The customers are asking what else is coming in off the boats.'},
  {k:'shift',s:1,n:2000,m:{board:70,rags:60,plank:50},t:'The night shift finds the good stuff. Go and be the night shift.'},
  {k:'craft',n:20,m:{cable:80,battery:80,board:60},t:'Twenty jobs on the bench. My hands remember what my head forgets.'},
  {k:'elite',n:120,m:{board:90,can:80,plank:70},t:'Elites carry their valuables on them. Nobody tells them it shows.'},
  {k:'gem',n:30,m:{board:100,battery:100,cable:100,rags:80},t:'Thirty gems and I can open a second counter. Mrs Birzer says that counts as expansion. She wants a cut.'}]};
/* J1 part 2: the gem bench. Cracking turns a pouch gem into Glitter Grit (st.grit, not a material: it never drops and the vending machines never see it);
   cutting turns grit, region scrap and coins into a new gem of a kind you pick; upgrading fuses three equal gems (kind and tier) from the pouch into one
   of the next tier. What she can do grows with her level (JEWEL_LV). Gems in sockets are never touched. */
const GEM_GRIT=[3,8,20,50,120]; /* grit from cracking a gem of tier 1-5 */
const GEM_CUT={grit:12,m:{board:6,battery:4},c:1500}; /* a cut costs this */
const GEM_UP=[0,1500,4000,10000,25000]; /* coins to fuse up to tier i+1 */
const GEM_CUT_KINDS=[['ringpull','seaglass','bubblepearl','gritbin'],['catseye','kettlejade','libcard','dashamber'],['fridgegarnet','icecube','fusetopaz','scratchdia']];
/* what each level adds (shown on the bench) */
const JEWEL_LV=['Cracking gems into grit; cutting Ring-Pull Ruby, Sea Glass Sapphire, Bubble-Wrap Pearl and Grit-Bin Granite','Upgrading to Scuffed',
 'Cutting Cat’s-Eye Reflector, Kettle-Scale Jade, Library-Card Lapis and Dashboard Amber','Upgrading to Polished',
 'Cutting the three resistance gems and Scratch-Card Diamond','Upgrades cost 25% fewer coins','Upgrading to Flawless','Cut gems come out Scuffed','Upgrading to Show-Home',
 'Upgrades need only two gems'];
const jewelLv=()=>(st.ten&&st.ten.t&&st.ten.t.jeweller&&st.ten.t.jeweller.lv)||1;
/* her state lives with the tenants' (st.ten.t.jeweller, never in st.ten.slots), so the tenant jobs code runs it; created when she opens */
function jewelInit(){if(!jewelOpen()||!st.ten||!st.ten.t||st.ten.t.jeweller)return;st.ten.t.jeweller={lv:1};tenStart('jeweller')}
const gemCutKinds=(lv=jewelLv())=>GEM_CUT_KINDS.filter((_,i)=>lv>=[1,3,5][i]).flat();
const gemUpMax=(lv=jewelLv())=>lv>=9?5:lv>=7?4:lv>=4?3:lv>=2?2:1; /* highest tier an upgrade can make */
const gemUpNeed=(lv=jewelLv())=>lv>=10?2:3;
const gemUpCost=(t:number,lv=jewelLv())=>Math.round(GEM_UP[t]*(lv>=6?.75:1)); /* fusing tier t into t+1 */
const gemCutTier=(lv=jewelLv())=>lv>=8?2:1;
const jewelCnt=()=>{st.cnt.craft.jeweller=(st.cnt.craft.jeweller||0)+1};
function gemCrack(uid:number):number{const P=gemBag(),j=P.findIndex(g=>g.uid===uid);if(j<0)return 0;const n=GEM_GRIT[P[j].t-1]||0;const t=P[j].t;P.splice(j,1);st.grit=(st.grit||0)+n;jewelCnt();jcXp(JC_XP.crack*t);return n}
const gemCutOk=(k:string)=>!!GEMS[k]&&gemCutKinds().includes(k)&&(st.grit||0)>=GEM_CUT.grit&&hasMats(GEM_CUT.m)&&st.coins>=GEM_CUT.c&&gemBag().length<GEM_CAP;
function gemCut(k:string):Dict|null{if(!gemCutOk(k))return null;st.grit-=GEM_CUT.grit;payMats(GEM_CUT.m);st.coins=r2(st.coins-GEM_CUT.c);st.gemSpent=r2((st.gemSpent||0)+GEM_CUT.c);
 const g={uid:st.nid++,g:k,t:gemCutTier()};(st.gemSeen||(st.gemSeen={}))[k]=1;gemBag().push(g);jewelCnt();jcXp(JC_XP.cut);return g}
/* pouch gems that can be fused: groups of the same kind and tier below the cap, with enough copies */
function gemUpGroups():{g:string,t:number,n:number}[]{const m:Dict<number>={};for(const x of gemBag())if(x.t<gemUpMax())m[x.g+':'+x.t]=(m[x.g+':'+x.t]||0)+1;
 return Object.entries(m).filter(([,n])=>n>=gemUpNeed()).map(([k,n])=>{const[g,t]=k.split(':');return{g,t:+t,n}}).sort((a,b)=>b.t-a.t||a.g.localeCompare(b.g))}
function gemUpgrade(k:string,t:number):Dict|null{const need=gemUpNeed(),c=gemUpCost(t),P=gemBag(),L=P.filter(x=>x.g===k&&x.t===t);if(!GEMS[k]||t>=gemUpMax()||L.length<need||st.coins<c)return null;
 const used=new Set(L.slice(0,need).map(x=>x.uid));st.gems=P.filter(x=>!used.has(x.uid));st.coins=r2(st.coins-c);st.gemSpent=r2((st.gemSpent||0)+c);
 const g={uid:st.nid++,g:k,t:t+1};st.gems.push(g);jewelCnt();jcXp(JC_XP.up*t);if(ui.gsel&&used.has(ui.gsel))ui.gsel=0;return g}
const jewelOpen=()=>DEV_OPEN||!!(typeof st!=='undefined'&&st&&st.flags&&st.flags.boss_busstop);
