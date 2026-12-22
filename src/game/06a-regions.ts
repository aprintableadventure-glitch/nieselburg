/* ---------- A1 (18.12.2026): the city map and the bus network (V3). After Big Gaz the bus at the Bus Shelter runs into the city.
   You pick ONE line: Mrs Birzer pays for one monthly ticket, so the other lines stop for you until your region is cleaned up
   (its end boss beaten); then they run again, to Mrs Birzer's rivals (V3, later). The pick lives in st.region and is final for this journey;
   the prestige "new journey" (V5) picks again. Only regions with areas can be picked (built:1); the rest show "Bus not running yet".
   x/y: the stop on the city map (640×440), path: the bus line's way from Kumpfmühl, line: the bus number, c: the line's colour,
   lv: the levels the region is made for, boss: the areas whose end boss clears the region (one per faction; you fight the one
   on the beaten faction's ground, F1 part 5), wip: still being built (R2, 21.12.2026): only its first areas exist, the pick warns about it ---------- */
const CITY_HOME={x:120,y:332}; /* Kumpfmühl: the Bus Shelter on the market square */
const REGIONS:Dict<{n:string,line:number,c:string,x:number,y:number,path:number[][],lv:number[],built:number,wip?:number,boss?:string[],d:string,plan:string,bye:string}>={
 hafenost:{n:'Hafenost',line:5,c:'#e08a2a',x:540,y:196,path:[[280,312],[440,248]],lv:[230,450],built:1,boss:['h_unionhall','h_darkstore'],
  d:'The harbour in the east: warehouses, cranes, parcel robots and a night shift that never ends. Parcels that never arrive, scanners that never stop beeping and a management that keeps saying “we are a family”.',
  plan:'A logistics park “with waterside living”. The waterside is the loading dock.',
  bye:'The 5 leaves without you, full of people in hi-vis vests asleep against the windows.'},
 stadtalt:{n:'Stadtalt',line:1,c:'#c8323b',x:300,y:204,path:[[200,280]],lv:[230,450],built:1,boss:['s_crypt','s_hq'],
  d:'The old town around the cathedral and the stone bridge: tour groups with little flags, buskers, guides and cobblestones under heritage protection, one by one.',
  plan:'A holiday flat in every second house, with a key box at every door.',
  bye:'The 1 leaves without you. A tour group waves from the back window, all with the same umbrella.'},
 hofamstadt:{n:'Hofamstadt',line:12,c:'#3b6fd1',x:262,y:64,path:[[200,280],[280,176]],lv:[230,450],built:1,boss:['o_pump','o_pent'],
  d:'Across the bridge, on the islands and the north bank: beer gardens, regulars’ tables, students, swans that claim the riverbank and stories about the last flood.',
  plan:'Luxury lofts with a river view, and complaints about the noise from the beer garden.',
  bye:'The 12 leaves without you. Somebody on board is already telling the story of the big flood.'},
 berggalgen:{n:'Berggalgen',line:6,c:'#2f8a4a',x:488,y:322,path:[[280,312],[420,328]],lv:[230,450],built:1,boss:['b_plenary','b_grants'],
  d:'The university on the hill: flat-share castings, queues at the canteen, labs, funding applications, exam panic and a fridge nobody cleans.',
  plan:'Micro-apartments at macro prices. Twelve square metres, “fully furnished” (one hook).',
  bye:'The 6 leaves without you, packed with students who are all late for the same exam.'},
 weinburging:{n:'Weinburging',line:11,c:'#b06ad1',x:584,y:398,path:[[280,312],[420,340],[540,388]],lv:[230,450],built:1,boss:['w_green','w_field'],
  d:'The new estates in the south: show homes, front-garden contests, convoys of cargo bikes and owners’ meetings about the bin shed.',
  plan:'More new builds. Then more after that.',
  bye:'The 11 leaves without you. Three cargo bikes are strapped to the front and nobody is happy about it.'}};
const cityOpen=()=>DEV_OPEN||!!(typeof st!=='undefined'&&st&&st.flags&&st.flags.boss_busstop);
const regionOf=()=>REGIONS[st.region]?st.region as string:'';
/* the chosen region is cleaned up once its end boss is beaten; until then the other lines stop for you */
const regionCleared=()=>{const r=REGIONS[regionOf()];return !!(r&&r.boss&&r.boss.some(b=>st.flags['boss_'+b]))};
const lineRuns=id=>{const r=REGIONS[id];if(!r||!r.built)return false;const mine=regionOf();return !mine||mine===id||regionCleared()};
function regionPick(id){const r=REGIONS[id];if(!cityOpen()||!r||!r.built||regionOf())return false;st.region=id;dirty=true;
 note(`You get on the ${r.line} to ${r.n}. Mrs Birzer pays the monthly ticket, for this line only.`,'good',true);
 for(const k in REGIONS)if(k!==id)note(REGIONS[k].bye,'',false);cutQueue('ride_'+id);return true}

/* R1: a region's own map opens once you ride its line (or everything in the DEV_OPEN build) and it has areas */
const regionZoneOpen=(z:string)=>!!(REGIONS[z]&&cityOpen()&&(DEV_OPEN||regionOf()===z)&&AREAS.some(A=>A.zone===z));
/* where the bus stops on each region map (the loop you start from) and the signs painted over the map (x, y, text, colour, size) */
const REGION_BUS:Dict<{x:number,y:number}>={hafenost:{x:88,y:376},stadtalt:{x:84,y:372},hofamstadt:{x:84,y:372},berggalgen:{x:84,y:372},weinburging:{x:84,y:372}};
const REGION_SIGNS:Dict<any[]>={hafenost:[[284,258,'GATE 3','#f4efe6',11],[150,104,'HALL A','#d7ded9',10],[596,96,'COLD STORE','#d7ded9',10],[440,180,'BASIN 2','#9fd3ff',10]]};
REGION_SIGNS.stadtalt=[[356,190,'CATHEDRAL','#f4efe6',11]]; /* R2 part 3: the bridge and the market hall are areas now, their names stand on the map; part 9: the sign moved right for the crypt */
REGION_SIGNS.hofamstadt=[[164,398,'OLD BRIDGE','#d7ded9',10]]; /* R3 parts 2, 3, 5 and 8: the earlier signs are areas now, their names stand on the map; the bridge itself stays a sign */
REGION_SIGNS.berggalgen=[[606,152,'THE LABS','#d7ded9',10]]; /* R4 parts 2, 3, 5, 6 and 8: the earlier signs are areas now, their names stand on the map; the lab block itself stays a sign; part 11: moved to the east block, the lab stores need the room */
REGION_SIGNS.weinburging=[[340,210,'THE LAST FARM','#f4efe6',10]]; /* R5 parts 2, 3, 5 and 6: the earlier signs are areas now, their names stand on the map; the farm belongs to nobody and stays a sign */
REGION_SIGNS.hafenost.push([150,146,'CANTEEN','#f4b0a8',10],[490,176,'GLASS OFFICE','#9fd3ff',10]); /* F1: the two faction areas */

