// Unit tests for core rules (ROADMAP T3): hit chance, Armour, XP curve and loading old saves.
// Run: npm run build && npm test  (uses test/sim.js, the bot build that exposes the game's insides as __ew).
// The exact numbers below are the documented rules (comments in src/game/05-foes.ts, 19-combat.ts, 15-state-logbook.ts).
// If a rule changes on purpose, update the expected value here in the same PR and note it in the GDD.
import {test} from 'node:test';import assert from 'node:assert/strict';
import fs from 'node:fs';import path from 'node:path';
import {makeContext,load} from './env.mjs';
const here=path.dirname(new URL(import.meta.url).pathname);
const SIM=fs.readFileSync(path.join(here,'../sim.js'),'utf8');
/* a fresh game in its own sandbox for every test, so tests cannot leak state into each other */
const game=()=>{const C=makeContext();load(C,SIM,'sim.js');C.__ew.seedRng(1);return C.__ew};
const near=(a,b,eps=1e-9,msg)=>assert.ok(Math.abs(a-b)<=eps,`${msg||''} expected ${b}, got ${a}`);
const clone=o=>JSON.parse(JSON.stringify(o));

/* ---------- hit chance ---------- */
test('hit chance: floor, midpoint and cap', ()=>{
  const G=game(),{hitCh,CB}=G;
  near(hitCh(0,100),CB.hitBase,1e-12,'no Accuracy -> floor');
  near(hitCh(100,100),CB.hitBase+(CB.hitMax-CB.hitBase)/2,1e-12,'Accuracy = Evasion -> halfway');
  near(hitCh(50,0),CB.hitMax,1e-12,'no Evasion -> cap');
  assert.ok(hitCh(1e9,1)<=CB.hitMax,'never above the cap');
  near(hitCh(200,100),.3+.65*2**1.75/(2**1.75+1),1e-12,'2x Accuracy: ratio to the power hitExp');
});
test('hit chance: more Accuracy helps, more Evasion hurts', ()=>{
  const {hitCh}=game();let prev=0;
  for(const a of [0,10,50,100,200,400,1000]){const h=hitCh(a,100);assert.ok(h>=prev,`Accuracy ${a}`);prev=h}
  prev=1;for(const e of [0,10,50,100,200,400,1000]){const h=hitCh(100,e);assert.ok(h<=prev,`Evasion ${e}`);prev=h}
});
test('player hit chance: sure hits and the halved floor', ()=>{
  const {pHit,CB}=game();const m={eva:1e9};
  assert.equal(pHit({sure:1,acc:0},m),1,'Steady Aim style sure hits always land');
  near(pHit({acc:0},m),CB.hitBase,1e-6,'floor');
  near(pHit({acc:0,lowF:1},m),CB.hitBase*.5,1e-6,'Haymaker halves the floor');
});
test('glancing hits: Evasion above the foe Accuracy takes up to 50% off', ()=>{
  const {graze}=game();const m={acc:100};  // kind '' = normal speed type, Accuracy factor 1
  near(graze({eva:100},m),0,1e-12,'equal');
  near(graze({eva:200},m),.25,1e-12,'2x');
  near(graze({eva:300},m),.5,1e-12,'3x');
  near(graze({eva:1000},m),.5,1e-12,'capped');
  near(graze({eva:50},m),0,1e-12,'never negative');
});

/* ---------- Armour ---------- */
test('Armour reduction: documented points of the curve', ()=>{
  const {armRed,ARM}=game();
  near(armRed(100,100),.31875,1e-9,'Armour = hit: about -32%');
  near(armRed(200,100),.51,1e-9,'2x the hit: -51%');
  near(armRed(50,100),.1821428571,1e-9,'half the hit: about -18%');
  near(armRed(600,100),ARM.cap,1e-9,'6x the hit reaches the cap');
  near(armRed(6000,100),ARM.cap,1e-9,'never above the cap');
  assert.equal(armRed(0,100),0);assert.equal(armRed(100,0),0);
});
test('Armour: big hits get through better than small ones', ()=>{
  const {armRed}=game();let prev=1;
  for(const h of [5,10,50,100,500,1000]){const r=armRed(100,h);assert.ok(r<=prev,`hit ${h}`);prev=r}
});
test('damage taken: share off, then 20% of Armour as fixed points, at least 1', ()=>{
  const {dmgTaken}=game();
  assert.equal(dmgTaken(0,50),0,'a miss stays 0');
  assert.equal(dmgTaken(100,0),100,'no Armour');
  assert.equal(dmgTaken(100,100),48,'100 * (1 - 0.31875) - 20 = 48.1');
  assert.equal(dmgTaken(5,1000),1,'every hit does at least 1');
});
test('Armour penetration and pierce lower foe Armour, never below 0', ()=>{
  const {effArm}=game();
  assert.equal(effArm({apen:0,pierce:0},{arm:100}),100);
  assert.equal(effArm({apen:.25,pierce:0},{arm:100}),75);
  assert.equal(effArm({apen:.25,pierce:10},{arm:100}),65);
  assert.equal(effArm({apen:0,pierce:500},{arm:100}),0);
});

/* ---------- XP curve ---------- */
test('XP per level: formula and fixed points', ()=>{
  const {need,XP_NEED}=game();
  const f=L=>Math.round((1+.13*(L-1)**2.25)*XP_NEED*10)/10;
  for(const L of [1,2,10,48,100,215,700])assert.equal(need(L),f(L),`level ${L}`);
  assert.equal(need(1),.8);
  assert.equal(need(100),3376.8);
  assert.equal(need(215),19128.1);
});
test('XP per level always grows', ()=>{
  const {need}=game();for(let L=2;L<=1000;L++)assert.ok(need(L)>need(L-1),`level ${L}`);
});
test('XP penalty: -3% per level above the area, at least 10% left', ()=>{
  const G=game(),{xpPen,areaLv,XP_PEN}=G;
  assert.equal(XP_PEN.per,.03);assert.equal(XP_PEN.min,.1);
  const r=areaLv('hall',0,0);assert.ok(r&&r.length===2,'hall has a level range');
  G.st.lvl=r[1];assert.equal(xpPen('hall'),1,'top of the range: full XP');
  G.st.lvl=r[1]+10;near(xpPen('hall'),.7,1e-9,'10 levels over');
  G.st.lvl=r[1]+100;near(xpPen('hall'),.1,1e-9,'floor');
});

/* ---------- saves ---------- */
test('a fresh save survives a save/load round trip', ()=>{
  const G=game();const first=JSON.parse(G.saveJson());G.loadSave(clone(first));
  const before=JSON.parse(G.saveJson());G.loadSave(clone(before));const after=JSON.parse(G.saveJson());  /* loading only adds what a save is missing (e.g. found gear), so a second round changes nothing */
  for(const k in first)assert.ok(k in before,`field ${k} is kept`);
  delete before.t;delete after.t;assert.deepEqual(after,before);
});
test('saves from the fantasy prototype (v < 4) are refused with a message', ()=>{
  const G=game();assert.throws(()=>G.loadSave({v:3,lvl:9}),/old fantasy prototype/);
});
test('a v4 save is migrated step by step to the current version', ()=>{
  const G=game(),{ITEMS,SET_OF,COIN_SCALE}=G;
  const neck=Object.keys(ITEMS).find(k=>ITEMS[k].sl==='neck'&&SET_OF[k]);assert.ok(neck,'a set item for the neck slot exists');
  const old={v:4,lvl:12,xp:3,coins:200,kills:{},flags:{},
    eq:{weapon:{uid:1,id:'stick',r:0,st:{dmg:1},n:'Broom Handle',val:2},armour:{uid:2,id:'benchjacket',r:2,st:{def:4,hp:20},n:'Bench Warmer Jacket',val:10},trinket:{uid:3,id:neck,r:1,st:{},n:ITEMS[neck].n,val:20}},
    bag:[{uid:4,id:'stick',r:1,st:{dmg:1},n:'Broom Handle',val:4}]};
  G.loadSave(old);const st=G.st;
  assert.equal(st.v,10,'save version');assert.equal(st.lvl,12);
  near(st.coins,200*COIN_SCALE,1e-9,'v6: coins became small change');
  assert.equal(st.eq.main.id,'stick','v5: weapon -> main');assert.equal(st.eq.main.r,1,'v4: tier 0 -> 1');
  assert.equal(st.eq.body.id,'benchjacket','v5: armour -> body');assert.equal(st.eq.body.r,3,'v4: tier 2 -> 3');
  assert.equal(st.eq.neck?.id,neck,'v7: neck items move from the trinket slot to the new neck slot');assert.equal(st.eq.trinket1,null);
  assert.equal(st.eq.neck.set,SET_OF[neck].id,'v8: set tag');
  assert.equal(st.pkM,'toast');assert.equal(st.pkX,'burger');
  for(const k of ['head','off','legs','feet','trinket2'])assert.ok(k in st.eq,`slot ${k} exists`);
  assert.ok(st.hints.fight,'old saves skip the first hints');
});
test('broken bits in a save are cleaned up, not fatal', ()=>{
  const G=game();const o=JSON.parse(G.saveJson());
  o.bag=[{uid:9,id:'no_such_item',r:1,st:{},val:1},{uid:10,id:'stick',r:1,st:{dmg:1},val:1}];
  o.eq.head={uid:11,id:'gone_hat',r:1,st:{},val:1};o.area='no_such_area';o.tree={S:1,ZZZ:1};o.cls='no_such_class';
  G.loadSave(o);const st=G.st;
  assert.deepEqual(clone(st.bag.map(i=>i.id)),['stick'],'unknown items are dropped');
  assert.equal(st.eq.head,null,'unknown gear is unequipped');
  assert.equal(st.area,'hall','unknown area -> hall');
  assert.deepEqual(clone(st.tree),{S:1},'unknown talents are removed');
  assert.equal(st.cls,null,'unknown class is cleared');
});
test('a save code that breaks halfway leaves the running game alone', ()=>{
  const G=game();G.st.lvl=42;G.st.coins=777;const before=JSON.parse(G.saveJson()),code=o=>btoa(unescape(encodeURIComponent(JSON.stringify(o))));
  const bad={...clone(before),lvl:7,flags:null};assert.throws(()=>G.loadSave(clone(bad)),'this save breaks inside load()');
  G.loadSave(clone(before));G.importCode(code(bad));
  assert.equal(G.st.lvl,42);assert.equal(G.st.coins,777);
  G.importCode(code({...clone(before),lvl:43}));assert.equal(G.st.lvl,43,'a good code still loads');
});
test('a stored save that cannot be read is kept, not saved over', ()=>{
  const C=makeContext(),raw='{"lvl":139,"coins":5,broken';
  C.localStorage.setItem('emberwick-city-v1',raw);load(C,SIM,'sim.js');const G=C.__ew;
  assert.equal(G.st.lvl,1,'the game starts fresh');G.save();
  assert.equal(C.localStorage.getItem(G.KEY+'-bad'),raw);assert.equal(JSON.parse(C.localStorage.getItem(G.KEY)).lvl,1);
});
test('two tabs: only the tab opened last saves', ()=>{
  const C=makeContext();load(C,SIM,'sim.js');const G=C.__ew;
  assert.ok(G.tabMine());G.st.lvl=5;G.save();
  C.localStorage.setItem(G.TAB_KEY,'another-tab');G.st.lvl=6;G.save();
  assert.equal(JSON.parse(C.localStorage.getItem(G.KEY)).lvl,5,'the older tab no longer writes');
});
test('saves from the previous round are recognised (new round starts fresh)', ()=>{
  const G=game();assert.equal(G.oldRound({round:G.ROUND-1}),true);assert.equal(G.oldRound({round:G.ROUND}),false);
});
/* real saves written by the bot with 0.131 (seed 7, class 0-3, strong): every later version must still load them */
for(const f of fs.readdirSync(path.join(here,'saves')).filter(f=>f.endsWith('.json')).sort())test(`real save ${f} still loads and plays`, ()=>{
  const G=game();const o=JSON.parse(fs.readFileSync(path.join(here,'saves',f),'utf8'));G.loadSave(clone(o));const st=G.st;
  assert.equal(st.lvl,o.lvl,'level');near(st.coins,o.coins,1e-9,'coins');
  assert.equal(st.cls,o.cls,'class');
  for(const k in o.eq)assert.equal(st.eq[k]?.id??null,o.eq[k]?.id??null,`gear in ${k}`);
  assert.deepEqual(Object.keys(st.flags).sort(),Object.keys(o.flags).sort(),'story flags');
  /* a tree rework may refund points, but then the player must be told */
  if(Object.keys(st.tree).length!==Object.keys(o.tree).length||Object.keys(st.ctree).length!==Object.keys(o.ctree).length)assert.ok(st.treeMsg||st.treeCapMsg,'refunded talents come with a message');
  const S=G.stats();for(const k of ['maxHp','dmax','acc','eva','def'])assert.ok(Number.isFinite(S[k]),`stat ${k} is a number (${S[k]})`);
  for(let i=0;i<600;i++)G.tick(.5);  // five minutes of play
  assert.ok(Number.isFinite(st.hp)&&Number.isFinite(st.xp)&&Number.isFinite(st.coins),'state stays numeric after playing');
});

/* 25.12.2026: the web was rebuilt, so saves from before get every web point back in both talent sets, with a message; class and class tree stay chosen */
test('talent web: saves from before the rebuild get all web points back', ()=>{
  const G=game(),t=clone(JSON.parse(fs.readFileSync(path.join(here,'saves','0131-l215.json'),'utf8')));
  t.talt={tree:clone(t.tree),ctree:clone(t.ctree),cls:t.cls,cend:0};G.loadSave(clone(t));const st=G.st;
  assert.deepEqual(clone(st.tree),{S:1});assert.deepEqual(clone(st.talt.tree),{S:1});assert.equal(st.treeMsg,2,'player is told');assert.equal(st.treeRev,G.TREE_REV);
  assert.equal(st.cls,t.cls);assert.ok(Object.keys(st.ctree).length>1,'the class tree waits');assert.equal(G.stats().pts,G.TREE_CAP,'all points free');
  /* a save of today keeps its talents, masteries included */
  const M=Object.values(G.MAST)[0];for(const x of G.pathTo(M.nb[0]))st.tree[x]=1;st.tree[M.opts[1]]=1;delete st.treeMsg;
  const o=JSON.parse(G.saveJson()),n=Object.keys(o.tree).length;G.loadSave(clone(o));assert.equal(Object.keys(G.st.tree).length,n);assert.ok(G.st.tree[M.opts[1]]);assert.ok(!G.st.treeMsg);
});
test('talent web: single changed talents (TREE_CHANGED) are known nodes', ()=>{const G=game();for(const [r,id] of G.TREE_CHANGED){assert.ok(r<=G.TREE_REV&&r>G.TREE_BUILT);assert.ok(G.N[id],id)}});
test('talent web: everything can be reached, names are unique, all directions have about as many notables and at least 11 masteries', ()=>{
  const G=game(),{N,MAST}=G;G.st.tree={S:1};const names=new Set(),per=[0,1,2,3,4,5].map(()=>({notable:0,mast:0}));
  for(const n of Object.values(N)){if(n.k!=='start')assert.ok(G.pathTo(n.id).length,`${n.id} cannot be reached`);
    if(n.k==='notable'||n.k==='key'){assert.ok(!names.has(n.n),`${n.n} twice`);names.add(n.n)}
    if(n.k==='notable'&&n.dr.length===1)per[n.dr[0]].notable++}
  for(const M of Object.values(MAST)){assert.equal(M.opts.length,4);assert.ok(M.nb.length);const d=N[M.opts[0]].dr;if(d.length===1)per[d[0]].mast++}
  {const c=per.map(p=>p.notable);assert.ok(Math.max(...c)-Math.min(...c)<=1,JSON.stringify(per))}assert.ok(per.every(p=>p.mast>=11),JSON.stringify(per));
});
test('talent web: a mastery opens with a notable on its ring, gives one effect per ring and each effect once, and is no way through', ()=>{
  const G=game(),{N,MAST}=G,st=G.st;st.lvl=400;const L=Object.values(MAST),A=L.find(M=>M.nb.length>1&&L.some(B=>B!==M&&B.th===M.th)),B=L.find(M=>M!==A&&M.th===A.th);
  const can=id=>{G.resetSC();return G.canAlloc(id,G.stats())},walk=id=>{for(const x of G.pathTo(id))st.tree[x]=1};
  assert.ok(!can(A.opts[0]),'closed at first');walk(A.nb[0]);delete st.tree[A.nb[1]];assert.ok(can(A.opts[0]));
  st.tree[A.opts[0]]=1;assert.ok(!can(A.opts[1]),'one per ring');assert.equal(can(A.nb[1]),(G.ADJ[A.nb[1]]||[]).some(x=>st.tree[x]&&N[x].k!=='mastery'),'no shortcut through the mastery');
  walk(B.nb[0]);assert.ok(!can(B.opts[0]),'same effect only once');assert.ok(can(B.opts[1]));
  st.tree[A.opts[1]]=1;st.tree[B.opts[0]]=1;const r=G.treeReach(st.tree);assert.equal(A.opts.filter(o=>r[o]).length,1,'a tampered save keeps one');
});
test('talent web: no overloaded talents: at most two values on small talents and notables, one on masteries, portals away from notables', ()=>{
  const {N,ADJ,CARD_NOT,PC_DIR,PC_TH}=game(),cnt=e=>Object.keys(e).length;
  for(const n of Object.values(N)){if(n.k==='small'||n.k==='notable')assert.ok(cnt(n.e)<=2,`${n.n} (${n.id}): ${JSON.stringify(n.e)}`);if(n.k==='mastery')assert.equal(cnt(n.e),1,n.id);if(n.k==='key')assert.ok(cnt(n.e)<=3,n.n)}
  for(const c of CARD_NOT)assert.ok(cnt(c[2])<=2,c[1]);for(const e of [...PC_DIR,...Object.values(PC_TH).map(t=>t.e)])assert.ok(cnt(e)<=2);
  const portals=Object.values(N).filter(n=>n.k==='portal');assert.equal(portals.length,6);
  for(const p of portals){const d={[p.id]:0},q=[p.id];while(q.length){const x=q.shift();if(N[x].k==='notable'||N[x].k==='key'){assert.ok(d[x]>=4,`${N[x].n} is ${d[x]} steps from ${p.id}`);continue}for(const y of ADJ[x]||[])if(!(y in d)&&N[y].k!=='portal'){d[y]=d[x]+1;q.push(y)}}}
});
test('badges and postcards: slots, pinning, taking out, saving', ()=>{
  const G=game(),st=G.st,slots=Object.values(G.N).filter(n=>n.k==='socket');st.lvl=400;st.tree={S:1};
  assert.equal(slots.filter(s=>!s.sz).length,12);assert.equal(slots.filter(s=>s.sz===3).length,6);
  const put=(id,J)=>{J.uid=st.nid++;st.wj.bag.push(J);return G.wjPut(id,J.uid)},walk=id=>{const p=G.pathTo(id);assert.ok(p.length,id);for(const x of p)st.tree[x]=1;G.resetSC()};
  const b=slots.find(s=>!s.sz).id,h=slots.find(s=>s.sz===3).id,B={k:'b',il:100,af:[['dmgP',.05],['hpP',.04]]};
  walk(b);const d0=G.webE().dmgP||0;assert.ok(put(b,B));assert.ok(Math.abs(G.webE().dmgP-d0-.05)<1e-9,'a badge in a learned slot counts');
  assert.ok(!put(b,{k:'c',il:200,sz:1,th:'tet',n:3,no:[],so:0,ad:null}),'no postcard in a badge slot');st.wj.bag.length=0;
  const n0=Object.keys(G.N).length;assert.ok(put(h,{k:'c',il:200,sz:3,th:0,n:9,no:[0],so:2,ad:null}));assert.equal(Object.keys(G.N).length,n0+9);
  const sub=Object.values(G.N).find(n=>n.k==='socket'&&n.id!==h&&n.id.startsWith(h));assert.equal(sub.sz,2);assert.ok(put(sub.id,{k:'c',il:200,sz:2,th:'pen',n:5,no:[],so:0,ad:null}));assert.equal(Object.keys(G.N).length,n0+14);
  const far=Object.keys(G.N).filter(k=>k.startsWith(sub.id+':'));walk(far[2]);const spent=Object.keys(st.tree).length;
  const o=JSON.parse(G.saveJson());G.loadSave(clone(o));assert.equal(Object.keys(G.st.tree).length,spent,'a save keeps talents on postcards');assert.ok(G.N[far[2]]);assert.equal(G.wjIn(b).k,'b');
  G.wjTake(h);assert.equal(Object.keys(G.N).length,n0,'the ring is gone');assert.ok(!Object.keys(G.st.tree).some(k=>k.startsWith(h)&&k!==h),'its points are back');assert.equal(G.st.wj.bag.length,2,'both postcards are back in the tin');assert.equal(Object.keys(G.stats()).length>0,true);
  /* a broken save loses only the broken things */
  o.wj.bag=[{k:'b',af:'x'},{k:'u',u:'nope'},null,{k:'u',u:'union',uid:9}];G.loadSave(clone(o));assert.equal(G.st.wj.bag.length,1);
});
test('badges and postcards: every roll is well-formed, drops start at their level, bosses give their first one once', ()=>{
  const G=game(),st=G.st;for(let i=0;i<400;i++){const J=i%3?G.rollCard(120+i,i%3===1?undefined:1+i%3):G.rollBadge(35+i);assert.ok(G.wjLines(J).length>1);assert.ok(G.wjName(J));
    if(J.k==='c')assert.ok(J.no.length+J.so<J.n&&new Set(J.no).size===J.no.length,JSON.stringify(J));else assert.equal(new Set(J.af.map(a=>a[0])).size,J.af.length)}
  for(let i=0;i<3000;i++)G.webDrop({id:'x'},false,true,G.WJ_DROP.badge.il-1,1,[]);assert.equal(st.wj.bag.length,0,'nothing below the level');
  for(let i=0;i<3000;i++)G.webDrop({id:'x'},false,true,200,1,[]);assert.ok(st.wj.bag.length>10&&st.wj.bag.length<=G.WJ_DROP.cap);
  for(const id in G.WJ_GIFT){st.wj.bag=[];const r=[];for(let i=0;i<2;i++)G.webDrop({id},true,false,30,0,r);assert.equal(r.length,1,id)}
});

/* ---------- E0: one stat list for gear and talents ---------- */
test('stat list: every value in the data has a row in STAT and a text in EFF', ()=>{
  const {STAT,EFF,statSources}=game();const src=statSources();
  const noRow=Object.keys(src).filter(k=>!STAT[k]),noText=Object.keys(src).filter(k=>!EFF[k]);
  assert.deepEqual(noRow,[],'keys used in the data without a STAT row (add them to STAT_ROWS in 07a-stats.ts)');
  assert.deepEqual(noText,[],'keys used in the data without an EFF text');
  assert.ok(src.dmg.has('gear')&&src.dmg.has('talents'),'Damage comes from gear and talents');
});
test('stat list: rows are unique, use known kinds and groups, and every row has a text', ()=>{
  const {STAT,EFF,STAT_KIND,STAT_GROUP,STAT_ROWS,STAT_REF}=game();const seen=new Set(),groups=new Set(STAT_GROUP.map(g=>g[0]));
  for(const [g,k,s] of STAT_ROWS){assert.ok(groups.has(g),`group ${g}`);assert.ok(STAT_KIND[k],`kind ${k}`);
    for(const p of s.split(',')){const key=p.split(':')[0];assert.ok(!seen.has(key),`${key} listed twice`);seen.add(key);assert.ok(EFF[key],`${key} has no EFF text`)}}
  const missing=Object.keys(EFF).filter(k=>!STAT[k]&&!STAT_REF.has(k));assert.deepEqual(missing,[],'EFF texts without a STAT row');
});

/* E0 part 2: tooltip texts say what kind of value it is ("increased" adds up, "more" multiplies) */
test('stat texts: increased values say increased/reduced, more values say more/less', ()=>{
  const {STAT,EFF}=game();const plain=s=>String(s).replace(/<[^>]+>/g,'');
  /* fishing values are chances and speeds of the mini-game; they keep their own wording */
  const own=new Set(['bleedSpd','psnSpd','fcast','frare','fslow','fbait','fdbl','fcoin','fline']);
  for(const [k,s] of Object.entries(STAT)){if(own.has(k))continue;
    if(s.k==='inc'){assert.match(plain(EFF[k](.1)),/10% increased /,k);assert.match(plain(EFF[k](-.1)),/10% reduced /,k)}
    if(s.k==='more'){assert.match(plain(EFF[k](.1)),/10% more /,k);assert.match(plain(EFF[k](-.1)),/10% less /,k)}}
  assert.equal(EFF.dmgP(.12),'12% increased Damage');
  assert.equal(plain(EFF.ma(.25)),'25% more Accuracy');
});

/* E8: elemental damage skips Armour and is cut by the matching resistance (at most RES_CAP) */
test('elemental damage: share skips Armour, resistance cuts it, capped', ()=>{
  const {foeDmg,dmgTaken,resOf,RES_CAP,MON,AREAS}=game();
  const S={def:100,resF:0},plain={},fire={el:['fire',.5]};
  assert.equal(foeDmg(S,plain,100),dmgTaken(100,100),'no element: like any hit');
  assert.equal(foeDmg(S,fire,100),dmgTaken(50,100)+50,'half physical through Armour, half fire untouched');
  assert.equal(foeDmg({def:100,resF:.5},fire,100),dmgTaken(50,100)+25,'50% fire resistance halves the fire part');
  assert.equal(resOf({resF:.9},'fire'),RES_CAP,'resistance is capped');
  assert.equal(resOf({resF:.9},null),0,'no element, no resistance');
  assert.ok(foeDmg({def:500,resF:0},fire,100)>foeDmg({def:500,resF:0},plain,100),'against high Armour an elemental foe hits harder');
  const el=Object.values(MON).filter(m=>m.el),zoneOfFoe=k=>(AREAS.find(A=>(A.sp||[]).some(e=>e[0]===k))||{}).zone;
  assert.equal(Object.keys(MON).filter(k=>MON[k].el&&zoneOfFoe(k)==='street').length,9,'nine elemental foes on The Street');
  assert.ok(Object.keys(MON).filter(k=>MON[k].el&&zoneOfFoe(k)==='hafenost').length>=1,'Hafenost has its own elemental foes (E8 in the regions)');
  assert.ok(el.every(m=>!m.boss),'bosses have no element');
});

test('class trees: no "II" copies, every notable has its own name within its tree', ()=>{
  const g=game();
  for(const k of Object.keys(g.CLASSES)){const t=g.clsTree(k),names=Object.values(t.N).filter(n=>n.k==='notable').map(n=>n.n);
    assert.equal(names.filter(n=>/ II$/.test(n)).length,0,`class ${k} still has II copies`);
    assert.equal(new Set(names).size,names.length,`class ${k} repeats a notable name`)}
});

/* ---------- E1 affixes ---------- */
test('affixes: every key has a stat row, a text and a sane value range', ()=>{
  const g=game();
  for(const[k,A]of Object.entries(g.AFFIXES)){
    assert.ok(g.STAT?g.STAT[A.k]:true,`affix ${k}: no STAT row for ${A.k}`);
    assert.ok(Object.values(A.w).some(w=>w>0),`affix ${k} never rolls`);
    for(let t=0;t<g.AF_IL.length;t++){const[lo,hi]=g.afRange(A,t);assert.ok(lo>0&&hi>=lo,`affix ${k} tier ${t}: ${lo}-${hi}`)}}
});
test('affixes: at most 3 prefixes and 3 suffixes, none twice, only allowed bases and tiers', ()=>{
  const g=game();
  for(const id of ['plunger','cardigan','tray','pebble','stafflanyard','puffer']){
    for(let i=0;i<200;i++){const il=1+((i*37)%300),af=g.rollAffixes(id,6,il),bt=g.AF_BT[id];
      assert.equal(new Set(af.map(a=>a[0])).size,af.length,`${id}: affix twice`);
      assert.ok(af.filter(a=>g.AFFIXES[a[0]].p).length<=g.AF_MAX&&af.filter(a=>!g.AFFIXES[a[0]].p).length<=g.AF_MAX,`${id}: too many of one side`);
      for(const[k,t,v]of af){const A=g.AFFIXES[k];assert.ok(A.w[bt]>0,`${id} (${bt}) rolled ${k}`);assert.ok(g.AF_IL[t]<=il,`${id}: tier ${t} above item level ${il}`);assert.ok(il>=(A.il||1),`${k} below its item level`);
        const[lo,hi]=g.afRange(A,t);assert.ok(v>=lo-1e-9&&v<=hi+1e-9,`${k} T${t}: ${v} outside ${lo}-${hi}`)}}}
});
test('affixes: the condition sets the number of affixes, values land in the stats', ()=>{
  const g=game();
  for(let r=0;r<g.RAR.length;r++)for(let i=0;i<20;i++){const it=g.mkItem('plunger',{r,il:150}),[a0,a1]=g.RAR[r].af;
    assert.ok(it.af.length>=a0&&it.af.length<=a1,`tier ${r}: ${it.af.length} affixes`);assert.equal(it.il,150);
    for(const[k]of it.af)assert.ok(it.st[g.AFFIXES[k].k]>0,`${k} missing in stats`)}
  assert.equal(g.mkItem('knife',{r:0}).af.length,0,'Junk has no affixes');
  assert.ok(g.dropIl('roof',false,0)>=160&&g.dropIl('cellar',false,1)>g.dropIl('cellar',false,0),'item level from the area and the shift');
});

test('affixes: sides follow PoE, items from before the move keep working', ()=>{
  const g=game(),side=p=>Object.values(g.AFFIXES).filter(A=>A.p===p).map(A=>A.k);
  for(const k of ['dmg','dmgP','hp','hpP','def','defP','eva','evaP','shield','thornsArm','ls'])assert.ok(side(1).includes(k),`${k} is a prefix`);
  for(const k of ['acc','aspd','crit','critdmg','resF','resC','resL','resA','regen','killheal','blk','stun','twice','bleedC','psn','apen'])assert.ok(side(0).includes(k),`${k} is a suffix`);
  for(const[k,A]of Object.entries(g.AFFIXES))assert.equal(A.n.startsWith('of '),!A.p,`${k}: name fits its side`);
  /* three old suffixes plus an old prefix that is a suffix now: nothing is lost and no fourth suffix is added */
  const old=[['steady',3,20],['luck',3,.02],['dazed',3,.03],['toxic',3,.04]];
  for(let i=0;i<100;i++)assert.ok(g.rollAffixes('plunger',2,150,old).every(a=>g.AFFIXES[a[0]].p===1),'only prefixes are free');
  const html=g.afLine({il:150,af:old});for(const[k]of old){assert.ok(!html.includes(g.AFFIXES[k].n),`${k}: no name shown`)}
  for(const t of ['+20 Accuracy','2% critical hit chance','3% chance to stun','4% chance of poison'])assert.ok(html.includes(t),`${t} shown`);
  assert.ok(html.indexOf('Prefix</div>')<html.indexOf('Suffix</div>'),'prefixes on the left');
});

/* ---------- E4 affix display and loot filter ---------- */
test('affix tooltip: value, tier range and top tier', ()=>{
  const g=game();const it={il:150,af:[['beefy',g.afTopTier(150),12],['steady',0,7]]};
  assert.equal(g.afTopN(it),1,'one affix at the best tier item level 150 allows');
  const tip=g.afTip(it,'beefy',g.afTopTier(150),12);
  assert.match(tip,/^Prefix, tier \d+: .* to .*Item level 150 allows up to tier \d+, so this is a top roll\.$/);
  assert.doesNotMatch(g.afTip(it,'steady',0,7),/top roll/);
  assert.match(g.afLine(it),/iLvl 150/);
  assert.equal(g.afLine({il:5,af:[]}),'','no affixes, no line');
  const e={dmg:12},card=g.effI(e,'x',it,'MID');assert.match(card,/^\+12 Damage.*MID<details/,'bonuses first, then sockets and comparison, then the fold');
  assert.ok(card.indexOf('Prefix')>card.indexOf('<summary>Details'),'affixes only in the fold');assert.equal(g.effI(e,'x',{il:5,af:[]}),g.effShort('dmg',12),'nothing to unfold, no fold');
  /* a value that stands there as an affix has no second line with its full rule; other special values keep theirs */
  const two=g.effI({critdmg:4,blk:.05},'x',{il:23,af:[['punchline',0,4]]}).replace(/title="[^"]*"/g,'');assert.ok(!two.includes('Critical hits deal'),'no double line');assert.match(two,/\+4 critical damage/);assert.match(two,/<div>[^<]*block/i,'block keeps its rule');
});
test('loot filter: keeps items by affix count and top tiers, sells the rest', ()=>{
  const g=game();g.st.lf={upto:3,sets:{},keep:{},keepSet:false,ban:{}};
  const top=g.afTopTier(150),it=(af,r=2)=>({r,st:{dmg:1},il:150,af});
  const three=it([['beefy',0,5],['steady',0,6],['luck',1,.02]]),best=it([['beefy',top,9]]),plain=it([['beefy',0,5]]);
  for(const x of [three,best,plain])assert.equal(g.lfSell(x),true,'filter sells up to Refurbished');
  g.st.lf.minAf=3;assert.equal(g.lfSell(three),false,'3+ affixes kept');assert.equal(g.lfKeepBy(three),'3+ affixes');assert.equal(g.lfSell(plain),true);
  g.st.lf.topT=true;assert.equal(g.lfSell(best),false,'top tier kept');assert.equal(g.lfSell(plain),true,'low tier still sold');
  g.st.lf={upto:3,sets:{},keep:{resF:1},keepSet:false,ban:{}};
  assert.equal(g.lfKeepBy({r:1,st:{resC:.05}}),'Resistances','any resistance counts');
  assert.equal(g.lfSell({r:1,st:{}}),true,'old items without affixes keep working');
});

/* ---------- E2 unique effects ---------- */
test('unique effects: only on one-of-a-kind items, every key known, with a flavour text', ()=>{
  const g=game();
  for(const[id,U]of Object.entries(g.UQ_FX)){assert.ok(g.ITEMS[id]&&g.ITEMS[id].uq,`${id} is not a one-of-a-kind item`);assert.ok(U.fl&&U.fl.length>10,`${id} needs a flavour text`);
    for(const k of Object.keys(U.e)){assert.ok(g.STAT[k],`${k} has no stat row`);assert.ok(g.EFF[k],`${k} has no text`)}}
  const ranks=new Set(Object.keys(g.UQ_FX).map(id=>g.ITEMS[id].uq));
  for(const r of ['mythic','legendary','divine'])assert.ok(ranks.has(r),`no unique effect on a ${r} item`);
});
test('unique effects: a worn unique grants its keystone or rule, also on items found before E2', ()=>{
  const g=game(),st=g.st;for(const k in st.eq)st.eq[k]=null;
  const wear=(id,sl)=>{st.bag=[];g.dropU(id,1,'cellar');const it=st.bag.find(x=>x.id===id);assert.ok(it,`${id} dropped`);st.bag=[];st.eq[sl]=it;return it};
  const base=g.stats();
  wear('pipe','main');let S=g.stats();assert.equal(S.sure,1,'Lead Pipe grants Steady Aim (always hit)');assert.equal(S.crit,0,'no crits with Steady Aim');
  st.eq.main=null;wear('rota','trinket1');S=g.stats();const fx=g.UQ_FX.rota.e;g.UQ_FX.rota.e={};const noSwap=g.stats();g.UQ_FX.rota.e=fx;
  assert.equal(S.acc,noSwap.eva+noSwap.evaCut,'Rota: Accuracy becomes Evasion (before Armour takes its share)');assert.equal(S.eva+S.evaCut,noSwap.acc,'Rota: Evasion becomes Accuracy');
  st.eq.trinket1=null;const old={...wear('socks','feet')};/* an old save item: same id, no new fields */st.eq.feet=old;S=g.stats();
  const without=(()=>{st.eq.feet=null;const s=g.stats();st.eq.feet=old;return s})();
  assert.equal(S.blk,0,'Spider-Silk Socks: no block');assert.ok(S.def>=without.def+Math.round(S.eva*g.UQ_K.eva2def)-1,'Spider-Silk Socks: Evasion adds Armour');
  assert.ok(base.maxHp>0);
});

/* ---------- 23.12.2026: Armour weighs on Evasion ---------- */
test('25% of the hero’s Armour comes off their Evasion, never below 0', ()=>{
  const g=game(),st=g.st;for(const k in st.eq)st.eq[k]=null;
  const wear=(def,eva)=>{st.eq.body={...g.mkItem('plunger',{r:0,il:1}),st:{def,eva},af:[],tag:null};g.resetSC();return g.stats()};
  const bare=wear(0,0),d0=bare.def,e0=bare.eva+bare.evaCut;
  let S=wear(100-d0,50-e0);assert.equal(S.def,100,'Armour itself stays whole');assert.equal(S.eva,25,'100 Armour and 50 Evasion leave 25');assert.equal(S.evaCut,25);
  S=wear(1000-d0,50-e0);assert.equal(S.eva,0,'never below 0');assert.equal(S.evaCut,50);
  const foe={...g.mkFoe('rat',0),acc:20},ch=g.foeHit(foe,S);assert.ok(ch>0&&ch<=.95,'a foe’s hit chance stays sane at 0 Evasion');
});

test('the bot knows FLEE: exported from the game for its kill-time check', ()=>{assert.equal(game().FLEE,90)});

/* ---------- E3 rerolling ---------- */
test('reroll: closed before Big Gaz and before the regions, opens with both', ()=>{
  const g=game();const it=g.mkItem('plunger',{r:5,il:200});g.st.coins=1e9;
  assert.equal(g.rerollOpen(),false,'fresh game');assert.equal(g.rerollItem(it),false,'nothing happens while closed');
  g.st.flags.boss_busstop=1;assert.equal(g.rerollOpen(),false,'Big Gaz alone is not enough (Jeweller comes with the regions)');
  g.st.region='hafenost';assert.equal(g.rerollOpen(),true);
  assert.equal(g.rerollable({...it,u:'mythic'}),false,'legends cannot be rerolled');
  assert.equal(g.rerollable({id:'plunger',r:3,st:{dmg:5}}),false,'items from before affixes cannot be rerolled');
});
test('reroll: price grows with item level, condition and every lock', ()=>{
  const g=game();const a={id:'plunger',r:4,il:100,af:[['beefy',0,5],['steady',0,6]]};
  const c0=g.rerollCost(a);assert.ok(c0>0);
  assert.ok(g.rerollCost({...a,il:300})>c0,'item level');assert.ok(g.rerollCost({...a,r:6})>c0,'condition');
  assert.equal(g.rerollCost({...a,afl:['beefy']}),Math.round(c0*g.REROLL_LOCK),'one lock');
  assert.equal(g.rerollCost({...a,afl:['beefy','steady']}),Math.round(c0*g.REROLL_LOCK**2),'two locks');
});
test('reroll: locked affixes stay, the rest rolls again within the rules, values and coins add up', ()=>{
  const g=game();g.st.flags.boss_busstop=1;g.st.region='hafenost';
  for(let i=0;i<60;i++){const r=4+(i%4),it=g.mkItem(i%2?'plunger':'cardigan',{r,il:120+i*5});if(it.af.length<2)continue;
    const base={...it.st};for(const[k,,v]of it.af){const K=g.AFFIXES[k].k;base[K]=(base[K]||0)-v}
    const lock=it.af[0];it.afl=[lock[0]];const c=g.rerollCost(it);g.st.coins=c+10;
    assert.equal(g.rerollItem(it),true,'reroll works');near(g.st.coins,10,1e-6,'price paid');
    assert.equal(JSON.stringify(it.af[0]),JSON.stringify(lock),'locked affix unchanged');assert.equal(JSON.stringify(it.afl),JSON.stringify([lock[0]]),'lock kept');
    const[a0,a1]=g.RAR[r].af;assert.ok(it.af.length>=Math.max(1,a0)&&it.af.length<=a1,`count ${it.af.length} in ${a0}-${a1}`);
    assert.equal(new Set(it.af.map(a=>a[0])).size,it.af.length,'no affix twice');
    assert.ok(it.af.filter(a=>g.AFFIXES[a[0]].p).length<=g.AF_MAX&&it.af.filter(a=>!g.AFFIXES[a[0]].p).length<=g.AF_MAX,'side limits');
    const want={...base};for(const[k,,v]of it.af){const K=g.AFFIXES[k].k;want[K]=(want[K]||0)+v}
    for(const K of new Set([...Object.keys(want),...Object.keys(it.st)]))near(it.st[K]||0,want[K]||0,.051,`${K}: base + affixes`);
    assert.equal(it.val,g.itemVal(it.st,r),'sell value follows the new values')}
  const it=g.mkItem('plunger',{r:5,il:200});it.afl=it.af.map(a=>a[0]);g.st.coins=1e12;
  assert.equal(g.rerollItem(it),false,'all locked: nothing to reroll');
  delete it.afl;g.st.coins=0;assert.equal(g.rerollItem(it),false,'not enough coins');
});

/* ---------- W1 lodgers (S6 removed the Sunny Days choice) ---------- */
test('lodgers: six per map, every bonus key known', ()=>{
  const g=game();
  for(const M of g.LODGE_MAP){const L=Object.values(g.LODGERS).filter(P=>P.z===M.z);assert.equal(L.length,6,`${M.z} has six lodgers`);
    for(const P of L){assert.ok(P.e||P.g,`${P.n} has a bonus`);for(const k of Object.keys(P.e||{})){assert.ok(g.STAT[k],`${k} has no stat row`);assert.ok(g.EFF[k],`${k} has no text`)}}}
});
test('lodgers: an old 0.131 save past Chair Eileen gets three offers, the old choice gives nothing', ()=>{
  const g=game(),o=JSON.parse(fs.readFileSync(path.join(here,'saves/0131-l215.json'),'utf8'));g.loadSave(o);const st=g.st;
  assert.equal(g.lodgePending().map(M=>M.z).join(),'block,square,street');
  const before=g.stats();
  for(const M of g.LODGE_MAP){const off=g.lodgeOffer(M.z);assert.equal(off.length,3,`${M.z}: three apply`);assert.equal(g.lodgeOffer(M.z).join(),off.join(),'the offer is kept');}
  const sq=g.lodgeOffer('square'),id=sq[0];g.act('lodge','square:'+id);assert.equal(st.lodg.pick.square,id);
  g.act('lodge','square:'+sq[1]);assert.equal(st.lodg.pick.square,id,'the pick is final');
  g.act('lodge','block:not-offered');assert.equal(st.lodg.pick.block,undefined,'only offered lodgers');
  assert.equal(g.lodgePending().length,2);
  assert.ok(before.maxHp>0);
});
test('lodgers: the combat bonus only counts on the lodger’s map', ()=>{
  const g=game(),st=g.st;st.lvl=200;st.flags.boss_toilet=1;st.lodg={pick:{square:'bodo'},offer:{square:['bodo']}};
  st.area='busstop';const on=g.stats();st.area='hall';const off=g.stats();
  assert.ok(on.dmax>off.dmax,'Bodo Bizeps: more damage on the market square');
  st.lodg.pick={square:'fredi'};assert.ok(Math.abs(g.lodgeG('morna')-.08)<1e-9,'Haggling Fredi: cheaper at Morna everywhere');
});
test('lodgers: a finished district frees a flat, whichever side’s end boss fell', ()=>{
  for(const[reg,bosses]of[['hafenost',['h_unionhall','h_darkstore']],['stadtalt',['s_crypt','s_hq']],['hofamstadt',['o_pump','o_pent']],['berggalgen',['b_plenary','b_grants']],['weinburging',['w_green','w_field']]])for(const b of bosses){
    const g=game(),st=g.st;st.lvl=440;st.flags.boss_busstop=1;st.region=reg;
    assert.ok(!g.lodgePending().some(M=>M.z===reg),`${reg}: no flat before the end boss`);
    st.flags['boss_'+b]=1;assert.ok(g.lodgePending().some(M=>M.z===reg),`${reg}: flat after ${b}`);
    const off=g.lodgeOffer(reg);assert.equal(off.length,3);for(const id of off)assert.equal(g.LODGERS[id].z,reg);
    g.act('lodge',reg+':'+off[0]);assert.equal(st.lodg.pick[reg],off[0]);assert.ok(!g.lodgePending().some(M=>M.z===reg));
    const N=g.PAPER.find(P=>P.id==='lodge_'+reg);assert.ok(N.head().includes(g.LODGERS[off[0]].n)&&N.t().includes(g.LODGERS[off[0]].d),'article names the lodger');
    assert.ok(g.cleanDecor(reg).includes('fill="#fff1b0"'),'lit window on the district map')}
  const g=game(),st=g.st;st.lvl=440;st.flags.boss_busstop=1;st.region='hafenost';st.flags.boss_h_unionhall=1;st.lodg={pick:{hafenost:'ruediger'},offer:{}};
  st.area='h_gate';const on=g.stats();st.area='hall';assert.ok(on.dmax>g.stats().dmax,'Rüdiger only helps in Hafenost');
});

/* ---------- A1 city map and bus lines ---------- */
test('city: regions table, only built lines can be picked, after Big Gaz only', ()=>{
  const g=game(),st=g.st;
  const ids=Object.keys(g.REGIONS);assert.equal(ids.length,5,'five regions');
  for(const id of ids){const r=g.REGIONS[id];assert.ok(r.n&&r.d&&r.plan&&r.bye&&r.line>0&&r.lv.length===2,`${id} complete`)}
  assert.equal(new Set(ids.map(id=>g.REGIONS[id].line)).size,5,'every line has its own number');
  assert.equal(g.cityOpen(),false,'closed before Big Gaz');
  assert.equal(g.regionPick('hafenost'),false,'no pick before Big Gaz');assert.equal(st.region,undefined);
  st.flags.boss_busstop=1;assert.equal(g.cityOpen(),true);
  const unbuilt=ids.find(id=>!g.REGIONS[id].built);
  if(unbuilt){assert.equal(g.lineRuns(unbuilt),false,'unbuilt lines do not run');g.act('region',unbuilt);assert.equal(st.region,undefined,'unbuilt region cannot be picked')}
  g.act('region','hafenost');assert.equal(st.region,'hafenost');assert.equal(g.regionOf(),'hafenost');
  assert.equal(g.rerollOpen(),true,'rerolling opens with the region');
  const other=ids.find(id=>id!=='hafenost');g.REGIONS[other].built=1;
  assert.equal(g.lineRuns(other),false,'other lines stop until the region is cleaned up');
  g.act('region',other);assert.equal(st.region,'hafenost','the pick is final');
  g.REGIONS.hafenost.boss=['busstop'];assert.equal(g.regionCleared(),true);assert.equal(g.lineRuns(other),false,'also afterwards: one district per journey while the beta ends there');
});
test('city: old 0.131 save past Big Gaz loads without a region', ()=>{
  const g=game(),o=JSON.parse(fs.readFileSync(path.join(here,'saves/0131-l215.json'),'utf8'));g.loadSave(o);
  assert.equal(g.regionOf(),'');
  const j=JSON.parse(g.saveJson());assert.equal(j.region,undefined);
  g.act('region','hafenost');const g2=game();g2.loadSave(JSON.parse(g.saveJson()));assert.equal(g2.regionOf(),'hafenost','the pick survives save and load');
});

/* ---------- R1 Hafenost: the arrival area at Gate 3 ---------- */
test('Hafenost: Gate 3 opens only after Big Gaz and only on line 5', ()=>{
  const g=game(),st=g.st;assert.ok(g.AR.h_gate,'area exists');assert.equal(g.AR.h_gate.zone,'hafenost');
  assert.equal(g.isOpen('h_gate'),false,'closed at the start');assert.equal(g.regionZoneOpen('hafenost'),false);
  st.flags.boss_busstop=1;assert.equal(g.isOpen('h_gate'),false,'Big Gaz alone does not open it');
  g.act('region','hafenost');assert.equal(g.isOpen('h_gate'),true,'opens with the 5');assert.equal(g.regionZoneOpen('hafenost'),true);
  g.act('zone','hafenost');assert.equal(st.zone,'hafenost','the region map opens');
  g.act('zone','stadtalt');assert.equal(st.zone,'hafenost','other region maps stay shut');
  assert.deepEqual(Array.from(g.areaLv('h_gate')),[230,250],'made for level 230-250');
});
test('Hafenost: foes follow FOE_CURVE above the street, items and legends exist', ()=>{
  const g=game(),M=g.MON,A=g.AR.h_gate;
  for(const[id,w]of A.sp){const m=M[id];assert.ok(m&&!m.boss,id);assert.equal(m.lv,240,`${id} sits at the middle of 230-250`);
   for(const[d]of m.d)assert.ok(g.ITEMS[d],`${id} drops ${d}`)}
  assert.ok(M.parcel.hp>M.commando.hp&&M.parcel.dm[1]>M.commando.dm[1],'commons hit harder than the Roof Garden commons');
  assert.ok(M.hermit.hp>M.parcel.hp*2,'the rare foe is much tougher');
  for(const u of A.uq)assert.ok(g.ITEMS[u]&&g.ITEMS[u].uq,`legend ${u}`);
  assert.ok(g.ITEM_IL.hivis>=230,'Gate 3 loot has a region item level');
});
test('Hafenost: old 0.131 save keeps loading and gets no region areas by itself', ()=>{
  const g=game(),o=JSON.parse(fs.readFileSync(path.join(here,'saves/0131-l215.json'),'utf8'));g.loadSave(o);
  assert.equal(g.isOpen('h_gate'),false);g.act('zone','hafenost');assert.notEqual(g.st.zone,'hafenost');
});

/* ---------- R2 Stadtalt part 1: the line 1 and Cathedral Square ---------- */
test('Stadtalt: the 1 runs, Cathedral Square opens only on line 1 after Big Gaz', ()=>{
  const g=game(),st=g.st,R=g.REGIONS.stadtalt;assert.equal(R.built,1,'the 1 runs');assert.ok(!R.wip,'no longer marked as still being built (R2 part 10)');assert.deepEqual(Array.from(R.boss),['s_crypt','s_hq']);
  const A=g.AR.s_dom;assert.ok(A&&A.zone==='stadtalt'&&A.reg==='stadtalt'&&A.from==='bus','arrival area on the Stadtalt map');
  assert.deepEqual(Array.from(g.areaLv('s_dom')),[230,250],'made for level 230-250 like Gate 3');
  assert.equal(g.isOpen('s_dom'),false);st.flags.boss_busstop=1;assert.equal(g.isOpen('s_dom'),false,'Big Gaz alone does not open it');
  g.act('region','stadtalt');assert.equal(st.region,'stadtalt');assert.equal(g.isOpen('s_dom'),true,'opens with the 1');
  assert.equal(g.isOpen('h_gate'),false,'Hafenost stays shut on line 1');assert.equal(g.lineRuns('hafenost'),false);
  g.act('zone','stadtalt');assert.equal(st.zone,'stadtalt','the Stadtalt map opens');
  assert.ok(g.REGION_BUS.stadtalt&&g.REGION_SIGNS.stadtalt.length,'bus stop and signs on the map');
  st.ak.s_dom=A.goal;g.story('s_dom');assert.deepEqual([...g.birzerBuys('stadtalt').map(b=>b.at)],['s_dom'],'Mrs Birzer buys her first house');
});
test('Stadtalt: Cathedral Square foes, loot and legends match Gate 3 in shape', ()=>{
  const g=game(),M=g.MON,A=g.AR.s_dom,H=g.AR.h_gate;
  assert.deepEqual(A.sp.map(x=>x[1]),H.sp.map(x=>x[1]),'same spawn weights as Gate 3');
  A.sp.forEach(([id],i)=>{const m=M[id],h=M[H.sp[i][0]];assert.ok(m&&!m.boss,id);assert.equal(m.lv,240);
   assert.equal(m.hp,h.hp,`${id} as tough as ${h.n}`);assert.deepEqual(m.dm,h.dm);
   for(const[d]of m.d){assert.ok(g.ITEMS[d],`${id} drops ${d}`);assert.ok(g.ITEM_IL[d]>=230,`${d} has a district item level`)}});
  assert.ok(M.sausagestand.el&&M.gargoyle.el,'element foes as in Hafenost');
  for(const u of A.uq)assert.ok(g.ITEMS[u]&&g.ITEMS[u].uq,`legend ${u}`);
  assert.equal(g.ITEMS.flagpole2h.th,1,'a real two-hander');
});

/* ---------- R2 Stadtalt part 12: the Guided Tour district set ---------- */
test('Stadtalt: the Guided Tour set drops in every Stadtalt area, nowhere else, and gets sockets', ()=>{
  const g=game(),S=g.SET_BY.guided;assert.ok(S,'set exists');assert.equal(S.reg,'stadtalt');assert.equal(S.items.length,8);
  const slots=Array.from(S.items,i=>g.ITEMS[i].sl).sort();assert.deepEqual(slots,['body','feet','head','legs','main','neck','off','trinket']);
  for(const A of g.AREAS.filter(A=>A.zone==='stadtalt'))for(const i of S.items)assert.ok(g.setPieces(A.id).includes(i),`${i} drops in ${A.id}`);
  for(const A of g.AREAS.filter(A=>A.zone!=='stadtalt'))assert.ok(!S.items.some(i=>g.setPieces(A.id).includes(i)),`not in ${A.id}`);
  for(const i of S.items){assert.ok(g.GEM_SOCK_ITEM[i],`${i} has a socket`);assert.equal(g.SET_OF[i].id,'guided')}
  /* same strength as Dock Crew: stat points per slot within 10% */
  const D=g.SET_BY.dock,sum=id=>{const o=g.ITEMS[id].st;return(o.hp||0)/5+(o.def||0)+(o.eva||0)+(o.acc||0)+(o.dmg||0)};
  for(let k=0;k<8;k++){const a=sum(S.items[k]),b=sum(D.items[k]);assert.ok(Math.abs(a-b)<=b*.1,`${S.items[k]} ${a} vs ${D.items[k]} ${b}`)}
});

/* ---------- R3 Hofamstadt part 12: the Flood Committee district set ---------- */
test('Hofamstadt: the Flood Committee set drops in every Hofamstadt area, nowhere else, and gets sockets', ()=>{
  const g=game(),S=g.SET_BY.flood;assert.ok(S,'set exists');assert.equal(S.reg,'hofamstadt');assert.equal(S.items.length,8);
  const slots=Array.from(S.items,i=>g.ITEMS[i].sl).sort();assert.deepEqual(slots,['body','feet','head','legs','main','neck','off','trinket']);
  for(const A of g.AREAS.filter(A=>A.zone==='hofamstadt'))for(const i of S.items)assert.ok(g.setPieces(A.id).includes(i),`${i} drops in ${A.id}`);
  for(const A of g.AREAS.filter(A=>A.zone!=='hofamstadt'))assert.ok(!S.items.some(i=>g.setPieces(A.id).includes(i)),`not in ${A.id}`);
  for(const i of S.items){assert.ok(g.GEM_SOCK_ITEM[i],`${i} has a socket`);assert.equal(g.SET_OF[i].id,'flood')}
  /* same strength as Dock Crew: stat points per slot within 10% */
  const D=g.SET_BY.dock,sum=id=>{const o=g.ITEMS[id].st;return(o.hp||0)/5+(o.def||0)+(o.eva||0)+(o.acc||0)+(o.dmg||0)};
  for(let k=0;k<8;k++){const a=sum(S.items[k]),b=sum(D.items[k]);assert.ok(Math.abs(a-b)<=b*.1,`${S.items[k]} ${a} vs ${D.items[k]} ${b}`)}
});

/* ---------- R4 Berggalgen part 12: the Fire Drill district set ---------- */
test('Berggalgen: the Fire Drill set drops in every Berggalgen area, nowhere else, and gets sockets', ()=>{
  const g=game(),S=g.SET_BY.drill;assert.ok(S,'set exists');assert.equal(S.reg,'berggalgen');assert.equal(S.items.length,8);
  const slots=Array.from(S.items,i=>g.ITEMS[i].sl).sort();assert.deepEqual(slots,['body','feet','head','legs','main','neck','off','trinket']);
  for(const A of g.AREAS.filter(A=>A.zone==='berggalgen'))for(const i of S.items)assert.ok(g.setPieces(A.id).includes(i),`${i} drops in ${A.id}`);
  for(const A of g.AREAS.filter(A=>A.zone!=='berggalgen'))assert.ok(!S.items.some(i=>g.setPieces(A.id).includes(i)),`not in ${A.id}`);
  for(const i of S.items){assert.ok(g.GEM_SOCK_ITEM[i],`${i} has a socket`);assert.equal(g.SET_OF[i].id,'drill');assert.ok(g.ART.icons[g.ICON_OF[i]],`${i} has an icon`)}
  /* same strength as Dock Crew: stat points per slot within 10% */
  const D=g.SET_BY.dock,sum=id=>{const o=g.ITEMS[id].st;return(o.hp||0)/5+(o.def||0)+(o.eva||0)+(o.acc||0)+(o.dmg||0)};
  for(let k=0;k<8;k++){const a=sum(S.items[k]),b=sum(D.items[k]);assert.ok(Math.abs(a-b)<=b*.1,`${S.items[k]} ${a} vs ${D.items[k]} ${b}`)}
});

/* ---------- R5 Weinburging part 12: the Street Party district set ---------- */
test('Weinburging: the Street Party set drops in every Weinburging area, nowhere else, and gets sockets', ()=>{
  const g=game(),S=g.SET_BY.street;assert.ok(S,'set exists');assert.equal(S.reg,'weinburging');assert.equal(S.items.length,8);
  const slots=Array.from(S.items,i=>g.ITEMS[i].sl).sort();assert.deepEqual(slots,['body','feet','head','legs','main','neck','off','trinket']);
  for(const A of g.AREAS.filter(A=>A.zone==='weinburging'))for(const i of S.items)assert.ok(g.setPieces(A.id).includes(i),`${i} drops in ${A.id}`);
  for(const A of g.AREAS.filter(A=>A.zone!=='weinburging'))assert.ok(!S.items.some(i=>g.setPieces(A.id).includes(i)),`not in ${A.id}`);
  for(const i of S.items){assert.ok(g.GEM_SOCK_ITEM[i],`${i} has a socket`);assert.equal(g.SET_OF[i].id,'street');assert.ok(g.ART.icons[g.ICON_OF[i]],`${i} has an icon`)}
  /* same strength as Dock Crew: stat points per slot within 10% */
  const D=g.SET_BY.dock,sum=id=>{const o=g.ITEMS[id].st;return(o.hp||0)/5+(o.def||0)+(o.eva||0)+(o.acc||0)+(o.dmg||0)};
  for(let k=0;k<8;k++){const a=sum(S.items[k]),b=sum(D.items[k]);assert.ok(Math.abs(a-b)<=b*.1,`${S.items[k]} ${a} vs ${D.items[k]} ${b}`)}
});

test('Dock Crew: pieces saved under the old generated ids load as the real items', ()=>{
  const g=game(),S=g.SET_BY.dock;assert.deepEqual(Array.from(S.items),['dockhat','twistkey','containerdoor','dockjacket','docktrousers','quayboots','portpass','shacklepin']);
  assert.ok(g.ITEMS.dockjacket.st.hp>=50,'real values, not 1 point');
  const o=JSON.parse(g.saveJson());o.bag=[{uid:7,id:'dock_body',r:0,st:{hp:1},n:'dockjacket',il:240,af:[],val:.03,set:'dock'}];o.found={'dock_body:0':1};
  g.loadSave(o);const it=g.st.bag.find(i=>i.uid===7);assert.ok(it,'kept');assert.equal(it.id,'dockjacket');assert.equal(it.n,'Dock Crew Hi-Vis Jacket');assert.ok(g.st.found['dockjacket:0']);
});

/* ---------- R2 Stadtalt part 2: the two old-town factions and their first areas ---------- */
test('Stadtalt factions: Heritage Society and Holiday Let Syndicate, each with leader, perks, three bosses and its own first area', ()=>{
  const g=game(),F=g.FACTIONS,ids=g.factionsOf('stadtalt');
  assert.deepEqual(ids.sort(),['heritage','syndicate']);
  assert.equal(g.facRival('heritage'),'syndicate');assert.equal(g.facRival('syndicate'),'heritage');assert.equal(g.facRival('union'),'mgmt','Hafenost pairs unchanged');
  for(const k of ids){const f=F[k];assert.ok(f.n&&f.lead&&f.d&&f.perks.length>=3,`${k} complete`);assert.equal(f.bosses.length,3);
   const A=g.AR[f.area];assert.ok(A&&A.zone==='stadtalt'&&A.reg==='stadtalt'&&A.fac===k,`${k} has its area`);assert.equal(A.from,'s_dom');assert.deepEqual(Array.from(g.areaLv(A.id)),[250,270]);
   assert.ok(g.WHO[f.s],`${f.s} has a name for portraits`);assert.ok(g.facFx(k).length>=3,'perk lines for the wiki')}
  const C=g.CUTS.s_dom;assert.ok(C&&C.length>=4,'intro cutscene for both factions');
  assert.ok(C.some(p=>p.t.includes(F.heritage.lead))&&C.some(p=>p.t.includes(F.syndicate.lead)),'both leaders speak');
});
test('Stadtalt factions: both first areas open once Cathedral Square is cleared; foes match the Hafenost faction areas in shape', ()=>{
  const g=game(),st=g.st,M=g.MON;st.flags.boss_busstop=1;g.act('region','stadtalt');
  assert.equal(g.isOpen('s_museum'),false);assert.equal(g.isOpen('s_keybox'),false);
  st.ak.s_dom=g.AR.s_dom.goal;g.story('s_dom');
  assert.equal(g.isOpen('s_museum'),true);assert.equal(g.isOpen('s_keybox'),true);assert.equal(g.isOpen('h_canteen'),false,'Hafenost stays shut');
  assert.ok((st.csq||[]).includes('s_dom'),'faction intro queued');
  for(const[id,h]of [['s_museum','h_canteen'],['s_keybox','h_office']]){const A=g.AR[id],H=g.AR[h];
   assert.deepEqual(A.sp.map(x=>x[1]),H.sp.map(x=>x[1]),`${id}: same spawn weights as ${h}`);
   A.sp.forEach(([m],i)=>{const f=M[m],o=M[H.sp[i][0]];assert.ok(f&&!f.boss,m);assert.equal(f.lv,260);assert.equal(f.hp,o.hp,`${m} as tough as ${o.n}`);assert.deepEqual(f.dm,o.dm);
    assert.ok(f.mt,`${m} drops materials`);for(const[d]of f.d){assert.ok(g.ITEMS[d],`${m} drops ${d}`);assert.ok(g.ITEM_IL[d]>=250,`${d} has a district item level`)}});
   for(const u of A.uq)assert.ok(g.ITEMS[u]&&g.ITEMS[u].uq,`legend ${u}`);
   st.ak[id]=A.goal;g.story(id)}
  assert.equal(g.ITEMS.halberd2h.th,1);assert.equal(g.ITEMS.suitcase2h.th,1);
  assert.deepEqual([...g.birzerBuys('stadtalt').map(b=>b.at)],['s_dom','s_museum','s_keybox'],'Mrs Birzer buys in both faction areas');
});
/* ---------- R2 Stadtalt part 3: the factions' second areas (270-290) ---------- */
test('Stadtalt part 3: the Stone Bridge and the Old Market Hall open behind each faction area and match The Picket Line / Cold Store', ()=>{
  const g=game(),st=g.st,M=g.MON;st.flags.boss_busstop=1;g.act('region','stadtalt');
  for(const id of['s_dom','s_museum','s_keybox']){st.ak[id]=g.AR[id].goal;g.story(id)}
  for(const[id,prev,h,fac]of [['s_bridge','s_museum','h_picket','heritage'],['s_markthall','s_keybox','h_coldstore','syndicate']]){const A=g.AR[id],H=g.AR[h];
   assert.ok(A.zone==='stadtalt'&&A.reg==='stadtalt'&&A.fac===fac,`${id} belongs to ${fac}`);assert.equal(A.from,prev);
   assert.deepEqual(Array.from(g.areaLv(id)),[270,290]);assert.equal(g.isOpen(id),true,`${id} open after ${prev}`);
   assert.deepEqual(A.sp.map(x=>x[1]),H.sp.map(x=>x[1]),`${id}: same spawn weights as ${h}`);
   A.sp.forEach(([m],i)=>{const f=M[m],o=M[H.sp[i][0]];assert.ok(f&&!f.boss,m);assert.equal(f.lv,280);assert.equal(f.hp,o.hp,`${m} as tough as ${o.n}`);assert.deepEqual(f.dm,o.dm);
    assert.equal(f.act,o.act);assert.ok(f.mt,`${m} drops materials`);for(const[d]of f.d){assert.ok(g.ITEMS[d],`${m} drops ${d}`);assert.ok(g.ITEM_IL[d]>=270,`${d} has a district item level`)}});
   for(const u of A.uq)assert.ok(g.ITEMS[u]&&g.ITEMS[u].uq,`legend ${u}`);
   st.ak[id]=A.goal;g.story(id)}
  assert.deepEqual([...g.birzerBuys('stadtalt').map(b=>b.at)],['s_dom','s_museum','s_keybox','s_bridge','s_markthall']);
  assert.equal(g.isOpen('h_picket'),false,'Hafenost stays shut');
});

/* ---------- R5 Weinburging part 1: the line 11 and the new estate ---------- */
test('Weinburging: the 11 runs, the Fresh Turf Stop opens only on line 11 after Big Gaz', ()=>{
  const g=game(),st=g.st,R=g.REGIONS.weinburging;assert.equal(R.built,1,'the 11 runs');assert.ok(!R.wip,'no longer marked as still being built (R5 part 10)');assert.deepEqual(Array.from(R.boss),['w_green','w_field']);
  const A=g.AR.w_turf;assert.ok(A&&A.zone==='weinburging'&&A.reg==='weinburging'&&A.from==='bus','arrival area on the Weinburging map');
  assert.deepEqual(Array.from(g.areaLv('w_turf')),[230,250],'made for level 230-250 like Gate 3');
  assert.equal(g.isOpen('w_turf'),false);st.flags.boss_busstop=1;assert.equal(g.isOpen('w_turf'),false,'Big Gaz alone does not open it');
  g.act('region','weinburging');assert.equal(st.region,'weinburging');assert.equal(g.isOpen('w_turf'),true,'opens with the 11');
  for(const id of['h_gate','s_dom','o_swan','b_campus'])assert.equal(g.isOpen(id),false,`${id} stays shut on line 11`);assert.equal(g.lineRuns('berggalgen'),false);
  g.act('zone','weinburging');assert.equal(st.zone,'weinburging','the Weinburging map opens');
  assert.ok(g.REGION_BUS.weinburging&&g.REGION_SIGNS.weinburging.length,'bus stop and signs on the map');
  assert.ok(g.BG.w_turf&&g.BGW.w_turf,'a stage in both sizes');
  st.ak.w_turf=A.goal;g.story('w_turf');assert.deepEqual([...g.birzerBuys('weinburging').map(b=>b.at)],['w_turf'],'Mrs Birzer buys the turning loop');
});
test('Weinburging: Fresh Turf foes, loot and legends match Gate 3 in shape', ()=>{
  const g=game(),M=g.MON,A=g.AR.w_turf,H=g.AR.h_gate;
  assert.deepEqual(A.sp.map(x=>x[1]),H.sp.map(x=>x[1]),'same spawn weights as Gate 3');
  A.sp.forEach(([id],i)=>{const m=M[id],h=M[H.sp[i][0]];assert.ok(m&&!m.boss,id);assert.equal(m.lv,240);
   assert.equal(m.hp,h.hp,`${id} as tough as ${h.n}`);assert.deepEqual(m.dm,h.dm);
   for(const[d]of m.d){assert.ok(g.ITEMS[d],`${id} drops ${d}`);assert.ok(g.ITEM_IL[d]>=230,`${d} has a district item level`);assert.ok(g.sockN({id:d})>=1,`${d} has a socket`)}});
  assert.ok(M.weedburner.el&&M.solargnome.el,'element foes as in Hafenost');
  for(const u of A.uq)assert.ok(g.ITEMS[u]&&g.ITEMS[u].uq,`legend ${u}`);
  assert.equal(g.ITEMS.fencepost2h.th,1,'a real two-hander');
});
/* ---------- R5 Weinburging part 2: the two estate factions and their first areas ---------- */
test('Weinburging factions: Residents’ Association and Show Home Developers, each with leader, perks, three bosses and its own first area', ()=>{
  const g=game(),F=g.FACTIONS,ids=g.factionsOf('weinburging');
  assert.deepEqual(ids.sort(),['developers','residents']);
  assert.equal(g.facRival('residents'),'developers');assert.equal(g.facRival('developers'),'residents');assert.equal(g.facRival('collective'),'labadmin','Berggalgen pairs unchanged');
  for(const k of ids){const f=F[k];assert.ok(f.n&&f.lead&&f.d&&f.perks.length>=3,`${k} complete`);assert.equal(f.bosses.length,3);
   const A=g.AR[f.area];assert.ok(A&&A.zone==='weinburging'&&A.reg==='weinburging'&&A.fac===k,`${k} has its area`);assert.equal(A.from,'w_turf');assert.deepEqual(Array.from(g.areaLv(A.id)),[250,270]);
   assert.ok(g.BG[A.id]&&g.BGW[A.id],`${A.id}: a stage in both sizes`);
   assert.ok(g.WHO[f.s],`${f.s} has a name for portraits`);assert.ok(g.facFx(k).length>=3,'perk lines for the wiki')}
  const C=g.CUTS.w_turf;assert.ok(C&&C.length>=4,'intro cutscene for both factions');
  assert.ok(C.some(p=>p.t.includes(F.residents.lead))&&C.some(p=>p.t.includes(F.developers.lead)),'both leaders speak');
});
test('Weinburging factions: both first areas open once the square is cleared; foes match the Hafenost faction areas in shape', ()=>{
  const g=game(),st=g.st,M=g.MON;st.flags.boss_busstop=1;g.act('region','weinburging');
  assert.equal(g.isOpen('w_hedge'),false);assert.equal(g.isOpen('w_show'),false);
  st.ak.w_turf=g.AR.w_turf.goal;g.story('w_turf');
  assert.equal(g.isOpen('w_hedge'),true);assert.equal(g.isOpen('w_show'),true);assert.equal(g.isOpen('b_kitchen'),false,'Berggalgen stays shut');
  assert.ok((st.csq||[]).includes('w_turf'),'faction intro queued');
  for(const[id,h]of [['w_hedge','h_canteen'],['w_show','h_office']]){const A=g.AR[id],H=g.AR[h];
   assert.deepEqual(A.sp.map(x=>x[1]),H.sp.map(x=>x[1]),`${id}: same spawn weights as ${h}`);
   A.sp.forEach(([m],i)=>{const f=M[m],o=M[H.sp[i][0]];assert.ok(f&&!f.boss,m);assert.equal(f.lv,260);assert.equal(f.hp,o.hp,`${m} as tough as ${o.n}`);assert.deepEqual(f.dm,o.dm);
    assert.ok(f.mt,`${m} drops materials`);for(const[d]of f.d){assert.ok(g.ITEMS[d],`${m} drops ${d}`);assert.ok(g.ITEM_IL[d]>=250,`${d} has a district item level`);assert.ok(g.sockN({id:d})>=1,`${d} has a socket`)}});
   for(const u of A.uq)assert.ok(g.ITEMS[u]&&g.ITEMS[u].uq,`legend ${u}`);
   st.ak[id]=A.goal;g.story(id)}
  assert.equal(g.ITEMS.longtrimmer2h.th,1);assert.equal(g.ITEMS.salesign2h.th,1);
  assert.deepEqual([...g.birzerBuys('weinburging').map(b=>b.at)],['w_turf','w_hedge','w_show'],'Mrs Birzer buys in both faction areas');
});
/* ---------- R5 Weinburging part 3: the factions' second areas (270-290) ---------- */
test('Weinburging part 3: the Bin Shed and Phase Two open behind each faction area and match The Picket Line / Cold Store', ()=>{
  const g=game(),st=g.st,M=g.MON;st.flags.boss_busstop=1;g.act('region','weinburging');
  st.ak.w_turf=g.AR.w_turf.goal;g.story('w_turf');
  for(const[id,prev,h,fac]of [['w_bins','w_hedge','h_picket','residents'],['w_shell','w_show','h_coldstore','developers']]){const A=g.AR[id],H=g.AR[h];
   assert.equal(g.isOpen(id),false,`${id} shut before ${prev}`);st.ak[prev]=g.AR[prev].goal;g.story(prev);
   assert.ok(A.zone==='weinburging'&&A.reg==='weinburging'&&A.fac===fac,`${id} belongs to ${fac}`);assert.equal(A.from,prev);
   assert.deepEqual(Array.from(g.areaLv(id)),[270,290]);assert.equal(g.isOpen(id),true,`${id} open after ${prev}`);
   assert.ok(g.BG[id]&&g.BGW[id],`${id}: a stage in both sizes`);
   assert.deepEqual(A.sp.map(x=>x[1]),H.sp.map(x=>x[1]),`${id}: same spawn weights as ${h}`);
   A.sp.forEach(([m],i)=>{const f=M[m],o=M[H.sp[i][0]];assert.ok(f&&!f.boss,m);assert.equal(f.lv,280);assert.equal(f.hp,o.hp,`${m} as tough as ${o.n}`);assert.deepEqual(f.dm,o.dm);
    assert.equal(f.act,o.act);assert.ok(f.mt,`${m} drops materials`);for(const[d]of f.d){assert.ok(g.ITEMS[d],`${m} drops ${d}`);assert.ok(g.ITEM_IL[d]>=270,`${d} has a district item level`);assert.ok(g.sockN({id:d})>=1,`${d} has a socket`)}});
   for(const u of A.uq)assert.ok(g.ITEMS[u]&&g.ITEMS[u].uq,`legend ${u}`);
   st.ak[id]=A.goal;g.story(id)}
  assert.deepEqual([...g.birzerBuys('weinburging').map(b=>b.at)],['w_turf','w_hedge','w_show','w_bins','w_shell']);
  assert.equal(g.isOpen('h_picket'),false,'Hafenost stays shut');assert.equal(g.isOpen('b_lecture'),false,'Berggalgen stays shut');
});
/* ---------- R5 Weinburging part 4: the first minibosses decide the side ---------- */
test('Weinburging part 4: Roswitha and Torsten guard the second faction areas like Brunhilde and Kevin, beating one joins the other side', ()=>{
  const start=()=>{const g=game(),st=g.st;st.flags.boss_busstop=1;g.act('region','weinburging');
   for(const id of['w_turf','w_hedge','w_show','w_bins','w_shell']){st.ak[id]=g.AR[id].goal;g.story(id)}st.bossCD=0;return g};
  const g=start(),st=g.st,M=g.MON;
  assert.equal(g.AR.w_bins.boss,'roswitha');assert.equal(g.AR.w_shell.boss,'torsten');
  for(const[k,h]of[['roswitha','brunhilde'],['torsten','kevin']]){const m=M[k],o=M[h];assert.equal(m.boss,1);assert.equal(m.lv,290);
   assert.equal(m.hp,o.hp,`${k} as tough as ${h}`);assert.deepEqual(m.dm,o.dm);assert.equal(m.acc,o.acc);assert.equal(m.eva,o.eva);
   for(const x of Object.values(m.mech))assert.ok(x.d,`${k} explains its own mechanic on the boss card`);
   for(const[d]of m.d)assert.ok(g.ITEMS[d],`${k} drops ${d}`)}
  assert.ok(g.bossReady(g.AR.w_bins)&&g.bossReady(g.AR.w_shell),'both ready before the choice');
  g.factionJoin(g.AR.w_bins);assert.equal(st.fac,'developers','beat Roswitha: the Show Home Developers take you on');
  assert.equal(g.bossReady(g.AR.w_shell),false,'Torsten is on your side now');assert.equal(g.bossReady(g.AR.w_bins),true,'Roswitha can be fought again');
  st.flags.hedgewarden=1;assert.ok(g.birzerBuys('weinburging').some(b=>b.at==='hedgewarden'),'Mrs Birzer buys the playground');
  assert.equal(g.regionCleared(),false,'a miniboss does not clear the district');
  const g2=start();g2.factionJoin(g2.AR.w_shell);assert.equal(g2.st.fac,'residents','beat Torsten: the Residents’ Association takes you on');
  assert.equal(g2.bossReady(g2.AR.w_bins),false,'Roswitha is on your side now');
});
/* ---------- R5 Weinburging part 5: the grounds against the beaten faction (290-320) ---------- */
test('Weinburging part 5: the Quiet Playground and Plots 41 to 96 open only for the side that beat their miniboss, shaped like the quay and Hall B', ()=>{
  const g=game(),st=g.st,M=g.MON;st.flags.boss_busstop=1;g.act('region','weinburging');
  for(const id of['w_turf','w_hedge','w_show','w_bins','w_shell']){st.ak[id]=g.AR[id].goal;g.story(id)}
  for(const[id,vs,from,h]of[['w_play','residents','w_bins','h_quay'],['w_plots','developers','w_shell','h_sort']]){const A=g.AR[id],H=g.AR[h];
   assert.equal(A.vs,vs);assert.equal(A.fac,vs);assert.equal(A.from,from);assert.equal(A.zone,'weinburging');assert.equal(A.reg,'weinburging');assert.equal(A.goal,g.AR.b_hill.goal);assert.deepEqual(Array.from(g.areaLv(id)),[290,320]);
   assert.ok(g.BG[id]&&g.BGW[id],`${id}: a stage in both sizes`);
   assert.deepEqual(A.sp.map(x=>x[1]),H.sp.map(x=>x[1]),`${id}: same spawn weights as ${h}`);
   A.sp.forEach(([m],i)=>{const f=M[m],o=M[H.sp[i][0]];assert.ok(f&&!f.boss,m);assert.equal(f.lv,305);assert.equal(f.hp,o.hp,`${m} as tough as ${o.n}`);assert.deepEqual(f.dm,o.dm);
    assert.equal(f.act,o.act);assert.ok(f.mt,`${m} drops materials`);for(const[d]of f.d){assert.ok(g.ITEMS[d],`${m} drops ${d}`);assert.ok(g.ITEM_IL[d]>=290,`${d} has a district item level`);assert.ok(g.sockN({id:d})>=1,`${d} has a socket`)}});
   for(const u of A.uq)assert.ok(g.ITEMS[u]&&g.ITEMS[u].uq,`legend ${u}`)}
  assert.equal(g.ITEMS.seesawbeam2h.th,1);assert.equal(g.ITEMS.rangingrod2h.th,1);
  assert.equal(g.isOpen('w_play'),false,'closed before any miniboss');assert.equal(g.isOpen('w_plots'),false);
  /* beat Roswitha -> the developers -> the residents' playground opens, the developers' plots stay shut */
  st.flags.boss_w_bins=1;g.factionJoin(g.AR.w_bins);assert.equal(st.fac,'developers');
  assert.equal(g.isOpen('w_play'),true);assert.equal(g.isOpen('w_plots'),false);
  st.ak.w_play=g.AR.w_play.goal;g.story('w_play');assert.ok(g.birzerBuys('weinburging').some(b=>b.at==='w_play'),'Mrs Birzer buys the dragon');
  /* the other way round */
  delete st.flags.boss_w_bins;st.fac=null;st.flags.boss_w_shell=1;g.factionJoin(g.AR.w_shell);assert.equal(st.fac,'residents');
  assert.equal(g.isOpen('w_plots'),true);assert.equal(g.isOpen('w_play'),false);
});
/* ---------- R5 Weinburging part 6: the second grounds against the beaten faction (320-360) ---------- */
test('Weinburging part 6: the Community Room and the Signing Room follow the playground and the plots, shaped like the ship and the van depot', ()=>{
  const g=game(),st=g.st,M=g.MON;st.flags.boss_busstop=1;g.act('region','weinburging');
  for(const id of['w_turf','w_hedge','w_show','w_bins','w_shell']){st.ak[id]=g.AR[id].goal;g.story(id)}
  for(const[id,vs,from,h]of[['w_room','residents','w_play','h_ship'],['w_sign','developers','w_plots','h_depot']]){const A=g.AR[id],H=g.AR[h];
   assert.equal(A.vs,vs);assert.equal(A.fac,vs);assert.equal(A.from,from);assert.equal(A.zone,'weinburging');assert.deepEqual(Array.from(g.areaLv(id)),[320,360]);
   assert.equal(A.goal,H.goal);assert.ok(g.BG[id]&&g.BGW[id],`${id}: a stage in both sizes`);
   assert.deepEqual(A.sp.map(x=>x[1]),H.sp.map(x=>x[1]),`${id}: same spawn weights as ${h}`);
   A.sp.forEach(([m],i)=>{const f=M[m],o=M[H.sp[i][0]];assert.ok(f&&!f.boss,m);assert.equal(f.lv,340);assert.equal(f.hp,o.hp,`${m} as tough as ${o.n}`);assert.deepEqual(f.dm,o.dm);
    assert.equal(f.act,o.act);assert.equal(f.tp,o.tp);assert.ok(f.mt,`${m} drops materials`);assert.ok(g.ART.mon[m],`${m} has a small sprite`);
    for(const[d]of f.d){assert.ok(g.ITEMS[d],`${m} drops ${d}`);assert.ok(g.ITEM_IL[d]>=320,`${d} has a district item level`);assert.ok(g.sockN({id:d})>=1,`${d} has a socket`)}});
   for(const u of A.uq)assert.ok(g.ITEMS[u]&&g.ITEMS[u].uq,`legend ${u}`)}
  /* beat Roswitha -> the developers -> the community room opens after the playground, the signing room stays shut */
  st.flags.boss_w_bins=1;g.factionJoin(g.AR.w_bins);assert.equal(st.fac,'developers');
  assert.equal(g.isOpen('w_room'),false,'not before the playground is cleared');
  st.ak.w_play=g.AR.w_play.goal;g.story('w_play');assert.equal(g.isOpen('w_room'),true);assert.equal(g.isOpen('w_sign'),false);
  st.ak.w_room=g.AR.w_room.goal;g.story('w_room');assert.ok(g.birzerBuys('weinburging').some(b=>b.at==='w_room'),'Mrs Birzer buys the community room');
  /* the other way round */
  delete st.flags.boss_w_bins;st.fac=null;st.flags.boss_w_shell=1;g.factionJoin(g.AR.w_shell);assert.equal(st.fac,'residents');
  st.ak.w_plots=g.AR.w_plots.goal;g.story('w_plots');assert.equal(g.isOpen('w_sign'),true);assert.equal(g.isOpen('w_room'),false);
});
/* ---------- R5 Weinburging part 7: the second minibosses (~360) ---------- */
test('Weinburging part 7: the General Meeting and the Repayment Plan guard the second grounds like the twins and the optimiser', ()=>{
  const g=game(),M=g.MON;
  assert.equal(g.AR.w_room.boss,'generalmeeting');assert.equal(g.AR.w_sign.boss,'repaymentplan');
  for(const[k,h]of[['generalmeeting','twins'],['repaymentplan','optimiser']]){const m=M[k],o=M[h];assert.equal(m.boss,1);assert.equal(m.lv,360,`${k} shows level 360`);
   assert.equal(m.hp,o.hp,`${k} as tough as ${h}`);assert.deepEqual(m.dm,o.dm);assert.ok(!m.el,'bosses carry no element');
   for(const[d]of m.d)assert.ok(g.ITEMS[d],`${k} drops ${d}`);assert.ok(g.ART.mon[m.s],`${k} has a sprite`)}
  assert.deepEqual(Array.from(g.areaLv('w_room',0,1)),[360,370]);assert.deepEqual(Array.from(g.areaLv('w_sign',0,1)),[360,370]);
  /* the mechanics speak in their own words */
  const st=g.st,S=g.stats(),egm=M.generalmeeting,plan=M.repaymentplan;
  st.hp=1e9;const c={ehp:plan.hp,et:0,mr:plan.mech.route.every};g.bossMech(S,plan,c,.1);const d1=1e9-st.hp;
  assert.ok(d1>0);assert.match(c.el,/Instalment due/);
  st.hp=1e9;const c2={ehp:plan.hp,et:0,mr:plan.mech.route.every};g.bossMech({...S,resC:.75},plan,c2,.1);assert.ok(1e9-st.hp<d1,'cold resistance helps');
  const c3={ehp:Math.floor(egm.hp*.49),et:0};g.bossMech(S,egm,c3,.1);assert.equal(c3.tw,1);assert.match(c3.el,/Any other business/);
  const c4={ehp:1,et:0,tw:1,twd:.05};g.bossMech(S,egm,c4,.1);assert.equal(c4.twd,0);assert.match(c4.el,/speakers/);
  /* beat Roswitha -> the Show Home Developers: the meeting (Residents' Association ground) is your fight */
  st.flags.boss_busstop=1;g.act('region','weinburging');
  for(const a of ['w_turf','w_hedge','w_show','w_bins','w_shell','w_play'])st.ak[a]=g.AR[a].goal;
  g.factionJoin(g.AR.w_bins);assert.equal(st.fac,'developers');
  assert.equal(g.bossReady(g.AR.w_room),false,'community room not cleared yet');st.ak.w_room=g.AR.w_room.goal;st.bossCD=0;
  assert.equal(g.bossReady(g.AR.w_room),true,'the meeting is ready');assert.equal(g.facAlly(g.AR.w_room),false);
  st.flags.generalmeeting=1;assert.ok(g.birzerBuys('weinburging').some(b=>b.at==='generalmeeting'),'Mrs Birzer buys number 1a');
  assert.equal(g.diarySide(g.DIARY.find(e=>e.id==='generalmeeting')).id,'generalmeeting');
});
/* ---------- R5 Weinburging part 8: the third grounds against the beaten faction (360-400) ---------- */
test('Weinburging part 8: the Neighbourhood Watch and the Topping-Out open behind the second minibosses, shaped like the social club and the Cloud', ()=>{
  const g=game(),st=g.st,M=g.MON;st.flags.boss_busstop=1;g.act('region','weinburging');
  for(const id of['w_turf','w_hedge','w_show','w_bins','w_shell','w_play','w_plots']){st.ak[id]=g.AR[id].goal;g.story(id)}
  for(const[id,vs,from,h]of[['w_watch','residents','w_room','h_club'],['w_roof','developers','w_sign','h_cloud']]){const A=g.AR[id],H=g.AR[h];
   assert.equal(A.vs,vs);assert.equal(A.fac,vs);assert.equal(A.from,from);assert.equal(A.zone,'weinburging');assert.deepEqual(Array.from(g.areaLv(id)),[360,400]);
   assert.equal(A.goal,H.goal);assert.ok(!A.boss,'the end bosses come later');assert.ok(g.BG[id]&&g.BGW[id],`${id}: a stage in both sizes`);
   assert.deepEqual(A.sp.map(x=>x[1]),H.sp.map(x=>x[1]),`${id}: same spawn weights as ${h}`);
   A.sp.forEach(([m],i)=>{const f=M[m],o=M[H.sp[i][0]];assert.ok(f&&!f.boss,m);assert.equal(f.lv,380);assert.equal(f.hp,o.hp,`${m} as tough as ${o.n}`);assert.deepEqual(f.dm,o.dm);
    assert.equal(f.act,o.act);assert.equal(f.tp,o.tp);assert.ok(f.mt,`${m} drops materials`);assert.ok(g.ART.mon[m],`${m} has a small sprite`);
    for(const[d]of f.d){assert.ok(g.ITEMS[d],`${m} drops ${d}`);assert.ok(g.ITEM_IL[d]>=360,`${d} has a district item level`);assert.ok(g.sockN({id:d})>=1,`${d} has a socket`)}});
   for(const u of A.uq)assert.ok(g.ITEMS[u]&&g.ITEMS[u].uq,`legend ${u}`)}
  /* beat Roswitha -> the Show Home Developers -> the watch opens only once the general meeting is beaten */
  st.flags.boss_w_bins=1;g.factionJoin(g.AR.w_bins);assert.equal(st.fac,'developers');
  st.ak.w_room=g.AR.w_room.goal;g.story('w_room');
  assert.equal(g.isOpen('w_watch'),false,'not before the meeting is beaten');assert.match(g.facVsMsg(g.AR.w_watch),/Extraordinary General Meeting/);
  st.flags.boss_w_room=1;assert.equal(g.isOpen('w_watch'),true);assert.equal(g.isOpen('w_roof'),false);
  st.ak.w_watch=g.AR.w_watch.goal;g.story('w_watch');assert.ok(g.birzerBuys('weinburging').some(b=>b.at==='w_watch'),'Mrs Birzer buys the watch shed');
  /* the other way round */
  delete st.flags.boss_w_bins;st.fac=null;st.flags.boss_w_shell=1;g.factionJoin(g.AR.w_shell);assert.equal(st.fac,'residents');
  st.ak.w_sign=g.AR.w_sign.goal;st.flags.boss_w_sign=1;assert.equal(g.isOpen('w_roof'),true);assert.equal(g.isOpen('w_watch'),false);
});
/* ---------- R5 Weinburging part 9: the fourth grounds against the beaten faction (400-440) ---------- */
test('Weinburging part 9: the Keep-Off Green and the Last Field open behind the third grounds, shaped like Union Hall and the Dark Store', ()=>{
  const g=game(),st=g.st,M=g.MON;st.flags.boss_busstop=1;g.act('region','weinburging');
  for(const id of['w_turf','w_hedge','w_show','w_bins','w_shell','w_play','w_plots']){st.ak[id]=g.AR[id].goal;g.story(id)}
  for(const[id,vs,from,h]of[['w_green','residents','w_watch','h_unionhall'],['w_field','developers','w_roof','h_darkstore']]){const A=g.AR[id],H=g.AR[h];
   assert.equal(A.vs,vs);assert.equal(A.fac,vs);assert.equal(A.from,from);assert.equal(A.zone,'weinburging');assert.deepEqual(Array.from(g.areaLv(id)),[400,440]);
   assert.equal(A.goal,H.goal);assert.ok(g.BG[id]&&g.BGW[id],`${id}: a stage in both sizes`);
   assert.deepEqual(A.sp.map(x=>x[1]),H.sp.map(x=>x[1]),`${id}: same spawn weights as ${h}`);
   A.sp.forEach(([m],i)=>{const f=M[m],o=M[H.sp[i][0]];assert.ok(f&&!f.boss,m);assert.equal(f.lv,420);assert.equal(f.hp,o.hp,`${m} as tough as ${o.n}`);assert.deepEqual(f.dm,o.dm);
    assert.equal(f.act,o.act);assert.equal(f.tp,o.tp);assert.ok(f.mt,`${m} drops materials`);assert.ok(g.ART.mon[m],`${m} has a small sprite`);
    for(const[d]of f.d){assert.ok(g.ITEMS[d],`${m} drops ${d}`);assert.ok(g.ITEM_IL[d]>=400,`${d} has a district item level`);assert.ok(g.sockN({id:d})>=1,`${d} has a socket`)}});
   for(const u of A.uq)assert.ok(g.ITEMS[u]&&g.ITEMS[u].uq,`legend ${u}`)}
  /* beat Roswitha -> the Show Home Developers -> the green opens only once the watch is cleared */
  st.flags.boss_w_bins=1;g.factionJoin(g.AR.w_bins);assert.equal(st.fac,'developers');
  st.ak.w_room=g.AR.w_room.goal;st.flags.boss_w_room=1;
  assert.equal(g.isOpen('w_green'),false,'not before the watch is cleared');
  st.ak.w_watch=g.AR.w_watch.goal;g.story('w_watch');assert.equal(g.isOpen('w_green'),true);assert.equal(g.isOpen('w_field'),false);
  st.ak.w_green=g.AR.w_green.goal;g.story('w_green');assert.ok(g.birzerBuys('weinburging').some(b=>b.at==='w_green'),'Mrs Birzer buys the lawn');
  /* the other way round */
  delete st.flags.boss_w_bins;st.fac=null;st.flags.boss_w_shell=1;g.factionJoin(g.AR.w_shell);assert.equal(st.fac,'residents');
  st.ak.w_sign=g.AR.w_sign.goal;st.flags.boss_w_sign=1;st.ak.w_roof=g.AR.w_roof.goal;assert.equal(g.isOpen('w_field'),true);assert.equal(g.isOpen('w_green'),false);
});
/* ---------- R4 Berggalgen part 1: the line 6 and the campus hill ---------- */
test('Berggalgen: the 6 runs, the Campus Hill Stop opens only on line 6 after Big Gaz', ()=>{
  const g=game(),st=g.st,R=g.REGIONS.berggalgen;assert.equal(R.built,1,'the 6 runs');assert.ok(!R.wip,'no longer marked as still being built (R4 part 10)');assert.deepEqual(Array.from(R.boss),['b_plenary','b_grants']);
  const A=g.AR.b_campus;assert.ok(A&&A.zone==='berggalgen'&&A.reg==='berggalgen'&&A.from==='bus','arrival area on the Berggalgen map');
  assert.deepEqual(Array.from(g.areaLv('b_campus')),[230,250],'made for level 230-250 like Gate 3');
  assert.equal(g.isOpen('b_campus'),false);st.flags.boss_busstop=1;assert.equal(g.isOpen('b_campus'),false,'Big Gaz alone does not open it');
  g.act('region','berggalgen');assert.equal(st.region,'berggalgen');assert.equal(g.isOpen('b_campus'),true,'opens with the 6');
  for(const id of['h_gate','s_dom','o_swan'])assert.equal(g.isOpen(id),false,`${id} stays shut on line 6`);assert.equal(g.lineRuns('hofamstadt'),false);
  g.act('zone','berggalgen');assert.equal(st.zone,'berggalgen','the Berggalgen map opens');
  assert.ok(g.REGION_BUS.berggalgen&&g.REGION_SIGNS.berggalgen.length,'bus stop and signs on the map');
  assert.ok(g.BG.b_campus&&g.BGW.b_campus,'a stage in both sizes');
  st.ak.b_campus=A.goal;g.story('b_campus');assert.deepEqual([...g.birzerBuys('berggalgen').map(b=>b.at)],['b_campus'],'Mrs Birzer buys her first parking spaces');
});
test('Berggalgen: Campus Hill foes, loot and legends match Gate 3 in shape', ()=>{
  const g=game(),M=g.MON,A=g.AR.b_campus,H=g.AR.h_gate;
  assert.deepEqual(A.sp.map(x=>x[1]),H.sp.map(x=>x[1]),'same spawn weights as Gate 3');
  A.sp.forEach(([id],i)=>{const m=M[id],h=M[H.sp[i][0]];assert.ok(m&&!m.boss,id);assert.equal(m.lv,240);
   assert.equal(m.hp,h.hp,`${id} as tough as ${h.n}`);assert.deepEqual(m.dm,h.dm);
   for(const[d]of m.d){assert.ok(g.ITEMS[d],`${id} drops ${d}`);assert.ok(g.ITEM_IL[d]>=230,`${d} has a district item level`);assert.ok(g.sockN({id:d})>=1,`${d} has a socket`)}});
  assert.ok(M.goulash.el&&M.facultyowl.el,'element foes as in Hafenost');
  for(const u of A.uq)assert.ok(g.ITEMS[u]&&g.ITEMS[u].uq,`legend ${u}`);
  assert.equal(g.ITEMS.tsquare2h.th,1,'a real two-hander');
});
/* ---------- R4 Berggalgen part 2: the two campus factions and their first areas ---------- */
test('Berggalgen factions: Student Collective and Lab Administration, each with leader, perks, three bosses and its own first area', ()=>{
  const g=game(),F=g.FACTIONS,ids=g.factionsOf('berggalgen');
  assert.deepEqual(ids.sort(),['collective','labadmin']);
  assert.equal(g.facRival('collective'),'labadmin');assert.equal(g.facRival('labadmin'),'collective');assert.equal(g.facRival('regulars'),'lofts','Hofamstadt pairs unchanged');
  for(const k of ids){const f=F[k];assert.ok(f.n&&f.lead&&f.d&&f.perks.length>=3,`${k} complete`);assert.equal(f.bosses.length,3);
   const A=g.AR[f.area];assert.ok(A&&A.zone==='berggalgen'&&A.reg==='berggalgen'&&A.fac===k,`${k} has its area`);assert.equal(A.from,'b_campus');assert.deepEqual(Array.from(g.areaLv(A.id)),[250,270]);
   assert.ok(g.BG[A.id]&&g.BGW[A.id],`${A.id}: a stage in both sizes`);
   assert.ok(g.WHO[f.s],`${f.s} has a name for portraits`);assert.ok(g.facFx(k).length>=3,'perk lines for the wiki')}
  const C=g.CUTS.b_campus;assert.ok(C&&C.length>=4,'intro cutscene for both factions');
  assert.ok(C.some(p=>p.t.includes(F.collective.lead))&&C.some(p=>p.t.includes(F.labadmin.lead)),'both leaders speak');
});
test('Berggalgen factions: both first areas open once the forecourt is cleared; foes match the Hafenost faction areas in shape', ()=>{
  const g=game(),st=g.st,M=g.MON;st.flags.boss_busstop=1;g.act('region','berggalgen');
  assert.equal(g.isOpen('b_kitchen'),false);assert.equal(g.isOpen('b_lab'),false);
  st.ak.b_campus=g.AR.b_campus.goal;g.story('b_campus');
  assert.equal(g.isOpen('b_kitchen'),true);assert.equal(g.isOpen('b_lab'),true);assert.equal(g.isOpen('o_beer'),false,'Hofamstadt stays shut');
  assert.ok((st.csq||[]).includes('b_campus'),'faction intro queued');
  for(const[id,h]of [['b_kitchen','h_canteen'],['b_lab','h_office']]){const A=g.AR[id],H=g.AR[h];
   assert.deepEqual(A.sp.map(x=>x[1]),H.sp.map(x=>x[1]),`${id}: same spawn weights as ${h}`);
   A.sp.forEach(([m],i)=>{const f=M[m],o=M[H.sp[i][0]];assert.ok(f&&!f.boss,m);assert.equal(f.lv,260);assert.equal(f.hp,o.hp,`${m} as tough as ${o.n}`);assert.deepEqual(f.dm,o.dm);
    assert.ok(f.mt,`${m} drops materials`);for(const[d]of f.d){assert.ok(g.ITEMS[d],`${m} drops ${d}`);assert.ok(g.ITEM_IL[d]>=250,`${d} has a district item level`);assert.ok(g.sockN({id:d})>=1,`${d} has a socket`)}});
   for(const u of A.uq)assert.ok(g.ITEMS[u]&&g.ITEMS[u].uq,`legend ${u}`);
   st.ak[id]=A.goal;g.story(id)}
  assert.equal(g.ITEMS.sharedmop2h.th,1);assert.equal(g.ITEMS.stirrod2h.th,1);
  assert.deepEqual([...g.birzerBuys('berggalgen').map(b=>b.at)],['b_campus','b_kitchen','b_lab'],'Mrs Birzer buys in both faction areas');
});
/* ---------- R4 Berggalgen part 3: the factions' second areas (270-290) ---------- */
test('Berggalgen part 3: Occupied Lecture Hall 3 and the Glasshouse open behind each faction area and match The Picket Line / Cold Store', ()=>{
  const g=game(),st=g.st,M=g.MON;st.flags.boss_busstop=1;g.act('region','berggalgen');
  st.ak.b_campus=g.AR.b_campus.goal;g.story('b_campus');
  for(const[id,prev,h,fac]of [['b_lecture','b_kitchen','h_picket','collective'],['b_glass','b_lab','h_coldstore','labadmin']]){const A=g.AR[id],H=g.AR[h];
   assert.equal(g.isOpen(id),false,`${id} shut before ${prev}`);st.ak[prev]=g.AR[prev].goal;g.story(prev);
   assert.ok(A.zone==='berggalgen'&&A.reg==='berggalgen'&&A.fac===fac,`${id} belongs to ${fac}`);assert.equal(A.from,prev);
   assert.deepEqual(Array.from(g.areaLv(id)),[270,290]);assert.equal(g.isOpen(id),true,`${id} open after ${prev}`);
   assert.ok(g.BG[id]&&g.BGW[id],`${id}: a stage in both sizes`);
   assert.deepEqual(A.sp.map(x=>x[1]),H.sp.map(x=>x[1]),`${id}: same spawn weights as ${h}`);
   A.sp.forEach(([m],i)=>{const f=M[m],o=M[H.sp[i][0]];assert.ok(f&&!f.boss,m);assert.equal(f.lv,280);assert.equal(f.hp,o.hp,`${m} as tough as ${o.n}`);assert.deepEqual(f.dm,o.dm);
    assert.equal(f.act,o.act);assert.ok(f.mt,`${m} drops materials`);for(const[d]of f.d){assert.ok(g.ITEMS[d],`${m} drops ${d}`);assert.ok(g.ITEM_IL[d]>=270,`${d} has a district item level`);assert.ok(g.sockN({id:d})>=1,`${d} has a socket`)}});
   for(const u of A.uq)assert.ok(g.ITEMS[u]&&g.ITEMS[u].uq,`legend ${u}`);
   st.ak[id]=A.goal;g.story(id)}
  assert.deepEqual([...g.birzerBuys('berggalgen').map(b=>b.at)],['b_campus','b_kitchen','b_lab','b_lecture','b_glass']);
  assert.equal(g.isOpen('h_picket'),false,'Hafenost stays shut');assert.equal(g.isOpen('o_street'),false,'Hofamstadt stays shut');
});
/* ---------- R4 Berggalgen part 4: the first minibosses decide the side ---------- */
test('Berggalgen part 4: Malte and Edeltraud guard the second faction areas like Brunhilde and Kevin, beating one joins the other side', ()=>{
  const start=()=>{const g=game(),st=g.st;st.flags.boss_busstop=1;g.act('region','berggalgen');
   for(const id of['b_campus','b_kitchen','b_lab','b_lecture','b_glass']){st.ak[id]=g.AR[id].goal;g.story(id)}st.bossCD=0;return g};
  const g=start(),st=g.st,M=g.MON;
  assert.equal(g.AR.b_lecture.boss,'malte');assert.equal(g.AR.b_glass.boss,'edeltraud');
  for(const[k,h]of[['malte','brunhilde'],['edeltraud','kevin']]){const m=M[k],o=M[h];assert.equal(m.boss,1);assert.equal(m.lv,290);
   assert.equal(m.hp,o.hp,`${k} as tough as ${h}`);assert.deepEqual(m.dm,o.dm);assert.equal(m.acc,o.acc);assert.equal(m.eva,o.eva);
   for(const x of Object.values(m.mech))assert.ok(x.d,`${k} explains its own mechanic on the boss card`);
   for(const[d]of m.d)assert.ok(g.ITEMS[d],`${k} drops ${d}`)}
  assert.ok(g.bossReady(g.AR.b_lecture)&&g.bossReady(g.AR.b_glass),'both ready before the choice');
  g.factionJoin(g.AR.b_lecture);assert.equal(st.fac,'labadmin','beat Malte: the Lab Administration takes you on');
  assert.equal(g.bossReady(g.AR.b_glass),false,'Edeltraud is on your side now');assert.equal(g.bossReady(g.AR.b_lecture),true,'Malte can be fought again');
  st.flags.floorspeaker=1;assert.ok(g.birzerBuys('berggalgen').some(b=>b.at==='floorspeaker'),'Mrs Birzer buys the bicycle cellar');
  assert.equal(g.regionCleared(),false,'a miniboss does not clear the district');
  const g2=start();g2.factionJoin(g2.AR.b_glass);assert.equal(g2.st.fac,'collective','beat Edeltraud: the Student Collective takes you on');
  assert.equal(g2.bossReady(g2.AR.b_lecture),false,'Malte is on your side now');
});

/* ---------- R4 Berggalgen part 5: the grounds against the beaten faction (290-320) ---------- */
test('Berggalgen part 5: Gallows Hill and the Clean Room open only for the side that beat their miniboss, shaped like the quay and Hall B', ()=>{
  const g=game(),st=g.st,M=g.MON;st.flags.boss_busstop=1;g.act('region','berggalgen');
  for(const id of['b_campus','b_kitchen','b_lab','b_lecture','b_glass']){st.ak[id]=g.AR[id].goal;g.story(id)}
  for(const[id,vs,from,h]of[['b_hill','collective','b_lecture','h_quay'],['b_clean','labadmin','b_glass','h_sort']]){const A=g.AR[id],H=g.AR[h];
   assert.equal(A.vs,vs);assert.equal(A.fac,vs);assert.equal(A.from,from);assert.equal(A.zone,'berggalgen');assert.deepEqual(Array.from(g.areaLv(id)),[290,320]);
   assert.ok(g.BG[id]&&g.BGW[id],`${id}: a stage in both sizes`);
   assert.deepEqual(A.sp.map(x=>x[1]),H.sp.map(x=>x[1]),`${id}: same spawn weights as ${h}`);
   A.sp.forEach(([m],i)=>{const f=M[m],o=M[H.sp[i][0]];assert.ok(f&&!f.boss,m);assert.equal(f.lv,305);assert.equal(f.hp,o.hp,`${m} as tough as ${o.n}`);assert.deepEqual(f.dm,o.dm);
    assert.equal(f.act,o.act);assert.ok(f.mt,`${m} drops materials`);for(const[d]of f.d){assert.ok(g.ITEMS[d],`${m} drops ${d}`);assert.ok(g.ITEM_IL[d]>=290,`${d} has a district item level`);assert.ok(g.sockN({id:d})>=1,`${d} has a socket`)}});
   for(const u of A.uq)assert.ok(g.ITEMS[u]&&g.ITEMS[u].uq,`legend ${u}`)}
  assert.equal(g.isOpen('b_hill'),false,'closed before any miniboss');assert.equal(g.isOpen('b_clean'),false);
  /* beat Malte -> the Lab Administration -> the students' hill opens, the lab's clean room stays shut */
  st.flags.boss_b_lecture=1;g.factionJoin(g.AR.b_lecture);assert.equal(st.fac,'labadmin');
  assert.equal(g.isOpen('b_hill'),true);assert.equal(g.isOpen('b_clean'),false);
  st.ak.b_hill=g.AR.b_hill.goal;g.story('b_hill');assert.ok(g.birzerBuys('berggalgen').some(b=>b.at==='b_hill'),'Mrs Birzer buys the hilltop');
  /* the other way round */
  delete st.flags.boss_b_lecture;st.fac=null;st.flags.boss_b_glass=1;g.factionJoin(g.AR.b_glass);assert.equal(st.fac,'collective');
  assert.equal(g.isOpen('b_clean'),true);assert.equal(g.isOpen('b_hill'),false);
});
/* ---------- R4 Berggalgen part 6: the second grounds against the beaten faction (320-360) ---------- */
test('Berggalgen part 6: the University Canteen and the Excellence Pit follow the hill and the clean room, shaped like the ship and the van depot', ()=>{
  const g=game(),st=g.st,M=g.MON;st.flags.boss_busstop=1;g.act('region','berggalgen');
  for(const id of['b_campus','b_kitchen','b_lab','b_lecture','b_glass']){st.ak[id]=g.AR[id].goal;g.story(id)}
  for(const[id,vs,from,h]of[['b_canteen','collective','b_hill','h_ship'],['b_pit','labadmin','b_clean','h_depot']]){const A=g.AR[id],H=g.AR[h];
   assert.equal(A.vs,vs);assert.equal(A.fac,vs);assert.equal(A.from,from);assert.equal(A.zone,'berggalgen');assert.deepEqual(Array.from(g.areaLv(id)),[320,360]);
   assert.equal(A.goal,H.goal);assert.ok(g.BG[id]&&g.BGW[id],`${id}: a stage in both sizes`);
   assert.deepEqual(A.sp.map(x=>x[1]),H.sp.map(x=>x[1]),`${id}: same spawn weights as ${h}`);
   A.sp.forEach(([m],i)=>{const f=M[m],o=M[H.sp[i][0]];assert.ok(f&&!f.boss,m);assert.equal(f.lv,340);assert.equal(f.hp,o.hp,`${m} as tough as ${o.n}`);assert.deepEqual(f.dm,o.dm);
    assert.equal(f.act,o.act);assert.equal(f.tp,o.tp);assert.ok(f.mt,`${m} drops materials`);assert.ok(g.ART.mon[m],`${m} has a small sprite`);
    for(const[d]of f.d){assert.ok(g.ITEMS[d],`${m} drops ${d}`);assert.ok(g.ITEM_IL[d]>=320,`${d} has a district item level`);assert.ok(g.sockN({id:d})>=1,`${d} has a socket`)}});
   for(const u of A.uq)assert.ok(g.ITEMS[u]&&g.ITEMS[u].uq,`legend ${u}`)}
  /* beat Malte -> the Lab Administration -> the canteen opens after the hill, the pit stays shut */
  st.flags.boss_b_lecture=1;g.factionJoin(g.AR.b_lecture);assert.equal(st.fac,'labadmin');
  assert.equal(g.isOpen('b_canteen'),false,'not before the hill is cleared');
  st.ak.b_hill=g.AR.b_hill.goal;g.story('b_hill');assert.equal(g.isOpen('b_canteen'),true);assert.equal(g.isOpen('b_pit'),false);
  st.ak.b_canteen=g.AR.b_canteen.goal;g.story('b_canteen');assert.ok(g.birzerBuys('berggalgen').some(b=>b.at==='b_canteen'),'Mrs Birzer buys the cold store');
  /* the other way round */
  delete st.flags.boss_b_lecture;st.fac=null;st.flags.boss_b_glass=1;g.factionJoin(g.AR.b_glass);assert.equal(st.fac,'collective');
  st.ak.b_clean=g.AR.b_clean.goal;g.story('b_clean');assert.equal(g.isOpen('b_pit'),true);assert.equal(g.isOpen('b_canteen'),false);
});
/* ---------- R4 Berggalgen part 8: the third grounds against the beaten faction (360-400) ---------- */
test('Berggalgen part 8: the Floor Party and the Library open behind the second minibosses, shaped like the social club and the Cloud', ()=>{
  const g=game(),st=g.st,M=g.MON;st.flags.boss_busstop=1;g.act('region','berggalgen');
  for(const id of['b_campus','b_kitchen','b_lab','b_lecture','b_glass','b_hill','b_clean']){st.ak[id]=g.AR[id].goal;g.story(id)}
  for(const[id,vs,from,h]of[['b_party','collective','b_canteen','h_club'],['b_library','labadmin','b_pit','h_cloud']]){const A=g.AR[id],H=g.AR[h];
   assert.equal(A.vs,vs);assert.equal(A.fac,vs);assert.equal(A.from,from);assert.equal(A.zone,'berggalgen');assert.deepEqual(Array.from(g.areaLv(id)),[360,400]);
   assert.equal(A.goal,H.goal);assert.ok(!A.boss,'the end bosses come later');assert.ok(g.BG[id]&&g.BGW[id],`${id}: a stage in both sizes`);
   assert.deepEqual(A.sp.map(x=>x[1]),H.sp.map(x=>x[1]),`${id}: same spawn weights as ${h}`);
   A.sp.forEach(([m],i)=>{const f=M[m],o=M[H.sp[i][0]];assert.ok(f&&!f.boss,m);assert.equal(f.lv,380);assert.equal(f.hp,o.hp,`${m} as tough as ${o.n}`);assert.deepEqual(f.dm,o.dm);
    assert.equal(f.act,o.act);assert.equal(f.tp,o.tp);assert.ok(f.mt,`${m} drops materials`);assert.ok(g.ART.mon[m],`${m} has a small sprite`);
    for(const[d]of f.d){assert.ok(g.ITEMS[d],`${m} drops ${d}`);assert.ok(g.ITEM_IL[d]>=360,`${d} has a district item level`);assert.ok(g.sockN({id:d})>=1,`${d} has a socket`)}});
   for(const u of A.uq)assert.ok(g.ITEMS[u]&&g.ITEMS[u].uq,`legend ${u}`)}
  /* beat Malte -> the Lab Administration -> the party opens only once the rota is beaten */
  st.flags.boss_b_lecture=1;g.factionJoin(g.AR.b_lecture);assert.equal(st.fac,'labadmin');
  st.ak.b_canteen=g.AR.b_canteen.goal;g.story('b_canteen');
  assert.equal(g.isOpen('b_party'),false,'not before the rota is beaten');assert.match(g.facVsMsg(g.AR.b_party),/Washing-Up Rota/);
  st.flags.boss_b_canteen=1;assert.equal(g.isOpen('b_party'),true);assert.equal(g.isOpen('b_library'),false);
  st.ak.b_party=g.AR.b_party.goal;g.story('b_party');assert.ok(g.birzerBuys('berggalgen').some(b=>b.at==='b_party'),'Mrs Birzer buys the common room');
  /* the other way round */
  delete st.flags.boss_b_lecture;st.fac=null;st.flags.boss_b_glass=1;g.factionJoin(g.AR.b_glass);assert.equal(st.fac,'collective');
  st.ak.b_pit=g.AR.b_pit.goal;st.flags.boss_b_pit=1;assert.equal(g.isOpen('b_library'),true);assert.equal(g.isOpen('b_party'),false);
});

/* ---------- R4 Berggalgen part 9: the fourth grounds against the beaten faction (400-440) ---------- */
test('Berggalgen part 9: the Endless Plenary and the Grants Office open behind the third grounds, shaped like Union Hall and the Dark Store', ()=>{
  const g=game(),st=g.st,M=g.MON;st.flags.boss_busstop=1;g.act('region','berggalgen');
  for(const id of['b_campus','b_kitchen','b_lab','b_lecture','b_glass','b_hill','b_clean']){st.ak[id]=g.AR[id].goal;g.story(id)}
  for(const[id,vs,from,h]of[['b_plenary','collective','b_party','h_unionhall'],['b_grants','labadmin','b_library','h_darkstore']]){const A=g.AR[id],H=g.AR[h];
   assert.equal(A.vs,vs);assert.equal(A.fac,vs);assert.equal(A.from,from);assert.equal(A.zone,'berggalgen');assert.deepEqual(Array.from(g.areaLv(id)),[400,440]);
   assert.equal(A.goal,H.goal);assert.ok(g.BG[id]&&g.BGW[id],`${id}: a stage in both sizes`);
   assert.deepEqual(A.sp.map(x=>x[1]),H.sp.map(x=>x[1]),`${id}: same spawn weights as ${h}`);
   A.sp.forEach(([m],i)=>{const f=M[m],o=M[H.sp[i][0]];assert.ok(f&&!f.boss,m);assert.equal(f.lv,420);assert.equal(f.hp,o.hp,`${m} as tough as ${o.n}`);assert.deepEqual(f.dm,o.dm);
    assert.equal(f.act,o.act);assert.equal(f.tp,o.tp);assert.ok(f.mt,`${m} drops materials`);assert.ok(g.ART.mon[m],`${m} has a small sprite`);
    for(const[d]of f.d){assert.ok(g.ITEMS[d],`${m} drops ${d}`);assert.ok(g.ITEM_IL[d]>=400,`${d} has a district item level`);assert.ok(g.sockN({id:d})>=1,`${d} has a socket`)}});
   for(const u of A.uq)assert.ok(g.ITEMS[u]&&g.ITEMS[u].uq,`legend ${u}`)}
  /* beat Malte -> the Lab Administration -> the plenary opens only once the party is over */
  st.flags.boss_b_lecture=1;g.factionJoin(g.AR.b_lecture);assert.equal(st.fac,'labadmin');
  st.ak.b_canteen=g.AR.b_canteen.goal;st.flags.boss_b_canteen=1;
  assert.equal(g.isOpen('b_plenary'),false,'not before the party is cleared');
  st.ak.b_party=g.AR.b_party.goal;g.story('b_party');assert.equal(g.isOpen('b_plenary'),true);assert.equal(g.isOpen('b_grants'),false);
  st.ak.b_plenary=g.AR.b_plenary.goal;g.story('b_plenary');assert.ok(g.birzerBuys('berggalgen').some(b=>b.at==='b_plenary'),'Mrs Birzer buys the marquee');
  /* the other way round */
  delete st.flags.boss_b_lecture;st.fac=null;st.flags.boss_b_glass=1;g.factionJoin(g.AR.b_glass);assert.equal(st.fac,'collective');
  st.ak.b_pit=g.AR.b_pit.goal;st.flags.boss_b_pit=1;st.ak.b_library=g.AR.b_library.goal;assert.equal(g.isOpen('b_grants'),true);assert.equal(g.isOpen('b_plenary'),false);
});

/* ---------- R4 Berggalgen part 7: the second minibosses (~360) ---------- */
test('Berggalgen part 7: the Washing-Up Rota and Reviewer Number Two guard the second grounds like the twins and the optimiser', ()=>{
  const g=game(),M=g.MON;
  assert.equal(g.AR.b_canteen.boss,'dishrota');assert.equal(g.AR.b_pit.boss,'reviewer2');
  for(const[k,h]of[['dishrota','twins'],['reviewer2','optimiser']]){const m=M[k],o=M[h];assert.equal(m.boss,1);assert.equal(m.lv,360,`${k} shows level 360`);
   assert.equal(m.hp,o.hp,`${k} as tough as ${h}`);assert.deepEqual(m.dm,o.dm);assert.ok(!m.el,'bosses carry no element');
   for(const[d]of m.d)assert.ok(g.ITEMS[d],`${k} drops ${d}`);assert.ok(g.ART.mon[m.s],`${k} has a sprite`)}
  assert.deepEqual(Array.from(g.areaLv('b_canteen',0,1)),[360,370]);assert.deepEqual(Array.from(g.areaLv('b_pit',0,1)),[360,370]);
  /* the mechanics speak in their own words */
  const st=g.st,S=g.stats(),rota=M.dishrota,rev=M.reviewer2;
  st.hp=1e9;const c={ehp:rev.hp,et:0,mr:rev.mech.route.every};g.bossMech(S,rev,c,.1);const d1=1e9-st.hp;
  assert.ok(d1>0);assert.match(c.el,/Major revisions/);
  st.hp=1e9;const c2={ehp:rev.hp,et:0,mr:rev.mech.route.every};g.bossMech({...S,resF:.75},rev,c2,.1);assert.ok(1e9-st.hp<d1,'fire resistance helps');
  const c3={ehp:Math.floor(rota.hp*.49),et:0};g.bossMech(S,rota,c3,.1);assert.equal(c3.tw,1);assert.match(c3.el,/Your turn/);
  const c4={ehp:1,et:0,tw:1,twd:.05};g.bossMech(S,rota,c4,.1);assert.equal(c4.twd,0);assert.match(c4.el,/rota/);
  /* beat Malte -> the Lab Administration: the rota (Student Collective ground) is your fight */
  st.flags.boss_busstop=1;g.act('region','berggalgen');
  for(const a of ['b_campus','b_kitchen','b_lab','b_lecture','b_glass','b_hill'])st.ak[a]=g.AR[a].goal;
  g.factionJoin(g.AR.b_lecture);assert.equal(st.fac,'labadmin');
  assert.equal(g.bossReady(g.AR.b_canteen),false,'canteen not cleared yet');st.ak.b_canteen=g.AR.b_canteen.goal;st.bossCD=0;
  assert.equal(g.bossReady(g.AR.b_canteen),true,'the rota is ready');assert.equal(g.facAlly(g.AR.b_canteen),false);
  st.flags.dishrota=1;assert.ok(g.birzerBuys('berggalgen').some(b=>b.at==='dishrota'),'Mrs Birzer buys the canteen');
  assert.equal(g.diarySide(g.DIARY.find(e=>e.id==='dishrota')).id,'dishrota');
});
/* ---------- R3 Hofamstadt part 1: the line 12 and the swan meadow ---------- */
test('Hofamstadt: the 12 runs, the Swan Meadow opens only on line 12 after Big Gaz', ()=>{
  const g=game(),st=g.st,R=g.REGIONS.hofamstadt;assert.equal(R.built,1,'the 12 runs');assert.ok(!R.wip,'no longer marked as still being built (R3 part 10)');assert.deepEqual(Array.from(R.boss),['o_pump','o_pent']);
  const A=g.AR.o_swan;assert.ok(A&&A.zone==='hofamstadt'&&A.reg==='hofamstadt'&&A.from==='bus','arrival area on the Hofamstadt map');
  assert.deepEqual(Array.from(g.areaLv('o_swan')),[230,250],'made for level 230-250 like Gate 3');
  assert.equal(g.isOpen('o_swan'),false);st.flags.boss_busstop=1;assert.equal(g.isOpen('o_swan'),false,'Big Gaz alone does not open it');
  g.act('region','hofamstadt');assert.equal(st.region,'hofamstadt');assert.equal(g.isOpen('o_swan'),true,'opens with the 12');
  assert.equal(g.isOpen('h_gate'),false,'Hafenost stays shut on line 12');assert.equal(g.isOpen('s_dom'),false,'Stadtalt stays shut on line 12');assert.equal(g.lineRuns('stadtalt'),false);
  g.act('zone','hofamstadt');assert.equal(st.zone,'hofamstadt','the Hofamstadt map opens');
  assert.ok(g.REGION_BUS.hofamstadt&&g.REGION_SIGNS.hofamstadt.length,'bus stop and signs on the map');
  assert.ok(g.BG.o_swan&&g.BGW.o_swan,'a stage in both sizes');
  st.ak.o_swan=A.goal;g.story('o_swan');assert.deepEqual([...g.birzerBuys('hofamstadt').map(b=>b.at)],['o_swan'],'Mrs Birzer buys her first plot');
});
test('Hofamstadt: Swan Meadow foes, loot and legends match Gate 3 in shape', ()=>{
  const g=game(),M=g.MON,A=g.AR.o_swan,H=g.AR.h_gate;
  assert.deepEqual(A.sp.map(x=>x[1]),H.sp.map(x=>x[1]),'same spawn weights as Gate 3');
  A.sp.forEach(([id],i)=>{const m=M[id],h=M[H.sp[i][0]];assert.ok(m&&!m.boss,id);assert.equal(m.lv,240);
   assert.equal(m.hp,h.hp,`${id} as tough as ${h.n}`);assert.deepEqual(m.dm,h.dm);
   for(const[d]of m.d){assert.ok(g.ITEMS[d],`${id} drops ${d}`);assert.ok(g.ITEM_IL[d]>=230,`${d} has a district item level`);assert.ok(g.sockN({id:d})>=1,`${d} has a socket`)}});
  assert.ok(M.icequeue.el&&M.bikehydra.el,'element foes as in Hafenost');
  for(const u of A.uq)assert.ok(g.ITEMS[u]&&g.ITEMS[u].uq,`legend ${u}`);
  assert.equal(g.ITEMS.puntpole2h.th,1,'a real two-hander');
});

/* ---------- R3 Hofamstadt part 2: the two riverside factions and their first areas ---------- */
test('Hofamstadt factions: Pub Regulars and Riverside Lofts, each with leader, perks, three bosses and its own first area', ()=>{
  const g=game(),F=g.FACTIONS,ids=g.factionsOf('hofamstadt');
  assert.deepEqual(ids.sort(),['lofts','regulars']);
  assert.equal(g.facRival('regulars'),'lofts');assert.equal(g.facRival('lofts'),'regulars');assert.equal(g.facRival('heritage'),'syndicate','Stadtalt pairs unchanged');
  for(const k of ids){const f=F[k];assert.ok(f.n&&f.lead&&f.d&&f.perks.length>=3,`${k} complete`);assert.equal(f.bosses.length,3);
   const A=g.AR[f.area];assert.ok(A&&A.zone==='hofamstadt'&&A.reg==='hofamstadt'&&A.fac===k,`${k} has its area`);assert.equal(A.from,'o_swan');assert.deepEqual(Array.from(g.areaLv(A.id)),[250,270]);
   assert.ok(g.BG[A.id]&&g.BGW[A.id],`${A.id}: a stage in both sizes`);
   assert.ok(g.WHO[f.s],`${f.s} has a name for portraits`);assert.ok(g.facFx(k).length>=3,'perk lines for the wiki')}
  const C=g.CUTS.o_swan;assert.ok(C&&C.length>=4,'intro cutscene for both factions');
  assert.ok(C.some(p=>p.t.includes(F.regulars.lead))&&C.some(p=>p.t.includes(F.lofts.lead)),'both leaders speak');
});
test('Hofamstadt factions: both first areas open once the swan meadow is cleared; foes match the Hafenost faction areas in shape', ()=>{
  const g=game(),st=g.st,M=g.MON;st.flags.boss_busstop=1;g.act('region','hofamstadt');
  assert.equal(g.isOpen('o_beer'),false);assert.equal(g.isOpen('o_flat'),false);
  st.ak.o_swan=g.AR.o_swan.goal;g.story('o_swan');
  assert.equal(g.isOpen('o_beer'),true);assert.equal(g.isOpen('o_flat'),true);assert.equal(g.isOpen('s_museum'),false,'Stadtalt stays shut');
  assert.ok((st.csq||[]).includes('o_swan'),'faction intro queued');
  for(const[id,h]of [['o_beer','h_canteen'],['o_flat','h_office']]){const A=g.AR[id],H=g.AR[h];
   assert.deepEqual(A.sp.map(x=>x[1]),H.sp.map(x=>x[1]),`${id}: same spawn weights as ${h}`);
   A.sp.forEach(([m],i)=>{const f=M[m],o=M[H.sp[i][0]];assert.ok(f&&!f.boss,m);assert.equal(f.lv,260);assert.equal(f.hp,o.hp,`${m} as tough as ${o.n}`);assert.deepEqual(f.dm,o.dm);
    assert.ok(f.mt,`${m} drops materials`);for(const[d]of f.d){assert.ok(g.ITEMS[d],`${m} drops ${d}`);assert.ok(g.ITEM_IL[d]>=250,`${d} has a district item level`);assert.ok(g.sockN({id:d})>=1,`${d} has a socket`)}});
   for(const u of A.uq)assert.ok(g.ITEMS[u]&&g.ITEMS[u].uq,`legend ${u}`);
   st.ak[id]=A.goal;g.story(id)}
  assert.equal(g.ITEMS.parasol2h.th,1);assert.equal(g.ITEMS.floorlamp2h.th,1);
  assert.deepEqual([...g.birzerBuys('hofamstadt').map(b=>b.at)],['o_swan','o_beer','o_flat'],'Mrs Birzer buys in both faction areas');
});
/* ---------- R3 Hofamstadt part 3: the factions' second areas (270-290) ---------- */
test('Hofamstadt part 3: the Old High Street and Phase One Lofts open behind each faction area and match The Picket Line / Cold Store', ()=>{
  const g=game(),st=g.st,M=g.MON;st.flags.boss_busstop=1;g.act('region','hofamstadt');
  st.ak.o_swan=g.AR.o_swan.goal;g.story('o_swan');
  for(const[id,prev,h,fac]of [['o_street','o_beer','h_picket','regulars'],['o_phase','o_flat','h_coldstore','lofts']]){const A=g.AR[id],H=g.AR[h];
   assert.equal(g.isOpen(id),false,`${id} shut before ${prev}`);st.ak[prev]=g.AR[prev].goal;g.story(prev);
   assert.ok(A.zone==='hofamstadt'&&A.reg==='hofamstadt'&&A.fac===fac,`${id} belongs to ${fac}`);assert.equal(A.from,prev);
   assert.deepEqual(Array.from(g.areaLv(id)),[270,290]);assert.equal(g.isOpen(id),true,`${id} open after ${prev}`);
   assert.ok(g.BG[id]&&g.BGW[id],`${id}: a stage in both sizes`);
   assert.deepEqual(A.sp.map(x=>x[1]),H.sp.map(x=>x[1]),`${id}: same spawn weights as ${h}`);
   A.sp.forEach(([m],i)=>{const f=M[m],o=M[H.sp[i][0]];assert.ok(f&&!f.boss,m);assert.equal(f.lv,280);assert.equal(f.hp,o.hp,`${m} as tough as ${o.n}`);assert.deepEqual(f.dm,o.dm);
    assert.equal(f.act,o.act);assert.ok(f.mt,`${m} drops materials`);for(const[d]of f.d){assert.ok(g.ITEMS[d],`${m} drops ${d}`);assert.ok(g.ITEM_IL[d]>=270,`${d} has a district item level`);assert.ok(g.sockN({id:d})>=1,`${d} has a socket`)}});
   for(const u of A.uq)assert.ok(g.ITEMS[u]&&g.ITEMS[u].uq,`legend ${u}`);
   st.ak[id]=A.goal;g.story(id)}
  assert.deepEqual([...g.birzerBuys('hofamstadt').map(b=>b.at)],['o_swan','o_beer','o_flat','o_street','o_phase']);
  assert.equal(g.isOpen('h_picket'),false,'Hafenost stays shut');assert.equal(g.isOpen('s_bridge'),false,'Stadtalt stays shut');
});

/* ---------- R3 Hofamstadt part 4: the first minibosses decide the side ---------- */
test('Hofamstadt part 4: Xaver and Clarissa guard the second faction areas like Brunhilde and Kevin, beating one joins the other side', ()=>{
  const start=()=>{const g=game(),st=g.st;st.flags.boss_busstop=1;g.act('region','hofamstadt');
   for(const id of['o_swan','o_beer','o_flat','o_street','o_phase']){st.ak[id]=g.AR[id].goal;g.story(id)}st.bossCD=0;return g};
  const g=start(),st=g.st,M=g.MON;
  assert.equal(g.AR.o_street.boss,'xaver');assert.equal(g.AR.o_phase.boss,'clarissa');
  for(const[k,h]of[['xaver','brunhilde'],['clarissa','kevin']]){const m=M[k],o=M[h];assert.equal(m.boss,1);assert.equal(m.lv,290);
   assert.equal(m.hp,o.hp,`${k} as tough as ${h}`);assert.deepEqual(m.dm,o.dm);assert.equal(m.acc,o.acc);assert.equal(m.eva,o.eva);
   for(const x of Object.values(m.mech))assert.ok(x.d,`${k} explains its own mechanic on the boss card`);
   for(const[d]of m.d)assert.ok(g.ITEMS[d],`${k} drops ${d}`)}
  assert.ok(g.bossReady(g.AR.o_street)&&g.bossReady(g.AR.o_phase),'both ready before the choice');
  g.factionJoin(g.AR.o_street);assert.equal(st.fac,'lofts','beat Xaver: Riverside Lofts takes you on');
  assert.equal(g.bossReady(g.AR.o_phase),false,'Clarissa is on your side now');assert.equal(g.bossReady(g.AR.o_street),true,'Xaver can be fought again');
  st.flags.headregular=1;assert.ok(g.birzerBuys('hofamstadt').some(b=>b.at==='headregular'),'Mrs Birzer buys the button shop');
  assert.equal(g.regionCleared(),false,'a miniboss does not clear the district');
  const g2=start();g2.factionJoin(g2.AR.o_phase);assert.equal(g2.st.fac,'regulars','beat Clarissa: the Pub Regulars take you on');
  assert.equal(g2.bossReady(g2.AR.o_street),false,'Xaver is on your side now');
});

/* ---------- R3 Hofamstadt part 5: the grounds against the beaten faction (290-320) ---------- */
test('Hofamstadt part 5: the Boathouse and the Infinity Pool open only for the side that beat their miniboss, shaped like the quay and Hall B', ()=>{
  const g=game(),st=g.st,M=g.MON;st.flags.boss_busstop=1;g.act('region','hofamstadt');
  for(const id of['o_swan','o_beer','o_flat','o_street','o_phase']){st.ak[id]=g.AR[id].goal;g.story(id)}
  for(const[id,vs,from,h]of[['o_boat','regulars','o_street','h_quay'],['o_pool','lofts','o_phase','h_sort']]){const A=g.AR[id],H=g.AR[h];
   assert.equal(A.vs,vs);assert.equal(A.fac,vs);assert.equal(A.from,from);assert.equal(A.zone,'hofamstadt');assert.deepEqual(Array.from(g.areaLv(id)),[290,320]);
   assert.ok(g.BG[id]&&g.BGW[id],`${id}: a stage in both sizes`);
   assert.deepEqual(A.sp.map(x=>x[1]),H.sp.map(x=>x[1]),`${id}: same spawn weights as ${h}`);
   A.sp.forEach(([m],i)=>{const f=M[m],o=M[H.sp[i][0]];assert.ok(f&&!f.boss,m);assert.equal(f.lv,305);assert.equal(f.hp,o.hp,`${m} as tough as ${o.n}`);assert.deepEqual(f.dm,o.dm);
    assert.equal(f.act,o.act);assert.ok(f.mt,`${m} drops materials`);for(const[d]of f.d){assert.ok(g.ITEMS[d],`${m} drops ${d}`);assert.ok(g.ITEM_IL[d]>=290,`${d} has a district item level`);assert.ok(g.sockN({id:d})>=1,`${d} has a socket`)}});
   for(const u of A.uq)assert.ok(g.ITEMS[u]&&g.ITEMS[u].uq,`legend ${u}`)}
  assert.equal(g.isOpen('o_boat'),false,'closed before any miniboss');assert.equal(g.isOpen('o_pool'),false);
  /* beat Xaver -> Riverside Lofts -> the regulars' boathouse opens, the lofts' pool stays shut */
  st.flags.boss_o_street=1;g.factionJoin(g.AR.o_street);assert.equal(st.fac,'lofts');
  assert.equal(g.isOpen('o_boat'),true);assert.equal(g.isOpen('o_pool'),false);
  st.ak.o_boat=g.AR.o_boat.goal;g.story('o_boat');assert.ok(g.birzerBuys('hofamstadt').some(b=>b.at==='o_boat'),'Mrs Birzer buys the boathouse');
  /* the other way round */
  delete st.flags.boss_o_street;st.fac=null;st.flags.boss_o_phase=1;g.factionJoin(g.AR.o_phase);assert.equal(st.fac,'regulars');
  assert.equal(g.isOpen('o_pool'),true);assert.equal(g.isOpen('o_boat'),false);
});

/* ---------- R3 Hofamstadt part 6: the second grounds against the beaten faction (320-360) ---------- */
test('Hofamstadt part 6: the Old Brewery and the Quiet Lounge follow the boathouse and the pool, shaped like the ship and the van depot', ()=>{
  const g=game(),st=g.st,M=g.MON;st.flags.boss_busstop=1;g.act('region','hofamstadt');
  for(const id of['o_swan','o_beer','o_flat','o_street','o_phase']){st.ak[id]=g.AR[id].goal;g.story(id)}
  for(const[id,vs,from,h]of[['o_brew','regulars','o_boat','h_ship'],['o_lounge','lofts','o_pool','h_depot']]){const A=g.AR[id],H=g.AR[h];
   assert.equal(A.vs,vs);assert.equal(A.fac,vs);assert.equal(A.from,from);assert.equal(A.zone,'hofamstadt');assert.deepEqual(Array.from(g.areaLv(id)),[320,360]);
   assert.equal(A.goal,H.goal);assert.ok(g.BG[id]&&g.BGW[id],`${id}: a stage in both sizes`);
   assert.deepEqual(A.sp.map(x=>x[1]),H.sp.map(x=>x[1]),`${id}: same spawn weights as ${h}`);
   A.sp.forEach(([m],i)=>{const f=M[m],o=M[H.sp[i][0]];assert.ok(f&&!f.boss,m);assert.equal(f.lv,340);assert.equal(f.hp,o.hp,`${m} as tough as ${o.n}`);assert.deepEqual(f.dm,o.dm);
    assert.equal(f.act,o.act);assert.equal(f.tp,o.tp);assert.ok(f.mt,`${m} drops materials`);assert.ok(g.ART.mon[m],`${m} has a small sprite`);
    for(const[d]of f.d){assert.ok(g.ITEMS[d],`${m} drops ${d}`);assert.ok(g.ITEM_IL[d]>=320,`${d} has a district item level`);assert.ok(g.sockN({id:d})>=1,`${d} has a socket`)}});
   for(const u of A.uq)assert.ok(g.ITEMS[u]&&g.ITEMS[u].uq,`legend ${u}`)}
  /* beat Xaver -> Riverside Lofts -> the brewery opens after the boathouse, the lounge stays shut */
  st.flags.boss_o_street=1;g.factionJoin(g.AR.o_street);assert.equal(st.fac,'lofts');
  assert.equal(g.isOpen('o_brew'),false,'not before the boathouse is cleared');
  st.ak.o_boat=g.AR.o_boat.goal;g.story('o_boat');assert.equal(g.isOpen('o_brew'),true);assert.equal(g.isOpen('o_lounge'),false);
  st.ak.o_brew=g.AR.o_brew.goal;g.story('o_brew');assert.ok(g.birzerBuys('hofamstadt').some(b=>b.at==='o_brew'),'Mrs Birzer buys the ice cellar');
  /* the other way round */
  delete st.flags.boss_o_street;st.fac=null;st.flags.boss_o_phase=1;g.factionJoin(g.AR.o_phase);assert.equal(st.fac,'regulars');
  st.ak.o_pool=g.AR.o_pool.goal;g.story('o_pool');assert.equal(g.isOpen('o_lounge'),true);assert.equal(g.isOpen('o_brew'),false);
});

/* ---------- R3 Hofamstadt part 8: the third grounds against the beaten faction (360-400) ---------- */
test('Hofamstadt part 8: the Allotments and the Gallery open behind the second minibosses, shaped like the social club and the Cloud', ()=>{
  const g=game(),st=g.st,M=g.MON;st.flags.boss_busstop=1;g.act('region','hofamstadt');
  for(const id of['o_swan','o_beer','o_flat','o_street','o_phase','o_boat','o_pool']){st.ak[id]=g.AR[id].goal;g.story(id)}
  for(const[id,vs,from,h]of[['o_plots','regulars','o_brew','h_club'],['o_gallery','lofts','o_lounge','h_cloud']]){const A=g.AR[id],H=g.AR[h];
   assert.equal(A.vs,vs);assert.equal(A.fac,vs);assert.equal(A.from,from);assert.equal(A.zone,'hofamstadt');assert.deepEqual(Array.from(g.areaLv(id)),[360,400]);
   assert.equal(A.goal,H.goal);assert.ok(!A.boss,'the end bosses come later');assert.ok(g.BG[id]&&g.BGW[id],`${id}: a stage in both sizes`);
   assert.deepEqual(A.sp.map(x=>x[1]),H.sp.map(x=>x[1]),`${id}: same spawn weights as ${h}`);
   A.sp.forEach(([m],i)=>{const f=M[m],o=M[H.sp[i][0]];assert.ok(f&&!f.boss,m);assert.equal(f.lv,380);assert.equal(f.hp,o.hp,`${m} as tough as ${o.n}`);assert.deepEqual(f.dm,o.dm);
    assert.equal(f.act,o.act);assert.equal(f.tp,o.tp);assert.ok(f.mt,`${m} drops materials`);assert.ok(g.ART.mon[m],`${m} has a small sprite`);
    for(const[d]of f.d){assert.ok(g.ITEMS[d],`${m} drops ${d}`);assert.ok(g.ITEM_IL[d]>=360,`${d} has a district item level`);assert.ok(g.sockN({id:d})>=1,`${d} has a socket`)}});
   for(const u of A.uq)assert.ok(g.ITEMS[u]&&g.ITEMS[u].uq,`legend ${u}`)}
  /* beat Xaver -> Riverside Lofts -> the allotments open only once the bell is beaten */
  st.flags.boss_o_street=1;g.factionJoin(g.AR.o_street);assert.equal(st.fac,'lofts');
  st.ak.o_brew=g.AR.o_brew.goal;g.story('o_brew');
  assert.equal(g.isOpen('o_plots'),false,'not before the bell is beaten');assert.match(g.facVsMsg(g.AR.o_plots),/Last-Orders Bell/);
  st.flags.boss_o_brew=1;assert.equal(g.isOpen('o_plots'),true);assert.equal(g.isOpen('o_gallery'),false);
  st.ak.o_plots=g.AR.o_plots.goal;g.story('o_plots');assert.ok(g.birzerBuys('hofamstadt').some(b=>b.at==='o_plots'),'Mrs Birzer buys the plots');
  /* the other way round */
  delete st.flags.boss_o_street;st.fac=null;st.flags.boss_o_phase=1;g.factionJoin(g.AR.o_phase);assert.equal(st.fac,'regulars');
  st.ak.o_lounge=g.AR.o_lounge.goal;st.flags.boss_o_lounge=1;assert.equal(g.isOpen('o_gallery'),true);assert.equal(g.isOpen('o_plots'),false);
});

/* ---------- R3 Hofamstadt part 9: the fourth grounds against the beaten faction (400-440) ---------- */
test('Hofamstadt part 9: the Pump House and the Penthouse open behind the third grounds, shaped like Union Hall and the Dark Store', ()=>{
  const g=game(),st=g.st,M=g.MON;st.flags.boss_busstop=1;g.act('region','hofamstadt');
  for(const id of['o_swan','o_beer','o_flat','o_street','o_phase','o_boat','o_pool']){st.ak[id]=g.AR[id].goal;g.story(id)}
  for(const[id,vs,from,h]of[['o_pump','regulars','o_plots','h_unionhall'],['o_pent','lofts','o_gallery','h_darkstore']]){const A=g.AR[id],H=g.AR[h];
   assert.equal(A.vs,vs);assert.equal(A.fac,vs);assert.equal(A.from,from);assert.equal(A.zone,'hofamstadt');assert.deepEqual(Array.from(g.areaLv(id)),[400,440]);
   assert.equal(A.goal,H.goal);assert.ok(g.BG[id]&&g.BGW[id],`${id}: a stage in both sizes`);
   assert.deepEqual(A.sp.map(x=>x[1]),H.sp.map(x=>x[1]),`${id}: same spawn weights as ${h}`);
   A.sp.forEach(([m],i)=>{const f=M[m],o=M[H.sp[i][0]];assert.ok(f&&!f.boss,m);assert.equal(f.lv,420);assert.equal(f.hp,o.hp,`${m} as tough as ${o.n}`);assert.deepEqual(f.dm,o.dm);
    assert.equal(f.act,o.act);assert.equal(f.tp,o.tp);assert.ok(f.mt,`${m} drops materials`);assert.ok(g.ART.mon[m],`${m} has a small sprite`);
    for(const[d]of f.d){assert.ok(g.ITEMS[d],`${m} drops ${d}`);assert.ok(g.ITEM_IL[d]>=400,`${d} has a district item level`);assert.ok(g.sockN({id:d})>=1,`${d} has a socket`)}});
   for(const u of A.uq)assert.ok(g.ITEMS[u]&&g.ITEMS[u].uq,`legend ${u}`)}
  /* beat Xaver -> Riverside Lofts -> the pump house opens only once the allotments are cleared */
  st.flags.boss_o_street=1;g.factionJoin(g.AR.o_street);assert.equal(st.fac,'lofts');
  st.ak.o_brew=g.AR.o_brew.goal;st.flags.boss_o_brew=1;
  assert.equal(g.isOpen('o_pump'),false,'not before the allotments are cleared');
  st.ak.o_plots=g.AR.o_plots.goal;g.story('o_plots');assert.equal(g.isOpen('o_pump'),true);assert.equal(g.isOpen('o_pent'),false);
  st.ak.o_pump=g.AR.o_pump.goal;g.story('o_pump');assert.ok(g.birzerBuys('hofamstadt').some(b=>b.at==='o_pump'),'Mrs Birzer buys the pump house');
  /* the other way round */
  delete st.flags.boss_o_street;st.fac=null;st.flags.boss_o_phase=1;g.factionJoin(g.AR.o_phase);assert.equal(st.fac,'regulars');
  st.ak.o_lounge=g.AR.o_lounge.goal;st.flags.boss_o_lounge=1;st.ak.o_gallery=g.AR.o_gallery.goal;assert.equal(g.isOpen('o_pent'),true);assert.equal(g.isOpen('o_pump'),false);
});

/* ---------- R3 Hofamstadt part 7: the second minibosses (~360) ---------- */
test('Hofamstadt part 7: the Last-Orders Bell and the Noise Complaint guard the second grounds like the twins and the optimiser', ()=>{
  const g=game(),M=g.MON;
  assert.equal(g.AR.o_brew.boss,'lastbell');assert.equal(g.AR.o_lounge.boss,'noiseletter');
  for(const[k,h]of[['lastbell','twins'],['noiseletter','optimiser']]){const m=M[k],o=M[h];assert.equal(m.boss,1);assert.equal(m.lv,360,`${k} shows level 360`);
   assert.equal(m.hp,o.hp,`${k} as tough as ${h}`);assert.deepEqual(m.dm,o.dm);assert.ok(!m.el,'bosses carry no element');
   for(const[d]of m.d)assert.ok(g.ITEMS[d],`${k} drops ${d}`);assert.ok(g.ART.mon[m.s],`${k} has a sprite`)}
  assert.deepEqual(Array.from(g.areaLv('o_brew',0,1)),[360,370]);assert.deepEqual(Array.from(g.areaLv('o_lounge',0,1)),[360,370]);
  /* the mechanics speak in their own words */
  const st=g.st,S=g.stats(),bell=M.lastbell,nl=M.noiseletter;
  st.hp=1e9;const c={ehp:nl.hp,et:0,mr:nl.mech.route.every};g.bossMech(S,nl,c,.1);const d1=1e9-st.hp;
  assert.ok(d1>0);assert.match(c.el,/Read out loud/);
  st.hp=1e9;const c2={ehp:nl.hp,et:0,mr:nl.mech.route.every};g.bossMech({...S,resL:.75},nl,c2,.1);assert.ok(1e9-st.hp<d1,'lightning resistance helps');
  const c3={ehp:Math.floor(bell.hp*.49),et:0};g.bossMech(S,bell,c3,.1);assert.equal(c3.tw,1);assert.match(c3.el,/Last orders/);
  /* a gadget that held the speed-up back ends in the boss's own words, not the twins' */
  for(const[k,re]of[['lastbell',/bell/],['cleaningcrew',/night crew/],['twins',/second twin/]]){const x={ehp:1,et:0,tw:1,twd:.05};g.bossMech(S,M[k],x,.1);assert.equal(x.twd,0);assert.match(x.el,re)}
  /* beat Xaver -> Riverside Lofts: the bell (Regulars' ground) is your fight; beat Clarissa -> Pub Regulars: the complaint */
  st.flags.boss_busstop=1;g.act('region','hofamstadt');
  for(const a of ['o_swan','o_beer','o_flat','o_street','o_phase','o_boat','o_pool'])st.ak[a]=g.AR[a].goal;
  g.factionJoin(g.AR.o_street);assert.equal(st.fac,'lofts');
  assert.equal(g.bossReady(g.AR.o_brew),false,'brewery not cleared yet');st.ak.o_brew=g.AR.o_brew.goal;st.bossCD=0;
  assert.equal(g.bossReady(g.AR.o_brew),true,'the bell is ready');assert.equal(g.facAlly(g.AR.o_brew),false);
  st.flags.lastbell=1;assert.ok(g.birzerBuys('hofamstadt').some(b=>b.at==='lastbell'),'Mrs Birzer buys the brewery');
  assert.equal(g.diarySide(g.DIARY.find(e=>e.id==='lastbell')).id,'lastbell');
});

/* ---------- 22.12.2026 (Lutz): the end bosses of the districts are stronger than the boss curve; 23.12.2026: x2 instead of x1.2; 25.12.2026: x3.1, and Eileen, Big Gaz and the minibosses have a factor too (BOSS_HARD) ---------- */
test('bosses from Eileen on: extra HP and damage over the curve (end bosses 3.1, first minibosses 1.22, second 1.45, Eileen 1.25, Big Gaz 1.55), Big Red and Saint Pidge none', ()=>{
  const g=game(),M=g.MON,ids=Object.values(g.REGIONS).flatMap(r=>Array.from(r.boss||[])).map(a=>g.AR[a].boss);
  assert.deepEqual([...g.END_BOSS].sort(),[...ids].sort(),'END_BOSS lists the end boss of every district');
  for(const A of Object.values(g.AR)){const m=A.boss&&M[A.boss];if(!m||!g.BOSS_LV[A.id])continue;const x=ids.includes(A.boss)?3.1:A.boss==='gaz'?1.55:A.boss==='eileen'?1.25:A.reg&&A.fac?(A.vs?1.45:1.22):1,F=A.boss==='eileen'?{hp:3,dmg:1.5}:g.BOSS_F,L=g.BOSS_LV[A.id][0]*(g.BOSS_LVX[A.boss]||1);
   assert.ok(Math.abs(m.hp-g.fCurve('hp',L)*F.hp*x)<=1,`${A.boss}: HP ×${x}`);assert.ok(Math.abs(m.dm[1]-g.fCurve('dmg',L)*F.dmg*x)<=1,`${A.boss}: damage ×${x}`)}
});
/* ---------- R5 Weinburging part 10: the end bosses (~440); beating yours cleans up Weinburging ---------- */
test('Weinburging part 10: the House Rules and the Crane That Wants One More Floor wait at 440 like Horst and Unit 9', ()=>{
  const g=game(),M=g.MON;
  assert.equal(g.AR.w_green.boss,'houserules');assert.equal(g.AR.w_field.boss,'onemorefloor');
  for(const[k,h]of[['houserules','horst'],['onemorefloor','unit9']]){const m=M[k],o=M[h];assert.equal(m.boss,1);assert.equal(m.lv,440,`${k} shows level 440`);
   assert.equal(m.hp,o.hp,`${k} as tough as ${h}`);assert.deepEqual(m.dm,o.dm);assert.equal(m.eva,o.eva);assert.equal(m.acc,o.acc);assert.ok(!m.el,'bosses carry no element');
   for(const[d]of m.d)assert.ok(g.ITEMS[d],`${k} drops ${d}`);assert.ok(g.ART.mon[m.s],`${k} has a sprite`);assert.ok(g.CUTS[k],`${k} has its end cutscene`)}
  assert.deepEqual([g.FACTIONS.residents.bosses[2],g.FACTIONS.developers.bosses[2]],[M.houserules.n,M.onemorefloor.n],'the faction cards name them');
  assert.deepEqual(Array.from(g.areaLv('w_green',0,1)),[440,450]);assert.deepEqual(Array.from(g.areaLv('w_field',0,1)),[440,450]);
  assert.ok(g.REGION_END.weinburging&&g.REGION_END.weinburging.head,'front page');
  /* the mechanics speak in their own words */
  const S=g.stats(),w=M.houserules,f=M.onemorefloor;
  const c={ehp:f.hp,et:0,mdk:f.mech.dark.every-.05};g.bossMech(S,f,c,.1);assert.equal(c.dk,f.mech.dark.dur,'the load blocks the light');assert.match(c.el,/whole storey/);
  for(let t=0;t<f.mech.dark.dur+.2;t+=.1)g.bossMech(S,f,c,.1);assert.equal(c.dk,0);assert.match(c.el,/swings back/);
  const c2={ehp:w.hp,et:0,ra:w.mech.rally.every-.05};g.bossMech(S,w,c2,.1);assert.equal(c2.ry,1);assert.match(c2.el,/new paragraph/);
});
test('Weinburging part 10: beating your side\'s end boss cleans up Weinburging and the beta ends there', ()=>{
  /* beat Roswitha -> the Show Home Developers: the House Rules; beat Torsten -> the Residents’ Association: the Crane */
  for(const[first,fac,way,last,boss]of[['w_bins','developers',['w_play','w_room','w_watch'],'w_green','houserules'],['w_shell','residents',['w_plots','w_sign','w_roof'],'w_field','onemorefloor']]){
   const g=game(),st=g.st;st.flags.boss_busstop=1;g.act('region','weinburging');
   for(const id of['w_turf','w_hedge','w_show','w_bins','w_shell',...way])st.ak[id]=g.AR[id].goal;
   st.flags['boss_'+first]=1;g.factionJoin(g.AR[first]);assert.equal(st.fac,fac);st.flags['boss_'+way[1]]=1;
   assert.equal(g.isOpen(last),true);assert.equal(g.bossReady(g.AR[last]),false,'not cleared yet');
   st.ak[last]=g.AR[last].goal;st.bossCD=0;assert.equal(g.bossReady(g.AR[last]),true,`${boss} is ready`);
   assert.equal(g.regionCleared(),false);assert.equal(g.lineRuns('stadtalt'),false);
   st.flags['boss_'+last]=1;assert.equal(g.regionCleared(),true,`beating ${boss} cleans up Weinburging`);assert.equal(g.lineRuns('stadtalt'),false,'the beta ends here: the other lines stay shut');
   st.flags[boss]=1;assert.ok(g.birzerBuys('weinburging').some(b=>b.at===boss),'Mrs Birzer buys');
   assert.equal(g.diarySide(g.DIARY.find(e=>e.id===boss)).id,boss);
   assert.ok(g.regionEndAds('weinburging').length>=2,'front-page ads')}
});

/* ---------- R4 Berggalgen part 10: the end bosses (~440); beating yours cleans up Berggalgen ---------- */
test('Berggalgen part 10: the Shared Fridge and the Grant That Applied for Itself wait at 440 like Horst and Unit 9', ()=>{
  const g=game(),M=g.MON;
  assert.equal(g.AR.b_plenary.boss,'sharedfridge');assert.equal(g.AR.b_grants.boss,'selfgrant');
  for(const[k,h]of[['sharedfridge','horst'],['selfgrant','unit9']]){const m=M[k],o=M[h];assert.equal(m.boss,1);assert.equal(m.lv,440,`${k} shows level 440`);
   assert.equal(m.hp,o.hp,`${k} as tough as ${h}`);assert.deepEqual(m.dm,o.dm);assert.equal(m.eva,o.eva);assert.equal(m.acc,o.acc);assert.ok(!m.el,'bosses carry no element');
   for(const[d]of m.d)assert.ok(g.ITEMS[d],`${k} drops ${d}`);assert.ok(g.ART.mon[m.s],`${k} has a sprite`);assert.ok(g.CUTS[k],`${k} has its end cutscene`)}
  assert.deepEqual([g.FACTIONS.collective.bosses[2],g.FACTIONS.labadmin.bosses[2]],[M.sharedfridge.n,M.selfgrant.n],'the faction cards name them');
  assert.deepEqual(Array.from(g.areaLv('b_plenary',0,1)),[440,450]);assert.deepEqual(Array.from(g.areaLv('b_grants',0,1)),[440,450]);
  assert.ok(g.REGION_END.berggalgen&&g.REGION_END.berggalgen.head,'front page');
  /* the mechanics speak in their own words */
  const S=g.stats(),w=M.sharedfridge,f=M.selfgrant;
  const c={ehp:f.hp,et:0,mdk:f.mech.dark.every-.05};g.bossMech(S,f,c,.1);assert.equal(c.dk,f.mech.dark.dur,'small print');assert.match(c.el,/small print/);
  for(let t=0;t<f.mech.dark.dur+.2;t+=.1)g.bossMech(S,f,c,.1);assert.equal(c.dk,0);assert.match(c.el,/signature/);
  const c2={ehp:w.hp,et:0,ra:w.mech.rally.every-.05};g.bossMech(S,w,c2,.1);assert.equal(c2.ry,1);assert.match(c2.el,/shelf asks/);
});
test('Berggalgen part 10: beating your side\'s end boss cleans up Berggalgen and the beta ends there', ()=>{
  /* beat Malte -> the Lab Administration: the Shared Fridge; beat Edeltraud -> the Student Collective: the Grant */
  for(const[first,fac,way,last,boss]of[['b_lecture','labadmin',['b_hill','b_canteen','b_party'],'b_plenary','sharedfridge'],['b_glass','collective',['b_clean','b_pit','b_library'],'b_grants','selfgrant']]){
   const g=game(),st=g.st;st.flags.boss_busstop=1;g.act('region','berggalgen');
   for(const id of['b_campus','b_kitchen','b_lab','b_lecture','b_glass',...way])st.ak[id]=g.AR[id].goal;
   st.flags['boss_'+first]=1;g.factionJoin(g.AR[first]);assert.equal(st.fac,fac);st.flags['boss_'+way[1]]=1;
   assert.equal(g.isOpen(last),true);assert.equal(g.bossReady(g.AR[last]),false,'not cleared yet');
   st.ak[last]=g.AR[last].goal;st.bossCD=0;assert.equal(g.bossReady(g.AR[last]),true,`${boss} is ready`);
   assert.equal(g.regionCleared(),false);assert.equal(g.lineRuns('stadtalt'),false);
   st.flags['boss_'+last]=1;assert.equal(g.regionCleared(),true,`beating ${boss} cleans up Berggalgen`);assert.equal(g.lineRuns('stadtalt'),false,'the beta ends here: the other lines stay shut');
   st.flags[boss]=1;assert.ok(g.birzerBuys('berggalgen').some(b=>b.at===boss),'Mrs Birzer buys');
   assert.equal(g.diarySide(g.DIARY.find(e=>e.id===boss)).id,boss);
   assert.ok(g.regionEndAds('berggalgen').length>=2,'front-page ads')}
});

/* ---------- R3 Hofamstadt part 10: the end bosses (~440); beating yours cleans up Hofamstadt ---------- */
test('Hofamstadt part 10: the High-Water Mark and the Show Home of the Future wait at 440 like Horst and Unit 9', ()=>{
  const g=game(),M=g.MON;
  assert.equal(g.AR.o_pump.boss,'highwater');assert.equal(g.AR.o_pent.boss,'showhome');
  for(const[k,h]of[['highwater','horst'],['showhome','unit9']]){const m=M[k],o=M[h];assert.equal(m.boss,1);assert.equal(m.lv,440,`${k} shows level 440`);
   assert.equal(m.hp,o.hp,`${k} as tough as ${h}`);assert.deepEqual(m.dm,o.dm);assert.equal(m.eva,o.eva);assert.equal(m.acc,o.acc);assert.ok(!m.el,'bosses carry no element');
   for(const[d]of m.d)assert.ok(g.ITEMS[d],`${k} drops ${d}`);assert.ok(g.ART.mon[m.s],`${k} has a sprite`);assert.ok(g.CUTS[k],`${k} has its end cutscene`)}
  assert.deepEqual([g.FACTIONS.regulars.bosses[2],g.FACTIONS.lofts.bosses[2]],[M.highwater.n,M.showhome.n],'the faction cards name them');
  assert.deepEqual(Array.from(g.areaLv('o_pump',0,1)),[440,450]);assert.deepEqual(Array.from(g.areaLv('o_pent',0,1)),[440,450]);
  assert.ok(g.REGION_END.hofamstadt&&g.REGION_END.hofamstadt.head,'front page');
  /* the mechanics speak in their own words */
  const S=g.stats(),w=M.highwater,f=M.showhome;
  const c={ehp:f.hp,et:0,mdk:f.mech.dark.every-.05};g.bossMech(S,f,c,.1);assert.equal(c.dk,f.mech.dark.dur,'lights dimmed');assert.match(c.el,/dims the lights/);
  for(let t=0;t<f.mech.dark.dur+.2;t+=.1)g.bossMech(S,f,c,.1);assert.equal(c.dk,0);assert.match(c.el,/apology/);
  const c2={ehp:w.hp,et:0,ra:w.mech.rally.every-.05};g.bossMech(S,w,c2,.1);assert.equal(c2.ry,1);assert.match(c2.el,/water rises/);
});
test('Hofamstadt part 10: beating your side\'s end boss cleans up Hofamstadt and the beta ends there', ()=>{
  /* beat Xaver -> Riverside Lofts: the High-Water Mark; beat Clarissa -> Pub Regulars: the Show Home */
  for(const[first,fac,way,last,boss]of[['o_street','lofts',['o_boat','o_brew','o_plots'],'o_pump','highwater'],['o_phase','regulars',['o_pool','o_lounge','o_gallery'],'o_pent','showhome']]){
   const g=game(),st=g.st;st.flags.boss_busstop=1;g.act('region','hofamstadt');
   for(const id of['o_swan','o_beer','o_flat','o_street','o_phase',...way])st.ak[id]=g.AR[id].goal;
   st.flags['boss_'+first]=1;g.factionJoin(g.AR[first]);assert.equal(st.fac,fac);st.flags['boss_'+way[1]]=1;
   assert.equal(g.isOpen(last),true);assert.equal(g.bossReady(g.AR[last]),false,'not cleared yet');
   st.ak[last]=g.AR[last].goal;st.bossCD=0;assert.equal(g.bossReady(g.AR[last]),true,`${boss} is ready`);
   assert.equal(g.regionCleared(),false);assert.equal(g.lineRuns('stadtalt'),false);
   st.flags['boss_'+last]=1;assert.equal(g.regionCleared(),true,`beating ${boss} cleans up Hofamstadt`);assert.equal(g.lineRuns('stadtalt'),false,'the beta ends here: the other lines stay shut');
   st.flags[boss]=1;assert.ok(g.birzerBuys('hofamstadt').some(b=>b.at===boss),'Mrs Birzer buys');
   assert.equal(g.diarySide(g.DIARY.find(e=>e.id===boss)).id,boss);
   assert.ok(g.regionEndAds('hofamstadt').length>=2,'front-page ads')}
});

/* ---------- F1 / R1 part 2: the two Hafenost factions and their first areas ---------- */
test('factions: two per Hafenost, each with leader, perks, three bosses and its own first area', ()=>{
  const g=game(),F=g.FACTIONS,ids=g.factionsOf('hafenost');
  assert.deepEqual(ids.sort(),['mgmt','union']);
  for(const k of ids){const f=F[k];assert.ok(f.n&&f.lead&&f.d&&f.perks.length>=3,`${k} complete`);assert.equal(f.bosses.length,3,`${k}: 2 minibosses + 1 end boss`);
   const A=g.AR[f.area];assert.ok(A&&A.zone==='hafenost'&&A.fac===k,`${k} has its area`);assert.equal(A.from,'h_gate');assert.deepEqual(Array.from(g.areaLv(A.id)),[250,270])}
  assert.ok(g.CUTS.h_gate.length>=4,'intro cutscene for both factions');
  assert.ok(g.CUTS.h_gate.some(p=>p.t.includes(F.union.lead))&&g.CUTS.h_gate.some(p=>p.t.includes(F.mgmt.lead)),'both leaders speak');
});
test('factions: both first areas open once Gate 3 is cleared, and the cutscene is queued', ()=>{
  const g=game(),st=g.st;st.flags.boss_busstop=1;g.act('region','hafenost');
  assert.equal(g.isOpen('h_canteen'),false);assert.equal(g.isOpen('h_office'),false);
  st.ak.h_gate=g.AR.h_gate.goal;g.story('h_gate');
  assert.equal(g.isOpen('h_canteen'),true);assert.equal(g.isOpen('h_office'),true);
  assert.ok((st.csq||[]).includes('h_gate'),'faction intro queued');
  for(const id of ['h_canteen','h_office'])for(const[m]of g.AR[id].sp){const M=g.MON[m];assert.equal(M.lv,260,m);for(const[d]of M.d)assert.ok(g.ITEMS[d],`${m} drops ${d}`)}
  assert.ok(g.MON.clockin.hp>g.MON.parcel.hp,'harder than Gate 3');
  for(const id of ['h_canteen','h_office'])for(const u of g.AR[id].uq)assert.ok(g.ITEMS[u]&&g.ITEMS[u].uq,`legend ${u}`);
});

/* ---------- R1 part 2b: each faction's second area (270-290) ---------- */
test('factions: second area per faction opens after its first one, 270-290, own foes and loot', ()=>{
  const g=game(),st=g.st;st.flags.boss_busstop=1;g.act('region','hafenost');
  st.ak.h_gate=g.AR.h_gate.goal;g.story('h_gate');
  const pairs={union:['h_canteen','h_picket'],mgmt:['h_office','h_coldstore']};
  for(const[fac,[a1,a2]]of Object.entries(pairs)){const A=g.AR[a2];
   assert.equal(A.fac,fac);assert.equal(A.zone,'hafenost');assert.equal(A.from,a1);assert.deepEqual(Array.from(g.areaLv(a2)),[270,290]);
   assert.equal(g.isOpen(a2),false,`${a2} closed before ${a1} is cleared`);
   st.ak[a1]=g.AR[a1].goal;g.story(a1);assert.equal(g.isOpen(a2),true,`${a2} open after ${a1}`);
   for(const[m]of A.sp){const M=g.MON[m];assert.equal(M.lv,280,m);assert.ok(g.MON[m].mt,`${m} drops materials`);for(const[d]of M.d)assert.ok(g.ITEMS[d],`${m} drops ${d}`)}
   for(const u of A.uq)assert.ok(g.ITEMS[u]&&g.ITEMS[u].uq,`legend ${u}`)}
  assert.ok(g.MON.flask.hp>g.MON.locker.hp,'harder than the first faction areas');
});

/* ---------- F1 part 2: the first minibosses decide the side ---------- */
const facReady=g=>{const st=g.st;st.flags.boss_busstop=1;g.act('region','hafenost');for(const a of ['h_gate','h_canteen','h_office','h_picket','h_coldstore']){st.ak[a]=g.AR[a].goal;g.story(a)}st.bossCD=0;return st};
test('minibosses: Brunhilde at the Picket Line, Kevin in the Cold Store, both at 290 from the boss curve', ()=>{
  const g=game(),M=g.MON;
  assert.equal(g.AR.h_picket.boss,'brunhilde');assert.equal(g.AR.h_coldstore.boss,'kevin');
  for(const k of ['brunhilde','kevin']){const m=M[k];assert.equal(m.boss,1);assert.equal(m.lv,290,`${k} shows level 290`);assert.ok(m.hp>M.gaz.hp&&m.dm[1]>M.gaz.dm[1],`${k} is stronger than Big Gaz`);
   assert.ok(!m.el,'bosses carry no element');for(const[d]of m.d)assert.ok(g.ITEMS[d],`${k} drops ${d}`)}
  assert.deepEqual(Array.from(g.areaLv('h_picket',0,1)),[290,300]);
});
test('minibosses: the first one you beat decides the side, the new side’s boss stands down', ()=>{
  const g=game(),st=facReady(g);
  assert.equal(g.facOf(),'');assert.ok(g.bossReady(g.AR.h_picket)&&g.bossReady(g.AR.h_coldstore),'both ready before the choice');
  assert.equal(g.facRival('union'),'mgmt');assert.equal(g.facRival('mgmt'),'union');
  g.factionJoin(g.AR.h_picket);assert.equal(st.fac,'mgmt','beat the union steward: management takes you on');
  assert.equal(g.bossReady(g.AR.h_coldstore),false,'Kevin is on your side now');assert.equal(g.bossReady(g.AR.h_picket),true,'Brunhilde can be fought again');
  g.factionJoin(g.AR.h_coldstore);assert.equal(st.fac,'mgmt','the side is final');
  const g2=game();g2.loadSave(JSON.parse(g.saveJson()));assert.equal(g2.facOf(),'mgmt','the side survives save and load');
});
test('faction perks: only after joining, only in the faction region, union night bonus on harder shifts', ()=>{
  const g=game(),st=facReady(g);
  st.area='h_gate';assert.equal(g.facE(),null,'no side yet, no perks');
  const hp0=g.stats().maxHp;
  g.factionJoin(g.AR.h_coldstore);assert.equal(st.fac,'union');
  st.area='h_gate';st.adiff={};assert.deepEqual({...g.facE()},{...g.FACTIONS.union.e},'union perks in Hafenost');
  assert.ok(g.stats().maxHp>hp0,'more Max HP in Hafenost');
  st.ak.h_gate=1e6;st.adiff={h_gate:1};assert.ok(g.facE().xp>0,'more XP on a night shift');
  st.area='hall';assert.equal(g.facE(),null,'no perks outside the region');
  for(const k of ['union','mgmt']){const L=g.facFx(k);assert.ok(L.length>=3&&L.some(s=>s.includes(g.FTRADE[k].kit.n)),`${k} perk lines`)} /* F1 part 6: the third perk is the trader's kit */
  const g2=game(),st2=facReady(g2);g2.factionJoin(g2.AR.h_picket);st2.area='h_picket';
  assert.ok(g2.facE().aspd>0&&g2.facE().mc>0,'management: attack speed and coins');
});
test('faction trader: kit steps cost coins and add region perks, gadgets only for your side', ()=>{
  const g=game(),st=facReady(g);st.coins=1e6;
  g.act('fkit');assert.equal((st.fkit||{}).union||0,0,'no trader before joining');
  g.factionJoin(g.AR.h_coldstore);assert.equal(st.fac,'union');
  st.area='h_gate';st.adiff={};const d0=g.facE().dmgP||0;
  g.act('fkit');assert.equal(st.fkit.union,1);assert.equal(st.coins,1e6-g.FTRADE.union.kit.cost[0]);
  near(g.facE().dmgP-d0,g.FTRADE.union.kit.e.dmgP,1e-9,'one step of workshop tools');
  for(let i=0;i<9;i++)g.act('fkit');assert.equal(st.fkit.union,g.FTRADE.union.kit.cost.length,'ladder stops at the top');
  g.act('xbuy','chock');assert.ok(!(st.gad||{}).chock,'management gadget not sold to union members');
  g.act('xbuy','cones');assert.equal(st.gad.cones,1,'union gadget bought');
});
test('faction traders: every faction of a finished district has one, with two gadgets against the rival faction\'s later bosses (R2 part 11)', ()=>{
  const g=game();
  for(const k of Object.keys(g.FACTIONS)){const T=g.FTRADE[k];
   /* a district still being built (wip) gets its traders in a later part; until then the missing perk has to be announced as "coming later" */
   if(g.REGIONS[g.FACTIONS[k].reg].wip&&!T){assert.ok((g.FACTIONS[k].soon||[]).length,`${k}: the missing trader is announced`);continue}
   assert.ok(T,`${k} has a trader`);assert.equal(T.kit.names.length,T.kit.cost.length,`${k} kit names`);
   assert.ok(!(g.FACTIONS[k].soon||[]).length,`${k}: no perk left for later`);
   const R=g.FACTIONS[k].bosses,riv=Object.keys(g.FACTIONS).find(x=>x!==k&&g.FACTIONS[x].reg===g.FACTIONS[k].reg),gads=Object.values(g.GADGET).filter(G=>G.fac===k);
   assert.equal(gads.length,2,`${k} sells two gadgets`);
   for(const ic of [T.ic,...gads.map(G=>G.ic)])assert.ok(g.ART.icons[ic],`${k}: icon ${ic} exists`); /* a missing icon breaks the whole district map */
   for(const G of gads){assert.ok(g.MON[G.boss]&&g.MON[G.boss].mech&&g.MON[G.boss].mech[G.k],`${G.n} blocks a real ability of ${G.boss}`);
    assert.ok(g.FACTIONS[riv].bosses.slice(1).includes(g.MON[G.boss].n),`${G.n} is against the rival's later bosses`)}
   assert.ok(!R.some(n=>gads.some(G=>g.MON[G.boss].n===n)),`${k} sells nothing against its own bosses`)}
  const L=g.facFx('heritage');assert.ok(L.some(s=>s.includes(g.FTRADE.heritage.kit.n)),'heritage perk lines name the kit');
});
test('minibosses: a real fight against Kevin runs his review volleys and a win sets the side', ()=>{
  const g=game(),st=facReady(g);g.setSim(true);g.MON.kevin.dm=[1,1];g.MON.kevin.regen=0;g.act('boss','h_coldstore');assert.ok(st.act&&st.act.boss,'fight started'); /* a level-1 hero: Kevin's hits made harmless */
  let t=0,seen=false;while(st.act&&st.act.boss&&t<170){g.tick(.25);t+=.25;if(st.c&&/Performance review/.test(st.c.el||'')){seen=true;st.c.ehp=1}}
  assert.ok(seen,'review volley every few seconds');
  assert.ok(st.flags.boss_h_coldstore,'won once Kevin was down to 1 HP');assert.equal(st.fac,'union','beat Kevin: the union takes you on');
  assert.equal(g.bossReady(g.AR.h_picket),false,'Brunhilde is on your side now');
});

/* ---------- R1 part 3: areas on the beaten faction's ground (290-320) ---------- */
test('factions: the beaten faction\'s area opens only for the side that beat its miniboss', ()=>{
  const g=game(),st=g.st;st.flags.boss_busstop=1;g.act('region','hafenost');
  for(const a of ['h_gate','h_canteen','h_office','h_picket','h_coldstore'])st.ak[a]=g.AR[a].goal;
  const pairs={h_quay:['union','h_picket'],h_sort:['mgmt','h_coldstore']};
  for(const[id,[vs,from]]of Object.entries(pairs)){const A=g.AR[id];
   assert.equal(A.vs,vs);assert.equal(A.from,from);assert.equal(A.zone,'hafenost');assert.deepEqual(Array.from(g.areaLv(id)),[290,320]);
   for(const[m]of A.sp){const M=g.MON[m];assert.equal(M.lv,305,m);assert.ok(M.mt,`${m} drops materials`);for(const[d]of M.d)assert.ok(g.ITEMS[d],`${m} drops ${d}`)}
   for(const u of A.uq)assert.ok(g.ITEMS[u]&&g.ITEMS[u].uq,`legend ${u}`)}
  assert.equal(g.isOpen('h_quay'),false,'closed before any miniboss');assert.equal(g.isOpen('h_sort'),false);
  /* beat Brunhilde (union) -> management -> the union's quay opens, management's hall stays shut */
  st.flags.boss_h_picket=1;g.factionJoin(g.AR.h_picket);assert.equal(st.fac,'mgmt');
  assert.equal(g.isOpen('h_quay'),true);assert.equal(g.isOpen('h_sort'),false);
  /* the other way round */
  delete st.flags.boss_h_picket;st.fac=null;st.flags.boss_h_coldstore=1;g.factionJoin(g.AR.h_coldstore);assert.equal(st.fac,'union');
  assert.equal(g.isOpen('h_sort'),true);assert.equal(g.isOpen('h_quay'),false);
  assert.ok(g.MON.cranehook.hp>g.MON.flask.hp,'harder than the second faction areas');
});

/* ---------- R1 part 4: the second areas on the beaten faction's ground (320-360) ---------- */
test('factions: the second area on the beaten faction\'s ground opens after the first one is cleared', ()=>{
  const g=game(),st=g.st;st.flags.boss_busstop=1;g.act('region','hafenost');
  for(const a of ['h_gate','h_canteen','h_office','h_picket','h_coldstore'])st.ak[a]=g.AR[a].goal;
  const pairs={h_ship:['union','h_quay'],h_depot:['mgmt','h_sort']};
  for(const[id,[vs,from]]of Object.entries(pairs)){const A=g.AR[id];
   assert.equal(A.vs,vs);assert.equal(A.from,from);assert.equal(A.zone,'hafenost');assert.deepEqual(Array.from(g.areaLv(id)),[320,360]);
   for(const[m]of A.sp){const M=g.MON[m];assert.equal(M.lv,340,m);assert.ok(M.mt,`${m} drops materials`);for(const[d]of M.d)assert.ok(g.ITEMS[d],`${m} drops ${d}`)}
   for(const u of A.uq)assert.ok(g.ITEMS[u]&&g.ITEMS[u].uq,`legend ${u}`)}
  /* beat Brunhilde -> management -> the ship opens only once the quay is cleared; the depot stays shut */
  st.flags.boss_h_picket=1;g.factionJoin(g.AR.h_picket);assert.equal(st.fac,'mgmt');
  assert.equal(g.isOpen('h_ship'),false,'quay not cleared yet');st.ak.h_quay=g.AR.h_quay.goal;
  assert.equal(g.isOpen('h_ship'),true);st.ak.h_sort=g.AR.h_sort.goal;assert.equal(g.isOpen('h_depot'),false,'not your fight');
  assert.match(g.facVsMsg(g.AR.h_depot),/not your fight/);
  /* the other way round */
  delete st.flags.boss_h_picket;st.fac=null;st.flags.boss_h_coldstore=1;g.factionJoin(g.AR.h_coldstore);assert.equal(st.fac,'union');
  assert.equal(g.isOpen('h_depot'),true);assert.equal(g.isOpen('h_ship'),false);
  st.fac=null;assert.match(g.facVsMsg(g.AR.h_ship),/Brunhilde/,'the lock text names the miniboss at the start of the chain');
  assert.ok(g.MON.boxstack.hp>g.MON.cranehook.hp,'harder than the first areas on that ground');
});

/* ---------- F1 part 4: the second minibosses (~360) at the end of the beaten faction's ground ---------- */
test('second minibosses: Pallet Jack Twins on the ship, Route Optimiser 3000 in the depot, both at 360 and harder than the first', ()=>{
  const g=game(),M=g.MON;
  assert.equal(g.AR.h_ship.boss,'twins');assert.equal(g.AR.h_depot.boss,'optimiser');
  for(const k of ['twins','optimiser']){const m=M[k];assert.equal(m.boss,1);assert.equal(m.lv,360,`${k} shows level 360`);
   assert.ok(m.hp>M.brunhilde.hp&&m.dm[1]>M.brunhilde.dm[1],`${k} is stronger than Brunhilde`);assert.ok(!m.el,'bosses carry no element');
   for(const[d]of m.d)assert.ok(g.ITEMS[d],`${k} drops ${d}`);assert.ok(g.ART.mon[m.s],`${k} has a sprite`)}
  assert.deepEqual(Array.from(g.areaLv('h_ship',0,1)),[360,370]);assert.deepEqual(Array.from(g.areaLv('h_depot',0,1)),[360,370]);
  /* joined management by beating Brunhilde: the twins (union) are your fight once the ship is cleared */
  const st=g.st;st.flags.boss_busstop=1;g.act('region','hafenost');
  for(const a of ['h_gate','h_canteen','h_office','h_picket','h_coldstore','h_quay'])st.ak[a]=g.AR[a].goal;
  st.flags.boss_h_picket=1;g.factionJoin(g.AR.h_picket);assert.equal(st.fac,'mgmt');
  assert.equal(g.bossReady(g.AR.h_ship),false,'ship not cleared yet');st.ak.h_ship=g.AR.h_ship.goal;
  assert.equal(g.bossReady(g.AR.h_ship),true,'the twins are ready');assert.equal(g.facAlly(g.AR.h_ship),false);
});
test('second minibosses: the twins speed up at half life, the optimiser sends a van that skips the hit roll', ()=>{
  const g=game(),st=g.st,S=g.stats(),tw=g.MON.twins,op=g.MON.optimiser;
  const c={ehp:tw.hp,et:0};g.bossMech(S,tw,c,.1);assert.ok(!c.tw,'full life: one twin');
  c.ehp=Math.floor(tw.hp*.49);g.bossMech(S,tw,c,.1);assert.equal(c.tw,1,'below half: the second twin takes over');
  st.hp=1e9;const c2={ehp:op.hp,et:0,mr:op.mech.route.every-.05};g.bossMech(S,op,c2,.1);const d1=1e9-st.hp;
  assert.ok(d1>0,'the van hits');assert.match(c2.el,/Route recalculated/);assert.equal(c2.mr,0);
  /* lightning resistance cuts the elemental share */
  st.hp=1e9;const c3={ehp:op.hp,et:0,mr:op.mech.route.every};g.bossMech({...S,resL:.75},op,c3,.1);const d2=1e9-st.hp;
  assert.ok(d2>0&&d2<d1,`resistance helps (${d2} < ${d1})`);
});

/* ---------- R1 part 5: the third areas on the beaten faction's ground (360-400), behind the second miniboss ---------- */
test('factions: the third area on the beaten faction\'s ground opens once its second miniboss is beaten', ()=>{
  const g=game(),st=g.st;st.flags.boss_busstop=1;g.act('region','hafenost');
  for(const a of ['h_gate','h_canteen','h_office','h_picket','h_coldstore','h_quay','h_sort','h_ship','h_depot'])st.ak[a]=g.AR[a].goal;
  const pairs={h_club:['union','h_ship'],h_cloud:['mgmt','h_depot']};
  for(const[id,[vs,from]]of Object.entries(pairs)){const A=g.AR[id];
   assert.equal(A.vs,vs);assert.equal(A.from,from);assert.equal(A.zone,'hafenost');assert.deepEqual(Array.from(g.areaLv(id)),[360,400]);
   for(const[m]of A.sp){const M=g.MON[m];assert.equal(M.lv,380,m);assert.ok(M.mt,`${m} drops materials`);assert.ok(g.ART.mon[M.s],`${m} has a sprite`);for(const[d]of M.d)assert.ok(g.ITEMS[d],`${m} drops ${d}`)}
   for(const u of A.uq)assert.ok(g.ITEMS[u]&&g.ITEMS[u].uq,`legend ${u}`)}
  /* beat Brunhilde -> management: the club needs the Pallet Jack Twins beaten, clearing the ship is not enough */
  st.flags.boss_h_picket=1;g.factionJoin(g.AR.h_picket);assert.equal(st.fac,'mgmt');
  assert.equal(g.isOpen('h_club'),false,'twins not beaten yet');assert.match(g.facVsMsg(g.AR.h_club),/Pallet Jack Twins/);
  st.flags.boss_h_ship=1;assert.equal(g.isOpen('h_club'),true);st.flags.boss_h_depot=1;assert.equal(g.isOpen('h_cloud'),false,'not your fight');
  /* the other way round */
  delete st.flags.boss_h_picket;st.fac=null;st.flags.boss_h_coldstore=1;g.factionJoin(g.AR.h_coldstore);assert.equal(st.fac,'union');
  assert.equal(g.isOpen('h_cloud'),true);assert.equal(g.isOpen('h_club'),false);
  assert.ok(g.MON.skittles.hp>g.MON.boxstack.hp,'harder than the second areas on that ground');
});

/* ---------- R1 part 6: the fourth areas on the beaten faction's ground (400-440), before the end bosses ---------- */
test('factions: the fourth area on the beaten faction\'s ground opens once the third is cleared', ()=>{
  const g=game(),st=g.st;st.flags.boss_busstop=1;g.act('region','hafenost');
  for(const a of ['h_gate','h_canteen','h_office','h_picket','h_coldstore','h_quay','h_sort','h_ship','h_depot'])st.ak[a]=g.AR[a].goal;
  const pairs={h_unionhall:['union','h_club'],h_darkstore:['mgmt','h_cloud']};
  for(const[id,[vs,from]]of Object.entries(pairs)){const A=g.AR[id];
   assert.equal(A.vs,vs);assert.equal(A.from,from);assert.equal(A.zone,'hafenost');assert.deepEqual(Array.from(g.areaLv(id)),[400,440]);
   for(const[m]of A.sp){const M=g.MON[m];assert.equal(M.lv,420,m);assert.ok(M.mt,`${m} drops materials`);assert.ok(g.ART.mon[M.s],`${m} has a sprite`);for(const[d]of M.d)assert.ok(g.ITEMS[d],`${m} drops ${d}`)}
   for(const u of A.uq)assert.ok(g.ITEMS[u]&&g.ITEMS[u].uq,`legend ${u}`)}
  /* beat Brunhilde -> management: the union hall needs the social club cleared */
  st.flags.boss_h_picket=1;g.factionJoin(g.AR.h_picket);assert.equal(st.fac,'mgmt');st.flags.boss_h_ship=1;
  assert.equal(g.isOpen('h_unionhall'),false,'club not cleared');assert.match(g.facVsMsg(g.AR.h_unionhall),/Social Club/);
  st.ak.h_club=g.AR.h_club.goal;assert.equal(g.isOpen('h_unionhall'),true);
  st.flags.boss_h_depot=1;st.ak.h_cloud=g.AR.h_cloud.goal;assert.equal(g.isOpen('h_darkstore'),false,'not your fight');
  /* the other way round */
  delete st.flags.boss_h_picket;st.fac=null;st.flags.boss_h_coldstore=1;g.factionJoin(g.AR.h_coldstore);assert.equal(st.fac,'union');
  assert.equal(g.isOpen('h_darkstore'),true);assert.equal(g.isOpen('h_unionhall'),false);
  assert.ok(g.MON.chairstack.hp>g.MON.skittles.hp,'harder than the third areas on that ground');
});

/* ---------- F1 part 5: the end bosses (~440) at the end of the beaten faction's ground; beating yours cleans up the region ---------- */
test('end bosses: Horst in the union hall, Unit 9 in the dark store, both at 440, harder than the second minibosses', ()=>{
  const g=game(),M=g.MON;
  assert.equal(g.AR.h_unionhall.boss,'horst');assert.equal(g.AR.h_darkstore.boss,'unit9');
  for(const k of ['horst','unit9']){const m=M[k];assert.equal(m.boss,1);assert.equal(m.lv,440,`${k} shows level 440`);
   assert.ok(m.hp>M.twins.hp&&m.dm[1]>M.twins.dm[1],`${k} is stronger than the twins`);assert.ok(!m.el,'bosses carry no element');
   for(const[d]of m.d)assert.ok(g.ITEMS[d],`${k} drops ${d}`);assert.ok(g.ART.mon[m.s],`${k} has a sprite`)}
  assert.deepEqual(Array.from(g.areaLv('h_unionhall',0,1)),[440,450]);assert.deepEqual(Array.from(g.areaLv('h_darkstore',0,1)),[440,450]);
  assert.deepEqual(Array.from(g.REGIONS.hafenost.boss),['h_unionhall','h_darkstore']);
});
test('end bosses: beating your side\'s end boss cleans up Hafenost and the beta ends there', ()=>{
  const g=game(),st=g.st;st.flags.boss_busstop=1;g.act('region','hafenost');
  for(const a of ['h_gate','h_canteen','h_office','h_picket','h_coldstore','h_sort','h_depot','h_cloud'])st.ak[a]=g.AR[a].goal;
  st.flags.boss_h_coldstore=1;g.factionJoin(g.AR.h_coldstore);assert.equal(st.fac,'union');st.flags.boss_h_depot=1;
  assert.equal(g.isOpen('h_darkstore'),true,'the dark store is open for union heroes');assert.equal(g.isOpen('h_unionhall'),false,'not the union hall');
  assert.equal(g.bossReady(g.AR.h_darkstore),false,'not cleared yet');st.ak.h_darkstore=g.AR.h_darkstore.goal;
  assert.equal(g.bossReady(g.AR.h_darkstore),true,'Unit 9 is ready');assert.equal(g.regionCleared(),false);
  st.flags.boss_h_darkstore=1;assert.equal(g.regionCleared(),true,'beating Unit 9 cleans up the region');
});
test('end bosses: Horst rallies the branch (harder hits), Unit 9 switches the lights off (less Accuracy, faster attacks)', ()=>{
  const g=game(),st=g.st,S=g.stats(),h=g.MON.horst,u=g.MON.unit9;
  const c={ehp:h.hp,et:0,ra:h.mech.rally.every-.05};g.bossMech(S,h,c,.1);assert.equal(c.ry,1,'one member joined');
  for(let i=0;i<20;i++){c.ra=h.mech.rally.every;g.bossMech(S,h,c,.1)}assert.equal(c.ry,h.mech.rally.max,'up to a full branch');
  const c2={ehp:u.hp,et:0,mdk:u.mech.dark.every-.05};g.bossMech(S,u,c2,.1);assert.equal(c2.dk,u.mech.dark.dur,'lights out');assert.match(c2.el,/Lights out/);
  for(let t=0;t<u.mech.dark.dur+.2;t+=.1)g.bossMech(S,u,c2,.1);assert.equal(c2.dk,0,'lights back on');
});

/* ---------- Story of the choice (Mrs Birzer expands into your region) ---------- */
test('story of the choice: riding a line plays its cutscene with the other lines leaving without you', ()=>{
  const g=game(),st=g.st;st.flags.boss_busstop=1;g.act('region','hafenost');
  assert.ok(st.csq.includes('ride_hafenost'),'ride cutscene queued');
  const txt=g.CUTS.ride_hafenost.map(P=>P.t).join(' ');
  for(const k of ['stadtalt','hofamstadt','berggalgen','weinburging'])assert.ok(txt.includes(g.REGIONS[k].bye),`bye text of ${k}`);
  assert.ok(!txt.includes(g.REGIONS.hafenost.bye),'not your own line');
});
test('story of the choice: Mrs Birzer buys one property per story step, the end boss win is announced once', ()=>{
  const g=game(),st=g.st;st.flags.boss_busstop=1;g.act('region','hafenost');
  assert.equal(g.birzerBuys('hafenost').length,0);assert.equal(g.regionAds().length,1,'her first ad as soon as you ride the line');
  g.story('h_gate');g.story('synergy');g.story('optimiser');
  assert.deepEqual([...g.birzerBuys('hafenost').map(b=>b.at)],['h_gate','synergy','optimiser']);
  assert.equal(g.regionAds().length,2,'only the two newest ads');
  for(const b of g.BIRZER_BUYS.hafenost)assert.ok(g.AREAS.some(A=>A.beat===b.at||A.bossBeat===b.at),`${b.at} is a story flag of an area`);
  st.flags.boss_h_darkstore=1;g.story('unit9');g.regionWin(g.AR.h_darkstore);
  assert.equal(st.flags.rclear_hafenost,1);assert.ok(st.csq.includes('unit9'),'front page cutscene queued');
  assert.ok(g.regionEndAds('hafenost')[0].startsWith('COMING SOON'),'her newest buy leads the front page ads');
  g.regionWin(g.AR.h_darkstore);assert.equal(st.flags.rclear_hafenost,1,'once only');
  const g2=game();g2.st.flags.boss_busstop=1;g2.act('region','hafenost');g2.regionWin(g2.AR.h_picket);assert.equal(g2.st.flags.rclear_hafenost,undefined,'a miniboss does not clear the region');
});
test('diary: every story entry has a place in the order, side pairs count once and point at each other', ()=>{
  const g=game(),st=g.st;
  for(const e of g.DIARY)if(!e.ten&&!e.pet)assert.ok(g.DIARY_ORDER.includes(e.id),`${e.id} in DIARY_ORDER`);
  const pairs=g.DIARY.filter(e=>e.alt);assert.equal(pairs.length,30); /* R2 part 4: chairwoman/superhost; part 7: inspector/cleaningcrew; part 10: founder/algorithm; R3 part 4: headregular/curator; part 7: lastbell/noiseletter; part 10: highwater/showhome; R4 part 4: floorspeaker/professor; part 7: dishrota/reviewer2; part 10: sharedfridge/selfgrant; R5 part 4: hedgewarden/salesdirector; part 7: generalmeeting/repaymentplan; part 10: houserules/onemorefloor */
  for(const e of pairs)assert.equal(g.DIARY.find(x=>x.id===e.alt).alt,e.id,`${e.id} <-> ${e.alt}`);
  const n=g.diaryTotal();assert.equal(n,g.DIARY.filter(e=>!e.ten&&!e.pet).length+2+Object.keys(g.PET_AREA).length-15);
  st.flags.synergy=1;st.fac='union';assert.equal(g.diaryLeft(g.DIARY.find(e=>e.id==='steward')),false,'the other side’s entry is gone');
  assert.equal(g.diarySide(g.DIARY.find(e=>e.id==='twins')).id,'optimiser','union heroes write the depot entry next');
});
test('two-handers (E7): take both hands, block the off hand, only drop after Big Gaz', ()=>{
  const G=game(),st=G.st;st.lvl=300;
  const ths=Object.keys(G.ITEMS).filter(id=>G.ITEMS[id].th);
  assert.ok(ths.length>=7,'at least seven two-handers');
  for(const id of ths){assert.equal(G.ITEMS[id].sl,'main',id);
    const where=G.AREAS.filter(A=>(A.sp||[]).some(([f])=>(G.MON[f].d||[]).some(([d])=>d===id)));
    assert.ok(where.length&&where.every(A=>A.reg),`${id} drops only in a region`)}
  const sh=G.mkItem('palletboard',{r:1,il:240}),one=G.mkItem('scangun',{r:1,il:240}),two=G.mkItem('crowbar2h',{r:1,il:240});
  st.bag.push(one,sh);G.act('equip',one.uid);G.act('equip',sh.uid);
  assert.equal(st.eq.off,sh);const withShield=G.stats();
  st.bag.push(two);G.act('equip',two.uid);
  assert.equal(st.eq.main,two,'two-hander in the main hand');assert.equal(st.eq.off,null,'off hand emptied');
  assert.ok(st.bag.includes(sh)&&st.bag.includes(one),'both old items back in the bag');
  assert.ok(G.thMain());
  /* putting the shield back moves the two-hander out */
  G.act('equip',sh.uid);assert.equal(st.eq.off,sh);assert.equal(st.eq.main,null);assert.ok(st.bag.includes(two));
  /* worn together by force (old save, loadout): the off hand does not count */
  st.eq.main=two;st.bag=st.bag.filter(x=>x!==two);const a=G.stats();st.eq.off=null;const b=G.stats();
  assert.equal(a.def,b.def,'off hand ignored under a two-hander');
  assert.ok(withShield.dmax<a.dmax,'more damage than one-hander + shield');
  assert.ok(G.GEAR_TWOH_TH>1&&G.GEAR_TWOH_TH<G.GEAR_TWOH);
});

/* ---------- E6: sockets and gems ---------- */
test('sockets: only region gear, body armour and two-handers 2', ()=>{
  const G=game(),{sockN,ITEMS,GEM_SOCK_ITEM}=G;
  assert.equal(sockN({id:'hatchet'}),0,'block gear has no socket');
  assert.equal(sockN({id:'scangun'}),1,'region weapon 1');
  assert.equal(sockN({id:'hivis'}),2,'region body armour 2');
  assert.equal(sockN({id:'crowbar2h'}),2,'two-hander 2');
  for(const id in GEM_SOCK_ITEM)assert.ok(ITEMS[id],'socket item exists: '+id);
});
test('gems: tier from item level, put in, count in stats, take out for coins, back on sale', ()=>{
  const G=game(),{gemTier,mkItem,gemBag,gemPut,gemTake,gemSocks,act,GEM_OUT,gemVal}=G;const st=G.st;
  assert.equal(gemTier(240),1);assert.equal(gemTier(300),2);assert.equal(gemTier(450),4);assert.equal(gemTier(5000),5);
  const it=mkItem('scangun',{r:2,il:240});st.eq.main=it;gemBag().push({uid:9001,g:'ringpull',t:3});
  const d0=G.stats().dmax;
  assert.ok(gemPut(9001,'main',0),'put the gem in');assert.equal(gemBag().length,0);
  near(gemVal(gemSocks(it)[0]),.051,1e-9,'ring-pull T3 = 3% x 1.7');
  const d1=G.stats().dmax;assert.ok(d1>d0,`damage grows with the gem (${d0} -> ${d1})`);
  assert.ok(!gemPut(9001,'main',0),'no gem left to put');
  st.coins=GEM_OUT[2]-1;assert.ok(!gemTake('main',0),'too poor to take it out');
  st.coins=GEM_OUT[2]+10;assert.ok(gemTake('main',0));near(st.coins,10,1e-9,'paid the tier 3 price');assert.equal(gemBag().length,1);
  assert.equal(G.stats().dmax,d0,'gem out: damage back');
  gemPut(9001,'main',0);st.eq.main=null;st.bag.push(it);act('sella2');assert.ok(st.bag.includes(it),'sell all skips an item with gems');
  act('sell',String(it.uid));assert.ok(!st.bag.includes(it));assert.equal(gemBag().length,1,'selling returns the gem');
});
test('gems: full pouch sells the weakest, drops only in region areas', ()=>{
  const G=game(),{gemAdd,gemBag,GEM_CAP,dropGem}=G;const st=G.st;
  for(let i=0;i<GEM_CAP;i++)gemAdd({uid:100+i,g:'libcard',t:3});const c0=st.coins;gemAdd({uid:999,g:'libcard',t:1});
  assert.equal(gemBag().length,GEM_CAP);assert.ok(!gemBag().some(g=>g.uid===999),'the weakest (new T1) went');assert.ok(st.coins>c0);
  const n=gemBag().length;dropGem(250);assert.equal(gemBag().length,n,'pouch stays at the cap');
});
/* ---------- J1 the Jeweller ---------- */
test('jeweller: boarded up before Big Gaz, open after; her shop stands on the street and survives a reload', ()=>{
  const g=game();assert.equal(g.jewelOpen(),false,'fresh game');
  g.st.flags.boss_busstop=1;assert.equal(g.jewelOpen(),true,'after Big Gaz');
  assert.equal(g.zoneOf('jeweller'),'street');assert.ok(g.CUTS.jeweller&&g.CUTS.jeweller.length>=3,'move-in scene');
  assert.equal(g.WHO.krystal,'Krystal');assert.ok(g.ART.mon.p_krystal_n&&g.ART.mon.p_krystal_h,'portrait');
  g.st.area='jeweller';const s=JSON.parse(g.saveJson());g.loadSave(s);assert.equal(g.st.area,'jeweller','area kept on load');
});
test('jeweller: rerolls worn gear as well as bagged gear', ()=>{
  const g=game();g.st.flags.boss_busstop=1;g.st.region='hafenost';g.st.coins=1e9;
  const it=g.mkItem('plunger',{r:5,il:200});g.st.eq.main=it;assert.equal(g.rrFind(it.uid),it,'worn item found');
  assert.equal(g.rerollItem(it),true);assert.ok(it.rr>=1);
  const b=g.mkItem('plunger',{r:5,il:200});g.st.bag.push(b);assert.equal(g.rrFind(b.uid),b,'bag item found');
  assert.ok(g.jewelInfo().includes('Reroll affixes'));
});
test('jeweller: her levels run on the shop job code (order, materials, own coin prices)', ()=>{
  const g=game(),st=g.st;st.flags.boss_busstop=1;g.jewelInit();const t=st.ten.t.jeweller;
  assert.equal(t.lv,1);assert.equal(st.ten.slots.includes('jeweller'),false,'not one of the three shop units');
  assert.equal(g.tenQ('jeweller').k,'gem');assert.equal(g.tenCost('jeweller',2),g.JEWEL.cost[2]);assert.equal(g.JEWEL.q.length,9,'nine orders for ten levels');
  for(let i=0;i<g.JEWEL.q[0].n;i++)g.dropGem(300);assert.equal(g.tenProg('jeweller'),g.JEWEL.q[0].n,'gems found count');
  for(const[k,n]of Object.entries(g.JEWEL.q[0].m))st.mats[k]=n;st.coins=g.JEWEL.cost[2];g.act('tgive','jeweller');
  assert.equal(g.tenReady('jeweller'),true);g.act('tlvl','jeweller');assert.equal(t.lv,2);assert.equal(st.coins,0,'paid her price');
  const s=JSON.parse(g.saveJson());g.loadSave(s);assert.equal(g.st.ten.t.jeweller.lv,2,'level kept on load');
});
test('jeweller: crack gems into grit, cut a chosen kind, fuse three equal gems into the next tier', ()=>{
  const g=game(),st=g.st;st.flags.boss_busstop=1;g.jewelInit();st.coins=1e6;st.gems=[];
  const add=(k,t)=>{const x={uid:st.nid++,g:k,t};st.gems.push(x);return x};
  const a=add('libcard',2);assert.equal(g.gemCrack(a.uid),g.GEM_GRIT[1]);assert.equal(st.grit,g.GEM_GRIT[1]);assert.equal(st.gems.length,0);
  st.grit=g.GEM_CUT.grit;for(const[k,n]of Object.entries(g.GEM_CUT.m))st.mats[k]=n;
  assert.equal(g.gemCut('catseye'),null,'Cat’s-Eye only from level 3');
  const c=g.gemCut('ringpull');assert.ok(c);assert.equal(c.t,1);assert.equal(st.grit,0);assert.equal(st.gems.length,1);
  add('ringpull',1);add('ringpull',1);
  assert.equal(g.gemUpgrade('ringpull',1),null,'level 1 cannot upgrade');
  st.ten.t.jeweller.lv=2;const c0=st.coins,u=g.gemUpgrade('ringpull',1);assert.ok(u);assert.equal(u.t,2);
  assert.equal(st.gems.length,1,'three gems became one');assert.equal(c0-st.coins,g.GEM_UP[1]);
  assert.equal(g.gemUpgrade('ringpull',2),null,'Polished needs level 4');
  st.ten.t.jeweller.lv=10;assert.equal(g.gemUpNeed(),2);assert.equal(g.gemCutTier(),2);assert.equal(g.gemUpCost(1),Math.round(g.GEM_UP[1]*.75));
  st.area='jeweller';g.act('subtab','jtab:bench');assert.ok(g.jewelInfo().includes('Gem bench')&&g.jewelInfo().includes('Cut a new gem'));
});
/* ---------- E6 part 2: skill gems ---------- */
test('skill gems: add a skill and its resource, tier adds strength, at most two count', ()=>{
  const G=game(),{mkItem,gemBag,gemPut,gemSkills,GEMS,SKILLS,GEM_SKP,GEM_SK_MAX}=G;const st=G.st;
  for(const k in GEMS)if(GEMS[k].sk)assert.ok(SKILLS[GEMS[k].sk],'skill exists: '+GEMS[k].sk);
  const S0=G.stats();assert.ok(!S0.skills.includes('thermos'));const r0=S0.resK.length;
  st.eq.main=mkItem('scangun',{r:2,il:240});st.eq.body=mkItem('hivis',{r:2,il:240});
  gemBag().push({uid:9101,g:'thermtourm',t:3},{uid:9102,g:'hookonyx',t:1},{uid:9103,g:'hornopal',t:1});
  const d0=G.stats().dmax;assert.ok(gemPut(9101,'main',0));let S=G.stats();
  assert.ok(S.skills.includes('thermos'),'skill gem adds its skill');assert.ok(S.resK.includes('mana'),'and its resource');
  assert.ok(S.resK.length>=r0);assert.equal(S.gsk.thermos,GEM_SKP[2],'tier 3 adds strength');
  assert.equal(S.dmax,d0,'no stat value');
  gemPut(9102,'body',0);gemPut(9103,'body',1);S=G.stats();
  assert.equal(Object.keys(S.gsk).length,GEM_SK_MAX,'only two skill gems count');assert.ok(!S.skills.includes('airhorn'),'the third does not');
  assert.equal(gemSkills().on.size,2);
});
test('skill gems: a share of drops, the jeweller does not cut them', ()=>{
  const G=game(),{dropGem,gemBag,GEMS,gemCutKinds,GEM_SK_CH}=G;const st=G.st;st.gems=[];
  let sk=0;for(let i=0;i<400;i++){dropGem(300);const g=gemBag().pop();if(GEMS[g.g].sk)sk++}
  assert.ok(sk>400*GEM_SK_CH*.5&&sk<400*GEM_SK_CH*1.6,`skill gem share ${sk}/400`);
  for(const k of gemCutKinds(10))assert.ok(!GEMS[k].sk,'not cuttable: '+k);
});
/* W2: the local paper. Old saves count what already happened as printed; a new step makes one article, printed once */
test('local paper: old saves get no old news, a new step prints once', ()=>{
  const G=game();const o=JSON.parse(fs.readFileSync(path.join(here,'saves','0131-l215.json'),'utf8'));delete o.paper;G.loadSave(clone(o));const st=G.st;
  assert.ok(st.paper.done.includes('bunker')&&st.paper.done.includes('roof'),'bosses beaten before W2 count as printed');
  assert.equal(G.paperDue().length,0,'nothing due after loading an old save');
  st.lodg={pick:{block:'guenther'},offer:{}};
  const N=G.paperNext();assert.ok(N&&N.head.includes('Günther'),'the lodger makes the headline');
  assert.equal(G.paperNext(),null,'and is printed only once');
  assert.ok(G.paperCuts()[0].id==='lodge_block','the cutting is on the fridge');
  for(const P of G.PAPER)assert.ok(G.PAPER.filter(Q=>Q.id===P.id).length===1,'unique id '+P.id);
  const svg=G.cleanDecor('block');assert.ok(svg.includes('Günther')&&svg.includes('SOLD')&&!svg.includes('RED GANG'),'block map: lodger window, SOLD board, graffiti gone');
  st.flags.boss_bunker=0;assert.ok(G.cleanDecor('block').includes('RED GANG'),'graffiti before Big Red');
  assert.ok(G.folkHere('lad')===!st.flags.boss_busstop,'Bench Council leaves the shelter after Big Gaz');
});
/* W2 part 2: stages and the Hafenost map change with progress; the stage cache key changes with them so the picture is redrawn */
test('visible change: stage entries and Hafenost flags follow progress', ()=>{
  const G=game();const o=JSON.parse(fs.readFileSync(path.join(here,'saves','0131-l215.json'),'utf8'));G.loadSave(clone(o));const st=G.st;
  const known=new Set(['tag','bag','plate','tub','drop','box','poster','flag','bunting','lamp']);
  for(const c of G.STAGE_CLEAN){for(const a of c.a)assert.ok(a.startsWith('zone:')||G.AR[a],'stage entry area '+a);for(const s of c.d)assert.ok(known.has(s[0]),'stage shape '+s[0])}
  st.flags.boss_bunker=1;const kAfter=G.stageCleanKey('hall');st.flags.boss_bunker=0;const kBefore=G.stageCleanKey('hall');
  assert.notEqual(kAfter,kBefore,'hall stage key changes with Big Red');
  assert.ok(G.stageCleanFor('hall').some(c=>c.d.some(s=>s[0]==='tag')),'graffiti on the hall stage before Big Red');
  st.region='hafenost';st.fac='';assert.equal(G.stageCleanFor('h_gate').length,0,'no flag before joining a side');
  assert.ok(G.cleanDecor('hafenost').includes('12-HOUR'),'dispute sprayed on the containers before the region is cleaned up');
  st.fac='union';assert.ok(G.stageCleanFor('h_gate').some(c=>c.d.some(s=>s[0]==='flag')),'union flag on Hafenost stages');
  assert.ok(G.cleanDecor('hafenost').includes('UNION')&&!G.cleanDecor('hafenost').includes('SYNERGY'),'union flags on the map');
  assert.ok(G.stageCleanFor('h_sort').some(c=>c.d.some(s=>s[0]==='lamp'))&&!G.stageCleanFor('h_quay').some(c=>c.d.some(s=>s[0]==='lamp')),'lights on in the rival ground only');
  st.flags.boss_h_darkstore=1;assert.ok(G.paperAt('clear'),'region cleared');
  const svg=G.cleanDecor('hafenost');assert.ok(svg.includes('HARBOUR HOLDINGS')&&!svg.includes('12-HOUR'),'Birzer sign after the end boss, graffiti gone');
  assert.ok(G.stageCleanFor('h_gate').some(c=>c.d.some(s=>s[0]==='bunting')),'bunting on the stages after the end boss');
});
/* H1: the Pruitt flat; four spots open with the first four bosses, each takes one of seven builds, tearing out loses the steps */
test('flat: spots open with bosses, builds cost coins, effects reach stats, trades and shop orders', ()=>{
  const G=game();const o=JSON.parse(fs.readFileSync(path.join(here,'saves','0131-l215.json'),'utf8'));G.loadSave(clone(o));const st=G.st;
  assert.equal(Object.keys(G.flatSt()).length,0,'old saves start with an empty flat');
  assert.equal(G.FLAT_SLOTS.length,4);assert.equal(Object.keys(G.FLAT).length,7);
  for(const S of G.FLAT_SLOTS)assert.equal(G.flatOpen(S.k),!!st.flags['boss_'+S.boss],S.k);
  st.coins=1e6;const hp0=G.stats().maxHp,tc0=G.tenCost('jeweller',3);
  assert.ok(G.flatBuild('box','gym'),'build the gym in the box room');assert.equal(st.coins,1e6-G.FLAT_COST[0]);
  assert.ok(!G.flatBuild('lounge','gym'),'one build only once');assert.ok(!G.flatBuild('box','tank'),'a spot holds one build');
  assert.ok(G.stats().maxHp>hp0,'gym adds Max HP');
  assert.ok(G.flatUp('box'),'step 2: coins only');for(const k in st.mats)st.mats[k]=0;
  const m3=G.flatMats('gym',3);assert.deepEqual(clone(m3),{plank:6},'step 3 wants the first material');assert.ok(!G.flatUp('box'),'no planks, no step 3');
  assert.deepEqual(clone(G.flatMats('gym',5)),{plank:20,bikechain:15},'step 5 wants both');
  for(const k of Object.keys(G.FLAT_MAT).flatMap(k=>G.FLAT_MAT[k]))assert.ok(G.MATS[k],'flat material exists: '+k);
  st.mats.plank=100;st.mats.bikechain=100;const c3=st.coins;assert.ok(G.flatUp('box'));assert.equal(st.mats.plank,94,'materials are used up');assert.equal(st.coins,c3-G.FLAT_COST[2]);
  for(let i=3;i<G.FLAT_MAX;i++)assert.ok(G.flatUp('box'));assert.ok(!G.flatUp('box'),'five steps at most');
  assert.equal(st.mats.plank,100-6-12-20);assert.equal(st.mats.bikechain,100-8-15);
  assert.ok(/class="flatpic/.test(G.flatSvg())&&/Fitness Corner, step 5/.test(G.flatSvg()),'flat picture names the builds');
  for(const S of G.FLAT_SLOTS)assert.ok(G.FW_ROOM[S.k]&&G.FW_BASE[S.k]&&G.FW_PANEL[S.k],'Pinboard flat picture draws spot '+S.k);
  for(const k of Object.keys(G.FLAT))assert.ok(G.FW_DRAW[k],'Pinboard flat picture draws build '+k);
  near(G.flatV('hpP'),.03*G.FLAT_MAX,1e-12,'gym step 5');
  G.flatBuild('cellar','bench');assert.ok(G.tenCost('jeweller',3)<tc0,'workbench makes shop orders cheaper');
  G.flatBuild('lounge','trophy');near(G.flatV('dmgP'),.0025*G.flatTroph(),1e-12,'trophies: per boss beaten');assert.ok(G.flatTroph()>=4);
  st.flags.boss_busstop=1;G.flatBuild('balcony','boxes');assert.equal(G.flatV('gplot'),1,'balcony boxes: one more bed at step 1');
  const c=st.coins;assert.ok(G.flatTear('box'));assert.equal(st.coins,c,'tearing out refunds nothing');assert.equal(G.flatLv('gym')??0,0);
  assert.ok(G.flatBuild('box','kitchen'),'the spot is free again');
  const back=JSON.parse(G.saveJson());assert.equal(back.flat.box.k,'kitchen','saved with the game');
});
test('bingo (M3): once a day after Chair Eileen, biscuits per line, gossip writes diary pages', ()=>{
  const g=game(),st=g.st;
  assert.equal(g.bingoOpen(),false,'closed before Chair Eileen');assert.equal(g.bingoStart(),false);
  st.flags.eileen=1;assert.ok(!g.foodOpen('biscuit'),'biscuits only show up once you have played');
  assert.equal(g.bingoStart(),true);assert.equal(g.bingoStart(),false,'one game at a time');
  const G0=st.bingo.g;assert.equal(G0.card.length,9);assert.equal(new Set(G0.card).size,9);assert.equal(G0.calls.length,g.BINGO.calls);
  assert.ok(G0.card.every(x=>x>=1&&x<=g.BINGO.max));assert.equal(g.bingoShown(G0),1,'the first number is called at once');
  /* a rigged card: the first row and the middle column are called */
  G0.card=[1,2,3,40,5,41,42,8,43];G0.calls=[1,2,3,5,8,...Array.from({length:15},(_,i)=>10+i)];
  assert.equal(g.bingoLines(G0,3),1,'top row after three calls');assert.equal(g.bingoLines(G0,5),2,'plus the middle column');
  G0.t0=Date.now()-4*g.BINGO.step*1000;assert.equal(g.bingoShout(),true,'a new line can be shouted');assert.equal(g.bingoShout(),false,'not twice');
  G0.t0=Date.now()-(G0.calls.length*g.BINGO.step+3)*1000;const n0=st.stock.biscuit||0;g.bingoTick();
  assert.equal(st.bingo.g,null,'the game ends after the last call');assert.equal(st.bingo.n,1);
  assert.equal((st.stock.biscuit||0)-n0+(st.bread||0)*(st.pkM==="biscuit"?1:0),g.bingoBiscuits(2,2,false),"both lines shouted for");
  assert.equal(g.bingoBiscuits(2,1,false),3+2*2+1);assert.equal(g.bingoBiscuits(8,8,true),3+16+8+8);
  assert.equal(st.bingo.last.L,2);assert.equal(st.bingo.last.gos,0);assert.ok(g.foodOpen('biscuit'));
  assert.equal(g.bingoStart(),false,'only once a day');
  /* every third game writes a diary page; pages are never the "next entry" the diary asks you to clear an area for */
  for(let i=1;i<g.GOSSIP.length;i++){st.bingo.day='';g.bingoStart();st.bingo.g.t0=0;g.bingoTick()}
  assert.equal(st.bingo.gos,g.GOSSIP.length);for(const id of g.BINGO_PAGES)assert.equal(st.flags[id],1,id);
  assert.equal(g.GOSSIP.length/g.BINGO.page,g.BINGO_PAGES.length,'the gossip writes every page');
  assert.ok(g.diaryOpen().some(e=>e.id==='bingo4'));for(const e of g.DIARY.filter(e=>e.bingo))assert.equal(g.diaryLeft(e),false);
  st.bingo.day='';g.bingoStart();st.bingo.g.t0=0;g.bingoTick();assert.equal(st.bingo.gos,g.GOSSIP.length,'no gossip past the end');assert.equal(st.bingo.last.gos,null);
  /* saves without bingo load with the defaults; a running game survives a save */
  const s=JSON.parse(g.saveJson());delete s.bingo;g.loadSave(s);assert.equal(g.st.bingo.n,0);assert.equal(g.st.bingo.g,null);
});

/* P8: one trade goes to 100, the others stop at 50; the choice comes at the first 50 and is final for the journey */
test('trades: cap 50, overflow up to one level, one main trade up to 100, old saves keep a trade above 50', ()=>{
  const G=game();const st=G.st;
  assert.equal(G.profMain(),null);assert.ok(!G.profAsk(),'no choice before any trade reaches 50');assert.equal(G.profCard(),'');
  for(const k of Object.keys(G.PROF))assert.equal(G.profNeed(k,49),G.PROF[k].need(49),'own curve below the half: '+k);
  assert.equal(G.profNeed('fish',50),Math.round(G.PROF.fish.need(50)*G.PROF_STEEP),'steeper above the half');
  assert.ok(G.profNeed('cook',80)>G.profNeed('cook',79));
  st.fish.lv=49;st.fish.xp=0;const ups=[];G.profXp('fish',1e9,L=>ups.push(L));
  assert.deepEqual(ups,[50]);assert.equal(st.fish.lv,50,'stops at the half');assert.equal(st.fish.xp,G.profNeed('fish',50),'keeps one level of XP');
  assert.ok(G.profAsk(),'choice opens');assert.ok(/Master one trade/.test(G.profCard()));assert.equal(G.profSt().told,1);
  G.gXp(1e9);assert.equal(st.gard.lv,50,'gardening also stops at 50 before the choice');
  assert.ok(!G.profPick('nope'));assert.ok(G.profPick('fish'),'choose fishing');
  assert.equal(G.profMain(),'fish');assert.equal(st.fish.lv,51,'the kept XP turns into a level');assert.ok(!G.profAsk());assert.ok(!G.profPick('gard'),'final');
  G.profXp('fish',1e12,()=>{});assert.equal(st.fish.lv,G.PROF_MAX,'main trade goes to 100');assert.equal(G.profCap('gard'),G.PROF_HALF);
  G.gXp(1e9);assert.equal(st.gard.lv,50,'others stay at 50');
  const sv=JSON.parse(G.saveJson());assert.equal(sv.prof.main,'fish','saved');
  const G2=game();const o=clone(sv);delete o.prof;o.fish.lv=12;o.cook.lv=63;o.gard.lv=55;G2.loadSave(o);assert.equal(G2.profMain(),'cook','old save: the highest trade above 50 becomes the main trade');
  assert.equal(G2.st.gard.lv,55,'levels are never taken away');
  for(const f of fs.readdirSync(path.join(here,'saves')).filter(f=>f.endsWith('.json'))){const G3=game();G3.loadSave(JSON.parse(fs.readFileSync(path.join(here,'saves',f),'utf8')));assert.equal(G3.profMain(),null,f);assert.ok(G3.profList()==='' || /Trades/.test(G3.profList()))}
});

/* P7a: "Before the fight" dishes (fight-time buff, one at a time), herbs from the garden only, herb bed at gardening 10 */
test('before the fight: buff dishes, fight time only, eaten before a boss, herbs and herb bed', ()=>{
  const G=game();const st=G.st;
  const bf=G.bfDishes();assert.deepEqual(bf,['pesto','branzino','arrabbiata']);
  for(const id of bf){assert.ok(!G.FOOD[id],'not a pocket food: '+id);assert.ok(Object.keys(G.DISH[id].ing).some(k=>G.ING[k]&&G.ING[k].herb),'needs a herb: '+id);
    for(const v of Object.values(G.DISH[id].b))assert.ok(v<=.15,'at most +15% on one stat: '+id)}
  assert.equal(G.DISH.arrabbiata.lv>G.PROF_HALF,true,'the strongest dish needs the cooking trade');
  for(const id of ['basil','rosemary','chilli']){assert.equal(G.SEEDS[id].w,0,'herb seeds never drop: '+id);assert.ok(G.SEEDS[id].out[id])}
  st.gard.lv=9;const p0=G.gPlots();assert.ok(!G.herbSeedOk(G.SEEDS.basil));st.gard.lv=10;assert.equal(G.gPlots(),p0+1,'herb bed');assert.ok(G.herbSeedOk(G.SEEDS.basil));
  /* plate closed below cooking 10 */
  st.stock.pesto=3;assert.ok(!G.bfOpen());assert.ok(!G.bfEat('pesto'));
  st.cook.lv=10;assert.equal(G.bfDur(),G.BF_T);assert.ok(G.bfEat('pesto'));assert.equal(st.stock.pesto,2);assert.equal(G.bfActive(),'pesto');
  G.resetSC();const S=G.stats();assert.ok(G.bfE().dmgP===.08);
  /* only fight time counts */
  st.act=null;G.tick(5);assert.equal(st.bf.t,G.BF_T,'no countdown outside a fight');
  G.bfTick(G.BF_T+1);assert.equal(G.bfActive(),null,'worn off');assert.equal(G.bfE(),null);
  /* chosen dish is eaten when a boss is challenged with an empty plate, not when one is still active */
  st.bf.sel='pesto';G.bfBoss();assert.equal(st.stock.pesto,1);assert.equal(G.bfActive(),'pesto');G.bfBoss();assert.equal(st.stock.pesto,1,'plate still full');
  st.bf.auto=0;G.bfTick(1e4);G.bfBoss();assert.equal(st.stock.pesto,1,'switch off');
  st.cook.lv=40;assert.equal(G.bfDur(),900);st.cook.lv=80;assert.equal(G.bfDur(),1200);
  /* saved; old saves without the field load with an empty plate */
  const sv=JSON.parse(G.saveJson());assert.equal(sv.bf.sel,'pesto');
  for(const f of fs.readdirSync(path.join(here,'saves')).filter(f=>f.endsWith('.json'))){const G3=game();G3.loadSave(JSON.parse(fs.readFileSync(path.join(here,'saves',f),'utf8')));assert.equal(G3.bfActive(),null,f);assert.equal(G3.bfSt().auto,1,f);assert.ok(typeof G3.bfCard()==='string')}
});

/* P7a part 2: the garden runs on gNow(); the bot sets a clock that tick() moves on, the real game keeps Date.now() */
test('garden clock: wall clock in the game, simulated seconds for the bot', ()=>{
  const G=game();const st=G.st;
  const w=Date.now();assert.ok(Math.abs(G.gNow()-w)<5000,'no clock set: wall clock');
  st.ak.garden=1e9;assert.ok(G.gOpen(),'garden open with mastery');
  G.setClock(1e12);st.gard.seeds.tomato=1;G.act('gplant','0:tomato');assert.equal(st.gard.plots[0].s,'tomato');assert.equal(st.gard.plots[0].t0,1e12);
  st.act=null;const d=G.gDur('tomato');G.tick(d-1);G.act('gharvest','0');assert.equal(st.gard.plots[0].s,'tomato','not ripe one second early');
  G.tick(1);assert.equal(G.gNow(),1e12+d*1000);G.act('gharvest','0');assert.equal(st.gard.plots[0].s,null,'harvested once ripe');assert.ok((st.stock.tomato||0)>=2);
});

/* P1: bin duty after Big Red, a rummage round per SCAV_T seconds of fighting, own dice, bin-only materials from level 10/20/30 */
test('scavenging: opens after Big Red, rounds while fighting, own dice, bin-only materials, saves', ()=>{
  const G=game();const st=G.st;
  assert.ok(G.PROF.scav,'scavenging is a trade');assert.ok(!G.PROF_SOON.includes('Scavenging'));
  for(const b of Object.values(G.SCAV_BIN))for(const[id]of b.m){assert.ok(G.MATS[id],'bin material exists: '+id);assert.ok(!G.MATS[id].fish&&!G.MATS[id].scav)}
  for(const[id]of G.SCAV_NEW)assert.equal(G.MATS[id].scav,1,'bin-only: '+id);
  st.area='hall';st.act={k:'fight',a:'hall'};G.scavTick(1e4);assert.equal(st.scav.xp,0,'closed before Big Red');assert.equal(G.scavCard(),'');
  st.flags.boss_bunker=1;assert.ok(G.scavOpen());
  /* rounds do not touch the fight dice (after the one-off seed) */
  G.scavTick(G.SCAV_T);assert.ok(st.scav.sd!==0,'seeded');
  G.seedRng(7);const a1=G.rnd();G.seedRng(7);G.scavTick(G.SCAV_T*20);assert.equal(G.rnd(),a1,'rummaging takes no fight dice');
  assert.ok(st.scav.lv>1,'XP from rounds');assert.ok(st.scav.log.length>0&&st.scav.log.length<=5);
  /* level gates for the bin-only materials */
  st.scav.lv=1;assert.ok(!G.scavTable().some(x=>x[0]==='wire'));st.scav.lv=10;assert.ok(G.scavTable().some(x=>x[0]==='wire'));assert.ok(!G.scavTable().some(x=>x[0]==='screws'));
  st.scav.lv=30;assert.ok(['wire','screws','glass'].every(k=>G.scavTable().some(x=>x[0]===k)));
  /* full stores are skipped; the "nothing" share shrinks with level but stays */
  for(const[id]of G.SCAV_BIN.block.m)st.mats[id]=1e3;st.scav.lv=1;assert.equal(JSON.stringify(G.scavTable().map(x=>x[0])),'[null]');
  st.scav.lv=99;assert.equal(G.scavTable().find(x=>x[0]===null)[1],G.SCAV_NONE[2],'floor');
  /* not in boss fights, not when switched off, not outside a fight */
  st.mats={};st.scav.lv=10;st.scav.xp=0;st.scav.t=0;st.act={k:'fight',a:'hall',boss:1};G.scavTick(1e3);assert.equal(st.scav.xp,0,'no rummaging in boss fights');
  st.act={k:'fight',a:'hall'};G.act('scavoff');assert.equal(st.scav.off,1);G.scavTick(1e3);assert.equal(st.scav.xp,0,'switched off');G.act('scavoff');assert.equal(st.scav.off,0);
  G.scavTick(G.SCAV_T);assert.equal(st.scav.xp,G.SCAV_BIN.block.xp,'one round on the block');
  st.area='busstop';st.act={k:'fight',a:'busstop'};G.scavTick(G.SCAV_T);assert.equal(st.scav.xp,G.SCAV_BIN.block.xp+G.SCAV_BIN.square.xp,'the square has its own bin');
  /* saved; old saves load with level 1 and rummaging on */
  const sv=JSON.parse(G.saveJson());assert.equal(sv.scav.lv,10);assert.ok(sv.scav.xp>0);
  for(const f of fs.readdirSync(path.join(here,'saves')).filter(f=>f.endsWith('.json'))){const G3=game();G3.loadSave(JSON.parse(fs.readFileSync(path.join(here,'saves',f),'utf8')));assert.equal(G3.st.scav.lv,1,f);assert.equal(G3.st.scav.off,0,f);assert.ok(typeof G3.scavCard()==='string')}
});

/* P1 part 3: the bin-duty notebook (scavenging trade tree) */
test('scavenging notebook: points per level, page order, Bin Baron, effects, own dice, saves', ()=>{
  const G=game();const st=G.st;st.flags.boss_bunker=1;
  assert.equal(G.STREE.length,4);for(const B of G.STREE)assert.equal(B.n.length,4);
  for(const k in G.SNODES)for(const x of Object.keys(G.SNODES[k].e))assert.ok(/^s[a-z]+$/.test(x),'notebook keys stay scavenging-only: '+x);
  assert.equal(G.stPts(),0,'level 1: no point');assert.ok(!G.stCan('q1'));
  st.scav.lv=4;assert.equal(G.stPts(),3);assert.ok(G.stCan('q1'));assert.ok(!G.stCan('q2'),'needs the page above');
  G.act('stlearn','q1');G.act('stlearn','q2');assert.equal(G.stPts(),1);assert.equal(G.scavT(),Math.round(G.SCAV_T*(1-.16)));
  assert.ok(!G.stCan('scap'),'Bin Baron needs the second page of every column');
  st.scav.lv=20;for(const k of ['e1','e2','h1','h2','x1','x2'])G.act('stlearn',k);assert.ok(G.stCan('scap'));G.act('stlearn','scap');
  const X=G.ST();assert.equal(X.sall,1);assert.ok(Math.abs(X.sxp-.3)<1e-9);assert.equal(X.sgrab,1);assert.equal(G.scavRefill(),Math.round(600*.75));
  /* Rubbish Radar and Copper Nose change the table */
  st.scav.lv=30;st.mats={};const T=G.scavTable(G.SCAV_BIN.block),none=T.find(x=>x[0]===null)[1],wire=T.find(x=>x[0]==='wire')[1];
  assert.ok(Math.abs(none-Math.max(G.SCAV_NONE[2],G.SCAV_NONE[0]-G.SCAV_NONE[1]*29)*.7)<1e-9);assert.equal(wire,8*1.5);
  /* XP bonus on a round; Bin Baron rummages in boss fights; still no fight dice */
  st.area='hall';st.scav.lv=20;st.scav.xp=0;st.scav.t=0;st.scav.sd=5;st.act={k:'fight',a:'hall',boss:1};
  G.seedRng(3);const a1=G.rnd();G.seedRng(3);G.scavTick(G.scavT());assert.equal(G.rnd(),a1,'no fight dice');
  assert.equal(st.scav.xp,Math.round(G.SCAV_BIN.block.xp*1.3),'one round in a boss fight with +30% XP');
  /* hand rummaging: one more grab */
  G.act('scavhand');assert.equal(st.scav.h.g.left,G.SCAV_HAND.grabs+1);
  /* reset is free; saved and loaded */
  const sv=JSON.parse(G.saveJson());assert.ok(sv.scav.tree.scap);const G2=game();G2.loadSave(sv);assert.ok(G2.st.scav.tree.scap);assert.equal(G2.ST().sall,1);
  G.act('streset');assert.equal(Object.keys(st.scav.tree).length,0);assert.equal(G.stPts(),19);
  const o=JSON.parse(G.saveJson());delete o.scav.tree;const G3=game();G3.loadSave(o);assert.deepEqual(Object.keys(G3.st.scav.tree),[]);
});

test('P7b: shop orders from level 6 need trade-only materials, earlier orders do not', ()=>{
  const G=game();
  for(const[id,M]of Object.entries(G.TEN_TRADE)){const D=G.tenDef(id);assert.ok(D&&D.q,'shop exists: '+id);
    for(const[k,a]of Object.entries(M)){assert.ok(G.matTrade(k),'trade material only from a trade: '+k);assert.ok(G.matSrc(k),'order list says where from: '+k);assert.equal(a.length,5,'one amount per level 6-10');
      D.q.forEach((Q,i)=>{const lv=i+2;if(lv<G.TEN_TRADE_FROM)assert.ok(!Q.m[k],`${id}: no ${k} before level ${G.TEN_TRADE_FROM}`);else assert.equal(Q.m[k],a[lv-G.TEN_TRADE_FROM],`${id} level ${lv}: ${k}`)})}}
  assert.equal(G.TEN.phone.q[4].m.wire,10);assert.equal(G.TEN.batrick.q[8].m.screws,40);assert.equal(G.JEWEL.q[4].m.glass,10);
  assert.equal(G.scavFrom('glass'),30);
  /* P7b part 2 (docs/berufe-entwurf.md section 4): Phone Damage, Kerfuffle and Batrick need two trades from level 6; every trade but cooking supplies at least two shops */
  const by=m=>G.MATS[m].scav?'scav':G.MATS[m].gard?'gard':G.MATS[m].fish?'fish':'?';
  for(const[id,M]of Object.entries(G.TEN_TRADE))if(['phone','laser','batrick'].includes(id))assert.ok(new Set(Object.keys(M).map(by)).size>=2,id+' needs two trades');
  for(const t of ['scav','gard','fish'])assert.ok(Object.values(G.TEN_TRADE).filter(M=>Object.keys(M).some(k=>by(k)===t)).length>=2,t+' supplies two shops');
  assert.equal(G.TEN.zomaco.q[4].m.fibre,8);assert.equal(G.TEN.laser.q[8].m.beeswax,25);assert.equal(G.TEN.batrick.q[4].m.driftwood,5);
});

test('P7b part 2: fishing and garden materials come from their trade only', ()=>{
  const G=game(),st=G.st;
  /* fountain: each fish material is a catch from its fishing level, nowhere before */
  for(const k of ['seashell','driftwood','fishoil']){const M=G.MATS[k];assert.ok(M.fish&&M.fl>0);const C=G.CATCH.find(x=>x.id===k);assert.ok(C,'catch '+k);assert.equal(C.lv,M.fl,'catch level = MATS fl: '+k)}
  /* never from the Scrap Swap or shop gifts */
  for(const k of Object.keys(G.MATS))if(G.MATS[k].fish||G.MATS[k].scav||G.MATS[k].gard)assert.ok(G.matTrade(k));
  assert.ok(!G.matTrade('can'));assert.equal(G.matSrc('can'),'');assert.equal(G.matSrc('fibre'),'garden from Gardening 20, or The Compost Heap, or night shifts');
  /* garden: a harvest gives fibre from gardening 20 and beeswax from 30, and uses no extra dice */
  st.gard.lv=19;st.gard.plots=[{s:'tomato',t0:0}];G.gHarvest(0,true);assert.ok(!st.mats.fibre);
  st.gard.lv=25;st.gard.plots=[{s:'tomato',t0:0}];G.gHarvest(0,true);assert.equal(st.mats.fibre,1);assert.ok(!st.mats.beeswax);
  st.gard.lv=30;st.gard.plots=[{s:'tomato',t0:0}];G.gHarvest(0,true);assert.equal(st.mats.fibre,2);assert.equal(st.mats.beeswax,1);
});

test('P7b part 3: the Walentino bags vending snacks for Vend & Pray from cooking 30', ()=>{
  const G=game(),st=G.st,D=G.DISH.grissini,M=G.MATS.snacks;
  assert.ok(M.cook&&M.cl===30&&G.matTrade('snacks'));assert.equal(G.matSrc('snacks'),'kitchen only from Cooking 30');
  assert.equal(D.mat,'snacks');assert.equal(D.lv,M.cl,'recipe level = MATS cl');assert.ok(!G.FOOD.grissini,'not a pocket food');assert.ok(!D.bf);
  assert.equal(G.TEN.vend.q[4].m.snacks,5);assert.equal(G.TEN.vend.q[8].m.snacks,30);assert.ok(!G.TEN.vend.q[3].m.snacks);
  /* a portion goes into the materials store, not the food stock; still gives dish and cooking XP */
  const x0=st.cook.xp||0,l0=st.cook.lv;G.cookGive('grissini',3,1);assert.equal(st.mats.snacks,3);assert.ok(!st.stock.grissini);assert.ok(st.cook.lv>l0||(st.cook.xp||0)>x0);
  st.cook.lv=30;assert.ok(G.cookInfo().includes('Vending Snacks'),'recipe row names the material');
});

test('P7: fishing XP per catch grows with the fishing level', ()=>{
  const G=game(),st=G.st;
  assert.equal(G.fishXpBase(1),1,'level 1: 1 XP a catch as before');
  assert.equal(G.fishXpBase(30),1+29*G.FISH_XP_LV);assert.ok(G.fishXpBase(50)>G.fishXpBase(49));
  /* an idle catch of a material: base XP at this level; by hand twice */
  const C=G.CATCH.find(x=>x.k==='mat'&&!x.lv);
  st.fish.lv=21;st.fish.xp=0;G.fishGet(C,false);assert.equal(st.fish.xp,4);
  st.fish.xp=0;G.fishGet(C,true);assert.equal(st.fish.xp,8);
});

test('jewelcraft level: fifth trade, XP from bench jobs, wheel, polishing, saves', ()=>{
  const G=game(),st=G.st;
  const tot=()=>{let x=st.jc.xp;for(let L=1;L<st.jc.lv;L++)x+=G.jcNeed(L);return x},zero=()=>{st.jc.lv=1;st.jc.xp=0};
  assert.ok(G.PROF.jewel,'jewelcraft is a trade');assert.equal(G.PROF_SOON.length,0,'all five trades are built');
  /* closed before Big Gaz: the wheel does nothing */
  st.mats.glass=200;st.jc.on=1;G.jcTick(1e4);assert.equal(st.mats.glass,200,'wheel waits for the shop');
  st.flags.boss_busstop=1;G.jewelInit();
  /* the wheel: one shard per JC_WHEEL.t, grit and XP, keeps JC_WHEEL.keep shards */
  st.grit=0;G.jcTick(G.JC_WHEEL.t*3);assert.equal(st.mats.glass,197);assert.equal(st.grit,3*G.JC_WHEEL.grit);assert.equal(tot(),3*G.JC_XP.wheel);
  st.mats.glass=G.JC_WHEEL.keep+1;G.jcTick(G.JC_WHEEL.t*5);assert.equal(st.mats.glass,G.JC_WHEEL.keep,'keeps shards for the shops');
  st.jc.on=0;st.mats.glass=200;G.jcTick(1e4);assert.equal(st.mats.glass,200,'switched off');
  /* bench jobs give XP: crack by tier, fuse by tier */
  zero();st.gems=[{uid:9001,g:'ringpull',t:2}];G.gemCrack(9001);assert.equal(tot(),2*G.JC_XP.crack);
  zero();st.coins=1e6;st.ten.t.jeweller.lv=10;st.gems=[{uid:9002,g:'seaglass',t:1},{uid:9003,g:'seaglass',t:1}];assert.ok(G.gemUpgrade('seaglass',1));assert.equal(tot(),G.JC_XP.up);
  /* polishing: only from JC_POLISH.lv, only up to JC_POLISH.max, costs grit and coins, up / break / same */
  st.jc.lv=1;const g={uid:9010,g:'catseye',t:1};st.gems=[g];st.grit=100;assert.equal(G.jcPolish(9010),'','closed below the level');
  st.jc.lv=G.JC_POLISH.lv;assert.ok(G.jcBrk(10)>G.jcBrk(29));assert.ok(G.jcBrk(30)<G.jcBrk(29)*.8,'a quarter lower from 30');assert.ok(G.jcBrk(100)>=G.JC_POLISH.brkMin);
  const seen={};for(let i=0;i<200;i++){st.gems=[{uid:9100+i,g:'catseye',t:1}];st.grit=100;const c0=st.coins,r=G.jcPolish(9100+i);seen[r]=1;assert.equal(c0-st.coins,G.JC_POLISH.c[0]);
    if(r==='up')assert.equal(st.gems[0].t,2);if(r==='break')assert.equal(st.gems.length,0);if(r==='same')assert.equal(st.gems[0].t,1)}
  assert.ok(seen.up&&seen.break&&seen.same,'all three outcomes happen');
  st.gems=[{uid:9500,g:'catseye',t:G.JC_POLISH.max+1}];assert.equal(G.jcPolish(9500),'','not above the max tier');
  assert.ok(typeof G.jcCard()==='string'&&G.jcCard().includes('Polish'));
  /* saved; old saves load with level 1 and the wheel off */
  const sv=JSON.parse(G.saveJson());assert.equal(sv.jc.lv,st.jc.lv);assert.ok(sv.jc.lv>G.JC_POLISH.lv,"polishing gives XP");
  for(const f of fs.readdirSync(path.join(here,'saves')).filter(f=>f.endsWith('.json'))){const G3=game();G3.loadSave(JSON.parse(fs.readFileSync(path.join(here,'saves',f),'utf8')));assert.equal(G3.st.jc.lv,1,f);assert.equal(G3.st.jc.on,0,f)}
});

test('jewelcraft part 2: cut by hand, zones, stock, no fight dice', ()=>{
  const G=game(),st=G.st,H=G.JC_HAND;st.flags.boss_busstop=1;G.jewelInit();
  st.gems=[{uid:7001,g:'catseye',t:1}];st.grit=100;st.jc.lv=1;
  assert.equal(G.jcHandStart(7001,1e9),false,'closed below the level');
  st.jc.lv=H.lv;assert.ok(G.jcGreen(10)<G.jcGreen(40));assert.equal(G.jcGreen(1000),H.gMax);
  /* the marker: a triangle wave, 0 at the start, 1 after half a sweep */
  const c={uid:1,t0:0,ms:1000,c:.5,w:.2};assert.equal(G.jcHandPos(c,0),0);assert.equal(G.jcHandPos(c,500),1);assert.equal(G.jcHandPos(c,250),.5);assert.equal(G.jcHandPos(c,1250),.5);
  assert.equal(G.jcZone(c,.55),'green');assert.equal(G.jcZone(c,.5+.1+H.y/2),'amber');assert.equal(G.jcZone(c,.99),'red');
  /* a green stop: one tier up, polish grit spent, no coins, double XP, no R() drawn */
  G.seedRng(7);const a1=G.rnd();G.seedRng(7);
  const now=1e9;st.jc.h={n:3,t:now,g:null,games:0,green:0};const c0=st.coins,x0=st.jc.xp;
  assert.ok(G.jcHandStart(7001,now));assert.equal(st.grit,100-G.JC_POLISH.grit[0]);assert.equal(st.jc.h.n,2);
  const g=st.jc.h.g;assert.ok(g.c-g.w/2-H.y>=0&&g.c+g.w/2+H.y<=1,'zone inside the bar');
  assert.equal(G.jcHandStart(7001,now),false,'one cut at a time');
  const tGreen=now+Math.round(g.c*g.ms/2);assert.equal(G.jcZone(g,G.jcHandPos(g,tGreen)),'green');
  assert.equal(G.jcHandStop(tGreen),'up');assert.equal(st.gems[0].t,2);assert.equal(st.coins,c0);assert.ok(st.jc.xp-x0===G.JC_XP.polish*H.xpG||st.jc.lv>H.lv);
  assert.equal(st.jc.h.green,1);assert.equal(G.jcHandStop(now),'','nothing runs');
  /* a stop at the very start of the bar is red: the gem breaks into half its grit */
  assert.ok(G.jcHandStart(7001,now));const gr=st.grit;assert.equal(G.jcHandStop(now),'break');assert.equal(st.gems.length,0);assert.equal(st.grit,gr+Math.floor(G.GEM_GRIT[1]/2));
  /* out of steady hands; they come back one per H.t seconds */
  st.gems=[{uid:7002,g:'catseye',t:1}];assert.equal(st.jc.h.n,1);st.jc.h.n=0;assert.equal(G.jcHandStart(7002,now),false);
  assert.equal(G.jcHandSync(now+H.t*1000+5).n,1);assert.equal(G.jcHandSync(now+H.t*1000*10).n,H.max);
  /* a gem that leaves the pouch mid-cut: cut and grit back */
  assert.ok(G.jcHandStart(7002,now+H.t*1e4));const n1=st.jc.h.n,gr2=st.grit;st.gems=[];assert.equal(G.jcHandStop(now+H.t*1e4),'');assert.equal(st.jc.h.n,n1+1);assert.equal(st.grit,gr2+G.JC_POLISH.grit[0]);
  assert.equal(G.rnd(),a1,'no fight dice used');
  st.gems=[{uid:7003,g:'catseye',t:1}];assert.ok(G.jcHandCard().includes('Cut by hand'));G.jcHandStart(7003);assert.ok(G.jcHandCard().includes('jcstop'));
});

test('0.132: night shift is for gear, not XP (x1.3, at least +30, range at most 40, half XP, night traits, night materials)', ()=>{
  const G=game(),N=G.SHIFTS[1];
  assert.equal(N.f,1.3);assert.equal(N.gap,30);assert.equal(N.span,40);assert.equal(N.xp,.5);
  /* Social Club: day 360-400, night 480-520; bus shelter: +30 beats x1.3 (60 -> 90); the block keeps its own steps */
  assert.deepEqual([...G.areaLv('h_club',1)],[480,520]);assert.deepEqual([...G.areaLv('busstop',1)],[68,90]);assert.deepEqual([...G.areaLv('hall',1)],[15,20]);
  for(const A of G.AREAS){const r=G.areaLv(A.id,1);if(r&&A.sp&&!A.fishing)assert.ok(r[1]-r[0]<=40,'range '+A.id)}
  /* N5: double = 1.5 x night top, graveyard = 2 x double top (Hafenost end: 572 / 858 / 1716), at least +30 each, never above the old x4/x8; half XP */
  assert.deepEqual([...G.areaLv('h_darkstore',1)],[532,572]);assert.deepEqual([...G.areaLv('h_darkstore',2)],[813,858]);assert.deepEqual([...G.areaLv('h_darkstore',3)],[1666,1716]);assert.equal(G.SHIFTS[2].span,45);assert.equal(G.SHIFTS[3].span,50);
  assert.deepEqual([...G.areaLv('cellar',2)],[53,70],'+30 beats x1.5');assert.deepEqual([...G.areaLv('hall',2)],[50,80],'the block keeps its own steps');
  for(const d of [2,3]){const D=G.SHIFTS[d];assert.equal(D.xp,.5);assert.ok(D.mod.ch>G.SHIFTS[d-1].mod.ch&&D.nmat>G.SHIFTS[d-1].nmat&&D.gem>G.SHIFTS[d-1].gem,'rewards rise per shift');
   for(const A of G.AREAS){const r=G.areaLv(A.id,d),p=G.areaLv(A.id,d-1);if(r&&A.sp&&!A.fishing){assert.ok(r[1]-r[0]<=D.span,'range '+A.id);assert.ok(r[1]>p[1],'higher than the shift before '+A.id)}}}
  /* a night trait foe carries one trait and is not an elite */
  const id=G.AR.h_club.sp[0][0],m=G.mkFoe(id,1,null,'beefy'),p=G.mkFoe(id,1);assert.equal(m.nmod,'beefy');assert.ok(!m.elite);assert.ok(m.hp>p.hp*1.7);assert.equal(m.xp,p.xp);
});

test('double shift waits for the 1st prestige, graveyard for the 2nd (Lutz 23.12.2026)', ()=>{
  const G=game(),{st}=G;st.ak.hall=99999;
  assert.equal(st.prestige,0);assert.equal(G.shiftsOpen('hall'),1,'first run: day and night only');
  G.act('shift','hall:2');assert.equal(G.shiftOf('hall'),0,'a locked shift cannot be picked');G.act('shift','hall:1');assert.equal(G.shiftOf('hall'),1);
  assert.ok(G.shiftBox(G.AR.hall).includes('after your first prestige')&&G.shiftBox(G.AR.hall).includes('after your second prestige'));
  st.prestige=1;assert.equal(G.shiftsOpen('hall'),2);st.prestige=2;assert.equal(G.shiftsOpen('hall'),3);
  st.ak.hall=300;assert.equal(G.shiftsOpen('hall'),1,'the foes are still needed');
});
test('no shop order needs a shift that is locked on the first run', ()=>{
  const G=game();for(const T of [...Object.values(G.TEN),G.JEWEL])for(const Q of T.q)if(Q.k==='shift')assert.ok(!G.SHIFTS[Q.s].pres,`${T.n}: ${Q.t}`);
});
test('saves standing on a locked shift move to the night shift and keep gear and order progress', ()=>{
  const o=JSON.parse(fs.readFileSync(path.join(here,'saves/0131-l215.json'),'utf8'));delete o.prestige;
  const G=game(),id=G.AR.hall.sp[0][0];o.ak.hall=5000;o.adiff={hall:3};o.act={k:'fight',a:'hall',boss:0};
  o.c={mon:id,em:clone(G.mkFoe(id,3)),ehp:1e6,resp:0};o.cnt={...o.cnt,s1:4000,s2:900,s3:100};
  o.ten={slots:['zomaco','copy',null],t:{zomaco:{lv:9,dl:{},q0:600},copy:{lv:9,dl:{},q0:3500}}};
  o.bag=[{uid:99901,id:'cap',r:6,st:{hp:9},n:'Cap',val:1,sh:2}];
  G.loadSave(clone(o));const st=G.st;
  assert.equal(st.adiff.hall,1);assert.equal(G.shiftOf('hall'),1);assert.ok(st.shiftMsg);
  assert.equal(st.c.em,null);assert.ok(st.c.ehp<=G.MON[id].hp,'the locked foe is gone');
  assert.ok(st.bag.some(i=>i.uid===99901&&i.sh===2),'double shift gear stays');
  assert.equal(G.tenProg('zomaco'),300,'300 double foes count for the new order');assert.equal(G.tenProg('copy'),500,'other shops untouched');
  const again=clone(st);G.loadSave(again);assert.equal(G.tenProg('zomaco'),300,'converted only once');
});

test('trade tools (step 6): slot opens at trade 50, made from trade materials, one worn, values grow above 50, trade XP, saves', ()=>{
  const G=game();let st=G.st;
  assert.equal(G.toolOpen(),false,'closed with no trade at 50');assert.equal(G.toolE(),null);assert.equal(G.toolCard(),'');
  assert.ok(G.toolSlotRow().includes(`level ${G.TOOL_LV}`),'locked slot row');
  st.scav.lv=49;st.coins=1e6;st.mats.wire=99;st.mats.screws=99;st.mats.glass=99;assert.equal(G.toolCanMake('scav'),false,'needs the trade at 50');
  st.scav.lv=50;assert.ok(G.toolOpen());assert.ok(G.toolCard().includes('Litter Picker Charm'));
  assert.equal(G.toolCanMake('fish'),false,'only for a trade at 50');
  const c0=st.coins,S0=G.stats().loot;assert.ok(G.toolMake('scav'));assert.equal(c0-st.coins,G.TOOLS.scav.c);
  assert.equal(st.mats.wire,99-G.TOOLS.scav.m.wire);assert.equal(st.tool.on,'scav','first tool is worn at once');assert.equal(G.toolMake('scav'),false,'only one of each');
  assert.ok(G.stats().loot>S0,'worn tool counts in the stats');
  /* growth: x1 at 50, +TOOL_GROW per level above */
  const e50=G.toolEff('scav').loot;st.prof.main='scav';st.scav.lv=100;near(G.toolEff('scav').loot,Math.round(G.TOOLS.scav.b.loot*(1+50*G.TOOL_GROW)*1000)/1000,1e-9,'x2 at 100');assert.ok(G.toolEff('scav').loot>e50);
  /* trade XP: +TOOL_XP only for the worn tool's trade */
  assert.equal(G.toolXpMul('scav'),1+G.TOOL_XP);assert.equal(G.toolXpMul('fish'),1);
  st.scav.lv=60;st.scav.xp=0;G.profXp('scav',100,()=>{});assert.equal(st.scav.xp,Math.round(100*(1+G.TOOL_XP)));
  G.toolWear(null);assert.equal(G.toolE(),null);st.scav.xp=0;G.profXp('scav',100,()=>{});assert.equal(st.scav.xp,100);
  assert.equal(G.toolWear('fish'),false,'cannot wear a tool you do not own');
  /* jewel tool needs grit too */
  st.jc.lv=50;st.mats.glass=99;st.grit=10;assert.equal(G.toolCanMake('jewel'),false,'needs grit');st.grit=G.TOOLS.jewel.grit;assert.ok(G.toolMake('jewel'));assert.equal(st.grit,0);
  /* saves: kept; old saves get an empty tool box */
  G.toolWear('jewel');const sv=JSON.parse(G.saveJson());G.loadSave(clone(sv));st=G.st;assert.equal(st.tool.on,'jewel');assert.equal(st.tool.own.scav,1);
  delete sv.tool;G.loadSave(clone(sv));assert.deepEqual(clone(G.st.tool),{own:{},on:null});
});
test('trade pets (step 6 part 2): the main trade brings its pet at TPET_LV, once, without touching area pets; Kipper helps fishing', ()=>{
  const G=game();let st=G.st;
  assert.equal(Object.keys(G.TPET).length,5,'one pet per trade');for(const k in G.TPET){assert.ok(G.PROF[k],k);assert.equal(G.PETS[G.TPET[k]].tr,k);assert.ok(G.ART.mon['pet_'+G.TPET[k]],'sprite '+k)}
  assert.ok(G.TPET_LV>G.PROF_HALF,'only the main trade can get there');
  st.scav.lv=G.PROF_HALF;G.profXp('scav',0,()=>{});assert.equal(st.pets.own.barry,undefined,'not at 50');
  st.prof.main='scav';st.scav.lv=G.TPET_LV-1;st.scav.xp=0;G.profXp('scav',G.profNeed('scav',G.TPET_LV-1),()=>{});
  assert.equal(st.scav.lv,G.TPET_LV);assert.deepEqual(clone(st.pets.own.barry),{lv:1,xp:0});assert.equal(st.pets.act,'barry','first pet comes along');
  assert.deepEqual(clone(st.pets.got),{},'no area marked as done');assert.deepEqual(clone(st.pets.pend),[]);
  st.pets.own.barry.lv=3;G.tpetCheck();assert.equal(st.pets.own.barry.lv,3,'given once');
  const loot0=G.stats().loot;st.pets.act=null;assert.ok(loot0>G.stats().loot,'Barry adds item drop chance');
  /* Kipper: fishing values go into the fishing table while he comes along */
  st.fish.lv=G.TPET_LV;G.tpetCheck();assert.ok(st.pets.own.kipper,'any trade at TPET_LV (old saves)');
  assert.equal(st.pets.act,'kipper','came along since no pet was out');st.pets.act='barry';const f0=G.FT().frare||0;st.pets.act='kipper';assert.ok((G.FT().frare||0)>f0,'rare bites');assert.ok((G.FT().fdbl||0)>0);
  assert.ok(G.wikiPets().includes('Admiral Kipper'));assert.ok(G.wikiPets().includes(`Cooking level ${G.TPET_LV}`),'locked pet names its trade');
  /* saves keep them; diary counts a trade pet once it came */
  const n=G.diaryTotal();const sv=JSON.parse(G.saveJson());G.loadSave(clone(sv));st=G.st;assert.ok(st.pets.own.kipper&&st.pets.own.barry);assert.equal(G.diaryTotal(),n);
});

/* ---------- step 7 part 1: trade grounds (map 'trades', The Tip for scavenging) ---------- */
test('trade grounds: the map opens at any trade 50, The Tip only at scavenging 50', ()=>{
  const g=game(),st=g.st,A=g.AR.t_tip1;
  assert.equal(A.zone,'trades');assert.equal(A.trade,'scav');assert.equal(A.from,'trades');assert.deepEqual(Array.from(g.areaLv('t_tip1')),[220,260]);
  assert.equal(A.sp.length,3,'three foes');
  for(const[m]of A.sp){const M=g.MON[m];assert.equal(M.lv,240,m);assert.ok(M.mt,`${m} drops materials`);assert.ok(g.ART.mon[M.s],`${m} has a sprite`);for(const[d]of M.d)assert.ok(g.ITEMS[d],`${m} drops ${d}`)}
  for(const u of A.uq)assert.ok(g.ITEMS[u]&&g.ITEMS[u].uq,`legend ${u}`);
  assert.equal(g.tradeZoneOpen(),false);assert.equal(g.isOpen('t_tip1'),false);
  g.act('zone','trades');assert.notEqual(st.zone,'trades','map closed');
  st.fish.lv=50;assert.equal(g.tradeZoneOpen(),true,'any trade at 50 opens the map');assert.equal(g.isOpen('t_tip1'),false,'but not The Tip');
  assert.match(g.tradeMsg(A),/Scavenging level 50/);
  g.act('zone','trades');assert.equal(st.zone,'trades');
  st.scav.lv=50;assert.equal(g.isOpen('t_tip1'),true);
  g.act('enter','t_tip1');assert.equal(st.area,'t_tip1');assert.equal(g.zoneOf('t_tip1'),'trades');
  assert.equal(g.scavKey(),'t_tip1','The Tip has its own bin');assert.equal(g.scavBin(),g.SCAV_BIN.t_tip1);
  assert.ok(g.SCAV_BIN.t_tip1.xp>g.SCAV_BIN.hafenost.xp,'richest bin');
  const T=g.scavTable(),w=Object.fromEntries(T.filter(x=>x[0]));assert.ok(w.glass>0&&w.wire>0,'bin-only materials at level 50');
  assert.ok(g.MON.fridgemimic.hp>g.MON.parcel.hp*0.8&&g.MON.fridgemimic.hp<g.MON.chairstack.hp,'between Gate 3 and the late Hafenost areas');
  /* the signs of the grounds that are not built yet */
  for(const G of g.TRADE_GROUNDS){assert.ok(g.PROF[G.k],`${G.k} is a trade`);if(!G.a)assert.match(g.tradeSignInfo(G.k),/later update/)}
  g.act('tsign','jewel');assert.equal(g.ui?g.ui.tsign:'jewel','jewel');
});
test('trade grounds part 2: The Depths opens at fishing 50 and gives fishing XP per foe', ()=>{
  const g=game(),st=g.st,A=g.AR.t_depths1;
  assert.equal(A.zone,'trades');assert.equal(A.trade,'fish');assert.equal(A.from,'trades');assert.deepEqual(Array.from(g.areaLv('t_depths1')),[220,260]);
  assert.equal(A.sp.length,3,'three foes');assert.ok(A.fxp>0);
  for(const[m]of A.sp){const M=g.MON[m];assert.equal(M.lv,240,m);assert.ok(M.mt,`${m} drops materials`);assert.ok(M.mt.some(([k])=>g.MATS[k].fish),`${m} drops a fishing material`);assert.ok(g.ART.mon[M.s],`${m} has a sprite`);for(const[d]of M.d)assert.ok(g.ITEMS[d],`${m} drops ${d}`)}
  for(const u of A.uq)assert.ok(g.ITEMS[u]&&g.ITEMS[u].uq,`legend ${u}`);
  assert.equal(g.isOpen('t_depths1'),false);st.scav.lv=50;assert.equal(g.isOpen('t_depths1'),false,'scavenging does not open it');
  assert.match(g.tradeMsg(A),/Fishing level 50/);
  st.fish.lv=50;st.fish.xp=0;assert.equal(g.isOpen('t_depths1'),true);
  const G=g.TRADE_GROUNDS.find(x=>x.k==='fish');assert.equal(G.a,'t_depths1');
  g.tradeKillXp(A);const x1=st.fish.xp;assert.ok(Math.abs(x1-Math.round(A.fxp*g.fishXpBase()*10)/10)<1e-9,'fxp casts of XP');
  g.tradeKillXp(g.AR.t_tip1);assert.equal(st.fish.xp,x1,'no fishing XP at The Tip');
  /* the sign of a later ground still shows its card */
  assert.match(g.tradeSignInfo('jewel'),/later update/);
});
test('trade grounds part 3: Back of House opens at cooking 50 and drops delivery crates', ()=>{
  const g=game(),st=g.st,A=g.AR.t_back1;
  assert.equal(A.zone,'trades');assert.equal(A.trade,'cook');assert.equal(A.from,'trades');assert.deepEqual(Array.from(g.areaLv('t_back1')),[220,260]);
  assert.equal(A.sp.length,3,'three foes');assert.ok(A.crate>0&&A.crate<1);
  for(const[m]of A.sp){const M=g.MON[m];assert.equal(M.lv,240,m);assert.ok(M.mt,`${m} drops materials`);assert.ok(g.ART.mon[M.s],`${m} has a sprite`);for(const[d]of M.d)assert.ok(g.ITEMS[d],`${m} drops ${d}`)}
  for(const u of A.uq)assert.ok(g.ITEMS[u]&&g.ITEMS[u].uq,`legend ${u}`);
  assert.equal(g.isOpen('t_back1'),false);st.fish.lv=50;assert.equal(g.isOpen('t_back1'),false,'fishing does not open it');
  assert.match(g.tradeMsg(A),/Cooking level 50/);
  st.cook.lv=50;assert.equal(g.isOpen('t_back1'),true);
  assert.equal(g.TRADE_GROUNDS.find(x=>x.k==='cook').a,'t_back1');
  /* crates: only ingredients Morna sells (no herbs, no bait), CRATE_N portions each, about A.crate of the foes */
  const ks=g.CRATE_ING();assert.ok(ks.length>3);assert.ok(!ks.includes('bait')&&!ks.includes('basil'));
  const before=ks.reduce((s,k)=>s+(st.stock[k]||0),0);let n=0;const N=4000;
  for(let i=0;i<N;i++){const got=[];g.tradeCrate(A,got);if(got.length){n++;assert.match(got[0],/delivery crate/)}}
  const after=ks.reduce((s,k)=>s+(st.stock[k]||0),0);assert.equal(after-before,n*g.CRATE_N);
  assert.ok(Math.abs(n/N-A.crate)<0.03,`crate rate ${n/N}`);
  const got=[];g.tradeCrate(g.AR.t_tip1,got);assert.equal(got.length,0,'no crates at The Tip');
});
test('trade grounds part 4: The Compost Heap opens at gardening 50 and makes the garden grow', ()=>{
  const g=game(),st=g.st,A=g.AR.t_heap1;
  assert.equal(A.zone,'trades');assert.equal(A.trade,'gard');assert.equal(A.from,'trades');assert.deepEqual(Array.from(g.areaLv('t_heap1')),[220,260]);
  assert.equal(A.sp.length,3,'three foes');assert.ok(A.compost>0);
  for(const[m]of A.sp){const M=g.MON[m];assert.equal(M.lv,240,m);assert.ok(M.mt,`${m} drops materials`);assert.ok(g.ART.mon[M.s],`${m} has a sprite`);for(const[d]of M.d)assert.ok(g.ITEMS[d],`${m} drops ${d}`)}
  for(const u of A.uq)assert.ok(g.ITEMS[u]&&g.ITEMS[u].uq,`legend ${u}`);
  assert.ok(A.sp.some(([m])=>g.MON[m].mt.some(([k])=>k==='fibre')),'plant fibre drops');
  assert.match(g.matSrc('fibre'),/Compost Heap/,'the material source names the heap');
  assert.equal(g.isOpen('t_heap1'),false);st.cook.lv=50;assert.equal(g.isOpen('t_heap1'),false,'cooking does not open it');
  assert.match(g.tradeMsg(A),/Gardening level 50/);
  st.gard.lv=50;assert.equal(g.isOpen('t_heap1'),true);
  assert.equal(g.TRADE_GROUNDS.find(x=>x.k==='gard').a,'t_heap1');
  /* compost: every planted bed grows A.compost seconds per call, empty beds stay empty; nothing while the garden is closed or elsewhere */
  st.gard.plots=[{s:'tomato',t0:1e12},{s:null},{s:'wheat',t0:2e12}];
  const open=g.gOpen();
  const n=g.tradeCompost(A);
  if(open){assert.equal(n,2);assert.equal(st.gard.plots[0].t0,1e12-A.compost*1000);assert.equal(st.gard.plots[2].t0,2e12-A.compost*1000)}
  else assert.equal(n,0,'garden closed: no compost');
  assert.equal(st.gard.plots[1].s,null);
  const t=st.gard.plots[0].t0;assert.equal(g.tradeCompost(g.AR.t_back1),0);assert.equal(st.gard.plots[0].t0,t,'no compost at Back of House');
});
test('trade grounds part 5: The Vault opens at jewelcraft 50 and springs safe-deposit boxes with gems', ()=>{
  const g=game(),st=g.st,A=g.AR.t_vault1;
  assert.equal(A.zone,'trades');assert.equal(A.trade,'jewel');assert.equal(A.from,'trades');assert.deepEqual(Array.from(g.areaLv('t_vault1')),[220,260]);
  assert.equal(A.sp.length,3,'three foes');assert.ok(A.vbox>0&&A.vbox<.1);assert.ok(!A.reg,'not a region area');
  for(const[m]of A.sp){const M=g.MON[m];assert.equal(M.lv,240,m);assert.ok(M.mt,`${m} drops materials`);assert.ok(g.ART.mon[M.s],`${m} has a sprite`);for(const[d]of M.d)assert.ok(g.ITEMS[d],`${m} drops ${d}`)}
  for(const u of A.uq)assert.ok(g.ITEMS[u]&&g.ITEMS[u].uq,`legend ${u}`);
  assert.equal(g.isOpen('t_vault1'),false);st.gard.lv=50;assert.equal(g.isOpen('t_vault1'),false,'gardening does not open it');
  assert.match(g.tradeMsg(A),/Jewelcraft level 50/);
  g.PROF.jewel.s().lv=50;assert.equal(g.isOpen('t_vault1'),true);
  /* all five stage-1 grounds are built now: no sign left on the map */
  for(const G of g.TRADE_GROUNDS)assert.ok(G.a&&g.AR[G.a]&&g.AR[G.a].trade===G.k,`${G.k} has its ground`);
  /* boxes: about vbox x drop per foe, one gem each, tier from the item level; none elsewhere */
  st.gems=[];let n=0;const N=20000;
  for(let i=0;i<N;i++){const got=[];g.tradeBox(A,240,1,got);if(got.length){n++;assert.match(got[0],/^a safe-deposit box: /)}st.gems.length=0}
  assert.ok(Math.abs(n/N-A.vbox)<0.003,`box rate ${n/N}`);
  const got=[];g.tradeBox(A,300,1000,got);assert.equal(got.length,1,'drop bonus raises the chance');assert.equal(st.gems.length,1);assert.equal(st.gems[0].t,2,'item level 300 = tier 2');
  const none=[];g.tradeBox(g.AR.t_heap1,240,1000,none);assert.equal(none.length,0,'no boxes at The Compost Heap');
});

/* ---------- step 7, stage 2 part 1: The Tip: The Sorting Line (scavenging, 300-360) ---------- */
test('trade grounds stage 2: The Sorting Line opens behind The Tip at scavenging 60 and runs the bin round on', ()=>{
  const g=game(),st=g.st,A=g.AR.t_tip2;
  assert.equal(A.zone,'trades');assert.equal(A.trade,'scav');assert.equal(A.tst,2);assert.equal(A.from,'t_tip1');assert.deepEqual(Array.from(g.areaLv('t_tip2')),[300,360]);
  assert.equal(A.sp.length,3,'three foes');assert.ok(A.belt>0);
  for(const[m]of A.sp){const M=g.MON[m];assert.equal(M.lv,330,m);assert.ok(M.mt,`${m} drops materials`);assert.ok(g.ART.mon[M.s],`${m} has a sprite`);for(const[d]of M.d)assert.ok(g.ITEMS[d],`${m} drops ${d}`)}
  for(const u of A.uq)assert.ok(g.ITEMS[u]&&g.ITEMS[u].uq,`legend ${u}`);
  /* gate: the trade level of the stage AND stage 1 cleared */
  assert.equal(g.tradeStageLv(A),g.TRADE_STAGE_LV[2]);assert.ok(g.TRADE_STAGE_LV[2]>g.PROF_HALF,'only the main trade gets there');
  st.scav.lv=50;assert.equal(g.isOpen('t_tip1'),true);assert.equal(g.isOpen('t_tip2'),false);
  assert.match(g.tradeMsg(A),/Scavenging level 60/);assert.match(g.tradeMsg(A),/Defeat 120 foes in The Tip/);
  st.ak.t_tip1=g.AR.t_tip1.goal;assert.equal(g.isOpen('t_tip2'),false,'cleared stage 1 is not enough');assert.doesNotMatch(g.tradeMsg(A),/Defeat/);
  st.scav.lv=60;st.ak.t_tip1=0;assert.equal(g.isOpen('t_tip2'),false,'level 60 alone is not enough');assert.doesNotMatch(g.tradeMsg(A),/level 60/);
  st.ak.t_tip1=g.AR.t_tip1.goal;assert.equal(g.isOpen('t_tip2'),true);
  /* stage 1 still opens at 50 as before */
  assert.equal(g.tradeStageLv(g.AR.t_tip1),g.PROF_HALF);
  /* its own bin, richer than The Tip's */
  g.act('enter','t_tip2');assert.equal(st.area,'t_tip2');assert.equal(g.scavKey(),'t_tip2');
  assert.ok(g.SCAV_BIN.t_tip2.xp>g.SCAV_BIN.t_tip1.xp&&g.SCAV_BIN.t_tip2.nx>g.SCAV_BIN.t_tip1.nx);
  /* the belt: a foe beaten pushes the round on; nothing while rummaging is off or at other grounds */
  st.flags.boss_bunker=1;st.scav.t=0;g.tradeBelt(A);assert.equal(st.scav.t,A.belt);
  st.scav.off=1;g.tradeBelt(A);assert.equal(st.scav.t,A.belt,'off: no belt');st.scav.off=0;
  g.tradeBelt(g.AR.t_tip1);assert.equal(st.scav.t,A.belt,'no belt at The Tip');
  assert.ok(g.MON.tipmagnet.hp>g.MON.fridgemimic.hp,'tougher than stage 1');
});

/* ---------- step 7, stage 2 part 2: The Depths: The Canal (fishing, 300-360) ---------- */
test('trade grounds stage 2: The Canal opens behind The Depths at fishing 60, keeps the fishing XP and lands catches on the line', ()=>{
  const g=game(),st=g.st,A=g.AR.t_depths2;
  assert.equal(A.zone,'trades');assert.equal(A.trade,'fish');assert.equal(A.tst,2);assert.equal(A.from,'t_depths1');assert.deepEqual(Array.from(g.areaLv('t_depths2')),[300,360]);
  assert.equal(A.sp.length,3,'three foes');assert.ok(A.line>0&&A.line<1);assert.equal(A.fxp,g.AR.t_depths1.fxp);
  for(const[m]of A.sp){const M=g.MON[m];assert.equal(M.lv,330,m);assert.ok(M.mt,`${m} drops materials`);assert.ok(g.ART.mon[M.s],`${m} has a sprite`);for(const[d]of M.d)assert.ok(g.ITEMS[d],`${m} drops ${d}`)}
  for(const u of A.uq)assert.ok(g.ITEMS[u]&&g.ITEMS[u].uq,`legend ${u}`);
  /* gate: fishing 60 AND The Old Well cleared */
  st.fish.lv=50;assert.equal(g.isOpen('t_depths1'),true);assert.equal(g.isOpen('t_depths2'),false);
  assert.match(g.tradeMsg(A),/Fishing level 60/);assert.match(g.tradeMsg(A),/Defeat 120 foes in The Depths: The Old Well/);
  st.ak.t_depths1=g.AR.t_depths1.goal;assert.equal(g.isOpen('t_depths2'),false,'cleared stage 1 is not enough');
  st.fish.lv=60;st.ak.t_depths1=0;assert.equal(g.isOpen('t_depths2'),false,'level 60 alone is not enough');
  st.ak.t_depths1=g.AR.t_depths1.goal;assert.equal(g.isOpen('t_depths2'),true);
  /* the line: about A.line per foe lands a catch; only materials, fish or coins (no fights, no set pieces); counts as a cast */
  let n=0,c0=st.cnt.fish;const N=4000,kinds=new Set();
  for(let i=0;i<N;i++){const got=[],sf=st.act;g.tradeLine(A,got);assert.equal(st.act,sf,'never starts a fight');if(got.length){n++;assert.match(got[0],/on your line$/)}}
  assert.ok(n>0&&n/N<A.line,`catch rate ${n/N} (snags land nothing)`);assert.equal(st.cnt.fish-c0,n,'every catch counts as a cast');
  for(const k of g.LINE_KEEP)kinds.add(k);assert.ok(!kinds.has('foe')&&!kinds.has('gear'));
  const none=[];g.tradeLine(g.AR.t_depths1,none);assert.equal(none.length,0,'no line at The Old Well');
  assert.ok(g.MON.canalmud.hp>g.MON.bucketcrab.hp,'tougher than stage 1');
});

/* ---------- step 7, stage 2 part 3: Back of House: The Cold Store (cooking, 300-360) ---------- */
test('trade grounds stage 2: The Cold Store opens behind Back of House at cooking 60 and turns up frozen ready meals', ()=>{
  const g=game(),st=g.st,A=g.AR.t_back2;
  assert.equal(A.zone,'trades');assert.equal(A.trade,'cook');assert.equal(A.tst,2);assert.equal(A.from,'t_back1');assert.deepEqual(Array.from(g.areaLv('t_back2')),[300,360]);
  assert.equal(A.sp.length,3,'three foes');assert.ok(A.chill>0&&A.chill<1);
  for(const[m]of A.sp){const M=g.MON[m];assert.equal(M.lv,330,m);assert.ok(M.mt,`${m} drops materials`);assert.ok(g.ART.mon[M.s],`${m} has a sprite`);for(const[d]of M.d)assert.ok(g.ITEMS[d],`${m} drops ${d}`)}
  for(const u of A.uq)assert.ok(g.ITEMS[u]&&g.ITEMS[u].uq,`legend ${u}`);
  /* gate: cooking 60 AND The Stockroom cleared */
  st.cook.lv=50;assert.equal(g.isOpen('t_back1'),true);assert.equal(g.isOpen('t_back2'),false);
  assert.match(g.tradeMsg(A),/Cooking level 60/);assert.match(g.tradeMsg(A),/Defeat 120 foes in Back of House: The Stockroom/);
  st.ak.t_back1=g.AR.t_back1.goal;assert.equal(g.isOpen('t_back2'),false,'cleared stage 1 is not enough');
  st.cook.lv=60;st.ak.t_back1=0;assert.equal(g.isOpen('t_back2'),false,'level 60 alone is not enough');
  st.ak.t_back1=g.AR.t_back1.goal;assert.equal(g.isOpen('t_back2'),true);
  /* frozen meals: about A.chill per foe, only pocket dishes the cooking level knows, counted as cooked */
  st.cook.lv=12;const ok=new Set(g.chillDishes());assert.ok(ok.size>0);
  for(const id of ok){assert.ok(!g.DISH[id].bf&&!g.DISH[id].mat&&g.DISH[id].lv<=12,id)}
  assert.ok(!ok.has('tiramisu')&&!ok.has('pesto')&&!ok.has('grissini'));
  const c0=st.cnt.cook;let n=0;const N=3000;
  for(let i=0;i<N;i++){const L=st.cook.lv,got=[];g.tradeChill(A,got);if(got.length){n++;const nm=got[0].replace(/^a frozen /,''),id=Object.keys(g.DISH).find(k=>g.DISH[k].n===nm);
    assert.ok(id&&!g.DISH[id].bf&&!g.DISH[id].mat&&g.DISH[id].lv<=L,`known pocket dish: ${got[0]}`)}}
  assert.ok(n/N>A.chill*.8&&n/N<A.chill*1.2,`meal rate ${n/N}`);assert.equal(st.cnt.cook-c0,n,'every meal counts as cooked, one portion each');
  const none=[];g.tradeChill(g.AR.t_back1,none);assert.equal(none.length,0,'no frozen meals in The Stockroom');
  assert.ok(g.MON.icebag.hp>g.MON.starter.hp,'tougher than stage 1');
});

/* ---------- step 7, stage 2 part 4: The Compost Heap: The Worm Tunnels (gardening, 300-360) ---------- */
test('trade grounds stage 2: The Worm Tunnels open behind The Compost Heap at gardening 60 and dig up seed packets', ()=>{
  const g=game(),st=g.st,A=g.AR.t_heap2;
  assert.equal(A.zone,'trades');assert.equal(A.trade,'gard');assert.equal(A.tst,2);assert.equal(A.from,'t_heap1');assert.deepEqual(Array.from(g.areaLv('t_heap2')),[300,360]);
  assert.equal(A.sp.length,3,'three foes');assert.ok(A.dig>0&&A.dig<1);
  for(const[m]of A.sp){const M=g.MON[m];assert.equal(M.lv,330,m);assert.ok(M.mt,`${m} drops materials`);assert.ok(g.ART.mon[M.s],`${m} has a sprite`);for(const[d]of M.d)assert.ok(g.ITEMS[d],`${m} drops ${d}`)}
  for(const u of A.uq)assert.ok(g.ITEMS[u]&&g.ITEMS[u].uq,`legend ${u}`);
  /* gate: gardening 60 AND The Edge of the Heap cleared */
  st.gard.lv=50;assert.equal(g.isOpen('t_heap1'),true);assert.equal(g.isOpen('t_heap2'),false);
  assert.match(g.tradeMsg(A),/Gardening level 60/);assert.match(g.tradeMsg(A),/Defeat 120 foes in The Compost Heap: The Edge of the Heap/);
  st.ak.t_heap1=g.AR.t_heap1.goal;assert.equal(g.isOpen('t_heap2'),false,'cleared stage 1 is not enough');
  st.gard.lv=60;st.ak.t_heap1=0;assert.equal(g.isOpen('t_heap2'),false,'level 60 alone is not enough');
  st.ak.t_heap1=g.AR.t_heap1.goal;assert.equal(g.isOpen('t_heap2'),true);
  /* seed packets: none while the garden is closed */
  const none0=[];st.ak.garden=0;for(let i=0;i<200;i++)g.tradeDig(A,none0);assert.equal(none0.length,0,'garden closed: no seeds');
  /* open the garden (mastery level GARD_MAST), then about A.dig per foe, only seeds the gardening level can plant, never herbs */
  for(let k=0;k<50&&!g.gOpen();k++)st.ak.garden=(st.ak.garden||0)+1000;assert.ok(g.gOpen(),'garden open');
  st.gard.lv=8;const ok=new Set(g.digSeeds());assert.deepEqual([...ok].sort(),['mush','tomato','wheat']);
  const s0={...st.gard.seeds};let n=0;const N=4000;
  for(let i=0;i<N;i++){const got=[];g.tradeDig(A,got);if(got.length){n++;const nm=got[0].replace(/^a buried packet of /,''),id=Object.keys(g.SEEDS).find(k=>g.SEEDS[k].n===nm);assert.ok(id&&ok.has(id),`plantable seed: ${got[0]}`)}}
  assert.ok(n/N>A.dig*.8&&n/N<A.dig*1.2,`seed rate ${n/N}`);
  const gained=Object.keys(g.SEEDS).reduce((a,k)=>a+(st.gard.seeds[k]||0)-(s0[k]||0),0);assert.equal(gained,n,'one seed per packet');
  for(const h of['basil','rosemary','chilli'])assert.equal(st.gard.seeds[h]||0,s0[h]||0,`no ${h} from the tunnels`);
  st.gard.lv=60;assert.ok(g.digSeeds().includes('rose')&&!g.digSeeds().includes('basil'));
  const none=[];for(let i=0;i<200;i++)g.tradeDig(g.AR.t_heap1,none);assert.equal(none.length,0,'no seed packets on The Edge of the Heap');
  assert.ok(g.MON.tunnelworm.hp>g.MON.wormball.hp,'tougher than stage 1');
  /* both stages share one name in the material sources */
  assert.deepEqual(Array.from(g.matGrounds('fibre')),['The Compost Heap']);
});

/* ---------- step 7, stage 2 part 5: The Vault: The Lobby (jewelcraft, 300-360) ---------- */
test('trade grounds stage 2: The Lobby opens behind The Vault at jewelcraft 60, keeps the boxes and finds lost earrings', ()=>{
  const g=game(),st=g.st,A=g.AR.t_vault2;
  assert.equal(A.zone,'trades');assert.equal(A.trade,'jewel');assert.equal(A.tst,2);assert.equal(A.from,'t_vault1');assert.deepEqual(Array.from(g.areaLv('t_vault2')),[300,360]);
  assert.equal(A.sp.length,3,'three foes');assert.ok(A.lost>0&&A.lost<1);assert.equal(A.vbox,g.AR.t_vault1.vbox,'boxes as in the back yard');
  for(const[m]of A.sp){const M=g.MON[m];assert.equal(M.lv,330,m);assert.ok(M.mt,`${m} drops materials`);assert.ok(g.ART.mon[M.s],`${m} has a sprite`);for(const[d]of M.d)assert.ok(g.ITEMS[d],`${m} drops ${d}`)}
  for(const u of A.uq)assert.ok(g.ITEMS[u]&&g.ITEMS[u].uq,`legend ${u}`);
  /* gate: jewelcraft 60 AND The Back Yard cleared */
  const J=g.jcSt();J.lv=50;assert.equal(g.isOpen('t_vault1'),true);assert.equal(g.isOpen('t_vault2'),false);
  assert.match(g.tradeMsg(A),/Jewelcraft level 60/);assert.match(g.tradeMsg(A),/Defeat 120 foes in The Vault: The Back Yard/);
  st.ak.t_vault1=g.AR.t_vault1.goal;assert.equal(g.isOpen('t_vault2'),false,'cleared stage 1 is not enough');
  J.lv=60;st.ak.t_vault1=0;assert.equal(g.isOpen('t_vault2'),false,'level 60 alone is not enough');
  st.ak.t_vault1=g.AR.t_vault1.goal;assert.equal(g.isOpen('t_vault2'),true);
  /* lost earrings: about A.lost per foe, LOST_GRIT grit each, jewelcraft XP */
  const gr0=st.grit||0,xp0=J.xp,lv0=J.lv;let n=0;const N=6000;
  for(let i=0;i<N;i++){const got=[];g.tradeLost(A,got);if(got.length){n++;assert.match(got[0],/lost earring/)}}
  assert.ok(n/N>A.lost*.75&&n/N<A.lost*1.25,`earring rate ${n/N}`);
  assert.equal((st.grit||0)-gr0,n*g.LOST_GRIT,'grit per earring');assert.ok(J.xp>xp0||J.lv>lv0,'jewelcraft XP');
  const none=[];for(let i=0;i<300;i++)g.tradeLost(g.AR.t_vault1,none);assert.equal(none.length,0,'no lost earrings in the back yard');
  assert.ok(g.MON.revdoor.hp>g.MON.nguard.hp,'tougher than stage 1');
  assert.deepEqual(Array.from(g.matGrounds('battery')).filter(x=>x==='The Vault').length,1,'both stages share one name');
});

/* ---------- step 7, stage 3 part 1: The Tip: The Summit (scavenging, 400-460) on the far grounds map, with Admiral Squawk ---------- */
test('trade grounds stage 3: The Summit on the far grounds opens behind The Sorting Line at scavenging 75; Admiral Squawk gives the gate item', ()=>{
  const g=game(),st=g.st,A=g.AR.t_tip3;
  assert.equal(A.zone,'tfar');assert.equal(A.trade,'scav');assert.equal(A.tst,3);assert.equal(A.from,'tfar');assert.equal(A.after,'t_tip2');assert.deepEqual(Array.from(g.areaLv('t_tip3')),[400,460]);
  assert.equal(A.sp.length,3,'three foes');assert.ok(A.gull>0&&A.gull<1);assert.ok(g.SCAV_BIN.t_tip3,'own bin');
  for(const[m]of A.sp){const M=g.MON[m];assert.equal(M.lv,430,m);assert.ok(M.mt,`${m} drops materials`);assert.ok(g.ART.mon[M.s],`${m} has a sprite`);for(const[d]of M.d)assert.ok(g.ITEMS[d],`${m} drops ${d}`)}
  for(const u of A.uq)assert.ok(g.ITEMS[u]&&g.ITEMS[u].uq,`legend ${u}`);
  /* the end boss: level 460, own sprite, a drop, a gate item */
  const B=g.MON[A.boss];assert.ok(B&&B.boss,'end boss');assert.equal(B.lv,460);assert.ok(g.ART.mon[B.s],'boss sprite');for(const[d]of B.d)assert.ok(g.ITEMS[d],`boss drops ${d}`);
  assert.equal(g.TRADE_GATE.scav.a,'t_tip3');
  /* the far grounds map: hidden until a trade reaches level 75 (a cleared stage-2 ground alone is not enough) */
  st.scav.lv=74;st.ak.t_tip2=g.AR.t_tip2.goal;assert.equal(g.tfarOpen(),false,'far grounds hidden below 75');g.act('zone','tfar');assert.notEqual(st.zone,'tfar');
  st.scav.lv=75;assert.equal(g.tfarOpen(),true,'open at trade level 75');g.act('zone','tfar');assert.equal(st.zone,'tfar');
  /* gate: scavenging 75 AND The Sorting Line cleared */
  st.ak.t_tip2=0;st.scav.lv=75;assert.equal(g.isOpen('t_tip3'),false,'level 75 alone is not enough');
  assert.match(g.tradeMsg(A),/Defeat 150 foes in The Tip: The Sorting Line/);
  st.ak.t_tip2=g.AR.t_tip2.goal;st.scav.lv=74;assert.equal(g.isOpen('t_tip3'),false,'cleared stage 2 is not enough');assert.match(g.tradeMsg(A),/Scavenging level 75/);
  st.scav.lv=75;assert.equal(g.isOpen('t_tip3'),true);
  /* gulls: about A.gull per foe, one bin-only material each */
  const ids=g.SCAV_NEW.map(x=>x[0]);for(const id of ids)st.mats[id]=0;let n=0;const N=6000;
  for(let i=0;i<N;i++){const got=[];g.tradeGull(A,got);if(got.length){n++;assert.match(got[0],/a gull dropped/)}if(i%500===0)for(const id of ids)st.mats[id]=0}
  assert.ok(n/N>A.gull*.75&&n/N<A.gull*1.25,`gull rate ${n/N}`);
  const none=[];for(let i=0;i<300;i++)g.tradeGull(g.AR.t_tip2,none);assert.equal(none.length,0,'no gulls on the sorting line');
  /* the gate item: only from its own boss, once; the tool of that trade gets TRADE_GATE_MUL */
  const m0=g.toolMul('scav');g.tradeGate(g.AR.h_picket);g.tradeGate(g.AR.t_tip2);assert.equal(g.tradeGateHas('scav'),false);
  g.tradeGate(A);assert.equal(g.tradeGateHas('scav'),true);assert.ok(Math.abs(g.toolMul('scav')-m0*g.TRADE_GATE_MUL)<1e-9,'tool x1.25');
  assert.equal(g.toolMul('fish'),1+g.TOOL_GROW*(g.toolLv('fish')-g.TOOL_LV),'other tools unchanged');
  /* old saves have no tgate field */
  delete st.tgate;assert.equal(g.tradeGateHas('scav'),false);
  assert.ok(g.MON.binbag.hp>g.MON.tipmagnet.hp,'tougher than stage 2');
  assert.deepEqual(Array.from(g.matGrounds('screws')).filter(x=>x==='The Tip').length,1,'all stages share one name');
});

/* ---------- step 7, stage 3 part 2: The Depths: The Harbour Basin (fishing, 400-460) on the far grounds map, with Old Ironjaw ---------- */
test('trade grounds stage 3: The Harbour Basin opens behind The Canal at fishing 75; crab pots; Old Ironjaw gives the gate item', ()=>{
  const g=game(),st=g.st,A=g.AR.t_depths3;
  assert.equal(A.zone,'tfar');assert.equal(A.trade,'fish');assert.equal(A.tst,3);assert.equal(A.from,'tfar');assert.equal(A.after,'t_depths2');assert.deepEqual(Array.from(g.areaLv('t_depths3')),[400,460]);
  assert.equal(A.sp.length,3,'three foes');assert.ok(A.fxp>0,'fishing XP per foe');assert.ok(A.pot>0&&A.pot<1);
  for(const[m]of A.sp){const M=g.MON[m];assert.equal(M.lv,430,m);assert.ok(M.mt,`${m} drops materials`);assert.ok(g.ART.mon[M.s],`${m} has a sprite`);for(const[d]of M.d)assert.ok(g.ITEMS[d],`${m} drops ${d}`)}
  for(const u of A.uq)assert.ok(g.ITEMS[u]&&g.ITEMS[u].uq,`legend ${u}`);
  const B=g.MON[A.boss];assert.ok(B&&B.boss,'end boss');assert.equal(B.lv,460);assert.ok(g.ART.mon[B.s],'boss sprite');assert.ok(B.mech.dark&&B.mech.dark.on,'silt mechanic with its own text');for(const[d]of B.d)assert.ok(g.ITEMS[d],`boss drops ${d}`);
  assert.equal(g.TRADE_GATE.fish.a,'t_depths3');assert.ok(g.TFAR_GROUNDS.find(G=>G.k==='fish').a==='t_depths3','sign replaced by the ground');
  /* gate: fishing 75 AND The Canal cleared */
  st.fish.lv=75;st.ak.t_depths2=0;assert.equal(g.isOpen('t_depths3'),false,'level 75 alone is not enough');
  assert.match(g.tradeMsg(A),/Defeat 150 foes in The Depths: The Canal/);
  st.ak.t_depths2=g.AR.t_depths2.goal;st.fish.lv=74;assert.equal(g.isOpen('t_depths3'),false);assert.match(g.tradeMsg(A),/Fishing level 75/);
  st.fish.lv=75;assert.equal(g.isOpen('t_depths3'),true);
  /* crab pots: about A.pot per foe, POT_N of one fishing material */
  let n=0;const N=6000;const reset=()=>{for(const id of g.POT_MATS)st.mats[id]=0};reset();
  for(let i=0;i<N;i++){const got=[];g.tradePot(A,got);if(got.length){n++;assert.match(got[0],/a crab pot with .* ×2/)}if(i%100===0)reset()}
  assert.ok(n/N>A.pot*.75&&n/N<A.pot*1.25,`pot rate ${n/N}`);
  const none=[];for(let i=0;i<300;i++)g.tradePot(g.AR.t_depths2,none);assert.equal(none.length,0,'no crab pots in the canal');
  /* the gate item: only from its own boss; fishing tool x TRADE_GATE_MUL, scavenging tool unchanged */
  delete st.tgate;const m0=g.toolMul('fish'),s0=g.toolMul('scav');g.tradeGate(g.AR.t_tip3);assert.equal(g.tradeGateHas('fish'),false);
  g.tradeGate(A);assert.equal(g.tradeGateHas('fish'),true);assert.ok(Math.abs(g.toolMul('fish')-m0*g.TRADE_GATE_MUL)<1e-9,'tool x1.25');
  assert.ok(Math.abs(g.toolMul('scav')-s0*g.TRADE_GATE_MUL)<1e-9,'the scav key came from The Summit');
  assert.ok(g.MON.swimtrolley.hp>g.MON.canalmud.hp,'tougher than stage 2');
  assert.deepEqual(Array.from(g.matGrounds('fishoil')).filter(x=>x==='The Depths').length,1,'all stages share one name');
});

/* ---------- step 7, stage 3 part 3: Back of House: The Big Kitchen (cooking, 400-460) on the far grounds map, with Mother Dough ---------- */
test('trade grounds stage 3: The Big Kitchen opens behind The Cold Store at cooking 75; plates on the pass; Mother Dough gives the gate item', ()=>{
  const g=game(),st=g.st,A=g.AR.t_back3;
  assert.equal(A.zone,'tfar');assert.equal(A.trade,'cook');assert.equal(A.tst,3);assert.equal(A.from,'tfar');assert.equal(A.after,'t_back2');assert.deepEqual(Array.from(g.areaLv('t_back3')),[400,460]);
  assert.equal(A.sp.length,3,'three foes');assert.ok(A.pass>0&&A.pass<1);
  for(const[m]of A.sp){const M=g.MON[m];assert.equal(M.lv,430,m);assert.ok(M.mt,`${m} drops materials`);assert.ok(g.ART.mon[M.s],`${m} has a sprite`);for(const[d]of M.d)assert.ok(g.ITEMS[d],`${m} drops ${d}`)}
  for(const u of A.uq)assert.ok(g.ITEMS[u]&&g.ITEMS[u].uq,`legend ${u}`);
  const B=g.MON[A.boss];assert.ok(B&&B.boss,'end boss');assert.equal(B.lv,460);assert.ok(g.ART.mon[B.s],'boss sprite');assert.ok(B.mech.tea&&B.mech.tea.t,'feeding mechanic with its own text');for(const[d]of B.d)assert.ok(g.ITEMS[d],`boss drops ${d}`);
  assert.equal(g.TRADE_GATE.cook.a,'t_back3');assert.ok(g.TFAR_GROUNDS.find(G=>G.k==='cook').a==='t_back3','sign replaced by the ground');
  /* gate: cooking 75 AND The Cold Store cleared */
  st.cook.lv=75;st.ak.t_back2=0;assert.equal(g.isOpen('t_back3'),false,'level 75 alone is not enough');
  assert.match(g.tradeMsg(A),/Defeat 150 foes in Back of House: The Cold Store/);
  st.ak.t_back2=g.AR.t_back2.goal;st.cook.lv=74;assert.equal(g.isOpen('t_back3'),false);assert.match(g.tradeMsg(A),/Cooking level 75/);
  st.cook.lv=75;assert.equal(g.isOpen('t_back3'),true);
  /* plates on the pass: about A.pass per foe, one portion of a "Before the fight" dish the cooking level knows */
  const ks=Array.from(g.passDishes());assert.ok(ks.length>0,'cooking 75 knows plates');for(const id of ks)assert.ok(g.DISH[id].bf&&g.DISH[id].lv<=75,id);
  const before=ks.reduce((s,id)=>s+(st.stock[id]||0),0);let n=0;const N=6000;
  for(let i=0;i<N;i++){const got=[];g.tradePass(A,got);if(got.length){n++;assert.match(got[0],/nobody collected from the pass/)}}
  assert.ok(n/N>A.pass*.75&&n/N<A.pass*1.25,`pass rate ${n/N}`);
  assert.equal(ks.reduce((s,id)=>s+(st.stock[id]||0),0)-before,n,'one portion per plate, into the stock');
  st.cook.lv=1;const none=[];for(let i=0;i<300;i++)g.tradePass(A,none);assert.equal(none.length,0,'no plates the cook does not know');st.cook.lv=75;
  const cold=[];for(let i=0;i<300;i++)g.tradePass(g.AR.t_back2,cold);assert.equal(cold.length,0,'no plates in the cold store');
  /* the gate item: only from its own boss; cooking tool x TRADE_GATE_MUL */
  delete st.tgate;const m0=g.toolMul('cook');g.tradeGate(g.AR.t_depths3);assert.equal(g.tradeGateHas('cook'),false);
  g.tradeGate(A);assert.equal(g.tradeGateHas('cook'),true);assert.ok(Math.abs(g.toolMul('cook')-m0*g.TRADE_GATE_MUL)<1e-9,'tool x1.25');
  assert.ok(g.MON.dishwasher.hp>g.MON.icebag.hp,'tougher than stage 2');
  assert.deepEqual(Array.from(g.matGrounds('can')).filter(x=>x==='Back of House').length,1,'all stages share one name');
});

/* ---------- step 7, stage 3 part 4: The Compost Heap: The Rotting Pit (gardening, 400-460) on the far grounds map, with the champion marrow ---------- */
test('trade grounds stage 3: The Rotting Pit opens behind The Worm Tunnels at gardening 75; black muck; the champion marrow gives the gate item', ()=>{
  const g=game(),st=g.st,A=g.AR.t_heap3;
  assert.equal(A.zone,'tfar');assert.equal(A.trade,'gard');assert.equal(A.tst,3);assert.equal(A.from,'tfar');assert.equal(A.after,'t_heap2');assert.deepEqual(Array.from(g.areaLv('t_heap3')),[400,460]);
  assert.equal(A.sp.length,3,'three foes');assert.ok(A.muck>0&&A.muck<1);
  for(const[m]of A.sp){const M=g.MON[m];assert.equal(M.lv,430,m);assert.ok(M.mt,`${m} drops materials`);assert.ok(g.ART.mon[M.s],`${m} has a sprite`);for(const[d]of M.d)assert.ok(g.ITEMS[d],`${m} drops ${d}`)}
  for(const u of A.uq)assert.ok(g.ITEMS[u]&&g.ITEMS[u].uq,`legend ${u}`);
  const B=g.MON[A.boss];assert.ok(B&&B.boss,'end boss');assert.equal(B.lv,460);assert.ok(g.ART.mon[B.s],'boss sprite');assert.ok(B.mech.rally&&B.mech.rally.t&&B.mech.rally.d,'swelling mechanic with its own texts');for(const[d]of B.d)assert.ok(g.ITEMS[d],`boss drops ${d}`);
  assert.equal(g.TRADE_GATE.gard.a,'t_heap3');assert.ok(g.TFAR_GROUNDS.find(G=>G.k==='gard').a==='t_heap3','sign replaced by the ground');
  /* gate: gardening 75 AND The Worm Tunnels cleared */
  st.gard.lv=75;st.ak.t_heap2=0;assert.equal(g.isOpen('t_heap3'),false,'level 75 alone is not enough');
  assert.match(g.tradeMsg(A),/Defeat 150 foes in The Compost Heap: The Worm Tunnels/);
  st.ak.t_heap2=g.AR.t_heap2.goal;st.gard.lv=74;assert.equal(g.isOpen('t_heap3'),false);assert.match(g.tradeMsg(A),/Gardening level 75/);
  st.gard.lv=75;assert.equal(g.isOpen('t_heap3'),true);
  /* black muck: nothing while the garden is closed */
  const now=Date.now();st.gard.plots=[{s:'rose',t0:now},{s:null},{s:'tomato',t0:now-3600e3}];
  st.ak.garden=0;const none0=[];for(let i=0;i<300;i++)g.tradeMuck(A,none0);assert.equal(none0.length,0,'garden closed: no muck');
  for(let k=0;k<50&&!g.gOpen();k++)st.ak.garden=(st.ak.garden||0)+1000;assert.ok(g.gOpen(),'garden open');
  /* only beds still growing (the ripe tomato bed and the empty bed are left alone), about A.muck per foe, MUCK_T seconds each, never past ripe */
  assert.equal(g.muckBeds().length,1,'one bed still growing');
  let n=0;const N=6000;const t0=st.gard.plots[0].t0;
  for(let i=0;i<N;i++){const got=[];g.tradeMuck(A,got);if(got.length){n++;assert.match(got[0],/black muck for your Show Roses/)}if(!g.muckBeds().length)break}
  assert.ok(n>0,'muck found');
  const dur=g.gDur('rose')*1000;assert.ok(st.gard.plots[0].t0>=now-dur-5000&&st.gard.plots[0].t0<=t0,'never moved past ripe');
  assert.equal(Math.ceil(dur/(g.MUCK_T*1000)),n,'MUCK_T seconds per shovel until ripe');
  assert.equal(st.gard.plots[1].s,null);assert.equal(st.gard.plots[2].t0,now-3600e3,'ripe bed untouched');
  st.gard.plots=[{s:'rose',t0:Date.now()}];let m=0;const M=6000;for(let i=0;i<M;i++){const got=[];g.tradeMuck(A,got);if(got.length){m++;st.gard.plots[0].t0=Date.now()}}
  assert.ok(m/M>A.muck*.75&&m/M<A.muck*1.25,`muck rate ${m/M}`);
  const tun=[];for(let i=0;i<300;i++)g.tradeMuck(g.AR.t_heap2,tun);assert.equal(tun.length,0,'no muck in the worm tunnels');
  /* the gate item: only from its own boss; gardening tool x TRADE_GATE_MUL */
  delete st.tgate;const m0=g.toolMul('gard');g.tradeGate(g.AR.t_back3);assert.equal(g.tradeGateHas('gard'),false);
  g.tradeGate(A);assert.equal(g.tradeGateHas('gard'),true);assert.ok(Math.abs(g.toolMul('gard')-m0*g.TRADE_GATE_MUL)<1e-9,'tool x1.25');
  assert.ok(g.MON.rotpumpkin.hp>g.MON.tunnelworm.hp,'tougher than stage 2');
  assert.deepEqual(Array.from(g.matGrounds('fibre')).filter(x=>x==='The Compost Heap').length,1,'all stages share one name');
});

/* far-grounds bosses explain their own mechanic in the boss card (not Brunhilde's tea or Unit 9's lights) */
test('far-grounds bosses: own mechanic texts', ()=>{
  const g=game();
  for(const id of ['ironjaw','motherdough','champmarrow','timelock']){const X=g.MON[id].mech;for(const k in X)assert.ok(X[k].d,`${id} ${k} has its own text`)}
});

/* ---------- step 7, stage 3 part 5: The Vault: The Strongroom (jewelcraft, 400-460) on the far grounds map, with the time lock ---------- */
test('trade grounds stage 3: The Strongroom opens behind The Lobby at jewelcraft 75; the coin sorter sorts a gem up; the time lock gives the gate item', ()=>{
  const g=game(),st=g.st,A=g.AR.t_vault3;
  assert.equal(A.zone,'tfar');assert.equal(A.trade,'jewel');assert.equal(A.tst,3);assert.equal(A.from,'tfar');assert.equal(A.after,'t_vault2');assert.deepEqual(Array.from(g.areaLv('t_vault3')),[400,460]);
  assert.equal(A.sp.length,3,'three foes');assert.ok(A.tray>0&&A.tray<1);assert.equal(A.vbox,g.AR.t_vault2.vbox,'boxes as on every Vault stage');
  for(const[m]of A.sp){const M=g.MON[m];assert.equal(M.lv,430,m);assert.ok(M.mt,`${m} drops materials`);assert.ok(g.ART.mon[M.s],`${m} has a sprite`);for(const[d]of M.d)assert.ok(g.ITEMS[d],`${m} drops ${d}`)}
  for(const u of A.uq)assert.ok(g.ITEMS[u]&&g.ITEMS[u].uq,`legend ${u}`);
  const B=g.MON[A.boss];assert.ok(B&&B.boss,'end boss');assert.equal(B.lv,460);assert.ok(g.ART.mon[B.s],'boss sprite');assert.ok(B.mech.kpi&&B.mech.kpi.t&&B.mech.kpi.d,'coin volley with its own texts');for(const[d]of B.d)assert.ok(g.ITEMS[d],`boss drops ${d}`);
  assert.equal(g.TRADE_GATE.jewel.a,'t_vault3');
  /* all five stage-3 grounds are built now: no sign left on the far grounds map, every trade has a gate item */
  for(const G of g.TFAR_GROUNDS)assert.ok(G.a&&g.AR[G.a]&&g.AR[G.a].trade===G.k&&g.AR[G.a].tst===3,`${G.k} has its stage-3 ground`);
  for(const k of Object.keys(g.PROF))assert.ok(g.TRADE_GATE[k],`${k} has a gate item`);
  /* gate: jewelcraft 75 AND The Lobby cleared */
  g.PROF.jewel.s().lv=75;st.ak.t_vault2=0;assert.equal(g.isOpen('t_vault3'),false,'level 75 alone is not enough');
  assert.match(g.tradeMsg(A),/Defeat 150 foes in The Vault: The Lobby/);
  st.ak.t_vault2=g.AR.t_vault2.goal;g.PROF.jewel.s().lv=74;assert.equal(g.isOpen('t_vault3'),false);assert.match(g.tradeMsg(A),/Jewelcraft level 75/);
  g.PROF.jewel.s().lv=75;assert.equal(g.isOpen('t_vault3'),true);
  /* the coin sorter: the lowest pouch gem below the tier of the item level goes up one tier, never above it */
  const T=g.gemTier(440);assert.equal(T,4,'item level 440 = tier 4');
  st.gems=[{uid:9101,g:'ringpull',t:3},{uid:9102,g:'ringpull',t:1},{uid:9103,g:'ringpull',t:4}];
  assert.equal(g.trayGem(440).uid,9102,'the weakest gem first');
  let n=0;for(let i=0;i<20000&&g.trayGem(440);i++){const got=[];g.tradeTray(A,440,got);if(got.length){n++;assert.match(got[0],/^the coin sorter sorts your /)}}
  assert.deepEqual(st.gems.map(x=>x.t),[4,4,4],'everything sorted up to tier 4, nothing past it');assert.equal(n,4,'one tier per sort');
  const none=[];for(let i=0;i<500;i++)g.tradeTray(A,440,none);assert.equal(none.length,0,'nothing left to sort');
  st.gems=[{uid:9104,g:'ringpull',t:1}];let m=0;const M=8000;for(let i=0;i<M;i++){const got=[];g.tradeTray(A,440,got);if(got.length){m++;st.gems[0].t=1}}
  assert.ok(m/M>A.tray*.75&&m/M<A.tray*1.25,`sort rate ${m/M}`);
  const lob=[];for(let i=0;i<500;i++)g.tradeTray(g.AR.t_vault2,440,lob);assert.equal(lob.length,0,'no coin sorter in the lobby');
  /* the gate item: only from its own boss; jewelcraft tool x TRADE_GATE_MUL */
  delete st.tgate;const m0=g.toolMul('jewel');g.tradeGate(g.AR.t_heap3);assert.equal(g.tradeGateHas('jewel'),false);
  g.tradeGate(A);assert.equal(g.tradeGateHas('jewel'),true);assert.ok(Math.abs(g.toolMul('jewel')-m0*g.TRADE_GATE_MUL)<1e-9,'tool x1.25');
  assert.ok(g.MON.depositbox.hp>g.MON.revdoor.hp,'tougher than stage 2');
});

/* ---------- B7 coin ledger (N3) ---------- */
test('coin ledger: every coin change goes through coin() and is booked by source', ()=>{
  const G=game(),st=G.st;st.coins=0;
  st.bag.push({uid:9901,id:'stick',r:1,st:{dmg:1},n:'Test Stick',val:5});
  G.act('sell',9901);
  near(st.coins,5,1e-9,'sold for 5');near(G.COIN_LOG.sell,5,1e-9,'booked as sell');
  /* no other code may write st.coins directly (the save migration in 15-state-logbook.ts uses o.coins) */
  const dir=path.join(here,'../../src/game');
  for(const f of fs.readdirSync(dir).filter(f=>f.endsWith('.ts'))){
    const src=fs.readFileSync(path.join(dir,f),'utf8').replace(/function coin\(n:number,src:string\)\{st\.coins=r2\(st\.coins\+n\);/,'');
    assert.ok(!/\bst\.coins\s*(=(?!=)|\+=|-=)/.test(src),`${f} changes st.coins without coin()`)}
});
test('night sets (N6): only on harder shifts, pieces grow with the area', ()=>{
  const G=game();const {SETS_NIGHT,NSET_PIECES,nsetPow,rollSet,setPieces,AREAS,ITEMS,SET_OF}=G;
  assert.equal(SETS_NIGHT.length,3);assert.equal(NSET_PIECES.length,24);
  for(const id of NSET_PIECES){assert.ok(ITEMS[id],id);assert.ok(SET_OF[id].night,id)}
  for(const A of AREAS)for(const id of setPieces(A.id))assert.ok(!SET_OF[id].night,`${A.id} day pieces must not hold night pieces`);
  near(nsetPow('cellar'),1.03*.8,.02,'night pieces at 0.8 of the cellar gear');assert.ok(nsetPow('h_club')>12&&nsetPow('hall')<.5);
  let day=0,night=0;for(let i=0;i<4000;i++){const a=rollSet('stick',1,0),b=rollSet('stick',1,1);if(SETS_NIGHT.some(X=>X.id===a))day++;if(SETS_NIGHT.some(X=>X.id===b))night++}
  assert.equal(day,0,'no night tags on the day shift');assert.ok(night>900&&night<1500,`night tags ${night}`);
});

test('district sets: own pieces grow with the area they drop in', ()=>{
  const g=game(),D=g.SETS.filter(X=>X.reg);assert.equal(D.length,5);
  for(const X of D){const f=g.AREAS.filter(A=>A.zone===X.reg).map(A=>g.dsetPow(A.id,X.items[0]));
    assert.ok(Math.min(...f)>=1,`${X.id}: never below the table`);assert.ok(f[0]<1.15,`${X.id}: arrival about as before (${f[0]})`);
    const last=f.slice(-2);assert.ok(last.every(v=>v>1.65&&v<1.9),`${X.id}: last areas ${last}`);
    for(const i of X.items)assert.equal(g.dsetPow('h_club',i),g.dsetPow('h_club',X.items[0]),'one factor per set')}
  assert.equal(g.dsetPow('h_club','stick'),1,'other gear is not touched');assert.equal(g.dsetPow('h_club','kebab_head'),1,'night pieces keep their own rule');
  /* a dropped piece carries the factor on its flat values */
  const p=g.dsetPow('h_club','dockhat'),a=g.mkItem('dockhat',{r:0,il:380}),b=g.mkItem('dockhat',{r:0,il:380,ilv:p});
  assert.deepEqual(a.af.length,0,'lowest condition has no affixes');near(b.st.def/a.st.def,p,.06,'Armour grows');near(b.st.hp/a.st.hp,p,.02,'HP grows');
});

/* ---------- N7 upgrading gear +1 to +10 ---------- */
test('upgrade: closed before Big Gaz, opens with the Jeweller', ()=>{
  const g=game();const it=g.mkItem('plunger',{r:5,il:200});g.st.coins=1e9;g.st.grit=1e4;g.st.mats.board=1e4;g.st.mats.cable=1e4;g.st.bag.push(it);
  assert.equal(g.upOpen(),false,'fresh game');assert.equal(g.upItem(it),false,'nothing happens while closed');assert.equal(it.up,undefined);
  g.st.flags.boss_busstop=1;assert.equal(g.upOpen(),true,'Big Gaz alone is enough (no district needed)');
  assert.equal(g.upItem(it),true);assert.equal(it.up,1);
});
test('upgrade: +5% of the base values per step, at most +10, gems and legends effects untouched', ()=>{
  const g=game();g.st.flags.boss_busstop=1;g.st.coins=1e12;g.st.grit=1e4;g.st.mats.board=1e5;g.st.mats.cable=1e5;
  const it=g.mkItem('plunger',{r:5,il:200});const base={...it.st};
  for(let i=1;i<=10;i++){assert.equal(g.upItem(it),true,`step ${i}`);assert.equal(it.up,i)}
  assert.equal(g.upItem(it),false,'no +11');assert.equal(g.upCost(it),null);assert.equal(g.upX(it),1.5);
  const e=g.tenGrowE(it);for(const[k,v]of Object.entries(base))if(typeof v==='number'&&!g.KS[k])near(e[k],v*1.5,Math.max(.051,Math.abs(v)*1e-3),k);
  assert.deepEqual(clone(it.st),clone(base),'the stored base values stay, the factor is applied on reading');
  assert.equal(g.upX({id:'plunger',st:{}}),1,'old items without the field count as +0');
});
test('upgrade: price climbs with the step and the item level; coins, mats, grit and XP are booked', ()=>{
  const g=game();g.st.flags.boss_busstop=1;const a={id:'plunger',r:4,il:100,st:{dmg:5}};
  const c1=g.upCost(a),c2=g.upCost({...a,up:1}),c6=g.upCost({...a,up:5});
  assert.equal(c1.c,g.UPG.c*100);assert.equal(c2.c,g.UPG.c*100*4);assert.ok(g.upCost({...a,il:300}).c>c1.c,'item level');
  assert.equal(c1.grit,0);assert.ok(c6.grit>0,'grit from +6 on');assert.equal(c2.m.board,2*g.UPG.m.board);
  const it=g.mkItem('plunger',{r:4,il:100});g.st.coins=c1.c;g.st.mats.board=50;g.st.mats.cable=50;
  const x0=g.jcSt().xp;assert.equal(g.upItem(it),true);
  assert.equal(g.st.coins,0);assert.equal(g.st.mats.board,50-g.UPG.m.board);assert.equal(g.COIN_LOG.upgrade,-c1.c);
  assert.ok(g.jcSt().xp>x0||g.jcSt().lv>1,'Jewelcraft XP');
  assert.equal(g.upItem(it),false,'not enough coins for +2');
});
test('upgrade: worn upgraded gear raises the hero values and survives save and load', ()=>{
  const g=game();g.st.flags.boss_busstop=1;g.st.coins=1e9;g.st.mats.board=1e3;g.st.mats.cable=1e3;
  const it=g.mkItem('plunger',{r:5,il:200});it.st.dmg=40;g.st.eq.main=it;const d0=g.stats().dmax;
  for(let i=0;i<4;i++)g.upItem(it);const d1=g.stats().dmax;assert.ok(d1>d0,`damage ${d0} -> ${d1}`);
  const j=g.saveJson();const h=game();h.loadSave(JSON.parse(j));assert.equal(h.st.eq.main.up,4);assert.equal(h.stats().dmax,d1);
  assert.match(g.upTag(it),/\+4/);assert.equal(g.upTag({id:'plunger'}),'');
});

/* ---------- N8 part 1: Second Chance (take apart for price tags, work on affixes) ---------- */
const zcGame=(lv=1)=>{const g=game();g.st.ten.slots[0]='second';g.st.ten.t.second={lv,dl:{},q0:0};g.st.coins=1e9;return g};
const afSum=(it,G)=>{const s={};for(const[k,,v]of it.af){const K=G.AFFIXES[k].k;s[K]=(s[K]||0)+v}return s};
test('second chance: a new applicant with ten levels, own jobs and trade materials from level 6', ()=>{
  const g=game();const T=g.TEN.second;assert.ok(T);assert.equal(T.q.length,9);assert.ok(T.q[4].m.fibre>0&&T.q[4].m.seashell>0,'trade materials from level 6');
  assert.equal(T.q[3].m.fibre,undefined,'none before level 6');assert.equal(g.st.zc.tags,0,'fresh game has the counter');
});
test('second chance: take apart gives price tags, more for affixes, condition and shop level; legends, locked and worn items stay', ()=>{
  const g=zcGame(1);const a=g.mkItem('plunger',{r:5,il:200}),b=g.mkItem('plunger',{r:1,il:200});g.st.bag.push(a,b);
  assert.ok(g.zcApartTags(a,1)>g.zcApartTags(b,1),'better item, more tags');assert.ok(g.zcApartTags(a,10)>g.zcApartTags(a,1),'shop level');
  const n=g.zcApartTags(a,1),c0=g.st.coins;assert.ok(g.zcDo('apart',a,-1,1));assert.equal(g.st.zc.tags,n);assert.ok(!g.st.bag.includes(a));assert.equal(g.st.coins,c0,'no coins');
  assert.equal(g.st.cnt.craft.second,1,'counts for the craft jobs');
  b.lock=1;assert.equal(g.zcDo('apart',b,-1,1),'','locked');delete b.lock;
  const w=g.mkItem('plunger',{r:4,il:100});g.st.eq.main=w;assert.equal(g.zcDo('apart',w,-1,1),'','worn items are not in the bag');
});
test('second chance: mend, alter, unpick and patch change the affix and the item values together', ()=>{
  const g=zcGame(10);g.st.zc.tags=1e4;let it;for(let i=0;i<50&&!(it&&it.af.length>=2&&it.af.length<g.zcPatchMax(it));i++)it=g.mkItem('plunger',{r:4,il:300});
  assert.ok(it&&it.af.length>=2);g.st.bag.push(it);const base={...it.st},s0=afSum(it,g);
  const check=(msg)=>{const s=afSum(it,g);for(const k of new Set([...Object.keys(s),...Object.keys(s0)]))near((it.st[k]||0)-(base[k]||0),(s[k]||0)-(s0[k]||0),1e-3,`${msg} ${k}`)};
  const t0=it.af[0][1];assert.ok(g.zcDo('mend',it,0,10));assert.equal(it.af[0][1],t0,'mend keeps the tier');check('mend');
  const [lo,hi]=g.afRange(g.AFFIXES[it.af[0][0]],t0);assert.ok(it.af[0][2]>=Math.min(lo,hi)-1e-9&&it.af[0][2]<=Math.max(lo,hi)+1e-9,'inside the tier');
  const top=g.afTopTier(300);it.af[1][1]=Math.min(it.af[1][1],top-1);const t1=it.af[1][1];assert.ok(g.zcDo('alter',it,1,10));assert.equal(it.af[1][1],t1+1);check('alter');
  it.af[1][1]=top;assert.equal(g.zcDo('alter',it,1,10),'','no alter past the item level');
  const n=it.af.length;assert.ok(g.zcDo('patch',it,-1,10));assert.equal(it.af.length,n+1);check('patch');
  while(it.af.length<g.zcPatchMax(it)&&g.zcPatchOk(it))g.zcDo('patch',it,-1,10);assert.equal(g.zcDo('patch',it,-1,10),'','condition caps the count');
  const k=it.af[0][0];assert.ok(g.zcDo('unpick',it,0,10));assert.ok(!it.af.some(a=>a[0]===k));check('unpick');
  assert.ok(it.af.filter(a=>g.AFFIXES[a[0]].p===1).length<=3&&it.af.filter(a=>g.AFFIXES[a[0]].p===0).length<=3,'at most 3 per side');
});
test('second chance: shop level gates the work, prices are paid in tags and coins, legends cannot be worked on', ()=>{
  const g=zcGame(1);g.st.zc.tags=1e3;const it=g.mkItem('plunger',{r:5,il:200});g.st.bag.push(it);
  assert.equal(g.zcDo('mend',it,0,1),'','mend from level 2');assert.equal(g.zcDo('patch',it,-1,3),'','patch from level 4');
  assert.equal(g.zcDo('alter',it,0,5),'','alter from level 6');assert.equal(g.zcDo('unpick',it,0,7),'','unpick from level 8');
  const c=g.zcCost('mend',it,0),t0=g.st.zc.tags,m0=g.st.coins;assert.ok(g.zcDo('mend',it,0,2));assert.equal(g.st.zc.tags,t0-c.tags);near(m0-g.st.coins,c.c,1e-6,'coins');
  assert.ok(g.zcCost('alter',it,0).tags>0&&g.zcCost('patch',it).c>g.zcCost('patch',{...it,il:10}).c,'coins grow with the item level');
  g.st.zc.tags=0;assert.equal(g.zcDo('mend',it,0,2),'','no tags, no work');
  assert.equal(g.zcWorkable({id:'plunger',u:'mythic',st:{},af:[]}),false,'legends');assert.equal(g.zcWorkable({id:'plunger',st:{}}),false,'finds from before affixes');
  assert.match(g.zcGoods(10),/price tags/);
});
test('second chance: tags and worked items survive save and load', ()=>{
  const g=zcGame(4);g.st.zc.tags=37;const it=g.mkItem('plunger',{r:5,il:200});g.st.bag.push(it);
  const h=game();h.loadSave(JSON.parse(g.saveJson()));assert.equal(h.st.zc.tags,37);assert.deepEqual(clone(h.st.bag.at(-1).af),clone(it.af));
  const old=JSON.parse(g.saveJson());delete old.zc;const k=game();k.loadSave(old);assert.equal(k.st.zc.tags,0,'old saves start at 0');
});

/* ---------- N8 part 2: Spoke & Sons (heavy armour from bike parts) ---------- */
test('spoke & sons: a new applicant with ten levels, ten recipes and trade materials from level 6', ()=>{
  const g=game();const T=g.TEN.spoke;assert.ok(T);assert.equal(T.q.length,9);assert.equal(T.rec.length,10);
  assert.ok(T.q[4].m.fishoil>0&&T.q[4].m.wire>0,'trade materials from level 6');assert.equal(T.q[3].m.fishoil,undefined,'none before level 6');
  T.rec.forEach(([iid,lv],i)=>{const I=g.ITEMS[iid];assert.ok(I&&I.cr,`${iid} is a crafted item`);assert.equal(lv,i+1,'one recipe per level')});
  const def=T.rec.map(([iid])=>g.ITEMS[iid].st.def||0);assert.ok(def.filter(x=>x>0).length>=8,'mostly Armour pieces');
  assert.ok(g.DIARY.some(e=>e.ten==='spoke'),'a diary entry when it moves in');
});
test('spoke & sons: a made piece grows with the shop level and keeps its values through save and load', ()=>{
  const g=game();g.st.ten.slots[0]='spoke';g.st.ten.t.spoke={lv:1,dl:{},q0:0};g.st.coins=1e6;g.st.mats.wheel=10;g.st.mats.rags=10;
  g.act('tcraft','spoke:skhelm');const it=g.st.bag.find(x=>x.id==='skhelm');assert.ok(it,'made the helmet');assert.equal(g.st.cnt.craft.spoke,1);
  const d1=g.tenGrowE(it).def;g.st.ten.t.spoke.lv=10;assert.ok(g.tenGrowE(it).def>d1*5,'flat values grow with the shop level');
  const h=game();h.loadSave(JSON.parse(g.saveJson()));assert.equal(h.st.ten.t.spoke.lv,10);assert.ok(h.st.bag.some(x=>x.id==='skhelm'));
});

/* ---------- N8 part 3: Display Doctor (off-hand gadgets with an active effect) ---------- */
test('display doctor: a new applicant with ten levels, ten off-hand gadgets and trade materials from level 6', ()=>{
  const g=game();const T=g.TEN.display;assert.ok(T);assert.equal(T.q.length,9);assert.equal(T.rec.length,10);
  assert.ok(T.q[4].m.glass>0&&T.q[4].m.screws>0,'trade materials from level 6');assert.equal(T.q[3].m.glass,undefined,'none before level 6');
  T.rec.forEach(([iid,lv],i)=>{const I=g.ITEMS[iid];assert.ok(I&&I.cr,`${iid} is a crafted item`);assert.equal(lv,i+1,'one recipe per level');
    assert.equal(I.sl,'off',`${iid} goes in the off hand`);assert.ok(I.ga&&['zap','stun','heal','drone'].includes(I.ga.k)&&I.ga.cd>0,`${iid} has an active effect`);assert.ok(g.gaDesc(I.ga).length>10)});
  assert.ok(g.DIARY.some(e=>e.ten==='display'),'a diary entry when it moves in');
});
/* ---------- N8 part 4: CopyFix (Norbert), the city applicant for unit 3: paperwork handed to every foe ---------- */
test('copyfix: a city applicant for unit 3 only, ten levels, five kinds of paperwork, trade materials from level 6', ()=>{
  const g=game(),st=g.st;const T=g.TEN.copy;assert.ok(T&&T.city);assert.equal(T.q.length,9);
  assert.ok(T.q[4].m.fibre>0&&T.q[4].m.beeswax>0,'trade materials from level 6');assert.equal(T.q[3].m.fibre,undefined,'none before level 6');
  assert.ok(g.DIARY.some(e=>e.ten==='copy'),'a diary entry when it moves in');
  const K=Object.entries(g.KF);assert.equal(K.length,5);K.forEach(([id,P])=>{assert.ok(P.lv>=1&&P.lv<=10&&P.out>0&&P.c>0,id);assert.ok(['acc','slow','dmg','hp','all'].includes(P.k),id)});
  st.flags.boss_busstop=1;g.act('tpick2','1:copy');assert.equal(st.ten.slots[1],null,'not for unit 2');
  st.region='';g.act('tpick2','2:copy');assert.equal(st.ten.slots[2],null,'unit 3 is closed before a district');
  st.region='hafenost';g.act('tpick2','2:copy');assert.equal(st.ten.slots[2],'copy','unit 3 opens with the district');assert.equal(st.ten.t.copy.lv,1);
});
test('copyfix: print, load and hand one sheet to each foe; weaker on bosses except parking tickets', ()=>{
  const g=game(),st=g.st;st.region='hafenost';st.ten.slots[2]='copy';st.ten.t.copy={lv:1,dl:{},q0:0};st.coins=1e6;Object.assign(st.mats,{plank:100,rags:50,battery:50,cable:50,board:50});
  const c0=st.coins;g.act('kfprint','flyer');assert.equal(g.kfSt().n.flyer,50);assert.equal(c0-st.coins,g.KF.flyer.c);assert.equal(st.mats.plank,98);assert.equal(st.cnt.craft.copy,1);
  assert.equal(g.kfSt().on,'flyer','the first print goes into the tray');
  g.act('kfprint','ticket');assert.equal(g.kfSt().n.ticket||0,0,'parking tickets need level 2');
  /* a fight: one sheet per new foe */
  st.act=null;g.act('enter','hall');assert.equal(g.kfSt().n.flyer,49);const m=g.MON[st.c.mon];
  near(st.c.kf.acc,.1,1e-9,'flyer: Accuracy -10% at level 1');const h=g.foeHit(m,g.stats());st.c.kf=null;assert.ok(g.foeHit(m,g.stats())>h,'the foe hits more often without the flyer');
  st.ten.t.copy.lv=10;near(g.kfV('flyer'),.172,1e-9,'grows like percent values (x1.72 at level 10)');
  near(g.kfFx('flyer',true).acc,.086,1e-9,'half on bosses');near(g.kfFx('ticket',true).slow,g.kfV('ticket'),1e-9,'parking tickets slow a boss fully');
  const D=g.kfFx('demand',false);assert.ok(D.acc>0&&D.slow>0&&D.dmg>0&&!D.hp,'final demand: three at once');
  /* eviction notice: less life at the start */
  g.kfSt().n.evict=5;g.act('kfload','evict');st.act=null;g.act('enter','hall');const m2=st.c.em||g.MON[st.c.mon];assert.equal(st.c.ehp,Math.max(1,Math.round(m2.hp*(1-g.kfV('evict')))));
  /* bosses only */
  g.act('kfmode','1');st.act=null;g.act('enter','hall');assert.equal(g.kfSt().n.evict,4,'no sheet for a normal foe in bosses-only mode');assert.ok(!st.c.kf);
  g.act('kfmode','0');g.kfSt().n.evict=0;st.act=null;g.act('enter','hall');assert.equal(g.kfSt().on,null,'empty tray unloads');
  /* without the shop the tray does nothing, and the save keeps everything */
  const h2=game();h2.loadSave(JSON.parse(g.saveJson()));assert.equal(h2.st.kf.n.flyer,49);assert.equal(h2.st.kf.b,0);
  st.ten.slots[2]=null;g.kfSt().n.flyer=10;g.kfSt().on='flyer';st.act=null;g.act('enter','hall');assert.equal(g.kfSt().n.flyer,10);
});
/* ---------- N8 part 5: Glück's Grill (Uwe Glück), the second city applicant for unit 3: boxed meals with several small bonuses ---------- */
test('glücks grill: a city applicant for unit 3 only, ten levels, five boxes, trade materials from level 6', ()=>{
  const g=game(),st=g.st;const T=g.TEN.grill;assert.ok(T&&T.city);assert.equal(T.q.length,9);
  assert.ok(T.q[4].m.driftwood>0&&T.q[4].m.fishoil>0,'trade materials from level 6');assert.equal(T.q[3].m.driftwood,undefined,'none before level 6');
  assert.ok(g.DIARY.some(e=>e.ten==='grill'),'a diary entry when it moves in');
  const K=Object.entries(g.GL);assert.equal(K.length,5);K.forEach(([id,P])=>{assert.ok(P.lv>=1&&P.lv<=10&&P.out>0&&P.c>0,id);assert.ok(Object.keys(P.b).length>=3,id+' gives several bonuses')});
  st.flags.boss_busstop=1;g.act('tpick2','1:grill');assert.equal(st.ten.slots[1],null,'not for unit 2');
  st.region='hafenost';g.act('tpick2','2:grill');assert.equal(st.ten.slots[2],'grill','unit 3 opens with the district');assert.equal(st.ten.t.grill.lv,1);
});
test('glücks grill: grill a batch, one box open for 40 fights, then the next opens; bonuses grow with the shop level', ()=>{
  const g=game(),st=g.st;st.region='hafenost';st.ten.slots[2]='grill';st.ten.t.grill={lv:1,dl:{},q0:0};st.coins=1e6;Object.assign(st.stock,{fish:20,basil:5,prawns:10,chilli:5});
  const c0=st.coins,hp0=g.stats().maxHp;g.act('glcook','wrap');assert.equal(g.glSt().n.wrap,5);assert.equal(c0-st.coins,g.GL.wrap.c);assert.equal(st.stock.fish,18);assert.equal(st.stock.basil,4);assert.equal(st.cnt.craft.grill,1);
  assert.equal(g.glSt().sel,'wrap','the first batch is chosen');assert.equal(g.glE(),null,'no box open before a fight');
  g.act('glcook','skewer');assert.equal(g.glSt().n.skewer||0,0,'skewers need level 2');
  st.act=null;g.act('enter','hall');const G=g.glSt();assert.equal(G.on,'wrap');assert.equal(G.n.wrap,4);assert.equal(G.left,g.GL_FIGHTS-1);
  assert.ok(g.stats().maxHp>hp0,'the open box raises Max HP');near(g.glE().accP,.03,1e-9);
  for(let i=0;i<g.GL_FIGHTS-1;i++)g.glFight();assert.equal(G.on,'wrap');assert.equal(G.left,0);assert.equal(G.n.wrap,4,'still the first box in its last fight');
  g.glFight();assert.equal(G.n.wrap,3,'the next box opens on its own');assert.equal(G.left,g.GL_FIGHTS-1);
  st.ten.t.grill.lv=10;near(g.glB('wrap').accP,.0516,1e-9,'grows like percent values (x1.72 at level 10)');
  /* running out: the choice is cleared */
  G.n.wrap=0;G.left=0;g.glFight();assert.equal(G.on,null);assert.equal(G.sel,null);assert.equal(g.glE(),null);
  /* the save keeps everything; without the shop in a unit nothing counts */
  G.n.wrap=7;g.act('glsel','wrap');assert.equal(G.sel,'wrap');const h2=game();h2.loadSave(JSON.parse(g.saveJson()));assert.equal(h2.st.gl.n.wrap,7);assert.equal(h2.st.gl.sel,'wrap');
  st.ten.slots[2]=null;g.glFight();assert.equal(G.n.wrap,7);assert.equal(g.glE(),null);
});
test('display doctor: gadgets fire on their own, grow with the shop level and need a free off hand', ()=>{
  const g=game(),st=g.st;st.ten.slots[0]='display';st.ten.t.display={lv:4,dl:{},q0:0};st.coins=1e6;Object.assign(st.mats,{battery:50,cable:50,phone:50,board:50});
  for(const iid of ['dtaser','dpuck','dpbank','ddrone'])g.act('tcraft','display:'+iid);
  const it=id=>st.bag.find(x=>x.id===id);for(const id of ['dtaser','dpuck','dpbank','ddrone'])assert.ok(it(id),'made '+id);
  st.ten.t.display.lv=1;st.eq.main=null;st.eq.off=it('dtaser');let S=g.stats();assert.equal(g.gadNow(S).k,'zap');
  let c={ehp:1e6,et:0};g.gadTick(S,{boss:0},c,11);assert.equal(c.ehp,1e6,'nothing before the cooldown');g.gadTick(S,{boss:0},c,1);
  assert.equal(1e6-c.ehp,Math.max(1,Math.round(S.dmax*S.dmul*1)),'zap = top hit through Armour');assert.equal(c.gaN,1);
  st.eq.off=it('dpuck');c={ehp:100,et:0};g.gadTick(S,{boss:0},c,12);assert.equal(c.et,-1,'stun holds the next attack back');
  c={ehp:100,et:0};g.gadTick(S,{boss:1},c,12);assert.equal(c.et,-.5,'half on bosses');
  st.eq.off=it('dpbank');st.hp=1;c={ehp:100,et:0};g.gadTick(S,{boss:0},c,12);assert.equal(st.hp,1+Math.round(S.maxHp*.03),'heals a share of Max HP');
  const v1=g.gaOf(it('dpbank')).v;st.ten.t.display.lv=10;assert.ok(Math.abs(g.gaOf(it('dpbank')).v-v1*1.72)<.001,'grows like percent values with the shop level');
  assert.equal(g.gadNow({...S,k_twoh:1}),null,'Two-Hander keystone blocks the off hand');
  st.eq.off=it('ddrone');assert.ok(/drone/.test(g.gaLine(st.eq.off)));
  const h=game();h.loadSave(JSON.parse(g.saveJson()));assert.equal(h.st.eq.off.id,'ddrone');assert.equal(h.gadNow(h.stats()).k,'drone');
});

/* ---------- G0 palette (Paket 5): every stored sprite colour is one of the fixed palette in art/px.py ---------- */
test('sprites: all stored colours are on the fixed palette', ()=>{
  const src=f=>fs.readFileSync(path.join(here,'../..',f),'utf8');
  const ramps=src('art/px.py').match(/RAMPS=\{([\s\S]*?)\n\}/)[1];
  const PAL=new Set(ramps.match(/#[0-9a-f]{6}/gi).map(c=>c.toLowerCase()));
  assert.ok(PAL.size>=40&&PAL.size<=80,`palette size ${PAL.size}`); /* 73 since 21.12.2026: slate, sea and moss for the maps */
  const off=new Set();
  const art=src('src/game/03-art-data.ts');
  const a=art.indexOf('const ART=')+10,end=art.indexOf('/* which icon');
  for(const c of art.slice(a,end).match(/#[0-9a-f]{6}\b/gi)||[])if(!PAL.has(c.toLowerCase()))off.add(c);
  const st=src('src/game/03a-style-test.ts');
  for(const k of ['ART','PORT','FOES']){const m=st.match(new RegExp(`/\\*${k}\\*/([\\s\\S]*?)/\\*END ${k}\\*/`))[1];
    for(const c of m.match(/#[0-9a-f]{6}\b/gi)||[])if(!PAL.has(c.toLowerCase()))off.add(k+' '+c)}
  /* the big hero: fixed colours only; slot colours are tinted at runtime from the item */
  const H=JSON.parse(st.match(/\/\*HERO\*\/([\s\S]*?)\/\*END HERO\*\//)[1]);
  for(const c of Object.values(H.pal))if(!PAL.has(c.toLowerCase()))off.add('HERO '+c);
  assert.deepEqual([...off],[],'colours off the palette (run python3 art/palettize.py)');
});
/* G0 part 2: the game snaps run-time colours (item tints, shades, stage) to the same palette as art/px.py */
test('palette: run-time copy matches art/px.py, tints and shades stay on it', async()=>{
  const src=f=>fs.readFileSync(path.join(here,'../..',f),'utf8');
  const py=src('art/px.py').match(/RAMPS=\{([\s\S]*?)\n\}/)[1].match(/#[0-9a-f]{6}/gi).map(c=>c.toLowerCase());
  const ts=src('src/game/01a-palette.ts');
  const R=JSON.parse(ts.match(/\/\*RAMPS\*\/([\s\S]*?)\/\*RAMPS\*\//)[1]);
  assert.deepEqual(Object.values(R).flat(),py,'run python3 art/px.py --ts');
  const {stripTypeScriptTypes}=await import('node:module');const vm=await import('node:vm');
  const C={};vm.runInNewContext(stripTypeScriptTypes(ts)+';this.palSnap=palSnap;this.palStep=palStep;',C);
  const on=new Set(py);
  for(const c of ['#3aa8c8','#c87a8a','#ffffff','#000000','#8a8f9c','#7a5234'])assert.ok(on.has(C.palSnap(c)),c);
  assert.equal(C.palSnap('rgba(0,0,0,.5)'),'rgba(0,0,0,.5)','non-hex colours pass through');
  const b=C.palSnap('#3b6fd1');assert.ok(on.has(C.palStep(b,'#000000',-1))&&C.palStep(b,'#000000',-1)!==b,'a shade is a darker tone of the ramp');
  assert.ok(C.palStep(b,'#ffffff',1)!==b,'a highlight is a lighter tone of the ramp');
});

/* ---------- R2 Stadtalt part 4: the first minibosses decide the side ---------- */
test('Stadtalt part 4: Adelheid and Jonas guard the second faction areas like Brunhilde and Kevin, beating one joins the other side', ()=>{
  const g=game(),st=g.st,M=g.MON;st.flags.boss_busstop=1;g.act('region','stadtalt');
  for(const id of['s_dom','s_museum','s_keybox','s_bridge','s_markthall']){st.ak[id]=g.AR[id].goal;g.story(id)}st.bossCD=0;
  assert.equal(g.AR.s_bridge.boss,'adelheid');assert.equal(g.AR.s_markthall.boss,'jonas');
  for(const[k,h]of[['adelheid','brunhilde'],['jonas','kevin']]){const m=M[k],o=M[h];assert.equal(m.boss,1);assert.equal(m.lv,290);
   assert.equal(m.hp,o.hp,`${k} as tough as ${h}`);assert.deepEqual(m.dm,o.dm);assert.ok(Object.keys(m.mech).length,'has a mechanic');
   for(const[d]of m.d)assert.ok(g.ITEMS[d],`${k} drops ${d}`)}
  assert.ok(g.bossReady(g.AR.s_bridge)&&g.bossReady(g.AR.s_markthall),'both ready before the choice');
  g.factionJoin(g.AR.s_bridge);assert.equal(st.fac,'syndicate','beat the chairwoman: the syndicate takes you on');
  assert.equal(g.bossReady(g.AR.s_markthall),false,'Jonas is on your side now');assert.equal(g.bossReady(g.AR.s_bridge),true,'Adelheid can be fought again');
  st.flags.chairwoman=1;assert.ok(g.birzerBuys('stadtalt').some(b=>b.at==='chairwoman'),'Mrs Birzer buys the tower floor');
  const g2=game(),st2=g2.st;st2.flags.boss_busstop=1;g2.act('region','stadtalt');g2.factionJoin(g2.AR.s_markthall);assert.equal(st2.fac,'heritage','beat Jonas: the Heritage Society takes you on');
});

/* ---------- R2 Stadtalt part 5: the grounds against the beaten faction (290-320) ---------- */
test('Stadtalt part 5: the Old Salt Store and Stag Party Lane open only for the side that beat their miniboss, shaped like the quay and Hall B', ()=>{
  const g=game(),st=g.st,M=g.MON;st.flags.boss_busstop=1;g.act('region','stadtalt');
  for(const id of['s_dom','s_museum','s_keybox','s_bridge','s_markthall']){st.ak[id]=g.AR[id].goal;g.story(id)}
  for(const[id,vs,from,h]of[['s_saltstore','heritage','s_bridge','h_quay'],['s_stag','syndicate','s_markthall','h_sort']]){const A=g.AR[id],H=g.AR[h];
   assert.equal(A.vs,vs);assert.equal(A.fac,vs);assert.equal(A.from,from);assert.equal(A.zone,'stadtalt');assert.deepEqual(Array.from(g.areaLv(id)),[290,320]);
   assert.deepEqual(A.sp.map(x=>x[1]),H.sp.map(x=>x[1]),`${id}: same spawn weights as ${h}`);
   A.sp.forEach(([m],i)=>{const f=M[m],o=M[H.sp[i][0]];assert.ok(f&&!f.boss,m);assert.equal(f.lv,305);assert.equal(f.hp,o.hp,`${m} as tough as ${o.n}`);assert.deepEqual(f.dm,o.dm);
    assert.equal(f.act,o.act);assert.ok(f.mt,`${m} drops materials`);for(const[d]of f.d){assert.ok(g.ITEMS[d],`${m} drops ${d}`);assert.ok(g.ITEM_IL[d]>=290,`${d} has a district item level`)}});
   for(const u of A.uq)assert.ok(g.ITEMS[u]&&g.ITEMS[u].uq,`legend ${u}`)}
  assert.equal(g.isOpen('s_saltstore'),false,'closed before any miniboss');assert.equal(g.isOpen('s_stag'),false);
  /* beat Adelheid -> Syndicate -> the Heritage Society's salt store opens, the Syndicate's lane stays shut */
  st.flags.boss_s_bridge=1;g.factionJoin(g.AR.s_bridge);assert.equal(st.fac,'syndicate');
  assert.equal(g.isOpen('s_saltstore'),true);assert.equal(g.isOpen('s_stag'),false);
  st.ak.s_saltstore=g.AR.s_saltstore.goal;g.story('s_saltstore');assert.ok(g.birzerBuys('stadtalt').some(b=>b.at==='s_saltstore'),'Mrs Birzer buys the loft');
  /* the other way round */
  delete st.flags.boss_s_bridge;st.fac=null;st.flags.boss_s_markthall=1;g.factionJoin(g.AR.s_markthall);assert.equal(st.fac,'heritage');
  assert.equal(g.isOpen('s_stag'),true);assert.equal(g.isOpen('s_saltstore'),false);
});

/* ---------- R2 Stadtalt part 6: the second grounds against the beaten faction (320-360) ---------- */
test('Stadtalt part 6: the Patrician Tower and the Turnover Laundry follow the salt store and the lane, shaped like the ship and the van depot', ()=>{
  const g=game(),st=g.st,M=g.MON;st.flags.boss_busstop=1;g.act('region','stadtalt');
  for(const id of['s_dom','s_museum','s_keybox','s_bridge','s_markthall']){st.ak[id]=g.AR[id].goal;g.story(id)}
  for(const[id,vs,from,h]of[['s_tower','heritage','s_saltstore','h_ship'],['s_laundry','syndicate','s_stag','h_depot']]){const A=g.AR[id],H=g.AR[h];
   assert.equal(A.vs,vs);assert.equal(A.fac,vs);assert.equal(A.from,from);assert.equal(A.zone,'stadtalt');assert.deepEqual(Array.from(g.areaLv(id)),[320,360]);
   assert.equal(A.goal,H.goal);assert.ok(A.boss,'miniboss 2 at the end (part 7)');
   assert.deepEqual(A.sp.map(x=>x[1]),H.sp.map(x=>x[1]),`${id}: same spawn weights as ${h}`);
   A.sp.forEach(([m],i)=>{const f=M[m],o=M[H.sp[i][0]];assert.ok(f&&!f.boss,m);assert.equal(f.lv,340);assert.equal(f.hp,o.hp,`${m} as tough as ${o.n}`);assert.deepEqual(f.dm,o.dm);
    assert.equal(f.act,o.act);assert.equal(f.tp,o.tp);assert.ok(f.mt,`${m} drops materials`);assert.ok(g.ART.mon[m],`${m} has a small sprite`);
    for(const[d]of f.d){assert.ok(g.ITEMS[d],`${m} drops ${d}`);assert.ok(g.ITEM_IL[d]>=320,`${d} has a district item level`)}});
   for(const u of A.uq)assert.ok(g.ITEMS[u]&&g.ITEMS[u].uq,`legend ${u}`)}
  /* beat Adelheid -> Syndicate -> the Heritage Society's tower opens after the salt store, the laundry stays shut */
  st.flags.boss_s_bridge=1;g.factionJoin(g.AR.s_bridge);assert.equal(st.fac,'syndicate');
  assert.equal(g.isOpen('s_tower'),false,'not before the salt store is cleared');
  st.ak.s_saltstore=g.AR.s_saltstore.goal;g.story('s_saltstore');
  assert.equal(g.isOpen('s_tower'),true);assert.equal(g.isOpen('s_laundry'),false);
  st.ak.s_tower=g.AR.s_tower.goal;g.story('s_tower');assert.ok(g.birzerBuys('stadtalt').some(b=>b.at==='s_tower'),'Mrs Birzer buys a tower floor');
  /* the other way round */
  delete st.flags.boss_s_bridge;st.fac=null;st.flags.boss_s_markthall=1;g.factionJoin(g.AR.s_markthall);assert.equal(st.fac,'heritage');
  st.ak.s_stag=g.AR.s_stag.goal;g.story('s_stag');
  assert.equal(g.isOpen('s_laundry'),true);assert.equal(g.isOpen('s_tower'),false);
});

/* ---------- R2 Stadtalt part 7: the second minibosses (~360) ---------- */
test('Stadtalt part 7: the Listed Building Inspector and the Cleaning Crew guard the second grounds like the optimiser and the twins', ()=>{
  const g=game(),M=g.MON;
  assert.equal(g.AR.s_tower.boss,'inspector');assert.equal(g.AR.s_laundry.boss,'cleaningcrew');
  for(const[k,h]of[['inspector','optimiser'],['cleaningcrew','twins']]){const m=M[k],o=M[h];assert.equal(m.boss,1);assert.equal(m.lv,360,`${k} shows level 360`);
   assert.equal(m.hp,o.hp,`${k} as tough as ${h}`);assert.deepEqual(m.dm,o.dm);assert.ok(!m.el,'bosses carry no element');
   for(const[d]of m.d)assert.ok(g.ITEMS[d],`${k} drops ${d}`);assert.ok(g.ART.mon[m.s],`${k} has a sprite`)}
  assert.deepEqual(Array.from(g.areaLv('s_tower',0,1)),[360,370]);assert.deepEqual(Array.from(g.areaLv('s_laundry',0,1)),[360,370]);
  /* the mechanics speak in their own words */
  const st=g.st,S=g.stats(),ins=M.inspector,cc=M.cleaningcrew;
  st.hp=1e9;const c={ehp:ins.hp,et:0,mr:ins.mech.route.every};g.bossMech(S,ins,c,.1);const d1=1e9-st.hp;
  assert.ok(d1>0);assert.match(c.el,/Building freeze/);
  st.hp=1e9;const c2={ehp:ins.hp,et:0,mr:ins.mech.route.every};g.bossMech({...S,resC:.75},ins,c2,.1);assert.ok(1e9-st.hp<d1,'cold resistance helps');
  const c3={ehp:Math.floor(cc.hp*.49),et:0};g.bossMech(S,cc,c3,.1);assert.equal(c3.tw,1);assert.match(c3.el,/night crew/);
  /* beat Adelheid -> Syndicate: the inspector (Heritage ground) is your fight; beat Jonas -> Heritage: the crew */
  st.flags.boss_busstop=1;g.act('region','stadtalt');
  for(const a of ['s_dom','s_museum','s_keybox','s_bridge','s_markthall','s_saltstore','s_stag'])st.ak[a]=g.AR[a].goal;
  g.factionJoin(g.AR.s_bridge);assert.equal(st.fac,'syndicate');
  assert.equal(g.bossReady(g.AR.s_tower),false,'tower not cleared yet');st.ak.s_tower=g.AR.s_tower.goal;st.bossCD=0;
  assert.equal(g.bossReady(g.AR.s_tower),true,'the inspector is ready');assert.equal(g.facAlly(g.AR.s_tower),false);
  st.flags.inspector=1;assert.ok(g.birzerBuys('stadtalt').some(b=>b.at==='inspector'),'Mrs Birzer buys the top floors');
  assert.equal(g.diarySide(g.DIARY.find(e=>e.id==='inspector')).id,'inspector');
});

/* ---------- R2 Stadtalt part 8: the third grounds against the beaten faction (360-400) ---------- */
test('Stadtalt part 8: the Masons’ Lodge and the Booking Office open behind miniboss 2, shaped like the social club and the Cloud', ()=>{
  const g=game(),st=g.st,M=g.MON;st.flags.boss_busstop=1;g.act('region','stadtalt');
  for(const id of['s_dom','s_museum','s_keybox','s_bridge','s_markthall','s_saltstore','s_stag']){st.ak[id]=g.AR[id].goal;g.story(id)}
  for(const[id,vs,from,h]of[['s_lodge','heritage','s_tower','h_club'],['s_backoffice','syndicate','s_laundry','h_cloud']]){const A=g.AR[id],H=g.AR[h];
   assert.equal(A.vs,vs);assert.equal(A.fac,vs);assert.equal(A.from,from);assert.equal(A.zone,'stadtalt');assert.deepEqual(Array.from(g.areaLv(id)),[360,400]);
   assert.equal(A.goal,H.goal);assert.ok(!A.boss,'the end bosses come later');
   assert.deepEqual(A.sp.map(x=>x[1]),H.sp.map(x=>x[1]),`${id}: same spawn weights as ${h}`);
   A.sp.forEach(([m],i)=>{const f=M[m],o=M[H.sp[i][0]];assert.ok(f&&!f.boss,m);assert.equal(f.lv,380);assert.equal(f.hp,o.hp,`${m} as tough as ${o.n}`);assert.deepEqual(f.dm,o.dm);
    assert.equal(f.act,o.act);assert.equal(f.tp,o.tp);assert.ok(f.mt,`${m} drops materials`);assert.ok(g.ART.mon[m],`${m} has a small sprite`);
    for(const[d]of f.d){assert.ok(g.ITEMS[d],`${m} drops ${d}`);assert.ok(g.ITEM_IL[d]>=360,`${d} has a district item level`)}});
   for(const u of A.uq)assert.ok(g.ITEMS[u]&&g.ITEMS[u].uq,`legend ${u}`)}
  /* beat Adelheid -> Syndicate -> the lodge opens only once the inspector is beaten */
  st.flags.boss_s_bridge=1;g.factionJoin(g.AR.s_bridge);assert.equal(st.fac,'syndicate');
  st.ak.s_tower=g.AR.s_tower.goal;g.story('s_tower');
  assert.equal(g.isOpen('s_lodge'),false,'not before the inspector is beaten');
  st.flags.boss_s_tower=1;assert.equal(g.isOpen('s_lodge'),true);assert.equal(g.isOpen('s_backoffice'),false);
  st.ak.s_lodge=g.AR.s_lodge.goal;g.story('s_lodge');assert.ok(g.birzerBuys('stadtalt').some(b=>b.at==='s_lodge'),'Mrs Birzer buys the stone store');
  /* the other way round */
  delete st.flags.boss_s_bridge;st.fac=null;st.flags.boss_s_markthall=1;g.factionJoin(g.AR.s_markthall);assert.equal(st.fac,'heritage');
  st.ak.s_laundry=g.AR.s_laundry.goal;st.flags.boss_s_laundry=1;assert.equal(g.isOpen('s_backoffice'),true);assert.equal(g.isOpen('s_lodge'),false);
});

/* ---------- R2 Stadtalt part 9: the fourth grounds against the beaten faction (400-440) ---------- */
test('Stadtalt part 9: the Founder’s Crypt and Listing HQ open behind the third grounds, shaped like Union Hall and the Dark Store', ()=>{
  const g=game(),st=g.st,M=g.MON;st.flags.boss_busstop=1;g.act('region','stadtalt');
  for(const id of['s_dom','s_museum','s_keybox','s_bridge','s_markthall','s_saltstore','s_stag']){st.ak[id]=g.AR[id].goal;g.story(id)}
  for(const[id,vs,from,h]of[['s_crypt','heritage','s_lodge','h_unionhall'],['s_hq','syndicate','s_backoffice','h_darkstore']]){const A=g.AR[id],H=g.AR[h];
   assert.equal(A.vs,vs);assert.equal(A.fac,vs);assert.equal(A.from,from);assert.equal(A.zone,'stadtalt');assert.deepEqual(Array.from(g.areaLv(id)),[400,440]);
   assert.equal(A.goal,H.goal);
   assert.deepEqual(A.sp.map(x=>x[1]),H.sp.map(x=>x[1]),`${id}: same spawn weights as ${h}`);
   A.sp.forEach(([m],i)=>{const f=M[m],o=M[H.sp[i][0]];assert.ok(f&&!f.boss,m);assert.equal(f.lv,420);assert.equal(f.hp,o.hp,`${m} as tough as ${o.n}`);assert.deepEqual(f.dm,o.dm);
    assert.equal(f.act,o.act);assert.equal(f.tp,o.tp);assert.ok(f.mt,`${m} drops materials`);assert.ok(g.ART.mon[m],`${m} has a small sprite`);
    for(const[d]of f.d){assert.ok(g.ITEMS[d],`${m} drops ${d}`);assert.ok(g.ITEM_IL[d]>=400,`${d} has a district item level`)}});
   for(const u of A.uq)assert.ok(g.ITEMS[u]&&g.ITEMS[u].uq,`legend ${u}`)}
  /* beat Adelheid -> Syndicate -> the crypt opens only once the Masons' Lodge is cleared */
  st.flags.boss_s_bridge=1;g.factionJoin(g.AR.s_bridge);assert.equal(st.fac,'syndicate');
  st.ak.s_tower=g.AR.s_tower.goal;st.flags.boss_s_tower=1;
  assert.equal(g.isOpen('s_crypt'),false,'not before the lodge is cleared');
  st.ak.s_lodge=g.AR.s_lodge.goal;g.story('s_lodge');assert.equal(g.isOpen('s_crypt'),true);assert.equal(g.isOpen('s_hq'),false);
  st.ak.s_crypt=g.AR.s_crypt.goal;g.story('s_crypt');assert.ok(g.birzerBuys('stadtalt').some(b=>b.at==='s_crypt'),'Mrs Birzer buys the ticket office');
  /* the other way round */
  delete st.flags.boss_s_bridge;st.fac=null;st.flags.boss_s_markthall=1;g.factionJoin(g.AR.s_markthall);assert.equal(st.fac,'heritage');
  st.ak.s_laundry=g.AR.s_laundry.goal;st.flags.boss_s_laundry=1;st.ak.s_backoffice=g.AR.s_backoffice.goal;
  assert.equal(g.isOpen('s_hq'),true);assert.equal(g.isOpen('s_crypt'),false);
});

/* ---------- R2 Stadtalt part 10: the end bosses (~440); beating yours cleans up Stadtalt ---------- */
test('Stadtalt part 10: the Town Founder’s Statue and The Algorithm wait at 440 like Unit 9 and Horst', ()=>{
  const g=game(),M=g.MON;
  assert.equal(g.AR.s_crypt.boss,'founder');assert.equal(g.AR.s_hq.boss,'algorithm');
  for(const[k,h]of[['founder','unit9'],['algorithm','horst']]){const m=M[k],o=M[h];assert.equal(m.boss,1);assert.equal(m.lv,440,`${k} shows level 440`);
   assert.equal(m.hp,o.hp,`${k} as tough as ${h}`);assert.deepEqual(m.dm,o.dm);assert.equal(m.eva,o.eva);assert.ok(!m.el,'bosses carry no element');
   for(const[d]of m.d)assert.ok(g.ITEMS[d],`${k} drops ${d}`);assert.ok(g.ART.mon[m.s],`${k} has a sprite`);assert.ok(g.CUTS[k],`${k} has its end cutscene`)}
  assert.deepEqual(Array.from(g.areaLv('s_crypt',0,1)),[440,450]);assert.deepEqual(Array.from(g.areaLv('s_hq',0,1)),[440,450]);
  assert.ok(g.REGION_END.stadtalt&&g.REGION_END.stadtalt.head,'front page');
  /* the mechanics speak in their own words */
  const st=g.st,S=g.stats(),f=M.founder,a=M.algorithm;
  const c={ehp:f.hp,et:0,mdk:f.mech.dark.every-.05};g.bossMech(S,f,c,.1);assert.equal(c.dk,f.mech.dark.dur,'candles out');assert.match(c.el,/candles/);
  for(let t=0;t<f.mech.dark.dur+.2;t+=.1)g.bossMech(S,f,c,.1);assert.equal(c.dk,0);assert.match(c.el,/relights/);
  const c2={ehp:a.hp,et:0,ra:a.mech.rally.every-.05};g.bossMech(S,a,c2,.1);assert.equal(c2.ry,1);assert.match(c2.el,/Surge pricing/);
});
test('Stadtalt part 10: beating your side\'s end boss cleans up Stadtalt and the beta ends there', ()=>{
  const g=game(),st=g.st;st.flags.boss_busstop=1;g.act('region','stadtalt');
  for(const id of['s_dom','s_museum','s_keybox','s_bridge','s_markthall','s_saltstore','s_stag'])st.ak[id]=g.AR[id].goal;
  /* beat Jonas -> Heritage Society: The Algorithm on Syndicate ground is your end boss */
  st.flags.boss_s_markthall=1;g.factionJoin(g.AR.s_markthall);assert.equal(st.fac,'heritage');
  st.ak.s_laundry=g.AR.s_laundry.goal;st.flags.boss_s_laundry=1;st.ak.s_backoffice=g.AR.s_backoffice.goal;
  assert.equal(g.isOpen('s_hq'),true);assert.equal(g.bossReady(g.AR.s_hq),false,'not cleared yet');
  st.ak.s_hq=g.AR.s_hq.goal;st.bossCD=0;assert.equal(g.bossReady(g.AR.s_hq),true,'The Algorithm is ready');
  assert.equal(g.regionCleared(),false);assert.equal(g.lineRuns('hafenost'),false);
  st.flags.boss_s_hq=1;assert.equal(g.regionCleared(),true,'beating The Algorithm cleans up Stadtalt');assert.equal(g.lineRuns('hafenost'),false,'the beta ends here: the other lines stay shut');
  st.flags.algorithm=1;assert.ok(g.birzerBuys('stadtalt').some(b=>b.at==='algorithm'),'Mrs Birzer buys Listing HQ');
  assert.equal(g.diarySide(g.DIARY.find(e=>e.id==='algorithm')).id,'algorithm');
  assert.ok(g.regionEndAds('stadtalt').length>=2,'front-page ads');
});
test('foes behind the bus pay coins that grow with their area, everything before stays', ()=>{
  const g=game(),avg=id=>(g.MON[id].c[0]+g.MON[id].c[1])/2;
  const mean=aid=>{const L=g.AR[aid].sp,w=L.reduce((t,e)=>t+e[1],0);return L.reduce((t,[id,q])=>t+q/w*avg(id),0)};
  /* one foe pays at least CITY_COIN.x times what the bus stop at Big Gaz pays, in every district, and later areas pay more */
  for(const A of g.AREAS.filter(A=>A.reg&&A.sp&&A.sp.length))assert.ok(mean(A.id)>g.CITY_COIN.x*mean('busstop'),A.id+' pays city prices');
  for(const[a,b]of[['h_gate','h_ship'],['h_ship','h_unionhall'],['w_turf','w_green'],['t_tip2','t_tip3']])assert.ok(mean(b)>mean(a)*1.3,b+' pays more than '+a);
  assert.ok(mean('t_tip1')<25,'stage 1 of the trade grounds is open before the bus and keeps its coins');
  assert.ok(mean('busstop')<15,'nothing changes before Big Gaz');
});
test('the market square gives more XP on the Day shift only', ()=>{
  const g=game(),{st,MON,AR,mkFoe,fCurve,SHIFTS}=g,X=g.SQUARE_XP,mid=id=>{const r=g.areaLv(id,0);return(r[0]+r[1])/2};
  assert.ok(X>1);
  for(const a of ['busstop','bottlebank','carpark','toilet']){const id=AR[a].sp[0][0];near(MON[id].xp,fCurve('xp',mid(a))*X,.002,a+' day XP');assert.equal(mkFoe(id,0).xp,MON[id].xp)}
  for(const a of ['bunker','mkd','roof','h_gate']){const id=AR[a].sp[0][0];near(MON[id].xp,fCurve('xp',mid(a)),.002,a+' keeps the curve')}
  /* the night shift is for gear: still half of what the curve gives at the foe's level, without the factor */
  const id=AR.toilet.sp[0][0],n=mkFoe(id,1);near(n.xp,fCurve('xp',mid('toilet')*g.shiftF('toilet',1))*SHIFTS[1].xp,.6,'night XP');
  /* Big Gaz's gang at the late Bus Shelter follows the curve again */
  st.flags.eileen=1;const L=AR.busstop.sp[0][0];near(mkFoe(L,0).xp,fCurve('xp',195),.6,'late Bus Shelter');
});
test('classes without Thick Skin or Stamina start with more Max HP (class balance, 25.12.2026)', ()=>{
  const g=game();for(const k of ['0','1','2','0-1','0-3','1-2','1-3','2-3'])assert.ok(g.clsRootE(k).mh>0,`${g.clsName?g.clsName(k):k} has no Max HP bonus on the start talent`);
});
test('Watchman starts with a damage bonus, shown on his start talent', ()=>{
  const g=game(),e=g.clsRootE('1-5');
  /* Aim and Stamina bring no damage of their own; without this he needed 36-49 tries for the first district miniboss */
  assert.equal(e.md,.5);assert.equal(e.mh,.25);assert.equal(e.ma,.3);assert.equal(e.accDmg,.08);assert.equal(e.hpdmg,.02);
});

/* ---------- icons ---------- */
test('every shop, faction trader, item and gem has an icon that exists', ()=>{
  const {SPR,TEN,FTRADE,ITEMS,GEMS,iconOf}=game(),bad=[];
  const need=(w,n)=>{if(!SPR['ic:'+n])bad.push(`${w}: ic:${n}`)};
  for(const k in TEN)need('shop '+k,TEN[k].ic);
  for(const k in FTRADE)need('trader '+k,FTRADE[k].ic);
  for(const k in ITEMS)need('item '+k,iconOf(k));
  for(const k in GEMS)need('gem '+k,GEMS[k].ic||'gem');
  assert.deepEqual(bad,[]);
});
test('effect texts never show floating point leftovers', ()=>{
  const {EFF}=game(),bad=[];
  for(const k in EFF)for(const v of [.1+.05,3.3280000000000003,.1*3]){let t='';try{t=String(EFF[k](v))}catch{continue}  // keystone texts take no number
    if(k!=='psnMax'&&/\d\.\d{4,}/.test(t))bad.push(`${k}: ${t}`)}  // psnMax is always a whole number
  assert.deepEqual(bad,[]);
});
test('map labels: every area of a map gets its lines, inside the map and clear of the other areas', ()=>{
  const {AREAS,mapLabels,labBox,zoneOf}=game(),FS={lv:12,n:16,p:13},LONG={lv:'Lv 000–000',p:'Cleared · ★10'};
  const hit=(a,b)=>Math.max(0,Math.min(a[2],b[2])-Math.max(a[0],b[0]))*Math.max(0,Math.min(a[3],b[3])-Math.max(a[1],b[1]));
  const zones=[...new Set(AREAS.map(A=>zoneOf(A.id)))];assert.ok(zones.length>=9,'all maps covered');
  for(const z of zones){const L=AREAS.filter(A=>zoneOf(A.id)===z),A=L.map(a=>({x:a.x,y:a.y,n:a.n,lv:!a.fishing})),P=mapLabels(A,[]);
    assert.equal(P.length,A.length);
    const B=P.map((ls,i)=>{assert.equal(ls.filter(l=>l.k==='n').map(l=>l.t).join(' '),A[i].n,'whole name shown');
      assert.equal(ls.filter(l=>l.k==='p').length,1);assert.equal(ls.filter(l=>l.k==='lv').length,A[i].lv?1:0);
      return ls.map(l=>labBox(l.x,l.y,l.k==='n'?l.t:LONG[l.k],FS[l.k],l.an))});
    B.forEach((bs,i)=>{for(const b of bs)assert.ok(b[0]>=0&&b[2]<=640&&b[1]>=0&&b[3]<=440,`${z}: ${A[i].n} runs off the map`);
      for(let j=0;j<A.length;j++)if(j!==i)for(const b of bs){
        assert.ok(hit(b,[A[j].x-24,A[j].y-24,A[j].x+24,A[j].y+24])<200,`${z}: ${A[i].n} under the circle of ${A[j].n}`);
        for(const c of B[j])assert.ok(hit(b,c)<200,`${z}: ${A[i].n} runs into ${A[j].n}`)}})}
});

test('map labels: estimated widths match what the browser measured', ()=>{
  const {labBox}=game(),w=t=>{const b=labBox(0,0,t,1);return b[2]-b[0]};
  for(const [t,m] of [['Old Town Museum',.58],['Community Room',.62],['Show Home Park',.59],['Neighbourhood Watch',.57],['Locked',.59]])
    assert.ok(Math.abs(w(t)/t.length-m)<.02,`${t}: ${(w(t)/t.length).toFixed(3)} instead of ${m}`);
});

/* ---------- time away: the summary covers fishing and cooking too ---------- */
test('time away: fishing shows up in the summary', ()=>{
  const G=game();G.loadSave(JSON.parse(fs.readFileSync(path.join(here,'saves','0131-l215.json'),'utf8')));const st=G.st;
  st.morna.up.rod=1;st.stock.bait=500;st.act={k:'fish',t:0};st.c=null;
  const b=G.snapAway();assert.equal(b.act,'fish');G.runAway(3600);const L=G.awayLines(b,G.snapAway());
  assert.ok(L.some(x=>/catch(es)? at the fountain$/.test(x)),L.join(' / '));
});
test('time away: singular and plural, nothing when nothing changed', ()=>{
  const G=game(),b=G.snapAway();assert.equal(G.awayLines(b,b).length,0);
  const n={...b,k:b.k+1,lvl:b.lvl+1,fish:b.fish+1,cook:b.cook+2,bag:b.bag+1,mats:b.mats+1500,gems:b.gems+1,cl:b.cl+1,stamps:b.stamps+1,prof:{...b.prof,fish:b.prof.fish+1}};
  assert.deepEqual([...G.awayLines(b,n)],['1 monster defeated',`Level ${b.lvl} → ${b.lvl+1} (+1 talent point)`,'1 catch at the fountain','2 portions cooked',`Fishing level ${b.prof.fish} → ${b.prof.fish+1}`,'1 new item in your bag','+1,500 materials','+1 gem','1 area cleared','+1 logbook stamp']);
});

test('typesetting: numbers, units and separators stay together, tags and attributes stay as they are', ()=>{
  const {typo}=game(),n='\u00a0',j='\u2060';
  assert.equal(typo('<b title="1 / 5 · x">Bag 2 / 40 · level 7</b>'),`<b title="1 / 5 · x">Bag 2${n}/${n}40${n}· level${n}7</b>`);
  assert.equal(typo('<i>Hit 66% · 1246–1785 dmg, 51.00 c</i>'),`<i>Hit 66%${n}· 1246${j}–${j}1785${n}dmg, 51.00${n}c</i>`);
  assert.equal(typo('<i>400 / 1200 / 3500</i>'),'<i>400 / 1200 / 3500</i>','long lists may still wrap');
  assert.equal(typo('<i>Rabbit&#39;s Foot</i>'),'<i>Rabbit’s Foot</i>');
  assert.equal(typo('<b>Hat</b><span class="tag">X</span>'),'<b>Hat</b> <span class="tag">X</span>');
});
test('effects in one line: only the first phrase starts with a capital, names keep theirs', ()=>{
  const {effJoin}=game();
  assert.equal(effJoin(['Your hits ignore 2 enemy Armour','Critical hits deal +4 damage','Double tap: 15% chance to strike twice','+5 Max HP']),
    'Your hits ignore 2 enemy Armour, critical hits deal +4 damage, Double tap: 15% chance to strike twice, +5 Max HP');
});

/* ---------- numbers on screen follow the rebuilt talent web ---------- */
const webWith=(af,J)=>{const G=game();G.loadSave(JSON.parse(fs.readFileSync(path.join(here,'saves','0131-l215.json'),'utf8')));G.setSim(true);
  const st=G.st,id=Object.values(G.N).find(n=>n.k==='socket'&&!n.sz).id;st.lvl=300;for(const x of G.pathTo(id))st.tree[x]=1;
  const B=J||{k:'b',il:300,af};B.uid=st.nid++;st.wj.bag.push(B);assert.ok(G.wjPut(id,B.uid));st.wjId=id;G.resetSC();return G};
/* one foe that does not hurt and lasts `secs` seconds, fought often; returns measured damage per second and the shown one */
const fightDps=(af,secs,runs)=>{const G=webWith(af),st=G.st,M=G.MON.gaz?Object.values(G.MON).find(m=>!m.mech&&!m.boss&&!m.regen&&!m.act&&m.arm>0):null;
  const S=G.stats(),f={...M,eva:Math.round(S.acc*.8),arm:200,dm:[0,0],sp:1e6,regen:0,d:[],mt:[]};f.hp=G.dpsVs(S,{...f,hp:1e12})*secs;const shown=G.dpsVs(S,f);let dmg=0,t=0;
  for(let i=0;i<runs;i++){st.res={};st.skOff=Object.fromEntries(S.skills.map(k=>[k,1]));G.MON.testfoe={...f,hp:1e12,id:'testfoe'};st.act={k:'fight',a:'yard',boss:0};st.c={mon:'testfoe',ehp:1e12,pt:S.int*(i+.5)/runs,et:0}; /* start anywhere within a swing, or whole swings in a short fight skew the average */
    const T=f.hp/shown;for(let x=0;x<T;x+=.05){st.hp=S.maxHp;G.tick(.05)}dmg+=1e12-st.c.ehp;t+=T}
  return [dmg/t,shown]};
test('talent preview: damage per second counts the effects of the rebuilt web, close to a real fight', ()=>{
  /* the preview is a rough number (Tetanus does not finish in a short fight), so the growth over a plain hero is what has to match */
  const plain={};for(const secs of [15,20,22])plain[secs]=fightDps([['dmgP',.01],['accP',.01]],secs,300);
  for(const secs in plain)assert.ok(Math.abs(plain[secs][0]/plain[secs][1]-1)<.08,`plain hero: a fight gives ${plain[secs][0].toFixed(0)}, the preview says ${plain[secs][1].toFixed(0)}`);
  for(const [name,af,secs] of [['fifth hit',[['fifth',.7]],20],['growing damage',[['warm',.1]],22],['growing speed',[['pace',.1]],22],['exposed',[['expose',.1],['crit',.3]],15],['second try',[['reroll',.8]],20],['flat crit damage',[['critdmg',800],['crit',.2]],20]]){
    const [real,shown]=fightDps(af.length<2?[...af,['accP',.01]]:af,secs,300),up=real/plain[secs][0],said=shown/plain[secs][1];
    assert.ok(up>1.08,`${name}: the test effect is big enough to see (${up.toFixed(3)})`);assert.ok(Math.abs(said/up-1)<.05,`${name}: a fight gives x${up.toFixed(3)}, the preview says x${said.toFixed(3)}`)}
});
test('shown hits: true damage and less damage taken are in the numbers', ()=>{
  const nums=s=>String(s).split('–').map(Number),m={hp:1e6,arm:0,eva:1e6,acc:100,dm:[1000,1000],sp:2};
  {const A=webWith([['trueP',0],['dmgP',.01]]),B=webWith([['trueP',.5],['dmgP',.01]]),a=nums(A.youHit(A.stats(),m)),b=nums(B.youHit(B.stats(),m));a.forEach((x,i)=>assert.ok(Math.abs(b[i]/x-1.5)<.02,`${a} -> ${b}`))}
  {const G=webWith([['dr',.1],['dmgP',.01]]),S=G.stats(),x=nums(G.hitsYou({...S,def:0,eva:1},m))[0],y=nums(G.hitsYou({...S,def:0,eva:1,dr:0},m))[0];assert.ok(Math.abs(x/y-.9)<.02,`${y} -> ${x}`)}
});
test('second wind: any damage below the limit wakes it, once per fight', ()=>{
  const G=webWith([['wind2',.2],['dmgP',.01]]),st=G.st,S=G.stats();st.eatAt=0;st.act={k:'fight',a:'yard',boss:0};G.MON.testfoe={...G.MON.gaz,mech:null,boss:0,hp:1e9,dm:[0,0],sp:1e6,id:'testfoe'};
  st.c={mon:'testfoe',ehp:1e9,pt:0,et:0,brn:S.maxHp*.2,brnT:.05};st.hp=S.maxHp*.4;G.tick(.05);assert.ok(st.c.w2&&st.hp>S.maxHp*.38,`burning: ${st.hp/S.maxHp}`);
  st.hp=S.maxHp*.2;const h=st.hp;G.tick(.05);assert.ok(st.hp<h+S.maxHp*.1,'only once');
});
test('shield skills: a shield filled by regeneration does not hold them back', ()=>{
  const {skillUseful}=game(),k={fx:[{t:'shield',p:.2}]},S={maxHp:1000,overheal:.1};
  assert.ok(skillUseful(S,{sh:80},k));assert.ok(!skillUseful(S,{sh:150},k));assert.ok(!skillUseful({maxHp:1000},{sh:1},k),'without the talent as before');
});
test('spare keys: the slot says how many points taking it out gives back', ()=>{
  const G=webWith(null,{k:'u',u:'keys'}),st=G.st,id=st.wjId,y=G.wjReach(id).find(x=>!st.tree[x]&&!(G.ADJ[x]||[]).some(z=>z!==id&&st.tree[z]));assert.ok(y,'a talent only the keys reach');
  st.tree[y]=1;assert.equal(G.wjLost(id),1);const n=G.webSpent();assert.equal(G.wjTake(id),1);assert.equal(G.webSpent(),n-1);
});

/* ---------- duels ---------- */
const DUEL_NEW={fifth:1,cull:.4,warm:.1,tough:.5,reroll:.8,expose:.1,critHeal:6,dodgeSpd:.6,pace:.1,dr:.3,soak:.6,blkHeal:4,overheal:.3,wind2:.4,fresh:.4,skFree:1};
const duelist=G=>{const o=G.duelRead(G.duelCode());return Object.assign(o,{maxHp:1000,dmax:120,precFix:.5,acc:100,eva:100,def:30,int:2,crit:.3,blk:.3,regen:3,dmul:1})};
/* how far ahead side A ends on average (−1 to 1) */
const duelLead=(G,a,b,n=400)=>{G.seedRng(7);let t=0;for(let i=0;i<n;i++){const D=G.duelRun({...a},{...b});t+=Math.max(0,D.F[0].hp)/a.maxHp-Math.max(0,D.F[1].hp)/b.maxHp}return t/n};
test('duels: every combat rule of the talent web is in the duel code and helps its owner', ()=>{
  const G=game(),A=duelist(G),B=duelist(G),sk=Object.keys(G.SKILLS).find(id=>G.SKILLS[id].fx.some(f=>f.t==='hit'));
  for(const o of [A,B])Object.assign(o,{sk:[sk],res:[G.SKILLS[sk].r]});
  near(duelLead(G,A,B),0,.07,'even fighters');
  for(const k in DUEL_NEW){assert.ok(G.DUEL_KEYS.includes(k),`${k} in the code`);if(k==='soak'||k==='overheal')continue;const n=300,x=duelLead(G,{...A,[k]:DUEL_NEW[k]},B,n),y=duelLead(G,A,{...B,[k]:DUEL_NEW[k]},n);assert.ok(x-y>.1,`${k}: ${x.toFixed(3)} / ${y.toFixed(3)}`)} /* soak only delays damage and the shield only fills at full HP, too small to see here: next tests */
});
test('duels: a hero snapshot carries the talents, an older code without them still reads', ()=>{
  const G=webWith([['dr',.1],['wind2',.2]]),o=G.duelRead(G.duelCode()),S=G.stats();near(o.dr,S.dr);near(o.wind2,S.wind2);
  const old=G.duelSnap();for(const k in DUEL_NEW)delete old[k];const r=G.duelRead('NDUEL1-'+Buffer.from(JSON.stringify(old)).toString('base64'));
  for(const k in DUEL_NEW)assert.equal(r[k],0,k);const D=G.duelRun(r,o);assert.ok(D.done&&D.F.every(f=>Number.isFinite(f.hp)&&Number.isFinite(f.sh)));
});
test('duels: soaked damage arrives over the next seconds, all of it', ()=>{
  const G=game(),still={sk:[],res:[],int:1e6,regen:0,blk:0,crit:0},A={...duelist(G),...still,int:1,sure:1},B={...duelist(G),...still};
  const run=soak=>{G.seedRng(3);const D=G.duelInit(A,{...B,soak});while(D.time<1.02)G.duelStep(D,.05);const first=1000-D.F[1].hp;D.F[0].t=-1e6;while(D.time<6)G.duelStep(D,.05);return[first,1000-D.F[1].hp]};
  const [f0,t0]=run(0),[f1,t1]=run(.5);assert.ok(f0>5);near(f1,f0/2,1.5,'half at once');near(t1,t0,.01,'all in the end');near(t0,f0,1e-9);
});
test('duels: regeneration at full HP fills the shield, and nobody regenerates back from 0 HP', ()=>{
  const G=game(),still={sk:[],res:[],int:1e6,blk:0,regen:10},A={...duelist(G),...still,overheal:.03},D=G.duelInit(A,{...A,overheal:0});
  G.duelStep(D,2);near(D.F[0].sh,20,1);assert.equal(D.F[1].sh,0);G.duelStep(D,5);near(D.F[0].sh,30,1e-6,'capped');
  const E=G.duelInit({...A,int:1,sure:1,cull:1},{...A,maxHp:1000});E.F[1].hp=400;G.duelStep(E,1.1);assert.ok(E.done&&E.win,'culled below half the limit');
});

/* ---------- 27.12.2026: end of the beta, wiki pages, length of the first-time notes ---------- */
test('beta end: beating the end boss queues the note once, before that nothing', ()=>{
  const g=game(),st=g.st;st.flags.boss_busstop=1;st.region='stadtalt';st.csq=[];st.hints={};g.ui.hq=[];
  g.betaHint();assert.ok(!(g.ui.hq||[]).includes('beta'),'not before the end boss');
  st.flags.boss_s_hq=1;g.betaHint();g.betaHint();assert.equal(g.ui.hq.filter(x=>x==='beta').length,1);
  assert.ok(g.HINTS.beta.p.includes(g.BETA_END));
  g.ui.hq=[];st.hints.beta=1;g.betaHint();assert.equal(g.ui.hq.length,0,'only once');
});
test('first-time notes stay short (at most 100 words)', ()=>{
  const {HINTS}=game();for(const k in HINTS){const n=HINTS[k].p.join(' ').split(/\s+/).length;assert.ok(n<=100,`${k}: ${n} words`)}
});
test('wiki: every sorted title exists, every page renders clean text, every speaker has a name', ()=>{
  const g=game(),rows=g.wikiRows();for(const t of Object.values(g.WIKI_SEC).flat())assert.ok(rows.some(r=>r[0]===t),t);
  assert.ok(!/High-Water Mark|Shared Fridge/.test(rows.find(r=>r[0]==='Lodgers')[1]),'bosses of locked areas stay ???');
  assert.equal(new Set(rows.map(r=>r[0])).size,rows.length,'titles are unique');
  for(const s of['combat',...Object.keys(g.WIKI_SEC)]){const h=g.wikiCombat(s);assert.ok(!/undefined|NaN|&lt;|\[object|¶/.test(h),s)}
  for(const P of g.WIKI_PEOPLE)if(P.w)assert.ok(g.WHO[P.w],P.w);
  assert.equal(g.NEWS_LOG[0][0],g.NEWS_V,'the newest What\u2019s new belongs to the current version');
});
