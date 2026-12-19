/* ---------- Trade grounds (docs/berufe-entwurf.md, step 7). Every trade gets its own combat ground on one shared map (zone 'trades'):
   normal areas with mastery and shifts, their own foes and loot, values from FOE_CURVE (AREA_LV). Stage 1 of each ground is made for 220-260
   (about Big Gaz); stages 2 and 3 follow later, behind gates in the trade trees.
   The map opens once any trade reaches PROF_HALF; a ground opens once its own trade does (area field trade, isOpen: from 'trades').
   Part 1 (19.12.2026) builds the map and The Tip (scavenging); part 2 The Depths (fishing, area field fxp: fishing XP per foe beaten);
   part 3 Back of House (cooking, area field crate: a delivery crate with ingredients per foe beaten, by chance);
   part 4 The Compost Heap (gardening, area field compost: every planted garden bed grows that many seconds per foe beaten);
   part 5 The Vault (jewelcraft, area field vbox: a safe-deposit box with a gem in it per foe beaten, by chance). That finishes stage 1 of all five.
   A ground that is not built yet stands on the map as a sign (used again for stages 2 and 3).
   Stage 2 (300-360) stands behind stage 1 of the same ground: it opens once stage 1 is cleared and the trade is at TRADE_STAGE_LV[2], which only
   the trade you master can reach (PROF_HALF caps the others). Stage-2 part 1 (19.12.2026): The Tip: The Sorting Line (area field belt:
   every foe beaten pushes the bin round on by that many seconds). Stage-2 part 2: The Depths: The Canal (fxp as at the well, plus area field line:
   the line left in the water lands a catch from the fountain table now and then). Stage-2 part 3: Back of House: The Cold Store (area field chill:
   a foe beaten there turns up a frozen ready meal now and then, one portion of a dish you can cook). Stage-2 part 4: The Compost Heap: The Worm
   Tunnels (area field dig: a foe beaten there unearths a seed packet now and then, a seed your gardening level can plant). Stage-2 part 5: The Vault:
   The Lobby (safe-deposit boxes as in the back yard, plus area field lost: a lost earring under the counter now and then, Glitter Grit and
   jewelcraft XP). That finishes stage 2 of all five. The gates in the trade trees from the design come with the trees.
   Stage 3 (400-460) lies on a map of its own, the far grounds (zone 'tfar'), because the trade grounds map is full. A stage-3 ground opens
   once its stage-2 ground (area field after) is cleared and the trade is at TRADE_STAGE_LV[3]. Each has a small end boss that drops the
   ground's gate item on the first win (TRADE_GATE): for now it makes that trade's tool TRADE_GATE_MUL times stronger; later it also opens
   the gate nodes in the trade trees. Stage-3 part 1 (19.12.2026): The Tip: The Summit (area field gull: a gull drops a bin-only material
   now and then; own bin) with Admiral Squawk. Stage-3 part 2: The Depths: The Harbour Basin (fxp as on every Depths stage, plus area
   field pot: a crab pot off the harbour wall now and then, POT_N of one fishing material) with Old Ironjaw. Stage-3 part 3: Back of House: The Big Kitchen (area field
   pass: a plate nobody collected from the pass now and then, one "Before the fight" dish) with Mother Dough. Stage-3 part 4: The Compost Heap:
   The Rotting Pit (area field muck: a shovel of black muck for one growing bed now and then, MUCK_T seconds of growth) with the champion marrow. Stage-3 part 5: The Vault: The Strongroom (safe-deposit boxes as on
   every Vault stage, plus area field tray: the coin sorter sorts one gem in your pouch up a tier now and then) with the time lock. That finishes
   stage 3 of all five. ---------- */
