/* ---------- Mrs Birzer's jobs: three small contracts at a time; collect the pay when one is done ---------- */
const JOB_SLOTS=3,JOB_DAY=6,JOB_XP=.25; /* at most JOB_DAY jobs handed out per calendar day (skipping uses one up); every job also pays 10% of the XP for your current level */
const today=()=>{const d=new Date();return `${d.getFullYear()}-${d.getMonth()+1}-${d.getDate()}`};
const JOB_T={
 kill:{w:5,t:['The {foe} problem is scaring off the viewings.','Tenants keep complaining about the {foe}. Quietly, please.','A buyer asked me about {foe}. I said “what {foe}?”. Make that true.']},
 area:{w:3,t:['I’m showing {area} to an investor on Thursday. Make it presentable.','{area} needs a deep clean. Your kind of deep clean.']},
 elite:{w:2,t:['Some of the pests have started getting ideas. Deal with the ambitious ones.','I hear some of the vermin are working out. I don’t pay for vermin that work out.']},
 meat:{w:2,t:['Sharon wants mystery meat for the freezer. Don’t tell me where it comes from.','The Pruitts need meat. I don’t want to know. Just get it.']},
 find:{w:2,t:['Someone left a {item} lying around the property. Find one, I know a buyer.','I need a {item} for the show flat. Any condition.']}};
const JOB_PAY=['Mrs Birzer counts the coins twice.','“Don’t spend it all at once,” says Mrs Birzer, as if you could.','Mrs Birzer pays and pretends not to notice the smell.','Mrs Birzer pays, then writes something in a little book.'];
function newJob(){const open=AREAS.filter(A=>isOpen(A.id)&&!A.fishing),meatOk=open.some(B=>B.sp.some(([id])=>MON[id].meat));
 for(let tries=0;tries<8;tries++){const A=open[fl(R()*open.length)],ks=Object.keys(JOB_T).filter(k=>k!=='meat'||meatOk),[k]=pick(ks.map(k=>[k,JOB_T[k].w]));
  const j=withX<{foe?:any;area?:any;item?:any}>()({k,p:0,n:1,c:0,goal:'',txt:''});
  if(k==='kill'){const pool=A.sp.filter(([,w])=>w>=10),[id,w]=pool[fl(R()*pool.length)],m=MON[id];j.foe=id;j.n=w>=50?10+fl(R()*21):4+fl(R()*5);j.c=r2((j.n*(m.c[0]+m.c[1])/2*1.5+10)*COIN_SCALE);j.goal=`Defeat ${m.n} ×${j.n}`}
  else if(k==='area'){const m=MON[A.sp[0][0]];j.area=A.id;j.n=20+fl(R()*21);j.c=r2((j.n*(m.c[0]+m.c[1])/2*1.5+15)*COIN_SCALE);j.goal=`Defeat ${j.n} foes in ${A.n}`}
  else if(k==='elite'){j.n=2+fl(R()*3);j.c=r2(j.n*20*open.length*COIN_SCALE);j.goal=`Defeat ${j.n} elite foes, anywhere`}
  else if(k==='meat'){j.n=2+fl(R()*3);j.c=r2(j.n*40*COIN_SCALE);j.goal=`Find ${j.n} mystery meat`}
  else{const ids=[...new Set(open.flatMap(B=>B.sp.filter(([,w])=>w>=10).flatMap(([id])=>MON[id].d.filter(([,ch])=>ch>=.02).map(([i])=>i))))];j.item=ids[fl(R()*ids.length)];j.c=r2((25+20*open.length)*COIN_SCALE);j.goal=`Find a ${ITEMS[j.item].n} (any condition)`}
  const T=JOB_T[k].t;j.txt=T[fl(R()*T.length)].replace(/\{foe\}/g,j.foe?MON[j.foe].n:'').replace(/\{area\}/g,j.area?AR[j.area].n:'').replace(/\{item\}/g,j.item?ITEMS[j.item].n:'');
  const key=o=>o.k+(o.foe||o.area||o.item||'');if(!st.jobs.some(o=>key(o)===key(j)))return j}
 return{k:'area',area:'hall',p:0,n:20,c:1.5,goal:'Defeat 20 foes in Abandoned Fight Club',txt:'The fight club needs a deep clean. Your kind of deep clean.'}}
function ensureJobs(){const d=today();if(st.jobDay!==d){st.jobDay=d;st.jobsToday=0}while(st.jobs.length<JOB_SLOTS&&st.jobsToday<JOB_DAY){st.jobs.push(newJob());st.jobsToday++}}
function jobProg(k,x?){for(const j of st.jobs)if(j.k===k&&j.p<j.n&&(k==='kill'?j.foe===x:k==='area'?j.area===x:k==='find'?j.item===x:true)){j.p++;if(j.p>=j.n)hint('jobs'),note(`Job done: ${j.goal}. Collect your pay from Mrs Birzer.`,'good',true)}}

