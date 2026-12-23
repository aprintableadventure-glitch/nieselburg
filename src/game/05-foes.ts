/* ---------- levels: one hero level, XP from monsters ---------- */
/* about level 17-20 after the minimum kills; Big Red is meant to fall around level 30 */
const XP_NEED=0.84; /* 06.12.2026 (Ari): −30% for active play; offline gives less (OFFLINE) */
/* 06.12.2026 (Ari): time away (game closed or tab hidden) gives only 30% XP and 30% item and material drops; coins stay. Active play pays */
const OFFLINE={xp:.3,drop:.3}; /* 0.130 (Ari): XP per level ×2.1 so Big Gaz falls after about 200 h (bot) */
const need=L=>Math.round((1+.13*(L-1)**2.25)*XP_NEED*10)/10;

/* ---------- monsters: absolute values; damage taken = hit - armour, never below 0.
   Foes roll 30%-100% of their max damage, so Armour cancels many of their weaker hits ---------- */
const MON={
 roach:{n:'Cockroach in Training',lv:2,s:'roach',hp:11,dm:[1,2],arm:0,acc:3,eva:3,sp:2.8,xp:.3,c:[0,1],d:[['shirt',.02],['knife',.02],['pebble',.01]]},
 mouse:{n:'Unbothered Mouse',lv:1,s:'mouse',hp:8,dm:[1,2],arm:0,acc:2,eva:2,sp:3,xp:.2,c:[0,1],d:[['pebble',.02],['cap',.02],['trainers',.02]]},
 rat:{n:'Rat of Some Standing',lv:4,s:'rat',hp:24,dm:[1,4],arm:0,acc:6,eva:5,sp:2.6,xp:.8,c:[1,3],d:[['knife',.03],['shirt',.03],['trainers',.03],['cargo',.02]]},
 roomba:{n:'Abandoned Roomba',lv:7,s:'roomba',hp:60,dm:[2,7],arm:2,acc:8,eva:2,sp:3.2,xp:5,c:[15,30],d:[['shirt',.5],['cargo',.4],['cap',.3],['pebble',.3],['knife',.2],['vest',.2]]},
 goose:{n:'Goose of Ill Intent',tp:'brute',lv:7,s:'goose',meat:.05,hp:24,dm:[2,9],arm:0,acc:8,eva:5,sp:2.6,xp:1.4,c:[1,4],d:[['lid',.03],['fork',.02],['joggers',.02]]},
 hen:{n:'Hostile Hen',lv:6,s:'hen',meat:.05,hp:20,dm:[2,9],arm:0,acc:8,eva:6,sp:2.6,xp:1.2,c:[1,4],d:[['track',.03],['lid',.03],['foot',.02]]},
 rabbit:{n:'Rabbit With Attitude',lv:9,s:'rabbit',meat:.05,hp:30,dm:[2,11],arm:0,acc:9,eva:9,sp:2.4,xp:2,c:[2,5],d:[['foot',.05],['joggers',.04],['track',.03],['fork',.02]]},
 rooster:{n:'Rooster of the Year',tp:'brute',lv:14,s:'rooster',meat:.05,hp:170,dm:[4,16],arm:3,acc:16,eva:10,sp:2.8,xp:15,c:[30,60],d:[['fork',.6],['track',.5],['joggers',.4],['lid',.4],['foot',.3]]},
 toad:{n:'Toad Who Lives Rent-Free',lv:13,s:'toad',hp:70,dm:[3,10],arm:1,acc:14,eva:13,sp:2.6,xp:4.5,c:[4,9],d:[['torch',.03],['boots',.02],['helmet',.02]]},
 /* 0.85: the courtyard in front of the old club (neutral ground): kids who trained at the club before the council closed it */
 ropekid:{n:'Dropout With a Skipping Rope',lv:11,s:'ropekid',hp:42,dm:[4,13],arm:0,acc:12,eva:11,sp:2.6,xp:2.8,c:[3,7],d:[['rope',.03],['bshorts',.02],['wraps',.02]]},
 twolessons:{n:'Lad Who Took Two Lessons',lv:12,s:'twolessons',hp:50,dm:[4,13],arm:1,acc:12,eva:10,sp:2.6,xp:3.2,c:[3,7],d:[['wraps',.03],['headguard',.02],['bshorts',.02]]},
 champ:{n:'Former Junior Champion',lv:15,s:'champ',hp:75,dm:[4,14],arm:1,acc:16,eva:14,sp:2.4,xp:5.5,c:[5,10],d:[['headguard',.04],['wraps',.03],['rope',.03],['bshorts',.02]]},
 favourite:{n:'The Coach’s Favourite',ap:0.1,lv:20,s:'favourite',hp:240,dm:[7,25],arm:2,acc:24,eva:20,sp:2.2,xp:22,c:[30,60],d:[['wraps',.5],['headguard',.5],['rope',.4],['bshorts',.4]]},
 spider:{n:'Spiteful Spider',tp:'swift',lv:12,s:'spider',hp:60,dm:[3,10],arm:1,acc:15,eva:12,sp:2.6,xp:4,c:[4,9],d:[['hide',.03],['torch',.03],['helmet',.02]]},
 marten:{n:'Morally Flexible Marten',ap:0.075,lv:16,s:'marten',meat:.05,hp:80,dm:[3,11],arm:1,acc:18,eva:16,sp:2.4,xp:7,c:[6,12],d:[['tooth',.04],['boots',.03],['helmet',.03],['torch',.02]]},
 matriarch:{n:'Spider Matriarch',ap:0.125,tp:'swift',lv:22,s:'matriarch',hp:280,dm:[6,20],arm:3,acc:28,eva:22,sp:2.2,xp:30,c:[40,80],d:[['tooth',.5],['torch',.5],['hide',.4],['helmet',.4],['boots',.4]]},
 kitten:{n:'Kitten With a Grudge',lv:18,s:'kitten',hp:90,dm:[3,12],arm:1,acc:19,eva:19,sp:2.4,xp:7.5,c:[6,12],d:[['windb',.03],['hatchet',.02]]},
 cat:{n:'Bunker Cat',lv:17,s:'cat',hp:85,dm:[3,11],arm:1,acc:19,eva:18,sp:2.4,xp:7,c:[6,12],d:[['hatchet',.03],['windb',.03]]},
 tomcat:{n:'Tomcat in a Bad Mood',lv:20,s:'tomcat',hp:110,dm:[4,14],arm:1,acc:22,eva:18,sp:2.2,xp:10,c:[8,15],d:[['hatchet',.04],['windb',.03],['blade',.01]]},
 enforcer:{n:'One-Eyed Enforcer',ap:0.125,lv:26,s:'enforcer',hp:330,dm:[7,22],arm:2,acc:32,eva:26,sp:2.6,xp:45,c:[60,120],d:[['hatchet',.5],['windb',.5],['blade',.35]]},
 bigred:{n:'Big Red',s:'bigred',boss:1,mech:{bleed:{ch:.3,dps:7,t:3}},ap:0.075,lv:1,hp:1573,regen:.00125,dm:[58,93],arm:9,acc:92,eva:72, /* 0.85: 1,200 HP and about 30% stronger (Ari); 0.120: everything 35% stronger again (Ari), regeneration stays 1.25 per mille of HP per second */ sp:2.6,xp:150,c:[200,300],d:[['blade',1],['windb',.5],['hatchet',.5]]},
 /* V2: the market square. act = what a foe does on a hit (FOE_ACT) */
 leglad:{n:'Lad on Leg Day',tp:'brute',lv:29,s:'leglad',hp:260,dm:[8,23],arm:5,acc:45,eva:34,sp:2.4,xp:13,c:[10,18],d:[['benchjacket',.03],['busstop',.02]]},
 lad:{n:'Lad With a Can',lv:28,s:'lad',hp:242,dm:[7,22],arm:5,acc:44,eva:36,sp:2.4,xp:12,c:[10,18],d:[['crate',.03],['benchjacket',.03]]},
 smoker:{n:'Smoker on the Bench',tp:'slippery',act:'stun',lv:31,s:'smoker',hp:308,dm:[9,23],arm:5,acc:47,eva:39,sp:2.4,xp:16,c:[12,22],d:[['busstop',.03],['crate',.03]]},
 bus:{n:'The Bus That Never Comes',tp:'brute armoured',lv:38,s:'bus',hp:1320,dm:[16,43],arm:7,acc:55,eva:21,sp:3.2,xp:70,c:[80,140],d:[['busstop',.5],['benchjacket',.5],['crate',.4]]},
 footy:{n:'Kid With a Football',lv:33,s:'footy',hp:280,dm:[9,26],arm:4,acc:52,eva:46,sp:2.6,xp:15,c:[10,20],d:[['scooter',.02],['puffer',.02],['bblid',.02]]},
 kid:{n:'Kid on a Kick Scooter',lv:32,s:'kid',hp:264,dm:[9,25],arm:4,acc:52,eva:44,sp:2.6,xp:14,c:[10,20],d:[['scooter',.03],['bblid',.03]]},
 teen:{n:'Teen in a Puffer Jacket',tp:'slippery',lv:35,s:'teen',hp:374,dm:[11,29],arm:5,acc:55,eva:49,sp:2.4,xp:20,c:[14,26],d:[['puffer',.04],['scooter',.03]]},
 clothesbin:{n:'The Overflowing Clothes Bin',lv:42,s:'clothesbin',hp:1760,dm:[18,47],arm:7,acc:62,eva:29,sp:3,xp:90,c:[100,160],d:[['puffer',.5],['bblid',.5],['scooter',.4]]},
 alarm:{n:'Car Alarm Nobody Answers',lv:37,s:'alarm',hp:350,dm:[11,28],arm:7,acc:56,eva:40,sp:2.6,xp:19,c:[12,24],d:[['hubcap',.03],['handle',.02]]},
 trolley:{n:'Feral Shopping Trolley',ap:0.075,tp:'swift',act:'pack',lv:36,s:'trolley',hp:330,dm:[11,27],arm:7,acc:57,eva:44,sp:2.6,xp:18,c:[12,24],d:[['handle',.03],['hubcap',.03]]},
 gull:{n:'Chip-Thief Seagull',ap:0.1,act:'steal',lv:39,s:'gull',hp:308,dm:[11,29],arm:4,acc:65,eva:60,sp:2.4,xp:22,c:[14,26],d:[['wcap',.03],['hubcap',.03]]},
 warden:{n:'The Parking Warden',ap:0.15,tp:'swift armoured',act:'ticket',lv:46,s:'warden',hp:1980,dm:[22,54],arm:9,acc:73,eva:36,sp:2.8,xp:110,c:[140,220],d:[['wcap',.5],['handle',.5],['hubcap',.4]]},
 rollman:{n:'Man Who Bought All the Loo Roll',tp:'brute',lv:41,s:'rollman',hp:360,dm:[14,32],arm:4,acc:66,eva:56,sp:2.4,xp:23,c:[14,28],d:[['loo',.03],['seat',.02]]},
 pigeon:{n:'Pigeon of the Faithful',lv:40,s:'pigeon',hp:330,dm:[13,31],arm:4,acc:68,eva:60,sp:2.4,xp:22,c:[14,28],d:[['feather',.03],['plunger',.02]]},
 dryer:{n:'Hand Dryer That Fights Back',act:'stun',lv:44,s:'dryer',hp:660,dm:[18,47],arm:9,acc:70,eva:36,sp:2.8,xp:34,c:[20,40],d:[['loo',.03],['seat',.03]]},
 door:{n:'The Coin-Operated Door',tp:'brute armoured',lv:52,s:'door',hp:2640,dm:[25,61],arm:13,acc:78,eva:23,sp:3,xp:150,c:[200,300],d:[['seat',.5],['plunger',.5],['loo',.4]]},
 /* caught while fishing in the fountain */
 wetrat:{n:'Very Wet Rat',lv:30,s:'wetrat',hp:240,dm:[8,20],arm:3,acc:50,eva:40,sp:2.4,xp:15,c:[10,20],d:[]},
 carp:{n:'Fountain Carp',tp:'slippery',lv:38,s:'carp',hp:380,dm:[10,24],arm:4,acc:58,eva:50,sp:2.6,xp:30,c:[20,40],d:[]},
 mergran:{n:'The Mer-Gran',ap:0.1,tp:'brute',lv:50,s:'mergran',hp:1600,dm:[20,44],arm:8,acc:80,eva:60,sp:3,xp:200,c:[200,400],d:[['needles',.6]]},
 /* the street: MKD and the old people's home (one area per floor) */
 refill:{n:'Teen on Free Refills',lv:47,s:'refill',hp:410,dm:[16,37],arm:5,acc:73,eva:64,sp:2.4,xp:27,c:[16,30],d:[['tray',.03]]},
 customer:{n:'Hangry Customer',lv:46,s:'customer',hp:400,dm:[16,36],arm:5,acc:72,eva:62,sp:2.4,xp:26,c:[16,30],d:[['tray',.03],['mascothead',.02]]},
 kiosk:{n:'Self-Order Kiosk',el:['light',.4],tp:'armoured',act:'stun',lv:50,s:'kiosk',hp:520,dm:[18,40],arm:6,acc:76,eva:50,sp:2.8,xp:40,c:[22,40],d:[['tray',.04]]},
 mascot:{n:'Patty, the Mascot',el:['fire',.6],act:'pack',lv:58,s:'mascot',hp:2200,dm:[30,70],arm:10,acc:88,eva:50,sp:3,xp:180,c:[220,320],d:[['mascothead',.5],['tray',.5]]},
 toddler:{n:'Toddler Let Off the Reins',tp:'swift',lv:51,s:'toddler',hp:420,dm:[18,40],arm:4,acc:78,eva:70,sp:2.4,xp:31,c:[18,32],d:[['carnations',.03],['briefcase',.01]]},
 relative:{n:'Relative on a Duty Visit',lv:50,s:'relative',hp:440,dm:[18,40],arm:5,acc:76,eva:64,sp:2.4,xp:30,c:[18,32],d:[['carnations',.03]]},
 visitor:{n:'Visitor With Carnations',tp:'slippery',lv:53,s:'visitor',hp:480,dm:[18,42],arm:5,acc:80,eva:70,sp:2.4,xp:40,c:[22,40],d:[['carnations',.04],['briefcase',.02]]},
 inheritor:{n:'The Inheritance Hunter',el:['cold',.6],ap:0.15,tp:'swift armoured',act:'ticket',lv:60,s:'inheritor',hp:2400,dm:[30,72],arm:12,acc:92,eva:56,sp:2.8,xp:200,c:[240,340],d:[['briefcase',.5],['carnations',.5]]},
 stan:{n:'Second-Helpings Stan',tp:'brute',lv:55,s:'stan',hp:520,dm:[21,46],arm:6,acc:80,eva:66,sp:2.4,xp:35,c:[20,36],d:[['hairnet',.03],['ladle',.02]]},
 trayman:{n:'Pensioner With a Tray',act:'steal',lv:54,s:'trayman',hp:480,dm:[20,44],arm:6,acc:82,eva:70,sp:2.4,xp:34,c:[20,36],d:[['ladle',.03],['hairnet',.03]]},
 dinnerlady:{n:'Dinner Lady With a Ladle',el:['fire',.4],ap:0.1,act:'stun',lv:57,s:'dinnerlady',hp:620,dm:[24,52],arm:8,acc:84,eva:52,sp:2.8,xp:48,c:[26,46],d:[['ladle',.04],['hairnet',.03]]},
 pudding:{n:'The Pudding Trolley',el:['fire',.6],tp:'brute armoured',act:'pack',lv:64,s:'pudding',hp:2600,dm:[32,76],arm:14,acc:96,eva:50,sp:3,xp:220,c:[260,360],d:[['ladle',.5],['hairnet',.5]]},
 cleaner:{n:'Cleaner With a Floor Buffer',el:['light',.4],lv:59,s:'cleaner',hp:560,dm:[22,49],arm:7,acc:86,eva:76,sp:2.4,xp:41,c:[24,40],d:[['scrubs',.03],['stafflanyard',.02]]},
 temp:{n:'Agency Temp on Hour Fourteen',tp:'slippery',lv:58,s:'temp',hp:540,dm:[22,48],arm:6,acc:86,eva:80,sp:2.4,xp:40,c:[24,40],d:[['scrubs',.03],['stafflanyard',.03]]},
 manager:{n:'Home Manager With a Clipboard',tp:'armoured',act:'ticket',lv:61,s:'manager',hp:680,dm:[24,54],arm:10,acc:88,eva:60,sp:2.6,xp:54,c:[30,50],d:[['stafflanyard',.04]]},
 matron:{n:'The Night Matron',el:['cold',.6],ap:0.15,act:'stun',lv:68,s:'matron',hp:2900,dm:[36,82],arm:14,acc:100,eva:60,sp:3,xp:240,c:[280,400],d:[['scrubs',.5],['stafflanyard',.5]]},
 spotter:{n:'Pensioner With Binoculars',lv:63,s:'spotter',hp:620,dm:[26,56],arm:8,acc:96,eva:86,sp:2.4,xp:49,c:[28,46],d:[['cardigan',.02],['cane',.01]]},
 commando:{n:'Pensioner Commando',tp:'swift',lv:62,s:'commando',hp:600,dm:[26,56],arm:8,acc:94,eva:84,sp:2.4,xp:48,c:[28,46],d:[['cane',.02],['cardigan',.02]]},
 squadron:{n:'Mobility Scooter Squadron',el:['light',.4],act:'pack',lv:65,s:'squadron',hp:760,dm:[30,64],arm:10,acc:96,eva:64,sp:2.8,xp:62,c:[34,56],d:[['cane',.03]]},
 whisperer:{n:'The Pigeon Whisperer',el:['cold',.6],ap:0.125,tp:'swift slippery',act:'steal',lv:72,s:'whisperer',hp:3200,dm:[40,88],arm:14,acc:108,eva:96,sp:2.6,xp:260,c:[300,440],d:[['cardigan',.5],['cane',.5]]},
 /* V3 Hafenost (R1, 18.12.2026): the arrival area at Gate 3 of the parcel hub. Values come from FOE_CURVE (AREA_LV), lv/hp/dm here are only the shape */
 parcel:{n:'Parcel That Delivers Itself',tp:'swift',lv:240,s:'parcel',hp:600,dm:[26,56],arm:8,acc:96,eva:84,sp:2.4,xp:50,c:[30,50],d:[['hivis',.03],['steelcaps',.02]]},
 palletmimic:{n:'Pallet Mimic',tp:'armoured',lv:240,s:'palletmimic',hp:640,dm:[26,58],arm:10,acc:94,eva:70,sp:2.4,xp:50,c:[30,50],d:[['palletboard',.03],['steelcaps',.02]]},
 forklift:{n:'Forklift With Feelings',el:['light',.4],tp:'brute',act:'stun',lv:240,s:'forklift',hp:780,dm:[30,66],arm:10,acc:96,eva:60,sp:2.8,xp:64,c:[40,64],d:[['scangun',.04],['hivis',.02],['crowbar2h',.015]]},
 hermit:{n:'The Lost Container Hermit',el:['cold',.6],ap:0.15,tp:'armoured',act:'pack',lv:240,s:'hermit',hp:3400,dm:[40,90],arm:16,acc:108,eva:70,sp:3,xp:280,c:[340,480],d:[['reeferhat',.5],['scangun',.5],['crowbar2h',.3]]},
 /* V3 Stadtalt (R2 part 1, 21.12.2026): the arrival area on Cathedral Square, where the 1 stops. Tourist things that came alive.
    Values come from FOE_CURVE (AREA_LV), lv/hp/dm here are only the shape (the same as Gate 3 in Hafenost) */
 selfiestick:{n:'Selfie Stick Swarm',tp:'swift',lv:240,s:'selfiestick',hp:600,dm:[26,56],arm:8,acc:96,eva:84,sp:2.4,xp:50,c:[30,50],d:[['souvtee',.03],['walksandal',.02]]},
 cobble:{n:'Cobblestone That Trips Back',tp:'armoured',lv:240,s:'cobble',hp:640,dm:[26,58],arm:10,acc:94,eva:70,sp:2.4,xp:50,c:[30,50],d:[['citymap',.03],['walksandal',.02]]},
 sausagestand:{n:'Haunted Sausage Stand',el:['fire',.4],tp:'brute',act:'stun',lv:240,s:'sausagestand',hp:780,dm:[30,66],arm:10,acc:96,eva:60,sp:2.8,xp:64,c:[40,64],d:[['guidebrolly',.04],['souvtee',.02],['flagpole2h',.015]]},
 gargoyle:{n:'The Souvenir Gargoyle',el:['light',.6],ap:0.15,tp:'armoured',act:'pack',lv:240,s:'gargoyle',hp:3400,dm:[40,90],arm:16,acc:108,eva:70,sp:3,xp:280,c:[340,480],d:[['tourhat',.5],['guidebrolly',.5],['flagpole2h',.3]]},
 /* V3 Hofamstadt (R3 part 1, 21.12.2026): the arrival area on the swan meadow, where the 12 stops. Things of the riverbank that lost their patience.
    Values come from FOE_CURVE (AREA_LV), lv/hp/dm here are only the shape (the same as Gate 3 in Hafenost) */
 grudgeswan:{n:'Swan With a Grudge',tp:'swift',lv:240,s:'grudgeswan',hp:600,dm:[26,56],arm:8,acc:96,eva:84,sp:2.4,xp:50,c:[30,50],d:[['floodtee',.03],['floodboots',.02]]},
 floodgolem:{n:'Flood Barrier Golem',tp:'armoured',lv:240,s:'floodgolem',hp:640,dm:[26,58],arm:10,acc:94,eva:70,sp:2.4,xp:50,c:[30,50],d:[['floodboard',.03],['floodboots',.02]]},
 icequeue:{n:'The Ice Cream Queue',el:['cold',.4],tp:'brute',act:'stun',lv:240,s:'icequeue',hp:780,dm:[30,66],arm:10,acc:96,eva:60,sp:2.8,xp:64,c:[40,64],d:[['mooringpin',.04],['floodtee',.02],['puntpole2h',.015]]},
 bikehydra:{n:'The Bicycle Rack Hydra',el:['light',.6],ap:0.15,tp:'armoured',act:'pack',lv:240,s:'bikehydra',hp:3400,dm:[40,90],arm:16,acc:108,eva:70,sp:3,xp:280,c:[340,480],d:[['lostbikehelmet',.5],['mooringpin',.5],['puntpole2h',.3]]},
 /* V3 Berggalgen (R4 part 1, 22.12.2026): the arrival area on the campus hill, where the 6 stops. What a university leaves lying about.
    Values come from FOE_CURVE (AREA_LV), lv/hp/dm here are only the shape (the same as Gate 3 in Hafenost) */
 exampapers:{n:'Exam Paper Swarm',tp:'swift',lv:240,s:'exampapers',hp:600,dm:[26,56],arm:8,acc:96,eva:84,sp:2.4,xp:50,c:[30,50],d:[['freshertee',.03],['examsandals',.02]]},
 oldbackpack:{n:'Backpack in Its Fourteenth Semester',tp:'armoured',lv:240,s:'oldbackpack',hp:640,dm:[26,58],arm:10,acc:94,eva:70,sp:2.4,xp:50,c:[30,50],d:[['semesterbinder',.03],['examsandals',.02]]},
 goulash:{n:'Canteen Goulash, Too Old to Die',el:['fire',.4],tp:'brute',act:'stun',lv:240,s:'goulash',hp:780,dm:[30,66],arm:10,acc:96,eva:60,sp:2.8,xp:64,c:[40,64],d:[['pointerstick',.04],['freshertee',.02],['tsquare2h',.015]]},
 facultyowl:{n:'The Faculty Owl on Its Ninth Energy Drink',el:['light',.6],ap:0.15,tp:'armoured',act:'pack',lv:240,s:'facultyowl',hp:3400,dm:[40,90],arm:16,acc:108,eva:70,sp:3,xp:280,c:[340,480],d:[['lecturebobble',.5],['pointerstick',.5],['tsquare2h',.3]]},
 /* V3 Weinburging (R5 part 1, 22.12.2026): the arrival area on the new estate, where the 11 turns round. What grows in a street that was finished in March.
    Values come from FOE_CURVE (AREA_LV), lv/hp/dm here are only the shape (the same as Gate 3 in Hafenost) */
 cargobikes:{n:'Cargo Bike Phalanx',tp:'swift',lv:240,s:'cargobikes',hp:600,dm:[26,56],arm:8,acc:96,eva:84,sp:2.4,xp:50,c:[30,50],d:[['movingtee',.03],['turfclogs',.02]]},
 perfecthedge:{n:'Hedge Trimmed to Perfection',tp:'armoured',lv:240,s:'perfecthedge',hp:640,dm:[26,58],arm:10,acc:94,eva:70,sp:2.4,xp:50,c:[30,50],d:[['patiolid',.03],['turfclogs',.02]]},
 weedburner:{n:'Weed Burner That Also Got the Fence',el:['fire',.4],tp:'brute',act:'stun',lv:240,s:'weedburner',hp:780,dm:[30,66],arm:10,acc:96,eva:60,sp:2.8,xp:64,c:[40,64],d:[['edgingiron',.04],['movingtee',.02],['fencepost2h',.015]]},
 solargnome:{n:'The Solar Gnome That Charged All Summer',el:['light',.6],ap:0.15,tp:'armoured',act:'pack',lv:240,s:'solargnome',hp:3400,dm:[40,90],arm:16,acc:108,eva:70,sp:3,xp:280,c:[340,480],d:[['solarcap',.5],['edgingiron',.5],['fencepost2h',.3]]},
 /* V3 Weinburging (R5 part 2, 22.12.2026): the two factions' first areas (250-270), the same shapes as in the other districts (values from FOE_CURVE).
    Residents' Association, Hedge Close: the equipment of a street in which nothing is ever left lying about */
 ridemower:{n:'Ride-On Mower for Eleven Square Metres',lv:260,s:'ridemower',hp:600,dm:[26,56],arm:8,acc:96,eva:84,sp:2.4,xp:50,c:[30,50],d:[['parkpermit',.03],['softshell',.02]]},
 adletterbox:{n:'Letterbox That Accepts No Advertising',tp:'armoured',lv:260,s:'adletterbox',hp:640,dm:[26,58],arm:10,acc:94,eva:70,sp:2.4,xp:50,c:[30,50],d:[['housenumber',.03],['parkpermit',.02]]},
 gasbarbecue:{n:'Gas Barbecue With Six Burners and a Grudge',el:['fire',.4],tp:'brute',lv:260,s:'gasbarbecue',hp:780,dm:[30,66],arm:10,acc:96,eva:60,sp:2.8,xp:64,c:[40,64],d:[['softshell',.04],['housenumber',.02],['longtrimmer2h',.015]]},
 waterfeature:{n:'The Water Feature That Wins Every Year',el:['cold',.6],ap:0.15,tp:'armoured',act:'pack',lv:260,s:'waterfeature',hp:3400,dm:[40,90],arm:16,acc:108,eva:70,sp:3,xp:280,c:[340,480],d:[['softshell',.5],['parkpermit',.5],['longtrimmer2h',.3]]},
 /* Show Home Developers, Show Home Park: everything that comes with the brochure, and the small print that comes after it */
 cutoutfamily:{n:'Show Home Family, Printed on Cardboard',tp:'slippery',lv:260,s:'cutoutfamily',hp:600,dm:[26,56],arm:8,acc:96,eva:84,sp:2.4,xp:50,c:[30,50],d:[['ratevisor',.03],['viewingcovers',.02]]},
 balloonarch:{n:'Balloon Arch With a Sales Target',tp:'swift',lv:260,s:'balloonarch',hp:600,dm:[26,56],arm:8,acc:96,eva:84,sp:2.4,xp:50,c:[30,50],d:[['viewingcovers',.03],['floorplan',.02]]},
 wallbox:{n:'Wallbox for a Car You Can No Longer Afford',el:['light',.4],act:'stun',lv:260,s:'wallbox',hp:780,dm:[30,66],arm:10,acc:96,eva:60,sp:2.8,xp:64,c:[40,64],d:[['floorplan',.04],['ratevisor',.02],['salesign2h',.015]]},
 heatpump:{n:'The Heat Pump on Its Introductory Offer',el:['cold',.6],ap:0.15,tp:'slippery',act:'steal',lv:260,s:'heatpump',hp:3400,dm:[40,90],arm:16,acc:108,eva:70,sp:3,xp:280,c:[340,480],d:[['ratevisor',.5],['floorplan',.5],['salesign2h',.3]]},
 /* R5 part 3 (22.12.2026): the two Weinburging factions' second areas (270-290), the same shapes as The Picket Line and the Automated Cold Store (values from FOE_CURVE).
    Residents' Association, the Bin Shed: everything the street has thrown away, and nobody who admits to it */
 numberedbin:{n:'Wheelie Bin With a House Number and a Lock',tp:'armoured',lv:280,s:'numberedbin',hp:640,dm:[26,58],arm:10,acc:94,eva:70,sp:2.4,xp:50,c:[30,50],d:[['binlidhat',.03],['bindaytrousers',.02]]},
 cardstack:{n:'Cardboard Nobody Has Flattened',tp:'brute',lv:280,s:'cardstack',hp:620,dm:[28,60],arm:8,acc:96,eva:76,sp:2.4,xp:50,c:[30,50],d:[['binhook',.03],['binlidhat',.02]]},
 ebikebattery:{n:'E-Bike Battery in the Paper Bin',el:['fire',.4],tp:'brute',lv:280,s:'ebikebattery',hp:780,dm:[30,66],arm:10,acc:96,eva:60,sp:2.8,xp:64,c:[40,64],d:[['bindaytrousers',.04],['binhook',.02]]},
 bincalendar:{n:'The Collection Calendar That Is Still on January',el:['cold',.6],ap:0.15,tp:'armoured',act:'ticket',lv:280,s:'bincalendar',hp:3400,dm:[40,90],arm:16,acc:108,eva:70,sp:3,xp:280,c:[340,480],d:[['binlidhat',.5],['binhook',.5]]},
 /* Show Home Developers, Phase Two: a building site that was sold before it was started and has been running by itself since the crew was moved to phase three */
 wheelbarrow:{n:'Wheelbarrow With Nobody Behind It',tp:'swift',lv:280,s:'wheelbarrow',hp:600,dm:[26,56],arm:8,acc:96,eva:84,sp:2.4,xp:50,c:[30,50],d:[['laserlevel',.03],['visitorvest',.02]]},
 sitemixer:{n:'Site Mixer That Has Never Been Rinsed',tp:'swift armoured',lv:280,s:'sitemixer',hp:640,dm:[26,58],arm:10,acc:94,eva:74,sp:2.4,xp:50,c:[30,50],d:[['onefloorpass',.03],['laserlevel',.02]]},
 cabledrum:{n:'Cable Drum That Is Still Live',el:['light',.4],act:'stun',lv:280,s:'cabledrum',hp:780,dm:[30,66],arm:10,acc:96,eva:60,sp:2.8,xp:64,c:[40,64],d:[['visitorvest',.04],['onefloorpass',.02]]},
 damppatch:{n:'The Damp Patch That Was Here Before the House',el:['cold',.6],ap:0.15,tp:'slippery',act:'steal',lv:280,s:'damppatch',hp:3400,dm:[40,90],arm:16,acc:108,eva:70,sp:3,xp:280,c:[340,480],d:[['laserlevel',.5],['visitorvest',.5]]},
 /* R5 part 5 (22.12.2026): the grounds you fight on against the beaten faction (290-320), the same shapes as Berth 4 Night Quay and Hall B.
    Residents' Association ground, the Quiet Playground: equipment with opening hours that has learned to enforce them */
 trampoline:{n:'Trampoline on Its Final Warning',tp:'brute',lv:305,s:'trampoline',hp:640,dm:[28,62],arm:10,acc:96,eva:72,sp:2.4,xp:50,c:[30,50],d:[['swingchain',.03],['netponcho',.02]]},
 springhorse:{n:'Spring Horse That Has Thrown Every Rider',tp:'swift',lv:305,s:'springhorse',hp:600,dm:[26,56],arm:8,acc:96,eva:84,sp:2.4,xp:50,c:[30,50],d:[['sandshoes',.03],['swingchain',.02]]},
 staticslide:{n:'Plastic Slide With a Summer of Static',el:['light',.4],act:'stun',lv:305,s:'staticslide',hp:780,dm:[30,66],arm:10,acc:96,eva:60,sp:2.8,xp:64,c:[40,64],d:[['netponcho',.04],['sandshoes',.02],['seesawbeam2h',.015]]},
 climbdragon:{n:'The Climbing Dragon That Failed Its Inspection',el:['fire',.6],ap:0.15,tp:'armoured',act:'ticket',lv:305,s:'climbdragon',hp:3400,dm:[40,90],arm:16,acc:108,eva:70,sp:3,xp:280,c:[340,480],d:[['swingchain',.5],['netponcho',.5],['seesawbeam2h',.3]]},
 /* Show Home Developers ground, Plots 41 to 96: grass that is sold already, guarded by everything that was used to measure it */
 boundstone:{n:'Boundary Stone That Moves at Night',tp:'swift armoured',lv:305,s:'boundstone',hp:640,dm:[26,58],arm:10,acc:94,eva:74,sp:2.4,xp:50,c:[30,50],d:[['soldshield',.03],['boundarypeg',.02]]},
 soldsign:{n:'SOLD Sign Looking for Something to Sell',tp:'swift',lv:305,s:'soldsign',hp:600,dm:[26,56],arm:8,acc:96,eva:84,sp:2.4,xp:50,c:[30,50],d:[['boundarypeg',.03],['surveyanorak',.02]]},
 tarboiler:{n:'Tar Cooker for a Road Nobody Ordered',el:['fire',.4],act:'stun',lv:305,s:'tarboiler',hp:780,dm:[30,66],arm:10,acc:96,eva:60,sp:2.8,xp:64,c:[40,64],d:[['surveyanorak',.04],['soldshield',.02],['rangingrod2h',.015]]},
 theodolite:{n:'The Theodolite That Has You Down as a Corner',el:['light',.6],ap:0.15,tp:'slippery',act:'steal',lv:305,s:'theodolite',hp:3400,dm:[40,90],arm:16,acc:108,eva:70,sp:3,xp:280,c:[340,480],d:[['boundarypeg',.5],['surveyanorak',.5],['rangingrod2h',.3]]},
 /* R5 part 6 (22.12.2026): the second grounds against the beaten faction (320-360), the same shapes as MV Next Day Delivery and the Last-Mile Van Depot.
    Residents' Association ground, the Community Room: everything a meeting needs, kept ready for a meeting nobody can leave */
 marblecake:{n:'Marble Cake Nobody Wants to Cut First',tp:'brute',lv:340,s:'marblecake',hp:700,dm:[30,66],arm:10,acc:96,eva:72,sp:2.4,xp:54,c:[32,54],d:[['cakeslice',.03],['tablecape',.02]]},
 lostumbrella:{n:'Umbrella That Always Leaves With Somebody Else',tp:'swift',act:'steal',lv:340,s:'lostumbrella',hp:660,dm:[28,60],arm:8,acc:96,eva:84,sp:2.4,xp:54,c:[32,54],d:[['feltovers',.03],['cakeslice',.02]]},
 extlead:{n:'Extension Lead Plugged Into Itself',el:['light',.4],act:'stun',lv:340,s:'extlead',hp:860,dm:[32,70],arm:10,acc:96,eva:60,sp:2.8,xp:68,c:[42,68],d:[['tablecape',.04],['feltovers',.02]]},
 coldradiator:{n:'The Radiator Voted Down to Fifteen Degrees',el:['cold',.6],ap:0.15,tp:'armoured',act:'ticket',lv:340,s:'coldradiator',hp:3700,dm:[42,96],arm:16,acc:108,eva:70,sp:3,xp:300,c:[360,500],d:[['cakeslice',.5],['tablecape',.5]]},
 /* Show Home Developers ground, the Signing Room: everything a contract needs, except time to read it */
 smallprint:{n:'Small Print Running Off the Page',tp:'swift',lv:340,s:'smallprint',hp:660,dm:[28,60],arm:8,acc:96,eva:84,sp:2.4,xp:54,c:[32,54],d:[['lettopener',.03],['tagblazer',.02]]},
 ringbinder:{n:'Ring Binder With Eleven Annexes',tp:'armoured',lv:340,s:'ringbinder',hp:700,dm:[30,66],arm:10,acc:94,eva:72,sp:2.4,xp:54,c:[32,54],d:[['annexseven',.03],['lettopener',.02]]},
 hotlaminator:{n:'Laminator Still Hot From the Last Buyer',el:['fire',.4],act:'stun',lv:340,s:'hotlaminator',hp:860,dm:[32,70],arm:10,acc:96,eva:60,sp:2.8,xp:68,c:[42,68],d:[['tagblazer',.04],['annexseven',.02]]},
 fountainpen:{n:'The Fountain Pen That Has Already Signed for You',el:['cold',.6],ap:0.15,tp:'slippery',act:'steal',lv:340,s:'fountainpen',hp:3700,dm:[42,96],arm:16,acc:108,eva:70,sp:3,xp:300,c:[360,500],d:[['lettopener',.5],['tagblazer',.5]]},
 /* R5 part 8 (22.12.2026): the third grounds against the beaten faction (360-400), behind their second bosses, the same shapes as the Dockers' Social Club and the Cloud.
    Residents' Association ground, the Neighbourhood Watch: everything on this estate that can look over a hedge */
 watchshed:{n:'Garden Shed With a View of Everybody',tp:'armoured',lv:380,s:'watchshed',hp:770,dm:[33,72],arm:11,acc:98,eva:74,sp:2.4,xp:58,c:[34,58],d:[['nosytorch',.03],['watchparka',.02]]},
 netcurtain:{n:'Net Curtain That Just Moved',tp:'swift',act:'steal',lv:380,s:'netcurtain',hp:730,dm:[31,66],arm:9,acc:98,eva:86,sp:2.4,xp:58,c:[34,58],d:[['patrolslippers',.03],['nosytorch',.02]]},
 groupchat:{n:'Neighbourhood Group Chat, 412 Unread',el:['light',.4],act:'stun',lv:380,s:'groupchat',hp:950,dm:[35,77],arm:11,acc:98,eva:62,sp:2.8,xp:72,c:[44,72],d:[['watchparka',.04],['patrolslippers',.02],['spotscope2h',.015]]},
 chiminea:{n:'The Garden Stove Reported by Four Neighbours',el:['fire',.6],ap:0.15,tp:'armoured',act:'ticket',lv:380,s:'chiminea',hp:4100,dm:[46,106],arm:17,acc:110,eva:72,sp:3,xp:330,c:[380,530],d:[['nosytorch',.5],['watchparka',.5],['spotscope2h',.3]]},
 /* Show Home Developers ground, the Topping-Out: the party you give when the roof goes on, for a house that has been sold as finished since spring */
 rooftruss:{n:'Roof Truss Delivered for Another House',tp:'brute',lv:380,s:'rooftruss',hp:770,dm:[33,72],arm:11,acc:96,eva:74,sp:2.4,xp:58,c:[34,58],d:[['wishtile',.03],['lastnail',.02]]},
 swaphat:{n:'Site Helmet That Changes Heads',tp:'swift',act:'steal',lv:380,s:'swaphat',hp:730,dm:[31,66],arm:9,acc:98,eva:86,sp:2.4,xp:58,c:[34,58],d:[['lastnail',.03],['guildwaistcoat',.02]]},
 anglegrinder:{n:'Angle Grinder That Has Never Had a Break',el:['fire',.4],act:'stun',lv:380,s:'anglegrinder',hp:950,dm:[35,77],arm:11,acc:98,eva:62,sp:2.8,xp:72,c:[44,72],d:[['guildwaistcoat',.04],['wishtile',.02],['wreathpole2h',.015]]},
 icebucket:{n:'The Ice Bucket Reserved for Investors',el:['cold',.6],ap:0.15,tp:'slippery',act:'steal',lv:380,s:'icebucket',hp:4100,dm:[46,106],arm:17,acc:110,eva:72,sp:3,xp:330,c:[380,530],d:[['lastnail',.5],['guildwaistcoat',.5],['wreathpole2h',.3]]},
 /* R5 part 9 (22.12.2026): the fourth grounds against the beaten faction (400-440), the same shapes as Union Hall and the Dark Store.
    Residents' Association ground, the Keep-Off Green: what guards a lawn that nobody has ever stepped on */
 nogames:{n:'Sign That Forbids the Other Signs',tp:'armoured',lv:420,s:'nogames',hp:850,dm:[36,79],arm:12,acc:102,eva:76,sp:2.4,xp:62,c:[36,62],d:[['edgeshears',.03],['greenjacket',.02]]},
 warnedball:{n:'Football With Three Warnings',tp:'swift',lv:420,s:'warnedball',hp:800,dm:[34,73],arm:10,acc:102,eva:90,sp:2.4,xp:62,c:[36,62],d:[['detourshoes',.03],['edgeshears',.02]]},
 sensorlamp:{n:'Motion Sensor That Has Had Its Eye on You',el:['light',.4],act:'stun',lv:420,s:'sensorlamp',hp:1040,dm:[38,85],arm:12,acc:102,eva:64,sp:2.8,xp:78,c:[48,78],d:[['greenjacket',.04],['detourshoes',.02],['signpost2h',.015]]},
 nightsprinkler:{n:'The Sprinkler That Goes Off at Three in the Morning',el:['cold',.6],ap:0.15,tp:'armoured',act:'ticket',lv:420,s:'nightsprinkler',hp:4500,dm:[50,116],arm:18,acc:114,eva:74,sp:3,xp:360,c:[400,560],d:[['edgeshears',.5],['greenjacket',.5],['signpost2h',.3]]},
 /* Show Home Developers ground, the Last Field: what a wheat field looks like after it has been let to a sales department for one weekend */
 haylounge:{n:'Hay Bale Sold as a Lounge Chair',tp:'brute',lv:420,s:'haylounge',hp:850,dm:[36,79],arm:12,acc:100,eva:76,sp:2.4,xp:62,c:[36,62],d:[['balconydoor',.03],['slaghammer',.02]]},
 viewkite:{n:'Kite With Your Floor Plan on It',tp:'swift',act:'steal',lv:420,s:'viewkite',hp:800,dm:[34,73],arm:10,acc:102,eva:90,sp:2.4,xp:62,c:[36,62],d:[['slaghammer',.03],['brandvest',.02]]},
 leftoverrockets:{n:'Fireworks Left Over From the Ground-Breaking',el:['fire',.4],act:'stun',lv:420,s:'leftoverrockets',hp:1040,dm:[38,85],arm:12,acc:102,eva:64,sp:2.8,xp:78,c:[48,78],d:[['brandvest',.04],['balconydoor',.02],['boomarm2h',.015]]},
 uplift:{n:'The Lift That Only Goes Up',el:['light',.6],ap:0.15,tp:'slippery',act:'steal',lv:420,s:'uplift',hp:4500,dm:[50,116],arm:18,acc:114,eva:74,sp:3,xp:360,c:[400,560],d:[['slaghammer',.5],['brandvest',.5],['boomarm2h',.3]]},
 /* V3 Berggalgen (R4 part 2, 22.12.2026): the two factions' first areas (250-270), the same shapes as in the other districts (values from FOE_CURVE).
    Student Collective, the Shared Kitchen: food that has lived in the student dorm longer than any of the students */
 yoghurt:{n:'Communal Yoghurt Nobody Will Admit To',lv:260,s:'yoghurt',hp:600,dm:[26,56],arm:8,acc:96,eva:84,sp:2.4,xp:50,c:[30,50],d:[['fridgepadlock',.03],['threejumpers',.02]]},
 lasagne:{n:'Fridge Lasagne, Nine Layers Deep',tp:'armoured',lv:260,s:'lasagne',hp:640,dm:[26,58],arm:10,acc:94,eva:70,sp:2.4,xp:50,c:[30,50],d:[['potlid',.03],['fridgepadlock',.02]]},
 oldkebab:{n:'Forgotten Kebab With Extra Hot Sauce',el:['fire',.4],tp:'brute',lv:260,s:'oldkebab',hp:780,dm:[30,66],arm:10,acc:96,eva:60,sp:2.8,xp:64,c:[40,64],d:[['threejumpers',.04],['potlid',.02],['sharedmop2h',.015]]},
 flatcheese:{n:'The Mouldy Flatmate Cheese That Pays No Rent',el:['cold',.6],ap:0.15,tp:'armoured',act:'pack',lv:260,s:'flatcheese',hp:3400,dm:[40,90],arm:16,acc:108,eva:70,sp:3,xp:280,c:[340,480],d:[['threejumpers',.5],['fridgepadlock',.5],['sharedmop2h',.3]]},
 /* Lab Administration, Practical Lab 0.12: experiments that got out before anybody could write down why */
 petridish:{n:'Petri Dish That Has Formed a Committee',tp:'slippery',lv:260,s:'petridish',hp:600,dm:[26,56],arm:8,acc:96,eva:84,sp:2.4,xp:50,c:[30,50],d:[['labgoggles',.03],['labclogs',.02]]},
 labrat:{n:'Lab Rat With a PhD',tp:'swift',lv:260,s:'labrat',hp:600,dm:[26,56],arm:8,acc:96,eva:84,sp:2.4,xp:50,c:[30,50],d:[['labclogs',.03],['litrepipette',.02]]},
 centrifuge:{n:'Overclocked Centrifuge',el:['light',.4],act:'stun',lv:260,s:'centrifuge',hp:780,dm:[30,66],arm:10,acc:96,eva:60,sp:2.8,xp:64,c:[40,64],d:[['litrepipette',.04],['labgoggles',.02],['stirrod2h',.015]]},
 minuseighty:{n:'The Minus-Eighty Freezer Nobody Dares to Defrost',el:['cold',.6],ap:0.15,tp:'slippery',act:'steal',lv:260,s:'minuseighty',hp:3400,dm:[40,90],arm:16,acc:108,eva:70,sp:3,xp:280,c:[340,480],d:[['labgoggles',.5],['litrepipette',.5],['stirrod2h',.3]]},
 /* R4 part 3 (22.12.2026): the two factions' second areas (270-290), the same shapes as The Picket Line and the Automated Cold Store (values from FOE_CURVE).
    Student Collective, Occupied Lecture Hall 3: the occupation is in its third week, and so is everything that was brought along for one night */
 foldseat:{n:'Folding Seat That Snaps Back',tp:'armoured',lv:280,s:'foldseat',hp:640,dm:[26,58],arm:10,acc:94,eva:70,sp:2.4,xp:50,c:[30,50],d:[['plenarybeanie',.03],['sleeptrousers',.02]]},
 sleepbag:{n:'Sleeping Bag in Its Third Week of Protest',tp:'brute',lv:280,s:'sleepbag',hp:620,dm:[28,60],arm:8,acc:96,eva:76,sp:2.4,xp:50,c:[30,50],d:[['bannerpole',.03],['plenarybeanie',.02]]},
 powerstrip:{n:'Power Strip Plugged Into a Power Strip',el:['fire',.4],tp:'brute',lv:280,s:'powerstrip',hp:780,dm:[30,66],arm:10,acc:96,eva:60,sp:2.8,xp:64,c:[40,64],d:[['sleeptrousers',.04],['bannerpole',.02]]},
 agenda:{n:'The Agenda That Has Reached Item Nine of Forty',el:['cold',.6],ap:0.15,tp:'armoured',act:'ticket',lv:280,s:'agenda',hp:3400,dm:[40,90],arm:16,acc:108,eva:70,sp:3,xp:280,c:[340,480],d:[['plenarybeanie',.5],['bannerpole',.5]]},
 /* Lab Administration, the Glasshouse: plants with permanent posts, third-party funding and very little patience for visitors */
 flytrap:{n:'Flytrap on a Strict Vegan Diet',tp:'swift',lv:280,s:'flytrap',hp:600,dm:[26,56],arm:8,acc:96,eva:84,sp:2.4,xp:50,c:[30,50],d:[['longpruners',.03],['waxedapron',.02]]},
 cactus:{n:'Cactus With Tenure',tp:'swift armoured',lv:280,s:'cactus',hp:640,dm:[26,58],arm:10,acc:94,eva:74,sp:2.4,xp:50,c:[30,50],d:[['latinlabel',.03],['longpruners',.02]]},
 growlamp:{n:'Grow Lamp on Permanent Daylight',el:['light',.4],act:'stun',lv:280,s:'growlamp',hp:780,dm:[30,66],arm:10,acc:96,eva:60,sp:2.8,xp:64,c:[40,64],d:[['waxedapron',.04],['latinlabel',.02]]},
 orchid:{n:'The Endowed Orchid With Its Own Secretary',el:['cold',.6],ap:0.15,tp:'slippery',act:'steal',lv:280,s:'orchid',hp:3400,dm:[40,90],arm:16,acc:108,eva:70,sp:3,xp:280,c:[340,480],d:[['longpruners',.5],['waxedapron',.5]]},
 /* R4 part 5 (22.12.2026): the grounds you fight on against the beaten faction (290-320), the same shapes as Berth 4 Night Quay and Hall B.
    Student Collective ground, Gallows Hill: a protest camp between the old pillars that has quietly become a summer */
 hammock:{n:'Hammock That Has Been Taken Since May',tp:'brute',lv:305,s:'hammock',hp:640,dm:[28,62],arm:10,acc:96,eva:72,sp:2.4,xp:50,c:[30,50],d:[['tentpeg',.03],['hammockponcho',.02]]},
 frisbee:{n:'Frisbee With Right of Way',tp:'swift',lv:305,s:'frisbee',hp:600,dm:[26,56],arm:8,acc:96,eva:84,sp:2.4,xp:50,c:[30,50],d:[['barefootshoes',.03],['tentpeg',.02]]},
 boombox:{n:'Speaker That Knows One Playlist',el:['light',.4],act:'stun',lv:305,s:'boombox',hp:780,dm:[30,66],arm:10,acc:96,eva:60,sp:2.8,xp:64,c:[40,64],d:[['hammockponcho',.04],['barefootshoes',.02],['gazebopole2h',.015]]},
 hillfire:{n:'The Campfire With Its Own Safety Officer',el:['fire',.6],ap:0.15,tp:'armoured',act:'ticket',lv:305,s:'hillfire',hp:3400,dm:[40,90],arm:16,acc:108,eva:70,sp:3,xp:280,c:[340,480],d:[['tentpeg',.5],['hammockponcho',.5],['gazebopole2h',.3]]},
 /* Lab Administration ground, the Clean Room: temporary containers on the car park, temporary since 2009, where the dirtiest thing is always you */
 bunnysuit:{n:'Clean-Room Suit With Nobody Inside',tp:'swift armoured',lv:305,s:'bunnysuit',hp:640,dm:[26,58],arm:10,acc:94,eva:74,sp:2.4,xp:50,c:[30,50],d:[['wafertray',.03],['longpipette',.02]]},
 pipettebot:{n:'Pipette Robot Paid by the Drop',tp:'swift',lv:305,s:'pipettebot',hp:600,dm:[26,56],arm:8,acc:96,eva:84,sp:2.4,xp:50,c:[30,50],d:[['longpipette',.03],['cleansuit',.02]]},
 cutlaser:{n:'Laser Cutter That Skipped the Safety Talk',el:['fire',.4],act:'stun',lv:305,s:'cutlaser',hp:780,dm:[30,66],arm:10,acc:96,eva:60,sp:2.8,xp:64,c:[40,64],d:[['cleansuit',.04],['wafertray',.02],['gasbottle2h',.015]]},
 emicroscope:{n:'The Electron Microscope That Finds Your Faults',el:['light',.6],ap:0.15,tp:'slippery',act:'steal',lv:305,s:'emicroscope',hp:3400,dm:[40,90],arm:16,acc:108,eva:70,sp:3,xp:280,c:[340,480],d:[['longpipette',.5],['cleansuit',.5],['gasbottle2h',.3]]},
 /* R4 part 6 (22.12.2026): the second grounds against the beaten faction (320-360), the same shapes as MV Next Day Delivery and the Last-Mile Van Depot.
    Student Collective ground, the University Canteen: self-run since the strike; everybody cooks, nobody washes up */
 traytower:{n:'Tray Tower Nobody Has Returned',tp:'brute',lv:340,s:'traytower',hp:700,dm:[30,66],arm:10,acc:96,eva:72,sp:2.4,xp:54,c:[32,54],d:[['bigwhisk',.03],['lateapron',.02]]},
 borrowspoon:{n:'Teaspoon on Permanent Loan',tp:'swift',act:'steal',lv:340,s:'borrowspoon',hp:660,dm:[28,60],arm:8,acc:96,eva:84,sp:2.4,xp:54,c:[32,54],d:[['dishboots',.03],['bigwhisk',.02]]},
 forkwave:{n:'Microwave With a Fork Still in It',el:['light',.4],act:'stun',lv:340,s:'forkwave',hp:860,dm:[32,70],arm:10,acc:96,eva:60,sp:2.8,xp:68,c:[42,68],d:[['lateapron',.04],['dishboots',.02]]},
 saladbar:{n:'The Salad Bar That Charges by the Leaf',el:['cold',.6],ap:0.15,tp:'armoured',act:'ticket',lv:340,s:'saladbar',hp:3700,dm:[42,96],arm:16,acc:108,eva:70,sp:3,xp:300,c:[360,500],d:[['bigwhisk',.5],['lateapron',.5]]},
 /* Lab Administration ground, the Excellence Pit: a Centre of Excellence that has been a hole in the ground for three funding periods */
 barriertape:{n:'Barrier Tape That Got Loose',tp:'swift',lv:340,s:'barriertape',hp:660,dm:[28,60],arm:8,acc:96,eva:84,sp:2.4,xp:54,c:[32,54],d:[['rangepole',.03],['sitevest',.02]]},
 cementmixer:{n:'Concrete Mixer Turning Since the Groundbreaking',tp:'armoured',lv:340,s:'cementmixer',hp:700,dm:[30,66],arm:10,acc:94,eva:72,sp:2.4,xp:54,c:[32,54],d:[['siteplan',.03],['rangepole',.02]]},
 sitegen:{n:'Site Generator Burning Third-Party Funds',el:['fire',.4],act:'stun',lv:340,s:'sitegen',hp:860,dm:[32,70],arm:10,acc:96,eva:60,sp:2.8,xp:68,c:[42,68],d:[['sitevest',.04],['siteplan',.02]]},
 goldspade:{n:'The Golden Spade That Broke Ground in January',el:['cold',.6],ap:0.15,tp:'slippery',act:'steal',lv:340,s:'goldspade',hp:3700,dm:[42,96],arm:16,acc:108,eva:70,sp:3,xp:300,c:[360,500],d:[['rangepole',.5],['sitevest',.5]]},
 /* R4 part 8 (22.12.2026): the third grounds against the beaten faction (360-400), behind their second bosses, the same shapes as the Dockers' Social Club and the Cloud.
    Student Collective ground, the Floor Party: a party in the common room that nobody remembers starting and nobody can end without a vote */
 beanbag:{n:'Bean Bag That Has Swallowed Two Freshers',tp:'armoured',lv:380,s:'beanbag',hp:770,dm:[33,72],arm:11,acc:98,eva:74,sp:2.4,xp:58,c:[34,58],d:[['glowbaton',.03],['partyponcho',.02]]},
 cuprun:{n:'Beer-Pong Cup That Moves When You Aim',tp:'swift',act:'steal',lv:380,s:'cuprun',hp:730,dm:[31,66],arm:9,acc:98,eva:86,sp:2.4,xp:58,c:[34,58],d:[['stickyslippers',.03],['glowbaton',.02]]},
 discoball:{n:'Disco Ball Hung From the Smoke Alarm',el:['light',.4],act:'stun',lv:380,s:'discoball',hp:950,dm:[35,77],arm:11,acc:98,eva:62,sp:2.8,xp:72,c:[44,72],d:[['partyponcho',.04],['stickyslippers',.02],['micstand2h',.015]]},
 punchbowl:{n:'The Flaming Punch With a Suggested Donation',el:['fire',.6],ap:0.15,tp:'armoured',act:'ticket',lv:380,s:'punchbowl',hp:4100,dm:[46,106],arm:17,acc:110,eva:72,sp:3,xp:330,c:[380,530],d:[['glowbaton',.5],['partyponcho',.5],['micstand2h',.3]]},
 /* Lab Administration ground, the Library: open to all members of the university who can prove that they need nothing */
 rollshelf:{n:'Rolling Shelf That Closes at Five',tp:'brute',lv:380,s:'rollshelf',hp:770,dm:[33,72],arm:11,acc:96,eva:74,sp:2.4,xp:58,c:[34,58],d:[['hardback',.03],['paperknife',.02]]},
 overdue:{n:'Overdue Book With Compound Interest',tp:'swift',act:'steal',lv:380,s:'overdue',hp:730,dm:[31,66],arm:9,acc:98,eva:86,sp:2.4,xp:58,c:[34,58],d:[['paperknife',.03],['readtweed',.02]]},
 copier:{n:'Photocopier Jammed Since Deadline Day',el:['fire',.4],act:'stun',lv:380,s:'copier',hp:950,dm:[35,77],arm:11,acc:98,eva:62,sp:2.8,xp:72,c:[44,72],d:[['readtweed',.04],['hardback',.02],['shelfladder2h',.015]]},
 cardcat:{n:'The Card Catalogue That Files You Under Miscellaneous',el:['cold',.6],ap:0.15,tp:'slippery',act:'steal',lv:380,s:'cardcat',hp:4100,dm:[46,106],arm:17,acc:110,eva:72,sp:3,xp:330,c:[380,530],d:[['paperknife',.5],['readtweed',.5],['shelfladder2h',.3]]},
 /* R4 part 9 (22.12.2026): the fourth grounds against the beaten faction (400-440), the same shapes as Union Hall, Branch 7 and the Dark Store.
    Student Collective ground, the Endless Plenary: a marquee on the forecourt where item one of the agenda has been open since October */
 ballotbox:{n:'Ballot Box That Wants a Recount',tp:'armoured',lv:420,s:'ballotbox',hp:850,dm:[36,79],arm:12,acc:102,eva:76,sp:2.4,xp:62,c:[36,62],d:[['votecard',.03],['tentparka',.02]]},
 motionplane:{n:'Paper Plane With a Motion on It',tp:'swift',lv:420,s:'motionplane',hp:800,dm:[34,73],arm:10,acc:102,eva:90,sp:2.4,xp:62,c:[36,62],d:[['plenaryboots',.03],['votecard',.02]]},
 feedback:{n:'Loudspeaker With Constant Feedback',el:['light',.4],act:'stun',lv:420,s:'feedback',hp:1040,dm:[38,85],arm:12,acc:102,eva:64,sp:2.8,xp:78,c:[48,78],d:[['tentparka',.04],['plenaryboots',.02],['tentpole2h',.015]]},
 speakerslist:{n:'The Speakers’ List You Are Not On',el:['cold',.6],ap:0.15,tp:'armoured',act:'ticket',lv:420,s:'speakerslist',hp:4500,dm:[50,116],arm:18,acc:114,eva:74,sp:3,xp:360,c:[400,560],d:[['votecard',.5],['tentparka',.5],['tentpole2h',.3]]},
 /* Lab Administration ground, the Grants Office: money is applied for here to pay the people who apply for the money */
 formcabinet:{n:'Filing Cabinet That Needs a Form to Open',tp:'brute',lv:420,s:'formcabinet',hp:850,dm:[36,79],arm:12,acc:100,eva:76,sp:2.4,xp:62,c:[36,62],d:[['intray',.03],['longstapler',.02]]},
 tubemail:{n:'Post Capsule With Your Approval in It',tp:'swift',act:'steal',lv:420,s:'tubemail',hp:800,dm:[34,73],arm:10,acc:102,eva:90,sp:2.4,xp:62,c:[36,62],d:[['longstapler',.03],['grantcardi',.02]]},
 paperjaws:{n:'Shredder That Runs Ahead of the Deadline',el:['fire',.4],act:'stun',lv:420,s:'paperjaws',hp:1040,dm:[38,85],arm:12,acc:102,eva:64,sp:2.8,xp:78,c:[48,78],d:[['grantcardi',.04],['intray',.02],['tubepipe2h',.015]]},
 overheads:{n:'The Overhead Projector That Keeps Forty Per Cent',el:['light',.6],ap:0.15,tp:'slippery',act:'steal',lv:420,s:'overheads',hp:4500,dm:[50,116],arm:18,acc:114,eva:74,sp:3,xp:360,c:[400,560],d:[['longstapler',.5],['grantcardi',.5],['tubepipe2h',.3]]},
 /* V3 Hofamstadt (R3 part 2, 21.12.2026): the two factions' first areas (250-270), the same shapes as the Hafenost and Stadtalt ones (values from FOE_CURVE).
    Pub Regulars, the Beer Garden: the furniture has heard every story here and has started to tell them itself */
 beermat:{n:'Beer Mat With Your Tab on It',lv:260,s:'beermat',hp:600,dm:[26,56],arm:8,acc:96,eva:84,sp:2.4,xp:50,c:[30,50],d:[['bottleopener',.03],['regwaistcoat',.02]]},
 beerbench:{n:'Folding Bench That Folds You',tp:'armoured',lv:260,s:'beerbench',hp:640,dm:[26,58],arm:10,acc:94,eva:70,sp:2.4,xp:50,c:[30,50],d:[['beertray',.03],['bottleopener',.02]]},
 stickfish:{n:'Grilled Fish That Is Not Done Yet',el:['fire',.4],tp:'brute',lv:260,s:'stickfish',hp:780,dm:[30,66],arm:10,acc:96,eva:60,sp:2.8,xp:64,c:[40,64],d:[['regwaistcoat',.04],['beertray',.02],['parasol2h',.015]]},
 floodstory:{n:'The Flood Story That Grows Every Round',el:['cold',.6],ap:0.15,tp:'armoured',act:'pack',lv:260,s:'floodstory',hp:3400,dm:[40,90],arm:16,acc:108,eva:70,sp:3,xp:280,c:[340,480],d:[['regwaistcoat',.5],['bottleopener',.5],['parasol2h',.3]]},
 /* Riverside Lofts, the Show Flat on the building site: fittings that sell themselves, to you, now */
 paintchart:{n:'Paint Chart in Forty Whites',tp:'slippery',lv:260,s:'paintchart',hp:600,dm:[26,56],arm:8,acc:96,eva:84,sp:2.4,xp:50,c:[30,50],d:[['sitehelmet',.03],['whitetrainers',.02]]},
 lawnbot:{n:'Robot Lawnmower on Plastic Grass',tp:'swift',lv:260,s:'lawnbot',hp:600,dm:[26,56],arm:8,acc:96,eva:84,sp:2.4,xp:50,c:[30,50],d:[['whitetrainers',.03],['copperpipe',.02]]},
 moodshower:{n:'Rain Shower With Mood Lighting',el:['light',.4],act:'stun',lv:260,s:'moodshower',hp:780,dm:[30,66],arm:10,acc:96,eva:60,sp:2.8,xp:64,c:[40,64],d:[['copperpipe',.04],['sitehelmet',.02],['floorlamp2h',.015]]},
 archmodel:{n:'The Architect’s Model That Looks Down on You',el:['cold',.6],ap:0.15,tp:'slippery',act:'steal',lv:260,s:'archmodel',hp:3400,dm:[40,90],arm:16,acc:108,eva:70,sp:3,xp:280,c:[340,480],d:[['sitehelmet',.5],['copperpipe',.5],['floorlamp2h',.3]]},
 /* R3 part 3 (21.12.2026): the two factions' second areas (270-290), the same shapes as The Picket Line and the Automated Cold Store (values from FOE_CURVE).
    Pub Regulars, the Old High Street: the last shops that never changed anything, and they are not going to start with you */
 gummachine:{n:'Gumball Machine That Keeps Your Coin',tp:'armoured',lv:280,s:'gummachine',hp:640,dm:[26,58],arm:10,acc:94,eva:70,sp:2.4,xp:50,c:[30,50],d:[['felthat',.03],['bakertrousers',.02]]},
 shopdummy:{n:'Shop Dummy Still in the Window',tp:'brute',lv:280,s:'shopdummy',hp:620,dm:[28,60],arm:8,acc:96,eva:76,sp:2.4,xp:50,c:[30,50],d:[['shutterpole',.03],['felthat',.02]]},
 breadoven:{n:'Bread Oven That Has Been Up Since Three',el:['fire',.4],tp:'brute',lv:280,s:'breadoven',hp:780,dm:[30,66],arm:10,acc:96,eva:60,sp:2.8,xp:64,c:[40,64],d:[['bakertrousers',.04],['shutterpole',.02]]},
 closingsale:{n:'The Closing-Down Sale That Never Closes',el:['cold',.6],ap:0.15,tp:'armoured',act:'ticket',lv:280,s:'closingsale',hp:3400,dm:[40,90],arm:16,acc:108,eva:70,sp:3,xp:280,c:[340,480],d:[['felthat',.5],['shutterpole',.5]]},
 /* Riverside Lofts, the finished first phase: amenities nobody has ever used, looking for somebody to use them on */
 videobell:{n:'Video Doorbell That Saw You First',tp:'swift',lv:280,s:'videobell',hp:600,dm:[26,56],arm:8,acc:96,eva:84,sp:2.4,xp:50,c:[30,50],d:[['grilltongs',.03],['rowingtop',.02]]},
 rowerg:{n:'Rowing Machine Facing the Actual River',tp:'swift armoured',lv:280,s:'rowerg',hp:640,dm:[26,58],arm:10,acc:94,eva:74,sp:2.4,xp:50,c:[30,50],d:[['doorchip',.03],['grilltongs',.02]]},
 outdoorkitchen:{n:'Outdoor Kitchen That Has Never Cooked',el:['light',.4],act:'stun',lv:280,s:'outdoorkitchen',hp:780,dm:[30,66],arm:10,acc:96,eva:60,sp:2.8,xp:64,c:[40,64],d:[['rowingtop',.04],['doorchip',.02]]},
 concierge:{n:'The Concierge Desk That Keeps Your Parcels',el:['cold',.6],ap:0.15,tp:'slippery',act:'steal',lv:280,s:'concierge',hp:3400,dm:[40,90],arm:16,acc:108,eva:70,sp:3,xp:280,c:[340,480],d:[['grilltongs',.5],['rowingtop',.5]]},
 /* R3 part 5 (21.12.2026): the grounds you fight on against the beaten faction (290-320), the same shapes as Berth 4 Night Quay and Hall B.
    Pub Regulars ground, the Boathouse: the angling club's shed on the island, full of gear that has been "nearly repaired" for decades */
 outboard:{n:'Outboard Motor That Will Start Any Minute',tp:'brute',lv:305,s:'outboard',hp:640,dm:[28,62],arm:10,acc:96,eva:72,sp:2.4,xp:50,c:[30,50],d:[['rowlock',.03],['anglervest',.02]]},
 landnet:{n:'Landing Net Still Waiting for the Big One',tp:'swift',lv:305,s:'landnet',hp:600,dm:[26,56],arm:8,acc:96,eva:84,sp:2.4,xp:50,c:[30,50],d:[['decklineshoes',.03],['rowlock',.02]]},
 fishfinder:{n:'Fish Finder That Has Found You',el:['light',.4],act:'stun',lv:305,s:'fishfinder',hp:780,dm:[30,66],arm:10,acc:96,eva:60,sp:2.8,xp:64,c:[40,64],d:[['anglervest',.04],['decklineshoes',.02],['iceauger2h',.015]]},
 clubsmoker:{n:'The Club Smoker That Bills You for the Smell',el:['fire',.6],ap:0.15,tp:'armoured',act:'ticket',lv:305,s:'clubsmoker',hp:3400,dm:[40,90],arm:16,acc:108,eva:70,sp:3,xp:280,c:[340,480],d:[['rowlock',.5],['anglervest',.5],['iceauger2h',.3]]},
 /* Riverside Lofts ground, the Infinity Pool: a rooftop pool with a view of the river that everybody used to swim in for free */
 lounger:{n:'Sun Lounger Reserved Since Six',tp:'swift armoured',lv:305,s:'lounger',hp:640,dm:[26,58],arm:10,acc:94,eva:74,sp:2.4,xp:50,c:[30,50],d:[['cocktailtray',.03],['skimmerpole',.02]]},
 flamingo:{n:'Inflatable Flamingo With a Waiting List',tp:'swift',lv:305,s:'flamingo',hp:600,dm:[26,56],arm:8,acc:96,eva:84,sp:2.4,xp:50,c:[30,50],d:[['skimmerpole',.03],['monorobe',.02]]},
 patioheater:{n:'Patio Heater Warming the Whole Sky',el:['fire',.4],act:'stun',lv:305,s:'patioheater',hp:780,dm:[30,66],arm:10,acc:96,eva:60,sp:2.8,xp:64,c:[40,64],d:[['monorobe',.04],['cocktailtray',.02],['lanerope2h',.015]]},
 smartmirror:{n:'The Smart Mirror That Sells You a Better You',el:['light',.6],ap:0.15,tp:'slippery',act:'steal',lv:305,s:'smartmirror',hp:3400,dm:[40,90],arm:16,acc:108,eva:70,sp:3,xp:280,c:[340,480],d:[['skimmerpole',.5],['monorobe',.5],['lanerope2h',.3]]},
 /* R3 part 6 (21.12.2026): the second grounds against the beaten faction (320-360), the same shapes as MV Next Day Delivery and the Last-Mile Van Depot.
    Pub Regulars ground, the Old Brewery: shut since 1987, but the Regulars kept the key and the cellar kept its temper */
 beerbarrel:{n:'Beer Barrel That Rolls Where It Likes',tp:'brute',lv:340,s:'beerbarrel',hp:700,dm:[30,66],arm:10,acc:96,eva:72,sp:2.4,xp:54,c:[32,54],d:[['bungmallet',.03],['brewapron',.02]]},
 depositcrate:{n:'Bottle Crate Collecting Deposits',tp:'swift',act:'steal',lv:340,s:'depositcrate',hp:660,dm:[28,60],arm:8,acc:96,eva:84,sp:2.4,xp:54,c:[32,54],d:[['cellarclogs',.03],['bungmallet',.02]]},
 iceblock:{n:'Ice Block From the Winter of 1962',el:['cold',.4],act:'stun',lv:340,s:'iceblock',hp:860,dm:[32,70],arm:10,acc:96,eva:60,sp:2.8,xp:68,c:[42,68],d:[['brewapron',.04],['cellarclogs',.02]]},
 brewkettle:{n:'The Brew Kettle That Enforces the Purity Law',el:['fire',.6],ap:0.15,tp:'armoured',act:'ticket',lv:340,s:'brewkettle',hp:3700,dm:[42,96],arm:16,acc:108,eva:70,sp:3,xp:300,c:[360,500],d:[['bungmallet',.5],['brewapron',.5]]},
 /* Riverside Lofts ground, the Quiet Lounge: a members' room for silence, and everything in it that is very loud about it */
 whitenoise:{n:'White Noise Machine With a Lot to Say',tp:'swift',lv:340,s:'whitenoise',hp:660,dm:[28,60],arm:8,acc:96,eva:84,sp:2.4,xp:54,c:[32,54],d:[['yogamat',.03],['loungecardi',.02]]},
 massagechair:{n:'Massage Chair That Will Not Let Go',tp:'armoured',lv:340,s:'massagechair',hp:700,dm:[30,66],arm:10,acc:94,eva:72,sp:2.4,xp:54,c:[32,54],d:[['quietsign',.03],['yogamat',.02]]},
 decibelmeter:{n:'Decibel Meter on a Hair Trigger',el:['light',.4],act:'stun',lv:340,s:'decibelmeter',hp:860,dm:[32,70],arm:10,acc:96,eva:60,sp:2.8,xp:68,c:[42,68],d:[['loungecardi',.04],['quietsign',.02]]},
 winefridge:{n:'The Wine Fridge With a Door Policy',el:['cold',.6],ap:0.15,tp:'slippery',act:'steal',lv:340,s:'winefridge',hp:3700,dm:[42,96],arm:16,acc:108,eva:70,sp:3,xp:300,c:[360,500],d:[['yogamat',.5],['loungecardi',.5]]},
 /* R3 part 8 (22.12.2026): the third grounds against the beaten faction (360-400), behind their second bosses, the same shapes as the Dockers' Social Club and the Cloud.
    Pub Regulars ground, the Allotments: twelve plots by the river, one water tap and a rule book nobody has ever won against */
 raintub:{n:'Rain Barrel That Has Seen Every Flood',tp:'armoured',lv:380,s:'raintub',hp:770,dm:[33,72],arm:11,acc:98,eva:74,sp:2.4,xp:58,c:[34,58],d:[['ironrake',.03],['plotvest',.02]]},
 jacketcrow:{n:'Scarecrow in Somebody’s Good Jacket',tp:'swift',act:'steal',lv:380,s:'jacketcrow',hp:730,dm:[31,66],arm:9,acc:98,eva:86,sp:2.4,xp:58,c:[34,58],d:[['plotwellies',.03],['ironrake',.02]]},
 lettucefence:{n:'Electric Fence Around One Lettuce',el:['light',.4],act:'stun',lv:380,s:'lettucefence',hp:950,dm:[35,77],arm:11,acc:98,eva:62,sp:2.8,xp:72,c:[44,72],d:[['plotvest',.04],['plotwellies',.02],['drawhoe2h',.015]]},
 standpipe:{n:'The Standpipe That Is Off Until April',el:['cold',.6],ap:0.15,tp:'armoured',act:'ticket',lv:380,s:'standpipe',hp:4100,dm:[46,106],arm:17,acc:110,eva:72,sp:3,xp:330,c:[380,530],d:[['ironrake',.5],['plotvest',.5],['drawhoe2h',.3]]},
 /* Riverside Lofts ground, the Gallery: what used to be the ironmonger's, now white all over, with prices on request */
 kinetic:{n:'Kinetic Sculpture Nobody Dares to Stop',tp:'brute',lv:380,s:'kinetic',hp:770,dm:[33,72],arm:11,acc:96,eva:74,sp:2.4,xp:58,c:[34,58],d:[['pricelist',.03],['canapetongs',.02]]},
 canapes:{n:'Canapé Tray on Its Fifth Round',tp:'swift',act:'steal',lv:380,s:'canapes',hp:730,dm:[31,66],arm:9,acc:98,eva:86,sp:2.4,xp:58,c:[34,58],d:[['canapetongs',.03],['rollneck',.02]]},
 neonword:{n:'Neon Sign That Burns With Meaning',el:['fire',.4],act:'stun',lv:380,s:'neonword',hp:950,dm:[35,77],arm:11,acc:98,eva:62,sp:2.8,xp:72,c:[44,72],d:[['rollneck',.04],['pricelist',.02],['picturerail2h',.015]]},
 reddot:{n:'The Red Dot That Has Already Sold You',el:['light',.6],ap:0.15,tp:'slippery',act:'steal',lv:380,s:'reddot',hp:4100,dm:[46,106],arm:17,acc:110,eva:72,sp:3,xp:330,c:[380,530],d:[['canapetongs',.5],['rollneck',.5],['picturerail2h',.3]]},
 /* R3 part 9 (22.12.2026): the fourth grounds against the beaten faction (400-440), the same shapes as Union Hall, Branch 7 and the Dark Store.
    Pub Regulars ground, the Pump House: where the island keeps its sandbags, its siren and the wall with the flood marks */
 floodsack:{n:'Sandbag Nobody Has Relieved Yet',tp:'armoured',lv:420,s:'floodsack',hp:850,dm:[36,79],arm:12,acc:102,eva:76,sp:2.4,xp:62,c:[36,62],d:[['pikepole',.03],['wardenoil',.02]]},
 oldeel:{n:'River Eel That Knows a Short Cut',tp:'swift',lv:420,s:'oldeel',hp:800,dm:[34,73],arm:10,acc:102,eva:90,sp:2.4,xp:62,c:[36,62],d:[['overshoes',.03],['pikepole',.02]]},
 cellarpump:{n:'Cellar Pump That Pumps the Wrong Way',el:['cold',.4],act:'stun',lv:420,s:'cellarpump',hp:1040,dm:[38,85],arm:12,acc:102,eva:64,sp:2.8,xp:78,c:[48,78],d:[['wardenoil',.04],['overshoes',.02],['sluicecrank2h',.015]]},
 floodsiren:{n:'The Flood Siren That Practises on Saturdays',el:['light',.6],ap:0.15,tp:'armoured',act:'ticket',lv:420,s:'floodsiren',hp:4500,dm:[50,116],arm:18,acc:114,eva:74,sp:3,xp:360,c:[400,560],d:[['pikepole',.5],['wardenoil',.5],['sluicecrank2h',.3]]},
 /* Riverside Lofts ground, the Penthouse: the smartest flat in town. It is looking for somebody to live in it and has high standards */
 politedoor:{n:'Front Door That Holds Itself Shut',tp:'brute',lv:420,s:'politedoor',hp:850,dm:[36,79],arm:12,acc:100,eva:76,sp:2.4,xp:62,c:[36,62],d:[['wallpanel',.03],['towelrail',.02]]},
 trialbutler:{n:'Robot Butler on a Free Trial',tp:'swift',act:'steal',lv:420,s:'trialbutler',hp:800,dm:[34,73],arm:10,acc:102,eva:90,sp:2.4,xp:62,c:[36,62],d:[['towelrail',.03],['smartjumper',.02]]},
 smarthob:{n:'Induction Hob With a Child Lock',el:['fire',.4],act:'stun',lv:420,s:'smarthob',hp:1040,dm:[38,85],arm:12,acc:102,eva:64,sp:2.8,xp:78,c:[48,78],d:[['smartjumper',.04],['wallpanel',.02],['curtainpole2h',.015]]},
 thermostat:{n:'The Thermostat That Knows Better',el:['cold',.6],ap:0.15,tp:'slippery',act:'steal',lv:420,s:'thermostat',hp:4500,dm:[50,116],arm:18,acc:114,eva:74,sp:3,xp:360,c:[400,560],d:[['towelrail',.5],['smartjumper',.5],['curtainpole2h',.3]]},
 /* V3 Stadtalt (R2 part 2, 21.12.2026): the two factions' first areas (250-270), the same shapes as the Hafenost ones (values from FOE_CURVE).
    Old Town Heritage Society, the Old Town Museum courtyard: the exhibits have heard about the key boxes and left their cases */
 audioguide:{n:'Audio Guide That Will Not Stop',lv:260,s:'audioguide',hp:600,dm:[26,56],arm:8,acc:96,eva:84,sp:2.4,xp:50,c:[30,50],d:[['heritagebrooch',.03],['attendcardi',.02]]},
 loanarmour:{n:'Suit of Armour on Permanent Loan',tp:'armoured',lv:260,s:'loanarmour',hp:640,dm:[26,58],arm:10,acc:94,eva:70,sp:2.4,xp:50,c:[30,50],d:[['donttouch',.03],['heritagebrooch',.02]]},
 gaslamp:{n:'Gas Lamp Under a Preservation Order',el:['fire',.4],tp:'brute',lv:260,s:'gaslamp',hp:780,dm:[30,66],arm:10,acc:96,eva:60,sp:2.8,xp:64,c:[40,64],d:[['attendcardi',.04],['donttouch',.02],['halberd2h',.015]]},
 charter:{n:'The Town Charter of 1245',el:['cold',.6],ap:0.15,tp:'armoured',act:'pack',lv:260,s:'charter',hp:3400,dm:[40,90],arm:16,acc:108,eva:70,sp:3,xp:280,c:[340,480],d:[['attendcardi',.5],['heritagebrooch',.5],['halberd2h',.3]]},
 /* Holiday Let Syndicate, Key Box Alley behind the market hall: everything in the holiday flats checks itself in */
 keybox:{n:'Key Box That Knows Your Code',tp:'slippery',lv:260,s:'keybox',hp:600,dm:[26,56],arm:8,acc:96,eva:84,sp:2.4,xp:50,c:[30,50],d:[['superhostcap',.03],['hotelslip',.02]]},
 wheelcase:{n:'Wheelie Case at Five in the Morning',tp:'swift',lv:260,s:'wheelcase',hp:600,dm:[26,56],arm:8,acc:96,eva:84,sp:2.4,xp:50,c:[30,50],d:[['hotelslip',.03],['keybunch',.02]]},
 checkintab:{n:'Self Check-In Tablet',el:['light',.4],act:'stun',lv:260,s:'checkintab',hp:780,dm:[30,66],arm:10,acc:96,eva:60,sp:2.8,xp:64,c:[40,64],d:[['keybunch',.04],['superhostcap',.02],['suitcase2h',.015]]},
 fakereview:{n:'The Five-Star Review Nobody Wrote',el:['cold',.6],ap:0.15,tp:'slippery',act:'steal',lv:260,s:'fakereview',hp:3400,dm:[40,90],arm:16,acc:108,eva:70,sp:3,xp:280,c:[340,480],d:[['superhostcap',.5],['keybunch',.5],['suitcase2h',.3]]},
 /* R2 part 3 (21.12.2026): the two factions' second areas (270-290), the same shapes as The Picket Line and the Automated Cold Store.
    Old Town Heritage Society, the Stone Bridge: the bridge is listed, and so, it turns out, is everything on it */
 lovelock:{n:'Love Lock That Will Not Let Go',tp:'armoured',lv:280,s:'lovelock',hp:640,dm:[26,58],arm:10,acc:94,eva:70,sp:2.4,xp:50,c:[30,50],d:[['masoncap',.03],['tweedtrousers',.02]]},
 busker:{n:'Bridge Busker With One Song',tp:'brute',lv:280,s:'busker',hp:620,dm:[28,60],arm:8,acc:96,eva:76,sp:2.4,xp:50,c:[30,50],d:[['boltcutter',.03],['masoncap',.02]]},
 floodlight:{n:'Floodlight That Lights the Facade Too Hard',el:['fire',.4],tp:'brute',lv:280,s:'floodlight',hp:780,dm:[30,66],arm:10,acc:96,eva:60,sp:2.8,xp:64,c:[40,64],d:[['tweedtrousers',.04],['boltcutter',.02]]},
 stoneman:{n:'The Little Stone Man on the Bridge',el:['cold',.6],ap:0.15,tp:'armoured',act:'ticket',lv:280,s:'stoneman',hp:3400,dm:[40,90],arm:16,acc:108,eva:70,sp:3,xp:280,c:[340,480],d:[['masoncap',.5],['boltcutter',.5]]},
 /* Holiday Let Syndicate, the Old Market Hall: the stalls are gone, the street food is "curated" and the prices change while you look */
 popup:{n:'Pop-Up Stall That Keeps Popping Up',tp:'swift',lv:280,s:'popup',hp:600,dm:[26,56],arm:8,acc:96,eva:84,sp:2.4,xp:50,c:[30,50],d:[['cardreader',.03],['artisanapron',.02]]},
 baristabot:{n:'Oat Milk Barista Robot',tp:'swift armoured',lv:280,s:'baristabot',hp:640,dm:[26,58],arm:10,acc:94,eva:74,sp:2.4,xp:50,c:[30,50],d:[['keyfob',.03],['cardreader',.02]]},
 ringlight:{n:'Ring Light for the Listing Photos',el:['light',.4],act:'stun',lv:280,s:'ringlight',hp:780,dm:[30,66],arm:10,acc:96,eva:60,sp:2.8,xp:64,c:[40,64],d:[['artisanapron',.04],['keyfob',.02]]},
 pricingboard:{n:'The Dynamic Pricing Board',el:['cold',.6],ap:0.15,tp:'slippery',act:'steal',lv:280,s:'pricingboard',hp:3400,dm:[40,90],arm:16,acc:108,eva:70,sp:3,xp:280,c:[340,480],d:[['cardreader',.5],['artisanapron',.5]]},
 /* R2 part 5 (21.12.2026): the grounds you fight on against the beaten faction (290-320), the same shapes as Berth 4 Night Quay and Hall B.
    Old Town Heritage Society ground, the Old Salt Store: the listed salt warehouse by the bridge, now the World Heritage Visitor Centre */
 saltsack:{n:'Salt Sack From 1620',tp:'brute',lv:305,s:'saltsack',hp:640,dm:[28,62],arm:10,acc:96,eva:72,sp:2.4,xp:50,c:[30,50],d:[['saltrake',.03],['docentjacket',.02]]},
 vcturnstile:{n:'Visitor Centre Turnstile',tp:'swift',lv:305,s:'vcturnstile',hp:600,dm:[26,56],arm:8,acc:96,eva:84,sp:2.4,xp:50,c:[30,50],d:[['feltslippers',.03],['saltrake',.02]]},
 slideprojector:{n:'Slide Projector of the Town’s Long History',el:['light',.4],act:'stun',lv:305,s:'slideprojector',hp:780,dm:[30,66],arm:10,acc:96,eva:60,sp:2.8,xp:64,c:[40,64],d:[['docentjacket',.04],['feltslippers',.02],['saltshovel2h',.015]]},
 objection:{n:'The Forty-Page Planning Objection',el:['fire',.6],ap:0.15,tp:'armoured',act:'ticket',lv:305,s:'objection',hp:3400,dm:[40,90],arm:16,acc:108,eva:70,sp:3,xp:280,c:[340,480],d:[['saltrake',.5],['docentjacket',.5],['saltshovel2h',.3]]},
 /* Holiday Let Syndicate ground, Stag Party Lane: a lane of holiday lets booked by stag and hen parties every weekend, cleaned in between by machines */
 smartlock:{n:'Smart Lock That Has Changed the Code',tp:'swift armoured',lv:305,s:'smartlock',hp:640,dm:[26,58],arm:10,acc:94,eva:74,sp:2.4,xp:50,c:[30,50],d:[['keypadpanel',.03],['proseccosaber',.02]]},
 linencart:{n:'Laundry Trolley on a Tight Turnover',tp:'swift',lv:305,s:'linencart',hp:600,dm:[26,56],arm:8,acc:96,eva:84,sp:2.4,xp:50,c:[30,50],d:[['proseccosaber',.03],['hentee',.02]]},
 hottub:{n:'Rooftop Hot Tub Nobody Asked For',el:['fire',.4],act:'stun',lv:305,s:'hottub',hp:780,dm:[30,66],arm:10,acc:96,eva:60,sp:2.8,xp:64,c:[40,64],d:[['hentee',.04],['keypadpanel',.02],['blowuphammer2h',.015]]},
 guestbook:{n:'The Guest Book of Glowing Reviews',el:['light',.6],ap:0.15,tp:'slippery',act:'steal',lv:305,s:'guestbook',hp:3400,dm:[40,90],arm:16,acc:108,eva:70,sp:3,xp:280,c:[340,480],d:[['proseccosaber',.5],['hentee',.5],['blowuphammer2h',.3]]},
 /* R2 part 6 (21.12.2026): the second grounds against the beaten faction (320-360), the same shapes as MV Next Day Delivery and the Last-Mile Van Depot.
    Old Town Heritage Society ground, the Patrician Tower: a medieval merchant family's tower, listed down to the last draught */
 spiralstair:{n:'Spiral Staircase That Adds a Step',tp:'brute',lv:340,s:'spiralstair',hp:700,dm:[30,66],arm:10,acc:96,eva:72,sp:2.4,xp:54,c:[32,54],d:[['towerkeys',.03],['wardencloak',.02]]},
 towerjackdaw:{n:'Tower Jackdaw With a Pension',tp:'swift',act:'steal',lv:340,s:'towerjackdaw',hp:660,dm:[28,60],arm:8,acc:96,eva:84,sp:2.4,xp:54,c:[32,54],d:[['stairsocks',.03],['towerkeys',.02]]},
 arrowslit:{n:'Draught Through the Arrow Slit',el:['cold',.4],act:'stun',lv:340,s:'arrowslit',hp:860,dm:[32,70],arm:10,acc:96,eva:60,sp:2.8,xp:68,c:[42,68],d:[['wardencloak',.04],['stairsocks',.02]]},
 listedhearth:{n:'The Listed Fireplace Nobody May Light',el:['fire',.6],ap:0.15,tp:'armoured',act:'ticket',lv:340,s:'listedhearth',hp:3700,dm:[42,96],arm:16,acc:108,eva:70,sp:3,xp:300,c:[360,500],d:[['towerkeys',.5],['wardencloak',.5]]},
 /* Holiday Let Syndicate ground, the Turnover Laundry: a vaulted cellar that washes the sheets of four hundred holiday lets between eleven and three */
 robovac:{n:'Robot Vacuum on Its Third Lap',tp:'swift',lv:340,s:'robovac',hp:660,dm:[28,60],arm:8,acc:96,eva:84,sp:2.4,xp:54,c:[32,54],d:[['pushbar',.03],['laundrytabard',.02]]},
 tumbledryer:{n:'Tumble Dryer With No Patience',tp:'armoured',lv:340,s:'tumbledryer',hp:700,dm:[30,66],arm:10,acc:94,eva:72,sp:2.4,xp:54,c:[32,54],d:[['lintfilter',.03],['pushbar',.02]]},
 mangle:{n:'Steam Mangle With a Short Fuse',el:['light',.4],act:'stun',lv:340,s:'mangle',hp:860,dm:[32,70],arm:10,acc:96,eva:60,sp:2.8,xp:68,c:[42,68],d:[['laundrytabard',.04],['lintfilter',.02]]},
 minibar:{n:'The Minibar That Charges You Anyway',el:['cold',.6],ap:0.15,tp:'slippery',act:'steal',lv:340,s:'minibar',hp:3700,dm:[42,96],arm:16,acc:108,eva:70,sp:3,xp:300,c:[360,500],d:[['pushbar',.5],['laundrytabard',.5]]},
 /* R2 part 8 (21.12.2026): the third grounds against the beaten faction (360-400), the same shapes as the Dockers' Social Club and the Cloud.
    Old Town Heritage Society ground, the Masons' Lodge: the workshop that has been restoring the cathedral since 1280 and will never finish */
 scaffold:{n:'Scaffolding Up Since 1987',tp:'armoured',lv:380,s:'scaffold',hp:770,dm:[33,72],arm:11,acc:98,eva:74,sp:2.4,xp:58,c:[34,58],d:[['chisel',.03],['lodgeapron',.02]]},
 donationbox:{n:'Donation Box With a Hungry Slot',tp:'swift',act:'steal',lv:380,s:'donationbox',hp:730,dm:[31,66],arm:9,acc:98,eva:86,sp:2.4,xp:58,c:[34,58],d:[['scaffboots',.03],['chisel',.02]]},
 stainedglass:{n:'Stained Glass Saint Under Repair',el:['light',.4],act:'stun',lv:380,s:'stainedglass',hp:950,dm:[35,77],arm:11,acc:98,eva:62,sp:2.8,xp:72,c:[44,72],d:[['lodgeapron',.04],['scaffboots',.02],['scaffpole2h',.015]]},
 restoplan:{n:'The Thirty-Year Restoration Plan',el:['cold',.6],ap:0.15,tp:'armoured',act:'ticket',lv:380,s:'restoplan',hp:4100,dm:[46,106],arm:17,acc:110,eva:72,sp:3,xp:330,c:[380,530],d:[['chisel',.5],['lodgeapron',.5],['scaffpole2h',.3]]},
 /* Holiday Let Syndicate ground, the Booking Office: a converted chapel full of screens where four hundred listings are priced, booked and reviewed by machines */
 calendarsync:{n:'Calendar Sync That Double-Books',tp:'brute',lv:380,s:'calendarsync',hp:770,dm:[33,72],arm:11,acc:96,eva:74,sp:2.4,xp:58,c:[34,58],d:[['kioskscreen',.03],['keyreel',.02]]},
 autoreply:{n:'Auto-Reply Thanking You for Your Stay',tp:'swift',act:'steal',lv:380,s:'autoreply',hp:730,dm:[31,66],arm:9,acc:98,eva:86,sp:2.4,xp:58,c:[34,58],d:[['keyreel',.03],['cohostfleece',.02]]},
 saunapod:{n:'Sauna Pod From the Listing Photos',el:['fire',.4],act:'stun',lv:380,s:'saunapod',hp:950,dm:[35,77],arm:11,acc:98,eva:62,sp:2.8,xp:72,c:[44,72],d:[['cohostfleece',.04],['kioskscreen',.02],['bagtrolley2h',.015]]},
 feecalc:{n:'The Cleaning Fee Calculator',el:['light',.6],ap:0.15,tp:'slippery',act:'steal',lv:380,s:'feecalc',hp:4100,dm:[46,106],arm:17,acc:110,eva:72,sp:3,xp:330,c:[380,530],d:[['keyreel',.5],['cohostfleece',.5],['bagtrolley2h',.3]]},
 /* R2 part 9 (21.12.2026): the fourth grounds against the beaten faction (400-440), the same shapes as Union Hall, Branch 7 and the Dark Store.
    Old Town Heritage Society ground, the Founder's Crypt: the vault under the cathedral where the town's founder lies in stone and the Society keeps its oldest things */
 tomblid:{n:'Tomb Lid That Shifts in Its Sleep',tp:'armoured',lv:420,s:'tomblid',hp:850,dm:[36,79],arm:12,acc:102,eva:76,sp:2.4,xp:62,c:[36,62],d:[['vergerstaff',.03],['vergercassock',.02]]},
 cryptbat:{n:'Crypt Bat With a Season Ticket',tp:'swift',lv:420,s:'cryptbat',hp:800,dm:[34,73],arm:10,acc:102,eva:90,sp:2.4,xp:62,c:[36,62],d:[['cryptslippers',.03],['vergerstaff',.02]]},
 candlerack:{n:'Votive Candle Rack Burning Since Lent',el:['fire',.4],act:'stun',lv:420,s:'candlerack',hp:1040,dm:[38,85],arm:12,acc:102,eva:64,sp:2.8,xp:78,c:[48,78],d:[['vergercassock',.04],['cryptslippers',.02],['cryptbar2h',.015]]},
 reliquary:{n:'The Reliquary That Hands Out Fines',el:['light',.6],ap:0.15,tp:'armoured',act:'ticket',lv:420,s:'reliquary',hp:4500,dm:[50,116],arm:18,acc:114,eva:74,sp:3,xp:360,c:[400,560],d:[['vergerstaff',.5],['vergercassock',.5],['cryptbar2h',.3]]},
 /* Holiday Let Syndicate ground, Listing HQ: the attic of a merchant's house where the Syndicate's start-up office runs four hundred listings from one rack */
 standdesk:{n:'Standing Desk That Will Not Sit Down',tp:'brute',lv:420,s:'standdesk',hp:850,dm:[36,79],arm:12,acc:100,eva:76,sp:2.4,xp:62,c:[36,62],d:[['monitorarm',.03],['deskcrank',.02]]},
 smartspeaker:{n:'Smart Speaker Listening for Bookings',tp:'swift',act:'steal',lv:420,s:'smartspeaker',hp:800,dm:[34,73],arm:10,acc:102,eva:90,sp:2.4,xp:62,c:[36,62],d:[['deskcrank',.03],['growthhoodie',.02]]},
 serverfan:{n:'Server Fan Blowing Since Easter',el:['cold',.4],act:'stun',lv:420,s:'serverfan',hp:1040,dm:[38,85],arm:12,acc:102,eva:64,sp:2.8,xp:78,c:[48,78],d:[['growthhoodie',.04],['monitorarm',.02],['whiteboard2h',.015]]},
 ratingengine:{n:'The Five-Star Rating Engine',el:['light',.6],ap:0.15,tp:'slippery',act:'steal',lv:420,s:'ratingengine',hp:4500,dm:[50,116],arm:18,acc:114,eva:74,sp:3,xp:360,c:[400,560],d:[['deskcrank',.5],['growthhoodie',.5],['whiteboard2h',.3]]},
 /* V3 Hafenost (F1/R1 part 2, 18.12.2026): the two factions' first areas (250-270). Values from FOE_CURVE (AREA_LV), lv/hp/dm only the shape.
    Night Shift Union, Canteen Yard behind Hall A: the canteen's own furniture has joined the union */
 clockin:{n:'Clocking-In Machine That Has Seen Things',lv:260,s:'clockin',hp:600,dm:[26,56],arm:8,acc:96,eva:84,sp:2.4,xp:50,c:[30,50],d:[['lockerkey',.03],['unionfleece',.02]]},
 locker:{n:'Locker With Seniority',tp:'armoured',lv:260,s:'locker',hp:640,dm:[26,58],arm:10,acc:94,eva:70,sp:2.4,xp:50,c:[30,50],d:[['canteentray',.03],['lockerkey',.02]]},
 urn:{n:'Canteen Tea Urn',el:['fire',.4],tp:'brute',lv:260,s:'urn',hp:780,dm:[30,66],arm:10,acc:96,eva:60,sp:2.8,xp:64,c:[40,64],d:[['unionfleece',.04],['canteentray',.02],['soupaddle',.015]]},
 pie:{n:'The Canteen Pie Nobody Ordered',el:['fire',.6],ap:0.15,tp:'armoured',act:'pack',lv:260,s:'pie',hp:3400,dm:[40,90],arm:16,acc:108,eva:70,sp:3,xp:280,c:[340,480],d:[['unionfleece',.5],['lockerkey',.5],['soupaddle',.3]]},
 /* Logistics Management, the car park in front of the glass office: the office equipment works harder than anyone */
 poster:{n:'Motivational Poster',tp:'slippery',lv:260,s:'poster',hp:600,dm:[26,56],arm:8,acc:96,eva:84,sp:2.4,xp:50,c:[30,50],d:[['callheadset',.03],['loafers',.02]]},
 drone:{n:'Delivery Drone Looking for a Signature',tp:'swift',lv:260,s:'drone',hp:600,dm:[26,56],arm:8,acc:96,eva:84,sp:2.4,xp:50,c:[30,50],d:[['loafers',.03],['laserptr',.02]]},
 checkout:{n:'Self-Checkout Uprising',el:['light',.4],act:'stun',lv:260,s:'checkout',hp:780,dm:[30,66],arm:10,acc:96,eva:60,sp:2.8,xp:64,c:[40,64],d:[['laserptr',.04],['callheadset',.02],['flipchart',.015]]},
 report:{n:'The Quarterly Report',el:['cold',.6],ap:0.15,tp:'slippery',act:'steal',lv:260,s:'report',hp:3400,dm:[40,90],arm:16,acc:108,eva:70,sp:3,xp:280,c:[340,480],d:[['callheadset',.5],['laserptr',.5],['flipchart',.3]]},
 /* V3 Hafenost (R1 part 2b, 18.12.2026): each faction's second area (270-290), the last ones before the first minibosses. Values from FOE_CURVE (AREA_LV).
    Night Shift Union, the picket line at the Hall A loading bays: even the flasks are on a go-slow */
 flask:{n:'Thermos Flask on a Go-Slow',tp:'armoured',lv:280,s:'flask',hp:640,dm:[26,58],arm:10,acc:94,eva:70,sp:2.4,xp:50,c:[30,50],d:[['strikebeanie',.03],['unionworkwear',.02]]},
 picketsign:{n:'Picket Sign That Chants Back',tp:'brute',lv:280,s:'picketsign',hp:620,dm:[28,60],arm:8,acc:96,eva:76,sp:2.4,xp:50,c:[30,50],d:[['picketpole',.03],['strikebeanie',.02]]},
 brazier:{n:'Brazier Barrel Keeping the Picket Warm',el:['fire',.4],tp:'brute',lv:280,s:'brazier',hp:780,dm:[30,66],arm:10,acc:96,eva:60,sp:2.8,xp:64,c:[40,64],d:[['unionworkwear',.04],['picketpole',.02]]},
 rulebook:{n:'The Rulebook of 1974',el:['cold',.6],ap:0.15,tp:'armoured',act:'ticket',lv:280,s:'rulebook',hp:3400,dm:[40,90],arm:16,acc:108,eva:70,sp:3,xp:280,c:[340,480],d:[['strikebeanie',.5],['picketpole',.5]]},
 /* Logistics Management, the automated cold store: nobody works here any more, and everything is behind target */
 scanback:{n:'Barcode That Scans You Back',tp:'swift',lv:280,s:'scanback',hp:600,dm:[26,56],arm:8,acc:96,eva:84,sp:2.4,xp:50,c:[30,50],d:[['handterminal',.03],['brandedgilet',.02]]},
 picker:{n:'Picking Robot With Targets',tp:'swift armoured',lv:280,s:'picker',hp:640,dm:[26,58],arm:10,acc:94,eva:74,sp:2.4,xp:50,c:[30,50],d:[['premiumlanyard',.03],['handterminal',.02]]},
 conveyor:{n:'Conveyor Belt on the Fast Track',el:['light',.4],act:'stun',lv:280,s:'conveyor',hp:780,dm:[30,66],arm:10,acc:96,eva:60,sp:2.8,xp:64,c:[40,64],d:[['brandedgilet',.04],['premiumlanyard',.02]]},
 orgchart:{n:'The New Org Chart',el:['cold',.6],ap:0.15,tp:'slippery',act:'steal',lv:280,s:'orgchart',hp:3400,dm:[40,90],arm:16,acc:108,eva:70,sp:3,xp:280,c:[340,480],d:[['handterminal',.5],['brandedgilet',.5]]},
 /* F1 part 2 (18.12.2026): the first minibosses of Hafenost (~290). Beat one and you join the OTHER faction for this journey.
    Values come from FOE_CURVE at BOSS_LV like every boss (06-areas.ts); the numbers here are only placeholders */
 brunhilde:{n:'Shop Steward Brunhilde',s:'brunhilde',boss:1,mech:{tea:{every:20,heal:.05}},ap:0.15,lv:1,hp:7000,regen:.001,dm:[34,62],arm:16,acc:140,eva:110,sp:2.6,xp:4000,c:[700,1000],d:[['strikebeanie',1],['picketpole',1]]},
 kevin:{n:'Synergy Coach Kevin',s:'kevin',boss:1,mech:{kpi:{every:12,hits:3,mul:.4}},ap:0.1,lv:1,hp:6000,regen:.001,dm:[28,54],arm:12,acc:150,eva:140,sp:2.2,xp:4000,c:[700,1000],d:[['handterminal',1],['brandedgilet',1]]},
 /* R2 Stadtalt part 4 (21.12.2026): the first minibosses of Stadtalt (~290), shaped like Brunhilde and Kevin. Beat one and you join the OTHER faction.
    Chairwoman Adelheid has herself listed now and then (a preservation order restores her), Superhost Jonas charges cleaning fees in bursts.
    Values from FOE_CURVE at BOSS_LV like every boss; the numbers here are only placeholders. They drop their area's own gear */
 adelheid:{n:'Chairwoman Adelheid',s:'adelheid',boss:1,mech:{tea:{every:20,heal:.05,t:'Preservation order',n:'listed!',d:'Every few seconds she has herself listed: a preservation order restores some of her life, whatever you are doing'}},ap:0.15,lv:1,hp:7000,regen:.001,dm:[34,62],arm:16,acc:140,eva:110,sp:2.6,xp:4000,c:[700,1000],d:[['masoncap',1],['boltcutter',1]]},
 jonas:{n:'Superhost Jonas',s:'jonas',boss:1,mech:{kpi:{every:12,hits:3,mul:.4,t:'Cleaning fee',d:'Every few seconds he charges a cleaning fee: a quick volley of extras, each one rolled against your Evasion'}},ap:0.1,lv:1,hp:6000,regen:.001,dm:[28,54],arm:12,acc:150,eva:140,sp:2.2,xp:4000,c:[700,1000],d:[['cardreader',1],['artisanapron',1]]},
 /* R3 Hofamstadt part 4 (21.12.2026): the first minibosses of Hofamstadt (~290), shaped like Brunhilde and Kevin. Beat one and you join the OTHER faction.
    Head Regular Xaver gets a round on the house now and then (and life back), Loft Curator Clarissa files noise complaints in threes.
    Values from FOE_CURVE at BOSS_LV like every boss; the numbers here are only placeholders. They drop their area's own gear */
 xaver:{n:'Head Regular Xaver',s:'xaver',boss:1,mech:{tea:{every:20,heal:.05,t:'One on the house',n:'cheers!',d:'Every few seconds he gets one on the house and recovers some of his life, whatever you are doing'}},ap:0.15,lv:1,hp:7000,regen:.001,dm:[34,62],arm:16,acc:140,eva:110,sp:2.6,xp:4000,c:[700,1000],d:[['felthat',1],['shutterpole',1]]},
 clarissa:{n:'Loft Curator Clarissa',s:'clarissa',boss:1,mech:{kpi:{every:12,hits:3,mul:.4,t:'Noise complaint, in triplicate',d:'Every few seconds she files a noise complaint in triplicate: three quick hits, each one rolled against your Evasion'}},ap:0.1,lv:1,hp:6000,regen:.001,dm:[28,54],arm:12,acc:150,eva:140,sp:2.2,xp:4000,c:[700,1000],d:[['grilltongs',1],['rowingtop',1]]},
 /* R4 Berggalgen part 4 (22.12.2026): the first minibosses of Berggalgen (~290), shaped like Brunhilde and Kevin. Beat one and you join the OTHER faction.
    Floor Speaker Malte is handed solidarity soup now and then (and life back), Professor Edeltraud repeats every measurement three times.
    Values from FOE_CURVE at BOSS_LV like every boss; the numbers here are only placeholders. They drop their area's own gear */
 malte:{n:'Floor Speaker Malte',s:'malte',boss:1,mech:{tea:{every:20,heal:.05,t:'Solidarity soup',n:'seconds!',d:'Every few seconds somebody hands him a bowl of solidarity soup and he recovers some of his life, whatever you are doing'}},ap:0.15,lv:1,hp:7000,regen:.001,dm:[34,62],arm:16,acc:140,eva:110,sp:2.6,xp:4000,c:[700,1000],d:[['plenarybeanie',1],['bannerpole',1]]},
 edeltraud:{n:'Professor Edeltraud',s:'edeltraud',boss:1,mech:{kpi:{every:12,hits:3,mul:.4,t:'Repeat measurement',d:'Every few seconds she repeats the measurement to be sure: three quick hits, each one rolled against your Evasion'}},ap:0.1,lv:1,hp:6000,regen:.001,dm:[28,54],arm:12,acc:150,eva:140,sp:2.2,xp:4000,c:[700,1000],d:[['longpruners',1],['latinlabel',1]]},
 /* R5 Weinburging part 4 (22.12.2026): the first minibosses of Weinburging (~290), shaped like Brunhilde and Kevin. Beat one and you join the OTHER faction.
    Hedge Warden Roswitha declares quiet hours now and then (and gets her breath back), Sales Director Torsten wants three signatures at once.
    Values from FOE_CURVE at BOSS_LV like every boss; the numbers here are only placeholders. They drop their area's own gear */
 roswitha:{n:'Hedge Warden Roswitha',s:'roswitha',boss:1,mech:{tea:{every:20,heal:.05,t:'Quiet hours',n:'shh!',d:'Every few seconds she declares quiet hours, gets her breath back and recovers some of her life, whatever you are doing'}},ap:0.15,lv:1,hp:7000,regen:.001,dm:[34,62],arm:16,acc:140,eva:110,sp:2.6,xp:4000,c:[700,1000],d:[['binlidhat',1],['binhook',1]]},
 torsten:{n:'Sales Director Torsten',s:'torsten',boss:1,mech:{kpi:{every:12,hits:3,mul:.4,t:'Sign here, here and here',d:'Every few seconds he wants three signatures at once: three quick hits, each one rolled against your Evasion'}},ap:0.1,lv:1,hp:6000,regen:.001,dm:[28,54],arm:12,acc:150,eva:140,sp:2.2,xp:4000,c:[700,1000],d:[['laserlevel',1],['onefloorpass',1]]},
 /* F1 part 4 (18.12.2026): the second minibosses of Hafenost (~360), at the end of the second area on the beaten faction's ground.
    The Pallet Jack Twins guard the union's ship (for heroes who joined management), the Route Optimiser 3000 runs management's van depot
    (for heroes who joined the union). Values from FOE_CURVE at BOSS_LV like every boss; the numbers here are only placeholders */
 twins:{n:'The Pallet Jack Twins',s:'twins',boss:1,mech:{twins:{at:.5,sp:.8}},ap:0.15,lv:1,hp:9000,regen:.001,dm:[40,74],arm:18,acc:160,eva:120,sp:2.6,xp:6000,c:[900,1300],d:[['mooringline',1],['deckboots',1]]},
 optimiser:{n:'Route Optimiser 3000',s:'optimiser',boss:1,mech:{route:{every:15,mul:1.2,el:'light',share:.6}},ap:0.1,lv:1,hp:8000,regen:.001,dm:[34,66],arm:14,acc:170,eva:150,sp:2.3,xp:6000,c:[900,1300],d:[['trolleyhandle',1],['telematics',1]]},
 /* R2 Stadtalt part 7 (21.12.2026): the second minibosses of Stadtalt (~360), at the end of the second area on the beaten faction's ground, shaped like
    the Route Optimiser 3000 and the Pallet Jack Twins. The Listed Building Inspector guards the Heritage Society's Patrician Tower (for Syndicate co-hosts):
    every few seconds a building freeze lands on you that cannot be dodged. The Cleaning Crew runs the Syndicate's Turnover Laundry (for Society members):
    when the day crew is worn down, the night crew clocks in and works faster. Values from FOE_CURVE at BOSS_LV like every boss; numbers here are placeholders */
 inspector:{n:'The Listed Building Inspector',s:'inspector',boss:1,mech:{route:{every:15,mul:1.2,el:'cold',share:.6,t:'Building freeze',hit:'a preservation order freezes you in place for',
  d:'Every few seconds a building freeze is served on you: it cannot be dodged and most of it is cold (skips Armour and Block, your cold resistance cuts it)'}},ap:0.1,lv:1,hp:8000,regen:.001,dm:[34,66],arm:14,acc:170,eva:150,sp:2.3,xp:6000,c:[900,1300],d:[['towerkeys',1],['wardencloak',1]]},
 cleaningcrew:{n:'The Cleaning Crew',s:'cleaningcrew',boss:1,mech:{twins:{at:.5,sp:.8,t:'The night crew clocks in!',n:'The day crew runs out of puff and hands over the trolley. The night crew clocks in and works faster.',over:'The night crew has read the sign and come in anyway: they speed up',
  d:'When the day crew is worn down to half, the night crew clocks in: from then on they attack a quarter faster'}},ap:0.15,lv:1,hp:9000,regen:.001,dm:[40,74],arm:18,acc:160,eva:120,sp:2.6,xp:6000,c:[900,1300],d:[['pushbar',1],['laundrytabard',1]]},
 /* R3 Hofamstadt part 7 (22.12.2026): the second minibosses of Hofamstadt (~360), at the end of the second area on the beaten faction's ground, shaped like
    the Pallet Jack Twins and the Route Optimiser 3000. The Last-Orders Bell hangs in the Pub Regulars' Old Brewery (for Riverside Lofts neighbours): at half
    life it rings last orders and hurries up. The Noise Complaint has the Riverside Lofts' Quiet Lounge to itself (for Pub Regulars): every few seconds it is
    read out through a loudhailer and cannot be dodged. Values from FOE_CURVE at BOSS_LV like every boss; numbers here are placeholders */
 lastbell:{n:'The Last-Orders Bell',s:'lastbell',boss:1,mech:{twins:{at:.5,sp:.8,t:'Last orders!',n:'The bell rings last orders. Everything in the cellar drinks up at once, and the bell starts swinging faster.',
  over:'The bell has waited long enough: it swings faster',d:'At half its life the bell rings last orders: from then on it swings a quarter faster'}},ap:0.15,lv:1,hp:9000,regen:.001,dm:[40,74],arm:18,acc:160,eva:120,sp:2.6,xp:6000,c:[900,1300],d:[['bungmallet',1],['brewapron',1]]},
 noiseletter:{n:'The Noise Complaint',s:'noiseletter',boss:1,mech:{route:{every:15,mul:1.2,el:'light',share:.6,t:'Read out loud',hit:'the complaint goes through the loudhailer and through you for',
  d:'Every few seconds the complaint is read out through a loudhailer: it cannot be dodged and most of it is lightning (skips Armour and Block, your lightning resistance cuts it)'}},ap:0.1,lv:1,hp:8000,regen:.001,dm:[34,66],arm:14,acc:170,eva:150,sp:2.3,xp:6000,c:[900,1300],d:[['quietsign',1],['yogamat',1]]},
 /* R4 Berggalgen part 7 (22.12.2026): the second minibosses of Berggalgen (~360), at the end of the second area on the beaten faction's ground, shaped like
    the Pallet Jack Twins and the Route Optimiser 3000. The Washing-Up Rota hangs in the Student Collective's canteen (for the Lab Administration): at half
    life it starts again from the top, with your name in every line, and hurries up. Reviewer Number Two comes to the Lab Administration's Excellence Pit
    (for the Student Collective): every few seconds you get a scathing remark that cannot be dodged. Values from FOE_CURVE at BOSS_LV like every boss; numbers here are placeholders */
 dishrota:{n:'The Washing-Up Rota',s:'dishrota',boss:1,mech:{twins:{at:.5,sp:.8,t:'Your turn!',n:'The rota gets to the bottom of the list and starts again from the top. Now every line has your name in it, and it scrubs faster.',
  over:'The rota has run out of excuses to accept: it scrubs faster',d:'At half its life the rota starts again from the top, with your name in every line: from then on it attacks a quarter faster'}},ap:0.15,lv:1,hp:9000,regen:.001,dm:[40,74],arm:18,acc:160,eva:120,sp:2.6,xp:6000,c:[900,1300],d:[['bigwhisk',1],['lateapron',1]]},
 reviewer2:{n:'Reviewer Number Two',s:'reviewer2',boss:1,mech:{route:{every:15,mul:1.2,el:'fire',share:.6,t:'Major revisions',hit:'a scathing remark in red pen burns through you for',
  d:'Every few seconds you get a scathing remark in red pen: it cannot be dodged and most of it is fire (skips Armour and Block, your fire resistance cuts it)'}},ap:0.1,lv:1,hp:8000,regen:.001,dm:[34,66],arm:14,acc:170,eva:150,sp:2.3,xp:6000,c:[900,1300],d:[['rangepole',1],['sitevest',1]]},
 /* R5 Weinburging part 7 (22.12.2026): the second minibosses of Weinburging (~360), at the end of the second area on the beaten faction's ground, shaped like
    the Pallet Jack Twins and the Route Optimiser 3000. The Extraordinary General Meeting sits in the Residents' Association's Community Room (for the Show Home
    Developers): at half life it calls "any other business", everybody speaks at once and it hurries up. The Thirty-Five-Year Repayment Plan runs out of the
    printer in the Show Home Developers' Signing Room (for the Residents' Association): every few seconds an instalment is due that cannot be dodged.
    Values from FOE_CURVE at BOSS_LV like every boss; numbers here are placeholders */
 generalmeeting:{n:'The Extraordinary General Meeting',s:'generalmeeting',boss:1,mech:{twins:{at:.5,sp:.8,t:'Any other business!',n:'The meeting reaches “any other business”. Ninety-three people have something to say about you, and now they all say it at once.',
  over:'The speakers’ list has been closed, but nobody sticks to it: the meeting hits faster',d:'At half its life the meeting gets to “any other business” and everybody speaks at once: from then on it attacks a quarter faster'}},ap:0.15,lv:1,hp:9000,regen:.001,dm:[40,74],arm:18,acc:160,eva:120,sp:2.6,xp:6000,c:[900,1300],d:[['cakeslice',1],['tablecape',1]]},
 repaymentplan:{n:'The Thirty-Five-Year Repayment Plan',s:'repaymentplan',boss:1,mech:{route:{every:15,mul:1.2,el:'cold',share:.6,t:'Instalment due',hit:'this month’s instalment goes straight off your life, ice-cold, for',
  d:'Every few seconds an instalment is due: it cannot be dodged and most of it is cold (skips Armour and Block, your cold resistance cuts it)'}},ap:0.1,lv:1,hp:8000,regen:.001,dm:[34,66],arm:14,acc:170,eva:150,sp:2.3,xp:6000,c:[900,1300],d:[['annexseven',1],['tagblazer',1]]},
 /* R5 Weinburging part 10 (22.12.2026): the end bosses of Weinburging (~440), at the end of the fourth area on the beaten faction's ground, shaped like
    Strike Captain Horst and Shift Supervisor Unit 9. Beating yours cleans up the district (REGIONS.weinburging.boss). The House Rules, Fourteenth Edition lies
    under the Residents' Association's Keep-Off Green (for the Show Home Developers): every new paragraph makes it hit harder. The Crane That Wants One More
    Floor stands over the Show Home Developers' Last Field (for the Residents' Association): now and then its load swings in front of the floodlight.
    Values from FOE_CURVE at BOSS_LV like every boss, x END_BOSS_X (END_BOSS); numbers here are placeholders */
 houserules:{n:'The House Rules, Fourteenth Edition',s:'houserules',boss:1,mech:{rally:{every:20,inc:.1,max:8,t:'A new paragraph comes into force',n:'paragraph',
  d:'Every few seconds a new paragraph comes into force: each time its hits get harder, up to eight times. The longer the fight, the more of it is forbidden'}},ap:0.15,lv:1,hp:10000,regen:.001,dm:[44,80],arm:20,acc:170,eva:120,sp:2.8,xp:8000,c:[1200,1600],d:[['foldingrule',1],['creasetrousers',1]]},
 onemorefloor:{n:'The Crane That Wants One More Floor',s:'onemorefloor',boss:1,mech:{dark:{every:20,dur:8,acc:.5,sp:.75,on:'It swings a whole storey in front of the floodlight! You are standing in the shadow and cannot see the hook',off:'The storey swings back, and the light is on you again',
  d:'Every few seconds it swings its load in front of the floodlight: for a while your Accuracy is halved and it hits faster'}},ap:0.12,lv:1,hp:9000,regen:.001,dm:[38,72],arm:16,acc:180,eva:160,sp:2.4,xp:8000,c:[1200,1600],d:[['cranehooklast',1],['counterweight',1]]},
 /* R2 Stadtalt part 10 (21.12.2026): the end bosses of Stadtalt (~440), at the end of the fourth area on the beaten faction's ground, shaped like
    Shift Supervisor Unit 9 and Strike Captain Horst. Beating yours cleans up the district (REGIONS.stadtalt.boss). The Town Founder's Statue stands up in
    the Heritage Society's crypt (for Syndicate co-hosts): now and then the candles go out and you can barely see him. The Algorithm runs the Syndicate's
    Listing HQ (for Society members): every few seconds demand "surges" and its hits cost more. Values from FOE_CURVE at BOSS_LV like every boss; numbers here are placeholders */
 founder:{n:'The Town Founder’s Statue',s:'founder',boss:1,mech:{dark:{every:20,dur:8,acc:.5,sp:.75,on:'The candles gutter out! In the dark the founder is only a shape',off:'Somebody at the back relights the candles',
  d:'Every few seconds the candles in the crypt go out: for a while your Accuracy is halved and the founder swings faster'}},ap:0.12,lv:1,hp:9000,regen:.001,dm:[38,72],arm:16,acc:180,eva:160,sp:2.4,xp:8000,c:[1200,1600],d:[['foundersceptre',1],['foundercrown',1]]},
 algorithm:{n:'The Algorithm',s:'algorithm',boss:1,mech:{rally:{every:20,inc:.1,max:8,t:'Surge pricing',n:'surge',
  d:'Every few seconds demand “surges”: each time its hits get harder, up to eight times. The longer the fight, the more it costs'}},ap:0.15,lv:1,hp:10000,regen:.001,dm:[44,80],arm:20,acc:170,eva:120,sp:2.8,xp:8000,c:[1200,1600],d:[['pricingstylus',1],['greenlight',1]]},
 /* R4 Berggalgen part 10 (22.12.2026): the end bosses of Berggalgen (~440), at the end of the fourth area on the beaten faction's ground, shaped like
    Strike Captain Horst and Shift Supervisor Unit 9. Beating yours cleans up the district (REGIONS.berggalgen.boss). The Shared Fridge speaks to item one in
    the Student Collective's Endless Plenary (for the Lab Administration): shelf by shelf it gets angrier. The Grant That Applied for Itself sits behind the
    locked door of the Grants Office (for the Student Collective): now and then it switches to small print. Values from FOE_CURVE at BOSS_LV like every boss */
 sharedfridge:{n:'The Shared Fridge',s:'sharedfridge',boss:1,mech:{rally:{every:20,inc:.1,max:8,t:'Another shelf asks to speak',n:'shelf',
  d:'Every few seconds another shelf joins the speech: each time its hits get harder, up to eight times. The longer the fight, the more it has to say'}},ap:0.15,lv:1,hp:10000,regen:.001,dm:[44,80],arm:20,acc:170,eva:120,sp:2.8,xp:8000,c:[1200,1600],d:[['padlockchain',1],['skitrousers',1]]},
 selfgrant:{n:'The Grant That Applied for Itself',s:'selfgrant',boss:1,mech:{dark:{every:20,dur:8,acc:.5,sp:.75,on:'It switches to small print! You can barely read where the next hit is coming from',off:'The small print ends, with a signature that looks like yours',
  d:'Every few seconds the application switches to small print: for a while your Accuracy is halved and it hits faster'}},ap:0.12,lv:1,hp:9000,regen:.001,dm:[38,72],arm:16,acc:180,eva:160,sp:2.4,xp:8000,c:[1200,1600],d:[['carriagelever',1],['approvalstamp',1]]},
 /* R3 Hofamstadt part 10 (22.12.2026): the end bosses of Hofamstadt (~440), at the end of the fourth area on the beaten faction's ground, shaped like
    Strike Captain Horst and Shift Supervisor Unit 9. Beating yours cleans up the district (REGIONS.hofamstadt.boss). The High-Water Mark stands up in the
    Pub Regulars' Pump House (for Riverside Lofts neighbours): the water keeps rising and its hits get harder. The Show Home of the Future is the Riverside
    Lofts' Penthouse itself (for Pub Regulars): now and then it dims the lights. Values from FOE_CURVE at BOSS_LV like every boss; numbers here are placeholders */
 highwater:{n:'The High-Water Mark',s:'highwater',boss:1,mech:{rally:{every:20,inc:.1,max:8,t:'The water rises one brick',n:'water',
  d:'Every few seconds the water rises another brick: each time its hits get harder, up to eight times. The longer the fight, the deeper you stand in it'}},ap:0.15,lv:1,hp:10000,regen:.001,dm:[44,80],arm:20,acc:170,eva:120,sp:2.8,xp:8000,c:[1200,1600],d:[['brassline',1],['floodwaders',1]]},
 showhome:{n:'The Show Home of the Future',s:'showhome',boss:1,mech:{dark:{every:20,dur:8,acc:.5,sp:.75,on:'The flat dims the lights to “intimate”! You can barely tell which wall is hitting you',off:'The lights come back on, with a short apology',
  d:'Every few seconds the flat dims its lights: for a while your Accuracy is halved and it hits faster'}},ap:0.12,lv:1,hp:9000,regen:.001,dm:[38,72],arm:16,acc:180,eva:160,sp:2.4,xp:8000,c:[1200,1600],d:[['masterswitch',1],['sparekey',1]]},
 /* F1 part 5 (18.12.2026): the end bosses of Hafenost (~440), at the end of the fourth area on the beaten faction's ground. Beating yours cleans up
    the region (REGIONS.hafenost.boss). Strike Captain Horst holds the union hall (for heroes who joined management), Shift Supervisor Unit 9 runs
    management's dark store (for heroes who joined the union). Values from FOE_CURVE at BOSS_LV like every boss; the numbers here are only placeholders */
 horst:{n:'Strike Captain Horst',s:'horst',boss:1,mech:{rally:{every:20,inc:.1,max:8}},ap:0.15,lv:1,hp:10000,regen:.001,dm:[44,80],arm:20,acc:170,eva:120,sp:2.8,xp:8000,c:[1200,1600],d:[['placardpole',1],['strikecap',1]]},
 unit9:{n:'Shift Supervisor Unit 9',s:'unit9',boss:1,mech:{dark:{every:20,dur:8,acc:.5,sp:.75}},ap:0.12,lv:1,hp:9000,regen:.001,dm:[38,72],arm:16,acc:180,eva:160,sp:2.4,xp:8000,c:[1200,1600],d:[['laserpointer',1],['statuslight',1]]},
 /* V3 Hafenost (R1 part 3, 18.12.2026): after the first miniboss only the beaten faction's ground is left (290-320). Values from FOE_CURVE (AREA_LV).
    Berth 4 Night Quay, the union's quay: management sent you to make it "lights-out", the quay has other ideas */
 cranehook:{n:'Crane Hook With Opinions',tp:'brute',lv:305,s:'cranehook',hp:640,dm:[28,62],arm:10,acc:96,eva:72,sp:2.4,xp:50,c:[30,50],d:[['boathook',.03],['quayparka',.02]]},
 lashing:{n:'Lashing Strap on Overtime',tp:'swift',lv:305,s:'lashing',hp:600,dm:[26,56],arm:8,acc:96,eva:84,sp:2.4,xp:50,c:[30,50],d:[['quaywellies',.03],['boathook',.02]]},
 foghorn:{n:'Foghorn That Calls a Meeting',el:['light',.4],act:'stun',lv:305,s:'foghorn',hp:780,dm:[30,66],arm:10,acc:96,eva:60,sp:2.8,xp:64,c:[40,64],d:[['quayparka',.04],['quaywellies',.02],['sweepoar',.015]]},
 minutes:{n:'The Minutes of the Last Meeting',el:['fire',.6],ap:0.15,tp:'armoured',act:'ticket',lv:305,s:'minutes',hp:3400,dm:[40,90],arm:16,acc:108,eva:70,sp:3,xp:280,c:[340,480],d:[['boathook',.5],['quayparka',.5],['sweepoar',.3]]},
 /* Hall B Sorting Centre, management's pride: the union sent you in, the machines are measuring how long it takes you */
 sorterarm:{n:'Sorting Arm That Never Blinks',tp:'swift armoured',lv:305,s:'sorterarm',hp:640,dm:[26,58],arm:10,acc:94,eva:74,sp:2.4,xp:50,c:[30,50],d:[['ringscanner',.03],['tapegunw',.02]]},
 tapegun:{n:'Tape Gun on Commission',tp:'swift',lv:305,s:'tapegun',hp:600,dm:[26,56],arm:8,acc:96,eva:84,sp:2.4,xp:50,c:[30,50],d:[['tapegunw',.03],['sorttabard',.02]]},
 shrinkwrap:{n:'Shrink-Wrap Tunnel Running Hot',el:['fire',.4],act:'stun',lv:305,s:'shrinkwrap',hp:780,dm:[30,66],arm:10,acc:96,eva:60,sp:2.8,xp:64,c:[40,64],d:[['sorttabard',.04],['ringscanner',.02],['wrappole',.015]]},
 dashboard:{n:'The Live Performance Dashboard',el:['light',.6],ap:0.15,tp:'slippery',act:'steal',lv:305,s:'dashboard',hp:3400,dm:[40,90],arm:16,acc:108,eva:70,sp:3,xp:280,c:[340,480],d:[['tapegunw',.5],['sorttabard',.5],['wrappole',.3]]},
 /* V3 Hafenost (R1 part 4, 18.12.2026): the second area on the beaten faction's ground (320-360), on the way to its second miniboss. Values from FOE_CURVE (AREA_LV).
    MV Next Day Delivery, the union's ship: the dockers will not unload it until the dispute is settled, management sends you aboard */
 boxstack:{n:'Container Stack With a Grudge',tp:'brute',lv:340,s:'boxstack',hp:700,dm:[30,66],arm:10,acc:96,eva:72,sp:2.4,xp:54,c:[32,54],d:[['mooringline',.03],['ribjumper',.02]]},
 gullsteward:{n:'Seagull Shop Steward',tp:'swift',act:'steal',lv:340,s:'gullsteward',hp:660,dm:[28,60],arm:8,acc:96,eva:84,sp:2.4,xp:54,c:[32,54],d:[['deckboots',.03],['mooringline',.02]]},
 reefer:{n:'Reefer Unit on a Work-to-Rule',el:['cold',.4],act:'stun',lv:340,s:'reefer',hp:860,dm:[32,70],arm:10,acc:96,eva:60,sp:2.8,xp:68,c:[42,68],d:[['ribjumper',.04],['deckboots',.02]]},
 galley:{n:'The Galley Stove With Seniority',el:['fire',.6],ap:0.15,tp:'armoured',act:'ticket',lv:340,s:'galley',hp:3700,dm:[42,96],arm:16,acc:108,eva:70,sp:3,xp:300,c:[360,500],d:[['mooringline',.5],['ribjumper',.5]]},
 /* Last-Mile Van Depot, management's delivery yard: the union sent you to slow the vans down to the speed of the people driving them */
 dvan:{n:'Delivery Van With a Tight Schedule',tp:'swift',lv:340,s:'dvan',hp:660,dm:[28,60],arm:8,acc:96,eva:84,sp:2.4,xp:54,c:[32,54],d:[['trolleyhandle',.03],['raincape',.02]]},
 cargobike:{n:'Cargo Bike on Probation',tp:'armoured',lv:340,s:'cargobike',hp:700,dm:[30,66],arm:10,acc:94,eva:72,sp:2.4,xp:54,c:[32,54],d:[['telematics',.03],['trolleyhandle',.02]]},
 charger:{n:'Fast Charger at Full Power',el:['light',.4],act:'stun',lv:340,s:'charger',hp:860,dm:[32,70],arm:10,acc:96,eva:60,sp:2.8,xp:68,c:[42,68],d:[['raincape',.04],['telematics',.02]]},
 fridgelorry:{n:'The Refrigerated Lorry That Rates You',el:['cold',.6],ap:0.15,tp:'slippery',act:'steal',lv:340,s:'fridgelorry',hp:3700,dm:[42,96],arm:16,acc:108,eva:70,sp:3,xp:300,c:[360,500],d:[['trolleyhandle',.5],['raincape',.5]]},
 /* V3 Hafenost (R1 part 5, 18.12.2026): the third area on the beaten faction's ground (360-400), behind its second miniboss. Values from FOE_CURVE (AREA_LV).
    The Dockers' Social Club, the union's heart: management sends you in to "repurpose the space", the members are mid-raffle */
 skittles:{n:'Skittle Pins in Formation',tp:'armoured',lv:380,s:'skittles',hp:770,dm:[33,72],arm:11,acc:98,eva:74,sp:2.4,xp:58,c:[34,58],d:[['skittleclub',.03],['clubcardigan',.02]]},
 bingo:{n:'Bingo Caller on a Roll',tp:'swift',act:'steal',lv:380,s:'bingo',hp:730,dm:[31,66],arm:9,acc:98,eva:86,sp:2.4,xp:58,c:[34,58],d:[['bowlshoes',.03],['skittleclub',.02]]},
 jukebox:{n:'Jukebox Stuck on a Protest Song',el:['light',.4],act:'stun',lv:380,s:'jukebox',hp:950,dm:[35,77],arm:11,acc:98,eva:62,sp:2.8,xp:72,c:[44,72],d:[['clubcardigan',.04],['bowlshoes',.02],['bumperrail',.015]]},
 tombola:{n:'The Meat Raffle Tombola',el:['cold',.6],ap:0.15,tp:'armoured',act:'ticket',lv:380,s:'tombola',hp:4100,dm:[46,106],arm:17,acc:110,eva:72,sp:3,xp:330,c:[380,530],d:[['skittleclub',.5],['clubcardigan',.5],['bumperrail',.3]]},
 /* The Cloud, management's server room under the glass office: the union sends you down to find the plug the Route Optimiser was running on */
 serverrack:{n:'Server Rack Running Hot',el:['fire',.4],act:'stun',lv:380,s:'serverrack',hp:950,dm:[35,77],arm:11,acc:98,eva:62,sp:2.8,xp:72,c:[44,72],d:[['dcfleece',.04],['serverblade',.02],['serverrail',.015]]},
 chatbot:{n:'Help Desk Chatbot That Cannot Help',tp:'swift',act:'steal',lv:380,s:'chatbot',hp:730,dm:[31,66],arm:9,acc:98,eva:86,sp:2.4,xp:58,c:[34,58],d:[['patchwhip',.03],['dcfleece',.02]]},
 cableloom:{n:'Cable Loom With Ambitions',tp:'brute',lv:380,s:'cableloom',hp:770,dm:[33,72],arm:11,acc:96,eva:74,sp:2.4,xp:58,c:[34,58],d:[['serverblade',.03],['patchwhip',.02]]},
 aiassist:{n:'The AI Productivity Assistant',el:['light',.6],ap:0.15,tp:'slippery',act:'steal',lv:380,s:'aiassist',hp:4100,dm:[46,106],arm:17,acc:110,eva:72,sp:3,xp:330,c:[380,530],d:[['patchwhip',.5],['dcfleece',.5],['serverrail',.3]]},
 /* V3 Hafenost (R1 part 6, 18.12.2026): the fourth area on the beaten faction's ground (400-440), the last one before its end boss (~440).
    Values from FOE_CURVE (AREA_LV). Union Hall, Branch 7: the union's meeting hall, where Strike Captain Horst keeps his chair warm */
 chairstack:{n:'Stack of Folding Chairs',tp:'armoured',lv:420,s:'chairstack',hp:850,dm:[36,79],arm:12,acc:102,eva:76,sp:2.4,xp:62,c:[36,62],d:[['meetinggavel',.03],['strikejacket',.02]]},
 megaphone:{n:'Megaphone With a Mandate',tp:'swift',lv:420,s:'megaphone',hp:800,dm:[34,73],arm:10,acc:102,eva:90,sp:2.4,xp:62,c:[36,62],d:[['bandshoes',.03],['meetinggavel',.02]]},
 duplicator:{n:'Spirit Duplicator Printing Leaflets',el:['fire',.4],act:'stun',lv:420,s:'duplicator',hp:1040,dm:[38,85],arm:12,acc:102,eva:64,sp:2.8,xp:78,c:[48,78],d:[['strikejacket',.04],['bandshoes',.02]]},
 faxmachine:{n:'The Branch Secretary’s Fax Machine',el:['light',.6],ap:0.15,tp:'armoured',act:'ticket',lv:420,s:'faxmachine',hp:4500,dm:[50,116],arm:18,acc:114,eva:74,sp:3,xp:360,c:[400,560],d:[['meetinggavel',.5],['strikejacket',.5]]},
 /* The Dark Store, management's warehouse that runs with the lights off: the union sends you in to find out who is still working in there */
 gridshuttle:{n:'Grid Shuttle on a Bonus Scheme',tp:'swift',act:'steal',lv:420,s:'gridshuttle',hp:800,dm:[34,73],arm:10,acc:102,eva:90,sp:2.4,xp:62,c:[36,62],d:[['pickpole',.03],['pickersuit',.02]]},
 shelftower:{n:'Shelf Tower That Walks Itself',tp:'brute',lv:420,s:'shelftower',hp:850,dm:[36,79],arm:12,acc:100,eva:76,sp:2.4,xp:62,c:[36,62],d:[['terminal2',.03],['pickpole',.02]]},
 blastfreezer:{n:'Blast Freezer Left Open',el:['cold',.4],act:'stun',lv:420,s:'blastfreezer',hp:1040,dm:[38,85],arm:12,acc:102,eva:64,sp:2.8,xp:78,c:[48,78],d:[['pickersuit',.04],['terminal2',.02]]},
 digitaltwin:{n:'The Digital Twin of You',el:['light',.6],ap:0.15,tp:'slippery',act:'steal',lv:420,s:'digitaltwin',hp:4500,dm:[50,116],arm:18,acc:114,eva:74,sp:3,xp:360,c:[400,560],d:[['pickpole',.5],['pickersuit',.5]]},
 /* Trade grounds (berufe-entwurf step 7 part 1, 19.12.2026): The Tip, Bulky Waste, the scavenging ground (220-260). Values from FOE_CURVE (AREA_LV).
    Three foes as in the design: two commons and a rare that drops the legends on harder shifts */
 fridgemimic:{n:'Fridge Mimic',el:['cold',.4],tp:'armoured',act:'stun',lv:240,s:'fridgemimic',hp:700,dm:[28,62],arm:12,acc:96,eva:66,sp:2.6,xp:56,c:[34,56],d:[['tipcoat',.03],['tipwellies',.02]]},
 sortbot:{n:'Waste-Sorting Robot on Piecework',tp:'swift',act:'steal',lv:240,s:'sortbot',hp:620,dm:[26,56],arm:8,acc:98,eva:86,sp:2.4,xp:52,c:[30,50],d:[['grabber',.03],['tipcoat',.02]]},
 bulkysofa:{n:'The Sofa Nobody Wanted',el:['fire',.6],ap:0.15,tp:'brute',act:'pack',lv:240,s:'bulkysofa',hp:3400,dm:[40,90],arm:14,acc:106,eva:66,sp:3,xp:280,c:[340,480],d:[['grabber',.5],['tipwellies',.5]]},
 /* Trade grounds step 7 part 2 (19.12.2026): The Depths, the old well, the fishing ground (220-260). Same level band as The Tip */
 wisheel:{n:'Eel Full of Wishing Coins',el:['cold',.3],tp:'slippery',act:'steal',lv:240,s:'wisheel',hp:600,dm:[26,58],arm:8,acc:100,eva:90,sp:2.4,xp:52,c:[34,58],d:[['wellhelm',.03],['gaffhook',.02]]},
 bucketcrab:{n:'Crab Living in a Paint Bucket',tp:'armoured',act:'stun',lv:240,s:'bucketcrab',hp:720,dm:[28,60],arm:14,acc:96,eva:62,sp:2.6,xp:56,c:[32,54],d:[['dwaders',.03],['wellhelm',.02]]},
 wellkeeper:{n:'The Catfish That Keeps the Wishes',el:['cold',.6],ap:0.15,tp:'brute',act:'pack',lv:240,s:'wellkeeper',hp:3400,dm:[40,90],arm:14,acc:106,eva:66,sp:3,xp:280,c:[340,480],d:[['gaffhook',.5],['dwaders',.5]]},
 /* Trade grounds step 7 part 3 (19.12.2026): Back of House, the stockroom behind the big kitchens, the cooking ground (220-260). Same level band as The Tip */
 runcrate:{n:'Delivery Crate That Walked Off',tp:'swift',act:'steal',lv:240,s:'runcrate',hp:610,dm:[26,56],arm:8,acc:98,eva:88,sp:2.4,xp:52,c:[32,54],d:[['kpwhites',.03],['cleaver',.02]]},
 starter:{n:'Sourdough Starter That Got Out',el:['fire',.3],tp:'armoured',act:'stun',lv:240,s:'starter',hp:720,dm:[28,60],arm:14,acc:96,eva:62,sp:2.6,xp:56,c:[32,54],d:[['kclogs',.03],['kpwhites',.02]]},
 stockpot:{n:'The Stockpot Nobody Has Emptied',el:['fire',.6],ap:0.15,tp:'brute',act:'pack',lv:240,s:'stockpot',hp:3400,dm:[40,90],arm:14,acc:106,eva:66,sp:3,xp:280,c:[340,480],d:[['cleaver',.5],['kclogs',.5]]},
 /* Trade grounds step 7 part 4 (19.12.2026): The Compost Heap, the allotments' compost heap, the gardening ground (220-260). Same level band as The Tip */
 wormball:{n:'Ball of Worms That Thinks It Is One Worm',tp:'armoured',act:'stun',lv:240,s:'wormball',hp:720,dm:[28,60],arm:14,acc:96,eva:62,sp:2.6,xp:56,c:[32,54],d:[['sunhat',.03],['gfork',.02]]},
 heaprat:{n:'Rat That Ate the Prize Marrow',el:['cold',.3],tp:'swift',act:'steal',lv:240,s:'heaprat',hp:610,dm:[26,56],arm:8,acc:98,eva:88,sp:2.4,xp:52,c:[32,54],d:[['kneelers',.03],['sunhat',.02]]},
 badger:{n:'The Badger Who Chairs the Allotment Committee',el:['fire',.6],ap:0.15,tp:'brute',act:'pack',lv:240,s:'badger',hp:3400,dm:[40,90],arm:14,acc:106,eva:66,sp:3,xp:280,c:[340,480],d:[['gfork',.5],['kneelers',.5]]},
 /* Trade grounds step 7 part 5 (19.12.2026): The Vault, the back yard of a bank that closed in a hurry, the jewelcraft ground (220-260). Same level band as The Tip */
 nguard:{n:'Night Guard Nobody Told the Bank Closed',tp:'armoured',act:'stun',lv:240,s:'nguard',hp:720,dm:[28,60],arm:14,acc:96,eva:62,sp:2.6,xp:56,c:[32,54],d:[['guardcap',.03],['torchbaton',.02]]},
 cashcounter:{n:'Cash Counter That Counts Anything',el:['light',.3],tp:'swift',act:'steal',lv:240,s:'cashcounter',hp:610,dm:[26,56],arm:8,acc:98,eva:88,sp:2.4,xp:52,c:[32,54],d:[['nightshoes',.03],['guardcap',.02]]},
 lasergrid:{n:'The Laser Grid Guarding the Empty Vault',el:['light',.6],ap:0.15,tp:'brute',act:'pack',lv:240,s:'lasergrid',hp:3400,dm:[40,90],arm:14,acc:106,eva:66,sp:3,xp:280,c:[340,480],d:[['torchbaton',.5],['nightshoes',.5]]},
 /* Trade grounds step 7, stage 2 part 1 (19.12.2026): The Tip: The Sorting Line, the deeper stage of the scavenging ground (300-360). Values from FOE_CURVE (AREA_LV), lv/hp/dm only the shape */
 tipmagnet:{n:'Overhead Magnet With Favourites',el:['light',.4],tp:'armoured',act:'stun',lv:330,s:'tipmagnet',hp:760,dm:[30,66],arm:14,acc:96,eva:62,sp:2.6,xp:60,c:[36,58],d:[['eardefend',.03],['sortgloves',.02]]},
 baler:{n:'Cardboard Baler That Bales Back',tp:'brute',act:'steal',lv:330,s:'baler',hp:700,dm:[30,64],arm:10,acc:96,eva:76,sp:2.4,xp:56,c:[34,56],d:[['balerhook',.03],['eardefend',.02]]},
 tippiano:{n:'The Piano Nobody Could Lift',el:['cold',.6],ap:0.15,tp:'armoured',act:'ticket',lv:330,s:'tippiano',hp:3700,dm:[42,96],arm:16,acc:108,eva:68,sp:3,xp:300,c:[360,500],d:[['balerhook',.5],['sortgloves',.5]]},
 /* Trade grounds step 7, stage 2 part 2 (19.12.2026): The Depths: The Canal, the deeper stage of the fishing ground (300-360). Values from FOE_CURVE (AREA_LV), lv/hp/dm only the shape */
 canalmud:{n:'Lump of Canal Silt With Ambitions',tp:'armoured',act:'stun',lv:330,s:'canalmud',hp:780,dm:[30,64],arm:15,acc:94,eva:58,sp:2.6,xp:60,c:[36,58],d:[['divehood',.03],['lockfender',.02]]},
 lockpike:{n:'Pike That Swallowed a Bike Lock',el:['cold',.3],tp:'swift',act:'steal',lv:330,s:'lockpike',hp:660,dm:[28,62],arm:9,acc:100,eva:90,sp:2.4,xp:56,c:[34,56],d:[['windlass',.03],['divehood',.02]]},
 narrowboat:{n:'The Narrowboat Nobody Moored',el:['cold',.6],ap:0.15,tp:'brute',act:'pack',lv:330,s:'narrowboat',hp:3800,dm:[42,96],arm:15,acc:106,eva:64,sp:3,xp:300,c:[360,500],d:[['windlass',.5],['lockfender',.5]]},
 /* Trade grounds step 7, stage 2 part 3 (19.12.2026): Back of House: The Cold Store, the deeper stage of the cooking ground (300-360). Values from FOE_CURVE (AREA_LV), lv/hp/dm only the shape */
 icebag:{n:'Bag of Frozen Peas That Remembers Everything',el:['cold',.4],tp:'armoured',act:'stun',lv:330,s:'icebag',hp:770,dm:[30,64],arm:15,acc:94,eva:60,sp:2.6,xp:60,c:[36,58],d:[['freezerhat',.03],['hotelpan',.02]]},
 rogueice:{n:'Tub of Ice Cream Labelled “Do Not Eat”',el:['cold',.3],tp:'swift',act:'steal',lv:330,s:'rogueice',hp:650,dm:[28,62],arm:9,acc:100,eva:90,sp:2.4,xp:56,c:[34,56],d:[['icescoop',.03],['freezerhat',.02]]},
 freezerdoor:{n:'The Walk-In Freezer That Locks From the Inside',el:['cold',.6],ap:0.15,tp:'brute',act:'pack',lv:330,s:'freezerdoor',hp:3800,dm:[42,96],arm:16,acc:106,eva:64,sp:3,xp:300,c:[360,500],d:[['icescoop',.5],['hotelpan',.5]]},
 /* Trade grounds step 7, stage 2 part 4 (19.12.2026): The Compost Heap: The Worm Tunnels, the deeper stage of the gardening ground (300-360). Values from FOE_CURVE (AREA_LV), lv/hp/dm only the shape */
 tunnelworm:{n:'Earthworm the Length of a Bus Shelter',tp:'armoured',act:'stun',lv:330,s:'tunnelworm',hp:790,dm:[30,64],arm:15,acc:94,eva:58,sp:2.6,xp:60,c:[36,58],d:[['minerlamp',.03],['dibber',.02]]},
 helmetmole:{n:'Mole in a Builder’s Hard Hat',el:['cold',.3],tp:'swift',act:'steal',lv:330,s:'helmetmole',hp:650,dm:[28,62],arm:9,acc:100,eva:92,sp:2.4,xp:56,c:[34,56],d:[['tunnelbib',.03],['minerlamp',.02]]},
 rootball:{n:'The Tangle of Roots Under Plot 7',el:['fire',.6],ap:0.15,tp:'brute',act:'pack',lv:330,s:'rootball',hp:3900,dm:[42,96],arm:16,acc:106,eva:62,sp:3,xp:300,c:[360,500],d:[['dibber',.5],['tunnelbib',.5]]},
 /* Trade grounds step 7, stage 2 part 5 (19.12.2026): The Vault: The Lobby, the deeper stage of the jewelcraft ground (300-360). Values from FOE_CURVE (AREA_LV), lv/hp/dm only the shape */
 revdoor:{n:'Revolving Door That Never Stops',tp:'armoured',act:'stun',lv:330,s:'revdoor',hp:780,dm:[30,64],arm:15,acc:94,eva:60,sp:2.6,xp:60,c:[36,58],d:[['tellerglasses',.03],['stampknuckle',.02]]},
 qticket:{n:'Queue-Ticket Machine Stuck on 999',el:['light',.3],tp:'swift',act:'steal',lv:330,s:'qticket',hp:650,dm:[28,62],arm:9,acc:100,eva:90,sp:2.4,xp:56,c:[34,56],d:[['ropebelt',.03],['tellerglasses',.02]]},
 nightsafe:{n:'The Night Safe That Still Takes Deposits',el:['light',.6],ap:0.15,tp:'brute',act:'pack',lv:330,s:'nightsafe',hp:3850,dm:[42,96],arm:16,acc:106,eva:64,sp:3,xp:300,c:[360,500],d:[['stampknuckle',.5],['ropebelt',.5]]},
 /* Trade grounds step 7, stage 3 part 1 (19.12.2026): The Tip: The Summit, the top stage of the scavenging ground (400-460), on the far grounds map. Values from FOE_CURVE (AREA_LV), lv/hp/dm only the shape */
 binbag:{n:'Bin Bag That Rolls Uphill',tp:'armoured',act:'stun',lv:430,s:'binbag',hp:960,dm:[36,78],arm:17,acc:112,eva:70,sp:2.6,xp:76,c:[44,70],d:[['gullhelm',.03],['tipprod',.02]]},
 gasbubble:{n:'Bubble of Landfill Gas With a Lit Match',el:['fire',.4],tp:'swift',act:'steal',lv:430,s:'gasbubble',hp:800,dm:[34,74],arm:10,acc:118,eva:104,sp:2.4,xp:70,c:[42,68],d:[['methanecoat',.03],['gullhelm',.02]]},
 compactor:{n:'The Compactor That Ate a Car',ap:0.15,tp:'brute',act:'pack',lv:430,s:'compactor',hp:4700,dm:[52,116],arm:19,acc:126,eva:72,sp:3,xp:380,c:[440,600],d:[['tipprod',.5],['methanecoat',.5]]},
 /* Trade grounds step 7, stage 3 part 2 (19.12.2026): The Depths: The Harbour Basin, the top stage of the fishing ground (400-460), on the far grounds map. Values from FOE_CURVE (AREA_LV), lv/hp/dm only the shape */
 swimtrolley:{n:'Shopping Trolley That Learned to Swim',tp:'armoured',act:'stun',lv:430,s:'swimtrolley',hp:960,dm:[36,78],arm:17,acc:112,eva:68,sp:2.6,xp:76,c:[44,70],d:[['hbhelm',.03],['hbgaff',.02]]},
 keyshoal:{n:'Shoal of Lost Car Keys',el:['cold',.4],tp:'swift',act:'steal',lv:430,s:'keyshoal',hp:800,dm:[34,74],arm:10,acc:118,eva:106,sp:2.4,xp:70,c:[42,68],d:[['hbcoat',.03],['hbhelm',.02]]},
 sunkferry:{n:'The Ferry That Sank in 1974',el:['cold',.6],ap:0.15,tp:'brute',act:'pack',lv:430,s:'sunkferry',hp:4700,dm:[52,116],arm:19,acc:126,eva:70,sp:3,xp:380,c:[440,600],d:[['hbgaff',.5],['hbcoat',.5]]},
 /* step 7 stage 3 part 2: the small end boss of The Harbour Basin; every 18 s he stirs up the silt (mech dark: your Accuracy x.6, he attacks faster for 7 s) */
 ironjaw:{n:'Old Ironjaw, the Pike Under the Crane',s:'ironjaw',boss:1,mech:{dark:{every:18,dur:7,acc:.6,sp:.8,on:'Old Ironjaw stirs up the silt! You can barely see him',off:'The silt settles',d:'Every few seconds he stirs up the silt: while the water is murky your Accuracy drops and he bites faster'}},ap:0.12,lv:1,hp:8000,regen:.001,dm:[36,68],arm:14,acc:170,eva:150,sp:2.3,xp:6000,c:[1000,1400],d:[['ironjawhooks',1]]},
 /* Trade grounds step 7, stage 3 part 3 (19.12.2026): Back of House: The Big Kitchen, the top stage of the cooking ground (400-460), on the far grounds map. Values from FOE_CURVE (AREA_LV), lv/hp/dm only the shape */
 dishwasher:{n:'Industrial Dishwasher on Its Final Cycle',tp:'armoured',act:'stun',lv:430,s:'dishwasher',hp:960,dm:[36,78],arm:17,acc:112,eva:68,sp:2.6,xp:76,c:[44,70],d:[['bktoque',.03],['bkknife',.02]]},
 flambe:{n:'Flambé That Got Away',el:['fire',.4],tp:'swift',act:'steal',lv:430,s:'flambe',hp:800,dm:[34,74],arm:10,acc:118,eva:106,sp:2.4,xp:70,c:[42,68],d:[['bkwhites',.03],['bktoque',.02]]},
 deepfryer:{n:'The Deep Fryer That Has Been On Since 1989',el:['fire',.6],ap:0.15,tp:'brute',act:'pack',lv:430,s:'deepfryer',hp:4700,dm:[52,116],arm:19,acc:126,eva:70,sp:3,xp:380,c:[440,600],d:[['bkknife',.5],['bkwhites',.5]]},
 /* step 7 stage 3 part 3: the small end boss of The Big Kitchen; every 20 s she feeds on a sack of flour and rises (mech tea with its own text: heals heal x her life) */
 motherdough:{n:'Mother Dough, the Starter That Runs the Kitchen',s:'motherdough',boss:1,mech:{tea:{every:20,heal:.05,t:'Mother Dough feeds on a sack of flour and rises',n:'feeding',d:'Every few seconds she feeds on a sack of flour and rises again, recovering some of her life, whatever you are doing'}},ap:0.12,lv:1,hp:8000,regen:.001,dm:[36,68],arm:14,acc:170,eva:150,sp:2.3,xp:6000,c:[1000,1400],d:[['doughlid',1]]},
 /* Trade grounds step 7, stage 3 part 4 (19.12.2026): The Compost Heap: The Rotting Pit, the top stage of the gardening ground (400-460), on the far grounds map. Values from FOE_CURVE (AREA_LV), lv/hp/dm only the shape */
 rotpumpkin:{n:'Pumpkin Left Out Since Halloween',tp:'armoured',act:'stun',lv:430,s:'rotpumpkin',hp:960,dm:[36,78],arm:17,acc:112,eva:68,sp:2.6,xp:76,c:[44,70],d:[['pithat',.03],['pitfork',.02]]},
 fruitflies:{n:'Cloud of Fruit Flies With a Plan',el:['light',.4],tp:'swift',act:'steal',lv:430,s:'fruitflies',hp:800,dm:[34,74],arm:10,acc:118,eva:106,sp:2.4,xp:70,c:[42,68],d:[['pitsmock',.03],['pithat',.02]]},
 slurrytank:{n:'The Slurry Tank That Burst in 2003',el:['light',.6],ap:0.15,tp:'brute',act:'pack',lv:430,s:'slurrytank',hp:4700,dm:[52,116],arm:19,acc:126,eva:70,sp:3,xp:380,c:[440,600],d:[['pitfork',.5],['pitsmock',.5]]},
 /* step 7 stage 3 part 4: the small end boss of The Rotting Pit; every 20 s it swells (mech rally with its own text: its hits +inc each, up to max) */
 champmarrow:{n:'The Champion Marrow That Never Stopped Growing',s:'champmarrow',boss:1,mech:{rally:{every:20,inc:.1,max:8,t:'The marrow swells',n:'swells',d:'Every few seconds the marrow swells a little more: each time its hits get harder, up to eight times. The longer the fight, the harder it gets'}},ap:0.12,lv:1,hp:8000,regen:.001,dm:[36,68],arm:14,acc:170,eva:150,sp:2.3,xp:6000,c:[1000,1400],d:[['marrowrosette',1]]},
 /* Trade grounds step 7, stage 3 part 5 (19.12.2026): The Vault: The Strongroom, the top stage of the jewelcraft ground (400-460), on the far grounds map. Values from FOE_CURVE (AREA_LV), lv/hp/dm only the shape */
 depositbox:{n:'Safe-Deposit Box That Bites',tp:'armoured',act:'stun',lv:430,s:'depositbox',hp:960,dm:[36,78],arm:17,acc:112,eva:68,sp:2.6,xp:76,c:[44,70],d:[['srcap',.03],['srdrill',.02]]},
 coinsorter:{n:'Coin Sorter That Sorts Anything',el:['light',.4],tp:'swift',act:'steal',lv:430,s:'coinsorter',hp:800,dm:[34,74],arm:10,acc:118,eva:106,sp:2.4,xp:70,c:[42,68],d:[['srvest',.03],['srcap',.02]]},
 goldtrolley:{n:'The Gold-Bar Trolley Nobody Signed Out',el:['light',.6],ap:0.15,tp:'brute',act:'pack',lv:430,s:'goldtrolley',hp:4700,dm:[52,116],arm:19,acc:126,eva:70,sp:3,xp:380,c:[440,600],d:[['srdrill',.5],['srvest',.5]]},
 /* step 7 stage 3 part 5: the small end boss of The Strongroom; every 14 s it counts out a volley of coins (mech kpi with its own text: hits rolls against your Evasion) */
 timelock:{n:'The Time Lock Still Counting to Friday',s:'timelock',boss:1,mech:{kpi:{every:14,hits:4,mul:.35,t:'The time lock counts out a handful of coins at you',d:'Every few seconds it counts out a handful of coins at you: a quick volley, each coin rolled against your Evasion'}},ap:0.12,lv:1,hp:8000,regen:.001,dm:[36,68],arm:14,acc:170,eva:150,sp:2.3,xp:6000,c:[1000,1400],d:[['timedial',1]]},
 /* step 7 stage 3: the small end boss of The Summit; it drops the ground's gate item on the first win (TRADE_GATE, 14j-tradegrounds.ts) */
 squawk:{n:'Admiral Squawk, Lord of the Landfill',s:'squawk',boss:1,mech:{swarm:{every:12,hits:4,mul:.45}},ap:0.12,lv:1,hp:8000,regen:.001,dm:[36,68],arm:14,acc:170,eva:150,sp:2.3,xp:6000,c:[1000,1400],d:[['admiralhat',1]]},
 eileen:{n:'Chair Eileen',s:'eileen',boss:1,mech:{carer:{every:25,pct:.12,heal:.004}},ap:0.125,lv:1,hp:5000,regen:.001,dm:[28,50],arm:14,acc:130,eva:120,sp:2.2,xp:2500,c:[800,1200],d:[['cane',1],['cardigan',1]]},
 pidge:{n:'Saint Pidge',s:'pidge',boss:1,mech:{swarm:{every:12,hits:4,mul:.45}},ap:0.1,lv:1,hp:2000,regen:.001,dm:[16,30],arm:8,acc:95,eva:95,sp:2.2,xp:900,c:[300,450],d:[['plunger',1],['feather',1]]},
 gaz:{n:'Big Gaz, Chairman of the Bench',s:'gaz',boss:1,mech:{cans:{every:9,mul:.5}},ap:0.15,lv:1,hp:6500,regen:.001,dm:[32,58],arm:16,acc:140,eva:120,sp:2.4,xp:3500,c:[500,800],d:[['busstop',1],['benchjacket',1]]}};
