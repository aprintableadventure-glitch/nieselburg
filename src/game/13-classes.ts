/* ---------- classes (0.107): the talent web holds TREE_CAP points; from there you pick a class and level on in its own class tree ---------- */
/* Points per direction (hybrid nodes count half to each side). With TREE_CAP points learned you may pick: the pure class of your top direction
   (several if tied) and, if your second direction has at least CLASS_HY of the top one's points, the hybrid of both. */
const DEV_START_LV=0;const DEV_OPEN=false; /* the /dev/ build sets DEV_OPEN: every area, map and boss is open for testing */ /* the /dev/ build sets this (test/mkdev.py): heroes there start at least at this level */
const THORN_BLEED=.5,GEAR_TWOH=2.1,GEAR_TWOH_TH=1.35,SHIELDW_MAIN=.5,WOUND_STACK=3; /* Shield Wall halves the main hand; Open Wound lets Tetanus stack twice; E7: Two-Hander gives a real two-handed weapon ×GEAR_TWOH_TH (its base values are already ~1.75× a one-hander's) */
const TREE_CAP=150,CLASS_HY=.5,CLASS_PURE=1,CLASS_MIX=.6,RESPEC_K=20,UNLEARN_K=.2,TSET_LV=150; /* respec: level × RESPEC_K coins, unlearning one talent level × UNLEARN_K; second talent set from level TSET_LV */
const CLASS_E=[{dmgP:.075},{accP:.1},{evaP:.1},{loot:.1,coin:1,accP:.06},{defP:.1},{hpP:.1}]; /* 0.122: Scrounging also knows where to look (+6% Accuracy) */ /* full class bonus per direction: Muscle, Aim, Hustle, Scrounging, Thick Skin, Stamina */
const CLASSES={0:'Slugger',1:'Sharpshooter',2:'Runner',3:'Scavenger',4:'Doorman',5:'Survivor',
 '0-1':'Big Hitter','0-2':'Brawler','0-3':'Scrapper','0-4':'Bulldozer','0-5':'Prizefighter','1-2':'Skirmisher','1-3':'Bounty Hunter','1-4':'Sentry','1-5':'Watchman',
 '2-3':'Hustler','2-4':'Bodyguard','2-5':'Courier','3-4':'Squatter','3-5':'Forager','4-5':'Juggernaut'};
const CT_ROOT={'0':{mh:1.3,md:.3,ma:.1},'0-1':{mh:.5,md:.15},'0-3':{mh:.3,md:.1},'0-4':{mh:.6,mr:.6,ma:.25,md:.4},'0-5':{mh:.2,ma:.5,md:.6},'1':{mh:1,md:.5,accDmg:.05},'1-2':{mh:.5,md:.3,evaDmg:.03,accDmg:.05},'1-3':{mh:.2},'1-4':{mh:.4,md:.6,accDmg:.08},'1-5':{mh:.25,ma:.3,md:.5,accDmg:.08,hpdmg:.02},'2':{mh:1.2,me:.3,md:.2,evaDmg:.03},'2-3':{mh:.8},'2-4':{mh:.8,mr:.6,me:.2,ma:.3,md:.6,evaDmg:.08},'2-5':{ma:.3,md:.5},'3-4':{mh:.3,mr:.2},'3-5':{mh:.6,mr:.3,ma:.7,md:.1},'4-5':{mh:.4,ma:.6,md:.5,hpdmg:.035}}; /* 25.12.2026 (Lutz: class balance, B2; bot and test/node/strength.mjs, new talent web): the Muscle, Aim and Hustle classes had hardly any Max HP and were knocked out in every new area, so they start with more; Squatter and Forager, by far the strongest, start with less; same day, after the stronger bosses (BOSS_HARD): Slugger and Forager more Max HP, Forager more Accuracy. History: */ /* 14.12.2026 (Lutz): extra start-node bonus for the classes that died to Chair Eileen: Max HP (mh) and Armour (mr) multipliers; Squatter also +20% of Armour as damage (defDmg) and +10% damage (md) */ /* 16.12.2026 (B2, Big Gaz): the Thick Skin hybrids hit too softly for his regeneration and the cans: Bulldozer +25% Accuracy, Sentry +35% damage and 8% of Accuracy as damage, Bodyguard 8% of Evasion as damage, +30% Accuracy and +20% damage, Juggernaut +35% Accuracy and 1.5% of Max HP as damage */ /* 18.12.2026 (K3, Hafenost bosses): seven classes never reached Miniboss 1 in 180 bot hours because they hit too softly for the region (Brunhilde/Kevin: Armour 883, Evasion 1240): Prizefighter +50% Accuracy, +30% damage; Runner 3% of Evasion as damage, +20% damage; Courier +30% Accuracy, +50% damage; Forager +30% Accuracy, +20% damage; Sentry damage 35% -> 50%; Bodyguard damage 20% -> 55%; Juggernaut Accuracy 35% -> 60%, Max HP as damage 1.5% -> 3.5% */ /* 22.12.2026 (step 4 part 4): Watchman had no damage bonus at all (Aim and Stamina bring none) and needed 36-49 tries for the first district miniboss: +30% Accuracy, +40% damage, 8% of Accuracy and 2% of Max HP as damage */
const CLASS_D={0:'Hits first, asks never.',1:'Never misses a pigeon twice.',2:'Gone before the trouble arrives.',3:'Finds coins where others find bins.',4:'Nobody gets past.',5:'Still standing after everyone else went home.',
 '0-1':'Aims for the chin and finds it.','0-2':'Throws a punch, then is somewhere else.','0-3':'Fights for scrap and keeps the scrap.','0-4':'Goes through doors, not round them.','0-5':'Goes the full twelve rounds.',
 '1-2':'Shoots and moves before you can reply.','1-3':'Every pest has a price on its head.','1-4':'Holds the post and watches the gate.','1-5':'Awake all night, eyes on everything.',
 '2-3':'Fast hands, faster deals.','2-4':'Steps in front of trouble, then out of it.','2-5':'Delivers anything, anywhere, eventually.','3-4':'Found a place and is not leaving.','3-5':'Lives off what the city drops.','4-5':'Hard to hurt, harder to stop.'};
/* class tree data (0.109): per direction — small nodes inside clusters (4 kinds, cycled), flat travel nodes between clusters, first nodes, per-level nodes,
   12 notables and 10 specialty notables, 3 crossroad names. Three keystones per class (m* keys multiply a whole stat: md damage, mh Max HP,
   me Evasion, ma Accuracy, mr Armour, mi attack time, mc coins), three special keystones per class with a single rule (CKS), three skills (SKILLS) */
const CT_SM_X=.35,CT_SM=[[{dmgP:.009},{dmgP:.006,acc:3},{dmgP:.006,apen:.004},{dmg:2,dmgP:.0045}],[{accP:.015},{accP:.008,crit:.004,critX:.02},{accP:.008,critdmg:4},{acc:4,accP:.006}] /* 0.130 (Ari): crit damage, flat and % */,
 [{evaP:.02},{evaP:.013,spd:.004},{evaP:.013,evaDmg:.006},{eva:5,evaP:.008}] /* 0.130 (Ari): Hustle ×1.33 % Evasion */,[{loot:.012,dmgP:.0045},{loot:.008,xp:.006,dmgP:.0045},{gearx:.006,dmgP:.0045},{coin:1,loot:.006,dmgP:.0045}] /* 14.12.2026 (Lutz): Scrounging small talents also half the Muscle damage share */,
 [{defP:.015},{defP:.008,thornsArm:.03},{defP:.008,retal:.02},{def:1,defP:.006}] /* 0.130 (Ari): thorns and payback */,[{hpP:.012},{hpP:.008,regenP:.00017,regen:.5},{hpP:.006,regenP:.00027,regen:.5},{hp:15,hpP:.006}]];