function stats(){if(SC)return SC;const t=({} as Dict),add=e=>{for(const[k,v]of Object.entries(e))t[k]=(t[k]||0)+v};
 add(webE());const T={...t};{const C=classEffects();if(C)add(C)} /* class and class tree (0.107) */
 const gx=1+(t.gearx||0),addG=e=>add(gx===1?e:Object.fromEntries(Object.entries(e).map(([k,v])=>[k,v*gx])));for(const[sl,it]of Object.entries(st.eq))if(it){const w=ITEMS[it.id]&&ITEMS[it.id].sl==='main';let f=1;if(sl==='off'){if(t.k_twoh||thMain())continue;if(w&&!t.k_dual)continue;if(!w&&t.k_shieldw)f=2}else if(sl==='main'&&t.k_twoh)f=isTh(it)?GEAR_TWOH_TH:GEAR_TWOH;else if(sl==='main'&&t.k_shieldw)f=SHIELDW_MAIN;{const e0=tenGrowE(it);addG(f===1?e0:Object.fromEntries(Object.entries(e0).map(([k,v])=>[k,typeof v==='number'?v*f:v])))}if(it.u&&UQ_FX[it.id])add(UQ_FX[it.id].e);{const ge=gemStats(it);if(ge)add(ge)}} /* E6: gems in worn items (not scaled by gear bonuses) */ /* E2: unique effects (flags, not scaled by gear bonuses) */ /* E7: a real two-handed weapon blocks the off hand */ /* 0.108 class keystones: Two-Hander (main ×2.1, a real two-hander ×GEAR_TWOH_TH, no off hand), Dual Wield (weapon in the off hand), Shield Wall (off hand ×2) */ /* gearx: talents that make worn gear and its set bonuses stronger */
 if(st.buffT>0&&FOOD[st.buffId]&&FOOD[st.buffId].buff)add(FOOD[st.buffId].dish?dishBonus(st.buffId):FOOD[st.buffId].buff);
 if(DISH[st.pkM]&&!DISH[st.pkM].drink&&st.bread>0)add(dishBonus(st.pkM)); /* a dish in the meal pocket gives its bonus while portions are left */
 for(const r of LOG_REW)if(r.at<=(st.logN||0)&&st.logPick[r.at]!=null)add(logE(r.o[st.logPick[r.at]]));
 {const le=lodgeE();if(le)add(le)} /* W1: the lodger of the map you fight on */
 {const fe=facE();if(fe)add(fe)} /* F1: your faction's perks in its region */
 {const he=flatE();if(he)add(he)} /* H1: the builds in the Pruitt flat */
 {const be=bfE();if(be)add(be)} /* P7a: the "Before the fight" dish */
 {const ge=glE();if(ge)add(ge)} /* N8 part 5: the open box from Glück's Grill */
 {const te=toolE();if(te)add(te)} /* step 6: the worn trade tool */
 st.setBest=st.setBest||{};for(const X of SETS){const n=setWorn(X);if(n>(st.setBest[X.id]||0))st.setBest[X.id]=n;if(!t.duct)for(const[k,e]of Object.entries(X.b))if(n>=+k)addG(e)}{const pb=petB();if(pb)add(pb)}const g=k=>t[k]||0,sh=st.home.sharp;
 /* every level: +2 HP, +0.5 Damage, +0.5 Accuracy, +0.5 Evasion (LEVEL_GAIN); "per level" talents count every level you have (also past ones) */
 const L=st.lvl,up=L-1,G=LEVEL_GAIN,K=k=>g(k)>0,acc=Math.round((5+g('acc')+G.acc*up+g('accL')*L)*(1+g('accP'))),dmax=Math.max(1,Math.round((3+g('dmg')+sh+G.dmg*up+g('dmgL')*L)*(1+g('dmgP')))),precFix=K('wreck')?KS.wreck.prec:null;
 const S=withX<StatsExtras>()({T,maxHp:Math.round((20+g('hp')+G.hp*up+g('hpL')*L)*(1+g('hpP'))),dmax,precFix,acc,eva:Math.round((4+g('eva')+G.eva*up+g('evaL')*L)*(1+g('evaP'))),def:Math.round((g('def')+g('defL')*L)*(1+g('defP'))),int:Math.max(MIN_INT,2.6-g('spd'))/(K('sugar')?KS.sugar.spd:1),crit:Math.min(1,g('crit')*(K('hs')?KS.hs.crit:1)),critF:K('hs')?KS.hs.crit:1,critMul:CB.critMul*(K('hs')?KS.hs.mul:1),regen:.1+g('regen'),coin:g('coin'),loot:1+g('loot'),stk:g('stk'),
  pierce:g('pierce'),apen:Math.min(AP_MAX,g('apen')+(K('wreck')?KS.wreck.apen:0)),untouch:K('untouch'),critdmg:g('critdmg'),dodgeheal:g('dodgeheal'),killhealP:g('killhealP'),thorns:g('thorns'),thornsArm:g('thornsArm'),ls:Math.min(CAP.ls,g('ls')),counter:Math.min(CAP.counter,g('counter')),retal:Math.min(RETAL_MAX,g('retal')),scratch:Math.min(1,g('scratch')),scrP:g('scrP'),blk:Math.min(CAP.blk,g('blk')),killheal:g('killheal'),brd:g('brd'),
  mom:g('mom'),open:g('open'),openP:g('openP'),fin:g('fin'),adr:g('adr'),adrP:g('adrP'),critX:g('critX'),combo:g('combo'),stun:Math.min(CAP2.stun,g('stun')),bleed:g('bleed'),rip:Math.min(CAP2.rip,g('rip')),twice:Math.min(CAP2.twice,g('twice')),shield:g('shield'),shieldP:g('shieldP'),
  resF:Math.min(RES_CAP,g('resF')+g('resA')),resC:Math.min(RES_CAP,g('resC')+g('resA')),resL:Math.min(RES_CAP,g('resL')+g('resA')),psn:Math.min(1,g('psn')),bleedC:Math.min(1,g('bleedC')),steal:Math.min(.2,g('steal')),xp:g('xp'),offh:g('offh'),resp:g('resp'),rare:g('rare'),meatC:g('meatC'),brgH:g('brgH'),intr:g('intr'),
  dmul:1,dAdd:K('wreck')?KS.wreck.mul-1:0,coinMul:K('wts')?KS.wts.coin:1,cut:K('wts')?KS.wts.cut:0,sugar:K('sugar')?KS.sugar.cost:0,roach:K('roach'),food:K('roach')?KS.roach.food:1});
 /* keystones that reshape whole stats (see KS) */
 if(K('haymaker')){S.int*=KS.haymaker.spd;S.dAdd+=KS.haymaker.mul-1}
 if(K('heavy')){S.eva=Math.round(S.eva*KS.heavy.eva);S.maxHp=Math.round(S.maxHp*KS.heavy.hp)}
 if(K('ghost')){S.eva=Math.round(S.eva*KS.ghost.eva);S.def=0;S.ghost=true}
 if(K('brick')){S.def=Math.round(S.def*KS.brick.def);S.int*=KS.brick.spd}
 if(K('tincan')){S.def+=Math.min(KS.tincan.max,fl(st.bag.length/KS.tincan.per));S.int*=KS.tincan.spd}
 if(K('feint'))S.maxHp=Math.round(S.maxHp*KS.feint.hp);
 if(K('steady')){S.sure=1;S.crit=0}
 if(K('blood')){S.regen=0;S.blood=KS.blood.heal}
 if(K('unbreak'))S.critRes=KS.unbreak.crit; /* 0.129 (Ari): Unbreakable no longer caps a hit at 30% of Max HP; crits against you deal 30% less, food heals 15% less */
 if(K('pick'))S.coinMul*=KS.pick.coin;
 if(K('glass')){S.dAdd+=KS.glass.dmg-1;S.maxHp=Math.round(S.maxHp*KS.glass.hp)}
 if(K('flow')){S.int*=KS.flow.spd;S.dAdd+=KS.flow.dmg-1}
 if(K('fivef')){S.coinMul*=KS.fivef.coin;S.loot+=KS.fivef.loot;S.eva=Math.round(S.eva*KS.fivef.eva)}
 if(K('fridge')){S.maxHp=Math.round(S.maxHp*KS.fridge.hp);S.def=Math.round(S.def*KS.fridge.hp);S.int*=KS.fridge.spd}
 if(K('last')){S.last=1;S.food*=KS.last.food}
 if(K('razor'))S.def=Math.round(S.def*KS.razor.def); /* Razor Wire: -25% Armour (also lowers its thorns) */
 if(g('defHp'))S.maxHp+=Math.round(S.def*g('defHp')); /* 0.117: Armour as Max HP */
 /* class keystones: whole-stat multipliers (MULT_EFF) */
 if(g('legP'))S.dAdd+=g('legP')*Object.values(st.eq).filter((x:any)=>x&&x.u).length;S.dmul=Math.max(.1,1+S.dAdd+g('md')); /* 0.130 (Ari): damage keystones (web and class tree) add up instead of multiplying */S.lowF=K('haymaker')||g('lowf')>0; /* 0.130 (Ari): Haymaker and Swing for the Fences: wild swings, your lowest hit chance is halved */if(g('mh'))S.maxHp=Math.max(1,Math.round(S.maxHp*(1+g('mh'))));if(g('me'))S.eva=Math.round(S.eva*Math.max(.1,1+g('me')));if(g('ma'))S.acc=Math.round(S.acc*Math.max(.1,1+g('ma')));if(g('mr'))S.def=Math.round(S.def*Math.max(0,1+g('mr')));if(g('mi'))S.int*=Math.max(.5,1+g('mi'));if(g('aspd'))S.int/=Math.max(.5,1+g('aspd')); /* E0 (17.12.2026): increased attack speed divides the attack time */if(g('mc'))S.coinMul*=Math.max(.1,1+g('mc'));
 S.food*=(K('stomach')?KS.stomach.food:1)*(K('unbreak')?KS.unbreak.food:1);Object.assign(S,{stomach:K('stomach'),hoard:K('hoard'),called:K('called'),feint:K('feint'),pick:K('pick')});
 /* E2 (18.12.2026): unique-only rules (UQ_FX, UQ_K in 07-items.ts), after every other bonus and before the conversions below */
 if(K('u_bump')){S.blk=Math.min(CAP.blk,S.blk*UQ_K.bump.blk);S.int*=UQ_K.bump.spd}
 if(K('u_oneeye')){S.crit=Math.min(1,S.crit*UQ_K.oneeye.crit);S.acc=Math.round(S.acc*UQ_K.oneeye.acc)}
 if(K('u_eva2def')){S.def+=Math.round(S.eva*UQ_K.eva2def);S.blk=0}
 if(K('u_rota')){const a=S.acc;S.acc=S.eva;S.eva=a}
 S.evaCut=Math.min(S.eva,Math.round(S.def*ARM_EVA));S.eva-=S.evaCut; /* 23.12.2026 (Lutz): Armour is heavy, 25% of it comes off your Evasion (never below 0). Hero only, on the final values, before Evasion is turned into damage below */
 if(S.sugar)S.sugar=Math.max(1,Math.round(S.maxHp*KS.sugar.cost)); /* Sugar Rush: each attack costs a share of Max HP */
 if(!S.blood)S.regen+=S.maxHp*g('regenP'); /* % of Max HP per second (Bloodthirst: no regeneration) */
 S.regen*=1+g('regenI'); /* E0 (17.12.2026): increased life regeneration scales all of it (flat and % of Max HP) */
 S.charge=g('charge');S.armAdd=Math.round(S.def*g('armdmg'));S.dmax+=S.armAdd; /* Thick Skin: Armour becomes damage */
 S.hpdmg=g('hpdmg');if(S.hpdmg){S.hpAdd=Math.round(S.maxHp*S.hpdmg);S.dmax+=S.hpAdd}
 {const e=g('evaDmg'),a=g('accDmg'),dd=g('defDmg');S.convAdd=Math.round(S.eva*e+S.acc*a+S.def*dd);if(S.convAdd)S.dmax+=S.convAdd} /* 0.117 (Ari): a share of Evasion / Accuracy added to your highest hit */ /* Heavyweight: a share of Max HP added to your highest hit (your lowest hit follows from precision) */
 Object.assign(S,{bleedFlat:S.bleed,bleedP:g('bleedP'),bleedSpd:g('bleedSpd'),bleedHp:g('bleedHp'),psnP:g('psnP'),psnSpd:g('psnSpd')});S.bleed=S.bleedC?Math.round((S.bleedFlat+S.dmax*S.dmul*.65*TET_HIT+S.maxHp*S.bleedHp)*(1+S.bleedP)*(1+S.bleedSpd)*10)/10:0; /* bleed per second from an average hit (duels, Hero tab) */ /* Rusty Nail: bleed for a share of your max damage per second */
 S.food*=1+g('feed');S.matx=g('matx');S.eslow=g('eslow');S.gearx=t.gearx||0;
 S.thornsTot=Math.round((S.thorns+Math.floor(S.def*S.thornsArm))*(1+g('thornsP')));for(const k of ['fifth','cull','warm','reroll','expose','critHeal','dodgeSpd','pace','savefood','blkHeal','overheal','wind2','fresh','skFree','dupe'])S[k]=g(k);S.dr=Math.min(.4,g('dr'));S.tough=Math.min(.5,g('tough'));S.soak=Math.min(.6,g('soak'));/* 25.12.2026: rules of the talent web, see 12a-web-jewels.ts */Object.assign(S,{trueP:g('trueP'),psnMax:g('psnMax'),rgain:g('rgain'),skp:g('skp')});for(const X of Object.values(CKS))for(const k in X.e)if(k.startsWith('k_'))S[k]=g(k)>0;S.skills=clsSkills();S.resK=clsActive()?clsRes(st.cls):[];{const G=gemSkills();S.gsk=G.sk;for(const id in G.sk){if(!S.skills.includes(id))S.skills.push(id);const r=SKILLS[id].r;if(!S.resK.includes(r))S.resK=[...S.resK,r]}} /* E6 part 2: skill gems add skills (and their resource) */if(S.k_spikes)S.thornsTot*=2;S.thornBleed=Math.min(1,g('thornBleed')); /* thorn Tetanus bleeds at least THORN_BLEED of your thorns per second */S.spent=Object.keys(st.tree).filter(k=>st.tree[k]&&k!=='S').length;S.pts=Math.min(st.lvl-1,TREE_CAP)-S.spent;S.cpts=st.cls?cPts():0;return SC=S}

