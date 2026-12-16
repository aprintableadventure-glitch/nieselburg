// Markdown summary of a bot result file, for the CI job summary (ROADMAP T1).
// node test/node/ci-summary.mjs <results.jsonl> [expected runs]
// Exits 1 if the file is missing, a line is broken or fewer runs than expected arrived (a bot run crashed).
import fs from 'node:fs';
const [file,expect]=[process.argv[2],+(process.argv[3]||0)];
const fail=msg=>{console.log(`**Bot run failed:** ${msg}`);process.exit(1)};
if(!file||!fs.existsSync(file))fail(`no result file ${file??''}`);
let R;try{R=fs.readFileSync(file,'utf8').split('\n').filter(l=>l.trim()).map(l=>JSON.parse(l))}catch(e){fail(`broken result line (${e.message})`)}
if(R.length<expect)fail(`only ${R.length} of ${expect} runs finished`);
const BOSS=['Big Red','Saint Pidge','Chair Eileen','Big Gaz'];
const med=a=>{a=a.filter(x=>x!=null).sort((x,y)=>x-y);return a.length?a[a.length>>1]:null};
const pc=x=>x==null?'-':(x>=0?'+':'')+Math.round(x*100)+'%';
const cell=f=>f?`L${f.lvl} (${pc(f.over)}, ${f.tries} tries)`:'-';
const out=[];
out.push(`### Bot run: ${R.length} runs`,'');
out.push('Win level per boss (over boss level, tries). Same seeds every time, so a change here comes from the code.','');
out.push('| profile | class | seed | end | hours | '+BOSS.join(' | ')+' |');
out.push('|---|---|---|---|---|'+BOSS.map(()=>'---').join('|')+'|');
R.sort((a,b)=>a.prof.localeCompare(b.prof)||(+a.cls)-(+b.cls)||a.seed-b.seed);
for(const r of R)out.push(`| ${r.prof} | ${r.cls} | ${r.seed} | L${r.lvl} | ${r.h} | `+BOSS.map(b=>cell(r.first?.[b])).join(' | ')+' |');
out.push('','Median per profile (over boss level / runs won):','');
out.push('| profile | '+BOSS.join(' | ')+' |');
out.push('|---|'+BOSS.map(()=>'---').join('|')+'|');
for(const p of [...new Set(R.map(r=>r.prof))]){const P=R.filter(r=>r.prof===p);
  out.push(`| ${p} | `+BOSS.map(b=>{const w=P.map(r=>r.first?.[b]).filter(x=>x);return `${pc(med(w.map(x=>x.over)))} / ${w.length}/${P.length}`}).join(' | ')+' |')}
console.log(out.join('\n'));