/* foes grow with their level like the hero does: lv sets HP, damage, Accuracy and Evasion on top of the base values above */
const MSCALE={hp:.03,dmg:.025,acc:.5,eva:.5},MON_DMG=1.25; /* MON_DMG: extra damage for all normal foes */
/* fighting styles: swift foes attack more often with lighter hits (Armour shines), brutes attack rarely but hard (HP and Evasion matter more) */
const MTYPE={swift:{sp:.6,dmg:.72,n:'Swift',d:'quick, light hits, hard to hit',beat:'Armour and Accuracy',c:'#9fd3ff'},brute:{sp:1.6,dmg:1.6,n:'Brute',d:'slow, heavy hits',beat:'Evasion',c:'#f08a4b'},
 armoured:{sp:1,dmg:.8,arm:6,n:'Armoured',d:'thick plating: lots of Armour, softer hits',beat:'Armour penetration',c:'#c9ced6'},slippery:{sp:1,dmg:.9,eva:1.6,n:'Slippery',d:'very hard to hit',beat:'Accuracy',c:'#7be08a'}};
/* 0.83: how foes hit you depends on their speed type. base = hit chance at even odds is reached from this floor, acc = their Accuracy multiplier.
   Evasion shines against Brutes (slow, telegraphed swings), Swifts still land plenty: Armour is the answer there */
