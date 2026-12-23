// Balance report (ROADMAP T2): compares two bot result files against the balance targets B1-B6 in ROADMAP.md section 2.
//   node test/node/report.mjs <before.jsonl> <after.jsonl> [--common]
//   node test/node/report.mjs <results.jsonl>                 (one file: status only, no comparison)
//   node test/node/report.mjs <file.jsonl>:before <file.jsonl>:after   (only lines whose "run" field is that tag)
// --common keeps only runs (class, profile, seed, naked) that exist in both files, so the comparison uses the same seeds.
// Prints Markdown (paste it into the PR). Targets live in TARGETS below, not in the logic.
import fs from 'node:fs';

// ---- targets (ROADMAP.md section 2) ----
const TARGETS={
  bossLv:{'Big Red':48,'Saint Pidge':88,'Chair Eileen':180,'Big Gaz':215},
  b1:{strong:[0,.05],ratio:{medium:1.2,weak:1.4},tol:.05}, // strong over boss level 0..+5%; medium/weak median win level ~1.2x/1.4x strong's
  b2:{strong:.8,medium:.6,spread:30},                       // Big Gaz win share per class, spread of strong median win levels (deferred to V5)
  b3:{classes:['3-4','3-5','0-4'],boss:'Chair Eileen',share:.8},
  b4:{boss:'Big Gaz',minOver:-.15},                          // no class wins Big Gaz more than 15% below boss level (strong median)
  b5:{l100:20,gaz:[60,120]},                                 // strong: level 100 within 20 h, Big Gaz after 60-120 h
  b6:{win:['Big Red'],lose:['Chair Eileen','Big Gaz']},      // naked run: Big Red yes, late bosses no
  b7:{boss:'Big Gaz',spend:.7,hoardH:3},                     // strong: spends >=70% of its income up to Big Gaz; balance never above ~3 h of income
};
const BOSS=Object.keys(TARGETS.bossLv);
const CITY=['Miniboss 1','Miniboss 2','End boss']; // district bosses, only in BOT_REGION runs (step 4 part 8)
const NAME={'0':'Slugger','1':'Sharpshooter','2':'Runner','3':'Scavenger','4':'Doorman','5':'Survivor','0-1':'Big Hitter','0-2':'Brawler','0-3':'Scrapper','0-4':'Bulldozer','0-5':'Prizefighter','1-2':'Skirmisher','1-3':'Bounty Hunter','1-4':'Sentry','1-5':'Watchman','2-3':'Hustler','2-4':'Bodyguard','2-5':'Courier','3-4':'Squatter','3-5':'Forager','4-5':'Juggernaut'};
const CLS=Object.keys(NAME);

// ---- input ----
const args=process.argv.slice(2),common=args.includes('--common'),files=args.filter(a=>!a.startsWith('--'));
if(!files.length||files.length>2){console.error('usage: node test/node/report.mjs <before.jsonl> [after.jsonl] [--common]');process.exit(2)}
const notes=[];
const read=spec=>{const m=/^(.*?)(?::([A-Za-z0-9_-]+))?$/.exec(spec),f=fs.existsSync(spec)?spec:m[1],tag=fs.existsSync(spec)?null:m[2];
  if(!fs.existsSync(f)){console.error(`no file ${spec}`);process.exit(2)}
  let R=fs.readFileSync(f,'utf8').split('\n').filter(l=>l.trim()).map((l,i)=>{try{return JSON.parse(l)}catch(e){console.error(`${f}:${i+1}: broken line`);process.exit(2)}});
  const tags=[...new Set(R.map(r=>r.run).filter(x=>x!=null))];
  if(tag){R=R.filter(r=>r.run===tag);if(!R.length){console.error(`${f}: no lines with run "${tag}" (tags: ${tags.join(', ')||'none'})`);process.exit(2)}}
  else if(tags.length>1)notes.push(`${f} holds several runs (${tags.join(', ')}); pick one with ${f}:<tag>.`);
  return R};
const key=r=>`${r.cls}|${r.prof}|${r.seed}|${!!r.naked}`;
let sets=files.map(read);
if(sets.length===2){
  const k=sets.map(s=>new Set(s.map(key))),both=[...k[0]].filter(x=>k[1].has(x));
  if(common){sets=sets.map(s=>s.filter(r=>k[0].has(key(r))&&k[1].has(key(r))));notes.push(`--common: ${both.length} runs with the same class, profile and seed in both files.`)}
  else if(both.length!==k[0].size||both.length!==k[1].size)notes.push(`The files do not hold the same runs (${k[0].size} / ${k[1].size}, ${both.length} shared). Use --common for a same-seed comparison.`);
}