const CT_TR=[[{dmg:2},{dmg:1,acc:3}],[{acc:4},{acc:3,dmg:1}],[{eva:6},{eva:4,acc:2}],[{coin:1,dmg:1},{loot:.005,dmg:1}],[{def:1,thorns:2},{def:1,hp:6}],[{hp:12},{hp:8,def:.5}]]; /* travel talents: small flat values */
const CT_F0=[{dmg:6,dmgP:.01},{acc:10,accP:.01},{eva:10,evaP:.01},{coin:2,loot:.01,dmg:4},{def:3,defP:.01},{hp:40,hpP:.01}];
const CT_LV=[{n:'Growing Fists',e:{dmgL:.05}},{n:'Growing Focus',e:{accL:.08}},{n:'Growing Reflexes',e:{evaL:.08}},{n:'Street Smarts',e:{xp:.015,loot:.01}},{n:'Growing Callus',e:{defL:.015}},{n:'Growing Appetite',e:{hpL:.2}}];
CT_SM.forEach(L=>L.forEach(e=>{for(const k in e)if(!['dmg','acc','eva','def','hp','coin','critdmg','regen'].includes(k))e[k]=Math.round(e[k]*CT_SM_X*1e5)/1e5})); /* CT_SM_X tunes all shares on small cluster talents at once */
const CT_SMALL=CT_SM.map(L=>L[0]);
const CT_NOT=[
 [{n:'Knuckle Duster',e:{dmgP:.045,apen:.03}},{n:'Bulldoze Through',e:{dmgP:.03,mom:.075}},{n:'Rent Collector',e:{dmgP:.03,fin:.15}},{n:'Tetanus Shot',e:{bleedC:.1,bleedP:.2}},{n:'Double Swing',e:{twice:.05,dmgP:.0225}},{n:'Sledge',e:{dmgP:.06}},
  {n:'Iron Grip',e:{dmgP:.0375,hpP:.02}},{n:'Headbutt',e:{dmgP:.03,stun:.02}},{n:'Sucker Punch',e:{dmgP:.03,crit:.02}},{n:'Brick in a Sock',e:{dmg:25,dmgP:.0225}},{n:'Pressure Point',e:{dmgP:.03,trueP:.02}},{n:'Gym Rat',e:{dmgP:.03,xp:.03}}],
 [{n:'Eagle Eye',e:{accP:.06,critX:.05}},{n:'Weak Points',e:{accP:.04,apen:.04}},{n:'Patient Sight',e:{crit:.03,accP:.04}},{n:'Called Again',e:{crit:.04,critdmg:12,critX:.04}},{n:'Trick Shot',e:{twice:.05,accP:.03}},{n:'Spot the Gap',e:{accP:.05,counter:.04}},
  {n:'Laser Focus',e:{accP:.06,crit:.02}},{n:'Long Range',e:{accP:.05,trueP:.02}},{n:'Marksman',e:{accP:.05,critdmg:20,critX:.06}},{n:'Ricochet',e:{twice:.04,accP:.03}},{n:'Bead On It',e:{accP:.05,fin:.1}},{n:'Trained Eye',e:{accP:.03,accDmg:.005}}],
 [{n:'Footwork',e:{evaP:.08}},{n:'Slip the Punch',e:{evaP:.04,rip:.1}},{n:'Fast Hands',e:{spd:.04,evaP:.03}},{n:'Duck and Weave',e:{evaP:.04,counter:.05}},{n:'Cheeky Jab',e:{rip:.08,twice:.04}},{n:'Breather',e:{dodgeheal:1,evaP:.03}},
  {n:'Slipstream',e:{evaP:.06,spd:.02}},{n:'Shadow',e:{evaP:.04,evaDmg:.01}},{n:'Parkour Roll',e:{evaP:.05,dodgeheal:1}},{n:'Fleet Foot',e:{spd:.05}},{n:'Hit the Deck',e:{evaP:.05,blk:.01}},{n:'Tag Out',e:{evaP:.03,evaDmg:.01}}],
 [{n:'Bargain Bin',e:{loot:.08}},{n:'Tips Jar',e:{coin:2,xp:.04}},{n:'Second-Hand Expert',e:{gearx:.05}},{n:'Overtime Pay',e:{xp:.08}},{n:'Sticky Fingers',e:{steal:.01,loot:.04}},{n:'Scrap Merchant',e:{matx:.15,coin:1}},
  {n:'Car Boot King',e:{loot:.05,gearx:.03}},{n:'Loose Change',e:{coin:2,loot:.04}},{n:'Pawn Shop Regular',e:{coin:3,gearx:.03}},{n:'Dumpster Royalty',e:{loot:.06,matx:.08}},{n:'Self-Taught',e:{xp:.06,skp:.04}},{n:'Odd Jobs',e:{coin:2,xp:.04}}],
 [{n:'Plated',e:{defP:.08}},{n:'Spiked Collar',e:{thornsArm:.2,defP:.03}},{n:'Riot Gear',e:{blk:.02,defP:.03,retal:.06}},{n:'Sandbagged',e:{shieldP:.03,defP:.03}},{n:'Stunning Shove',e:{stun:.04,defP:.03}},{n:'Rebar',e:{defP:.05,hpP:.02}},
  {n:'Bricklayer',e:{defP:.04,defHp:2}},{n:'Shield Up',e:{defP:.04,blk:.015}},{n:'Breeze Block',e:{defP:.05,thornBleed:.05}},{n:'Bouncer Stance',e:{defP:.04,stun:.02}},{n:'Layered Up',e:{defP:.04,hpP:.03}},{n:'Doorframe',e:{blk:.02,hp:40}}],
 [{n:'Big Lungs',e:{hpP:.08}},{n:'Second Plate',e:{killhealP:.01,hpP:.03}},{n:'A Good Night’s Sleep',e:{regenP:.00067,regen:.5,hpP:.03}},{n:'Blood Bank',e:{regenP:.001,regen:1,hpP:.03}},{n:'Blood Pudding',e:{bleedC:.06,hpP:.03}},{n:'Thick Neck',e:{hpP:.05,defP:.02}},
  {n:'Marathon Lungs',e:{hpP:.06,regenP:.00033,regen:.5}},{n:'Hard to Kill',e:{hpP:.05,regenP:.00033,regen:.5}},{n:'Lard',e:{hpP:.06,defP:.02}},{n:'Fry-Up',e:{hpP:.04,killhealP:.005}},{n:'Steady Pulse',e:{hpP:.04,regenP:.00033,regen:.5}},{n:'Bear Hug',e:{hpP:.04,bleedHp:.003}}]];
