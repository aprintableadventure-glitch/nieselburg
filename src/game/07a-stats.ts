/* ---------- E0 (17.12.2026): one list of every value that talents, class trees, gear, sets, food and choices can give ----------
   Items and the talent web speak the same language: every effect key used anywhere in the data tables has a row here.
   The texts stay in EFF (07-items.ts, plus the class keys added in 13-classes.ts); this table says what kind of value a key is
   and which group it belongs to, so the wiki, tooltips and later the affixes (E1) can sort and explain them.
   Kinds, in the order they are applied (see stats() in 16-jobs-duels.ts):
     flat  "+"         added to the base value (e.g. +3 Damage)
     lv    "per level" a flat value times your level
     inc   "increased" all of a stat's increases add up, then multiply the flat total once (+10% and +10% = +20%)
     more  "more"      a separate multiplier on top of the increased total; more values of one stat add up with each other (damage keystones too)
     pct   "% of"      a share of another value (Lifesteal, % of Max HP regenerated, Armour as damage ...)
     chance            a chance for something to happen on a hit, dodge or kill
     rule              a special rule or conversion (e.g. Armour as damage, Momentum)
     ks                a keystone: a big upside with a drawback, the value is only a flag
   A test (test/node/unit.test.mjs) fails if a key in the data has no row here or no text in EFF. */
const STAT_KIND:Dict<[string,string]>={flat:['+','Flat: added to the base value'],lv:['per level','Flat, times your level'],inc:['increased','Adds up with the other increases of the same stat, then multiplies the flat total once'],
 more:['more','A separate multiplier on top of the increased total; “more” values of the same stat add up with each other, damage keystones too'],pct:['% of','A share of another value (e.g. % of Max HP per second, % of the damage you deal)'],chance:['chance','A chance for something to happen'],rule:['special','A special rule or conversion'],ks:['keystone','A big upside with a real drawback']};
const STAT_GROUP:[string,string][]=[['attack','Attack'],['crit','Crits and hit chance'],['dot','Tetanus, poison and scratches'],['defence','Defence'],['eres','Resistances'],['life','Life and healing'],['res','Nerve, Rage, Mana and skills'],
 ['gain','Coins, loot and XP'],['food','Food and pockets'],['fish','Fishing'],['ks','Keystones'],['cks','Class keystones'],['uq','Unique effects']];
/* rows: group, kind, then key:Name pairs */
const STAT_ROWS:[string,string,string][]=[
 ['attack','flat','dmg:Damage,pierce:Armour ignored,open:Opening shot,combo:Combo damage,adr:Adrenaline damage'],
 ['attack','lv','dmgL:Damage per level,accL:Accuracy per level'],
 ['attack','inc','dmgP:Damage,accP:Accuracy,aspd:Attack speed'],
 ['attack','more','openP:Opening shot,fin:Finisher damage,adrP:Adrenaline damage,charge:Dodge charge'],
 ['attack','pct','trueP:True damage,apen:Armour penetration,mom:Momentum,defDmg:Armour as hit damage,evaDmg:Evasion as hit damage,accDmg:Accuracy as hit damage,hpdmg:Max HP as hit damage'],
 ['attack','more','md:Damage,ma:Accuracy,mi:Attack time,fifth:Fifth hit,warm:Damage over time in a fight,expose:Exposed foes,fresh:Damage while healthy,legP:Damage per legend'],
 ['attack','inc','dodgeSpd:Attack speed after a dodge,pace:Attack speed over time in a fight'],
 ['attack','rule','cull:Finishing off weak foes'],
 ['crit','chance','reroll:Second try after a miss'],
 ['crit','pct','critHeal:Heal on critical hit'],
 ['attack','flat','acc:Accuracy,spd:Attack time'],
 ['attack','chance','twice:Double tap,counter:Counter,retal:Payback,stun:Stun,steal:Steal'],
 ['attack','rule','armdmg:Armour as Damage,lowf:Wild swings'],
 ['crit','flat','crit:Critical hit chance,critdmg:Critical damage'],
 ['crit','more','critX:Critical damage'],
 ['crit','chance','rip:Riposte'],
 ['dot','chance','bleedC:Tetanus,psn:Poison,scratch:Scratch,thornBleed:Thorns cause Tetanus'],
 ['dot','flat','bleed:Tetanus damage,psnMax:Poison stacks'],
 ['dot','inc','bleedP:Tetanus damage,psnP:Poison damage,scrP:Scratch damage,bleedSpd:Tetanus speed,psnSpd:Poison speed'],
 ['dot','pct','bleedHp:Tetanus from Max HP'],
 ['defence','flat','def:Armour,eva:Evasion,thorns:Thorns,shield:Shield'],
 ['defence','lv','defL:Armour per level,evaL:Evasion per level'],
 ['defence','inc','defP:Armour,evaP:Evasion,thornsP:Thorns'],
 ['defence','pct','dr:Less damage taken,tough:Less damage taken when hurt'],
 ['defence','rule','soak:Damage spread over time'],
 ['life','pct','blkHeal:Heal on block,overheal:Regeneration as shield,wind2:Second wind'],
 ['defence','pct','shieldP:Shield,thornsArm:Armour as thorns'],
 ['defence','more','mr:Armour,me:Evasion'],
 ['defence','chance','blk:Block'],
 ['defence','rule','defHp:Armour as Max HP,eslow:Slower foes'],
 ['eres','flat','resF:Fire resistance,resC:Cold resistance,resL:Lightning resistance,resA:All elemental resistances'],
 ['life','flat','hp:Max HP,regen:HP per second,killheal:Heal per kill'],
 ['life','lv','hpL:Max HP per level'],
 ['life','inc','hpP:Max HP,regenI:Life regeneration'],
 ['life','pct','regenP:Regeneration,dodgeheal:Heal on dodge,killhealP:Heal per kill,ls:Lifesteal'],
 ['life','more','mh:Max HP'],
 ['res','inc','rgain:Nerve/Rage/Mana gain,skp:Skill strength'],
 ['res','chance','skFree:Free skills'],
 ['gain','chance','dupe:Double drops'],
 ['food','chance','savefood:Food not used up'],
 ['gain','flat','coin:Coins per kill,offh:Offline time,resp:Foe respawn'],
 ['gain','inc','loot:Item drop chance,matx:Materials,xp:XP,gearx:Gear values,rare:Rare foes'],
 ['gain','pct','intr:Interest'],
 ['gain','more','mc:Coins'],
 ['food','flat','stk:Pocket space,brd:Meal pocket space,brgH:Burger healing'],
 ['food','inc','feed:Food healing,meatC:Mystery meat chance'],
 ['fish','inc','fcast:Cast speed,fxp:Fishing XP,frare:Rare bites,fslow:Slower bites,fbait:Keep bait,fdbl:Double catch,fcoin:Wishing coins,fline:Catch bar speed'],
 ['fish','more','ffish:Fish'],
 ['fish','rule','ffloat:Bigger float'],
 ['ks','ks','wreck:Wrecking Ball,hs:Headshot,sugar:Sugar Rush,wts:Working the System,razor:Razor Wire,roach:Pest-Control Survivor,haymaker:Haymaker,steady:Steady Aim,ghost:Ghost,hoard:Hoarder,brick:Brick House,stomach:Iron Stomach,called:Called Shot,feint:Feint,pick:Pickpocket,tincan:Tin-Can Armour,unbreak:Unbreakable,blood:Bloodthirst,glass:Glass Cannon,flow:Flow State,fivef:Five-Finger Discount,duct:Duct Tape Everything,fridge:Built Like a Fridge,last:Last Stand,untouch:Not Even There,heavy:Heavyweight'],
 ['uq','rule','u_bump:Bump and Turn,u_eva2def:Evasion as Armour,u_oneeye:One Good Eye,u_rota:Swapped Accuracy and Evasion'],
 ['cks','ks','k_dual:Dual Wield,k_twoh:Two-Hander,k_shieldw:Shield Wall,k_plague:Plague Rat,k_wound:Open Wound,k_iron:Iron Will,k_exec:Executioner,k_quick:Quick Thinker,k_spikes:Porcupine,k_full:Full Tank']];