// ---- helpers ----
const med=a=>{a=a.filter(x=>x!=null).sort((x,y)=>x-y);if(!a.length)return null;const m=a.length>>1;return a.length%2?a[m]:(a[m-1]+a[m])/2};
const pc=x=>x==null?'-':(x>=0?'+':'')+(x*100).toFixed(1)+'%';
const sh=x=>x==null?'-':(x*100).toFixed(1)+'%'; // share, no sign
const r2=x=>x==null?'-':(+x).toFixed(2);
const r0=x=>x==null?'-':String(Math.round(x));
const ok=b=>b==null?'?':b?'✓':'✗';
const hAt=(r,L)=>(r.snaps||[]).find(s=>s.l>=L)?.h??null;
// distance of a value to a target band [lo,hi] (0 = met); used to say whether a change moved closer
const dist=(v,lo,hi)=>v==null?null:v<lo?lo-v:v>hi?v-hi:0;

// ---- metrics for one result set ----
function metrics(R){
  const M={runs:R.length},real=R.filter(r=>!r.naked),naked=R.filter(r=>r.naked);
  const prof=p=>real.filter(r=>r.prof===p);
  // B1 per boss and profile
  M.b1={};
  for(const b of BOSS){M.b1[b]={};
    for(const p of ['strong','medium','weak']){const P=prof(p);if(!P.length)continue;const w=P.map(r=>r.first?.[b]).filter(Boolean);
      M.b1[b][p]={n:P.length,won:w.length,lvl:med(w.map(x=>x.lvl)),over:med(w.map(x=>x.over)),tries:med(w.map(x=>x.tries)),farmH:med(w.map(x=>x.farmH))}}
    const s=M.b1[b].strong;
    for(const p of ['medium','weak']){const x=M.b1[b][p];if(x&&s?.lvl&&x.lvl)x.ratio=x.lvl/s.lvl}}
  // B2/B4 per class at Big Gaz, B3 at Eileen
  M.cls={};
  for(const c of CLS){const o={};
    for(const p of ['strong','medium']){const P=real.filter(r=>r.cls===c&&r.prof===p);if(!P.length)continue;
      const g=P.map(r=>r.first?.['Big Gaz']).filter(Boolean),e=P.map(r=>r.first?.[TARGETS.b3.boss]).filter(Boolean);
      o[p]={n:P.length,gaz:g.length,gazLvl:med(g.map(x=>x.lvl)),gazOver:med(g.map(x=>x.over)),eil:e.length}}
    if(Object.keys(o).length)M.cls[c]=o}
  const sl=Object.values(M.cls).map(o=>o.strong?.gazLvl).filter(x=>x!=null);
  M.spread=sl.length>1?Math.max(...sl)-Math.min(...sl):null;
  const so=Object.entries(M.cls).filter(([,o])=>o.strong?.gazOver!=null).map(([c,o])=>[c,o.strong.gazOver]).sort((a,b)=>a[1]-b[1]);
  M.b4=so.length?{cls:so[0][0],over:so[0][1]}:null;
  // B5 pace (strong)
  const S=prof('strong');
  M.b5={l100:med(S.map(r=>hAt(r,100))),gaz:med(S.map(r=>r.first?.['Big Gaz']?.h)),n:S.length};
  // B7 coins (bot lines since N3: first[boss].coins/inc/out, cl = ledger by source, ch = hourly [h, balance, income, spend])
  M.b7={};
  for(const p of ['strong','medium','weak']){const P=prof(p).filter(r=>r.cl);if(!P.length)continue;const g=P.map(r=>r.first?.[TARGETS.b7.boss]).filter(x=>x&&x.inc!=null);
    const hoard=r=>{const end=r.first?.[TARGETS.b7.boss]?.h??r.h,c=(r.ch||[]).filter(x=>x[0]<=end),k=TARGETS.b7.hoardH;let m=0;for(let i=k;i<c.length;i++){const inc=c[i][2]-c[i-k][2];if(inc>0)m=Math.max(m,c[i][1]/inc*k)}return m};
    const src={};for(const r of P){const inc=Object.values(r.cl).filter(v=>v>0).reduce((a,b)=>a+b,0)||1,out=-Object.values(r.cl).filter(v=>v<0).reduce((a,b)=>a+b,0)||1;
      for(const[k,v]of Object.entries(r.cl))(src[k]=src[k]||[]).push(v>0?v/inc:-v/out)}
    M.b7[p]={n:P.length,won:g.length,spend:med(g.map(x=>x.out/Math.max(1,x.inc))),inc:med(g.map(x=>x.inc)),bal:med(g.map(x=>x.coins)),perH:med(g.map(x=>x.inc/Math.max(.1,x.h))),hoard:med(P.map(hoard)),
      src:Object.fromEntries(Object.entries(src).map(([k,a])=>[k,{share:med([...a,...Array(P.length-a.length).fill(0)]),sign:Math.sign(P.find(r=>r.cl[k])?.cl[k]||0)}]))}}
  // districts (BOT_REGION runs): B1 per district boss, B7 from the Big Gaz win to the end boss
  M.city=null;
  const D=S.filter(r=>CITY.some(b=>r.first?.[b]));
  if(D.length){const o={n:D.length,b1:{},cls:{}};
    const row=(P,b)=>{const w=P.map(r=>r.first?.[b]).filter(Boolean);return{n:P.length,won:w.length,lvl:med(w.map(x=>x.lvl)),over:med(w.map(x=>x.over)),tries:med(w.map(x=>x.tries))}};
    for(const b of CITY)o.b1[b]=row(D,b);
    for(const c of CLS){const P=D.filter(r=>r.cls===c);if(P.length)o.cls[c]=Object.fromEntries(CITY.map(b=>[b,row(P,b)]))}
    const C=D.filter(r=>r.first?.['Big Gaz']?.inc!=null&&r.first?.['End boss']?.inc!=null);
    if(C.length){const span=r=>[r.first['Big Gaz'],r.first['End boss']];
      const hoard=r=>{const [a,e]=span(r),c=r.ch||[],k=TARGETS.b7.hoardH;let m=0;for(let i=k;i<c.length;i++){if(c[i][0]<=a.h||c[i][0]>e.h)continue;const inc=c[i][2]-c[i-k][2];if(inc>0)m=Math.max(m,c[i][1]/inc*k)}return m};
      const H=C.map(hoard);
      o.b7={n:C.length,inc:med(C.map(r=>span(r)[1].inc-span(r)[0].inc)),spend:med(C.map(r=>{const [a,e]=span(r);return(e.out-a.out)/Math.max(1,e.inc-a.inc)})),perH:med(C.map(r=>{const [a,e]=span(r);return(e.inc-a.inc)/Math.max(.1,e.h-a.h)})),bal:med(C.map(r=>span(r)[1].coins)),hoard:med(H),max:Math.max(...H)}}
    M.city=o}
  // B6 naked runs
  M.b6=naked.length?{n:naked.length,won:Object.fromEntries(BOSS.map(b=>[b,naked.filter(r=>r.first?.[b]).length]))}:null;
  return M;
}
const M=sets.map(metrics),two=M.length===2,A=M[0],B=M[M.length-1];

