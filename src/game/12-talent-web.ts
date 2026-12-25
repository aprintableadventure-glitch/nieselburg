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
 {n:'Muscle',c:'#f08a4b',s:{dmg:1},alt:{dmg:1,acc:1},lv:{dmgL:.1},W:{
  a1:{th:'might',no:[{n:'Expired Gym Membership',e:{dmgP:.1}}]},a2:{th:'grit',no:[{n:'Heavy Swing',e:{dmg:4,dmgP:.05}}]},
  b1:{th:'pen',no:[{n:'Can Opener',e:{apen:.15}},{n:'Knuckle Sandwich',e:{dmgP:.09,pierce:1}}]},b2:{th:'grit',no:[{n:'Shopping-Bag Grip',e:{dmg:2,hp:10}},{n:'Brute Force',e:{dmgP:.13}}]},
  m:{th:'might',no:[{n:'Crushing Blow',e:{fifth:.5}},{n:'Wrecking Ball',key:1,e:{wreck:1}},{n:'Pre-Workout',e:{ls:.03}}]},t1:{th:'tet',no:[{n:'Rust Never Sleeps',e:{bleedSpd:.2,bleedC:.05}}]},t2:{th:'over',no:[{n:'Swing Door',e:{stun:.08}}]},
  o0:{th:'grit',no:[{n:'Finishing Move',e:{fin:.4}},{n:'Adrenaline',e:{adrP:.006}}]},o1:{th:'tet',no:[{n:'Rusty Nail',e:{bleedC:.12}}]},o2:{th:'over',no:[{n:'Momentum',e:{mom:.35}},{n:'Too Angry to Bleed',e:{tough:.15}}]},
  o3:{th:'might',no:[{n:'Heavy Lifting',e:{dmgP:.18}},{n:'Bruiser',e:{dmgP:.08,hpP:.08}}]},o4:{th:'pen',no:[{n:'Splintered Knuckles',e:{apen:.18}},{n:'Follow-Through',e:{cull:.1}}]},
  o5:{th:'over',no:[{n:'Pallet Jack',e:{md:.07}},{n:'Haymaker',key:1,e:{haymaker:1}},{n:'Protein Shake',e:{ls:.02,hpP:.08}}]},
  x1:{th:'tet',no:[{n:'Building Site Boots',e:{bleedP:.5}},{n:'Declined Booster',e:{bleedHp:.005}}]},x2:{th:'tricks',no:[{n:'Showing Off',e:{skp:.2}},{n:'Warm-Up Set',e:{warm:.03}}]},
  k:{th:'tet',no:[{n:'Let It Fester',key:1,e:{bleedC:.15,bleedP:.9,md:-.2}}]}}},
 {n:'Aim',c:'#f2c14e',s:{acc:2},alt:{acc:1,critdmg:1},so:{acc:2,accP:.02},soAlt:{critdmg:3,critX:.01},f0:{acc:2,crit:.01},lv:{accL:.2,dmgL:-.1},W:{ /* 0.130 (Ari): every second Aim talent gives flat crit damage (×1/3/5/7 outward), outer ones also +1% crit damage */
  a1:{th:'sight',no:[{n:'Keen Eye',e:{acc:6,crit:.04}},{n:'Steady Hands',e:{accP:.16}}]},b1:{th:'crit',no:[{n:'Bullseye',e:{critX:.14}}]},b2:{th:'sight',no:[{n:'Pigeon’s Gaze',e:{reroll:.2}}]},
  d1:{th:'crit',no:[{n:'Arcade Champion',e:{crit:.06}},{n:'Pinpoint',e:{critdmg:50/3,critX:.05}}]},d2:{th:'pen',no:[{n:'Weak Spot',e:{apen:.1}},{n:'Counterpunch',e:{counter:.1}}]},k1:{th:'crit',no:[{n:'Headshot',key:1,e:{hs:1}}]},
  p:{th:'open',no:[{n:'Opening Shot',e:{openP:.3}},{n:'Combo Meter',e:{combo:2}}]},e1:{th:'sight',no:[{n:'Reading Glasses',e:{accP:.18,ma:.06}},{n:'Night School',e:{xp:.15}}]},
  e2:{th:'psn',no:[{n:'Pub Kitchen Darts',e:{psn:.12}},{n:'Slow-Acting',e:{psnP:.4}}]},
  f:{th:'crit',no:[{n:'High Score',e:{combo:4}},{n:'Steady Aim',key:1,e:{steady:1}},{n:'Spirit Level',e:{expose:.03}}]},g1:{th:'crit',no:[{n:'Laser Pointer',e:{crit:.07}},{n:'Dead Centre',e:{critX:.22}}]},g2:{th:'open',no:[{n:'Spotter',e:{accP:.24}},{n:'Called It',e:{critHeal:1}}]},
  t1:{th:'crit',no:[{n:'Third Eye, on Prescription',e:{crit:.03,critX:.1}}]},t2:{th:'pen',no:[{n:'Loose Screw',e:{apen:.12}}]},
  t3:{th:'psn',no:[{n:'Double Dose',e:{psnMax:2}}]},t4:{th:'pen',no:[{n:'In One Ear, Out the Other',e:{trueP:.06}}]},
  k2:{th:'psn',no:[{n:'Chemistry Set',key:1,e:{psn:.15,psnP:.7,md:-.2}}]}}},
 {n:'Hustle',c:'#5fb86c',s:{eva:2,evaP:.01},alt:{spd:.02,dmg:1},so:{eva:2,evaP:.025},soAlt:{spd:.02,evaP:.02},f0:{eva:2,spd:.02},lv:{evaL:.15},W:{
  a1:{th:'tempo',no:[{n:'Quick Feet',e:{aspd:.06}}]},a2:{th:'feet',no:[{n:'Clean Sneakers',e:{evaP:.14}}]},b0:{th:'feet',no:[{n:'Second Wind',e:{dodgeheal:2}},{n:'Blur',e:{evaP:.1,charge:.1}}]},
  c1:{th:'tempo',no:[{n:'Energy Drink',e:{spd:.12}},{n:'Thumb Reflexes',e:{aspd:.05,accP:.06}}]},c2:{th:'back',no:[{n:'Cheap Shot',e:{counter:.12}},{n:'Elbow First',e:{rip:.25}}]},
  d1:{th:'feet',no:[{n:'Fare Dodger',e:{me:.06}},{n:'Gap in the Fence',e:{evaDmg:.015}}]},d2:{th:'claw',no:[{n:'Unclipped Nails',e:{scratch:.2}},{n:'Alley Cat',e:{scrP:.4}}]},
  k1:{th:'tempo',no:[{n:'Sugar Rush',key:1,e:{sugar:1}}]},p:{th:'back',no:[{n:'Sidestep and Slap',e:{rip:.5}},{n:'Double Tap',e:{twice:.15}}]},
  f1:{th:'tempo',no:[{n:'Quick Turnaround',e:{resp:.5}},{n:'Bus Sprint',e:{dodgeSpd:.18}}]},f2:{th:'back',no:[{n:'Elbows Out',e:{counter:.15}},{n:'Slippery When Wet',e:{evaP:.22}}]},
  e:{th:'feet',no:[{n:'Ticket Inspector Radar',e:{dodgeheal:2.5}},{n:'Ghost',key:1,e:{ghost:1}},{n:'Parkour',e:{evaP:.15,evaDmg:.015}}]},g1:{th:'tempo',no:[{n:'Double Espresso',e:{aspd:.09}},{n:'Rush Hour',e:{pace:.025}}]},
  g2:{th:'claw',no:[{n:'Cat Flap',e:{scrP:.6}},{n:'Nine Lives, Six Left',e:{eslow:.05,hpP:.06}}]},
  k2:{th:'claw',no:[{n:'Stray Cat Strut',key:1,e:{scratch:.35,scrP:.9,mh:-.2}}]},k3:{th:'feet',no:[{n:'Not Even There',key:1,e:{untouch:1}}]}}},
 {n:'Scrounging',c:'#c58cf2',s:{coin:1,gearx:.005},alt:{loot:.03,dmg:1},lv:{stk:1},W:{ /* 25.12.2026 (class balance): gear values on the whole web about 40% lower; stacked they more than tripled everything worn and made the Scrounging classes 2-6x as strong as the bosses ask for */ /* 14.12.2026 (Lutz): Scrounging small talents +0.5% (was 0.8%) gear values, every second +1 Damage (grows outward), so scroungers can fight */
  a1:{th:'finds',no:[{n:'Lucky Find',e:{loot:.2,gearx:.08}}]},a2:{th:'coins',no:[{n:'Coins Under the Sofa',e:{coin:3,gearx:.04}}]},
  b1:{th:'gear',no:[{n:'Magpie',e:{gearx:.16}},{n:'Dumpster Diver',e:{gearx:.11,loot:.15}}]},b2:{th:'pantry',no:[{n:'Pocket Pantry',e:{brd:4}},{n:'Packed Lunch',e:{savefood:.25}}]},
  m:{th:'coins',no:[{n:'Haggler',e:{mc:.15}},{n:'Working the System',key:1,e:{wts:1}},{n:'Deposit Bottles',e:{coin:4,dmgP:.1}}]},t1:{th:'gear',no:[{n:'Borrowed Toolbox',e:{gearx:.11}}]},t2:{th:'study',no:[{n:'Evening Course',e:{xp:.1}}]},
  o0:{th:'study',no:[{n:'Shift Work',e:{offh:3,xp:.08}},{n:'Night Bus Reading',e:{xp:.08,dmgP:.1}}]},o1:{th:'finds',no:[{n:'Rumour Mill',e:{rare:1}}]},o2:{th:'coins',no:[{n:'Sock Drawer',e:{intr:.01}},{n:'Exact Change',e:{mc:.08,dmgP:.1}}]},
  o3:{th:'finds',no:[{n:'Coupon Clipper',e:{dupe:.12}},{n:'Bin Day',e:{matx:.3}}]},o4:{th:'pantry',no:[{n:'Lost Property',e:{gearx:.1,loot:.1}},{n:'Stash Spot',e:{feed:.25,stk:2}}]},
  o5:{th:'gear',no:[{n:'Skip Diving',e:{gearx:.24}},{n:'Hoarder',key:1,e:{hoard:1}},{n:'Bottle Bank Run',e:{legP:.03}}]},
  x1:{th:'gear',no:[{n:'Turned Inside Out',e:{gearx:.14,resA:.05}},{n:'Three-Coat Trick',e:{defP:.12,hpP:.1}}]},x2:{th:'tricks',no:[{n:'Life Hack',e:{skp:.2}},{n:'Caffeine Budget',e:{rgain:.25}}]},
  k:{th:'gear',no:[{n:'Sunday Best',key:1,e:{gearx:.28,mh:-.12}}]}}},
 {n:'Thick Skin',c:'#6fb7ff',s:{def:1},alt:{def:1,dmg:1},f0:{def:1,thorns:1},lv:{defL:.05},W:{
  a1:{th:'plate',no:[{n:'Thick Hide',e:{def:3,armdmg:.25}},{n:'Bin-Lid Shield',e:{blk:.06}}]},b1:{th:'spikes',no:[{n:'Thorny Hoodie',e:{thorns:4,thornsP:.12}}]},b2:{th:'plate',no:[{n:'Iron Skin',e:{defP:.18}}]},
  d1:{th:'spikes',no:[{n:'Barbed-Wire Jacket',e:{thornsArm:.15}},{n:'Concrete Wall',e:{retal:.14}}]},d2:{th:'plate',no:[{n:'Bulwark',e:{defP:.1,hpP:.08}},{n:'Hold the Line',e:{dr:.05}}]},k1:{th:'spikes',no:[{n:'Razor Wire',key:1,e:{thornsArm:.5,razor:1}}]},
  p:{th:'shield',no:[{n:'Zipped Hoodie',e:{shieldP:.1}},{n:'Bin-Lid Bash',e:{stun:.12}}]},e1:{th:'plate',no:[{n:'Steel-Toe Boots',e:{armdmg:.4}},{n:'Wheelie-Bin Fort',e:{blk:.06,blkHeal:1}}]},
  e2:{th:'elem',no:[{n:'Rubber Soles',e:{resL:.15,hpP:.05}},{n:'Oven Gloves',e:{resF:.15,hpP:.05}}]},
  f:{th:'plate',no:[{n:'Scaffolding',e:{defP:.22}},{n:'Brick House',key:1,e:{brick:1}},{n:'Load-Bearing Wall',e:{mr:.06,defDmg:.2}}]},g1:{th:'shield',no:[{n:'Barbed Fence',e:{thornsP:.35}},{n:'Riot Shield',e:{blk:.05,shieldP:.05}}]},g2:{th:'elem',no:[{n:'Padded Everything',e:{resC:.15,hpP:.08}},{n:'Shrug It Off',e:{soak:.3}}]},
  t1:{th:'spikes',no:[{n:'Rusty Railings',e:{thornBleed:.2}}]},t2:{th:'elem',no:[{n:'Loft Insulation',e:{resA:.1}}]},t3:{th:'elem',no:[{n:'Thermal Vest',e:{resC:.12,hpP:.05}}]},t4:{th:'shield',no:[{n:'Crumple Zone',e:{eslow:.07}}]},
  k2:{th:'elem',no:[{n:'Fully Insulated',key:1,e:{resA:.3,me:-.3}}]}}},
 {n:'Stamina',c:'#e5484d',s:{hp:5},alt:{regenP:.0004},so:{hp:5,hpP:.02},soAlt:{regenP:.0005,hpP:.01},f0:{hp:5,hpdmg:.005},lv:{hpL:.25},W:{
  a1:{th:'bulk',no:[{n:'Microwave Dinners',e:{hp:20,hpdmg:.015}}]},a2:{th:'rest',no:[{n:'Free Samples',e:{regenP:.0017}}]},b0:{th:'rest',no:[{n:'Plasters',e:{regenP:.0018,regenI:.08}},{n:'Radiator Nap',e:{hpP:.06,regenI:.12}}]},
  c1:{th:'eat',no:[{n:'Hearty Appetite',e:{feed:.2}},{n:'All You Can Eat',e:{stk:4}}]},c2:{th:'bulk',no:[{n:'Ox Strength',e:{hpP:.13}},{n:'Second Helping',e:{killhealP:.02}}]},
  d1:{th:'elem',no:[{n:'Extra Blanket',e:{resC:.12,hpP:.05}},{n:'Fire Blanket',e:{resF:.12,hpP:.05}}]},d2:{th:'weight',no:[{n:'Belly First',e:{hpdmg:.025}},{n:'Blood Donor',e:{bleedC:.06,bleedHp:.003}}]},
  k1:{th:'weight',no:[{n:'Heavyweight',key:1,e:{hpdmg:.07,heavy:1}}]},p:{th:'rest',no:[{n:'First-Aid Kit',e:{wind2:.2}},{n:'Tea Urn',e:{regenI:.25}}]},
  f1:{th:'weight',no:[{n:'Batch Cooking',e:{fresh:.12}},{n:'Throwing Your Weight Around',e:{hpdmg:.035}}]},f2:{th:'rest',no:[{n:'Tough Love',e:{dr:.05}},{n:'Power Nap',e:{regenP:.0025,hpP:.06}}]},
  e:{th:'eat',no:[{n:'Buffet Strategy',e:{meatC:.4,brgH:10}},{n:'Iron Stomach',key:1,e:{stomach:1}},{n:'Iron Lungs',e:{mh:.08}}]},g1:{th:'bulk',no:[{n:'Second Breakfast',e:{hpP:.18}},{n:'Big Boned',e:{overheal:.15}}]},
  g2:{th:'tricks',no:[{n:'Loud Groan',e:{rgain:.25}},{n:'Sweat It Out',e:{skp:.2}}]},
  k2:{th:'tricks',no:[{n:'Main Character Energy',key:1,e:{skp:.4,rgain:.4,md:-.1}}]},
  k3:{th:'eat',no:[{n:'Pest-Control Survivor',key:1,e:{roach:1}}]} /* E0 part 6 (18.12.2026): rule keystone, replaces Butcher’s Eye */}}];
