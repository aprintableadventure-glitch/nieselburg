/* ---------- simulation ---------- */
const dmgTaken=(roll,arm)=>roll<=0?0:Math.max(1,Math.round(roll*(1-armRed(arm,roll))-ARM.flat*Math.max(0,arm))); /* 0.130: Armour takes a share off (armRed), then 20% of it as fixed points; every hit still does at least 1 */
function pick(sp,rare=1){const W=e=>e[1]*(rare>1&&RTY(e[1])[0]==='Rare'?rare:1);let t=0;for(const e of sp)t+=W(e);let r=R()*t;for(const e of sp){if((r-=W(e))<0)return e}return sp[0]}
const FLEE=90,BOSS_MAX=3*60,BOSS_CD=5*60; /* normal fights: slip away after FLEE seconds. Boss fights: no running away; after BOSS_MAX seconds the boss wears you down.
   After every boss fight you wait BOSS_CD seconds of game time before you can challenge again */
const mmss=t=>`${fl(t/60)}:${String(fl(t%60)).padStart(2,'0')}`;
const bossFight=()=>!!(st.act&&st.act.k==='fight'&&st.act.boss);
function spawn(){const S=stats(),c=st.c,A=AR[st.act.a],M=mast(A.id),[id,w]=st.act.boss?[A.boss,0]:st.act.one?[st.act.one,(A.sp.find(e=>e[0]===st.act.one)||[0,50])[1]]:pick(A.sp,M.rare*(1+S.rare));let em=null;
 if(!st.act.boss&&R()<M.elite){hint('elite');const ak=areaKind(A),ks=Object.keys(ETRAIT).filter(t=>!ETRAIT[t].only||ETRAIT[t].only===ak),ts=[];const n=M.elite2&&R()<ELITE_TWO?2:1;while(ts.length<n){const t=ks[fl(R()*ks.length)];if(!ts.includes(t))ts.push(t)}em=mkFoe(id,shiftOf(A.id),ts)}
 {const NM=SHIFTS[shiftOf(A.id)].mod;if(!em&&!st.act.boss&&NM&&R()<NM.ch){const ak=areaKind(A),ks=Object.keys(ETRAIT).filter(t=>!ETRAIT[t].only||ETRAIT[t].only===ak);em=mkFoe(id,shiftOf(A.id),null,ks[fl(R()*ks.length)])}} /* 0.132: night-trait foes (SHIFTS[].mod) */
 if(!em&&!st.act.boss&&(shiftOf(A.id)||lateOf(A.id)))em=mkFoe(id,shiftOf(A.id)); /* 0.130: late areas (AREA_LATE) build their foes too */
 sfx('spawn');const m=em||MON[id];Object.assign(c,{mon:id,em,ehp:m.hp,pt:0,et:0,resp:0,ft:0,pl:'',el:'',fh:0,bl:0,ps:0,pst:[],bacc:0,sh:fightShield(S),nx:null,stole:0,brn:0,brnT:0,chT:0,chS:0});kfHand(!!st.act.boss); /* N8 part 4: a CopyFix sheet for the new foe */glFight(); /* N8 part 5: one fight of the open grill box */if(foe(c).curHp)hint('grinding');if(foe(c).el)hint('elem');if(S.k_full&&S.resK){st.res=st.res||{};for(const r of S.resK)st.res[r]=RES_MAX}
 if(c.mom>0){const d=Math.min(c.mom,c.ehp);c.ehp-=d;c.pl='Momentum '+d;c.mom=0}if(st.act.boss)note(`${m.n} steps out to face you!`,'story',true);else if(em&&em.elite)note(`An elite foe appears: ${m.n}!`,'story');else if(RTY(w)[0]==='Rare')note(`A rare foe appears: ${m.n}!`,'story',true);dirty=true}
const capS=()=>POCKET+fl(stats().stk)+mornaUp('x');
const bagCap=()=>BAG+mornaUp('bag'); /* extra pocket */
const healB=S=>{const F=FOOD[st.pkM];return Math.round((F&&F.heal?S.maxHp*(F.heal+(F.dish?.01*(dishLv(st.pkM)-1):0)):BREAD)*S.food)},healS=S=>Math.round((S.maxHp*STEAK_PCT+S.brgH)*S.food);
const respT=(S,aid)=>Math.max(.5,mast(aid).spawn-S.resp);
/* take steaks from the pantry up to the carry limit; extra carried steaks go back */
function packMeal(){if(st.pkM!=='toast'&&st.bread<1&&stockOf(st.pkM)<1){note(`Out of ${FOOD[st.pkM].n.toLowerCase()}: your meal pocket is back to toast.`);st.pkM='toast';st.bread=cap()}const c=cap(),id=st.pkM;if(id==='toast')return;if(st.bread>c){putStock(id,st.bread-c);st.bread=c}const n=Math.min(stockOf(id),c-st.bread);if(n>0){putStock(id,-n);st.bread+=n}} /* fill the meal pocket from home (toast comes from Sharon) */
function packSteaks(){if(st.pkX!=='burger'&&st.steak<1&&stockOf(st.pkX)<1){note(`Out of ${FOOD[st.pkX].n.toLowerCase()}s: your extra pocket is back to burgers.`);st.pkX='burger'} /* nothing left of the chosen item: fall back to burgers */
 const c=capS(),id=st.pkX;if(st.steak>c){putStock(id,st.steak-c);st.steak=c}const n=Math.min(stockOf(id),c-st.steak);if(n>0){putStock(id,-n);st.steak+=n}} /* fill the extra pocket from home */
function goBack(back,msg){packSteaks();packMeal();st.roachUsed=0;if(st.resume&&back&&AR[back]&&isOpen(back)){startFight(back);note('Rested and fed. Back to the fight.')}else{st.act=null;note(msg)}}
/* boss intro: a VS screen with both fighters for two seconds (tap to skip) */
const BOSS_LINE={bigred:'This bunker is MINE.',pidge:'Coo. Coo. Kneel.',eileen:'Order! Order! The committee will now deal with you.',gaz:'Oi. That was my gran.',squawk:'SKRAAA. That chip was MINE.',ironjaw:'Blub.',motherdough:'Feed me. FEED ME.',champmarrow:'Judge me. JUDGE ME.',timelock:'Four hundred and eleven. Four hundred and twelve. You.',brunhilde:'Motion carried. You are out of order.',kevin:'Let’s take this offline. Permanently.',adelheid:'This bridge has outlived better vandals than you.',jonas:'Check-out is at ten. You’re checking out now.',xaver:'Sit down, lad. This one takes a while.',clarissa:'You are not in keeping with the building.',malte:'Point of order! You are the point.',edeltraud:'Hold still. This is for the control group.',roswitha:'You are eleven centimetres over the limit.',torsten:'Sign here. And here. Then lie down there.',founder:'This town was MINE first.',algorithm:'Demand for you is low. Adjusting.',highwater:'You are standing where I was in 1595.',showhome:'Welcome home. The door is locked for your comfort.',sharedfridge:'I have been cold for a very long time. Now I have the floor.',selfgrant:'Your participation has already been approved.',inspector:'I have a form for you. It is the last form.',cleaningcrew:'Room needs turning. You are the room.',lastbell:'Time, please. YOUR time.',noiseletter:'It has come to our attention that you are here.',dishrota:'It is Thursday. It is YOUR Thursday.',reviewer2:'I have concerns. You are the first one.',generalmeeting:'Item one is you. There is no item two.',repaymentplan:'Congratulations. You are mine for the next thirty-five years.',houserules:'You are standing on paragraph one.',onemorefloor:'You look flat. You look load-bearing.',twins:'One lifts, one pushes. Nobody unloads this ship.',optimiser:'Recalculating. You are not on the route.',horst:'All out! Nobody crosses this line.',unit9:'Shift starts now. Your shift.'};
function bossIntro(id){if(sim)return;const m=MON[id],h=heroImg(),d=document.createElement('div');d.className='vsov';d.innerHTML=`<div class="vsbox"><div class="vsf">${`<img src="${sprUrl(h.name,h.ov)}" alt="You">`}<b>You</b><span>Level ${st.lvl}</span></div><div class="vsx">VS</div><div class="vsf foe"><img src="${sprUrl(m.s)}" alt="${esc(m.n)}"><b>${esc(m.n)}</b><span>“${esc(BOSS_LINE[id]||'…')}”</span></div></div>`;d.onclick=()=>d.remove();document.body.append(d);setTimeout(()=>d.remove(),2400)}
/* roadmap P4: challenge a boss again by itself once the cooldown is over (st.autoBoss = its area); a lost fight rests and goes back to where you farmed (st.autoBack) */
function autoBossTry(){const id=st.autoBoss,A=id&&AR[id];if(!A)return;if(st.flags['boss_'+id]){st.autoBoss=null;return}if(st.bossCD>0||!st.act||st.act.k!=='fight'||st.act.boss||!bossReady(A))return;if(st.hp<stats().maxHp*.9)return;
 st.autoBack=st.act.a;note(`Cooldown over: you go back for ${MON[A.boss].n}.`,'story');st.area=id;startFight(id,1);snd('boss')}