/* ---------- duels without a server: a duel code is a snapshot of a hero's fighting stats; paste a friend's code to fight that hero.
   Just for fun: no food, no stakes. Codes are not protected against editing ---------- */
const DUEL_KEYS=['lowF','maxHp','dmax','precFix','acc','eva','def','int','crit','critF','critMul','critdmg','pierce','apen','untouch','dodgeheal','thornsTot','ls','counter','blk','open','openP','fin','adr','adrP','critX','combo','stun','bleed','bleedC','rip','twice','shield','shieldP','dmul','sugar','sure','called','feint','critRes','roach','regen',
 'trueP','psn','psnP','psnSpd','psnMax','bleedFlat','bleedP','bleedSpd','bleedHp','thornBleed','k_wound','k_plague','k_quick','k_full','k_iron','rgain','skp',
 'fifth','cull','warm','tough','reroll','expose','critHeal','dodgeSpd','pace','dr','soak','blkHeal','overheal','wind2','fresh','skFree']; /* 0.120: duels know the newer rules: true damage, stacking Tetanus and poison, skills; 25.12.2026: and the rules of the talent web (12a-web-jewels.ts). A code from before has none of them: 0 */
const DUEL_MAX=180,DUEL_PRE='NDUEL1-';
function duelSnap(){const S=stats(),o=withX<{dmul?:any;sk?:any;res?:any}>()({n:(st.duelName||'The Pruitts’ kid').slice(0,24),lvl:st.lvl,look:LOOK_ORDER.map(k=>st.eq[k]&&st.eq[k].id),cls:myCls()});
 for(const k of DUEL_KEYS)if(S[k]!=null&&S[k]!==false)o[k]=+S[k];
 if(S.hoard)o.dmul*=1+Math.min(KS.hoard.max,st.coins*KS.hoard.per);o.sk=(S.skills||[]).filter(id=>!(st.skOff&&st.skOff[id]));o.res=S.resK||[];return o}
