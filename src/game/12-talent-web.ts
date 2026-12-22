/* ---------- talent web: a large PoE-style web, generated from data ---------- */
/* Each branch has 9 hand-named notables; [8] is the keystone. ou = own outer-ring notables (by notable index);
   outer slots without one would reuse the inner notable as a stronger "II" version. Since E0 part 4 (17.12.2026) every outer slot has its own notable. */
const BR=[
 {n:'Muscle',nn:{o3:[{n:'Heavy Lifting',e:{dmgP:.11}},{n:'Bruiser',e:{dmgP:.045,hpP:.05}}],o4:[{n:'Splintered Knuckles',e:{dmg:4,pierce:2,apen:.04}},{n:'Follow-Through',e:{dmg:3,mom:.125}}]},c:'#f08a4b',s:{dmg:1},lv:{dmgL:.1},no:[
  {n:'Expired Gym Membership',e:{dmg:3,accP:.06}},{n:'Heavy Swing',e:{dmgP:.06,dmg:1}},{n:'Can Opener',e:{pierce:2,apen:.05}},{n:'Knuckle Sandwich',e:{pierce:1,dmg:2,apen:.03}},{n:'Shopping-Bag Grip',e:{dmg:2,hp:10}},
  {n:'Brute Force',e:{dmgP:.075,dmg:2}},{n:'Crushing Blow',e:{critdmg:4,dmg:2}},{n:'Pre-Workout',e:{dmg:4,ls:.015}},{n:'Wrecking Ball',e:{apen:.4,dmg:5,wreck:1}}],
  ou:{0:{n:'Finishing Move',e:{fin:.3,dmg:4}},1:{n:'Adrenaline',e:{adrP:.005,hp:10}},2:{n:'Momentum',e:{mom:.25,dmg:3}},3:{n:'Rusty Nail',e:{bleedC:.05,dmg:2,bleedP:.2}},6:{n:'Pallet Jack',e:{dmg:2,md:.06,critdmg:2}},7:{n:'Protein Shake',e:{dmg:3,ls:.02,hpP:.06}},8:{n:'Haymaker',e:{dmg:4,haymaker:1}}}},
 {n:'Aim',nn:{o3:[{n:'Laser Pointer',e:{accP:.15,crit:.03}},{n:'Dead Centre',e:{critdmg:12,critX:.05,acc:4,accP:.06}}],o4:[{n:'Spotter',e:{acc:6,accP:.06,openP:.1}},{n:'Called It',e:{crit:.04,critdmg:8,critX:.05}}]},c:'#f2c14e',s:{acc:2},alt:{acc:1,critdmg:1},so:{acc:2,accP:.02},soAlt:{acc:1,critdmg:3,critX:.01},f0:{acc:2,crit:.01},lv:{accL:.2,dmgL:-.1}, /* 0.130 (Ari): every second Aim talent gives flat crit damage (×1/3/5/7 outward), outer ones also +1% crit damage */no:[
  {n:'Keen Eye',e:{acc:6,crit:.05}},{n:'Steady Hands',e:{accP:.15}},{n:'Bullseye',e:{critdmg:3,crit:.03}},{n:'Pigeon’s Gaze',e:{acc:6,crit:.03}},{n:'Weak Spot',e:{pierce:1,acc:4,apen:.05}},
  {n:'Counterpunch',e:{acc:3,counter:.08}},{n:'Arcade Champion',e:{crit:.06}},{n:'Pinpoint',e:{critdmg:50/3}},{n:'Headshot',e:{acc:12,crit:.05,hs:1}}],
  ou:{0:{n:'Night School',e:{xp:.15,acc:4}},1:{n:'Reading Glasses',e:{accP:.18,ma:.08}},2:{n:'Opening Shot',e:{open:5,acc:6}},3:{n:'Combo Meter',e:{combo:1,acc:4}},6:{n:'Combo Meter II',e:{combo:2,acc:8}},7:{n:'Spirit Level',e:{critdmg:10,critX:.1,crit:.02,acc:2}},8:{n:'Steady Aim',e:{acc:10,steady:1}}}},
 {n:'Hustle',nn:{o3:[{n:'Parkour',e:{evaP:.25,evaDmg:.01}},{n:'Elbows Out',e:{eva:5,evaP:.06,counter:.06,evaDmg:.005,scratch:.1}}],o4:[{n:'Double Espresso',e:{spd:.08,eva:3,aspd:.06}},{n:'Slippery When Wet',e:{eva:6,evaP:.06,rip:.2,evaDmg:.01,scratch:.15}}]},c:'#5fb86c',s:{eva:2,evaP:.01},so:{eva:2,evaP:.03},soAlt:{spd:.02,eva:1,evaP:.02},f0:{eva:2,spd:.02},lv:{evaL:.15},alt:{spd:.02,eva:1,dmg:1},no:[
  {n:'Quick Feet',e:{eva:5,spd:.08,charge:.1}},{n:'Clean Sneakers',e:{evaP:.12}},{n:'Second Wind',e:{dodgeheal:2,eva:2}},{n:'Blur',e:{evaP:.18}},{n:'Energy Drink',e:{spd:.1}},
  {n:'Cheap Shot',e:{eva:2,counter:.1}},{n:'Thumb Reflexes',e:{spd:.12,acc:2}},{n:'Fare Dodger',e:{eva:10,dodgeheal:1}},{n:'Sugar Rush',e:{spd:.2,eva:4,sugar:1}}],
  ou:{0:{n:'Quick Turnaround',e:{resp:.3,eva:4}},1:{n:'Bus Sprint',e:{evaP:.14,aspd:.05}},2:{n:'Sidestep and Slap',e:{rip:.5,eva:6}},3:{n:'Double Tap',e:{twice:.15,spd:.06,aspd:.04}},6:{n:'Not Even There',key:1,e:{eva:6,untouch:1}},7:{n:'Ticket Inspector Radar',e:{eva:6,me:.06,dodgeheal:1.5}},8:{n:'Ghost',e:{eva:8,ghost:1}}}},
 {n:'Scrounging',nn:{o3:[{n:'Coupon Clipper',e:{coin:5,gearx:.08}},{n:'Bin Day',e:{loot:.1,matx:.15}}],o4:[{n:'Lost Property',e:{loot:.1,gearx:.12}},{n:'Stash Spot',e:{brd:2,coin:2,xp:.06,offh:1}}]},c:'#c58cf2',s:{coin:1,gearx:.008},lv:{stk:1},alt:{loot:.05,dmg:1},no:[ /* 14.12.2026 (Lutz): Scrounging small talents +0.8% gear values, every second +1 Damage (grows outward), so scroungers can fight */
  {n:'Lucky Find',e:{loot:.2,coin:2,gearx:.16}},{n:'Coins Under the Sofa',e:{coin:2,xp:.05}},{n:'Pocket Pantry',e:{brd:2,stk:1,coin:1,offh:1}},{n:'Magpie',e:{loot:.12,gearx:.24}},{n:'Haggler',e:{coin:3,xp:.05}},
  {n:'Packed Lunch',e:{brd:2,stk:2}},{n:'Dumpster Diver',e:{loot:.15,coin:1,gearx:.2}},{n:'Deposit Bottles',e:{coin:4,xp:.08}},{n:'Working the System',e:{loot:.3,coin:3,brd:1,gearx:.2,wts:1}}],
  ou:{0:{n:'Shift Work',e:{offh:2,xp:.08}},1:{n:'Night Bus Reading',e:{xp:.1,matx:.15,dmg:1}},2:{n:'Rumour Mill',e:{rare:1,loot:.1}},3:{n:'Sock Drawer',e:{intr:.01,coin:2}},6:{n:'Skip Diving',e:{loot:.2,gearx:.4,rare:.1}},7:{n:'Bottle Bank Run',e:{xp:.12,gearx:.2,dmg:2}},8:{n:'Hoarder',e:{coin:3,hoard:1}}}},
 {n:'Thick Skin',nn:{o3:[{n:'Padded Everything',e:{defP:.1,hpP:.08,resC:.12}},{n:'Shrug It Off',e:{def:2,blk:.03,retal:.1}}],o4:[{n:'Barbed Fence',e:{thorns:8,thornsArm:.08,def:2,scratch:.15}},{n:'Riot Shield',e:{def:3,blk:.025,shield:6,resL:.12}}]},c:'#6fb7ff',s:{def:1},alt:{def:1,thorns:1,dmg:1},f0:{def:1,thorns:1},lv:{defL:.05},no:[
  {n:'Thick Hide',e:{def:3,hp:10,armdmg:.2}},{n:'Bin-Lid Shield',e:{def:1,blk:.05}},{n:'Thorny Hoodie',e:{thorns:3,thornsArm:.05,def:1}},{n:'Iron Skin',e:{defP:.15}},{n:'Barbed-Wire Jacket',e:{thorns:5,thornsArm:.08}},
  {n:'Bulwark',e:{def:2,hpP:.06}},{n:'Hold the Line',e:{def:2,regenP:.001,regen:1,regenI:.05}},{n:'Concrete Wall',e:{def:3,blk:.04,retal:.08}},{n:'Razor Wire',e:{thornsArm:.5,def:3,razor:1}}],
  ou:{0:{n:'Steel-Toe Boots',e:{def:3,hp:6,armdmg:.3,mr:.05}},1:{n:'Wheelie-Bin Fort',e:{blk:.06,shieldP:.06,def:1}},2:{n:'Zipped Hoodie',e:{shieldP:.05,def:2}},3:{n:'Bin-Lid Bash',e:{stun:.12,def:2}},6:{n:'Scaffolding',e:{def:1,defP:.1,regenP:.001,regenI:.08}},7:{n:'Load-Bearing Wall',e:{def:2,mr:.08,retal:.12}},8:{n:'Brick House',e:{def:4,hp:20,brick:1,defDmg:.2}}}},
 {n:'Stamina',nn:{o3:[{n:'Second Breakfast',e:{hpP:.15,regenP:.001,regen:1,resF:.12}},{n:'Iron Lungs',e:{hp:20,hpP:.06,killheal:2,resA:.05}}],o4:[{n:'Tough Love',e:{hp:25,hpP:.06,regenP:.00067,regen:.5}},{n:'Power Nap',e:{regenP:.00133,regen:1.5,hpP:.08,regenI:.1}}]},c:'#e5484d',s:{hp:5},so:{hp:5,hpP:.02},soAlt:{regenP:.00033,regen:.5,hpP:.01},f0:{hp:5,hpdmg:.005},lv:{hpL:.25},alt:{regenP:.00033,regen:.5},no:[
  {n:'Microwave Dinners',e:{hp:20,regenP:.00067,regen:.5,hpdmg:.015}},{n:'Free Samples',e:{hp:10,regenP:.001,regen:1}},{n:'Hearty Appetite',e:{killheal:3,hp:5,bleedC:.05}},{n:'Plasters',e:{regenP:.00167,regen:1.5,regenI:.08}},{n:'Second Helping',e:{killheal:2,stk:1}},
  {n:'Ox Strength',e:{hpP:.12}},{n:'Radiator Nap',e:{regenP:.00133,regen:1.5,hp:10}},{n:'All You Can Eat',e:{killheal:4,hp:10,stk:2}},{n:'Heavyweight',e:{hp:30,hpdmg:.07,heavy:1}}],
  ou:{0:{n:'Batch Cooking',e:{hp:15,feed:.15,hpdmg:.03,regenP:.0007}},1:{n:'Tea Urn',e:{hp:6,regenI:.12,regenP:.001}},2:{n:'Pest-Control Survivor',key:1,e:{hp:15,roach:1}} /* E0 part 6 (18.12.2026): rule keystone, replaces Butcher’s Eye (its meat and burger bonus moved to Buffet Strategy) */,3:{n:'First-Aid Kit',e:{regenP:.002,regenI:.12,mh:.04}},6:{n:'Throwing Your Weight Around',e:{hp:20,hpP:.06,hpdmg:.02,bleedHp:.003}},7:{n:'Buffet Strategy',e:{hp:8,mh:.05,killheal:5,stk:1,meatC:.3,brgH:6}},8:{n:'Iron Stomach',e:{hp:30,stk:2,stomach:1}}}}];