/* fishing XP for a foe beaten at a ground with fxp (The Depths): fxp idle casts' worth, with the notebook's XP bonus */
function tradeKillXp(A:Dict){if(!A.fxp||!PROF.fish)return;const F=FT();profXp('fish',Math.round(A.fxp*fishXpBase()*(1+(F.fxp||0))*10)/10,L=>{hint('notebook');note(`Fishing level ${L}!`,'good',true)})}
/* Back of House: a foe beaten there drops a delivery crate with chance A.crate: CRATE_N portions of one ingredient Morna sells (no herbs, no bait) */
const CRATE_N=2,CRATE_ING=()=>Object.keys(ING).filter(k=>!ING[k].herb&&k!=='bait');
function tradeCrate(A:Dict,got:string[]){if(!A.crate||R()>=A.crate)return;const ks=CRATE_ING(),id=ks[fl(R()*ks.length)];st.stock[id]=(st.stock[id]||0)+CRATE_N;got.push(`a delivery crate (${CRATE_N} ${ING[id].n.toLowerCase()})`)}
/* The Compost Heap: a foe beaten there turns the heap, and every planted bed in Mrs Annen's garden grows A.compost seconds
   (its planting time moves back; gardTick harvests as usual). Only while the garden is open */
function tradeCompost(A:Dict){if(!A.compost||!gOpen()||!st.gard||!st.gard.plots)return 0;let n=0;for(const p of st.gard.plots)if(p&&p.s&&p.t0){p.t0-=A.compost*1000;n++}return n}
/* The Vault: a foe beaten there springs a safe-deposit box with chance A.vbox (x the drop bonus of the shift): one gem, its tier from the drop's
   item level like region gems. The only gems outside the regions; the Vault opens at jewelcraft 50, so always after Big Gaz */
function tradeBox(A:Dict,il:number,drop:number,got:string[]){if(!A.vbox||R()>=A.vbox*drop)return;got.push('a safe-deposit box: '+dropGem(il))}
const TRADE_PT={x:318,y:398}; /* the way in: the lane from the market square at the bottom of the map */
const TRADE_GROUNDS:{k:string;n:string;x:number;y:number;d:string;a?:string}[]=[
 {k:'fish',n:'The Depths',x:112,y:112,d:'An old well shaft behind the allotments that goes much deeper than a well should, down to the bricked-over canal. Later: the harbour basin.',a:'t_depths1'},
 {k:'jewel',n:'The Vault',x:300,y:84,d:'The back yard of a bank that closed in a hurry. Something is still switched on behind the vault door. Behind it: the lobby. Later: the vault itself.',a:'t_vault1'},
 {k:'cook',n:'Back of House',x:532,y:104,d:'The loading bay behind the big kitchens, where the deliveries arrive and some of them walk off again. Down the ramp: the cold store. Later: the big kitchen itself.',a:'t_back1'},
 {k:'gard',n:'The Compost Heap',x:128,y:300,d:'The allotments’ compost heap, warm all year round. Whatever lives in it has been eating very well. Underneath: the worm tunnels. Later: the rotting pit.',a:'t_heap1'},
 {k:'scav',n:'The Tip',x:430,y:262,d:'The council tip with the bulky waste.',a:'t_tip1'}];
const tradeZoneOpen=()=>DEV_OPEN||!!(typeof st!=='undefined'&&st&&Object.keys(PROF).some(k=>PROF[k].s().lv>=PROF_HALF));
/* trade level a ground's stage (area field tst) needs: stage 1 at PROF_HALF, stage 2 above it (only the main trade gets there), stage 3 later */
const TRADE_STAGE_LV:Dict<number>={1:PROF_HALF,2:60,3:75}; /* stage 3 at 75 (design table: 90), see berufe-entwurf decision 22 */
const tradeStageLv=(A:Dict)=>TRADE_STAGE_LV[A.tst||1]||PROF_HALF;
const tradeAreaOpen=(A:Dict)=>DEV_OPEN||!!(PROF[A.trade]&&PROF[A.trade].s().lv>=tradeStageLv(A));
const tradeMsg=(A:Dict)=>{const F=AR[A.after||A.from],L=tradeStageLv(A),need=PROF[A.trade]&&PROF[A.trade].s().lv<L,way=F&&F.goal&&!done(A.after||A.from);
 return (need?`Only for people who know the trade: opens at ${PROF[A.trade].n} level ${L}${L>PROF_HALF?` (only the trade you master gets past ${PROF_HALF})`:''}.`:'')+(way?`${need?' ':''}Defeat ${F.goal} foes in ${F.n} to open the way.`:'')||'Locked.'};
