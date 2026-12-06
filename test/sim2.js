// class balancing bot (0.113): plays one hero for one target class from level 1 until Big Gaz falls (or a time limit)
window.BOT2=(function(){const E=window.__ew;
const BOSSES=[['bunker','Big Red'],['toilet','Saint Pidge'],['roof','Chair Eileen'],['busstop','Big Gaz']];
// value of a stat package for the current hero: flat weights, % keys scaled by the current stat
const W={dmg:3,def:3,acc:1.5,eva:2,hp:.6,regen:4,pierce:3,critdmg:.8,crit:25,spd:25,dodgeheal:1.5,thorns:2,killheal:1,coin:.1,loot:2,brd:.3,stk:1,ls:40,counter:30,blk:25,mom:15,open:.5,fin:20,adr:4,adrP:600,openP:20,critX:100,combo:3,stun:40,bleed:6,rip:15,twice:60,shield:1,xp:30,
 apen:30,psn:40,psnMax:10,bleedC:40,bleedP:20,steal:5,thornsArm:30,thornBleed:20,bleedHp:3000,psnP:15,psnSpd:10,bleedSpd:10,rgain:20,skp:20,gearx:20,matx:2,feed:5,offh:1,resp:5,rare:5,meatC:1,brgH:.2,intr:1};
function sc(e,S){let v=0;for(const[k,x]of Object.entries(e||{})){if(typeof x!=='number')continue;
 if(k==='dmgP'||k==='md')v+=x*S.dmax*W.dmg;else if(k==='accP'||k==='ma')v+=x*S.acc*W.acc;else if(k==='evaP'||k==='me')v+=x*S.eva*W.eva;else if(k==='defP'||k==='mr')v+=x*S.def*W.def;else if(k==='hpP'||k==='mh')v+=x*S.maxHp*W.hp;
 else if(k==='regenP')v+=x*S.maxHp*W.regen;else if(k==='thornsArm')v+=x*S.def*W.thorns; /* thorns from Armour scale with the Armour you have */else if(k==='retal')v+=x*S.dmax*W.dmg*.5;else if(k==='scrP')v+=x*(S.scratch||0)*((S.thornsTot||0)*.33+(S.eva||0)*.1)*W.dmg*.3;else if(k==='scratch')v+=x*((S.thornsTot||0)*.33+(S.eva||0)*.1)*W.dmg*.3; /* scratches on dodge */ /* Payback: an extra hit after a landed foe hit */else if(k==='killhealP')v+=x*S.maxHp*W.killheal;else if(k==='trueP')v+=x*S.dmax*W.dmg;else if(k==='mi')v-=x*W.spd*3;else if(k==='mc')v+=x*5;
 else if(k==='hpdmg')v+=x*S.maxHp*W.dmg;else if(k==='defDmg')v+=x*S.def*W.dmg;else if(k==='evaDmg')v+=x*S.eva*W.dmg;else if(k==='accDmg')v+=x*S.acc*W.dmg;else if(k==='ghost'&&dirs.includes(4))v-=1e6;else if(k.endsWith('L')&&W[{dmgL:'dmg',accL:'acc',evaL:'eva',defL:'def',hpL:'hp'}[k]])v+=x*E.st.lvl*W[{dmgL:'dmg',accL:'acc',evaL:'eva',defL:'def',hpL:'hp'}[k]];
 else if(k.startsWith('k_'))v+=30;else v+=(W[k]||0)*x}return v}
let cls='0',dirs=[0];
const B={t:0,log:[],first:{},tries:{},ko:0,koRecent:[],margin:0,lastBoss:-1e9,pick:null,end:false};
const L=m=>B.log.push(`${(B.t/3600).toFixed(1)}h L${E.st.lvl} ${m}`);
function dirF(id){const n=E.N[id];if(!n||!n.dr)return .3;const d=n.dr;if(B.strict&&!d.some(x=>dirs.includes(x)))return 0; /* arena: only the class's own directions */if(dirs.length===1)return d.includes(dirs[0])?1:.05;
 const p=E.classPts(),[A,Bd]=dirs,hasA=d.includes(A),hasB=d.includes(Bd);if(hasA&&hasB)return 1.1;const lag=p[Bd]<.62*p[A];if(hasA)return lag?.01:1;if(hasB)return lag?6:p[Bd]>.9*p[A]?.005:p[Bd]>.8*p[A]?.4:1.5;return lag?.002:.05}
function learn(){let S=E.stats();let guard=0;
 while(S.pts>0&&guard++<400){let best=null,bs=-1e9;for(const id in E.N)if(E.canAlloc(id,S)){const f=dirF(id);if(!f)continue;const v=(sc(E.N[id].e,S)+1)*f+E.rnd()*.01;if(v>bs){bs=v;best=id}}if(!best)break;
  /* look ahead (Ari): strong notables and keystones up to 6 points away are worth walking to */
  let bp=null,bpv=bs;for(const id in E.N){const n=E.N[id];if(E.st.tree[id]||(n.k!=='notable'&&n.k!=='key'))continue;const f=dirF(id);if(!f)continue;const p=E.pathTo(id);if(!p.length||p.length>6||p.length>S.pts)continue;
   let v=0;for(const x of p){const fx=dirF(x);v+=(sc(E.N[x].e,S)+1)*(fx||.05)}v/=p.length;if(v>bpv){bpv=v;bp=p}}
  if(bp){for(const x of bp)E.act('learn',x);S=E.stats();continue}
  E.act('learn',best);S=E.stats()}
 if(S.spent>=E.TREE_CAP&&!E.clsActive()){const o=E.clsOpts();const k=o.includes(cls)?cls:o.find(x=>dirs.every(d=>x.split('-').includes(String(d))))||o.find(x=>x.split('-').includes(String(dirs[0])))||o[0];if(k){E.act('pickcls',k);B.pick=k;L(`class ${k}${k!==cls?' (wanted '+cls+')':''}`);S=E.stats()}}
 if(E.clsActive()){const T=E.clsTree(E.st.cls);guard=0;
  while(E.cPts()>0&&guard++<500){let best=null,bs=-1e9;for(const id in T.N)if(E.cCanAlloc(id)){const n=T.N[id],v=sc(n.e,S)+(n.k==='skill'?1e6:n.k==='special'?400:n.k==='key'?300:0)+E.rnd()*.01;if(v>bs){bs=v;best=id}}
   if(!best){if(E.cSpent()>=T.n){E.act('cend','all')}break}E.act('clearn',best);S=E.stats()}}}
function gear(){const st=E.st;let S=E.stats();if(B.naked){for(const k in st.eq)if(st.eq[k])st.eq[k]=null;for(const it of [...st.bag])E.act('sell',it.uid);E.resetSC();return} /* naked run: no gear at all */
 for(const it of [...st.bag]){const sl=E.ITEMS[it.id].sl,ks=sl==='trinket'?['trinket1','trinket2']:[sl];let worst=null,wv=1e18;for(const k of ks){const c=st.eq[k];const v=c?sc(c.st,S):-1;if(v<wv){wv=v;worst=k}}
  if(sc(it.st,S)>wv){E.act('equip',it.uid+':'+worst);S=E.stats()}}
 for(const it of [...st.bag])E.act('sell',it.uid)}
function options(){const st=E.st,o=[];for(const A of E.AREAS){if(!A.sp||A.fishing||!E.isOpen(A.id))continue;const n=Math.min(E.shiftsOpen(A.id),B.maxShift??9);for(let d=0;d<=n;d++){const r=E.areaLv(A.id,d);if(r)o.push({a:A.id,d,lo:r[0],hi:r[1]})}}return o.sort((x,y)=>x.hi-y.hi)}
function chooseArea(){const st=E.st,lv=st.lvl;
 const prog=E.AREAS.find(A=>A.sp&&!A.fishing&&E.isOpen(A.id)&&!E.done(A.id)&&E.areaLv(A.id,0)&&E.areaLv(A.id,0)[0]<=lv+6-B.margin);
 if(prog)return{a:prog.id,d:0};const o=options().filter(x=>x.lo<=lv-B.margin);return o.length?o[o.length-1]:{a:'hall',d:0}}
function go(c){const st=E.st;st.adiff=st.adiff||{};if((st.adiff[c.a]||0)!==c.d)E.act('shift',c.a+':'+c.d);if(!(st.act&&st.act.k==='fight'&&st.act.a===c.a))E.act('enter',c.a);if(!st.act||st.act.k!=='fight')E.act('enter',c.a)}
function bossTry(){const st=E.st;for(const[aid,n]of BOSSES){if(st.flags['boss_'+aid])continue;const A=E.AR[aid];if(!E.bossReady(A)||st.bossCD>0)return false;const r=E.areaLv(aid,0,1);if(st.lvl<r[0]*(B.naked?1.1:.55))return false;
  B.tries[n]=(B.tries[n]||0)+1;st.hp=E.stats().maxHp;E.act('stop');E.act('boss',aid);if(!(st.act&&st.act.boss))return false;let t=0;while(st.act&&st.act.boss&&t<260){E.tick(.25);t+=.25}B.t+=t;B.inKo=1; /* 0.130: a lost boss fight sends the hero home, that is not a K.O. for the area choice */
  if(st.flags['boss_'+aid]){B.first[n]={h:+(B.t/3600).toFixed(1),lvl:st.lvl,tries:B.tries[n]};L(`WON ${n} (try ${B.tries[n]})`);if(aid==='busstop'&&!B.noEnd)B.end=true}return true}return false}
function run(sec,dt){const st=E.st;E.setSim(true);const end=B.t+sec;
 while(B.t<end&&!B.end){E.tick(dt);B.t+=dt;const a=st.act;
  if(a&&a.k==='rest'&&!a.back&&!B.inKo){B.inKo=1;B.ko++;B.koRecent.push(B.t)}
  if(a&&a.k==='fight')B.inKo=0;
  if(B.t%60<dt){const J=st.jobs;for(let j=J.length-1;j>=0;j--)if(J[j].p>=J[j].n)E.act('claim',j);for(const r of E.LOG_REW)if(r.at<=(st.logN||0)&&st.logPick[r.at]==null)E.act('lpick',r.at+':0');
   learn();gear();st.autocook=true;
   B.koRecent=B.koRecent.filter(x=>x>B.t-1800);if(B.koRecent.length>=2){B.margin=Math.min(80,B.margin+8);B.koRecent=[]}else if(B.t%1800<dt)B.margin=Math.max(-10,B.margin-2);
   if(B.t-B.lastBoss>1200&&!(st.act&&st.act.k==='rest')){B.lastBoss=B.t;if(bossTry())continue}
   {const S=E.stats(),snap=()=>({h:+(B.t/3600).toFixed(1),l:st.lvl,a:st.act&&st.act.a,d:st.act&&st.act.a?(st.adiff||{})[st.act.a]||0:0,hp:S.maxHp,dmax:Math.round(S.dmax*S.dmul),acc:S.acc,eva:S.eva,def:S.def,int:+S.int.toFixed(2),ko:B.ko});
    if(st.lvl>=B.nextL){B.snaps.push(snap());B.nextL=(Math.floor(st.lvl/10)+1)*10}
    if(B.t>=B.nextH){B.hours.push(snap());B.nextH+=36000}}
   if(st.lvl>(B.stLv||0)){B.stLv=st.lvl;B.stT=B.t}else if(B.t-(B.stT||0)>5*3600){B.margin=Math.min(120,B.margin+10);B.stT=B.t} /* stalled 5 h without a level: go easier */
   if(!(st.act&&st.act.k==='rest'))go(chooseArea())}}
 E.setSim(false);E.resetLast();return B}
function reset(k){cls=k;dirs=k.split('-').map(Number);E.st=E.fresh();E.st.intro=false;E.st.hints=new Proxy({},{get:()=>1});E.resetSC();Object.assign(B,{t:0,log:[],first:{},tries:{},ko:0,koRecent:[],margin:0,lastBoss:-1e9,pick:null,end:false,inKo:0,stLv:0,stT:0,snaps:[],hours:[],nextL:10,nextH:36000});go({a:'hall',d:0})}
function summary(){const S=E.stats(),st=E.st;return{cls,pick:st.cls,h:+(B.t/3600).toFixed(1),lvl:st.lvl,first:B.first,tries:B.tries,ko:B.ko,cpts:E.cSpent(),S:{hp:S.maxHp,dmax:Math.round(S.dmax*S.dmul),acc:S.acc,eva:S.eva,def:S.def,int:+S.int.toFixed(2)},log:B.log.slice(-25),snaps:B.snaps,hours:B.hours}}
return{run,reset,B,summary,learn}})();