/* Cluster shapes: ring size, ring radius (units), ring positions that hold notables (0 = entry side) */
const SHAPE={tri:{n:3,r:.5,nk:[]},w6:{n:6,r:.75,nk:[3]},w8:{n:8,r:1,nk:[3,5]},w10:{n:10,r:1.35,nk:[3,5,7]}};
/* Cluster layout per direction: r = distance from centre (units), o = angle offset (deg), from = linked clusters ('+x' = cluster x of the next direction),
   no = notable indexes (t2 = outer-ring "II" version), hy = mixes this direction with the next one */
const CL=[
 {id:'c0',t:'tri',r:2.8,o:0,from:['S']},
 {id:'c1',t:'w6',r:5.6,o:-15,from:['c0'],no:[0]},
 {id:'c2',t:'w6',r:5.6,o:15,from:['c0'],no:[1]},
 {id:'c3',t:'tri',r:8,o:0,from:['c1','c2'],lv:1},
 {id:'c4',t:'w8',r:9.7,o:-20,from:['c1'],no:[2,3]},
 {id:'c5',t:'w8',r:9.7,o:20,from:['c2'],no:[4,5]},
 {id:'c6',t:'w10',r:12.6,o:0,from:['c3'],no:[6,8,7]},
 {id:'h',t:'tri',r:7.4,o:30,from:['c2','+c1'],hy:1},
 {id:'o0',t:'w8',r:16,o:0,from:['c6'],no:[0,1],t2:1,portal:1}, /* portal between the two notables: linked to the portals of all other directions */
 {id:'o1',t:'w6',r:15.2,o:-21,from:['o0'],no:[2],t2:1},
 {id:'o2',t:'w6',r:15.2,o:21,from:['o0'],no:[3],t2:1},
 {id:'o3',t:'w8',r:19,o:-12,from:['o1'],nn:'o3'}, /* nn: the direction's own outer notables (BR[i].nn) */
 {id:'o4',t:'w8',r:19,o:12,from:['o2'],nn:'o4'},
 {id:'o5',t:'w10',r:21.5,o:0,from:['o3','o4'],no:[6,8,7],t2:1},
 {id:'ob',t:'w8',r:13.5,o:30,from:['h','o2','+o1'],hy:1,ky:1}, /* ky: holds the hybrid keystone opposite its entry */
 {id:'ob2',t:'w10',r:19.5,o:30,from:['o4','+o3'],hy:1,ky2:1}]; /* ky2: outer hybrid keystone (HYK2) and two hybrid notables (HYN2) */