const CT_SPEC=[
 [{n:'Deep Cuts',e:{bleedP:.2}},{n:'Rusty Edge',e:{bleedC:.08,bleedSpd:.15}},{n:'Overkill',e:{mom:.1}},{n:'Armour Breaker',e:{trueP:.05}},{n:'Bruise',e:{stun:.03,dmgP:.02}},{n:'Bloody Knuckles',e:{ls:.005,dmgP:.02}},{n:'Workout Plan',e:{xp:.06}},{n:'Chain Swing',e:{twice:.06}},{n:'Nasty Splinter',e:{bleedP:.15,bleedC:.04}},{n:'Split Lip',e:{bleedC:.05,dmgP:.02}}],
 [{n:'Through and Through',e:{trueP:.06}},{n:'Hairline Crack',e:{apen:.05}},{n:'Venom Tip',e:{psn:.06,psnP:.2}},{n:'Extra Dose',e:{psnMax:1,psnP:.1}},{n:'Gut Shot',e:{bleedC:.06,bleedP:.1}},{n:'Sixth Sense',e:{accDmg:.01}},{n:'Cool Head',e:{rgain:.1}},{n:'Steady Breath',e:{skp:.1}},{n:'Hollow Point',e:{trueP:.02,ls:.005}},{n:'Nerves of Steel',e:{rgain:.08,skp:.05}}],
 [{n:'In and Out',e:{rip:.1}},{n:'Cheap Trick',e:{counter:.05}},{n:'Pins and Needles',e:{psn:.05,psnSpd:.15}},{n:'Ankle Breaker',e:{evaP:.05}},{n:'Daze',e:{stun:.04}},{n:'Adrenaline Rush',e:{rgain:.12}},{n:'Light Snack',e:{dodgeheal:1}},{n:'Kinetic Feet',e:{evaDmg:.02}},{n:'Poisoned Pin',e:{psn:.06,psnMax:1,psnSpd:.1}},{n:'Whiplash',e:{stun:.03,rip:.05}}],
 [{n:'Polish It Up',e:{gearx:.06}},{n:'Lucky Day',e:{loot:.08}},{n:'Penny Pincher',e:{coin:3}},{n:'Night Course',e:{xp:.1}},{n:'Scrapheap',e:{matx:.15}},{n:'Cheat Sheet',e:{skp:.1}},{n:'Big Brain',e:{rgain:.1}},{n:'Sticky Hands',e:{steal:.01}},{n:'Lucky Penny',e:{coin:2,loot:.03}},{n:'Free Samples',e:{rgain:.08,loot:.03}}],
 [{n:'Cactus',e:{thornsArm:.2,retal:.05}},{n:'Hard Head',e:{stun:.03,defP:.02,retal:.06}},{n:'Grudge',e:{rgain:.12}},{n:'Steel Toe',e:{trueP:.04}},{n:'Bulwark Stance',e:{blk:.02}},{n:'Sandbag Wall',e:{shieldP:.03}},{n:'Rusty Barbs',e:{thornBleed:.15}},{n:'Hard Graft',e:{skp:.1}},{n:'Razor Collar',e:{thornsArm:.15,thornBleed:.1}},{n:'Unbudging',e:{rgain:.1,defP:.02}}],
 [{n:'Warm Blanket',e:{regenP:.001,regen:1}},{n:'Hearty',e:{killhealP:.01}},{n:'Snack Break',e:{regenP:.00067,regen:.5}},{n:'Thick Blood',e:{bleedP:.2,bleedC:.05}},{n:'Deep Sleep',e:{regenP:.00067,regen:.5}},{n:'Sore Loser',e:{rgain:.12}},{n:'Blood Pressure',e:{bleedHp:.005,bleedC:.05}},{n:'Iron Gut',e:{skp:.1}},{n:'Plaster Cast',e:{regenP:.00033,regen:.5,hpP:.02}},{n:'Pulse in the Wound',e:{bleedHp:.004,bleedSpd:.15}}]];
/* E0 part 5 (17.12.2026): own notables for the pure classes' second and third sector (they were "II" copies, ×1.3, of the first sector's).
   Per direction: CT_NOT3 = 2 notables for sector 2, then 7 for sector 3; CT_SPEC3 = 2 specialty notables for sector 2, then 6 for sector 3.
   About as strong as the old copies, some trade a part for the newer values (more, attack speed, regeneration, resistances). Scrounging gives fewer coins (B7). */
const CT_NOT3:{n:string,e:Dict}[][]=[
 [{n:'Pry Bar',e:{dmgP:.04,apen:.04,md:.02}},{n:'Skip-Lid Slam',e:{dmgP:.04,mom:.1}},
  {n:'Final Notice',e:{dmgP:.035,fin:.2}},{n:'Rusty Railing',e:{bleedC:.12,bleedP:.25}},{n:'One-Two',e:{twice:.06,aspd:.03}},{n:'Breeze-Block Curl',e:{dmgP:.03,md:.04}},
  {n:'Forearm Veins',e:{dmgP:.04,hpP:.025}},{n:'Forehead First',e:{dmgP:.04,stun:.025}},{n:'Sneaky Jab',e:{dmgP:.04,crit:.025}}],
 [{n:'Bifocals',e:{accP:.06,ma:.03,critX:.04}},{n:'Stress Fracture',e:{accP:.05,apen:.05}},
  {n:'Measuring Tape',e:{crit:.04,accP:.05}},{n:'Told You Twice',e:{crit:.05,critdmg:15,critX:.05}},{n:'Bank Shot',e:{twice:.06,accP:.04}},{n:'Sightline',e:{accP:.06,counter:.05}},
  {n:'Squint',e:{accP:.06,ma:.03,crit:.02}},{n:'Telephoto',e:{accP:.06,trueP:.025}},{n:'Dartboard Champion',e:{accP:.06,critdmg:25,critX:.07}}],
 [{n:'Light Trainers',e:{evaP:.07,me:.03}},{n:'Bob Under',e:{evaP:.05,rip:.13}},
  {n:'Snappy Hands',e:{aspd:.05,evaP:.04}},{n:'Weave Through Traffic',e:{evaP:.05,counter:.065}},{n:'Flick',e:{rip:.1,twice:.05}},{n:'Catch Your Wind',e:{dodgeheal:1,evaP:.04,regenI:.04}},
  {n:'Tailwind',e:{evaP:.07,aspd:.02}},{n:'Afterimage',e:{evaP:.05,evaDmg:.013}},{n:'Vault the Railing',e:{evaP:.065,dodgeheal:1}}],
 [{n:'Clearance Rack',e:{loot:.1,dmgP:.02}},{n:'Cash-in-Hand Shift',e:{xp:.06,coin:1}},
  {n:'Price Gun',e:{gearx:.07}},{n:'Unpaid Overtime',e:{xp:.1}},{n:'Lost and Found',e:{steal:.013,loot:.05}},{n:'Copper Pipe Haul',e:{matx:.2,dmgP:.02}},
  {n:'Flea Market Dawn',e:{loot:.065,gearx:.04}},{n:'Bus-Fare Jar',e:{coin:1,loot:.05,dmgP:.02}},{n:'Repair Café',e:{gearx:.06,dmgP:.03}}],
 [{n:'Hard-Wearing',e:{defP:.07,mr:.03}},{n:'Barbed Wire Trim',e:{thornsArm:.26,defP:.04}},
  {n:'Fire Door',e:{blk:.025,defP:.04,retal:.08}},{n:'Flood Barrier',e:{shieldP:.04,defP:.04}},{n:'Shoulder Check',e:{stun:.05,defP:.04}},{n:'Reinforced Concrete',e:{defP:.06,hpP:.025,resA:.03}},
  {n:'Roughcast',e:{defP:.05,defHp:2.5}},{n:'Bin Lid Up',e:{defP:.05,blk:.02}},{n:'Pebbledash',e:{defP:.065,thornBleed:.065}}],
 [{n:'Barrel Chest',e:{hpP:.07,mh:.03}},{n:'Seconds, Please',e:{killhealP:.013,hpP:.04}},
  {n:'Lie-In',e:{regenP:.0008,regen:.6,regenI:.05,hpP:.03}},{n:'Electrolytes',e:{regenP:.0012,regen:1.2,hpP:.04}},{n:'Black Pudding Butty',e:{bleedC:.08,hpP:.04}},{n:'Bull Neck',e:{hpP:.065,defP:.025}},
  {n:'Stair Climber',e:{hpP:.075,regenP:.0004,regen:.6}},{n:'Tough Old Boot',e:{hpP:.06,regenI:.06,resA:.03}},{n:'Comfort Food',e:{hpP:.075,defP:.025}}]];
