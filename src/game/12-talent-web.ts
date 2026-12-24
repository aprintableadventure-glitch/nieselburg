/* ---------- talent web: a large PoE-style web, generated from data ----------
   Rebuilt 25.12.2026 (Lutz: keep the six directions, make the web more complex, like Path of Exile, to fit the newer bonuses and affixes):
   - every ring has a theme (WTH): its small talents, its icon and its mastery belong together (Tetanus ring: Tetanus talents);
   - masteries: a learned notable talent opens the coaster in the middle of its ring, where one point buys ONE of four effects;
     the same effect counts only once in the whole web, so a second ring of the same theme offers the other three;
   - three layouts (WEB_L), each used by two opposite directions, with wheels, open rings, side twigs and keystones at dead ends;
   - rings between two directions (WEB_X) hold hybrid keystones and notables. */
/* Per direction: n name, c colour, s/alt small talents on the ways (inner), so/soAlt the same from the outer rings on, f0 first three talents,
   lv per-level talents, W = rings of its layout: th theme, no notables in ring order ({key:1} = keystone) */
type WebNot={n:string,e:Dict,key?:number};type WebRing={th:string,no:WebNot[]};
const BR:{n:string,c:string,s:Dict,alt?:Dict,so?:Dict,soAlt?:Dict,f0?:Dict,lv:Dict,W:Dict<WebRing>}[]=[
 {n:'Muscle',c:'#f08a4b',s:{dmg:1},lv:{dmgL:.1},W:{
  a1:{th:'might',no:[{n:'Expired Gym Membership',e:{dmg:3,accP:.06}}]},a2:{th:'might',no:[{n:'Heavy Swing',e:{dmgP:.06,dmg:1}}]},
  b1:{th:'pen',no:[{n:'Can Opener',e:{pierce:2,apen:.05}},{n:'Knuckle Sandwich',e:{pierce:1,dmg:2,apen:.03}}]},b2:{th:'might',no:[{n:'Shopping-Bag Grip',e:{dmg:2,hp:10}},{n:'Brute Force',e:{dmgP:.075,dmg:2}}]},
  m:{th:'grit',no:[{n:'Crushing Blow',e:{critdmg:4,dmg:2}},{n:'Wrecking Ball',key:1,e:{apen:.4,dmg:5,wreck:1}},{n:'Pre-Workout',e:{dmg:4,ls:.015}}]},t1:{th:'tet',no:[{n:'Rust Never Sleeps',e:{dmg:2,bleedC:.04,bleedP:.15}}]},t2:{th:'over',no:[{n:'Swing Door',e:{dmg:2,stun:.05}}]},
  o0:{th:'grit',no:[{n:'Finishing Move',e:{fin:.3,dmg:4}},{n:'Adrenaline',e:{adrP:.005,hp:10}}]},o1:{th:'tet',no:[{n:'Rusty Nail',e:{bleedC:.05,dmg:2,bleedP:.2}}]},o2:{th:'over',no:[{n:'Momentum',e:{mom:.25,dmg:3}}]},
  o3:{th:'might',no:[{n:'Heavy Lifting',e:{dmgP:.11}},{n:'Bruiser',e:{dmgP:.045,hpP:.05}}]},o4:{th:'pen',no:[{n:'Splintered Knuckles',e:{dmg:4,pierce:2,apen:.04}},{n:'Follow-Through',e:{dmg:3,mom:.125}}]},
  o5:{th:'over',no:[{n:'Pallet Jack',e:{dmg:2,md:.06,critdmg:2}},{n:'Haymaker',key:1,e:{dmg:4,haymaker:1}},{n:'Protein Shake',e:{dmg:3,ls:.02,hpP:.06}}]},
  x1:{th:'tet',no:[{n:'Building Site Boots',e:{dmg:3,bleedC:.06,bleedSpd:.2}},{n:'Declined Booster',e:{dmg:2,bleedP:.35,bleedHp:.002}}]},
  x2:{th:'tricks',no:[{n:'Showing Off',e:{dmg:3,skp:.12}},{n:'Warm-Up Set',e:{dmgP:.04,rgain:.15}}]},
  k:{th:'tet',no:[{n:'Let It Fester',key:1,e:{bleedC:.15,bleedP:.75,md:-.2}}]}}},
 {n:'Aim',c:'#f2c14e',s:{acc:2},alt:{acc:1,critdmg:1},so:{acc:2,accP:.02},soAlt:{acc:1,critdmg:3,critX:.01},f0:{acc:2,crit:.01},lv:{accL:.2,dmgL:-.1},W:{ /* 0.130 (Ari): every second Aim talent gives flat crit damage (×1/3/5/7 outward), outer ones also +1% crit damage */
  a1:{th:'sight',no:[{n:'Keen Eye',e:{acc:6,crit:.05}},{n:'Steady Hands',e:{accP:.15}}]},b1:{th:'crit',no:[{n:'Bullseye',e:{critdmg:3,crit:.03}}]},b2:{th:'sight',no:[{n:'Pigeon’s Gaze',e:{acc:6,crit:.03}}]},
  d1:{th:'crit',no:[{n:'Arcade Champion',e:{crit:.06}},{n:'Pinpoint',e:{critdmg:50/3}}]},d2:{th:'pen',no:[{n:'Weak Spot',e:{pierce:1,acc:4,apen:.05}},{n:'Counterpunch',e:{acc:3,counter:.08}}]},k1:{th:'crit',no:[{n:'Headshot',key:1,e:{acc:12,crit:.05,hs:1}}]},
  p:{th:'open',no:[{n:'Opening Shot',e:{open:5,acc:6}},{n:'Combo Meter',e:{combo:1,acc:4}}]},e1:{th:'sight',no:[{n:'Reading Glasses',e:{accP:.18,ma:.08}},{n:'Night School',e:{xp:.15,acc:4}}]},
  e2:{th:'psn',no:[{n:'Pub Kitchen Darts',e:{acc:4,psn:.08,psnP:.15}},{n:'Slow-Acting',e:{acc:4,psnP:.3,psnSpd:.1}}]},
  f:{th:'crit',no:[{n:'Combo Meter II',e:{combo:2,acc:8}},{n:'Steady Aim',key:1,e:{acc:10,steady:1}},{n:'Spirit Level',e:{critdmg:10,critX:.1,crit:.02,acc:2}}]},g1:{th:'crit',no:[{n:'Laser Pointer',e:{accP:.15,crit:.03}},{n:'Dead Centre',e:{critdmg:12,critX:.05,acc:4,accP:.06}}]},g2:{th:'open',no:[{n:'Spotter',e:{acc:6,accP:.06,openP:.1}},{n:'Called It',e:{crit:.04,critdmg:8,critX:.05}}]},
  t1:{th:'crit',no:[{n:'Third Eye, on Prescription',e:{acc:4,crit:.03,critX:.05}}]},t2:{th:'pen',no:[{n:'Loose Screw',e:{acc:4,apen:.06}}]},
  t3:{th:'psn',no:[{n:'Double Dose',e:{acc:3,psnMax:1,psnP:.15}}]},t4:{th:'pen',no:[{n:'In One Ear, Out the Other',e:{acc:3,trueP:.04}}]},
  k2:{th:'psn',no:[{n:'Chemistry Set',key:1,e:{acc:4,psn:.15,psnP:.5,psnMax:2,md:-.2}}]}}},
 {n:'Hustle',c:'#5fb86c',s:{eva:2,evaP:.01},alt:{spd:.02,eva:1,dmg:1},so:{eva:2,evaP:.03},soAlt:{spd:.02,eva:1,evaP:.02},f0:{eva:2,spd:.02},lv:{evaL:.15},W:{
  a1:{th:'tempo',no:[{n:'Quick Feet',e:{eva:5,spd:.08,charge:.1}}]},a2:{th:'feet',no:[{n:'Clean Sneakers',e:{evaP:.12}}]},b0:{th:'feet',no:[{n:'Second Wind',e:{dodgeheal:2,eva:2}},{n:'Blur',e:{evaP:.18}}]},
  c1:{th:'tempo',no:[{n:'Energy Drink',e:{spd:.1}},{n:'Thumb Reflexes',e:{spd:.12,acc:2}}]},c2:{th:'back',no:[{n:'Cheap Shot',e:{eva:2,counter:.1}},{n:'Elbow First',e:{eva:2,counter:.05,rip:.1}}]},
  d1:{th:'feet',no:[{n:'Fare Dodger',e:{eva:10,dodgeheal:1}},{n:'Gap in the Fence',e:{evaP:.1,evaDmg:.006}}]},d2:{th:'claw',no:[{n:'Unclipped Nails',e:{eva:3,scratch:.12,scrP:.2}},{n:'Alley Cat',e:{eva:3,scratch:.08,dodgeheal:1}}]},
  k1:{th:'tempo',no:[{n:'Sugar Rush',key:1,e:{spd:.2,eva:4,sugar:1}}]},p:{th:'back',no:[{n:'Sidestep and Slap',e:{rip:.5,eva:6}},{n:'Double Tap',e:{twice:.15,spd:.06,aspd:.04}}]},
  f1:{th:'tempo',no:[{n:'Quick Turnaround',e:{resp:.3,eva:4}},{n:'Bus Sprint',e:{evaP:.14,aspd:.05}}]},f2:{th:'back',no:[{n:'Elbows Out',e:{eva:5,evaP:.06,counter:.06,evaDmg:.005,scratch:.1}},{n:'Slippery When Wet',e:{eva:6,evaP:.06,rip:.2,evaDmg:.01,scratch:.15}}]},
  e:{th:'feet',no:[{n:'Ticket Inspector Radar',e:{eva:6,me:.06,dodgeheal:1.5}},{n:'Ghost',key:1,e:{eva:8,ghost:1}},{n:'Parkour',e:{evaP:.25,evaDmg:.01}}]},g1:{th:'tempo',no:[{n:'Double Espresso',e:{spd:.08,eva:3,aspd:.06}},{n:'Rush Hour',e:{eva:4,aspd:.07,rgain:.08}}]},
  g2:{th:'claw',no:[{n:'Cat Flap',e:{eva:5,scratch:.12,scrP:.3}},{n:'Nine Lives, Six Left',e:{eva:4,me:.05,eslow:.04}}]},
  k2:{th:'claw',no:[{n:'Stray Cat Strut',key:1,e:{eva:4,scratch:.35,scrP:.8,evaDmg:.02,mh:-.2}}]},k3:{th:'feet',no:[{n:'Not Even There',key:1,e:{eva:6,untouch:1}}]}}},
 {n:'Scrounging',c:'#c58cf2',s:{coin:1,gearx:.008},alt:{loot:.05,dmg:1},lv:{stk:1},W:{ /* 14.12.2026 (Lutz): Scrounging small talents +0.8% gear values, every second +1 Damage (grows outward), so scroungers can fight */
  a1:{th:'finds',no:[{n:'Lucky Find',e:{loot:.2,coin:2,gearx:.16}}]},a2:{th:'coins',no:[{n:'Coins Under the Sofa',e:{coin:2,xp:.05}}]},
  b1:{th:'gear',no:[{n:'Magpie',e:{loot:.12,gearx:.24}},{n:'Dumpster Diver',e:{loot:.15,coin:1,gearx:.2}}]},b2:{th:'pantry',no:[{n:'Pocket Pantry',e:{brd:2,stk:1,coin:1,offh:1}},{n:'Packed Lunch',e:{brd:2,stk:2}}]},
  m:{th:'coins',no:[{n:'Haggler',e:{coin:3,xp:.05}},{n:'Working the System',key:1,e:{loot:.3,coin:3,brd:1,gearx:.2,wts:1}},{n:'Deposit Bottles',e:{coin:4,xp:.08}}]},t1:{th:'gear',no:[{n:'Borrowed Toolbox',e:{gearx:.12,matx:.1,dmg:1}}]},t2:{th:'study',no:[{n:'Evening Course',e:{xp:.05,dmg:2}}]},
  o0:{th:'study',no:[{n:'Shift Work',e:{offh:2,xp:.08}},{n:'Night Bus Reading',e:{xp:.1,matx:.15,dmg:1}}]},o1:{th:'finds',no:[{n:'Rumour Mill',e:{rare:1,loot:.1}}]},o2:{th:'coins',no:[{n:'Sock Drawer',e:{intr:.01,coin:2}}]},
  o3:{th:'finds',no:[{n:'Coupon Clipper',e:{coin:5,gearx:.08}},{n:'Bin Day',e:{loot:.1,matx:.15}}]},o4:{th:'pantry',no:[{n:'Lost Property',e:{loot:.1,gearx:.12}},{n:'Stash Spot',e:{brd:2,coin:2,xp:.06,offh:1}}]},
  o5:{th:'gear',no:[{n:'Skip Diving',e:{loot:.2,gearx:.4,rare:.1}},{n:'Hoarder',key:1,e:{coin:3,hoard:1}},{n:'Bottle Bank Run',e:{xp:.12,gearx:.2,dmg:2}}]},
  x1:{th:'gear',no:[{n:'Turned Inside Out',e:{gearx:.2,resA:.05,dmg:2}},{n:'Three-Coat Trick',e:{gearx:.12,hpP:.05,defP:.05}}]},
  x2:{th:'tricks',no:[{n:'Life Hack',e:{skp:.15,dmg:2}},{n:'Caffeine Budget',e:{rgain:.2,xp:.04,dmg:1}}]},
  k:{th:'gear',no:[{n:'Sunday Best',key:1,e:{gearx:.3,mh:-.12,me:-.12}}]}}},
 {n:'Thick Skin',c:'#6fb7ff',s:{def:1},alt:{def:1,thorns:1,dmg:1},f0:{def:1,thorns:1},lv:{defL:.05},W:{
  a1:{th:'plate',no:[{n:'Thick Hide',e:{def:3,hp:10,armdmg:.2}},{n:'Bin-Lid Shield',e:{def:1,blk:.05}}]},b1:{th:'spikes',no:[{n:'Thorny Hoodie',e:{thorns:3,thornsArm:.05,def:1}}]},b2:{th:'plate',no:[{n:'Iron Skin',e:{defP:.15}}]},
  d1:{th:'spikes',no:[{n:'Barbed-Wire Jacket',e:{thorns:5,thornsArm:.08}},{n:'Concrete Wall',e:{def:3,blk:.04,retal:.08}}]},d2:{th:'plate',no:[{n:'Bulwark',e:{def:2,hpP:.06}},{n:'Hold the Line',e:{def:2,regenP:.001,regen:1,regenI:.05}}]},k1:{th:'spikes',no:[{n:'Razor Wire',key:1,e:{thornsArm:.5,def:3,razor:1}}]},
  p:{th:'shield',no:[{n:'Zipped Hoodie',e:{shieldP:.05,def:2}},{n:'Bin-Lid Bash',e:{stun:.12,def:2}}]},e1:{th:'plate',no:[{n:'Steel-Toe Boots',e:{def:3,hp:6,armdmg:.3,mr:.05}},{n:'Wheelie-Bin Fort',e:{blk:.06,shieldP:.06,def:1}}]},
  e2:{th:'elem',no:[{n:'Rubber Soles',e:{def:2,resL:.12,hpP:.03}},{n:'Oven Gloves',e:{def:2,resF:.12,hpP:.03}}]},
  f:{th:'plate',no:[{n:'Scaffolding',e:{def:1,defP:.1,regenP:.001,regenI:.08}},{n:'Brick House',key:1,e:{def:4,hp:20,brick:1,defDmg:.2}},{n:'Load-Bearing Wall',e:{def:2,mr:.08,retal:.12}}]},g1:{th:'shield',no:[{n:'Barbed Fence',e:{thorns:8,thornsArm:.08,def:2,scratch:.15}},{n:'Riot Shield',e:{def:3,blk:.025,shield:6,resL:.12}}]},g2:{th:'elem',no:[{n:'Padded Everything',e:{defP:.1,hpP:.08,resC:.12}},{n:'Shrug It Off',e:{def:2,blk:.03,retal:.1}}]},
  t1:{th:'spikes',no:[{n:'Rusty Railings',e:{def:1,thornBleed:.12,thornsArm:.08}}]},t2:{th:'elem',no:[{n:'Loft Insulation',e:{def:1,resA:.06,defP:.04}}]},
  t3:{th:'elem',no:[{n:'Thermal Vest',e:{def:2,resC:.12,hpP:.03}}]},t4:{th:'shield',no:[{n:'Crumple Zone',e:{def:2,eslow:.05,blk:.02}}]},
  k2:{th:'elem',no:[{n:'Fully Insulated',key:1,e:{def:2,resA:.25,mr:.1,me:-.3}}]}}},
 {n:'Stamina',c:'#e5484d',s:{hp:5},alt:{regenP:.00033,regen:.5},so:{hp:5,hpP:.02},soAlt:{regenP:.00033,regen:.5,hpP:.01},f0:{hp:5,hpdmg:.005},lv:{hpL:.25},W:{
  a1:{th:'bulk',no:[{n:'Microwave Dinners',e:{hp:20,regenP:.00067,regen:.5,hpdmg:.015}}]},a2:{th:'rest',no:[{n:'Free Samples',e:{hp:10,regenP:.001,regen:1}}]},b0:{th:'rest',no:[{n:'Plasters',e:{regenP:.00167,regen:1.5,regenI:.08}},{n:'Radiator Nap',e:{regenP:.00133,regen:1.5,hp:10}}]},
  c1:{th:'eat',no:[{n:'Hearty Appetite',e:{killheal:3,hp:5,bleedC:.05}},{n:'All You Can Eat',e:{killheal:4,hp:10,stk:2}}]},c2:{th:'bulk',no:[{n:'Ox Strength',e:{hpP:.12}},{n:'Second Helping',e:{killheal:2,stk:1}}]},
  d1:{th:'elem',no:[{n:'Extra Blanket',e:{hp:6,resC:.1,hpP:.03}},{n:'Fire Blanket',e:{hp:6,resF:.1,hpP:.03}}]},d2:{th:'weight',no:[{n:'Belly First',e:{hp:8,hpdmg:.015}},{n:'Blood Donor',e:{hp:6,bleedC:.04,bleedHp:.002}}]},
  k1:{th:'weight',no:[{n:'Heavyweight',key:1,e:{hp:30,hpdmg:.07,heavy:1}}]},p:{th:'rest',no:[{n:'First-Aid Kit',e:{regenP:.002,regenI:.12,mh:.04}},{n:'Tea Urn',e:{hp:6,regenI:.12,regenP:.001}}]},
  f1:{th:'weight',no:[{n:'Batch Cooking',e:{hp:15,feed:.15,hpdmg:.03,regenP:.0007}},{n:'Throwing Your Weight Around',e:{hp:20,hpP:.06,hpdmg:.02,bleedHp:.003}}]},f2:{th:'rest',no:[{n:'Tough Love',e:{hp:25,hpP:.06,regenP:.00067,regen:.5}},{n:'Power Nap',e:{regenP:.00133,regen:1.5,hpP:.08,regenI:.1}}]},
  e:{th:'eat',no:[{n:'Buffet Strategy',e:{hp:8,mh:.05,killheal:5,stk:1,meatC:.3,brgH:6}},{n:'Iron Stomach',key:1,e:{hp:30,stk:2,stomach:1}},{n:'Iron Lungs',e:{hp:20,hpP:.06,killheal:2,resA:.05}}]},g1:{th:'bulk',no:[{n:'Second Breakfast',e:{hpP:.15,regenP:.001,regen:1,resF:.12}},{n:'Big Boned',e:{hp:10,hpP:.08,mh:.03}}]},
  g2:{th:'tricks',no:[{n:'Loud Groan',e:{hp:12,hpP:.04,rgain:.15}},{n:'Sweat It Out',e:{hp:12,regenI:.08,skp:.12}}]},
  k2:{th:'tricks',no:[{n:'Main Character Energy',key:1,e:{hp:8,skp:.4,rgain:.4,md:-.1}}]},
  k3:{th:'eat',no:[{n:'Pest-Control Survivor',key:1,e:{hp:15,roach:1}}]} /* E0 part 6 (18.12.2026): rule keystone, replaces Butcher’s Eye (its meat and burger bonus moved to Buffet Strategy) */}}];