const U=61.6, /* 22.12.2026 (Lutz): everything 10% further apart (was 56) */N=({} as Dict),E=[],RINGS=[],PATHSTEP=.95,MAX_TRAVEL=3,LABR=4.6,FIT=3410;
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
const CC:Dict={};
BR.forEach((b,i)=>CL.forEach(cl=>{CC[i+cl.id]={...P(cl.r,-90+i*60+cl.o),cl,i,mem:[]}}));
const ref=(i,r)=>r==='S'?null:r[0]==='+'?CC[(i+1)%6+r.slice(1)]:CC[i+r];
for(const[key,C]of Object.entries(CC)){const{cl,i}=C,sh=SHAPE[cl.t],b=BR[i],B=BR[(i+1)%6],src=ref(i,cl.from[0])||{x:0,y:0},a0=Math.atan2(src.y-C.y,src.x-C.x),rr=sh.r*U;
 for(let k=0;k<sh.n;k++){const ang=a0+k*2*Math.PI/sh.n,x=C.x+rr*Math.cos(ang),y=C.y+rr*Math.sin(ang),id=key+'.'+k,nk=cl.no?sh.nk.indexOf(k):-1;
  const nk2=sh.nk.indexOf(k);
  if(cl.ky&&k===sh.n/2){const K=HYK[i];addN(id,x,y,'key',K.n,tierE(K.e,TIER(cl.r)),'#d7ded9')}
  else if(cl.portal&&k===sh.n/2){addN(id,x,y,'portal',`${b.n} Portal`,{},'#c58cf2')}
  else if(cl.ky2&&k===sh.n/2){const K=HYK2[i];addN(id,x,y,'key',K.n,tierE(K.e,TIER(cl.r)),'#d7ded9')}
  else if(cl.ky2&&nk2>=0){const no=HYN2[i][nk2?1:0];addN(id,x,y,'notable',no.n,tierE(no.e,TIER(cl.r)),'#b9c7be')}
  else if(cl.nn&&nk2>=0){const no=b.nn[cl.nn][nk2];addN(id,x,y,'notable',no.n,tierE(no.e,TIER(cl.r)),b.c)}
  else if(nk>=0){const ix=cl.no[nk],ou=cl.t2&&b.ou&&b.ou[ix],no=ou||b.no[ix],kind=ix===8||(ou&&ou.key)?'key':'notable';addN(id,x,y,kind,ou?no.n:cl.t2?no.n+' II':no.n,ou?tierE(no.e,TIER(cl.r)):cl.t2?tierE(no.e,TIER(cl.r),2):tierE(no.e,TIER(cl.r)),b.c)} /* II: shares ×2, flats by tier */
  else addN(id,x,y,'small',cl.hy?`${b.n} and ${B.n}`:cl.lv&&b.lv?(b.lv.stk?'Deep Pockets':'Growing '+b.n):b.n,cl.lv&&b.lv&&!cl.hy?b.lv:tierE(cl.hy?mix(b.s,B.s):cl.id==='c0'&&b.f0?b.f0:cl.r>=13&&b.so?(k%2?b.soAlt:b.so):(k%2&&b.alt?b.alt:b.s),TIER(cl.r)),cl.hy?'#b9c7be':b.c);
  N[id].dr=cl.hy?[i,(i+1)%6]:[i];C.mem.push(id)}
 if(sh.n>3)RINGS.push({x:C.x,y:C.y,r:rr,c:cl.hy?'#b9c7be':b.c});
 C.mem.forEach((id,k)=>E.push([id,C.mem[(k+1)%sh.n],sh.n>3?rr:0]))}