const duelCode=()=>DUEL_PRE+btoa(unescape(encodeURIComponent(JSON.stringify(duelSnap()))));
function duelRead(t){t=String(t).trim();if(!t.startsWith(DUEL_PRE))throw 0;const o=JSON.parse(decodeURIComponent(escape(atob(t.slice(DUEL_PRE.length)))));
 const F=withX<{sk?:any;res?:any;precFix?:any;maxHp?:any;dmax?:any;int?:any;critMul?:any;dmul?:any}>()({n:String(o.n||'Someone').slice(0,24),lvl:Math.max(1,fl(+o.lvl||1)),look:Array.isArray(o.look)?o.look.slice(0,LOOK_ORDER.length):[],cls:o.cls!=null&&CLASSES[String(o.cls)]!==undefined?String(o.cls):null});
 for(const k of DUEL_KEYS){const v=+o[k];F[k]=Number.isFinite(v)?v:0}
 F.sk=Array.isArray(o.sk)?o.sk.filter(id=>SKILLS[id]).slice(0,3):[];F.res=Array.isArray(o.res)?o.res.filter(r=>RES[r]).slice(0,2):[];
 if(o.precFix==null)F.precFix=null;F.maxHp=Math.max(1,F.maxHp);F.dmax=Math.max(1,F.dmax);F.int=Math.max(.3,F.int);F.critMul=Math.max(1,F.critMul);F.dmul=F.dmul||1;return F}