const CT_SPEC3:{n:string,e:Dict}[][]=[
 [{n:'Splintered Broom',e:{bleedP:.26}},{n:'Corroded Pipe',e:{bleedC:.1,bleedSpd:.2}},
  {n:'Carry Through',e:{mom:.13}},{n:'Bone Bruise',e:{trueP:.065}},{n:'Ringing Ears',e:{stun:.035,dmgP:.025}},{n:'Split Knuckles',e:{ls:.006,dmgP:.025}},{n:'Leg Day',e:{xp:.06,hpP:.02}},{n:'Backhand',e:{twice:.06,aspd:.02}}],
 [{n:'Clean Exit',e:{trueP:.075}},{n:'Hairline Fault',e:{apen:.065}},
  {n:'Wasp Sting',e:{psn:.075,psnP:.25}},{n:'Second Bottle',e:{psnMax:1,psnP:.13}},{n:'Low Blow',e:{bleedC:.075,bleedP:.13}},{n:'Gut Feeling',e:{accDmg:.013}},{n:'Slow Exhale',e:{rgain:.13}},{n:'Muscle Memory',e:{skp:.13}}],
 [{n:'Hit and Hide',e:{rip:.13}},{n:'Dirty Feint',e:{counter:.065}},
  {n:'Drawing Pin',e:{psn:.065,psnSpd:.2}},{n:'Wrong-Foot',e:{evaP:.065}},{n:'Dizzy Spell',e:{stun:.05}},{n:'Pulse Racing',e:{rgain:.15}},{n:'Pocket Raisins',e:{dodgeheal:1,regenI:.03}},{n:'Spring-Loaded',e:{evaDmg:.026}}],
 [{n:'Elbow Grease',e:{gearx:.08}},{n:'Four-Leaf Receipt',e:{loot:.1}},
  {n:'Penny Jar',e:{coin:2,xp:.03}},{n:'Library Card',e:{xp:.13}},{n:'Shiny Things',e:{matx:.2}},{n:'Crib Notes',e:{skp:.13}},{n:'Crossword Habit',e:{rgain:.13}},{n:'Quiet Pockets',e:{steal:.013}}],
 [{n:'Nettle Patch',e:{thornsArm:.26,retal:.065}},{n:'Thick Skull',e:{stun:.04,defP:.025,retal:.08}},
  {n:'Simmering',e:{rgain:.15}},{n:'Toe-Cap Kick',e:{trueP:.05}},{n:'Brace for It',e:{blk:.026}},{n:'Damp-Proof Course',e:{shieldP:.04}},{n:'Thorn Hedge',e:{thornBleed:.2}},{n:'Night Porter',e:{skp:.13}}],
 [{n:'Duvet Day',e:{regenP:.0013,regen:1.2}},{n:'Clean Plate',e:{killhealP:.013}},
  {n:'Tea Break',e:{regenP:.0008,regen:.6,regenI:.03}},{n:'Iron Supplements',e:{bleedP:.26,bleedC:.065}},{n:'Power Snooze',e:{regen:.6,regenI:.1}},{n:'Sulk',e:{rgain:.15}},{n:'High Blood Pressure',e:{bleedHp:.0065,bleedC:.065}},{n:'Lead Lining',e:{skp:.13}}]];
const CT_CROSS=[['Bench Press','Deadlift','Clean and Jerk'],['Spirit Level','Plumb Line','Vanishing Point'],['Shuttle Run','Hopscotch','Fire Drill'],['Car Boot Haul','Skip Find','Charity Shop Gem'],['Double Glazing','Cavity Wall','Steel Door'],['Sunday Roast','Full English','Hot Bath']];
const CT_MAIN=['dmgP','accP','evaP','loot','defP','hpP'];
const CT_PAIR={'0-1':[['Measured Punch'],['Clean Contact',{crit:.03}]],'0-2':[['Jab and Move'],['Scuffle',{twice:.04}]],'0-3':[['Rough Trade'],['Bin Fight',{coin:2}]],'0-4':[['Shoulder Charge',{spd:.05,mh:.15}],['Hard Hat',{thornsArm:.08,mr:.25}]],'0-5':[['Gym Membership'],['Protein Shake',{ls:.005}]],
 '1-2':[['Running Shot'],['Light Trigger',{evaDmg:.01,accDmg:.005}]],'1-3':[['Price Spotter'],['Keen Bargain',{xp:.05}]],'1-4':[['Lookout Post'],['Steady Stance',{blk:.015}]],'1-5':[['Night Vision'],['Patient Watch',{regenP:.00033,regen:.5}]],
 '2-3':[['Fast Change'],['Market Dash',{loot:.05}]],'2-4':[['Shove Past'],['Padded Trainers',{evaDmg:.015,defDmg:.01,counter:.05,scratch:.3}]],'2-5':[['Cardio'],['Second Lap',{dodgeheal:1}]],'3-4':[['Squatter’s Rights',{accP:.08,defDmg:.02,mh:.15}],['Found Plywood',{defDmg:.04,matx:.05,mr:.15}]],
 '3-5':[['Pantry Raid',{mh:.15,mr:.25}],['Foraged Lunch',{killhealP:.005,dmgP:.03,hpdmg:.01}]],'4-5':[['Thick Coat'],['Hot Water Bottle',{shieldP:.02}]]};
/* 0.124 (Ari): Wrecking Ball damage ×1.35 (was 1.5), Haymaker ×1.65 (was 2), Last Stand ×1.25 (was 1.5); Rusty Nail 5% Tetanus; Adrenaline and Pain Is Fuel give % damage per 1% missing HP (adrP); Expired Gym Membership +6% Accuracy; Exploit crits deal 15% more (critX); Spotter first hit +10% (openP); Pinpoint crits +50 */
/* 0.124 (Ari): pure Slugger keystones cost more: Swing for the Fences Accuracy ×0.75, Heavy Bag Rounds attacks 15% slower, so a Slugger wants Accuracy, Hustle speed or Tetanus */
/* 0.124 (Ari): Muscle damage in the classes about 25% lower (class bonus, small talents, notables, keystones); the talent web is unchanged */
const CT_KEY={0:[['Swing for the Fences',{md:.25,ma:-.25,lowf:1}],['Heavy Bag Rounds',{md:.2,mi:.15}],['Glass Jaw',{md:.2,mh:-.15}]],
 1:[['Dead Eye',{ma:.3,mi:.1}],['Scope',{crit:.1,me:-.15}],['Bullseye Every Time',{ma:.25,mh:-.1}]],
 2:[['Gone in a Flash',{me:.3,mr:-.3}],['Light on Your Feet',{mi:-.12,mh:-.1}],['Untouchable Afternoon',{me:.2,md:-.1}]],
 3:[['Pockets Everywhere',{loot:.3,md:-.1}],['Cash Only',{mc:.5,mh:-.08}],['Clipboard Tourist',{xp:.25,me:-.1}]],
 4:[['Not on the List',{mr:.35,mi:.12}],['The Stare',{stun:.1,mr:.15,me:-.15}],['Velvet Rope',{blk:.05,mr:.1,md:-.1}]],
 5:[['Cockroach',{mh:.3,md:-.12}],['Iron Constitution',{regenP:.002,regen:2,mh:.1,me:-.15}],['Last One Standing',{killhealP:.03,mh:.15,mi:.08}]],
 '0-1':[['Wind-Up',{md:.2,mi:.12}],['Read the Swing',{ma:.25,mh:-.1}],['Home Run',{md:.15,ma:.15,me:-.2}]],
 '0-2':[['Haymaker Hour',{md:.2,mr:-.2}],['Bob and Weave',{me:.25,md:-.08}],['Pub Car Park',{md:.15,me:.15,mh:-.15}]],
 '0-3':[['Scrap-Metal Fists',{md:.2,mc:-.2}],['Shakedown',{mc:.4,loot:.15,mh:-.1}],['Salvage Rights',{dmgP:.09,loot:.15,me:-.1}]],
 '0-4':[['Demolition',{md:.2,me:-.15}],['Reinforced Front',{mr:.3,mh:.2,mi:.05}],['Wrecking Crew',{md:.15,mr:.15,mh:.1}]], /* 14.12.2026 (Lutz): Bulldozer attacks less slowly (Reinforced Front mi .1 → .05, Wrecking Crew no longer slower, Demolition Evasion −25% → −15%, Shoulder Charge 5% faster); 14.12.2026 (Lutz): more survival vs Chair Eileen (Max HP and Armour on Shoulder Charge, Hard Hat, Reinforced Front, Wrecking Crew) */
 '0-5':[['Title Shot',{md:.2,mh:-.12}],['Twelve Rounds',{mh:.25,mi:.08}],['Purse Split',{md:.15,mh:.15,me:-.15}]],
 '1-2':[['Hit and Run',{ma:.25,mr:-.2}],['Feet First',{me:.25,md:-.1}],['Snapshot',{mi:-.1,ma:.1,mh:-.12}]],
 '1-3':[['Wanted Poster',{ma:.25,mc:-.15}],['Reward Money',{mc:.4,xp:.1,md:-.08}],['Dead or Alive',{crit:.06,loot:.15,mh:-.1}]],
 '1-4':[['Overwatch',{ma:.25,mi:.1}],['Hold the Post',{mr:.3,me:-.15}],['Checkpoint',{ma:.15,mr:.15,md:-.1}]],
 '1-5':[['Long Night',{ma:.25,mh:-.1}],['Thermos',{mh:.25,md:-.1}],['All Clear',{ma:.12,mh:.12,mi:.08}]],
 '2-3':[['Quick Hands',{mi:-.1,mc:-.15}],['Five-Pound Note',{mc:.4,me:-.1}],['Street Smart',{me:.15,loot:.15,md:-.1}]],
 '2-4':[['Take the Hit',{mr:.3,defDmg:.04,me:-.2,scratch:.2}],['Sidestep',{me:.25,evaDmg:.03,md:-.05}],['Escort Duty',{me:.15,mr:.15,counter:.15,mi:.05,scratch:.2}]], /* 0.122: Bodyguard hits back */
 '2-5':[['Next-Day Delivery',{mi:-.1,mh:-.12}],['Long Route',{mh:.25,me:-.1}],['Signed For',{me:.12,mh:.12,md:-.1}]],
 '3-4':[['Possession',{mr:.2,defDmg:.06,mh:.15,mc:-.15}],['Nine-Tenths',{loot:.2,gearx:.15,md:-.05}],['Boarded Windows',{mr:.15,mh:.15,thornsArm:.4,mi:.08}]], /* 0.122: Squatter gets damage from Armour and thorns; 14.12.2026 (Lutz): more of it (Possession 8% → 12%, Squatter's Rights 2% → 4%, Found Plywood 5% → 8%); 14.12.2026 (Lutz): more survival (Max HP on Squatter's Rights, Possession, Boarded Windows; Armour on Found Plywood) */
 '3-5':[['Wild Garlic',{mh:.35,mr:.15,mc:-.15}],['Full Basket',{loot:.25,me:-.1}],['Hedge Feast',{mh:.12,mr:.2,xp:.15,md:-.05}]] /* 14.12.2026 (Lutz): Forager turns its big Max HP into damage (Foraged Lunch +3% damage, +1.5% of Max HP per hit), Hedge Feast damage −10% → −5%; 14.12.2026 (Lutz): more survival (Pantry Raid Max HP + Armour, Wild Garlic Max HP 25% → 35% + Armour, Hedge Feast Armour) */,
 '4-5':[['Unstoppable',{mh:.25,mi:.1}],['Tank Treads',{mr:.3,me:-.2}],['Steamroller',{mr:.15,mh:.15,md:-.12}]]};
