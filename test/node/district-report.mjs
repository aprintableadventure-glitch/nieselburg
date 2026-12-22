// District report (ROADMAP section 0, step 4): compares the five districts in bot runs with BOT_REGION set.
//   node test/node/district-report.mjs <results.jsonl[:run]> [hours after the bus, default 30]
// Per district and side: runs won and median level / tries for both minibosses and the end boss, and the hours from the bus to the end boss win.
// Then per district the level a fixed time after the bus (same classes and seeds everywhere) and how far it is from the median of all districts
// (target: at most 10%), and the same bosses per class. Prints Markdown (paste it into the PR).
import fs from 'node:fs';

const args=process.argv.slice(2);if(!args[0]){console.error('usage: node test/node/district-report.mjs <results.jsonl[:run]> [hours after the bus]');process.exit(2)}
const H=+(args[1]||30),TARGET=.1,BOSS=['Miniboss 1','Miniboss 2','End boss'];
const [,file,tag]=fs.existsSync(args[0])?[0,args[0],null]:/^(.*?)(?::([A-Za-z0-9_-]+))?$/.exec(args[0]);
const R=fs.readFileSync(file,'utf8').split('\n').filter(l=>l.trim()).map(l=>JSON.parse(l)).filter(r=>r.region&&r.region.at&&(!tag||r.run===tag));
if(!R.length){console.error('no district runs in '+args[0]);process.exit(2)}
const med=a=>{a=a.filter(x=>x!=null).sort((x,y)=>x-y);if(!a.length)return null;const m=a.length>>1;return a.length%2?a[m]:(a[m-1]+a[m])/2};
const n1=x=>x==null?'-':String(Math.round(x*10)/10),uniq=a=>[...new Set(a)].sort();
const side=r=>r.first['Miniboss 1']?.fac||'(none)';
const cell=(Q,b)=>{const w=Q.map(r=>r.first[b]).filter(Boolean);return `${w.length}/${Q.length}, L${n1(med(w.map(x=>x.lvl)))}, ${n1(med(w.map(x=>x.tries)))} tries`};
const toEnd=Q=>n1(med(Q.map(r=>r.first['End boss']?r.first['End boss'].h-r.region.at.h:null)));
const row=(name,Q)=>`| ${name} | ${BOSS.map(b=>cell(Q,b)).join(' | ')} | ${toEnd(Q)} h |`;
// level at a time after the bus: linear between the snapshots (one every 10 levels); null when the run ended before
const lvAt=(r,h)=>{const S=[{h:r.region.at.h,l:r.region.at.lvl},...r.snaps.filter(s=>s.h>r.region.at.h),{h:r.h,l:r.lvl}],t=r.region.at.h+h;
  for(let i=1;i<S.length;i++)if(S[i].h>=t){const a=S[i-1],b=S[i];return b.h>a.h?a.l+(b.l-a.l)*(t-a.h)/(b.h-a.h):b.l}return null};
const head=(x=[])=>{const c=[...BOSS.map((b,i)=>`${b} (${[290,360,440][i]})`),'bus to end boss',...x];return `| ${c.join(' | ')} |\n|${'---|'.repeat(c.length+1)}`};
const D=uniq(R.map(r=>r.region.pick));
console.log(`${R.length} runs, median values\n\n| district, side joined ${head()}`);
for(const d of D)for(const f of uniq(R.filter(r=>r.region.pick===d).map(side)))console.log(row(`${d}, ${f}`,R.filter(r=>r.region.pick===d&&side(r)===f)));
const LV=D.map(d=>[d,med(R.filter(r=>r.region.pick===d).map(r=>lvAt(r,H)))]),all=med(LV.map(x=>x[1]));
console.log(`\n| district ${head([`level ${H} h after the bus`,'off the median'])}`);
for(const [d,l] of LV)console.log(row(d,R.filter(r=>r.region.pick===d))+` ${n1(l)} | ${l==null?'-':(l>=all?'+':'')+((l/all-1)*100).toFixed(1)+'% '+(Math.abs(l/all-1)<=TARGET?'✓':'✗')} |`);
console.log(`\n| class ${head()}`);
for(const c of uniq(R.map(r=>r.cls)))console.log(row(c,R.filter(r=>r.cls===c)));