const bossBack=()=>st.autoBoss&&st.autoBack&&AR[st.autoBack]?st.autoBack:null;
function startFight(aid,boss?){SC=null; /* W1: lodger bonuses depend on the map */st.act={k:'fight',a:aid,boss:boss?1:0};st.c={};spawn();if(boss){gadgetUse(AR[aid].boss);bfBoss()}}
/* a boss challenge takes its gadget along (GADGET): st.c.gad = {k: ability, n: blocks left} */
function gadgetUse(bid){st.gad=st.gad||{};for(const[id,G]of Object.entries(GADGET))if(G.boss===bid&&st.gad[id]>0){st.gad[id]--;st.c.gad={k:G.k,n:G.n2,nm:G.n,g:G.g||''};note(`You brought the ${G.n}.`,'good');return}}
const gadBlock=(c,k)=>{const g=c&&c.gad;if(!g||g.k!==k||!(g.n>0))return false;g.n--;return true};
function tick(dt){let S=stats();const a=st.act;if(gClk!=null)gClk+=dt*1000; /* P7a part 2: bot clock for the garden */gardTick();bingoTick();jcTick(dt);if(st.jobs.length<JOB_SLOTS)ensureJobs();
 if(st.buffT>0&&a&&a.k==='fight'){st.buffT-=dt;if(st.buffT<=0){st.buffT=0;SC=null;dirty=true}}
 if(a&&a.k==='fight'){bfTick(dt);scavTick(dt)}
 if(st.bossCD>0){st.bossCD=Math.max(0,st.bossCD-dt);if(!st.bossCD)dirty=true}
 autoBossTry();
 if(S.intr&&st.coins>0){st.intAcc=(st.intAcc||0)+Math.min(st.coins*S.intr,INT_CAP*COIN_SCALE*S.intr/.01)*dt/3600;const n=fl(st.intAcc*100)/100;if(n>0){st.intAcc-=n;coin(n,'interest')}}
 if(!a||a.k!=='fight')st.hp=Math.min(S.maxHp,st.hp+S.regen*5*dt);
 if(!a)return;
 if(a.k==='rest'){st.hp=Math.min(S.maxHp,st.hp+S.maxHp*.1*dt);if(st.hp>=S.maxHp){mornaRestock();if(st.pkM==='toast')st.bread=Math.max(st.bread,cap());else packMeal();if(S.cut&&st.tripC>0){const t=Math.min(st.coins,r2(st.tripC*S.cut));coin(-(t),'sharon');if(t)note(`Sharon takes ${money(t)} coins “for the household”.`,'bad')}st.tripC=0;
  if(st.autocook&&st.meat>0){st.act={k:'cook',back:a.back,t:0};note(`Sharon fries ${st.meat} mystery meat. You decide not to ask.`)}else goBack(a.back,`Fully rested. Sharon left you ${cap()} slices of toast.`);dirty=true}return}
 if(a.k==='cook'){st.hp=Math.min(S.maxHp,st.hp+S.regen*5*dt);a.t+=dt;while(a.t>=COOK_TIME&&st.meat>0){a.t-=COOK_TIME;st.meat--;st.pantry++;dirty=true}
  if(st.meat<=0){goBack(a.back,`Burgers are ready. You carry ${Math.min(capS(),st.steak+st.pantry)}.`);dirty=true}return}
 if(a.k==='fish'){st.hp=Math.min(S.maxHp,st.hp+S.regen*5*dt);a.t+=dt;const T=castT();if(a.t>=T){a.t-=T;fishCast(S)}return}
 if(a.k==='cookw'){st.hp=Math.min(S.maxHp,st.hp+S.regen*5*dt);a.t+=dt;const T=cookT(a.d);if(a.t>=T){a.t-=T;cookOne(a.d)}return}
 if(a.k==='jcw'){st.hp=Math.min(S.maxHp,st.hp+S.regen*5*dt);a.t+=dt;const T=jcTrayT();if(a.t>=T){a.t-=T;jcTrayOne()}return} /* jewelcraft scrap tray */
 const c=st.c;
 if(c.resp>0){c.resp-=dt;if(c.resp>0)return;spawn()}
 const m=foe(c);
 if(c.bfs)for(const b of Object.values(c.bfs))if(b.t>0){b.t-=dt;S=buffS(S,b)} /* 0.108: skill buffs */
 /* a fight that drags on (e.g. your hits can't get through its Armour) ends: you slip away and the next foe comes */
 c.ft=(c.ft||0)+dt;if(a.boss&&c.ft>BOSS_MAX){note(`Three minutes, and ${m.n} is still standing. You are spent and limp home. Try again when the cooldown is over.`,'bad',true);st.bossCD=DEV_OPEN?0:BOSS_CD;st.act={k:'rest',back:bossBack()};st.c=null;dirty=true;return}
 if(!a.boss&&c.ft>FLEE){note(`${m.n} is too tough for now. You slip away.`,'bad',true);if(a.one){st.act={k:'fish',t:0};st.c=null;dirty=true;return}c.resp=respT(S,a.a);c.mom=0;c.ehp=0;dirty=true;return}
 if(c.skT>0){const x=c.skd*Math.min(1,dt/c.skT);c.skd-=x;c.skT-=dt;st.hp-=x;if(st.hp<=0){die(m);return}} /* soaked damage arrives */
 if(S.overheal&&S.regen>.1&&!(c.hbl>0)&&st.hp>=S.maxHp){const top=S.maxHp*S.overheal;if((c.sh||0)<top)c.sh=Math.min(top,(c.sh||0)+S.regen*dt)}
 if(S.regen>.1&&!(c.hbl>0))st.hp=Math.min(S.maxHp,st.hp+(S.regen-.1)*dt); /* 0.83: bleeding stops regeneration, both ways */
 if(m.regen&&c.ehp>0&&!(c.bl>0))c.ehp=Math.min(m.hp,c.ehp+m.hp*m.regen*dt);
 if(st.pets.act==='chris'&&c.ehp>0){c.egg=(c.egg||0)+dt;if(c.egg>=eggEvery(petLv('chris'))){c.egg=0;const h0=st.hp;st.hp=Math.min(S.maxHp,st.hp+Math.round(S.maxHp*.05));if(st.hp>h0){c.el='Chris P. lays an egg';sfx('heal',{n:Math.round(st.hp-h0)})}}}
 if(m.mech){bossMech(S,m,c,dt);if(!st.act||st.act.k!=='fight')return}
 if(c.bls&&c.bls.length){let dmg=0;c.bls=c.bls.filter(b=>{const t2=Math.min(dt,b.t);dmg+=b.d*t2;b.t-=t2;return b.t>0});c.bl=c.bls.length?Math.max(...c.bls.map(b=>b.t)):0;c.bln=c.bls.length;c.bacc+=dmg;c.dotB=(c.dotB||0)+dmg;const n=Math.min(fl(c.bacc),c.ehp);if(n){c.bacc-=n;c.ehp-=n}if(c.ehp<=0){kill(S,m,a);return}}
 if(c.scr&&c.scr.length){let sd=0;c.scr=c.scr.filter(x=>{const t2=Math.min(dt,x.t);sd+=x.d*t2;x.t-=t2;return x.t>0});c.bacc=(c.bacc||0)+sd;c.dotB=(c.dotB||0)+sd;const n=Math.min(fl(c.bacc),c.ehp);if(n){c.bacc-=n;c.ehp-=n}if(c.ehp<=0){kill(S,m,a);return}} /* 0.130 (Ari): scratches from dodging */
 if(c.pst&&c.pst.length){let pd=0;c.pst=c.pst.filter(x=>typeof x==='object'&&(()=>{const t2=Math.min(dt,x.t);pd+=x.d*t2;x.t-=t2;return x.t>0})());c.ps=c.pst.length;if(c.bsh>0&&pd>0){const ab=Math.min(c.bsh,pd);c.bsh=Math.max(0,Math.round((c.bsh-ab)*100)/100);pd-=ab;if(c.bsh<1){c.bsh=0;note('The poison gets to the carer. She steps back, exhausted.')}}/* 0.105 (Ari): poison eats Chair Eileen's carer shield first, also below 50% */if(pd>0&&!(m.boss&&c.ehp<=m.hp*POISON.bossFloor)){c.bacc=(c.bacc||0)+pd;c.dotP=(c.dotP||0)+pd}const n=Math.min(fl(c.bacc),c.ehp);if(n){c.bacc-=n;c.ehp-=n}if(c.ehp<=0){kill(S,m,a);return}}
 if(sim){c.dotB=c.dotP=0}else if((c.dotB||c.dotP)&&(c.dotT=(c.dotT||0)+dt)>=1){c.dotT=0;sfx('dot',{b:Math.round(c.dotB||0),p:Math.round(c.dotP||0)});c.dotB=c.dotP=0} /* 0.127: Tetanus and poison damage shows on the stage once a second */
 if(c.brn>0){const x=c.brnT>dt?c.brn*dt/c.brnT:c.brn;c.brn-=x;c.brnT-=dt;st.hp-=x;if(st.hp<=0){die(m);return}} /* E8: fire burns on */
 secondWind(S,c); /* fire, bleeding, soaked damage and boss specials can bring you below the limit too */
 gadTick(S,m,c,dt);if(c.ehp<=0){kill(S,m,a);return} /* N8 part 3: the Display Doctor gadget in the off hand */
 c.pt+=(c.chT>0?dt/(1+c.chS):dt)*(1+(c.dsT>0?S.dodgeSpd||0:0)+fightStep(c,S.pace));if(c.dsT>0)c.dsT-=dt;if(c.chT>0)c.chT-=dt; /* E8: cold slows your attacks */
 while(c.pt>=S.int&&c.ehp>0){c.pt-=S.int;pAtk(S,m,c)}
 if(c.ehp<=0){kill(S,m,a);return}
 const msp=m.sp*(c.tw&&!(c.twd>0)&&m.mech&&m.mech.twins?m.mech.twins.sp:1)*(c.dk>0&&m.mech&&m.mech.dark?m.mech.dark.sp:1); /* F1 part 4: the second twin attacks faster; F1 part 5: Unit 9 attacks faster in the dark */
 c.et+=dt/(1+(S.eslow||0)+kfOn('slow'));while(c.et>=msp&&c.ehp>0){c.et-=msp;eAtk(S,m,c);if(!st.act||st.act.k!=='fight')return}
 if(S.resK.length&&c.ehp>0)skillTick(S,m,c,dt);
 if(c.ehp<=0){kill(S,m,a);return}
 autoEat(S)}