/* special keystones: one rule each, no drawback (k_* flags, read in stats(), the gear loop and combat) */
const CKS={dual:{n:'Dual Wield',e:{k_dual:1},d:'A main-hand weapon can go in your off hand; its values count in full'},
 twoh:{n:'Two-Hander',e:{k_twoh:1},d:'Your main-hand values ×2.1 (a real two-handed weapon ×1.35); your off hand stays unused'},
 shieldw:{n:'Shield Wall',e:{k_shieldw:1},d:'Off-hand values ×2 (not for a weapon in your off hand), main-hand values ×0.5'},
 plague:{n:'Plague Rat',e:{k_plague:1},d:'Poison stacks up to 3 more times'},
 wound:{n:'Open Wound',e:{k_wound:1},d:'Tetanus deals its damage 50% slower but stacks 3 times'},
 bone:{n:'Bone Breaker',e:{trueP:.3},d:'30% of every hit comes on top as true damage (ignores Armour)'},
 iron:{n:'Iron Will',e:{k_iron:1},d:'Foes can no longer stun you'},
 exec:{n:'Executioner',e:{k_exec:1},d:'Normal foes below 15% HP drop at once'},
 quick:{n:'Quick Thinker',e:{k_quick:1},d:'Your skills cost 30% less'},
 spikes:{n:'Porcupine',e:{k_spikes:1},d:'Your thorns deal double damage'},
 full:{n:'Full Tank',e:{k_full:1},d:'Nerve, Rage and Mana start full against every new foe'},
 treasure:{n:'Treasure Hunter',e:{rare:1},d:'Rare foes turn up twice as often'}};
const CT_SK={0:['twoh','exec','bone'],1:['dual','plague','bone'],2:['dual','quick','iron'],3:['quick','full','treasure'],4:['shieldw','spikes','iron'],5:['full','iron','wound'],
 '0-1':['twoh','bone','exec'],'0-2':['dual','wound','quick'],'0-3':['exec','twoh','full'],'0-4':['twoh','spikes','iron'],'0-5':['twoh','wound','full'],
 '1-2':['dual','plague','quick'],'1-3':['plague','quick','bone'],'1-4':['shieldw','bone','iron'],'1-5':['wound','plague','full'],
 '2-3':['dual','quick','plague'],'2-4':['shieldw','iron','dual'],'2-5':['wound','full','quick'],'3-4':['spikes','shieldw','full'],'3-5':['treasure','full','wound'],'4-5':['spikes','iron','twoh']};
/* skills: Muscle, Aim and Hustle run on Nerve (hits and dodges), Thick Skin and Stamina on Rage (taking hits), Scrounging on Mana (fills over time).
   They fire on their own in a fight as soon as there is enough. fx: hit (mul × max damage; crit, tru = ignores Armour, n = hits), heal/shield (% Max HP),
   stun (foe attacks delayed), buff (k for s seconds), next (this foe gives more coins/loot/xp), steal, dot (poison stacks / Tetanus) */
