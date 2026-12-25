// Bot runs in Node, no browser: node test/node/bot.mjs <classes: tree directions 0-5 or hybrids like 0-5, e.g. 0,0-5,3-4> <runs per class> [max hours] [out.jsonl] [first seed] [profiles]
// profiles: comma list of strong, medium, weak (default strong: the only balance yardstick since 22.12.2026, Lutz; see test/sim2.js). BOT_NAKED=1 adds the naked run (no gear).
// Every run has its own seed (seed = first seed + run number), so a run can be repeated exactly. Needs `npm run build` (test/sim.js).
import fs from 'node:fs';import path from 'node:path';import {fork} from 'node:child_process';import os from 'node:os';
import {makeContext,load,tryRoot} from './env.mjs';
const here=path.dirname(new URL(import.meta.url).pathname);
if(process.argv[2]==='--one'){ // child: one run
  const [cls,seed,maxH,prof]=[process.argv[3],+process.argv[4],+process.argv[5],process.argv[6]];
  const C=makeContext();let sim=fs.readFileSync(path.join(here,'../sim.js'),'utf8');
  if(process.env.BOT_ENDX){const x=+process.env.BOT_ENDX,n=sim.replace(/END_BOSS_X=[\d.]+/,'END_BOSS_X='+x);if(!(x>0)||!/END_BOSS_X=/.test(sim))throw new Error('BOT_ENDX: need a number above 0');sim=n} /* measuring only: other factor for HP and damage of the district end bosses (game value: END_BOSS_X in 06-areas.ts) */
  for(const kv of (process.env.BOT_LVX||'').split(',').filter(Boolean)){const [k,x]=kv.split(':'),re=new RegExp(`(BOSS_LVX={[^}]*?\\b${k}:)[\\d.]+`);if(!/^\w+$/.test(k)||!(+x>0)||!re.test(sim))throw new Error(`BOT_LVX: "${kv}" is no known boss with a number above 0`);sim=sim.replace(re,`$1${+x}`)} /* measuring only: other BOSS_LVX per boss, e.g. BOT_LVX=eileen:1.4,gaz:1.3 (game values: 06-areas.ts) */
  for(const kv of (process.env.BOT_BX||'').split(',').filter(Boolean)){const [k,x]=kv.split(':'),re=new RegExp(`(BOSS_HARD\\s*={[^}]*?\\b${k}:)[\\d.]+`);if(!/^\w+$/.test(k)||!(+x>0)||!re.test(sim))throw new Error(`BOT_BX: "${kv}" is no known boss or role with a number above 0`);sim=sim.replace(re,`$1${+x}`)} /* measuring only: other BOSS_HARD (HP and damage), e.g. BOT_BX=eileen:1.2,mini1:1.1 (game values: 06-areas.ts) */
  sim=tryRoot(sim); /* CLS_ROOT: other class start bonuses, measuring only */
  load(C,sim,'sim.js');C.__ew.seedRng(seed);
  load(C,fs.readFileSync(path.join(here,'../sim2.js'),'utf8'),'sim2.js');
  const t0=Date.now();C.BOT2.reset(cls,prof);if(process.env.BOT_NOEND)C.BOT2.B.noEnd=true;if(process.env.BOT_NOGADGET)C.BOT2.B.noGadget=true;if(process.env.BOT_NOKIT)C.BOT2.B.noKit=true;if(process.env.BOT_KITFIRST)C.BOT2.B.kitFirst=true; /* step 4: the old order, faction kit before gear */if(process.env.BOT_NOJEWEL)C.BOT2.B.noJewel=true;if(process.env.BOT_NOJC)C.BOT2.B.noJc=true;if(process.env.BOT_NOTRAY)C.BOT2.B.noTray=true; /* 21.12.2026: no scrap tray for the jewelcraft farmer */if(process.env.BOT_NOTOOL)C.BOT2.B.noTool=true;if(process.env.BOT_NOFLAT)C.BOT2.B.noFlat=true;if(process.env.BOT_TEN3)C.BOT2.B.ten3=process.env.BOT_TEN3;if(process.env.BOT_TEN)C.BOT2.B.ten12=process.env.BOT_TEN.split(','); /* N8 end: shops for units 1-2 (default TEN_PICK) */ /* N8 follow-up: shop for unit 3 (default copy, none = empty) */if(process.env.BOT_KFBOSS)C.BOT2.B.kfBoss=true;if(process.env.BOT_SHOPFIRST)C.BOT2.B.shopFirst=true;if(process.env.BOT_SETW)C.BOT2.B.setWhole=true; /* step 4 part 6: old order (shop levels before gear); strong tries sets as a whole */if(process.env.BOT_NOUP)C.BOT2.B.noUp=true;if(process.env.BOT_NOGEMS)C.BOT2.B.noGems=true;if(process.env.BOT_NOTG)C.BOT2.B.noTg=true; /* step 4 part 5: no gear upgrades, no gems in sockets, no trade grounds */if(process.env.BOT_NOREROLL)C.BOT2.B.noReroll=true;if(process.env.BOT_FOODALL)C.BOT2.B.foodAll=true; /* N3 part 2: the old food buying (5 meals whenever 200 coins are there) */if(process.env.BOT_REGION){C.BOT2.B.region=process.env.BOT_REGION;C.BOT2.B.regA={};C.BOT2.B.noEnd=true;C.BOT2.B.fac=process.env.BOT_FAC||''} /* R1: after Big Gaz take this bus line and keep playing until maxH (V3) */ /* story choices: street (default) or birzer */ /* keep playing after Big Gaz until the time limit (pace curves) */
  if(process.env.BOT_SOFTPEN){C.__ew.XP_PEN.per=.01;C.__ew.XP_PEN.min=.4} /* old bot only: softer XP penalty; since 13.12.2026 the profiles use the real one */
  if(process.env.BOT_MAXSHIFT){C.BOT2.B.maxShift=+process.env.BOT_MAXSHIFT;C.__ew.st.prestige=Math.max(0,C.BOT2.B.maxShift-1)} /* default 1 = Day and Night shift (first run) */
  if(process.env.BOT_PROF)C.BOT2.B.profForce=process.env.BOT_PROF;if(process.env.BOT_FARM){C.BOT2.B.farm=process.env.BOT_FARM;C.BOT2.B.profForce=process.env.BOT_FARM;C.BOT2.B.farmSess=Math.round(3600*(+process.env.BOT_FARMSHARE||1/3))} /* N4: trade farmer (main trade to 100, the others to 50) */if(process.env.BOT_NOPROF)C.BOT2.B.noProf=true;if(process.env.BOT_NOSCAV)C.BOT2.B.noScav=true;if(process.env.BOT_NOFISH)C.BOT2.B.noFish=true;if(process.env.BOT_NOORDER)C.BOT2.B.noOrder=true; /* P7: the bot fishes for shop orders */ /* P1 */if(process.env.BOT_NOSTREE)C.BOT2.B.noSTree=true; /* P1 part 3 */ /* P7a part 2: no garden and cooking */ /* P8: force the main trade (fish, cook, gard) */
  if(process.env.BOT_NAKED){C.BOT2.B.naked=true;const st=C.__ew.st;for(const k in st.eq)st.eq[k]=null;C.__ew.resetSC()} /* naked run (no gear at all) */
  if(process.env.BOT_SAVES){C.BOT2.B.saveAt=[180,215,290,360,395];C.BOT2.B.saveOut=[]} /* BOT_SAVES=<folder>: keep the save at these levels, for strength.mjs */
  let h=0;while(h<maxH){const B=C.BOT2.run(3600*5,.5);h+=5;if(B.end||(process.env.BOT_ENDSTOP&&B.first[process.env.BOT_ENDSTOP==='mini2'?'Miniboss 2':'End boss']))break} /* BOT_ENDSTOP=1: a district run ends once its end boss is beaten (measured every 5 h); BOT_ENDSTOP=mini2: already after the second miniboss */
  if(process.env.BOT_SAVES){fs.mkdirSync(process.env.BOT_SAVES,{recursive:true});for(const [at,lvl,j] of C.BOT2.B.saveOut)fs.writeFileSync(path.join(process.env.BOT_SAVES,`${cls}.${seed}.${at}.json`),j)}
  const s=C.BOT2.summary();s.seed=seed;s.naked=!!process.env.BOT_NAKED;s.real_s=Math.round((Date.now()-t0)/1000);process.send(s);process.exit(0);
}
const classes=(process.argv[2]||'0').split(',');
for(const c of classes)if(!/^[0-5](-[0-5])?$/.test(c)){console.error(`unknown class "${c}": use a direction 0-5 or a hybrid like 0-3 (21 classes: 0..5 and a-b with a<b)`);process.exit(2)}
const runs=+(process.argv[3]||3),maxH=+(process.argv[4]||400),out=process.argv[5],seed0=+(process.argv[6]||1);
const profs=(process.argv[7]||(process.env.BOT_NAKED?'medium':'strong')).split(',');
const jobs=[];for(const p of profs)for(const c of classes)for(let i=0;i<runs;i++)jobs.push([c,seed0+i,p]);
const par=Math.max(1,os.cpus().length),res=[];let next=0;
await new Promise(done=>{let active=0;const go=()=>{if(next>=jobs.length&&!active)return done();while(active<par&&next<jobs.length){const [c,s,p]=jobs[next++];active++;
  const ch=fork(new URL(import.meta.url).pathname,['--one',c,String(s),String(maxH),p]);ch.on('message',r=>{res.push(r);if(out)fs.appendFileSync(out,JSON.stringify(r)+'\n');
    const f=r.first||{};process.stdout.write(`${p.padEnd(6)} ${c} seed ${s}: L${r.lvl} ${r.h}h  Eileen ${f['Chair Eileen']?.lvl??'-'}  Gaz ${f['Big Gaz']?.lvl??'-'}  (${r.real_s}s)\n`)});
  ch.on('exit',()=>{active--;go()})}};go()});
// summary per profile: per boss the median level over the boss level, the median farm hours (first try to win) and how many runs won
const med=a=>{a=a.filter(x=>x!=null).sort((x,y)=>x-y);return a.length?a[a.length>>1]:null};
const BOSS=['Big Red','Saint Pidge','Chair Eileen','Big Gaz'];
const pc=x=>x==null?'-':(x>=0?'+':'')+Math.round(x*100)+'%';
console.log('\nper boss: median level over boss level / median farm hours / runs won  (target: strong +0-5%)');
console.log('profile  class      '+BOSS.map(b=>b.padEnd(20)).join(''));
for(const p of profs)for(const c of [...classes,'all']){const R=res.filter(r=>r.prof===p&&(c==='all'||r.cls===c));if(!R.length)continue;
  const col=n=>{const w=R.map(r=>r.first?.[n]).filter(x=>x);return `${pc(med(w.map(x=>x.over)))} / ${med(w.map(x=>x.farmH))??'-'}h / ${w.length}/${R.length}`};
  console.log(`${p.padEnd(8)} ${c.padEnd(10)} `+BOSS.map(b=>col(b).padEnd(20)).join(''))}