/* ---------- class skills in a fight (0.108) ---------- */
const resGain=(S,k,v)=>{if(!S.resK||!S.resK.includes(k)||!(v>0))return;st.res=st.res||{};st.res[k]=Math.min(RES_MAX,(st.res[k]||0)+v*(1+(S.rgain||0)))};
const skillCost=(S,id)=>Math.round(SKILLS[id].cost*(S.k_quick?.7:1));
function buffS(S,b){const v=b.v,o={...S};if(b.k==='dmg')o.dmul=S.dmul*(1+v);else if(b.k==='acc')o.acc=Math.round(S.acc*(1+v));else if(b.k==='eva')o.eva=Math.round(S.eva*(1+v));else if(b.k==='def')o.def=Math.round(S.def*(1+v));else if(b.k==='spd')o.int=S.int/(1+v);else if(b.k==='ls')o.ls=Math.min(CAP.ls,(S.ls||0)+v);else if(b.k==='regen')o.regen=(S.regen||0)+S.maxHp*v;return o}
function skillTick(S,m,c,dt){st.res=st.res||{};if(S.resK.includes('mana'))resGain(S,'mana',RES_GAIN.mana*dt);c.gcd=Math.max(0,(c.gcd||0)-dt);if(c.gcd>0||c.resp>0)return;
 /* of the skills that are affordable and useful now, the one used longest ago goes first, so all of them get their turn */
 st.skLast=st.skLast||{};let best=null;for(const id of S.skills){const k=SKILLS[id];if(st.skOff&&st.skOff[id])continue;if((st.res[k.r]||0)<skillCost(S,id)||!skillUseful(S,c,k))continue;if(!best||(st.skLast[id]||0)<(st.skLast[best]||0))best=id}
 if(!best)return;if(!(S.skFree&&R()<S.skFree))st.res[SKILLS[best].r]-=skillCost(S,best);c.gcd=SKILL_GCD;st.skN=(st.skN||0)+1;st.skLast[best]=st.skN;castSkill(S,m,c,best)}
/* skills wait until they help: no second "next kill" bonus on the same foe, no buff on top of itself, heals below 70% HP, shields when the old one is gone (what regeneration fills at full HP does not count as one) */
function skillUseful(S,c,k){const pw=1+(S.skp||0);return k.fx.some(f=>f.t==='next'?(c.nx&&c.nx[f.k]||1)<1+(f.x-1)*pw:f.t==='buff'?!(c.bfs&&c.bfs[f.k]&&c.bfs[f.k].t>1):f.t==='heal'?st.hp<S.maxHp*.7:f.t==='shield'?!((c.sh||0)>S.maxHp*(S.overheal||0)):f.t==='steal'?!c.stole:true)}
function castSkill(S,m,c,id){const k=SKILLS[id],pw=1+(S.skp||0)+((S.gsk&&S.gsk[id])||0), /* E6 part 2: a skill gem's tier adds strength to its skill */out=[],ev=[]; /* ev: what the stage animates */
 for(const f of k.fx){
  if(f.t==='hit'){let tot=0;for(let i=0;i<(f.n||1);i++){if(c.ehp<=0)break;let dmg=Math.round(S.dmax*S.dmul*f.mul*pw*(f.crit?critMulVs(S,m.eva):1));if(!f.tru)dmg=dmgTaken(dmg,effArm(S,m));if(m.hitcap)dmg=Math.min(dmg,Math.ceil(m.hp*m.hitcap));if(c.bsh>0){const ab=Math.min(c.bsh,dmg);c.bsh-=ab;dmg-=ab}const d=Math.min(dmg,c.ehp);c.ehp-=d;tot+=d;if(S.ls&&d)st.hp=Math.min(S.maxHp,st.hp+d*S.ls)}out.push(`${tot} damage`);ev.push({t:'hit',d:tot,cr:f.crit,n:f.n||1})}
  else if(f.t==='heal'){const h0=Math.min(st.hp,S.maxHp);/* taking gear off can leave HP above the new maximum */st.hp=Math.min(S.maxHp,st.hp+S.maxHp*f.p*pw);out.push(`+${Math.round(st.hp-h0)} HP`);ev.push({t:'heal',d:Math.round(st.hp-h0)})}
  else if(f.t==='shield'){const n=Math.round(S.maxHp*f.p*pw);c.sh=(c.sh||0)+n;out.push(`shield ${n}`);ev.push({t:'shield',d:n})}
  else if(f.t==='stun'){c.et=Math.max(-m.sp*2,c.et-m.sp*f.n);out.push('stunned');ev.push({t:'stun'})}
  else if(f.t==='buff'){(c.bfs=c.bfs||{})[f.k]={k:f.k,v:f.v*pw,t:f.s};out.push(`+${pct(f.v*pw)} ${BUFF_N[f.k]}`);ev.push({t:'buff',k:f.k})}
  else if(f.t==='next'){c.nx=c.nx||{};c.nx[f.k]=Math.max(c.nx[f.k]||1,1+(f.x-1)*pw);out.push(`${(1+(f.x-1)*pw).toFixed(1)}× ${f.k==='xp'?'XP':f.k==='coin'?'coins':'drops'}`);ev.push({t:'next',k:f.k})}
  else if(f.t==='steal'){c.stole=1;if(m.d&&m.d.length){const nm=drop(m.d[fl(R()*m.d.length)][0],S);out.push('stole '+nm);ev.push({t:'steal'})}}
  else if(f.t==='dot'){if(f.psn){for(let i=0;i<f.psn;i++)psnOn(S,c,m,S.dmax*S.dmul);out.push(`poison ×${c.ps}`);ev.push({t:'psn'})}if(f.bleed){bleedOn(S,c,S.dmax*S.dmul);out.push('Tetanus');ev.push({t:'bleed'})}}}
 c.pl=`${k.n}: ${out.join(', ')}`;sfx('sk',{n:k.n,r:k.r,ev})}
/* a Tetanus stack: base = the hit that caused it; Open Wound: half the speed, 3 stacks. A new stack at the limit replaces the one closest to running out */
function bleedOn(S,c,base){const spd=1+(S.bleedSpd||0),slow=S.k_wound?2:1,d=((base||0)*TET_HIT+(S.bleedFlat||0)+S.maxHp*(S.bleedHp||0))*(1+(S.bleedP||0))*spd/slow,t=BLEED_T*slow/spd,max=S.k_wound?WOUND_STACK:1;
 c.bls=c.bls||[];if(c.bls.length>=max){c.bls.sort((a,b)=>a.t-b.t);c.bls.shift()}c.bls.push({t,d});c.bl=Math.max(...c.bls.map(b=>b.t));c.bln=c.bls.length}