/* Themes of the rings: n name, sm the two small talents that take turns (flat values grow with TIER, shares with TIER_P), m the four mastery effects */
const WTH:Dict<{n:string,sm:[Dict,Dict],m:[Dict,Dict,Dict,Dict]}>={
 might:{n:'Raw Strength',sm:[{dmg:1,dmgP:.007},{dmg:1,acc:1.2}],m:[{dmgP:.06},{dmgL:.06},{fifth:.2},{stun:.05}]},
 pen:{n:'Can Opening',sm:[{dmg:1,acc:1},{dmg:1,apen:.008}],m:[{apen:.08},{trueP:.025},{accP:.07},{md:.02}]},
 tet:{n:'Tetanus',sm:[{dmg:1,bleedP:.03},{dmg:1,bleedC:.008}],m:[{bleedC:.06},{bleedP:.2},{bleedSpd:.2},{bleedHp:.002}]},
 grit:{n:'Grit',sm:[{dmg:1,hpP:.007},{dmg:1,hp:5}],m:[{ls:.012},{adrP:.002},{tough:.07},{hpP:.06}]},
 over:{n:'Overkill',sm:[{dmg:1,acc:1.2},{dmg:1,fin:.02}],m:[{warm:.012},{fin:.2},{cull:.05},{killhealP:.01}]},
 sight:{n:'Good Eyes',sm:[{acc:2.5,accP:.014},{acc:2.5,critdmg:2}],m:[{accP:.09},{ma:.04},{accDmg:.008},{reroll:.1}]},
 crit:{n:'Sore Spots',sm:[{acc:3,crit:.003},{critdmg:3,critX:.01}],m:[{crit:.025},{critX:.08},{expose:.01},{critHeal:.4}]},
 open:{n:'First Impressions',sm:[{acc:2.5,accP:.01},{critdmg:2.5,openP:.015}],m:[{openP:.15},{combo:1.5},{fresh:.05},{twice:.05}]},
 psn:{n:'Best Before',sm:[{acc:2.5,psnP:.025},{acc:2.5,psn:.007}],m:[{psn:.05},{psnP:.2},{psnMax:1},{psnSpd:.2}]},
 feet:{n:'Footwork',sm:[{eva:2,evaP:.011},{eva:2,evaP:.009}],m:[{evaP:.08},{dodgeSpd:.08},{hpP:.05},{evaDmg:.008}]},
 tempo:{n:'Tempo',sm:[{spd:.02,dmg:.7},{eva:2,evaP:.01}],m:[{aspd:.04},{pace:.01},{resp:.25},{charge:.08}]},
 back:{n:'Backchat',sm:[{eva:2,evaP:.01},{eva:1.6,rip:.012}],m:[{counter:.05},{rip:.15},{dodgeheal:1},{eslow:.03}]},
 claw:{n:'Claws Out',sm:[{eva:2,evaP:.01},{scratch:.01,scrP:.04}],m:[{scratch:.12},{scrP:.3},{evaDmg:.008},{thornsArm:.1}]},
 finds:{n:'Keen on Bins',sm:[{loot:.02,dmg:1.2},{coin:.6,gearx:.007}],m:[{loot:.1},{rare:.25},{dupe:.05},{steal:.01}]},
 coins:{n:'Small Change',sm:[{coin:.8,gearx:.007},{dmg:1.2,loot:.015}],m:[{coin:2},{mc:.06},{intr:.005},{matx:.15}]},
 gear:{n:'Hand-Me-Downs',sm:[{gearx:.008},{dmg:1.1,gearx:.003}],m:[{gearx:.07},{resA:.05},{legP:.012},{hpP:.06}]},
 study:{n:'Evening Classes',sm:[{xp:.006,dmg:1.2},{gearx:.007,coin:.5}],m:[{xp:.08},{offh:2},{rgain:.1},{skp:.1}]},
 pantry:{n:'Deep Pockets',sm:[{gearx:.007,dmg:.8},{dmg:1.2,stk:.2}],m:[{brd:2},{stk:2},{savefood:.1},{meatC:.2}]},
 plate:{n:'Padding',sm:[{def:1.2,defDmg:.01},{def:1.2,dmg:1}],m:[{defP:.08},{dr:.025},{defDmg:.1},{defHp:1}]},
 spikes:{n:'Prickly',sm:[{def:1,thorns:1.5},{def:1,thornsArm:.012}],m:[{thornsP:.15},{thornBleed:.1},{retal:.06},{armdmg:.12}]},
 shield:{n:'Hold It Up',sm:[{def:1.2,dmg:1},{def:1.2,shieldP:.004}],m:[{shieldP:.04},{blk:.025},{blkHeal:.6},{soak:.12}]},
 elem:{n:'All-Weather',sm:[{hp:4,resA:.004},{def:1,dmg:1}],m:[{resF:.08},{resC:.08},{resL:.08},{resA:.04}]},
 bulk:{n:'Big Portions',sm:[{hp:5,hpP:.008},{hp:5,hpP:.006}],m:[{hpP:.07},{mh:.03},{hpL:.3},{overheal:.06}]},
 rest:{n:'Putting Your Feet Up',sm:[{regenP:.0004,hpP:.004},{hp:5,hpP:.008}],m:[{regenI:.1},{regenP:.001},{wind2:.08},{resA:.04}]},
 eat:{n:'Leftovers',sm:[{hp:5,hpP:.007},{hp:4,killhealP:.001}],m:[{killhealP:.01},{feed:.15},{stk:2},{savefood:.1}]},
 weight:{n:'Throwing It Around',sm:[{hp:5,hpP:.006},{hp:4,hpdmg:.001}],m:[{hpdmg:.012},{bleedHp:.0015},{fresh:.05},{eslow:.03}]},
 tricks:{n:'Party Tricks',sm:[{dmg:.7,hp:2},{dmg:.5,rgain:.008}],m:[{skp:.12},{rgain:.12},{skFree:.08},{aspd:.03}]}};