const RES={nerve:{n:'Nerve',c:'#f2c14e',d:'fills when you land hits and dodge'},rage:{n:'Rage',c:'#e5484d',d:'fills when foes hit you (more for big hits), a little with every hit you land'},mana:{n:'Mana',c:'#6fb7ff',d:'fills on its own during a fight'}};
const DIR_RES=['nerve','nerve','nerve','mana','rage','rage'],RES_MAX=100,RES_GAIN={hit:6,dodge:8,mana:4,block:3,hurt:150,struck:5,rageHit:2},SKILL_GCD=1;
const SKILLS={
 haymaker:{n:'Haymaker Swing',r:'nerve',cost:40,fx:[{t:'hit',mul:2}]},flurry:{n:'Flurry',r:'nerve',cost:50,fx:[{t:'hit',mul:1,n:3}]},pump:{n:'Pump Up',r:'nerve',cost:45,fx:[{t:'buff',k:'dmg',v:.3,s:8}]},
 aimed:{n:'Aimed Shot',r:'nerve',cost:40,fx:[{t:'hit',mul:2.5,crit:1}]},pin:{n:'Pin Down',r:'nerve',cost:35,fx:[{t:'stun',n:1.5},{t:'hit',mul:1}]},focus:{n:'Focus',r:'nerve',cost:40,fx:[{t:'buff',k:'acc',v:.4,s:8}]},
 sidestep:{n:'Sidestep',r:'nerve',cost:40,fx:[{t:'buff',k:'eva',v:.4,s:6}]},jabs:{n:'Quick Jabs',r:'nerve',cost:45,fx:[{t:'hit',mul:.6,n:4}]},wind:{n:'Second Wind',r:'nerve',cost:50,fx:[{t:'heal',p:.15}]},
 appraise:{n:'Appraise',r:'mana',cost:60,fx:[{t:'next',k:'loot',x:2}]},haggle:{n:'Haggle',r:'mana',cost:50,fx:[{t:'next',k:'coin',x:3}]},nightclass:{n:'Night Class',r:'mana',cost:60,fx:[{t:'next',k:'xp',x:2}]},
 brace:{n:'Brace',r:'rage',cost:40,fx:[{t:'shield',p:.2}]},shove:{n:'Shove',r:'rage',cost:35,fx:[{t:'stun',n:2},{t:'hit',mul:1,tru:1}]},harden:{n:'Harden',r:'rage',cost:45,fx:[{t:'buff',k:'def',v:.5,s:8}]},
 helping:{n:'Second Helping',r:'rage',cost:40,fx:[{t:'heal',p:.2}]},bloodlust:{n:'Catch Your Breath',r:'rage',cost:50,fx:[{t:'buff',k:'regen',v:.02,s:8}]},bellow:{n:'Bellow',r:'rage',cost:45,fx:[{t:'hit',mul:2,tru:1}]},
 knockout:{n:'Knockout Shot',r:'nerve',cost:70,fx:[{t:'hit',mul:2.75,crit:1}]},vanish:{n:'Hit and Vanish',r:'nerve',cost:55,fx:[{t:'hit',mul:2},{t:'buff',k:'eva',v:.3,s:5}]},
 mugging:{n:'Mugging',r:'nerve',cost:55,fx:[{t:'hit',mul:2},{t:'next',k:'coin',x:2}]},ram:{n:'Battering Ram',r:'rage',cost:55,fx:[{t:'hit',mul:2,tru:1},{t:'stun',n:1}]},
 ragefist:{n:'Rage Fist',r:'rage',cost:50,fx:[{t:'hit',mul:2},{t:'heal',p:.1}]},trickshot:{n:'Trick Shot',r:'nerve',cost:55,fx:[{t:'hit',mul:1,n:3,crit:1}]},
 bounty:{n:'Bounty',r:'mana',cost:55,fx:[{t:'hit',mul:2},{t:'next',k:'loot',x:1.5}]},cover:{n:'Covering Fire',r:'rage',cost:50,fx:[{t:'stun',n:1.5},{t:'shield',p:.15}]},
 watch:{n:'Night Watch',r:'rage',cost:50,fx:[{t:'heal',p:.1},{t:'buff',k:'acc',v:.3,s:8}]},pocket:{n:'Pickpocket Run',r:'mana',cost:55,fx:[{t:'steal'},{t:'buff',k:'eva',v:.2,s:5}]},
 parry:{n:'Parry',r:'rage',cost:45,fx:[{t:'hit',mul:1.5,crit:1},{t:'buff',k:'eva',v:.3,s:6},{t:'buff',k:'def',v:.3,s:6}]},marathon:{n:'Marathon',r:'nerve',cost:50,fx:[{t:'heal',p:.1},{t:'buff',k:'spd',v:.25,s:8}]},
 barricade:{n:'Eviction Notice',r:'rage',cost:50,fx:[{t:'hit',mul:2.5,tru:1},{t:'shield',p:.15}]},forage:{n:'Forage',r:'mana',cost:50,fx:[{t:'heal',p:.15},{t:'next',k:'xp',x:1.5}]},
 avalanche:{n:'Avalanche',r:'rage',cost:60,fx:[{t:'hit',mul:2.25,tru:1}]},
 venom:{n:'Venom Spit',r:'mana',cost:45,fx:[{t:'dot',psn:2}]},gash:{n:'Gash',r:'nerve',cost:40,fx:[{t:'hit',mul:1.5},{t:'dot',bleed:1}]},
 /* E6 part 2: skills that come from skill gems (GEMS[..].sk in 07c-gems.ts); a little dearer than class skills, since any class can use them */
 cargohook:{n:'Cargo Hook',r:'nerve',cost:60,fx:[{t:'hit',mul:1.5},{t:'stun',n:1}]},gullraid:{n:'Seagull Raid',r:'nerve',cost:65,fx:[{t:'hit',mul:.6,n:3,crit:1}]},
 airhorn:{n:'Air Horn',r:'rage',cost:55,fx:[{t:'stun',n:2},{t:'buff',k:'def',v:.25,s:6}]},ballast:{n:'Dump the Ballast',r:'rage',cost:60,fx:[{t:'hit',mul:1.8,tru:1},{t:'heal',p:.06}]},
 thermos:{n:'Thermos Top-Up',r:'mana',cost:65,fx:[{t:'heal',p:.15},{t:'shield',p:.08}]},lasthour:{n:'Last-Hour Rush',r:'mana',cost:60,fx:[{t:'buff',k:'spd',v:.2,s:8}]}};
const DIR_SK=[['haymaker','flurry','pump'],['aimed','pin','focus'],['sidestep','jabs','wind'],['appraise','haggle','nightclass'],['brace','shove','harden'],['helping','bloodlust','bellow']];
const HY_SK={'0-1':'knockout','0-2':'vanish','0-3':'mugging','0-4':'ram','0-5':'ragefist','1-2':'trickshot','1-3':'bounty','1-4':'cover','1-5':'watch','2-3':'pocket','2-4':'parry','2-5':'marathon','3-4':'barricade','3-5':'forage','4-5':'avalanche'};
const BUFF_N={dmg:'damage',acc:'Accuracy',eva:'Evasion',def:'Armour',spd:'attack speed',ls:'lifesteal',regen:'of your Max HP per second'};
function skillFx(f){return f.t==='hit'?`${f.n?f.n+' hits':'a hit'} for ${f.mul}× your max damage${f.crit?', always critical':''}${f.tru?', ignoring Armour':''}`:f.t==='heal'?`heals ${pct(f.p)} of your Max HP`:f.t==='shield'?`a shield of ${pct(f.p)} of your Max HP`:f.t==='stun'?`the foe’s next attack comes ${f.n}× its attack time later`
 :f.t==='buff'?`+${pct(f.v)} ${BUFF_N[f.k]} for ${f.s}s`:f.t==='next'?`this foe gives ${f.x}× ${f.k==='xp'?'XP':f.k==='coin'?'coins':'item drops'}`:f.t==='steal'?'steals an item from the foe':f.t==='dot'?(f.psn?`${f.psn} poison stacks`:'starts Tetanus'):''}
const skillDesc=id=>{const k=SKILLS[id];return `${k.n} (${k.cost} ${RES[k.r].n}): ${k.fx.map(skillFx).join(', then ')}`};
const CT_END={per:.004}; /* Overtime: after the whole class tree, every further point adds 0.4% to each main stat of the class (0.6% for a pure class) */
const clsDirs=k=>String(k).split('-').map(Number);
const clsName=k=>CLASSES[k]||'No class';
const clsCol=k=>{const d=clsDirs(k);return BR[d[0]].c};
const clsRes=k=>[...new Set(clsDirs(k).map(i=>DIR_RES[i]))];
function clsRootE(k){const d=clsDirs(k),e={},f=d.length>1?CLASS_MIX:CLASS_PURE;for(const i of d)for(const[x,v]of Object.entries(CLASS_E[i]))e[x]=(e[x]||0)+v*f;for(const[x,v]of Object.entries(CT_ROOT[k]||{}))e[x]=(e[x]||0)+v;return e}
function clsEndE(k,n){const d=clsDirs(k),e={};if(!n)return e;for(const i of d)e[CT_MAIN[i]]=(e[CT_MAIN[i]]||0)+n*CT_END.per*(d.length>1?1:1.5);return e}
const clsSkillIds=k=>{const d=clsDirs(k);return d.length>1?[DIR_SK[d[0]][d[1]%3],DIR_SK[d[1]][d[0]%3],HY_SK[k]]:DIR_SK[d[0]]};
/* builds one class tree (0.109): round, three sectors of 120° (pure: all in its direction, the second and third with their own notables from CT_NOT3/CT_SPEC3;
   hybrid: one per direction and a mixed one). Each sector: first triangle, two small wheels with notables, a triangle of per-level talents,
   the skill wheel, wheels with notables and specialty notables, two flat wheels, the keystone wheel; between two sectors a bridge wheel with a
   special keystone and an outer crossroad wheel. At most CT_TRAVEL travel talents (flat values) between two clusters. */
