// Arena test (Ari, 05.12.2026): no gear; each class fights 1 h in every area at that area's average level (day shift),
// then tries each boss at its level. Usage: node test/node/arena.mjs [seeds=3] [out.json]
import {makeContext,load} from './env.mjs';import fs from 'node:fs';import path from 'node:path';import {fileURLToPath} from 'node:url';
const here=path.dirname(fileURLToPath(import.meta.url));
const SEEDS=+(process.argv[2]||3),OUT=process.argv[3]||'/tmp/arena.json';
const CLS=[...'012345'].concat([].concat(...[0,1,2,3,4].map(i=>[1,2,3,4,5].filter(j=>j>i).map(j=>i+'-'+j))));
const AREAS=['hall','garden','yard','cellar','bunker','busstop','bottlebank','carpark','toilet','mkd','home0','home1','home2','roof','busstop*'];
const BOSSES=[['bunker','Big Red'],['toilet','Saint Pidge'],['roof','Chair Eileen'],['busstop','Big Gaz']];
const res=[];
for(const cls of CLS)for(let seed=1;seed<=SEEDS;seed++){
 const C=makeContext();load(C,fs.readFileSync(path.join(here,'../sim.js'),'utf8'),'sim.js');load(C,fs.readFileSync(path.join(here,'../sim2.js'),'utf8'),'sim2.js');
 const E=C.__ew,BOT=C.BOT2;
 const prep=(L,late)=>{E.seedRng(seed*1000+L);BOT.reset(cls);BOT.B.strict=true;const st=E.st;E.setSim(true);st.lvl=Math.round(L);st.xp=0;for(const a in E.AR)st.ak[a]=99999;st.flags.bigred=1;st.flags.pidge=1;if(late){st.flags.eileen=1}st.morna=st.morna||{};st.morna.spent=1e6;E.resetSC();BOT.learn();for(const k in st.eq)st.eq[k]=null;E.resetSC();st.hp=E.stats().maxHp;return st};
 for(const a0 of AREAS){const late=a0.endsWith('*'),aid=late?'busstop':a0,r=E.areaLv(aid,0)||[1,1];
  // late range needs the flag before areaLv; prep then read again
  let st=prep(late?195:(r[0]+r[1])/2,late);const L=st.lvl,need=(1+.13*(L-1)**2.25)*2.1;
  E.act('stop');E.act('enter',aid);const k0=st.ak[aid];let xp=0,ko=0,inKo=0,t=0,flee=0;const S=E.stats();
  const m0=E.mkFoe(E.AR[aid].sp[0][0],0),m1=E.mkFoe(E.AR[aid].sp[1][0],0);
  while(t<3600){if(st.xp>need*.5){xp+=st.xp;st.xp=0}E.tick(.5);t+=.5;const a=st.act;
   if(!a||a.k!=='fight'||a.a!==aid){if(a&&a.k==='rest'&&!a.back&&!inKo){ko++;inKo=1}st.hp=E.stats().maxHp;E.act('stop');E.act('enter',aid);t+=20}else inKo=0}
  xp+=st.xp;const kills=st.ak[aid]-k0;
  res.push({cls,seed,area:a0,L,kills,xp:Math.round(xp),ko,hp:S.maxHp,dmax:Math.round(S.dmax*S.dmul),acc:S.acc,eva:S.eva,def:S.def,int:+S.int.toFixed(2),
   youHit:+E.pHit(S,m0).toFixed(2),itHits:+E.foeHit(m0,S).toFixed(2),youHit2:+E.pHit(S,m1).toFixed(2),itHits2:+E.foeHit(m1,S).toFixed(2),cls2:st.cls||''})}
 for(const[aid,n]of BOSSES){const late=aid==='busstop';const r=E.areaLv(aid,0,1);let st=prep(r[0],late);let wins=0,left=[];
  for(let i=0;i<5;i++){st.hp=E.stats().maxHp;st.bossCD=0;E.act('stop');E.act('boss',aid);let t=0,lo=1;while(st.act&&st.act.boss&&t<260){E.tick(.25);t+=.25;const c=st.c,mm=c&&(c.em||E.MON[c.mon]);if(mm&&mm.boss)lo=Math.min(lo,c.ehp/mm.hp)}
   const won=!!st.flags['boss_'+aid];if(won){wins++;delete st.flags['boss_'+aid];lo=0}left.push(+lo.toFixed(2))}
  left.sort((x,y)=>x-y);res.push({cls,seed,area:'BOSS '+n,L:st.lvl,wins,tries:5,bossLeft:left[2]})}
 process.stdout.write('.');
}
fs.writeFileSync(OUT,JSON.stringify(res));console.log('\nwrote',OUT,res.length);