/* Hybrid rings: notables on the middle ring between a direction and the next (the keystones HYK/HYK2 and the outer notables HYN2 are in 07-items.ts) */
const HYN1:WebNot[][]=[[{n:'Good Angle',e:{dmgP:.06,crit:.03}},{n:'Loaded Swing',e:{openP:.2}}],[{n:'Moving Target',e:{accP:.08,evaP:.08}},{n:'Flick of the Wrist',e:{aspd:.05}}],
 [{n:'Pocket Dial',e:{steal:.012}},{n:'Shortcut Through the Bins',e:{evaP:.09,loot:.08}}],[{n:'Patched Up',e:{gearx:.08}},{n:'Recycled Armour',e:{defP:.1,matx:.12}}],
 [{n:'Wax Jacket',e:{resA:.08}},{n:'Onion Layers',e:{defP:.08,hpP:.06}}],[{n:'Red Mist',e:{dmgP:.06,ls:.01}},{n:'Beer Belly Bump',e:{hpdmg:.018}}]];
/* small talents on the hybrid rings and the ways to them: one value of each side */
const HY_S:Dict[]=[{dmg:1,acc:1.6},{acc:1.6,eva:1.6},{eva:1.6,gearx:.004},{gearx:.004,def:.8},{def:.8,hp:4},{hp:4,dmg:1}];
/* Ring shapes: n places, r radius (units), nk places that hold notables or the keystone (0 = entry side); open = the last place is missing, so the
   ring is two arms; line = a twig of n places that leads away from its ring */