/* a poison stack: base = the hit that caused it, plus a share of the foe's Max HP */
function psnOn(S,c,m,base){const spd=1+(S.psnSpd||0),d=((base||0)*POISON.hit+m.hp*(m.boss?POISON.boss:POISON.pct))*(1+(S.psnP||0))*spd,t=POISON.t/spd;
 c.pst=(c.pst||[]).filter(x=>typeof x==='object');if(c.pst.length>=psnMax(S)){c.pst.sort((a,b)=>a.t-b.t);c.pst.shift()}c.pst.push({t,d});c.ps=c.pst.length}
const psnMax=S=>POISON.max+(S.psnMax||0)+(S.k_plague?3:0);
const resText=S=>S.resK&&S.resK.length?S.resK.map(r=>`${RES[r].n} ${Math.floor((st.res&&st.res[r])||0)}`).join(' · '):'';
/* armour penetration: a hit ignores a share of the target's Armour. Only some foes and the bosses have it (ap);
   the hero gets it from a few items and talents (apen). Flat Armour ignore (pierce) comes after the share */
const AP_MAX=.6;
const foeAP=m=>m.ap||0;
const effArm=(S,m)=>Math.max(0,Math.round(m.arm*(1-S.apen))-S.pierce);
const dminVs=(S,m)=>Math.max(1,Math.round(S.dmax*Math.min(S.precFix??1,precVs(S.acc,m.eva)))); /* precFix: Wrecking Ball caps precision */
/* lifesteal: heal a share of the damage you deal; counter: chance to strike back whenever a foe attacks (hit or miss);
   block: chance to block a hit, blocked hits deal BLOCK_CUT of their damage before Armour */
const BLOCK_CUT=.5,CAP={blk:.75,counter:.75,ls:.5};
/* mode: undefined = normal attack, 'Counter' or 'Double' = extra attacks (they never chain into further double taps) */
/* stacking bonus of a long fight: v for every WX.step seconds, up to WX.max times */
const fightStep=(c,v)=>v?v*Math.min(WX.max,fl((c.ft||0)/WX.step)):0;
function pAtk(S,m,c,mode?){const pre=mode?mode+' ':'',try1=()=>smoothHit('me',c.dk>0&&m.mech&&m.mech.dark?pHit({...S,acc:S.acc*m.mech.dark.acc},m):pHit(S,m));
 const call=S.called&&!mode&&(st.calls=(st.calls||0)+1)%KS.called.every===0;
 if(call||try1()||(S.reroll&&R()<S.reroll&&try1())){ /* F1 part 5: lights out in the dark store cut your Accuracy */const cr=call||c.rip||R()<S.crit+accCrit(S,m.eva);c.rip=0;
  const dmin=dminVs(S,m);let base=dmin+fl(R()*(S.dmax-dmin+1));
  if(!c.fh){if(S.open)base+=S.open;if(S.openP)base=Math.round(base*(1+S.openP))}c.fh=1;
  if(S.combo)base+=Math.round(S.combo*Math.min(COMBO_MAX,st.combo||0));
  if(S.adr)base+=S.adr*fl((1-st.hp/S.maxHp)*10);if(S.adrP)base=Math.round(base*(1+S.adrP*fl((1-st.hp/S.maxHp)*100)));
  if(S.fin&&c.ehp<m.hp*FIN_AT)base=Math.round(base*(1+S.fin));
  const hd=(S.hoard?1+Math.min(KS.hoard.max,st.coins*KS.hoard.per):1)*(S.called&&!call?KS.called.mul:1)*(S.last&&st.hp<S.maxHp*KS.last.at?KS.last.mul:1)*(1+fightStep(c,S.warm))*(S.fresh&&st.hp>S.maxHp*WX.freshAt?1+S.fresh:1)*(1+(S.expose||0)*(c.exN||0))*(S.fifth&&(c.n5=(c.n5||0)+1)%WX.nth===0?1+S.fifth:1);if(cr&&S.expose)c.exN=Math.min(WX.max,(c.exN||0)+1);if(cr&&S.critHeal)st.hp=Math.min(S.maxHp,st.hp+S.maxHp*S.critHeal/100);
  const roll=Math.round((cr?Math.round(base*critMulVs(S,m.eva))+S.critdmg:base)*S.dmul*hd*(1+S.charge*(c.chg||0)));c.chg=0;let raw=dmgTaken(roll,effArm(S,m))+Math.round(roll*((S.trueP||0)+accTrue(S,m.eva)));if(m.hitcap)raw=Math.min(raw,Math.ceil(m.hp*m.hitcap));if(c.bsh>0){const ab=Math.min(c.bsh,raw);c.bsh-=ab;raw-=ab;if(c.bsh<=0)note('The carer steps back, exhausted.')}const d=Math.min(raw,c.ehp);c.ehp-=d;st.combo=(st.combo||0)+1;resGain(S,'nerve',RES_GAIN.hit);resGain(S,'rage',RES_GAIN.rageHit);if(S.k_exec&&!m.boss&&c.ehp>0&&c.ehp<m.hp*.15)c.ehp=0;if(S.cull&&c.ehp>0&&!(c.bsh>0)&&c.ehp<m.hp*S.cull*(m.boss?.5:1))c.ehp=0;
  if(S.mom&&raw>d&&c.ehp<=0)c.mom=fl((raw-d)*S.mom);
  if(S.bleedC&&d&&R()<S.bleedC)bleedOn(S,c,roll);
  if(S.psn&&d&&c.ehp>0&&R()<S.psn)psnOn(S,c,m,roll);
  if((S.pick||S.steal)&&d&&m.d.length&&R()<(S.pick?KS.pick.ch:0)+(S.steal||0)){const nm=drop(m.d[fl(R()*m.d.length)][0],S);note(`You pickpocket ${nm}.`,'good')}
  if(m.petty&&d)st.hp=Math.max(1,st.hp-m.petty);
  if(S.ls&&d)st.hp=Math.min(S.maxHp,st.hp+d*S.ls);c.pl=pre+(d?(cr?'Critical ':'Hit ')+d:'No damage');sfx('pa',{d,cr});
  if(S.stun&&c.ehp>0&&R()<S.stun){c.et=Math.max(-m.sp,c.et-m.sp*STUN_DELAY);c.el='Stunned!'}}
 else{c.pl=mode?mode+' missed':'Miss';st.combo=0;sfx('pm')}
 if(S.sugar&&!mode)st.hp=Math.max(1,st.hp-S.sugar);
 if(!mode&&S.twice&&c.ehp>0&&R()<S.twice)pAtk(S,m,c,'Double')}
/* boss specials: Big Red's scratches bleed (ignores Armour), Saint Pidge's flock swoops, Chair Eileen calls a carer who shields and tends her,
   Big Gaz's gang throws cans (ignore Armour, stun) */