const CTC={},CU=61.6,CT_TRAVEL=3;
/* cluster plan per sector: id, shape, distance, angle offset, linked from, slots (index: R = notable from the sector's list, S = specialty, K = keystone, SK = skill, X = special keystone, C = crossroad) */
const CT_PLAN=[
 {id:'c0',t:'tri',r:2.6,o:0,from:['R'],kind:'first'},
 {id:'c1',t:'w6',r:5.3,o:-24,from:['c0'],sl:{3:'R0'}},
 {id:'c2',t:'w6',r:5.3,o:24,from:['c0'],sl:{3:'R1'}},
 {id:'c3',t:'tri',r:7.7,o:0,from:['c1','c2'],kind:'lv'},
 {id:'sk',t:'w8',r:10,o:0,from:['c3'],sl:{4:'SK',2:'S0'}},
 {id:'c4',t:'w8',r:10.2,o:-36,from:['c1'],sl:{3:'R2',5:'S1'}},
 {id:'c5',t:'w8',r:10.2,o:36,from:['c2'],sl:{3:'R3',5:'S2'}},
 {id:'c6',t:'w10',r:13.9,o:0,from:['sk'],sl:{3:'R4',7:'S3'}},
 {id:'c7',t:'w6',r:13.6,o:-42,from:['c4'],kind:'flat'},
 {id:'c8',t:'w6',r:13.6,o:42,from:['c5'],kind:'flat'},
 {id:'c9',t:'w8',r:17,o:-27,from:['c7','c6'],sl:{3:'R5'}},
 {id:'c10',t:'w8',r:17,o:27,from:['c8','c6'],sl:{5:'S3b'}},
 {id:'ky',t:'w10',r:20.6,o:0,from:['c9','c10'],sl:{5:'K',3:'R0b',7:'S0b'}},
 {id:'br',t:'w8',r:12.4,o:60,from:['c8','+c7'],sl:{4:'X'},kind:'bridge'},
 {id:'ob',t:'w6',r:18.2,o:60,from:['c10','+c9'],sl:{3:'C'},kind:'bridge'}];
function clsTree(k){if(CTC[k])return CTC[k];const d=clsDirs(k),hy=d.length>1,N2=({} as Dict),E2=[],ADJ2={},link=(a,b)=>{E2.push([a,b]);(ADJ2[a]=ADJ2[a]||[]).push(b);(ADJ2[b]=ADJ2[b]||[]).push(a)};
 const at=(r,a)=>({x:r*CU*Math.cos(a*Math.PI/180),y:r*CU*Math.sin(a*Math.PI/180)}),put=(id,p,kind,n,e,c,extra?)=>{N2[id]={id,x:Math.round(p.x),y:Math.round(p.y),k:kind,n,e,c,...extra};return id};
 put('R',{x:0,y:0},'start',clsName(k),clsRootE(k),'#f2c14e');
 const secs=hy?[d[0],d[1],'mix']:[d[0],d[0],d[0]],sks=clsSkillIds(k),dirs=b=>b==='mix'?d:[b],col=b=>b==='mix'?'#b9c7be':BR[b].c,nm=b=>b==='mix'?`${BR[d[0]].n} and ${BR[d[1]].n}`:BR[b].n;
 /* notables of a sector: R0..R5 (+R0b), S0..S3 (+S0b, S3b) */
 const NOT=(X,i):{n:string,e:Dict}=>CT_NOT[X][i%12],SPC=(X,i):{n:string,e:Dict}=>CT_SPEC[X][i%10],N3=X=>CT_NOT3[X],S3=X=>CT_SPEC3[X];
 const pick=(j,b)=>{if(b==='mix'){const A=d[0],B=d[1],oa=B*2,ob=A*2,P2=CT_PAIR[k],m={[CT_MAIN[A]]:.04,[CT_MAIN[B]]:.04};
   return{R:[{n:P2[0][0],e:P2[0][1]?mix(m,P2[0][1]):m},{n:P2[1][0],e:mix({[CT_MAIN[A]]:.03,[CT_MAIN[B]]:.03},P2[1][1])},NOT(A,oa+7),NOT(B,ob+7),NOT(A,oa+8),NOT(B,ob+8),NOT(A,oa+9)],S:[SPC(A,B+6),SPC(B,A+6),SPC(A,B+7),SPC(B,A+7),SPC(A,B+8),SPC(B,A+8)]}}
  if(hy){const P=b===d[0]?d[1]:d[0];return{R:[0,1,2,3,4,5,6].map(i=>NOT(b,P*2+i)),S:[0,1,2,3,4,5].map(i=>SPC(b,P+i))}}
  if(j===0)return{R:[0,1,2,3,4,5,6].map(i=>NOT(b,i)),S:[0,1,2,3,4,5].map(i=>SPC(b,i))};
  if(j===1)return{R:[7,8,9,10,11].map(i=>NOT(b,i)).concat(N3(b).slice(0,2)),S:[6,7,8,9].map(i=>SPC(b,i)).concat(S3(b).slice(0,2))};
  return{R:N3(b).slice(2),S:S3(b).slice(2)}};
 const CC:Dict={},rings=[];
 secs.forEach((b,j)=>{const a=-90+j*120,nt=pick(j,b),slotOf=s=>s==='R0b'?nt.R[6]:s==='S0b'?nt.S[4]:s==='S3b'?nt.S[5]:s[0]==='R'?nt.R[+s[1]]:nt.S[+s[1]];
  for(const pl of CT_PLAN){const sh=SHAPE[pl.t],C={...at(pl.r,a+pl.o),pl,j,b,mem:[]},key=j+pl.id;CC[key]=C;
   const ref0=pl.from[0]==='R'?{x:0,y:0}:pl.from[0][0]==='+'?at(CT_PLAN.find(q=>q.id===pl.from[0].slice(1)).r,a+120+CT_PLAN.find(q=>q.id===pl.from[0].slice(1)).o):at(CT_PLAN.find(q=>q.id===pl.from[0]).r,a+CT_PLAN.find(q=>q.id===pl.from[0]).o);
   const a0=Math.atan2(ref0.y-C.y,ref0.x-C.x),rr=sh.r*CU,j2=(j+1)%3,b2=secs[j2];
   for(let i=0;i<sh.n;i++){const ang=a0+i*2*Math.PI/sh.n,p={x:C.x+rr*Math.cos(ang),y:C.y+rr*Math.sin(ang)},id=key+'.'+i,s=pl.sl&&pl.sl[i];let c=col(b);
    if(s==='SK'){const sk=sks[j];put(id,p,'skill',SKILLS[sk].n,{skill:sk},RES[SKILLS[sk].r].c,{sk})}
    else if(s==='K'){const K=CT_KEY[k][j];put(id,p,'key',K[0],K[1],c)}
    else if(s==='X'){const X=CKS[CT_SK[k][j]];put(id,p,'special',X.n,X.e,'#d7ded9')}
    else if(s==='C'){const D1=dirs(b),D2=dirs(b2),e={};for(const x of D1)e[CT_MAIN[x]]=(e[CT_MAIN[x]]||0)+.04/D1.length;for(const x of D2)e[CT_MAIN[x]]=(e[CT_MAIN[x]]||0)+.04/D2.length;put(id,p,'notable',CT_CROSS[b==='mix'?d[0]:b][j],e,'#b9c7be')}
    else if(s){const x=slotOf(s);put(id,p,'notable',x.n,x.e,c)}
    else{/* small talents: which direction (mixed sectors and bridges alternate), which kind */
     const src=pl.kind==='bridge'?(i%2?b2:b):b,dd=dirs(src),dir=dd[i%dd.length],cc=pl.kind==='bridge'?'#b9c7be':c;
     if(pl.kind==='first')put(id,p,'small',BR[dir].n,CT_F0[dir],cc);
     else if(pl.kind==='lv'){const L=CT_LV[dir];put(id,p,'small',L.n,L.e,cc)}
     else if(pl.kind==='flat'){put(id,p,'small',BR[dir].n,CT_TR[dir][i%2],cc)}
     else put(id,p,'small',BR[dir].n,CT_SM[dir][(i+j)%4],cc)}
    C.mem.push(id)}
   C.mem.forEach((id,i)=>{if(sh.n>1)link(id,C.mem[(i+1)%sh.n])});if(sh.n>3)rings.push({x:Math.round(C.x),y:Math.round(C.y),r:Math.round(rr),c:pl.kind==='bridge'?'#b9c7be':col(b)})}});
 /* travel talents between clusters: flat values, at most CT_TRAVEL */
 const near=(C,pt)=>C.mem.filter(id=>N2[id].k==='small').reduce((bb,id)=>{const q=N2[id],dd=Math.hypot(q.x-pt.x,q.y-pt.y);return dd<bb[1]?[id,dd]:bb},[null,1e9])[0];
 for(const[key,C]of Object.entries(CC)){const{pl,j,b}=C;pl.from.forEach(r=>{const S2=r==='R'?null:r[0]==='+'?CC[(j+1)%3+r.slice(1)]:CC[j+r],A=S2?N2[near(S2,C)]:N2.R,Z=N2[near(C,S2||{x:0,y:0})],dist=Math.hypot(Z.x-A.x,Z.y-A.y),n=Math.min(CT_TRAVEL,Math.max(0,Math.round(dist/(.95*CU))-1));
  const b2=r[0]==='+'?secs[(j+1)%3]:b;let prev=A.id;
  for(let i=1;i<=n;i++){const t=i/(n+1),id=`${key}-${r}.${i}`,src=i%2?b:b2,dd=dirs(src),dir=dd[i%dd.length];put(id,{x:A.x+(Z.x-A.x)*t,y:A.y+(Z.y-A.y)*t},'small',BR[dir].n,CT_TR[dir][i%2],b===b2?col(b):'#b9c7be');link(prev,id);prev=id}
  link(prev,Z.id)})}
 return CTC[k]={N:N2,E:E2,ADJ:ADJ2,n:Object.keys(N2).length-1,rings,secs:secs.map((b,j)=>({a:-90+j*120,c:col(b),n:nm(b)}))}}