/* ---------- F1 (18.12.2026): two rival factions in every region (Lutz, 16.12.2026). A cutscene introduces both when you first clear the
   arrival area; then each has its own first areas. Around level 290 both first minibosses stand ready: whoever you beat decides your side,
   you join the OTHER faction (beat the union's steward and management takes you on, and the other way round). After that only areas against
   the beaten faction remain, with its second miniboss (~360) and its end boss (~440), which cleans up the region. No reputation anywhere:
   the only choice is which boss you beat. Data only so far: perks, traders and recipes come with the miniboss step.
   reg: region, s: leader sprite, lead: leader, c: colour, d: who they are, perks: what joining gives (shown in the cutscene and the wiki),
   bosses: [first miniboss, second miniboss, end boss] (names, values come later), area: the faction's first area.
   Perks that work (since 18.12.2026, once you have joined): e = bonus while you fight anywhere in the faction's region,
   night = extra bonus there on a night shift or harder (shift >= 1). soon: perks[] indexes that come later with the faction trader ---------- */
const FACTIONS:Dict<{n:string,reg:string,s:string,lead:string,c:string,d:string,perks:string[],bosses:string[],area:string,e?:Dict,night?:Dict,soon?:number[]}>={
 union:{n:'Night Shift Union',reg:'hafenost',s:'brunhilde',lead:'Shop Steward Brunhilde',c:'#c8323b',area:'h_canteen',
  d:'The warehouse workers of the night shift. Tea, solidarity and a rulebook older than the harbour. They want the hub to stay a place where people work, not a park “with waterside living”.',
  perks:['Stamina and life for long night shifts','More XP on night shifts','Tools made in the union workshop'],e:{hpP:.1,regenI:.25},night:{xp:.15},
  bosses:['Shop Steward Brunhilde','The Pallet Jack Twins','Strike Captain Horst']},
 mgmt:{n:'Logistics Management',reg:'hafenost',s:'kevin',lead:'Synergy Coach Kevin',c:'#3b6fd1',area:'h_office',
  d:'The glass office, the shift supervisors and their parcel robots. Faster, leaner, more synergy. They want the hub fully automated, and they would love to sell the quay to Mrs Birzer.',
  perks:['Attack speed and tempo','More coins from every job','Robot parts from the management store'],e:{aspd:.08,mc:.15},
  bosses:['Synergy Coach Kevin','Route Optimiser 3000','Shift Supervisor Unit 9']},
 /* R2 part 2 (21.12.2026): the two Stadtalt factions. Their bosses come with the next parts (names here are the plan) */
 heritage:{n:'Old Town Heritage Society',reg:'stadtalt',s:'adelheid',lead:'Chairwoman Adelheid',c:'#2e7a3e',area:'s_museum',
  d:'Retired teachers, a former town archivist and a great many sensible shoes. They have measured every window in the old town and want each one to stay the size it was in 1480. A key box, they say, is vandalism with a PIN.',
  perks:['Life and armour like an old town wall','More XP on night shifts','Restored antiques from the Society’s archive'],e:{hpP:.06,defP:.1},night:{xp:.15},
  bosses:['Chairwoman Adelheid','The Listed Building Inspector','The Town Founder’s Statue']},
 syndicate:{n:'Holiday Let Syndicate',reg:'stadtalt',s:'jonas',lead:'Superhost Jonas',c:'#8a5aa8',area:'s_keybox',
  d:'Young men in quilted gilets with forty flats each, every one of them called “Charming Old Town Loft”. They want a key box on every door, a cleaning fee on every bed and the last residents gone by the next check-in. Mrs Birzer finds them inspiring.',
  perks:['Crits from five-star reviews','More coins from every job','Gadgets from the key-box supplier'],e:{crit:.03,mc:.15},
  bosses:['Superhost Jonas','The Cleaning Crew','The Algorithm']},
 /* R3 part 2 (21.12.2026): the two Hofamstadt factions. First minibosses since part 4, the second since part 7, the end bosses since part 10, the traders since part 11 */
 regulars:{n:'Pub Regulars',reg:'hofamstadt',s:'xaver',lead:'Head Regular Xaver',c:'#c49a22',area:'o_beer',
  d:'Anglers, retired tram drivers and one former goalkeeper, all at the same table every evening. They have survived four floods, six landlords and a smoking ban. They want the river, the beer garden and the noise to stay exactly where they are, and they are happy to explain why, from the beginning.',
  perks:['A strong stomach and a recovery that never hurries','Food that heals more, eaten at a proper table','Gear from the regulars’ fishing shed'],e:{hpP:.06,regenI:.2,feed:.25},
  bosses:['Head Regular Xaver','The Last-Orders Bell','The High-Water Mark']},
 lofts:{n:'Riverside Lofts',reg:'hofamstadt',s:'clarissa',lead:'Loft Curator Clarissa',c:'#2db3a6',area:'o_flat',
  d:'Investors who fell in love with the lively riverside and would now like it to be quiet. Forty units, floor-to-ceiling glass, one shared kayak. They have complained about the beer garden eleven times, and the first loft is not even finished. Mrs Birzer has asked for their brochure twice.',
  perks:['The accuracy and evasion of somebody with a personal trainer','More coins from every job','Designer fittings from the show-flat catalogue'],e:{accP:.06,evaP:.06,mc:.15},
  bosses:['Loft Curator Clarissa','The Noise Complaint','The Show Home of the Future']},
 /* R4 part 2 (22.12.2026): the two Berggalgen factions. First minibosses since part 4, the second since part 7, the end bosses since part 10, the traders since part 11 */
 collective:{n:'Student Collective',reg:'berggalgen',s:'malte',lead:'Floor Speaker Malte',c:'#cc6526',area:'b_kitchen',
  d:'Eleven people to a kitchen, forty to a meeting, and every decision unanimous or postponed. They want rooms that cost less than the degree, a canteen that stays open after two, and the hill for everybody. They have been about to clean the fridge since 2011.',
  perks:['The strength of a whole corridor behind you','Leftovers that heal more than they should','Gear from the dorm’s swap shelf'],e:{dmgP:.05,hpP:.04,feed:.25},
  bosses:['Floor Speaker Malte','The Washing-Up Rota','The Shared Fridge']},
 labadmin:{n:'Lab Administration',reg:'berggalgen',s:'edeltraud',lead:'Professor Edeltraud',c:'#6fa0f0',area:'b_lab',
  d:'They once wanted to understand the world and now mostly apply for the money to do so. They need the dorms’ floor space for a Centre of Excellence, which is excellent because the application says so. Everything that escapes from the basement is called a “spin-off”. Mrs Birzer would like to be one.',
  perks:['Crits, reproducible under laboratory conditions','More item drops, some of them mutated','Tonics from the lab stores'],e:{crit:.02,accP:.04,loot:.1},
  bosses:['Professor Edeltraud','Reviewer Number Two','The Grant That Applied for Itself']},
 /* R5 part 2 (22.12.2026): the two Weinburging factions. First minibosses since part 4, the second since part 7, the end bosses since part 10, the traders since part 11 */
 residents:{n:'Residents’ Association',reg:'weinburging',s:'roswitha',lead:'Hedge Warden Roswitha',c:'#94d26a',area:'w_hedge',
  d:'The people who moved in first and have been voting on everybody else ever since. One hedge height, one roof colour, quiet from twelve to three. They want no more houses, now that they have theirs, and they have been arguing about the bin shed since before it was built.',
  perks:['An armour as dense as the hedge','The recovery of somebody with a lawn chair and a view','Gear from the association’s garden shed'],e:{defP:.1,regenI:.25},
  bosses:['Hedge Warden Roswitha','The Extraordinary General Meeting','The House Rules, Fourteenth Edition']},
 developers:{n:'Show Home Developers',reg:'weinburging',s:'torsten',lead:'Sales Director Torsten',c:'#f2c14e',area:'w_show',
  d:'They sell houses that do not exist yet to people who cannot afford them yet. Four show homes, one crane, thirty-five years of repayments. They need the last farm for phase three, and the Residents’ Association for nothing at all. Mrs Birzer has reserved plot 41 under four different names.',
  perks:['The force of something that is still being built','More coins from every job','Fittings from the list of paid extras'],e:{dmgP:.05,mc:.15},
  bosses:['Sales Director Torsten','The Thirty-Five-Year Repayment Plan','The Crane That Wants One More Floor']}};