const MIN_INT=1.2; /* 0.83: attack time cannot go below 1.2s from reductions alone (keystones like Sugar Rush can still go lower) */
const COIN_DAMP={from:20,span:60,min:.4}; /* 0.83: coins of normal foes grow slower past level 20: x1 at 20, x0.67 at 40, x0.5 at 50, x0.4 from 56 on */
const OFF_BASE=3; /* 0.83: offline progress counts up to 3 h; Scrounging talents and the rare Night Watch set add more */
const XP_MUL=1.25; /* 0.83: all foe XP +25% (same level balance, you just get there faster) */
const FOE_HIT={swift:{base:.3,acc:1.3},brute:{base:.2,acc:.7},'':{base:.25,acc:1}},FOE_AE=.8,FOE_ACC=1.2,THEME_X=.25,SWIFT_EVA=1.4; /* SWIFT_EVA: Swift foes are also harder to hit, so Accuracy matters against them */ /* FOE_AE: all normal foes' Accuracy and Evasion ×0.8, FOE_ACC: their Accuracy another ×1.2 (bosses keep their own values); THEME_X: see below */
const CHARGE_MAX=3;
const tTags=m=>(m.tps||[]).map(t=>`<span class="tag" style="color:${MTYPE[t].c}" title="${MTYPE[t].beat} works well">${MTYPE[t].n}</span>`).join('');
const tDesc=m=>(m.tps||[]).map(t=>' · '+MTYPE[t].d+` (${MTYPE[t].beat.toLowerCase()} helps)`).join('');
/* things some foes do when they hit you (ACT_CH each hit) */
const FOE_ACT={steal:{n:'Thief',d:'snatches food from your pockets'},ticket:{n:'Fines',d:'hands out tickets that cost you coins'},stun:{n:'Stunning',d:'can stun you: your next attack comes later'},pack:{n:'Pack',d:'often attacks twice in a row'}},ACT_CH=.2; /* bosses use lv:1 and carry their final values directly */
for(const k in MON){const m=MON[k],l=m.lv||1;m.id=k;m.xp=Math.round(m.xp*XP_MUL*1000)/1000;if(!m.boss&&l>COIN_DAMP.from)m.c=m.c.map(x=>Math.round(x*Math.max(COIN_DAMP.min,1-(l-COIN_DAMP.from)/COIN_DAMP.span)));m.tps=(m.tp||'').split(' ').filter(t=>MTYPE[t]);m.kind=m.tps.find(t=>FOE_HIT[t])||'';for(const t of m.tps){const T=MTYPE[t];if(T.arm)m.arm+=T.arm;if(T.eva)m.eva=Math.round(m.eva*T.eva);m.sp=Math.round(m.sp*T.sp*10)/10;m.dm=m.dm.map(d=>Math.max(1,Math.round(d*T.dmg)))}if(!m.boss)m.dm=m.dm.map(d=>Math.round(d*MON_DMG));m.hp=Math.round(m.hp*(1+MSCALE.hp*l));m.dm=m.dm.map(d=>Math.round(d*(1+MSCALE.dmg*l)));{const f=m.boss?1:FOE_AE;m.acc=Math.round((m.acc+MSCALE.acc*(l-1))*f*(m.boss?1:FOE_ACC));m.eva=Math.round((m.eva+MSCALE.eva*(l-1))*f*(m.kind==='swift'?SWIFT_EVA:1))}}
/* ---------- combat rules (absolute, per point) ----------
   hit chance = 35% + 60% × Accuracy / (Accuracy + Evasion), at most 95%: equal values give 65%; each extra point helps a little less.
   Your Accuracy against the foe's Evasion also sets damage precision (see precVs),
   Critical hits start at ×1.5. 0.101 (Ari): Accuracy only adds crit when it beats the foe's Evasion (ACC_CRIT below). */