const near=(C,pt)=>C.mem.filter(id=>N[id].k==='small').reduce((best,id)=>{const d=Math.hypot(N[id].x-pt.x,N[id].y-pt.y);return d<best[1]?[id,d]:best},[null,1e9])[0];
for(const[key,C]of Object.entries(CC)){const{cl,i}=C,b=BR[i],B=BR[(i+1)%6];
 cl.from.forEach(r=>{const S2=ref(i,r),A=S2?N[near(S2,C)]:N.S,Z=N[near(C,S2||{x:0,y:0})],d=Math.hypot(Z.x-A.x,Z.y-A.y),n=Math.min(MAX_TRAVEL,Math.max(0,Math.round(d/(PATHSTEP*U))-1)),hy=cl.hy||r[0]==='+';let prev=A.id;
  for(let j=1;j<=n;j++){const t=j/(n+1),id=`${key}-${r}.${j}`;addN(id,A.x+(Z.x-A.x)*t,A.y+(Z.y-A.y)*t,'small',hy?`${b.n} and ${B.n}`:b.n,tierE(hy?mix(b.s,B.s):cl.r>=13&&b.so?(j%2===0?b.soAlt:b.so):(j%2===0&&b.alt?b.alt:b.s),TIER(cl.r)),hy?'#b9c7be':b.c).dr=hy?[i,(i+1)%6]:[i];E.push([prev,id,0]);prev=id}
  E.push([prev,Z.id,0])})}
/* nodes whose effect changed in a later web revision: saves from before that revision get them refunded (with anything only linked through them) */
const TREE_REV=1,TREE_CHANGED=[[1,Object.keys(N).find(k=>N[k].n==='Pest-Control Survivor')]];
const ADJ={};for(const[a,b]of E){(ADJ[a]=ADJ[a]||[]).push(b);(ADJ[b]=ADJ[b]||[]).push(a)}
/* portals: each one counts as next to every other portal, so learning one lets you continue in another direction (the link is not drawn as a line) */