const MECH_TXT={bleed:'Scratches make you bleed (ignores Armour); while you bleed you do not regenerate',swarm:'Every few seconds the flock swoops: a flurry of pecks',carer:'Now and then a carer rushes in: you have to get through the carer first, and Eileen recovers meanwhile',cans:'The gang throws cans at you: they ignore Armour and stun you',tea:'Every few seconds she takes her statutory tea break and recovers some of her life, whatever you are doing',kpi:'Every few seconds a performance review: a quick volley of targets, each one rolled against your Evasion',twins:'When the first twin is worn down to half, the second one takes over the handle: from then on they attack a quarter faster',route:'Every few seconds it dispatches a van at you: it cannot be dodged and most of it is lightning (skips Armour and Block, your lightning resistance cuts it)',rally:'Every few seconds another member joins the picket line behind him: each one makes his hits harder, up to a full branch. The longer the fight, the harder it gets',dark:'Every few seconds Unit 9 switches the lights off for a while: in the dark your Accuracy is halved and it attacks faster'};
function bossMech(S,m,c,dt){const X=m.mech;if(!X)return;
 if(c.hbl>0){c.hbl-=dt;st.hp-=c.hbs*dt;if(st.hp<=0){die(m);return}}
 if(X.swarm&&(c.mw=(c.mw||0)+dt)>=X.swarm.every){c.mw=0;if(gadBlock(c,'swarm')){c.el=`The flock swoops, but the ${c.gad.nm} keeps it off`;sfx('bfx',{k:'swarm'})}else{let tot=0;for(let i=0;i<X.swarm.hits;i++)if(R()<foeHit(m,S)){const d=dmgTaken(Math.round(m.dm[1]*X.swarm.mul),foeArm(S,m));st.hp-=d;tot+=d}c.el=`The flock swoops: ${tot} damage`;sfx('bfx',{k:'swarm'});sfx('ea',{d:tot});if(st.hp<=0){die(m);return}}}
 if(X.carer){if(c.bsh>0){if(!(c.bl>0))c.ehp=Math.min(m.hp,c.ehp+m.hp*X.carer.heal*dt)}else if((c.mc=(c.mc||0)+dt)>=X.carer.every){c.mc=0;if(gadBlock(c,'carer')){note(`A carer comes to Chair Eileen’s side, hears the ${c.gad.nm} and turns back.`,'story')}else{c.bsh=c.bshM=Math.round(m.hp*X.carer.pct);note('A carer rushes to Chair Eileen’s side. Get past the carer first!','story');sfx('steal',{n:'carer!'})}}}
 if(X.tea&&(c.mt=(c.mt||0)+dt)>=X.tea.every){c.mt=0;const h=Math.round(m.hp*X.tea.heal);c.ehp=Math.min(m.hp,c.ehp+h);c.el=X.tea.t?`${X.tea.t}: recovers ${h}`:`Statutory tea break: ${m.n.split(' ').pop()} recovers ${h}`;sfx('steal',{n:X.tea.n||'tea break'})}
 if(X.kpi&&(c.mk=(c.mk||0)+dt)>=X.kpi.every){c.mk=0;let tot=0;for(let i=0;i<X.kpi.hits;i++)if(R()<foeHit(m,S)){const d=dmgTaken(Math.round(m.dm[1]*X.kpi.mul),foeArm(S,m));st.hp-=d;tot+=d}c.el=X.kpi.t?`${X.kpi.t}: ${tot} damage`:`Performance review: ${tot} damage`;sfx('bfx',{k:'swarm'});sfx('ea',{d:tot});if(st.hp<=0){die(m);return}}
 /* F1 part 4: the Pallet Jack Twins swap at half life (attack time ×sp for the rest of the fight); the Route Optimiser dispatches a van every few seconds:
    no hit roll, share of it is elemental (skips Armour and Block, resistance cuts it), the rest goes through Armour */
 if(X.twins&&!c.tw&&c.ehp<=m.hp*X.twins.at){c.tw=1;if(gadBlock(c,'twins')){c.twd=GADGET_CHOCK;c.el=c.gad.g||`The second twin takes over, but the ${c.gad.nm} jams the jack`;note(c.gad.g?c.gad.g+'.':`The second twin grabs the pallet jack, but the ${c.gad.nm} holds it back for a while.`,'story')}else{c.el=X.twins.t||'The second twin takes over the handle!';note(X.twins.n||'The first twin runs out of puff. The second one grabs the pallet jack and speeds up.','story')}sfx('steal',{n:'twin swap'})}
 if(c.twd>0){c.twd-=dt;if(c.twd<=0){c.twd=0;c.el=X.twins?.over||'The chock gives way: the second twin speeds up'}}
 if(X.route&&(c.mr=(c.mr||0)+dt)>=X.route.every){c.mr=0;if(gadBlock(c,'route')){c.el=c.gad.g||`A van swerves round the ${c.gad.nm} and misses you`;sfx('bfx',{k:'can'});return}const h=Math.round(m.dm[1]*X.route.mul),e=Math.round(h*X.route.share),d=dmgTaken(h-e,foeArm(S,m))+Math.round(e*(1-resOf(S,X.route.el)));st.hp-=d;c.el=X.route.t?`${X.route.t}: ${X.route.hit||'it hits you for'} ${d}`:`Route recalculated: a van drives through you for ${d}`;sfx('bfx',{k:'can'});sfx('ea',{d});if(st.hp<=0){die(m);return}}
 /* F1 part 5: Strike Captain Horst rallies the branch (every rally.every s one more member, his hits +rally.inc each, up to rally.max);
    Shift Supervisor Unit 9 switches the lights off (every dark.every s for dark.dur s: your Accuracy ×dark.acc, its attack time ×dark.sp) */
 if(X.rally&&(c.ra=(c.ra||0)+dt)>=X.rally.every){c.ra=0;if((c.ry||0)<X.rally.max&&gadBlock(c,'rally')){c.el=c.gad.g||`A member comes to join the picket, reads the ${c.gad.nm} and leaves`}else if((c.ry||0)<X.rally.max){c.ry=(c.ry||0)+1;c.el=X.rally.t?`${X.rally.t}: its hits +${pct(c.ry*X.rally.inc)}`:`Another member joins the picket: ${c.ry} behind Horst, his hits +${pct(c.ry*X.rally.inc)}`;sfx('steal',{n:X.rally.n||'rally'})}}
 if(X.dark){if(c.dk>0){c.dk-=dt;if(c.dk<=0){c.dk=0;c.el=X.dark.off||'The lights flicker back on'}}else if((c.mdk=(c.mdk||0)+dt)>=X.dark.every){c.mdk=0;if(gadBlock(c,'dark')){c.el=c.gad.g||`Lights out, but your ${c.gad.nm} keeps Unit 9 in sight`}else{c.dk=X.dark.dur;c.el=X.dark.on||'Lights out! You can barely see Unit 9';sfx('steal',{n:X.dark.on?'silt':'lights out'})}}}
 if(X.cans&&(c.mn=(c.mn||0)+dt)>=X.cans.every){c.mn=0;if(gadBlock(c,'cans')){c.el=`A can from the gang bounces off the ${c.gad.nm}`;sfx('bfx',{k:'can'});return}const d=Math.round(m.dm[1]*X.cans.mul);st.hp-=d;if(!S.k_iron)c.pt-=S.int*.5;c.el=`A can from the gang: ${d}${S.k_iron?'':', stunned'}`;sfx('bfx',{k:'can'});sfx('ea',{d});if(st.hp<=0)die(m)}}
function foeAct(S,m,c){if(m.mech&&m.mech.bleed&&R()<m.mech.bleed.ch){c.hbl=m.mech.bleed.t;c.hbs=m.mech.bleed.dps;c.el+=' · bleeding';sfx('bfx',{k:'claw'})}
 if(!m.act||R()>=ACT_CH)return;
 if(m.act==='steal'&&st.pets.act==='chris'&&R()<guardCh(petLv('chris'))){c.el+=' · Chris P. pecks the thief';sfx('steal',{n:'pecked!'});return}
 if(m.act==='steal'){const k=st.steak>0?'steak':st.bread>0?'bread':null;if(k){st[k]--;const f=FOOD[k==='steak'?st.pkX:st.pkM].n.toLowerCase();c.el+=` · stole your ${f}`;sfx('steal',{n:f})}}
 else if(m.act==='ticket'&&st.coins>0){const f=r2(Math.min(st.coins,Math.max(.05,st.coins*.02)));coin(-(f),'ticket');c.el+=` · ticket −${money(f)}`;sfx('steal',{n:'−'+money(f)})}
 else if(m.act==='stun'&&!S.k_iron){c.pt-=S.int*.5;c.el+=' · stunned';sfx('steal',{n:'stunned'})}
 else if(m.act==='pack'&&!c.packing){c.packing=1;c.el+=' · the pack piles in';eAtk(S,m,c);c.packing=0}}
/* 0.129 (Ari): foes and bosses land critical hits too, like you: a base 5% for 50% more, and more the further their Accuracy
   (by speed type, as for hitting) is above your Evasion: per full Evasion of surplus +5% chance and +0.25× crit damage,
   at most +20% and ×2.25 (at four times your Evasion). Unbreakable takes 30% off every crit against you */
const FOE_CRIT={ch:.05,mul:1.5,per:.05,maxCh:.2,mulPer:.25,maxMul:.75};
const foeCrit=(m,S)=>{const F=FOE_HIT[m.kind||'']||FOE_HIT[''],ov=Math.max(0,m.acc*F.acc/Math.max(1,S.eva)-1);return{ch:FOE_CRIT.ch+Math.min(FOE_CRIT.maxCh,ov*FOE_CRIT.per),mul:FOE_CRIT.mul+Math.min(FOE_CRIT.maxMul,ov*FOE_CRIT.mulPer)}};
/* 0.130 (Ari): hits with less streaks. Each side keeps a running balance d = expected hits − actual hits; the chance for the next swing is p + HIT_SMOOTH·d (0–100%).
   At 50% you rarely miss or land more than 3 in a row, never 5; over many swings you still hit exactly p on average */