const SHAPE:Dict<{n:number,r:number,nk:number[],open?:number,line?:number}>={tri:{n:3,r:.5,nk:[]},w6:{n:6,r:.75,nk:[3]},w62:{n:6,r:.86,nk:[2,4]},w7:{n:7,r:.93,nk:[3,4]},w8:{n:8,r:1,nk:[3,5]},w10:{n:10,r:1.35,nk:[3,5,7]},w12:{n:12,r:1.7,nk:[4,6,8]},
 arms:{n:8,r:1,nk:[3,5],open:4},twig:{n:3,r:0,nk:[2],line:1},twig2:{n:2,r:0,nk:[1],line:1},one:{n:1,r:0,nk:[],line:1}};
/* The three layouts: r = distance from the centre (units), o = angle offset in the direction (deg), from = rings it is linked to, lv = per-level talents,
   portal = linked to the portals of all other directions, tr = value tier if it differs from TIER(r), od = heading of a twig (deg, 0 = outward), up = its first place faces the centre instead of its first link.
   R/L: the rings that link to the hybrid rings on the right and on the left (h, ob, ob2) */
type WebCl={id:string,t:string,r:number,o:number,from:string[],lv?:number,portal?:number,tr?:number,od?:number,up?:number,hy?:number,sz?:number};
const WEB_L:{R:string[],L:string[],c:WebCl[]}[]=[
 {R:['a2','o2','o4','x2'],L:['a1','o1','o3','x1'],c:[ /* Muscle, Scrounging */
  {id:'c0',t:'tri',r:2.8,o:0,from:['S']},{id:'a1',t:'w6',r:5.6,o:-15,from:['c0']},{id:'a2',t:'w6',r:5.6,o:15,from:['c0']},{id:'c3',t:'tri',r:8,o:0,from:['a1','a2'],lv:1},
  {id:'b1',t:'w8',r:9.7,o:-20,from:['a1']},{id:'b2',t:'arms',r:9.7,o:20,from:['a2']},{id:'m',t:'w10',r:12.2,o:0,from:['c3','b1','b2']},
  {id:'t1',t:'twig',r:14.4,o:-10,from:['m'],od:-8,tr:3},{id:'t2',t:'twig',r:14.4,o:10,from:['m'],od:8,tr:3},
  {id:'o0',t:'w8',r:16.15,o:0,from:['m']},{id:'o1',t:'w6',r:15.2,o:-21,from:['b1']},{id:'o2',t:'w62',r:15.2,o:21,from:['b2']},
  {id:'o3',t:'w8',r:19,o:-12.5,from:['o1','o0']},{id:'o4',t:'arms',r:19,o:12.5,from:['o2','o0']},{id:'k',t:'twig',r:18.4,o:0,from:['o0']},
  {id:'o5',t:'w10',r:22.4,o:0,from:['o3','o4']},{id:'x1',t:'arms',r:23,o:-17,from:['o3']},{id:'x2',t:'w7',r:23,o:17,from:['o4']},
  {id:'s1',t:'one',r:12.9,o:13,from:['b2'],sz:0},{id:'s2',t:'one',r:21.7,o:8.5,from:['o4','o5'],sz:0},{id:'pt',t:'one',r:13.2,o:-13.2,from:['m'],portal:1}]},
 {R:['b2','e2','g2','g2'],L:['b1','e1','g1','g1'],c:[ /* Aim, Thick Skin */
  {id:'c0',t:'tri',r:2.8,o:0,from:['S']},{id:'a1',t:'w8',r:6,o:0,from:['c0']},{id:'b1',t:'w6',r:8.6,o:-20,from:['a1']},{id:'b2',t:'w6',r:8.6,o:20,from:['a1']},{id:'c3',t:'tri',r:9.2,o:0,from:['a1'],lv:1},
  {id:'d1',t:'w8',r:12,o:-13,from:['b1','c3']},{id:'d2',t:'arms',r:12,o:13,from:['b2','c3']},{id:'k1',t:'twig',r:12.3,o:0,from:['d1','d2'],tr:3},
  {id:'e1',t:'w8',r:16.4,o:-19,from:['d1']},{id:'e2',t:'w8',r:16.4,o:19,from:['d2']},{id:'p',t:'w62',r:16.6,o:0,from:['e1','e2'],up:1},
  {id:'k2',t:'twig',r:18.1,o:-8,from:['p'],od:-25},{id:'t3',t:'twig',r:18.1,o:8,from:['p'],od:25,tr:5},
  {id:'f',t:'w12',r:20.4,o:0,from:['p']},{id:'g1',t:'w7',r:21.4,o:-16,from:['e1','f']},{id:'g2',t:'arms',r:21.4,o:16,from:['e2','f']},
  {id:'t1',t:'twig',r:23.3,o:-18,from:['g1']},{id:'t2',t:'twig',r:23.3,o:18,from:['g2']},{id:'t4',t:'twig2',r:23.3,o:0,from:['f']},
  {id:'s1',t:'one',r:10.9,o:0,from:['c3'],sz:0},{id:'s2',t:'one',r:18.9,o:21.5,from:['e2','g2'],sz:0},{id:'pt',t:'one',r:14.5,o:-6.4,from:['d1'],portal:1}]},
 {R:['a2','f2','g2','g2'],L:['a1','f1','g1','g1'],c:[ /* Hustle, Stamina */
  {id:'c0',t:'tri',r:2.8,o:0,from:['S']},{id:'a1',t:'w6',r:5.4,o:-15,from:['c0']},{id:'a2',t:'w6',r:5.4,o:15,from:['c0']},{id:'b0',t:'w8',r:8.6,o:0,from:['a1','a2']},
  {id:'c1',t:'w7',r:9.4,o:-21,from:['a1']},{id:'c2',t:'w7',r:9.4,o:21,from:['a2']},{id:'c3',t:'tri',r:11.2,o:0,from:['b0'],lv:1},
  {id:'d1',t:'w8',r:13,o:-14,from:['c1','c3'],tr:3},{id:'d2',t:'arms',r:13,o:14,from:['c2','c3'],tr:3},{id:'k1',t:'twig',r:12.5,o:0,from:['c3'],tr:3},
  {id:'p',t:'w62',r:16.35,o:0,from:['d1','d2'],up:1},{id:'f1',t:'w8',r:17,o:-20,from:['d1'],tr:5},{id:'f2',t:'arms',r:17,o:20,from:['d2']},
  {id:'e',t:'w10',r:20,o:0,from:['p']},{id:'k2',t:'twig',r:18.6,o:11.5,from:['f2']},{id:'k3',t:'twig',r:18.6,o:-11.5,from:['f1'],tr:5},
  {id:'g1',t:'w7',r:22.6,o:-14,from:['f1','e']},{id:'g2',t:'w8',r:22.6,o:14,from:['f2','e']},
  {id:'s1',t:'one',r:10.7,o:-11.5,from:['b0','c1'],sz:0},{id:'s2',t:'one',r:16.5,o:9.5,from:['f2','p'],sz:0},{id:'pt',t:'one',r:16.4,o:-10,from:['f1'],portal:1}]}];