/* The Sorting Line: a foe beaten there runs the line on, and the bin round comes A.belt seconds sooner (scavTick does the rounds; own dice, no R()) */
function tradeBelt(A:Dict){if(!A.belt||!scavOpen()||st.scav.off||!scavBin())return;st.scav.t+=A.belt}
/* The Canal: a foe beaten there gives the line in the water a tug, and with chance A.line it lands a catch from the fountain table (fishRoll,
   fishing level and notebook bonuses count) as an idle cast would (fishGet: casts, fishing XP, log). Foes and Fountain Regular pieces stay
   in the fountain: a bite like that is a snag here and lands nothing. Needs no bait: the line is baited with whatever the canal foes drop */
const LINE_KEEP=new Set(['mat','ing','coins']);
function tradeLine(A:Dict,got:string[]){if(!A.line||!PROF.fish||R()>=A.line)return;const c=fishRoll();if(!LINE_KEEP.has(c.k))return;fishGet(c,false);
 got.push(c.k==='mat'?`${MATS[c.id].n} on your line`:c.k==='ing'?'a fish on your line':'wishing coins on your line')}
/* The Cold Store: a foe beaten there knocks a forgotten tub off the shelf, and with chance A.chill it is a frozen ready meal: one portion of a
   pocket dish your cooking level knows (not the "Before the fight" plates, not the grissini), straight into the pocket stock. It counts as cooked
   (cookGive: dish XP and cooking XP, as one portion cooked at the Walentino) */
const chillDishes=()=>Object.keys(DISH).filter(id=>!DISH[id].bf&&!DISH[id].mat&&DISH[id].lv<=st.cook.lv);
function tradeChill(A:Dict,got:string[]){if(!A.chill||R()>=A.chill)return;const ks=chillDishes();if(!ks.length)return;const id=ks[fl(R()*ks.length)];cookGive(id,1,1);got.push(`a frozen ${DISH[id].n}`)}
/* The Worm Tunnels: a foe beaten there digs through a tunnel wall, and with chance A.dig it turns up a seed packet some allotment holder
   buried: one seed, drawn with the seed weights (rollSeed, so the Rare Seeds node counts) from the seeds your gardening level can plant.
   Herbs stay Morna-only (weight 0). Only while the garden is open, like every other seed find */
const digSeeds=()=>Object.keys(SEEDS).filter(id=>SEEDS[id].w>0&&SEEDS[id].lv<=st.gard.lv);
function tradeDig(A:Dict,got:string[]){if(!A.dig||!gOpen()||R()>=A.dig)return;const ok=new Set(digSeeds());if(!ok.size)return;let id='';for(let i=0;i<20&&!ok.has(id);i++)id=rollSeed();
 if(!ok.has(id))id=[...ok][fl(R()*ok.size)];st.gard.seeds[id]=(st.gard.seeds[id]||0)+1;got.push(`a buried packet of ${SEEDS[id].n}`)}
/* The Lobby: a foe beaten there knocks something loose from behind the counter, and with chance A.lost it is a lost earring:
   LOST_GRIT Glitter Grit for the gem bench (st.grit) and jewelcraft XP like cracking a tier-1 gem */
