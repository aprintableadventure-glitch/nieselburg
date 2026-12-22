// Feature report (ROADMAP section 0, step 4 part 5): how much the bot uses the district features, and what each one is worth.
//   node test/node/feature-report.mjs <results.jsonl> [base run tag, default after]
// First table: use of the features in the base runs, per class (time after the bus, sockets, sets, upgrades, faction kit, shop on unit 3, coins).
// Second table: every other run tag in the file against the base runs with the same class, seed, district and side. Prints Markdown.
import fs from 'node:fs';

const [file,base='after']=process.argv.slice(2);if(!file){console.error('usage: node test/node/feature-report.mjs <results.jsonl> [base run tag]');process.exit(2)}
const R=fs.readFileSync(file,'utf8').split('\n').filter(l=>l.trim()).map(l=>JSON.parse(l)).filter(r=>r.region&&r.region.at);
const med=a=>{a=a.filter(x=>x!=null).sort((x,y)=>x-y);if(!a.length)return null;const m=a.length>>1;return a.length%2?a[m]:(a[m-1]+a[m])/2};
const n1=x=>x==null?'-':String(Math.round(x*10)/10),pc=x=>x==null?'-':Math.round(x*100)+'%',uniq=a=>[...new Set(a)];
const side=r=>r.first['Miniboss 1']?.fac||'(none)',key=r=>[r.cls,r.seed,r.region.pick,side(r)].join('|');
const B=R.filter(r=>r.run===base);if(!B.length){console.error(`no district runs tagged "${base}"`);process.exit(2)}
const sum=o=>Object.values(o).reduce((a,b)=>a+b,0);
// share of the fighting time after the bus; k = dist0, dist1, trade0, ... (district areas, trade grounds, older areas; 0 day, 1 night)
const tm=(r,f)=>{const T=r.region.tm;return T?sum(Object.fromEntries(Object.entries(T).filter(([k])=>f(k))))/Math.max(.1,sum(T)):null};
const gear=(r,f)=>r.build.gear.filter(f).length;
const best=r=>{const n={};for(const g of r.build.gear)if(g.set)n[g.set]=(n[g.set]||0)+1;return Math.max(0,...Object.values(n))};
const spent=(r,k)=>-(r.cl[k]||0)/Math.max(1,-sum(Object.fromEntries(Object.entries(r.cl).filter(([,v])=>v<0))));
const USE=[['district areas',r=>tm(r,k=>k.startsWith('dist')),pc],['trade grounds',r=>tm(r,k=>k.startsWith('trade')),pc],['night shift',r=>tm(r,k=>k.endsWith('1')),pc],
  ['items with sockets',r=>gear(r,g=>g.so>0),n1],['gems worn',r=>r.gems?.worn??0,n1],['largest set worn',best,n1],['upgrades bought / on worn gear',r=>r.up?.n??0,n1,r=>r.build.gear.reduce((a,g)=>a+(g.up||0),0)],
  ['faction kit',r=>r.fkit??0,n1],['shop 3 level',r=>r.ten3?.lv??0,n1],...['shops','reroll','gems','upgrade','faction','death'].map(k=>['coins: '+k,r=>spent(r,k),pc])];
const C=uniq(B.map(r=>r.cls)).sort();
console.log(`${B.length} runs, median values, at the end boss\n\n| use | ${C.map(c=>'class '+c).join(' | ')} | all |\n|${'---|'.repeat(C.length+2)}`);
for(const [n,f,p,g] of USE){const cell=Q=>p(med(Q.map(f)))+(g?' / '+p(med(Q.map(g))):'');console.log(`| ${n} | ${C.map(c=>cell(B.filter(r=>r.cls===c))).join(' | ')} | ${cell(B)} |`)}
const V=uniq(R.map(r=>r.run)).filter(t=>t!==base);if(!V.length)process.exit(0);
const BOSS=['Miniboss 1','Miniboss 2','End boss'];
const cells=Q=>BOSS.map(b=>{const w=Q.map(r=>r.first[b]).filter(Boolean);return `${w.length}/${Q.length}, L${n1(med(w.map(x=>x.lvl)))}, ${n1(med(w.map(x=>x.tries)))} tries`}).join(' | ')+` | ${n1(med(Q.map(r=>r.first['End boss']?r.first['End boss'].h-r.region.at.h:null)))} h`;
console.log(`\n| run | ${BOSS.join(' | ')} | bus to end boss |\n|${'---|'.repeat(BOSS.length+2)}`);
for(const v of V){const Q=R.filter(r=>r.run===v),K=new Set(Q.map(key)),P=B.filter(r=>K.has(key(r))),PK=new Set(P.map(key)),q=Q.filter(r=>PK.has(key(r)));if(!q.length)continue;
  console.log(`| ${base} (same ${P.length} runs) | ${cells(P)} |\n| **${v}** | ${cells(q)} |`)}