/* the same combat rules as against monsters, between two hero snapshots (side 0 = you). duelInit sets up a fight, duelStep plays it on in time */
function duelInit(A,B){const mk=S=>({S,hp:S.maxHp,sh:fightShield(S),t:0,cb:0,fh:0,rip:0,bls:[],pst:[],bfs:({} as Dict),res:Object.fromEntries((S.res||[]).map(r=>[r,S.k_full?RES_MAX:0])),gcd:0,last:{},calls:0,roach:!!S.roach,n5:0,exN:0,ds:0,skd:0,skT:0,w2:false});return{A,B,F:[mk(A),mk(B)],time:0,acc:0,log:[],line:['',''],speed:1,done:false}}
function duelStep(D,dt){const F=D.F,A=D.A,B=D.B,who=i=>i?B.n:'You',say=m=>{D.log.push(`${D.time.toFixed(1)}s · ${m}`);if(D.log.length>60)D.log.shift()};
 const BS=f=>{let S=f.S;for(const b of Object.values(f.bfs))if(b.t>0)S=buffS(S,b);return S},gain=(f,r,v)=>{if(f.S.res&&f.S.res.includes(r))f.res[r]=Math.min(RES_MAX,(f.res[r]||0)+v*(1+(f.S.rgain||0)))};
 const dBleed=(f,base,S)=>{const spd=1+(S.bleedSpd||0),slow=S.k_wound?2:1,dd=((base||0)*TET_HIT+(S.bleedFlat||0)+S.maxHp*(S.bleedHp||0))*(1+(S.bleedP||0))*spd/slow,max=S.k_wound?WOUND_STACK:1;if(f.bls.length>=max){f.bls.sort((x,y)=>x.t-y.t);f.bls.shift()}f.bls.push({t:BLEED_T*slow/spd,d:dd})};
 const dPsn=(f,base,S,X)=>{const spd=1+(S.psnSpd||0),dd=((base||0)*POISON.hit+X.maxHp*POISON.pct)*(1+(S.psnP||0))*spd,max=POISON.max+(S.psnMax||0)+(S.k_plague?3:0);if(f.pst.length>=max){f.pst.sort((x,y)=>x.t-y.t);f.pst.shift()}f.pst.push({t:POISON.t/spd,d:dd})};
 const wind=i=>{const f=F[i],S=f.S;if(S.wind2&&!f.w2&&f.hp>0&&f.hp<S.maxHp*WX.windAt){f.w2=true;f.hp=Math.min(S.maxHp,f.hp+S.maxHp*S.wind2);say(`${who(i)}: second wind`)}}; /* as secondWind() against monsters */
 function strike(i,mode?){const a=F[i],d=F[1-i],S=BS(a),X=BS(d);if(a.hp<=0||d.hp<=0)return;const call=S.called&&!mode&&(++a.calls)%KS.called.every===0,pre=mode?mode+' ':'',ch=hitCh(S.acc,X.eva,CB.hitBase*(X.untouch?KS.untouch.base:1)*(S.lowF?LOW_FLOOR:1));
  if(call||S.sure||R()<ch||(S.reroll&&R()<S.reroll&&R()<ch)){const cr=call||a.rip||R()<S.crit+accCrit(S,X.eva);a.rip=0;
   const dmin=Math.max(1,Math.round(S.dmax*Math.min(S.precFix??1,precVs(S.acc,X.eva))));let base=dmin+fl(R()*(S.dmax-dmin+1));
   if(!a.fh){if(S.open)base+=S.open;if(S.openP)base=Math.round(base*(1+S.openP))}a.fh=1;if(S.combo)base+=Math.round(S.combo*Math.min(COMBO_MAX,a.cb));if(S.adr)base+=S.adr*fl((1-a.hp/S.maxHp)*10);if(S.adrP)base=Math.round(base*(1+S.adrP*fl((1-a.hp/S.maxHp)*100)));if(S.fin&&d.hp<X.maxHp*FIN_AT)base=Math.round(base*(1+S.fin));
   const hd=(1+fightStep({ft:D.time},S.warm))*(S.fresh&&a.hp>S.maxHp*WX.freshAt?1+S.fresh:1)*(1+(S.expose||0)*a.exN)*(S.fifth&&++a.n5%WX.nth===0?1+S.fifth:1);if(cr&&S.expose)a.exN=Math.min(WX.max,a.exN+1);if(cr&&S.critHeal)a.hp=Math.min(S.maxHp,a.hp+S.maxHp*S.critHeal/100);
   let raw=Math.round((cr?Math.round(base*critMulVs(S,X.eva))+(S.critdmg||0):base)*S.dmul*hd*(S.called&&!call?KS.called.mul:1));if(cr&&X.critRes)raw=Math.round(raw*(1-X.critRes));if(X.untouch)raw=Math.round(raw*KS.untouch.dmg);raw=Math.round(raw*(1-(X.dr||0))*(X.tough&&d.hp<X.maxHp*.5?1-X.tough:1));const bl=X.blk&&R()<X.blk;if(bl)raw=fl(raw*BLOCK_CUT);if(bl&&X.blkHeal)d.hp=Math.min(X.maxHp,d.hp+X.maxHp*X.blkHeal/100);
   let dm=dmgTaken(raw,Math.max(0,Math.round(X.def*(1-(S.apen||0)))-(S.pierce||0)))+ /* 0.130: Armour in percent in duels too */Math.round(raw*((S.trueP||0)+accTrue(S,X.eva)));const ab=Math.min(d.sh,dm);d.sh-=ab;dm=Math.round(dm-ab);
   const sk=X.soak?Math.round(dm*X.soak):0;if(sk){d.skd+=sk;d.skT=WX.soakT}d.hp-=dm-sk;if(S.cull&&d.hp<X.maxHp*S.cull*.5)d.hp=0; /* a hero counts like a boss here: half the limit */wind(1-i);a.cb++;if(S.ls&&dm)a.hp=Math.min(S.maxHp,a.hp+dm*S.ls);if(S.bleedC&&R()<S.bleedC)dBleed(d,raw,S);if(S.psn&&R()<S.psn)dPsn(d,raw,S,X);if(S.stun&&R()<S.stun&&!X.k_iron){d.t-=X.int*STUN_DELAY;D.line[1-i]='Stunned!'}gain(a,'nerve',RES_GAIN.hit);gain(a,'rage',RES_GAIN.rageHit);gain(d,'rage',RES_GAIN.struck+RES_GAIN.hurt*dm/X.maxHp+(bl?RES_GAIN.block:0));
   if(X.thornsTot){a.hp-=dmgTaken(X.thornsTot,Math.max(0,Math.round(S.def*(1-(X.apen||0)))-(X.pierce||0)));if(X.thornBleed&&R()<X.thornBleed)dBleed(a,X.thornsTot*THORN_BLEED/TET_HIT,X)}
   D.line[i]=pre+(bl?'Blocked ':'')+(cr?'Critical ':'Hit ')+dm;say(`${who(i)}: ${pre}${cr?'critical ':''}${bl?'blocked ':''}hit for ${dm}`)}
  else{a.cb=0;D.line[i]=pre+'Miss';say(`${who(i)}: ${pre}miss`);gain(d,'nerve',RES_GAIN.dodge);if(X.dodgeSpd)d.ds=WX.dodgeT;if(X.dodgeheal)d.hp=Math.min(X.maxHp,d.hp+dodgeHeal(X));if(X.rip&&R()<X.rip)d.rip=1;if(X.feint&&!mode)strike(1-i,'Feint')}
  if(S.sugar&&!mode)a.hp=Math.max(1,a.hp-S.sugar);
  if(!mode&&X.counter&&R()<X.counter)strike(1-i,'Counter');
  if(!mode&&S.twice&&R()<S.twice)strike(i,'Double')}
 function cast(i){const a=F[i],d=F[1-i],S=BS(a),X=BS(d);a.gcd=Math.max(0,a.gcd-.05);if(a.gcd>0||!(S.sk&&S.sk.length))return;let best=null;
  for(const id of S.sk){const k=SKILLS[id],cost=Math.round(k.cost*(S.k_quick?.7:1));if((a.res[k.r]||0)<cost)continue;
   const ok=k.fx.some(f=>f.t==='hit'||f.t==='stun'||f.t==='dot'||(f.t==='heal'&&a.hp<S.maxHp*.7)||(f.t==='shield'&&!(a.sh>S.maxHp*(S.overheal||0)))||(f.t==='buff'&&!(a.bfs[f.k]&&a.bfs[f.k].t>1)));if(ok&&(!best||(a.last[id]||0)<(a.last[best]||0)))best=id}
  if(!best)return;const k=SKILLS[best],pw=1+(S.skp||0);if(!(S.skFree&&R()<S.skFree))a.res[k.r]-=Math.round(k.cost*(S.k_quick?.7:1));a.gcd=SKILL_GCD;a.last[best]=D.time;const out=[];
  for(const f of k.fx){if(f.t==='hit'){let tot=0;for(let j=0;j<(f.n||1);j++){let dm=Math.round(S.dmax*S.dmul*f.mul*pw*(f.crit?critMulVs(S,X.eva):1));if(!f.tru)dm=Math.max(0,dm-Math.max(0,Math.round(X.def*(1-(S.apen||0)))));const ab=Math.min(d.sh,dm);d.sh-=ab;dm-=ab;d.hp-=dm;tot+=dm}out.push(tot+' damage')}
   else if(f.t==='heal'){a.hp=Math.min(S.maxHp,a.hp+S.maxHp*f.p*pw);out.push('heals')}else if(f.t==='shield'){a.sh+=Math.round(S.maxHp*f.p*pw);out.push('shield')}
   else if(f.t==='stun'&&!X.k_iron){d.t-=X.int*f.n;out.push('stun')}else if(f.t==='buff'){a.bfs[f.k]={k:f.k,v:f.v*pw,t:f.s};out.push('buff')}
   else if(f.t==='dot'){if(f.psn)for(let j=0;j<f.psn;j++)dPsn(d,S.dmax*S.dmul,S,X);if(f.bleed)dBleed(d,S.dmax*S.dmul,S);out.push('wounds')}}
  D.line[i]=k.n;say(`${who(i)}: ${k.n} (${out.join(', ')})`)}
 const h=.05;D.acc+=dt;
 while(D.acc>=h&&!D.done){D.acc-=h;D.time+=h;
  for(let i=0;i<2;i++){const a=F[i],S=BS(a);if(a.hp<=0)continue; /* beaten this moment by the other side: no regeneration back onto your feet */for(const b of Object.values(a.bfs))b.t-=h;if(a.skT>0){const x=a.skd*Math.min(1,h/a.skT);a.skd-=x;a.skT-=h;a.hp-=x}
   if(S.overheal&&S.regen&&!a.bls.length&&a.hp>=S.maxHp&&a.sh<S.maxHp*S.overheal)a.sh=Math.min(S.maxHp*S.overheal,a.sh+S.regen*h);if(S.regen&&!a.bls.length)a.hp=Math.min(S.maxHp,a.hp+S.regen*h);
   a.bls=a.bls.filter(b=>{const t2=Math.min(h,b.t);a.hp-=b.d*t2;b.t-=t2;return b.t>0});a.pst=a.pst.filter(b=>{const t2=Math.min(h,b.t);a.hp-=b.d*t2;b.t-=t2;return b.t>0});
   if(S.res&&S.res.includes('mana'))gain(a,'mana',RES_GAIN.mana*h);wind(i);a.t+=h*(1+(a.ds>0?S.dodgeSpd:0)+fightStep({ft:D.time},S.pace));if(a.ds>0)a.ds-=h;while(a.t>=S.int&&F[0].hp>0&&F[1].hp>0){a.t-=S.int;strike(i)}if(F[0].hp>0&&F[1].hp>0)cast(i)}
  for(let i=0;i<2;i++){const a=F[i];if(a.hp<=0&&a.roach){a.roach=false;a.hp=1;say(`${who(i)} should be out cold, but gets up again`)}}
  if(D.time>=DUEL_MAX||F[0].hp<=0||F[1].hp<=0){const p=F.map(f=>Math.max(0,f.hp)/f.S.maxHp);D.done=true;D.timeout=D.time>=DUEL_MAX;
   D.win=F[1].hp<=0&&F[0].hp>0?true:F[0].hp<=0&&F[1].hp>0?false:p[0]>=p[1];st.duelRec=st.duelRec||{w:0,l:0};st.duelRec[D.win?'w':'l']++;
   ui.duel={win:D.win,n:B.n,lvl:B.lvl};say(D.win?`You win against ${B.n}!`:`${B.n} wins.`);dirty=true}}}