const CB={hitBase:.3,hitRatio:.65,hitMax:.95,hitExp:1.75,prec:.3,critPer:0,critMul:1.5,critMulPer:0};
/* Accuracy over the foe's Evasion: +20% crit chance and +0.83× crit damage per full Evasion of surplus (Accuracy = 2× Evasion),
   both maxed at 4× its Evasion: +60% chance and crit damage ×4 in total (Ari). Steady Aim still means no crits; Headshot halves the chance */
const ACC_CRIT={per:.2,max:.6,mul:2.5/3,mulMax:2.5};
const ACC_TRUE={from:1,per:.03,max:Infinity}; /* 0.116 (Ari): every full Evasion of Accuracy surplus over the foe's Evasion adds 3% of each hit as true damage, no cap */
const accTrue=(S,e)=>Math.min(ACC_TRUE.max,Math.max(0,(S.acc||0)/Math.max(1,e)-ACC_TRUE.from)*ACC_TRUE.per);
const accOver=(S,e)=>Math.max(0,(S.acc||0)/Math.max(1,e)-1);
const accCrit=(S,e)=>S.sure?0:Math.min(ACC_CRIT.max,accOver(S,e)*ACC_CRIT.per)*(S.critF??1);
const critMulVs=(S,e)=>(S.critMul+Math.min(ACC_CRIT.mulMax,accOver(S,e)*ACC_CRIT.mul))*(1+(S.critX||0)); /* critX (0.124): crits deal X% more */
/* damage precision (min damage as a share of max) = 30% + 70% × Accuracy ÷ (Accuracy + foe Evasion): slippery foes widen your damage range again */
const precVs=(acc,eva)=>Math.min(1,CB.prec+(1-CB.prec)*acc/Math.max(1,acc+eva));
const ARM_EVA=.25; /* 23.12.2026 (Lutz): share of the hero's Armour that is taken off their Evasion (stats() in 16-jobs-duels.ts); foes are not affected */
/* 0.94 (Ari): glancing hits. Evasion above a foe's Accuracy (after its speed type) takes a share off every hit that still lands:
   (Evasion ÷ Accuracy − 1) × GRAZE_K, up to GRAZE_MAX. Twice its Accuracy: −25%, three times: −50% */