/* Themes of the rings: n name, sm the two small talents that take turns (flat values grow with TIER, shares with TIER_P), m the four mastery effects */
const WTH:Dict<{n:string,sm:[Dict,Dict],m:[Dict,Dict,Dict,Dict]}>={
 might:{n:'Raw Strength',sm:[{dmg:1,dmgP:.002},{dmg:1,hp:2,hpP:.003}],m:[{dmgP:.05},{dmgL:.06},{ls:.006},{stun:.04}]},
 pen:{n:'Can Opening',sm:[{dmg:.7,acc:.7},{dmg:.6,apen:.004}],m:[{apen:.05},{trueP:.025},{accP:.07},{md:.02}]},
 tet:{n:'Tetanus',sm:[{dmg:.8,bleedP:.02},{dmg:.7,bleedC:.006}],m:[{bleedC:.06},{bleedP:.2},{bleedSpd:.2},{bleedHp:.002}]},
 grit:{n:'Grit',sm:[{dmg:1,hpP:.003},{dmg:.8,hp:3,hpP:.003}],m:[{ls:.006},{adrP:.0015},{fin:.15},{hpP:.05}]},
 over:{n:'Overkill',sm:[{dmg:1},{dmg:.8,fin:.015}],m:[{mom:.15},{fin:.2},{twice:.04},{killhealP:.01}]},
 sight:{n:'Good Eyes',sm:[{acc:2,accP:.007},{acc:1.5,critdmg:.5}],m:[{accP:.08},{ma:.04},{accDmg:.006},{accL:.1}]},
 crit:{n:'Sore Spots',sm:[{acc:1.5,crit:.002},{acc:1,critdmg:1.2,critX:.004}],m:[{crit:.02},{critX:.07},{critdmg:20},{rip:.1}]},
 open:{n:'First Impressions',sm:[{acc:2,accP:.004},{acc:1.3,openP:.015}],m:[{openP:.12},{combo:1},{counter:.04},{twice:.04}]},
 psn:{n:'Best Before',sm:[{acc:1.6,psnP:.02},{acc:1.4,psn:.006}],m:[{psn:.05},{psnP:.2},{psnMax:1},{psnSpd:.2}]},
 feet:{n:'Footwork',sm:[{eva:2,evaP:.011},{eva:2,evaP:.009}],m:[{evaP:.08},{me:.04},{evaL:.1},{evaDmg:.008}]},
 tempo:{n:'Tempo',sm:[{spd:.02,eva:1,dmg:.5},{eva:2,evaP:.01}],m:[{aspd:.04},{twice:.04},{resp:.2},{charge:.08}]},
 back:{n:'Backchat',sm:[{eva:2,evaP:.01},{eva:1.4,evaP:.005,rip:.01}],m:[{counter:.05},{rip:.15},{dodgeheal:1},{eslow:.03}]},
 claw:{n:'Claws Out',sm:[{eva:2,evaP:.01},{eva:1.4,scratch:.008,scrP:.03}],m:[{scratch:.12},{scrP:.3},{evaDmg:.008},{thornsArm:.1}]},
 finds:{n:'Keen on Bins',sm:[{loot:.02,dmg:1},{coin:.6,gearx:.005}],m:[{loot:.08},{rare:.15},{matx:.15},{steal:.008}]},
 coins:{n:'Small Change',sm:[{coin:1,gearx:.004},{dmg:1,loot:.01}],m:[{coin:2},{mc:.05},{intr:.005},{xp:.05}]},
 gear:{n:'Hand-Me-Downs',sm:[{gearx:.007},{dmg:1,loot:.01}],m:[{gearx:.08},{resA:.04},{dmgP:.04},{hpP:.05}]},
 study:{n:'Evening Classes',sm:[{xp:.005,dmg:.8},{gearx:.005,coin:.5}],m:[{xp:.08},{offh:2},{rgain:.1},{skp:.1}]},
 pantry:{n:'Deep Pockets',sm:[{gearx:.005,dmg:.6},{dmg:.8,stk:.2}],m:[{brd:2},{stk:2},{feed:.12},{meatC:.2}]},
 plate:{n:'Padding',sm:[{def:1,defP:.002,defDmg:.005},{def:1,thorns:.7,dmg:.7}],m:[{defP:.06},{mr:.04},{defDmg:.08},{defHp:1}]},
 spikes:{n:'Prickly',sm:[{def:1,thorns:.7},{def:.8,thornsArm:.008,dmg:1}],m:[{thornsArm:.12},{thornBleed:.1},{retal:.06},{armdmg:.1}]},
 shield:{n:'Hold It Up',sm:[{def:1,dmg:.6},{def:.9,shieldP:.003,dmg:.5}],m:[{shieldP:.04},{blk:.02},{stun:.05},{eslow:.03}]},
 elem:{n:'All-Weather',sm:[{def:.6,hp:2,resA:.003},{def:.5,hp:2,dmg:.7}],m:[{resF:.08},{resC:.08},{resL:.08},{resA:.04}]},
 bulk:{n:'Big Portions',sm:[{hp:5,hpP:.008},{hp:4,hpP:.006,regen:.2}],m:[{hpP:.06},{mh:.03},{hpL:.3},{defP:.05}]},
 rest:{n:'Putting Your Feet Up',sm:[{regenP:.0002,regen:.4,hpP:.004},{hp:5,hpP:.008}],m:[{regenI:.08},{regenP:.0008},{shieldP:.03},{dodgeheal:1}]},
 eat:{n:'Leftovers',sm:[{hp:5,hpP:.007},{hp:3,killhealP:.0008,hpP:.003}],m:[{killhealP:.01},{feed:.15},{stk:2},{ls:.005}]},
 weight:{n:'Throwing It Around',sm:[{hp:5,hpP:.006},{hp:4,hpdmg:.001}],m:[{hpdmg:.01},{bleedHp:.0015},{stun:.05},{dmgP:.04}]},
 tricks:{n:'Party Tricks',sm:[{dmg:.7,hp:2},{dmg:.5,rgain:.008}],m:[{skp:.12},{rgain:.12},{aspd:.03},{shieldP:.03}]}};