const HIT_SMOOTH=.8,HIT_D={me:0,foe:0};
const smoothHit=(who,p)=>{if(p>=1)return true;if(p<=0)return false;const q=Math.min(1,Math.max(0,p+HIT_SMOOTH*HIT_D[who])),h=R()<q;HIT_D[who]=Math.max(-2,Math.min(2,HIT_D[who]+p-(h?1:0)));return h};
/* Snooze Button and its mastery: once per fight, whatever brought you below the limit */
const secondWind=(S,c)=>{if(S.wind2&&!c.w2&&st.hp>0&&st.hp<S.maxHp*WX.windAt){c.w2=1;st.hp=Math.min(S.maxHp,st.hp+S.maxHp*S.wind2);c.pl='Second wind'}};
function eAtk(S,m,c){if(smoothHit('foe',foeHit(m,S))){let raw=m.dm[0]+fl(R()*(m.dm[1]-m.dm[0]+1));if(c.kf&&c.kf.dmg)raw=Math.round(raw*(1-c.kf.dmg)); /* N8 part 4: noise complaint */const FC=foeCrit(m,S),fcr=R()<FC.ch;if(fcr)raw=Math.round(raw*FC.mul*(1-(S.critRes||0)));if(S.untouch)raw=Math.round(raw*KS.untouch.dmg);raw=Math.round(raw*(1-graze(S,m))*(1-(S.dr||0))*(S.tough&&st.hp<S.maxHp*.5?1-S.tough:1));if(c.ry&&m.mech&&m.mech.rally)raw=Math.round(raw*(1+c.ry*m.mech.rally.inc)); /* F1 part 5: Horst's picket */if(S.ghost&&c.ghost){raw=Math.round(raw*(1-KS.ghost.cut));c.ghost=0} /* Ghost: a dodge softens the next landed hit */const el=m.el&&ELEM[m.el[0]]?m.el[0]:null,tot=raw;let ep=el?Math.round(raw*m.el[1]):0;raw-=ep; /* E8: the elemental share skips Armour */
  const bl=S.blk&&R()<S.blk;if(bl){raw=fl(raw*BLOCK_CUT);if(el!=='light')ep=fl(ep*BLOCK_CUT)} /* lightning goes through Block */
  let d=dmgTaken(raw,foeArm(S,m))+(m.trueP?Math.round(tot*m.trueP):0)+(m.curHp?Math.round(Math.max(0,st.hp)*m.curHp):0);
  const rs=resOf(S,el),ed=Math.round(ep*(1-rs));if(el==='light')st.hp-=ed;else d+=ed; /* lightning goes through your Shield too */
  if(el==='fire'&&ed>0){c.brn=(c.brn||0)+ed*BURN.share;c.brnT=BURN.t}else if(el==='cold'&&ed>0){c.chT=CHILL.t;c.chS=CHILL.slow*(1-rs)}
  if(bl&&S.blkHeal)st.hp=Math.min(S.maxHp,st.hp+S.maxHp*S.blkHeal/100);const ab=Math.min(c.sh||0,d);c.sh-=ab;d-=ab;{const sk=S.soak?Math.round(d*S.soak):0;if(sk){c.skd=(c.skd||0)+sk;c.skT=WX.soakT}st.hp-=d-sk}secondWind(S,c);if(el==='light')d+=ed;resGain(S,'rage',RES_GAIN.struck+RES_GAIN.hurt*d/S.maxHp+(bl?RES_GAIN.block:0));if(m.ls&&d)c.ehp=Math.min(m.hp,c.ehp+d*m.ls);sfx('ea',{d,bl,cr:fcr});c.el=(bl?'Blocked ':'')+(ab?`Shield −${ab} `:'')+(d?(bl?'':fcr?'Crit ':'Hit ')+d:(bl||ab?'':'No damage'))+(ed?` (${ed} ${ELEM[el].n})`:'');
  if(S.retal&&c.ehp>0&&R()<S.retal)pAtk(S,m,c,'Payback'); /* 0.130 (Ari): Payback strikes back after a hit that landed */
  if(S.thornsTot){const td=dmgTaken(S.thornsTot,effArm(S,m)); /* 0.130 (Ari): thorns go through the foe's Armour like a hit */c.ehp=Math.max(0,c.ehp-td);c.pl='Thorns '+td;if(S.thornBleed&&c.ehp>0&&R()<S.thornBleed){bleedOn(S,c,S.thornsTot*THORN_BLEED/TET_HIT);c.pl+=' · Tetanus'}}foeAct(S,m,c);autoEat(S);
  if(st.hp<=0&&S.roach&&!st.roachUsed){st.hp=1;st.roachUsed=1;note('You should be out cold. You get up anyway, like a cockroach.','story',true);autoEat(S)}
  if(st.hp<=0){die(m);return}}
 else{c.el='Miss';sfx('em');if(S.ghost)c.ghost=1;if(S.scratch&&R()<S.scratch){const tot=(SCRATCH.th*(S.thornsTot||0)+SCRATCH.ev*(S.eva||0))*(1+(S.scrP||0));if(tot>0){c.scr=c.scr||[];if(c.scr.length>=SCRATCH.max){c.scr.sort((p,q)=>p.t-q.t);c.scr.shift()}c.scr.push({t:SCRATCH.t,d:tot/SCRATCH.t})}}if(S.dodgeSpd)c.dsT=WX.dodgeT;resGain(S,'nerve',RES_GAIN.dodge);if(S.charge)c.chg=Math.min(CHARGE_MAX,(c.chg||0)+1);if(S.dodgeheal)st.hp=Math.min(S.maxHp,st.hp+dodgeHeal(S));if(S.rip&&R()<S.rip)c.rip=1;if(S.feint&&c.ehp>0)pAtk(S,m,c,'Feint')}
 if(S.counter&&c.ehp>0&&R()<S.counter)pAtk(S,m,c,'Counter')}
/* auto-eat: a burger when a big chunk of HP is missing (or no toast is left), otherwise toast */
function autoEat(S){const X=FOOD[st.pkX];if(X.buff&&st.steak>0&&!(st.buffT>0)&&st.act&&st.act.k==='fight')eat(S,'steak');
 if(st.hp>=S.maxHp*st.eatAt)return;const miss=S.maxHp-st.hp;if(!X.buff&&st.steak>0&&(miss>=healS(S)*.75||st.bread<1))eat(S,'steak');else if(st.bread>0)eat(S,'bread')}