// ---- target checks (value, met, distance) ----
const T=TARGETS;
function b1row(m,b,p){const x=m.b1[b]?.[p];if(!x)return null;
  if(p==='strong')return{v:x.over,met:x.over!=null&&dist(x.over,...T.b1.strong)===0,d:dist(x.over,...T.b1.strong)};
  const t=T.b1.ratio[p];return{v:x.ratio,met:x.ratio!=null&&Math.abs(x.ratio-t)<=T.b1.tol,d:x.ratio==null?null:Math.max(0,Math.abs(x.ratio-t)-T.b1.tol)}}
const trend=(a,b)=>!two||a?.d==null||b?.d==null?'':b.d<a.d-1e-9?' closer':b.d>a.d+1e-9?' further':' same';

// ---- output ----
const out=[];
out.push(two?`## Balance report: ${files[0]} → ${files[1]}`:`## Balance report: ${files[0]}`,'');
out.push(two?`Runs: ${A.runs} → ${B.runs}.`:`Runs: ${B.runs}.`,...notes.map(n=>`> ${n}`),'');
const vv=(a,b,f)=>two?`${f(a)} → ${f(b)}`:f(b);

// overview
const sum=[];
const b1all=BOSS.flatMap(b=>['strong','medium','weak'].map(p=>b1row(B,b,p))).filter(Boolean);
sum.push(['B1 Roadblock gaps',`${b1all.filter(x=>x.met).length}/${b1all.length} cells met`,b1all.length?ok(b1all.every(x=>x.met)):'?']);
const b2m=Object.values(B.cls),b2won=b2m.filter(o=>(o.strong?(o.strong.gaz/o.strong.n>=T.b2.strong):true)&&(o.medium?(o.medium.gaz/o.medium.n>=T.b2.medium):true));
sum.push(['B2 Classes vs Big Gaz (deferred to V5)',`${b2won.length}/${b2m.length} classes win often enough, spread ${r0(B.spread)} levels (goal ≤${T.b2.spread})`,b2m.length?ok(b2won.length===b2m.length&&B.spread!=null&&B.spread<=T.b2.spread):'?']);
const b3=T.b3.classes.map(c=>B.cls[c]?.strong).filter(Boolean);
sum.push(['B3 Eileen for Squatter/Forager/Bulldozer',b3.length?T.b3.classes.map(c=>{const s=B.cls[c]?.strong;return s?`${NAME[c]} ${s.eil}/${s.n}`:null}).filter(Boolean).join(', '):'no runs',b3.length?ok(b3.every(s=>s.eil/s.n>=T.b3.share)):'?']);
sum.push(['B4 No outlier below Big Gaz',B.b4?`lowest ${NAME[B.b4.cls]} ${pc(B.b4.over)} (limit ${pc(T.b4.minOver)})`:'no strong wins',B.b4?ok(B.b4.over>=T.b4.minOver):'?']);
sum.push(['B5 Pace (strong)',B.b5.n?`L100 after ${r2(B.b5.l100)} h (≤${T.b5.l100}), Big Gaz after ${r2(B.b5.gaz)} h (${T.b5.gaz.join('-')})`:'no strong runs',B.b5.n?ok(B.b5.l100!=null&&B.b5.l100<=T.b5.l100&&B.b5.gaz!=null&&dist(B.b5.gaz,...T.b5.gaz)===0):'?']);
sum.push(['B6 Naked run',B.b6?BOSS.map(b=>`${b} ${B.b6.won[b]}/${B.b6.n}`).join(', '):'no naked runs (BOT_NAKED=1)',B.b6?ok(T.b6.win.every(b=>B.b6.won[b]===B.b6.n)&&T.b6.lose.every(b=>B.b6.won[b]===0)):'?']);
const b7s=B.b7.strong;
sum.push(['B7 Coin income (strong)',b7s?`spends ${sh(b7s.spend)} of its income up to ${T.b7.boss} (≥${T.b7.spend*100}%), balance peaks at ${r2(b7s.hoard)} h of income (≤${T.b7.hoardH})`:'no coin ledger in these runs (bot before N3)',b7s&&b7s.spend!=null?ok(b7s.spend>=T.b7.spend&&b7s.hoard<=T.b7.hoardH):'?']);
out.push('### Targets'+(two?' (status after)':''),'','| target | value | met |','|---|---|---|',...sum.map(r=>`| ${r.join(' | ')} |`),'');