/* Hybrid rings: notables on the middle ring between a direction and the next (the keystones HYK/HYK2 and the outer notables HYN2 are in 07-items.ts) */
const HYN1:WebNot[][]=[[{n:'Good Angle',e:{dmg:2,acc:3,crit:.02}},{n:'Loaded Swing',e:{dmg:2,openP:.1}}],[{n:'Moving Target',e:{acc:3,eva:3,rip:.1}},{n:'Flick of the Wrist',e:{acc:3,aspd:.04}}],
 [{n:'Pocket Dial',e:{eva:3,steal:.008,dmg:1}},{n:'Shortcut Through the Bins',e:{evaP:.06,loot:.05,dmg:1}}],[{n:'Patched Up',e:{def:2,gearx:.1}},{n:'Recycled Armour',e:{defP:.06,matx:.1,dmg:1}}],
 [{n:'Wax Jacket',e:{hp:5,def:1,resA:.06}},{n:'Onion Layers',e:{defP:.05,hpP:.04}}],[{n:'Red Mist',e:{dmg:2,ls:.008}},{n:'Beer Belly Bump',e:{dmg:1,hp:5,hpdmg:.01}}]];
/* Ring shapes: n places, r radius (units), nk places that hold notables or the keystone (0 = entry side); open = the last place is missing, so the
   ring is two arms; line = a twig of n places that leads away from its ring */