function duelRun(A,B){const D=duelInit(A,B);while(!D.done)duelStep(D,1);return D}
/* the duel window: built once, then live() moves the bars */
function duelOpen(opp){ui.D=duelInit(duelSnap(),opp);const A=ui.D.A,B=opp,side=(i,S,img)=>`<div class="fighter">${img}<b>${esc(i?B.n:'You')} <span class="mute">Lv ${i?B.lvl:st.lvl}</span></b><div class="bar hp"><i id="d${i}hp"></i></div><div class="nums" id="d${i}hpt"></div><div class="bar sw thin"><i id="d${i}at"></i></div><div class="hitline" id="d${i}l"></div><div class="nums">${S.maxHp} HP · ${S.int.toFixed(2)}s per attack</div></div>`;
 $('#modal').innerHTML=`<div class="modal"><div class="card stackv" style="max-width:620px"><h2>Duel</h2>
  <div class="fight">${side(0,A,heroSpr(stWood()?96:80))}<div class="vs">VS</div>${side(1,B,`<span style="display:inline-block;transform:scaleX(-1)">${heroSpr(stWood()?96:80,B.look,B.cls)}</span>`)}</div>
  <div class="row" id="dctl"><span class="mute small">Speed</span><button data-a="dspeed" data-v="1" class="on">1×</button><button data-a="dspeed" data-v="4">4×</button><button data-a="dskip">Skip to the end</button></div>
  <div id="dres"></div><div class="log" id="dlog" style="max-height:180px"></div></div></div>`;ui.dShown=false;dliveUpdate()}