// B1 detail
out.push('### B1: median win level per boss and profile','',
  'Strong: over boss level (goal +0 to +5%). Medium and weak: median win level / strong\'s (goal ~1.2 and ~1.4, ±'+T.b1.tol+').','',
  '| boss | profile | won | median level | over boss | tries | farm h | vs target | met |','|---|---|---|---|---|---|---|---|---|');
for(const b of BOSS)for(const p of ['strong','medium','weak']){const a=A.b1[b]?.[p],x=B.b1[b]?.[p];if(!x&&!a)continue;
  const ra=b1row(A,b,p),rb=b1row(B,b,p),f=p==='strong'?pc:(v=>v==null?'-':'×'+r2(v));
  out.push(`| ${b} | ${p} | ${vv(a,x,y=>y?`${y.won}/${y.n}`:'-')} | ${vv(a,x,y=>r0(y?.lvl))} | ${vv(a,x,y=>pc(y?.over))} | ${vv(a,x,y=>r0(y?.tries))} | ${vv(a,x,y=>r2(y?.farmH))} | ${vv(ra,rb,y=>f(y?.v))}${trend(ra,rb)} | ${ok(rb?.met)} |`)}
out.push('');

// B2/B3/B4 per class
if(Object.keys(B.cls).length){
  out.push('### Classes (B2, B3, B4)','',`Big Gaz wins per class (goal strong ≥${T.b2.strong*100}%, medium ≥${T.b2.medium*100}%), strong median win level and over boss level, ${T.b3.boss} wins (strong).`,'',
    '| class | Gaz strong | Gaz medium | strong win level | over boss | Eileen strong |','|---|---|---|---|---|---|');
  for(const c of CLS){const a=A.cls[c],x=B.cls[c];if(!x)continue;
    out.push(`| ${NAME[c]} (${c}) | ${vv(a,x,y=>y?.strong?`${y.strong.gaz}/${y.strong.n}`:'-')} | ${vv(a,x,y=>y?.medium?`${y.medium.gaz}/${y.medium.n}`:'-')} | ${vv(a,x,y=>r0(y?.strong?.gazLvl))} | ${vv(a,x,y=>pc(y?.strong?.gazOver))} | ${vv(a,x,y=>y?.strong?`${y.strong.eil}/${y.strong.n}`:'-')} |`)}
  out.push('',`Spread of strong median win levels: ${vv(A,B,m=>r0(m.spread))} (goal ≤${T.b2.spread}).`,'')}