/* F1 part 6 (18.12.2026): each faction's trader, open once you have joined it (a node on the region map near the faction's first area).
   pid = the trader's portrait (bp_<pid>_<mood>, art/bigportraits.py, Pinboard only).
   kit = the third perk, a ladder bought one step at a time with coins; every step adds e while you fight in the region (facE).
   The trader also sells gadgets against the rival faction's later bosses (GADGET entries with fac, 08-morna-cooking.ts) */
const FTRADE:Dict<{n:string,who:string,pid:string,ic:string,x:number,y:number,up?:number,d:string,kit:{n:string,names:string[],cost:number[],e:Dict}}>={
 union:{n:'Union Workshop',who:'Fitter Dot',pid:'dot',ic:'wrench',x:72,y:250,
  d:'A container behind the canteen with a vice, a radio and forty years of tools nobody is allowed to borrow. Fitter Dot makes you the real thing, for members only, at members’ prices that are still prices.',
  kit:{n:'Workshop tools',names:['A Proper Spanner','Torque Wrench','Riveting Set','Welding Rig','The Branch Toolbox'],cost:[4000,10000,20000,40000,80000],e:{dmgP:.03,defP:.04}}},
 mgmt:{n:'Management Store',who:'Procurement Officer Tamsin',pid:'tamsin',ic:'clipboard',x:486,y:334,up:1,
  d:'A glass cupboard in the office lobby full of parts from robots that were “sunset”. Tamsin hands them out against a purchase order, a cost centre and your coins.',
  kit:{n:'Robot parts',names:['Spare Servo','Lidar Puck','Gripper Upgrade','Neural Co-Processor','Prototype Exo-Arm'],cost:[4000,10000,20000,40000,80000],e:{dmgP:.03,accP:.04}}},
 /* R2 Stadtalt part 11 (21.12.2026): the Stadtalt traders, same prices as in Hafenost (both districts cover the same levels) */
 heritage:{n:'Society Archive',who:'Archivist Irmgard',pid:'irmgard',ic:'newspaper',x:66,y:290,up:1,
  d:'A back room of the museum with green filing cabinets, white cotton gloves and a kettle older than most of the exhibits. Irmgard lends members the restored pieces against a deposit she calls a donation, and she writes every one of them down twice.',
  kit:{n:'Restored antiques',names:['Brass Doorknob From 1702','Cast-Iron Boot Scraper','Guild Hall Key','Plaster Cast of a Gargoyle','The Founder’s Walking Stick'],cost:[4000,10000,20000,40000,80000],e:{dmgP:.03,hpP:.04}}},
 syndicate:{n:'Key Box Supplier',who:'Wholesaler Marvin',pid:'marvin',ic:'keyring',x:570,y:395,
  d:'A van in the loading bay behind the market hall, its doors open, full of boxes that all say SMART on the side. Marvin sells to members in bulk only, and to everyone else not at all. Receipts are “available on request”.',
  kit:{n:'Smart-home kit',names:['Bulk Pack of Key Boxes','Smart Doorbell','Keyless Entry Fob','Noise Sensor Hub','The Master Code'],cost:[4000,10000,20000,40000,80000],e:{dmgP:.03,crit:.01}}},
 /* R3 part 11 (22.12.2026): the Hofamstadt traders, same prices as in the other districts */
 regulars:{n:'Fishing Shed',who:'Bait Warden Resi',pid:'resi',ic:'wellies',x:68,y:34,
  d:'A shed behind the beer garden that smells of river, rope and a sandwich from last season. Resi has looked after the regulars’ tackle since 1979. She lends nothing and sells only to people who know when to be quiet, which on this side of the river means during the football.',
  kit:{n:'Fishing-shed gear',names:['Net With One Hole Too Many','Waxed Vest With Eleven Pockets','Grandad’s Boat Hook','The Good Thermos','The 1988 Cup Reel'],cost:[4000,10000,20000,40000,80000],e:{dmgP:.03,regenI:.08}}},
 lofts:{n:'Sample Room',who:'Interior Stylist Fabienne',pid:'fabienne',ic:'card',x:487,y:350,up:1,
  d:'A white room on the south bank with one chair that nobody may sit on and four hundred door handles in velvet drawers. Fabienne sells to future residents only. Prices are “on request”, and when you request them she closes her eyes for a moment.',
  kit:{n:'Designer fittings',names:['Soft-Close Hinge','Handle for a Handleless Kitchen','Brushed-Steel Dimmer','Tap From an Island With One Tap Maker','The Signature Doorknob'],cost:[4000,10000,20000,40000,80000],e:{dmgP:.03,evaP:.04}}},
 /* R4 part 11 (22.12.2026): the Berggalgen traders, same prices as in the other districts */
 collective:{n:'Swap Shelf',who:'Shelf Keeper Bente',pid:'bente',ic:'boxlid',x:68,y:40,
  d:'A shelf on the ground floor of House 1 where everybody leaves what they no longer need and takes what somebody else does. Bente keeps the list. In principle everything is free. In practice there is a suggested donation, and Bente suggests it very clearly.',
  kit:{n:'Swap-shelf finds',names:['Frying Pan With a History','Bunk-Bed Ladder','Pressure Cooker Without a Manual','Megaphone From the Last Occupation','The Thirteenth-Semester Rucksack'],cost:[4000,10000,20000,40000,80000],e:{dmgP:.03,feed:.08}}},
 labadmin:{n:'Lab Stores',who:'Lab Technician Arno',pid:'arno',ic:'bottle',x:484,y:52,
  d:'A steel cupboard at the end of the lab corridor with three locks and a sheet to sign. Arno has worked here for thirty-four years, has outlasted nine professors and is the only person who knows what is in the brown bottles. He fills them for staff only. The label says “tonic”, in pencil.',
  kit:{n:'Lab tonics',names:['Brown Bottle, Unlabelled','Effervescent Tablet, Do Not Chew','Centrifuged Filter Coffee','Tonic, Batch Eleven','The Bottle Behind the Other Bottles'],cost:[4000,10000,20000,40000,80000],e:{dmgP:.03,aspd:.01}}},
 /* R5 part 11 (22.12.2026): the Weinburging traders, same prices as in the other districts */
 residents:{n:'Garden Shed',who:'Shed Treasurer Hiltrud',pid:'hiltrud',ic:'rake',x:58,y:36,
  d:'The association’s own shed, two metres by two, built one centimetre under the size that needs a permit. Everything inside hangs on a nail, and round every nail somebody has drawn the outline of what belongs there. Hiltrud keeps the key and the cash box. Members may buy. Members may also borrow, but nobody has ever got through the form.',
  kit:{n:'Garden-shed gear',names:['Length of Willow Fence','Knee Pads for the Edges','Wheelbarrow Lid','Privacy Screen, Two Metres','The Association’s Own Gate'],cost:[4000,10000,20000,40000,80000],e:{dmgP:.03,blk:.01}}},
 developers:{n:'Extras Desk',who:'Upgrade Adviser Kilian',pid:'kilian',ic:'clipboard',x:580,y:50,up:1,
  d:'A desk at the back of the fourth show home where buyers learn what the price did not include: doors, for example. Kilian has a list of four hundred extras and a very soft voice. For staff he goes straight to the good page. It is still not free, he says, but it is honest, and he looks a little surprised at the word.',
  kit:{n:'Paid extras',names:['Second Coat of Paint','Triple Glazing','Underfloor Heating, One Room','Lightning Rod With Warranty','The Front Door'],cost:[4000,10000,20000,40000,80000],e:{dmgP:.03,resA:.03}}}};