const LOST_GRIT=3;
function tradeLost(A:Dict,got:string[]){if(!A.lost||R()>=A.lost)return;st.grit=(st.grit||0)+LOST_GRIT;jcXp(JC_XP.crack);got.push(`a lost earring (${LOST_GRIT} Glitter Grit)`)}
/* ---------- stage 3: the far grounds map (zone 'tfar') ---------- */
const TFAR_PT={x:562,y:410}; /* the lane back to the trade grounds, bottom right */
const TFAR_GROUNDS:{k:string;n:string;x:number;y:number;d:string;a?:string}[]=[
 {k:'cook',n:'The Big Kitchen',x:120,y:104,d:'The big kitchen itself, where the ring road’s restaurants cook for a thousand covers a night and something has started cooking back.',a:'t_back3'},
 {k:'jewel',n:'The Strongroom',x:320,y:80,d:'Behind the vault door of the old savings bank, standing open since 2009. Something inside is still counting.',a:'t_vault3'},
 {k:'scav',n:'The Summit',x:496,y:128,d:'The top of the landfill, the highest point for miles.',a:'t_tip3'},
 {k:'fish',n:'The Harbour Basin',x:152,y:304,d:'Where the town canal comes out into the old harbour basin, deep, black and full of things that were thrown off the quay.',a:'t_depths3'},
 {k:'gard',n:'The Rotting Pit',x:384,y:288,d:'The pit behind the allotments where everything too far gone for the compost heap ends up. It bubbles.',a:'t_heap3'}];
/* the far grounds open once any stage-2 ground is cleared (or the first stage-3 trade level is reached) */
const tfarOpen=()=>DEV_OPEN||!!(typeof st!=='undefined'&&st&&tradeZoneOpen()&&(AREAS.some(A=>A.tst===2&&done(A.id))||Object.keys(PROF).some(k=>PROF[k].s().lv>=TRADE_STAGE_LV[3])));
const tfarAreaOpen=(A:Dict)=>tradeAreaOpen(A)&&(!A.after||done(A.after));
function tfarDecor(){return `<image href="${MAPIMG.tfar}" width="640" height="440" style="image-rendering:pixelated"/>`}
function tfarNodes(lab){const soon=TFAR_GROUNDS.filter(G=>!G.a||!AR[G.a]).map(G=>{const P=PROF[G.k],lv=P?P.s().lv:1;
  return `<g class="node" data-a="tsign" data-v="far:${G.k}"><circle cx="${G.x}" cy="${G.y}" r="36" fill="transparent"/><circle cx="${G.x}" cy="${G.y}" r="24" fill="#0b110e" stroke="#3a5247" stroke-width="3" stroke-dasharray="4 5"/>${P?`<image href="${sprUrl(P.ic)}" x="${G.x-14}" y="${G.y-14}" width="28" height="28" style="image-rendering:pixelated;opacity:.45"/>`:''}
  ${lab(G.x,G.y+44,esc(G.n),'#8a929c',15)}${lab(G.x,G.y+60,`${P?esc(P.n)+' '+lv+' · ':''}coming later`,'#6b7280',12)}</g>`}).join('');
 return `${lab(560,22,'FAR GROUNDS','#c9b27a',13)}<g class="node" data-a="zone" data-v="trades"><circle cx="${TFAR_PT.x}" cy="${TFAR_PT.y}" r="30" fill="transparent"/><circle cx="${TFAR_PT.x}" cy="${TFAR_PT.y}" r="18" fill="#16211c" stroke="#c9b27a" stroke-width="3"/>${lab(TFAR_PT.x,TFAR_PT.y+6,'↓','#c9b27a',18)}${lab(TFAR_PT.x-104,TFAR_PT.y+6,'Back to the trade grounds','#9db0a5',12)}</g>${soon}`}