const SHAPE:Dict<{n:number,r:number,nk:number[],open?:number,line?:number}>={tri:{n:3,r:.5,nk:[]},w6:{n:6,r:.75,nk:[3]},w62:{n:6,r:.86,nk:[2,4]},w7:{n:7,r:.93,nk:[3,4]},w8:{n:8,r:1,nk:[3,5]},w10:{n:10,r:1.35,nk:[3,5,7]},w12:{n:12,r:1.7,nk:[4,6,8]},
 arms:{n:8,r:1,nk:[3,5],open:4},twig:{n:3,r:0,nk:[2],line:1},twig2:{n:2,r:0,nk:[1],line:1}};
/* The three layouts: r = distance from the centre (units), o = angle offset in the direction (deg), from = rings it is linked to, lv = per-level talents,
   portal = linked to the portals of all other directions, tr = value tier if it differs from TIER(r), od = heading of a twig (deg, 0 = outward), up = its first place faces the centre instead of its first link.
   R/L: the rings that link to the hybrid rings on the right and on the left (h, ob, ob2) */
type WebCl={id:string,t:string,r:number,o:number,from:string[],lv?:number,portal?:number,tr?:number,od?:number,up?:number,hy?:number};
const WEB_L:{R:string[],L:string[],c:WebCl[]}[]=[
 {R:['a2','o2','o4'],L:['a1','o1','o3'],c:[ /* Muscle, Scrounging */
  {id:'c0',t:'tri',r:2.8,o:0,from:['S']},{id:'a1',t:'w6',r:5.6,o:-15,from:['c0']},{id:'a2',t:'w6',r:5.6,o:15,from:['c0']},{id:'c3',t:'tri',r:8,o:0,from:['a1','a2'],lv:1},
  {id:'b1',t:'w8',r:9.7,o:-20,from:['a1']},{id:'b2',t:'arms',r:9.7,o:20,from:['a2']},{id:'m',t:'w10',r:12.2,o:0,from:['c3','b1','b2']},
  {id:'t1',t:'twig',r:14.4,o:-10,from:['m'],od:-8,tr:3},{id:'t2',t:'twig',r:14.4,o:10,from:['m'],od:8,tr:3},
  {id:'o0',t:'w8',r:16.15,o:0,from:['m'],portal:1},{id:'o1',t:'w6',r:15.2,o:-21,from:['b1']},{id:'o2',t:'w6',r:15.2,o:21,from:['b2']},
  {id:'o3',t:'w8',r:19,o:-12.5,from:['o1','o0']},{id:'o4',t:'arms',r:19,o:12.5,from:['o2','o0']},{id:'k',t:'twig',r:18.4,o:0,from:['o0']},
  {id:'o5',t:'w10',r:22.4,o:0,from:['o3','o4']},{id:'x1',t:'arms',r:23,o:-17,from:['o3']},{id:'x2',t:'w7',r:23,o:17,from:['o4']}]},
 {R:['b2','e2','g2'],L:['b1','e1','g1'],c:[ /* Aim, Thick Skin */
  {id:'c0',t:'tri',r:2.8,o:0,from:['S']},{id:'a1',t:'w8',r:6,o:0,from:['c0']},{id:'b1',t:'w6',r:8.6,o:-20,from:['a1']},{id:'b2',t:'w6',r:8.6,o:20,from:['a1']},{id:'c3',t:'tri',r:9.2,o:0,from:['a1'],lv:1},
  {id:'d1',t:'w8',r:12,o:-13,from:['b1','c3']},{id:'d2',t:'arms',r:12,o:13,from:['b2','c3']},{id:'k1',t:'twig',r:12.3,o:0,from:['d1','d2'],tr:3},
  {id:'e1',t:'w8',r:16.4,o:-19,from:['d1']},{id:'e2',t:'w8',r:16.4,o:19,from:['d2']},{id:'p',t:'w62',r:16.6,o:0,from:['e1','e2'],portal:1,up:1},
  {id:'k2',t:'twig',r:18.1,o:-8,from:['p'],od:-25},{id:'t3',t:'twig',r:18.1,o:8,from:['p'],od:25,tr:5},
  {id:'f',t:'w12',r:20.4,o:0,from:['p']},{id:'g1',t:'w7',r:21.4,o:-16,from:['e1','f']},{id:'g2',t:'arms',r:21.4,o:16,from:['e2','f']},
  {id:'t1',t:'twig',r:23.3,o:-18,from:['g1']},{id:'t2',t:'twig',r:23.3,o:18,from:['g2']},{id:'t4',t:'twig2',r:23.2,o:0,from:['f']}]},
 {R:['a2','f2','g2'],L:['a1','f1','g1'],c:[ /* Hustle, Stamina */
  {id:'c0',t:'tri',r:2.8,o:0,from:['S']},{id:'a1',t:'w6',r:5.4,o:-15,from:['c0']},{id:'a2',t:'w6',r:5.4,o:15,from:['c0']},{id:'b0',t:'w8',r:8.6,o:0,from:['a1','a2']},
  {id:'c1',t:'w7',r:9.4,o:-21,from:['a1']},{id:'c2',t:'w7',r:9.4,o:21,from:['a2']},{id:'c3',t:'tri',r:11.2,o:0,from:['b0'],lv:1},
  {id:'d1',t:'w8',r:13,o:-14,from:['c1','c3'],tr:3},{id:'d2',t:'arms',r:13,o:14,from:['c2','c3'],tr:3},{id:'k1',t:'twig',r:12.5,o:0,from:['c3'],tr:3},
  {id:'p',t:'w62',r:16.35,o:0,from:['d1','d2'],portal:1,up:1},{id:'f1',t:'w8',r:17,o:-20,from:['d1'],tr:5},{id:'f2',t:'arms',r:17,o:20,from:['d2']},
  {id:'e',t:'w10',r:20,o:0,from:['p']},{id:'k2',t:'twig',r:18.6,o:11.5,from:['f2']},{id:'k3',t:'twig',r:18.6,o:-11.5,from:['f1'],tr:5},
  {id:'g1',t:'w7',r:22.6,o:-14,from:['f1','e']},{id:'g2',t:'w8',r:22.6,o:14,from:['f2','e']}]}];
