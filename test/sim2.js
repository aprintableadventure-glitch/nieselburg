// Balancing bot: plays one hero for one target class from level 1 until Big Gaz falls (or a time limit).
// 13.12.2026 (Lutz): three player profiles, so we can see whether bosses are roadblocks:
//   strong: bottleneck scoring for talents and gear, plans keystones ahead, sets as a whole, crafts and engraves,
//           second loadout against the next boss, picks the area with the most XP per hour, tries bosses from 90% of their level
//   medium: bottleneck scoring without look-ahead, crafts, highest area without XP penalty, tries bosses at their level
//   weak:   fixed weights (the old bot), every 3rd point random in any direction, no priority for class-tree skills, drops only, compares base stats only,
//           stays in an area until 10 levels over its top, tries a boss as soon as it is open
// All profiles: Day and Night shift only, the game's real XP penalty, K.O. brake, sells unused gear, keeps materials.
window.BOT2=(function(){const E=window.__ew;
const BOSSES=[['bunker','Big Red'],['toilet','Saint Pidge'],['roof','Chair Eileen'],['busstop','Big Gaz']];
// koCap (25.12.2026): how many levels below the hero K.O.s may push the area choice. Without it a hero with little HP climbed to 80 and then farmed
//   the Public Toilet for over 100 hours, although areas near its level gave three times the XP; an area that knocks it out twice still gets its hour off
const PROF={
 strong:{koCap:20,trade:1,real:1,engpass:1,caps:1,look:1,rnd:0,sets:1,craft:1,engrave:1,boss2:1,area:'xph',bossAt:.9,bossFarm:3,bossGap:300,home:1,shop:1,pet:'best',energy:1},
 medium:{trade:1,engpass:1,caps:1,look:0,rnd:0,sets:0,craft:1,engrave:0,boss2:0,area:'top',bossAt:1,bossFarm:5,bossGap:300,home:1,shop:1,pet:'combat',energy:0},
 weak:{engpass:0,caps:0,look:0,rnd:1/3,anyDir:1,noSkill:1,sets:0,craft:0,engrave:0,boss2:0,area:'lazy',bossAt:0,bossFarm:0,bossGap:1200,home:5,shop:0,pet:'first',energy:0}};
// base value of one point of a stat; % keys are scaled by the current stat
const W={resF:12,resC:12,resL:12,resA:36,dmg:3,def:3,acc:1.5,eva:2,hp:.6,regen:4,pierce:3,critdmg:.8,crit:25,spd:25,dodgeheal:1.5,thorns:2,killheal:1,coin:.1,loot:2,brd:.3,stk:1,ls:40,counter:30,blk:25,mom:15,open:.5,fin:20,adr:4,adrP:600,openP:20,critX:100,combo:3,stun:40,bleed:6,rip:15,twice:60,shield:1,xp:30,
 apen:30,psn:40,psnMax:10,bleedC:40,bleedP:20,steal:5,thornsArm:30,thornBleed:20,bleedHp:3000,psnP:15,psnSpd:10,bleedSpd:10,rgain:20,skp:20,skFree:20,dupe:5,savefood:5,gearx:20,matx:2,feed:5,offh:1,resp:5,rare:5,meatC:1,brgH:.2,intr:1};
// which weights count as defence and which as offence for the bottleneck rule (the rest is utility and stays as it is)
const DEF_K=['resF','resC','resL','resA','def','eva','hp','regen','dodgeheal','killheal','ls','blk','shield','resp','brgH','intr'];
const OFF_K=['dmg','acc','crit','critdmg','spd','pierce','apen','twice','counter','mom','open','openP','fin','adr','adrP','critX','combo','stun','bleed','rip','psn','psnMax','bleedC','bleedP','steal','thorns','thornsArm','thornBleed','bleedHp','psnP','psnSpd','bleedSpd','offh'];
/* 25.12.2026: effects that came with the rebuilt talent web, as a rough share of the hero's damage or life */
/* Since the rebuild every talent has one clear effect, so the strong bot can no longer pick up lifesteal or Tetanus "on the side" of a damage talent:
   it has to know what they are worth. Shares of the hero's damage (D) and life (H), read off the combat rules with a typical fight of about five hits.
   Before, these had fixed weights that meant nothing next to 900 damage. Used by the real-value bot (strong) for talents, badges and items alike */
const D_=S=>S.dmax*W.dmg,H_=S=>S.dmax*W.dmg*.6,critS=S=>Math.min(.6,(S.crit||0)*1.8);
const REALK={ls:(x,S)=>x*6*H_(S),killheal:(x,S)=>x/S.maxHp*4*H_(S),killhealP:(x,S)=>x*4*H_(S),dodgeheal:(x,S)=>x/100*4*H_(S),shield:(x,S)=>x/S.maxHp*.6*H_(S),shieldP:(x,S)=>x*.6*H_(S),stun:(x,S)=>x*.5*H_(S),eslow:(x,S)=>x*.8*H_(S),
 fin:(x,S)=>x*.25*D_(S),adrP:(x,S)=>x*35*D_(S),adr:(x,S)=>x*3.5*W.dmg,openP:(x,S)=>x*.22*D_(S),open:(x,S)=>x*.22*W.dmg,critX:(x,S)=>x*critS(S)*D_(S),critdmg:(x,S)=>x*(S.crit||0)*W.dmg,combo:(x,S)=>x*4*W.dmg,mom:(x,S)=>x*.1*D_(S),counter:(x,S)=>x*.5*D_(S),twice:(x,S)=>x*D_(S),rip:(x,S)=>x*.15*D_(S),
 bleedC:(x,S)=>x*(S.bleed||0)*W.dmg,bleedP:(x,S)=>x/(1+(S.bleedP||0))*(S.bleedC||0)*(S.bleed||0)*W.dmg,bleedSpd:(x,S)=>x*.5*(S.bleedC||0)*(S.bleed||0)*W.dmg,psn:(x,S)=>x*.5*D_(S),psnP:(x,S)=>x*.5*(S.psn||0)*D_(S),psnSpd:(x,S)=>x*.2*(S.psn||0)*D_(S),psnMax:(x,S)=>x*.05*(S.psn||0)*D_(S),
 thorns:(x,S)=>x*.7*W.dmg,thornsArm:(x,S)=>x*S.def*.7*W.dmg,xp:(x,S)=>x*.4*D_(S),rgain:(x,S)=>x*.12*D_(S),skp:(x,S)=>x*.15*D_(S),skFree:(x,S)=>x*.15*D_(S),
 blood:(x,S)=>.4*H_(S)-(S.regen||0)*W.regen,last:(x,S)=>.06*D_(S),called:(x,S)=>.08*D_(S),feint:(x,S)=>.35*D_(S),tincan:(x,S)=>0,steal:(x,S)=>x*D_(S)*.2};
const WEBK={fifth:(x,S)=>x*.2*D_(S),cull:(x,S)=>x*.8*D_(S),warm:(x,S)=>x*2*D_(S),pace:(x,S)=>x*2*D_(S),expose:(x,S)=>x*3*Math.min(1,(S.crit||0)*3)*D_(S),fresh:(x,S)=>x*.6*D_(S),dodgeSpd:(x,S)=>x*.5*D_(S),reroll:(x,S)=>x*.25*D_(S),
 legP:(x,S)=>x*Object.values(E.st.eq).filter(i=>i&&i.u).length*D_(S),dr:(x,S)=>x*1.2*H_(S),tough:(x,S)=>x*.6*H_(S),soak:(x,S)=>x*.35*H_(S),wind2:(x,S)=>x*.8*H_(S),overheal:(x,S)=>x*.8*H_(S),blkHeal:(x,S)=>x/100*(S.blk||0)*4*H_(S),critHeal:(x,S)=>x/100*(S.crit||0)*5*H_(S),thornsP:(x,S)=>x*(S.thornsTot||0)*.7*W.dmg};
function sc(e,S,w=W){let v=0;for(const[k,x]of Object.entries(e||{})){if(typeof x!=='number')continue;
 if(P.real&&REALK[k]){v+=REALK[k](x,S);continue}
 if(k==='dmgP'||k==='md')v+=x*S.dmax*w.dmg;else if(k==='accP'||k==='ma')v+=x*S.acc*w.acc;else if(k==='evaP'||k==='me')v+=x*(S.eva+(S.evaCut||0))*w.eva;else if(k==='defP'||k==='mr')v+=x*S.def*w.def;else if(k==='hpP'||k==='mh')v+=x*S.maxHp*w.hp;
 else if(k==='regenP')v+=x*S.maxHp*w.regen;else if(k==='thornsArm')v+=x*S.def*w.thorns; /* thorns from Armour scale with the Armour you have */else if(k==='retal')v+=x*S.dmax*w.dmg*.5;else if(k==='scrP')v+=x*(S.scratch||0)*((S.thornsTot||0)*.33+(S.eva||0)*.1)*w.dmg*.3;else if(k==='scratch')v+=x*((S.thornsTot||0)*.33+(S.eva||0)*.1)*w.dmg*.3; /* scratches on dodge */ /* Payback: an extra hit after a landed foe hit */else if(k==='killhealP')v+=x*S.maxHp*w.killheal;else if(k==='trueP')v+=x*S.dmax*w.dmg;else if(k==='mi')v-=x*w.spd*3;else if(k==='aspd')v+=x*S.int*w.spd;else if(k==='regenI')v+=x*(S.regen||0)*w.regen;else if(k==='mc')v+=x*5;
 else if(k==='hpdmg')v+=x*S.maxHp*w.dmg;else if(k==='defDmg')v+=x*S.def*w.dmg;else if(k==='evaDmg')v+=x*S.eva*w.dmg;else if(k==='accDmg')v+=x*S.acc*w.dmg;else if(k==='ghost'&&dirs.includes(4))v-=1e6;else if(k.endsWith('L')&&w[{dmgL:'dmg',accL:'acc',evaL:'eva',defL:'def',hpL:'hp'}[k]])v+=x*E.st.lvl*w[{dmgL:'dmg',accL:'acc',evaL:'eva',defL:'def',hpL:'hp'}[k]];
 else if(WEBK[k])v+=WEBK[k](x,S);
 else if(k.startsWith('k_'))v+=30;else v+=(w[k]||0)*x}return v}
const WJ_ON=!!E.wjBag; /* false on builds from before the badges (comparing old and new) */
let cls='0',dirs=[0],P=PROF.medium,prof='medium';
const B={t:0,log:[],first:{},tries:{},ko:0,koRecent:[],margin:0,lastBoss:-1e9,pick:null,end:false};
const L=m=>B.log.push(`${(B.t/3600).toFixed(1)}h L${E.st.lvl} ${m}`);

/* ---------- fight estimate against one foe (for the bottleneck rule and the XP-per-hour guess) ---------- */
function duel(S,m){const el=m.el&&E.ELEM[m.el[0]]?m.el[0]:null,rs=el?E.resOf(S,el):0,fh0=E.foeHit(m,S);
 /* E8 (18.12.2026): element extras. Cold slows your attacks after its elemental hits (uptime from how often it lands) */
 const chill=el==='cold'?E.CHILL.slow*(1-rs)*Math.min(1,E.CHILL.t*fh0/Math.max(.3,m.sp||2.5)):0;
 const pH=E.pHit(S,m),arm=E.effArm(S,m),hit=E.dmgTaken(Math.round(S.dmax*S.dmul*.8),arm)*(1+(S.crit||0)*(.5+1.5*(S.critX||0)+(S.critdmg||0)/Math.max(1,S.dmax))),dps=pH*hit/Math.max(.3,S.int)/(1+chill),ttk=m.hp/Math.max(.01,dps);
 const raw=(m.dm[0]+m.dm[1])/2*(1-E.graze(S,m)),ep=el?raw*m.el[1]*(1-rs):0, /* elemental share after resistance (foeDmg has it in fh) */
  fh=E.foeDmg(S,m,Math.round(raw))+(m.trueP?raw*m.trueP:0)+(el==='fire'?ep*E.BURN.share:0), /* fire burns on */
  lt=el==='light'?ep:0, /* lightning goes through Block */
  fdps=fh0*((fh-lt)*(1-(S.blk||0)*.5)+lt)/Math.max(.3,m.sp||2.5),net=fdps-(S.regen||0);
 return{ttk,ttd:net<=0?1e9:S.maxHp/net,pH,fdps,raw,accR:(S.eva||0)/Math.max(1,m.acc)}}
// the typical foe where the hero fights now (the first, most common spawn of the area and shift)
function refFoe(){const st=E.st,a=st.act&&st.act.k==='fight'?st.act.a:B.cur&&B.cur.a;const A=a&&E.AR[a];if(!A||!A.sp)return null;return E.mkFoe(A.sp[0][0],(st.adiff||{})[a]||0)}
// E5/E8 part 2 (18.12.2026): all foes of the area and shift with their spawn share (at least 5%), so element foes count too;
// before, the bot looked only at the most common foe and never saw a reason for resistances
const MIX={};
function curArea(){const st=E.st;return st.act&&st.act.k==='fight'?st.act.a:B.cur&&B.cur.a}
function foeMix(){const st=E.st,a=curArea(),A=a&&E.AR[a];if(!A||!A.sp)return null;const d=(st.adiff||{})[a]||0,k=a+':'+d;if(MIX[k])return MIX[k];
 const sp=A.sp.filter(([,w])=>w>=5),tot=sp.reduce((t,[,w])=>t+w,0);return MIX[k]=sp.map(([id,w])=>[E.mkFoe(id,d),w/tot])}
// share of the area's hits that are fire / cold / lightning (spawn share × converted part), for the weights of medium
function elemShare(){const o={fire:0,cold:0,light:0},mix=foeMix();if(mix)for(const[m,w]of mix)if(m.el&&m.el[0]in o)o[m.el[0]]+=w*m.el[1];return o}
/* F1 part 2: with BOT_REGION the region's first miniboss counts as a further roadblock ('Miniboss 1'). The bot picks whichever of the two
   ready ones it beats more easily (strong: duel estimate; the others: the first that is ready). BOT_FAC=union|mgmt forces the faction to JOIN.
   Done once st.fac is set */
function facBoss(){const st=E.st;if(!B.region||!st.region||st.fac)return null;let c=E.AREAS.filter(A=>A.reg===st.region&&A.fac&&A.boss);if(B.fac)c=c.filter(A=>A.fac!==B.fac);if(!c.length)return null;
 const ready=c.filter(A=>E.bossReady(A));if(!ready.length)return c[0].id;if(ready.length>1&&P.look){const S=E.stats(),q=A=>{const d=duel(S,E.MON[A.boss]);return Math.min(d.ttd,180)/Math.max(.1,d.ttk)};ready.sort((a,b)=>q(b)-q(a))}return ready[0].id}
/* F1 part 4: once the bot has joined a side, the second miniboss on the beaten faction's ground ('Miniboss 2', ~360) is the next roadblock */
/* F1 part 5: behind it the end boss on the same ground ('End boss', ~440: an area listed in REGIONS[region].boss) */
function facBoss2(){const st=E.st;if(!B.region||!st.region||!st.fac)return [];const R=E.REGIONS[st.region]||{};
 return E.AREAS.filter(A=>A.reg===st.region&&A.vs&&A.boss&&E.facVsOpen(A)).map(A=>[A.id,(R.boss||[]).includes(A.id)?'End boss':'Miniboss 2'])}
function bossList(){const L=BOSSES.slice();if(B.region&&E.st.flags.boss_busstop){const f=facBoss();if(f)L.push([f,'Miniboss 1']);else if(E.st.fac)L.push(...facBoss2())}return L}
function bossFoe(){for(const[aid]of bossList()){if(E.st.flags['boss_'+aid])continue;const A=E.AR[aid];return A.boss&&E.MON[A.boss]||null}return null} /* boss values are built into MON already */
// weights for the current hero: bottleneck (dies too fast: defence ×2, kills slowly with plenty of life: offence ×1.5) and caps
function weights(S,m){if(!P.engpass||!m)return W;const w={...W},d=duel(S,m),r=d.ttd/Math.max(.1,d.ttk);
 const fo=r<3?.7:r>10?1.5:1,fd=r<3?2:r>10?.6:1;for(const k of OFF_K)if(k in w)w[k]*=fo;for(const k of DEF_K)if(k in w)w[k]*=fd;
 if(P.caps){if(d.pH>=.94)w.acc*=.1; /* hit chance at its top: Accuracy only adds a little precision */
  if(d.accR>=7)w.eva=0; /* far above the foe's Accuracy: floor reached */
  if(E.armRed(S.def,d.raw)>=.84)w.def*=.2; /* Armour at the 85% cap: only the flat part still grows */
  if(d.fdps<=(S.regen||0)){for(const k of DEF_K)if(k in w)w[k]*=.3}}
 /* 23.12.2026: a point of Armour also takes ARM_EVA Evasion off, as long as there is any left */
 if(S.eva>0&&!S.ghost)w.def-=(E.ARM_EVA||0)*w.eva;
 /* resistances: worth as much Max HP as the share of incoming damage they take away (0 where no foe has an element) */
 const es=elemShare(),rw=x=>S.maxHp*x*W.hp*fd;w.resF=rw(es.fire);w.resC=rw(es.cold);w.resL=rw(es.light);w.resA=rw(es.fire+es.cold+es.light);
 return w}

/* ---------- strong: real value in the fight (13.12.2026, Lutz: strong over-valued Accuracy and took keystones that slow it down) ----------
   Instead of fixed weights, strong tries a talent or an item for real (stats with and without it) and measures:
   kills per second in its area (with a survival factor) and, half as much, how well it would do against the next boss (life ÷ kill time, 3-minute limit).
   Effects this estimate does not model (bleed, poison, stun, loot, ...) still count with the fixed weights. */
const CORE=new Set(['dmg','dmgP','md','acc','accP','ma','eva','evaP','me','def','defP','mr','hp','hpP','mh','regen','regenP','regenI','aspd','crit','critX','critdmg','spd','mi','blk','apen','pierce','dmgL','accL','evaL','defL','hpL','ghost','resF','resC','resL','resA']); /* resistances count by their real effect against the foe mix since E5 */
function obj(S){const mix=foeMix();if(!mix||!mix.length)return 0;const gap=B.cur?E.mast(B.cur.a).spawn||2.5:2.5;let T=0,sv=0;
 for(const[m,w]of mix){const a=duel(S,m);T+=w*(a.ttk+gap);sv+=w*Math.min(1,a.ttd/(3*a.ttk))} /* time per kill and survival over the foe mix */
 let o=Math.log(sv/T);
 const bm=bossFoe();if(bm){const b=duel(S,bm);o+=.5*Math.log(Math.max(.05,Math.min(3,Math.min(b.ttd,180)/b.ttk)))}return o}
const exotic=(e,S)=>sc(Object.fromEntries(Object.entries(e||{}).filter(([k])=>!CORE.has(k))),S);
// value of a change in W units: one log-unit of the objective = 100% more damage = dmax × weight of damage
const real=(d,S)=>d*S.dmax*W.dmg;
function trialNodes(ids){const st=E.st,S0=E.stats(),o0=obj(S0);for(const id of ids)st.tree[id]=1;const S1=E.stats(),o1=obj(S1);for(const id of ids)delete st.tree[id];E.resetSC();
 let ex=0;for(const id of ids)ex+=exotic(E.N[id].e,S0);if(ids.some(id=>E.N[id].e&&E.N[id].e.ghost)&&dirs.includes(4))ex-=1e6;return real(o1-o0,S0)+ex}
function trialItem(it,slot){const st=E.st,old=st.eq[slot],og=old&&old.gm;if(og){old.gm=null;E.resetSC()} /* E6: compare without the old item's gems (they move over when it is sold) */
 const S0=E.stats(),o0=obj(S0);st.eq[slot]=it;const S1=E.stats(),o1=obj(S1);st.eq[slot]=old;if(og)old.gm=og;E.resetSC();return real(o1-o0,S0)+exotic(it.st,S0)-(old?exotic(old.st,S0):0)+(slot==='off'?gaV(it,S0)-gaV(old,S0):0)}

/* N8 end (21.12.2026): an off-hand gadget from Display Doctor fires on its own (ga in 14m-display.ts), which the stats and the duel model
   do not see. Its value in W units: zap and drone as extra damage per second (share of the hero's own), Charge as regeneration, Stun as
   Max HP (the share of foe attacks it pushes back). Nothing while a two-hander blocks the off hand. */
function gaV(it,S,w=W){const I=it&&E.ITEMS[it.id];if(!I||!I.ga||S.k_twoh)return 0;const mn=E.st.eq.main;if(mn&&mn!==it&&E.ITEMS[mn.id]&&E.ITEMS[mn.id].th)return 0;
 const G=it.uid!=null?E.gaOf(it):I.ga,m=refFoe(),pH=m?E.pHit(S,m):.8,int=Math.max(.3,S.int);
 if(G.k==='zap')return G.v*int/(G.cd*Math.max(.05,pH)*.8)*S.dmax*S.dmul*w.dmg;
 if(G.k==='drone')return int/G.cd*S.dmax*S.dmul*w.dmg;
 if(G.k==='heal')return G.v*S.maxHp/G.cd*w.regen;
 if(G.k==='stun')return Math.min(1,G.v/G.cd)*S.maxHp*w.hp;return 0}

/* ---------- talents ---------- */
function dirF(id){const n=E.N[id];if(!n||!n.dr)return .3;const d=n.dr;if(B.strict&&!d.some(x=>dirs.includes(x)))return 0; /* arena: only the class's own directions */if(dirs.length===1)return d.includes(dirs[0])?1:.05;
 const p=E.classPts(),[A,Bd]=dirs,hasA=d.includes(A),hasB=d.includes(Bd);if(hasA&&hasB)return 1.1;const lag=p[Bd]<.62*p[A];if(hasA)return lag?.01:1;if(hasB)return lag?6:p[Bd]>.9*p[A]?.005:p[Bd]>.8*p[A]?.4:1.5;return lag?.002:.05}
/* badges and postcards (25.12.2026): what one is worth in a slot, in W units. Badges: measured like a talent. Postcards: the mean of their talents */
const diffE=(a,b)=>{const o={};for(const k of new Set([...Object.keys(a),...Object.keys(b)]))o[k]=(b[k]||0)-(a[k]||0);return o};
function badgeV(id,J){const st=E.st,old=st.wj.s[id],lr=st.tree[id],put=x=>{if(x)st.wj.s[id]=x;else delete st.wj.s[id];E.resetSC()};st.tree[id]=1;put(null);const S0=E.stats(),o0=obj(S0),e0=E.webE();put(J);const v=real(obj(E.stats())-o0,S0)+exotic(diffE(e0,E.webE()),S0);
 if(!lr)delete st.tree[id];put(old);return v}
function cardV(J){const S0=E.stats(),L=J.no.map(i=>E.CARD_NOT[i][2]);const sm={...(J.sz===3?E.PC_DIR[J.th]:E.PC_TH[J.th].e)};if(J.ad)sm[J.ad[0]]=(sm[J.ad[0]]||0)+J.ad[1];
 const ok=J.sz===3?dirs.includes(J.th):E.PC_TH[J.th].d.some(d=>dirs.includes(d)),n=J.n-(J.so||0)-L.length;return(ok?1:.2)*(sc(sm,S0)*n+L.reduce((t,e)=>t+sc(e,S0),0))/J.n}
function badges(){if(!WJ_ON||B.noBadge||!P.engpass)return;const st=E.st,Q=E.wjBag(),key=Q.map(J=>J.uid).join()+'|'+Object.keys(st.tree).filter(k=>E.N[k]&&E.N[k].k==='socket').join();if(!Q.length||B.badgeKey===key)return;B.badgeKey=key; /* only after a new find or slot */for(let n=0;n<8;n++){let up=null;
  for(const s of Object.values(E.N))if(s.k==='socket'&&st.tree[s.id]){const cur=st.wj.s[s.id];if(cur&&cur.k==='c')continue;const c=Q.filter(J=>J.k==='c'&&E.wjFits(s.id,J)).map(J=>[cardV(J),J]).sort((a,b)=>b[0]-a[0])[0];
   if(c&&c[0]>0){up=[s.id,c[1]];break}
   let bv=cur?badgeV(s.id,cur)*1.1:0,b=null;for(const J of Q)if(J.k!=='c'){const v=badgeV(s.id,J);if(v>bv){bv=v;b=J}}if(b){up=[s.id,b];break}}
  if(!up)break;E.wjPut(up[0],up[1].uid);B.wjPut=(B.wjPut||0)+1}
 for(const J of [...Q])if(Q.length>25)E.act('wjsell',J.uid);else break}
/* value per point of walking to a slot with the best thing in the tin that fits it */
function slotV(id,p){const Q=E.wjBag();if(!Q.length)return null;const c=Q.filter(J=>J.k==='c'&&E.wjFits(id,J)).map(J=>[cardV(J),J]).sort((a,b)=>b[0]-a[0])[0];if(c)return(trialNodes(p)+c[0]*c[1].n)/(p.length+c[1].n);
 let b=0;for(const J of Q)if(J.k!=='c')b=Math.max(b,badgeV(id,J));return(trialNodes(p)+b)/p.length}
/* a full web and a first postcard in the tin: a strong player starts the web over once, now with slots in mind */
function webAgain(){const st=E.st;if(!WJ_ON||B.noBadge||!P.real||B.webRe||E.stats().spent<E.TREE_CAP||!E.wjBag().some(J=>J.k==='c'&&J.sz===3))return;if(!(st.freeRe>0))return;B.webRe=1;for(const k of Object.keys(st.wj.s))E.wjTake(k);E.act('respec');L('web started over for a postcard')}
const pickRnd=a=>a.length?a[Math.floor(E.rnd()*a.length)]:null;
function learn(){webAgain();badges();let S=E.stats();let guard=0;const m=refFoe();let w=weights(S,m);
 while(S.pts>0&&guard++<400){
  if(P.rnd&&E.rnd()<P.rnd){const c=Object.keys(E.N).filter(id=>E.canAlloc(id,S)&&(P.anyDir||dirF(id)>=.3)&&(!B.strict||dirF(id)>0));const id=pickRnd(c);if(id){E.act('learn',id);S=E.stats();continue}} /* weak: a random point, in any direction (13.12.2026, Lutz) */
  let best=null,bs=-1e9;for(const id in E.N)if(E.canAlloc(id,S)){const f=dirF(id);if(!f)continue;const v=((P.real?trialNodes([id]):sc(E.N[id].e,S,w))+1)*f+E.rnd()*.01;if(v>bs){bs=v;best=id}}if(!best)break;
  /* look ahead (strong): strong notables and keystones up to 6 points away are worth walking to */
  let bp=null,bpv=bs;if(P.look)for(const id in E.N){const n=E.N[id];if(E.st.tree[id]||(n.k!=='notable'&&n.k!=='key'&&!(n.k==='socket'&&WJ_ON&&!B.noBadge&&P.real&&E.wjBag().length)))continue;const f=dirF(id);if(!f)continue;const p=E.pathTo(id);if(!p.length||p.length>(n.sz===3&&E.wjBag().some(J=>J.k==='c'&&J.sz===3)?9:6)||p.length>S.pts)continue;
   if(n.k==='socket'){const v0=slotV(id,p);if(v0==null)continue;const v=(v0+1)*Math.min(...p.map(x=>dirF(x)||.05));if(v>bpv){bpv=v;bp=p}continue}
   let v=0;if(P.real){let fm=1;for(const x of p)fm=Math.min(fm,dirF(x)||.05);v=(trialNodes(p)/p.length+1)*fm}else{for(const x of p){const fx=dirF(x);v+=(sc(E.N[x].e,S,w)+1)*(fx||.05)}v/=p.length}if(v>bpv){bpv=v;bp=p}}
  if(bp){for(const x of bp)E.act('learn',x);if(bp.some(x=>E.N[x].k==='socket'))badges();S=E.stats();w=weights(S,m);continue}
  E.act('learn',best);if(E.N[best]&&E.N[best].k==='socket')badges();S=E.stats();w=weights(S,m)}
 if(S.spent>=E.TREE_CAP&&!E.clsActive()){const o=E.clsOpts();const k=o.includes(cls)?cls:o.find(x=>dirs.every(d=>x.split('-').includes(String(d))))||o.find(x=>x.split('-').includes(String(dirs[0])))||o[0];if(k){E.act('pickcls',k);B.pick=k;L(`class ${k}${k!==cls?' (wanted '+cls+')':''}`);S=E.stats()}}
 if(E.clsActive()){const T=E.clsTree(E.st.cls);guard=0;
  while(E.cPts()>0&&guard++<500){let best=null,bs=-1e9;const c=[];for(const id in T.N)if(E.cCanAlloc(id)){c.push(id);const n=T.N[id],v=sc(n.e,S,w)+(P.noSkill?0:n.k==='skill'?1e6:n.k==='special'?400:n.k==='key'?300:0)+E.rnd()*.01;if(v>bs){bs=v;best=id}}
   if(P.rnd&&c.length&&E.rnd()<P.rnd)best=pickRnd(c);
   if(!best){if(E.cSpent()>=T.n){E.act('cend','all')}break}E.act('clearn',best);S=E.stats();w=weights(S,m)}}}

/* ---------- gear ---------- */
const BASE_K=['dmg','def','acc','eva','hp'];
function itemV(it,S,w,slot){if(!it)return-1;if(P.real)return E.st.eq[slot]===it?0:trialItem(it,slot); /* strong: gain over what is worn now */if(!P.engpass&&!P.craft)return BASE_K.reduce((a,k)=>a+(it.st[k]||0)*W[k],0); /* weak: base stats only */
 let v=sc(it.st,S,w)+(slot==='off'?gaV(it,S,w):0);if(P.sets&&it.set){const X=E.SETS.find(s=>s.id===it.set);if(X){const n=E.setWorn(X)+(E.st.eq[slot]===it?0:1)-(E.st.eq[slot]&&E.st.eq[slot].set===it.set&&E.st.eq[slot]!==it?1:0);for(const t in X.b)if(+t<=n&&+t>n-1)v+=sc(X.b[t],S,w)}} /* the set bonus this piece completes */
 return v}
function wear(m){const st=E.st;let S=E.stats(),w=weights(S,m);
 for(const it of [...st.bag]){const I=E.ITEMS[it.id];if(!I||(B.setKeep&&B.setKeep.has(it.uid)))continue;const sl=I.sl,ks=sl==='trinket'?['trinket1','trinket2']:[sl];let worst=null,wv=1e18;for(const k of ks){const c=st.eq[k];const v=P.real?-trialItem(it,k):c?itemV(c,S,w,k):-1;if(v<wv){wv=v;worst=k}}
  if(!P.real&&worst){const th=x=>x&&E.ITEMS[x.id]&&E.ITEMS[x.id].th;if(th(it)&&st.eq.off)wv+=itemV(st.eq.off,S,w,'off');else if(worst==='off'&&th(st.eq.main))continue} /* E7: a two-hander also replaces the off hand; base-value bots keep a worn two-hander */
  if(worst&&(P.real?-wv>0:itemV(it,S,w,worst)>wv)){E.act('equip',it.uid+':'+worst);S=E.stats();w=weights(S,m)}}}
/* Step 4 part 6 (22.12.2026): sets as a whole. trialItem() swaps one piece at a time, so a set bonus only counted when its last piece was missing, and
   the pieces were sold before a second one dropped. With BOT_SETW=1, strong keeps, in the district (once rerolling is open), the best bag piece per slot of the
   district's own set and the night sets, looks at them every SETW_EVERY seconds and measures 2, 4, 6 or 8 pieces worn together (bonus included)
   against the gear worn now; the best combination goes on if it is a gain. Pieces under SETW_IL of the hero's level are not kept.
   Off by default: in 8 runs each, both with and without the SETW_MIN margin, it was no faster than wearing single pieces (test/results-0132-b6-shops-sets.jsonl);
   the district's set pieces did not grow with the areas then. They do since part 7 (dsetPow in 07-items.ts): 40 runs with BOT_SETW=1 are level with single
   pieces now (test/results-0132-b7-setgrow.jsonl, rows sets), so it stays off and older runs stay comparable. */
const SETW_EVERY=600,SETW_IL=.85,SETW_ROOM=.5,SETW_MIN=.1; /* kept pieces fill at most SETW_ROOM of the bag, so new finds still fit */ /* A set must beat the worn gear by SETW_MIN (log units of the objective): the old items are sold and their rerolls with them. Without that
   margin the bot changed sets up to 19 times, and class 0 needed 40 instead of 17 tries for its end boss */
const setwOn=()=>P.real&&P.sets&&B.setWhole&&!B.naked&&!!E.st.region&&E.rerollOpen();
const setTwoH=it=>!!(it&&E.ITEMS[it.id]&&E.ITEMS[it.id].th);
const setSlots=it=>{const sl=E.ITEMS[it.id].sl;return sl==='trinket'?['trinket1','trinket2']:sl==='off'&&setTwoH(E.st.eq.main)?[]:[sl]};
/* effects the duel model does not know, of all worn items and active set bonuses */
function exoWorn(S){let v=0;for(const[k,it]of Object.entries(E.st.eq))if(it)v+=exotic(it.st,S)+(k==='off'?gaV(it,S):0);for(const X of E.SETS){const n=E.setWorn(X);for(const t in X.b)if(n>=+t)v+=exotic(X.b[t],S)}return v}
/* value in W units of wearing all these [slot, item] pairs at once; gems of replaced items do not count (they move over when it is sold) */
function trialMany(L){const st=E.st,S0a=E.stats(),old=L.map(([k])=>[k,st.eq[k]]),gm=old.map(([,o])=>o&&o.gm);old.forEach(([,o])=>{if(o&&o.gm)o.gm=null});E.resetSC();
 const S0=E.stats(),v0=real(obj(S0),S0a)+exoWorn(S0a);for(const[k,it]of L)st.eq[k]=it;E.resetSC();const S1=E.stats(),v1=real(obj(S1),S0a)+exoWorn(S0a);
 for(const[k,o]of old)st.eq[k]=o;old.forEach(([,o],i)=>{if(o&&gm[i])o.gm=gm[i]});E.resetSC();return v1-v0}
function setWear(){const st=E.st;B.setKeep=new Set();const C=E.SETS.filter(X=>X.reg===st.region||X.night);let best=null,bv=real(SETW_MIN,E.stats());
 for(const X of C){const have=st.bag.filter(it=>it.set===X.id&&E.ITEMS[it.id]&&!setTwoH(it)&&(it.il||0)>=SETW_IL*st.lvl);if(!have.length)continue;
  /* the best piece per slot, by what swapping it in alone costs or gains; two trinkets may both be kept */
  const T=[];for(const it of have)for(const k of setSlots(it))if(!(st.eq[k]&&st.eq[k].set===X.id))T.push({k,it,v:trialItem(it,k)});T.sort((a,b)=>b.v-a.v);
  const L=[],sl=new Set(),us=new Set();for(const x of T){if(sl.has(x.k)||us.has(x.it.uid))continue;sl.add(x.k);us.add(x.it.uid);L.push([x.k,x.it])}
  for(const[,it]of L)if(B.setKeep.size<SETW_ROOM*E.bagCap())B.setKeep.add(it.uid);
  const n=E.setWorn(X);for(const t of [2,4,6,8]){const m=t-n;if(m<1||m>L.length)continue;const Q=L.slice(0,m),v=trialMany(Q);if(v>bv){bv=v;best={X,t,Q}}}}
 if(best){for(const[k,it]of best.Q){E.act('equip',it.uid+':'+k);B.setKeep.delete(it.uid)}B.setw=(B.setw||0)+1;if(B.setw<4)L(`SET ${best.X.n} ${best.t}`)}}
function gear(){const st=E.st;if(B.naked){for(const k in st.eq)if(st.eq[k])st.eq[k]=null;for(const it of [...st.bag])E.act('sell',it.uid);E.resetSC();return} /* naked run: no gear at all */
 if(setwOn()&&B.t-(B.lastSetw??-1e9)>=SETW_EVERY){B.lastSetw=B.t;B.setKeep=null;wear(refFoe());setWear()}else wear(refFoe());
 if(P.boss2){const bm=bossFoe();if(bm){E.act('loadout',1);wear(bm);E.act('loadout',0)}} /* strong: the other loadout is kept for the next boss */
 if(P.engrave)engrave();
 if(!B.noGems)gems();
 if(!B.noJewel)jeweller();
 if(!B.noReroll)reroll();
 if(!B.noUp)upgradeBot();
 secondBot();
 /* pieces kept for a set stay in the bag; new ones since the last look too */
 for(const it of [...st.bag])if(!it.lock&&!(setwOn()&&(B.setKeep&&B.setKeep.has(it.uid)||setNew(it))))E.act('sell',it.uid)}
const setNew=it=>{const X=it.set&&E.SETS.find(s=>s.id===it.set);return!!X&&(X.reg===E.st.region||!!X.night)&&(it.il||0)>=SETW_IL*E.st.lvl&&!setTwoH(it)&&E.st.bag.length<SETW_ROOM*E.bagCap()};
const SKG_BOT=.08;
/* E6: fill empty sockets of worn gear with the best gem from the pouch (strong: measured gain, others: stat weights, weak: first gem) */
function gems(){const st=E.st,Q=E.gemBag();if(!Q.length)return;for(const[sl,it]of E.gemWorn()){const S=E.gemSocks(it);for(let i=0;i<S.length;i++){if(S[i]||!Q.length)continue;
  let best=null,bv=-1e18;const S0=E.stats(),o0=P.real?obj(S0):0;const SK=S0.gsk||{};for(const g of Q){let v;if(!P.engpass)v=-Q.indexOf(g);else if(E.isSkGem(g))v=SK[E.GEMS[g.g].sk]!=null||Object.keys(SK).length>=E.GEM_SK_MAX?-1e18:sc({dmgP:SKG_BOT*(1+E.GEM_SKP[g.t-1])},S0); /* E6 part 2: the duel model does not know skills; a skill gem counts like +8% damage */else if(P.real){S[i]=g;E.resetSC();v=real(obj(E.stats())-o0,S0)+exotic(E.gemE(g),S0);S[i]=null;E.resetSC()}else v=sc(E.gemE(g),S0);if(v>bv){bv=v;best=g}}
  if(best)E.gemPut(best.uid,sl,i)}}}
/* J1 part 2: the Jeweller (strong and medium, BOT_NOJEWEL=1 leaves her out): hand over materials and level her up when the coins are there twice over,
   fuse equal pouch gems, and swap a socketed gem for a better one of the same kind from the pouch (that one is always better). No cutting or cracking. */
function jeweller(){const st=E.st;if(!P.craft||!E.jewelOpen())return;E.jewelInit();const t=st.ten.t.jeweller;if(!t)return;
 E.act('tgive','jeweller');if(E.tenReady('jeweller')&&st.coins>=2*E.JEWEL.cost[t.lv+1]){E.act('tlvl','jeweller');L(`JEWELLER ${t.lv}`)}
 for(let n=0;n<10;n++){const U=E.gemUpGroups()[0];if(!U||st.coins<2*E.gemUpCost(U.t))break;if(!E.gemUpgrade(U.g,U.t))break;(B.gemUp=B.gemUp||{})[U.t+1]=(B.gemUp[U.t+1]||0)+1}
 for(const[sl,it]of E.gemWorn()){const S=E.gemSocks(it);for(let i=0;i<S.length;i++){const g=S[i];if(!g)continue;const Q=E.gemBag(),b=Q.filter(x=>x.g===g.g&&x.t>g.t).sort((x,y)=>y.t-x.t)[0];
  if(!b||st.coins<3*E.gemOutCost(g)||!E.gemTake(sl,i))continue;E.gemPut(b.uid,sl,i);B.gemSwap=(B.gemSwap||0)+1}}
 if(!B.noJc)jcBot()}
/* jewelcraft level part 1 (19.12.2026): the wheel runs (grinds spare Glass Shards into grit), and the bot cuts a gem whenever grit, materials and
   twice the coins (above the savings for the next kit step and shop level) are there and a cut gem is still of use: the kind with the most pouch gems of the cut tier, so it can
   fuse them later (Ring-Pull Ruby if none), only while JC_MAT_KEEP of each scrap the cut needs stays behind. It does not polish (a gamble). BOT_NOJC=1 leaves both out. */
const JC_MAT_KEEP=60;
function jcBot(){const st=E.st,J=E.jcSt();if(!J.on)J.on=1;
 /* only while a cut gem is of use: an empty socket in worn gear, or a worn gem no better than one tier above a cut (so cuts can be fused up to it) */
 const t0=E.gemCutTier(),fj=B.farm&&E.st.jc&&E.st.jc.lv<farmTo('jewel'),use=fj||E.gemWorn().some(([,it])=>E.gemSocks(it).some(g=>!g||(!E.isSkGem(g)&&g.t<=t0+1)));if(!use)return;if(fj)farmPolish(); /* N4: the trade farmer cuts and polishes for the XP */
 for(let n=0;n<3;n++){if(st.coins-kitDue()-tenSave()<2*E.GEM_CUT.c)return;const ks=E.gemCutKinds(),t=E.gemCutTier(),P=E.gemBag(),cnt=k=>P.filter(x=>x.g===k&&x.t===t).length;
  if(Object.entries(E.GEM_CUT.m).some(([m,q])=>(st.mats[m]||0)<(fj?FARM_MAT_KEEP:JC_MAT_KEEP)+q))return; /* leave scrap for shop orders and crafting */
  const k=ks.slice().sort((a,b)=>cnt(b)-cnt(a))[0]||'ringpull';if(!E.gemCutOk(k)||!E.gemCut(k))return;B.jcCut=(B.jcCut||0)+1}}
/* E5 part 2 (18.12.2026): rerolling at the Jeweller's counter (E3), open once the bot has taken a bus line (st.region). strong and medium
   (BOT_NOREROLL=1 leaves it out). Each affix of a worn item gets a value (strong: measured gain of the item with and without it; medium:
   stat weights). The bot locks the affixes worth keeping (at least half as good as the item's best one, or a positive one on the top tier its
   item level allows) and rerolls the rest, so only the weak affixes are at stake, like a player chasing top rolls. Budget: coins above a
   reserve (next faction kit step + RR_KEEP for meals), and one reroll may cost at most 1/RR_SHARE of that. One reroll per bot round,
   always the cheapest candidate. The result stands (no undo). */
const RR_KEEP=5000,RR_SHARE=3;
/* P7 (19.12.2026): coins for the next shop level once its order is done apart from the coins (meals and rerolls wait for it) */
function tenSave(){const st=E.st;if(!P.craft||!st.ten||B.noOrder)return 0;let c=0;for(const id of st.ten.slots){if(!id||!st.ten.t[id])continue;const Q=E.tenQ(id),t=st.ten.t[id];
 if(Q&&E.tenProg(id)>=Q.n&&Object.entries(Q.m).every(([k,n])=>((t.dl||{})[k]||0)>=n)){const k=E.tenCost(id,t.lv+1)||0;if(tenGo(k))c=Math.max(c,k)}}return c}
/* Step 4 part 6 (22.12.2026): shop levels come after the gear too, by the same rule as the faction kit below: the bot saves for one only while the worn
   gear is looked after, and otherwise buys a level only when it costs at most 1/KIT_SHARE of the coins. BOT_SHOPFIRST=1 brings the old order back. */
const tenGo=c=>B.shopFirst||!gearFirst()||B.gearOk||c*KIT_SHARE<=E.st.coins;
/* Step 4 part 1 (22.12.2026): the faction kit comes after the gear. Before, the bot put up to 80,000 coins aside for the next kit step from the
   moment it joined, and rerolls, gem cuts and meals waited for it. Now it saves for the kit only while the worn gear is looked after (reroll()
   finds at most KIT_WEAK affixes worth rerolling per item), and otherwise buys a step only when it costs at most 1/KIT_SHARE of the coins.
   BOT_KITFIRST=1 brings the old order back. */
const KIT_WEAK=1,KIT_SHARE=3;
const kitCost=()=>{const st=E.st;return P.shop&&st.fac&&!B.noKit&&E.FTRADE[st.fac]?E.FTRADE[st.fac].kit.cost[(st.fkit||{})[st.fac]||0]||0:0};
const gearFirst=()=>!B.kitFirst&&P.craft&&!B.noReroll&&E.rerollOpen(); /* bots that never reroll keep the old order */
function gearOk(){if(!gearFirst())return true;const S0=E.stats(),w=weights(S0,refFoe()),o0=P.real?obj(S0):0;
 return Object.values(E.st.eq).every(it=>!E.rerollable(it)||it.af.length-rrKeep(it,S0,w,o0).length<=KIT_WEAK)}
function kitDue(){return gearFirst()&&!B.gearOk?0:kitCost()}
function afVal(it,K,v,S0,w,o0){if(!P.real)return sc({[K]:v},S0,w);const s=it.st,x=s[K]||0;s[K]=x-v;E.resetSC();const o1=obj(E.stats());s[K]=x;E.resetSC();
 return real(o0-o1,S0)+(CORE.has(K)?0:sc({[K]:v},S0))}
/* the affixes of an item worth locking: at least half as good as its best one, or a positive one on the top tier its item level allows */
function rrKeep(it,S0,w,o0){const top=E.afTopTier(it.il||1),A=it.af.filter(a=>E.AFFIXES[a[0]]).map(([k,t,v])=>({k,t,v:afVal(it,E.AFFIXES[k].k,v,S0,w,o0)})),mx=Math.max(0,...A.map(a=>a.v));
 return A.filter(a=>a.v>0&&(a.v>=.5*mx||a.t>=top)).map(a=>a.k)}
function reroll(){const st=E.st;if(!P.craft||!E.rerollOpen())return;B.gearOk=gearOk();const budget=st.coins-kitDue()-tenSave()-RR_KEEP;if(budget<=0)return;
 const W0=Object.entries(st.eq).filter(([,it])=>E.rerollable(it)&&E.rerollCost(it,0)*RR_SHARE<=budget);if(!W0.length)return;
 const S0=E.stats(),w=weights(S0,refFoe()),o0=P.real?obj(S0):0;let best=null;
 for(const[sl,it]of W0){const keep=rrKeep(it,S0,w,o0);if(keep.length>=it.af.length)continue;
  const c=E.rerollCost(it,keep.length);if(c*RR_SHARE>budget)continue;if(!best||c<best.c)best={sl,it,keep,c}}
 if(!best)return;const it=best.it;if(best.keep.length)it.afl=best.keep;else delete it.afl;
 if(E.rerollItem(it)){B.rr=(B.rr||0)+1;if(B.rr===1)L(`REROLL ${it.n} (${best.c} coins)`)}}
/* Step 4 part 5 (22.12.2026): "Gear upgrade" at the Jeweller (N7, 14k-upgrade.ts), +5% on all values per step. strong and medium look at every worn
   item once a minute and take the step with the most value per coin (strong: measured gain, medium: stat weights). Coins above the same reserve as for
   rerolling, and one step may cost at most 1/UP_SHARE of them, so meals, shops and rerolls go on. Only gear whose affixes are looked after
   (at most KIT_WEAK left worth rerolling, see gearOk), because a step on a weak item is lost when the item is replaced. BOT_NOUP=1 leaves it out. */
const UP_SHARE=3,UP_IL=.9; /* and only items whose item level is near the hero's: older ones are replaced soon, and the steps with them */
function upgradeBot(){const st=E.st;if(!P.craft||!E.upOpen())return;const budget=st.coins-kitDue()-tenSave()-RR_KEEP;if(budget<=0)return;
 const C=Object.values(st.eq).filter(it=>it&&E.upIl(it)>=UP_IL*st.lvl&&E.upCan(it)&&E.upCost(it).c*UP_SHARE<=budget);if(!C.length)return;
 const S0=E.stats(),w=weights(S0,refFoe()),o0=P.real?obj(S0):0;let best=null,bv=0;
 for(const it of C){if(!B.noReroll&&E.rerollOpen()&&E.rerollable(it)&&it.af.length-rrKeep(it,S0,w,o0).length>KIT_WEAK)continue;
  const n=E.upLv(it),x0=E.tenGrowE(it);it.up=n+1;E.resetSC();const x1=E.tenGrowE(it),o1=P.real?obj(E.stats()):0;if(n)it.up=n;else delete it.up;E.resetSC();
  const v=(P.real?real(o1-o0,S0)+exotic(x1,S0)-exotic(x0,S0):sc(x1,S0,w)-sc(x0,S0,w))/E.upCost(it).c;if(v>bv){bv=v;best=it}}
 if(best&&E.upItem(best)){B.up=(B.up||0)+1;if(B.up===1)L(`UPGRADE ${best.n}`)}}
/* N8 end (21.12.2026): Second Chance (Hedda, 14l-secondhand.ts) for strong and medium when it holds a unit. Each round the bot works on worn
   gear with its price tags (at most ZC_OPS jobs): Alter the most valuable affix that is below the top tier its item level allows (level 6),
   Patch an affix onto an item with room for one (level 4), Mend the most valuable affix whose roll sits in the lower half of its tier (level 2).
   Affix values as for rerolling (strong: measured, medium: weights). Coins above the reserve (next shop level, ZC_KEEP).
   Then it takes bag gear apart for price tags instead of selling it, while fewer than ZC_TAGS are on hand (the rest is sold as before). */
const ZC_OPS=3,ZC_KEEP=300,ZC_TAGS=200;
function secondBot(){const st=E.st;if(!P.craft||!st.ten||!st.ten.slots.includes('second')||!st.ten.t.second)return;const lv=st.ten.t.second.lv,Z=E.zcSt();
 const S0=E.stats(),w=weights(S0,refFoe()),o0=P.real?obj(S0):0;
 for(let n=0;n<ZC_OPS;n++){const budget=st.coins-tenSave()-ZC_KEEP; /* not held back for the faction kit: jobs cost a few hundred coins, the kit tens of thousands (with it the bot never worked in a district) */if(budget<=0)break;let best=null;
  const ok=(op,it,i)=>{const c=E.zcCost(op,it,i);return Z.tags>=c.tags&&c.c<=budget};
  for(const[sl,it]of Object.entries(st.eq)){if(!E.zcWorkable(it))continue;const top=E.afTopTier(it.il||1);
   const A=it.af.map(([k,t,v],i)=>E.AFFIXES[k]?{i,t,v,A:E.AFFIXES[k],val:afVal(it,E.AFFIXES[k].k,v,S0,w,o0)}:null).filter(Boolean);
   const c=(op,x,score)=>{if(ok(op,it,x?x.i:-1)&&(!best||score>best.score))best={op,it,i:x?x.i:-1,score}};
   if(lv>=E.ZC.alter.lv){const x=A.filter(a=>a.t<top&&a.val>0).sort((a,b)=>b.val-a.val)[0];if(x)c('alter',x,x.val*3)}
   if(lv>=E.ZC.patch.lv&&E.zcPatchOk(it)){const mx=Math.max(0,...A.map(a=>a.val));c('patch',null,mx*2+1)}
   if(lv>=E.ZC.mend.lv)for(const a of A){if(a.val<=0)continue;const[v0,v1]=E.afRange(a.A,a.t),f=v1>v0?(a.v-v0)/(v1-v0):1;if(f<.5)c('mend',a,a.val*(1-f))}}
  if(!best)break;const msg=E.zcDo(best.op,best.it,best.i,lv);if(!msg)break;(B.zc=B.zc||{})[best.op]=(B.zc[best.op]||0)+1}
 for(const it of [...st.bag]){if(Z.tags>=ZC_TAGS)break;if(it.lock||!E.zcApartable(it))continue;if(E.zcDo('apart',it,-1,lv))(B.zc=B.zc||{}).apart=(B.zc.apart||0)+1}}
function engrave(){const st=E.st,t=st.ten&&st.ten.t&&st.ten.t.laser;if(!t)return;const ok=E.ENG.filter(e=>!e.set&&e.lv<=t.lv);if(!ok.length)return;const best=ok[ok.length-1];
 const S=E.stats(),it=Object.values(st.eq).filter(x=>x).sort((a,b)=>sc(b.st,S)-sc(a.st,S)).find(x=>!x.eng||x.eng.k!==best.k);if(!it)return;E.act('teng',best.k);E.act('tengit',String(it.uid))}

/* ---------- tenants, shop, home, pets ---------- */
/* units 1-2 (unit 1 opens with the Bus Shelter, unit 2 after Big Gaz). N8 end (21.12.2026): strong keeps Batrick on unit 1 (his weapons gave the
   fastest Big Gaz in the bot runs) and takes Display Doctor on unit 2 (gadgets beat Kerfuffle's engraving in the district); medium takes
   Spoke & Sons and Second Chance, so every new shop is played by one profile. Before: strong batrick+laser, medium batrick+zomaco.
   BOT_TEN=a,b forces the shops on units 1-2 */
const TEN_PICK={strong:['batrick','display'],medium:['spoke','second']};
/* N8 follow-up (20.12.2026): unit 3 opens with the district (BOT_REGION runs only). strong and medium take CopyFix: its paper is made
   from pallets, batteries, cables and boards, which the bot always has. BOT_TEN3=<shop id> forces another shop there (e.g. grill), 'none' leaves it empty */
const TEN3_PICK={strong:'copy',medium:'copy'};
/* use the city shops: keep up to CITY_KEEP sheets/boxes of the best kind the shop level allows and can make; one batch per round,
   coins above the reserve for the next level of the other shops, except while the pile is low (under CITY_LOW) or the shop's own order
   asks for batches: a batch is cheap next to fight income, and waiting for the reserves kept CopyFix at level 2 for 30 hours in the first try */
const CITY_BOSS=20,CITY_KEEP={copy:150,grill:15},CITY_LOW={copy:50,grill:5};
function cityShops(){const st=E.st;if(!P.craft||!st.ten)return;
 const want=B.ten3||TEN3_PICK[prof];if(want&&want!=='none'&&!st.ten.slots[2]&&!st.ten.slots.includes(want)&&E.TEN[want])E.act('tpick2','2:'+want);
 const keep=(id,n)=>n<CITY_LOW[id]||(E.tenQ(id)||{}).k==='craft'?0:tenSave();
 if(st.ten.slots.includes('copy')){const K=E.kfSt(),lv=st.ten.t.copy.lv,few=!!B.kfBoss;if(few&&!K.b)E.act('kfmode','1'); /* step 4 part 5: BOT_KFBOSS=1 hands sheets to bosses only (saves coins, but class 1 dies more often in the areas right after the bus, so it is not the default) */
  const ok=Object.entries(E.KF).filter(([,Q])=>Q.lv<=lv).reverse();
  const id=(ok.find(([k,Q])=>(K.n[k]||0)>0||E.hasMats(Q.m))||[])[0];
  if(id){const Q=E.KF[id];if((K.n[id]||0)<(!few?CITY_KEEP.copy:(E.tenQ('copy')||{}).k==='craft'?E.KF_MAX:CITY_BOSS)&&E.hasMats(Q.m)&&st.coins>=Q.c+keep('copy',K.n[id]||0))E.act('kfprint',id);if(K.on!==id&&(K.n[id]||0)>0)E.act('kfload',id)}}
 if(st.ten.slots.includes('grill')){const G=E.glSt(),lv=st.ten.t.grill.lv,has=Q=>Object.entries(Q.ing).every(([k,n])=>E.ingHave(k)>=n),ok=Object.entries(E.GL).filter(([,Q])=>Q.lv<=lv).reverse();
  const id=(ok.find(([k,Q])=>(G.n[k]||0)>0||has(Q))||[])[0];
  if(id){const Q=E.GL[id];if((G.n[id]||0)<CITY_KEEP.grill&&has(Q)&&st.coins>=Q.c+keep('grill',G.n[id]||0))E.act('glcook',id);if(G.sel!==id&&(G.n[id]||0)>0)E.act('glsel',id)}}}
const LODGE_PRIO=['dmgP','aspd','accP','crit','eslow','defP','evaP','regenI','feed','xp','rare','loot','mc','matx','morna','fxp'];
/* P8: choose a main trade once one reaches 50 (the bot does not play trades yet, so this only runs once it does).
   BOT_PROF=<fish|cook|gard> forces it; strong/medium take the highest trade, weak a random one */
function trades(){if(!E.profAsk())return;const K=Object.keys(E.PROF),f=B.profForce;const k=f&&E.PROF[f]?f:prof==='weak'?K[Math.floor(E.rnd()*K.length)]:K.slice().sort((a,b)=>E.PROF[b].s().lv-E.PROF[a].s().lv)[0];
 if(E.profPick(k))(B.chose=B.chose||{}).prof={id:k,h:+(B.t/3600).toFixed(1),lvl:E.st.lvl}}
function tenants(){const st=E.st;for(const M of E.lodgePending()){const o=E.lodgeOffer(M.z),val=id=>{const P=E.LODGERS[id],k=Object.keys(P.e||P.g)[0],i=LODGE_PRIO.indexOf(k);return i<0?99:i};
  const id=prof==='weak'?o[Math.floor(E.rnd()*o.length)]:o.slice().sort((x,y)=>val(x)-val(y))[0];E.act('lodge',M.z+':'+id);(B.chose=B.chose||{})[M.z]={id,h:+(B.t/3600).toFixed(1),lvl:st.lvl}} /* W1: lodgers; strong/medium take the best combat bonus, weak picks at random */
 if(!P.craft||!st.ten)return;const want=B.ten12||TEN_PICK[prof]||[];
 for(let i=0;i<2;i++)if(!st.ten.slots[i]){const id=want.find(x=>!st.ten.slots.includes(x));if(id)E.act('tpick2',i+':'+id)}
 for(const id of st.ten.slots){if(!id||!st.ten.t[id])continue;E.act('tgive',id);if(E.tenReady(id)&&tenGo(E.tenCost(id,st.ten.t[id].lv+1)))E.act('tlvl',id);
  const T=E.TEN[id],lv=st.ten.t[id].lv;if(!T.rec)continue;const S=E.stats(),w=weights(S,refFoe());
  for(const rc of [...T.rec].reverse()){if(rc[1]>lv||st.coins<rc[3]*2)continue;const I=E.ITEMS[rc[0]];if(!I)continue;const ks=I.sl==='trinket'?['trinket1','trinket2']:[I.sl];
   const gv=x=>I.sl==='off'?gaV(x,S,w):0,cur=Math.min(...ks.map(k=>st.eq[k]?sc(st.eq[k].st,S,w)+gv(st.eq[k]):-1));if((sc(I.st,S,w)+gv({id:rc[0]}))*1.2>cur){E.act('tcraft',id+':'+rc[0]);break}}}
 if(!B.noOrder)for(const id of st.ten.slots){if(!id||!st.ten.t[id])continue;const Q=E.tenQ(id),T=E.TEN[id];if(!Q||Q.k!=='craft'||!T||!T.rec||E.tenProg(id)>=Q.n)continue; /* P7: a "make N things here" order: the cheapest recipe */
  const lv=st.ten.t[id].lv,rc=T.rec.filter(r=>r[1]<=lv&&E.ITEMS[r[0]]&&E.hasMats(r[2])&&st.coins>=r[3]+tenSave()).sort((a,b)=>a[3]-b[3])[0];if(rc)E.act('tcraft',id+':'+rc[0])}
 cityShops();
 if(!B.noOrder){bossOrder();if(B.t-(B.lastOrder||-1e9)>=ORDER_EVERY){const a=orderWant(B.cur&&B.cur.a);if(a){B.lastOrder=B.t;orderSession(a)}}}} /* craft when the recipe (it rolls a condition) is likely better */
const FLAT_PICK=['gym','trophy','kitchen','bench']; /* H1: strong/medium take the combat builds first; weak builds in a random order */
function flat(){const st=E.st,T=E.flatSt();
 for(const S of E.FLAT_SLOTS){if(!E.flatOpen(S.k)||T[S.k])continue;const free=Object.keys(E.FLAT).filter(k=>!E.flatIn(k));
  const k=prof==='weak'?free[Math.floor(E.rnd()*free.length)]:FLAT_PICK.find(x=>free.includes(x))||free[0];if(!k||st.coins<E.FLAT_COST[0]*P.home)break;
  E.act('flbuild',S.k+':'+k);if(T[S.k])L(`FLAT ${k}`)}
 for(let i=0;i<4;i++){const c=Object.entries(T).filter(([,x])=>x&&x.lv<E.FLAT_MAX&&E.hasMats(E.flatMats(x.k,x.lv+1))).sort((a,b)=>a[1].lv-b[1].lv)[0];if(!c||st.coins<E.FLAT_COST[c[1].lv]*P.home)break;E.act('flup',c[0])}} /* cheapest step first; part 2: only steps whose materials are at home */
function shop(){const st=E.st;
 for(const k in E.HOME){const h=E.HOME[k],c=h.c[st.home[k]];if(c&&st.coins>=c*P.home)E.act('buy',k)} /* weak buys late */
 if(!B.noFlat)flat();
 if(!st.flags.morna&&st.flags.bigred){const ar=st.area;E.act('area','morna');st.area=ar} /* the shop counts as open once the hero has walked in (story) */
 if(!st.flags.morna)return;
 if(P.shop&&st.fac&&!B.noKit)for(let i=0;i<5;i++){const c0=st.coins;if(gearFirst()&&!B.gearOk&&c0<KIT_SHARE*kitCost())break;E.act('fkit');if(st.coins===c0)break;L(`KIT ${(st.fkit||{})[st.fac]}`)} /* F1 part 6: the faction trader's kit, once the gear is looked after or the step is cheap next to the coins (BOT_NOKIT=1 leaves it out) */
 if(P.shop)for(const k of ['m','x','bag','mat'])for(let i=0;i<3;i++){const c0=st.coins;E.act('mlad',k+'');if(st.coins===c0)break} /* pockets and bags, while there is money */
 const kitC=kitDue(); /* F1 part 6: save up for the next kit step while 20 meals of a kind are at home */
 const meals=P.shop?['mealdeal','kebab','chips']:['chips'];const save=kitC+cookSave()+tenSave()+(B.farm?FARM_SAVE:0); /* N4: the trade farmer keeps coins for bait and ingredients */ /* P7: and for a shop level whose order is done */ /* P7a part 2: and for the next cooking session */
 if(B.foodAll){for(const f of meals){const c0=st.coins;if(c0<200)break;if(save&&(st.stock[f]||0)>=20&&c0<save*2)break;E.act('mbuy',f+':5');if(st.coins<c0){E.act('pocket',f);break}}return} /* before N3 part 2: buy 5 meals whenever 200 coins are there */
 /* N3 part 2 (20.12.2026): food as needed, like a player with Morna's standing order: keep FOOD_KEEP of the best meal Morna sells at home,
    top it up when it runs low, never more. The rest of the coins stay for the other shops (or pile up, which is what B7 wants to see). */
 for(const f of meals){const I=E.SHOP.find(x=>x.id===f);if(!I||I.lv>E.loyalLv())continue;const n=FOOD_KEEP-(st.stock[f]||0);if(n<=0){E.act('pocket',f);break}
  const k=Math.min(n,Math.floor(Math.max(0,st.coins-save)/E.price(I)));if(k>0){E.act('mbuy',f+':'+k);E.act('pocket',f);break}if((st.stock[f]||0)>0){E.act('pocket',f);break}}}
const FOOD_KEEP=20;
/* ---------- P7a part 2 (18.12.2026): garden and Walentino for the "Before the fight" plate ----------
   strong and medium play the two trades, weak plays none (BOT_NOPROF=1 leaves them out for everyone). The garden runs on the bot clock
   (E.setClock in reset): learn the gardening journal in a fixed order, harvest what is ripe, plant herbs from Morna once the herb bed is
   there (they also give the most gardening XP per hour), before that the dropped seed with the most XP per hour.
   Cooking costs fighting time, like for a player: from Saint Pidge (the street), once the garden is open, one session of up to COOK_SESS seconds every COOK_EVERY
   seconds at the Walentino. A session cooks a plate dish when fewer than BF_KEEP are at home and the herbs are there, otherwise the dish
   with the most cooking XP per second, until cooking reaches COOK_TO (strong 30 = Branzino, medium 10 = Pesto). Missing shop ingredients
   are bought at Morna first (before the meals). Before a boss the game eats the chosen plate dish on its own (st.bf.auto); strong picks the
   dish that does best against the next boss (duel estimate), medium the highest one. */
const GT_ORDER=['b1','t1','b2','t2','y1','b3','t3','y2','b4','t4','s3','y3','y4','s2','s1','s4','gcap'];
const COOK_TO={strong:30,medium:10},BF_KEEP=8,COOK_EVERY=1800,COOK_SESS=600,COOK_SAVE=1500,HERB_KEEP=24,HERB_OF={pesto:'basil',branzino:'rosemary',arrabbiata:'chilli'};
const seedXph=id=>{const S=E.SEEDS[id];return S.xp*3600/E.gDur(id)};
function garden(){const st=E.st;if(!E.gOpen())return;const G=st.gard;
 for(const k of GT_ORDER)if(E.gtCan(k))E.act('gtlearn',k);
 E.act('gharvestall');
 const free=[];for(let i=0;i<E.gPlots();i++)if(!G.plots[i]||!G.plots[i].s)free.push(i);if(!free.length)return;
 /* herbs for the plate dishes the bot can cook (or will soon), the one with the smallest stock first */
 const herbs=Object.entries(HERB_OF).filter(([d,h])=>st.cook.lv+10>=E.DISH[d].lv&&G.lv>=E.SEEDS[h].lv&&E.herbSeedOk(E.SEEDS[h])).map(([,h])=>h).sort((a,b)=>(st.stock[a]||0)-(st.stock[b]||0)||seedXph(b)-seedXph(a));
 for(const i of free){let id=null;
  for(const h of herbs){if((st.stock[h]||0)>=HERB_KEEP*2&&herbs.length>1)continue;if(!(G.seeds[h]>0)&&st.coins-kitDue()>=200)E.act('gbuy',h+':5');if(G.seeds[h]>0){id=h;break}}
  if(!id){const own=Object.keys(G.seeds).filter(k=>G.seeds[k]>0&&E.SEEDS[k]&&G.lv>=E.SEEDS[k].lv).sort((a,b)=>seedXph(b)-seedXph(a));id=own[0]}
  if(!id)break;E.act('gplant',i+':'+id)}}
const shopIng=k=>{const I=E.SHOP.find(x=>x.id===k);return I&&!I.fishing&&I.lv<=E.loyalLv()?I:null};
/* portions of dish id the bot can make now with what is at home plus what the coins buy (n at most) */
function canMake(id,n){const D=E.DISH[id],st=E.st;let per=0,have=n;for(const[k,q]of Object.entries(D.ing)){const h=E.ingHave(k);if(k==='meat'||E.ING[k].herb){have=Math.min(have,Math.floor(h/q));continue}
  const I=shopIng(k);if(!I){have=Math.min(have,Math.floor(h/q));continue}per+=q*E.price(I)}
 const cash=Math.max(0,st.coins-kitDue());let m=have;while(m>0){let c=0;for(const[k,q]of Object.entries(D.ing)){const I=k!=='meat'&&!E.ING[k].herb&&shopIng(k);if(I)c+=Math.max(0,q*m-E.ingHave(k))*E.price(I)}if(c<=cash)break;m=Math.floor(m*.7)}
 return m}
function buyFor(id,m){const D=E.DISH[id];for(const[k,q]of Object.entries(D.ing)){if(k==='meat'||E.ING[k].herb||!shopIng(k))continue;const miss=q*m-E.ingHave(k);if(miss>0)E.act('mbuy',k+':'+miss)}}
function cookPick(){const st=E.st,L=st.cook.lv,CS=B.farm?B.farmSess:COOK_SESS;
 for(const id of E.bfDishes().filter(id=>L>=E.DISH[id].lv).sort((a,b)=>E.DISH[b].lv-E.DISH[a].lv)){const m=canMake(id,Math.min(Math.ceil(CS/E.cookT(id)),3*BF_KEEP-(st.stock[id]||0)));if((st.stock[id]||0)<BF_KEEP&&m>0)return [id,m]}
 if(L>=(B.farm?farmTo('cook'):COOK_TO[prof]))return null;let best=null,bv=0;
 for(const id in E.DISH){const D=E.DISH[id];if(D.bf||D.mat||D.lv>L)continue; /* P7b part 3: the bot's shops never reach level 6, so it does not cook vending snacks */const n=Math.ceil(CS/E.cookT(id)),m=canMake(id,n);if(m<1)continue;const v=(2+D.lv/5)/E.cookT(id)*Math.min(1,m/n);if(v>bv){bv=v;best=[id,m]}}
 return best}
function cookSession(dur=COOK_SESS){const st=E.st;if(!st.flags.boss_toilet||(!E.gOpen()&&!B.farm)|| /* N4: the trade farmer cooks for the XP alone */ /* no garden, no herbs: cooking would not lead to a plate */(st.act&&(st.act.k==='rest'||st.act.boss)))return;const c=cookPick();if(!c)return;const[id,n]=c;
 buyFor(id,n);E.act('stop');E.act('cookw',id);if(!(st.act&&st.act.k==='cookw')){go(B.cur||chooseArea());return}
 let t=0;while(st.act&&st.act.k==='cookw'&&t<dur){E.tick(.5);t+=.5}B.t+=t;B.cookT=(B.cookT||0)+t;if(B.farm)farmAdd('cook',t);if(st.act&&st.act.k==='cookw')E.act('stop');go(B.cur||chooseArea())}
function bfChoose(){const st=E.st;if(!E.bfOpen())return;const L=E.bfDishes().filter(id=>st.cook.lv>=E.DISH[id].lv&&(st.stock[id]||0)>0).sort((a,b)=>E.DISH[b].lv-E.DISH[a].lv);if(!L.length)return;let id=L[0];
 if(P.look&&L.length>1){const bm=bossFoe();if(bm){const F=E.bfSt(),on=F.on,t=F.t,q=x=>{F.on=x;F.t=1;E.resetSC();const d=duel(E.stats(),bm);return Math.min(d.ttd,180)/Math.max(.1,d.ttk)};const v=L.map(x=>[x,q(x)]);F.on=on;F.t=t;E.resetSC();id=v.sort((a,b)=>b[1]-a[1])[0][0]}}
 const F=E.bfSt();F.auto=1;if(F.sel!==id)E.act('bfsel',id)}
/* coins to keep for the next session (shop() stops buying meals while 20 are at home, as for the faction kit) */
const cookSave=()=>P.trade&&!B.noProf&&E.st.flags.boss_toilet&&E.gOpen()&&(E.st.cook.lv<COOK_TO[prof]||E.bfOpen())?COOK_SAVE:0;
/* P1 part 3: the bin-duty notebook, fixed order (rounds and finds first; the bot does not rummage by hand, so that column only for Bin Baron and at the end) */
const ST_ORDER=['q1','e1','q2','e2','x1','q3','e3','x2','q4','e4','h1','h2','scap','x3','h3','h4','x4'];
/* P7 (19.12.2026): the bot fishes. Fishing costs fighting time, as for a player: strong and medium go to the fountain for a session of up to
   FISH_SESS seconds at most every FISH_EVERY seconds, but only while an open order of one of their shops asks for casts or needs a fountain
   material that is neither handed over nor at home. Materials from a fishing level (driftwood from 30) count before Big Gaz only once
   the level is there; after Big Gaz the sessions also train fishing up to them.
   Rod and bait come from Morna. BOT_NOFISH=1 leaves it out (the bot before 19.12.2026 never fished). */
const FISH_EVERY=3600,FISH_SESS=600,FISH_SAVE=300;
function fishWant(){const st=E.st;if(!st.ten||!E.isOpen('fountain'))return false;
 for(const id of st.ten.slots){if(!id||!st.ten.t[id])continue;const Q=E.tenQ(id),t=st.ten.t[id];if(!Q)continue;if(Q.k==='fish'&&E.tenProg(id)<Q.n)return true;
  for(const[k,n]of Object.entries(Q.m)){const M=E.MATS[k];if(M&&M.fish&&(!M.fl||st.fish.lv>=M.fl||st.flags.boss_busstop)&&n-((t.dl||{})[k]||0)-(st.mats[k]||0)>0)return true}}return false}
function fishSession(dur=FISH_SESS){const st=E.st;if(st.act&&(st.act.k==='rest'||st.act.boss))return;
 if(!(E.mornaUp('rod')>0)){if(st.coins<200+FISH_SAVE)return;E.act('mbuy','rod');if(!(E.mornaUp('rod')>0))return}
 const want=Math.ceil(dur/E.castT())+5,bp=E.price(E.SHOP.find(x=>x.id==='bait')),miss=B.farm?Math.min(want-(st.stock.bait||0),Math.floor(st.coins/bp)):want-(st.stock.bait||0); /* N4: the farmer buys the bait it can pay for */if(miss>0)E.act('mbuy','bait:'+miss);if(!(st.stock.bait>0))return;
 E.act('stop');E.act('fish');if(!(st.act&&st.act.k==='fish')){go(B.cur||chooseArea());return}
 let t=0;const on=()=>st.act&&(st.act.k==='fish'||(st.act.k==='fight'&&st.act.one));while(on()&&t<dur){E.tick(.5);t+=.5}B.t+=t;B.fishT=(B.fishT||0)+t;B.fishN=(B.fishN||0)+1;if(B.farm)farmAdd('fish',t);
 if(on())E.act('stop');if(!(st.act&&st.act.k==='rest'))go(B.cur||chooseArea())}
/* P7 (19.12.2026): shop orders like "Defeat 250 foes in the Car Park" sit in areas the hero has long left, so the bot never finished them and
   its shops stayed at level 1-4. Strong and medium (craft) now go back for a session of up to ORDER_SESS seconds at most every ORDER_EVERY
   seconds when an open order of one of their shops counts kills in an open area whose top level is at least ORDER_OVER below
   theirs (Day shift), so the area is easy; a K.O. ends the session. BOT_NOORDER=1 leaves it out. */
const ORDER_EVERY=3600,ORDER_SESS=1200,ORDER_OVER=5;
function orderWant(cur){const st=E.st;if(!st.ten)return null;
 for(const id of st.ten.slots){if(!id||!st.ten.t[id])continue;const Q=E.tenQ(id);if(!Q||Q.k!=='area'||E.tenProg(id)>=Q.n||!E.isOpen(Q.a))continue;
  const r=E.areaLv(Q.a,0);if(r&&r[1]+ORDER_OVER<=st.lvl&&Q.a!==cur)return Q.a}return null}
function orderSession(a){const st=E.st;if(st.act&&(st.act.k==='rest'||st.act.boss))return;const prev=B.cur;
 if((st.adiff||{})[a])E.act('shift',a+':0');E.act('stop');E.act('enter',a);if(!(st.act&&st.act.k==='fight'&&st.act.a===a)){go(prev||chooseArea());return}
 let t=0;while(st.act&&st.act.k==='fight'&&st.act.a===a&&t<ORDER_SESS){E.tick(.5);t+=.5;if(t%60<.5&&orderWant()!==a)break}
 B.t+=t;B.orderT=(B.orderT||0)+t;B.orderN=(B.orderN||0)+1;if(!(st.act&&st.act.k==='rest'))go(prev||chooseArea())}
/* and "Win N boss fights": the bot refights the lowest boss it has beaten (bosses stay repeatable) once the cooldown allows, at most once per minute tick */
function bossOrder(){const st=E.st;if(!st.ten||st.bossCD>0||(st.act&&(st.act.k==='rest'||st.act.boss)))return;
 if(!st.ten.slots.some(id=>{if(!id||!st.ten.t[id])return false;const Q=E.tenQ(id);return Q&&Q.k==='boss'&&E.tenProg(id)<Q.n}))return;
 const aid=BOSSES.map(x=>x[0]).find(a=>st.flags['boss_'+a]&&E.bossReady(E.AR[a]));if(!aid)return;const prev=B.cur;
 st.hp=E.stats().maxHp;E.act('stop');E.act('boss',aid);if(!(st.act&&st.act.boss)){go(prev||chooseArea());return}let t=0;while(st.act&&st.act.boss&&t<260){E.tick(.25);t+=.25}
 B.t+=t;B.orderT=(B.orderT||0)+t;B.bossOrd=(B.bossOrd||0)+1;B.inKo=1;go(prev||chooseArea())}
function professions(){const sv=E.st.scav;if(sv)sv.off=!P.trade||B.noProf||B.noScav?1:0; /* P1: strong/medium rummage while they fight (BOT_NOSCAV=1 leaves it out) */
 if(sv&&!sv.off&&!B.noSTree&&E.scavOpen())for(const k of ST_ORDER)if(E.stCan(k))E.act('stlearn',k); /* BOT_NOSTREE=1 leaves the notebook alone */
 if(!P.trade||B.noProf)return;if(!B.noTool)toolBot();garden();bfChoose();if(B.t-(B.lastCook||-1e9)>=COOK_EVERY){B.lastCook=B.t;cookSession()}
 if(!B.noFish&&B.t-(B.lastFish||-1e9)>=FISH_EVERY&&fishWant()){B.lastFish=B.t;fishSession()}
 if(B.farm)farm()}
/* N4 (20.12.2026): the "trade farmer" profile (BOT_FARM=<fish|cook|gard|scav|jewel>, on top of strong or medium). A player who puts real time
   into the trades: the farmed trade is the main one (to PROF_MAX), every other trade goes to PROF_HALF. Every FARM_EVERY seconds the bot spends
   up to FARM_SESS seconds (BOT_FARMSHARE x FARM_EVERY, default a third of its time) on the trade that needs it most: the main trade first, then the lowest
   one. A trade with an open trade ground (whose bottom level the hero has reached) is farmed there, in a fight; before that fishing goes to the
   fountain, cooking to the Walentino (the bot cooks the dish with the most XP per second) and gardening to Mrs Annen's Garden until its mastery opens the beds. Scavenging and jewelcraft have no session of
   their own before their ground opens (nor gardening once the beds are open): bins and beds run on while it fights, and the farmer cuts and polishes gems for the XP whenever grit, scrap
   and coins allow (jcBot). The summary gets farm.h (hours per trade), farm.tg (hours per trade ground) and farm.lv (trade levels every 10 hours). */
const FARM_EVERY=3600,FARM_MAT_KEEP=20,FARM_SAVE=400,FARM_K=['fish','cook','gard','scav','jewel'];
const farmLv=k=>{const s=E.PROF[k]&&E.PROF[k].s();return s?s.lv:1};
const farmTo=k=>k===B.farm?E.PROF_MAX:E.PROF_HALF;
function farmAdd(k,t){B.farmT[k]=(B.farmT[k]||0)+t}
/* the highest open trade ground of trade k whose bottom level the hero has reached (Day shift) */
function farmGround(k){const st=E.st;let best=null;for(const A of E.AREAS){if(A.trade!==k||!A.sp||!E.isOpen(A.id))continue;const r=E.areaLv(A.id,0);if(!r||r[0]>st.lvl-B.margin||B.ban[A.id+':0']>B.t)continue;if(!best||(A.tst||0)>(best.tst||0))best=A}return best}
function farmWay(k){const st=E.st;if(k==='jewel'&&E.jewelOpen()&&!B.noTray&&st.coins>=50)return{k,s:'tray'}; /* 21.12.2026: the Vault grounds give hardly any jewelcraft XP (only the boxes), so the farmer sorts the tray first */
 const g=farmGround(k);if(g)return{k,g};
 if(k==='gard'&&!E.gOpen()&&E.isOpen('garden'))return{k,g:E.AR.garden}; /* the garden opens with mastery of Mrs Annen's Garden: the farmer fights there for it */
 if(k==='fish'&&!B.noFish&&E.isOpen('fountain'))return{k,s:'fish'};
 if(k==='cook'&&st.flags.boss_toilet&&cookPick())return{k,s:'cook'};
 return null}
function farm(){const st=E.st;if(B.t-(B.lastFarm||-1e9)<FARM_EVERY||(st.act&&(st.act.k==='rest'||st.act.boss)))return;B.lastFarm=B.t;
 if(B.t>=(B.farmNext||0)){B.farmLvs.push([Math.round(B.t/3600),...FARM_K.map(farmLv)]);B.farmNext=(B.farmNext||0)+36000}
 const ks=FARM_K.filter(k=>E.PROF[k]&&farmLv(k)<farmTo(k)).sort((a,b)=>(b===B.farm)-(a===B.farm)||farmLv(a)-farmLv(b));
 if(farmBoss())return;
 for(const k of ks){const w=farmWay(k);if(!w)continue;const t0=B.t;farmGo(w);if(B.t>t0)return} /* a session that could not start (no coins for bait or ingredients) hands over to the next trade */
}
function farmGo(w){const st=E.st;
 if(w.s==='fish'){fishSession(B.farmSess);return}
 if(w.s==='cook'){cookSession(B.farmSess);return}
 if(w.s==='tray'){traySession(B.farmSess);return}
 const a=w.g.id,prev=B.cur;if((st.adiff||{})[a])E.act('shift',a+':0');E.act('stop');E.act('enter',a);if(!(st.act&&st.act.k==='fight'&&st.act.a===a)){go(prev||chooseArea());return}
 let t=0;while(st.act&&st.act.k==='fight'&&st.act.a===a&&t<B.farmSess){E.tick(.5);t+=.5}
 B.t+=t;farmAdd(w.k,t);B.farmTg[a]=(B.farmTg[a]||0)+t;if(!(st.act&&st.act.k==='rest'))go(prev||chooseArea())}
/* sort Krystal's scrap tray for jewelcraft XP until the session ends or the coins run out (the farmer pays what it can, like bait) */
function traySession(dur){const st=E.st;E.act('stop');E.act('jcw');if(!(st.act&&st.act.k==='jcw')){go(B.cur||chooseArea());return}
 let t=0;while(st.act&&st.act.k==='jcw'&&t<dur){E.tick(.5);t+=.5}B.t+=t;B.trayT=(B.trayT||0)+t;farmAdd('jewel',t);if(st.act&&st.act.k==='jcw')E.act('stop');go(B.cur||chooseArea())}
/* the small end boss of the main trade's stage-3 ground (far grounds), once the ground is cleared: tried like a story boss (from P.bossAt of its level,
   after a loss only FARM_BOSS_GAP seconds and P.bossFarm levels later). Logged as first['Trade boss'] */
const FARM_BOSS_GAP=7200;
function farmBoss(){const st=E.st,A=E.AREAS.find(x=>x.trade===B.farm&&x.boss&&x.tst===3);if(!A||st.flags['boss_'+A.id]||!E.isOpen(A.id)||!E.done(A.id)||!E.bossReady(A)||st.bossCD>0)return false;
 const r=E.areaLv(A.id,0,1),n='Trade boss';if(!r||st.lvl<r[0]*P.bossAt)return false;if(B.open[n]==null)B.open[n]=B.t;if(B.lost[n]&&(B.t-(B.farmBossT||0)<FARM_BOSS_GAP||st.lvl<(B.lostLv[n]||0)+P.bossFarm))return false;
 B.tries[n]=(B.tries[n]||0)+1;if(B.firstTry[n]==null)B.firstTry[n]=B.t;B.farmBossT=B.t;const prev=B.cur;
 st.hp=E.stats().maxHp;E.act('stop');E.act('boss',A.id);if(!(st.act&&st.act.boss)){go(prev||chooseArea());return false}let t=0;while(st.act&&st.act.boss&&t<260){E.tick(.25);t+=.25}B.t+=t;B.inKo=1;
 if(st.flags['boss_'+A.id]){B.first[n]={boss:A.boss,h:+(B.t/3600).toFixed(1),lvl:st.lvl,tries:B.tries[n],bossLv:r[0],over:+(st.lvl/r[0]-1).toFixed(3),farmH:+((B.t-B.firstTry[n])/3600).toFixed(1),openH:+((B.t-B.open[n])/3600).toFixed(1)};L(`WON ${A.boss} (try ${B.tries[n]})`)}
 else{B.lost[n]=(B.lost[n]||0)+1;B.lostLv[n]=st.lvl}go(prev||chooseArea());return true}
/* polish pouch gems with spare grit (a gamble: a gem can break), while the coins are there twice over */
function farmPolish(){const st=E.st;if(!E.jcPolishOpen||!E.jcPolishOpen())return;for(let n=0;n<5;n++){const g=E.gemBag().find(x=>E.jcPolishOk(x));if(!g)return;const i=g.t-1;
 if(st.coins-kitDue()-tenSave()<2*E.JC_POLISH.c[i])return;if(!E.jcPolish(g.uid))return;B.jcPol=(B.jcPol||0)+1}}
/* step 6 (trade tools): strong and medium make the tool of their main trade (else of their highest trade at 50) once the coins are there
   twice over (above the savings for the next kit step and shop level), and wear it. BOT_NOTOOL=1 leaves it out. */
function toolBot(){const st=E.st;if(!E.toolOpen())return;const S=E.toolSt(),ks=Object.keys(E.TOOLS).filter(k=>E.PROF[k]);
 const k=st.prof&&st.prof.main&&ks.includes(st.prof.main)?st.prof.main:ks.filter(x=>E.PROF[x].s().lv>=E.TOOL_LV).sort((a,b)=>E.PROF[b].s().lv-E.PROF[a].s().lv)[0];if(!k)return;
 if(!S.own[k]&&E.toolCanMake(k)&&st.coins-kitDue()-tenSave()>=2*E.TOOLS[k].c){E.act('toolmake',k);B.toolAt=+(B.t/3600).toFixed(1);L(`TOOL ${k}`)}
 if(S.own[k]&&S.on!==k)E.act('toolwear',k)}
function pets(){const st=E.st,p=st.pets;if(!p)return;
 if(p.pend&&p.pend.length){const a=p.pend[0],o=E.PET_AREA[a]||[];const id=P.pet==='best'?o.slice().sort((x,y)=>sc(E.PETS[y].b,E.stats())-sc(E.PETS[x].b,E.stats()))[0]:o[0];if(id)E.act('petpick',id)}
 const own=Object.keys(p.own||{});if(!own.length)return;const S=E.stats(),w=weights(S,refFoe());const combat=x=>BASE_K.some(k=>E.PETS[x].b[k])||E.PETS[x].b.crit;
 const id=P.pet==='best'?own.sort((x,y)=>sc(E.PETS[y].b,S,w)-sc(E.PETS[x].b,S,w))[0]:P.pet==='combat'?(own.find(combat)||own[0]):own[0];if(id&&p.act!==id)E.act('petact',id)}

/* ---------- areas ---------- */
function options(){const o=[];for(const A of E.AREAS){if(!A.sp||A.fishing||!E.isOpen(A.id)||(B.noTg&&A.trade))continue;const n=Math.min(E.shiftsOpen(A.id),B.maxShift??1);for(let d=0;d<=n;d++){const r=E.areaLv(A.id,d);if(r)o.push({a:A.id,d,lo:r[0],hi:r[1]})}}return o.sort((x,y)=>x.hi-y.hi)}
const key=c=>c.a+':'+c.d;
/* 23.12.2026: the game ends a normal fight after FLEE seconds without XP. Share of a foe's fights the hero finishes in time:
   all with an estimated kill time up to 80% of it, none from 120% on (hits and misses spread the real time) */
const inTime=ttk=>Math.max(0,Math.min(1,(1.2-ttk/E.FLEE)/.4));
// share of the fights in an area that end with a kill; a new area is worth entering from half of them on
const NEW_AREA_KILLS=.5;
function killShare(a,d){const S=E.stats();let tw=0,k=0;for(const[id,wt]of E.AR[a].sp){tw+=wt;k+=wt*inTime(duel(S,E.mkFoe(id,d)).ttk)}return k/Math.max(1,tw)}
// XP per hour guess from the area's spawns: kill time + spawn gap, XP after the level penalty, much less if the hero would die
function guessXph(c,S){const A=E.AR[c.a];let tw=0,t=0,xp=0,die=1;const gap=E.mast(c.a).spawn||2.5;
 for(const[id,wt]of A.sp){const m=E.mkFoe(id,c.d),d=duel(S,m);tw+=wt;t+=wt*(Math.min(d.ttk,E.FLEE)+gap);xp+=wt*m.xp*inTime(d.ttk);const r=d.ttd/Math.max(.1,d.ttk);if(wt>=30&&r<3)die=Math.min(die,(r/3)**2)}
 return 3600*xp/Math.max(1,t)*(1+(S.xp||0))*E.xpPen(c.a,c.d)*die}
function chooseArea(){const st=E.st,lv=st.lvl;
 const prog=E.AREAS.find(A=>A.sp&&!A.fishing&&!(B.noTg&&A.trade)&&E.isOpen(A.id)&&!E.done(A.id)&&E.areaLv(A.id,0)&&E.areaLv(A.id,0)[0]<=lv+6-B.margin);
 if(prog&&!(P.koCap&&B.ban[prog.id+':0']>B.t)&&(killShare(prog.id,0)>=NEW_AREA_KILLS||prog.id==='hall'))return{a:prog.id,d:0};
 const o=options().filter(x=>x.lo<=lv-B.margin&&!(B.ban[key(x)]>B.t));if(!o.length)return{a:'hall',d:0};
 if(P.area==='xph'){const S=E.stats();let best=null,bv=-1;for(const c of o){const r=B.rate[key(c)];const fresh=r&&r.t>=600&&lv-r.lvl<=5;const v=fresh?3600*r.xp/r.t:guessXph(c,S)*1.1; /* a little optimism, so new areas get a try */
   if(v>bv){bv=v;best=c}}
  if(B.cur&&B.cur.a&&best&&key(best)!==key(B.cur)){const r=B.rate[key(B.cur)];const cv=r&&r.t>=600&&lv-r.lvl<=5?3600*r.xp/r.t:0;if(cv>bv*.9&&o.some(x=>key(x)===key(B.cur)))return B.cur} /* stay unless clearly better */
  return best}
 const top=c=>{const ok=o.filter(x=>x.hi>=lv);return ok.length?ok[ok.length-1]:o[o.length-1]}; /* highest area without XP penalty */
 if(P.area==='lazy'&&B.cur&&B.cur.a){const cur=o.find(x=>key(x)===key(B.cur));if(cur&&lv<=cur.hi+10)return cur} /* weak: stays until 10 levels over the top */
 return top()}
function go(c){const st=E.st;B.cur=c;st.adiff=st.adiff||{};if((st.adiff[c.a]||0)!==c.d)E.act('shift',c.a+':'+c.d);if(!(st.act&&st.act.k==='fight'&&st.act.a===c.a))E.act('enter',c.a);if(!st.act||st.act.k!=='fight')E.act('enter',c.a)}

/* ---------- bosses ---------- */
function bossTry(){const st=E.st;for(const[aid,n]of bossList()){if(st.flags['boss_'+aid])continue;const A=E.AR[aid];if(!E.bossReady(A))return false;if(B.open[n]==null)B.open[n]=B.t;if(st.bossCD>0)return false;const r=E.areaLv(aid,0,1);
  if(st.lvl<r[0]*(B.naked?1:P.bossAt))return false;const lost=B.lost[n]||0;if(P.bossFarm&&lost>=3){if(st.lvl<(B.lostLv[n]||0)+P.bossFarm)return false;B.lost[n]=0} /* after 3 losses: farm a few levels first */
  B.tries[n]=(B.tries[n]||0)+1;if(B.firstTry[n]==null)B.firstTry[n]=B.t;
  if(P.energy){E.act('mbuy','energy:3');E.act('pocket','energy')} /* strong: energy drinks for the fight */
  if(P.shop&&!B.noGadget)for(const[id,G]of Object.entries(E.GADGET))if(G.boss===A.boss&&!(st.gad||{})[id])E.act('xbuy',id); /* strong and medium: the boss's gadget from Morna (BOT_NOGADGET=1 to leave it out) */
  let alt=0;if(P.boss2){const bm=E.MON[A.boss],q=()=>{const d=duel(E.stats(),bm);return d.ttd/Math.max(.1,d.ttk)},q0=q();E.act('loadout',1);if(q()>q0)alt=1;else E.act('loadout',0)} /* strong: boss loadout only if it looks better */
  st.hp=E.stats().maxHp;E.act('stop');E.act('boss',aid);if(!(st.act&&st.act.boss)){if(alt)E.act('loadout',0);return false}let t=0;while(st.act&&st.act.boss&&t<260){E.tick(.25);t+=.25}B.t+=t;B.inKo=1; /* 0.130: a lost boss fight sends the hero home, that is not a K.O. for the area choice */
  if(alt)E.act('loadout',0);if(P.energy)E.act('pocket','burger');
  if(st.flags['boss_'+aid]){const lo=r[0];B.first[n]={h:+(B.t/3600).toFixed(1),lvl:st.lvl,tries:B.tries[n],bossLv:lo,over:+(st.lvl/lo-1).toFixed(3),coins:Math.round(st.coins),...ledger(),farmH:+((B.t-B.firstTry[n])/3600).toFixed(1),openH:+((B.t-B.open[n])/3600).toFixed(1)};L(`WON ${n} (try ${B.tries[n]})`);if(aid==='busstop'&&B.region){E.act('region',B.region);B.regAt={h:+(B.t/3600).toFixed(1),lvl:st.lvl};L(`BUS to ${B.region}`)}if(aid==='busstop'&&!B.noEnd)B.end=true;if(n==='Miniboss 1'){B.first[n].boss=E.AR[aid].boss;B.first[n].fac=st.fac;L(`JOINED ${st.fac}`)}if(n==='Miniboss 2')B.first[n].boss=E.AR[aid].boss}
  else{B.lost[n]=lost+1;B.lostLv[n]=st.lvl}return true}return false}

/* B7 (N3): coin ledger from the game (COIN_LOG, by source); income = positive sources, spend = negative ones */
function ledger(){const L=E.COIN_LOG;let inc=0,out=0;for(const k in L){if(L[k]>0)inc+=L[k];else out-=L[k]}return{inc:Math.round(inc),out:Math.round(out)}}

/* ---------- main loop ---------- */
function run(sec,dt){const st=E.st;E.setSim(true);const end=B.t+sec;
 while(B.t<end&&!B.end){const l0=st.lvl,x0=st.xp;E.tick(dt);B.t+=dt;const a=st.act;
  if(a&&a.k==='fight'&&B.cur&&a.a===B.cur.a){let g=st.xp-x0;if(st.lvl>l0){g=st.xp;for(let l=l0;l<st.lvl;l++)g+=E.need(l);g-=x0}const k=key(B.cur),r=B.rate[k]&&st.lvl-B.rate[k].lvl<=5?B.rate[k]:(B.rate[k]={xp:0,t:0,lvl:st.lvl});r.xp+=Math.max(0,g);r.t+=dt} /* measured XP per hour */
  if(a&&a.k==='rest'&&!a.back&&!B.inKo){B.inKo=1;B.ko++;if(B.region&&B.cur&&B.regA[B.cur.a])B.regA[B.cur.a].ko++;B.koRecent.push(B.t);if(B.cur){const k=key(B.cur);(B.koA[k]=B.koA[k]||[]).push(B.t);B.koA[k]=B.koA[k].filter(x=>x>B.t-1800);if(B.koA[k].length>=2){B.ban[k]=B.t+3600;B.koA[k]=[]}}}
  if(a&&a.k==='fight')B.inKo=0;
  if(B.region&&B.regAt&&a&&a.k==='fight'&&!a.boss){const A=E.AR[a.a],k=(A.trade?'trade':A.zone===B.region?'dist':'old')+((st.adiff||{})[a.a]||0);B.tm[k]=(B.tm[k]||0)+dt} /* step 4 part 5: fighting time after the bus in district areas, trade grounds and older areas, per shift (0 day, 1 night) */
  if(B.region&&a&&a.k==='fight'){const A=E.AR[a.a];if(A&&A.zone===B.region){const R=(B.regA[A.id]=B.regA[A.id]||{in:{h:+(B.t/3600).toFixed(1),lvl:st.lvl},t:0,ko:0});R.t+=dt;if(!R.clear&&E.done(A.id))R.clear={h:+(B.t/3600).toFixed(1),lvl:st.lvl}}} /* R1: when the bot first fights in each region area, how long it stays, when it clears it */
  if(B.t%60<dt){const J=st.jobs;for(let j=J.length-1;j>=0;j--)if(J[j].p>=J[j].n)E.act('claim',j);for(const r of E.LOG_REW)if(r.at<=(st.logN||0)&&st.logPick[r.at]==null)E.act('lpick',r.at+':0');
   learn();tenants();trades();gear();professions();shop();pets();st.autocook=true;
   B.koRecent=B.koRecent.filter(x=>x>B.t-1800);if(B.koRecent.length>=2){B.margin=Math.min(P.koCap||80,B.margin+8);B.koRecent=[]}else if(B.t%1800<dt)B.margin=Math.max(-10,B.margin-2);
   if(B.t-B.lastBoss>P.bossGap&&!(st.act&&st.act.k==='rest')){B.lastBoss=B.t;if(bossTry())continue}
   {const S=E.stats(),snap=()=>({h:+(B.t/3600).toFixed(1),l:st.lvl,a:st.act&&st.act.a,d:st.act&&st.act.a?(st.adiff||{})[st.act.a]||0:0,hp:S.maxHp,dmax:Math.round(S.dmax*S.dmul),acc:S.acc,eva:S.eva,def:S.def,int:+S.int.toFixed(2),ko:B.ko});
    if(st.lvl>=B.nextL){B.snaps.push(snap());B.nextL=(Math.floor(st.lvl/10)+1)*10}
    if(B.t>=B.nextH){B.hours.push(snap());B.nextH+=36000}}
   if(B.saveAt&&B.saveAt.length&&st.lvl>=B.saveAt[0]&&!(st.act&&st.act.boss)){B.saveOut.push([B.saveAt.shift(),st.lvl,E.saveJson()])} /* BOT_SAVES: whole saves at fixed levels, for test/node/strength.mjs */
   if(B.t>=B.nextC){const g=ledger();B.ch.push([Math.round(B.t/3600),Math.round(st.coins),g.inc,g.out]);B.nextC+=3600} /* B7: hourly [h, balance, income so far, spend so far] */
   if(st.lvl>(B.stLv||0)){B.stLv=st.lvl;B.stT=B.t}else if(B.t-(B.stT||0)>5*3600){B.margin=Math.min(P.koCap||120,B.margin+10);B.stT=B.t} /* stalled 5 h without a level: go easier */
   if(!(st.act&&st.act.k==='rest')&&(B.t%600<dt||P.area!=='xph'||!B.cur||!(st.act&&st.act.k==='fight')))go(chooseArea())}} /* strong re-thinks its area every 10 minutes */
 E.setSim(false);E.resetLast();return B}
function reset(k,p){for(const k2 in E.COIN_LOG)delete E.COIN_LOG[k2];for(const k2 in MIX)delete MIX[k2];cls=k;dirs=k.split('-').map(Number);prof=PROF[p]?p:'medium';P=PROF[prof];E.st=E.fresh();E.st.intro=false;E.setClock(1e12);E.st.hints=new Proxy({},{get:()=>1});E.resetSC();
 Object.assign(B,{t:0,log:[],first:{},tries:{},ko:0,koRecent:[],margin:0,lastBoss:-1e9,pick:null,end:false,inKo:0,stLv:0,stT:0,snaps:[],hours:[],nextL:10,nextH:36000,ch:[],nextC:3600,
  cur:null,rate:{},ban:{},koA:{},open:{},firstTry:{},lost:{},lostLv:{},rr:0,cookT:0,lastCook:-1e9,fishT:0,fishN:0,lastFish:-1e9,orderT:0,orderN:0,lastOrder:-1e9,farm:null,farmSess:1200,farmT:{},farmTg:{},farmLvs:[],farmNext:0,lastFarm:-1e9,jcPol:0,zc:null,up:0,setKeep:null,setw:0,lastSetw:-1e9,gearOk:false,regAt:null,tm:{}});go({a:'hall',d:0})}
function summary(){const S=E.stats(),st=E.st;return{cls,prof,pick:st.cls,fkit:st.fac?((st.fkit||{})[st.fac]||0):undefined,h:+(B.t/3600).toFixed(1),lvl:st.lvl,first:B.first,tries:B.tries,ko:B.ko,cpts:E.cSpent(),S:{hp:S.maxHp,dmax:Math.round(S.dmax*S.dmul),acc:S.acc,eva:S.eva,def:S.def,int:+S.int.toFixed(2)},log:B.log.slice(-25),snaps:B.snaps,hours:B.hours,build:build(),chose:B.chose||null,ten3:E.st.ten&&E.st.ten.slots[2]?{id:E.st.ten.slots[2],lv:E.st.ten.t[E.st.ten.slots[2]].lv,made:(E.st.cnt.craft||{})[E.st.ten.slots[2]]||0}:null,...(B.setw?{setw:B.setw}:{}),...(B.up?{up:{n:B.up,spent:Math.round(st.upSpent||0)}}:{}),...(B.region?{region:{pick:B.region,at:B.regAt||null,tm:Object.fromEntries(Object.entries(B.tm).map(([k,v])=>[k,+(v/3600).toFixed(1)])),areas:Object.fromEntries(Object.entries(B.regA).map(([k,v])=>[k,{...v,t:+(v.t/3600).toFixed(1)}]))}}:{}),coins:Math.round(st.coins),cl:Object.fromEntries(Object.entries(E.COIN_LOG).map(([k,v])=>[k,Math.round(v)])),ch:B.ch,trade:{tool:st.tool&&st.tool.on||null,toolAt:B.toolAt,cook:st.cook.lv,gard:st.gard.lv,scav:st.scav?st.scav.lv:1,jc:st.jc?st.jc.lv:1,grit:Math.round(st.grit||0),jcCut:B.jcCut||0,scavN:st.cnt.scav||0,cookH:+((B.cookT||0)/3600).toFixed(1),fish:st.fish.lv,fishH:+((B.fishT||0)/3600).toFixed(1),fishN:B.fishN||0,orderH:+((B.orderT||0)/3600).toFixed(1),orderN:B.orderN||0,bossOrd:B.bossOrd||0,bf:Object.fromEntries(E.bfDishes().map(id=>[id,st.stock[id]||0])),sel:(st.bf||{}).sel||null,main:(st.prof||{}).main||null,ten:Object.fromEntries(Object.entries((st.ten&&st.ten.t)||{}).map(([k,v])=>[k,v.lv])),tm:Object.fromEntries(['wire','screws','glass'].map(k=>[k,st.mats[k]||0]))},...(B.farm?{farm:{main:B.farm,share:+(B.farmSess/FARM_EVERY).toFixed(2),h:Object.fromEntries(Object.entries(B.farmT).map(([k,v])=>[k,+(v/3600).toFixed(1)])),tg:Object.fromEntries(Object.entries(B.farmTg).map(([k,v])=>[k,+(v/3600).toFixed(1)])),lv:B.farmLvs,end:Object.fromEntries(FARM_K.map(k=>[k,farmLv(k)])),jcPol:B.jcPol||0,pets:Object.keys((E.st.pets||{}).own||{}).filter(x=>E.PETS[x]&&E.PETS[x].tr),gate:Object.keys(E.st.tgate||{})}}:{}),...(B.rr?{rr:{n:B.rr,spent:Math.round(st.rrSpent||0)}}:{}),...(B.zc?{zc:{...B.zc,tags:(st.zc||{}).tags||0}}:{}),...(E.gemBag().length||E.gemWorn().length?{gems:{worn:E.gemWorn().reduce((a,[,it])=>a+E.gemSocks(it).filter(Boolean).length,0),socks:E.gemWorn().reduce((a,[,it])=>a+E.gemSocks(it).length,0),pouch:E.gemBag().length,jl:E.st.ten&&E.st.ten.t&&E.st.ten.t.jeweller?E.st.ten.t.jeweller.lv:0,up:B.gemUp,swap:B.gemSwap,tiers:E.gemWorn().flatMap(([,it])=>E.gemSocks(it).filter(Boolean).map(g=>g.t)),sk:S.gsk||{}}}:{})}}
// what the hero ended up with (14.12.2026, Lutz): gear, talent points per direction, notables and keystones, class-tree specials, pet, shop
function build(){const st=E.st,T=st.cls&&E.clsTree(st.cls);
 return{gear:Object.entries(st.eq).filter(([,v])=>v).map(([k,v])=>({sl:k,n:v.n,r:v.r,set:v.set||null,eng:v.eng?v.eng.k:null,id:v.id,il:v.il||0,so:E.sockN(v),up:E.upLv(v)})),
  dirs:E.classPts().map(x=>Math.round(x)),wj:!WJ_ON?[]:Object.entries(st.wj.s).map(([k,J])=>(st.tree[k]?'':'-')+J.k+(J.sz||J.u||J.af.length)),wjN:st.cnt.wj||0,kills:st.cnt.kill,webRe:B.webRe||0,mast:Object.keys(st.tree).filter(id=>E.N[id]&&E.N[id].k==='mastery').length,big:Object.keys(st.tree).filter(id=>st.tree[id]&&E.N[id]&&(E.N[id].k==='notable'||E.N[id].k==='key')).map(id=>(E.N[id].k==='key'?'K:':'')+E.N[id].n),
  ctree:T?Object.keys(st.ctree||{}).filter(id=>st.ctree[id]&&T.N[id]&&T.N[id].k!=='small'&&T.N[id].k).map(id=>T.N[id].k+':'+T.N[id].n):[],
  pet:st.pets&&st.pets.act,crafts:st.cnt&&st.cnt.craft||{},lad:st.morna&&st.morna.lad||{},home:st.home,flat:E.flatSt(),food:[st.pkM,st.pkX]}}
return{run,reset,B,summary,learn,PROF}})();