function eat(S,k='bread'){if(st[k]<1)return;const X=FOOD[st.pkX];if(k==='steak'&&X.buff){st.steak--;st.buffT=X.dur;st.buffId=st.pkX;SC=null;dirty=true;sfx('drink',{n:X.n});return}if(!(S.savefood&&R()<S.savefood))st[k]--;const h0=Math.min(st.hp,S.maxHp);st.hp=Math.min(S.maxHp,st.hp+(k==='steak'?healS(S):healB(S)));sfx('heal',{n:Math.round(st.hp-h0)});if(k==='bread'&&!st.bread){note(`Out of ${FOOD[st.pkM].n.toLowerCase()}!`,'bad',true);SC=null;dirty=true}}
function kill(S,m,a){const c=st.c,A=AR[a.a],was=done(A.id),M=mast(A.id),NM=m.nmod&&SHIFTS[m.shift||0].mod,E0=m.elite?ELITE_REW:NM?{xp:1,coin:1,drop:NM.drop,loot:NM.loot}:{xp:1,coin:1,drop:1,loot:0},E=awayRun?{...E0,xp:E0.xp*OFFLINE.xp,drop:E0.drop*OFFLINE.drop}:E0,D=SHIFTS[m.shift||0],L={...S,loot:(S.loot+M.loot+E.loot)*(D.loot||1)*(c&&c.nx&&c.nx.loot||1),tier:M.tier+(D.tier||0),maxT:MAX_TIER+(m.shift||0),il:dropIl(A.id,!!a.boss,m.shift||0,FOE_AREA[m.id]),...(m.shift&&!a.boss?{sh:m.shift,ilv:shiftIlv(FOE_AREA[m.id],m.shift)}:{})},base=MON[m.id];st.kills[base.n]=(st.kills[base.n]||0)+1;if(m.elite)st.ek[m.id]=1;st.ak[A.id]=(st.ak[A.id]||0)+1;
 const coins=r2((m.c[0]+fl(R()*(m.c[1]-m.c[0]+1))+S.coin+M.coin)*COIN_SCALE*FIGHT_COIN*S.coinMul*E.coin*(D.coin||1)*(c&&c.nx&&c.nx.coin||1)),xp=m.xp*(1+S.xp+M.xp)*E.xp*xpPen(A.id,m.shift||0,m.boss)*(c&&c.nx&&c.nx.xp||1);coin(coins,m.boss?'boss':'fight');st.tripC=r2((st.tripC||0)+coins);const got=[`${fx(xp)} XP`];if(coins)got.push(money(coins)+' coins from Mrs Birzer');
 const w=(A.sp.find(e=>e[0]===m.id)||[])[1],rareF=w!=null&&RTY(w)[0]==='Rare',sb=rareF||m.elite||a.boss?SET_TAG_BOOST:1,SP=setPieces(A.id);
 for(const[id,ch]of m.d)if(R()<(ch+DROP_FLAT)*ITEM_DROP*L.loot*E.drop){got.push(drop(id,L,sb));if(S.dupe&&R()<S.dupe)got.push(drop(id,L,sb))}
 if(SP.length&&R()<SET_CH*ITEM_DROP*L.loot*E.drop*(rareF?SET_RARE:1)){const id=SP[fl(R()*SP.length)];got.push(drop(id,{...L,ilv:(L.ilv||1)*dsetPow(A.id,id)},sb))} /* step 4 part 7: district set pieces grow with the area */
 if(m.shift&&!a.boss&&R()<NSET_CH*ITEM_DROP*L.loot*E.drop*(rareF?SET_RARE:1))got.push(drop(NSET_PIECES[fl(R()*NSET_PIECES.length)],{...L,ilv:(L.ilv||1)*nsetPow(A.id)},sb)); /* N6: night sets, only on harder shifts */
 webDrop(m,!!a.boss,rareF,L.il,L.loot*E.drop,got); /* 25.12.2026: badges and postcards for the talent web */
 if(A.reg&&R()<(a.boss?GEM_BOSS:GEM_CH*(rareF?GEM_RARE:1))*L.loot*E.drop*(a.boss?1:D.gem||1))got.push(dropGem(L.il));
 if(D.nmat&&!a.boss&&R()<D.nmat*E.drop){const k=NIGHT_MATS[fl(R()*NIGHT_MATS.length)],g=addMat(k,1+fl(R()*2));if(g)got.push(MATS[k].n+(g>1?' ×'+g:''))} /* 0.132: night-only trade materials */ /* E6: gems drop only in the regions */
if(w!=null&&RTY(w)[0]==='Rare'&&A.uq)for(let i=0;i<(m.shift||0);i++)if(R()<UNQ_CH*ITEM_DROP)got.push(dropU(A.uq[i],m.shift,A.id));
 for(const[id,ch,q=1]of MON[m.id].mt||[]){const ex=ch*E.drop*(D.loot||1)*q*(1+(S.matx||0));let n=fl(ex);if(R()<ex-n)n++;if(n){const g=addMat(id,n);if(g)got.push(MATS[id].n+(g>1?' ×'+g:''))}}
 st.cnt.kill++;{const p=petOwn();if(p&&p.lv<PET_MAX&&++p.xp>=petNeed(p.lv)){p.xp=0;p.lv++;SC=null;note(`${PETS[st.pets.act].n} is now level ${p.lv}!`,'good',true)}}
 if(PET_AREA[A.id]&&!a.boss&&M.lvl>=PET_MAST&&R()<PET_CH)petFound(A.id);if(m.elite)st.cnt.elite++;if(a.boss)st.cnt.boss++;for(let k=1;k<=(m.shift||0);k++)st.cnt['s'+k]++;
 if(m.meat&&R()<m.meat*(1+S.meatC)){st.meat++;hint('pockets');got.push('raw meat');jobProg('meat')}
 if(gOpen()&&!a.boss){const T=GT(),ch=(m.id==='rooster'?.3:A.id==='garden'?.04:.005)*(1+(T.gfind||0));if(R()<ch){const id=rollSeed();st.gard.seeds[id]=(st.gard.seeds[id]||0)+1;got.push(SEEDS[id].n)}}
 if(A.fxp&&!a.boss)tradeKillXp(A); /* step 7 part 2: a line in the water at The Depths */
 if(A.crate&&!a.boss)tradeCrate(A,got); /* step 7 part 3: deliveries that walked off at Back of House */
 if(A.compost&&!a.boss)tradeCompost(A); /* step 7 part 4: turning the heap feeds the garden */
 if(A.vbox&&!a.boss)tradeBox(A,L.il,E.drop,got); /* step 7 part 5: safe-deposit boxes at The Vault */
 if(A.muck&&!a.boss)tradeMuck(A,got); /* step 7 stage 3 part 4: black muck from the rotting pit */
 if(A.tray&&!a.boss)tradeTray(A,L.il,got); /* step 7 stage 3 part 5: the counting machine in the strongroom sorts a gem up */
 if(A.pass&&!a.boss)tradePass(A,got); /* step 7 stage 3 part 3: plates left on the pass in the big kitchen */
 if(A.pot&&!a.boss)tradePot(A,got); /* step 7 stage 3 part 2: crab pots on the harbour wall */
 if(A.gull&&!a.boss)tradeGull(A,got); /* step 7 stage 3 part 1: gulls on the summit */
 if(A.lost&&!a.boss)tradeLost(A,got); /* step 7 stage 2 part 5: lost earrings in the lobby */
 if(A.dig&&!a.boss)tradeDig(A,got); /* step 7 stage 2 part 4: buried seed packets in the worm tunnels */
 if(A.chill&&!a.boss)tradeChill(A,got); /* step 7 stage 2 part 3: frozen ready meals in the cold store */
 if(A.belt&&!a.boss)tradeBelt(A); /* step 7 stage 2: the sorting line runs the bin round on */
 if(A.line&&!a.boss)tradeLine(A,got); /* step 7 stage 2 part 2: the line left in the canal */
 jobProg('kill',m.id);jobProg('area',A.id);if(m.elite)jobProg('elite');
 note(`${m.n} defeated: ${got.join(', ')}`);addXp(xp);if(S.killheal)st.hp=Math.min(S.maxHp,st.hp+S.killheal);if(S.killhealP)st.hp=Math.min(S.maxHp,st.hp+Math.round(S.maxHp*S.killhealP));if(S.blood)st.hp=Math.min(S.maxHp,st.hp+S.maxHp*S.blood);
 if(!st.flags.first)story('first');if(m.id==='roomba')story('roomba');if(m.id==='mergran')story('mergran');
 if(!was&&done(A.id)){hint(A.boss?'boss':'cleared');note(`${A.n} cleared!`,'good',true);for(const B of AREAS)if(B.from===A.id||B.after===A.id)note(`New area: ${B.n}`,'good',true);if(A.beat)story(A.beat)}
 if(a.boss){st.bossCD=DEV_OPEN?0:BOSS_CD;st.flags['boss_'+A.id]=1;note(`You defeated ${m.n}!`,'good',true);factionJoin(A);tradeGate(A);if(A.bossBeat)story(A.bossBeat);regionWin(A);if(lodgeFreedBy(A.id))note('A flat is free. Pick a lodger on the Home tab.','good',true);st.act={k:'fight',a:A.id}}
 if(st.ak[A.id]===SHIFTS[1].k)hint('shifts');
 const T=MASTERY.find(T=>T.k===st.ak[A.id]);if(T)note(`${A.n} mastery ${MASTERY.indexOf(T)+1}: ${T.t}`,'good',true);
 checkLog();sfx('ko',{c:coins?money(coins):''});c.resp=respT(S,A.id);c.ehp=0;dirty=true;if(a.one){st.act={k:'fish',t:0};st.c=null}}
/* roll a tier (item drop bonus makes Decent and better more likely), then build the stats */
function rollTier(S){const w=RAR.map((T,i)=>T.w*(i>=2?S.loot*(1+(S.tier||0)):1));let t=0;for(const v of w)t+=v;let x=R()*t,i=0;for(;i<w.length-1;i++){if((x-=w[i])<0)break}return Math.min(i,S.maxT??MAX_TIER)} /* Day shift: up to Mint Condition; each harder shift one tier higher (Graveyard: Urban Legend) */
/* 0.89: shift gear. An item that drops on a harder shift is made for that shift's level: its flat values × (level factor)^ITEM_LV_B
   (Fight Club night ×4 → about ×1.6, double ×8 → ×2.9, graveyard ×16 → ×5.3; halved up to the Courtyard; Garden and Courtyard double ×3, graveyard ×6). Chances, percentages and tetanus damage stay as they are.
   Junk that drops on a shift is sold at once (0.89) */