const fkitLv=(k:string)=>((st.fkit||{})[k]||0);
const fkitE=(k:string)=>{const T=FTRADE[k],n=fkitLv(k),o:Dict={};if(T&&n)for(const[s,v]of Object.entries(T.kit.e))o[s]=v*n;return o};
const ftradeOpen=()=>!!FTRADE[facOf()];
const factionsOf=(reg:string)=>Object.keys(FACTIONS).filter(k=>FACTIONS[k].reg===reg);

/* F1 part 2 (18.12.2026): the side is decided by the first miniboss you beat (h_picket: Brunhilde, h_coldstore: Kevin, both ~290).
   You join the rival faction for this journey (st.fac); your new side's own boss stands down, the beaten one can be fought again */
const facOf=()=>FACTIONS[st.fac]?st.fac as string:'';
const facRival=(k:string)=>{const F=FACTIONS[k];return F?factionsOf(F.reg).find(x=>x!==k)||'':''};
/* an area's boss belongs to a faction you have joined: it is on your side now */
const facAlly=A=>!!(A&&A.fac&&A.boss&&facOf()&&facOf()===A.fac);
function factionJoin(A){if(!A||!A.fac||facOf())return;const k=facRival(A.fac),F=FACTIONS[k];if(!F)return;st.fac=k;SC=null;dirty=true;
 note(`You beat ${MON[A.boss].n}. ${F.lead} offers you a place with the ${F.n}. You are on their side for this journey.`,'good',true)}
/* R1 part 3 (18.12.2026): areas on the beaten faction's ground (field vs) open from the area of that faction's first miniboss, once you beat
   that boss and joined the other side. If you joined by beating the other boss, these stay shut for this journey.
   R1 part 4: a later area on that ground opens from the one before it (from is another vs area): it needs that area cleared */
/* R1 part 5: behind a vs area with a boss (the second miniboss) the next area needs that boss beaten */
const facVsStep=A=>{const F=AR[A.from];return F&&F.vs?(F.boss?!!st.flags['boss_'+F.id]:done(F.id)):!!st.flags['boss_'+A.from]};
const facVsOpen=A=>!!(A&&A.vs&&facVsStep(A)&&facOf()&&facOf()===facRival(A.vs));
const facVsMsg=A=>{const F=AR[A.from],mine=facOf()&&facOf()!==facRival(A.vs);if(mine)return `You are with the ${FACTIONS[facOf()].n}. This is not your fight on this journey.`;
 if(F.vs&&facOf())return F.boss?`Beat ${MON[F.boss].n} in ${F.n} to open the way.`:`Defeat ${F.goal} foes in ${F.n} to open the way.`;
 let b=F;while(b&&!b.boss&&b.vs)b=AR[b.from];const B=b&&MON[b.boss];return `Beat ${B?B.n:'the miniboss'} in ${b?b.n:F.n} to fight on the ${FACTIONS[A.vs].n}’s ground. Only for heroes who join the ${FACTIONS[facRival(A.vs)].n} that way.`};
/* the perks of your faction while you fight in its region (stats() adds them; SC resets when a fight starts) */
function facE(){const F=FACTIONS[facOf()];if(!F||!st.area||zoneOf(st.area)!==F.reg)return null;const o:Dict={...(F.e||{})};for(const[k,v]of Object.entries(fkitE(facOf())))o[k]=(o[k]||0)+v;
 if(F.night&&shiftOf(st.area)>0)for(const[k,v]of Object.entries(F.night))o[k]=(o[k]||0)+v;return o}
/* readable perk lines for the wiki and the Hero tab */
const facFx=(k:string)=>{const F=FACTIONS[k];if(!F)return [];const r=REGIONS[F.reg]?REGIONS[F.reg].n:'the district';
 return [...(F.e?effL(F.e).map(s=>`${s} in ${r}`):[]),...(F.night?effL(F.night).map(s=>`${s} on ${r} night shifts`):[]),...(F.soon||[]).map(i=>`${F.perks[i]} (with the faction trader, coming later)`),...(FTRADE[k]?[`${FTRADE[k].kit.n} from the ${FTRADE[k].n}${fkitLv(k)?` (${fkitLv(k)} / ${FTRADE[k].kit.cost.length}: ${effL(fkitE(k)).join(', ')} in ${r})`:''}`]:[])]};

/* ---------- Story of the choice (18.12.2026, roadmap "Story der Wahl"): Mrs Birzer "expands" into the region you clean up.
   Every story step there (a story flag: area cleared or boss beaten) adds one property to her portfolio. The region card on the city map,
   the wiki, the diary, the Gazette's small ads and the front page after the end boss tell it. Pairs of flags belong to the two sides
   (steward/synergy, twins/optimiser, horst/unit9): only one of each happens on a journey.
   BIRZER_BUYS: at = story flag, t = what she buys. REGION_ADS: small ads in the morning Gazette (at 'region' = you rode the line).
   REGION_END: the front page after the region's end boss (head, sub, photo = area stage, ads, the other lines running again) ---------- */