/* hybrid rings between a direction and the next: link index = entry of R/L above */
const WEB_X:(WebCl&{lk:number})[]=[{id:'h',t:'tri',r:7.4,o:30,from:[],hy:1,lk:0},{id:'ob',t:'w10',r:13.5,o:30,from:['h'],hy:1,lk:1},{id:'ob2',t:'w10',r:19.5,o:30,from:['ob'],hy:1,lk:2}];
const HY_TH=['open','tempo','finds','gear','elem','weight']; /* theme of the mastery on the outer hybrid ring; the middle one has Party Tricks (skills) */
const U=61.6, /* 22.12.2026 (Lutz): everything 10% further apart (was 56) */N=({} as Dict),E=[],RINGS:Dict[]=[],PATHSTEP=.95,MAX_TRAVEL=3,LABR=4.6,FIT=3520;
const P=(r,deg)=>({x:r*U*Math.cos(deg*Math.PI/180),y:r*U*Math.sin(deg*Math.PI/180)});
/* 0.111 (Ari): flat values on the talent web grow towards the rim: inner rings ×1, middle ×3, outer ×5, outermost ×7 (by cluster distance) */
/* 0.130 (Ari): Hustle small talents all carry flat Evasion that grows outward (speed talents +1 → +7 in the outermost ring) and more % Evasion */
const TIER=r=>r<7?1:r<13?3:r<17?5:7,FLATK=new Set(['dmg','acc','eva','def','hp','coin','thorns','shield','critdmg','pierce','regen']);
/* 0.120 (Ari): things with fixed values grow. Tenant items grow with their shop's level; pets and logbook rewards with the hero's level, plus a small share in percent */
const TEN_ITEM={};for(const[tid,T]of Object.entries(TEN))for(const r of T.rec||[])TEN_ITEM[r[0]]=tid;for(const V of VEND)for(const p of V.p||[])if(p[1]==='vitem')TEN_ITEM[p[2]]='vend';
const TEN_GROW={flat:.6,pct:.08}; /* per shop level above 1: flat values +60%, chances and percents +8% (level 10: ×6.4 and ×1.72) */
const tenShopLv=it=>{const t=TEN_ITEM[it.id];return t&&st.ten&&st.ten.t&&st.ten.t[t]?st.ten.t[t].lv||1:1};
/* N7: the Jeweller's upgrade (+5% per step, upX) multiplies every numeric value on top of the shop growth */
function tenGrowE(it){const lv=TEN_ITEM[it.id]?tenShopLv(it):1,u=upX(it);if(lv<=1&&u===1)return it.st;const ff=(1+TEN_GROW.flat*(lv-1))*u,pf=(1+TEN_GROW.pct*(lv-1))*u;return Object.fromEntries(Object.entries(it.st).map(([k,v])=>[k,typeof v!=='number'||KS[k]?v:FLATK.has(k)?Math.round(v*ff*10)/10:Math.round(v*pf*1e4)/1e4]))}
const LVG=L=>1+(Math.max(1,L)-1)/25,PCT_OF={dmg:['dmgP',.01],acc:['accP',.005],eva:['evaP',.005],def:['defP',.01],hp:['hpP',.002],regen:['regenP',.002]};
/* flats × LVG(hero level); every flat stat also gives a small percent of its kind, times pf */
function growE(e,L,pf){const o={};for(const[k,v]of Object.entries(e)){if(typeof v!=='number'){o[k]=v;continue}if(FLATK.has(k)&&k!=='coin'){o[k]=Math.round(v*LVG(L)*10)/10;const P=PCT_OF[k];if(P)o[P[0]]=Math.round(((o[P[0]]||0)+v*P[1]*pf)*1e4)/1e4}else o[k]=(o[k]||0)+v}return o}
const logE=o=>growE(o,st.lvl,1+(Math.max(1,st.lvl)-1)/200);
const tierE=(e,f,pctX=1)=>f===1&&pctX===1?e:Object.fromEntries(Object.entries(e).map(([k,v])=>[k,KS[k]?v:FLATK.has(k)?v*(k==='dmg'?Math.min(f,5):f):v*pctX])); /* 0.124 (Ari): flat Damage grows ×1/×3/×5, the outermost ring stays at ×5 */
const mix=(a,b)=>{const o={...a};for(const[k,v]of Object.entries(b))o[k]=(o[k]||0)+v;return o};
const dbl=e=>Object.fromEntries(Object.entries(e).map(([k,v])=>[k,KS[k]?v:v*2]));
/* TALENT_DEF scales every Armour value on talent nodes (flat and per level); keystone effects like ×1.5 stay as they are */
const TALENT_DEF=.5;
const addN=(id,x,y,k,n,e,c):Dict=>{if(e.def||e.defL){e={...e};if(e.def)e.def*=TALENT_DEF;if(e.defL)e.defL*=TALENT_DEF}if(e.brd||e.stk){e={...e};if(e.brd)e.brd*=TALENT_FOOD;if(e.stk)e.stk*=TALENT_FOOD} /* food space on talents counts half: bags from Morna are the main source */return N[id]={id,x:Math.round(x),y:Math.round(y),k,n,e,c}};
addN('S',0,0,'start',"Nobody's Kid",{hp:5},'#e8efe7');
const HYC='#b9c7be',TIER_P:Dict<number>={1:1,3:1.3,5:1.7,7:2}; /* shares on the small talents of a ring grow outward too, but slower than flat values */
const smE=(e:Dict,f:number)=>Object.fromEntries(Object.entries(e).map(([k,v])=>[k,FLATK.has(k)?Math.round(v*(k==='dmg'?Math.min(f,5):f)*10)/10:Math.round(v*TIER_P[f]*1e5)/1e5]));
/* masteries by ring id: node-like (id 'M:<ring>', place, colour), th theme, opts = its four effects (own talents in N, kind 'mastery'), nb = the notables that open it */
type Mast={id:string,n:string,k:string,x:number,y:number,c:string,th:string,opts:string[],nb:string[],R:number};
const MAST:Dict<Mast>={};
const CC:Dict={};
BR.forEach((b,i)=>{const L=WEB_L[i%3],J=WEB_L[(i+1)%3];
 for(const cl of L.c)CC[i+cl.id]={...P(cl.r,-90+i*60+cl.o),cl,i,from:cl.from.map(r=>r==='S'?r:i+r),mem:[]};
 for(const cl of WEB_X)CC[i+cl.id]={...P(cl.r,-90+i*60+cl.o),cl,i,from:[...cl.from.map(r=>i+r),i+L.R[cl.lk],(i+1)%6+J.L[cl.lk]],mem:[]}});