/* the gate items: one per trade, from the small end boss of its stage-3 ground (first win). Kept in st.tgate (new field, empty by default) */
const TRADE_GATE_MUL=1.25;
const TRADE_GATE:Dict<{n:string;a:string;d:string}>={
 scav:{n:'The Tip Foreman’s Master Key',a:'t_tip3',d:'A brass key on a lanyard the gulls had been keeping under the paint tin. It opens every gate, shed and skip lock at the council tip.'},
 fish:{n:'The Harbourmaster’s Brass Telescope',a:'t_depths3',d:'Old Ironjaw had swallowed it with the harbourmaster’s last cast in 1981. Through it you can see every ripple in the basin, and which ones have a fish under them.'},
 cook:{n:'The First Head Chef’s Knife Roll',a:'t_back3',d:'Six knives in a canvas roll, stuck under Mother Dough’s jar with forty years of flour paste. Every one is sharpened to a sliver, and every one still knows its way around a kitchen.'},
 gard:{n:'The Show Judge’s Golden Trowel',a:'t_heap3',d:'The trophy of the 1987 allotment show, buried inside the champion marrow by a committee that never wanted to see it again. Whatever you plant with it comes up as if it had something to prove.'},
 jewel:{n:'The Assayer’s Gold Loupe',a:'t_vault3',d:'The loupe of the man who checked every gold bar that came into the strongroom, left on a hook behind the time lock. Through it every flaw in a stone stands out like a pothole.'}};
const tradeGateHas=(k:string)=>!!(st.tgate&&st.tgate[k]);
function tradeGate(A:Dict){const k=A.trade,G=TRADE_GATE[k];if(!G||G.a!==A.id||tradeGateHas(k))return;(st.tgate||(st.tgate={}))[k]=1;SC=null;
 note(`${G.n}! Your ${TOOLS[k]?TOOLS[k].n:'trade tool'} works ${pct(TRADE_GATE_MUL-1)} better from now on${TOOLS[k]&&!toolSt().own[k]?' (once you have made it)':''}.`,'good',true)}
/* The Harbour Basin: a foe beaten there knocks into the crab pots on the harbour wall, and with chance A.pot you haul one up:
   POT_N of one fishing material (seashells, driftwood, fish oil; MATS field fish). Store caps as everywhere (addMat) */
const POT_N=2,POT_MATS=['seashell','driftwood','fishoil'];
function tradePot(A:Dict,got:string[]){if(!A.pot||R()>=A.pot)return;const id=POT_MATS[fl(R()*POT_MATS.length)],n=addMat(id,POT_N);if(n)got.push(`a crab pot with ${MATS[id].n}${n>1?` ×${n}`:''}`)}
/* The Big Kitchen: a foe beaten there knocks the ticket rail, and with chance A.pass you grab a plate nobody collected from the pass: one portion
   of a "Before the fight" dish your cooking level knows, straight into the stock at home. It counts as cooked (cookGive: dish XP and cooking XP) */
const passDishes=()=>bfDishes().filter(id=>DISH[id].lv<=st.cook.lv);
function tradePass(A:Dict,got:string[]){if(!A.pass||R()>=A.pass)return;const ks=passDishes();if(!ks.length)return;const id=ks[fl(R()*ks.length)];cookGive(id,1,1);got.push(`${DISH[id].n} nobody collected from the pass`)}
/* The Rotting Pit: a foe beaten there splashes the pit, and with chance A.muck you bring back a shovel of its black muck for one bed in Mrs Annen's
   garden that is still growing (random): it grows MUCK_T seconds at once (its planting time moves back, never past ripe; gardTick harvests as usual).
   Only while the garden is open, like The Compost Heap */
const MUCK_T=1800;
const muckBeds=()=>(gOpen()&&st.gard&&st.gard.plots?st.gard.plots.filter(p=>p&&p.s&&p.t0&&p.t0+gDur(p.s)*1000>gNow()):[]);
function tradeMuck(A:Dict,got:string[]){if(!A.muck||R()>=A.muck)return;const B=muckBeds();if(!B.length)return;const p=B[fl(R()*B.length)],now=gNow();
 p.t0=Math.max(now-gDur(p.s)*1000,p.t0-MUCK_T*1000);got.push(`black muck for your ${SEEDS[p.s].crop}`)}