const BIRZER_BUYS:Dict<{at:string,t:string}[]>={hafenost:[
 {at:'h_gate',t:'An empty warehouse at Gate 3, “a character property”'},
 {at:'steward',t:'The canteen yard, from a management that took it off the union the same morning'},
 {at:'synergy',t:'The glass office car park, “only temporarily”, from a management that suddenly needs cash'},
 {at:'twins',t:'Forty unloaded containers, to be let as “micro-studios with a sea view”'},
 {at:'optimiser',t:'The van depot, now parking for the “waterside living” show flat'},
 {at:'horst',t:'Union Hall, Branch 7, signed on the bonnet of Kevin’s car (now HUB 7)'},
 {at:'unit9',t:'The empty quay next to the dark store, measured with her own tape'}],
 stadtalt:[
 {at:'s_dom',t:'A narrow house on Cathedral Square with a key box by the door, “a holiday let in waiting”'},
 {at:'s_museum',t:'The museum’s old caretaker flat, “with original features and original damp”'},
 {at:'s_keybox',t:'Two flats in Key Box Alley, bought from a superhost who needed cash for a third'},
 {at:'s_bridge',t:'The bridge tower’s upper floor, “a once-in-nine-hundred-years opportunity”, scaffolding included'},
 {at:'s_markthall',t:'A stall in the Old Market Hall, to be let as a “micro-loft with food court access”'},
 {at:'chairwoman',t:'The floor above the bridge tower, from a Syndicate that took it off the Society the same afternoon'},
 {at:'superhost',t:'A row of market stalls, “only temporarily”, from a Syndicate that suddenly needs cash'},
 {at:'s_saltstore',t:'The salt store’s loft, “eleven lofts in one”, bought while the Heritage Society was still writing its objection'},
 {at:'s_stag',t:'Three flats on Stag Party Lane, sold cheap by a Syndicate tired of the neighbours’ complaints'},
 {at:'s_tower',t:'The fifth floor of the Patrician Tower, “a penthouse in the making”, with no lift and a jackdaw as sitting tenant'},
 {at:'s_laundry',t:'A cellar vault next to the Turnover Laundry, “ideal as a wine bar or a very small flat”'},
 {at:'s_lodge',t:'The masons’ old stone store behind the cathedral, “a loft with a view of eternity”, while the scaffolding was down for a day'},
 {at:'s_backoffice',t:'Two pews and the vestry of the old chapel, sold off by a Syndicate that had run out of room for its servers'},
 {at:'s_crypt',t:'The vault’s old ticket office at the top of the crypt stairs, “a kiosk with a captive audience”'},
 {at:'s_hq',t:'The merchant’s attic by the river, beanbag included, from a Syndicate that has moved its office “to the cloud”'},
 {at:'inspector',t:'The top three floors of the Patrician Tower, “The Patrician Lofts, Phase Two”, from a Syndicate that owes the bank for the rest'},
 {at:'cleaningcrew',t:'The vaults under the old town with their fourteenth-century arch, from a Syndicate that needed cash again'},
 {at:'founder',t:'The founder’s empty plinth in the crypt and the vault around it, “a statement space”, from a Syndicate that wanted it for a wine bar'},
 {at:'algorithm',t:'Listing HQ and all four hundred listings in it, for one pound and the beanbag, from a Syndicate that could no longer set its own prices'}],
 hofamstadt:[
 {at:'o_swan',t:'The strip of grass between the swan meadow and the river, “building land with established wildlife”'},
 {at:'o_beer',t:'The gravel under the beer garden, but not the tables, not the trees and, she was told at length, not the end table'},
 {at:'o_flat',t:'The show flat’s guest bathroom, bought off-plan. There is no plan for the pipes'},
 {at:'o_street',t:'Three empty shops on the old high street, to become “flagship living”. The closing-down sale is included and cannot be closed'},
 {at:'o_phase',t:'One parking space under Phase One, wider than the flat above it and only slightly cheaper'},
 {at:'headregular',t:'The button shop and the outfitter next door, from Riverside Lofts, who had owned them for about an hour'},
 {at:'curator',t:'Six finished lofts in Phase One, “at a very discreet price”, from an investor who would rather not be named'},
 {at:'o_boat',t:'The boathouse, “four berths, one of them dry”. The boats have been given until Friday'},
 {at:'o_pool',t:'Forty-one pool loungers and the strip of roof they stand on, to be let by the hour, towel extra'},
 {at:'o_brew',t:'The ice cellar under the Old Brewery, “naturally cooled living”, forty units, no windows, one ghost of a smell'},
 {at:'o_lounge',t:'The Quiet Lounge, silence included. She has already raised the rent for it, in a whisper'},
 {at:'lastbell',t:'The whole Old Brewery, “The Brewhouse Residences”, forty-one units. The bell stays as a feature and will be rung when rent is due'},
 {at:'noiseletter',t:'The riverside path in front of the Quiet Lounge, from a faction that could no longer pay its own solicitor'},
 {at:'o_plots',t:'Plots one to twelve of the allotments, “private edible gardens”. The radishes are included, the grudges are extra'},
 {at:'o_gallery',t:'The Gallery, with everything on the walls. She thought the nail was a fault and had it pulled out'},
 {at:'o_pump',t:'The Pump House, “river spa, natural water supply”. The water has been told to wait for the opening'},
 {at:'o_pent',t:'The Penthouse, sold as seen. It asked her for three references. She asked it for a deposit, and it paid'},
 {at:'highwater',t:'The river island, all of it that is above water, from Riverside Lofts, the day after they had read the insurance quote'},
 {at:'showhome',t:'Riverside Lofts, all forty units and the shared kayak, for one pound, from investors who no longer felt at home'}],
 berggalgen:[
 {at:'b_campus',t:'Fourteen parking spaces on the campus hill, each one “a compact studio with excellent transport links”'},
 {at:'b_kitchen',t:'The broom cupboard behind the shared kitchen, “a micro-apartment with catering”. The catering has been asked to stop moving'},
 {at:'b_lab',t:'The emergency shower in Practical Lab 0.12, as the bathroom for eleven future tenants. It has excellent pressure'},
 {at:'b_lecture',t:'The back row of Lecture Hall 3, forty folding seats, each one “a bedsit with a view of higher education”'},
 {at:'b_glass',t:'One raised bed in the glasshouse, between two ferns: “garden flat, heated, neighbours quiet since nine this morning”'},
 {at:'floorspeaker',t:'The bicycle cellar of the student dorms, “twelve studios, partly inflated”, from the Lab Administration, who had needed the space for exactly one afternoon'},
 {at:'professor',t:'The Centre of Excellence, still a hole in the ground, from a faculty whose funding had just been reviewed. The hole has eleven units'},
 {at:'b_hill',t:'The top of Gallows Hill, nine hammock pitches, “open-plan, historic beams”. The third pillar is the shower'},
 {at:'b_clean',t:'Six containers on the car park, dust-free, to be let as “allergy-friendly studios”. Tenants must not breathe out'},
 {at:'b_canteen',t:'The canteen’s cold store, minus eighteen, “crisp studio for a tidy tenant”. The peas have been given notice'},
 {at:'b_pit',t:'The Excellence Pit, level minus one, “garden-level living, garden to follow”. It is already the driest hole she owns'},
 {at:'dishrota',t:'The whole University Canteen, “Refectory Residences”, thirty-eight units. Washing up is included in the rent, as a duty'},
 {at:'reviewer2',t:'The archive of the review committee, eleven rooms of rejected ideas, from a faculty that had to give something back. It is very well insulated'},
 {at:'b_party',t:'The common room of House 4, “event location with an established audience”. The audience is asleep behind the sofa and pays by the head'},
 {at:'b_library',t:'The reading room of the Library, one hundred and twelve desks, “micro-offices with reading lamp”. The lamp is metered'},
 {at:'b_plenary',t:'The marquee on the forecourt and the lawn under it, “communal living with plenty of fresh air”. The motion against it is still being discussed'},
 {at:'b_grants',t:'The Grants Office, all fourteen forms included. She filled one in by mistake and has been getting money for it ever since'},
 {at:'sharedfridge',t:'All four student dorms on the west slope, “co-living with a kitchen”, from the Lab Administration, on the morning the electricity bill came'},
 {at:'selfgrant',t:'The whole lab block, dome included, for the price of the outstanding stationery. The rent will be applied for once a month, in advance'}],
 weinburging:[
 {at:'w_turf',t:'The turning loop of the 11, inside and outside, “a circular plot with constant transport links”. The bus has been asked to turn somewhere else'},
 {at:'w_hedge',t:'The strip of gravel between two hedges in Hedge Close, forty centimetres wide, “a detached plot in a sought-after street”. Both neighbours have objected, for the first time together'},
 {at:'w_show',t:'The garage of the second show home, painted door included, “a loft with drive-in access”. The door does not open. That has been added to the brochure as “quiet”'},
 {at:'w_bins',t:'Bin space number 41 in the bin shed, one metre by one metre twenty, “a ground-floor single with a roof garden and thirty-nine quiet neighbours”'},
 {at:'w_shell',t:'The second floor of a house in phase two that has only been given one floor, “air rights, unfurnished”. The crane has already asked about it'},
 {at:'hedgewarden',t:'The playground, from the developers, who had promised it to forty families and needed the sand. The tower is “a maisonette with its own slide”'},
 {at:'salesdirector',t:'The fourth show home, furnished, at a price Torsten will not talk about. The cardboard family stays in, as “quiet sitting tenants”. Their rent has gone up'},
 {at:'w_play',t:'The dragon, separately, since it was never part of the playground on paper: “unfurnished single in a listed animal”. The slide is the fire escape'},
 {at:'w_plots',t:'The strips between the plots, where the string is: fifty-five homes, eleven centimetres wide and thirty metres long. “Ideal for couples who walk in single file”'},
 {at:'w_room',t:'The Community Room, eighty square metres, as four flats. The coat rack is let separately, “for guests”. Somebody is still sitting in there, waiting for item two'},
 {at:'w_sign',t:'The Signing Room, both containers, stacked: “maisonette with a carpet”. The family in the photograph has been asked for a deposit'},
 {at:'generalmeeting',t:'Number 1a, the whole house, from an association that had to pay for ninety-four chairs, eleven lawyers and one cake. “Lively building with a strong sense of community”'},
 {at:'repaymentplan',t:'Thirty-five years of repayments, all in one box. She has not bought the house, she has bought the debt. “A house can burn down, dear”'},
 {at:'w_watch',t:'The watch shed in the back row, “studio with eleven screens and a view of all the neighbours”. The neighbours are included in the service charge'},
 {at:'w_roof',t:'The roof of phase two, without the house under it, “penthouse, walls optional”. The wreath stays up. It counts as a garden'},
 {at:'w_green',t:'The communal lawn, nine hundred square metres, never used. “Private garden, as new”. The signs were left where they are, she only had her name added'},
 {at:'w_field',t:'The rest of the weekend in April, from the developers. The field still belongs to the farmer. It is just that the weekend does not end any more, and she collects for it'},
 {at:'houserules',t:'All eleven houses in Hedge Close, from an association without rules. She has kept the hedges at one metre twenty. “People like to know where they stand, dear”'},
 {at:'onemorefloor',t:'Forty houses in phase two, with roofs now, and the crane as scrap. The rent is counted per floor. The cellar counts as a floor, and so does the attic'}]};