/* hybrid rings between a direction and the next: link index = entry of R/L above */
const WEB_X:(WebCl&{lk:number})[]=[{id:'h',t:'tri',r:7.4,o:30,from:[],hy:1,lk:0},{id:'ob',t:'w10',r:13.5,o:30,from:['h'],hy:1,lk:1},{id:'ob2',t:'w10',r:19.5,o:30,from:['ob'],hy:1,lk:2},
 {id:'hub',t:'one',r:22.6,o:30,from:[],hy:1,lk:3,sz:3}];
const HY_TH=['open','tempo','finds','gear','elem','weight']; /* theme of the mastery on the outer hybrid ring; the middle one has Party Tricks (skills) */
const U=61.6, /* 22.12.2026 (Lutz): everything 10% further apart (was 56) */N=({} as Dict),E=[],RINGS:Dict[]=[],PATHSTEP=.95,MAX_TRAVEL=3,LABR=4.6,WEB_R=30 /* edge of the web in units: the rings of postcards lie beyond the old rim */,FIT=3900;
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
addN('S',0,0,'start',"Nobody’s Kid",{hp:5},'#e8efe7');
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
  else if(cl.sz!=null)addN(id,x,y,'socket',cl.sz?'Postcard Slot':'Badge Slot',{},cl.sz?'#e8c088':'#9fd6ef');
  else if(cl.portal)addN(id,x,y,'portal',`${b.n} Portal`,{},'#c58cf2');
  else if(cl.hy)addN(id,x,y,'small',`${b.n} and ${B.n}`,tierE(HY_S[i],f),col);
  else if(cl.lv)addN(id,x,y,'small',b.lv.stk?'Deep Pockets':'Growing '+b.n,b.lv,col);
  else if(T)addN(id,x,y,'small',T.n,smE(T.sm[k%2],f),col);
  else addN(id,x,y,'small',b.n,tierE(b.f0||b.s,f),col);
  N[id].dr=dr;if(cl.sz!=null)N[id].sz=cl.sz;C.mem.push(id)}
 C.mem.forEach((id,k)=>{if(sh.line?k:1){const z=sh.line?C.mem[k-1]:C.mem[(k+1)%C.mem.length];if(!(sh.open&&k===sh.open-1))E.push(sh.line?[z,id,0]:[id,z,sh.n>3?rr:0])}});
 if(sh.n>3&&!sh.line)RINGS.push({x:C.x,y:C.y,r:rr,c:col,m:key});
 if(T&&nb.length&&!sh.line){const M:Mast=MAST[key]={id:'M:'+key,n:T.n,k:'mast',x:Math.round(C.x),y:Math.round(C.y),c:col,th:W!.th,opts:[],nb,R:rr};
  T.m.forEach((e,j)=>{const id=`${key}.m${j}`;addN(id,C.x,C.y,'mastery',M.n,e,col);Object.assign(N[id],{dr,g:key,mk:W!.th+j});M.opts.push(id);for(const z of nb)E.push([z,id,-1])})}}