for(const[key,C]of Object.entries(CC)){const{cl,i}=C,sh=SHAPE[cl.t],b=BR[i],B=BR[(i+1)%6],src=CC[C.from[0]]||{x:0,y:0},a0=cl.up?Math.atan2(-C.y,-C.x):Math.atan2(src.y-C.y,src.x-C.x),rr=sh.r*U,f=cl.tr||TIER(cl.r),dr=cl.hy?[i,(i+1)%6]:[i],col=cl.hy?HYC:b.c;
 const W:WebRing|undefined=cl.hy?(cl.id==='ob'?{th:'tricks',no:[HYN1[i][0],{...HYK[i],key:1},HYN1[i][1]]}:cl.id==='ob2'?{th:HY_TH[i],no:[HYN2[i][0],{...HYK2[i],key:1},HYN2[i][1]]}:undefined):b.W[cl.id],T=W&&WTH[W.th],nb:string[]=[];
 const hd=(-90+i*60+cl.o+(cl.od||0))*Math.PI/180; /* heading of a twig */
 for(let k=0;k<sh.n;k++){if(sh.open===k)continue;const ang=a0+k*2*Math.PI/sh.n,x=sh.line?C.x+k*PATHSTEP*U*Math.cos(hd):C.x+rr*Math.cos(ang),y=sh.line?C.y+k*PATHSTEP*U*Math.sin(hd):C.y+rr*Math.sin(ang),id=key+'.'+k,q=W&&W.no[sh.nk.indexOf(k)];
  if(q){addN(id,x,y,q.key?'key':'notable',q.n,tierE(q.e,f),col);nb.push(id)}
  else if(cl.portal&&k===sh.n/2)addN(id,x,y,'portal',`${b.n} Portal`,{},'#c58cf2');
  else if(cl.hy)addN(id,x,y,'small',`${b.n} and ${B.n}`,tierE(mix(b.s,B.s),f),col);
  else if(cl.lv)addN(id,x,y,'small',b.lv.stk?'Deep Pockets':'Growing '+b.n,b.lv,col);
  else if(T)addN(id,x,y,'small',T.n,smE(T.sm[k%2],f),col);
  else addN(id,x,y,'small',b.n,tierE(b.f0||b.s,f),col);
  N[id].dr=dr;C.mem.push(id)}
 C.mem.forEach((id,k)=>{if(sh.line?k:1){const z=sh.line?C.mem[k-1]:C.mem[(k+1)%C.mem.length];if(!(sh.open&&k===sh.open-1))E.push(sh.line?[z,id,0]:[id,z,sh.n>3?rr:0])}});
 if(sh.n>3&&!sh.line)RINGS.push({x:C.x,y:C.y,r:rr,c:col,m:key});
 if(T&&nb.length&&!sh.line){const M:Mast=MAST[key]={id:'M:'+key,n:T.n,k:'mast',x:Math.round(C.x),y:Math.round(C.y),c:col,th:W!.th,opts:[],nb,R:rr};
  T.m.forEach((e,j)=>{const id=`${key}.m${j}`;addN(id,C.x,C.y,'mastery',M.n,e,col);Object.assign(N[id],{dr,g:key,mk:W!.th+j});M.opts.push(id);for(const z of nb)E.push([z,id,-1])})}}