// 0.91 (Ari): low conditions from a shift are sold at once: night up to Used, double up to Decent, graveyard up to Refurbished
const SHIFT_SELL=[-1,1,2,3];
/* 0.95 (Ari): heal on dodge is a share of Max HP: each point = 1% of Max HP, up to DODGE_HEAL_MAX% in total; every item with it gives exactly 1 (no growth with condition or shift) */
/* 0.97 (Ari): shields can be a share of Max HP (Zipped Hoodie 5%) */
const fightShield=S=>Math.round((S.shield||0)+(S.shieldP||0)*S.maxHp);
const DODGE_HEAL_MAX=15,dodgeHeal=S=>Math.max(1,Math.round(S.maxHp*Math.min(DODGE_HEAL_MAX,S.dodgeheal||0)/100));
const ITEM_HP_X=1.5,ITEM_LV_B=.85,ITEM_LV_KEYS=['dmg','acc','eva','def','hp','regen','thorns','pierce','critdmg','shield','killheal','open','adr','combo'];
// the first three areas use steep shift steps (×4 / ×3), so their gear factor is halved (never below ×1). Tetanus damage is not scaled.
// Garden and Courtyard double/graveyard set by hand (Ari): ×3 and ×6
const ITEM_LV_HALF={hall:1,garden:1,yard:1},ITEM_LV_FIX={hall:{2:2.9,3:5.3},garden:{2:3,3:6},yard:{2:3,3:6}},shiftIlv=(aid,d)=>{const x=ITEM_LV_FIX[aid]&&ITEM_LV_FIX[aid][d];if(x)return x;const f=shiftF(aid,d)**ITEM_LV_B;return ITEM_LV_HALF[aid]?Math.max(1,f/2):f};
function mkItem(id,S):Dict{const B=ITEMS[id],r=S.r!=null?S.r:rollTier(S),T=RAR[r],s=({} as Dict);
 for(const[k,v]of Object.entries(B.st))s[k]=k==='dodgeheal'?v:v<1?Math.round(v*(1+RAR_GROW*r)*100)/100:Math.ceil(v*(1+RAR_GROW*r)-1e-9); /* shares like armour penetration only grow by the tier percentage */
 if(s.hp)s.hp=Math.round(s.hp*ITEM_HP_X); /* 0.94: more base HP on gear */
 const ilv=S.ilv||1;if(ilv>1)for(const k of ITEM_LV_KEYS)if(s[k])s[k]=k==='regen'?Math.round(s[k]*ilv*10)/10:Math.round(s[k]*ilv);
 /* E1: random affixes, count from the condition, tiers from the item level */
 const il=Math.max(1,Math.round(S.il||ITEM_IL[id]||(typeof st!=='undefined'&&st?st.lvl:1))),[a0,a1]=T.af||[0,0],af=rollAffixes(id,a0+fl(R()*(a1-a0+1)),il);
 for(const[k,,v]of af){const K=AFFIXES[k].k;s[K]=K==='regen'?Math.round(((s[K]||0)+v)*10)/10:Math.round(((s[K]||0)+v)*1e4)/1e4}
 return{uid:st.nid++,id,r,st:s,n:B.n,il,af,...(S.sh?{sh:S.sh}:{}),val:itemVal(s,r)}}
/* sell value of a normal item from its values and condition */
function itemVal(s:Dict,r:number):number{const worth=Object.entries(s).reduce((a,[k,v])=>a+(k==='hp'?v/5:['crit','ls','counter','blk','stun','twice','rip','fin','mom','psn','bleedC','steal','thornsArm','killhealP','apen'].includes(k)?v*50:v),0);
 return r2((r===0?1:Math.round(worth*3+r*4))*COIN_SCALE*SELL_COIN)}
/* E3: reroll an item's affixes for coins. Locked affixes (it.afl, affix ids) stay; the others go, and the item rolls again: the number of
   affixes from its condition (never fewer than the locked ones), the 3 prefix / 3 suffix limit, its base type's weights and its item level.
   The base values stay. Returns false if the reroll is not possible (closed, no affixes, all locked, not enough coins). */
function rerollItem(it:Dict):boolean{if(!rerollOpen()||!rerollable(it))return false;const keep=it.af.filter(a=>(it.afl||[]).includes(a[0])),c=rerollCost(it);
 if(keep.length>=it.af.length||st.coins<c)return false;
 const s=it.st;for(const[k,,v]of it.af){if(keep.some(a=>a[0]===k)||!AFFIXES[k])continue;const K=AFFIXES[k].k,x=K==='regen'?Math.round(((s[K]||0)-v)*10)/10:Math.round(((s[K]||0)-v)*1e4)/1e4;if(Math.abs(x)<1e-9)delete s[K];else s[K]=x}
 const[a0,a1]=RAR[it.r].af||[0,0],n=Math.max(keep.length,a0+fl(R()*(a1-a0+1))),add=rollAffixes(it.id,n-keep.length,it.il||1,keep);
 for(const[k,,v]of add){const K=AFFIXES[k].k;s[K]=K==='regen'?Math.round(((s[K]||0)+v)*10)/10:Math.round(((s[K]||0)+v)*1e4)/1e4}
 it.af=[...keep,...add];it.afl=keep.map(a=>a[0]);if(!it.afl.length)delete it.afl;it.val=itemVal(s,it.r);it.rr=(it.rr||0)+1;
 coin(-(c),'reroll');st.rrSpent=r2((st.rrSpent||0)+c);SC=null;return true}
/* 0.98 (Ari): legends grow with the shift they drop on, like shift gear (flat values × shift factor, HP ×ITEM_HP_X) */
/* 0.98: legends get the condition growth of the top tiers on their flat values (mythic and legendary like Mint Condition, divine like Limited Edition) so they beat normal drops of their shift */
const LEG_GROW={mythic:{r:4,x:1},legendary:{r:4,x:1},divine:{r:5,x:1}};
function dropU(id,sh=0,aid=null){const B=ITEMS[id],U=UNQ[B.uq],s={...B.st},G=LEG_GROW[B.uq],T=RAR[G.r];for(const k of ITEM_LV_KEYS)if(s[k]&&s[k]>=1)s[k]=Math.round((Math.ceil(s[k]*(1+LEG_RAR_GROW*G.r))+(T.f||0)*(k==='hp'?5:1))*G.x);if(s.hp)s.hp=Math.round(s.hp*ITEM_HP_X);const ilv=sh&&aid?shiftIlv(aid,sh):1;if(ilv>1)for(const k of ITEM_LV_KEYS)if(s[k])s[k]=k==='regen'?Math.round(s[k]*ilv*10)/10:Math.round(s[k]*ilv);
 const it={uid:st.nid++,id,r:MAX_TIER,u:B.uq,st:s,n:B.n,val:r2(U.val*SELL_COIN),...(sh?{sh}:{})},nm=`${U.n} ${B.n}`+(sh?`, ${SHIFTS[sh].n.toLowerCase()} quality`:'');SC=null;st.found[id+':u']=1;jobProg('find',id);
 note(`${nm}! One of a kind.`,'story',true);makeRoom(it);if(st.bag.length>=bagCap()){coin(it.val,'sell');return `${nm} (bag full, sold for ${money(it.val)})`}st.bag.push(it);return nm}
/* every gear drop on a foe's list gets +1 percentage point (materials and food not included) */
const DROP_FLAT=.01;
const iconUrl=it=>{const B=ITEMS[it.id],t=B.t||'#c9ced6';return sprUrl('ic:'+iconOf(it.id),{a:t,b:dk(t),c:lt(t)})};
/* compare an item with what you wear: gains in green, losses in red */
function diffL(a,b){const ks=[...new Set([...Object.keys(a),...Object.keys(b)])].filter(k=>EFF[k]&&!KS[k]);return ks.map(k=>{const d=Math.round(((a[k]||0)-(b[k]||0))*1000)/1000;if(!d)return '';let t=effShort(k,Math.abs(d));if(d<0){t=t.replace(/^\+/,'−').replace(/^−(?=[\d.]+s attack)/,'+');const K=STAT[k]&&STAT[k].k;if(K==='inc')t=t.replace(' increased ',' reduced ');else if(K==='more')t=t.replace(' more ',' less ')}return `<span style="color:${d>0?'var(--xp)':'#ff8a8a'}">${d>0?'▲':'▼'}&nbsp;${t}</span>`}).filter(Boolean)}
function drop(id,S,boost=1){const it=mkItem(id,S);it.set=rollSet(id,SET_TAG_CH*boost,it.sh||0);if(it.r>=3)sfx('loot',{c:RAR[it.r].c,u:iconUrl(it),big:it.r>=5});const SX=it.set&&SET_BY[it.set];if(SX)hint('sets');else hint('gear');if(isTh(it))hint('twoh');const nm=RAR[it.r].n+' '+it.n+(SX?` (${SX.n} set)`:'')+(it.sh?`, ${SHIFTS[it.sh].n.toLowerCase()} quality`:'');SC=null;st.found[id+':'+it.r]=1;jobProg('find',id);if(it.sh&&!it.uq&&it.r<=SHIFT_SELL[it.sh]){coin(it.val,'sell');return `${nm} (sold for ${money(it.val)})`}if(lfSell(it)){coin(it.val,'sell');return `${nm} (filtered, sold for ${money(it.val)})`}if(st.bag.length>=15)hint('lfilter');if(it.st&&(it.st.bleedC||it.st.psn))hint('dots');makeRoom(it);if(st.bag.length>=bagCap()){coin(it.val,'sell');return `${nm} (bag full, sold for ${money(it.val)})`}st.bag.push(it);note(`Found: ${nm}`,'good',true);return nm}
const DEATH_COIN_LOSS=.33,SELL_UPTO=2; /* "Sell all" in the bag: every item up to this tier (2 = Decent) */
/* knocked out: lose a third of your coins, wake up at home and stay there until you head out again yourself */
function die(m){hint('ko');if(bossFight())st.bossCD=DEV_OPEN?0:BOSS_CD;st.hp=1;const lost=r2(st.coins*(stats().hoard?KS.hoard.loss:DEATH_COIN_LOSS));coin(-(lost),'death');st.act={k:'rest',back:bossFight()?bossBack():null};st.c=null;note(`Knocked out by ${m.n}.${lost?` You lost ${money(lost)} coins.`:''} You stay home until you head out again.`,'bad',true);if(!st.flags.death)story('death');dirty=true}