/* the place of a ring where a way starts: the nearest one; ways to a portal never start at a notable (far) */
const near=(C,pt,far?:number)=>C.mem.filter(id=>(N[id].k==='small'||N[id].k==='notable'||C.cl.t==='one')&&!(far&&N[id].k==='notable')&&(!SHAPE[C.cl.t].line||id===C.mem[0])).reduce((best,id)=>{const d=Math.hypot(N[id].x-pt.x,N[id].y-pt.y);return d<best[1]?[id,d]:best},[null,1e9])[0];
for(const[key,C]of Object.entries(CC)){const{cl,i}=C,b=BR[i],B=BR[(i+1)%6];
 C.from.forEach((r,q)=>{const S2=CC[r],A=S2?N[near(S2,C,cl.portal)]:N.S,Z=N[near(C,S2||{x:0,y:0})],d=Math.hypot(Z.x-A.x,Z.y-A.y),n=Math.min(cl.id==='hub'?5:MAX_TRAVEL,Math.max(cl.portal?2:0,Math.round(d/(PATHSTEP*U))-1)),hy=!!cl.hy,f=cl.tr||TIER(cl.r);let prev=A.id;
  for(let j=1;j<=n;j++){const t=j/(n+1),id=`${key}-${q}.${j}`;addN(id,A.x+(Z.x-A.x)*t,A.y+(Z.y-A.y)*t,'small',hy?`${b.n} and ${B.n}`:b.n,tierE(hy?HY_S[i]:cl.r>=13&&b.so?(j%2===0?b.soAlt:b.so):(j%2===0&&b.alt?b.alt:b.s),f),hy?HYC:b.c).dr=hy?[i,(i+1)%6]:[i];E.push([prev,id,0]);prev=id}
  E.push([prev,Z.id,0])})}