const GRAZE_K=.25,GRAZE_MAX=.5,graze=(S,m)=>{const F=FOE_HIT[m.kind||'']||FOE_HIT[''],a=Math.max(1,m.acc*F.acc);return Math.max(0,Math.min(GRAZE_MAX,(S.eva/a-1)*GRAZE_K))};
/* 0.130 (Ari): Evasion far above a foe's Accuracy (after its speed type) lowers its floor too: from 3× on, every full multiple more takes 15% off the floor, down to 40% of it (EVA_FLOOR) */
const EVA_FLOOR={from:3,per:.15,min:.4},evaFloor=(m,S)=>{const F=FOE_HIT[m.kind||'']||FOE_HIT[''],r=(S.eva||0)/Math.max(1,m.acc*F.acc);return Math.max(EVA_FLOOR.min,1-EVA_FLOOR.per*Math.max(0,r-EVA_FLOOR.from))};
const foeHit=(m,S)=>{const F=FOE_HIT[m.kind||'']||FOE_HIT[''];return hitCh(m.acc*F.acc*(1-kfOn('acc')),S.eva,F.base*(S.untouch?KS.untouch.base:1)*evaFloor(m,S))}; /* how often a foe hits you: floor and Accuracy by speed type (Not Even There lowers the floor; a CopyFix flyer lowers its Accuracy) */
const hitCh=(a,e,base=CB.hitBase)=>{const A=Math.pow(Math.max(0,a),CB.hitExp),E=Math.pow(Math.max(0,e),CB.hitExp);return Math.min(CB.hitMax,base+(CB.hitMax-base)*A/Math.max(1,A+E))}; /* 0.83: ratio to the power hitExp, being clearly ahead pays off */
const LOW_FLOOR=.5; /* 0.130 (Ari): Haymaker / Swing for the Fences halve your lowest hit chance (30% → 15%) */
const pHit=(S,m)=>S.sure?1:hitCh(S.acc,m.eva,CB.hitBase*(S.lowF?LOW_FLOOR:1));
/* 0.130 (Ari): one curve for every normal foe, from level 1 to thousands: value = start + c × level^b (FOE_CURVE: [start, c, b]).
   A foe is the curve at its level times its own leanings (more HP, harder hits, ...), measured against the common foes of its area (see FOE_LEAN) */