const REGION_ADS:Dict<{at:string,t:string}[]>={hafenost:[
 {at:'region',t:'BIRZER PROPERTIES: now buying in Hafenost. Warehouses, quays, opinions. Cash, today.'},
 {at:'h_gate',t:'TO LET: warehouse unit at Gate 3 with “waterside living”. The waterside is the loading dock.'},
 {at:'steward',t:'LOGISTICS MANAGEMENT: we are hiring. We are always hiring. Ask anyone who used to work here.'},
 {at:'synergy',t:'NIGHT SHIFT UNION: new members welcome. Tea at the canteen, Thursdays. Bring your own mug. Not that one.'},
 {at:'twins',t:'MICRO-STUDIOS WITH SEA VIEW: one container, one window (cut by hand). Viewings at low tide. Ask Mrs Birzer.'},
 {at:'optimiser',t:'SHOW FLAT OPEN: “waterside living” in Hafenost. Parking in the former van depot. Vans not included.'},
 {at:'horst',t:'HUB 7: hot desks in a former union hall. Forty years of strike history included free of charge.'},
 {at:'unit9',t:'COMING SOON: a quay with character, previously supervised. Lights now working. Enquiries to Mrs Birzer.'}],
 stadtalt:[
 {at:'region',t:'BIRZER PROPERTIES: now buying in Stadtalt. Listed buildings, unlisted prices. Key boxes fitted free.'},
 {at:'s_dom',t:'HOLIDAY LET: charming old-town flat, cathedral view (from the bathroom, standing on the bath). Ask Mrs Birzer.'},
 {at:'s_museum',t:'HERITAGE SOCIETY: Tuesday meeting moved to the café, the courtyard is “being cleaned up”. Bring your own biscuits.'},
 {at:'s_keybox',t:'KEY BOX ALLEY: two lofts free from tonight. Self check-in. The code is on the box. So is the last guest.'},
 {at:'s_bridge',t:'STONE BRIDGE: love locks removed free of charge by a helpful young person. Heritage Society “not consulted”.'},
 {at:'s_markthall',t:'OLD MARKET HALL: now open again. Prices on request. Prices on a second request may differ.'},
 {at:'chairwoman',t:'HOLIDAY LET SYNDICATE: co-hosts wanted. No experience needed. No conscience needed either.'},
 {at:'superhost',t:'OLD TOWN HERITAGE SOCIETY: new members welcome. Meetings Tuesdays. Sensible shoes not optional.'},
 {at:'s_saltstore',t:'SALT STORE LOFTS: river views, exposed beams, original salt. Visitor centre relocated to a leaflet.'},
 {at:'s_stag',t:'STAG PARTY LANE: quiet hours now from 10 pm. Hot tubs by appointment. Inflatable hammers at reception.'},
 {at:'s_tower',t:'PATRICIAN TOWER: guided climbs every second Sunday. 182 steps. Jackdaws not included, they come anyway.'},
 {at:'s_laundry',t:'TURNOVER LAUNDRY: now accepting outside linen. Same-day service. Minibar charges remain at your own risk.'},
 {at:'s_lodge',t:'CATHEDRAL MASONS’ LODGE: open yard day on Saturday. Watch a pinnacle being carved. Bring a cushion, it takes years.'},
 {at:'s_backoffice',t:'BOOKING OFFICE: now with real staff. One of them. Complaints by post only. Replies within thirty years.'},
 {at:'s_crypt',t:'FOUNDER’S CRYPT: open again for guided tours. Candles 50p. The founder is out at the moment and will be back shortly.'},
 {at:'s_hq',t:'MERCHANT’S ATTIC TO LET: river view, one neon sign (HOSPI), smart speaker removed. It still listens, but only to Mrs Birzer.'},
 {at:'inspector',t:'THE PATRICIAN LOFTS: nine units, one staircase, no lift. “Fitness included.” Listed status under review. By us.'},
 {at:'cleaningcrew',t:'WINE BAR TO LET: vaulted cellar, fourteenth-century arch, faint smell of fabric softener. Ask Mrs Birzer.'},
 {at:'founder',t:'CRYPT BAR, NOW TAKING BOOKINGS: ambient tombs, candlelit tables, one empty plinth. The founder has been moved to the car park.'},
 {at:'algorithm',t:'FOUR HUNDRED HOLIDAY LETS UNDER NEW MANAGEMENT: prices now set by hand, by Mrs Birzer. They went up.'}],
 hofamstadt:[
 {at:'region',t:'BIRZER PROPERTIES: now buying in Hofamstadt. River views, any height. Water damage is a feature.'},
 {at:'o_swan',t:'PLOT FOR SALE: swan meadow, waterfront. Occasionally waterfront on all four sides. Ask Mrs Birzer.'},
 {at:'o_beer',t:'BEER GARDEN: benches back in service and no longer folding by themselves. The end table is still reserved.'},
 {at:'o_flat',t:'RIVERSIDE LOFTS: viewings daily at the show flat. White shoes requested. Please do not ask about the noise.'},
 {at:'o_street',t:'OLD HIGH STREET: fresh bread again from six. The gumball machine is out of order and has been told so.'},
 {at:'o_phase',t:'PHASE ONE LOFTS: parcels may now be collected at the front desk. Please bring proof of address, income and taste.'},
 {at:'headregular',t:'RIVERSIDE LOFTS: quiet neighbours wanted. Quiet is defined on pages four to nineteen.'},
 {at:'curator',t:'PUB REGULARS: one chair free at the end table. Applicants must know at least one flood personally.'},
 {at:'o_boat',t:'THE BOATHOUSE: now a concept space. Anglers are welcome to come and look at where they used to stand.'},
 {at:'o_pool',t:'INFINITY POOL: free swimming on Sundays, by order of the Pub Regulars. Please return the flamingo to its queue.'},
 {at:'o_brew',t:'OLD BREWERY: viewings daily. Please bring a coat. The barrels have been asked to stay where they are.'},
 {at:'o_lounge',t:'QUIET LOUNGE: brass band practice, Thursdays at eight. Earplugs are for sale at the door, by the pair or as a season ticket.'},
 {at:'lastbell',t:'THE BREWHOUSE RESIDENCES: forty-one units with original vats. One unit is a vat. Bell rings on the first of the month.'},
 {at:'noiseletter',t:'RIVERSIDE PATH: now with an entrance. Please have your ticket ready. Walking quietly is ten per cent cheaper.'},
 {at:'o_plots',t:'ALLOTMENT HOLDERS: please collect your sheds by Sunday. The water is off until April, and after that it is off.'},
 {at:'o_gallery',t:'THE GALLERY: closing party. Everything must go. The big white one at the front is a wall.'},
 {at:'o_pump',t:'RIVER SPA HOFAMSTADT: opening soon. Guests are asked to bring wellies. The siren is part of the relaxation programme.'},
 {at:'o_pent',t:'PENTHOUSE TO LET: smart home, slightly offended. Tenants are chosen by the flat. The rent is chosen by Mrs Birzer.'},
 {at:'highwater',t:'ISLAND LIVING: ground floor flats, now with a small step up. The river has been asked to keep its distance, in writing.'},
 {at:'showhome',t:'RIVERSIDE LOFTS UNDER NEW MANAGEMENT: the flats no longer talk. The landlady does. Forty units, one kayak, no beer garden after ten.'}],
 berggalgen:[
 {at:'region',t:'BIRZER PROPERTIES: now buying in Berggalgen. Student living from twelve square metres. Standing room on request.'},
 {at:'b_campus',t:'TO LET: micro-apartment near the university, fully furnished (one hook). Viewing Tuesday at six, bring all of your documents and forty minutes.'},
 {at:'b_kitchen',t:'STUDENT DORMS: fridge emptied. Owners of anything with a name on it may collect it from the bin shed. It may collect them first.'},
 {at:'b_lab',t:'VOLUNTEERS WANTED for a study on Berggalgen. No experience required. Payment in sandwiches, side effects in triplicate.'},
 {at:'b_lecture',t:'LECTURE HALL 3: lectures resume Monday. Will the owner of the blue sleeping bag please collect it. It is still angry.'},
 {at:'b_glass',t:'THE GLASSHOUSE: open again from two to three. Please do not feed the flytrap. It has asked us to say that it chose this.'},
 {at:'floorspeaker',t:'LAB ADMINISTRATION: visiting researcher welcomed. Would whoever borrowed the megaphone from evidence room two please whisper.'},
 {at:'professor',t:'STUDENT COLLECTIVE: general meeting tonight at eight, about when to hold the general meeting. New member brings the soup.'},
 {at:'b_hill',t:'GALLOWS HILL: camp closed for measurements. Hammocks may be collected from the Lab Administration, sorted by length.'},
 {at:'b_clean',t:'THE CLEAN ROOM: open to everybody from today, by order of the Student Collective. Shoes optional. Please bring biscuits.'},
 {at:'b_canteen',t:'UNIVERSITY CANTEEN: open again under the Lab Administration. One plate per person. The plate is to be washed, dried and signed for.'},
 {at:'b_pit',t:'EXCELLENCE PIT: swimming pool planned, says the Student Collective, as soon as it rains. Bring your own excellence.'},
 {at:'dishrota',t:'REFECTORY RESIDENCES: thirty-eight units with original serving hatch. Breakfast is passed through the hatch. So are complaints.'},
 {at:'reviewer2',t:'THE ARCHIVE LOFTS: quiet living between forty years of rejected papers. Applications are reviewed. Please allow nine months.'},
 {at:'b_party',t:'HOUSE 4, COMMON ROOM: quiet hours from today, midnight to midnight. By order of the Lab Administration. Lost property: eleven left shoes.'},
 {at:'b_library',t:'THE LIBRARY: open day and night, says the Student Collective. All fines are cancelled. Please bring the books back anyway, we only have the shelves.'},
 {at:'b_plenary',t:'THE PLENARY: adjourned, says the Lab Administration. All open motions are being dealt with by the shredder, in the order they came in.'},
 {at:'b_grants',t:'GRANTS OFFICE: now run by the Student Collective. Forty euros for everybody. Please queue in any order you can agree on.'},
 {at:'sharedfridge',t:'HOUSE 1 TO 4, NEWLY LET: every room now has its own fridge. Every fridge has its own meter. Every meter has its own fee.'},
 {at:'selfgrant',t:'LABORATORY LIVING: bright rooms with fume cupboard. Please apply in writing. Applications that arrive by themselves will not be considered.'}],
 weinburging:[
 {at:'region',t:'BIRZER PROPERTIES: now buying in Weinburging. New builds from the plan. The plan is still being drawn, reservations are not.'},
 {at:'w_turf',t:'FOR SALE: terraced house, identical to the one next door, but dearer, because of the neighbours. Hedge height by arrangement with everybody.'},
 {at:'w_hedge',t:'NOTICE FROM HEDGE CLOSE: quiet from twelve to three. Whoever fought a barbecue on Tuesday at half past one is asked to come forward.'},
 {at:'w_show',t:'SHOW HOME PARK: open weekend with balloons. The balloons have been spoken to. Financing from the first smile.'},
 {at:'w_bins',t:'NOTICE FROM THE BIN SHED: collection has moved to Thursday, or February. Batteries do not go in with the paper. The paper has asked us to print this.'},
 {at:'w_shell',t:'PHASE TWO: visits only with a helmet, a guide and a deposit. If a wheelbarrow comes towards you, please let it through. It has a deadline.'},
 {at:'hedgewarden',t:'SHOW HOME DEVELOPERS: our new site manager is now on duty. Hedges may be any height until Friday. After that they are phase three.'},
 {at:'salesdirector',t:'RESIDENTS’ ASSOCIATION: a guest parking space has been made permanent. Four hours of debate, one resignation, one cake. The cake was correctly sorted.'},
 {at:'w_play',t:'THE PLAYGROUND: now open all day, by order of the developers. Viewings of the sandpit every full hour. Please bring your own children, for scale.'},
 {at:'w_plots',t:'PLOTS 41 TO 96: all boundaries have been measured again by the Residents’ Association. Buyers are asked to come and see how much smaller they live.'},
 {at:'w_room',t:'THE COMMUNITY ROOM: can be booked again at once, says the new management. By the hour, by the chair or by the slice. The heating is extra.'},
 {at:'w_sign',t:'THE SIGNING ROOM: reading evenings every Tuesday, by the Residents’ Association. We have got as far as page four. Please bring glasses.'},
 {at:'generalmeeting',t:'RESIDENTS’ ASSOCIATION: the meeting has been closed for lack of a room, says the new management. Ninety-four chairs to give away. They only fold in company.'},
 {at:'repaymentplan',t:'SHOW HOME DEVELOPERS: buyers no longer pay us. Buyers now pay Birzer Properties. Nothing else changes, except the address and the interest.'},
 {at:'w_watch',t:'NEIGHBOURHOOD WATCH: closed until further notice, by order of the developers. Eleven cameras for sale. They have seen everything and will not say a word.'},
 {at:'w_roof',t:'THE TOPPING-OUT: the party is over, says the Residents’ Association. The roof may stay until ten. After that it counts as noise.'},
 {at:'w_green',t:'THE COMMUNAL LAWN: open to all residents from today, say the developers. Deckchairs by the hour. Please do not look at the sign, it has feelings.'},
 {at:'w_field',t:'WANTED: owner of one glass lift, last seen going up. The farmer would like his wheat back. Enquiries to the Residents’ Association, not after eight.'},
 {at:'houserules',t:'HEDGE CLOSE: no more house rules! Tenants may do as they please. Please see the price list for what they may please.'},
 {at:'onemorefloor',t:'PHASE TWO, NOW FINISHED: forty houses with roof. The view of the crane is no longer included. The view of the farm costs extra.'}]};