const STAT:Dict<{n:string,k:string,g:string}>={};
for(const[g,k,s]of STAT_ROWS)for(const p of s.split(',')){const i=p.indexOf(':');STAT[p.slice(0,i)]={n:p.slice(i+1),k,g}}
/* keys in effect objects that are references, not values (a class-tree node names its skill) */
const STAT_REF=new Set(['skill']);
/* every effect key the data tables use, with where it comes from ('gear', 'talents', 'food', 'other'); built on first use */
let STAT_SRC:Dict<Set<string>>|null=null;
function statSources(){if(STAT_SRC)return STAT_SRC;const S:Dict<Set<string>>={};
 const walk=(o,src,d=0)=>{if(!o||typeof o!=='object'||d>8)return;const v=Object.values(o);
  if(!Array.isArray(o)&&v.length&&v.every(x=>typeof x==='number')){for(const k of Object.keys(o))if(!STAT_REF.has(k))(S[k]=S[k]||new Set()).add(src);return}
  for(const x of v)walk(x,src,d+1)};
 for(const it of Object.values(ITEMS))walk((it as any).st,'gear');for(const U of Object.values(UQ_FX))walk(U.e,'gear');for(const X of SETS)walk(X.b,'gear');for(const A of Object.values(AFFIXES))walk({[A.k]:A.a},'gear');
 for(const n of Object.values(N))walk((n as any).e,'talents');for(const[k]of[...BADGE_AF,...PC_ADD] as any[])walk({[k]:1},'talents');for(const u of Object.values(BADGE_U))walk([u.per&&u.per.e,u.alone],'talents');for(const c of CARD_NOT)walk(c[2],'talents');for(const t of Object.values(PC_TH))walk(t.e,'talents');
 for(const t of [CT_ROOT,CT_SM,CT_TR,CT_F0,CT_LV,CT_NOT,CT_SPEC,CT_NOT3,CT_SPEC3,CT_PAIR,CT_KEY,CKS,CLASS_E,HYK,HYK2,HYN2])walk(t,'talents');
 for(const f of Object.values(FOOD))walk((f as any).buff,'food');for(const f of Object.values(DISH))walk((f as any).b,'food');for(const f of Object.values(GL))walk(f.b,'food');
 for(const r of LOG_REW)walk(r.o,'other');for(const F of Object.values(FACTIONS)){walk(F.e,'other');walk(F.night,'other')}for(const T of Object.values(FTRADE))walk(T.kit.e,'other');
 return STAT_SRC=S}