/* The Strongroom: a foe beaten there knocks a handful of loose stones into the coin sorter on the back wall, and with chance A.tray it sorts one gem
   in your pouch up a tier: the lowest pouch gem below the tier of the drop's item level (gemTier(il)), so it never makes a gem better than the
   strongroom could drop. Jewelcraft XP like a fuse of that tier. Nothing happens if no pouch gem is below that tier */
const trayGem=(il:number)=>{const T=gemTier(il);let w:Dict|null=null;for(const g of gemBag())if(g.t<T&&(!w||g.t<w.t))w=g;return w};
function tradeTray(A:Dict,il:number,got:string[]){if(!A.tray||R()>=A.tray)return;const g=trayGem(il);if(!g)return;const from=gemName(g);jcXp(JC_XP.up*g.t);g.t++;SC=null;
 got.push(`the coin sorter sorts your ${from} into a ${gemName(g)}`)}
/* The Summit: a foe beaten there scares the gulls off something, and with chance A.gull a gull drops a bin-only material (wire, screws, glass) at your feet */
function tradeGull(A:Dict,got:string[]){if(!A.gull||R()>=A.gull)return;const id=SCAV_NEW[fl(R()*SCAV_NEW.length)][0];if(addMat(id,1))got.push(`${MATS[id].n} a gull dropped`)}
/* the painted map (art/maps.py trades()), a title and the grounds that are not built yet as dim signs */
function tradeDecor(){return `<image href="${MAPIMG.trades}" width="640" height="440" style="image-rendering:pixelated"/>`}
function tradeNodes(lab){const soon=TRADE_GROUNDS.filter(G=>!G.a||!AR[G.a]).map(G=>{const P=PROF[G.k],lv=P?P.s().lv:1;
  return `<g class="node" data-a="tsign" data-v="${G.k}"><circle cx="${G.x}" cy="${G.y}" r="36" fill="transparent"/><circle cx="${G.x}" cy="${G.y}" r="24" fill="#0b110e" stroke="#3a5247" stroke-width="3" stroke-dasharray="4 5"/>${P?`<image href="${sprUrl(P.ic)}" x="${G.x-14}" y="${G.y-14}" width="28" height="28" style="image-rendering:pixelated;opacity:.45"/>`:''}
  ${lab(G.x,G.y+44,esc(G.n),'#8a929c',15)}${lab(G.x,G.y+60,`${P?esc(P.n)+' '+lv+' · ':''}coming later`,'#6b7280',12)}</g>`}).join('');
 return `${lab(560,22,'TRADE GROUNDS','#c9b27a',13)}<g class="node" data-a="zone" data-v="square"><circle cx="${TRADE_PT.x}" cy="${TRADE_PT.y}" r="30" fill="transparent"/><circle cx="${TRADE_PT.x}" cy="${TRADE_PT.y}" r="18" fill="#16211c" stroke="#c9b27a" stroke-width="3"/>${lab(TRADE_PT.x,TRADE_PT.y+6,'↓','#c9b27a',18)}${lab(TRADE_PT.x+92,TRADE_PT.y+6,'Back to the square','#9db0a5',12)}</g>${soon}`}
/* clicking a sign of a ground that is not built yet */
function tradeSignInfo(k:string){const far=k.startsWith('far:'),G=far?TFAR_GROUNDS.find(x=>'far:'+x.k===k):TRADE_GROUNDS.find(x=>x.k===k);if(!G)return '';const P=PROF[G.k];
 return `<div class="card stackv"><h3>${esc(G.n)}</h3><p class="mute">${esc(G.d)}</p><p class="mute small">${P?`The ${esc(P.n)} ground${far?', stage 3':''}. `:''}Not open yet: it comes with a later update. ${far?`Stage 3 opens once stage 2 of that ground is cleared and the trade is at level ${TRADE_STAGE_LV[3]}.`:`Each trade ground opens at that trade’s level ${PROF_HALF}.`}</p></div>`}
