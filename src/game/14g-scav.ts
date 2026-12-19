/* ---------- P1: scavenging (docs/berufe-entwurf.md, step 3, part 1).
   After Big Red, Mrs Birzer adds unpaid bin duty to the job. While you fight in an area, you go through the bin of that map
   once every SCAV_T seconds ("a rummage round"). A round finds materials for the shops (what the foes of that map drop),
   from level 10/20/30 also the three bin-only materials, and gives scavenging XP (more on later maps).
   Rummaging has its own dice (st.scav.sd, seeded once from R()), so it never changes a fight. The rummage mini-game and the trade tree come with part 2. ---------- */
const SCAV_T=60, /* seconds of fighting per rummage round */
 SCAV_NONE=[40,.7,5], /* weight of "nothing useful": 40 at level 1, -0.7 per level, at least 5 */
 SCAV_TWO=20; /* from this level a round finds two things */
/* the bin of each map: name, XP per round, materials with weights */
const SCAV_BIN:Dict<{n:string;xp:number;m:[string,number][]}>={
 block:{n:'the wheelie bins behind the block',xp:12,m:[['can',20],['bottle',15],['rags',12],['plank',10],['cable',10],['battery',6],['stuffing',6],['feather',5],['silk',2]]},
 square:{n:'the skip by the bottle bank',xp:18,m:[['can',15],['bottle',15],['plank',10],['rags',10],['stuffing',8],['feather',8],['cable',6],['battery',6],['board',4]]},
 street:{n:'the bins behind the Walentino',xp:30,m:[['rags',10],['yarn',10],['chairleg',10],['bottle',8],['cable',8],['board',8],['battery',6],['feather',6],['stuffing',6]]},
 hafenost:{n:'the port skips at Gate 3',xp:45,m:[['plank',12],['cable',12],['battery',10],['board',10],['rags',6],['can',6]]}};
/* bin-only materials (MATS field scav): the level they turn up from and their weight in every bin */
const SCAV_NEW:[string,number,number][]=[['wire',10,8],['screws',20,6],['glass',30,5]];
const scavNeed=(L:number)=>Math.round(8*L**1.6); /* like fishing; above 50 PROF_STEEP on top (profNeed) */
PROF.scav={n:'Scavenging',ic:'ic:can',who:'Mrs Birzer’s bin duty',s:()=>st.scav,need:(L:number)=>scavNeed(L),tab:'home',
 main:'Only a specialist scavenger goes past level 50: rarer bins, set pieces and, at the very top, legends in the rubbish.'};
PROF_SOON.splice(PROF_SOON.indexOf('Scavenging'),1);
const scavOpen=()=>!!st.flags.boss_bunker;
const scavSt=()=>st.scav;
const scavBin=()=>SCAV_BIN[zoneOf(st.area)]||null;
/* its own small generator (mulberry32), seeded once per save, so rummaging never moves the fight dice */
function scavR(){const S=st.scav;if(!S.sd)S.sd=fl(R()*2147483646)+1; /* the only fight die it ever takes: once per save */let t=(S.sd=(S.sd+0x6D2B79F5)|0);t=Math.imul(t^(t>>>15),t|1);t^=t+Math.imul(t^(t>>>7),t|61);return((t^(t>>>14))>>>0)/4294967296}
/* what this bin can give at the current level: [id|null, weight]; full stores are skipped, null = nothing useful */
function scavTable(b=scavBin()){if(!b)return [];const L=st.scav.lv,c=matCap(),T:[string|null,number][]=[];
 for(const[id,w]of b.m)T.push([id,w]);for(const[id,lv,w]of SCAV_NEW)if(L>=lv)T.push([id,w]);
 const room=T.filter(([id])=>id&&(st.mats[id]||0)<c);room.push([null,Math.max(SCAV_NONE[2],SCAV_NONE[0]-SCAV_NONE[1]*(L-1))]);return room}
function scavPick(T:[string|null,number][]){const tot=T.reduce((a,x)=>a+x[1],0);let r=scavR()*tot;for(const[id,w]of T){r-=w;if(r<0)return id}return null}
/* one rummage round: one or two finds, XP for the round */
function scavRound(){const b=scavBin();if(!b)return;const S=st.scav,got:string[]=[];
 for(let i=0;i<(S.lv>=SCAV_TWO?2:1);i++){const id=scavPick(scavTable(b));if(id&&addMat(id,1)){got.push(MATS[id].n);st.cnt.scav=(st.cnt.scav||0)+1}}
 profXp('scav',b.xp,L=>{note(`Scavenging level ${L}!${SCAV_NEW.filter(x=>x[1]===L).map(x=>` ${MATS[x[0]].n} turns up in the bins now.`).join('')}${L===SCAV_TWO?' Two finds per round from now on.':''}`,'good',true);SC=null});
 S.log.unshift(got.length?got.join(', '):'nothing useful');S.log.length=Math.min(S.log.length,5);dirty=true}
/* called from tick(): only while fighting in a normal area (not a boss, not the fountain) */
function scavTick(dt:number){if(!scavOpen())return;const S=st.scav;
 if(!S.told){S.told=1;note('Mrs Birzer adds “bin duty” to your job. Unpaid, naturally. Whatever you find in there, you may keep.','story',true);hint('scav')}
 const a=st.act;if(S.off||!a||a.k!=='fight'||a.boss||!AR[st.area]||AR[st.area].fishing||!scavBin())return;
 S.t+=dt;while(S.t>=SCAV_T){S.t-=SCAV_T;scavRound()}}
/* Home tab card */
function scavCard(){if(!scavOpen())return '';const S=st.scav,b=scavBin(),T=b?scavTable(b):[],tot=T.reduce((a,x)=>a+x[1],0);
 const fight=st.act&&st.act.k==='fight'&&!st.act.boss&&b;
 return `<div class="card stackv"><h3>${spr('ic:can',20,{a:'#c8323b',b:dk('#c8323b'),c:lt('#c8323b')})} Bin duty</h3>${profBar('scav')}
 <p class="mute small">While you fight, you go through the bin of that map once every ${SCAV_T} seconds of fighting (not in boss fights). ${S.lv>=SCAV_TWO?'Two finds per round. ':''}Whatever you find goes into your material store.</p>
 <div class="row"><span style="flex:1">${b?`Now: <b>${esc(b.n)}</b>, ${b.xp} XP a round${fight?` · next round in ${Math.ceil(SCAV_T-S.t)} s`:''}`:'<span class="mute">No bin here.</span>'}</span><button data-a="scavoff">${S.off?'Start rummaging':'Stop rummaging'}</button></div>
 ${b?`<div class="row" style="gap:8px;flex-wrap:wrap">${T.filter(x=>x[0]).map(([id,w])=>`<span class="row" style="gap:4px;flex-wrap:nowrap" title="${esc(MATS[id as string].n)}">${matIc(id,20)}<span class="nums small">${Math.round(w/tot*100)}%</span></span>`).join('')}</div>`:''}
 <p class="mute small">${SCAV_NEW.map(([id,lv])=>`${S.lv>=lv?'✓':'Level '+lv+':'} ${esc(MATS[id].n)}`).join(' · ')} · ${S.lv>=SCAV_TWO?'✓':'Level '+SCAV_TWO+':'} two finds a round</p>
 ${S.log.length?`<p class="small">Last rounds: ${S.log.map(esc).join(' · ')}</p>`:''}</div>`}