const near=(C,pt)=>C.mem.filter(id=>(N[id].k==='small'||N[id].k==='notable')&&(!SHAPE[C.cl.t].line||id===C.mem[0])).reduce((best,id)=>{const d=Math.hypot(N[id].x-pt.x,N[id].y-pt.y);return d<best[1]?[id,d]:best},[null,1e9])[0];
for(const[key,C]of Object.entries(CC)){const{cl,i}=C,b=BR[i],B=BR[(i+1)%6];
 C.from.forEach((r,q)=>{const S2=CC[r],A=S2?N[near(S2,C)]:N.S,Z=N[near(C,S2||{x:0,y:0})],d=Math.hypot(Z.x-A.x,Z.y-A.y),n=Math.min(MAX_TRAVEL,Math.max(0,Math.round(d/(PATHSTEP*U))-1)),hy=!!cl.hy,f=cl.tr||TIER(cl.r);let prev=A.id;
  for(let j=1;j<=n;j++){const t=j/(n+1),id=`${key}-${q}.${j}`;addN(id,A.x+(Z.x-A.x)*t,A.y+(Z.y-A.y)*t,'small',hy?`${b.n} and ${B.n}`:b.n,tierE(hy?mix(b.s,B.s):cl.r>=13&&b.so?(j%2===0?b.soAlt:b.so):(j%2===0&&b.alt?b.alt:b.s),f),hy?HYC:b.c).dr=hy?[i,(i+1)%6]:[i];E.push([prev,id,0]);prev=id}
  E.push([prev,Z.id,0])})}