function dliveUpdate(){const D=ui.D;if(!D||!$('#dlog'))return;D.F.forEach((f,i)=>{setW(`#d${i}hp`,Math.max(0,f.hp)/f.S.maxHp);setT(`#d${i}hpt`,`${Math.max(0,Math.ceil(f.hp))} / ${f.S.maxHp}${f.sh>=1?` · shield ${fl(f.sh)}`:''}`);setW(`#d${i}at`,D.done?0:f.t/f.S.int);setT(`#d${i}l`,D.line[i])});
 $('#dlog').innerHTML=D.log.slice(-8).reverse().map(x=>`<div>${esc(x)}</div>`).join('');
 if(D.done&&!ui.dShown){ui.dShown=true;$('#dctl').innerHTML='';$('#dres').innerHTML=`<div class="stackv"><b class="pix" style="font-size:20px;text-align:center;color:${D.win?'var(--xp)':'var(--hp)'}">${D.win?'You win':'You lose'} against ${esc(D.B.n)}</b>
  <div class="nums" style="text-align:center">${D.timeout?`Nobody went down in ${DUEL_MAX/60} minutes; decided on remaining HP.`:`Over after ${D.time.toFixed(1)}s.`}</div><div class="row" style="justify-content:center"><button class="go" data-a="dfight" data-v="again">Rematch</button><button data-a="dclose">Close</button></div></div>`}}