const FOE_CURVE={hp:[8,.48,1.9],dmg:[2,.4,1.4],acc:[4,.8,1.15],eva:[3,1.1,1.15],arm:[0,.15,1.4],xp:[0,.078,1.39]}; /* xp: about what a common gave before; XP no longer follows foe HP */
const fCurve=(k,L)=>{const[s,c,b]=FOE_CURVE[k];return s+c*Math.max(1,L)**b};
/* 0.130 (Ari): Armour works in percent. x = Armour ÷ the hit; reduction = cap × x/(x+c) × (at+c)/at, so Armour 6× the hit reaches the cap of 85%.
   Armour equal to the hit: −32%, twice the hit: −51%, half the hit: −18%. Big hits get through Armour better than small ones.
   On top, ARM.flat of the Armour comes off every hit as fixed points (Ari: 20%) */
const ARM={cap:.85,at:6,c:3,flat:.2};
const armRed=(arm,hit)=>{if(arm<=0||hit<=0)return 0;const x=arm/hit;return Math.min(ARM.cap,ARM.cap*x/(x+ARM.c)*(ARM.at+ARM.c)/ARM.at)};


/* ---------- E8 (17.12.2026): elemental damage and resistances ----------
   Some foes from The Street on turn a share of every hit into fire, cold or lightning (el:[element, share]; commons 40%, rares 60%).
   That share skips your Armour; your resistance to the element cuts it instead (at most RES_CAP). Each element brings a small extra,
   which the resistance weakens too: fire burns on (BURN: a share of the fire damage again over a few seconds), cold slows your
   attacks for a moment (CHILL), lightning goes through Block and your Shield. Bosses have no element. */