/* web revision: saves from before the last full rebuild (TREE_BUILT) get all web points back, since every ring has moved.
   TREE_CHANGED = [revision, node id] for single talents whose effect changes later: only those (and anything only linked through them) are refunded */
const TREE_REV=2,TREE_BUILT=2,TREE_CHANGED:[number,string][]=[];
const ADJ={};for(const[a,b]of E){(ADJ[a]=ADJ[a]||[]).push(b);(ADJ[b]=ADJ[b]||[]).push(a)}
/* a mastery hangs on the notables of its ring but is never a way through: walk the web with webNext */
const webNext=(id:string):string[]=>N[id]&&N[id].k!=='mastery'?ADJ[id]||[]:[];
/* the learned talents that hang together with the start; at most one mastery effect per ring, and every effect once */
function treeReach(tree:Dict):{S:number}&Dict{const seen:{S:number}&Dict={S:1},q=['S'],mk=new Set<string>();while(q.length){const x=q.pop()!;for(const y of webNext(x))if(tree[y]&&!seen[y]&&N[y]){const n=N[y];if(n.k==='mastery'){if(mk.has(n.g)||mk.has(n.mk))continue;mk.add(n.g).add(n.mk)}seen[y]=1;q.push(y)}}return seen}
/* mastery effect already used up: another one in the same ring, or the same effect in another ring */
const mastTaken=(id:string,tree:Dict)=>{const n=N[id];return Object.values(MAST).some(M=>M.opts.some(o=>tree[o]&&o!==id&&(N[o].g===n.g||N[o].mk===n.mk)))};
/* portals: each one counts as next to every other portal, so learning one lets you continue in another direction (the link is not drawn as a line) */