// B7
if(Object.keys(B.b7).length){
  out.push(`### B7: coins up to ${T.b7.boss}`,'',`Per profile (medians): income and balance at the first ${T.b7.boss} win, share spent, income per hour, highest balance in hours of income (balance / income of the last ${T.b7.hoardH} h).`,'',
    '| profile | won | income | spent | balance | income/h | peak balance (h of income) |','|---|---|---|---|---|---|---|');
  for(const p of ['strong','medium','weak']){const a=A.b7[p],x=B.b7[p];if(!x)continue;
    out.push(`| ${p} | ${vv(a,x,y=>y?`${y.won}/${y.n}`:'-')} | ${vv(a,x,y=>r0(y?.inc))} | ${vv(a,x,y=>sh(y?.spend))} | ${vv(a,x,y=>r0(y?.bal))} | ${vv(a,x,y=>r0(y?.perH))} | ${vv(a,x,y=>r2(y?.hoard))} |`)}
  const ks=[...new Set(Object.values(B.b7).flatMap(x=>Object.keys(x.src)))],P=Object.keys(B.b7);
  for(const sg of [1,-1]){const K=ks.filter(k=>Object.values(B.b7).some(x=>x.src[k]?.sign===sg)).sort((a,b)=>(B.b7.strong?.src[b]?.share||0)-(B.b7.strong?.src[a]?.share||0));if(!K.length)continue;
    out.push('',sg>0?'Income by source (median share of all income):':'Spending by purpose (median share of all spending):','','| source | '+P.join(' | ')+' |','|---|'+P.map(()=>'---|').join(''),
      ...K.map(k=>`| ${k} | `+P.map(p=>vv(A.b7[p],B.b7[p],y=>y?.src[k]?sh(y.src[k].share):'-')).join(' | ')+' |'))}
  out.push('')}

// districts
if(B.city){const a=A.city,x=B.city;
  out.push('### Districts: bosses (B1) and coins (B7), strong','','| boss | won | median level | over boss (goal +0 to +5%) | tries | met |','|---|---|---|---|---|---|');
  for(const b of CITY)out.push(`| ${b} | ${vv(a?.b1[b],x.b1[b],y=>y?`${y.won}/${y.n}`:'-')} | ${vv(a?.b1[b],x.b1[b],y=>r0(y?.lvl))} | ${vv(a?.b1[b],x.b1[b],y=>pc(y?.over))} | ${vv(a?.b1[b],x.b1[b],y=>r0(y?.tries))} | ${ok(x.b1[b].over!=null&&dist(x.b1[b].over,...T.b1.strong)===0)} |`);
  out.push('','Median win level / tries per class:','','| class | '+CITY.join(' | ')+' |','|---|'+CITY.map(()=>'---|').join(''));
  for(const c of CLS)if(x.cls[c])out.push(`| ${NAME[c]} (${c}) | `+CITY.map(b=>vv(a?.cls[c]?.[b],x.cls[c][b],y=>y?`${r0(y.lvl)} / ${r0(y.tries)}`:'-')).join(' | ')+' |');
  if(x.b7)out.push('',`Coins from the ${T.b7.boss} win to the end boss (medians): income ${vv(a?.b7,x.b7,y=>r0(y?.inc))} (${vv(a?.b7,x.b7,y=>r0(y?.perH))} per hour), spent ${vv(a?.b7,x.b7,y=>sh(y?.spend))} (goal ≥${T.b7.spend*100}%), balance at the end boss ${vv(a?.b7,x.b7,y=>r0(y?.bal))}, peak balance ${vv(a?.b7,x.b7,y=>r2(y?.hoard))} h of income (goal ≤${T.b7.hoardH}; highest run ${vv(a?.b7,x.b7,y=>r2(y?.max))}).`);
  out.push('')}

// B5
out.push('### B5: pace (strong)','',`Median hours to level 100: ${vv(A.b5,B.b5,m=>r2(m.l100))} (goal ≤${T.b5.l100}); median hours to first Big Gaz win: ${vv(A.b5,B.b5,m=>r2(m.gaz))} (goal ${T.b5.gaz.join('-')}).`,'');
console.log(out.join('\n'));