/* points per direction in the talent web (hybrid nodes count half) and the classes they allow */
function classPts(tree?){const p=[0,0,0,0,0,0];tree=tree||st.tree;for(const id in tree)if(tree[id]&&N[id]&&N[id].dr){const d=N[id].dr;for(const i of d)p[i]+=1/d.length}return p}
function clsOpts(tree?){const p=classPts(tree),top=Math.max(...p);if(top<=0)return[];const o=[0,1,2,3,4,5].sort((a,b)=>p[b]-p[a]),A=o[0],B=o[1],out=[0,1,2,3,4,5].filter(i=>p[i]>=top-1e-9).map(String);
 if(p[B]>0&&p[B]>=CLASS_HY*p[A]-1e-9)out.push(Math.min(A,B)+'-'+Math.max(A,B));return out}
const baseSpent=()=>Object.keys(st.tree).filter(k=>st.tree[k]&&k!=='S').length;
const clsActive=()=>!!st.cls&&baseSpent()>=TREE_CAP&&clsOpts().includes(st.cls);
const cSpent=()=>Object.keys(st.ctree||{}).filter(k=>st.ctree[k]&&k!=='R').length;
const cPool=()=>Math.max(0,st.lvl-1-TREE_CAP);
const cPts=()=>cPool()-cSpent()-(st.cend||0);
const respecCost=()=>Math.round(st.lvl*RESPEC_K);
const unlearnCost=()=>r2(st.lvl*UNLEARN_K);
function heroClass(){const p=classPts(),tot=p.reduce((a,b)=>a+b,0),act=clsActive();
 return{k:act?st.cls:null,n:act?clsName(st.cls):st.cls?clsName(st.cls)+' (inactive)':'No class yet',dirs:act?clsDirs(st.cls):null,p,tot,e:act?clsRootE(st.cls):null,d:act?CLASS_D[st.cls]:null}}
/* effects from the class tree, only while the class is active */
function classEffects():Dict{if(!clsActive())return null;const T=clsTree(st.cls),e={...clsRootE(st.cls)},put=x=>{for(const[k,v]of Object.entries(x))e[k]=(e[k]||0)+v};
 for(const id in st.ctree)if(st.ctree[id]&&id!=='R'&&T.N[id]&&!T.N[id].sk)put(T.N[id].e);put(clsEndE(st.cls,st.cend||0));return e}
function clsSkills(){if(!clsActive())return[];const T=clsTree(st.cls);return Object.values(T.N).filter(n=>n.sk&&st.ctree[n.id]).map(n=>n.sk)}
const cCanAlloc=id=>{const T=st.cls&&clsTree(st.cls);return!!T&&!st.ctree[id]&&cPts()>0&&(T.ADJ[id]||[]).some(x=>x==='R'||st.ctree[x])};
function cPathTo(id){const T=st.cls&&clsTree(st.cls);if(!T||!T.N[id]||st.ctree[id])return[];const prev={R:null},q=['R'];for(const x in st.ctree)if(st.ctree[x]){prev[x]=null;q.push(x)}
 for(let i=0;i<q.length;i++){const x=q[i];for(const y of T.ADJ[x]||[])if(!(y in prev)){prev[y]=x;q.push(y)}}if(!(id in prev))return[];const p=[];for(let x=id;x&&x!=='R'&&!st.ctree[x];x=prev[x])p.push(x);return p.reverse()}
const MULT_EFF={md:'Damage',mh:'Max HP',me:'Evasion',ma:'Accuracy',mr:'Armour',mi:'Attack time',mc:'Coins'};
Object.assign(EFF,{defDmg:v=>`Your hits deal +${pct(v)} of your Armour as extra damage`,evaDmg:v=>`Your hits deal +${pct(v)} of your Evasion as extra damage`,accDmg:v=>`Your hits deal +${pct(v)} of your Accuracy as extra damage`,defHp:v=>`+${+(+v).toFixed(2)} Max HP per point of Armour`,bleedSpd:v=>`Tetanus deals its damage ${pct(v)} faster`,psnP:v=>incT(v,'poison damage'),psnSpd:v=>`Poison deals its damage ${pct(v)} faster`,bleedHp:v=>`Tetanus bleeds +${pct(v)} of your Max HP per second`,thornBleed:v=>`${pct(v)} chance that your thorns start Tetanus (bleeds at least ${pct(THORN_BLEED)} of your thorns per second)`,skill:v=>`<b>Skill</b> · ${skillDesc(v)}`,trueP:v=>`${pct(v)} of every hit comes on top as true damage (ignores Armour)`,psnMax:v=>`Poison stacks ${v} more time${v===1?'':'s'}`,rgain:v=>incT(v,'Nerve, Rage and Mana gain'),skp:v=>incT(v,'skill strength')});
for(const X of Object.values(CKS))for(const k in X.e)if(k.startsWith('k_'))EFF[k]=()=>X.d;
for(const[k,n]of Object.entries(MULT_EFF))EFF[k]=v=>{const good=k==='mi'?v<0:v>0;return `<span class="${good?'':'down'}">${moreT(v,n==='Attack time'?'attack time':n)}</span>`};
(EFF as Dict).md=v=>`<span class="${v>0?'':'down'}">${moreT(v,'Damage')} (adds up with other damage keystones)</span>`; /* 0.130 (Ari): damage keystones add up */
const PORTALS=Object.values(N).filter(n=>n.k==='portal').map(n=>n.id);for(const a of PORTALS)for(const b of PORTALS)if(a!==b)ADJ[a].push(b); /* webSync() copies ADJ on its first run, after this line */

