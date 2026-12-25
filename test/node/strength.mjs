// How strong is a hero against a boss, on one scale for all classes (B2, class balance).
//   BOT_SAVES=/tmp/saves BOT_REGION=hafenost BOT_FAC=union node test/node/bot.mjs 0,1 1 300 out.jsonl 2     keeps the saves at levels 180, 215, 290, 360 and 395
//   node test/node/strength.mjs /tmp/saves [fights per step, default 24] [only: class.seed.level prefix]    -> one JSON line per save
// For every save the boss of that stage (Eileen, Gaz, Miniboss 1, Miniboss 2, end boss) is fought again and again while its HP and damage
// are scaled together. x = the factor at which the hero wins half of the fights: 1 = the boss as it is, 1.2 = could beat a boss 20% stronger.
// Unlike the level of the first win this has no floor (the bot never tries a boss before 90% of its level), so strong classes show up too.
// CLS_ROOT (see env.mjs) tries other class bonuses on the same saves; talents and gear stay, so the bot run has the last word.
import fs from 'node:fs';import path from 'node:path';
import {makeContext,load,tryRoot} from './env.mjs';
const here=path.dirname(new URL(import.meta.url).pathname),dir=process.argv[2],N=+(process.argv[3]||24),only=process.argv[4]||'';
if(!dir){console.error('usage: node test/node/strength.mjs <folder with saves> [fights per step] [class.seed.level]');process.exit(2)}
const C=makeContext();let sim=tryRoot(fs.readFileSync(path.join(here,'../sim.js'),'utf8'));
if(!sim.includes('DEV_OPEN=false'))throw new Error('strength: DEV_OPEN not found');
sim=sim.replace('DEV_OPEN=false','DEV_OPEN=true'); /* every boss can be challenged */
load(C,sim,'sim.js');const E=C.__ew;
const STAGE={180:()=>'roof',215:()=>'busstop',290:st=>E.AREAS.find(A=>A.reg===st.region&&A.fac&&A.boss&&(!st.fac||A.fac!==st.fac)).id,
  360:st=>vs(st,false),395:st=>vs(st,true)};
const vs=(st,end)=>{const R=E.REGIONS[st.region].boss||[],A=E.AREAS.find(A=>A.reg===st.region&&A.vs&&A.boss&&R.includes(A.id)===end&&A.vs!==st.fac);return A&&A.id};
function fight(json,aid,x,alt){E.loadSave(JSON.parse(json));const st=E.st,A=E.AR[aid],m=E.MON[A.boss],hp=m.hp,dm=m.dm;delete st.flags['boss_'+aid];st.bossCD=0;st.autoBoss=null;
  m.hp=Math.round(hp*x);m.dm=dm.map(v=>v*x);E.setSim(true);
  try{E.act('stop');E.act('mbuy','energy:3');E.act('pocket','energy');if(alt)E.act('loadout',1);st.hp=E.stats().maxHp;E.act('boss',aid);if(!(st.act&&st.act.boss))throw new Error('boss did not start: '+aid);
    let t=0;while(st.act&&st.act.boss&&t<260){E.tick(.25);t+=.25}return{win:!!st.flags['boss_'+aid],t}}
  finally{m.hp=hp;m.dm=dm;E.setSim(false)}}
/* at least half of the fights won? stops as soon as the answer is certain */
const wins=(j,a,x,alt)=>{let w=0,l=0;const h=Math.ceil(N/2);while(w<h&&l<=N-h){if(fight(j,a,x,alt).win)w++;else l++}return w>=h};
function half(j,a,alt){let lo=Math.log(.15),hi=Math.log(15);for(let i=0;i<8;i++){const mid=(lo+hi)/2;if(wins(j,a,Math.exp(mid),alt))lo=mid;else hi=mid}return Math.exp((lo+hi)/2)}
const files=fs.readdirSync(dir).filter(f=>f.endsWith('.json')&&f.startsWith(only)).sort();
for(const f of files){const [cls,seed,at]=f.split('.'),j=fs.readFileSync(path.join(dir,f),'utf8');E.seedRng(7);E.loadSave(JSON.parse(j));const aid=STAGE[at](E.st);if(!aid)continue;
  const n0=half(j,aid,0),n1=half(j,aid,1),x=Math.max(n0,n1);E.loadSave(JSON.parse(j));if(n1>n0)E.act('loadout',1);const S=E.stats();
  console.log(JSON.stringify({cls,seed:+seed,at:+at,lvl:E.st.lvl,boss:E.AR[aid].boss,x:+x.toFixed(3),x0:+n0.toFixed(3),x1:+n1.toFixed(3),hp:S.maxHp,dmax:Math.round(S.dmax*S.dmul),acc:Math.round(S.acc),eva:Math.round(S.eva),def:Math.round(S.def),int:+S.int.toFixed(2)}))}
