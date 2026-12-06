// Bot runs in Node, no browser: node test/node/bot.mjs <classes, e.g. 0,0-5,3-4> <runs per class> [max hours] [out.jsonl] [first seed]
// Every run has its own seed (seed = first seed + run number), so a run can be repeated exactly. Needs `npm run build` (test/sim.js).
import fs from 'node:fs';import path from 'node:path';import {fork} from 'node:child_process';import os from 'node:os';
import {makeContext,load} from './env.mjs';
const here=path.dirname(new URL(import.meta.url).pathname);
if(process.argv[2]==='--one'){ // child: one run
  const [cls,seed,maxH]=[process.argv[3],+process.argv[4],+process.argv[5]];
  const C=makeContext();load(C,fs.readFileSync(path.join(here,'../sim.js'),'utf8'),'sim.js');C.__ew.seedRng(seed);
  load(C,fs.readFileSync(path.join(here,'../sim2.js'),'utf8'),'sim2.js');
  const t0=Date.now();C.BOT2.reset(cls);if(process.env.BOT_NOEND)C.BOT2.B.noEnd=true;if(process.env.BOT_SOFTPEN){C.__ew.XP_PEN.per=.01;C.__ew.XP_PEN.min=.4} /* bot only: softer XP penalty, a real player picks areas better than the bot */if(process.env.BOT_MAXSHIFT)C.BOT2.B.maxShift=+process.env.BOT_MAXSHIFT; /* e.g. 1 = day and night shift only */if(process.env.BOT_NAKED){C.BOT2.B.naked=true;const st=C.__ew.st;for(const k in st.eq)st.eq[k]=null;C.__ew.resetSC()} /* naked run (Ari) */ /* keep playing after Big Gaz until the time limit (pace curves) */let h=0;while(h<maxH){const B=C.BOT2.run(3600*5,.5);h+=5;if(B.end)break}
  const s=C.BOT2.summary();s.seed=seed;s.real_s=Math.round((Date.now()-t0)/1000);process.send(s);process.exit(0);
}
const classes=(process.argv[2]||'0').split(','),runs=+(process.argv[3]||3),maxH=+(process.argv[4]||400),out=process.argv[5],seed0=+(process.argv[6]||1);
const jobs=[];for(const c of classes)for(let i=0;i<runs;i++)jobs.push([c,seed0+i]);
const par=Math.max(1,os.cpus().length),res=[];let next=0;
await new Promise(done=>{let active=0;const go=()=>{if(next>=jobs.length&&!active)return done();while(active<par&&next<jobs.length){const [c,s]=jobs[next++];active++;
  const ch=fork(new URL(import.meta.url).pathname,['--one',c,String(s),String(maxH)]);ch.on('message',r=>{res.push(r);if(out)fs.appendFileSync(out,JSON.stringify(r)+'\n');
    const f=r.first||{};process.stdout.write(`${c} seed ${s}: L${r.lvl} ${r.h}h  Eileen ${f['Chair Eileen']?.lvl??'-'}  Gaz ${f['Big Gaz']?.lvl??'-'}  (${r.real_s}s)\n`)});
  ch.on('exit',()=>{active--;go()})}};go()});
// summary per class: median level at each boss, share of runs that got there
const med=a=>{a=a.filter(x=>x!=null).sort((x,y)=>x-y);return a.length?a[a.length>>1]:'-'};
console.log('\nclass      runs  Big Red  Pidge  Eileen  Gaz   (median level, runs that won)');
for(const c of classes){const R=res.filter(r=>r.cls===c);const col=n=>{const v=R.map(r=>r.first?.[n]?.lvl);return `${med(v)} (${v.filter(x=>x!=null).length})`};
  console.log(`${c.padEnd(10)} ${String(R.length).padEnd(5)} ${col('Big Red').padEnd(8)} ${col('Saint Pidge').padEnd(6)} ${col('Chair Eileen').padEnd(7)} ${col('Big Gaz')}`)}