const ELEM:Dict<{n:string,res:string,c:string}>={fire:{n:'fire',res:'resF',c:'#e8643a'},cold:{n:'cold',res:'resC',c:'#6fb7ff'},light:{n:'lightning',res:'resL',c:'#f2c14e'}};
const RES_CAP=.75,BURN={share:.25,t:4},CHILL={slow:.2,t:3};
const resOf=(S,el)=>ELEM[el]?Math.min(RES_CAP,S[ELEM[el].res]||0):0;
/* a foe hit of h before Armour: the physical part goes through Armour, the elemental part through your resistance */
const foeDmg=(S,m,h)=>{const e=m.el&&ELEM[m.el[0]]?Math.round(h*m.el[1]):0;return dmgTaken(h-e,foeArm(S,m))+Math.round(e*(1-resOf(S,m.el&&m.el[0])))};
/* one line for foe cards: which element, how much and how much your resistance takes off */
const ELEM_X={fire:`burns on for ${BURN.t} s`,cold:`slows your attacks for ${CHILL.t} s`,light:'goes through Block and Shield'};
const elemTxt=(S,m)=>{if(!m.el||!ELEM[m.el[0]])return'';const E=ELEM[m.el[0]];return ` · <span style="color:${E.c}">${Math.round(m.el[1]*100)}% of its hits are ${E.n} (skips Armour, ${ELEM_X[m.el[0]]}; your ${E.n} resistance ${Math.round(resOf(S,m.el[0])*100)}%)</span>`};