const REGION_END:Dict<{head:string,sub:string,ads:string[],back:string}>={hafenost:{head:'HAFENOST HARBOUR “CLEANED UP”',
 sub:'Local landlady: “I simply saw the potential”',
 ads:['NOTICE: all rents in Hafenost have been reviewed. Upwards. The harbour is a neighbourhood now, apparently.','FOR SALE: one strike armband, one green status light. Separately. Ask at Gate 3.'],
 back:'At the shelter the timetable has changed: the other lines stop for you again. Wherever they go, Mrs Birzer’s rivals got there first. (Their districts come in later updates.)'},
 stadtalt:{head:'STADTALT OLD TOWN “CLEANED UP”',
 sub:'Local landlady: “Old walls, new keys”',
 ads:['NOTICE: all rents in Stadtalt have been reviewed. Upwards. Listed buildings, listed prices.','FOR SALE: one stone sceptre, one blinking green light. Separately. Ask at Cathedral Square.'],
 back:'At the shelter the timetable has changed: the other lines stop for you again. Wherever they go, Mrs Birzer’s rivals got there first. (Their districts come in later updates.)'},
 hofamstadt:{head:'HOFAMSTADT RIVERBANK “CLEANED UP”',
 sub:'Local landlady: “The river can stay”',
 ads:['NOTICE: all rents in Hofamstadt have been reviewed. Upwards. Higher than the water, for the first time.','FOR SALE: one pair of waders, one front door key that asks questions. Separately. Ask at the Swan Meadow.'],
 back:'At the shelter the timetable has changed: the other lines stop for you again. Wherever they go, Mrs Birzer’s rivals got there first. (Their districts come in later updates.)'},
 berggalgen:{head:'BERGGALGEN CAMPUS “CLEANED UP”',
 sub:'Local landlady: “I have always believed in higher education. And higher rents”',
 ads:['NOTICE: all rents in Berggalgen have been reviewed. Upwards. Twelve square metres now count as thirteen.','FOR SALE: eleven padlocks, all open, one typewriter that knows what you want. Separately. Ask on the forecourt.'],
 back:'At the shelter the timetable has changed: the other lines stop for you again. Wherever they go, Mrs Birzer’s rivals got there first. (Their districts come in later updates.)'},
 weinburging:{head:'WEINBURGING ESTATE “CLEANED UP”',
 sub:'Local landlady: “Nobody had to move out. They had only just moved in”',
 ads:['NOTICE: all rents in Weinburging have been reviewed. Upwards. The turf counts as a garden.','FOR SALE: one thick book of rules, one crane. Separately. Ask at the turning loop.'],
 back:'At the shelter the timetable has changed: the other lines stop for you again. Wherever they go, Mrs Birzer’s rivals got there first. (Their districts come in later updates.)'}};
const birzerBuys=(reg:string)=>(BIRZER_BUYS[reg]||[]).filter(b=>st.flags[b.at]);
const regionAds=()=>{const r=regionOf();return r?(REGION_ADS[r]||[]).filter(a=>a.at==='region'||st.flags[a.at]).slice(-2).map(a=>a.t):[]};
/* front-page small ads after the end boss: what she bought last first (small screens show only the first ad) */
const regionEndAds=(reg:string)=>{const E=REGION_END[reg],b=(REGION_ADS[reg]||[]).filter(a=>a.at!=='region'&&st.flags[a.at]).slice(-1).map(a=>a.t);return E?[...b,...E.ads].slice(0,3):b};
/* the end boss of your region is beaten for the first time: say once that the other lines run again (the boss stays repeatable) */
function regionWin(A){const r=regionOf(),R0=REGIONS[r];if(!R0||!R0.boss||!R0.boss.includes(A.id)||st.flags['rclear_'+r])return;st.flags['rclear_'+r]=1;dirty=true;
 note(`${R0.n} is cleaned up. Mrs Birzer owns ${birzerBuys(r).length} properties there now. The other bus lines run for you again.`,'good',true)}