/* web revision: saves from before the last full rebuild (TREE_BUILT) get all web points back, since every ring has moved.
   TREE_CHANGED = [revision, node id] for single talents whose effect changes later: only those (and anything only linked through them) are refunded */
const TREE_REV=3,TREE_BUILT=3,TREE_CHANGED:[number,string][]=[];
const ADJ={};for(const[a,b]of E){(ADJ[a]=ADJ[a]||[]).push(b);(ADJ[b]=ADJ[b]||[]).push(a)}
/* a mastery hangs on the notables of its ring but is never a way through: walk the web with webNext */
const webNext=(id:string):string[]=>N[id]&&N[id].k!=='mastery'?ADJ[id]||[]:[];
/* the learned talents that hang together with the start; at most one mastery effect per ring, and every effect once */
function treeReach(tree:Dict):{S:number}&Dict{const seen:{S:number}&Dict={S:1},q=['S'],mk=new Set<string>();while(q.length){const x=q.pop()!;for(const y of webNext(x))if(tree[y]&&!seen[y]&&N[y]){const n=N[y];if(n.k==='mastery'){if(mk.has(n.g)||mk.has(n.mk))continue;mk.add(n.g).add(n.mk)}seen[y]=1;q.push(y)}}return seen}
/* mastery effect already used up: another one in the same ring, or the same effect in another ring */
const mastTaken=(id:string,tree:Dict)=>{const n=N[id];return Object.values(MAST).some(M=>M.opts.some(o=>tree[o]&&o!==id&&(N[o].g===n.g||N[o].mk===n.mk)))};
/* portals: each one counts as next to every other portal, so learning one lets you continue in another direction (the link is not drawn as a line) */
